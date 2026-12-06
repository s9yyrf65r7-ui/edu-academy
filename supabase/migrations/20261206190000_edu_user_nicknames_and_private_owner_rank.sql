create or replace function public.get_edu_weekly_leaderboard(p_telegram_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_start_local date := date_trunc('week', now() at time zone 'Europe/Moscow')::date;
  v_start timestamptz;
  v_end timestamptz;
  v_users jsonb;
begin
  if p_telegram_id is null or p_telegram_id !~ '^[0-9]{3,22}$' then
    raise exception 'Invalid Telegram user';
  end if;
  v_start := v_start_local::timestamp at time zone 'Europe/Moscow';
  v_end := (v_start_local + 7)::timestamp at time zone 'Europe/Moscow';
  with weekly_points as (
    select e.telegram_id, sum(e.amount)::bigint as points
    from public.learning_xp_events e
    where e.created_at >= v_start and e.created_at < v_end
    group by e.telegram_id
    union all
    select b.telegram_id, sum(b.xp_amount)::bigint as points
    from public.learning_battle_rewards b
    where b.created_at >= v_start and b.created_at < v_end
    group by b.telegram_id
  ),
  totals as (
    select telegram_id, sum(points)::bigint as weekly_xp
    from weekly_points group by telegram_id
  ),
  ranked as (
    select p.telegram_id, p.public_id, p.display_name, p.avatar_url, t.weekly_xp,
      row_number() over (order by t.weekly_xp desc, p.created_at asc, p.telegram_id asc)::integer as rank
    from totals t
    join public.learning_profiles p on p.telegram_id = t.telegram_id
    where p.role = 'student'
      and p.telegram_id <> '710446732'
      and t.weekly_xp > 0
  )
  select coalesce(jsonb_agg(to_jsonb(r) order by r.rank), '[]'::jsonb)
    into v_users
  from ranked r
  where r.rank <= 10 or r.telegram_id = p_telegram_id;
  return jsonb_build_object('success', true, 'week_start', v_start_local, 'week_end', v_start_local + 6, 'users', v_users);
end;
$$;
revoke all on function public.get_edu_weekly_leaderboard(text) from public, anon, authenticated;
grant execute on function public.get_edu_weekly_leaderboard(text) to service_role;
update public.learning_profiles
set display_name = 'Студент ' || lpad(public_id::text, 6, '0'),
    username = null,
    updated_at = now()
where telegram_id <> '710446732';
update public.learning_profiles
set display_name = 'Создатель EDU',
    username = null,
    updated_at = now()
where telegram_id = '710446732';
