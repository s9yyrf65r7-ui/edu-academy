DO $a0_migration$
DECLARE fn regprocedure := 'public.record_learning_stage_v2(text,text,text,text,integer,integer,text,numeric,jsonb,integer,text)'::regprocedure;
  definition text;
  updated text;
BEGIN
  SELECT pg_get_functiondef(fn) INTO definition;
  updated := replace(definition, '^en:(A1|A2|B1|B2|C1|C2)@v2$', '^en:(A0|A1|A2|B1|B2|C1|C2)@v2$');
  IF updated = definition THEN
    IF position('^en:(A0|A1|A2|B1|B2|C1|C2)@v2$' in definition) = 0 THEN
      RAISE EXCEPTION 'Unexpected learning function definition; aborting migration';
    END IF;
  ELSE
    EXECUTE updated;
  END IF;
END;
$a0_migration$;