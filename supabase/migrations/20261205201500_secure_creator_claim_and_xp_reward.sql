-- Secure, one-time owner claim for the account holding public student ID 000003.
alter table public.learning_profiles
  add column if not exists role text not null default 'student',
  add column if not exists creator_reward_claimed_at timestamptz;

alter table public.learning_profiles
  drop constraint if exists learning_profiles_role_check;
alter table public.learning_profiles
  add constraint learning_profiles_role_check
  check (role in ('student','admin','owner'));

create or replace function public.claim_edu_creator(p_telegram_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_profile public.learning_profiles%rowtype;
begin
  select * into v_profile
  from public.learning_profiles
  where telegram_id = p_telegram_id and public_id = 3
  for update;

  if not found then
    return jsonb_build_object('success', false, 'error', 'Этот профиль не подтверждён как владелец.');
  end if;

  if v_profile.creator_reward_claimed_at is not null then
    update public.learning_profiles
    set role = 'owner'
    where telegram_id = p_telegram_id;
    return jsonb_build_object('success', true, 'already_claimed', true, 'role', 'owner',
      'xp', v_profile.xp, 'store_xp_balance', v_profile.store_xp_balance);
  end if;

  update public.learning_profiles
  set role = 'owner',
      xp = coalesce(xp, 0) + 50000,
      store_xp_balance = coalesce(store_xp_balance, 0) + 50000,
      creator_reward_claimed_at = now(),
      updated_at = now()
  where telegram_id = p_telegram_id
  returning * into v_profile;

  return jsonb_build_object('success', true, 'already_claimed', false, 'role', v_profile.role,
    'xp', v_profile.xp, 'store_xp_balance', v_profile.store_xp_balance,
    'public_id', v_profile.public_id);
end;
$$;

revoke all on function public.claim_edu_creator(text) from public, anon, authenticated;
grant execute on function public.claim_edu_creator(text) to service_role;
