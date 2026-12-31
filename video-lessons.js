// Only the first lesson ships with the public application.
(function(){
 'use strict';
 const E=window.EDU,by=id=>document.getElementById(id);
 const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
 const chapters=[{"at": 0, "name": "Собираем первую фразу", "en": "Your first sentence"}, {"at": 106.75, "name": "Добавляем место", "en": "Adding a place"}, {"at": 184.85, "name": "Чашка или яблоко?", "en": "A cup or an apple?"}, {"at": 252.55, "name": "Проверка без подсказок", "en": "Quick review"}, {"at": 306.25, "name": "Соединяем две мысли", "en": "Joining two thoughts"}, {"at": 527.412, "name": "Дома и домой", "en": "At home or home?"}, {"at": 634.256, "name": "Практика перевода", "en": "Translation practice"}, {"at": 688.493, "name": "Место и время", "en": "Place and time"}, {"at": 796.015, "name": "Что ты делаешь утром?", "en": "Your morning"}, {"at": 848.276, "name": "Одна чашка или две?", "en": "One cup or two?"}, {"at": 1018.641, "name": "Что тебе нравится?", "en": "What you like"}, {"at": 1097.407, "name": "Что нравится делать?", "en": "What you like to do"}, {"at": 1203.589, "name": "Найди три ошибки", "en": "Spot three errors"}, {"at": 1295.938, "name": "Пойми на слух", "en": "Listening practice"}, {"at": 1372.379, "name": "Расскажи о себе", "en": "Talk about yourself"}, {"at": 1433.555, "name": "От двух слов к десяти", "en": "From two words to ten"}];
 const course=[
   {id:1,duration:1500,chapters,ru:'Как рассказать о своём дне',en:'Talk about your day'},
   {id:2,ru:'Он и она. Как меняется глагол',en:'He and she. Verb endings',upcoming:true}
 ];
 const first=course[0],player=by('lessonFilm'),play=by('videoPlay'),message=by('videoState');
 const icon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="currentColor" d="M6 4.7a1.7 1.7 0 0 1 2.6-1.4l12 7.3a1.7 1.7 0 0 1 0 2.8l-12 7.3A1.7 1.7 0 0 1 6 19.3Z"/></svg>';
 const book='<svg viewBox="0 0 24 24" class="line-icon" aria-hidden="true"><use href="#symbol-book"/></svg>';
 const lock='<svg viewBox="0 0 24 24" class="line-icon" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 1 1 10 0v3"/></svg>';
 const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const visible=()=>by('videoLessons').classList.contains('active');
 let session=null,film=first,revision=0,lastSaved=-1,rate=1;
 const key=()=>eduAccountKey('edu_video_v1');
 function progress(){
   try{
     const obj=JSON.parse(localStorage.getItem(key()));
     return obj&&typeof obj==='object'&&!Array.isArray(obj)?obj:{};
   }catch{return {};}
 }
 function position(item){
   const value=Number(progress()[item.id]?.time);
   return value>0&&value<item.duration-1?Math.floor(value):0;
 }
 function save(force=false,done=false){
   if(!session?.started||player.readyState<1||player.seeking)return;
   const time=Math.floor(player.currentTime);
   if(!Number.isFinite(time)||(!force&&Math.abs(time-lastSaved)<8))return;
   if(time<1&&!done&&lastSaved<0)return;
   const data=progress();
   data[film.id]={time:done?0:time,done:done||Boolean(data[film.id]?.done)};
   data.updated=Date.now();
   try{localStorage.setItem(key(),JSON.stringify(data));lastSaved=time;}catch{}
 }
 function playLabel(item=first){
   const from=position(item);
   if(from)return t('Продолжить с ','Resume at ')+clock(from);
   return progress()[item.id]?.done?t('Смотреть ещё раз','Watch again'):t('Смотреть бесплатно','Watch for free');
 }
 const tabs=video=>`<div class="vl-tabs" role="group" aria-label="${t('Формат обучения','Study mode')}">
   <button type="button" data-mode="practice" aria-pressed="${!video}">${book}${t('Упражнения','Exercises')}</button>
   <button type="button" data-mode="video" aria-pressed="${video}">${icon}${t('Видеоуроки','Video lessons')}</button>
 </div>`;
 function home(){
   const watched=position(first),done=progress()[1]?.done;
   by('videoStart').innerHTML=tabs(false)+`
     <button type="button" class="vl-recommend" data-start>
       <span class="vl-copy"><span class="vl-small">${t('Английский','English')} A1 · 25:00</span>
       <strong>${watched?t('Продолжим урок?','Continue watching?'):done?t('Повторим урок?','Review the lesson?'):t('Начни с видео','Start with a video')}</strong>
       <span>${t(first.ru,first.en)}</span>
       <b>${icon}${playLabel()}</b></span>
       <span class="vl-still"><img src="english-01.webp" alt="" width="640" height="360"></span>
       <i style="width:${100*watched/1500}%"></i>
     </button>`;
 }
 function head(){
   by('videoHead').innerHTML=tabs(true)+`<div class="vl-heading"><h1>${t('Видеоуроки','Video lessons')}</h1><span>${t('Английский','English')} A1</span></div>`;
 }
 function row(item){
   const label=item.id===1?t('Бесплатно','Free'):(item.upcoming?t('Скоро · ','Coming soon · '):'')+'Premium';
   const inner=`<span class="vl-kind">${item.id===1||eduPremiumAccessActive?icon:lock}</span>
     <span><small>${t('Урок ','Lesson ')}${item.id} · ${label}</small><strong>${t(item.ru,item.en)}</strong></span>`;
   return item.upcoming?`<div class="vl-row">${inner}</div>`:`<button type="button" class="vl-row" data-lesson="${item.id}">${inner}</button>`;
 }
 function panel(){
   const list=film.chapters||[];
   by('videoPanel').innerHTML=`
     <div class="vl-title"><span>${t('Урок ','Lesson ')}${film.id} · ${clock(film.duration)} · ${film===first?t('Бесплатно','Free'):'Premium'}</span>
     <h2>${t(film.ru,film.en)}</h2></div>
     <div class="vl-tools">
       <button data-jump="-10" type="button" aria-label="${t('Назад на 10 секунд','Back 10 seconds')}">−10 ${t('с','s')}</button>
       <button data-jump="10" type="button" aria-label="${t('Вперёд на 10 секунд','Forward 10 seconds')}">+10 ${t('с','s')}</button>
       <button data-speed type="button" aria-label="${t('Скорость воспроизведения','Playback speed')}">${rate}×</button>
       ${film===first?`<button data-cc type="button" aria-pressed="${player.textTracks[0]?.mode==='showing'}" aria-label="${t('Субтитры','Captions')}">CC</button>`:''}
       <button data-full type="button" aria-label="${t('На весь экран','Full screen')}"><svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></button>
     </div>
     <div class="vl-next">${course.filter(x=>x!==film).map(row).join('')}
       ${film===first?`<p>${t('Первый урок бесплатный. Следующие откроются с Premium по мере выхода.','Lesson one is free. Future lessons will be available with Premium as they are released.')}</p>`:''}
     </div>
     ${list.length?`<h2 class="vl-chapterTitle">${t('Главы','Chapters')} <span>${list.length}</span></h2>
     <div class="vl-chapters">${list.map(c=>`<button type="button" data-at="${c.at}"><span>${clock(c.at)}</span>${t(c.name,c.en)}</button>`).join('')}</div>`:''}
     <button class="vl-to-practice" type="button" data-mode="practice">${t('Перейти к упражнениям','Go to exercises')}</button>`;
   play.innerHTML=icon+' '+(film===first?playLabel(film):t('Смотреть','Play'));
   player.setAttribute('aria-label',t(film.ru,film.en));
   highlight(session?player.currentTime:position(film));
 }
 function highlight(at){
   const buttons=by('videoPanel').querySelectorAll('[data-at]');
   let active=0;
   buttons.forEach((b,i)=>{if(Number(b.dataset.at)<=at+.02)active=i;});
   buttons.forEach((b,i)=>{if(i===active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 }
 function labels(){home();head();panel();}
 function status(s=''){message.textContent=s;message.hidden=!s;}
 function release(){
   revision++;
   if(session){
     save(true,player.ended);
     const old=session;session=null;
     old.abort.abort();player.pause();player.removeAttribute('src');player.load();
     if(old.url)URL.revokeObjectURL(old.url);
   }
   lastSaved=-1;play.hidden=false;status();
 }
 function failure(current){
   if(session!==current)return;
   const at=player.currentTime||current.start;
   release();
   status(t('Не удалось загрузить видео. Проверь соединение и попробуй снова.','Could not load the video. Check your connection and try again.'));
   play.innerHTML=icon+' '+t('Повторить','Try again');
   play.onclick=()=>begin(at);
 }
 const base='video/en01/',codec='video/mp4; codecs="avc1.64001f, mp4a.40.2"';
 const mse=()=>window.MediaSource?.isTypeSupported?.(codec);
 async function getPart(current,file){
   const res=await fetch(base+file,{signal:current.abort.signal});
   if(!res.ok)throw Error('Missing media');
   return res.arrayBuffer();
 }
 // Mobile Safari uses HLS. Other browsers buffer the same fragments from each keyframe.
 function openStream(current){
   const source=new MediaSource(),signal=current.abort.signal;
   let buffer,loaded=new Set(),busy=false;
   // The muxer can put the first frame just after zero. Snap seeks over that gap.
   function alignStart(){
     if(session!==current||!buffer||buffer.updating||!player.readyState)return;
     const at=player.currentTime,ranges=buffer.buffered;
     for(let i=0;i<ranges.length;i++){
       const gap=ranges.start(i)-at;
       if(gap>0&&gap<.28){player.currentTime=ranges.start(i)+.002;return;}
       if(gap<=0&&ranges.end(i)>at)return;
     }
   }
   const segments=[0, 42, 84, 126, 168, 210, 252, 294, 336, 378, 420, 462, 507, 549, 591, 633, 675, 717, 759, 801, 843, 885, 927, 969, 1014, 1056, 1098, 1140, 1182, 1224, 1266, 1308, 1350, 1392, 1434, 1476];
   function wanted(){
     const now=current.pending??player.currentTime;
     let i=segments.length-1;
     while(i>0&&segments[i]>now)i--;
     if(!loaded.has(i))return i;
     if(i+1<segments.length&&segments[i+1]-now<14&&!loaded.has(i+1))return i+1;
     return -1;
   }
   async function pump(){
     if(busy||session!==current||!buffer||buffer.updating||source.readyState!=='open')return;
     alignStart();
     const now=current.pending??player.currentTime;
     for(const i of loaded){
       const start=segments[i],end=segments[i+1]||1500;
       if(end<now-60||start>now+90){
         loaded.delete(i);buffer.remove(start,end);return;
       }
     }
     const i=wanted();
     if(i<0){if(now>1470&&loaded.has(segments.length-1))source.endOfStream();return;}
     busy=true;
     try{
       const data=await getPart(current,'clip-'+String(i).padStart(2,'0')+'.m4s');
       if(session!==current||source.readyState!=='open'||wanted()!==i)return;
       loaded.add(i);buffer.appendBuffer(data);
     }catch{failure(current);}
     finally{busy=false;if(session===current&&!buffer.updating&&wanted()>=0)queueMicrotask(pump);}
   }
   source.addEventListener('sourceopen',async()=>{
     if(buffer){pump();return;}
     try{
       buffer=source.addSourceBuffer(codec);
       source.duration=film.duration;
       buffer.addEventListener('updateend',pump,{signal});
       buffer.addEventListener('error',()=>failure(current),{signal});
       const data=await getPart(current,'init.mp4');
       if(session!==current)return;
       buffer.appendBuffer(data);
       player.addEventListener('timeupdate',pump,{signal});
       player.addEventListener('seeking',()=>{if(source.readyState==='ended')buffer.timestampOffset=buffer.timestampOffset;pump();},{signal});
     }catch{failure(current);}
   },{signal});
   current.url=URL.createObjectURL(source);
   player.src=current.url;
 }
 function requestPlay(current){
   player.playbackRate=rate;
   player.play()?.catch(err=>{
     if(session!==current||err.name==='AbortError')return;
     if(err.name==='NotAllowedError'){status();play.hidden=false;return;}
     if(current.native&&mse())return;
     failure(current);
   });
 }
 function begin(at,forceMse=false){
   if(!visible())return;
   at=Math.min(film.duration-.3,Math.max(0,at));
   if(session){
     if(player.readyState<1)session.pending=at;else player.currentTime=at;
     requestPlay(session);return;
   }
   if(film!==first){paid(film,at);return;}
   const current=prepare(at);
   const native=player.canPlayType('application/vnd.apple.mpegurl');
   if(native&&!forceMse){
     current.native=true;
     player.src=base+'play.m3u8';
   }else if(mse())openStream(current);
   else{failure(current);return;}
   requestPlay(current);
 }
 function prepare(at){
   const current=session={abort:new AbortController(),start:at,pending:at,started:false};
   const signal=current.abort.signal;
   play.hidden=true;
   status(t('Загружаем урок…','Loading lesson…'));
   player.addEventListener('loadedmetadata',()=>{
     if(current.pending>0)player.currentTime=current.pending;
     current.pending=null;player.playbackRate=rate;
   },{once:true,signal});
   player.addEventListener('error',()=>{
     if(current.native&&mse()){
       const next=player.currentTime||current.start;release();begin(next,true);
     }else failure(current);
   },{signal});
   play.onclick=()=>requestPlay(current);
   return current;
 }
 async function paid(item,at){
   if(item.upcoming||item.id===1||!visible())return;
   if(!tg?.initData||!supabaseClient){status(t('Открой урок в Telegram.','Open this lesson in Telegram.'));return;}
   const id=++revision;
   status(t('Проверяем доступ…','Checking access…'));
   try{
     const {data,error}=await supabaseClient.functions.invoke('lesson-video',{body:{initData:tg.initData,lesson:item.id}});
     if(id!==revision||!visible())return;
     if(data?.premiumRequired){E.membership.offer(()=>{showPage('videoLessons');paid(item,at);});return;}
     if(error||!data?.url||!data.url.startsWith(SUPABASE_URL+'/storage/v1/object/sign/edu-videos/'))throw Error();
     release();film=item;panel();player.replaceChildren();player.removeAttribute('poster');
     const current=prepare(at);player.src=data.url;requestPlay(current);
   }catch{if(id===revision)status(t('Урок временно недоступен. Попробуй позже.','This lesson is unavailable. Try again later.'));}
 }
 function showFirst(){
   if(film!==first)release();
   film=first;
   player.poster='english-01.webp';
   if(!player.querySelector('track')){
     const track=document.createElement('track');
     track.kind='subtitles';track.label='Русский + English';track.srclang='ru';track.src='english-01.vtt';
     player.append(track);
   }
   play.onclick=()=>begin(position(film));
   panel();
 }
 function playFirst(){
   if(!visible())showPage('videoLessons');
   showFirst();begin(position(film));
 }
 function pageChanged(page,previous){
   if(previous==='videoLessons'&&page!==previous){release();home();}
   if(page==='videoLessons'&&page!==previous){head();showFirst();}
   if(page==='home')home();
 }
 function accessChanged(){
   if(film!==first&&!eduPremiumAccessActive){release();showFirst();}
   if(visible())panel();
 }
 function toggle(e){
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.mode==='practice'){
     if(visible())showPage('home');
     by('studyHome').scrollIntoView({block:'start'});
   }else if(b.dataset.mode==='video'){
     if(!visible())showPage('videoLessons');
   }else if(b.hasAttribute('data-start'))playFirst();
 }
 by('videoStart').onclick=toggle;
 by('videoHead').onclick=toggle;
 by('videoPanel').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if('mode' in d){toggle(e);return;}
   if('lesson' in d){
     const item=course.find(c=>c.id===Number(d.lesson));
     if(!item||item.upcoming)return;
     if(item===first)playFirst();else paid(item,position(item));
   }
   if('at' in d){begin(+d.at);player.scrollIntoView({block:'nearest'});}
   if('jump' in d)begin((session?.pending??(session?player.currentTime:position(film)))+Number(d.jump));
   if('speed' in d){
     const rates=[.75,1,1.25,1.5,2];
     rate=rates[(rates.indexOf(rate)+1)%rates.length];player.playbackRate=rate;b.textContent=rate+'×';
   }
   if('cc' in d&&player.textTracks[0]){
     const track=player.textTracks[0];track.mode=track.mode==='showing'?'disabled':'showing';
     b.setAttribute('aria-pressed',String(track.mode==='showing'));
   }
   if('full' in d){
     if(!session)begin(position(film));
     try{
       if(player.requestFullscreen)player.requestFullscreen().catch(()=>player.webkitEnterFullscreen?.());
       else if(player.webkitEnterFullscreen)player.webkitEnterFullscreen();
       else status(t('Разверни видео в самом плеере.','Use the player’s full-screen control.'));
     }catch{status(t('Нажми на весь экран после загрузки.','Try full screen after the video loads.'));}
   }
 };
 player.addEventListener('playing',()=>{if(session){session.started=true;status();play.hidden=true;}});
 player.addEventListener('timeupdate',()=>{if(session){save();highlight(player.currentTime);}});
 player.addEventListener('pause',()=>save(true,player.ended));
 player.addEventListener('ended',()=>{save(true,true);status(t('Урок пройден. Расскажи о своём дне в трёх фразах.','Lesson complete. Describe your day in three sentences.'));});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&session){save(true);player.pause();}});
 window.addEventListener('pagehide',()=>save(true));
 E.videos={playFirst,playLabel,labels,pageChanged,accessChanged};
 home();Promise.resolve(window.eduStateReady).then(()=>{
   home();
   if(visible()&&!session)panel();
 });
 // Open the free chapter list from a Telegram post or the shared browser link.
 document.addEventListener('DOMContentLoaded',()=>{
   const params=new URLSearchParams(location.search);
   const target=tg?.initDataUnsafe?.start_param||params.get('tgWebAppStartParam')||params.get('lesson');
   if(target==='video1'&&by('home').classList.contains('active'))showPage('videoLessons');
 },{once:true});
})();
