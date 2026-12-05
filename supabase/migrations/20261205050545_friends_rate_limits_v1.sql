
CREATE TABLE IF NOT EXISTS public.friends_api_usage (
  telegram_id text PRIMARY KEY,
  minute_bucket timestamptz NOT NULL,
  minute_count integer NOT NULL DEFAULT 0 CHECK (minute_count >= 0),
  search_minute_count integer NOT NULL DEFAULT 0 CHECK (search_minute_count >= 0),
  day_bucket date NOT NULL,
  send_day_count integer NOT NULL DEFAULT 0 CHECK (send_day_count >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.friends_api_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.friends_api_usage FROM PUBLIC, anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.friends_api_usage TO service_role;
DROP POLICY IF EXISTS "server only access" ON public.friends_api_usage;
CREATE POLICY "server only access" ON public.friends_api_usage
  FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);

CREATE OR REPLACE FUNCTION public.consume_friends_quota(p_telegram_id text, p_action text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_minute_count integer;
  v_search_count integer;
  v_send_count integer;
  v_minute_bucket timestamptz := date_trunc('minute', now());
  v_day_bucket date := (now() AT TIME ZONE 'UTC')::date;
BEGIN
  IF p_telegram_id IS NULL OR length(p_telegram_id) < 3 OR length(p_telegram_id) > 22
     OR p_telegram_id !~ '^[0-9]+$'
     OR p_action NOT IN ('list','search','send','respond') THEN
    RETURN false;
  END IF;

  INSERT INTO public.friends_api_usage
    (telegram_id, minute_bucket, minute_count, search_minute_count, day_bucket, send_day_count, updated_at)
  VALUES
    (p_telegram_id, v_minute_bucket, 1, CASE WHEN p_action='search' THEN 1 ELSE 0 END,
     v_day_bucket, CASE WHEN p_action='send' THEN 1 ELSE 0 END, now())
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
    day_bucket = EXCLUDED.day_bucket,
    updated_at = now()
  RETURNING minute_count, search_minute_count, send_day_count
  INTO v_minute_count, v_search_count, v_send_count;

  RETURN v_minute_count <= 60 AND v_search_count <= 20 AND v_send_count <= 20;
END;
$$;
REVOKE ALL ON FUNCTION public.consume_friends_quota(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_friends_quota(text,text) TO service_role;
