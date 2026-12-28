// The chat is a page in the academy. Its composer and title stay outside the scrolling log.
(function(){
  'use strict';
  const byId=id=>document.getElementById(id);
  const page=byId('ai'),chat=byId('aiChat'),input=byId('aiInput'),sheet=byId('aiSheet');
  const lang=byId('aiLanguageSelect'),level=byId('aiLevelSelect'),dictate=byId('aiDictate');
  const speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  let previous='home',returnY=0,statusTimer,recognizer,follow=true;
  const isOpen=()=>page.classList.contains('active');
  const english=()=>eduInterfaceLanguage==='en';
  const languageName=id=>english()?({en:'English',de:'German',fr:'French',es:'Spanish',zh:'Chinese'})[id]:
    languagePrograms.find(l=>l.id===id).name;
  const icons={
    copy:'M9 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2zM5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2',
    done:'m4 12 5 5L20 6',
    play:'M3 9h4l5-4v14l-5-4H3zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.3 9.3 0 0 1 0 13',
    stop:'M6 6h12v12H6z',
    retry:'M4 11a8 8 0 1 1 2 7M4 5v6h6'
  };
  function icon(name){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const path=document.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    path.setAttribute('d',icons[name]);svg.append(path);return svg;
  }
  function status(text){
    clearTimeout(statusTimer);
    byId('aiVoiceStatus').textContent=text;
    if(text)statusTimer=setTimeout(()=>status(''),5500);
  }
  // A key-wide limit covers transcription, replies and speech. A single busy model need
  // not prevent the learner from composing and sending a text question.
  const waits={chat:0,audio:0,speech:0};
  let countdown;
  const blocked=stage=>waits[stage]>Date.now();
  function showWait(){
    clearTimeout(countdown);
    const until=blocked('chat')?waits.chat:Math.max(waits.audio,waits.speech);
    const seconds=Math.ceil((until-Date.now())/1000);
    const label=blocked('chat')?'Отправка':'Голосовой режим';
    byId('aiWait').textContent=seconds>0?label+' через '+seconds+' с':'';
    update();
    if(seconds>0)countdown=setTimeout(showWait,1000);
  }
  async function failure(error){
    let payload;
    try{payload=await error.context?.json();}catch{ /* Network or non-JSON error. */ }
    return applyFailure(payload);
  }
  function applyFailure(payload){
    if(payload?.preview_ended)EDU.membership.offer('ai');
    if(payload?.retry_after>0&&Object.hasOwn(waits,payload.stage)){
      const end=Date.now()+Math.min(300,payload.retry_after)*1000;
      for(const stage of Object.keys(waits)){
        if(payload.shared||stage===payload.stage)waits[stage]=Math.max(end,waits[stage]);
      }
      showWait();
    }
    return payload;
  }
  function scrollState(){
    if(!isOpen()||chat.hidden)return;
    chat.classList.toggle('scrolled',chat.scrollTop>3);
    follow=chat.scrollHeight-chat.scrollTop-chat.clientHeight<50;
    byId('aiLatest').hidden=follow;
  }
  function bottom(){
    chat.scrollTop=chat.scrollHeight;
    scrollState();
  }
  chat.onscroll=scrollState;
  byId('aiLatest').onclick=bottom;
  if(window.ResizeObserver)new ResizeObserver(()=>{if(follow&&isOpen())bottom();}).observe(chat);

  function update(){
    const typed=!!input.value.trim();
    byId('aiSend').hidden=!typed;
    byId('aiMic').hidden=typed;
    byId('aiSpeakEnabled').setAttribute('aria-pressed',String(eduAiVoiceEnabled));
    byId('aiSend').disabled=eduAiBusy||!!recognizer||blocked('chat');
    byId('aiMic').disabled=eduAiBusy||!!recognizer||Object.keys(waits).some(blocked);
    for(const button of chat.querySelectorAll('.error button'))button.disabled=eduAiBusy||!!recognizer||blocked('chat');
    for(const id of ['aiNew','aiPlus','aiSettings'])byId(id).disabled=eduAiBusy||!!recognizer;
    for(const button of page.querySelectorAll('[data-ai-prompt],#aiResume'))button.disabled=eduAiBusy||!!recognizer||blocked('chat');
    dictate.disabled=eduAiBusy;
    if(!isOpen())return;
    input.style.height='auto';
    input.style.height=input.scrollHeight+'px';
    if(follow)bottom();else scrollState();
  }
  function fit(){
    if(!isOpen())return;
    const viewport=window.visualViewport;
    const appHeight=window.Telegram?.WebApp?.viewportHeight;
    const height=Math.round(Math.min(viewport?.height||innerHeight,appHeight>0?appHeight:Infinity));
    page.style.setProperty('--view',height+'px');
    page.style.setProperty('--inset',Math.max(0,viewport?.offsetTop||0)+'px');
    page.classList.toggle('compact',height<500);
    update();
  }
  for(const target of [window,window.visualViewport])target?.addEventListener('resize',fit);
  window.visualViewport?.addEventListener('scroll',fit);
  window.Telegram?.WebApp?.onEvent?.('viewportChanged',fit);
  // Follow the same course and checkpoint as Home until the learner selects a different tutor course.
  let followed, manual=false, inLesson=null;
  // Sync only the position, never the chat, voice recording or exercise answers.
  function rememberLesson(current){
    try{
      const data=current?{...current,updated:Date.now()}:{updated:Date.now()};
      localStorage.setItem(eduAccountKey('edu_tutor_resume_v1'),JSON.stringify(data));
    }catch{ /* The local lesson checkpoint remains usable. */ }
  }
  function lessonContext(){
    const language=eduAiSelectedLanguage,level=eduAiSelectedLevel;
    if(inLesson&&inLesson.language===language&&inLesson.level===level)return inLesson;
    const active=EDU.study.activeLanguage();
    if(active?.id!==language||selectedLevels[language]!==level)return {language,level};
    const c=EDU.studyModel.course(language.toUpperCase()+'_'+level.replace(/\s+/g,''));
    const next=c?.next;
    let last;
    try{last=JSON.parse(localStorage.getItem(eduAccountKey('edu_tutor_resume_v1')));}catch{}
    if(last?.language===language&&last.level===level&&last.updated>=(next?.at||0)){
      const step=last.lesson;
      const stage=c?.route[step?.unit-1]?.stages.find(s=>s.id===step.stage);
      if(stage?.unlocked&&!stage.completed)return {language,level,lesson:step};
    }
    if(c?.pending&&!next?.saved)return {language,level,lesson:{exam:c.pending.i+1}};
    if(!next)return {language,level};
    const lesson={unit:next.unitIndex+1,stage:next.stageId};
    if(next.saved){
      const unit=c.units[next.unitIndex];
      const saved=EDU.studyModel.read('edu_lesson_checkpoint_v2:'+c.code+':'+unit.id+':'+next.stageId);
      lesson.answered=next.saved;
      lesson.total=saved.total;
    }
    return {language,level,lesson};
  }
  function refreshCourse(){
    if(!isOpen()||eduAiBusy)return;
    const active=EDU.study.activeLanguage();
    const key=active&&active.id+':'+selectedLevels[active.id];
    if(key!==followed||inLesson)manual=false;
    followed=key;
    if(active&&!manual){
      if(eduAiSelectedLanguage!==active.id||eduAiSelectedLevel!==selectedLevels[active.id]){
        if(!chat.hidden)clearChat();
        eduAiSelectedLanguage=active.id;
        eduAiSelectedLevel=selectedLevels[active.id];
      }
    }
    courseTitle();
    const {language,level,lesson}=lessonContext(),resume=byId('aiResume');
    const tip=EDU.coach.focus(language,level);
    for(const button of page.querySelectorAll('[data-ai-focus]')){
      button.lastChild.textContent=tip?.label||(english()?'My common mistakes':'Мои частые ошибки');
      button.classList.toggle('has-focus',!!tip);
    }
    resume.hidden=!lesson;
    if(!lesson)return;
    const en=english(),phases=en?{learn:'Learn',practice:'Practice',challenge:'Check'}:EDU.studyModel.phases;
    const title=lesson.exam?(en?'Prepare for the exam':'Подготовиться к экзамену'):
      EDU.authoredCurriculum.getLesson(language,level,lesson.unit-1)?.title;
    const detail=lesson.exam?(en?'Block ':'Блок ')+lesson.exam:
      (en?'Topic ':'Тема ')+lesson.unit+' · '+phases[lesson.stage]+
      (lesson.answered?' · '+lesson.answered+' / '+lesson.total:'');
    resume.querySelector('small').textContent=detail;
    resume.querySelector('strong').textContent=title;
  }
  byId('aiResume').onclick=()=>send(english()?'Let’s continue my current lesson. Give me one exercise.':
    'Давай продолжим с текущего этапа. Дай мне одно задание по теме.');
  function open(from,fromY){
    if(from&&from!=='ai'){previous=from;returnY=fromY;}
    document.documentElement.classList.add('tutor-open');
    if(!EDU_AI_LEVELS[eduAiSelectedLanguage].includes(eduAiSelectedLevel))eduAiSelectedLevel=preferred(eduAiSelectedLanguage);
    inLesson=previous==='languageLesson'?EDU.openLesson:null;
    refreshCourse();
    fit();
  }
  function leave(){
    if(sheet.open)sheet.close();
    recognizer?.abort();
    input.blur();
    if(eduAiContinuousSession)eduAiStopContinuousSession();else eduAiStopSpeaking();
    document.documentElement.classList.remove('tutor-open');
    status('');
  }
  byId('aiBack').onclick=()=>{
    showPage(previous);
    if(!isOpen())window.scrollTo({top:returnY,behavior:'instant'});
  };
  function clearChat(){
    eduAiStopSpeaking();
    eduAiLastSpeech=null;
    eduAiHistory.length=0;
    chat.replaceChildren();
    chat.hidden=true;
    byId('aiWelcome').hidden=false;
    byId('aiLatest').hidden=true;
    byId('aiWelcome').scrollTop=0;
    input.value='';follow=true;
    status('');update();
  }
  function showSheet(id,title){
    input.blur();
    for(const panel of ['aiPreferences','aiActions','aiReset'])byId(panel).hidden=id!==panel;
    byId('aiSheetTitle').textContent=title;
    sheet.showModal();
  }
  byId('aiDismiss').onclick=byId('aiCancel').onclick=()=>sheet.close();
  sheet.addEventListener('click',e=>{
    const box=sheet.getBoundingClientRect();
    if(e.target===sheet&&(e.clientY<box.top||e.clientY>box.bottom||e.clientX<box.left||e.clientX>box.right))sheet.close();
  });
  byId('aiNew').onclick=()=>{
    if(chat.hidden&&!input.value){input.focus();return;}
    showSheet('aiReset','Начать новый чат?');
  };
  byId('aiConfirmNew').onclick=()=>{sheet.close();clearChat();refreshCourse();};

  function preferred(id){
    const choices=EDU_AI_LEVELS[id];
    return [eduAiLevelPreferences[id],selectedLevels[id],'A1'].find(v=>choices.includes(v))||choices[0];
  }
  function courseTitle(){
    byId('aiCourse').textContent=languageName(eduAiSelectedLanguage)+' · '+eduAiSelectedLevel;
  }
  function chooseLevel(){
    level.replaceChildren(...EDU_AI_LEVELS[lang.value].map(l=>new Option(l,l)));
    level.value=lang.value===eduAiSelectedLanguage?eduAiSelectedLevel:preferred(lang.value);
  }
  byId('aiSettings').onclick=()=>{
    lang.replaceChildren(...Object.keys(EDU_AI_LEVELS).map(id=>new Option(languageName(id),id)));
    lang.value=eduAiSelectedLanguage;
    chooseLevel();
    byId('aiContextNote').hidden=chat.hidden&&!input.value;
    showSheet('aiPreferences','Язык и уровень');
  };
  lang.onchange=chooseLevel;
  byId('aiPreferences').onsubmit=e=>{
    e.preventDefault();sheet.close();
    if(lang.value===eduAiSelectedLanguage&&level.value===eduAiSelectedLevel)return;
    eduAiSelectedLanguage=lang.value;eduAiSelectedLevel=level.value;
    eduAiLevelPreferences[lang.value]=level.value;
    try{
      localStorage.setItem(eduAccountKey('edu_ai_language'),lang.value);
      localStorage.setItem(eduAccountKey('edu_ai_levels'),JSON.stringify(eduAiLevelPreferences));
    }catch{ /* Continue with the in-memory settings. */ }
    manual=true;inLesson=null;
    clearChat();refreshCourse();
  };

  function send(text,fromField=false){
    if(!text.trim()||eduAiBusy||recognizer||blocked('chat')||!EDU.membership.canSend())return;
    if(eduAiVoiceEnabled)eduAiUnlockPlayback();
    if(fromField&&window.Telegram?.WebApp?.initData)input.value='';
    eduAiSend(text);
    update();
  }
  byId('aiForm').onsubmit=e=>{e.preventDefault();send(input.value,true);};
  input.oninput=update;
  input.onkeydown=e=>{
    if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
      e.preventDefault();send(input.value,true);
    }
  };
  byId('aiPronounce').onclick=()=>{
    sheet.close();
    if(eduAiBusy||recognizer||eduAiContinuousSession)return;
    EDU.pronunciation.open(eduAiSelectedLanguage);
  };
  byId('aiPlus').onclick=()=>showSheet('aiActions','Быстрые действия');
  for(const button of byId('aiIdeas').children){
    const entry=button.cloneNode(true);
    byId('aiActions').append(entry);
    entry.onclick=button.onclick=()=>{
      if(sheet.open)sheet.close();
      const tip=button.hasAttribute('data-ai-focus')&&EDU.coach.focus(eduAiSelectedLanguage,eduAiSelectedLevel);
      send(tip?.prompt||button.dataset.aiPrompt);
    };
  }
  byId('aiSpeakEnabled').onclick=()=>{
    eduAiVoiceEnabled=!eduAiVoiceEnabled;
    if(!eduAiVoiceEnabled)eduAiStopSpeaking();
    try{localStorage.setItem('edu_ai_speak',eduAiVoiceEnabled?'on':'off');}catch{}
    status(eduAiVoiceEnabled?'Озвучивание включено':'Озвучивание выключено');
    update();
  };
  byId('aiMic').onclick=()=>{if(!eduPremiumAccessActive)return EDU.membership.offer('ai');input.blur();status('');eduAiToggleMic();};
  byId('aiVoiceStop').onclick=byId('aiVoiceClose').onclick=eduAiStopContinuousSession;
  byId('aiVoiceSend').onclick=()=>eduAiCapture?.finish?.();
  document.addEventListener('keydown',e=>{
    if(isOpen()&&e.key==='Escape'&&eduAiContinuousSession)eduAiStopContinuousSession();
  });
  // Dictation leaves editable text in the composer. The waveform starts the live conversation.
  dictate.hidden=!speech;
  dictate.onclick=()=>{
    if(recognizer){recognizer.stop();return;}
    eduAiStopSpeaking();input.blur();
    let rec;
    try{rec=recognizer=new speech();}catch{status('Диктовка недоступна на этом устройстве.');return;}
    rec.lang=eduAiLocale();
    rec.onresult=e=>{
      if(!isOpen())return;
      const text=e.results[0][0].transcript;
      input.value=(input.value.trimEnd()+' '+text).trimStart().slice(0,input.maxLength);
      status('');update();
    };
    rec.onerror=e=>{
      if(isOpen()&&e.error!=='aborted')status(e.error==='not-allowed'?'Нет доступа к микрофону.':'Не удалось распознать речь. Попробуй ещё раз.');
    };
    rec.onend=()=>{
      if(recognizer!==rec)return;
      recognizer=null;dictate.setAttribute('aria-pressed','false');update();
    };
    try{
      rec.start();dictate.setAttribute('aria-pressed','true');update();
      status('Диктовка · '+languageName(eduAiSelectedLanguage));
    }catch{rec.onend();status('Диктовка недоступна на этом устройстве.');}
  };

  // Only render text nodes and a small set of inline styles, never model-provided HTML.
  function format(body,text){
    const lines=text.replace(/^#{1,4} +(.+)$/gm,'**$1**').replace(/^[-*] /gm,'• ');
    for(const run of lines.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g)){
      const bold=run.startsWith('**')&&run.endsWith('**')&&run.length>4;
      const code=run.startsWith('`')&&run.endsWith('`')&&run.length>2;
      if(!bold&&!code){body.append(run);continue;}
      const tag=document.createElement(bold?'strong':'code');
      tag.textContent=bold?run.slice(2,-2):run.slice(1,-1);body.append(tag);
    }
  }
  let currentPlayer;
  const players=new WeakMap();
  function endPlayback(){
    if(currentPlayer){
      currentPlayer.setAttribute('aria-pressed','false');
      currentPlayer.replaceChildren(icon('play'));
      currentPlayer=null;
    }
  }
  function playing(text){
    endPlayback();
    const button=[...chat.querySelectorAll('.replay')].reverse().find(el=>players.get(el)===text);
    if(!button)return;
    currentPlayer=button;
    button.setAttribute('aria-pressed','true');
    button.replaceChildren(icon('stop'));
  }
  function add(role,text,retryText){
    const item=document.createElement('div'),body=document.createElement('div');
    item.className='turn '+role;
    item.setAttribute('aria-label',role==='user'?'Ты':role==='error'?'Ошибка':'EDU AI');
    body.setAttribute('data-no-translate','');
    if(role==='assistant')format(body,text);else body.textContent=text;
    item.append(body);
    const tools=document.createElement('div');tools.className='tools';
    function action(symbol,label,handler){
      const button=document.createElement('button');
      button.type='button';button.setAttribute('aria-label',label);button.title=label;
      button.append(icon(symbol));button.onclick=handler;
      tools.append(button);return button;
    }
    if(role==='assistant'){
      const copy=action('copy','Скопировать ответ',async()=>{
        try{
          await navigator.clipboard.writeText(body.innerText);
          copy.replaceChildren(icon('done'));status('Ответ скопирован');
          setTimeout(()=>copy.replaceChildren(icon('copy')),1800);
        }catch{status('Выдели текст ответа и нажми «Скопировать».');}
      });
      const play=action('play','Прослушать ответ',()=>{
        if(currentPlayer===play){eduAiStopSpeaking();return;}
        eduAiUnlockPlayback();eduAiSpeak(text);
      });
      play.className='replay';play.setAttribute('aria-pressed','false');
      players.set(play,text);
    }else if(retryText){
      action('retry','Повторить отправку',()=>{
        if(eduAiBusy||recognizer||blocked('chat'))return;
        if(item===chat.lastElementChild){item.previousElementSibling?.remove();item.remove();}
        send(retryText);
      }).append('Повторить отправку');
    }
    if(tools.children.length)item.append(tools);
    byId('aiWelcome').hidden=true;
    chat.hidden=false;
    chat.append(item);
    // Keep the first line of a long reply on screen and leave an earlier reading position alone.
    if(role==='user')bottom();
    else if(follow)chat.scrollTop=Math.min(chat.scrollHeight,item.offsetTop-14);
    scrollState();
    return body;
  }
  async function readReply(data,typing,user,onFirst,onCaption){
    if(!data?.body?.getReader)return data;
    const reader=data.body.getReader(),decoder=new TextDecoder();
    let buffer='',answer='',handedOff=false;
    // Text and audio may arrive in the same network read. Hand the buffered
    // bytes and the existing reader to the player when the answer is ready.
    async function packet(){
      for(;;){
        const i=buffer.indexOf('\n');
        if(i>=0){
          const line=buffer.slice(0,i);
          buffer=buffer.slice(i+1);
          if(line.startsWith('data:'))return JSON.parse(line.slice(5));
          continue;
        }
        const {value,done}=await reader.read();
        if(done)throw Error('Missing end of stream');
        buffer+=decoder.decode(value,{stream:true});
      }
    }
    const close=()=>reader.cancel().catch(()=>{});
    function audioStream(){
      return new ReadableStream({
        async pull(controller){
          try{
            const event=await packet();
            if(event.speechEnd){controller.close();await close();return;}
            if(event.speechError)applyFailure(event.speechError);
            if(!event.pcm)throw Error('Speech interrupted');
            const binary=atob(event.pcm),samples=new Uint8Array(binary.length);
            for(let i=0;i<binary.length;i++)samples[i]=binary.charCodeAt(i);
            controller.enqueue(samples);
          }catch(error){controller.error(error);await close();}
        },
        cancel:close
      },{highWaterMark:0});
    }
    try{
      while(true){
        const event=await packet();
        if(event.transcript){
          user.textContent=event.transcript;user.parentElement.hidden=false;
          if(!answer)onCaption?.(event.transcript,false);
        }
        if(typeof event.success==='boolean'){
          if(!event.success)applyFailure(event);
          if(event.success&&event.inlineSpeech){
            event.audioStream=audioStream();
            handedOff=true;
          }
          return event;
        }
        if(event.delta){
          if(!answer){
            onFirst?.();
            typing.removeAttribute('id');
            typing.className='turn assistant';
            typing.setAttribute('data-no-translate','');
            typing.setAttribute('aria-busy','true');
          }
          answer+=event.delta;
          onCaption?.(answer,true);
          typing.textContent=answer;
          if(follow)chat.scrollTop=Math.min(chat.scrollHeight,typing.offsetTop-14);
          scrollState();
        }
      }
    }catch{ /* Treat partial text as an interruption, never a completed message. */ }
    finally{if(!handedOff)close();}
    throw new Error('Ответ прервался. Попробуй ещё раз.');
  }
  window.EDU.tutor={open,rememberLesson,refreshCourse,lessonContext,readReply,leave,add,update,bottom,playing,endPlayback,status,failure,blocked};
})();
