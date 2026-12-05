DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['profiles','progress','premium_payments','premium_subscriptions','premium_trial_claims']
 LOOP
  EXECUTE format('DROP POLICY IF EXISTS "server only access" ON public.%I',t);
  EXECUTE format('CREATE POLICY "server only access" ON public.%I FOR ALL TO anon, authenticated USING (false) WITH CHECK (false)',t);
 END LOOP;
END $$;
