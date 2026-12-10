do $$
declare
  v_definition text;
  v_signature regprocedure;
  v_old text;
  v_new text;
begin
  v_signature := 'public.claim_edu_quest_reward(text,text,text,text)'::regprocedure;
  select pg_get_functiondef(v_signature) into v_definition;
  v_old := 'when ''daily_xp_100'' then v_metric := ''xp''; v_target := 100; v_reward := 45;' || E'\n      else';
  v_new := 'when ''daily_xp_100'' then v_metric := ''xp''; v_target := 100; v_reward := 45;' || E'\n      when ''daily_perfect_1'' then v_metric := ''perfect''; v_target := 1; v_reward := 20;' || E'\n      when ''daily_perfect_2'' then v_metric := ''perfect''; v_target := 2; v_reward := 35;' || E'\n      else';
  if position(v_old in v_definition) = 0 then
    raise exception 'Daily XP catalog insertion point not found';
  end if;
  v_definition := replace(v_definition, v_old, v_new);
  execute v_definition;

  v_signature := 'public.get_edu_quest_state(text)'::regprocedure;
  select pg_get_functiondef(v_signature) into v_definition;
  if position('v_daily_xp integer := 0;' in v_definition) = 0 then
    raise exception 'Daily XP declaration not found in quest state function';
  end if;
  v_definition := replace(v_definition,
    'v_daily_xp integer := 0;',
    'v_daily_xp integer := 0;' || E'\n  v_daily_perfect integer := 0;');

  v_old := '    and created_at >= v_day_start and created_at < v_day_end;';
  v_new := v_old || E'\n\n  select count(distinct lesson_key)::integer into v_daily_perfect\n  from public.learning_lesson_attempts\n  where telegram_id=p_telegram_id and completed and score >= 90\n    and completed_at >= v_day_start and completed_at < v_day_end;';
  if position(v_old in v_definition) = 0 then
    raise exception 'Daily XP query insertion point not found';
  end if;
  v_definition := replace(v_definition, v_old, v_new);

  v_old := '''metrics'',jsonb_build_object(''lessons'',v_daily_lessons,''xp'',v_daily_xp)';
  v_new := '''metrics'',jsonb_build_object(''lessons'',v_daily_lessons,''xp'',v_daily_xp,''highAccuracyLessons'',v_daily_perfect)';
  if position(v_old in v_definition) = 0 then
    raise exception 'Daily metrics insertion point not found';
  end if;
  v_definition := replace(v_definition, v_old, v_new);
  execute v_definition;
end
$$;
