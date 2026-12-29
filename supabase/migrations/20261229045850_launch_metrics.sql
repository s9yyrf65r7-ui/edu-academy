-- Counts only. The report timezone is fixed for comparing placements on the same day.
create function public.edu_launch_metrics(p_id text)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  midnight timestamptz:=date_trunc('day',now() at time zone 'Europe/Moscow') at time zone 'Europe/Moscow';
  today jsonb; last_steps jsonb; health jsonb;
begin
  if not exists(select from public.learning_profiles where telegram_id=p_id and role in ('owner','admin')) then
    raise exception 'Staff only';
  end if;
  with cohort as materialized (
    select p.telegram_id, p.created_at,
      exists(select from public.edu_campaign_attribution c where c.telegram_id=p.telegram_id
        and c.first_seen_at>=midnight) as tagged
    from public.learning_profiles p where p.role='student' and p.created_at>=midnight
  ), steps as (
    select c.telegram_id,bool_or(l.completed) as passed,
      bool_or(l.completed and l.lesson_key like '%:challenge') as finished
    from cohort c join public.learning_lesson_attempts l using(telegram_id)
    where l.completed_at>=c.created_at group by c.telegram_id
  ), paid as (
    select c.telegram_id, sum(p.amount) as stars from cohort c join public.premium_payments p using(telegram_id)
    where p.plan<>'test_2m' and p.currency='XTR' and p.paid_at>=c.created_at group by c.telegram_id
  )
  select jsonb_build_object(
    'date',(midnight at time zone 'Europe/Moscow')::date,
    'new',count(*),'tagged',count(*) filter(where c.tagged),
    'stage',count(*) filter(where s.passed),'topic',count(*) filter(where s.finished),
    'buyers',count(p.stars),'stars',coalesce(sum(p.stars),0),
    'bot',(select count(*) from public.edu_bot_starts where started_at>=midnight),
    'opened',(select count(*) from public.edu_bot_starts where started_at>=midnight and opened_at is not null)
  ) into today from cohort c left join steps s using(telegram_id) left join paid p using(telegram_id);

  -- One most recent attempted stage per learner. Inactivity is not proof of abandonment.
  with latest as (
    select distinct on (l.telegram_id) l.telegram_id,l.lesson_key,
      coalesce(l.completed_at,l.started_at) as at_time
    from public.learning_lesson_attempts l join public.learning_profiles p using(telegram_id)
    where p.role='student' and coalesce(l.completed_at,l.started_at)>=now()-interval '30 days'
    order by l.telegram_id,coalesce(l.completed_at,l.started_at) desc,l.lesson_key
  ), paused as (
    select lesson_key,count(*) as students from latest l
    where at_time<now()-interval '24 hours'
      and lesson_key ~ '^(en|de|es|fr|zh):[A-Z0-9 @v]+:unit-[0-9]+:(learn|practice|challenge)$'
      and not exists(select from public.learning_user_sessions s where s.telegram_id=l.telegram_id
        and s.last_seen_at>now()-interval '24 hours')
    group by lesson_key order by students desc,lesson_key limit 5
  ) select coalesce(jsonb_agg(to_jsonb(p) order by students desc,lesson_key),'[]'::jsonb) into last_steps from paused p;

  select jsonb_build_object(
    'used',coalesce(d.used,0),'cap',coalesce(d.max_units,2000),'refused',coalesce(d.rejected,0),
    'copy',s.saved_at,'copy_ok',coalesce(s.state='ok' and s.saved_at>now()-interval '26 hours',false),
    'bursts',(select count(distinct learner) from edu_ops.windows
      where bucket>=now()-interval '15 minutes' and hits>case kind when 'sync' then 180 when 'tutor' then 48 else 12 end)
  ) into health from (select 1) x left join edu_ops.ai_daily d on d.day=(now() at time zone 'UTC')::date
    left join edu_ops.snapshot_status s on s.singleton;
  return jsonb_build_object('today',today,'paused',last_steps,'health',health);
end $$;
revoke all on function public.edu_launch_metrics(text) from public,anon,authenticated;
grant execute on function public.edu_launch_metrics(text) to service_role;
