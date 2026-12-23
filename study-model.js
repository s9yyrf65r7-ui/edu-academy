// Scheduling and reporting never award XP or write lesson completions.
(function () {
  'use strict';
  const EDU = window.EDU;
  const phases = {learn:'Разбор', practice:'Тренировка', challenge:'Проверка'};
  const locales = {en:'en-US',fr:'fr-FR',de:'de-DE',es:'es-ES',zh:'zh-CN'};
  const day = (date=new Date()) => [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
  const read = (key,fallback={})=>{
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  };
  const save = (key,data)=>{
    try { localStorage.setItem(key,JSON.stringify(data)); return true; } catch { return false; }
  };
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
    const weak=EDU.quality?.report(key)?.weak?.[0];
    const due=new Set((EDU.lessonEngine.getReviewQueue(500)||[]).map(e=>e.id));
    const studied=route.filter(u=>u.stages.some(s=>s.completed));
    const source=studied.length?studied:route.filter(u=>u.unlocked).slice(0,1);
    const pool=source.flatMap(u=>info.units[u.unitIndex].exercises.map(e=>({...e,unitIndex:u.unitIndex,topic:u.title})));
    const drills=shuffle(pool).sort((a,b)=>weight(b)-weight(a)).slice(0,5);
    function weight(e){return (due.has(e.id)?10:0)+(weak && weak.id===e.skill?3:0)+(e.transfer?1:0);}
    return {...info,key,code,route,sections,pending,next,drills,weak,locale:locales[info.language],
      due:drills.filter(e=>due.has(e.id)).length,completed:route.filter(u=>u.completed).length};
  }

  // Local calendar days, including today. A retake never creates a second topic.
  function week(c, now=new Date()) {
    const days=Array.from({length:7},(_,i)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i));
    const log=read('study.week:'+c.key);
    const rows=days.map(d=>({d,date:day(d),stages:[],topics:[],...log[day(d)]}));
    c.route.forEach((unit,i)=>{
      for(const s of unit.stages) {
        if(!s.completed || !s.completedAt || s.completedAt>now.getTime()) continue;
        const row=rows.find(r=>r.date===day(new Date(s.completedAt)));
        if(row)row.stages.push({i,id:s.id,score:s.lastScore});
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
    row[kind]=value;
    log[day()]=row;
    return save('study.week:'+c.key,Object.fromEntries(recent.map(r=>[r.date,log[r.date]])));
  }
  // Only free typing counts as recall. Store the first try per local date,
  // and exercise IDs rather than transcripts or the learner's input.
  function noteRecall(code,exercise,correct,hints,now=new Date()) {
    if(!['translate','fill'].includes(exercise.type))return;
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
  function plan(c,now=new Date()) {
    const rows=week(c,now), today=rows.at(-1);
    const goal=Number(localStorage.getItem('edu_study_goal_v1'));
    const size=[1,2,3].includes(goal)?goal:3;
    const items=[];
    const last=today.stages.at(-1);
    if(last || c.next || c.pending || today.exam) {
      const exam=!!c.pending || !!today.exam;
      items.push({kind:exam?'exam':'stage',done:exam?!!today.exam:!!last,
        title:exam?'Экзамен по блоку':last?phases[last.id]:phases[c.next.stageId],
        detail:exam?(today.exam?'Результат · '+today.exam.score+'%':'10 заданий и свой ответ'):
          last?c.units[last.i].title:c.next.title});
    }
    if(c.drills.length)items.push({kind:'drill',done:!!today.drill,title:c.due?'Повторить ошибки':'Короткая практика',
      detail:today.drill?`Верно ${today.drill.correct} из ${today.drill.total}`:
        c.due?'В подборке есть прошлые ошибки':(c.weak?.label||'По темам курса')+' · 5 заданий'});
    items.push({kind:'talk',done:!!today.talk,title:'Разговор по ролям',detail:today.talk?.title||'Две реплики и свой ответ'});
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
  EDU.studyModel={read,save,day,blocks,course,week,record,plan,noteRecall,evidence,examTasks,finishExam,phases,locales};
})();
