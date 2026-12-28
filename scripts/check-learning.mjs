// Exercise the shipped catalogue against the actual Supabase stage validator without network access.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
import {courseFiles, build} from './build-learning.mjs';

const read = file=>fs.readFileSync(file,'utf8');
for (const [file,source] of Object.entries(build())) assert.equal(read(file)===source,true,'Rebuild '+file);
const scope = {window:{}, console, stageExerciseSelectionCache:new Map()};
for (const file of courseFiles) vm.runInNewContext(read(file),scope,{filename:file});
const EDU = scope.EDU = scope.window.EDU;
const engine = read('education-engine.js');
const starts = [...engine.matchAll(/\(function \(\) \{/g)].map(m=>m.index);
const store = new Map();
scope.localStorage = {getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
vm.runInNewContext(engine.slice(starts[1],starts[2]),scope);
const select = vm.runInNewContext('('+engine.slice(engine.indexOf('  function selectStageExercises('),
  engine.indexOf('  // Export for the course renderer')).trim()+')',scope);
const runtime = {};
import {guard} from './edge-fixture.mjs';
const server = guard+read('supabase/functions/learning-sync/index.ts');
const backend = read('supabase/functions/learning-sync/curriculum.ts').replace(/^export /gm,'')+
  '\n'+server.slice(server.indexOf('const corsHeaders'),server.indexOf('Deno.serve('))+
  '\n;globalThis.api={getStageExercises,authoredCurriculum,answers};';
vm.runInNewContext(stripTypeScriptTypes(backend),runtime);
const {getStageExercises,authoredCurriculum,answers} = runtime.api;
const courses = ['en','de','es','fr','zh'].flatMap(lang=>
  (lang==='zh'?['A0',...[1,2,3,4,5,6].map(n=>'HSK '+n)]:['A0','A1','A2','B1','B2','C1','C2']).map(level=>[lang,level]));
// Exercise the real edge handler with synthetic Telegram and DB fixtures.
let complete,recorded;
new Function('Deno','query','api',stripTypeScriptTypes(server.replace(/^import .*$/gm,''))+
  '\nverifyTelegram=async () => ({id:114});ensureProfile=async()=>{};db=query;getStageExercises=api.getStageExercises;const answers=api.answers;')(
  {env:{get:()=> 'fixture'},serve:fn=>{complete=fn;}},
  async (path,options)=>{
    assert.equal(path,'rpc/edu_record_once');
    recorded=JSON.parse(options.body);
    return {success:true,score:recorded.p.p_score};
  },runtime.api
);
scope.escapeHTML=s=>String(s).replaceAll('<','&lt;').replaceAll('>','&gt;');
vm.runInNewContext(read('learner-coach.js'),scope);
EDU.motion={avatar:()=>''};
const ids=new Set();
let stages=0, topics=0, accepted=0;
for (const [lang,level] of courses) {
  const key=EDU.masteryCourseKey(lang+':'+level);
  const units=EDU.authoredCurriculum.getCourse(lang,level);
  const serverUnits=authoredCurriculum.getCourse(lang,level);
  assert.equal(JSON.stringify(units)===JSON.stringify(serverUnits),true,'Course mismatch '+key);
  for (const [i,u] of units.entries()) {
    topics++;
    if (lang==='en' && level.startsWith('C')) {
      assert.ok(u.reading.split(/\s+/).length>=(level==='C1'?90:135),u.id);
      assert.ok(u.exercises.some(e=>e.transfer && e.theory===u.reading));
    }
    if(lang!=='en'){
      assert.equal(u.masteryVersion,2);
      if(i>=10 && ['C1','C2','HSK 5','HSK 6'].includes(level)){
        const advanced=level==='C2'||level==='HSK 6';
        assert.ok(answers.countText(u.reading,lang)>=(advanced?135:90),u.id);
        assert.ok(u.exercises.some(e=>e.transfer && e.theory===u.reading && e.masteryStages.includes('challenge')),u.id);
      }
    }
    for (const e of u.exercises) {
      assert.ok(!ids.has(e.id),e.id); ids.add(e.id);
      const responses = e.type==='word_order' ? [e.words,e.answer] : [e.answer,...e.accept||[]];
      for (const response of responses) {
        assert.ok(EDU.lessonEngine.checkExercise(e,response).correct,'Client key '+e.id);
        assert.ok(answers.matches(e,response),'Server key '+e.id);
        accepted++;
      }
      assert.equal(answers.matches(e,''),false);
      const wrong=e.type==='matching'?{}:'<svg onload=alert(1)>';
      const hint=EDU.coach.feedback(e,wrong,EDU.lessonEngine.checkExercise(e,wrong),lang);
      assert.match(hint,/coach-feedback incorrect/,e.id);
      assert.doesNotMatch(hint,/<svg|undefined|\[object Object\]/,e.id);
      if (e.options) assert.equal(e.options.filter(o=>answers.matches(e,o)).length,1,e.id);
      if (e.type==='matching') assert.ok(!answers.matches(e,{...e.answer,extra:'wrong'}));
    }
    for (const stage of ['learn','practice','challenge']) {
      const tasks=select(u.exercises,stage,6,i,key+'_unit_'+i+'_stage_'+stage,true);
      if(lang!=='en'&&stage==='challenge'){
        assert.ok(tasks.some(q=>['translate','fill'].includes(q.type)),u.id+' needs unaided production');
        assert.ok(tasks.some(q=>q.type==='listening'),u.id+' needs listening');
      }
      const req=tasks.map(e=>e.id);
      assert.equal(req.length,6);
      if(lang!=='en'){
        const old=getStageExercises(key,i,stage,req.slice(1),true);
        assert.equal(!!old,!!u.previousStageSize);
      }
      const check=getStageExercises(key,i,stage,req);
      assert.ok(check,key+' '+i+' '+stage);
      assert.equal(getStageExercises(key,i,stage,req.slice(1)),null);
      assert.equal(getStageExercises(key,i,stage,req.map(()=>req[0])),null);
      assert.equal(getStageExercises(key,i,stage,['bad',...req.slice(1)]),null);
      const lesson={courseKey:key,id:u.id,serverAuthoritative:true,guidedOrder:true,exercises:tasks};
      let session=EDU.lessonEngine.createSession(lesson);
      const first=session.current();
      assert.ok(session.submit(first.answer).correct);
      const saved=session.snapshot();
      session=EDU.lessonEngine.createSession({...lesson,resumeAnswers:saved.answers});
      while(!session.finished) {
        const e=session.current();
        assert.ok(session.submit(e.type==='word_order'?u.exercises.find(q=>q.id===e.id).words:e.answer).correct,e.id);
        session.next();
      }
      const result=session.summary();
      assert.equal(result.percent,100);
      assert.deepEqual(Array.from(result.exerciseIds),Array.from(req));
      assert.ok(check.exercises.every((e,n)=>answers.matches(e,result.answers[n])));
      if(i===units.length-1&&stage==='challenge'){
        const res=await complete(new Request('https://edu.test/',{method:'POST',body:JSON.stringify({
          initData:'local',action:'complete_stage',courseKey:key,unitIndex:i,stageId:stage,stageSize:6,
          exerciseIds:req,answers:result.answers,submissionId:'123e4567-e89b-12d3-a456-426614174000'
        })}));
        assert.equal(res.status,200,key);
        assert.equal((await res.json()).score,100,key);
        assert.equal(recorded.p.p_course_key,key);
        assert.equal(recorded.p.p_unit_index,i);
      }
      stages++;
    }
  }
}
const will=EDU.authoredCurriculum.en.A1[39].exercises.find(e=>e.type==='translate' && e.answer==='We will not be late');
assert.ok(answers.matches(will,'We won’t be late!'));
assert.ok(!answers.matches(will,'We will be late'));
assert.ok(!answers.matches(will,'We wont be late'));
assert.ok(!answers.matches(EDU.authoredCurriculum.en.A0[0].exercises[1],'A'));
assert.ok(!answers.matches({answer:'café'},'cafe'));
assert.ok(answers.matches({type:'word_order',answer:'我是学生。'},['我','是','学生']));
assert.equal(answers.countText('我在家。','zh'),3);
assert.equal(answers.countText('She’s   at\nhome.','en'),3);
assert.equal(answers.countText('  !!! ','fr'),0);
const samples=EDU.authoredCurriculum;
const written=(u,i)=>u.exercises.find(q=>q.id.endsWith('_produce'+i));
assert.ok(answers.matches(written(samples.zh.A0[1],0),'wǒ jiào mǐ yà'));
assert.ok(!answers.matches(written(samples.zh.A0[1],0),'wo jiao mi ya'));
assert.ok(answers.matches(written(samples.de.A0[1],0),'Ich heisse Mia'));
assert.ok(answers.matches(written(samples.es.A0[1],0),'Yo me llamo Mía'));
assert.ok(answers.matches(written(samples.fr.A0[1],0),"Je m'appelle Mia"));
for (const [lang,expected,wrong,cue] of [
  ['de','Ich bin hier','Ich ist hier',/du bist/],['es','Soy de Lima','Estoy de Lima',/происхождение/],
  ['fr','Je suis ici','Je es ici',/tu es/],['zh','你在家吗','你在家',/吗 \(ma\)/]
]){
  assert.match(EDU.coach.feedback({type:'translate'},wrong,{expected,correct:false},lang),cue);
}
assert.ok(getStageExercises('en:A1',0,'learn',vm.runInNewContext('legacyEnglish.A1[0].exercises.slice(0,5).map(e=>e.id)',runtime)));
assert.equal(topics,610);
assert.equal(stages,1830);
console.log('Client/server parity OK', {courses:courses.length, topics, exercises:ids.size, accepted, stages});

for(const [lang,level,index,yes,no] of [
  ['en','A1',11,"I've got a dog","I haven't got a dog"],
  ['es','A1',6,'A mí me gusta cocinar.','A mí no me gusta cocinar.'],
  ['fr','A1',5,'Où se trouve la gare ?', 'Où se trouve le café ?'],
  ['de','A1',6,'Ich fahre gerne Fahrrad.', 'Ich fahre nicht gerne Fahrrad.'],
  ['zh','HSK 1',3,'今天我学习。','今天我不学习。']
]){
  const q=EDU.authoredCurriculum.getCourse(lang,level)[index].exercises.find(q=>q.type==='translate');
  assert.ok(answers.matches(q,yes),q.id+' rejects '+yes);
  assert.ok(!answers.matches(q,no),q.id+' accepts '+no);
}
