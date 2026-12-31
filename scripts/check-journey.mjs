// No network, microphone or token is used in this test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';
const read=p=>fs.readFileSync(p,'utf8');
const env={window:{EDU:{}},document:{getElementById:()=>({}),addEventListener(){}},escapeHTML:x=>x};
for(const name of ['learning-answers','goal-practice','pronunciation','learner-coach'])
  vm.runInNewContext(read(name+'.js'),env);
const {phrases,answers,pronunciation}=env.window.EDU;
assert.equal(phrases.count,32);
for(const lang of ['en','de','es','fr','zh']){
  const seen=new Set();
  for(let i=0;i<32;i++){
    const s=phrases.scene(i,lang);
    assert.ok(s.ru&&s.en&&s.text&&s.chunk&&s.after!==undefined);
    assert.ok(!seen.has(s.text));seen.add(s.text);
    assert.ok(answers.matches({answer:s.chunk},s.chunk));
    assert.equal(!!s.pinyin,lang==='zh');
    assert.doesNotMatch(s.text,/undefined|\[|\]/);
    const result=pronunciation.compare(s.text,s.text,lang);
    assert.equal(result.matched,result.total);
    assert.equal(result.extra,0);
    assert.equal(result.missed.length,0);
  }
}
assert.equal(answers.normalize(phrases.scene(0,'de').text),'wo ist der bahnhof');
assert.equal(phrases.scene(31,'zh').text,'考试是什么时候？');
assert.equal(phrases.scene(12,'fr').chunk,'veux');
const coach=env.window.EDU.coach;
assert.match(coach.gap('en',phrases.scene(8,'en'),'name'),/your перед name/);
assert.match(coach.gap('en',phrases.scene(16,'en'),'I work in office'),/артикль an/);
assert.match(coach.gap('de',phrases.scene(8,'de'),'heisst'),/ß/);
assert.match(coach.gap('es',phrases.scene(0,'es'),'la estacion'),/знаки/);
assert.match(coach.gap('fr',phrases.scene(0,'fr'),'gare'),/«la»/);
assert.match(coach.gap('zh',phrases.scene(0,'zh'),'车站'),/火/);
const {compare,analyse}=pronunciation;
assert.equal(compare('你住在哪儿？','你在哪儿？','zh').missed[0],'住');
assert.equal(compare('Tu es libre ?','Tu es es libre','fr').extra,1);
assert.equal(compare('you have time','time have you','en').matched,1);
assert.equal(analyse(new Float32Array(4000),16000),null);
const sample=Float32Array.from({length:16000},(_,i)=>i>=4800&&i<11200?0:Math.sin(2*Math.PI*i*(i<4800?150:200)/16000)*.3);
const speech=analyse(sample,16000);
assert.equal(speech.pauses,1);
assert.equal(speech.direction,1);
assert.equal(speech.seconds,1);

const src=read('supabase/functions/learning-sync/index.ts');
const fn=stripTypeScriptTypes(src.slice(src.indexOf('async function freeLessonStatus'),src.indexOf('async function getAppState')));
const status=(premium=false,owner=false)=>new Function('db','isOwner',fn+'; return freeLessonStatus;')(
  async u=>{assert.match(u,/^premium_subscriptions/);return premium?[{expires_at:'2100-01-01'}]:[];},async()=>owner
)('test');
for(const [paid,staff] of [[false,false],[true,false],[false,true]]){
  const access=await status(paid,staff);
  assert.equal(access.used,false);
  assert.equal(access.free_units,null);
  assert.equal(access.premium_active,paid||staff);
}
console.log('32 situations in 5 languages, transcript alignment, pauses, pitch and access status OK');
await import('./check-video.mjs');
