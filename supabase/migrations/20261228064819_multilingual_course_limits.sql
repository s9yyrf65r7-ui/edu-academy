-- Keep the existing scoring, progress, grants and security settings intact.
-- Replacing the two guards also keeps older English course keys readable.
DO $expand$
DECLARE
  fn regprocedure := 'public.record_learning_stage_v2(text,text,text,text,integer,integer,text,numeric,jsonb,integer,text)'::regprocedure;
  original text := pg_catalog.pg_get_functiondef(fn);
  updated text;
  old_guard text := '^(en|de|es|fr|zh):(A1|A2|B1|B2|C1|C2|HSK [1-6])$';
  new_guard text := '^((en|de|es|fr|zh):(A1|A2|B1|B2|C1|C2|HSK [1-6])|(de|es|fr|zh):A0)$';
  new_limit text := $limit$THEN 40 WHEN p_course_key ~ '^((de|es|fr):A1|zh:HSK 1)$' THEN 40 ELSE 30 END$limit$;
BEGIN
  updated := replace(original, old_guard, new_guard);
  IF position(new_limit IN updated) = 0 THEN
    updated := replace(updated, 'THEN 40 ELSE 30 END', new_limit);
  END IF;
  IF position(new_guard IN updated) = 0 OR position(new_limit IN updated) = 0 THEN
    RAISE EXCEPTION 'Unexpected record_learning_stage_v2 validation rules';
  END IF;
  IF updated <> original THEN
    EXECUTE updated;
  END IF;
END
$expand$;
