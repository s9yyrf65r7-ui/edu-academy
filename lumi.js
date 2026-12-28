// UI features never grant credit, lives, access or rewards.
(function(){
  'use strict';
  const E=window.EDU, m=E.studyModel, by=id=>document.getElementById(id);
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  const mode=by('colorMode'), prefersLight=matchMedia('(prefers-color-scheme: light)');
  const names={de:['Немецкий','German'],en:['Английский','English'],fr:['Французский','French'],
    es:['Испанский','Spanish'],zh:['Китайский','Chinese']};
  const name=c=>t(...names[c.language])+' · '+c.level;
  const owner=()=>String(tg?.initDataUnsafe?.user?.id||'guest');
  function labels(){
    mode.previousElementSibling.textContent=t('Оформление','Appearance');
    [t('Тёмное','Dark'),t('Светлое','Light'),t('Как в системе','System')].forEach((v,i)=>mode.options[i].text=v);
    by('lumiLooks').querySelector('strong').textContent=t('Образы Луми','Lumi outfits');
    by('progressCard').querySelector('strong').textContent=t('Карточка прогресса','Progress card');
    by('lessonReviews').querySelector('summary').textContent=t('Оценки и отзывы об уроках','Lesson feedback');
  }
  function theme(){
    let choice;
    try{choice=JSON.parse(localStorage.getItem(eduAccountKey('edu_color_mode')))?.mode;}catch{}
    mode.value=['system','light'].includes(choice)?choice:'dark';
    const light=choice==='light'||choice==='system'&&prefersLight.matches;
    const bg=light?'#f5f8ff':'#0d1529';
    document.documentElement.dataset.theme=light?'light':'dark';
    document.querySelector('meta[name=theme-color]').content=bg;
    try{
      if(tg?.isVersionAtLeast?.('6.9'))tg.setHeaderColor(bg);
      if(tg?.isVersionAtLeast?.('6.1'))tg.setBackgroundColor(bg);
      if(tg?.isVersionAtLeast?.('7.10'))tg.setBottomBarColor(light?'#ffffff':bg);
    }catch{ /* Older clients draw their own bars. */ }
  }
  mode.onchange=()=>{
    localStorage.setItem(eduAccountKey('edu_color_mode'),JSON.stringify({mode:mode.value,updated:Date.now()}));
    theme();
  };
  prefersLight.addEventListener?.('change',theme);
  labels();theme();

  // Fast guidance follows the current plan. A model call requires an explicit tap.
  const pending=new Map(), answers=new Map();
  function tip(c,step){
    if(c.next?.saved)return ['stage',t('Я сохранил твои ответы. Продолжим с того места, где остановились?','Your answers are saved. Shall we pick up where we left off?')];
    if(!step)return ['week',t('План выполнен! Посмотри, что удалось вспомнить без подсказок.','Plan complete! See what you recalled unaided.')];
    const tips={
      exam:t('Вспомни по одной фразе из каждой темы блока. Затем проверь себя на экзамене.','Recall a phrase from each topic before your block exam.'),
      knowledge:t('Проверь себя без конспекта. Попробуй вспомнить три ответа по теме «','Recall three answers without notes on “')+c.checks[0]?.unit.title+t('».','”.'),
      drill:c.target||c.due?t('Вернись к ошибкам. До ответа проговори правило своими словами.','Revisit missed questions. Say the rule in your own words first.'):
        t('Попробуй ответить вслух до того, как посмотришь на варианты.','Try saying the answer before looking at the options.'),
      talk:t('Разыграй диалог и замени одну реплику своей.','Act out a conversation and replace a line with your own.'),
      phrase:t('Скажи фразу дня вслух. Измени одну деталь и повтори без подсказки.','Say today’s phrase. Change one detail and repeat it from memory.'),
      stage:t('Возьми пример из урока и поменяй одну деталь. Как сказать то же самое о себе?','Change one detail in an example. How would you say it about yourself?')
    };
    return [step.kind,tips[step.kind]||step.title];
  }
  async function ask(c,focus){
    const next=c.next;
    const lesson=c.pending&&!next?.saved?{exam:c.pending.i+1}:next&&{unit:next.unitIndex+1,stage:next.stageId};
    if(next?.saved){
      lesson.answered=next.saved;
      lesson.total=m.read('edu_lesson_checkpoint_v2:'+c.code+':'+c.units[next.unitIndex].id+':'+next.stageId).total;
    }
    const message=t('Дай мне одно задание на сегодня с учётом цели и последних ошибок. Два коротких предложения, один новый пример, без готового ответа. Мой план — ',
      'In English, suggest one activity for today based on my goal and recent mistakes. Two short sentences with a new example, no answers. My plan is ')+focus;
    const {data,error}=await supabaseClient.functions.invoke('ai-tutor',{body:{
      initData:tg.initData,message,history:[],stream:false,
      context:{language:c.language,level:c.level,lesson,plan:E.journey.context(c.language)}
    }});
    if(error?.context?.status===403||data?.preview_ended)return {limit:true};
    if(error||!data?.success||!data.reply?.trim())throw Error();
    E.membership?.consume();
    return {answer:data.reply.trim()};
  }
  function coach(box,c,items,actions){
    const [kind,focus]=tip(c,items.find(x=>!x.done));
    const key='lumi:'+owner()+':'+c.code, day=m.day(), ticket=key+':'+day;
    box.innerHTML=`<div class="lumi-intro">${E.art('hello')}
      <div><b>${t('Луми подсказывает','A tip from Lumi')}</b><p></p></div></div>
      <div class="lumi-answer" role="status"></div><div class="lumi-actions">
      <button type="button" class="step">${kind==='week'?t('Моя неделя','My week'):t('Попробовать','Try it')} →</button>
      <button type="button" class="ask"></button></div>`;
    box.querySelector('p').textContent=focus;
    box.querySelector('.step').onclick=actions[kind]||actions.map;
    const button=box.querySelector('.ask'), note=box.querySelector('.lumi-answer');
    const show=text=>{note.textContent='EDU AI · '+text;button.hidden=true;};
    let cache=answers.get(ticket);
    try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.day===day)cache=saved.answer;}catch{}
    if(cache){show(cache);return;}
    const label=t('Совет EDU AI · 1 запрос','EDU AI tip · 1 message');
    button.textContent=label;
    async function request(){
      if(ticket!=='lumi:'+owner()+':'+c.code+':'+m.day())return E.study.home();
      if(!tg?.initData||!supabaseClient){note.textContent=t('Открой академию в Telegram.','Open the academy in Telegram.');return;}
      button.disabled=true;button.textContent=t('EDU AI думает…','Thinking…');
      note.textContent='';
      if(!pending.has(ticket)){
        pending.set(ticket,ask(c,focus).then(result=>{
          if(result.answer){
            answers.set(ticket,result.answer);
            try{localStorage.setItem(key,JSON.stringify({day,answer:result.answer}));}catch{}
          }
          return result;
        }).finally(()=>pending.delete(ticket)));
      }
      try{
        const result=await pending.get(ticket);
        if(result.limit){
          note.textContent=t('Для новых советов нужен Premium.','Premium is required for more tips.');
          button.textContent='Premium →';button.onclick=()=>E.membership.offer('home');
        }else show(result.answer);
      }catch{
        note.textContent=t('Пока нет ответа. Попробуй позже.','No reply yet. Try again later.');
        button.textContent=label;
      }finally{button.disabled=false;}
    }
    button.onclick=request;
    if(pending.has(ticket))request();
  }
  function burst(anchor){
    if(!anchor.isConnected||!anchor.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const rect=anchor.getBoundingClientRect();
    anchor.animate([{transform:'scale(.6) rotate(-12deg)'},{transform:'scale(1.13) rotate(7deg)'},{transform:'none'}],
      {duration:640,easing:'ease-out'});
    for(let i=0;i<18;i++){
      const spark=document.createElement('i'),angle=i*Math.PI/9,d=48+30*(i%3);
      spark.className='lumi-spark';spark.setAttribute('aria-hidden','true');
      spark.style.cssText=`left:${rect.x+rect.width/2}px;top:${rect.y+rect.height/2}px;background:${['#fdb857','#8472fc','#65aeff','#f57b9e'][i%4]}`;
      document.body.append(spark);
      const move=`translate(${Math.cos(angle)*d}px,${Math.sin(angle)*d}px)`;
      const anim=spark.animate([{opacity:0},{opacity:1,offset:.12},
        {transform:move+' rotate(200deg)',opacity:1,offset:.68},
        {transform:move+' translateY(28px) rotate(300deg)',opacity:0}],{duration:860+i*13,easing:'ease-out'});
      anim.onfinish=anim.oncancel=()=>spark.remove();
    }
  }

  function result(container,lesson,level,finished){
    const block=document.createElement('section');
    block.dataset.rate='';block.dataset.noTranslate='';
    const main=container.querySelector('[data-result-action]');
    main.after(block);
    if(finished){
      const win=document.createElement('div'),c=m.course(level);
      win.className='lumi-finish';win.dataset.noTranslate='';
      win.innerHTML=`${E.motion.avatar('win')}
        <h2>${t('Все темы пройдены!','Every topic complete!')}</h2>
        <p>${name(c)} · ${c.completed} / ${c.units.length}</p>
        <button type="button" class="lumi-btn">${t('Поделиться прогрессом','Share progress')}</button>`;
      win.querySelector('button').onclick=()=>card(c);
      main.closest('.edu-lesson-card').prepend(win);
      requestAnimationFrame(()=>{
        if(!win.isConnected)return;
        win.scrollIntoView({block:'center'});
        burst(win.querySelector('.lumi-art'));
      });
    }
    block.innerHTML=`<strong>${t('Как тебе этот этап?','How was this stage?')}</strong>
      <div class="rating" role="group" aria-label="${t('Оценка','Rating')}">
      ${[1,2,3,4,5].map(n=>`<button type="button" disabled data-stars="${n}" aria-pressed="false" aria-label="${n} / 5">★</button>`).join('')}</div>
      <div class="review-form" hidden>
      <textarea maxlength="400" rows="3" placeholder="${t('Что было полезно или непонятно?','What helped or felt unclear?')}"
        aria-label="${t('Комментарий','Comment')}"></textarea>
      <small>${t('Комментарий по желанию. Его увидит команда EDU Academy.','Optional comment. Only the EDU Academy team will see it.')}</small>
      <button class="lumi-btn" data-save>${t('Сохранить','Save')}</button>
      <button class="lumi-btn plain" data-remove>${t('Удалить','Delete')}</button></div>
      <span role="status"></span><button class="lumi-btn plain" data-again hidden>${t('Повторить','Try again')}</button>`;
    const find=key=>block.querySelector(key), status=find('[role=status]'),form=find('.review-form'),
      save=find('[data-save]'),remove=find('[data-remove]'),again=find('[data-again]'),comment=find('textarea');
    const stars=[...block.querySelectorAll('[data-stars]')];
    let value=0;
    function select(n){
      value=n;
      stars.forEach((star,i)=>{
        star.classList.toggle('filled',i<n);star.setAttribute('aria-pressed',String(i===n-1));
      });
      form.hidden=!value;
      status.textContent='';
    }
    stars.forEach((star,i)=>star.onclick=()=>select(i+1));
    async function update(action){
      status.textContent=t('Подожди…','One moment…');
      again.hidden=true;
      const controls=[save,remove,comment,...stars];
      controls.forEach(x=>x.disabled=true);
      try{
        const {item}=await eduLearningSync(action,{lesson,...(action==='feedback_save'?{stars:value,comment:comment.value.trim()}:{})});
        select(item?.stars||0);
        comment.value=item?.comment||'';
        remove.hidden=!item;
        if(action==='feedback_save')status.textContent=t('Спасибо! Отзыв сохранён.','Thank you! Feedback saved.');
        if(action==='feedback_delete')status.textContent=t('Отзыв удалён.','Feedback deleted.');
        controls.forEach(x=>x.disabled=false);
      }catch{
        status.textContent=t('Не удалось обновить отзыв.','Could not update your feedback.');
        if(action==='feedback_get')again.hidden=false;
        else controls.forEach(x=>x.disabled=false);
      }
    }
    save.onclick=()=>update('feedback_save');
    remove.onclick=()=>{if(confirm(t('Удалить отзыв?','Delete feedback?')))update('feedback_delete');};
    again.onclick=()=>update('feedback_get');
    update('feedback_get');
  }
  const details=by('lessonReviews'),summary=by('reviewStats');
  let loadId=0;
  function clearReviews(){loadId++;details.open=false;summary.replaceChildren();}
  function lessonName(key){
    const match=/^([a-z]+):(.+?)(?:@v2)?:unit-(\d+):(\w+)$/.exec(key);
    if(!match||!names[match[1]])return key;
    const [,language,level,unit,stage]=match;
    const title=E.authoredCurriculum.getCourse(language,level)?.[Number(unit)-1]?.title;
    return name({language,level})+' · '+(title||unit)+' · '+(m.phases[stage]||stage);
  }
  async function reviews(){
    const id=++loadId, user=owner();
    const add=(tag,text)=>{
      const el=document.createElement(tag);el.textContent=text;summary.append(el);return el;
    };
    summary.textContent=t('Загрузка…','Loading…');
    try{
      const data=await eduLearningSync('admin_feedback');
      if(id!==loadId||owner()!==user||!details.open)return;
      summary.replaceChildren();
      if(!data.summary.total)add('p',t('Пока нет оценок.','No ratings yet.'));
      else{
        add('h3',data.summary.avg+' / 5 · '+t('Оценок','Ratings')+' · '+data.summary.total);
        add('small',t('До 10 этапов с самыми низкими оценками','Up to 10 lowest-rated stages'));
        for(const row of data.lessons)add('p',row.avg+' ★ ('+row.total+')  ·  '+lessonName(row.lesson_key));
        if(data.recent.length)add('h3',t('Последние комментарии','Recent comments'));
        for(const row of data.recent){
          add('small',row.stars+' ★  ·  '+new Date(row.updated_at).toLocaleDateString(eduInterfaceLanguage)+' · '+lessonName(row.lesson_key));
          add('p',row.comment);
        }
      }
    }catch{
      if(id!==loadId||owner()!==user)return;
      summary.textContent=t('Отзывы недоступны.','Feedback unavailable.');
    }
    const refresh=add('button',t('Обновить','Refresh'));
    refresh.className='lumi-btn';refresh.onclick=reviews;
  }
  details.ontoggle=()=>{if(details.open)reviews();else clearReviews();};

  async function draw(c){
    const pic=new Image();
    pic.src=E.artSrc('cheer');
    await pic.decode();
    const canvas=document.createElement('canvas'), w=1080,h=c?1350:640;
    canvas.width=w;canvas.height=h;
    const g=canvas.getContext('2d');
    g.fillStyle='#112458';g.fillRect(0,0,w,h);
    function rect(x,y,width,height,r,color){
      g.beginPath();
      if(g.roundRect)g.roundRect(x,y,width,height,r);else g.rect(x,y,width,height);
      g.fillStyle=color;g.fill();
    }
    function text(label,x,y,size,color='#fff',weight=700,max=900){
      g.fillStyle=color;g.font=weight+' '+size+'px Onest, Arial, sans-serif';g.fillText(String(label),x,y,max);
    }
    g.fillStyle='#6ea2ff';
    g.beginPath();g.arc(802,331,238,0,Math.PI*2);g.fill();
    g.drawImage(pic,529,57,539,539);
    g.save();
    g.translate(76,84);g.scale(2,2);
    g.fillStyle='#a2c9ff';
    g.fill(new Path2D('M1 7Q9 5 17 12V32Q11 26 1 27ZM21 12Q29 5 37 7L37 27Q27 26 21 32Z'));
    g.fillStyle='#ffcb73';
    g.fill(new Path2D('M19 0Q20 5 25 6Q20 7 19 12Q18 7 13 6Q18 5 19 0'));
    g.strokeStyle='#112458';g.lineWidth=2;
    g.stroke(new Path2D('M5 14Q10 14 14 17M5 20Q10 20 14 23M24 17Q28 14 33 14'));
    g.restore();
    text('EDU Academy',174,134,48);
    if(!c){
      text('STUDY',72,344,103);text('PROGRESS',72,454,90,'#a2c9ff',700,470);
      rect(76,515,330,12,6,'#ffac45');
    }else{
      text(t('МОЙ ПРОГРЕСС','MY PROGRESS'),78,277,36,'#bed9ff');
      text(name(c).split(' · ')[0],72,375,82,'#fff',700,472);
      text(c.level,72,540,161,'#ffce87',700,450);
      const total=c.units.length*3, done=c.route.flatMap(u=>u.stages).filter(s=>s.completed).length;
      const pct=Math.floor(done/total*100);
      rect(56,655,968,535,64,'#f5f8ff');
      text(t('Курс','Course'),106,763,54,'#121e3a');
      g.textAlign='right';text(pct+'%',974,767,80,'#174cbf');g.textAlign='left';
      rect(105,823,866,34,17,'#d8e1f3');
      if(done)rect(105,823,866*done/total,34,Math.min(17,433*done/total),'#174cbf');
      [[t('Тем пройдено','Topics complete'),c.completed,c.units.length],[t('Этапов зачтено','Stages passed'),done,total]].forEach(([label,value,max],i)=>{
        const x=106+i*447;
        text(value,x,1006,98,'#121e3a');text('/ '+max,x+g.measureText(String(value)).width+18,1005,52,'#52617d',500);
        text(label,x,1102,43,'#52617d',500,420);
      });
      text(new Date().toLocaleDateString(eduInterfaceLanguage,{day:'numeric',month:'long',year:'numeric'}),76,1286,38,'#bed9ff',500);
    }
    return canvas;
  }
  async function card(c){
    if(!c){E.journey.setup();return;}
    if(by('lumiCard'))return;
    const dialog=document.createElement('dialog'),user=owner();
    dialog.id='lumiCard';dialog.dataset.noTranslate='';
    dialog.innerHTML=`<div><strong>${t('Карточка прогресса','Progress card')}</strong>
      <button type="button" class="dismiss" aria-label="${t('Закрыть','Close')}">×</button></div>
      <p role="status">${t('Готовим карточку…','Drawing your card…')}</p>`;
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector('.dismiss').onclick=()=>dialog.close();
    dialog.showModal();
    const status=dialog.querySelector('p');
    try{
      const canvas=await draw(c);
      if(!dialog.isConnected||owner()!==user)return;
      const img=new Image();img.src=canvas.toDataURL();img.alt=name(c)+' · '+c.completed+' / '+c.units.length;
      status.before(img);
      status.textContent=t('В Telegram отправится иллюстрация Луми с подтверждёнными результатами в подписи.','Telegram shares Lumi with confirmed results in the caption.');
      const telegram=document.createElement('button');
      telegram.className='lumi-btn';telegram.textContent=t('Поделиться в Telegram','Share on Telegram');
      telegram.onclick=async()=>{
        telegram.disabled=true;
        try{
          const native=!!tg?.shareMessage&&tg.isVersionAtLeast?.('8.0');
          const data=await eduLearningSync('progress_share',{courseKey:c.code,locale:eduInterfaceLanguage,native});
          if(!dialog.isConnected||user!==owner())return;
          if(data.id&&native)tg.shareMessage(data.id,ok=>{
            if(ok)dialog.close();
          });
          else {
            const url='https://t.me/share/url?'+new URLSearchParams({url:data.url,text:data.caption});
            if(tg.openTelegramLink)tg.openTelegramLink(url);
            else window.open(url,'_blank','noopener');
          }
        }catch{
          status.textContent=t('Не получилось открыть Telegram. Можно сохранить картинку ниже.','Telegram unavailable. Save the image below.');
        }finally{telegram.disabled=false;}
      };
      dialog.append(telegram);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve));
      const files=[new File([blob],'EDU-Academy.png',{type:'image/png'})];
      if(navigator.canShare?.({files})){
        const share=document.createElement('button');
        share.className='lumi-btn plain';share.textContent=t('Поделиться картинкой','Share image');
        share.onclick=async()=>{
          try{await navigator.share({files});}catch(err){
            if(err.name!=='AbortError')status.textContent=t('Попробуй сохранить картинку.','Try saving the image.');
          }
        };
        dialog.append(share);
      }
      const save=document.createElement('a');
      save.download=files[0].name;save.href=img.src;save.className='lumi-btn plain';
      save.textContent=t('Сохранить PNG','Save PNG');
      save.onclick=()=>status.textContent=t('Можно также зажать картинку и сохранить её.','You can also long-press the image to save it.');
      dialog.append(save);
    }catch{status.textContent=t('Не удалось создать карточку. Открой её ещё раз.','Unable to create the card. Try opening it again.');}
  }
  by('progressCard').onclick=()=>{
    const active=E.study.activeLanguage()?.id;
    card(active&&m.course(active.toUpperCase()+'_'+selectedLevels[active].replace(/\s/g,'')));
  };
  E.lumi={theme,labels,coach,burst,result,card,clearReviews};
})();
