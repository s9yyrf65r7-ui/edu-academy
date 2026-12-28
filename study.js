// Mobile learning dashboard, block exams and role play.
(function () {
  'use strict';
  const EDU=window.EDU, m=EDU.studyModel, engine=EDU.lessonEngine;
  const situations=EDU.situations, sync=EDU.practiceSync;
  const syncControl=c=>sync.connected()?`<button class="study-sync" type="button" data-go="sync"><span data-practice-sync>${esc(sync.label(c))}</span> ↻</button>`:
    '<small>Дополнительная практика хранится на этом устройстве.</small>';
  const room=document.getElementById('studyRoom');
  const esc=value=>String(value??'').replace(/[<>"'&]/g,ch=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[ch]));
  const button=(action,label,cls='study-main')=>`<button type="button" class="${cls}" data-go="${action}">${label}</button>`;
  const meter=(done,total)=>`<progress value="${done}" max="${total}" aria-label="Прогресс"></progress>`;
  const keyOf=(lang,level)=>lang.toUpperCase()+'_'+level.replace(/\s+/g,'');
  const steps={stage:'stage',phrase:'phrase',exam:'exam',drill:'drill',talk:'talk',knowledge:'exam',situation:'situation',done:'done'};
  const icon=id=>`<span class="study-icon ${id}"><img width="42" height="42" alt="" loading="lazy"
    src="lumi-${steps[id]||'stage'}.webp"></span>`;
  const row=(action,id,title,text,done=false)=>button(action,
    `${icon(done?'done':id)}<span><b>${esc(title)}</b><small>${esc(text)}</small></span><i>›</i>`,'study-row'+(done?' complete':''));
  function setActive(lang,level){
    if(EDU.authoredCurriculum.hasCourse(lang,level) && (selectedLevels[lang]!==level || localStorage.getItem(eduAccountKey('edu_last_language'))!==lang)){
      localStorage.setItem(eduAccountKey('edu_last_language'),lang);
      selectedLevels[lang]=level;
      localStorage.setItem(eduAccountKey('edu_language_levels'),JSON.stringify(selectedLevels));
    }
  }
  function bind(root,events) {
    for(const el of root.querySelectorAll('[data-go]')){
      const handler=events[el.dataset.go];
      if(handler) el.onclick=handler;
    }
  }
  function page(c,title,html,events={},back=()=>showPage('home')) {
    engine.stopSpeaking();
    room.innerHTML=button('back','← Назад','study-link')+
      `<div class="study-kicker">${esc(c.title)}</div><h1>${esc(title)}</h1>`+html;
    room.classList.toggle('study-life',!!room.querySelector('[data-life]'));
    bind(room,{back,...events});
    showPage('studyRoom');
    window.scrollTo({top:0,behavior:'instant'});
  }
  function start(c){
    const target=c.next;
    if(!target) return openLanguageLevel(c.language,c.level);
    // Always use the same course route as a manual lesson launch.
    openLanguageLevel(c.language,c.level).then(()=>{
      if(!document.getElementById('languageLevel').classList.contains('active')||
        currentLanguage!==c.language||currentLanguageLevel!==c.level)return;
      const btn=document.querySelector(`#eduEngineCourseMap [data-unit="${target.unitIndex}"][data-stage="${target.stageId}"]`);
      if(btn&&!btn.disabled)btn.click();
    });
  }
  const ui=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  function greeting(lang,finished){
    const hour=new Date().getHours();
    const phrases=[
      ['Hello!','Hallo!','¡Hola!','Salut!','你好！','Привет!'],
      ['Morning!','Guten Morgen!','¡Buenos días!','Bonjour!','早上好！','Доброе утро!'],
      ['Good evening!','Guten Abend!','¡Buenas noches!','Bonsoir!','晚上好！','Добрый вечер!'],
      ['Well done!','Super!','¡Muy bien!','Bravo!','真棒！','Отлично!']
    ];
    const words=phrases[finished?3:hour>=18?2:hour>=5&&hour<12?1:0];
    return {text:words[['en','de','es','fr','zh'].indexOf(lang)],translation:ui(words[5],words[0])};
  }
  function cover(kicker,heading,detail,cta,c,hello,action='primary'){
    const longWord=heading.split(/[\s-]/).some(word=>word.length>=13);
    return `<section class="lesson-cover${longWord?' long-title':''}">
      ${EDU.horizon(c?.language)}
      <div class="lesson-caption">
        <div class="study-kicker">${esc(kicker)}</div><h1>${esc(heading)}</h1><p>${esc(detail)}</p>
      </div>
      ${hello?`<button type="button" class="lesson-figure listen-word" data-no-translate
        aria-label="${ui('Послушать','Listen to')} ${esc(hello.text)}">
        <span class="speech-tag"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 8h3l5-4v12l-5-4H2zm11-1q3 3 0 6m2-9q6 6 0 12"/></svg>
        <span lang="${c.language}">${esc(hello.text)}</span></span>
        ${EDU.motion.avatar(hello.finished?'win':'greeting')}</button>`:
        `<div class="lesson-figure">${EDU.motion.avatar('hello')}</div>`}
      ${button(action,esc(cta)+'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>')}
      </section>`;
  }
  function listenOnCover(root,c,words){
    const button=root.querySelector('.listen-word');
    const label=button.querySelector('[lang]');
    button.onclick=()=>{
      const ok=engine.speak(words.text,c.locale);
      const note=document.createElement('span');
      note.className='word-meaning';note.setAttribute('role','status');
      note.textContent=words.translation+(ok?'':ui(' · Без звука',' · Audio unavailable'));
      root.querySelector('.word-meaning')?.remove();
      label.hidden=true;
      label.after(note);
      setTimeout(()=>{if(note.isConnected){note.remove();label.hidden=false;}},2400);
    };
  }
  function activeLanguage(){
    const available=languagePrograms.filter(l=>EDU.authoredCurriculum.hasCourse(l.id,selectedLevels[l.id]));
    return available.find(l=>l.id===localStorage.getItem(eduAccountKey('edu_last_language')))||available[0];
  }
  function home(){
    const root=document.getElementById('studyHome');
    if(!root)return;
    const preview=EDU.guide?.previewing();
    const lang=preview?null:activeLanguage();
    const c=lang&&m.course(keyOf(lang.id,selectedLevels[lang.id]));
    document.getElementById('home').classList.toggle('study-new',!c);
    if(!c){
      const first=!preview&&EDU.journey.intro();
      const welcome=first?cover(ui('Первая фраза ✓','First phrase ✓'),first.text,first.meaning,ui('Продолжить','Continue')+' · '+first.label,null,null,'plan'):
        cover(ui('Привет, я Луми!','Hi, I’m Lumi!'),ui('Знакомство за 2 минуты','Meet someone in 2 minutes'),ui('Научись спрашивать имя на одном из пяти языков.','Learn to ask a name in one of five languages.'),ui('Начать мини-урок','Start a mini lesson'),null,null,'starter');
      root.innerHTML=welcome+button(first?'starter':'setup',first?ui('Попробовать другой язык','Try another language'):ui('Составить свой план','Build my study plan'),'study-soft starter-link')+button('courses','Сразу к курсам','study-link browse-link')+
        `<h2>Что будет на уроке</h2><div class="study-steps">
          ${icon('stage')}<span><b>Послушай</b><small>Узнай, как звучит фраза и что она значит.</small></span>
          ${icon('drill')}<span><b>Вспомни</b><small>Составь фразу по памяти. Ошибёшься — разберём вместе.</small></span>
          ${icon('talk')}<span><b>Скажи по-своему</b><small>Попробуй ответить в коротком диалоге.</small></span>
        </div>`;
      bind(root,{setup:EDU.journey.setup,starter:EDU.journey.starter,plan:()=>EDU.journey.setup(first.lang),courses:()=>showPage('languages')});
      return;
    }
    sync.watch(c);
    const {rows,items,size}=m.plan(c), done=items.filter(t=>t.done).length;
    const next=c.next, b=next?.saved?null:c.pending;
    const task=b?ui('Экзамен за блок ','Exam for block ')+(b.i+1):next?.title||
      (c.completed===c.units.length?ui('Уровень пройден','Level complete'):ui('Твой маршрут','Your course'));
    const desc=b?ui('Темы ','Topics ')+(b.start+1)+'–'+b.end+ui(' · 10 заданий и свой ответ',' · 10 tasks and a response'):
      next?ui('Тема ','Topic ')+(next.unitIndex+1)+' / '+c.units.length+'   ·   '+
        ui(m.phases[next.stageId],{learn:'Learn',practice:'Practice',challenge:'Check'}[next.stageId])+
        (next.saved?ui(' · сохранено ',' · saved ')+next.saved:''):
        ui('Пройдено тем','Topics complete')+'  '+c.completed+' / '+c.units.length;
    const action=b?'Перейти к экзамену':next?(next.saved||c.route.some(u=>u.stages.some(s=>s.completed))?'Продолжить урок':'Начать урок'):'Открыть курс';
    const topics=rows.flatMap(r=>r.topics);
    const count=rows.flatMap(r=>r.stages).length;
    const finished=done===items.length;
    const hello={...greeting(c.language,finished),finished};
    const bridge=EDU.journey.bridge(c);
    const hero=bridge?cover(bridge.kicker,bridge.title,bridge.detail,ui('Начать с фразы','Start with a phrase'),c,hello):
      cover(eduTranslateValue(lang.name)+' · '+c.level,task,desc,action,c,hello);
    root.innerHTML=hero+
      `<div class="course-links">${button('map','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/></svg>План курса','study-link')}${button('courses','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h17l-4-4m5 14H4l4 4"/></svg>Сменить курс','study-link')}</div>
      <div class="study-between plan-heading"><h2>План на день</h2>
      <select aria-label="Размер плана" id="studyGoal">${[1,2,3].map(n=>`<option value="${n}" ${size===n?'selected':''}>${n} ${ui(n===1?'шаг':'шага',n===1?'step':'steps')}</option>`).join('')}</select></div>
      <div class="plan-line"><button class="path-summary" data-go="setup" data-no-translate>${esc(EDU.journey.summary(c))} <span>›</span></button>
      <span class="plan-count">${items.length===done?ui('Готово ✓','Done ✓'):done+' / '+items.length}</span></div>
      ${meter(done,items.length)}
      <div class="study-rows">${items.map(t=>row(t.kind,t.kind,t.title,t.detail,t.done)).join('')}</div>
      <aside class="lumi" data-no-translate></aside>
      <div class="lumi-rewards" data-no-translate></div>
      <h2>Ещё практика</h2>
      ${row('library','phrase','Фразы на каждый день','32 ситуации · 4 цели')}
      ${row('pronounce','talk','Оценить произношение','Голосовая практика · Premium')}
      ${situationRow(c)}
      ${!items.some(t=>t.kind==='knowledge')&&c.checks[0]?.state==='due'?row('knowledge','knowledge','Пора проверить по памяти',c.checks[0].unit.title):''}
      <div class="study-between"><h2>За 7 дней</h2>${button('week','Подробнее →','study-link')}</div>
      <section class="study-week"><b>Новые темы · ${topics.length}</b><span>Зачтённые этапы · ${count}</span>${strip(rows)}
      <small>${topics.length?'Последняя тема — '+esc(c.units[topics.at(-1)].title):'Здесь появятся темы, когда ты завершишь все три этапа.'}</small></section>
      ${c.checks.length?row('checks','knowledge','Карта знаний','Проверено тем · '+c.checks.filter(t=>t.last).length+' из '+c.checks.length):''}
      ${syncControl(c)}
      ${!items.some(t=>t.kind==='drill') && c.results.length?row('drill','drill','Продолжить практику','Выполнено '+c.results.length+' из '+c.drills.length):''}
      ${items.some(t=>t.kind==='talk')?'':row('talk','talk','Разговор по ролям','Сценарии для практики')}`;
    const actions={
      pronounce:()=>EDU.pronunciation.open(c.language),setup:EDU.journey.setup,phrase:()=>EDU.journey.daily(c.language),library:()=>EDU.journey.library(c.language),
      sync:()=>sync.sync(c),checks:()=>knowledgeMap(c),
      knowledge:()=>{const t=m.course(c.key).checks[0];if(rows.at(-1).checks?.length||!t)return knowledgeMap(c);knowledge(c,t.index);},
      courses:()=>showPage('languages'),map:()=>openLanguageLevel(c.language,c.level),stage:()=>start(c),
      drill:()=>practice(c),talk:()=>scenes(c),week:()=>report(c),situation:()=>nextSituation(c),
      exam:()=>intro(c,c.pending||c.sections[rows.at(-1).exam?.block])
    };
    bind(root,{...actions,primary:bridge?()=>EDU.journey.launch(c):b?actions.exam:actions.stage});
    EDU.motion.rewards(root.querySelector('.lumi-rewards'));
    listenOnCover(root,c,hello);
    EDU.lumi?.coach(root.querySelector(".lumi"),c,items,actions);
    root.querySelector('#studyGoal').onchange=e=>{EDU.journey.remember(c,Number(e.target.value));home();};
  }

  function strip(rows){
    return `<div class="study-days">${rows.map(r=>{
      const active=r.stages.length||r.drill||r.talk||r.exam||r.situations?.length||r.checks?.length;
      return `<span class="${active?'active':''}" aria-label="${r.d.toLocaleDateString('ru-RU')} ${active?'занятие':'нет занятий'}">
      ${['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][r.d.getDay()]}<i>${active?'✓':r.d.getDate()}</i></span>`;
    }).join('')}</div>`;
  }
  function report(c){
    const rows=m.week(c), topics=rows.flatMap(r=>r.topics);
    const stages=rows.flatMap(r=>r.stages), tests=stages.filter(s=>s.id==='challenge');
    const average=tests.length?Math.round(tests.reduce((sum,s)=>sum+(s.score||0),0)/tests.length)+'%':'—';
    const activity=rows.filter(r=>r.talk||r.exam||r.drill||r.situations?.length||r.checks?.length);
    const weak=c.weak?.label;
    const evidence=m.evidence(c,rows);
    const proof=evidence.length?`<h2>Вспомнил без подсказки · ${evidence.length}</h2>
      <p class="study-note">Для каждого задания учитывается первый ответ с клавиатуры за последний день, когда ты его выполнял.</p>
      ${evidence.slice(0,5).map(({q,title,again})=>`<article class="study-line"><small>${esc(title)}${again?' · повтор в другой день':''}</small>
        <p>${esc(q.prompt)}</p><b>${esc(q.answer)}</b></article>`).join('')}`:'';

    page(c,'Последние 7 дней',`${strip(rows)}
      <p>Зачтено этапов · ${stages.length}<br>Средний балл за пройденные проверки · ${average}</p>
      ${button("share",eduInterfaceLanguage==="en"?"Share progress":"Поделиться прогрессом","study-soft")}
      ${EDU.milestones.report(c,rows)}${proof}<h2>Новые темы · ${topics.length}</h2>
      ${topics.map(i=>`<article class="study-line"><b>${esc(c.units[i].title)}</b><p>${esc(c.units[i].canDo)}</p></article>`).join('')||
        '<p>Заверши разбор, тренировку и проверку одной темы. Её цель появится здесь.</p>'}
      ${activity.length?'<h2>Практика по дням</h2>':''}
      ${activity.map(r=>`<article class="study-line"><b>${r.d.toLocaleDateString('ru-RU')}</b>
        ${(r.checks||[]).map(t=>`<p>Проверка · ${esc(t.title)}<small>Без подсказок · ${3-t.missed.length} из 3</small></p>`).join('')}
        ${(r.situations||[]).map(s=>`<p>${s.follow?'Через неделю':'Своими словами'} · ${esc(s.title)}<small>Самооценка · ${s.met} из 2${s.ai?' · разбор EDU AI':''}</small></p>`).join('')}
        ${r.exam?`<p>Экзамен · блок ${Number(r.exam.block)+1} · ${Number(r.exam.score)}%</p>`:''}
        ${r.drill?`<p>Повторение · верно ${Number(r.drill.correct)} из ${Number(r.drill.total)}</p>`:''}
        ${r.talk?`<p>Диалог · ${esc(r.talk.title)} · ${r.talk.voice?'с микрофоном':'текстом'}</p>`:''}</article>`).join('')}
      <p class="study-note">Учитываем последний зачёт каждого этапа и первый зачёт темы. В короткой практике показана последняя попытка за день. Проверки знаний и самооценки показаны отдельно.</p>
      <h2>Что повторить</h2><p>${c.results.length?'Закончи начатую тренировку.':c.target?'Закрепи ошибки по теме «'+esc(c.target)+'».':c.due?'Начни с прошлых ошибок.':c.recall?'Проверь, можешь ли ты вспомнить прошлые ответы без подсказки.':weak?'По истории ответов стоит потренировать навык «'+esc(weak)+'».':'Закрепи материал своего курса.'}</p>
      ${button('drill','Перейти к практике')}`,{share:()=>EDU.lumi.card(c),words:()=>EDU.milestones.review(c,rows,page,()=>report(c)),drill:()=>practice(c)});
  }

  function practice(c){
    // A review can become due while the learner stays on the home screen.
    c=m.course(c.key);
    if(!c.drills.length)return openLanguageLevel(c.language,c.level);
    EDU.quality.setContext(c.key);
    const results=c.results.slice();
    const remaining=c.drills.slice(results.length);
    const completedBefore=results.length;
    const finish=()=>{
      const {correct,total,assisted,saved}=m.finishDrill(c,results);
      const difficult=c.drills.filter((q,i)=>results[i]!==1);
      const topics=[...new Set(difficult.map(q=>q.topic))];
      const detail=topics.length?
        `<h2>Что закрепить</h2><ul>${topics.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul>
        <p>Попробуй ещё раз без подсказки. Повтор не изменит первую оценку.</p>
        ${button('repeat','Повторить сложные задания · '+difficult.length,'study-soft')}`:
        '<p>Все ответы верны с первой попытки. Попробуй использовать эти выражения в диалоге.</p>';
      page(c,'Практика завершена',`
        <section class="study-week"><b>Верно ${correct} из ${total}</b>${meter(correct,total)}
          <small>Без подсказки · ${correct-assisted}　С подсказкой · ${assisted}</small></section>
        ${saved?'':'<p role="status">Не удалось сохранить результат в отчёте на этом устройстве.</p>'}
        ${detail}${button('home','К плану на сегодня')}`,{
        home:()=>showPage('home'),
        repeat:()=>{
          const retry=engine.createSession({title:'Повторение',courseKey:c.code,exercises:difficult,correction:true,deferXP:true});
          page(c,'Ещё одна попытка','<div data-session></div>');
          EDU.courseUI.renderExercise(retry.current(),retry,room.querySelector('[data-session]'),{
            language:c.locale,onPracticeEnd:r=>page(c,'Повторение завершено',`
              <p>Верно ${r.correctCount} из ${r.total}. На следующей тренировке попробуй сначала вспомнить ответ самостоятельно.</p>
              ${button('home','К плану на сегодня')}`,{home:()=>showPage('home')})
          });
        }
      });
    };
    if(!remaining.length)return finish();
    const reasons={
      check:'Это задание вызвало трудность на проверке. Попробуй решить его без помощи.',
      mistake:'Раньше здесь была ошибка. Попробуй ответить без подсказки.',
      recall:'Пора повторить по памяти. Попробуй вспомнить ответ самостоятельно.',
      weak:'Этому навыку стоит уделить больше внимания.'
    };
    const exercises=remaining.map(q=>({...q,learningPurpose:reasons[q.practiceReason]||q.learningPurpose}));
    const session=engine.createSession({title:'Практика',courseKey:c.code,exercises,deferXP:true,guidedOrder:true});
    page(c,'Короткая практика','<div data-session></div><p role="status" data-save-warning></p>');
    const target=room.querySelector('[data-session]');
    EDU.courseUI.renderExercise(session.current(),session,target,{
      language:c.locale,completedBefore,
      onProgress:(_,correct,hint)=>{
        results.push(correct?(hint?0:1):-1);
        if(!m.saveDrill(c,results)){
          room.querySelector('[data-save-warning]').textContent='Не удалось сохранить место в тренировке на этом устройстве.';
        }
      },
      onPracticeEnd:finish
    });
  }

  function decorateRoute(container,key){
    const c=m.course(key);
    if(!c)return;
    sync.watch(c);
    const list=container.querySelector('.edu-unit-list');
    const cards=Array.from(list.querySelectorAll('.edu-unit-card'));
    const controls=document.createElement('section');
    controls.className='study';
    const n=c.next;
    controls.innerHTML=`<div class="study-caption">Темы · ${c.completed} из ${c.units.length}${meter(c.completed,c.units.length)}</div>
      ${c.pending?button('exam','Экзамен · блок '+(c.pending.i+1)):n?button('next',(n.saved?'Продолжить':'К заданию')+' · '+m.phases[n.stageId]+' →'):''}
      ${situationRow(c,true)}
      ${c.checks.length?row('checks','knowledge','Проверка знаний','Без подсказок · 3 задания по теме'):''}
      ${row('talk','talk','Разговор по ролям','Слушай и отвечай голосом или текстом')}`;
    container.prepend(controls);
    EDU.milestones.route(c,container,controls);
    bind(controls,{checks:()=>knowledgeMap(c),exam:()=>intro(c,c.pending),next:()=>container.querySelector(`[data-unit="${n.unitIndex}"][data-stage="${n.stageId}"]`)?.click(),talk:()=>scenes(c),situation:()=>situationList(c)});
    for(const b of c.sections){
      const section=document.createElement('details');
      section.className='study-block';
      section.open=!!(b.i===(c.pending?.i??c.sections.find(x=>!x.ready)?.i??0));
      section.innerHTML=`<summary>Блок ${b.i+1} · темы ${b.start+1}–${b.end}<small>${b.done} / ${b.end-b.start} ${b.result?.best>=80?'✓':''}</small></summary>`;
      list.append(section);
      for(const card of cards.slice(b.start,b.end))section.append(card);
      const footer=document.createElement('div');
      footer.className='study';
      footer.innerHTML=b.ready?row('test','exam','Экзамен по блоку',b.result?`Лучший балл · ${Number(b.result.best)}% · пересдать`:'10 заданий и свой ответ',b.result?.best>=80):
        `<p class="study-note">Экзамен откроется после всех тем блока. Осталось · ${b.end-b.start-b.done}</p>`;
      section.append(footer);
      bind(footer,{test:()=>intro(c,b)});
    }
  }

  function route(c){openLanguageLevel(c.language,c.level);}
  function intro(c,b){
    if(!b?.ready)return route(c);
    const key='study.exam:'+c.key+':'+b.i;
    const saved=m.read(key);
    const topics=c.units.slice(b.start,b.end);
    const byId=new Map(topics.flatMap((u,j)=>u.exercises.map(e=>[e.id,{...e,unitIndex:b.start+j,topic:u.title}])));
    const resumed=Array.isArray(saved.ids)&&saved.ids.length===10&&new Set(saved.ids).size===10&&
      saved.ids.every(id=>byId.has(id))&&Array.isArray(saved.answers)&&saved.answers.length<=10;
    page(c,'Экзамен · блок '+(b.i+1),`<p>Вспомни материал без подсказок. Для зачёта нужно 8 из 10. Разбор ответов откроется после самостоятельного задания.</p>
      <ul>${topics.map(u=>'<li>'+esc(u.title)+'</li>').join('')}</ul>
      <p class="study-note">Самостоятельный ответ оцениваешь по образцу отдельно. Экзамен не даёт XP. Пересдавать можно без ограничений.</p>
      ${b.result?`<p>Последняя попытка · ${Number(b.result.last)}%<br>Лучший результат · ${Number(b.result.best)}%</p>`:''}
      <div data-awarded>${EDU.milestones.certificate(c,b)}</div>${button('begin',resumed?'Продолжить · '+saved.answers.length+' из 10':'Начать экзамен')}`,
      {print:()=>window.print(),begin:()=>{
        const tasks=resumed?saved.ids.map(id=>byId.get(id)):m.examTasks(c,b,m.read(key+':prior',[]));
        const answers=resumed?saved.answers:[];
        const ids=tasks.map(e=>e.id);
        const snapshot=responses=>m.save(key,{ids,answers:responses});
        snapshot(answers);
        const finish=r=>independent(c,b,tasks,r.answers,key);
        if(answers.length===10)return finish({answers});
        const session=engine.createSession({title:'Экзамен',courseKey:c.code,guidedOrder:true,
          exercises:tasks,resumeAnswers:answers,passPercent:80,correction:true,deferXP:true});
        page(c,'Блок '+(b.i+1),'<div data-session></div>',{},()=>intro(c,b));
        EDU.courseUI.renderExercise(session.current(),session,room.querySelector('[data-session]'),
          {language:c.locale,exam:true,onProgress:s=>snapshot(s.answers),onPracticeEnd:finish});
      }},()=>route(c));
    EDU.milestones.restore(c,b,room.querySelector('[data-awarded]'));
  }
  function microphone(c,field,append=false){
    const btn=room.querySelector('[data-go="voice"]');
    btn.onclick=async()=>{
      const note=room.querySelector('[data-note]');
      engine.stopSpeaking();
      btn.disabled=true;
      note.textContent='Говори, я слушаю…';
      try{
        const results=await engine.recognizeSpeech(c.locale);
        if(!field.isConnected || !room.classList.contains('active') || field.readOnly)return;
        const text=append && field.value.trim()?field.value.trim()+(c.language==='zh'?'':' ')+results[0]:results[0];
        if(text.length>field.maxLength && field.maxLength>0){
          note.textContent='Ответ слишком длинный. Сократи его и продиктуй фразу ещё раз.';
          return;
        }
        field.value=text;
        field.dataset.voice='1';
        note.textContent='Проверь, правильно ли распознаны слова.';
      } catch(error) {
        note.textContent=(error.message||'Запись недоступна.')+' Можно напечатать ответ.';
      } finally {btn.disabled=false;}
    };
    field.oninput=()=>{if(!append||!field.value.trim())delete field.dataset.voice;};
  }
  const input=()=>`<textarea data-response rows="3" maxlength="1600" placeholder="Напиши ответ или включи микрофон" aria-label="Твой ответ"></textarea>
    ${button('voice','Включить микрофон','study-soft')}<p role="status" data-note></p>`;
  function independent(c,b,tasks,answers,key){
    const hardest=tasks.find((q,i)=>!EDU.answers.matches(q,answers[i]))||tasks[0];
    const unit=c.units[hardest.unitIndex], work=unit.writingTask;
    page(c,'Ответ своими словами',`<p>${esc(work.instruction)}</p>
      <p class="study-note">Дай короткий ответ по памяти. Это самопроверка, она не меняет балл за 10 заданий.</p>
      ${input()}${button('compare','Сверить с образцом')}<div data-check></div>`,{},()=>intro(c,b));
    const field=room.querySelector('[data-response]');
    microphone(c,field);
    const compare=room.querySelector('[data-go="compare"]');
    compare.onclick=()=>{
      if(!(c.language==='zh'?/\p{Script=Han}/u:/[\p{Script=Latin}0-9]/u).test(field.value)){
        room.querySelector('[data-note]').textContent='Сначала попробуй ответить на изучаемом языке.';
        field.focus();return;
      }
      room.querySelector('[data-note]').textContent='';
      const box=room.querySelector('[data-check]');
      box.innerHTML=`<h2>Ориентир из урока</h2><p>${esc(work.modelAnswer)}</p>
        ${work.checklist.map(item=>`<label class="study-check"><input type="checkbox"> ${esc(item)}</label>`).join('')}
        <p class="study-note">Отметь, что удалось. Остальное можно доработать после экзамена.</p>
        ${button('finish','Посмотреть результат')}`;
      compare.remove();
      box.scrollIntoView({block:'start'});
      box.querySelector('button').onclick=()=>{
        const self=box.querySelectorAll('input:checked').length;
        const result=m.finishExam(c,b,tasks,answers);
        m.save(key+':prior',tasks.map(e=>e.id));
        m.remove(key);
        const refreshed=m.course(c.key);
        const missed=result.marked.filter(q=>!q.correct);
        const feedback=missed.map(q=>{
          const i=tasks.findIndex(t=>t.id===q.id);
          const format=v=>typeof v==='object'?(Array.isArray(v)?v.join(' '):Object.entries(v).map(([k,a])=>k+' — '+a).join(', ')):v;
          return `<details class="study-line"><summary>${esc(q.topic)} · разбор</summary>
            <p>${esc(q.audioText||q.prompt)}</p><p>Твой ответ — ${esc(format(answers[i]))}</p>
            <b>Верный ответ — ${esc(format(q.answer))}</b><p>${esc(q.explanation)}</p></details>`;
        }).join('');
        page(c,result.score>=80?'Экзамен сдан':'Вернись к трудным темам',`<strong class="study-score">${result.score}%</strong>
          <p>Верно ${10-missed.length} из 10 · проходной балл 80%</p>
          <p>Самопроверка · отмечено ${self} из ${work.checklist.length}</p>
          ${result.saved?'':'<p>Не удалось сохранить результат на устройстве.</p>'}
          ${result.score>=80?'<div role="status" data-certificate></div>':''}
          ${feedback}
          ${missed.length?button('review','Потренировать ошибки','study-soft'):''}
          ${button('retry','Новая попытка','study-soft')+button('route','К маршруту')}`,{
            retry:()=>intro(refreshed,refreshed.sections[b.i]),route:()=>route(c),
            review:()=>{
              const s=engine.createSession({exercises:missed,courseKey:c.code,correction:true,deferXP:true});
              page(c,'Разбор ошибок','<div data-session></div>');
              EDU.courseUI.renderExercise(s.current(),s,room.querySelector('[data-session]'),
                {language:c.locale,onPracticeEnd:r=>page(c,'Повторение',`<p>Верно ${r.correctCount} из ${r.total}. Балл экзамена сохранён.</p>${button('retry','Пересдать экзамен')}`,
                  {retry:()=>intro(refreshed,refreshed.sections[b.i])})});
            }
          },()=>route(c));
        if(result.score>=80)EDU.milestones.issue(c,b,tasks,answers,room.querySelector('[data-certificate]'));
      };
    };
  }

  const starters=[
    ['Знакомство','Познакомься с новым соседом.','Как тебя зовут?|Я Алекс.|Откуда ты?|Я из Москвы.',
      'What is your name?|I am Alex.|Where are you from?|I am from Moscow.',
      'Wie heißt du?|Ich heiße Alex.|Woher kommst du?|Ich komme aus Moskau.',
      '¿Cómo te llamas?|Me llamo Alex.|¿De dónde eres?|Soy de Moscú.',
      'Comment tu t’appelles ?|Je m’appelle Alex.|Tu viens d’où ?|Je viens de Moscou.',
      '你叫什么名字？|我叫亚历克斯。|你从哪儿来？|我来自莫斯科。'],
    ['В кафе','Закажи напиток и уточни цену.','Что будете пить?|Чай, пожалуйста.|С сахаром?|Без сахара. Сколько стоит?',
      'What would you like to drink?|Tea, please.|With sugar?|No sugar. How much is it?',
      'Was möchten Sie trinken?|Tee, bitte.|Mit Zucker?|Ohne Zucker. Was kostet das?',
      '¿Qué quiere tomar?|Un té, por favor.|¿Con azúcar?|Sin azúcar. ¿Cuánto cuesta?',
      'Vous désirez boire quoi ?|Un thé, s’il vous plaît.|Avec du sucre ?|Sans sucre. Ça coûte combien ?',
      '您想喝什么？|请给我一杯茶。|要糖吗？|不要糖。多少钱？'],
    ['В отеле','Уточни бронирование и спроси о завтраке.','Вы бронировали номер?|Да, на две ночи.|Вот ваш ключ.|Во сколько завтрак?',
      'Do you have a reservation?|Yes, for two nights.|Here is your key.|What time is breakfast?',
      'Haben Sie ein Zimmer reserviert?|Ja, für zwei Nächte.|Hier ist Ihr Schlüssel.|Wann gibt es Frühstück?',
      '¿Tiene una reserva?|Sí, para dos noches.|Aquí tiene la llave.|¿A qué hora es el desayuno?',
      'Vous avez réservé ?|Oui, pour deux nuits.|Voici votre clé.|À quelle heure est le petit déjeuner ?',
      '您订房了吗？|对，订了两个晚上。|这是您的钥匙。|几点吃早饭？']
  ];
  function scenes(c){
    const basic=starters.map(([title,instruction,ru,...lines])=>({
      title,instruction,ru:ru.split('|'),lines:lines[['en','de','es','fr','zh'].indexOf(c.language)].split('|')
    }));
    const list=EDU.cases[c.language].filter(s=>s.level===c.level).concat(basic);
    const events={};
    const priority=EDU.journey.recommended(c);
    const cards=list.map((s,i)=>{
      events[i]=()=>dialogue(c,{...s,scene:i});
      return row(i,'talk',s.title,s===priority?'По твоей цели · '+s.level:s.level||'Базовый диалог');
    });
    if(priority)cards.unshift(...cards.splice(list.indexOf(priority),1));
    page(c,'Разговор по ролям','<img class="study-bubbles" src="bubbles.svg" alt="" width="90" height="90"><p>Послушай собеседника и ответь. Сравни свой вариант с примером, затем попробуй ещё раз.</p>'+cards.join(''),events);
  }
  function dialogue(c,s){
    let turn=0, voice=false;
    const history=[];
    function draw(){
      const i=turn*2, free=i===4;
      page(c,s.title,`<div class="study-chat">${history.map((line,n)=>`<p class="${n%2?'mine':''}">${esc(line)}</p>`).join('')}
        ${free?'':`<p>${esc(s.lines[i])}</p>${button('listen','▷ Прослушать','study-link')}
        <details><summary>Перевод</summary><p>${esc(s.ru[i])}</p></details>`}</div>
        <h2>${free?'Теперь без образца':'Твоя реплика · '+(turn+1)+' из 2'}</h2>
        <p>${free?'Измени одну деталь и ответь по-своему. '+esc(s.instruction):esc(s.ru[i+1])}</p>
        ${input()}${button('answer',free?'Завершить разговор':'Сравнить ответ')}<div data-check></div>`,
        {listen:()=>{if(!engine.speak(s.lines[i],c.locale))room.querySelector('[data-note]').textContent='Озвучивание недоступно.';}},()=>scenes(c));
      const field=room.querySelector('[data-response]');
      microphone(c,field);
      const note=room.querySelector('[data-note]'), box=room.querySelector('[data-check]');
      const submit=room.querySelector('[data-go="answer"]');
      submit.onclick=()=>{
        const answer=field.value.trim();
        if(!(c.language==='zh'?/\p{Script=Han}/u:/\p{Script=Latin}/u).test(answer)){
          note.textContent='Ответь на изучаемом языке.';field.focus();return;
        }
        note.textContent='';
        if(free){
          voice||=!!field.dataset.voice;
          m.record(c,'talk',{title:s.title,scene:s.scene,voice});
          page(c,'Разговор завершён',`<p>${esc(s.title)} · ${voice?'с микрофоном':'текстом'}</p>
          <div class="study-chat">${[...history,answer].map((line,n)=>`<p class="${n%2||n===4?'mine':''}">${esc(line)}</p>`).join('')}</div>
          <p>Проверь, понятна ли твоя просьба или позиция без перевода. Свободный ответ и произношение автоматически не оцениваются.</p>
          ${button('again','Повторить диалог','study-soft')+button('home','К плану на сегодня')}`,
            {again:()=>dialogue(c,s),home:()=>showPage('home')},()=>scenes(c));
          return;
        }
        const model=s.lines[i+1];
        const matched=EDU.answers.normalize(model)===EDU.answers.normalize(answer);
        box.innerHTML=`<h2>${matched?'Совпало с образцом':'Один из вариантов'}</h2>
          <p>${esc(model)}</p>${button('hear','▷ Послушать пример','study-link')}
          ${matched?'':'<p>Другие формулировки тоже возможны. Сравни смысл и попробуй повторить вслух.</p>'}
          ${button('next','Продолжить →')}`;
        bind(box,{hear:()=>engine.speak(model,c.locale),next:()=>{
          if(answer!==field.value.trim()){box.replaceChildren();note.textContent='Сравни изменённый ответ.';return;}
          voice||=!!field.dataset.voice;
          history.push(s.lines[i],answer);turn++;draw();
        }});
        box.scrollIntoView({block:'nearest'});
      };
    }
    draw();
  }
  // Free responses live only on the current screen. Persist a self-assessment
  // once per scene, so a rewrite after feedback cannot move the review date.
  const dueLabel=at=>new Date(at).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
  function knowledgeMap(c){
    c=m.course(c.key);
    sync.watch(c);
    const tasks=c.checks;
    const handlers={};
    const cards=tasks.map(t=>{
      handlers[t.index]=()=>knowledge(c,t.index);
      const detail=t.state==='new'?'Первая проверка · 3 задания':
        (3-t.last.missed.length)+' из 3 · '+(t.state==='due'?'пора повторить':dueLabel(t.due));
      return row(t.index,'knowledge',t.unit.title,detail,t.state==='waiting'&&!t.last.missed.length);
    });
    page(c,'Проверка знаний',`
      <p>Три задания по пройденной теме. Ответы сверяются с ключом курса. Через семь дней задания сменятся.</p>
      ${c.target?button('drill','Закрепить ошибки','study-soft'):''}
      ${cards.join('')||'<p>Сначала заверши все три этапа одной темы.</p>'}
      <p class="study-note">Свободную речь оценивай отдельно в ситуациях из жизни. Самооценка и XP не влияют на результат проверки.</p>
      ${syncControl(c)}`,{...handlers,drill:()=>practice(c),sync:async()=>{await sync.sync(c);
        if(room.classList.contains('active')&&room.querySelector('[data-practice-sync]'))knowledgeMap(c);}});
  }
  function knowledge(c,index){
    c=m.course(c.key);
    const task=c.checks.find(t=>t.index===index);
    const back=()=>knowledgeMap(c);
    if(!task)return back();
    if(task.state==='waiting')return knowledgeResult(c,task,task.last);
    const title=task.round?'Проверка по памяти':'Проверка знаний';
    const exercises=EDU.practiceCore.questions(task.unit,task.round).map(q=>({...q,learningPurpose:''}));
    page(c,title,`<section class="study-situation" data-life><div class="study-kicker">Тема ${index+1} · 3 задания</div>
      <h2>${esc(task.unit.title)}</h2>
      <p>Ответь без подсказок. Все исправления появятся в конце. Результат первой попытки сохранится до следующей проверки.</p></section>
      <p class="study-note">${sync.connected()?'Проверку выполнит сервер. Для отправки ответов понадобится интернет.':'Результат останется на этом устройстве.'} Проверка не расходует дневной урок и не даёт XP.</p>
      ${button('begin','Начать проверку')}`,{begin:()=>{
      const session=engine.createSession({title,courseKey:c.code,guidedOrder:true,exercises,correction:true,deferXP:true});
      page(c,title,'<div data-session></div>',{},back);
      const target=room.querySelector('[data-session]');
      async function finish(result){
        target.innerHTML='<p role="status">Проверяю ответы…</p>';
        try{
          const {mark,confirmed,duplicate}=await sync.submit(c,index,task.round,result.answers);
          if(target.isConnected&&room.classList.contains('active'))knowledgeResult(c,task,mark,duplicate?null:result.answers,confirmed);
        }catch(error){
          if(!target.isConnected)return;
          target.innerHTML='<p role="alert">'+esc(error.message)+'</p>'+button('retry','Повторить отправку')+button('list','К списку тем','study-link');
          bind(target,{retry:()=>finish(result),list:back});
        }
      }
      EDU.courseUI.renderExercise(session.current(),session,target,{language:c.locale,exam:true,onPracticeEnd:finish});
    }},back);
  }
  function knowledgeResult(c,task,mark,responses=null,confirmed=sync.connected()){
    const wrong=mark.missed.length;
    const due=EDU.practiceCore.due(mark);
    const items=EDU.practiceCore.questions(task.unit,mark.round);
    const feedback=items.map((q,i)=>{
      const missed=mark.missed.includes(q.id);
      const response=responses?.[i];
      const given=Array.isArray(response)?response.join(c.language==='zh'?'':' '):response;
      return `<details class="study-line" ${missed?'open':''}>
        <summary><b class="${missed?'study-fix':'study-ok'}">${missed?'Разобрать':'Верно'} · ${i+1}</b> ${esc(q.prompt)}</summary>
        ${given!=null?'<p>Твой ответ — '+esc(given)+'</p>':''}
        <p>Вариант из курса — <b>${esc(q.answer)}</b></p>
        ${q.explanation?'<p>'+esc(q.explanation)+'</p>':''}</details>`;
    }).join('');
    const previous=task.marks.find(t=>t.round===mark.round-1);
    page(c,wrong?'Что закрепить':'Все три ответа верны',`
      <section class="study-situation" data-life><div class="study-kicker">${confirmed?'Проверено сервером':'Проверено на устройстве'}</div>
        <strong class="study-score">${3-wrong} из 3</strong>
        <p>${esc(task.unit.title)}</p>
        ${previous?'<small>Предыдущая проверка · '+(3-previous.missed.length)+' из 3</small>':''}
        <small>Следующая проверка · ${dueLabel(due)}</small></section>
      ${wrong?'<p>Разбери ошибки и попробуй снова без подсказок. Тренировка не изменит результат этой проверки.</p>':''}
      ${wrong?button('drill','Потренировать ошибки'):''}
      ${feedback}
      <p class="study-note">Для перевода и ввода слов учитываются варианты из курса. Возможны и другие естественные формулировки.</p>
      ${button('home','К плану на сегодня')+button('all','Все пройденные темы','study-link')}`,{
        home:()=>showPage('home'),all:()=>knowledgeMap(c),
        drill:()=>{
          const missed=items.filter(q=>mark.missed.includes(q.id));
          const retry=engine.createSession({title:'Работа над ошибками',courseKey:c.code,exercises:missed,correction:true,deferXP:true,guidedOrder:true});
          page(c,'Работа над ошибками','<div data-session></div>',{},()=>knowledgeMap(c));
          EDU.courseUI.renderExercise(retry.current(),retry,room.querySelector('[data-session]'),{
            language:c.locale,onProgress:(_,correct,hint)=>{
              if(correct&&!hint)m.resolve(c,retry.current().id);
            },onPracticeEnd:summary=>page(c,'Практика завершена',`
              <p>Верно ${summary.correctCount} из ${summary.total}. Следующая проверка · ${dueLabel(due)}</p>
              ${button('home','К плану на сегодня')}`,{home:()=>showPage('home')})
          });
        }
      },()=>knowledgeMap(c));
  }
  function situationRow(c,all=false){
    const tasks=situations?.list(c)||[];
    if(!tasks.length)return '';
    const next=tasks[0];
    const label=next.state==='due'?'Проверка через неделю':next.state==='new'?'Ответь своими словами':'Ситуации из жизни';
    const detail=next.state==='waiting'?'Следующая проверка · '+dueLabel(next.due):
      next.state==='done'?'Обе ситуации пройдены · можно повторить':next.title;
    return row('situation','situation',all?'Ситуации из жизни':label,detail);
  }
  function nextSituation(c){
    const task=situations.list(c)[0];
    if(task && ['due','new'].includes(task.state))situation(c,task);
    else situationList(c);
  }
  function openSituation(language,level,index){
    const c=m.course(keyOf(language,level));
    const task=c && situations.list(c).find(t=>t.index===index);
    if(!task)return false;
    if(task.state==='new'||task.state==='due')situation(c,task);
    else situationResult(c,task);
    return true;
  }
  function situationList(c){
    const handlers={};
    const cards=situations.list(c).map(t=>{
      handlers[t.index]=()=>openSituation(c.language,c.level,t.index);
      const detail={new:'Первый ответ · '+t.title,due:'Пора повторить · '+t.title,
        waiting:'Проверка · '+dueLabel(t.due),done:'Обе ситуации пройдены'};
      return row(t.index,'situation',t.unit.title,detail[t.state],t.state==='done');
    });
    page(c,'Ситуации из жизни',`<p>После каждой темы ответь своими словами. Через семь дней попробуй применить тот же навык в новой ситуации.</p>
      ${cards.join('')}<p class="study-note">В Telegram расписание и самооценка синхронизируются с аккаунтом.</p>`,handlers);
  }
  function situation(c,task,previous=null){
    const follow=task.state==='due'||task.state==='done';
    const rewrite=task.state==='waiting'||task.state==='done';
    const heading=rewrite?'Ещё одна попытка':follow?'Через неделю · 2 из 2':'Ситуация из жизни · 1 из 2';
    const guide=task.unit.lessonGuide?.sections?.[0];
    const language={en:'по-английски',fr:'по-французски',es:'по-испански',de:'по-немецки',zh:'по-китайски'}[c.language];
    const back=()=>situationList(c);
    page(c,task.title,`
      <section class="study-situation" data-life>
        <div class="study-kicker">${heading}</div>
        <ol>${task.goals.map(goal=>'<li>'+esc(goal)+'</li>').join('')}</ol>
        ${!follow?'<small>Тема · '+esc(task.unit.title)+'</small>':''}
      </section>
      ${previous?.reply?`<details class="study-line"><summary>Предыдущий разбор EDU AI</summary><p>${esc(previous.reply)}</p></details>`:''}
      <h2>Ответь ${language}</h2>
      ${input()}
      <div class="study-review-actions">
        ${button('ai','Разобрать с EDU AI · Premium')}
        ${button('self','Проверить самостоятельно','study-soft')}
      </div>
      <p class="study-note">EDU AI получает текст ответа после нажатия кнопки разбора. Самопроверка бесплатна.</p>
      <p class="study-note">${rewrite?'Повтор не изменит предыдущую самооценку и дату проверки.':'Можно придумать имена и другие подробности. Для диктовки нужен браузер с распознаванием речи.'}</p>
      ${button('list','Все ситуации','study-link')}`,{list:back},back);
    const field=room.querySelector('[data-response]');
    if(previous)field.value=previous.answer;
    field.setAttribute('lang',c.locale);
    field.setAttribute('autocapitalize',c.language==='en' && c.level==='A0' && task.index<4?'none':'sentences');
    field.spellcheck=false;
    microphone(c,field,true);
    const note=room.querySelector('[data-note]');
    const ai=room.querySelector('[data-go="ai"]');
    const self=room.querySelector('[data-go="self"]');
    const voice=room.querySelector('[data-go="voice"]');
    const send=async withAI=>{
      const answer=field.value.trim();
      const error=situations.validate(c,answer);
      if(error){note.textContent=error;field.focus();return;}
      if(voice.disabled && !field.readOnly){note.textContent='Дождись окончания диктовки и проверь текст.';return;}
      const usedVoice=!!field.dataset.voice;
      if(!withAI)return reflect(answer,usedVoice,'');
      ai.disabled=voice.disabled=field.readOnly=true;
      ai.textContent='Проверяю ответ…';
      note.textContent='Можно перейти к самопроверке, пока EDU AI готовит разбор.';
      try{
        const reply=await situations.review(c,task,answer,usedVoice);
        if(field.isConnected && room.classList.contains('active'))reflect(answer,usedVoice,reply);
      }catch(error){
        note.textContent=error.message;
      }finally{
        ai.disabled=voice.disabled=field.readOnly=false;
        ai.textContent='Разобрать с EDU AI · Premium';
      }
    };
    ai.onclick=()=>send(true);
    self.onclick=()=>send(false);
    function reflect(answer,usedVoice,reply){
      const reference=situations.reference(c,task);
      const preview=reply?
        `<article class="study-line study-analysis"><b>Разбор EDU AI</b><p>${esc(reply)}</p></article>`:
        `<article class="study-line"><b>${reference?'Один из вариантов':'Вспомни правило'}</b>
          ${reference?'<p>'+esc(reference)+'</p>':''}
          <p>${esc(guide?.body||task.unit.writingTask.focus)}</p>
          ${!reference && guide?.examples?.[0]?'<small>Пример из урока</small><p>'+esc(guide.examples[0])+'</p>':''}</article>`;
      page(c,reply?'Разбор ответа':'Самопроверка',`
        <div class="study-chat" data-life><p class="mine">${esc(answer)}</p></div>
        ${preview}
        <h2>${rewrite?'Проверь свой вариант':'Что удалось до разбора?'}</h2>
        ${task.goals.map(goal=>`<label class="study-check"><input type="checkbox" data-met> ${esc(goal)}</label>`).join('')}
        <p class="study-note">${rewrite?'Самооценка первой попытки сохранится.':'Отметь выполненные пункты. Если пока не получилось, оставь оба пустыми. Это твоя самооценка.'}</p>
        <p data-notice role="status"></p>
        ${button('finish',rewrite?'К итогам':'Сохранить самооценку')}
        ${button('edit',rewrite?'Изменить ответ':'Сохранить и улучшить ответ','study-soft')}`,{},back);
      const save=edit=>{
        const met=room.querySelectorAll('[data-met]:checked').length;
        const saved=rewrite?task:situations.finish(c,task,{met,voice:usedVoice,ai:!!reply});
        if(!saved){
          room.querySelector('[data-notice]').textContent='Не удалось сохранить результат. Проверь свободное место или открой список ситуаций, если уже ответил на другом экране.';
          return;
        }
        if(edit)situation(c,saved,{answer,reply});
        else situationResult(c,saved);
      };
      bind(room,{finish:()=>save(false),edit:()=>save(true)});
    }
  }
  function situationResult(c,task){
    const again=task.second;
    const check=m.course(c.key).checks.find(t=>t.index===task.index);
    const mark=(attempt,label)=>`<article class="study-line"><b>${label}</b>
      <p>${attempt.met} из 2 пунктов · самооценка</p>${meter(attempt.met,2)}
      <small>${dueLabel(attempt.at)} · ${attempt.voice?'диктовка':'текст'}${attempt.ai?' · EDU AI':''}</small></article>`;
    page(c,again?'Две ситуации пройдены':'Первая попытка завершена',`
      <p data-life>${esc(task.unit.title)}</p>
      ${mark(task.first,esc(situations.pair(task.unit.id)[0][0]))}
      ${again?mark(again,esc(task.title)):`<section class="study-situation" data-life><b>Проверка через неделю</b>
        <p>${dueLabel(task.due)}</p><small>На главной появится новая ситуация по этой теме. Попробуй ответить без образца.</small></section>`}
      ${check && check.state!=='waiting'?'<p>Теперь проверь знания без подсказок. Самооценка не меняет этот результат.</p>'+button('knowledge','Проверить знания · 3 задания'):''}
      <p class="study-note">В отчёт попадают дата и отметки о попытке. Текст ответа и запись голоса туда не входят.</p>
      ${button('again','Потренироваться ещё','study-soft')+button('home','К плану на сегодня')+button('list','Все ситуации','study-link')}`,
      {knowledge:()=>knowledge(c,task.index),again:()=>situation(c,task),home:()=>showPage('home'),list:()=>situationList(c)});
  }
  EDU.study={home,activeLanguage,decorateRoute,setActive,openSituation};
  document.addEventListener('DOMContentLoaded',home,{once:true});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && document.getElementById('home').classList.contains('active'))home();
  });
})();
