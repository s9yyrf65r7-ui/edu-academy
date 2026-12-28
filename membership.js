// UI only. Payments, access and earned awards are confirmed by the server.
(function(){
  'use strict';
  const E=window.EDU,by=id=>document.getElementById(id);
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  let left=null,after=null,gate=0;
  function badge(){
    const node=by('aiPreview');
    node.hidden=eduPremiumAccessActive||left===null;
    node.textContent=left?t('Бесплатные сообщения','Free messages')+' · '+left+' / 3  ·  Premium →':
      t('Сообщения закончились · Продолжить с Premium →','Out of messages · Continue with Premium →');
    node.onclick=()=>offer('ai');
  }
  async function check(page){
    const id=++gate,origin=document.querySelector('.page.active')?.id;
    const paid=await checkPremiumStatus();
    if(page==='ai'&&!paid){
      try{left=(await eduLearningSync('preview_status')).remaining;}catch{left=null;}
    }
    if(id!==gate||origin!==document.querySelector('.page.active')?.id)return;
    if(paid||page==='ai'&&left>0){showPage(page,true);return;}
    offer(page);
  }
  function consume(){
    if(!eduPremiumAccessActive&&left>0)left--;
    badge();
  }
  function offer(destination){
    after=destination||document.querySelector('.page.active')?.id||'home';
    showPage('premium');
  }
  function opened(page,previous){
    gate++;
    if(page==='ai')badge();
    if(page==='friends')rewards();
    if(previous==='premium'&&page!=='premium')after=null;
    if(page==='premium'){
      if(!after&&previous==='languageLesson')after=previous;
      const call=by('premiumReturn');
      call.hidden=!after;
      call.textContent=after?t('После активации вернём тебя к занятию.','After activation you’ll return to your activity.'):'';
    }
  }
  function resume(){
    if(!eduPremiumAccessActive||!after||!by('premium').classList.contains('active'))return;
    const next=after;after=null;left=null;badge();
    if(typeof next==='function')next();else showPage(next);
  }
  function canSend(){
    if(eduPremiumAccessActive||left===null||left>0)return true;
    offer('ai');return false;
  }
  function lifeOffer(){
    const c=E.openLesson,lang=c?.language||E.study.activeLanguage()?.id;
    const label=lang&&getLanguage(lang)?.name;
    const title=c&&by('languageLesson').classList.contains('active')?
      t('Вернуться к теме ','Resume topic ')+Number(c.lesson.unit):t('Продолжить сейчас','Continue now');
    return title+(label&&eduInterfaceLanguage!=='en'?' · '+label:'')+' →';
  }
  async function rewards(redeem=false){
    const area=by('rewardInfo'),podium=by('podium'),button=by('redeemDays');
    if(redeem)button.disabled=true;
    try{
      const data=await eduLearningSync(redeem?'redeem':'rewards');
      area.textContent=t('Пришли','Joined')+' · '+Number(data.invited||0)+'　'+t('Зачтено','Qualified')+' · '+Number(data.earned||0);
      button.hidden=!(data.pending>0);
      button.textContent=t('Активировать дни Premium','Activate Premium days')+' · '+Number(data.pending||0);
      if(data.gifts)area.textContent+=' · '+t('Подарков','Gifts')+' '+Number(data.gifts);
      if(data.days>0){
        area.textContent=t('Начислено дней Premium','Premium days added')+' · '+data.days;
        await checkPremiumStatus();
      }
      podium.hidden=!data.place;
      podium.textContent=t('Прошлая неделя · место ','Last week · rank ')+data.place+(data.prize?' · +'+data.prize+t(' XP в магазин',' shop XP'):'');
      if(data.prize)eduStoreState=null;
    }catch(error){area.textContent=error.message||t('Не удалось проверить бонусы.','Unable to check rewards.');}
    finally{button.disabled=false;}
  }
  by('redeemDays').onclick=()=>rewards(true);
  by('inviteFriend').onclick=async e=>{
    const button=e.currentTarget,output=by('inviteResult');
    button.disabled=true;output.hidden=false;
    try{
      const {url}=await eduLearningSync('invite_link');
      if(!/^https:\/\/t\.me\/\w+\?start=ref_\d+$/.test(url))throw Error();
      const field=document.createElement('input');field.value=url;field.readOnly=true;
      field.setAttribute('aria-label',t('Ссылка для друга','Invitation link'));
      field.onclick=()=>field.select();
      output.replaceChildren(field);
      const note=document.createElement('span');
      output.append(note);
      try{await navigator.clipboard.writeText(url);note.textContent=t('Ссылка скопирована','Copied');}
      catch{field.select();note.textContent=t('Скопируй ссылку для друга','Copy the link for your friend');}
    }catch{output.textContent=t('Не удалось получить ссылку. Попробуй ещё раз.','Unable to load your link. Try again.');}
    finally{button.disabled=false;}
  };
  async function gift(recipient,name,publicId,button){
    if(!tg?.openInvoice||!tg.initData||!recipient||button.disabled)return;
    if(!window.confirm(t('Подарить 7 дней Premium за 99 ★ пользователю ','Gift 7 days of Premium for 99 ★ to ')+name+' (ID '+publicId+')? '+t('Разовая покупка. Друг активирует дни в разделе «Друзья».','One-time purchase. They can activate it under Friends.')))return;
    const note=by('giftStatus');
    button.disabled=true;
    try{
      const {data,error}=await supabaseClient.functions.invoke('telegram-payment',{body:{
        action:'create_invoice',initData:tg.initData,plan:'gift_week',recipientPublicId:recipient
      }});
      if(error||!data?.invoice_link)throw Error(data?.error||t('Не удалось создать счёт.','Could not create an invoice.'));
      tg.openInvoice(data.invoice_link,status=>{
        note.textContent=status==='paid'?t('Оплата получена. После подтверждения друг сможет активировать подарок в разделе «Друзья».','Paid. Once confirmed, they can redeem the gift under Friends.'):
          status==='pending'?t('Telegram проверяет платёж. Не оплачивай повторно.','Payment pending. Do not pay again.'):
          t('Покупка не завершена.','Purchase was not completed.');
        button.disabled=['paid','pending'].includes(status);
      });
    }catch(err){note.textContent=err.message;button.disabled=false;}
  }
  let version=0;
  async function finance(period,inputs){
    const section=by('finance');
    section.hidden=publicStudentRole!=='owner';
    if(section.hidden)return;
    const id=++version;
    const dt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
    period=period||dt.slice(0,7);
    if(!period.match(/^20\d\d-(0[1-9]|1[0-2])$/))return;
    if(!inputs)section.textContent=t('Загружаем месяц…','Loading month…');
    const old=section.querySelector('form');
    if(inputs&&old)old.querySelector('button').disabled=true;
    try{
      const data=await eduLearningSync(inputs?'save_costs':'finance',{period,inputs});
      if(id!==version||publicStudentRole!=='owner'||data.month!==period)return;
      const costs=data.costs,stars=Number(data.stars||0);
      const money=n=>n.toLocaleString('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:2});
      const income=costs?stars*Number(costs.per_star):0;
      const expense=costs?Number(costs.ai)+Number(costs.ads)+Number(costs.other):0;
      section.innerHTML=`<div class="cash-top"><h2>${t('Финансы','Finances')}</h2><input aria-label="${t('Месяц','Month')}" type="month" min="2000-01" value="${period}"></div>
        <p>${t('Календарный месяц · Москва','Calendar month · Moscow')}</p>
        <div class="cash-summary"><span>${t('Поступило','Sales')}<b>${stars.toLocaleString('ru-RU')} ★</b></span>
          <span>${t('Доход','Revenue')}<b>${costs?money(income):'—'}</b></span>
          <span>${t('Расходы','Expenses')}<b>${costs?money(expense):'—'}</b></span>
          <span>${t('Оценка прибыли','Est. profit')}<b>${costs?money(income-expense):'—'}</b></span></div>
        <p>${t('Укажи чистую стоимость одной звезды после комиссий и расходы по счетам. Прибыль равна доходу за вычетом указанных расходов.','Enter your net payout per Star and invoiced costs. Estimated profit deducts these costs from revenue.')}</p>
        <form>${[['per_star',t('За 1 ★, ₽','Per ★, ₽')],['ai',t('Расходы на ИИ, ₽','AI costs, ₽')],['ads',t('Реклама, ₽','Advertising, ₽')],['other',t('Прочие расходы, ₽','Other costs, ₽')]].map(([key,title])=>
          `<label>${title}<input type="number" inputmode="decimal" required name="${key}" ${key==='per_star'?'step="0.00001" min="0.00001" max="100000"':'step="0.01" min="0" max="100000000"'} value="${costs?Number(costs[key]):''}"></label>`).join('')}
          <button type="submit" class="secondary">${t('Сохранить за месяц','Save month')}</button></form>
        <div role="status">${inputs?t('Расходы сохранены','Expenses saved'):''}</div>`;
      section.querySelector('[type=month]').onchange=e=>finance(e.target.value);
      section.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        finance(period,Object.fromEntries([...new FormData(e.target)].map(([key,value])=>[key,Number(value)])));
      };
    }catch{
      if(id!==version)return;
      if(old)old.querySelector('button').disabled=false;
      const note=section.querySelector('[role=status]')||section;
      note.textContent=t('Не удалось обновить финансы.','Could not update finances.');
      const retry=document.createElement('button');retry.className='secondary';retry.textContent=t('Повторить','Try again');retry.onclick=()=>finance(period,inputs);
      note.append(retry);
    }
  }
  function clearFinance(){
    version++;
    by('finance').replaceChildren();by('finance').hidden=true;
  }
  E.membership={badge,clearFinance,check,offer,consume,resume,opened,canSend,lifeOffer,finance,gift,rewards};
})();
