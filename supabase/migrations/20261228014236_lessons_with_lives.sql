-- Ordinary coursework uses the existing lives system. Keep stage prerequisites,
-- per-stage XP deduplication, streaks and permission grants intact.
DO $lesson_access$
DECLARE
  fn regprocedure := 'public.record_learning_stage_v2(text,text,text,text,integer,integer,text,numeric,jsonb,integer,text)'::regprocedure;
  original text := pg_catalog.pg_get_functiondef(fn);
  daily_gate text := $gate$  v_today := (now() AT TIME ZONE v_timezone)::date;
  v_current_unit_key := p_course_key || ':unit-' || (p_unit_index + 1)::text;

  SELECT EXISTS (
    SELECT 1 FROM public.learning_profiles
     WHERE telegram_id = p_telegram_id AND role IN ('owner', 'admin')
  ) INTO v_is_owner;

  SELECT EXISTS (
    SELECT 1 FROM public.premium_subscriptions
     WHERE telegram_id = p_telegram_id AND expires_at > now()
  ) INTO v_is_premium;

  IF NOT v_is_owner AND NOT v_is_premium AND EXISTS (
    SELECT 1
      FROM public.learning_lesson_attempts
     WHERE telegram_id = p_telegram_id
       AND completed = true
       AND lesson_key LIKE '%:challenge'
       AND completed_at IS NOT NULL
       AND (completed_at AT TIME ZONE v_timezone)::date = v_today
       AND lesson_key NOT LIKE v_current_unit_key || ':%'
  ) THEN
    RAISE EXCEPTION 'FREE_DAILY_LESSON_LIMIT';
  END IF;$gate$;
  extra_vars text := $vars$  v_is_owner boolean := false;
  v_is_premium boolean := false;
  v_current_unit_key text;$vars$;
  revised text;
BEGIN
  IF position(daily_gate in original) = 0 OR position(extra_vars in original) = 0 THEN
    RAISE EXCEPTION 'Unexpected lesson function. Check the existing daily limit before applying.';
  END IF;
  revised := replace(replace(original, daily_gate, ''), extra_vars, '');
  IF position('FREE_DAILY_LESSON_LIMIT' in revised) > 0
     OR position('Complete the previous stage first' in revised) = 0
     OR position('Complete the previous unit first' in revised) = 0 THEN
    RAISE EXCEPTION 'Unexpected lesson prerequisites';
  END IF;
  EXECUTE revised;
END;
$lesson_access$;
