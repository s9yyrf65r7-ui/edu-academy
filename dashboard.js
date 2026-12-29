// Staff-only views. The learning-sync endpoints independently verify Telegram and the staff role.
(function(){
  'use strict';
  const byId=id=>document.getElementById(id);
  const page=byId('eduAdminPanel');
  const staff=()=>['owner','admin'].includes(publicStudentRole);
  const visible=()=>staff()&&!page.hidden&&page.classList.contains('active');
  const en=()=>eduInterfaceLanguage==='en';
  const t=(ru,eng)=>en()?eng:ru;
  const locale=()=>t('ru-RU','en-US');
  const esc=escapeHTML;
  const number=value=>Number.isFinite(Number(value))?Number(value):0;
  const fmt=value=>number(value).toLocaleString(locale(),{maximumFractionDigits:1});
  const short=value=>number(value).toLocaleString(locale(),{notation:'compact',maximumFractionDigits:1});
  const date=d=>new Date(d+'T12:00:00').toLocaleDateString(locale(),{day:'numeric',month:'short'});
  const time=d=>d&&Number.isFinite(Date.parse(d))?new Date(d).toLocaleString(locale(),{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
  function duration(seconds){
    const s=number(seconds),h=Math.floor(s/3600),m=Math.floor(s/60)%60;
    if(h>=24)return Math.floor(h/24)+t(' д ','d ')+(h%24)+t(' ч','h');
    if(h)return h+t(' ч ','h ')+m+t(' мин','m');
    return m?m+t(' мин','m'):s+t(' сек','s');
  }
  Object.assign(EDU_I18N.en,{
    'Поддержка':'Support',
    'Аналитика академии':'Academy analytics','Аналитика':'Analytics','в сети':'online','Обновить аналитику':'Refresh analytics',
    'Раздел аналитики':'Analytics section','Обзор':'Overview','Рост':'Growth','Ученики':'Students','Ещё':'More','Период':'Period','90 дней':'90 days',
    'Показатель графика':'Chart metric','Выбери день на графике':'Select a day','Предыдущий день':'Previous day','Следующий день':'Next day',
    'Статистика по дням':'Daily breakdown','Вся академия':'Academy totals','Поиск учеников':'Find students','Имя или ID':'Name or ID',
    'Отбор учеников':'Student filters','В сети':'Online','Без занятий':'No lessons','Показать ещё':'Show more','Результаты рекламы':'Campaign performance',
    'Первая рекламная ссылка ученика. Зачёты и покупки, включая подарки, учитываются с даты перехода.':'First campaign link per student. Completed stages and purchases, including gifts, count from that visit.',
    'Рассылка всем пользователям':'Message all users','Текст объявления':'Announcement text',
    'Сообщение получат пользователи, которые запускали бота и доступны в Telegram.':'This reaches users who started the bot and can receive Telegram messages.',
    'Начать рассылку':'Start broadcast','Продолжить рассылку':'Resume broadcast','Рассылки ещё не запускались.':'No broadcast started yet.'
  });
  const metrics={
    visits:['Визиты','Visits','#c3b4ff','M2 12h5l4-9 4 18 3-9h4'],
    registrations:['Регистрации','Sign-ups','#80e2c6','M14 20v-1a6 6 0 0 0-12 0v1M8 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8m11 5v8m-4-4h8'],
    payments:['Оплаты','Payments','#91caff','M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3ZM2 10h20M6 15h3'],
    stars:['Stars','Stars','#ffd18c','M12 2l3 6.5 7 .9-5.2 5 1.4 7-6.2-3.5-6.2 3.5 1.4-7-5.2-5 7-.9Z']
  };
  const title=key=>metrics[key][en()?1:0];
  const orderLabels={recent:['По входу','Last visit'],xp:['По XP','XP'],time:['По времени','Time'],visits:['По визитам','Visits'],rating:['По рейтингу','Rank'],lessons:['По занятиям','Lessons']};
  const sortFields={xp:'xp',time:'total_seconds',visits:'visits',lessons:'lessons_completed'};
  let period=7,metric='visits',selected=null,days=[],users=[],filter='all',limit=20;
  let generation=0,timer,loading=false;
  const select=(group,current)=>byId(group).querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===current)));
  const pairs=items=>items.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('');
  const sum=key=>days.reduce((a,d)=>a+number(d[key]),0);
  function showDay(i){
    const day=days[i];
    if(!day)return;
    selected=i===days.length-1?null:day.date;
    const cursor=byId('dashCursor');
    cursor.value=i;
    const text=date(day.date)+' · '+fmt(day[metric])+(metric==='stars'?' ★':'');
    byId('dashDay').textContent=text;
    cursor.setAttribute('aria-valuetext',text);
    byId('dashPrev').disabled=i===0;
    byId('dashNext').disabled=i===days.length-1;
    const marker=byId('dashMarker');
    marker.style.left=(days.length>1?i/(days.length-1)*100:50)+'%';
    marker.style.top=(100-100*number(day[metric])/number(cursor.dataset.scale))+'%';
    byId('dashDayDetails').innerHTML=pairs([
      [title('visits'),fmt(day.visits)],[t('Посетители','Visitors'),fmt(day.visitors)],
      [title('registrations'),fmt(day.registrations)],[title('payments'),fmt(day.payments)],
      [t('Покупатели','Buyers'),fmt(day.buyers)],['Stars',fmt(day.stars)]
    ]);
  }
  function chart(){
    if(!days.length)return;
    const last=days.length-1;
    const peak=Math.max(1,...days.map(d=>number(d[metric])));
    const step=2*10**Math.max(0,Math.floor(Math.log10(peak/2)));
    const top=Math.ceil(peak/step)*step;
    const points=days.map((day,i)=>[last?600*i/last:300,160-160*number(day[metric])/top]);
    const line=points.map(point=>point.join(',')).join(' ');
    const cursor=byId('dashCursor');
    cursor.max=last;
    cursor.dataset.scale=top;
    cursor.setAttribute('aria-label',title(metric)+t(' по дням',' by day'));
    byId('dashMetricLabel').textContent=title(metric);
    byId('dashRange').textContent=date(days[0].date)+' – '+date(days[last].date);
    byId('dashSeries').style.setProperty('--ink',metrics[metric][2]);
    byId('dashAxis').innerHTML=[top,top/2,0].map(n=>'<span>'+short(n)+'</span>').join('');
    byId('dashGraph').innerHTML=`
      <defs><linearGradient id="dashFade" x1="0" x2="0" y1="0" y2="1">
       <stop stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity=".015"/>
      </linearGradient></defs>
      <path d="M0 0H600 M0 80H600 M0 160H600" fill="none" stroke="#ffffff25" stroke-dasharray="5 6" vector-effect="non-scaling-stroke"/>
      <polygon points="0,160 ${line} 600,160" fill="url(#dashFade)"/>
      <polyline points="${line}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
    byId('dashDates').innerHTML=[...new Set([0,Math.floor(last/2),last])].map(i=>'<span>'+date(days[i].date)+'</span>').join('');
    const idx=days.findIndex(day=>day.date===selected);
    showDay(idx<0?last:idx);
  }
  function launchStats(data){
    const box=byId('dashLaunch');
    const alerts=byId('dashWarnings');
    const opened=box.querySelector('details')?.open;
    alerts.replaceChildren();
    if(!data?.today||!data?.health){
      box.replaceChildren();
      if(data===null)alerts.textContent=t('Сводка за сегодня временно недоступна.','Today’s summary is unavailable.');
      return;
    }
    const a=data.today,h=data.health;
    const warn=message=>{
      const line=document.createElement('p');
      line.textContent=message;
      alerts.append(line);
    };
    if(!h.copy_ok)warn(t('Проверь резервную копию. Нет свежего снимка.','Check backups. No recent snapshot.'));
    if(h.bursts>0)warn(t('Частые запросы за 15 минут. Аккаунтов с превышением лимита','Accounts over a request limit in the past 15 minutes')+' · '+fmt(h.bursts));
    if(h.used>=h.cap*.8)warn(h.used>=h.cap?t('Дневной лимит EDU AI исчерпан.','EDU AI has reached today’s limit.'):t('Использовано более 80% дневного лимита EDU AI.','EDU AI has used at least 80% of today’s budget.'));
    if(h.refused)warn(t('Отклонено запросов из-за общего лимита ИИ','Requests blocked by the shared AI limit')+' · '+fmt(h.refused));
    const metric=(label,v)=>'<div><strong>'+fmt(v)+'</strong><span>'+label+'</span></div>';
    const rate=a.new?fmt(100*a.buyers/a.new)+'%':'—';
    const line=(key,val)=>'<div class="dash-line"><span>'+key+'</span><strong>'+val+'</strong></div>';
    box.innerHTML='<header class="dash-line"><strong>'+t('Сегодня','Today')+'</strong><small>'+date(a.date)+t(' · МСК',' · MSK')+'</small></header>'+
      '<div class="launch-kpis">'+metric(t('Новые','New'),a.new)+metric(t('Сдали этап','One stage'),a.stage)+metric(t('Купили','Buyers'),a.buyers)+'</div>'+
      '<details><summary>'+t('Покупки новичков','New student sales')+'<span>'+rate+' · '+fmt(a.stars)+' ★</span></summary>'+
      line(t('Новички по метке','New via tagged links'),fmt(a.tagged))+
      line(t('Завершили тему','Finished a topic'),fmt(a.topic))+
      '<small>'+t('Считаем учеников, впервые открывших приложение сегодня. Покупки включают подарки.','First app opens today. Purchases include gifts.')+'</small>'+
      line(t('Запустили бота','Bot starts'),fmt(a.bot))+
      line(t('Из них открыли приложение','Of these, opened the app'),fmt(a.opened))+
      '<small>'+t('Считаем первый записанный /start каждого ученика. Прямая ссылка может открыть приложение сразу.','Counts the first recorded /start per learner. A direct link can skip the bot.')+'</small>'+
      line(t('Резервная копия','Snapshot'),h.copy?esc(time(h.copy)):'—')+
      line(t('Лимит EDU AI','EDU AI budget'),fmt(h.used)+' / '+fmt(h.cap))+
      '<small>'+t('Расход за сутки по UTC. Текст — 1 единица, голосовой диалог — до 3.','Reserved since midnight UTC. Text uses 1 unit and a voice turn up to 3.')+'</small></details>';
    box.querySelector('details').open=!!opened;
  }
  function pausedStages(rows){
    if(!Array.isArray(rows))return '';
    const labels={learn:t('Разбор','Learn'),practice:t('Практика','Practice'),challenge:t('Проверка','Check')};
    const langs={en:t('Английский','English'),de:t('Немецкий','German'),es:t('Испанский','Spanish'),fr:t('Французский','French'),zh:t('Китайский','Chinese')};
    return '<section class="dash-learning"><h3>'+t('Где остановились','Last lesson activity')+'</h3><p>'+
      t('Последний этап за 30 дней у тех, кто не заходил больше суток. Ученики ещё могут вернуться.','Last attempted stage in 30 days for learners inactive for over 24 hours. They may return.')+'</p>'+
      (rows.length?rows.map(r=>'<div class="dash-line launch-stage"><div>'+esc(langs[r.language]||'')+' '+esc(r.level)+' · '+fmt(r.unit)+
        '<small>'+esc(r.title)+' · '+esc(labels[r.stage]||'')+'</small></div><b>'+fmt(r.students)+'</b></div>').join(''):t('Пока нет таких учеников.','No such learners yet.'))+'</section>';
  }
  function linkBuilder(){
    const node=byId('dashLink');
    if(node.childElementCount)return;
    const version=generation;
    node.innerHTML='<label for="dashCode">'+t('Метка канала','Channel tag')+'</label><div class="dash-line"><input id="dashCode" maxlength="48" autocomplete="off" placeholder="english_today">'+
      '<button class="secondary" type="button">'+t('Создать ссылку','Create link')+'</button></div><small role="status"></small><input readonly hidden aria-label="'+t('Рекламная ссылка','Campaign link')+'">';
    const code=node.querySelector('input'), output=node.querySelector('[readonly]'),button=node.querySelector('button'),note=node.querySelector('small');
    code.oninput=()=>{note.textContent='';output.hidden=true;output.value='';};
    output.onclick=()=>output.select();
    button.onclick=async()=>{
      if(!visible()||version!==generation)return;
      const tag=code.value.trim().toLowerCase();
      if(!/^[a-z0-9_-]{1,48}$/.test(tag)||/^ref_\d+$/.test(tag)){
        note.textContent=t('Используй латиницу, цифры, дефис или подчёркивание. Метки ref_ с номером заняты.','Use letters a–z, digits, hyphens or underscores. Numbered ref_ tags are reserved.');return;
      }
      button.disabled=code.disabled=true;
      try{
        const data=await eduLearningSync('invite_link');
        if(!visible()||version!==generation)return;
        if(!/^https:\/\/t\.me\/\w+\?start=ref_\d+$/.test(data.url))throw Error();
        output.value=data.url.split('?')[0]+'?start='+tag;
        output.hidden=false;
        try{
          await navigator.clipboard.writeText(output.value);
          note.textContent=t('Ссылка скопирована','Copied');
        }catch{
          note.textContent=t('Нажми на ссылку и скопируй её.','Select the link and copy it.');
          output.select();
        }
      }catch{note.textContent=t('Не удалось получить ссылку. Повтори попытку.','Link unavailable. Try again.');}
      finally{button.disabled=code.disabled=false;}
    };
  }
  function overview(){
    const data=cache.admin_daily_stats;
    if(!data)return;
    launchStats(data.launch);
    days=data.days.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(-period);
    byId('dashSeries').hidden=!days.length;
    if(!days.length){
      byId('dashDailyStatus').textContent=t('За этот период данных пока нет.','No data for this period yet.');
      return;
    }
    const grid=byId('dashMetrics');
    if(!grid.childElementCount){
      for(const [key,[,,color,path]] of Object.entries(metrics)){
        const button=document.createElement('button');
        button.dataset.metric=key;
        button.style.setProperty('--tone',color);
        button.innerHTML=`<span><svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${title(key)}</span><strong></strong>`;
        button.onclick=()=>{metric=key;select('dashMetrics',button);chart();};
        grid.append(button);
      }
    }
    for(const button of grid.children){
      const key=button.dataset.metric,value=sum(key);
      button.setAttribute('aria-pressed',String(key===metric));
      button.querySelector('strong').textContent=fmt(value);
    }
    chart();
    byId('dashZone').textContent=t('Часовой пояс · ','Time zone · ')+data.timezone;
    byId('dashDailyRows').innerHTML=`<table><thead><tr><th>${t('Дата','Date')}</th><th>${t('Визиты','Visits')}</th><th>${t('Новые','New')}</th><th>${t('Оплаты','Paid')}</th><th>★</th></tr></thead><tbody>`+
      days.slice().reverse().map(d=>`<tr><th scope="row">${date(d.date)}</th>${Object.keys(metrics).map(k=>'<td>'+fmt(d[k])+'</td>').join('')}</tr>`).join('')+'</tbody></table>';
  }
  function insights(){
    const box=byId('dashGrowth');
    const data=cache.admin_daily_stats?.insights;
    if(!data){
      box.textContent=cache.admin_daily_stats===null?t('Не удалось получить данные. Нажми «Обновить».','Could not load data. Tap Refresh.'):
        cache.admin_daily_stats?t('Нет данных для отчёта.','No report available yet.'):t('Загрузка…','Loading…');
      return;
    }
    const percent=(n,d)=>number(d)?fmt(100*number(n)/number(d))+'%':'—';
    const bar=(label,n,d,detail='')=>`<div class="growth-row">
      <div class="dash-line"><span>${label}</span><b>${percent(n,d)}</b></div>
      <progress value="${number(n)}" max="${Math.max(1,number(d))}"></progress>
      <small>${number(d)?fmt(n)+' '+t('из','of')+' '+fmt(d):t('Срок ещё не прошёл','Waiting for full observation window')}${detail}</small>
    </div>`;
    const card=(title,desc,inner)=>`<section class="dash-learning"><h3>${title}</h3><p>${desc}</p>${inner}</section>`;
    const stages=en()?['Registered','Learn','Practice','Passed a topic','Passed two topics']:
      ['Регистрация','Разбор','Тренировка','Зачёт темы','Зачёт двух тем'];
    const f=data.first_week;
    const conv=data.conversion;
    const seconds=n=>(number(n)/1000).toLocaleString(locale(),{maximumFractionDigits:2})+t(' с',' s');
    const turn=window.EDU.tutor?.lastVoiceTiming;
    const blank=t('Замеры начнутся с обновления.','Measurement starts with this update.');
    box.innerHTML=`<h2>${t('Путь ученика','Learner journey')}</h2>
      <p>${t('Регистрации за 90 дней. Без владельца и администраторов.','Sign-ups in the past 90 days. Staff excluded.')}</p>`+
      pausedStages(cache.admin_daily_stats.launch?.paused)+
      card(t('Первая неделя','First week'),t('Сколько учеников прошли каждый этап за первые 7 суток. Учитываем только полные недели.','Learners who passed each step in their first 7 days. Only full weeks count.'),
        stages.map((s,i)=>bar(s,f[i],f[0],i&&f[i-1]>f[i]?' · '+t('не дошли ','lost ')+fmt(f[i-1]-f[i]):'')).join(''))+
      card(t('Возвращаемость','Retention'),t('Открыли приложение именно на указанный день после регистрации. Сегодняшний день не учитываем.','Opened the app on that exact day after sign-up. Today is excluded.'),
        data.retention.map(r=>bar(t('День ','Day ')+number(r.n),r.retained,r.eligible)).join(''))+
      card(t('Конверсия в Premium','Paid conversion'),t('Купили доступ хотя бы раз с момента регистрации. Без пробных и тестовых оплат.','Bought access at least once since signing up. Trials and test payments excluded.'),
        conv.joined?bar(t('Оплатили','Paid'),conv.paid,conv.joined):t('Нет регистраций','No sign-ups'))+
      `<h2>${t('После ограничения','After a limit')}</h2><p>${t('Первое зафиксированное ограничение за последние 90 дней. Считаем новые визиты и оплаты за полные 24 часа после него.','First observed limit within the last 90 days. New visits and purchases in the following 24 hours, once complete.')}</p>`+
      ['hearts','daily'].map(k=>{
        const row=data.limits[k];
        return card(k==='hearts'?t('Закончились жизни','Out of lives'):t('Прежний дневной лимит','Former daily lesson limit'),
          row?t('Столкнулись · ','Reached · ')+fmt(row.seen):blank,
          row?bar(t('Вернулись','Returned'),row.returned,row.eligible)+bar(t('Оплатили','Paid'),row.paid,row.eligible):'');
      }).join('')+
      card(t('Скорость EDU AI','EDU AI speed'),t('Медиана за 30 дней. По одному последнему успешному ответу каждого ученика в каждом режиме.','30-day median. Latest successful answer per learner in each mode.'),
        ['text','voice'].map(k=>{
          const x=data.latency[k];
          return `<div class="growth-row"><strong>${k==='text'?t('Текст','Text'):t('Голосовой запрос','Voice input')}</strong><p>${x?t('Замеров · ','Samples · ')+fmt(x.samples):blank}</p>`+
            (x?'<dl>'+pairs([[t('Начало ответа','First text'),seconds(x.first_ms)],[t('Весь текст','Complete text'),seconds(x.full_ms)]])+'</dl>':'')+'</div>';
        }).join(''))+
      (turn?card(t('Голосовой чат на этом устройстве','Voice chat on this device'),
        t('Последний ответ в этой сессии. Время от конца твоей фразы до каждого этапа.',
          'Latest turn in this session. Time from the end of your speech to each step.'),
        '<dl>'+pairs([[t('Отправка','Sent'),seconds(turn.pause)],[t('Первый текст','First text'),seconds(turn.text)],
          [t('Начало воспроизведения','Playback start'),seconds(turn.total)]])+'</dl>'):'');
  }
  function academy(){
    const daily=cache.admin_daily_stats,all=cache.admin_users;
    const totals=all?.totals;
    const stats=[];
    if(totals)stats.push([t('Аккаунты','Accounts'),fmt(totals.users)]);
    if(daily?.totals?.active_subscriptions!=null)stats.push([t('Premium с учётом пробного','Premium incl. trials'),fmt(daily.totals.active_subscriptions)]);
    if(totals)stats.push([t('Суммарное время','Total time'),duration(totals.total_seconds)],[t('Всего визитов','All visits'),fmt(totals.total_visits)]);
    const learners=users.filter(u=>number(u.lessons_completed)>0).length;
    const notice=all===null&&daily?'<p class="muted">'+t('Список учеников недоступен. Нажми «Обновить».','Student list unavailable. Tap Refresh.')+'</p>':'';
    byId('dashAcademy').innerHTML='<dl>'+pairs(stats)+'</dl>'+notice+(users.length?`
      <div class="dash-learning">
       <div class="dash-line"><strong>${t('Начали занятия','Started learning')}</strong><b>${fmt(100*learners/users.length)}%</b></div>
       <progress value="${learners}" max="${users.length}"></progress>
       <span>${fmt(learners)} ${t('из','of')} ${fmt(users.length)} ${t('прошли хотя бы один этап','completed at least one stage')}</span>
      </div>`:'');
  }
  function userRow(user){
    const id=String(number(user.public_id)).padStart(6,'0');
    const name=String(user.display_name||t('Ученик EDU','EDU student'));
    const role=user.role==='owner'?t('Владелец','Owner'):user.role==='admin'?t('Администратор','Admin'):t('Ученик','Student');
    const avatar=String(user.avatar_url||'').startsWith('https://')?`<img loading="lazy" referrerpolicy="no-referrer" alt="" src="${esc(user.avatar_url)}">`:esc(Array.from(name)[0]||'');
    return `<details data-user="${id}">
      <summary><span class="dash-avatar">${avatar}${user.is_online?'<i></i>':''}</span>
      <span class="dash-person"><strong>${esc(name)}</strong><small>${user.is_online?t('В сети','Online')+' · ':''}ID ${id}</small></span>
      <b>${fmt(user.xp)} XP</b></summary>
      <div class="dash-meta">${user.username?'@'+esc(user.username)+' · ':''}${role}</div>
      <dl>${pairs([
        [t('Рейтинг','Rank'),user.rating?'#'+fmt(user.rating):'—'],[t('Этапы','Stages'),fmt(user.lessons_completed)],
        [t('Серия, дней','Streak, days'),fmt(user.current_streak)],[t('Рекорд, дней','Best, days'),fmt(user.longest_streak)],
        [title('visits'),fmt(user.visits)],[t('Время в EDU','Time in EDU'),duration(user.total_seconds)],
        [t('За 7 дней','Last 7 days'),duration(user.week_seconds)],[t('За 30 дней','Last 30 days'),duration(user.month_seconds)],
        [t('Учёба, мин','Study, min'),fmt(user.study_minutes)]
      ])}</dl>
      <p>${t('Последний вход','Last visit')} · ${time(user.last_seen_at)}<br>${t('Регистрация','Joined')} · ${time(user.created_at)}</p>
    </details>`;
  }
  function directory(){
    if(!cache.admin_users)return;
    const list=byId('eduAdminUsersList');
    const query=byId('eduAdminSearch').value.toLowerCase().trim().replace(/^@/,'');
    const sort=byId('eduAdminSort').value;
    const rows=users.filter(u=>{
      if(filter==='online'&&!u.is_online||filter==='inactive'&&number(u.lessons_completed)>0)return false;
      return [u.display_name,u.username,String(u.public_id).padStart(6,'0')].some(s=>String(s||'').toLowerCase().includes(query));
    });
    rows.sort((a,b)=>{
      if(sort==='recent')return (Date.parse(b.last_seen_at)||0)-(Date.parse(a.last_seen_at)||0);
      if(sort==='rating')return (number(a.rating)||Infinity)-(number(b.rating)||Infinity);
      return number(b[sortFields[sort]])-number(a[sortFields[sort]]);
    });
    byId('dashCount').textContent=rows.length?t('Найдено · ','Results · ')+fmt(rows.length):t('Никого не нашли. Попробуй изменить фильтр.','No matches. Try another filter.');
    const expanded=new Set(Array.from(list.querySelectorAll('details[open]'),el=>el.dataset.user));
    list.innerHTML=rows.slice(0,limit).map(userRow).join('');
    for(const item of list.children)if(expanded.has(item.dataset.user))item.open=true;
    byId('dashShowMore').hidden=rows.length<=limit;
  }
  function campaigns(){
    const rows=cache.admin_campaign_stats.campaigns;
    byId('eduCampaignRows').innerHTML=rows.length?rows.map(item=>`
      <article><strong>${esc(item.campaign_code)}</strong><dl>${pairs([
        [t('Пришли','Visitors'),fmt(item.visitors)],[t('Запуски','Opens'),fmt(item.launches)],[t('Зачли этап','Passed a stage'),fmt(item.learners)],
        [t('Покупатели','Buyers'),fmt(item.buyers||0)],[t('Получено','Sales'),fmt(item.stars||0)+' ★'],
        [t('Конверсия','Conversion'),item.visitors?((item.buyers||0)*100/item.visitors).toFixed(1)+'%':'—']
      ])}</dl></article>`).join(''):t('Переходов по рекламным ссылкам пока нет.','No campaign traffic yet.');
  }
  // Fetch one 90-day series, then switch periods locally. Unique people are shown per day only.
  const cache={};
  function showTab(button){
    select('dashTabs',button);
    for(const tab of byId('dashTabs').children)byId(tab.getAttribute('aria-controls')).hidden=tab!==button;
    if(!byId('dashSupport').hidden)EDU.support.open();
    else EDU.support.hide();
    if(!byId('dashMore').hidden){linkBuilder();EDU.membership.finance();}
    if(!byId('dashMore').hidden&&!cache.admin_campaign_stats&&!loading)refresh();
    if(!byId('dashStudents').hidden)directory();
    if(!byId('dashGrowth').hidden)insights();
  }
  async function load(action,version){
    const target=byId({admin_users:'eduAdminUsersList',admin_daily_stats:'dashDailyStatus',admin_campaign_stats:'eduCampaignRows'}[action]);
    if(!cache[action])target.textContent=t('Загрузка…','Loading…');
    try{
      const data=await eduLearningSync(action,action==='admin_daily_stats'?{days:90}:{});
      if(version!==generation||!visible())return;
      if(action==='admin_daily_stats'){
        if(!Array.isArray(data.days)||!data.days.every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d.date)))throw Error();
        cache[action]=data;
        target.textContent='';
        overview();
      }else if(action==='admin_users'){
        if(!Array.isArray(data.users)||!data.totals)throw Error();
        cache[action]=data;
        users=data.users;
        byId('dashOnline').hidden=false;
        byId('dashOnline').querySelector('b').textContent=fmt(data.totals.online);
        directory();
      }else{
        if(!Array.isArray(data.campaigns))throw Error();
        cache[action]=data;
        campaigns();
      }
      if(action==='admin_daily_stats'&&!byId('dashGrowth').hidden)insights();
      academy();
      return true;
    }catch{
      if(version!==generation||!visible())return;
      cache[action]=null;
      if(action==='admin_daily_stats'){byId('dashSeries').hidden=true;launchStats();}
      if(action==='admin_users'){
        users=[];
        byId('dashCount').textContent='';
        byId('dashOnline').hidden=byId('dashShowMore').hidden=true;
      }
      target.textContent=t('Не удалось получить данные. Нажми «Обновить».','Could not load data. Tap Refresh.');
      if(action==='admin_daily_stats'&&!byId('dashGrowth').hidden)insights();
      academy();
      return false;
    }
  }
  async function refresh(){
    if(!visible()||loading||document.hidden)return;
    if(!byId('dashSupport').hidden)return EDU.support.refresh();
    const version=generation;
    loading=byId('dashRefresh').disabled=true;
    byId('dashUpdated').textContent=t('Обновляю…','Updating…');
    const tasks=['admin_users','admin_daily_stats'];
    if(!byId('dashMore').hidden)tasks.push('admin_campaign_stats');
    const ok=await Promise.all(tasks.map(action=>load(action,version)));
    if(version!==generation)return;
    if(!byId('dashMore').hidden&&!tasks.includes('admin_campaign_stats'))ok.push(await load('admin_campaign_stats',version));
    if(version!==generation)return;
    byId('dashUpdated').textContent=ok.every(Boolean)?new Date().toLocaleTimeString(locale(),{hour:'2-digit',minute:'2-digit'}):t('Обновить','Refresh');
    loading=byId('dashRefresh').disabled=false;
  }
  function close(){
    clearInterval(timer);
    EDU.support.clear();
    EDU.membership.clearFinance();
    EDU.lumi?.clearReviews();
    generation++;
    loading=false;
    page.hidden=true;
    for(const key of Object.keys(cache))delete cache[key];
    users=[];days=[];selected=null;limit=20;
    byId('dashOnline').querySelector('b').textContent='';
    byId('dashCursor').removeAttribute('aria-valuetext');
    for(const id of ['dashLaunch','dashWarnings','dashLink','dashGrowth','dashUpdated','dashAxis','dashRange','dashDates','dashZone','dashMetrics','dashGraph','dashCount','dashAcademy','dashDailyRows','dashDayDetails','dashDay','dashDailyStatus','eduAdminUsersList','eduCampaignRows'])byId(id).replaceChildren();
    byId('dashOnline').hidden=byId('dashShowMore').hidden=byId('dashSeries').hidden=true;
    byId('dashRefresh').disabled=false;
    byId('eduAdminSearch').value='';
    page.querySelectorAll('details').forEach(el=>el.open=false);
  }
  function open(){
    if(!staff())return;
    close();
    page.hidden=false;
    const sort=byId('eduAdminSort');
    sort.setAttribute('aria-label',t('Сортировка','Sort by'));
    sort.replaceChildren(...Object.entries(orderLabels).map(([key,labels])=>new Option(t(...labels),key)));
    filter='all';
    select('dashFilter',byId('dashFilter').firstElementChild);
    showTab(byId('dashTabs').firstElementChild);
    refresh();
    timer=setInterval(refresh,60000);
  }
  byId('dashRefresh').onclick=refresh;
  document.addEventListener('visibilitychange',()=>{if(visible()&&!document.hidden)refresh();});
  for(const tab of byId('dashTabs').children)tab.onclick=()=>showTab(tab);
  for(const button of byId('dashPeriod').children)button.onclick=()=>{
    period=Number(button.dataset.days);
    select('dashPeriod',button);selected=null;overview();
  };
  const cursor=byId('dashCursor');
  cursor.oninput=()=>showDay(Number(cursor.value));
  byId('dashPrev').onclick=()=>showDay(Number(cursor.value)-1);
  byId('dashNext').onclick=()=>showDay(Number(cursor.value)+1);
  byId('eduAdminSearch').oninput=byId('eduAdminSort').onchange=()=>{limit=20;directory();};
  byId('dashShowMore').onclick=()=>{limit+=20;directory();};
  for(const button of byId('dashFilter').children)button.onclick=()=>{
    filter=button.dataset.filter;limit=20;select('dashFilter',button);directory();
  };
  byId('dashOnline').onclick=()=>{
    byId('eduAdminSearch').value='';
    showTab(byId('dashTabs').children[1]);
    byId('dashFilter').children[1].click();
  };
  window.EDU.dashboard={open,close};
})();
