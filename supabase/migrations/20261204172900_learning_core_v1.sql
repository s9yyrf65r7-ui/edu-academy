-- EDU Academy learning core v1.
-- Applied to Supabase project ngxdtcohegesuzccoffm on 2026-12-04.
-- Additive migration: existing courses, exam content, and Premium tables are untouched.

REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.learning_profiles (
  telegram_id text PRIMARY KEY,
  display_name text,
  xp bigint NOT NULL DEFAULT 0 CHECK (xp >= 0),
  current_streak integer NOT NULL DEFAULT 0 CHECK (current_streak >= 0),
  longest_streak integer NOT NULL DEFAULT 0 CHECK (longest_streak >= 0),
  last_activity_date date,
  timezone text NOT NULL DEFAULT 'Europe/Moscow',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.learning_course_progress (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  telegram_id text NOT NULL,
  course_key text NOT NULL,
  language_code text NOT NULL,
  level_code text NOT NULL,
  current_unit integer NOT NULL DEFAULT 0 CHECK (current_unit >= 0),
  completed_lessons integer NOT NULL DEFAULT 0 CHECK (completed_lessons >= 0),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  started_at timestamptz NOT NULL DEFAULT now(),
  last_studied_at timestamptz,
  completed_at timestamptz,
  UNIQUE (telegram_id, course_key)
);

CREATE TABLE IF NOT EXISTS public.learning_lesson_attempts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  telegram_id text NOT NULL,
  course_key text NOT NULL,
  lesson_key text NOT NULL,
  attempt_number integer NOT NULL DEFAULT 1 CHECK (attempt_number > 0),
  score numeric(5,2) CHECK (score >= 0 AND score <= 100),
  completed boolean NOT NULL DEFAULT false,
  answers jsonb NOT NULL DEFAULT '[]'::jsonb,
  xp_awarded integer NOT NULL DEFAULT 0 CHECK (xp_awarded >= 0),
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

CREATE TABLE IF NOT EXISTS public.learning_xp_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telegram_id text NOT NULL,
  source text NOT NULL,
  source_id text NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (telegram_id, source, source_id)
);

CREATE TABLE IF NOT EXISTS public.learning_activity_days (
  telegram_id text NOT NULL,
  activity_date date NOT NULL,
  lessons_completed integer NOT NULL DEFAULT 0 CHECK (lessons_completed >= 0),
  xp_earned integer NOT NULL DEFAULT 0 CHECK (xp_earned >= 0),
  minutes_studied integer NOT NULL DEFAULT 0 CHECK (minutes_studied >= 0),
  PRIMARY KEY (telegram_id, activity_date)
);

CREATE TABLE IF NOT EXISTS public.learning_review_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telegram_id text NOT NULL,
  language_code text NOT NULL,
  item_type text NOT NULL DEFAULT 'vocabulary',
  item_key text NOT NULL,
  prompt text NOT NULL,
  expected_answer text NOT NULL,
  due_at timestamptz NOT NULL DEFAULT now(),
  interval_days numeric(8,2) NOT NULL DEFAULT 0 CHECK (interval_days >= 0),
  ease_factor numeric(4,2) NOT NULL DEFAULT 2.50 CHECK (ease_factor >= 1.30),
  repetitions integer NOT NULL DEFAULT 0 CHECK (repetitions >= 0),
  lapses integer NOT NULL DEFAULT 0 CHECK (lapses >= 0),
  last_reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (telegram_id, language_code, item_key)
);

CREATE TABLE IF NOT EXISTS public.learning_achievement_unlocks (
  telegram_id text NOT NULL,
  achievement_key text NOT NULL,
  unlocked_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  PRIMARY KEY (telegram_id, achievement_key)
);

CREATE INDEX IF NOT EXISTS learning_course_progress_user_idx
  ON public.learning_course_progress (telegram_id, last_studied_at DESC);
CREATE INDEX IF NOT EXISTS learning_lesson_attempts_user_time_idx
  ON public.learning_lesson_attempts (telegram_id, completed_at DESC);
CREATE INDEX IF NOT EXISTS learning_lesson_attempts_course_idx
  ON public.learning_lesson_attempts (telegram_id, course_key, lesson_key);
CREATE INDEX IF NOT EXISTS learning_xp_events_user_time_idx
  ON public.learning_xp_events (telegram_id, created_at DESC);
CREATE INDEX IF NOT EXISTS learning_activity_days_date_idx
  ON public.learning_activity_days (activity_date DESC);
CREATE INDEX IF NOT EXISTS learning_review_items_due_idx
  ON public.learning_review_items (telegram_id, due_at);
CREATE INDEX IF NOT EXISTS learning_achievement_unlocks_user_idx
  ON public.learning_achievement_unlocks (telegram_id, unlocked_at DESC);

ALTER TABLE public.learning_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_lesson_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_xp_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_activity_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_review_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_achievement_unlocks ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY[
    'learning_profiles',
    'learning_course_progress',
    'learning_lesson_attempts',
    'learning_xp_events',
    'learning_activity_days',
    'learning_review_items',
    'learning_achievement_unlocks'
  ] LOOP
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', table_name);
    EXECUTE format('GRANT ALL ON TABLE public.%I TO service_role', table_name);
    EXECUTE format(
      'CREATE POLICY "server only access" ON public.%I FOR ALL TO anon, authenticated USING (false) WITH CHECK (false)',
      table_name
    );
  END LOOP;
END $$;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
