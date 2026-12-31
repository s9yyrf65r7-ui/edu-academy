// Lumi's guide only points at the interface. It never opens the tutor or spends a life.
(function(){
  'use strict';
  const E=window.EDU, t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  const guide=document.getElementById('lumiGuide'), find=s=>guide.querySelector(s);
  const card=find('.guide-card'), spot=find('.guide-spot'), picture=find('.guide-picture');
  const head=find('.guide-head'), controls=find('.guide-controls');
  const next=find('[data-guide-next]'), back=find('[data-guide-back]'), skip=find('[data-guide-skip]');
  const film=find('#guideVideo');
  const replay=document.getElementById('repeatGuide');
  const primary='#studyHome .lesson-cover .study-main';
  const key=()=>eduAccountKey('edu_lumi_guide_v1');
  const seen=new Set();
  let preview=false;
  function readFlags(){
    try{return JSON.parse(localStorage.getItem(key()))||{};}catch{return {};}
  }
  function visited(id){
    if(seen.has(key()+id))return true;
    return readFlags()[id]===true;
  }
  function mark(id){
    seen.add(key()+id);
    try{
      const data=readFlags();
      if(preview&&id==='home'){
        data.previewed=data.preview;
        data.store=data.friends=false;
      }
      localStorage.setItem(key(),JSON.stringify({...data,[id]:true}));
    }catch{ /* Remember for this session when storage is unavailable. */ }
  }

  function steps(){
    const first=document.querySelector(primary)?.dataset.go==='setup';
    return [
      {pose:'hello',title:t('Привет, я Луми!','Hi, I’m Lumi!'),
        text:t('Начни с бесплатного видео. За 25 минут научишься рассказывать о своём дне на английском.','Try the free 25-minute lesson in Russian. Learn to describe your day in English.')},
      {pose:'read',target:'.nav [data-page="home"]',title:t('Главная','Home'),
        text:t('Здесь твой план на день. К уроку можно вернуться с того места, где остановился.','Your daily plan lives here. You can pick up a lesson right where you left off.')},
      {pose:'think',target:'#home [data-lives]',title:t('Жизни','Lives'),
        text:eduPremiumAccessActive?t('У тебя безлимитные жизни. Можешь ошибаться и продолжать урок без пауз.','You have unlimited lives. Keep learning even when you make mistakes.'):
          t('Максимум 5 жизней. За ошибку в уроке теряешь одну. Каждый час одна жизнь возвращается.','You can have up to 5 lives. A mistake in a lesson costs one life. One comes back every hour.')},
      {pose:'voice',target:'.nav [data-page="ai"]',title:'EDU AI',
        text:t('Спроси, почему ответ неверный, или потренируй разговор вслух.','Ask why an answer was wrong or practise speaking out loud.')},
      {pose:'cheer',target:'.nav [data-page="profile"]',title:t('Профиль','Profile'),
        text:t('Здесь твой прогресс и награды. За 3 дня занятий подряд откроется первый новый образ Луми.','See your progress and rewards. A 3-day streak unlocks your first new outfit for Lumi.')},
      {pose:'win',target:primary,title:first?t('Начнём?','Ready to start?'):t('Всё готово!','You’re ready!'),
        text:first?t('Выбери язык, цель и темп. Я составлю план и покажу первый урок.','Choose a language, a goal and a pace. I’ll build your plan and show you the first lesson.'):
          t('Эта кнопка ведёт к следующему шагу. Знакомство можно повторить в профиле.','This button takes you to your next step. You can replay this tour in your profile.'),
        setup:first,action:first?t('Выбрать язык','Choose a language'):t('На главную','Go to home')}
    ];
  }
  let index=0, tour=[], fromProfile=false, frame=0, leftHome=false;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));

  // Measure the real buttons, including Telegram safe areas and re-rendered lesson covers.
  function position(){
    if(!guide.open)return;
    const step=tour[index], target=step.target&&document.querySelector(step.target);
    const style=getComputedStyle(guide), top=parseFloat(style.paddingTop), bottom=guide.clientHeight-parseFloat(style.paddingBottom);
    const height=bottom-top, width=guide.clientWidth, gap=19;
    let r=target?.getBoundingClientRect();
    if(target&&target.closest('#home')){
      const limit=Math.min(bottom,document.querySelector('.nav').getBoundingClientRect().top)-9;
      if(r.bottom>limit||r.top<top+6)window.scrollBy({top:r.top-top-9,behavior:'instant'});
      r=target.getBoundingClientRect();
    }
    const show=r?.width>0&&r.top>=top-12&&r.bottom<=bottom+12;
    spot.hidden=!show;
    // Keep the highlighted language picker keyboard-accessible.
    const launch=show&&step.setup;
    if(launch&&next.parentNode!==spot){
      head.prepend(back);
      spot.append(next);
    }else if(!launch&&next.parentNode===spot){
      controls.append(back,next);
    }
    guide.classList.toggle('guide-shaded',!show);
    let room=height,center=width/2;
    if(show){
      center=r.left+r.width/2;
      const x=Math.max(4,r.left-4),right=Math.min(width-4,r.right+4);
      Object.assign(spot.style,{left:x+'px',width:right-x+'px',top:r.top-3+'px',height:r.height+6+'px'});
      const above=r.top-top>bottom-r.bottom;
      room=(above?r.top-top:bottom-r.bottom)-gap;
      card.dataset.side=above?'above':'below';
    }else delete card.dataset.side;
    const left=clamp(center-card.offsetWidth/2,14,width-card.offsetWidth-14);
    card.style.left=left+'px';
    card.style.setProperty('--pin',clamp(center-left,24,card.offsetWidth-24)+'px');
    find('.guide-body').style.maxHeight=Math.max(0,room)+'px';
    const y=show?(card.dataset.side==='above'?r.top-card.offsetHeight-gap:r.bottom+gap):top+(height-card.offsetHeight)/2;
    card.style.top=Math.round(y)+'px';
  }
  function resize(){
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(position);
  }
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
  function paint(i){
    const previous=guide.open?card.getBoundingClientRect():null;
    card.getAnimations?.().forEach(a=>a.cancel());
    index=i;
    tour=steps();
    const step=tour[i];
    guide.dataset.step=String(i+1);
    guide.classList.toggle('guide-intro',!i);
    skip.textContent=t('Пропустить','Skip');
    film.hidden=i!==0;
    film.textContent=E.videos.playLabel();
    back.hidden=i===0;
    back.setAttribute('aria-label',t('Назад','Back'));
    next.querySelector('span').textContent=step.action||(!i?t('Обзор приложения','App tour'):t('Дальше','Next'));
    find('.guide-meter').innerHTML=tour.map((_,n)=>n<=i?'<i class="lit"></i>':'<i></i>').join('');
    find('.sr-only').textContent=t('Шаг ','Step ')+(i+1)+t(' из ',' of ')+tour.length+'. ';
    find('h2').textContent=step.title;
    find('p').textContent=step.text;
    picture.innerHTML=(!i?E.horizon('en'):'')+E.motion.avatar(step.pose);
    if(!guide.open){
      guide.showModal();
      document.documentElement.classList.add('guide-open');
      for(const node of [guide,card,document.getElementById('studyHome'),document.querySelector('.nav')])observer?.observe(node);
      window.addEventListener('resize',resize);
      window.visualViewport?.addEventListener('resize',resize);
      tg?.onEvent?.('viewportChanged',resize);
    }
    position();
    find('.guide-body').scrollTop=0;
    if(card.animate&&!reduced()){
      const current=card.getBoundingClientRect();
      const dx=previous?previous.left-current.left:0;
      const dy=previous?previous.top-current.top:16;
      card.animate([{transform:`translate(${dx}px,${dy}px) scale(.96)`,opacity:previous ? .8 : 0},
        {transform:'none',opacity:1}],{duration:285,easing:'cubic-bezier(.2,.8,.25,1)'});
    }
    (i?next:film).focus({preventScroll:true});
  }
  function close(){
    if(!guide.open)return;
    observer?.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('resize',resize);
    window.visualViewport?.removeEventListener('resize',resize);
    tg?.offEvent?.('viewportChanged',resize);
    document.documentElement.classList.remove('guide-open');
    guide.close();
    picture.replaceChildren();
    if(preview){
      preview=false;
      if(document.querySelector('#home.active'))E.study.home();
    }
  }
  function dismiss(){
    close();
    if(fromProfile){showPage('profile');replay.focus();}
    else document.querySelector(primary)?.focus({preventScroll:true});
  }
  function advance(){
    if(index<tour.length-1)return paint(index+1);
    const setup=tour[index].setup;
    close();
    if(setup)return E.journey.welcome();
    const start=document.querySelector(primary);
    start?.focus({preventScroll:true});
  }
  function start(manual){
    if(guide.open||!guide.showModal||document.querySelector('dialog[open]'))return;
    if(!manual){
      if(leftHome||!document.querySelector('#home.active'))return;
      const data=readFlags();
      // One-time preview of the newcomer screen without writing over a learner's course.
      preview=Number.isSafeInteger(data.preview)&&data.preview>(data.previewed||0);
      if(preview)E.study.home();
      else if(visited('home')||document.querySelector(primary)?.dataset.go!=='setup')return;
    }
    fromProfile=manual;
    if(manual)showPage('home');
    paint(0);
    mark('home');
  }
  film.onclick=()=>{close();E.videos.playFirst();};
  next.onclick=advance;
  back.onclick=()=>paint(index-1);
  skip.onclick=dismiss;
  spot.onclick=e=>{
    if(e.target!==spot)return;
    if(tour[index].target!==primary||tour[index].setup)return advance();
    close();
    document.querySelector(primary)?.click();
  };
  guide.oncancel=e=>{e.preventDefault();dismiss();};
  replay.onclick=()=>start(true);

  // Section tips sit in the page, so search, navigation and purchases stay available.
  function tip(page){
    if(visited(page))return;
    const host=document.getElementById(page), note=document.createElement('aside');
    note.className='guide-tip';note.dataset.noTranslate='';
    note.innerHTML=E.motion.avatar(page==='friends'?'hello':'read')+'<p></p><button type="button">×</button>';
    note.querySelector('p').textContent=page==='friends'?
      t('Найди друга по ID из его профиля. В «Рейтинге» можно сравнить ваш прогресс за неделю.','Find a friend by their profile ID. Compare weekly progress in the leaderboard.'):
      t('За XP из уроков можно купить рамку или титул. Твой уровень сохранится.','Spend XP from lessons on a frame or title. Your level stays the same.');
    note.querySelector('button').setAttribute('aria-label',t('Скрыть подсказку','Dismiss tip'));
    note.querySelector('button').onclick=()=>note.remove();
    host.querySelector('.page-title').after(note);
    mark(page);
  }
  function pageChanged(page){
    if(page!=='home'){leftHome=true;close();}
    for(const note of document.querySelectorAll('.guide-tip'))if(note.parentElement.id!==page)note.remove();
    if(page==='friends'||page==='store')tip(page);
  }
  E.guide={pageChanged,previewing:()=>preview};
  document.addEventListener('DOMContentLoaded',async()=>{
    // If the learner has already begun to interact, don't interrupt with a late popup.
    const userActed=()=>{leftHome=true;};
    const events=['pointerdown','keydown','wheel'];
    for(const event of events)document.addEventListener(event,userActed,true);
    await window.eduStateReady;
    for(const event of events)document.removeEventListener(event,userActed,true);
    start(false);
  },{once:true});
})();
