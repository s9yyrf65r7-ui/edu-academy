create table if not exists public.learning_quest_claims (
  id uuid primary key default gen_random_uuid(),
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  quest_type text not null check (quest_type in ('daily','weekly','task')),
  quest_id text not null,
  period text not null,
  reward integer not null check (reward > 0),
  claimed_at timestamptz not null default now(),
  unique (telegram_id, quest_type, quest_id, period)
);

create index if not exists learning_quest_claims_user_claimed_idx
  on public.learning_quest_claims (telegram_id, claimed_at desc);

alter table public.learning_quest_claims enable row level security;
revoke all on public.learning_quest_claims from anon, authenticated;
grant all on public.learning_quest_claims to service_role;

create or replace function public.claim_edu_quest_reward(
  p_telegram_id text,
  p_quest_type text,
  p_quest_id text,
  p_period text
) returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_profile public.learning_profiles%rowtype;
  v_today date;
  v_week_start date;
  v_period text;
  v_start timestamptz;
  v_end timestamptz;
  v_metric text;
  v_target integer;
  v_reward integer;
  v_progress integer := 0;
  v_event_count integer := 0;
  v_existing public.learning_quest_claims%rowtype;
begin
  if p_telegram_id is null or length(p_telegram_id) < 3 or length(p_telegram_id) > 22
     or p_telegram_id !~ '^[0-9]+$'
     or p_quest_type not in ('daily','weekly','task')
     or p_quest_id is null or length(p_quest_id) > 64 then
    return jsonb_build_object('success',false,'error','Некорректное задание.');
  end if;

  select * into v_profile
  from public.learning_profiles
  where telegram_id = p_telegram_id
  for update;

  if not found then
    return jsonb_build_object('success',false,'error','Профиль не найден.');
  end if;

  v_today := (now() at time zone v_profile.timezone)::date;
  v_week_start := date_trunc('week', v_today::timestamp)::date;

  if p_quest_type = 'daily' then
    v_period := to_char(v_today,'YYYY-MM-DD');
    v_start := v_today::timestamp at time zone v_profile.timezone;
    v_end := (v_today + 1)::timestamp at time zone v_profile.timezone;
  elsif p_quest_type = 'weekly' then
    v_period := to_char(v_today,'IYYY-"W"IW');
    v_start := v_week_start::timestamp at time zone v_profile.timezone;
    v_end := (v_week_start + 7)::timestamp at time zone v_profile.timezone;
  else
    v_period := to_char(v_today,'YYYY-MM-DD');
    v_start := v_today::timestamp at time zone v_profile.timezone;
    v_end := (v_today + 1)::timestamp at time zone v_profile.timezone;
  end if;

  if p_period is distinct from v_period then
    return jsonb_build_object('success',false,'error','Период задания уже закончился. Обнови задания.');
  end if;

  if p_quest_type = 'daily' then
    case p_quest_id
      when 'daily_lesson' then v_metric := 'lessons'; v_target := 1; v_reward := 20;
      when 'daily_three_lessons' then v_metric := 'lessons'; v_target := 3; v_reward := 40;
      when 'daily_xp' then v_metric := 'xp'; v_target := 50; v_reward := 25;
      else return jsonb_build_object('success',false,'error','Это задание больше не поддерживается.');
    end case;
  elsif p_quest_type = 'weekly' then
    case p_quest_id
      when 'weekly_lessons' then v_metric := 'lessons'; v_target := 15; v_reward := 150;
      when 'weekly_xp' then v_metric := 'xp'; v_target := 500; v_reward := 120;
      when 'weekly_streak' then v_metric := 'active_days'; v_target := 5; v_reward := 100;
      when 'weekly_perfect' then v_metric := 'perfect'; v_target := 5; v_reward := 150;
      else return jsonb_build_object('success',false,'error','Это задание больше не поддерживается.');
    end case;
  else
    case p_quest_id
      when 'one_lesson' then v_metric := 'lessons'; v_target := 1; v_reward := 10;
      when 'three_lessons' then v_metric := 'lessons'; v_target := 3; v_reward := 20;
      when 'earn_xp' then v_metric := 'xp'; v_target := 20; v_reward := 10;
      else return jsonb_build_object('success',false,'error','Это задание больше не поддерживается.');
    end case;
  end if;

  if v_metric = 'lessons' then
    select count(distinct lesson_key)::integer into v_progress
    from public.learning_lesson_attempts
    where telegram_id = p_telegram_id and completed
      and completed_at >= v_start and completed_at < v_end;
  elsif v_metric = 'xp' then
    select coalesce(sum(amount),0)::integer into v_progress
    from public.learning_xp_events
    where telegram_id = p_telegram_id and source = 'lesson_stage'
      and created_at >= v_start and created_at < v_end;
  elsif v_metric = 'active_days' then
    select count(*)::integer into v_progress
    from public.learning_activity_days
    where telegram_id = p_telegram_id
      and activity_date >= v_week_start and activity_date < v_week_start + 7;
  elsif v_metric = 'perfect' then
    select count(distinct lesson_key)::integer into v_progress
    from public.learning_lesson_attempts
    where telegram_id = p_telegram_id and completed and score >= 90
      and completed_at >= v_start and completed_at < v_end;
  end if;

  if v_progress < v_target then
    return jsonb_build_object('success',false,'error','Сервер пока не подтверждает выполнение задания. Заверши нужное количество уроков и попробуй снова.','progress',v_progress,'target',v_target);
  end if;

  insert into public.learning_quest_claims (telegram_id,quest_type,quest_id,period,reward)
  values (p_telegram_id,p_quest_type,p_quest_id,v_period,v_reward)
  on conflict (telegram_id,quest_type,quest_id,period) do nothing;

  get diagnostics v_event_count = row_count;
  if v_event_count = 0 then
    select * into v_existing from public.learning_quest_claims
    where telegram_id=p_telegram_id and quest_type=p_quest_type
      and quest_id=p_quest_id and period=v_period;
    return jsonb_build_object('success',true,'already_claimed',true,'reward',v_existing.reward,
      'xp',v_profile.xp,'store_xp_balance',v_profile.store_xp_balance);
  end if;

  insert into public.learning_xp_events (telegram_id,source,source_id,amount)
  values (p_telegram_id,'quest',p_quest_type || ':' || p_quest_id || ':' || v_period,v_reward);

  update public.learning_profiles
  set xp = xp + v_reward,
      store_xp_balance = store_xp_balance + v_reward,
      updated_at = now()
  where telegram_id = p_telegram_id
  returning * into v_profile;

  update public.learning_activity_days
  set xp_earned = xp_earned + v_reward
  where telegram_id = p_telegram_id and activity_date = v_today;

  return jsonb_build_object('success',true,'already_claimed',false,'reward',v_reward,
    'xp',v_profile.xp,'store_xp_balance',v_profile.store_xp_balance);
end;
$function$;

revoke all on function public.claim_edu_quest_reward(text,text,text,text) from public, anon, authenticated;
grant execute on function public.claim_edu_quest_reward(text,text,text,text) to service_role;
