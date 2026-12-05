
ALTER TABLE public.learning_profiles
  ADD COLUMN IF NOT EXISTS store_xp_balance bigint NOT NULL DEFAULT 0
  CHECK (store_xp_balance >= 0);

-- Convert all XP earned before the store existed into an initial spendable balance.
UPDATE public.learning_profiles
   SET store_xp_balance = xp
 WHERE store_xp_balance = 0 AND xp > 0;

CREATE OR REPLACE FUNCTION public.record_learning_stage_v2(
  p_telegram_id text,
  p_course_key text,
  p_language_code text,
  p_level_code text,
  p_unit_index integer,
  p_unit_count integer,
  p_stage_id text,
  p_score numeric,
  p_answers jsonb,
  p_xp integer,
  p_timezone text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_stage_index integer;
  v_previous_stage text;
  v_previous_lesson_key text;
  v_lesson_key text;
  v_timezone text;
  v_today date;
  v_last_date date;
  v_streak integer;
  v_longest integer;
  v_attempt integer;
  v_event_count integer := 0;
  v_total_xp bigint;
  v_completed_count integer;
  v_course_status text := 'active';
BEGIN
  IF p_telegram_id IS NULL OR length(p_telegram_id) < 3 OR length(p_telegram_id) > 22
     OR p_telegram_id !~ '^[0-9]+$' THEN
    RAISE EXCEPTION 'Invalid Telegram user';
  END IF;

  IF p_course_key !~ '^(en|de|es|fr|zh):(A1|A2|B1|B2|C1|C2|HSK [1-6])$'
     OR p_language_code <> split_part(p_course_key, ':', 1)
     OR p_level_code <> split_part(p_course_key, ':', 2)
     OR p_unit_count < 1 OR p_unit_count > 30
     OR p_unit_index < 0 OR p_unit_index >= p_unit_count THEN
    RAISE EXCEPTION 'Unsupported course or unit';
  END IF;

  v_stage_index := CASE p_stage_id WHEN 'learn' THEN 0 WHEN 'practice' THEN 1 WHEN 'challenge' THEN 2 ELSE -1 END;
  IF v_stage_index < 0 THEN RAISE EXCEPTION 'Invalid lesson stage'; END IF;
  IF p_score < 0 OR p_score > 100 OR p_xp < 0 OR p_xp > 20
     OR p_xp <> (CASE WHEN p_score >= 70 THEN 10 ELSE 0 END) THEN
    RAISE EXCEPTION 'Invalid score or XP';
  END IF;
  IF jsonb_typeof(p_answers) <> 'array' OR jsonb_array_length(p_answers) < 1 OR jsonb_array_length(p_answers) > 10 THEN
    RAISE EXCEPTION 'Invalid answer payload';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_timezone_names WHERE name = p_timezone) THEN
    RAISE EXCEPTION 'Invalid timezone';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_telegram_id || ':' || p_course_key));

  INSERT INTO public.learning_profiles (telegram_id, timezone)
  VALUES (p_telegram_id, p_timezone)
  ON CONFLICT (telegram_id) DO NOTHING;

  SELECT timezone, last_activity_date, current_streak, longest_streak, xp
    INTO v_timezone, v_last_date, v_streak, v_longest, v_total_xp
    FROM public.learning_profiles
   WHERE telegram_id = p_telegram_id
   FOR UPDATE;

  IF v_stage_index > 0 THEN
    v_previous_stage := CASE p_stage_id WHEN 'practice' THEN 'learn' ELSE 'practice' END;
    v_previous_lesson_key := p_course_key || ':unit-' || (p_unit_index + 1)::text || ':' || v_previous_stage;
    IF NOT EXISTS (
      SELECT 1 FROM public.learning_lesson_attempts
       WHERE telegram_id = p_telegram_id AND lesson_key = v_previous_lesson_key AND completed
    ) THEN
      RAISE EXCEPTION 'Complete the previous stage first';
    END IF;
  END IF;

  IF p_unit_index > 0 AND p_stage_id = 'learn' THEN
    v_previous_lesson_key := p_course_key || ':unit-' || p_unit_index::text || ':challenge';
    IF NOT EXISTS (
      SELECT 1 FROM public.learning_lesson_attempts
       WHERE telegram_id = p_telegram_id AND lesson_key = v_previous_lesson_key AND completed
    ) THEN
      RAISE EXCEPTION 'Complete the previous unit first';
    END IF;
  END IF;

  v_lesson_key := p_course_key || ':unit-' || (p_unit_index + 1)::text || ':' || p_stage_id;
  SELECT COALESCE(max(attempt_number), 0) + 1
    INTO v_attempt
    FROM public.learning_lesson_attempts
   WHERE telegram_id = p_telegram_id AND lesson_key = v_lesson_key;

  INSERT INTO public.learning_lesson_attempts (
    telegram_id, course_key, lesson_key, attempt_number, score,
    completed, answers, started_at, completed_at
  ) VALUES (
    p_telegram_id, p_course_key, v_lesson_key, v_attempt, p_score,
    p_score >= 70, p_answers, now(), CASE WHEN p_score >= 70 THEN now() ELSE NULL END
  );

  INSERT INTO public.learning_course_progress (
    telegram_id, course_key, language_code, level_code, current_unit, last_studied_at
  ) VALUES (
    p_telegram_id, p_course_key, p_language_code, p_level_code, p_unit_index, now()
  )
  ON CONFLICT (telegram_id, course_key) DO UPDATE
    SET current_unit = greatest(public.learning_course_progress.current_unit, excluded.current_unit),
        last_studied_at = now();

  IF p_score >= 70 AND p_xp > 0 THEN
    INSERT INTO public.learning_xp_events (telegram_id, source, source_id, amount)
    VALUES (p_telegram_id, 'lesson_stage', v_lesson_key, p_xp)
    ON CONFLICT (telegram_id, source, source_id) DO NOTHING;
    GET DIAGNOSTICS v_event_count = ROW_COUNT;
  END IF;

  IF v_event_count > 0 THEN
    v_today := (now() AT TIME ZONE v_timezone)::date;
    IF v_last_date IS NULL THEN
      v_streak := 1;
    ELSIF v_last_date = v_today THEN
      v_streak := greatest(v_streak, 1);
    ELSIF v_last_date = v_today - 1 THEN
      v_streak := v_streak + 1;
    ELSE
      v_streak := 1;
    END IF;
    v_longest := greatest(v_longest, v_streak);

    UPDATE public.learning_profiles
       SET xp = xp + p_xp,
           store_xp_balance = store_xp_balance + p_xp,
           current_streak = v_streak,
           longest_streak = v_longest,
           last_activity_date = v_today,
           updated_at = now()
     WHERE telegram_id = p_telegram_id;

    INSERT INTO public.learning_activity_days (telegram_id, activity_date, lessons_completed, xp_earned)
    VALUES (p_telegram_id, v_today, 1, p_xp)
    ON CONFLICT (telegram_id, activity_date) DO UPDATE
      SET lessons_completed = public.learning_activity_days.lessons_completed + 1,
          xp_earned = public.learning_activity_days.xp_earned + p_xp;
  END IF;

  SELECT count(*)::integer INTO v_completed_count
    FROM public.learning_xp_events
   WHERE telegram_id = p_telegram_id
     AND source = 'lesson_stage'
     AND source_id LIKE p_course_key || ':unit-%';

  IF v_completed_count >= p_unit_count * 3 THEN v_course_status := 'completed'; END IF;

  UPDATE public.learning_course_progress
     SET completed_lessons = v_completed_count,
         current_unit = CASE WHEN p_stage_id = 'challenge' AND p_score >= 70
                             THEN greatest(current_unit, p_unit_index + 1)
                             ELSE current_unit END,
         status = v_course_status,
         completed_at = CASE WHEN v_course_status = 'completed' THEN COALESCE(completed_at, now()) ELSE completed_at END,
         last_studied_at = now()
   WHERE telegram_id = p_telegram_id AND course_key = p_course_key;

  SELECT xp, current_streak INTO v_total_xp, v_streak
    FROM public.learning_profiles WHERE telegram_id = p_telegram_id;

  RETURN jsonb_build_object(
    'success', true,
    'score', p_score,
    'passed', p_score >= 70,
    'xp_awarded', CASE WHEN v_event_count > 0 THEN p_xp ELSE 0 END,
    'total_xp', v_total_xp,
    'current_streak', v_streak,
    'completed_stages', v_completed_count,
    'attempt_number', v_attempt
  );
