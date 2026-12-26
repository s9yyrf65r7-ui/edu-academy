-- The Edge functions verify Telegram credentials. No browser role can invoke these routines.
create table public.edu_submissions (
  learner text not null, token uuid not null, result jsonb not null, created_at timestamptz not null default now(),
  primary key (learner,token)
);
create table public.edu_previews (
  learner text not null, token uuid not null, used_at timestamptz not null default now(), primary key(learner,token)
);
create table public.edu_invites (
  newcomer text primary key, sponsor text not null references public.learning_profiles(telegram_id),
  joined timestamptz not null default now(), check(sponsor<>newcomer)
);
create index edu_sponsor_idx on public.edu_invites(sponsor);
create table public.edu_awards (
  learner text not null, kind text not null check(kind in ('invite','gift','podium')),
  source text not null, amount int not null check(amount>0), earned timestamptz not null default now(),
  redeemed timestamptz, primary key (kind,source,learner)
);
create index edu_awards_pending on public.edu_awards(learner,kind) where redeemed is null;
create table public.edu_certificates (
  learner text not null, course text not null, block_no integer not null check(block_no>=0),
  score integer not null check(score between 80 and 100), issued timestamptz not null default now(),
  primary key (learner,course,block_no)
);
create table public.edu_costs (
  month_start date primary key, per_star numeric(12,5) not null check(per_star>0),
  ai numeric(14,2) not null check(ai>=0), ads numeric(14,2) not null check(ads>=0),
  other numeric(14,2) not null check(other>=0)
);
do $$ declare t text;
begin
  foreach t in array array['edu_submissions','edu_previews','edu_invites','edu_awards','edu_certificates','edu_costs'] loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from public,anon,authenticated',t);
    execute format('grant select,insert,update,delete on public.%I to service_role',t);
  end loop;
end $$;

-- Replaying the same offline checkpoint returns the original receipt without another attempt.
create function public.edu_record_once(p_id text, p_token uuid, p jsonb)
returns jsonb language plpgsql set search_path='' as $$
declare r jsonb;
begin
  perform pg_advisory_xact_lock(hashtextextended('stage:'||p_id,0));
  select result into r from public.edu_submissions where learner=p_id and token=p_token;
  if found then return r||jsonb_build_object('replayed',true,'xp_awarded',0); end if;
  r:=public.record_learning_stage_v2(p_id,p->>'p_course_key',p->>'p_language_code',p->>'p_level_code',
    (p->>'p_unit_index')::int,(p->>'p_unit_count')::int,p->>'p_stage_id',(p->>'p_score')::numeric,
    p->'p_answers',(p->>'p_xp')::int,p->>'p_timezone');
  if r->>'success'='true' then insert into public.edu_submissions(learner,token,result) values(p_id,p_token,r); end if;
  return r;
end $$;

create function public.edu_preview(p_id text,p_token uuid default null,p_release boolean default false)
returns int language plpgsql set search_path='' as $$
declare n int;
begin
  perform pg_advisory_xact_lock(hashtextextended('preview:'||p_id,0));
  if p_release then delete from public.edu_previews where learner=p_id and token=p_token; end if;
  if exists(select from public.premium_trial_claims where telegram_id=p_id)
    or exists(select from public.premium_payments where telegram_id=p_id and plan not in ('gift_week','test_2m')) then return -1; end if;
  select 3-count(*) into n from public.edu_previews where learner=p_id;
  if p_token is not null and not p_release then
    if n<=0 then return -1; end if;
    insert into public.edu_previews(learner,token) values(p_id,p_token);
    n:=n-1;
  end if;
  return n;
end $$;

create function public.edu_invite(p_id text,p_ref bigint)
returns boolean language plpgsql set search_path='' as $$
begin
  if exists(select from public.learning_profiles where telegram_id=p_id and
    (role<>'student' or created_at<now()-interval '15 minutes')) or
    exists(select from public.learning_lesson_attempts where telegram_id=p_id) then return false; end if;
  insert into public.edu_invites(newcomer,sponsor)
    select p_id,telegram_id from public.learning_profiles where public_id=p_ref and telegram_id<>p_id
    on conflict do nothing;
  return found;
end $$;

