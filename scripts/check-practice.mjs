// Exercise production client + Edge Function logic with two isolated devices and a CAS store.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
import {courseFiles} from './build-learning.mjs';
const read=f=>fs.readFileSync(f,'utf8');
const day=86400000;
let clock=Date.now(),allowed=true,conflicts=0;
class Clock extends Date{
  static now(){return clock;}
  constructor(...args){super(...(args.length?args:[clock]));}
}
const rows=new Map();
async function db(path,opts={}){
  const [table,query]=path.split('?'), args=new URLSearchParams(query);
  if(table==='learning_lesson_attempts'){
    assert.match(args.get('lesson_key'),/^eq.en:A1@v2:unit-1:challenge$/);
    assert.equal(args.get('completed'),'eq.true');
    return allowed?[{id:1}]:[];
  }
  assert.equal(table,'learning_practice_v1');
  const data=JSON.parse(opts.body||'{}');
  const key=[data.telegram_id||args.get('telegram_id').slice(3),data.course_key||args.get('course_key').slice(3)].join('/');
  const prev=rows.get(key);
  if(!opts.method)return prev?[structuredClone(prev)]:[];
  if(opts.method==='POST'&&prev || opts.method==='PATCH'&&Number(args.get('revision').slice(3))!==prev.revision){
    conflicts++;return [];
  }
  rows.set(key,{...prev,...data});
  return [{revision:data.revision}];
}
const source=read('supabase/functions/learning-sync/index.ts');
const serverContext={URLSearchParams,Date:Clock,db,reply:(data,status=200)=>({data,status})};
const server=stripTypeScriptTypes(read('supabase/functions/learning-sync/curriculum.ts').replace(/^export /gm,'')+
  '\n'+source.slice(source.indexOf('async function practiceRequest'),source.indexOf('Deno.serve('))+'\n;({practiceRequest,practiceCore})');
