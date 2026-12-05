-- Close the NULL-role authorization edge case and count only live sessions as online.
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

  if coalesce(v_role, '') not in ('owner','admin') then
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
    'online', count(*) filter (where is_online),
    'total_visits', coalesce(sum(visits), 0),
    'total_seconds', coalesce(sum(total_seconds), 0)
  ) into v_totals
  from (
    select p.telegram_id,
      coalesce(s.visits, 0) as visits,
      coalesce(s.total_seconds, 0) as total_seconds,
      coalesce(s.is_online, false) as is_online
    from public.learning_profiles p
    left join lateral (
      select count(*) as visits, sum(duration_seconds) as total_seconds,
        bool_or(ended_at is null and not is_paused and last_seen_at >= now() - interval '2 minutes') as is_online
      from public.learning_user_sessions us where us.telegram_id = p.telegram_id
    ) s on true
  ) t;

  return jsonb_build_object('success', true, 'users', v_users, 'totals', v_totals);
end;
$$;
