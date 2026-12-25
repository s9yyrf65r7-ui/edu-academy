// Lives apply only to graded lesson questions. Review and corrections remain available.
(function(){
  'use strict';
  const EDU=window.EDU, max=5, interval=60*60*1000;
  const dialog=document.getElementById('livesDialog');
  const key=()=>eduAccountKey('edu_lives_v1');
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  let timer;
  function balance(){
    let data;
    try{data=JSON.parse(localStorage.getItem(key()));}catch{}
    const now=Date.now();
    if(!Number.isInteger(data?.count)||data.count<0||data.count>=max||!Number.isFinite(data.next)||data.next>now+interval)
      return {count:max,next:0};
    // Honour the saved deadline for a running timer, then refill hourly.
    const earned=Math.max(0,1+Math.floor((now-data.next)/interval));
    const count=Math.min(max,data.count+earned);
    return {count,next:count===max?0:data.next+earned*interval};
  }
  function change(amount){
    if(eduPremiumAccessActive)return;
    const state=balance();
    const count=Math.min(max,Math.max(0,state.count+amount));
    if(count===state.count)return;
    const updated=Date.now();
    const next=count===max?0:state.next||updated+interval;
    localStorage.setItem(key(),JSON.stringify({count,next,updated}));
    render();
  }
  function render(){
    clearTimeout(timer);
    const {count,next}=balance(),premium=eduPremiumAccessActive;
    for(const button of document.querySelectorAll('[data-lives]')){
      const value=premium?'∞':String(count);
      const label=premium?t('Безлимитные жизни','Unlimited lives'):t('Жизни, ','Lives, ')+count+' / '+max;
      button.setAttribute('aria-label',label);
      button.title=label;
      const number=button.querySelector('b');
      if(number.textContent!==value)number.textContent=value;
    }
    if(dialog.open){
      const clock=dialog.querySelector('[data-clock]');
      if(clock){
        const seconds=Math.max(0,Math.ceil((next-Date.now())/1000));
        clock.textContent=next&&!premium?t('Следующая жизнь через ','Next life in ')+
          Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'';
        if(dialog.dataset.count!==String(count)||dialog.dataset.premium!==String(premium))details();
      }
    }
    if(next&&!premium)timer=setTimeout(render,dialog.open?1000:Math.max(1,next-Date.now()+10));
  }
  function add(tag,text,cls=''){
    const el=document.createElement(tag);
    el.className=cls;
    el.textContent=text;
    dialog.append(el);
    return el;
  }
  function action(label,fn,cls='secondary'){
    const b=add('button',label,cls);
    b.type='button';
    b.onclick=fn;
    return b;
  }
  function heading(title){
    dialog.replaceChildren();
    const close=action('×',()=>dialog.close(),'life-close');
    close.setAttribute('aria-label',t('Закрыть','Close'));
    add('h2',title).id='lifeTitle';
  }
  function details(){
    const {count}=balance(),premium=eduPremiumAccessActive;
    dialog.dataset.count=count;
    dialog.dataset.premium=premium;
    heading(premium?t('Безлимитные жизни','Unlimited lives'):count?t('Твои жизни','Your lives'):t('Жизни закончились','Out of lives'));
    add('div',premium?'♥ ∞':'♥'.repeat(count)+'♡'.repeat(max-count),'hearts');
    add('p',premium?t('С Premium ошибки не отнимают жизни. Можешь заниматься без перерыва.','Premium gives you unlimited lives. Keep practising at your own pace.'):
      t('За ошибку в уроке снимается одна жизнь. Каждый час возвращается одна жизнь, максимум пять.','A wrong lesson answer costs one life. One life returns every hour, up to five.'));
    if(!count&&!premium)add('p',t('Ответы сохранены. Повтори материал бесплатно, чтобы продолжить сразу.','Your answers are saved. Review for free to continue now.'));
    add('p','','life-clock').dataset.clock='';
    if(!premium&&count<max)action(t('Повторить бесплатно · +1 ♥','Review for free · +1 ♥'),practice,'primary');
    if(!premium)action(t('Безлимит с Premium →','Unlimited lives with Premium →'),()=>{
      dialog.close();
      showPage('premium');
    },'life-premium');
    action(t('Вернуться','Go back'),()=>dialog.close());
  }
  function open(){
    details();
    if(!dialog.open)dialog.showModal();
    render();
  }
  function shuffle(list){
    const out=list.slice();
    for(let i=out.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function practice(){
    const language=EDU.study.activeLanguage()?.id||'en',level=selectedLevels[language]||'A1';
    const c=EDU.studyModel.course(language.toUpperCase()+'_'+level.replace(/\s+/g,''));
    const index=document.querySelector('#languageLesson.active')?EDU.openLesson?.lesson.unit-1:c.next?.unitIndex;
    const pool=c.units.filter((_,i)=>!i||c.route[i].completed||i===index).flatMap(u=>u.exercises)
      .filter(q=>q.type==='choice'&&q.options.includes(q.answer));
    const questions=shuffle(pool).slice(0,3);
    let i=0;
    function ask(){
      const q=questions[i];
      heading(t('Повторение','Review')+' · '+(i+1)+' / '+questions.length);
      add('p',q.prompt,'life-question');
      const feedback=add('p','','life-hint');
      feedback.setAttribute('role','status');
      for(const value of shuffle(q.options)){
        const button=action(value,()=>{
          if(value!==q.answer){
            feedback.textContent=q.hint||t('Попробуй ещё раз. Жизни не тратятся.','Try again. This costs no lives.');
            button.disabled=true;
            return;
          }
          if(++i<questions.length){ask();return;}
          if(!eduPremiumAccessActive)change(1);
          heading(t('Повторение пройдено','Review complete'));
          add('p',eduPremiumAccessActive?t('Жизни безлимитные','Unlimited lives'):
            t('Теперь жизней — ','Lives now — ')+balance().count+' / '+max,'hearts');
          action(t('Продолжить','Continue'),()=>dialog.close(),'primary');
        },'secondary life-choice');
      }
    }
    ask();
  }
  dialog.onclose=render;
  document.addEventListener('click',event=>{if(event.target.closest('[data-lives]'))open();});
  window.addEventListener('storage',event=>{if(event.key===key())render();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
  EDU.lives={render,allow(){
    if(eduPremiumAccessActive||balance().count)return true;
    open();
    return false;
  },spend(){change(-1);}};
  render();
})();
