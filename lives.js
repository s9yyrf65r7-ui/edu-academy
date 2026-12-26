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
  function spend(){
    if(eduPremiumAccessActive)return;
    const state=balance();
    if(!state.count)return;
    const count=state.count-1;
    const updated=Date.now();
    const next=state.next||updated+interval;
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
      if(dialog.dataset.count!==String(count)||dialog.dataset.premium!==String(premium))details();
      const clock=dialog.querySelector('[data-clock]');
      if(clock){
        const seconds=Math.max(0,Math.ceil((next-Date.now())/1000));
        clock.textContent=next&&!premium?t('Следующая жизнь через ','Next life in ')+
          Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'';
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
      count?t('За ошибку в уроке снимается одна жизнь. Каждый час возвращается одна жизнь, максимум пять.','A wrong lesson answer costs one life. One life returns every hour, up to five.'):
      t('Каждый час возвращается одна жизнь. С Premium можно продолжить сразу.','One life returns every hour. Continue now with Premium.'));
    add('p','','life-clock').dataset.clock='';
    if(!count&&!premium&&EDU.study?.activeLanguage())add('p',EDU.membership.lifeOffer(),'life-next');
    if(!premium)action(t('Безлимит с Premium →','Unlimited lives with Premium →'),()=>{
      dialog.close();
      EDU.membership.offer();
    },'life-premium');
    action(count||premium?t('Вернуться','Go back'):t('Подождать','Wait'),()=>dialog.close());
  }
  function open(){
    details();
    if(!dialog.open)dialog.showModal();
    render();
  }
  dialog.onclose=render;
  document.addEventListener('click',event=>{if(event.target.closest('[data-lives]'))open();});
  window.addEventListener('storage',event=>{if(event.key===key())render();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
  EDU.lives={render,allow(){
    if(eduPremiumAccessActive||balance().count)return true;
    EDU.journey?.timing('hearts');
    open();
    return false;
  },spend};
  render();
})();