const {practiceRequest,practiceCore:serverCore}=vm.runInNewContext(server,serverContext);
const api=(body,id='101')=>practiceRequest(id,structuredClone({action:'practice_sync',courseKey:'en:A1@v2',...body}));
function device(id=101){
  const storage=new Map(),window={Telegram:{WebApp:{initData:'test',initDataUnsafe:{user:{id}}}}};
  const ctx=vm.createContext({window,console,Date:Clock,TextEncoder,
    setTimeout:()=>1,clearTimeout(){},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
    supabaseClient:{functions:{invoke:async(name,{body})=>{
      assert.equal(name,'learning-sync');
      assert.equal(body.initData,'test');
      const {data,status}=await api(body,String(window.Telegram.WebApp.initDataUnsafe.user.id));
      return status===200?{data:structuredClone(data)}:{error:{context:{status}}};
    }}}
  });
  const run=source=>vm.runInContext(source,ctx);
  for(const file of courseFiles)run(read(file));
  const engine=read('education-engine.js');
  for(const marker of ['const REVIEW_KEY =','const PROGRESS_KEY =']){
    const i=engine.indexOf(marker);
    run(engine.slice(engine.lastIndexOf('(function () {',i),engine.indexOf('})();',i)+5));
  }
  for(const file of ['study-model.js','situations.js','practice-sync.js'])run(read(file));
  const {EDU}=window;
  for(const stage of ['learn','practice','challenge'])EDU.learningProgress.completeStage('EN_A1',0,stage,90);
  return {EDU,storage,model:EDU.studyModel,account:window.Telegram.WebApp.initDataUnsafe.user,
    sync:EDU.practiceSync,course:()=>EDU.studyModel.course('EN_A1')};
}
const a=device(),b=device(),core=a.EDU.practiceCore;
const correct=q=>q.type==='word_order'?q.words:q.answer;
let count=0;
for(const lang of ['en','de','es','fr','zh']){
  const levels=lang==='zh'?[1,2,3,4,5,6].map(n=>'HSK '+n):[...(lang==='en'?['A0']:[]),'A1','A2','B1','B2','C1','C2'];
  for(const level of levels){
    const code=a.EDU.masteryCourseKey(lang+':'+level);
    const course=core.course(code);
    const remote=serverCore.course(code);
    for(const [i,unit] of course.units.entries()){
      const ids=new Set(),history=[];
      for(let round=0;round<2;round++){
        const items=core.questions(unit,round);
        assert.equal(items.length,3);
        assert.ok(items.some(q=>['translate','fill'].includes(q.type)));
        for(const q of items)ids.add(q.id);
        const mark=serverCore.grade(remote.units[i],history,round,items.map(correct),clock+day*7*round);
        assert.equal(mark?.missed.length,0,unit.id);
        history.push(mark);
      }
      assert.equal(ids.size,6,unit.id);
      assert.equal(core.due(history[1]),clock+37*day);
      count++;
    }
  }
}
assert.equal(count,338);
const c=a.course(),unit=c.units[0];
assert.equal((await api({courseKey:'en:invalid'})).status,400);
const post={action:'knowledge_submit',unitIndex:0,round:0,answers:core.questions(unit,0).map(correct)};
allowed=false;
assert.equal((await api(post)).status,403);
allowed=true;
assert.equal((await api({...post,answers:[],score:3})).status,400);
const s=a.EDU.situations.list(c)[0];
a.EDU.situations.finish(c,s,{met:2,ai:true,voice:true});
a.model.saveDrill(c,[1,0]);
a.model.record(c,'talk',{scene:0,title:'private message',voice:true});
const typed=unit.exercises.find(q=>q.type==='fill');
a.model.noteRecall(c.code,typed,true,0,new Clock());
await a.sync.sync(c);
assert.ok(!JSON.stringify([...rows]).includes('private message'));
await b.sync.sync(b.course());
const resumed=b.course();
assert.equal(resumed.results.join(','),'1,0');
assert.equal(resumed.drills.map(q=>q.id).join(),c.drills.map(q=>q.id).join());
assert.equal(b.EDU.situations.list(resumed)[0].state,'waiting');
assert.ok(b.model.read('study.memory:'+c.code)[typed.id]);
assert.equal(b.model.week(resumed).at(-1).talk.title,'Знакомство');
assert.equal(resumed.checks[0].state,'new');
clock+=1000;
b.model.finishDrill(resumed,[1,0,1,-1,1]);
await b.sync.sync(resumed);
await a.sync.sync(c);
assert.equal(a.course().results.length,0,'Stale checkpoint must not reopen a completed drill');
const responses=post.answers.slice();
responses[0]='deliberately wrong';
const {mark}=await a.sync.submit(c,0,0,responses);
assert.equal(mark.missed.length,1);
assert.ok(!JSON.stringify([...rows]).includes(responses[0]));
const recentBlock={at:clock,best:90,last:80,attempts:2};
assert.equal((await api({...post,progress:{blocks:{0:recentBlock}}})).data.accepted,false);
assert.equal((await api({})).data.progress.blocks[0].last,80);
const forged=await api({progress:{checks:{[unit.id]:[{round:1,missed:[]}]}},checks:{},score:3,telegram_id:'999'});
assert.equal(forged.data.checks[unit.id][0].missed.length,1);
assert.equal((await api({},'999')).data.checks[unit.id],undefined);
await b.sync.sync(b.course());
const review=b.course();
assert.equal(review.drills[0].id,mark.missed[0]);
assert.equal(review.target,unit.title);
assert.equal(b.model.plan(review).items[0].kind,'drill');
assert.equal(b.model.plan(review).items[0].done,false);
const draft='study.exam:EN_A1:0';
b.model.save(draft,{answers:['local only']});
b.model.remove(draft);
assert.equal(b.model.read(draft).answers,undefined);
b.model.saveDrill(review,[0]);
assert.ok(!b.model.read('study.fixes:'+c.code)[review.drills[0].id]);
b.model.resolve(c,review.drills[0].id);
assert.equal(b.course().target,undefined);
clock+=7*day-1;
const repeat={...post,round:1,answers:core.questions(unit,1).map(correct)};
assert.equal((await api(repeat)).data.accepted,false);
clock++;
assert.equal(a.course().checks[0].state,'due');
repeat.answers[0]='mistake';
const results=await Promise.all([api(repeat),api(repeat)]);
assert.ok(conflicts>0);
assert.equal(results.filter(r=>r.data.accepted).length,1);
const saved=results[1].data.checks[unit.id];
assert.equal(saved.length,2);
assert.equal(core.due(saved[1]),clock+day);
a.account.id=999;
assert.equal(a.course().checks[0].state,'new');
assert.equal(a.EDU.situations.list(a.course())[0].state,'new');
assert.equal(a.course().results.length,0);
assert.deepEqual([...rows.keys()],['101/en:A1@v2']);
assert.ok(!a.storage.has('edu_xp'));
console.log('Practice sync, delayed checks, server grading, conflicts and isolation OK',{topics:count});
