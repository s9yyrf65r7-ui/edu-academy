create or replace function public.get_edu_quest_state(p_telegram_id text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_profile public.learning_profiles%rowtype;
  v_today date;
  v_week_start date;
  v_day_start timestamptz;
  v_day_end timestamptz;
  v_week_end timestamptz;
  v_week_start_ts timestamptz;
  v_daily_lessons integer := 0;
  v_daily_xp integer := 0;
  v_weekly_lessons integer := 0;
  v_weekly_xp integer := 0;
  v_active_days integer := 0;
  v_perfect integer := 0;
  v_daily_claimed jsonb := '[]'::jsonb;
  v_weekly_claimed jsonb := '[]'::jsonb;
  v_task_claimed jsonb := '[]'::jsonb;
  v_day_key text;
  v_week_key text;
begin
  if p_telegram_id is null or length(p_telegram_id) < 3 or length(p_telegram_id) > 22
     or p_telegram_id !~ '^[0-9]+$' then
    return jsonb_build_object('success',false,'error','Некорректный профиль.');
  end if;
  select * into v_profile from public.learning_profiles where telegram_id = p_telegram_id;
  if not found then return jsonb_build_object('success',false,'error','Профиль не найден.'); end if;

  v_today := (now() at time zone v_profile.timezone)::date;
  v_week_start := date_trunc('week', v_today::timestamp)::date;
  v_day_start := v_today::timestamp at time zone v_profile.timezone;
  v_day_end := (v_today + 1)::timestamp at time zone v_profile.timezone;
  v_week_start_ts := v_week_start::timestamp at time zone v_profile.timezone;
  v_week_end := (v_week_start + 7)::timestamp at time zone v_profile.timezone;
  v_day_key := to_char(v_today,'YYYY-MM-DD');
  v_week_key := to_char(v_today,'IYYY-"W"IW');

  select count(distinct lesson_key)::integer into v_daily_lessons
  from public.learning_lesson_attempts where telegram_id=p_telegram_id and completed
    and completed_at >= v_day_start and completed_at < v_day_end;
  select coalesce(sum(amount),0)::integer into v_daily_xp
  from public.learning_xp_events where telegram_id=p_telegram_id and source='lesson_stage'
    and created_at >= v_day_start and created_at < v_day_end;
  select count(distinct lesson_key)::integer into v_weekly_lessons
  from public.learning_lesson_attempts where telegram_id=p_telegram_id and completed
    and completed_at >= v_week_start_ts and completed_at < v_week_end;
  select coalesce(sum(amount),0)::integer into v_weekly_xp
  from public.learning_xp_events where telegram_id=p_telegram_id and source='lesson_stage'
    and created_at >= v_week_start_ts and created_at < v_week_end;
  select count(*)::integer into v_active_days
  from public.learning_activity_days where telegram_id=p_telegram_id
    and activity_date >= v_week_start and activity_date < v_week_start + 7;
  select count(distinct lesson_key)::integer into v_perfect
  from public.learning_lesson_attempts where telegram_id=p_telegram_id and completed and score >= 90
    and completed_at >= v_week_start_ts and completed_at < v_week_end;

  select coalesce(jsonb_agg(quest_id), '[]'::jsonb) into v_daily_claimed
  from public.learning_quest_claims where telegram_id=p_telegram_id and quest_type='daily' and period=v_day_key;
  select coalesce(jsonb_agg(quest_id), '[]'::jsonb) into v_weekly_claimed
  from public.learning_quest_claims where telegram_id=p_telegram_id and quest_type='weekly' and period=v_week_key;
  select coalesce(jsonb_agg(quest_id), '[]'::jsonb) into v_task_claimed
  from public.learning_quest_claims where telegram_id=p_telegram_id and quest_type='task' and period=v_day_key;

  return jsonb_build_object(
    'success',true,
    'daily',jsonb_build_object('period',v_day_key,'metrics',jsonb_build_object('lessons',v_daily_lessons,'xp',v_daily_xp),'claimed',v_daily_claimed),
    'weekly',jsonb_build_object('period',v_week_key,'metrics',jsonb_build_object('lessons',v_weekly_lessons,'xp',v_weekly_xp,'activeDays',v_active_days,'highAccuracyLessons',v_perfect),'claimed',v_weekly_claimed),
    'tasks',jsonb_build_object('period',v_day_key,'metrics',jsonb_build_object('lessons',v_daily_lessons,'xp',v_daily_xp),'claimed',v_task_claimed)
  );
end;
$function$;
revoke all on function public.get_edu_quest_state(text) from public, anon, authenticated;
grant execute on function public.get_edu_quest_state(text) to service_role;
