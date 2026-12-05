-- Revoke client access to personal/payment data and enforce read-only catalog access.
REVOKE ALL PRIVILEGES ON TABLE public.profiles, public.progress, public.premium_subscriptions, public.premium_payments, public.premium_trial_claims FROM anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.subjects, public.courses, public.lessons FROM anon, authenticated;
GRANT SELECT ON TABLE public.subjects, public.courses, public.lessons TO anon, authenticated;
CREATE TABLE IF NOT EXISTS public.ai_tutor_usage (
 telegram_id text PRIMARY KEY, minute_bucket timestamptz NOT NULL,
 minute_count integer NOT NULL DEFAULT 0 CHECK (minute_count >= 0),
 day_bucket date NOT NULL, day_count integer NOT NULL DEFAULT 0 CHECK (day_count >= 0),
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_tutor_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.ai_tutor_usage FROM PUBLIC, anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.ai_tutor_usage TO service_role;
DROP POLICY IF EXISTS "server only access" ON public.ai_tutor_usage;
CREATE POLICY "server only access" ON public.ai_tutor_usage FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
CREATE OR REPLACE FUNCTION public.consume_ai_tutor_quota(p_telegram_id text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public, pg_temp AS $$
DECLARE v_minute_count integer; v_day_count integer;
v_minute_bucket timestamptz := date_trunc('minute', now());
v_day_bucket date := (now() AT TIME ZONE 'UTC')::date;
BEGIN
 IF p_telegram_id IS NULL OR length(p_telegram_id)<3 OR length(p_telegram_id)>22 OR p_telegram_id !~ '^[0-9]+$' THEN RETURN false; END IF;
 INSERT INTO public.ai_tutor_usage(telegram_id,minute_bucket,minute_count,day_bucket,day_count,updated_at)
 VALUES(p_telegram_id,v_minute_bucket,1,v_day_bucket,1,now())
 ON CONFLICT(telegram_id) DO UPDATE SET
 minute_count=CASE WHEN public.ai_tutor_usage.minute_bucket=EXCLUDED.minute_bucket THEN public.ai_tutor_usage.minute_count+1 ELSE 1 END,
 minute_bucket=EXCLUDED.minute_bucket,
 day_count=CASE WHEN public.ai_tutor_usage.day_bucket=EXCLUDED.day_bucket THEN public.ai_tutor_usage.day_count+1 ELSE 1 END,
 day_bucket=EXCLUDED.day_bucket, updated_at=now()
 RETURNING minute_count,day_count INTO v_minute_count,v_day_count;
 RETURN v_minute_count<=12 AND v_day_count<=60;
END; $$;
REVOKE ALL ON FUNCTION public.consume_ai_tutor_quota(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_tutor_quota(text) TO service_role;
