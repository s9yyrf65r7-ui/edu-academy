do $$
declare v_job_id bigint;
begin
  select jobid into v_job_id from cron.job where jobname = 'edu-reminders-every-15m' limit 1;
  if v_job_id is not null then
    perform cron.unschedule(v_job_id);
  end if;
end;
$$;

drop extension pg_net;
create extension pg_net with schema extensions;
grant usage on schema net to postgres;

select cron.schedule(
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
