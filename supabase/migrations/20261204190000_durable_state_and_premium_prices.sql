-- Durable per-Telegram-account app state and updated EDU Premium prices.
-- This migration has already been applied to the connected Supabase project.
create table if not exists public.user_app_state (
  telegram_id text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint user_app_state_telegram_id_check check (length(telegram_id) between 3 and 32),
  constraint user_app_state_object_check check (jsonb_typeof(state) = 'object')
);
alter table public.user_app_state enable row level security;
revoke all on public.user_app_state from anon, authenticated;
grant all on public.user_app_state to service_role;
drop policy if exists "server only access" on public.user_app_state;
create policy "server only access" on public.user_app_state
  for all using (false) with check (false);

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
set search_path to 'public'
as $function$
declare
  inserted_count integer;
  expected_amount integer;
begin
  expected_amount := case p_plan
    when 'week' then 60
    when 'month' then 300
    when 'year' then 3000
    when 'week_v2' then 99
    when 'month_v2' then 399
    else null
  end;

  if expected_amount is null or p_amount <> expected_amount then
    raise exception 'Invalid plan or amount';
  end if;
  if p_currency <> 'XTR' then
    raise exception 'Invalid currency';
  end if;

  insert into public.premium_payments (
    telegram_payment_charge_id, telegram_id, plan, amount, currency, paid_at
  ) values (
    p_charge_id, p_telegram_id, p_plan, p_amount, p_currency, now()
  ) on conflict (telegram_payment_charge_id) do nothing;

  get diagnostics inserted_count = row_count;
  if inserted_count = 0 then return false; end if;

  insert into public.premium_subscriptions (
    telegram_id, plan, expires_at, updated_at
  ) values (
    p_telegram_id, p_plan, p_expires_at, now()
  )
  on conflict (telegram_id) do update set
    plan = excluded.plan,
    expires_at = excluded.expires_at,
    updated_at = now();

  return true;
end;
$function$;
