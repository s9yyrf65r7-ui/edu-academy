create table if not exists public.edu_broadcasts (
  id uuid primary key default gen_random_uuid(),
  created_by text not null,
  message text not null check (char_length(message) between 1 and 4000),
  total_recipients integer not null default 0,
  sent_count integer not null default 0,
  failed_count integer not null default 0,
  blocked_count integer not null default 0,
  status text not null default 'queued' check (status in ('queued','sending','completed','completed_with_errors')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.edu_broadcast_recipients (
  id bigint generated always as identity primary key,
  broadcast_id uuid not null references public.edu_broadcasts(id) on delete cascade,
  telegram_id text not null,
  status text not null default 'pending' check (status in ('pending','sending','sent','failed','blocked')),
  error text,
  updated_at timestamptz not null default now(),
  unique (broadcast_id, telegram_id)
);
create index if not exists edu_broadcast_recipients_queue_idx
  on public.edu_broadcast_recipients (broadcast_id, status, id);
alter table public.edu_broadcasts enable row level security;
alter table public.edu_broadcast_recipients enable row level security;
revoke all on public.edu_broadcasts from anon, authenticated;
revoke all on public.edu_broadcast_recipients from anon, authenticated;
grant all on public.edu_broadcasts to service_role;
grant all on public.edu_broadcast_recipients to service_role;
grant usage, select on sequence public.edu_broadcast_recipients_id_seq to service_role;
comment on table public.edu_broadcasts is 'Admin-created Telegram broadcasts for EDU Academy.';
comment on table public.edu_broadcast_recipients is 'Per-user delivery state for EDU Academy Telegram broadcasts.';
