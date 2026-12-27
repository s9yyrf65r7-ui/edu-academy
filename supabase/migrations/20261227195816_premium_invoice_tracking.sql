-- Tie the checkout to its receipt, and keep Telegram's billing period separate
-- from the access expiry (which can also include one-off purchases).
alter table public.premium_payments
  add column invoice_ref text,
  add column first_recurring boolean,
  add column subscription_until timestamptz;

create index premium_payment_invoice_lookup on public.premium_payments (telegram_id, invoice_ref)
  where invoice_ref is not null;

-- Reuse the locked, price-checked activation. A webhook retry cannot change
-- the original receipt or extend access twice. Legacy callers remain valid.
create function public.activate_premium_invoice(
  p_charge_id text, p_telegram_id text, p_plan text, p_amount integer,
  p_currency text, p_expires_at timestamptz, p_invoice_ref text, p_first_recurring boolean
) returns boolean
language plpgsql security invoker set search_path = ''
as $$
begin
  if not public.activate_premium_once(
    p_charge_id, p_telegram_id, p_plan, p_amount, p_currency, p_expires_at
  ) then return false; end if;

  update public.premium_payments
  set invoice_ref = nullif(p_invoice_ref,''),
      first_recurring = p_first_recurring,
      subscription_until = case when p_plan in ('month','month_v2','month_v3') then p_expires_at end
  where telegram_payment_charge_id = p_charge_id and telegram_id = p_telegram_id;
  if not found then raise exception 'Missing premium receipt'; end if;
  return true;
end;
$$;

revoke all on function public.activate_premium_invoice(text,text,text,integer,text,timestamptz,text,boolean)
  from public, anon, authenticated;
grant execute on function public.activate_premium_invoice(text,text,text,integer,text,timestamptz,text,boolean)
  to service_role;
