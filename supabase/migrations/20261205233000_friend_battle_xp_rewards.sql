-- Server-authoritative, idempotent XP rewards for completed friend battles.
alter table public.learning_battles
  add column if not exists challenger_reward_xp integer not null default 0,
  add column if not exists opponent_reward_xp integer not null default 0,
  add column if not exists rewarded_at timestamptz;

create table if not exists public.learning_battle_rewards (
  id bigint generated always as identity primary key,
  battle_id uuid not null references public.learning_battles(id) on delete cascade,
  telegram_id text not null references public.learning_profiles(telegram_id) on delete cascade,
  xp_amount integer not null check (xp_amount between 1 and 100),
  created_at timestamptz not null default now(),
  constraint learning_battle_rewards_once unique (battle_id, telegram_id)
);
create index if not exists learning_battle_rewards_user_day_idx
  on public.learning_battle_rewards (telegram_id, created_at desc);

alter table public.learning_battle_rewards enable row level security;
revoke all on public.learning_battle_rewards from public, anon, authenticated;
grant all on public.learning_battle_rewards to service_role;

create or replace function public.finalize_edu_battle(p_battle_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_battle public.learning_battles%rowtype;
  v_challenger_count integer;
  v_opponent_count integer;
  v_challenger_score integer;
  v_opponent_score integer;
  v_winner_id text;
  v_challenger_base integer;
  v_opponent_base integer;
  v_challenger_reward integer := 0;
  v_opponent_reward integer := 0;
begin
  if p_battle_id is null then
    return jsonb_build_object('success', false, 'error', 'Invalid battle');
  end if;

  select * into v_battle
  from public.learning_battles
  where id = p_battle_id
  for update;

  if not found then
    return jsonb_build_object('success', false, 'error', 'Battle not found');
  end if;

  if v_battle.status = 'completed' then
    return jsonb_build_object(
      'success', true, 'completed', true, 'winner_id', v_battle.winner_id,
      'challenger_reward_xp', v_battle.challenger_reward_xp,
      'opponent_reward_xp', v_battle.opponent_reward_xp
    );
  end if;

  if v_battle.status <> 'active' or v_battle.expires_at <= now() then
    return jsonb_build_object('success', false, 'error', 'Battle is no longer active');
  end if;

  select
    count(*) filter (where telegram_id = v_battle.challenger_id),
    count(*) filter (where telegram_id = v_battle.opponent_id),
    coalesce(sum(points) filter (where telegram_id = v_battle.challenger_id), 0)::integer,
    coalesce(sum(points) filter (where telegram_id = v_battle.opponent_id), 0)::integer
  into v_challenger_count, v_opponent_count, v_challenger_score, v_opponent_score
  from public.learning_battle_answers
  where battle_id = p_battle_id;

  if v_challenger_count <> 10 or v_opponent_count <> 10 then
    return jsonb_build_object('success', false, 'error', 'Both players must answer all 10 questions');
  end if;

  v_winner_id := case
    when v_challenger_score = v_opponent_score then null
    when v_challenger_score > v_opponent_score then v_battle.challenger_id
    else v_battle.opponent_id
  end;

  v_challenger_base := case
    when v_winner_id is null then 15
    when v_winner_id = v_battle.challenger_id then 20
    else 10
  end;
  v_opponent_base := case
    when v_winner_id is null then 15
    when v_winner_id = v_battle.opponent_id then 20
    else 10
  end;

  -- Serialize daily reward-cap checks for both participants in a stable order.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('battle-xp:' || least(v_battle.challenger_id, v_battle.opponent_id), 0));
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('battle-xp:' || greatest(v_battle.challenger_id, v_battle.opponent_id), 0));

  update public.learning_battles
  set status = 'completed',
      winner_id = v_winner_id,
      completed_at = now(),
      updated_at = now()
  where id = p_battle_id and status = 'active';

  with candidates as (
    select v_battle.challenger_id as telegram_id, v_challenger_base as xp_amount
    where (select count(*) from public.learning_battle_rewards r
           where r.telegram_id = v_battle.challenger_id
             and r.created_at >= date_trunc('day', now())) < 5
    union all
    select v_battle.opponent_id, v_opponent_base
    where (select count(*) from public.learning_battle_rewards r
           where r.telegram_id = v_battle.opponent_id
             and r.created_at >= date_trunc('day', now())) < 5
  ), inserted as (
    insert into public.learning_battle_rewards (battle_id, telegram_id, xp_amount)
    select p_battle_id, telegram_id, xp_amount from candidates
    on conflict (battle_id, telegram_id) do nothing
    returning telegram_id, xp_amount
  ), totals as (
    select telegram_id, sum(xp_amount)::integer as amount
    from inserted
    group by telegram_id
  )
  update public.learning_profiles p
  set xp = p.xp + totals.amount,
      store_xp_balance = p.store_xp_balance + totals.amount,
      updated_at = now()
  from totals
  where p.telegram_id = totals.telegram_id;

  select coalesce(max(xp_amount) filter (where telegram_id = v_battle.challenger_id), 0),
         coalesce(max(xp_amount) filter (where telegram_id = v_battle.opponent_id), 0)
  into v_challenger_reward, v_opponent_reward
  from public.learning_battle_rewards
  where battle_id = p_battle_id;

  update public.learning_battles
  set challenger_reward_xp = v_challenger_reward,
      opponent_reward_xp = v_opponent_reward,
      rewarded_at = now(),
      updated_at = now()
  where id = p_battle_id
  returning * into v_battle;

  return jsonb_build_object(
    'success', true, 'completed', true, 'winner_id', v_winner_id,
    'challenger_score', v_challenger_score, 'opponent_score', v_opponent_score,
    'challenger_reward_xp', v_challenger_reward,
    'opponent_reward_xp', v_opponent_reward
  );
end;
$$;

revoke all on function public.finalize_edu_battle(uuid) from public, anon, authenticated;
grant execute on function public.finalize_edu_battle(uuid) to service_role;
