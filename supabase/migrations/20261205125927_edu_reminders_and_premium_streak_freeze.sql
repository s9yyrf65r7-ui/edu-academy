create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;
grant usage on schema net to postgres;
grant usage on schema vault to postgres;

alter table public.learning_profiles
  add column if not exists reminders_enabled boolean not null default false,
  add column if not exists reminder_hour smallint not null default 19,
  add column if not exists last_reminder_date date,
  add column if not exists streak_freeze_balance integer not null default 0,
  add column if not exists streak_freeze_granted_month date;

alter table public.learning_profiles
  drop constraint if exists learning_profiles_reminder_hour_check;
alter table public.learning_profiles
  add constraint learning_profiles_reminder_hour_check
  check (reminder_hour between 7 and 23);
alter table public.learning_profiles
  drop constraint if exists learning_profiles_streak_freeze_balance_check;
alter table public.learning_profiles
  add constraint learning_profiles_streak_freeze_balance_check
  check (streak_freeze_balance between 0 and 1);

create table if not exists public.learning_streak_freeze_events (
  id uuid primary key default gen_random_uuid(),
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  missed_date date not null,
  restored_on date not null,
  consumed_at timestamptz not null default now(),
  unique (telegram_id, missed_date)
);
create index if not exists learning_streak_freeze_events_user_idx
  on public.learning_streak_freeze_events(telegram_id, consumed_at desc);
alter table public.learning_streak_freeze_events enable row level security;
revoke all on public.learning_streak_freeze_events from public, anon, authenticated;
grant all on public.learning_streak_freeze_events to service_role;

create or replace function public.apply_edu_premium_streak_freeze()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_month date;
  v_premium boolean := false;
  v_inserted integer := 0;
begin
  if old.last_activity_date is null
     or new.last_activity_date is null
     or new.last_activity_date <= old.last_activity_date then
    return new;
  end if;

  select exists (
    select 1
    from public.premium_subscriptions s
    where s.telegram_id = old.telegram_id
      and s.expires_at > now()
  ) into v_premium;

  if not v_premium then
    return new;
  end if;

  v_month := date_trunc('month', new.last_activity_date::timestamp)::date;
  if new.streak_freeze_granted_month is distinct from v_month then
    new.streak_freeze_balance := 1;
    new.streak_freeze_granted_month := v_month;
  end if;

  if old.last_activity_date = new.last_activity_date - 2
     and coalesce(old.current_streak, 0) > 0
     and coalesce(new.streak_freeze_balance, 0) > 0 then
    insert into public.learning_streak_freeze_events
      (telegram_id, missed_date, restored_on)
    values
      (old.telegram_id, old.last_activity_date + 1, new.last_activity_date)
    on conflict (telegram_id, missed_date) do nothing;
    get diagnostics v_inserted = row_count;

    if v_inserted = 1 then
      new.current_streak := old.current_streak + 1;
      new.longest_streak := greatest(coalesce(old.longest_streak, 0), new.current_streak);
      new.streak_freeze_balance := new.streak_freeze_balance - 1;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists learning_profiles_premium_streak_freeze on public.learning_profiles;
create trigger learning_profiles_premium_streak_freeze
before update of last_activity_date on public.learning_profiles
for each row
execute function public.apply_edu_premium_streak_freeze();

revoke all on function public.apply_edu_premium_streak_freeze() from public, anon, authenticated;

create or replace function public.get_edu_streak_freeze_state(p_telegram_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile public.learning_profiles%rowtype;
  v_active boolean := false;
  v_today date;
  v_month date;
begin
  if p_telegram_id is null or p_telegram_id !~ '^[0-9]{3,22}$' then
    return jsonb_build_object('success', false, 'error', 'Некорректный профиль.');
  end if;

  select * into v_profile
  from public.learning_profiles
  where telegram_id = p_telegram_id
  for update;

  if not found then
    return jsonb_build_object('success', false, 'error', 'Профиль не найден.');
  end if;

  v_today := (now() at time zone v_profile.timezone)::date;
  v_month := date_trunc('month', v_today::timestamp)::date;

  select exists (
    select 1 from public.premium_subscriptions s
    where s.telegram_id = p_telegram_id and s.expires_at > now()
  ) into v_active;

  if v_active and v_profile.streak_freeze_granted_month is distinct from v_month then
    update public.learning_profiles
    set streak_freeze_balance = 1,
        streak_freeze_granted_month = v_month,
        updated_at = now()
    where telegram_id = p_telegram_id
    returning * into v_profile;
  end if;

  return jsonb_build_object(
    'success', true,
    'premium_active', v_active,
    'available', case when v_active then coalesce(v_profile.streak_freeze_balance, 0) else 0 end,
    'granted_month', v_profile.streak_freeze_granted_month
  );
end;
$$;

revoke all on function public.get_edu_streak_freeze_state(text) from public, anon, authenticated;
grant execute on function public.get_edu_streak_freeze_state(text) to service_role;

create or replace function public.get_edu_reminder_cron_secret()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_secret text;
begin
  v_role := coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  );
  if v_role <> 'service_role' then
    raise exception 'not authorized';
  end if;

  select decrypted_secret into v_secret
  from vault.decrypted_secrets
  where name = 'edu_reminder_cron_secret'
  limit 1;

  if v_secret is null then
    raise exception 'reminder cron secret is not configured';
  end if;
  return v_secret;
end;
$$;

revoke all on function public.get_edu_reminder_cron_secret() from public, anon, authenticated;
grant execute on function public.get_edu_reminder_cron_secret() to service_role;

do $$
begin
  if not exists (select 1 from vault.secrets where name = 'edu_reminder_cron_secret') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'edu_reminder_cron_secret', 'Internal authentication for the EDU reminder scheduler');
  end if;
  if not exists (select 1 from vault.secrets where name = 'edu_project_url') then
    perform vault.create_secret('https://ngxdtcohegesuzccoffm.supabase.co', 'edu_project_url', 'Supabase project URL for the EDU reminder scheduler');
  end if;
end;
$$;

do $$
begin
  if exists (select 1 from cron.job where jobname = 'edu-reminders-every-15m') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'edu-reminders-every-15m';
  end if;
  perform cron.schedule(
    'edu-reminders-every-15m',
    '*/15 * * * *',
    $job$
      select net.http_post(
        url := (select decrypted_secret from vault.decrypted_secrets where name = 'edu_project_url') || '/functions/v1/edu-reminders',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'x-edu-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'edu_reminder_cron_secret')
        ),
        body := jsonb_build_object('scheduled_at', now()),
        timeout_milliseconds := 10000
      );
    $job$
  );
end;
$$;
