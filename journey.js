// Plan choices and phrase recall belong to a Telegram account, never the shared browser.
(function(){
  'use strict';
  const EDU=window.EDU, root=document.getElementById('journey');
  const en=()=>eduInterfaceLanguage==='en',t=(ru,eng)=>en()?eng:ru,esc=escapeHTML;
  const names={en:'English',de:'German',fr:'French',es:'Spanish',zh:'Chinese'};
  const goals=[
    ['Путешествия','Travel','Билеты, отель и кафе','Tickets, hotels and cafés','M2 14l8-5 1-6q1-3 2 0l1 6 8 5v2l-8-2-1 5 3 2v1l-4-1-4 1v-1l3-2-1-5-8 2Z'],
    ['Общение','Everyday life','Знакомства, увлечения и встречи','Introductions, hobbies and plans','M4 4h16v13H9l-5 4zm4 5h8m-8 4h5'],
    ['Работа','Work','Команда, звонки и задачи','Teams, calls and tasks','M3 7h18v13H3zM8 7V4h8v3M3 11l9 3 9-3M12 12v4'],
    ['Учёба','Study','Занятия, вопросы и экзамены','Classes, questions and exams','M2 8l10-5 10 5-10 5ZM6 10v7q6 5 12 0v-7m4-2v8']
  ];
  const mins=[5,10,20];
  const goalLabel=i=>goals[i][en()?1:0];
  const label=lang=>en()?names[lang]:getLanguage(lang).name;
  const day=()=>new Date().toLocaleDateString('sv-SE');
  const read=key=>{try{return JSON.parse(localStorage.getItem(eduAccountKey(key)))||{};}catch{return {};}};
  const save=(key,value)=>localStorage.setItem(eduAccountKey(key),JSON.stringify({...value,updated:Date.now()}));
  function prefs(lang){
    const p=read('edu_focus_'+lang);
    return Number.isInteger(p.goal)&&goals[p.goal]&&mins.includes(p.minutes)?p:null;
  }
  function timing(key,value=String(Date.now()),first=true){
    try{
      const k=eduAccountKey('edu_signal_'+key);
      if(!first||!localStorage.getItem(k))localStorage.setItem(k,value);
    }catch{ /* Measurement must not interrupt a lesson. */ }
  }
  const glyph=i=>`<svg aria-hidden="true" class="line-icon" viewBox="0 0 24 24"><path d="${goals[i][4]}"/></svg>`;
  const btn=(id,body,cls='study-main')=>`<button type="button" class="${cls}" data-path="${id}">${body}</button>`;
  function show(title,body,handlers,back,top=''){
    EDU.lessonEngine.stopSpeaking();
    root.innerHTML=`<div class="journey-top">${btn('back','← '+t('Назад','Back'),'study-link')}${top}</div>
      <div class="journey-body"><h1 tabindex="-1">${esc(title)}</h1>${body}</div>`;
    for(const el of root.querySelectorAll('[data-path]'))el.onclick=({back,...handlers})[el.dataset.path];
    showPage('journey');
    root.querySelector('h1').focus({preventScroll:true});
  }
  function setup(chosen,{welcome=false}={}){
    const previous=document.querySelector('.page.active')?.id==='profile'?'profile':'home';
    const cancel=()=>showPage(previous);
    let lang=EDU.study.activeLanguage()?.id,goal,minutes,level;
    const steps=n=>`<span>${n} / 3</span><progress max="3" value="${n}"></progress>`;
    function languages(){
      const handlers={skip:()=>showPage('languages')};
      const choices=languagePrograms.map(l=>{
        handlers[l.id]=()=>{
          lang=l.id;
          const p=prefs(lang);
          goal=p?.goal;minutes=p?.minutes||10;level=selectedLevels[lang]||l.levels[0];
          chooseGoal();
        };
        return btn(l.id,`<span>${l.flag}</span><b>${label(l.id)}</b><small>${l.id==='zh'?'A0 · HSK 1–6':'A0 – C2'}</small>›`,'journey-option');
      });
      show(t('Какой язык учим?','Which language?'),`<p>${t('В каждом курсе 122 темы. Начни с нуля или выбери свой уровень.','Each course has 122 topics. Start from scratch or choose your level.')}</p>${choices.join('')}${btn('skip',t('Пропустить и открыть курсы','Skip to all courses'),'study-link')}`,handlers,cancel,steps(1));
    }
    function chooseGoal(){
      const handlers={};
      const choices=goals.map((v,i)=>{
        handlers[i]=()=>{goal=i;pace();};
        return btn(i,`${glyph(i)}<b>${goalLabel(i)}<small>${v[en()?3:2]}</small></b>${goal===i?'✓':'›'}`,'journey-option');
      });
      show(t('Зачем тебе язык?','What’s your goal?'),`<p>${t('Подберём ситуации для практики и примеры для EDU AI.','We’ll tailor practice and tutor examples to your interests.')}</p>${choices.join('')}`,handlers,languages,steps(2));
    }
    function pace(){
      const handlers={apply:()=>finish(false),test:()=>finish(true)};
      const times=mins.map((m,i)=>{
        handlers[m]=()=>{minutes=m;pace();};
        return btn(m,m+t(' мин',' min')+'<small>'+[t('1 шаг','1 step'),t('2 шага','2 steps'),t('3 шага','3 steps')][i]+'</small>','journey-min'+(m===minutes?' chosen':''));
      });
      const levels=getLanguage(lang).levels;
      const descriptions=[t('Начальный','Beginner'),t('Базовый','Elementary'),t('Средний','Intermediate'),
        t('Выше среднего','Upper intermediate'),t('Продвинутый','Advanced'),t('Свободное владение','Proficient')];
      descriptions.unshift(lang==='zh'?t('С нуля · тоны и пиньинь','Starting out · tones and pinyin'):t('С нуля · звуки и фразы','Starting out · sounds and phrases'));
      show(t('Как будем учиться?','How will you study?'),`<div class="journey-banner">${EDU.art('read')}<b>${label(lang)}</b><small>${goalLabel(goal)}</small></div>
        <h2>${t('Сколько минут в день?','Time per day')}</h2><div class="journey-times">${times.join('')}</div>
        <label for="pathLevel">${t('Твой уровень','Your level')}</label>
        <select id="pathLevel">${levels.map((x,i)=>`<option value="${x}" ${x===level?'selected':''}>${x} · ${descriptions[i]}</option>`).join('')}</select>
        ${welcome?'':btn('test',t('Не знаю уровень · пройти тест','Unsure? Take the placement test'),'study-link')}
        ${btn('apply',t('Составить план →','Build my plan →'))}
        <small>${t('Время примерное. Смена плана сохранит результаты всех курсов.','Times are estimates. Your progress stays with each course.')}</small>`,handlers,chooseGoal,steps(3));
      root.querySelector('select').onchange=e=>{level=e.target.value;};
      root.querySelectorAll('.journey-min').forEach(el=>el.setAttribute('aria-pressed',el.classList.contains('chosen')));
    }
    function finish(test){
      // Lumi's welcome leads straight to the course, including after a reload.
      save('edu_focus_'+lang,{minutes,goal,first:!welcome&&!test&&!selectedLevels[lang]});
      if(test){openLanguage(lang);startPlacement();return;}
      const fresh=!selectedLevels[lang];
      EDU.study.setActive(lang,level);
      if(!fresh)return showPage('home');
      const course=EDU.studyModel.course(lang.toUpperCase()+'_'+level.replace(/\s+/g,''));
      const plan=EDU.studyModel.plan(course);
      show(t('План готов','Your plan is ready'),`<div class="journey-banner">${EDU.art('cheer')}<b>${label(lang)} · ${level}</b><small>${summary(course)}</small></div>
        <h2>${t('Сегодня','Today')}</h2><ol class="path-agenda">${plan.items.map(x=>`<li><b>${esc(eduTranslateValue(x.title))}</b><small>${esc(x.detail)}</small></li>`).join('')}</ol>
        ${btn('start',bridge(course)?t('Начать с фразы →','Start with a phrase →'):t('Начать урок →','Start lesson →'))}
        ${bridge(course)?btn('course',t('Сразу к уроку','Skip to the lesson'),'study-link'):''}${btn('home',t('На главную','Home'),'study-link')}`,
        {start:()=>launch(course),course:()=>beginCourse(course),home:()=>showPage('home')},pace);

    }
    if(typeof chosen==='string'&&names[chosen]){
      lang=chosen;goal=1;minutes=10;level=selectedLevels[lang]||getLanguage(lang).levels[0];
      chooseGoal();
    }else languages();
  }
  const log=lang=>read('edu_phrases_'+lang);
  const scene=(lang,i)=>EDU.phrases.scene(i,lang);
  const beginner=c=>['A0','A1','A2','HSK 1','HSK 2'].includes(c.level);
  function intro(){
    const lang=Object.keys(names).filter(l=>log(l)[8]?.at).sort((a,b)=>log(b)[8].at-log(a)[8].at)[0];
    if(!lang)return null;
    const sample=scene(lang,8);
    return {lang,label:label(lang),text:sample.text,meaning:sample[en()&&lang!=='en'?'en':'ru']};
  }
  function bridge(c){
    const p=prefs(c.language);
    if(!p?.first||!beginner(c)||c.next?.saved||c.route.some(u=>u.stages.some(s=>s.completed))||log(c.language)[p.goal*8]?.at)return null;
    return {kicker:goalLabel(p.goal)+' · '+t('2 минуты','2 minutes'),title:scene(c.language,p.goal*8)[en()?'en':'ru'],
      detail:t('Послушай и повтори по памяти.','Listen and repeat from memory.')};
  }
  function beginCourse(c){
    const p=prefs(c.language);
    if(p?.first)save('edu_focus_'+c.language,{...p,first:false});
    showPage('home');
    document.querySelector('#studyHome [data-go=primary]')?.click();
  }
  function launch(c){
    if(!bridge(c))return beginCourse(c);
    train(c.language,prefs(c.language).goal*8,false,c);
  }
  function nextPhrase(lang,goal){
    const data=log(lang);
    const ids=Array.from({length:8},(_,n)=>goal*8+n);
    const sorted=ids.slice().sort((a,b)=>(data[a]?.at||0)-(data[b]?.at||0));
    const i=ids.find(i=>data[i]?.day===day())??
      sorted.find(i=>data[i]?.due<=Date.now())??ids.find(i=>!data[i])??sorted[0];
    return {i,done:data[i]?.day===day(),review:!!data[i]};
  }
  // The scenario indices are part of saved practice. Recommend one without renumbering.
  function recommended(c){
    const p=prefs(c.language);
    if(!p||beginner(c))return;
    const cases=EDU.cases[c.language].filter(s=>s.level===c.level);
    const rank=['B1','B2','C1','C2'].indexOf(c.level);
    const i=rank>=0?rank:Number(c.level.slice(-1))-3;
    const pick=[[0,4,3,2],[3,2,0,1],[3,2,4,1],[3,0,1,2]][i][p.goal];
    return cases[pick];
  }
  function plan(c,items){
    const p=prefs(c.language);
    if(!p)return;
    const entry=nextPhrase(c.language,p.goal),firstScene=bridge(c);
    // Keep an unfinished lesson, a due check or a targeted repair ahead of enrichment.
    const extra=beginner(c)?{kind:'phrase',title:goalLabel(p.goal)+' · '+t('Фраза дня','Daily phrase'),
      detail:firstScene?.title||t('Ситуация ','Situation ')+(entry.i%8+1)+' / 8 · '+(entry.review?t('По памяти','Recall'):t('Новая фраза','New phrase')),done:entry.done}:items.find(i=>i.kind==='talk');
    if(!beginner(c)){
      const scene=recommended(c);
      if(scene&&!extra.done)extra.detail=goalLabel(p.goal)+' · '+scene.title;
      items.splice(items.indexOf(extra),1);
    }
    const prioritizePhrase=firstScene||items[0]?.kind==='stage'&&!items[0]?.done&&!c.next?.saved&&c.route[0]?.stages[0]?.completed&&p.minutes===5&&new Date().getDay()%2;
    const slot=prioritizePhrase?0:1;
    items.splice(Math.min(slot,items.length),0,extra);
    return mins.indexOf(p.minutes)+1;
  }
  function summary(c){
    const p=prefs(c.language);
    return p?goalLabel(p.goal)+' · '+p.minutes+t(' мин в день',' min/day'):t('Подобрать личный план','Build a personal plan');
  }
  function remember(c,size){
    const p=prefs(c.language);
    if(p)save('edu_focus_'+c.language,{...p,minutes:mins[size-1]});
    else localStorage.setItem(eduAccountKey('edu_study_goal_v1'),size);
  }
  function library(lang,goal=prefs(lang)?.goal??1){
    const data=log(lang),handlers={};
    const tabs=goals.map((_,n)=>{
      handlers['cat'+n]=()=>library(lang,n);
      return btn('cat'+n,goalLabel(n),'journey-cat'+(goal===n?' chosen':''));
    });
    const list=Array.from({length:8},(_,n)=>{
      const i=8*goal+n,mark=data[i];
      handlers[i]=()=>train(lang,i);
      return btn(i,`<span>${mark?'✓':n+1}</span><b>${esc(scene(lang,i)[en()?'en':'ru'])}${mark?'<small>'+(mark.due<=Date.now()?t('Пора повторить','Review now'):t('Пройдено','Completed'))+'</small>':''}</b>›`,'journey-option');
    });
    show(t('Фразы на каждый день','Everyday phrases'),`<p>${label(lang)} · ${t('Базовая практика','Foundation practice')} · ${Object.keys(data).filter(i=>/^\d+$/.test(i)).length} / 32</p><div class="journey-cats">${tabs.join('')}</div>${list.join('')}`,handlers,()=>showPage('home'));
  }
  function starter(){
    const handlers={};
    const options=languagePrograms.map(l=>{
      handlers[l.id]=()=>train(l.id,8,true);
      return btn(l.id,`<span>${l.flag}</span><b>${label(l.id)}</b>›`,'journey-option');
    });
    show(t('Знакомство за 2 минуты','Meet someone in 2 minutes'),`<p>${t('Научись спрашивать имя собеседника. Выбери язык и попробуй без настройки курса.','Learn to ask a person’s name. Choose a language and start right away.')}</p>`+options.join(''),handlers,()=>showPage('languages'));
  }
  function train(lang,i,first=false,course=null){
    const s=scene(lang,i),title=goalLabel(Math.floor(i/8)),source=en()&&lang!=='en'?'en':'ru';
    const review=!first&&!!log(lang)[i];
    const back=course?()=>showPage('home'):first?starter:()=>library(lang,Math.floor(i/8));
    const listen=()=>{if(!EDU.lessonEngine.speak(s.text,({en:'en-US',de:'de-DE',es:'es-ES',fr:'fr-FR',zh:'zh-CN'})[lang]))
      root.querySelector('[role=status]').textContent=t('Озвучивание недоступно.','Audio unavailable.');};
    const hear=btn('hear','▷ '+t('Послушать','Listen'),'study-link');
    const sound=hear+'<small role="status"></small>';
    const sample=`<div class="journey-sample"><b>${s.before}<em>${s.chunk}</em>${s.after}</b>${s.pinyin?'<small>'+s.pinyin+'</small>':''}<p>${s[source]}</p>${sound}</div>`;
    let helped=false;
    function learn(){
      show(title,sample+`<p>${t('Повтори фразу вслух. Запомни выделенную часть.','Say it aloud. Remember the highlighted part.')}</p>`+btn('next',t('Проверить себя','Test yourself')),{hear:listen,next:choose},back,'1 / 3');
    }
    function choose(){
      const group=i-i%8;
      const options=[i,group+(i+3)%8,group+(i+5)%8];
      const handlers={};
      for(let j=2;j>0;j--){
        const k=Math.floor(Math.random()*(j+1));[options[k],options[j]]=[options[j],options[k]];
      }
      const buttons=options.map(k=>{
        handlers[k]=event=>{
          if(k===i)return recall();
          helped=true;event.currentTarget.disabled=true;
          root.querySelector('[role=status]').textContent=t('Эта фраза означает «','This means “')+scene(lang,k)[source]+t('». Попробуй ещё.','”. Try again.');
        };
        return btn(k,esc(scene(lang,k).text),'study-soft');
      });
      show(t('Как это сказать?','How would you say it?'),`<p>${s[source]}</p>${buttons.join('')}<p role="status"></p>`,handlers,learn,'2 / 3');
    }
    function recall(){
      const check=()=>{
        const field=root.querySelector('input');
        if(!field.value.trim()){field.focus();return;}
        if(!EDU.answers.matches({answer:s.chunk},field.value)&&!EDU.answers.matches({answer:s.text},field.value)){
          helped=true;
          const note=root.querySelector('[role=status]');
          note.className='phrase-fix';
          note.innerHTML=EDU.motion.avatar('think')+'<span>'+esc(EDU.coach.gap(lang,s,field.value))+'</span>';
          field.select();
          return;
        }
        const now=Date.now(),previous=log(lang)[i];
        // Early repeats must not postpone scheduled recall.
        const wait=helped?1:review?7:2;
        const next=previous?.due>now?Math.min(previous.due,now+wait*86400000):now+wait*86400000;
        save('edu_phrases_'+lang,{...log(lang),[i]:{at:now,day:day(),due:next}});
        const due=new Date(next).toLocaleDateString(en()?'en-US':'ru-RU',{day:'numeric',month:'long'});
        if(first||course){
          const p=prefs(lang);
          if(course&&p)save('edu_focus_'+lang,{...p,first:false});
          const context=[
            t('Ты в незнакомом городе. Спроси прохожего, где вокзал.','Ask a passerby where the station is.'),
            t('Ты знакомишься с соседом. Спроси, как его зовут.','Ask your new neighbour their name.'),
            t('Знакомишься с коллегой. Скажи, что работаешь в офисе.','Tell a new colleague you work in an office.'),
            t('Ты в новом кампусе. Спроси, где библиотека.','Ask where the library is on campus.')
          ][Math.floor(i/8)];
          show(t('Фраза выучена!','Phrase learned!'),
            `<div class="phrase-win">${EDU.motion.avatar('win')}<div><b>${esc(s[source])}</b><small>${t('Повторим ','Review on ')+due}</small></div></div>
             <p>${context} ${t('Попробуй вслух по памяти.','Try it aloud from memory.')}</p>
             <details class="phrase-reveal"><summary>${t('Сверить с образцом','Check the example')}</summary>${sample}</details>`+
            (first?btn('plan',t('Составить план','Build a plan')):btn('course',t('Перейти к уроку →','Continue to the lesson →')))+
            btn('home',t('На главную','Home'),'study-link'),
            {hear:listen,plan:()=>setup(lang),course:()=>beginCourse(course),home:()=>showPage('home')},back);
          return;
        }
        show(t('Фраза собрана','Phrase complete'),sample+`<p>${t('Следующее повторение','Next review')} · ${due}</p>`+
          btn('home',t('К плану','Back to my plan'))+btn('more',t('Все фразы','All phrases'),'study-link'),
          {home:()=>showPage('home'),more:back,hear:listen},back);
      };
      show(t('Что пропущено?','Fill the gap'),`<p>${s[source]}</p><label for="pathAnswer" class="journey-gap">${s.before} ___ ${s.after}</label>
        <input id="pathAnswer" autocomplete="off" spellcheck="false" maxlength="80" placeholder="${t('Впиши ответ','Type your answer')}">
        ${btn('check',t('Проверить','Check'))}<div class="phrase-tools">${hear}${btn('hint',t('Подсказка','Hint'),'study-link')}</div><small role="status"></small>`,
        {check,hear:()=>{helped=true;listen();},hint:()=>{helped=true;root.querySelector('[role=status]').textContent=s.text;}},back,'3 / 3');
      root.querySelector('input').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check();};
    }
    if(review)recall();else learn();
  }
  function context(lang){
    const p=prefs(lang);
    if(!p)return;
    const data=log(lang);
    const recent=Array.from({length:32},(_,i)=>i).filter(i=>data[i]?.at).sort((a,b)=>data[b].at-data[a].at);
    return {goal:p.goal,minutes:p.minutes,phrases:recent.length,last:recent[0]};
  }
  EDU.journey={starter,prefs,plan,recommended,remember,summary,setup,welcome:()=>setup(undefined,{welcome:true}),library,timing,context,intro,bridge,launch,
    daily:lang=>train(lang,nextPhrase(lang,prefs(lang)?.goal??1).i)};
})();
