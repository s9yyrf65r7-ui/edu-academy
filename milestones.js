// Route, seven-day vocabulary recall and internal exam records.
(function(){
  'use strict';
  const E=window.EDU,m=E.studyModel,esc=escapeHTML;
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  function route(c,container,controls){
    const map=document.createElement('div');
    map.className='rail-map';
    const current=c.next?.unitIndex;
    const target=c.pending?.start??current??Math.max(0,c.route.findIndex(r=>!r.completed));
    const here=c.sections.find(b=>b.start<=target&&target<b.end);
    map.innerHTML=`<div class="rail-title"><strong>${t('Путь по курсу','Course path')}</strong><span>${c.completed} / ${c.units.length}</span></div>
      <div class="route-scenery" data-no-translate>${E.horizon(c.language)}
      <div><small>${c.pending?t('Экзамен · Блок ','Exam · Block ')+(c.pending.i+1):current!=null?t('Ты здесь · Тема ','You are here · Topic ')+(target+1):t('Финиш','Finish')}</small>
      <b>${c.pending?t('Проверь себя','Test yourself'):current!=null?esc(c.units[target].title):t('Все темы пройдены','All topics complete')}</b></div>
      ${E.motion.avatar(current!=null?'read':'cheer')}</div>`+
      c.sections.map(b=>`<div class="rail-line">
        ${c.route.slice(b.start,b.end).map((u,j)=>{
          const i=b.start+j,done=u.stages.filter(s=>s.completed).length;
          const state=u.completed?'passed':i===current?'now':u.stages.some(s=>s.unlocked)?'ready':'later';
          return `<button type="button" class="${state}" data-stop="${i}" ${i===current?'aria-current="step"':''}
            aria-label="${i+1} · ${esc(c.units[i].title)} · ${done}/3">${u.completed?'✓':i+1}</button>`;
        }).join('')}
        <button type="button" data-block="${b.i}" class="exam ${b.result?.best>=80?'passed':''}" aria-label="${t('Экзамен','Exam')} ${b.i+1}">◇</button></div>`).join('')+
      `<p>${t('✓ Пройдено · ◇ Экзамен · Нажми на номер темы','✓ Complete · ◇ Exam · Tap a topic number')}</p>`;
    const jump=(b,el)=>{
      const section=container.querySelectorAll('.study-block')[b.i];
      if(!section)return;
      section.open=true;
      const focus=el||section.lastElementChild;
      focus.tabIndex=-1;focus.focus({preventScroll:true});focus.scrollIntoView({block:'center'});
    };
    map.onclick=e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.hasAttribute('data-block'))return jump(c.sections[Number(button.dataset.block)]);
      const i=Number(button.dataset.stop);
      jump(c.sections.find(b=>b.start<=i&&i<b.end),container.querySelectorAll('.edu-unit-card')[i]);
    };
    controls.after(map);
    if(here)map.querySelectorAll('.rail-line')[here.i]?.classList.add('present');
  }

  // Count successful, unassisted first recalls, not every word exposed on a lesson page.
  function vocabulary(c,rows){
    const items=new Map(),notes=m.read('study.recall:'+c.code);
    const glossary=new Map();
    for(const unit of c.units)for(const term of unit.vocab||[]){
      const [word,...parts]=String(term).split(/\s+—\s+/);
      const key=E.answers.normalize(word.replace(/\s*\([^)]*\)/g,''));
      if(key&&parts.length&&!glossary.has(key))glossary.set(key,{word,meaning:parts.join(' — ')});
    }
    const ids=new Map(c.units.flatMap(u=>u.exercises.map(q=>[q.id,q])));
    const terms=new Map();
    for(const row of rows){
      for(const [id,status] of Object.entries(notes[row.date]?.items||{})){
        const q=ids.get(id);
        if(!q||!['fill','translate'].includes(q.type))continue;
        const key=E.answers.normalize(q.answer);
        if(key&&glossary.has(key))items.set(key,status===1);
      }
      for(const [key,flag] of Object.entries(m.read('study.words:'+c.code)[row.date]||{}))
        if(glossary.has(key))items.set(key,flag===1);
      for(const {i} of row.stages)for(const entry of c.units[i].vocab||[]){
        const key=E.answers.normalize(String(entry).split(/\s+—\s+/)[0].replace(/\s*\([^)]*\)/g,''));
        if(glossary.has(key))terms.set(key,glossary.get(key));
      }
    }
    const passed=[...items].filter(x=>x[1]).map(([k])=>glossary.get(k));
    const difficult=[...items].filter(x=>!x[1]).map(([k])=>glossary.get(k));
    const tests=[...terms].filter(([key])=>!items.get(key)).sort((a,b)=>Number(items.has(b[0]))-Number(items.has(a[0])));
    return {passed,difficult,tests};
  }
  function report(c,rows){
    const {passed,difficult,tests}=vocabulary(c,rows);
    const missed=rows.flatMap(r=>r.checks||[]).filter(q=>q.missed?.length).map(q=>q.title);
    const summary=passed.map(p=>esc(p.word)).join(' · ');
    const focus=[...new Set([...difficult.map(p=>p.word),...missed])].slice(0,5);
    return `<section class="week-recall"><span>${t('Слова и выражения по памяти','Words and phrases recalled')}</span>
      <strong>${passed.length}</strong><p>${t('По первому ответу за день без подсказок. Только совпадения со словарём курса.','First unaided answer of the day. Course vocabulary only.')}</p>
      ${summary?' <details><summary>'+t('Что получилось','Successful recalls')+'</summary><p>'+summary+'</p></details>':''}
      ${focus.length?'<p>'+t('Повтори','Practise')+' · '+esc(focus.join(' · '))+'</p>':''}
      ${tests.length?'<button type="button" data-go="words" class="study-soft">'+t('Проверить слова','Review words')+' · '+Math.min(5,tests.length)+'</button>':''}</section>`;
  }
  function review(c,rows,page,back){
    const {tests}=vocabulary(c,rows),list=tests.slice(0,5);
    const key='study.words:'+c.code;
    let index=0,score=0;
    function ask(){
      if(index===list.length)return page(c,t('Проверка завершена','Review complete'),
        `<p>${t('По памяти','Recalled')} · ${score} / ${index}</p><button class="study-main" data-go="finish">${t('Вернуться к отчёту','Back to report')}</button>`,{finish:back},back);
      const [word,item]=list[index];
      page(c,t('Вспомни слово','Recall the word')+' · '+(index+1)+' / '+list.length,
        `<form class="word-quiz"><label>${esc(item.meaning)}<input autocomplete="off" spellcheck="false" maxlength="180" required></label>
        <p>${t('Введи выражение из словаря урока, включая артикль.','Enter the course expression, including the article.')}</p>
        <button class="study-main">${t('Проверить','Check')}</button></form><div role="status" class="word-feedback"></div>`,{},back);
      const f=document.querySelector('.word-quiz'),input=f.querySelector('input'),b=f.querySelector('button');
      f.onsubmit=e=>{
        e.preventDefault();
        if(input.disabled){index++;ask();return;}
        if(!input.value.trim())return;
        const correct=E.answers.normalize(input.value)===word;
        if(correct)score++;
        const data=m.read(key),today=m.day();
        for(const d in data)if(!rows.some(r=>r.date===d))delete data[d];
        const attempts=(data[today]||={});
        if(!Object.hasOwn(attempts,word))attempts[word]=Number(correct);
        m.save(key,data);
        input.disabled=true;
        f.nextElementSibling.textContent=(correct?t('Верно','Correct'):t('В словаре урока','Course wording'))+' · '+item.word;
        b.textContent=t('Далее →','Next →');
      };
    }
    ask();
  }
  const certKey=(c,b)=>'study.certificate:'+c.code+':'+b.i;
  function certificate(c,b){
    const r=m.read(certKey(c,b));
    if(!r.issued||r.score<80||!Number.isFinite(Date.parse(r.issued)))return '';
    const when=new Date(r.issued).toLocaleDateString(eduInterfaceLanguage==='en'?'en-US':'ru-RU');
    const id=publicStudentId?String(publicStudentId).padStart(6,'0'):'';
    return `<section class="edu-diploma"><div>✧　EDU ACADEMY</div>
      <h2>${t('Сертификат','Certificate')}</h2><p>${t('Внутренний экзамен','Internal examination')} · ${esc(c.title)}</p>
      <strong>${t('Блок','Block')} ${b.i+1} · ${Number(r.score)}%</strong>
      <p>${t('Темы','Topics')} ${b.start+1}–${b.end}<br>${esc(c.units[b.start].title)} — ${esc(c.units[b.end-1].title)}</p>
      <footer>${id?'ID '+id+' · ':''}${esc(when)}</footer>
      <small>${t('Подтверждает результат внутри EDU Academy. Официальный уровень языка не присваивается.','Records an EDU Academy result. No official language level is awarded.')}</small></section>
      <button class="study-soft" type="button" data-go="print">${t('Распечатать или сохранить PDF','Print or save PDF')}</button>`;
  }
  async function issue(c,b,tasks,answers,element){
    if(!element)return;
    const go=async()=>{
      element.textContent=t('Проверяем результат…','Checking result…');
      try{
        const r=await eduLearningSync('certificate',{courseKey:c.code,block:b.i,ids:tasks.map(q=>q.id),answers});
        if(!r.issued||!(r.score>=80&&r.score<=100))throw Error();
        const key=certKey(c,b);
        if(!(m.read(key).score>r.score)&&!m.save(key,{issued:r.issued,score:r.score}))throw Error();
        element.innerHTML=certificate(c,b);
        element.querySelector('button').onclick=()=>window.print();
      }catch(err){
        element.textContent=t('Не удалось подтвердить экзамен. Результат остался на устройстве.','Could not verify the exam. Your score is saved on this device.');
        const button=document.createElement('button');
        button.type='button';button.className='study-soft';button.textContent=t('Проверить ещё раз','Retry');
        button.onclick=go;element.append(button);
      }
    };
    await go();
  }
  async function restore(c,b,el){
    if(!tg?.initData||!el)return;
    try{
      const data=await eduLearningSync('certificate_get',{courseKey:c.code,block:b.i});
      if(!data.issued||!el.isConnected||!(data.score>=80&&data.score<=100))return;
      if(!m.save(certKey(c,b),{score:data.score,issued:data.issued}))return;
      el.innerHTML=certificate(c,b);
      el.querySelector('button').onclick=()=>window.print();
    }catch{ /* Keep the last confirmed certificate when offline. */ }
  }
  E.milestones={restore,route,report,review,certificate,issue,vocabulary};
})();
