// Optional local integration check. Run from repository root with @electric-sql/pglite.
import {PGlite} from '@electric-sql/pglite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const db=new PGlite();
const sql=name=>readFileSync('supabase/migrations/'+name+'.sql','utf8');
const core=sql('20261204172900_learning_core_v1');
await db.exec(core.slice(core.indexOf('CREATE TABLE'),core.indexOf('CREATE TABLE IF NOT EXISTS public.learning_review_items')));
await db.exec("alter table learning_profiles add column role text default 'student'; create table premium_subscriptions(telegram_id text,expires_at timestamptz);");
await db.exec(sql('20261223030206_english_mastery_v2_course_version'));
await db.exec(sql('20261223111926_english_a0_mastery_course_version'));
await db.exec("create role learner; revoke execute on all functions in schema public from public; create role service_role; grant execute on all functions in schema public to service_role;");
const stage=async(index,step,lang='en',score=100)=>(await db.query(
  "select public.record_learning_stage_v2('1234',$1,$2,'A1',$3,5,$4,$5,'[{}]'::jsonb,$6,'Europe/Moscow') as r",
  [lang==='en'?'en:A1@v2':lang+':A1',lang,index,step,score,score>=70?10:0])).rows[0].r;
const steps=['learn','practice','challenge'];
for(const id of steps)assert.equal((await stage(0,id)).xp_awarded,10);
await assert.rejects(stage(1,'learn'),/FREE_DAILY_LESSON_LIMIT/);
await db.exec(sql('20261228014236_lessons_with_lives'));
const expansion=sql('20261228064819_multilingual_course_limits');
await db.exec(expansion);
await db.exec(expansion); // Reapplying must not rewrite the guard again.
await db.exec('set role learner');
await assert.rejects(stage(1,'learn'),/permission denied/);
await db.exec('reset role; set role service_role');
await assert.rejects(stage(3,'learn'),/previous unit/);
await assert.rejects(stage(1,'practice'),/previous stage/);
assert.equal((await stage(1,'learn','en',60)).xp_awarded,0);
await assert.rejects(stage(1,'practice'),/previous stage/);
for(let unit=1;unit<5;unit++)for(const id of steps)assert.equal((await stage(unit,id)).xp_awarded,10);
const repeat=await stage(4,'challenge');
assert.equal(repeat.xp_awarded,0);
assert.equal(repeat.total_xp,150);
assert.equal(repeat.current_streak,1);
assert.equal((await stage(0,'learn','fr')).total_xp,160);
const record=async(lang,level,count,index,step)=>(await db.query(
  "select public.record_learning_stage_v2('2345',$1,$2,$3,$4,$5,$6,100,'[{}]'::jsonb,10,'Europe/Moscow') as r",
  [lang+':'+level,lang,level,index,count,step])).rows[0].r;
for(const lang of ['de','es','fr','zh']){
  const level=lang==='zh'?'HSK 1':'A1';
  assert.equal((await record(lang,'A0',12,0,'learn')).xp_awarded,10);
  await assert.rejects(record(lang,level,41,0,'learn'),/Unsupported course or unit/);
  await assert.rejects(record(lang,level,40,40,'learn'),/Unsupported course or unit/);
  for(let n=0;n<40;n++)for(const id of steps)
    assert.equal((await record(lang,level,40,n,id)).xp_awarded,10);
  assert.equal((await record(lang,level,40,39,'challenge')).xp_awarded,0);
}
await db.close();
console.log('All starter and 40-unit courses, XP, prerequisites, progress and grants verified.');
