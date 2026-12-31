// Only the first lesson ships with the public application.
(function(){
 'use strict';
 const E=window.EDU,by=id=>document.getElementById(id);
 const t=(ru,en)=>eduInterfaceLanguage==='en'?en:ru;
 const chapters=[{"at": 0, "name": "Собираем первую фразу", "en": "Your first sentence"}, {"at": 106.75, "name": "Добавляем место", "en": "Adding a place"}, {"at": 184.85, "name": "Чашка или яблоко?", "en": "A cup or an apple?"}, {"at": 252.55, "name": "Проверка без подсказок", "en": "Quick review"}, {"at": 306.25, "name": "Соединяем две мысли", "en": "Joining two thoughts"}, {"at": 527.412, "name": "Дома и домой", "en": "At home or home?"}, {"at": 634.256, "name": "Практика перевода", "en": "Translation practice"}, {"at": 688.493, "name": "Место и время", "en": "Place and time"}, {"at": 796.015, "name": "Что ты делаешь утром?", "en": "Your morning"}, {"at": 848.276, "name": "Одна чашка или две?", "en": "One cup or two?"}, {"at": 1018.641, "name": "Что тебе нравится?", "en": "What you like"}, {"at": 1097.407, "name": "Что нравится делать?", "en": "What you like to do"}, {"at": 1203.589, "name": "Найди три ошибки", "en": "Spot three errors"}, {"at": 1295.938, "name": "Пойми на слух", "en": "Listening practice"}, {"at": 1372.379, "name": "Расскажи о себе", "en": "Talk about yourself"}, {"at": 1433.555, "name": "От двух слов к десяти", "en": "From two words to ten"}];
 const course=[
   {id:1,duration:1500,chapters,ru:'Как рассказать о своём дне',en:'Talk about your day'},
   {id:2,duration:1500,ru:'Он и она. Как меняется глагол',en:'He and she. Verb endings',chapters:[{"at":0.0,"name":"Говорим о других","en":"Talking about others"},{"at":90.327,"name":"Он, она и имена","en":"He, she and names"},{"at":152.392,"name":"Один или несколько?","en":"One or more?"},{"at":250.322,"name":"Что значит it?","en":"What does it mean?"},{"at":315.787,"name":"Два звука буквы S","en":"Two sounds of S"},{"at":389.049,"name":"Два действия","en":"Two actions"},{"at":460.374,"name":"Заказ в кафе","en":"A café order"},{"at":532.96,"name":"Смотрим фильмы","en":"Watching films"},{"at":630.222,"name":"По дороге домой","en":"On the way home"},{"at":732.19,"name":"Study и play","en":"Study and play"},{"at":903.802,"name":"Особая форма has","en":"The special form has"},{"at":1003.014,"name":"Мне нравится читать","en":"I like reading"},{"at":1111.216,"name":"Найди три ошибки","en":"Spot three mistakes"},{"at":1212.216,"name":"Пойми на слух","en":"Listening practice"},{"at":1284.924,"name":"Пересказ","en":"Retelling"},{"at":1355.901,"name":"Твой рассказ","en":"Your story"}]},
   {id:3,duration:1500,ru:'Как сказать «нет» с don’t и doesn’t',en:'Saying no with don’t and doesn’t',chapters:[{"at":0.0,"name":"Отказ в кафе","en":"At the café"},{"at":77.457,"name":"Do not и don’t","en":"Do not and don’t"},{"at":160.665,"name":"Говорим про других","en":"Talking about others"},{"at":240.328,"name":"Куда исчезает S?","en":"Where did the S go?"},{"at":314.614,"name":"Знакомимся с doesn’t","en":"Meet doesn’t"},{"at":396.323,"name":"Один друг или друзья?","en":"One friend or several?"},{"at":516.712,"name":"Watch, study, go","en":"Watch, study, go"},{"at":640.274,"name":"Has или have?","en":"Has or have?"},{"at":722.042,"name":"Мне не нравится","en":"I don’t like it"},{"at":839.49,"name":"Сахар и молоко","en":"Sugar and milk"},{"at":925.225,"name":"Кто работает в выходные?","en":"Who works weekends?"},{"at":1003.363,"name":"А я нет","en":"But I don’t"},{"at":1086.63,"name":"Исправляем ошибки","en":"Correct the mistakes"},{"at":1202.975,"name":"Собираем фразу","en":"Build a sentence"},{"at":1245.334,"name":"Тренируем слух","en":"Listening practice"},{"at":1320.662,"name":"Твой рассказ","en":"Your story"},{"at":1409.503,"name":"Проверка без подсказок","en":"Final challenge"}]},
   {id:4,duration:1500,ru:'Как задавать вопросы с do и does',en:'Asking questions with do and does',chapters:[{"at":0,"name":"Вопрос в кафе","en":"At the café"},{"at":85.858,"name":"Кто здесь работает?","en":"Who works here?"},{"at":180.987,"name":"Собери вопрос с do","en":"Build a question with do"},{"at":272.051,"name":"Do или does?","en":"Choosing do or does"},{"at":363.491,"name":"Да или нет?","en":"Short answers"},{"at":456.375,"name":"Короткий ответ с does","en":"Answering with does"},{"at":551.016,"name":"Привычки и время","en":"Everyday routines"},{"at":655.836,"name":"У вас есть…?","en":"Asking with have"},{"at":747.12,"name":"Вопрос об автобусе","en":"Catching the bus"},{"at":846.585,"name":"Спроси про расписание","en":"Checking the timetable"},{"at":952.235,"name":"А если действие — do?","en":"When do is the main verb"},{"at":1060.844,"name":"Ловушка с глаголом be","en":"Do or are?"},{"at":1158.902,"name":"Исправь три ошибки","en":"Fix three mistakes"},{"at":1241.061,"name":"Пойми на слух","en":"Listening challenge"},{"at":1319.626,"name":"Разговор у стойки","en":"At the counter"},{"at":1412.848,"name":"Без подсказок","en":"Final challenge"}]}
 ];
 const first=course[0],player=by('lessonFilm'),play=by('videoPlay'),message=by('videoState');
 const icon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="currentColor" d="M6 4.7a1.7 1.7 0 0 1 2.6-1.4l12 7.3a1.7 1.7 0 0 1 0 2.8l-12 7.3A1.7 1.7 0 0 1 6 19.3Z"/></svg>';
 const book='<svg viewBox="0 0 24 24" class="line-icon" aria-hidden="true"><use href="#symbol-book"/></svg>';
 const lock='<svg viewBox="0 0 24 24" class="line-icon" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 1 1 10 0v3"/></svg>';
 const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const visible=()=>by('videoLessons').classList.contains('active');
 let session=null,film=first,revision=0,lastSaved=-1,rate=1;
 // The small player needs the whole board. Put optional captions below the frame.
 const captionLine=document.createElement('div');
 captionLine.className='vl-caption';captionLine.hidden=true;
 message.before(captionLine);
 let captionsOn=false,nativeFullscreen=false;
 function syncCaptions(){
   const track=player.querySelector('track')?.track;
   const full=nativeFullscreen||document.fullscreenElement===player||document.webkitFullscreenElement===player;
   const inline=Boolean(track&&captionsOn&&!full);
   if(track){
     const wanted=captionsOn?(full?'showing':'hidden'):'disabled';
     if(track.mode!==wanted)track.mode=wanted;
   }
   captionLine.hidden=!inline;
   captionLine.textContent=inline?Array.from(track.activeCues||[]).map(c=>c.text).join(' '):'';
 }
 document.addEventListener('fullscreenchange',syncCaptions);
 document.addEventListener('webkitfullscreenchange',syncCaptions);
 player.addEventListener('webkitbeginfullscreen',()=>{nativeFullscreen=true;syncCaptions();});
 player.addEventListener('webkitendfullscreen',()=>{nativeFullscreen=false;syncCaptions();});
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
   data.last=film.id;data.updated=Date.now();
   try{localStorage.setItem(key(),JSON.stringify(data));lastSaved=time;}catch{}
 }
 function suggested(){
   if(!eduPremiumAccessActive)return first;
   const state=progress(),last=course.find(x=>x.id===state.last);
   if(last&&position(last)>0)return last;
   if(last&&state[last.id]?.done&&course[last.id]&&!state[last.id+1]?.done)return course[last.id];
   return course.find(x=>position(x)>0)||course.find(x=>!state[x.id]?.done)||first;
 }
 function playLabel(item=first){
   const from=position(item);
   if(from)return t('Продолжить с ','Resume at ')+clock(from);
   return progress()[item.id]?.done?t('Смотреть ещё раз','Watch again'):item===first?t('Смотреть бесплатно','Watch for free'):t('Смотреть урок','Play lesson');
 }
 const tabs=video=>`<div class="vl-tabs" role="group" aria-label="${t('Формат обучения','Study mode')}">
   <button type="button" data-mode="practice" aria-pressed="${!video}">${book}${t('Упражнения','Exercises')}</button>
   <button type="button" data-mode="video" aria-pressed="${video}">${icon}${t('Видеоуроки','Video lessons')}</button>
 </div>`;
 function home(){
   const item=suggested(),watched=position(item),done=progress()[item.id]?.done;
   by('videoStart').innerHTML=tabs(false)+`
     <button type="button" class="vl-recommend" data-start>
       <span class="vl-copy"><span class="vl-small">${t('Английский','English')} A1 · ${t('Урок','Lesson')} ${item.id} · 25:00</span>
       <strong>${watched?t('Продолжим урок?','Continue watching?'):done?t('Повторим урок?','Review the lesson?'):item===first?t('Начни с видео','Start with a video'):t('Следующий урок','Next lesson')}</strong>
       <span>${t(item.ru,item.en)}</span>
       <b>${icon}${playLabel(item)}</b></span>
       <span class="vl-still"><img src="english-01.webp" alt="" width="640" height="360"></span>
       <i style="width:${100*watched/1500}%"></i>
     </button>`;
 }
 function head(){
   by('videoHead').innerHTML=tabs(true)+`<div class="vl-heading"><h1>${t('Видеоуроки','Video lessons')}</h1><span>${t('Английский','English')} A1</span></div>`;
 }
 function row(item){
   const unlocked=item===first||eduPremiumAccessActive;
   const state=progress()[item.id];
   const label=(item===first?t('Бесплатно','Free'):'Premium')+(unlocked&&position(item)?' · '+t('с ','at ')+clock(position(item)):unlocked&&state?.done?' · ✓':' · 25:00');
   const inner=`<span class="vl-kind">${item.id===1||eduPremiumAccessActive?icon:lock}</span>
     <span><small>${t('Урок ','Lesson ')}${item.id} · ${label}</small><strong>${t(item.ru,item.en)}</strong></span>`;
   return `<button type="button" class="vl-row" data-lesson="${item.id}">${inner}</button>`;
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
       <button data-cc type="button" aria-pressed="${captionsOn}" aria-label="${t('Субтитры','Captions')}">CC</button>
       <button data-full type="button" aria-label="${t('На весь экран','Full screen')}"><svg class="line-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></button>
     </div>
     <div class="vl-next">${course.filter(x=>x!==film).map(row).join('')}
       ${film===first?`<p>${t('Первый урок бесплатный. Уроки 2–4 доступны с Premium.','Lesson one is free. Lessons 2–4 are included with Premium.')}</p>`:''}
     </div>
     ${list.length?`<h2 class="vl-chapterTitle">${t('Главы','Chapters')} <span>${list.length}</span></h2>
     <div class="vl-chapters">${list.map(c=>`<button type="button" data-at="${c.at}"><span>${clock(c.at)}</span>${t(c.name,c.en)}</button>`).join('')}</div>`:''}
     <button class="vl-to-practice" type="button" data-mode="practice">${t('Перейти к упражнениям','Go to exercises')}</button>`;
   play.innerHTML=icon+' '+playLabel(film);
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
     revision++;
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
   if(item===first||!visible())return;
   if(!tg?.initData||!supabaseClient){status(t('Открой урок в Telegram.','Open this lesson in Telegram.'));return;}
   const id=++revision;
   if(session)player.pause();
   status(t('Проверяем доступ…','Checking access…'));
   try{
     const {data,error}=await supabaseClient.functions.invoke('lesson-video',{body:{initData:tg.initData,lesson:item.id}});
     if(id!==revision||!visible())return;
     if(data?.premiumRequired){E.membership.offer(()=>{showPage('videoLessons');paid(item,at);});return;}
     if(error||!data?.url||!data.url.startsWith(SUPABASE_URL+'/storage/v1/object/sign/edu-videos/'))throw Error();
     release();film=item;player.replaceChildren();player.removeAttribute('poster');
     player.crossOrigin='anonymous';
     const current=prepare(at);
     if(data.captions?.startsWith(SUPABASE_URL+'/storage/v1/object/sign/edu-videos/'))addTrack(data.captions);
     player.src=data.url;syncCaptions();panel();requestPlay(current);
     player.scrollIntoView({block:'nearest'});
   }catch{if(id===revision)status(t('Урок временно недоступен. Попробуй позже.','This lesson is unavailable. Try again later.'));}
 }
 function addTrack(src){
   const track=document.createElement('track');
   track.kind='subtitles';track.label='Русский + English';track.srclang='ru';track.src=src;
   player.append(track);
   track.track.addEventListener('cuechange',()=>{if(captionsOn&&track.isConnected&&!captionLine.hidden)syncCaptions();});
   track.addEventListener('error',()=>{
     if(!track.isConnected)return;
     captionsOn=false;syncCaptions();
     by('videoPanel').querySelector('[data-cc]')?.setAttribute('aria-pressed','false');
     status(t('Не удалось загрузить субтитры.','Could not load captions.'));
   });
   syncCaptions();
 }
 function showFirst(){
   revision++;
   if(film!==first){release();player.replaceChildren();player.removeAttribute('crossorigin');}
   status();
   film=first;
   player.poster='english-01.webp';
   if(!player.querySelector('track'))addTrack('english-01.vtt');
   play.onclick=()=>begin(position(film));
   panel();
 }
 function playFirst(){
   if(!visible())showPage('videoLessons');
   showFirst();begin(position(film));
 }
 function openLesson(item){
   if(!visible())showPage('videoLessons');
   if(item===first)playFirst();else paid(item,position(item));
 }
 function pageChanged(page,previous){
   if(previous==='videoLessons'&&page!==previous){release();player.replaceChildren();syncCaptions();home();}
   if(page==='videoLessons'&&page!==previous){head();showFirst();}
   if(page==='home')home();
 }
 function accessChanged(){
   home();
   if(film!==first&&!eduPremiumAccessActive)showFirst();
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
   }else if(b.hasAttribute('data-start'))openLesson(suggested());
 }
 by('videoStart').onclick=toggle;
 by('videoHead').onclick=toggle;
 by('videoPanel').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if('mode' in d){toggle(e);return;}
   if('lesson' in d){
     const item=course.find(c=>c.id===Number(d.lesson));
     if(item)openLesson(item);
   }
   // Round forward to the first full video frame in the new chapter.
   if('at' in d){begin(Math.ceil(Number(d.at)*8)/8);player.scrollIntoView({block:'nearest'});}
   if('jump' in d)begin((session?.pending??(session?player.currentTime:position(film)))+Number(d.jump));
   if('speed' in d){
     const rates=[.75,1,1.25,1.5,2];
     rate=rates[(rates.indexOf(rate)+1)%rates.length];player.playbackRate=rate;b.textContent=rate+'×';
   }
   if('cc' in d){
     const track=player.querySelector('track')?.track;
     if(!track){status(t('Субтитры недоступны.','Captions unavailable.'));return;}
     captionsOn=!captionsOn;
     for(const other of Array.from(player.textTracks))if(other.kind==='subtitles'||other.kind==='captions')other.mode='disabled';
     syncCaptions();
     b.setAttribute('aria-pressed',String(captionsOn));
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
 player.addEventListener('ended',()=>{
   if(!session)return;
   save(true,true);
   const practice=[
     ['Расскажи о своём дне в трёх фразах.','Describe your day in three sentences.'],
     ['Расскажи, что твой друг делает утром.','Describe your friend’s morning.'],
     ['Назови две вещи, которые ты не делаешь по утрам.','Name two things you don’t do in the morning.'],
     ['Задай два вопроса о привычках друга.','Ask two questions about your friend’s habits.']
   ];
   status(t('Урок пройден. ','Lesson complete. ')+t(...practice[film.id-1]));
   panel();home();
 });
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
   const item=course.find(x=>target==='video'+x.id);
   if(!item||!by('home').classList.contains('active'))return;
   showPage('videoLessons');
   if(item!==first)openLesson(item);
 },{once:true});
})();