END;
$function$;


REVOKE ALL ON FUNCTION public.record_learning_stage_v2(text,text,text,text,integer,integer,text,numeric,jsonb,integer,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_learning_stage_v2(text,text,text,text,integer,integer,text,numeric,jsonb,integer,text) TO service_role;


CREATE OR REPLACE FUNCTION public.purchase_edu_store_item(p_telegram_id text, p_item_id text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_balance bigint;
  v_price integer;
  v_name text;
BEGIN
  IF p_telegram_id IS NULL OR p_telegram_id !~ '^[0-9]{3,22}$'
     OR p_item_id IS NULL OR length(p_item_id) > 80 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Некорректный запрос.');
  END IF;

  INSERT INTO public.learning_profiles (telegram_id)
  VALUES (p_telegram_id)
  ON CONFLICT (telegram_id) DO NOTHING;

  SELECT store_xp_balance INTO v_balance
    FROM public.learning_profiles
   WHERE telegram_id = p_telegram_id
   FOR UPDATE;

  SELECT price_xp, name INTO v_price, v_name
    FROM public.edu_store_catalog
   WHERE item_id = p_item_id AND active = true;

  IF v_price IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Этот предмет больше недоступен.');
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.edu_store_inventory
     WHERE telegram_id = p_telegram_id AND item_id = p_item_id
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Этот предмет уже есть в коллекции.');
  END IF;

  IF COALESCE(v_balance, 0) < v_price THEN
    RETURN jsonb_build_object('success', false, 'error', 'Недостаточно XP.', 'balance', COALESCE(v_balance, 0), 'price', v_price);
  END IF;

  UPDATE public.learning_profiles
     SET store_xp_balance = store_xp_balance - v_price, updated_at = now()
   WHERE telegram_id = p_telegram_id
   RETURNING store_xp_balance INTO v_balance;

  INSERT INTO public.edu_store_inventory (telegram_id, item_id)
  VALUES (p_telegram_id, p_item_id);

  INSERT INTO public.edu_store_transactions (telegram_id, item_id, amount_xp, balance_after)
  VALUES (p_telegram_id, p_item_id, v_price, v_balance);

  RETURN jsonb_build_object(
    'success', true, 'message', 'Покупка совершена!', 'item_id', p_item_id,
    'item_name', v_name, 'spent', v_price, 'balance', v_balance
  );
END;
$function$;


REVOKE ALL ON FUNCTION public.purchase_edu_store_item(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purchase_edu_store_item(text,text) TO service_role;
