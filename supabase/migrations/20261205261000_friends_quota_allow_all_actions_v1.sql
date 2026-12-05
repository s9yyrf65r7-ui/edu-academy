create or replace function public.consume_friends_quota(p_telegram_id text, p_action text)
returns boolean
language plpgsql
set search_path to 'public', 'pg_temp'
as $function$
declare
  v_minute_count integer;
  v_search_count integer;
  v_send_count integer;
  v_battle_count integer;
  v_minute_bucket timestamptz := date_trunc('minute', now());
  v_day_bucket date := (now() at time zone 'UTC')::date;
begin
  if p_telegram_id is null or length(p_telegram_id) < 3 or length(p_telegram_id) > 22
     or p_telegram_id !~ '^[0-9]+$'
     or p_action not in (
       'list','search','send','respond','remove','profile','leaderboard',
       'battle_create','battle_accept','battle_decline','battle_cancel',
       'battle_state','battle_answer','battle_list'
     ) then
    return false;
  end if;

  insert into public.friends_api_usage
    (telegram_id, minute_bucket, minute_count, search_minute_count, day_bucket, send_day_count, battle_day_count, updated_at)
  values
    (p_telegram_id, v_minute_bucket, 1,
     case when p_action='search' then 1 else 0 end,
     v_day_bucket,
     case when p_action='send' then 1 else 0 end,
     case when p_action='battle_create' then 1 else 0 end,
     now())
  on conflict (telegram_id) do update set
    minute_count = case
      when public.friends_api_usage.minute_bucket = excluded.minute_bucket
      then public.friends_api_usage.minute_count + 1 else 1 end,
    search_minute_count = case
      when public.friends_api_usage.minute_bucket = excluded.minute_bucket
      then public.friends_api_usage.search_minute_count + case when p_action='search' then 1 else 0 end
      else case when p_action='search' then 1 else 0 end end,
    minute_bucket = excluded.minute_bucket,
    send_day_count = case
      when public.friends_api_usage.day_bucket = excluded.day_bucket
      then public.friends_api_usage.send_day_count + case when p_action='send' then 1 else 0 end
      else case when p_action='send' then 1 else 0 end end,
    battle_day_count = case
      when public.friends_api_usage.day_bucket = excluded.day_bucket
      then public.friends_api_usage.battle_day_count + case when p_action='battle_create' then 1 else 0 end
      else case when p_action='battle_create' then 1 else 0 end end,
    day_bucket = excluded.day_bucket,
    updated_at = now()
  returning minute_count, search_minute_count, send_day_count, battle_day_count
  into v_minute_count, v_search_count, v_send_count, v_battle_count;

  return v_minute_count <= 60 and v_search_count <= 20
    and v_send_count <= 20 and v_battle_count <= 10;
end;
$function$;

revoke all on function public.consume_friends_quota(text,text) from public, anon, authenticated;
grant execute on function public.consume_friends_quota(text,text) to service_role;