-- Charge the sender. The recipient chooses when to activate the gift, without extending auto-renewal.
create function public.edu_gift(p_id text,p_recipient text,p_charge text,p_amount int,p_currency text)
returns boolean language plpgsql set search_path='' as $$
begin
  if p_id=p_recipient or coalesce(p_id,'')!~'^[0-9]+$' or coalesce(p_recipient,'')!~'^[0-9]+$'
    or coalesce(p_charge,'')='' or p_amount is distinct from 99 or p_currency is distinct from 'XTR'
    or not exists(select from public.learning_profiles where telegram_id=p_recipient) then raise exception 'Invalid gift'; end if;
  insert into public.premium_payments(telegram_payment_charge_id,telegram_id,plan,amount,currency,paid_at)
    values(p_charge,p_id,'gift_week',99,'XTR',now()) on conflict do nothing;
  if not found then return false; end if;
  insert into public.edu_awards(learner,kind,source,amount) values(p_recipient,'gift',p_charge,7);
  return true;
end $$;

-- Same ranking, tie-breaks and Moscow calendar as get_edu_weekly_leaderboard.
create function public.edu_rewards(p_id text,p_action text)
returns jsonb language plpgsql set search_path='' as $$
declare
  mon date:=date_trunc('week',now() at time zone 'Europe/Moscow')::date;
  until_ts timestamptz:=mon::timestamp at time zone 'Europe/Moscow';
  since_ts timestamptz:=until_ts-interval '168 hours';
  pos int; prize int:=0; days int:=0; extended timestamptz; allowance int;
begin
  perform pg_advisory_xact_lock(hashtextextended('premium:'||p_id,0));
  if not exists(select from public.learning_profiles where telegram_id=p_id) then raise exception 'Unknown account'; end if;
  -- At most five qualifying invitations per calendar month.
  select greatest(0,5-count(*)) into allowance from public.edu_awards where learner=p_id and kind='invite'
    and earned>=date_trunc('month',now() at time zone 'Europe/Moscow') at time zone 'Europe/Moscow';
  insert into public.edu_awards(learner,kind,source,amount)
    select p_id,'invite',i.newcomer,2 from public.edu_invites i
    join public.learning_profiles p on p.telegram_id=i.newcomer and p.role='student'
    where i.sponsor=p_id and not exists(select from public.edu_awards a where a.kind='invite' and a.source=i.newcomer and a.learner=p_id)
      and exists(select from public.learning_lesson_attempts l where l.telegram_id=i.newcomer
        and l.completed and l.lesson_key like '%:challenge' and l.completed_at>=i.joined)
    order by i.joined limit allowance on conflict do nothing;
  with scores as (
    select telegram_id,amount as points from public.learning_xp_events where created_at>=since_ts and created_at<until_ts
    union all select telegram_id,xp_amount from public.learning_battle_rewards where created_at>=since_ts and created_at<until_ts
  ), ranked as (
    select p.telegram_id,row_number() over(order by sum(points) desc,p.created_at,p.telegram_id) as place
    from scores join public.learning_profiles p using(telegram_id) where p.role='student'
    group by p.telegram_id,p.created_at having sum(points)>0
  ) select place into pos from ranked where telegram_id=p_id;
  if pos<=3 then
    prize:=(array[100,60,30])[pos];
    insert into public.edu_awards(learner,kind,source,amount,redeemed)
      values(p_id,'podium',mon::text,prize,now()) on conflict do nothing;
    if found then update public.learning_profiles set store_xp_balance=store_xp_balance+prize where telegram_id=p_id; end if;
  end if;
  if p_action='redeem' then
    if exists(select from public.premium_subscriptions where telegram_id=p_id and expires_at>now() and auto_renew)
      then return jsonb_build_object('success',false,'error','Дни сохранены. Активируй их после окончания подписки с автопродлением.'); end if;
    with claimed as (update public.edu_awards set redeemed=now() where learner=p_id and redeemed is null and kind in ('gift','invite') returning amount)
    select coalesce(sum(amount),0) into days from claimed;
    if days>0 then
      insert into public.premium_subscriptions as s(telegram_id,plan,expires_at,auto_renew,updated_at)
      values(p_id,'reward',now()+make_interval(days=>days),false,now())
      on conflict(telegram_id) do update set expires_at=greatest(now(),s.expires_at)+make_interval(days=>days),
        plan='reward',auto_renew=false,updated_at=now() returning expires_at into extended;
    end if;
  end if;
  return jsonb_build_object('success',true,'days',days,'until',extended,'place',pos,'prize',prize,
    'invited',(select count(*) from public.edu_invites i join public.learning_profiles p on p.telegram_id=i.newcomer where sponsor=p_id),
    'earned',(select count(*) from public.edu_awards where learner=p_id and kind='invite'),
    'pending',(select coalesce(sum(amount),0) from public.edu_awards where learner=p_id and redeemed is null),
    'gifts',(select count(*) from public.edu_awards where learner=p_id and kind='gift' and redeemed is null));
