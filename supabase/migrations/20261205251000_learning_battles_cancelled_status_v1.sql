ALTER TABLE public.learning_battles DROP CONSTRAINT IF EXISTS learning_battles_status_check;
ALTER TABLE public.learning_battles ADD CONSTRAINT learning_battles_status_check
  CHECK (status = ANY (ARRAY['pending','active','completed','declined','cancelled','expired']));