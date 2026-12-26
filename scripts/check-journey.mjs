// No network, microphone or token is used in this test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';
const read=p=>fs.readFileSync(p,'utf8');
const env={window:{EDU:{}},document:{getElementById:()=>({}),addEventListener(){}},escapeHTML:x=>x};
for(const name of ['learning-answers','goal-practice','pronunciation'])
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
const status=(rows,premium=false,owner=false)=>new Function('db','isOwner',fn+'; return freeLessonStatus;')(
  async u=>u.startsWith('premium_')?premium?[{expires_at:'2100-01-01'}]:[]:rows,async()=>owner
)('test','Europe/Moscow');
const last={course_key:'en:A1@v2',lesson_key:'en:A1@v2:unit-2:challenge',completed_at:new Date().toISOString()};
const lock=await status([last]);
assert.equal(lock.used,true);assert.equal(lock.course_key,last.course_key);assert.equal(lock.unit_index,1);
assert.equal((await status([])).used,false);
assert.equal((await status([{...last,completed_at:'2001-01-01'}])).used,false);
assert.equal((await status([last],true)).used,false);
assert.equal((await status([last],false,true)).used,false);
console.log('32 situations in 5 languages, transcript alignment, pauses, pitch and access status OK');
