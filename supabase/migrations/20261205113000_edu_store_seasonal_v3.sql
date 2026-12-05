
ALTER TABLE public.edu_store_catalog
  ADD COLUMN IF NOT EXISTS season_name text,
  ADD COLUMN IF NOT EXISTS available_until timestamptz;

INSERT INTO public.edu_store_catalog
(item_id,name,description,category,slot,rarity,price_xp,preview,sort_order,season_name,available_until)
VALUES
('winter_avatar_snowfox','Снежный лис','Зимний аватар из первой сезонной коллекции.','avatar','avatar','epic',900,'🦊',130,'Winter 2026','2027-01-02 00:00:00+00'),
('winter_frame_snowfall','Снегопад','Легендарная рамка, доступная только зимой.','frame','frame','legendary',1800,'❄',140,'Winter 2026','2027-01-02 00:00:00+00'),
('winter_title_frost','Повелитель зимы','Сезонный титул для профиля.','title','title','rare',650,'FROST',150,'Winter 2026','2027-01-02 00:00:00+00')
ON CONFLICT (item_id) DO NOTHING;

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
  v_available_until timestamptz;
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

  SELECT price_xp, name, available_until
    INTO v_price, v_name, v_available_until
    FROM public.edu_store_catalog
   WHERE item_id = p_item_id AND active = true;

  IF v_price IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Этот предмет больше недоступен.');
  END IF;
  IF v_available_until IS NOT NULL AND v_available_until <= now() THEN
    RETURN jsonb_build_object('success', false, 'error', 'Сезон этой награды уже завершён.');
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
