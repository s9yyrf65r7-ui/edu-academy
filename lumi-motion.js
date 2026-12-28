// Cosmetic unlocks only. XP and streaks come from the server.
(function(){
  'use strict';
  const E=window.EDU, t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  const styles=[
    ['read',0,'Небо','Sky'],['mint',3,'Мята','Mint'],['sun',7,'Солнце','Sun'],
    ['berry',14,'Черника','Berry'],['royal',30,'Корона','Crown']
  ];
  const key=()=>eduAccountKey('edu_lumi_looks_v1');
  function state(){
    let s;
    try{s=JSON.parse(localStorage.getItem(key()));}catch{}
    const best=Math.max(0,Number(s?.best)||0);
    const choice=styles.find(([id,n])=>id===s?.choice&&best>=n)?.[0]||'read';
    return {choice,best};
  }
  function save(data){
    try{localStorage.setItem(key(),JSON.stringify({...data,updated:Date.now()}));}catch{}
  }
  function record(profile){
    const s=state();
    const best=Math.max(s.best,Number(profile?.current_streak)||0,Number(profile?.longest_streak)||0);
    if(best>s.best){
      save({...s,best});
      rewards(document.querySelector('.lumi-rewards'));
    }
  }
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
  function avatar(pose){
    let id=pose;
    if(pose==='read'||pose==='greeting')id=state().choice;
    if(pose==='greeting'&&id==='read'&&motion())id='wave';
    if(pose==='hello'&&motion())id='wave';
    if(pose==='win'&&!motion())id='cheer';
    if(pose==='think'&&!motion())id='read';
    return E.art('read',true).replace('lumi-read.webp','lumi-'+id+'.webp');
  }
  function rewards(host){
    if(!host)return;
    const {best}=state(),next=styles.find(([,n])=>n>best)?.[1];
    host.innerHTML=`<button type="button" data-looks>${avatar('read')}<span>${t('Образы Луми','Lumi outfits')}
      <small>${next?t('Серия от ','Streak of ')+next+t(' дней',' days'):t('Все открыты','All unlocked')}</small></span></button>
      <button type="button" data-weekly><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#f3a12d" d="M7 6H2v4q0 8 10 8v-3q-7 0-7-6h2m18-3h5v4q0 8-10 8v-3q7 0 7-6h-2M14 16h4v11h-4zM9 26h14v4H9z"/>
      <path fill="#ffd45c" d="M6 3h20q0 18-10 18T6 3"/><path fill="#ed9822" d="m16 6 1.5 3.2 3.5.4-2.6 2.5.7 3.5L16 14l-3.1 1.6.7-3.5L11 9.6l3.5-.4Z"/></svg>
      <span>${t('Топ недели','Weekly top')}<small>100 / 60 / 30 XP</small></span></button>`;
    host.querySelector('[data-looks]').onclick=wardrobe;
    host.querySelector('[data-weekly]').onclick=()=>openFriends(true);
  }
  function wardrobe(){
    const {choice,best}=state();
    const panel=document.createElement('dialog');
    panel.className='wardrobe';panel.dataset.noTranslate='';
    panel.setAttribute('aria-labelledby','outfitHeading');
    panel.innerHTML=`<div><h2 id="outfitHeading">${t('Образы Луми','Lumi outfits')}</h2>
      <button type="button" aria-label="${t('Закрыть','Close')}" data-dismiss>×</button></div>
      <p>${t('Занимайся несколько дней подряд. Открытые образы останутся у тебя, даже если серия прервётся.','Study on consecutive days. You keep your outfits even if you miss a day.')}</p>
      <strong>${t('Лучшая серия','Best streak')} · ${best} ${t('дн.','days')}</strong>
      <section>${styles.map(([id,n,ru,en])=>`<button type="button" data-look="${id}" aria-pressed="${id===choice}" ${best<n?'disabled':''}>
        <img width="112" height="112" src="lumi-${id}.webp" alt="">${t(ru,en)}
        <small>${best<n?t('Серия · ','Streak · ')+n+t(' дн.',' days'):choice===id?t('Выбран ✓','Selected ✓'):t('Выбрать','Choose')}</small></button>`).join('')}</section>`;
    document.body.append(panel);
    panel.onclose=()=>panel.remove();
    panel.onclick=e=>{
      if(e.target.closest('[data-dismiss]'))return panel.close();
      const id=e.target.closest('[data-look]')?.dataset.look;
      if(!styles.some(([style,n])=>style===id&&best>=n))return;
      save({...state(),choice:id});panel.close();
      if(document.getElementById('home').classList.contains('active')){
        E.study.home();
        document.querySelector('[data-looks]')?.focus({preventScroll:true});
      }
    };
    panel.showModal();
  }
  function celebrate(container,receipt,stage,finished){
    const title=container.querySelector('.edu-lesson-card > h2');
    if(!title||!receipt.passed)return;
    const xp=Number(receipt.xp_awarded);
    const reward=!receipt.replayed&&Number.isFinite(xp)&&xp>0?'+'+xp+' XP':'';
    const name=stage.stageId==='challenge'?t('Тема пройдена!','Topic complete!'):
      stage.stageId==='practice'?t('Тренировка пройдена!','Practice complete!'):t('Разбор пройден!','Lesson complete!');
    if(finished){title.textContent=reward;title.hidden=!reward;return;}
    title.className='coach-win';
    title.innerHTML=avatar('win')+'<span>'+name+(reward?'<small>'+reward+'</small>':'')+'</span>';
    const milestone=styles.find(([,n])=>n>0&&n===receipt.current_streak);
    if(milestone&&reward){
      const token=document.createElement('button');
      token.type='button';token.className='outfit-prize';token.dataset.noTranslate='';
      token.textContent=t('Серия · ','Streak · ')+milestone[1]+t(' дн. · Примерить «',' days · Try “')+t(milestone[2],milestone[3])+t('»','”');
      token.onclick=wardrobe;
      title.after(token);
    }
    if(reward&&motion())requestAnimationFrame(()=>E.lumi?.burst(title.querySelector('img')));
  }
  E.motion={avatar,record,rewards,wardrobe,celebrate};
})();
