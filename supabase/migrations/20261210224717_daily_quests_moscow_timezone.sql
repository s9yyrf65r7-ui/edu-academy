do $$
declare
  v_definition text;
  v_signature regprocedure;
begin
  v_signature := 'public.claim_edu_quest_reward(text,text,text,text)'::regprocedure;
  select pg_get_functiondef(v_signature) into v_definition;
  if position('at time zone v_profile.timezone' in v_definition) = 0 then
    raise exception 'Expected timezone expression not found in claim_edu_quest_reward';
  end if;
  v_definition := replace(v_definition, 'at time zone v_profile.timezone', 'at time zone ''Europe/Moscow''');
  execute v_definition;

  v_signature := 'public.get_edu_quest_state(text)'::regprocedure;
  select pg_get_functiondef(v_signature) into v_definition;
  if position('at time zone v_profile.timezone' in v_definition) = 0 then
    raise exception 'Expected timezone expression not found in get_edu_quest_state';
  end if;
  v_definition := replace(v_definition, 'at time zone v_profile.timezone', 'at time zone ''Europe/Moscow''');
  execute v_definition;
end
$$;
