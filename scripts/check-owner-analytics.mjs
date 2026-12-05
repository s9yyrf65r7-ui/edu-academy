import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const sync = fs.readFileSync('supabase/functions/learning-sync/index.ts', 'utf8');
const migration = fs.readFileSync('supabase/migrations/20261205213000_edu_owner_user_analytics.sql', 'utf8');

for (const [label, source, fragment] of [
  ['owner dashboard', html, 'id="eduAdminPanel"'],
  ['active session tracking', html, 'function startEduPresenceTracking()'],
  ['session API route', sync, 'body.action === "track_session"'],
  ['owner users API route', sync, 'body.action === "admin_users"'],
  ['server session table', migration, 'learning_user_sessions'],
  ['owner role gate', migration, "not in ('owner','admin')"],
  ['private session RLS', migration, 'enable row level security'],
  ['server duration cap', migration, 'least(90::bigint'],
  ['online timeout', migration, "interval '2 minutes'"],
]) {
  assert.ok(source.includes(fragment), label + ' is missing');
}
console.log('Owner analytics OK: private role-gated directory and active session duration tracking.');
