// Staff dashboard. The server verifies Telegram and the role on every call.
(function(){
  'use strict';
  const by=id=>document.getElementById(id);
  const panel=by('dashSupport'),list=by('supportList'),thread=by('supportThread'),details=by('supportDetails');
  const form=by('supportReply'),input=by('supportText'),confirmBox=by('supportConfirm');
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru,esc=escapeHTML;
  const time=value=>new Date(value).toLocaleString(eduInterfaceLanguage,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  const date=value=>new Date(value).toLocaleDateString(eduInterfaceLanguage,{day:'numeric',month:'short',year:'numeric'});
  const visible=()=>!panel.hidden&&!by('eduAdminPanel').hidden&&by('eduAdminPanel').classList.contains('active')&&['owner','admin'].includes(publicStudentRole);
  const stage=key=>({
    all:t('Все','All'),new:t('Новые','New'),working:t('В работе','In progress'),closed:t('Решённые','Resolved')
  })[key];
  const badge=key=>`<span class="support-badge" data-stage="${esc(key)}">${esc(key==='new'?t('Новая','New'):key==='closed'?t('Решена','Resolved'):stage(key))}</span>`;
  const name=row=>esc(row.display_name||t('Ученик EDU','EDU student'));
  const id=row=>'№ '+esc(row.id.slice(0,8));
  let filter='all',offset=0,version=0,active=null,busy=false;
  const drafts=new Map();

  function notice(text='',retry=false){
    by('supportStatus').textContent=text;
    by('supportRetry').hidden=!retry;
  }
  function controls(){
    const stale=!by('supportRetry').hidden;
    input.disabled=busy;
    for(const node of panel.querySelectorAll('button:not(#supportSend)'))node.disabled=busy;
    by('supportSend').disabled=busy||stale||!input.value.trim()||!confirmBox.hidden;
    by('supportClose').disabled=busy||stale||!confirmBox.hidden;
    const take=details.querySelector('[data-support=take]');
    if(take)take.disabled=busy||stale;
    panel.setAttribute('aria-busy',String(busy));
  }
  async function request(op,params={}){
    if(!tg?.initData||!supabaseClient)throw Error('session');
    const {data,error}=await supabaseClient.functions.invoke('telegram-payment',{
      body:{action:'support_inbox',op,initData:tg.initData,...params}
    });
    if(error?.context?.status===403)throw Error('forbidden');
    if(error?.context?.status===401)throw Error('session');
    if(error||!data?.success)throw Error(data?.code||'unavailable');
    return data;
  }
  function renderList({counts,tickets}){
    const labels=['all','new','working','closed'];
    const back=offset>0,more=offset+tickets.length<counts[filter];
    list.innerHTML=`<h2>${t('Обращения по оплате','Payment support')}</h2>
      <div class="support-filters">${labels.map(key=>`<button data-queue="${key}" aria-pressed="${filter===key}">
        <b>${Number(counts[key])}</b>${stage(key)}</button>`).join('')}</div>
      ${tickets.map(row=>`<button class="support-row" data-ticket="${esc(row.id)}">
        <span class="dash-line"><strong>${name(row)}</strong>${badge(row.stage)}</span>
        <span class="support-preview">${row.sender_role==='admin'?t('Поддержка · ','Support · '):''}${esc(row.preview||t('Ожидаем описание проблемы','Waiting for details'))}</span>
        <small class="dash-line"><span>${id(row)}</span><time>${time(row.updated_at)}</time></small>
      </button>`).join('')||`<p class="notice">${t('Здесь пока нет обращений.','No tickets here yet.')}</p>`}
      <div class="support-actions">
        ${back?`<button class="secondary" data-shift="-25">${t('← Назад','← Previous')}</button>`:''}
        ${more?`<button class="secondary" data-shift="25">${t('Далее →','Next →')}</button>`:''}
      </div>`;
    list.hidden=false;thread.hidden=true;
  }
  function plan(key){
    if(['month','month_v2','month_v3'].includes(key))return t('30 дней','30 days');
    if(['week','week_v2','week_v3'].includes(key))return t('7 дней','7 days');
    if(['year','year_v2'].includes(key))return t('365 дней','365 days');
    return ({trial:t('Пробный доступ','Trial'),gift_week:t('Подарок · 7 дней','Gift · 7 days'),
      reward:t('Награда','Reward'),test_2m:t('Тест','Test')})[key]||'Premium';
  }
  function billing(row){
    const s=row.subscription;
    const label=row.owner?t('Доступ владельца','Owner access'):s?.active?'Premium · '+plan(s.plan):t('Бесплатный доступ','Free access');
    const desc=s?plan(s.plan)+' · '+(s.active?t('до ','until '):t('завершён ','expired '))+date(s.expires_at)
      +(s.active?(s.auto_renew?t(' · автопродление включено',' · auto-renewal on'):t(' · без автопродления',' · no auto-renewal')):'')
      :t('Платной подписки нет','No paid subscription');
    return `<details id="supportBilling">
      <summary><span>${label}</span><b>${t('Платежи','Payments')}</b></summary>
      <p class="muted">${desc}</p>
      <small>${row.payments.length?t('Последние платежи · до 10 операций','Up to 10 latest payments'):t('Платежей пока нет','No payments yet')}</small>
      ${row.payments.map(p=>`<div class="support-payment"><time>${date(p.paid_at)}</time><span>${plan(p.plan)}</span><strong>${Number(p.amount)} ${p.currency==='XTR'?'★':esc(p.currency)}</strong></div>`).join('')}
    </details>`;
  }
  function bubbles(messages){
    return messages.map(m=>`<article class="support-message ${m.sender_role==='admin'?'outgoing':''}">
      <small>${m.sender_role==='admin'?t('Поддержка','Support'):t('Ученик','Student')} · ${time(m.created_at)}</small>
      <p dir="auto">${esc(m.message)}</p></article>`).join('');
  }
  function renderThread(row,older=false){
    const same=active?.id===row.id,box=by('supportMessages');
    const expanded=same&&by('supportBilling')?.open;
    const position=box?box.scrollHeight-box.scrollTop:0;
    if(older)row={...active,messages:[...row.messages,...active.messages],has_older:row.has_older};
    active=row;
    list.hidden=true;thread.hidden=false;
    details.innerHTML=`<div class="dash-line">
      <button type="button" class="back" data-support="back">← ${t('Обращения','Tickets')}</button>${badge(row.stage)}
      </div>
      <div class="dash-line support-person">
       <div><strong>${name(row)}</strong><small>${id(row)}${row.public_id?' · ID '+esc(String(row.public_id).padStart(6,'0')):''}</small></div>
       ${row.stage==='new'?`<button type="button" class="secondary" data-support="take">${t('Взять в работу','Take ticket')}</button>`:''}
      </div>
      ${billing(row)}
      <div id="supportMessages" role="log" tabindex="0" aria-label="${t('Переписка','Conversation')}">
       ${row.has_older?`<button class="ghost" data-support="older">${t('Ранние сообщения','Earlier messages')}</button>`:''}
       ${bubbles(row.messages)||`<p class="muted">${t('Ученик пока не описал проблему.','Waiting for a description.')}</p>`}
      </div>`;
    by('supportBilling').open=expanded;
    const log=by('supportMessages');
    log.scrollTop=older?log.scrollHeight-position:log.scrollHeight;
    form.hidden=row.stage==='closed';
    confirmBox.hidden=true;
    input.value=drafts.get(row.id)||'';
  }

  async function run(op,params={}){
    if(!visible()||busy)return;
    const token=++version;
    busy=true;controls();
    notice(op==='reply'?t('Отправляем…','Sending…'):t('Загрузка…','Loading…'));
    let warning='';
    try{
      if(['take','reply','close'].includes(op)){
        const result=await request(op,{ticket:active.id,version:active.updated_at,...params});
        if(token!==version||!visible())return;
        if(op!=='take'){drafts.delete(active.id);input.value='';}
        warning=result.warning==='close_notice_failed'?t('Заявка закрыта. Telegram не доставил уведомление.','Resolved. Telegram could not deliver the notice.'):
          result.warning==='history_failed'?t('Ответ отправлен, но не сохранён в истории.','Reply sent but not saved in history.'):
          op==='reply'?t('Ответ отправлен в Telegram.','Reply sent via Telegram.'):
          op==='close'?t('Заявка закрыта. Ученик уведомлён.','Resolved. The student was notified.'):t('Заявка в работе.','Ticket in progress.');
        params={ticket:active.id};
      }
      const data=op==='list'?await request('list',{filter,offset}):await request('detail',params);
      if(token!==version||!visible())return;
      if(op==='list'){
        active=null;details.replaceChildren();form.hidden=true;input.value='';
        renderList(data);
      }else if(op!=='detail'||params.before||active?.id!==data.ticket.id||active.updated_at!==data.ticket.updated_at){
        renderThread(data.ticket,Boolean(params.before));
      }else{
        // Keep the reading position and previously loaded messages on refresh.
        const payments=by('supportBilling'),expanded=payments.open;
        payments.outerHTML=billing(data.ticket);
        by('supportBilling').open=expanded;
      }
      by('dashUpdated').textContent=new Date().toLocaleTimeString(eduInterfaceLanguage,{hour:'2-digit',minute:'2-digit'});
      notice(warning);
    }catch(error){
      if(token!==version||!visible())return;
      const code=error.message;
      if(code==='session'||code==='forbidden'){
        clear();
        notice(t('Открой приложение заново с аккаунта администратора.','Reopen the app with a staff account.'));
        return;
      }
      if(op==='detail'&&!active&&params.ticket){
        thread.hidden=true;list.hidden=false;
      }
      const reason=code==='changed'?t('Заявка изменилась. Обнови переписку перед ответом или закрытием.','The ticket changed. Refresh before replying or closing.'):
        code==='delivery_failed'?t('Telegram не подтвердил отправку. Черновик сохранён. Обнови переписку.','Telegram did not confirm delivery. Your draft is saved. Refresh the thread.'):
        t('Не удалось получить подтверждение. Обнови данные.','Could not confirm. Refresh the data.');
      notice([warning,reason].filter(Boolean).join(' '),true);
      if(active){form.hidden=active.stage==='closed'||(op==='close'&&!!warning);confirmBox.hidden=true;}
    }finally{
      if(token===version){busy=false;controls();}
    }
  }

  list.onclick=e=>{
    const button=e.target.closest('button');
    if(!button||busy)return;
    const {queue,shift,ticket}=button.dataset;
    if(ticket){run('detail',{ticket});window.scrollTo({top:0,behavior:'instant'});return;}
    if(queue){filter=queue;offset=0;}
    if(shift)offset=Math.max(0,offset+Number(shift));
    run('list');
  };
  details.onclick=e=>{
    const action=e.target.closest('[data-support]')?.dataset.support;
    if(action==='back'){run('list');window.scrollTo({top:0,behavior:'instant'});}
    if(action==='take')run('take');
    if(action==='older')run('detail',{ticket:active.id,before:String(active.messages[0].id)});
  };
  input.oninput=()=>{
    if(active)drafts.set(active.id,input.value);
    controls();
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(active&&input.value.trim()&&!by('supportSend').disabled)run('reply',{message:input.value.trim()});
  };
  by('supportClose').onclick=()=>{
    confirmBox.querySelector('p').textContent=input.value.trim()?
      t('Закрыть без отправки черновика? Ученик получит уведомление о закрытии.','Close without sending the draft? The student will be notified.'):
      t('Закрыть заявку и уведомить ученика в Telegram?','Close this ticket and notify the student in Telegram?');
    confirmBox.hidden=false;controls();by('supportKeep').focus();
  };
  by('supportKeep').onclick=()=>{confirmBox.hidden=true;controls();};
  by('supportResolve').onclick=()=>run('close');
  function refresh(){
    if(!visible()||busy||!confirmBox.hidden||document.activeElement===input)return;
    return active?run('detail',{ticket:active.id}):run('list');
  }
  by('supportRetry').onclick=()=>refresh();
  function hide(){
    version++;busy=false;active=null;input.value='';
    list.replaceChildren();details.replaceChildren();thread.hidden=form.hidden=confirmBox.hidden=true;
    notice();controls();
  }
  function clear(){
    hide();drafts.clear();filter='all';offset=0;
  }
  function open(){
    by('supportRetry').textContent=t('Обновить','Refresh');
    by('supportClose').textContent=t('Закрыть заявку','Close ticket');
    by('supportSend').textContent=t('Ответить','Reply');
    by('supportKeep').textContent=t('Оставить','Keep open');
    by('supportResolve').textContent=t('Закрыть','Close');
    input.placeholder=t('Ответ ученику в Telegram','Reply to student via Telegram');
    input.setAttribute('aria-label',input.placeholder);
    refresh();
  }
  window.EDU.support={open,hide,clear,refresh};
})();