end $$;

create or replace function public.get_edu_campaign_stats(p_telegram_id text)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare result jsonb;
begin
  if not exists(select from public.learning_profiles where telegram_id=p_telegram_id and role in ('owner','admin')) then raise exception 'Not authorized'; end if;
  with visits as (
    select a.campaign_code,a.launch_count,a.first_seen_at,a.last_seen_at,
      exists(select from public.learning_lesson_attempts l where l.telegram_id=a.telegram_id and l.completed and l.completed_at>=a.first_seen_at) studied,
      (select sum(p.amount) from public.premium_payments p where p.telegram_id=a.telegram_id and p.plan<>'test_2m'
        and p.currency='XTR' and p.paid_at>=a.first_seen_at) spend
    from public.edu_campaign_attribution a join public.learning_profiles u using(telegram_id) where u.role='student'
  ), grouped as (
    select campaign_code,count(*) visitors,sum(launch_count) launches,count(*) filter(where studied) learners,
      count(spend) buyers,coalesce(sum(spend),0) stars,min(first_seen_at) first_seen_at,max(last_seen_at) last_seen_at
    from visits group by campaign_code
  ) select coalesce(jsonb_agg(g order by visitors desc),'[]'::jsonb) into result from grouped g;
  return jsonb_build_object('success',true,'campaigns',result);
end $$;

create function public.edu_finance(p_id text,period text,inputs jsonb)
returns jsonb language plpgsql set search_path='' as $$
declare d date; n bigint; costs jsonb;
begin
  if not exists(select from public.learning_profiles where telegram_id=p_id and role='owner') then raise exception 'Owner only'; end if;
  if period!~'^20[0-9]{2}-(0[1-9]|1[0-2])$' then raise exception 'Invalid month'; end if;
  d:=(period||'-01')::date;
  if inputs is not null then
    insert into public.edu_costs(month_start,per_star,ai,ads,other) values
      (d,(inputs->>'per_star')::numeric,(inputs->>'ai')::numeric,(inputs->>'ads')::numeric,(inputs->>'other')::numeric)
    on conflict(month_start) do update set per_star=excluded.per_star,ai=excluded.ai,ads=excluded.ads,other=excluded.other;
  end if;
  select to_jsonb(c) into costs from public.edu_costs c where month_start=d;
  select coalesce(sum(amount),0) into n from public.premium_payments where plan<>'test_2m' and currency='XTR'
    and paid_at>=d::timestamp at time zone 'Europe/Moscow' and paid_at<(d+interval '1 month') at time zone 'Europe/Moscow';
  return jsonb_build_object('success',true,'month',period,'stars',n,'costs',costs);
end $$;

revoke execute on function public.edu_record_once(text,uuid,jsonb), public.edu_preview(text,uuid,boolean),
  public.edu_invite(text,bigint), public.edu_gift(text,text,text,int,text), public.edu_rewards(text,text),
  public.get_edu_campaign_stats(text), public.edu_finance(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.edu_record_once(text,uuid,jsonb), public.edu_preview(text,uuid,boolean),
  public.edu_invite(text,bigint), public.edu_gift(text,text,text,int,text), public.edu_rewards(text,text),
  public.get_edu_campaign_stats(text), public.edu_finance(text,text,jsonb) to service_role;

create function public.edu_certificate(p_id text, p_course text, p_block int, p_score int)
returns jsonb language plpgsql set search_path='' as $$
declare cert jsonb;
begin
  if p_score is not null then
    insert into public.edu_certificates as c(learner,course,block_no,score)
    values(p_id,p_course,p_block,p_score) on conflict(learner,course,block_no)
    do update set score=excluded.score,issued=now() where excluded.score>c.score;
  end if;
  select jsonb_build_object('score',score,'issued',issued) into cert from public.edu_certificates
   where learner=p_id and course=p_course and block_no=p_block;
  return coalesce(cert,'{}'::jsonb)||jsonb_build_object('success',true);
end $$;
revoke all on function public.edu_certificate(text,text,int,int) from public,anon,authenticated;
grant execute on function public.edu_certificate(text,text,int,int) to service_role;
