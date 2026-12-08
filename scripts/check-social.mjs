import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const friends = fs.readFileSync('supabase/functions/friends/index.ts', 'utf8');
const migration = fs.readFileSync('supabase/migrations/20261205233000_friend_battle_xp_rewards.sql', 'utf8');
const quotaMigration = fs.readFileSync('supabase/migrations/20261205261000_friends_quota_allow_all_actions_v1.sql', 'utf8');

const quotaActions = ['list','search','send','respond','remove','profile','leaderboard','battle_create','battle_accept','battle_decline','battle_cancel','battle_state','battle_answer','battle_list'];
for (const action of quotaActions) {
  assert.ok(quotaMigration.includes("'" + action + "'"), 'Quota guard must allow supported action: ' + action);
}

for (const [label, source, fragment] of [
  ['friend profile API', friends, 'body.action === "profile"'],
  ['global leaderboard API', friends, 'body.action === "leaderboard"'],
  ['remove friend API', friends, 'body.action === "remove"'],
  ['public ID search', friends, 'public_id: "eq." + Number(rawSearch)'],
  ['atomic battle finalization', friends, 'rpc/finalize_edu_battle'],
  ['battle history completion timestamp', friends, 'completed_at'],
  ['one-tap rematch UI', html, 'async function rematchBattle(battleId)'],
  ['rematch reuses previous opponent and language', html, "friendsApi('battle_create',{targetId,language:battle.language,level:battle.level})"],
  ['battle win streak display', html, 'function getBattleWinStreak(battles)'],
  ['battle win streak card', html, 'Серия побед: '],
  ['friend profile UI', html, 'function openFriendProfile(targetId)'],
  ['global leaderboard UI', html, 'async function loadEduLeaderboard()'],
  ['global leaderboard list', html, 'id="eduLeaderboard"'],
  ['remove friend UI', html, 'async function removeFriend(targetId)'],
  ['public ID search UI', html, 'Публичный ID · 000001'],
  ['battle reward display', html, 'battle.myRewardXp'],
  ['all-time completed battle count API', friends, 'completedBattleCount'],
  ['exact completed battle count query', friends, 'Prefer: "count=exact"'],
  ['achievement count uses server total', html, 'data.completedBattleCount'],
  ['battle reward event table', migration, 'learning_battle_rewards'],
  ['idempotent battle reward', migration, 'unique (battle_id, telegram_id)'],
  ['daily battle reward cap', migration, '< 5'],
  ['profile action quota allowlist', quotaMigration, "'profile'"],
  ['remove action quota allowlist', quotaMigration, "'remove'"],
  ['leaderboard action quota allowlist', quotaMigration, "'leaderboard'"],
  ['battle action quota allowlist', quotaMigration, "'battle_cancel'"],
  ['winner XP reward', migration, 'v_challenger_base := case'],
]) {
  assert.ok(source.includes(fragment), label + ' is missing');
}

for (const [label, source, fragment] of [
  ['friend activity API', friends, 'last_activity_date'],
  ['friend activity list UI', html, 'user.last_activity_date'],
  ['friend activity profile UI', html, 'Последнее занятие: '],
]) {
  assert.ok(source.includes(fragment), label + ' is missing');
}

for (const [label, source, fragment] of [
  ['friend activity API', friends, 'last_activity_date'],
  ['friend activity API summary', friends, 'recentActivity'],
  ['friend activity list UI', html, 'user.last_activity_date'],
  ['friend activity profile UI', html, 'Последнее занятие: '],
  ['seven-day activity metrics', html, 'УРОКОВ ЗА 7 ДНЕЙ'],
]) {
  assert.ok(source.includes(fragment), label + ' is missing');
}

const broadcast = fs.readFileSync('supabase/functions/edu-broadcast/index.ts', 'utf8');
const broadcastMigration = fs.readFileSync('supabase/migrations/20261205270000_edu_telegram_broadcasts_v1.sql', 'utf8');
const broadcastCountsMigration = fs.readFileSync('supabase/migrations/20261205271000_edu_broadcast_count_rpc.sql', 'utf8');
for (const [label, source, fragment] of [
  ['broadcast admin authorization', broadcast, 'requireAdmin(String(body.initData || ""))'],
  ['broadcast Telegram delivery', broadcast, 'sendMessage'],
  ['broadcast recipient snapshot', broadcast, 'learning_profiles?select=telegram_id'],
  ['broadcast per-recipient delivery status', broadcastMigration, 'edu_broadcast_recipients'],
  ['broadcast RLS protection', broadcastMigration, 'enable row level security'],
  ['broadcast count RPC restricted to service role', broadcastCountsMigration, 'to service_role'],
  ['broadcast admin UI', html, 'id="eduBroadcastMessage"'],
  ['broadcast confirmation', html, 'confirm(\'Подготовить рассылку всем пользователям EDU Academy?'],
  ['broadcast progress display', html, 'function renderEduBroadcastStatus(data)'],
  ['broadcast resumable batches', html, 'function continueEduBroadcast()']
]) assert.ok(source.includes(fragment), label + ' is missing');

assert.ok(friends.includes('role=eq.student&telegram_id=neq.710446732'), 'Owner must be excluded from overall leaderboard');
assert.ok(friends.includes('display_name,avatar_url,xp,current_streak'), 'Leaderboard must not select Telegram usernames');
assert.ok(html.includes('Этот ник увидят другие ученики'), 'Profile must explain user-selected nickname');
assert.ok(html.includes("action:'profile_name'"), 'Profile nickname must persist through the server');
console.log('Social system OK: public-ID search, owner exclusion, user-selected EDU nicknames and battle rewards are covered.');
