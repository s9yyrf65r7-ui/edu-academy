import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const sync = fs.readFileSync('supabase/functions/learning-sync/index.ts', 'utf8');
const reminders = fs.readFileSync('supabase/functions/edu-reminders/index.ts', 'utf8');
const migration = fs.readFileSync('supabase/migrations/20261205125927_edu_reminders_and_premium_streak_freeze.sql', 'utf8');

for (const [label, fragment] of [
  ['Telegram write-access permission', 'requestWriteAccess'],
  ['user-controlled reminder toggle', 'toggleEduReminders'],
  ['reminder hour selector', 'eduReminderHour'],
  ['reminder preference load', "eduLearningSync('reminder_settings')"],
  ['server freeze state display', "eduLearningSync('streak_freeze_state')"],
  ['once-per-day reminder explanation', 'Одно сообщение в Telegram в день']
]) assert.ok(html.includes(fragment), label + ' is missing from the app UI');

for (const fragment of [
  'body.action === "reminder_settings"',
  'body.action === "streak_freeze_state"',
  'reminders_enabled',
  'reminder_hour',
  'body.timezone',
  'new Intl.DateTimeFormat',
  'get_edu_streak_freeze_state'
]) assert.ok(sync.includes(fragment), 'learning-sync is missing ' + fragment);

const saveHour = html.match(/async function saveEduReminderHour\\(\\)\\{[\\s\\S]*?\\n\\}/)?.[0] || '';
assert.ok(saveHour.includes("eduLearningSync('reminder_settings',{hour}"), 'Reminder hour must be persisted when changed');
assert.ok(!saveHour.includes('if(!eduReminderEnabled)'), 'Reminder hour persistence must not depend on reminders being enabled');

for (const fragment of [
  'x-edu-cron-secret',
  'get_edu_reminder_cron_secret',
  'Intl.DateTimeFormat',
  'last_reminder_date',
  'last_activity_date',
  'sendMessage',
  'reminder_hour',
  'reminders_enabled'
]) assert.ok(reminders.includes(fragment), 'Reminder worker is missing ' + fragment);

for (const fragment of [
  'learning_profiles_premium_streak_freeze',
  'learning_streak_freeze_events',
  'streak_freeze_balance',
  'streak_freeze_granted_month',
  'premium_subscriptions',
  'old.last_activity_date = new.last_activity_date - 2',
  'edu-reminders-every-15m',
  'vault.create_secret',
  'get_edu_reminder_cron_secret',
  'revoke all on public.learning_streak_freeze_events from public, anon, authenticated'
]) assert.ok(migration.includes(fragment), 'Database migration is missing ' + fragment);

assert.ok(migration.includes('grant execute on function public.get_edu_streak_freeze_state(text) to service_role'));
assert.ok(migration.includes('grant execute on function public.get_edu_reminder_cron_secret() to service_role'));
assert.ok(reminders.includes('if (String(profile.last_activity_date || "") === parts.date)'));
assert.ok(reminders.includes('if (String(profile.last_reminder_date || "") === parts.date)'));
assert.ok(reminders.includes('offset += 20'), 'Reminder dispatch must use bounded concurrency');
assert.ok(!reminders.includes('\\\\n'), 'Reminder text must not contain literal escaped slash-n sequences');

console.log('EDU reminders and Premium streak freeze checks passed.');
