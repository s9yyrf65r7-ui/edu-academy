create or replace function public.get_edu_admin_daily_stats(p_telegram_id text, p_timezone text default 'Europe/Moscow', p_days integer default 30)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare v_role text; v_tz text := coalesce(nullif(p_timezone,''),'Europe/Moscow'); v_days integer := greatest(1,least(coalesce(p_days,30),90)); v_rows jsonb; v_totals jsonb; v_insights jsonb;
begin
 select role into v_role from public.learning_profiles where telegram_id=p_telegram_id;
 if coalesce(v_role,'') not in ('owner','admin') then return jsonb_build_object('success',false,'error','Недостаточно прав.'); end if;
 if not exists(select 1 from pg_timezone_names where name=v_tz) then v_tz:='Europe/Moscow'; end if;
 with calendar as (
  select (now() at time zone v_tz)::date-g.n as day from generate_series(v_days-1,0,-1) g(n)
 ), sessions as (
  select (started_at at time zone v_tz)::date as day,count(*)::bigint as visits,count(distinct telegram_id)::bigint as visitors
  from public.learning_user_sessions
  where started_at >= (((now() at time zone v_tz)::date-(v_days-1))::timestamp at time zone v_tz) group by 1
 ), signups as (
  select (created_at at time zone v_tz)::date as day,count(*)::bigint as registrations
  from public.learning_profiles
  where created_at >= (((now() at time zone v_tz)::date-(v_days-1))::timestamp at time zone v_tz) group by 1
 ), payments as (
  select (paid_at at time zone v_tz)::date as day,count(*)::bigint as payments,count(distinct telegram_id)::bigint as buyers,
   coalesce(sum(amount) filter(where currency='XTR'),0)::bigint as stars
  from public.premium_payments
  where paid_at >= (((now() at time zone v_tz)::date-(v_days-1))::timestamp at time zone v_tz) and plan <> 'test_2m' group by 1
 )
 select coalesce(jsonb_agg(jsonb_build_object('date',c.day,'visits',coalesce(s.visits,0),'visitors',coalesce(s.visitors,0),'registrations',coalesce(r.registrations,0),'payments',coalesce(p.payments,0),'buyers',coalesce(p.buyers,0),'stars',coalesce(p.stars,0)) order by c.day desc),'[]'::jsonb)
 into v_rows from calendar c left join sessions s using(day) left join signups r using(day) left join payments p using(day);
 select jsonb_build_object('visits',coalesce(sum((x->>'visits')::bigint),0),'visitors',coalesce(sum((x->>'visitors')::bigint),0),'registrations',coalesce(sum((x->>'registrations')::bigint),0),'payments',coalesce(sum((x->>'payments')::bigint),0),'buyers',coalesce(sum((x->>'buyers')::bigint),0),'stars',coalesce(sum((x->>'stars')::bigint),0),'active_subscriptions',(select count(*) from public.premium_subscriptions where expires_at>now())) into v_totals from jsonb_array_elements(v_rows) x;
 -- One fact row per learner. D1/D7/D30 use full calendar days in the report time zone.
 with audience as materialized (
   select p.telegram_id as id,p.created_at as joined,
     (now() at time zone v_tz)::date-(p.created_at at time zone v_tz)::date as age
   from public.learning_profiles p
   where coalesce(p.role,'student') not in ('owner','admin')
 ), cohort as materialized (
   select a.* from audience a where age between 0 and 89
 ), returns_by_day as (
   select distinct c.id,(s.started_at at time zone v_tz)::date-(c.joined at time zone v_tz)::date as d
   from cohort c join public.learning_user_sessions s on s.telegram_id=c.id
   where s.started_at>=c.joined
 ), retention as (
   select n,count(c.id) as eligible,count(r.id) as retained
   from (values (1),(7),(30)) as days(n)
   left join cohort c on c.age>n
   left join returns_by_day r on r.id=c.id and r.d=n
   group by n
 ), progress as (
   select c.id,
     bool_or(l.lesson_key like '%:learn') as learned,
     bool_or(l.lesson_key like '%:practice') as practised,
     count(distinct l.lesson_key) filter(where l.lesson_key like '%:challenge') as finished
   from cohort c left join public.learning_lesson_attempts l on l.telegram_id=c.id and l.completed
    and l.completed_at>=c.joined and l.completed_at<c.joined+interval '168 hours'
   where c.joined<=now()-interval '168 hours'
   group by c.id
 ), signals as materialized (
   select a.id,a.joined, u.state->>'edu_signal_hearts' as hearts, u.state->>'edu_signal_daily' as daily,
     u.state->>'edu_signal_text' as chat, u.state->>'edu_signal_voice' as voice
   from audience a join public.user_app_state u on u.telegram_id=a.id
 ), blocks as (
   select id,joined,kind,
     case when stamp ~ '^[0-9]{13}$' then to_timestamp(stamp::double precision/1000) end as seen
   from signals cross join lateral (values('hearts',hearts),('daily',daily)) b(kind,stamp)
 ), outcomes as (
   select kind,count(*) as seen,count(*) filter(where seen<=now()-interval '24 hours') as eligible,
     count(*) filter(where seen<=now()-interval '24 hours' and exists(
       select 1 from public.learning_user_sessions s where s.telegram_id=b.id
       and s.started_at>b.seen and s.started_at<=b.seen+interval '24 hours'
     )) as returned,
     count(*) filter(where seen<=now()-interval '24 hours' and exists(
       select 1 from public.premium_payments p where p.telegram_id=b.id and p.plan<>'test_2m'
       and p.paid_at>b.seen and p.paid_at<=b.seen+interval '24 hours'
     )) as paid
   from blocks b where seen between greatest(joined-interval '5 minutes',now()-interval '90 days') and now()
   group by kind
 ), samples as (
   select kind,regexp_match(sample,'^([0-9]{13})-([0-9]{1,6})-([0-9]{1,6})$') as m
   from signals cross join lateral (values('text',chat),('voice',voice)) s(kind,sample)
 ), latency as (
   select kind,count(*) as samples,
    round(percentile_cont(0.5) within group (order by m[2]::int)) as first_ms,
    round(percentile_cont(0.5) within group (order by m[3]::int)) as full_ms
   from samples where to_timestamp(m[1]::double precision/1000) between now()-interval '30 days' and now()
    and m[2]::int between 1 and m[3]::int and m[3]::int<=300000
   group by kind
 )
 select jsonb_build_object(
   'retention',(select jsonb_agg(to_jsonb(r) order by n) from retention r),
   'conversion',(select jsonb_build_object('joined',count(*),'paid',count(*) filter(where exists(
     select 1 from public.premium_payments p where p.telegram_id=c.id and p.plan<>'test_2m' and p.paid_at>=c.joined
   ))) from cohort c),
   'first_week',(select jsonb_build_array(count(*),count(*) filter(where learned),
     count(*) filter(where learned and practised),count(*) filter(where learned and practised and finished>=1),
     count(*) filter(where learned and practised and finished>=2)) from progress),
   'limits',coalesce((select jsonb_object_agg(kind,to_jsonb(o)) from outcomes o),'{}'::jsonb),
   'latency',coalesce((select jsonb_object_agg(kind,to_jsonb(l)) from latency l),'{}'::jsonb)
 ) into v_insights;
 return jsonb_build_object('success',true,'insights',v_insights,'days',v_rows,'totals',v_totals,'timezone',v_tz,'period_days',v_days);
end; $$;
revoke all on function public.get_edu_admin_daily_stats(text,text,integer) from public,anon,authenticated;
grant execute on function public.get_edu_admin_daily_stats(text,text,integer) to service_role;
