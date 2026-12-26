// Scheduling and reporting never award XP or write lesson completions.
(function () {
  'use strict';
  const EDU = window.EDU;
  const phases = {learn:'Разбор', practice:'Тренировка', challenge:'Проверка'};
  const locales = {en:'en-US',fr:'fr-FR',de:'de-DE',es:'es-ES',zh:'zh-CN'};
  const day = (date=new Date()) => [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
  const scoped=key=>EDU.practiceSync?.scoped(key)||key;
  const read = (key,fallback={})=>{
    try { return JSON.parse(localStorage.getItem(scoped(key))) || fallback; } catch { return fallback; }
  };
  const save = (key,data)=>{
    try { localStorage.setItem(scoped(key),JSON.stringify(data)); EDU.practiceSync?.changed(key); return true; } catch { return false; }
  };
  const remove=key=>localStorage.removeItem(scoped(key));
  const shuffle = values=>{
    const a=values.slice();
    for(let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  // Split evenly so that e.g. twelve topics do not leave a two-topic final.
  function blocks(units) {
    const n=Math.max(1,Math.round(units.length/5));
    return Array.from({length:n},(_,i)=>{
      const start=Math.round(i*units.length/n), end=Math.round((i+1)*units.length/n);
      const slice=units.slice(start,end);
      return {i,start,end,ready:slice.every(u=>u.completed),done:slice.filter(u=>u.completed).length};
    });
  }
  // Keep the queue specific to this language and level. The ordinary pool
  // only includes material from stages the learner has already studied.
  const drillKey=code=>'study.practice:'+code;
  function checkList(c,now=EDU.practiceSync?.now(c)??Date.now()){
    const history=EDU.practiceSync?.history(c)||{};
    const checks=[];
    for(const entry of c.route){
      if(!entry.completed)continue;
      const index=entry.unitIndex,unit=c.units[index];
      const marks=Array.isArray(history[unit.id])?history[unit.id].filter(x=>
        Number.isSafeInteger(x?.at)&&Number.isSafeInteger(x.round)&&Array.isArray(x.missed)&&x.missed.length<=3):[];
      const last=marks.at(-1),due=EDU.practiceCore.due(last);
      const completedAt=entry.stages.find(s=>s.id==='challenge')?.completedAt||0;
      const state=!last?'new':due<=now?'due':'waiting';
      checks.push({index,unit,marks,last,due,state,completedAt,round:last?last.round+1:0});
    }
    const rank={due:0,new:1,waiting:2};
    return checks.sort((a,b)=>rank[a.state]-rank[b.state]||
      (a.state==='new'?b.completedAt-a.completedAt||b.index-a.index:a.due-b.due));
  }
  function selectDrills(info,route,code,report,checks,now=Date.now()){
    const weak=report?.weak?.[0];
    const recent=new Set(report?.recentIds||[]);
    const schedule=new Map((EDU.lessonEngine.getReviewSchedule?.()||EDU.lessonEngine.getReviewQueue(500)).map(r=>[r.id,r]));
    // A profile restored on another device may contain a mistake without its local card.
    for(const entry of report?.mistakes||[]){
      if(!schedule.has(entry.id))schedule.set(entry.id,{due:entry.dueAt,mistakes:entry.occurrences});
    }
    const memory=read('study.memory:'+code);
    const fixes=read('study.fixes:'+code);
    const targets=new Set(),focusUnits=new Set();
    for(const task of checks){
      for(const id of task.last?.missed||[]){
        if((fixes[id]||0)>=task.last.at)continue;
        targets.add(id);focusUnits.add(task.index);
      }
    }
    const saved=read(drillKey(code));
    const savedIds=new Set(Array.isArray(saved.ids)?saved.ids:[]);
    const studied=route.some(u=>u.stages.some(s=>s.completed));
    const first=route.find(u=>u.unlocked);
    const pool=[];
    for(const u of route){
      const completed=u.stages.filter(s=>s.completed).map(s=>s.id);
      if(!completed.length && !u.unlocked)continue;
      if(!studied && u===first)completed.push('learn');
      for(const q of info.units[u.unitIndex].exercises){
        const mistake=schedule.get(q.id);
        const recall=memory[q.id]?.removed?null:memory[q.id];
        const resumeFirst=u===first && savedIds.has(q.id) && q.masteryStages.includes('learn');
        if(!resumeFirst && !mistake && !recall && !completed.some(stage=>q.masteryStages.includes(stage)))continue;
        const due=mistake?.due??recall?.due;
        const skill=EDU.quality?.skillFor?.(q)||q.skill;
        const reason=targets.has(q.id)?'check':mistake && (due||0)<=now?'mistake':due<=now?'recall':
          weak && skill===weak.id?'weak':'mix';
        pool.push({...q,unitIndex:u.unitIndex,topic:u.title,practiceReason:reason,
          reviewAt:due||0,priorityMistakes:mistake?.mistakes||0,practiceSkill:skill});
      }
    }
    const byId=new Map(pool.map(q=>[q.id,q]));
    const valid=savedIds.size===5&&saved.ids.length===5&&
      saved.ids.every(id=>byId.has(id))&&Array.isArray(saved.results)&&saved.results.length<=5&&
      saved.results.every(n=>[1,0,-1].includes(n));
    const drills=[],results=valid?saved.results:[];
    if(valid){
      drills.push(...saved.ids.map(id=>byId.get(id)));
    }else{
      const candidates=shuffle(pool);
      const usedTypes=new Set(),usedUnits=new Set();
      function weight(q){
        if(q.practiceReason==='check')return 1300;
        if(q.practiceReason==='mistake')return 1000+Math.min(50,q.priorityMistakes);
        if(q.practiceReason==='recall')return 500;
        const focus=q.practiceReason==='weak' && !drills.some(x=>x.practiceReason==='weak');
        return (q.reviewAt>now?-200:0)+(recent.has(q.id)?-50:0)+(focus?30:0)+(focusUnits.has(q.unitIndex)?18:0)+
          (usedTypes.has(q.type)?0:12)+(usedUnits.has(q.unitIndex)?0:5)+(q.transfer?1:0);
      }
      while(candidates.length && drills.length<5){
        const best=candidates.reduce((a,b)=>{
          const delta=weight(a)-weight(b);
          return delta>0 || (!delta && a.reviewAt<=b.reviewAt)?a:b;
        });
        candidates.splice(candidates.indexOf(best),1);
        drills.push(best);
        usedTypes.add(best.type);
        usedUnits.add(best.unitIndex);
      }
    }
    const remaining=drills.slice(results.length);
    return {drills,results,weak,started:valid?saved.started:null,
      target:remaining.find(q=>q.practiceReason==='check')?.topic,
      due:remaining.filter(q=>q.practiceReason==='mistake').length,
      recall:remaining.filter(q=>q.practiceReason==='recall').length};
  }
  function resolve(c,id){
    const key='study.fixes:'+c.code;
    save(key,{...read(key),[id]:EDU.practiceSync?.now(c)??Date.now()});
  }
  function saveDrill(c,results){
    const at=Date.now();
    c.started||=at;
    const q=c.drills[results.length-1];
    if(q?.practiceReason==='check' && results.at(-1)===1){
      resolve(c,q.id);
    }
    return save(drillKey(c.code),{ids:c.drills.map(q=>q.id),results,started:c.started,at});
  }
  function finishDrill(c,results){
    const value={correct:results.filter(x=>x>=0).length,total:results.length,
      assisted:results.filter(x=>x===0).length};
    const saved=record(c,'drill',value);
    if(saved)save(drillKey(c.code),{done:true,started:c.started||Date.now(),at:Date.now()});
    return {...value,saved};
  }
  function course(key) {
    const info=EDU.getAuthoredCourse(key);
    if(!info) return null;
    const route=EDU.learningProgress.getFullCourseOverview(key).units;
    const code=EDU.masteryCourseKey(info.language+':'+info.level);
    const exams=read('edu_blocks_v1_'+key);
    const sections=blocks(route).map(b=>({...b,result:exams[b.i]}));
    const pending=sections.find(b=>b.ready && !(b.result?.best>=80));
    let next=null;
    for(const u of route) {
      for(const s of u.stages.filter(s=>s.unlocked && !s.completed)) {
        const unit=info.units[u.unitIndex];
        const cp=read('edu_lesson_checkpoint_v2:'+code+':'+unit.id+':'+s.id);
        const saved=Array.isArray(cp.answers)?cp.answers.length:0;
        const candidate={unitIndex:u.unitIndex,stageId:s.id,level:key,title:unit.title,saved,at:Number(cp.savedAt)||0};
        if(!next || (saved && candidate.at>next.at)) next=candidate;
      }
    }
    const checks=checkList({...info,code,route});
    const practice=selectDrills(info,route,code,EDU.quality?.report(key),checks);
    return {...info,key,code,route,sections,pending,next,checks,...practice,locale:locales[info.language],
      completed:route.filter(u=>u.completed).length};
  }

  // Local calendar days, including today. A retake never creates a second topic.
  function week(c, now=new Date(EDU.practiceSync?.now(c)??Date.now())) {
    const days=Array.from({length:7},(_,i)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i));
    const log=read('study.week:'+c.key);
    const rows=days.map(d=>({d,date:day(d),stages:[],topics:[],...log[day(d)]}));
    for(const task of c.checks||[]){
      for(const mark of task.marks){
        if(mark.at>now.getTime())continue;
        const row=rows.find(r=>r.date===day(new Date(mark.at)));
        if(row)(row.checks||=[]).push({...mark,title:task.unit.title});
      }
    }
    for(const task of EDU.situations?.list(c,now.getTime())||[]){
      for(const mark of [task.first,task.second]){
        if(!mark||mark.at>now.getTime())continue;
        const row=rows.find(r=>r.date===day(new Date(mark.at)));
        const follow=mark===task.second;
        if(row)(row.situations||=[]).push({...mark,follow,title:EDU.situations.pair(task.unit.id)[follow?1:0][0]});
      }
    }
    c.route.forEach((unit,i)=>{
      for(const s of unit.stages) {
        if(!s.completed || !s.completedAt || s.completedAt>now.getTime()) continue;
        const row=rows.find(r=>r.date===day(new Date(s.completedAt)));
        if(row)row.stages.push({i,id:s.id,score:s.lastScore,at:s.completedAt});
        if(unit.completed && s.id==='challenge') {
          const first=s.firstCompletedAt||s.completedAt;
          const original=rows.find(r=>r.date===day(new Date(first)));
          if(original) original.topics.push(i);
        }
      }
    });
    return rows;
  }
  function record(c,kind,value) {
    const recent=week(c);
    // Retain only seven local summaries, never a learner's text or audio.
    const log=read('study.week:'+c.key);
    const row=log[day()]||{};
    row[kind]={...value,at:Date.now()};
    log[day()]=row;
    return save('study.week:'+c.key,Object.fromEntries(recent.map(r=>[r.date,log[r.date]])));
  }
  // Only free typing counts as recall. Store the first try per local date,
  // and exercise IDs rather than transcripts or the learner's input.
  function noteRecall(code,exercise,correct,hints,now=new Date(),review=null) {
    if(!['translate','fill'].includes(exercise.type))return;
    // An error is scheduled by the lesson engine. For independently typed
    // answers, schedule a later check even when the first response was right.
    const memoryKey='study.memory:'+code;
    const memory=read(memoryKey);
    if(!correct || review)memory[exercise.id]={updatedAt:now.getTime(),removed:true};
    else memory[exercise.id]=EDU.lessonEngine.nextReview(memory[exercise.id],true,!!hints,now.getTime());
    save(memoryKey,memory);
    const key='study.recall:'+code;
    const log=read(key), today=day(now);
    const cutoff=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6).getTime();
    for(const d of Object.keys(log)){
      if(!(log[d].at>=cutoff)) delete log[d];
    }
    const row=log[today]||={at:now.getTime(),items:{}};
    if(Object.hasOwn(row.items,exercise.id))return;
    row.items[exercise.id]=hints?0:correct?1:-1;
    save(key,log);
  }
  function evidence(c,rows){
    const log=read('study.recall:'+c.code);
    const seen=new Set(), remembered=new Map();
    const byId=new Map(c.units.flatMap(u=>u.exercises.map(q=>[q.id,{q,title:u.title}])));
    for(const row of rows){
      for(const [id,status] of Object.entries(log[row.date]?.items||{})){
        if(!byId.has(id))continue;
        if(status===1) remembered.set(id,{...byId.get(id),again:seen.has(id)});
        else remembered.delete(id);
        seen.add(id);
      }
    }
    return [...remembered.values()].sort((a,b)=>Number(b.again)-Number(a.again));
  }
  function plan(c,now=new Date(EDU.practiceSync?.now(c)??Date.now())) {
    const rows=week(c,now), today=rows.at(-1);
    const goal=Number(localStorage.getItem(typeof eduAccountKey==='function'?eduAccountKey('edu_study_goal_v1'):'edu_study_goal_v1'));
    const fallback=[1,2,3].includes(goal)?goal:3;
    const items=[];
    const last=today.stages.slice().sort((a,b)=>a.at-b.at).at(-1);
    if(last || c.next || c.pending || today.exam) {
      const exam=!!c.pending || !!today.exam;
      items.push({kind:exam?'exam':'stage',done:exam?!!today.exam:!!last,
        title:exam?'Экзамен по блоку':last?.id==='challenge'?'Тема пройдена':last?phases[last.id]:phases[c.next.stageId],
        detail:exam?(today.exam?'Результат · '+today.exam.score+'%':'10 заданий и свой ответ'):
          last?c.units[last.i].title:c.next.title});
    }
    if(c.drills.length){
      const paused=c.results.length>0;
      const title=paused?'Продолжить практику':c.target?'Закрепить после проверки':today.drill?'Короткая практика':
        c.due?'Повторить ошибки':c.recall?'Вспомнить по памяти':'Короткая практика';
      const focus=c.drills.find(q=>q.practiceReason==='weak');
      const detail=paused?`Выполнено ${c.results.length} из ${c.drills.length}`:
        c.target?c.target:today.drill?`Верно ${today.drill.correct} из ${today.drill.total}`:
        c.due?`Прошлые ошибки · ${c.due} из ${c.drills.length}`:
        c.recall?'Проверим, что запомнилось':(focus?c.weak.label:'По темам курса')+' · '+c.drills.length+' заданий';
      const step={kind:'drill',done:!!today.drill&&!c.target&&!paused,title,detail};
      if(c.target || !last && !today.exam && (today.drill || ((paused || c.due || c.recall) && !c.next?.saved)))
        items.unshift(step);
      else items.push(step);
    }
    const check=c.checks[0], done=today.checks?.length>0;
    if(check && (done||check.state==='due'||(check.state==='new'&&!c.pending&&!today.talk))){
      const step={kind:'knowledge',done,title:done?'Проверка знаний':check.state==='due'?'Проверить по памяти':'Проверить знания',
        detail:done?'Проверено тем · '+today.checks.length:check.unit.title+' · 3 задания'};
      if(!c.target&&((done&&!last&&!today.drill&&!today.exam&&!today.talk)||(check.state==='due'&&!done&&!c.results.length&&!c.next?.saved)))items.unshift(step);
      else if(!today.talk)items.push(step);
    }
    items.push({kind:'talk',done:!!today.talk,title:'Разговор по ролям',detail:today.talk?.title||'Две реплики и свой ответ'});
    const size=EDU.journey?.plan(c,items)||fallback;
    return {rows,items:items.slice(0,size),size};
  }

  function examTasks(c,b,avoid=[]) {
    if(!b.ready) return [];
    const units=c.units.slice(b.start,b.end);
    const bank=units.map((unit,j)=>shuffle(unit.exercises).filter(e=>e.type!=='speaking').map(e=>({
      ...e,unitIndex:b.start+j,topic:unit.title
    })));
    const chosen=[];
    // Cover every topic, alternate comprehension with production and rotate repeated questions.
    const take=(j,prefer)=>{
      const pool=bank[j].filter(e=>!chosen.some(q=>q.id===e.id));
      const priority=e=>(prefer(e)?4:0)+(avoid.includes(e.id)?0:2)+(e.transfer?1:0);
      chosen.push(pool.sort((a,b)=>priority(b)-priority(a))[0]);
    };
    const order=shuffle(bank.map((_,j)=>j));
    for(let n=0;n<10;n++){
      const j=order[n%order.length];
      if(n<order.length) take(j,e=>n%2===0?e.type==='listening':e.skill==='reading'||(c.level==='A0'&&e.type==='choice'));
      else take(j,e=>n%3===0?e.type==='word_order':['fill','translate'].includes(e.type));
    }
    return shuffle(chosen);
  }
  function finishExam(c,b,questions,answers) {
    const marked=questions.map((e,i)=>({...e,correct:EDU.answers.matches(e,answers[i])}));
    const score=marked.filter(e=>e.correct).length*10;
    const key='edu_blocks_v1_'+c.key;
    const db=read(key), old=db[b.i]||{};
    db[b.i]={best:Math.max(Number(old.best)||0,score),last:score,attempts:(old.attempts||0)+1,at:Date.now()};
    const saved=save(key,db);
    record(c,'exam',{score,block:b.i});
    return {marked,score,saved};
  }
  EDU.studyModel={read,save,remove,day,blocks,course,checkList,week,record,plan,resolve,saveDrill,finishDrill,noteRecall,evidence,examTasks,finishExam,phases,locales};
})();
