-- Private session telemetry and owner-only user directory for EDU Academy.
create table if not exists public.learning_user_sessions (
  id bigint generated always as identity primary key,
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  session_id uuid not null,
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_seconds bigint not null default 0 check (duration_seconds >= 0),
  is_paused boolean not null default false,
  constraint learning_user_sessions_user_session_uidx unique (telegram_id, session_id)
);

create index if not exists learning_user_sessions_user_started_idx
  on public.learning_user_sessions (telegram_id, started_at desc);
create index if not exists learning_user_sessions_last_seen_idx
  on public.learning_user_sessions (last_seen_at desc)
  where ended_at is null;

alter table public.learning_user_sessions enable row level security;
revoke all on public.learning_user_sessions from public, anon, authenticated;
grant all on public.learning_user_sessions to service_role;

create or replace function public.track_edu_user_session(
  p_telegram_id text,
  p_session_id uuid,
  p_event text
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_session public.learning_user_sessions%rowtype;
  v_added bigint := 0;
begin
  if p_telegram_id is null or p_telegram_id = '' or p_session_id is null
     or p_event not in ('start','heartbeat','pause','resume','end') then
    return jsonb_build_object('success', false, 'error', 'Invalid session event');
  end if;

  if p_event = 'start' then
    insert into public.learning_user_sessions (telegram_id, session_id)
    values (p_telegram_id, p_session_id)
    on conflict (telegram_id, session_id) do nothing;
  elsif p_event = 'heartbeat' then
    update public.learning_user_sessions
    set duration_seconds = duration_seconds +
          least(90::bigint, greatest(0::bigint, floor(extract(epoch from (now() - last_seen_at)))::bigint)),
        last_seen_at = now()
    where telegram_id = p_telegram_id and session_id = p_session_id
      and ended_at is null and is_paused = false;
  elsif p_event = 'pause' then
    update public.learning_user_sessions
    set duration_seconds = duration_seconds +
          least(90::bigint, greatest(0::bigint, floor(extract(epoch from (now() - last_seen_at)))::bigint)),
        last_seen_at = now(), is_paused = true
    where telegram_id = p_telegram_id and session_id = p_session_id
      and ended_at is null and is_paused = false;
  elsif p_event = 'resume' then
    update public.learning_user_sessions
    set last_seen_at = now(), is_paused = false
    where telegram_id = p_telegram_id and session_id = p_session_id
      and ended_at is null and is_paused = true;
  elsif p_event = 'end' then
    update public.learning_user_sessions
    set duration_seconds = duration_seconds +
          case when is_paused then 0 else
            least(90::bigint, greatest(0::bigint, floor(extract(epoch from (now() - last_seen_at)))::bigint))
          end,
        last_seen_at = now(), ended_at = now(), is_paused = false
    where telegram_id = p_telegram_id and session_id = p_session_id
      and ended_at is null;
  end if;

  select * into v_session
  from public.learning_user_sessions
  where telegram_id = p_telegram_id and session_id = p_session_id;

  if not found then
    return jsonb_build_object('success', false, 'error', 'Session not found');
  end if;

  return jsonb_build_object('success', true, 'duration_seconds', v_session.duration_seconds);
end;
$$;

create or replace function public.get_edu_admin_users(p_telegram_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_users jsonb;
  v_totals jsonb;
begin
  select role into v_role
  from public.learning_profiles
  where telegram_id = p_telegram_id;

  if v_role not in ('owner','admin') then
    return jsonb_build_object('success', false, 'error', 'Недостаточно прав.');
  end if;

  select coalesce(jsonb_agg(to_jsonb(u) order by u.public_id), '[]'::jsonb)
  into v_users
  from (
    select
      p.public_id,
      p.display_name,
      p.username,
      p.avatar_url,
      p.role,
      p.xp,
      p.current_streak,
      p.longest_streak,
      p.created_at,
      coalesce(s.visits, 0)::bigint as visits,
      coalesce(s.total_seconds, 0)::bigint as total_seconds,
      coalesce(s.week_seconds, 0)::bigint as week_seconds,
      coalesce(s.month_seconds, 0)::bigint as month_seconds,
      s.last_seen_at,
      coalesce(s.is_online, false) as is_online,
      coalesce(a.lessons_completed, 0)::bigint as lessons_completed,
      coalesce(a.study_minutes, 0)::bigint as study_minutes,
      dense_rank() over (order by p.xp desc, p.created_at asc) as rating
    from public.learning_profiles p
    left join lateral (
      select
        count(*) as visits,
        coalesce(sum(duration_seconds), 0) as total_seconds,
        coalesce(sum(duration_seconds) filter (where started_at >= now() - interval '7 days'), 0) as week_seconds,
        coalesce(sum(duration_seconds) filter (where started_at >= now() - interval '30 days'), 0) as month_seconds,
        max(last_seen_at) as last_seen_at,
        bool_or(ended_at is null and not is_paused and last_seen_at >= now() - interval '2 minutes') as is_online
      from public.learning_user_sessions us
      where us.telegram_id = p.telegram_id
    ) s on true
    left join lateral (
      select coalesce(sum(lessons_completed), 0) as lessons_completed,
             coalesce(sum(minutes_studied), 0) as study_minutes
      from public.learning_activity_days ad
      where ad.telegram_id = p.telegram_id
    ) a on true
  ) u;

  select jsonb_build_object(
    'users', count(*),
    'online', count(*) filter (where last_seen_at >= now() - interval '2 minutes'),
    'total_visits', coalesce(sum(visits), 0),
    'total_seconds', coalesce(sum(total_seconds), 0)
  ) into v_totals
  from (
    select p.telegram_id,
      coalesce(s.visits, 0) as visits,
      coalesce(s.total_seconds, 0) as total_seconds,
      s.last_seen_at
    from public.learning_profiles p
    left join lateral (
      select count(*) as visits, sum(duration_seconds) as total_seconds, max(last_seen_at) as last_seen_at
      from public.learning_user_sessions us where us.telegram_id = p.telegram_id
    ) s on true
  ) t;

  return jsonb_build_object('success', true, 'users', v_users, 'totals', v_totals);
end;
$$;

revoke all on function public.track_edu_user_session(text, uuid, text) from public, anon, authenticated;
revoke all on function public.get_edu_admin_users(text) from public, anon, authenticated;
grant execute on function public.track_edu_user_session(text, uuid, text) to service_role;
grant execute on function public.get_edu_admin_users(text) to service_role;
