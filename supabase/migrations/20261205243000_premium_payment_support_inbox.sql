-- Payment support inbox for Telegram's required /paysupport command.
create table if not exists public.premium_support_tickets (
  id uuid primary key default gen_random_uuid(),
  telegram_id text not null,
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists premium_support_tickets_user_open_idx
  on public.premium_support_tickets (telegram_id, updated_at desc)
  where status = 'open';

create table if not exists public.premium_support_messages (
  id bigint generated always as identity primary key,
  ticket_id uuid not null references public.premium_support_tickets(id) on delete cascade,
  sender_telegram_id text not null,
  sender_role text not null check (sender_role in ('user','admin')),
  message text not null check (length(message) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index if not exists premium_support_messages_ticket_idx
  on public.premium_support_messages (ticket_id, created_at);

alter table public.premium_support_tickets enable row level security;
alter table public.premium_support_messages enable row level security;
revoke all on public.premium_support_tickets from public, anon, authenticated;
revoke all on public.premium_support_messages from public, anon, authenticated;
grant all on public.premium_support_tickets to service_role;
grant all on public.premium_support_messages to service_role;

update public.premium_subscriptions
set auto_renew = false
where plan not in ('month','month_v2','trial');
update public.premium_subscriptions
set auto_renew = false
where plan = 'trial';
