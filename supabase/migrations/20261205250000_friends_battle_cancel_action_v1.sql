CREATE OR REPLACE FUNCTION public.consume_friends_quota(p_telegram_id text, p_action text)
 RETURNS boolean
 LANGUAGE plpgsql
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_minute_count integer;
  v_search_count integer;
  v_send_count integer;
  v_battle_count integer;
  v_minute_bucket timestamptz := date_trunc('minute', now());
  v_day_bucket date := (now() AT TIME ZONE 'UTC')::date;
BEGIN
  IF p_telegram_id IS NULL OR length(p_telegram_id) < 3 OR length(p_telegram_id) > 22
     OR p_telegram_id !~ '^[0-9]+$'
     OR p_action NOT IN ('list','search','send','respond','battle_create','battle_accept','battle_decline','battle_cancel','battle_state','battle_answer','battle_list') THEN
    RETURN false;
  END IF;

  INSERT INTO public.friends_api_usage
    (telegram_id, minute_bucket, minute_count, search_minute_count, day_bucket, send_day_count, battle_day_count, updated_at)
  VALUES
    (p_telegram_id, v_minute_bucket, 1,
     CASE WHEN p_action='search' THEN 1 ELSE 0 END,
     v_day_bucket,
     CASE WHEN p_action='send' THEN 1 ELSE 0 END,
     CASE WHEN p_action='battle_create' THEN 1 ELSE 0 END,
     now())
  ON CONFLICT (telegram_id) DO UPDATE SET
    minute_count = CASE
      WHEN public.friends_api_usage.minute_bucket = EXCLUDED.minute_bucket
      THEN public.friends_api_usage.minute_count + 1 ELSE 1 END,
    search_minute_count = CASE
      WHEN public.friends_api_usage.minute_bucket = EXCLUDED.minute_bucket
      THEN public.friends_api_usage.search_minute_count + CASE WHEN p_action='search' THEN 1 ELSE 0 END
      ELSE CASE WHEN p_action='search' THEN 1 ELSE 0 END END,
    minute_bucket = EXCLUDED.minute_bucket,
    send_day_count = CASE
      WHEN public.friends_api_usage.day_bucket = EXCLUDED.day_bucket
      THEN public.friends_api_usage.send_day_count + CASE WHEN p_action='send' THEN 1 ELSE 0 END
      ELSE CASE WHEN p_action='send' THEN 1 ELSE 0 END END,
    battle_day_count = CASE
      WHEN public.friends_api_usage.day_bucket = EXCLUDED.day_bucket
      THEN public.friends_api_usage.battle_day_count + CASE WHEN p_action='battle_create' THEN 1 ELSE 0 END
      ELSE CASE WHEN p_action='battle_create' THEN 1 ELSE 0 END END,
    day_bucket = EXCLUDED.day_bucket,
    updated_at = now()
  RETURNING minute_count, search_minute_count, send_day_count, battle_day_count
  INTO v_minute_count, v_search_count, v_send_count, v_battle_count;

  RETURN v_minute_count <= 60 AND v_search_count <= 20
    AND v_send_count <= 20 AND v_battle_count <= 10;
END;
$function$;
