import fs from 'node:fs';
import assert from 'node:assert/strict';

const engine = fs.readFileSync('education-engine.js', 'utf8');
const sync = fs.readFileSync('supabase/functions/learning-sync/index.ts', 'utf8');
const migration = fs.readFileSync('supabase/migrations/20261205260000_learning_quest_rewards_server_authority_v1.sql', 'utf8');
const stateMigration = fs.readFileSync('supabase/migrations/20261205262000_learning_quest_state_sync_v1.sql', 'utf8');

assert.ok(sync.includes('body.action === "claim_quest_reward"'), 'Learning sync must expose the authenticated quest claim action');
assert.ok(sync.includes('rpc/claim_edu_quest_reward'), 'Learning sync must call the server reward RPC');
assert.ok(sync.includes('store_xp_balance'), 'Server state must include spendable XP balance');
assert.ok(migration.includes('security definer') && migration.includes('for update'), 'Quest reward RPC must lock the user profile');
assert.ok(migration.includes('unique (telegram_id, quest_type, quest_id, period)'), 'Quest claims must be idempotent per period');
assert.ok(migration.includes('revoke all on function public.claim_edu_quest_reward') && migration.includes('to service_role'), 'Only the server role may execute the reward RPC');
assert.ok(migration.includes("source = 'lesson_stage'"), 'Quest completion must be verified from server-recorded lesson XP');
assert.ok(migration.includes('learning_lesson_attempts') && migration.includes('learning_activity_days'), 'Lesson and active-day metrics must be checked on the server');
assert.ok(engine.includes('EDU.claimLearningReward(type, quest.id, quest.period)'), 'Quest claims must use the authenticated server action');
assert.ok(engine.includes("EDU.claimLearningReward('task', taskId, daily.date)"), 'Legacy daily tasks must use the authenticated server action');

const claimStart = engine.indexOf('async function claimQuest(type, questId)');
const claimEnd = engine.indexOf('function getQuestStats()', claimStart);
assert.ok(claimStart >= 0 && claimEnd > claimStart, 'Async quest claim handler missing');
const claimSource = engine.slice(claimStart, claimEnd);
assert.ok(!claimSource.includes('EDU.gamification.addXP') && !claimSource.includes('EDU.addXP'), 'Quest claim must not award XP in local storage');

const taskStart = engine.indexOf('async function claimTask(taskId)');
const taskEnd = engine.indexOf('function getActivityCalendar', taskStart);
assert.ok(taskStart >= 0 && taskEnd > taskStart, 'Async daily task claim handler missing');
const taskSource = engine.slice(taskStart, taskEnd);
assert.ok(!taskSource.includes('addXP('), 'Daily task claim must not award XP in local storage');

assert.ok(!engine.includes("id: 'daily_words'") && !engine.includes("id: 'daily_speaking'") && !engine.includes("id: 'weekly_words'"), 'Unverified local-only quest types must not be rewardable');
assert.ok(engine.includes('supportedDaily') && engine.includes('supportedWeekly'), 'Old unsupported local quest states must be reset');
const dailyCatalog = engine.slice(engine.indexOf('const DAILY_TEMPLATES ='), engine.indexOf('const WEEKLY_TEMPLATES'));
const dailyIds = [...dailyCatalog.matchAll(/id: '([^']+)'/g)].map(match => match[1]);
assert.equal(dailyIds.length, 10, 'Daily quest pool must contain ten templates');
assert.ok(dailyCatalog.includes("metric: 'highAccuracyLessons'"), 'Daily quests must include server-verifiable high-accuracy lesson goals');
const expandedRewards = fs.readFileSync('supabase/migrations/20261208100000_expand_daily_quest_reward_catalog_v1.sql', 'utf8');
const accuracyRewards = fs.readFileSync('supabase/migrations/20261210224847_daily_quest_accuracy_challenges.sql', 'utf8');
for (const id of dailyIds) {
  const rewardExists = expandedRewards.includes("when '" + id + "'") || accuracyRewards.includes(id);
  assert.ok(rewardExists, 'Server must verify and reward daily quest ' + id);
}
assert.ok(engine.includes("['lessons', 'xp', 'highAccuracyLessons']"), 'Daily set must contain one lesson, XP, and accuracy goal');
assert.ok(engine.includes('const bonusPool = DAILY_TEMPLATES.filter'), 'Daily set must include an optional bonus challenge');
assert.ok(engine.includes('const fullSetIds = [...selected, ...(bonus ? [bonus] : [])]'), 'No-repeat comparison must include the bonus challenge');
assert.ok(engine.includes('bonus: true') || engine.includes('createQuest(bonus, date, true)'), 'Bonus challenge must be marked optional');
console.log('Quest rewards OK: server-verified claims, server-synced progress, and XP credited to the spendable wallet.');

assert.ok(sync.includes('body.action === "quest_state"'), 'Learning sync must expose authenticated quest-state hydration');
assert.ok(sync.includes('rpc/get_edu_quest_state'), 'Quest state must be loaded from the server RPC');
assert.ok(stateMigration.includes('get_edu_quest_state') && stateMigration.includes('learning_quest_claims'), 'Quest state RPC must return server metrics and claimed rewards');
assert.ok(stateMigration.includes('revoke all on function public.get_edu_quest_state') && stateMigration.includes('to service_role'), 'Quest state RPC must be service-role only');
assert.ok(engine.includes('function applyServerTaskState') && engine.includes('EDU.gamification.applyServerTaskState'), 'Daily tasks must hydrate server progress and claimed rewards');
assert.ok(engine.includes('function applyServerQuestState'), 'Client must hydrate quest progress from server metrics');
assert.ok(engine.includes("action: 'quest_state'") && engine.includes('EDU.quests.applyServerState'), 'Initial learning sync must hydrate server quest state');
