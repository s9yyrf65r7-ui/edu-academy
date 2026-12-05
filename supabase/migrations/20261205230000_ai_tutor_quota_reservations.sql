-- Reserve AI tutor quota only when under the limit, and release it on provider failures.
create or replace function public.consume_ai_tutor_quota(p_telegram_id text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_minute_bucket timestamptz := date_trunc('minute', now());
  v_day_bucket date := (now() at time zone 'UTC')::date;
  v_minute_count integer;
  v_day_count integer;
begin
  if p_telegram_id is null or length(p_telegram_id) < 3 or length(p_telegram_id) > 22
     or p_telegram_id !~ '^[0-9]+$' then
    return false;
  end if;

  insert into public.ai_tutor_usage
    (telegram_id, minute_bucket, minute_count, day_bucket, day_count, updated_at)
  values (p_telegram_id, v_minute_bucket, 0, v_day_bucket, 0, now())
  on conflict (telegram_id) do nothing;

  select
    case when minute_bucket = v_minute_bucket then minute_count else 0 end,
    case when day_bucket = v_day_bucket then day_count else 0 end
  into v_minute_count, v_day_count
  from public.ai_tutor_usage
  where telegram_id = p_telegram_id
  for update;

  if v_minute_count >= 12 or v_day_count >= 60 then
    update public.ai_tutor_usage
    set minute_bucket = v_minute_bucket,
        minute_count = v_minute_count,
        day_bucket = v_day_bucket,
        day_count = v_day_count,
        updated_at = now()
    where telegram_id = p_telegram_id;
    return false;
  end if;

  update public.ai_tutor_usage
  set minute_bucket = v_minute_bucket,
      minute_count = v_minute_count + 1,
      day_bucket = v_day_bucket,
      day_count = v_day_count + 1,
      updated_at = now()
  where telegram_id = p_telegram_id;

  return true;
end;
$$;

create or replace function public.release_ai_tutor_quota(
  p_telegram_id text,
  p_reserved_at timestamptz
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_minute_bucket timestamptz;
  v_day_bucket date;
begin
  if p_telegram_id is null or p_reserved_at is null then
    return false;
  end if;
  v_minute_bucket := date_trunc('minute', p_reserved_at);
  v_day_bucket := (p_reserved_at at time zone 'UTC')::date;

  update public.ai_tutor_usage
  set minute_count = case
        when minute_bucket = v_minute_bucket then greatest(0, minute_count - 1)
        else minute_count
      end,
      day_count = case
        when day_bucket = v_day_bucket then greatest(0, day_count - 1)
        else day_count
      end,
      updated_at = now()
  where telegram_id = p_telegram_id;

  return found;
end;
$$;

revoke all on function public.consume_ai_tutor_quota(text) from public, anon, authenticated;
revoke all on function public.release_ai_tutor_quota(text, timestamptz) from public, anon, authenticated;
grant execute on function public.consume_ai_tutor_quota(text) to service_role;
grant execute on function public.release_ai_tutor_quota(text, timestamptz) to service_role;
