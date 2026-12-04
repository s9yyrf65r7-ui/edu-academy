undefined;

REVOKE ALL ON FUNCTION public.record_learning_stage(text, text, integer, text, numeric, jsonb, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_learning_stage(text, text, integer, text, numeric, jsonb, integer, text) TO service_role;
