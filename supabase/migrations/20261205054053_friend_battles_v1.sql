-- Server-authoritative 1v1 language battles. All battle data is accessed through the Telegram-verified friends Edge Function.
ALTER TABLE public.friends_api_usage
  ADD COLUMN IF NOT EXISTS battle_day_count integer NOT NULL DEFAULT 0
  CHECK (battle_day_count >= 0);

CREATE TABLE IF NOT EXISTS public.learning_battles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  challenger_id text NOT NULL,
  opponent_id text NOT NULL,
  language text NOT NULL CHECK (language IN ('en','de','es','fr','zh')),
  level text NOT NULL,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','active','completed','declined','expired')),
  questions jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  accepted_at timestamptz,
  completed_at timestamptz,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '24 hours'),
  winner_id text,
  CONSTRAINT learning_battles_distinct_players CHECK (challenger_id <> opponent_id),
  CONSTRAINT learning_battles_winner_is_player CHECK (winner_id IS NULL OR winner_id IN (challenger_id, opponent_id))
);

CREATE INDEX IF NOT EXISTS learning_battles_challenger_status_idx
  ON public.learning_battles (challenger_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS learning_battles_opponent_status_idx
  ON public.learning_battles (opponent_id, status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.learning_battle_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  battle_id uuid NOT NULL REFERENCES public.learning_battles(id) ON DELETE CASCADE,
  telegram_id text NOT NULL,
  question_index integer NOT NULL CHECK (question_index >= 0 AND question_index < 10),
  answer text NOT NULL CHECK (length(answer) <= 500),
  is_correct boolean NOT NULL,
  points integer NOT NULL DEFAULT 0 CHECK (points IN (0,100)),
  answered_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT learning_battle_answers_unique UNIQUE (battle_id, telegram_id, question_index)
);
CREATE INDEX IF NOT EXISTS learning_battle_answers_player_idx
  ON public.learning_battle_answers (battle_id, telegram_id, question_index);

ALTER TABLE public.learning_battles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_battle_answers ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.learning_battles, public.learning_battle_answers FROM PUBLIC, anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.learning_battles, public.learning_battle_answers TO service_role;
DROP POLICY IF EXISTS "server only access" ON public.learning_battles;
CREATE POLICY "server only access" ON public.learning_battles
  FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS "server only access" ON public.learning_battle_answers;
CREATE POLICY "server only access" ON public.learning_battle_answers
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
  v_battle_count integer;
  v_minute_bucket timestamptz := date_trunc('minute', now());
  v_day_bucket date := (now() AT TIME ZONE 'UTC')::date;
BEGIN
  IF p_telegram_id IS NULL OR length(p_telegram_id) < 3 OR length(p_telegram_id) > 22
     OR p_telegram_id !~ '^[0-9]+$'
     OR p_action NOT IN ('list','search','send','respond','battle_create','battle_accept','battle_decline','battle_state','battle_answer','battle_list') THEN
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
$$;
REVOKE ALL ON FUNCTION public.consume_friends_quota(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_friends_quota(text,text) TO service_role;
