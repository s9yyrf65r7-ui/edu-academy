-- Only the Telegram-authenticated Edge Function reads or changes these rows.
create table public.learning_practice_v1 (
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  course_key text not null check (length(course_key) between 4 and 16),
  revision integer not null check (revision > 0),
  progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress) = 'object'),
  checks jsonb not null default '{}'::jsonb check (jsonb_typeof(checks) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (telegram_id,course_key)
);
alter table public.learning_practice_v1 enable row level security;
revoke all on public.learning_practice_v1 from public, anon, authenticated;
grant select,insert,update on public.learning_practice_v1 to service_role;
create policy learning_practice_service on public.learning_practice_v1
  for all to service_role using (true) with check (true);
