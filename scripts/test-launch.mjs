// Run from the repo root with @electric-sql/pglite. Synthetic rows only.
import {PGlite} from '@electric-sql/pglite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const db=new PGlite();
const sql=file=>readFileSync('supabase/migrations/'+file+'.sql','utf8');
const run=s=>db.exec(s);
const val=async s=>Object.values((await db.query(s)).rows[0])[0];
await run(`
create role anon;
create role authenticated;
create role service_role;
create table learning_profiles(telegram_id text primary key, role text default 'student', created_at timestamptz default now());
create table learning_user_sessions(telegram_id text,session_id uuid,started_at timestamptz default now(),last_seen_at timestamptz default now(),unique(telegram_id,session_id));
create table edu_campaign_attribution(telegram_id text primary key,campaign_code text,first_seen_at timestamptz default now(),launch_count int default 1);
create function track_edu_campaign_attribution(text,text) returns void language sql as $$
 insert into public.edu_campaign_attribution(telegram_id,campaign_code) values($1,$2) on conflict(telegram_id) do update set launch_count=edu_campaign_attribution.launch_count+1;
$$;
insert into learning_profiles(telegram_id,role) values('111','student'),('222','student'),('333','owner'),('444','student');
grant select,insert,update on all tables in schema public to service_role;
alter role service_role bypassrls;
`);
await run(sql('20261229045841_launch_sources'));
await run('set role anon');
await assert.rejects(val("select edu_record_start('111','test')"),/permission denied/);
await run('reset role; set role service_role');
const open=(id,src)=>val("select edu_open_app('"+id+"','9293ad99-5395-4192-a55b-7a8aa8a6c000',"+src+")");
await run("select edu_record_start('111','channel_a'), edu_record_start('333','owner'); select edu_record_start('111','channel_b')");
assert.equal(await val("select count(*) from edu_bot_starts"),1);
await open(111,'null');await open(111,'null');await open(222,"'direct'");await open(333,"'owner'");await open(444,"'ref_22'");
assert.equal(await val("select campaign_code from edu_campaign_attribution where telegram_id='111'"),'channel_a');
assert.equal(await val('select sum(launch_count)::int from edu_campaign_attribution'),2);
assert.equal(await val('select count(*) from learning_user_sessions'),3);
await run('reset role');
console.log('Campaign routing, session deduplication, referral and staff exclusion OK');
await run(`
alter table learning_profiles add display_name text, add avatar_url text, add username text, add timezone text;
create table premium_subscriptions(telegram_id text,expires_at timestamptz);
create table premium_trial_claims(telegram_id text);
create table premium_payments(telegram_id text,plan text,currency text,amount int,paid_at timestamptz default now());
create table edu_previews(learner text,token uuid);
create table ai_tutor_usage(telegram_id text primary key, minute_bucket timestamptz, minute_count integer, day_bucket date, day_count integer, updated_at timestamptz);
create table learning_lesson_attempts(telegram_id text,lesson_key text,completed boolean,completed_at timestamptz,started_at timestamptz,course_key text);
insert into premium_subscriptions values('111',now()+interval '10 days');
grant select,insert,update,delete on all tables in schema public to service_role;
`);
const safety=sql('20261229045849_launch_safety');
for(const t of safety.split('tables text[]:=array[')[1].split('];')[0].replaceAll("'","").split(',')){
  await run('create table if not exists '+t.trim()+' (id text)');
}
const rewards=sql('20261226132843_academy_rewards');
await run(rewards.slice(rewards.indexOf('create function public.edu_preview'),rewards.indexOf('create function public.edu_invite')));
await run(sql('20261205230000_ai_tutor_quota_reservations'));
await run(safety.split('select cron.schedule')[0]);
assert.equal(await val("select state from edu_ops.snapshot_status"),'ok');
await run("create temp table restored as select * from jsonb_populate_recordset(null::learning_profiles,(select payload->'learning_profiles' from edu_ops.snapshots))");
assert.equal(await val('select count(*) from restored'),4);
await run('set role authenticated');
await assert.rejects(val("select edu_sync_access('111','UTC')"),/permission denied/);
await run('reset role;set role service_role');
await assert.rejects(val('select * from edu_ops.snapshots'),/permission denied/);
assert.equal(await val("select edu_sync_access('555','UTC')"),'student');
await run("update edu_ops.windows set hits=180 where learner='555'");
assert.equal(await val("select edu_sync_access('555','UTC')"),'limited');
const slot=(id,k)=>val("select edu_tutor_slot('"+id+"','"+k+"',gen_random_uuid())");
assert.equal(await slot(222,'live'),'premium');
for(let i=0;i<3;i++)assert.equal(await slot(222,'text'),'preview');
assert.equal(await slot(222,'text'),'preview_end');
assert.equal(await slot(111,'live'),'premium_ok');
assert.equal(await val("select used from edu_ops.ai_daily"),6);
for(let i=0;i<12;i++)assert.equal(await slot(111,'speech'),'premium_ok');
assert.equal(await slot(111,'speech'),'limited');
assert.equal(await val("select day_count from ai_tutor_usage where telegram_id='111'"),1);
await run('update edu_ops.ai_daily set max_units=used+1');
assert.equal(await slot(111,'live'),'daily');
assert.equal(await slot(111,'text'),'premium_ok');
assert.equal(await slot(333,'text'),'daily');
assert.equal(await val("select used=max_units from edu_ops.ai_daily"),true);
await run('reset role');
console.log('Snapshot restore, access controls, shared and individual quotas OK');
await run(sql('20261229045850_launch_metrics'));
await run(`
insert into learning_profiles(telegram_id,created_at) values('666',now()-interval '10 days');
insert into learning_lesson_attempts(telegram_id,lesson_key,completed,completed_at) values
 ('111','en:A1@v2:unit-1:challenge',true,now()),
 ('666','zh:HSK 1:unit-3:learn',true,now()-interval '5 days'),
 ('666','zh:HSK 1:unit-3:practice',false,now()-interval '3 days');
insert into premium_payments values('111','week_v3','XTR',100,now()),('111','week_v3','XTR',100,now()),('222','test_2m','XTR',1,now());
set role service_role;
`);
await assert.rejects(val("select edu_launch_metrics('111')"),/Staff only/);
const stats=await val("select edu_launch_metrics('333')");
assert.equal(stats.today.new,4);
assert.equal(stats.today.opened,1);
assert.equal(stats.today.tagged,2);
assert.equal(stats.today.buyers,1);
assert.equal(stats.today.stars,200);
assert.equal(stats.today.topic,1);
assert.equal(stats.today.stage,1);
assert.equal(stats.health.copy_ok,true);
assert.equal(stats.health.refused,2);
assert.deepEqual(stats.paused,[{lesson_key:'zh:HSK 1:unit-3:practice',students:1}]);
console.log('First-day cohort, safe payment counts, dormant steps and alerts OK');
await db.close();
