// Compare an independent transcript and local acoustic measurements. Nothing here awards XP.
(function(){
  'use strict';
  const EDU=window.EDU, dialog=document.getElementById('voiceLab');
  const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
  const by=id=>dialog.querySelector('#'+id);
  const esc=escapeHTML;
  function words(text,lang){
    const value=EDU.answers.normalize(text);
    return lang==='zh'?Array.from(value.replace(/\s/g,'')):value.split(' ').filter(Boolean);
  }
  function compare(target,spoken,lang){
    const a=words(target,lang),b=words(spoken,lang);
    const grid=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
    for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
      grid[i][j]=a[i-1]===b[j-1]?1+grid[i-1][j-1]:Math.max(grid[i-1][j],grid[i][j-1]);
    let i=a.length,j=b.length;
    const matched=grid[i][j],missed=[];
    while(i&&j){
      if(a[i-1]===b[j-1]){i--;j--;}
      else if(grid[i][j-1]>=grid[i-1][j])j--;
      else missed.unshift(a[--i]);
    }
    while(i)missed.unshift(a[--i]);
    return {matched,total:a.length,extra:b.length-matched,missed};
  }

  // 20 ms frames, relative energy gating and normalized autocorrelation of voiced frames.
  // Compare pitch movement within each voice, never raw pitch between different speakers.
  function analyse(input,rate){
    const hop=Math.max(1,Math.round(rate*.02)),stride=Math.max(1,Math.floor(rate/10000));
    const rms=[];
    for(let x=0;x+hop<=input.length;x+=hop){
      let e=0;
      for(let j=x;j<x+hop;j++)e+=input[j]**2;
      rms.push(Math.sqrt(e/hop));
    }
    const peak=Math.max(0,...rms);
    const active=rms.map(v=>v>Math.max(.004,peak*.10));
    const first=active.indexOf(true),last=active.lastIndexOf(true);
    if(first<0||active.filter(Boolean).length<7)return null;
    let gap=0,pauses=0;
    const pitch=[];
    for(let f=first;f<=last;f++){
      if(!active[f]){gap++;continue;}
      if(gap>=15)pauses++;
      gap=0;
      if(f*hop+2*hop>=input.length)continue;
      let best=.66,hz;
      for(let lag=Math.ceil(rate/420/stride)*stride;lag<rate/75;lag+=stride){
        let ab=0,aa=0,bb=0;
        for(let x=f*hop;x<(f+1)*hop;x+=stride){
          const a=input[x],b=input[x+lag];ab+=a*b;aa+=a*a;bb+=b*b;
        }
        const corr=ab/Math.sqrt(aa*bb+1e-14);
        if(corr>best+.008){best=corr;hz=rate/lag;}
      }
      if(hz)pitch.push(hz);
    }
    let direction=null;
    if(pitch.length>=10){
      const median=arr=>arr.sort((a,b)=>a-b)[Math.floor(arr.length/2)];
      const size=Math.ceil(pitch.length/4);
      const ratio=median(pitch.slice(-size))/median(pitch.slice(0,size));
      if(ratio>.55&&ratio<1.85)direction=ratio>1.12?1:ratio<.89?-1:0;
    }
    return {seconds:(last-first+1)*hop/rate,pauses,direction};
  }
  async function measure(blob){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return;
    let ctx;
    try{
      ctx=new Context();
      const buffer=await ctx.decodeAudioData(await blob.arrayBuffer());
      return analyse(buffer.getChannelData(0),buffer.sampleRate);
    }catch{ /* Some WebViews can play the recording but cannot decode its container. */ }
    finally{if(ctx)ctx.close().catch(()=>{});}
  }
  let version=0,mic,recorder,timeout,playback,lang,index,model,recording,report,busy=false;
  function stopPlayer(){
    if(playback){playback.pause();URL.revokeObjectURL(playback.src);playback=null;}
  }
  function clean(){
    version++;
    clearTimeout(timeout);
    if(recorder?.state==='recording')recorder.stop();
    mic?.getTracks().forEach(track=>track.stop());
    stopPlayer();
    mic=recorder=model=recording=report=null;busy=false;
  }
  dialog.onclose=clean;
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&dialog.open)dialog.close();});
  const valid=v=>v===version&&dialog.open;
  const phrase=()=>EDU.phrases.scene(index,lang);
  const note=text=>by('voiceNote').textContent=text;
  function controls(){
    for(const id of ['voiceExample','voiceNext','voiceRecord','voiceMine','voiceCheck'])
      by(id).disabled=busy||!!mic&&id!=='voiceRecord';
    by('voiceMine').hidden=!recording;
    by('voiceCheck').hidden=!recording||!!report;
    by('voiceRecord').textContent=mic?t('Остановить запись','Stop recording'):recording?t('Записать ещё раз','Record again'):t('Записать голос','Record voice');
  }
  function play(blob){
    stopPlayer();
    playback=new Audio(URL.createObjectURL(blob));
    const v=version;
    playback.play().catch(()=>{if(valid(v))note(t('Не удалось воспроизвести. Нажми ещё раз.','Tap again to play.'));});
  }
  async function example(){
    if(model)return play(model.blob);
    const v=version;
    busy=true;controls();stopPlayer();
    note(t('Готовлю образец…','Preparing audio…'));
    try{
      const {data,error}=await supabaseClient.functions.invoke('ai-tutor',{body:{
        action:'speech',initData:tg.initData,text:phrase().text
      }});
      if(!valid(v))return;
      if(error||!data?.audio)throw Error();
      const blob=new Blob([Uint8Array.from(atob(data.audio),c=>c.charCodeAt(0))],{type:data.mimeType||'audio/mpeg'});
      const signal=await measure(blob);
      if(!valid(v))return;
      model={blob,signal};play(blob);note('');
      if(report)feedback();
    }catch{if(valid(v))note(t('Образец недоступен. Можно проверить запись без него.','Sample unavailable. You can still check your recording.'));}
    finally{if(valid(v)){busy=false;controls();}}
  }
  async function record(){
    if(mic){if(recorder.state==='recording')recorder.stop();return;}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return note(t('Для записи открой приложение в браузере с поддержкой микрофона.','Use a browser with microphone support.'));
    const v=version;
    stopPlayer();busy=true;controls();note(t('Разреши доступ к микрофону','Allow microphone access'));
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(!valid(v)){stream.getTracks().forEach(track=>track.stop());return;}
      mic=stream;
      const parts=[],r=recorder=new MediaRecorder(stream);
      r.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
      r.onstop=()=>{
        stream.getTracks().forEach(track=>track.stop());
        if(!valid(v))return;
        clearTimeout(timeout);mic=recorder=null;
        const blob=new Blob(parts,{type:r.mimeType||parts[0]?.type||'audio/webm'});
        recording=blob.size&&blob.size<7*1024*1024?blob:null;
        note(recording?t('Прослушай запись или отправь на проверку.','Listen or submit for review.'):t('Попробуй записать заново.','Record again.'));
        controls();
      };
      r.onerror=()=>{if(valid(v)){stream.getTracks().forEach(track=>track.stop());note(t('Ошибка записи','Recording failed'));}};
      r.start();report=recording=null;by('voiceFeedback').replaceChildren();
      note(t('Говори · до 12 секунд','Speak · up to 12 seconds'));
      timeout=setTimeout(()=>{if(valid(v)&&r.state==='recording')r.stop();},12000);
    }catch{
      if(valid(v)){mic?.getTracks().forEach(track=>track.stop());mic=recorder=null;note(t('Проверь разрешение на микрофон.','Check your microphone permission.'));}
    }finally{if(valid(v)){busy=false;controls();}}
  }
  function feedback(){
    const {transcript,signal}=report,ref=model?.signal;
    const {matched,total,extra,missed}=compare(phrase().text,transcript,lang);
    const secs=n=>n.toFixed(1)+t(' с',' s');
    const pitch=d=>d==null?'—':['↘','→','↗'][d+1];
    let html=`<h3>${t('Распознано','Recognized')} · ${matched} / ${total}</h3><p>${esc(transcript)}</p>`;
    const tips=[];
    if(missed.length)tips.push(t('Повтори отдельно «','Try saying “')+missed.join(lang==='zh'?'':' ')+t('», затем всю фразу.','” separately, then the whole phrase.'));
    if(extra)tips.push(t('Лишних слов или знаков при распознавании · ','Extra words or characters recognized · ')+extra);
    if(signal){
      html+=`<p>${t('Длительность','Duration')} · ${secs(signal.seconds)}${ref?' / '+secs(ref.seconds)+t(' в образце',' sample'):''}<br>${t('Паузы от 0,3 с','Pauses ≥ 0.3 s')} · ${signal.pauses}</p>`;
      if(signal.pauses>(ref?.pauses??0))tips.push(t('Соедини слова в одну короткую реплику.','Try joining the words in one short breath.'));
      if(!ref)tips.push(t('Прослушай образец для сравнения темпа.','Play the sample to compare pace.'));
      else if(!missed.length&&!extra){
        if(signal.seconds>ref.seconds*1.35)tips.push(t('Попробуй чуть быстрее, сохраняя чёткость.','Try a little faster while keeping words clear.'));
        if(signal.seconds<ref.seconds*.7)tips.push(t('Замедлись и проговори окончания.','Slow down and articulate the endings.'));
        if(signal.direction!=null&&ref.direction!=null){
          html+=`<p>${t('Тон от начала к концу','Pitch movement')} · ${pitch(signal.direction)} · ${t('образец','sample')} ${pitch(ref.direction)}</p>`;
          if(signal.direction!==ref.direction)tips.push(t('Послушай, как меняется высота голоса к концу фразы.','Listen to how pitch changes by the end.'));
        }
      }
    }else tips.push(t('Браузер не смог измерить звук. Доступно сравнение слов.','Audio analysis unavailable. Comparing words only.'));
    html+=`<p>${esc(tips.join(' ')||t('Фраза распознана целиком. Теперь скажи её без подсказки.','All words matched. Now say it from memory.'))}</p>
      <small>${t('Это ориентир. Распознавание может ошибаться и не оценивает отдельные звуки.','An estimate. Recognition can be wrong and does not grade individual sounds.')}</small>`;
    by('voiceFeedback').innerHTML=html;
  }
  async function check(){
    if(report||!recording||busy)return;
    const v=version;
    stopPlayer();busy=true;controls();note(t('Проверяю запись…','Checking audio…'));
    try{
      const signal=await measure(recording);
      if(!valid(v))return;
      if(signal===null)return note(t('Слишком тихо или коротко. Запиши всю фразу ещё раз.','Too quiet or short. Record the full phrase again.'));
      const form=new FormData();
      form.append('initData',tg.initData);
      form.append('context',JSON.stringify({mode:'pronunciation',language:lang}));
      form.append('audio',recording,recording.type.includes('mp4')?'practice.m4a':'practice.webm');
      const {data,error}=await supabaseClient.functions.invoke('ai-tutor',{body:form});
      if(!valid(v))return;
      if(error||!data?.success||!data.transcript?.trim())throw Error();
      report={signal,transcript:data.transcript};note('');feedback();
      by('voiceFeedback').scrollIntoView({block:'nearest'});
    }catch{if(valid(v))note(t('Не удалось проверить. Проверь соединение и лимит EDU AI.','Check your connection and EDU AI allowance.'));}
    finally{if(valid(v)){busy=false;controls();by('voiceCheck').hidden=!!report;}}
  }
  function draw(){
    const s=phrase();
    dialog.innerHTML=`<div class="journey-top"><b id="voiceTitle">${t('Произношение','Pronunciation')} · ${index+1}/32</b><button aria-label="${t('Закрыть','Close')}" id="voiceClose">×</button></div>
      <h2>${esc(s.text)}</h2><p>${esc(s.pinyin)} ${esc(eduInterfaceLanguage==='en'?s.en:s.ru)}</p>
      <div class="voice-pair"><button id="voiceExample">▷ ${t('Образец','Example')}</button><button id="voiceNext">${t('Другая фраза','Next phrase')} →</button></div>
      <button id="voiceRecord" class="primary"></button>
      <p role="status" id="voiceNote"></p>
      <div class="voice-pair"><button id="voiceMine">▷ ${t('Мой голос','My voice')}</button><button id="voiceCheck">${t('Проверить','Check')}</button></div>
      <div id="voiceFeedback" aria-live="polite"></div><small>${t('Кнопка «Проверить» отправляет запись в EDU AI для распознавания. Одна проверка расходует один запрос.','Check sends your recording to EDU AI for transcription and uses one request.')}</small>`;
    by('voiceClose').onclick=()=>dialog.close();
    by('voiceExample').onclick=example;
    by('voiceNext').onclick=()=>{clean();index=(index+1)%EDU.phrases.count;draw();};
    by('voiceRecord').onclick=record;
    by('voiceMine').onclick=()=>play(recording);
    by('voiceCheck').onclick=check;
    controls();dialog.scrollTop=0;
  }
  function open(language){
    if(!eduPremiumAccessActive){
      const from=document.querySelector('.page.active')?.id||'home';
      return EDU.membership.offer(()=>{showPage(from);open(language);});
    }
    clean();eduAiStopSpeaking();EDU.lessonEngine.stopSpeaking();
    lang=language;
    const p=EDU.journey.context(lang);
    index=p?.last??(p?.goal||0)*8;
    draw();dialog.showModal();
  }
  EDU.pronunciation={open,compare,analyse};
})();
