-- Make Premium activation concurrency-safe and trial claims atomic.
create or replace function public.activate_premium_once(
  p_charge_id text,
  p_telegram_id text,
  p_plan text,
  p_amount integer,
  p_currency text,
  p_expires_at timestamptz
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_inserted integer;
  v_expected_amount integer;
  v_days integer;
  v_recurring boolean;
  v_expiry timestamptz;
begin
  v_expected_amount := case p_plan
    when 'week' then 60
    when 'month' then 300
    when 'year' then 3000
    when 'week_v2' then 99
    when 'month_v2' then 399
    else null
  end;
  v_days := case p_plan
    when 'week' then 7
    when 'week_v2' then 7
    when 'month' then 30
    when 'month_v2' then 30
    when 'year' then 365
    else null
  end;
  v_recurring := p_plan in ('month','month_v2');

  if p_charge_id is null or p_charge_id = ''
     or p_telegram_id is null or p_telegram_id !~ '^[0-9]+$'
     or v_expected_amount is null or p_amount <> v_expected_amount
     or p_currency <> 'XTR' then
    raise exception 'Invalid payment details';
  end if;

  insert into public.premium_payments (
    telegram_payment_charge_id, telegram_id, plan, amount, currency, paid_at
  ) values (
    p_charge_id, p_telegram_id, p_plan, p_amount, p_currency, now()
  ) on conflict (telegram_payment_charge_id) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return false;
  end if;

  v_expiry := case
    when v_recurring then coalesce(p_expires_at, now() + interval '30 days')
    else now() + make_interval(days => v_days)
  end;

  insert into public.premium_subscriptions (
    telegram_id, plan, expires_at, auto_renew, updated_at
  ) values (
    p_telegram_id, p_plan, v_expiry, v_recurring, now()
  )
  on conflict (telegram_id) do update set
    expires_at = case
      when v_recurring then greatest(public.premium_subscriptions.expires_at, excluded.expires_at)
      else greatest(public.premium_subscriptions.expires_at, now()) + make_interval(days => v_days)
    end,
    plan = case
      when not v_recurring
       and public.premium_subscriptions.auto_renew
       and public.premium_subscriptions.expires_at > now()
      then public.premium_subscriptions.plan
      else excluded.plan
    end,
    auto_renew = case
      when not v_recurring
       and public.premium_subscriptions.auto_renew
       and public.premium_subscriptions.expires_at > now()
      then true
      else excluded.auto_renew
    end,
    updated_at = now();

  return true;
end;
$$;

create or replace function public.activate_premium_trial_once(
  p_telegram_id text,
  p_expires_at timestamptz
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_current_expiry timestamptz;
  v_inserted integer;
begin
  if p_telegram_id is null or p_telegram_id !~ '^[0-9]+$'
     or p_expires_at is null or p_expires_at <= now()
     or p_expires_at > now() + interval '3 days' then
    raise exception 'Invalid trial request';
  end if;

  select expires_at into v_current_expiry
  from public.premium_subscriptions
  where telegram_id = p_telegram_id
  for update;

  if v_current_expiry > now() then
    return false;
  end if;

  insert into public.premium_trial_claims (telegram_id, started_at, expires_at)
  values (p_telegram_id, now(), p_expires_at)
  on conflict (telegram_id) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return false;
  end if;

  insert into public.premium_subscriptions (
    telegram_id, plan, expires_at, auto_renew, updated_at
  ) values (
    p_telegram_id, 'trial', p_expires_at, false, now()
  )
  on conflict (telegram_id) do update set
    plan = 'trial',
    expires_at = excluded.expires_at,
    auto_renew = false,
    updated_at = now();

  return true;
end;
$$;

revoke all on function public.activate_premium_once(text,text,text,integer,text,timestamptz) from public, anon, authenticated;
revoke all on function public.activate_premium_trial_once(text,timestamptz) from public, anon, authenticated;
grant execute on function public.activate_premium_once(text,text,text,integer,text,timestamptz) to service_role;
grant execute on function public.activate_premium_trial_once(text,timestamptz) to service_role;
