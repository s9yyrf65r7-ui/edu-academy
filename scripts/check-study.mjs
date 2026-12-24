// Regression checks against the real browser curriculum and progress module.
import {courseFiles} from './build-learning.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
const file=name=>fs.readFileSync(name,'utf8');
const storage=new Map();
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
const window={};
const run=code=>vm.runInNewContext(code,{window,localStorage,console});
for(const f of courseFiles)run(file(f));
const engine=file('education-engine.js');
const slice=engine.indexOf("const PROGRESS_KEY = 'edu_learning_progress_v1'");
run(engine.slice(engine.lastIndexOf('(function () {',slice),engine.indexOf('})();',slice)+5));
const EDU=window.EDU;
const reviewStart=engine.indexOf("const REVIEW_KEY = 'edu_spaced_review_v2'");
run(engine.slice(engine.lastIndexOf('(function () {',reviewStart),engine.indexOf('})();',reviewStart)+5));
run(file('study-model.js'));
const requests=[];
const supabaseClient={functions:{invoke:async(name,{body})=>{
  requests.push({name,body});
  return {data:{success:true,reply:'Один из вариантов.'}};
}}};
vm.runInNewContext(file('situations.js'),{window,localStorage,console,supabaseClient});
const situations=EDU.situations;
const m=EDU.studyModel;
let count=0, exams=0, topics=0, advanced=0;
for(const lang of ['en','de','es','fr','zh']){
  const levels=lang==='zh'?[1,2,3,4,5,6].map(n=>'HSK '+n):[...(lang==='en'?['A0']:[]),'A1','A2','B1','B2','C1','C2'];
  assert.equal(EDU.cases[lang].length,20);
  for(const level of levels){
    const key=lang.toUpperCase()+'_'+level.replace(' ','');
    const c=m.course(key);
    assert.ok(c);
    assert.equal(situations.list(c).length,0);
    const titles=new Set();
    for (const unit of c.units){
      const pair=situations.pair(unit.id);
      assert.equal(pair?.length,2,unit.id);
      for (const scene of pair){
        assert.equal(scene.length,3,unit.id);
        assert.ok(scene.every(text=>typeof text==='string' && text.trim() && !text.includes('undefined')));
        assert.ok(!titles.has(scene[0]),unit.id+' has a duplicate situation');
        titles.add(scene[0]);
      }
    }
    assert.equal(c.next.stageId,'learn');
    assert.equal(c.next.unitIndex,0);
    assert.equal(c.completed,0);
    assert.equal(c.drills.length,5);
    assert.ok(c.drills.every(q=>q.unitIndex===0 && q.masteryStages.includes('learn')));
    assert.equal(new Set(c.drills.map(q=>q.id)).size,5);
    assert.ok(new Set(c.drills.map(q=>q.type)).size>=2);
    const ids=c.drills.map(q=>q.id);
    assert.ok(m.saveDrill(c,[1,0]));
    const resumed=m.course(key);
    assert.deepEqual(resumed.drills.map(q=>q.id),ids);
    assert.equal(resumed.results.join(','),'1,0');
    m.finishDrill(c,[1,0,-1,1,1]);
    assert.equal(m.course(key).results.length,0);
    assert.equal(m.week(c).at(-1).drill.assisted,1);
    assert.equal(m.plan(c).items.length,3);
    assert.ok(c.sections.every(b=>!b.ready && !m.examTasks(c,b).length));
    for(const unit of c.units.filter(u=>u.caseIndex!==undefined)){
      assert.equal(unit.vocab.length,10);
      assert.equal(unit.exercises.length,23);
      assert.equal(unit.dialogue.split('\n').length,4);
      assert.ok(!JSON.stringify(unit).includes('undefined'));
      assert.equal(unit.title,EDU.cases[lang][unit.caseIndex].title);
      advanced++;
    }
    for(const block of m.blocks(c.route.map(u=>({...u,completed:true})))){
      assert.ok(block.end-block.start>=4 && block.end-block.start<=6);
      const tasks=m.examTasks(c,block);
      assert.equal(tasks.length,10);
      assert.equal(new Set(tasks.map(q=>q.id)).size,10);
      assert.equal(new Set(tasks.map(q=>q.unitIndex)).size,block.end-block.start);
      assert.ok(tasks.every(q=>q.unitIndex>=block.start&&q.unitIndex<block.end));
      assert.ok(tasks.some(q=>q.type==='listening'));
      assert.ok(tasks.some(q=>['translate','fill'].includes(q.type)));
      if(level!=='A0')assert.ok(tasks.some(q=>q.skill==='reading'));
      const ids=tasks.map(q=>q.id);
      const second=m.examTasks(c,block,ids);
      assert.ok(second.some(e=>!ids.includes(e.id)));
      const responses=tasks.map(q=>q.answer);
      responses.fill('wrong',0,2);
      assert.equal(m.finishExam(c,block,tasks,responses).score,80);
      responses[2]='wrong';
      assert.equal(m.finishExam(c,block,tasks,responses).score,70);
      const result=m.course(key).sections[block.i].result;
      assert.equal(result.best,80);
      assert.equal(result.last,70);
      topics+=block.end-block.start; exams++;
    }
    count++;
  }
}
assert.equal(count,31);assert.equal(topics,338);assert.equal(advanced,100);
assert.equal(storage.has('edu_xp'),false);
storage.clear();
{
  const key='EN_A1',now=Date.now(),due=now+7*86400000;
  for (const stage of ['learn','practice','challenge']) {
    assert.equal(situations.list(m.course(key)).length,0);
    assert.ok(EDU.learningProgress.completeStage(key,0,stage,90).success);
  }
  const c=m.course(key),task=situations.list(c,now)[0];
  const before=localStorage.getItem('edu_learning_progress_v1');
  assert.equal(task.state,'new');
  assert.match(task.title,/Лондоне/);
  const answer='I am Anna. Where are you from?';
  await assert.rejects(situations.review(c,task,answer,true),/Telegram/);
  window.Telegram={WebApp:{initData:'test',initDataUnsafe:{user:{id:1234}}}};
  await assert.rejects(situations.review(c,task,'     '),/изучаемом/);
  await assert.rejects(situations.review(c,task,'a'.repeat(1601)),/1 600/);
  assert.equal(requests.length,0);
  assert.equal(situations.validate(m.course('ZH_HSK1'),'我叫小明。'),'');
  assert.ok(situations.validate(m.course('ZH_HSK1'),'abc'));
  const review=await situations.review(c,task,answer,true);
  const {name,body}=requests[0];
  assert.equal(name,'ai-tutor');
  assert.equal(body.context.mode,'writing_review');
  assert.equal(body.context.language,'en');
  assert.equal(body.context.level,'A1');
  assert.ok([answer,task.title,...task.goals,task.unit.writingTask.focus,'произношение'].every(x=>body.message.includes(x)));
  assert.equal(situations.list(c,now)[0].state,'new');
  const mark={met:1,ai:true,voice:true};
  assert.equal(situations.finish(c,task,{met:3},now),null);
  const saved=situations.finish(c,task,mark,now);
  assert.equal(saved.due,due);
  assert.equal(situations.finish(c,task,mark,now+1),null);
  assert.equal(situations.list(c,due-1)[0].state,'waiting');
  assert.equal(situations.finish(c,saved,mark,due-1),null);
  const dayOne=m.week(c,new Date(now)).at(-1).situations[0];
  assert.equal(dayOne.title,task.title);
  assert.equal(dayOne.met,1);
  assert.ok(dayOne.voice&&dayOne.ai);
  window.Telegram.WebApp.initDataUnsafe.user.id=4321;
  assert.equal(situations.list(c,due)[0].state,'new');
  window.Telegram.WebApp.initDataUnsafe.user.id=1234;
  assert.equal(localStorage.getItem('edu_learning_progress_v1'),before);
  for(const stage of ['learn','practice','challenge'])EDU.learningProgress.completeStage(key,1,stage,90);
  const another=m.course(key);
  assert.equal(situations.list(another,due-1)[0].state,'new');
  const second=situations.list(another,due)[0];
  assert.equal(second.state,'due');
  assert.equal(second.unit.id,task.unit.id);
  assert.notEqual(second.title,task.title);
  assert.ok(second.goals.every(g=>!task.goals.includes(g)));
  const finished=situations.finish(c,second,{met:2},due);
  assert.equal(finished.state,'done');
  assert.equal(finished.first.met,1);
  assert.equal(finished.second.met,2);
  assert.equal(situations.finish(c,second,mark,due+1),null);
  const week=m.week(c,new Date(due));
  assert.equal(week.flatMap(r=>r.situations||[]).length,1);
  assert.equal(week.at(-1).situations[0].title,second.title);
  for (const value of storage.values())assert.ok(!value.includes(answer)&&!value.includes(review));

  assert.equal(storage.has('edu_xp'),false);
  assert.equal(storage.has('edu_spaced_review_v2'),false);
  delete window.Telegram;
  storage.clear();
}
const key='EN_C2', first=m.course(key), unit=first.units[1];
const checkpoint='edu_lesson_checkpoint_v2:'+first.code+':'+unit.id+':learn';
localStorage.setItem(checkpoint,JSON.stringify({answers:['answer'],savedAt:Date.now()}));
assert.equal(m.course(key).next.unitIndex,1);
localStorage.removeItem(checkpoint);
for(const n of [1,2,3]){
  localStorage.setItem('edu_study_goal_v1',n);
  assert.equal(m.plan(first).items.length,n);
}
const old=new Date();old.setDate(old.getDate()-8);
const attempt=(i,stage,date)=>({completed:true,lesson_key:'en:C2@v2:unit-'+(i+1)+':'+stage,completed_at:date.toISOString(),score:85});
const all=[0,1,2,3,4].flatMap(i=>['learn','practice','challenge'].map(stage=>attempt(i,stage,old)));
EDU.learningProgress.importServerAttempts(all);
const ready=m.course(key);
assert.equal(ready.pending.i,0);
assert.equal(ready.next.unitIndex,5);
const today=new Date();
EDU.learningProgress.importServerAttempts([attempt(0,'challenge',today),...all]);
const repeated=m.week(m.course(key));
assert.equal(repeated.flatMap(r=>r.topics).length,0);
assert.equal(repeated.at(-1).stages.length,1);
for (const stage of ['learn','practice','challenge'])assert.ok(EDU.learningProgress.completeStage(key,5,stage,90).success);
const queue=[{id:first.units[2].exercises[1].id,due:0}];
localStorage.setItem('edu_spaced_review_v2',JSON.stringify(queue));
assert.equal(m.course(key).drills[0].id,queue[0].id);
assert.equal(m.week(m.course(key)).at(-1).topics[0],5);
m.record(ready,'talk',{title:'Собеседование'});
assert.ok(m.plan(ready).items.find(t=>t.kind==='talk').done);
const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
assert.ok(!m.plan(ready,tomorrow).items.find(t=>t.kind==='talk').done);
const recall=unit.exercises.find(q=>q.type==='fill');
m.noteRecall(first.code,recall,true,1,today);
m.noteRecall(first.code,recall,true,0,today);
assert.equal(m.evidence(first,m.week(first,today)).length,0);
m.noteRecall(first.code,recall,true,0,tomorrow);
assert.equal(m.evidence(first,m.week(first,tomorrow))[0].again,true);
assert.equal(m.evidence(m.course('FR_A1'),m.week(first,tomorrow)).length,0);
// An initially correct typed response should reappear after a delay.
const typed=first.units[0].exercises.find(q=>q.type==='fill');
const yesterday=new Date(Date.now()-86400010);
m.noteRecall(first.code,typed,true,0,yesterday);
const mixed=m.course(key);
assert.equal(mixed.drills[0].practiceReason,'mistake');
assert.equal(mixed.drills[1].id,typed.id);
assert.equal(mixed.drills[1].practiceReason,'recall');
m.noteRecall(first.code,typed,true,0);
assert.equal(m.course(key).recall,0);
assert.equal(m.read('study.memory:'+first.code)[typed.id].interval,3);
assert.equal(m.course('FR_A1').recall,0);
const interrupted=m.course(key);
m.saveDrill(interrupted,[-1,0,1]);
assert.equal(m.course('FR_A1').results.length,0);
assert.equal(m.course(key).results.length,3);
m.saveDrill(interrupted,[1,0,22]);
assert.equal(m.course(key).results.length,0);
const sync=file('supabase/functions/learning-sync/index.ts');
const pages=[];
const completedAttempts=vm.runInNewContext(stripTypeScriptTypes(sync.slice(sync.indexOf('async function completedAttempts'),sync.indexOf('async function getState(')))+'\ncompletedAttempts',{
  db:async path=>{
    const params=new URLSearchParams(path.split('?')[1]);
    assert.equal(params.get('telegram_id'),'eq.123');
    assert.equal(params.get('completed'),'eq.true');
    const offset=Number(params.get('id').slice(3));
    pages.push(offset);
    return Array.from({length:Math.min(1014-offset,1000)},(_,i)=>({id:offset+i+1,score:90}));
  }
});
assert.equal((await completedAttempts('123')).length,1014);
assert.deepEqual(pages,[0,1000]);
const html=file('index.html');
const place=vm.runInNewContext(html.slice(html.indexOf('function getPlacementLevelIndex('),html.indexOf('function finishPlacement()'))+'\nplacementLevel');
const en={id:'en',levels:['A0','A1','A2','B1','B2','C1','C2']};
assert.equal(place(en,[{total:2,correct:1}]),'A0');
assert.equal(place(en,[{total:2,correct:2}]),'A1');
assert.equal(place(en,Array(6).fill({total:2,correct:2})),'C2');
console.log('Study plan, weekly report, placement, exam retakes and history pagination OK',{count,topics,exams,advanced});
