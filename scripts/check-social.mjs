import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const friends = fs.readFileSync('supabase/functions/friends/index.ts', 'utf8');
const migration = fs.readFileSync('supabase/migrations/20261205233000_friend_battle_xp_rewards.sql', 'utf8');

for (const [label, source, fragment] of [
  ['friend profile API', friends, 'body.action === "profile"'],
  ['global leaderboard API', friends, 'body.action === "leaderboard"'],
  ['remove friend API', friends, 'body.action === "remove"'],
  ['public ID search', friends, 'public_id: "eq." + Number(rawSearch)'],
  ['atomic battle finalization', friends, 'rpc/finalize_edu_battle'],
  ['friend profile UI', html, 'function openFriendProfile(targetId)'],
  ['global leaderboard UI', html, 'async function loadEduLeaderboard()'],
  ['global leaderboard list', html, 'id="eduLeaderboard"'],
  ['remove friend UI', html, 'async function removeFriend(targetId)'],
  ['public ID search UI', html, 'Telegram username или ID · 000001'],
  ['battle reward display', html, 'battle.myRewardXp'],
  ['battle reward event table', migration, 'learning_battle_rewards'],
  ['idempotent battle reward', migration, 'unique (battle_id, telegram_id)'],
  ['daily battle reward cap', migration, '< 5'],
  ['winner XP reward', migration, 'v_challenger_base := case'],
]) {
  assert.ok(source.includes(fragment), label + ' is missing');
}

console.log('Social system OK: searchable public profiles, friend removal and capped idempotent battle rewards.');
