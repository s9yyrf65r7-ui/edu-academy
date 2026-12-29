-- Match each invoice to its original price. Both annual products are one-time purchases.
DO $annual$
DECLARE
  fn regprocedure := 'public.activate_premium_once(text,text,text,integer,text,timestamptz)'::regprocedure;
  original text := pg_catalog.pg_get_functiondef(fn);
  amount_rule text := $a$when 'year' then 3000$a$;
  days_rule text := $d$when 'year' then 365$d$;
  updated text;
BEGIN
  IF position(amount_rule IN original) = 0 OR position(days_rule IN original) = 0
     OR position('''year_v2''' IN original) > 0 THEN
    RAISE EXCEPTION 'Unexpected annual Premium rules';
  END IF;
  updated := replace(original, amount_rule, amount_rule || $a$ when 'year_v2' then 3500$a$);
  updated := replace(updated, days_rule, days_rule || $d$ when 'year_v2' then 365$d$);
  EXECUTE updated;
END
$annual$;
