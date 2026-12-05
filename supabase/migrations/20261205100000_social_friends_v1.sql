-- EDU Academy social graph v1.
-- Telegram identity is verified by the friends Edge Function; tables are service-role only.
ALTER TABLE public.learning_profiles ADD COLUMN IF NOT EXISTS username text;
CREATE INDEX IF NOT EXISTS learning_profiles_username_prefix_idx ON public.learning_profiles (lower(username) text_pattern_ops) WHERE username IS NOT NULL;
CREATE TABLE IF NOT EXISTS public.learning_friendships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_a text NOT NULL, user_b text NOT NULL, requested_by text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT learning_friendships_distinct_users CHECK (user_a <> user_b),
  CONSTRAINT learning_friendships_sorted_users CHECK (user_a < user_b),
  CONSTRAINT learning_friendships_requester_member CHECK (requested_by = user_a OR requested_by = user_b),
  CONSTRAINT learning_friendships_unique_pair UNIQUE (user_a, user_b)
);
CREATE INDEX IF NOT EXISTS learning_friendships_user_a_status_idx ON public.learning_friendships (user_a, status, updated_at DESC);
CREATE INDEX IF NOT EXISTS learning_friendships_user_b_status_idx ON public.learning_friendships (user_b, status, updated_at DESC);
ALTER TABLE public.learning_friendships ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.learning_friendships FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.learning_friendships TO service_role;
DROP POLICY IF EXISTS "server only access" ON public.learning_friendships;
CREATE POLICY "server only access" ON public.learning_friendships FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
