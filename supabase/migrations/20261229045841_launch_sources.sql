-- Bot starts are not registrations. Keep the first source until an authenticated app launch.
create table public.edu_bot_starts (
 telegram_id text primary key check (telegram_id ~ '^[0-9]{1,22}$'),
 source_code text check (source_code ~ '^[a-z0-9_-]{1,48}$'),
 started_at timestamptz not null default now(), opened_at timestamptz
);
alter table public.edu_bot_starts enable row level security;
revoke all on public.edu_bot_starts from public, anon, authenticated;
grant select,insert,update,delete on public.edu_bot_starts to service_role;

create function public.edu_record_start(p_id text, p_source text)
returns boolean language sql security invoker set search_path='' as $$
  insert into public.edu_bot_starts as b (telegram_id,source_code)
    select p_id,p_source where not exists(
      select from public.learning_profiles where telegram_id=p_id and role in ('owner','admin'))
    on conflict (telegram_id) do update set source_code=excluded.source_code,started_at=now()
      where b.opened_at is null and b.source_code is null and excluded.source_code is not null
    returning true;
$$;

-- Caller passes only Telegram's signed start_param. Deduplicate retries by session ID.
create function public.edu_open_app(p_id text,p_session uuid,p_source text)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare src text;
begin
  if not exists(select from public.learning_profiles where telegram_id=p_id and role='student') then
    return jsonb_build_object('success',true,'ignored',true);
  end if;
  insert into public.learning_user_sessions(telegram_id,session_id) values(p_id,p_session)
    on conflict(telegram_id,session_id) do nothing;
  if not found then return jsonb_build_object('success',true); end if;
  update public.edu_bot_starts set opened_at=now()
    where telegram_id=p_id and opened_at is null and started_at>=now()-interval '7 days'
    returning source_code into src;
  if p_source ~ '^[a-z0-9_-]{1,48}$' and p_source !~ '^ref_[0-9]+$' then src:=p_source; end if;
  if src is not null then perform public.track_edu_campaign_attribution(p_id,src); end if;
  return jsonb_build_object('success',true);
end $$;
revoke all on function public.edu_record_start(text,text),public.edu_open_app(text,uuid,text) from public,anon,authenticated;
grant execute on function public.edu_record_start(text,text),public.edu_open_app(text,uuid,text) to service_role;
