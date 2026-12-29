-- Operational data lives outside the exposed schemas. Only the server may reserve capacity.
create schema edu_ops;
revoke all on schema edu_ops from public,anon,authenticated;
grant usage on schema edu_ops to service_role;
create table edu_ops.windows (
  learner text not null, kind text not null, bucket timestamptz not null, hits integer not null,
  primary key (learner,kind)
);
create index edu_window_expiry on edu_ops.windows(bucket);
create table edu_ops.ai_daily (
  day date primary key, used integer not null default 0,
  max_units integer not null default 2000 check(max_units>=0),
  minute timestamptz, recent integer not null default 0, rejected integer not null default 0
);
grant select,insert,update on edu_ops.windows,edu_ops.ai_daily to service_role;

-- Verify a named budget atomically across all edge workers, with bounded retention.
create function edu_ops.take(p_id text, k text, cap integer)
returns boolean language sql set search_path='' as $$
  insert into edu_ops.windows as w values(p_id,k,date_trunc('minute',now()),1)
  on conflict (learner,kind) do update set bucket=excluded.bucket,
    hits=case when w.bucket=excluded.bucket then w.hits+1 else 1 end
  returning hits<=cap;
$$;
revoke all on function edu_ops.take(text,text,integer) from public,anon,authenticated;
grant execute on function edu_ops.take(text,text,integer) to service_role;

create function public.edu_sync_access(p_id text,p_zone text)
returns text language plpgsql security invoker set search_path='' as $$
declare user_role text; tz text;
begin
  if p_id is null or p_id !~ '^[0-9]{1,22}$' then raise exception 'Missing identity'; end if;
  if not edu_ops.take(p_id,'sync',180) then return 'limited'; end if;
  select role,timezone into user_role,tz from public.learning_profiles where telegram_id=p_id;
  if not found then
    insert into public.learning_profiles(telegram_id,display_name,timezone)
      values(p_id,'Студент EDU',p_zone) on conflict(telegram_id) do nothing;
    select role into user_role from public.learning_profiles where telegram_id=p_id;
  elsif tz is distinct from p_zone then
    update public.learning_profiles set timezone=p_zone where telegram_id=p_id;
  end if;
  return coalesce(user_role,'student');
end $$;

-- Units are capacity reservations, not monetary estimates. Charge before contacting providers.
-- The personal allowance can be refunded on failure. The global reservation remains spent.
create function public.edu_tutor_slot(p_id text,p_kind text,p_demo uuid)
returns text language plpgsql security invoker set search_path='' as $$
declare
  owner_access boolean; preview boolean;
  d date := (now() at time zone 'UTC')::date;
  m timestamptz := date_trunc('minute',now());
  units int := case p_kind when 'live' then 3 when 'audio' then 2 else 1 end;
  budget edu_ops.ai_daily%rowtype;
begin
  if p_id is null or p_id !~ '^[0-9]{1,22}$' or p_kind is null or
     p_kind not in ('speech','text','live','audio','pronunciation') then raise exception 'Invalid request'; end if;
  select exists(select from public.learning_profiles where telegram_id=p_id and role='owner') into owner_access;
  preview := not owner_access and not exists(select from public.premium_subscriptions
    where telegram_id=p_id and expires_at>now());
  if preview and (p_kind<>'text' or p_demo is null) then return 'premium'; end if;
  if not edu_ops.take(p_id,'tutor',48) then return 'limited'; end if;
  if p_kind='speech' and not edu_ops.take(p_id,'speech',12) then return 'limited'; end if;
  insert into edu_ops.ai_daily(day) values(d) on conflict do nothing;
  select * into budget from edu_ops.ai_daily where day=d for update;
  if budget.minute is distinct from m then budget.recent:=0; end if;
  if budget.used+units>budget.max_units or budget.recent+units>180 then
    update edu_ops.ai_daily set rejected=rejected+1 where day=d;
    return case when budget.used+units>budget.max_units then 'daily' else 'busy' end;
  end if;
  if preview and public.edu_preview(p_id,p_demo)<0 then return 'preview_end'; end if;
  if not owner_access and p_kind<>'speech' and not public.consume_ai_tutor_quota(p_id) then
    if preview then perform public.edu_preview(p_id,p_demo,true); end if;
    return 'limited';
  end if;
  update edu_ops.ai_daily set used=used+units, minute=m, recent=budget.recent+units where day=d;
  return case when owner_access then 'owner' when preview then 'preview' else 'premium_ok' end;
end $$;
revoke all on function public.edu_sync_access(text,text),public.edu_tutor_slot(text,text,uuid) from public,anon,authenticated;
grant execute on function public.edu_sync_access(text,text),public.edu_tutor_slot(text,text,uuid) to service_role;

-- A private, rolling logical safety copy for accidental edits, not disaster recovery.
-- Exclude chats, recordings, avatars, support messages and credentials.
create table edu_ops.snapshots (
  slot integer primary key check(slot between 0 and 3), taken_at timestamptz not null, payload jsonb not null
);
revoke all on edu_ops.snapshots from public,anon,authenticated,service_role;
create table edu_ops.snapshot_status (
  singleton boolean primary key default true check(singleton),
  saved_at timestamptz, checked_at timestamptz, state text, profiles bigint
);
grant select on edu_ops.snapshot_status to service_role;
create function edu_ops.snapshot() returns void language plpgsql security invoker set search_path='' as $$
declare
  tables text[]:=array['learning_profiles','learning_course_progress','learning_lesson_attempts',
    'learning_activity_days','learning_xp_events','learning_practice_v1','learning_quest_claims',
    'learning_achievement_unlocks','premium_subscriptions','premium_payments','premium_trial_claims',
    'edu_awards','edu_certificates','edu_store_inventory','edu_submissions','edu_campaign_attribution'];
  data jsonb:='{}'; content jsonb; t text; n bigint;
begin
  if not pg_try_advisory_xact_lock(88930078) then return; end if;
  if (select sum(pg_total_relation_size(format('public.%I',a)::regclass)) from unnest(tables) a)>33554432 then
    insert into edu_ops.snapshot_status(checked_at,state) values(now(),'size')
      on conflict(singleton) do update set checked_at=now(),state='size';
    return;
  end if;
  foreach t in array tables loop
    execute format('select coalesce(jsonb_agg(to_jsonb(row_data) - ''avatar_url'' - ''username''),''[]''::jsonb) from public.%I row_data',t) into content;
    data:=data||jsonb_build_object(t,content);
  end loop;
  n:=jsonb_array_length(data->'learning_profiles');
  -- Four fixed slots, one per local calendar day. A failed refresh preserves its last working copy.
  insert into edu_ops.snapshots(slot,taken_at,payload)
    values(mod((now() at time zone 'Europe/Moscow')::date-date '2000-01-01',4),now(),data)
    on conflict(slot) do update set taken_at=excluded.taken_at,payload=excluded.payload;
  insert into edu_ops.snapshot_status(saved_at,checked_at,state,profiles) values(now(),now(),'ok',n)
    on conflict(singleton) do update set saved_at=now(),checked_at=now(),state='ok',profiles=n;
exception when others then
  insert into edu_ops.snapshot_status(checked_at,state) values(now(),'error')
    on conflict(singleton) do update set checked_at=now(),state='error';
end $$;
revoke all on function edu_ops.snapshot() from public,anon,authenticated,service_role;
select edu_ops.snapshot();
select cron.schedule('edu-snapshot-daily','15 23 * * *','begin isolation level repeatable read; select edu_ops.snapshot(); commit;');
