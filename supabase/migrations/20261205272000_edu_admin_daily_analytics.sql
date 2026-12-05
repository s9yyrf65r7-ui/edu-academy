create or replace function public.get_edu_admin_daily_stats(p_telegram_id text, p_timezone text default 'Europe/Moscow', p_days integer default 30)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare v_role text; v_tz text := coalesce(nullif(p_timezone,''),'Europe/Moscow'); v_days integer := greatest(1,least(coalesce(p_days,30),90)); v_rows jsonb; v_totals jsonb;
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
 return jsonb_build_object('success',true,'days',v_rows,'totals',v_totals,'timezone',v_tz,'period_days',v_days);
end; $$;
revoke all on function public.get_edu_admin_daily_stats(text,text,integer) from public,anon,authenticated;
grant execute on function public.get_edu_admin_daily_stats(text,text,integer) to service_role;
