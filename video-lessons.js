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
   {id:4,duration:1500,ru:'Как задавать вопросы с do и does',en:'Asking questions with do and does',chapters:[{"at":0,"name":"Вопрос в кафе","en":"At the café"},{"at":85.858,"name":"Кто здесь работает?","en":"Who works here?"},{"at":180.987,"name":"Собери вопрос с do","en":"Build a question with do"},{"at":272.051,"name":"Do или does?","en":"Choosing do or does"},{"at":363.491,"name":"Да или нет?","en":"Short answers"},{"at":456.375,"name":"Короткий ответ с does","en":"Answering with does"},{"at":551.016,"name":"Привычки и время","en":"Everyday routines"},{"at":655.836,"name":"У вас есть…?","en":"Asking with have"},{"at":747.12,"name":"Вопрос об автобусе","en":"Catching the bus"},{"at":846.585,"name":"Спроси про расписание","en":"Checking the timetable"},{"at":952.235,"name":"А если действие — do?","en":"When do is the main verb"},{"at":1060.844,"name":"Ловушка с глаголом be","en":"Do or are?"},{"at":1158.902,"name":"Исправь три ошибки","en":"Fix three mistakes"},{"at":1241.061,"name":"Пойми на слух","en":"Listening challenge"},{"at":1319.626,"name":"Разговор у стойки","en":"At the counter"},{"at":1412.848,"name":"Без подсказок","en":"Final challenge"}]},
   {id:5,duration:1500,ru:'Где, когда и во сколько?',en:'Where, when and what time?',chapters:[{"at":0,"name":"Где ты живёшь?","en":"Where do you live?"},{"at":89.565,"name":"Где ты работаешь?","en":"Asking about work"},{"at":186.453,"name":"А где работает она?","en":"Asking about her"},{"at":278.738,"name":"Друг или друзья?","en":"One friend or several?"},{"at":374.013,"name":"Куда мы идём?","en":"Where do we go?"},{"at":464.464,"name":"Когда мы встречаемся?","en":"When do we meet?"},{"at":554.278,"name":"Место или время?","en":"Place or time?"},{"at":644.562,"name":"Во сколько?","en":"What time?"},{"at":732.371,"name":"Когда открывается кафе?","en":"Opening times"},{"at":831.803,"name":"Где находится кафе?","en":"Finding the café"},{"at":924.513,"name":"Где ты сейчас?","en":"Where are you now?"},{"at":1015.766,"name":"Соедини день и время","en":"Day and time"},{"at":1112.186,"name":"Исправь три вопроса","en":"Correct three questions"},{"at":1209.651,"name":"Пойми на слух","en":"Listening challenge"},{"at":1296.428,"name":"Встреча в выходные","en":"Making weekend plans"},{"at":1399.249,"name":"Финальная проверка","en":"Final challenge"}]}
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
 // Supplemental exercises are shown only for the selected, accessible film.
 const reviews=[[[1,"I ___ in a café.","work","works","am work","После I ставим глагол work без окончания.","Use the base form work after I."],[2,"We work ___ a café near the park.","in","to","on","Мы говорим о месте работы внутри кафе. Получается in a café.","In a café describes the place where we work."],[3,"I have ___ cup of tea and ___ apple.","a · an","an · a","a · a","В начале cup слышим согласный звук, поэтому говорим a cup. В начале apple слышим гласный, поэтому говорим an apple.","Cup starts with a consonant sound and apple starts with a vowel sound. Say a cup and an apple."],[5,"I work in a café ___ I study at home.","and","at","in","Слово and соединяет две мысли в одной фразе.","And links the two parts of the sentence."],[6,"After work, I go ___.","home","at home","to home","Когда идём домой, говорим go home. Когда уже дома, говорим at home.","Use go home for movement and at home for location."],[8,"I drink tea ___ the morning.","in","on","at","Запомни целиком сочетание in the morning.","Remember the phrase in the morning."],[10,"I have two ___ of coffee.","cups","cup","a cup","После two ставим существительное во множественном числе. Окончание получает слово cup.","Two needs a plural noun. Add s to cup."],[12,"I like ___ books after work.","to read","read","to reading","После like можно сказать to read или reading. Из этих ответов подходит to read.","Like takes to read or reading. Only to read fits here."]],[[2,"My sister ___ in a café.","works","work","working","My sister можно заменить на she. В Present Simple добавляем s.","My sister means she. Add s to work."],[3,"Max and Anna ___ in London.","live","lives","living","Макс и Анна вместе — это they. Глагол остаётся без окончания.","Max and Anna are two people. Use live with they."],[4,"The café is popular. ___ opens at eight.","It","They","He","Кафе одно. Для него подходит местоимение it.","The café is a single place. Refer to it as it."],[8,"He ___ films on Fridays.","watches","watch","watchs","После ch пишем es. Получается watches.","Add es to verbs ending in ch."],[9,"She ___ home at six.","goes","go","gos","У глагола go с she форма goes. Перед home предлог не нужен.","Use goes with she and no preposition before home."],[10,"Anna ___ English every day.","studies","studys","study","В study перед y стоит согласная. Меняем y на ies.","Study ends in a consonant plus y. Change y to ies."],[10,"Max ___ tennis on Sundays.","plays","plaies","play","В play перед y стоит гласная. Сохраняем y и добавляем s.","Play ends in a vowel plus y. Keep the y and add s."],[11,"My brother ___ a new bike.","has","have","haves","С he, she и it у глагола have особая форма has.","Have changes to has with he, she and it."]],[[2,"I ___ work here.","don’t","doesn’t","am not","С I используем don’t и обычную форму глагола.","Use don’t and the base verb with I."],[3,"My friends ___ drink coffee.","don’t","doesn’t","aren’t","Друзей несколько. С they подходит don’t.","My friends means they. Use don’t."],[5,"Anna ___ work on Saturdays.","doesn’t","don’t","isn’t","Анна — это she. В отрицании действия выбирай doesn’t.","Anna means she. Use doesn’t with a base verb."],[4,"He doesn’t ___ in London.","live","lives","living","Окончание уже учтено в doesn’t. Оставь live без s.","Doesn’t carries the ending. Use live without s."],[7,"She doesn’t ___ TV in the morning.","watch","watches","watching","После doesn’t нужна исходная форма watch.","Use the base form watch after doesn’t."],[8,"Max doesn’t ___ a car.","have","has","having","В утверждении было бы has. В отрицании получается doesn’t have.","Has becomes doesn’t have in the negative."],[9,"«Мне не нравится чай».","I don’t like tea.","I don’t drink tea.","I like tea.","Like говорит о вкусе, а drink — о том, что ты пьёшь.","Like describes a preference. Drink describes an action."],[12,"Anna drinks coffee, but I ___.","don’t","doesn’t","not","Во второй части можно не повторять drink coffee. С I достаточно don’t.","Don’t stands for don’t drink coffee after I."]],[[1,"___ you work here?","Do","Does","Are","Для вопроса о действии с you ставим do перед человеком.","Use do before you to ask about an action."],[2,"Does she ___ here?","work","works","working","После does основной глагол идёт без s.","Use the base verb after does."],[4,"___ Max and Anna live here?","Do","Does","Is","Два имени вместе можно заменить на they. С ними выбирай do.","Max and Anna together mean they. Use do."],[5,"Do you drink tea? — Yes, ___.","I do","you do","I am","Тебя спрашивают с you. Отвечая про себя, смени you на I и сохрани do.","The speaker asks about you. Reply with I and keep do."],[6,"Does Max drink coffee? — No, ___.","he doesn’t","he don’t","he isn’t","Вопрос начинается с does. В коротком отрицательном ответе будет doesn’t.","A question with does takes doesn’t in a short negative answer."],[8,"Does Anna ___ a menu?","have","has","haves","В вопросе с does нужна форма have.","Use have after does."],[9,"___ this bus go to the station?","Does","Do","Is","Один автобус можно заменить на it. Для действия go нужен does.","This bus is a single thing. Ask about its route with does."],[12,"___ she at home?","Is","Does","Do","Вопрос о том, где она находится. Перенеси is из She is at home в начало.","Move is to the front of She is at home."]],[[1,"___ do you live? — In London.","Where","When","What time","Лондон — это место. Вопрос о месте начинается с where.","London is a place. Ask about a place with where."],[3,"Where ___ Anna work?","does","do","is","Anna — это she. После where ставим does, а work оставляем без s.","Anna means she. Use does and keep work in the base form."],[4,"Where ___ your friends work?","do","does","are","Friends во множественном числе. Заменяем на they и выбираем do.","Friends is plural. Use do with they."],[5,"Where does he go after work? — ___.","To the park","At five","On Sunday","Where с глаголом go означает «куда». Нужен ответ с направлением.","Where with go asks about the destination."],[7,"___ do we meet? — On Saturday.","When","Where","Who","В ответе день недели. Чтобы узнать день, спроси when.","Saturday is a day. Ask when to find out the day."],[9,"What time does the café ___?","open","opens","opening","Чтобы узнать точное время, начни с what time. После does выбирай open.","What time asks for a time. Use open after does."],[11,"Where ___ your friends now?","are","do","is","Здесь спрашивают о местонахождении. Слову friends соответствует are.","Use are for the location of more than one person."],[12,"We meet ___ Sunday ___ eleven.","on · at","at · on","in · at","Перед днём недели ставим on, перед точным временем — at.","Use on before a day and at before a clock time."]]];
 let quiz=null;
 const reviewKey=()=>eduAccountKey('edu_video_quiz_v1_'+film.id);
 const bank=()=>reviews[film.id-1];
 function shuffled(values){
   const copy=values.slice();
   for(let i=copy.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1));
     [copy[i],copy[j]]=[copy[j],copy[i]];
   }
   return copy;
 }
 function readQuiz(){
   try{
     const s=JSON.parse(localStorage.getItem(reviewKey()));
     if(!s||!Array.isArray(s.ids)||!s.ids.length||s.ids.length>bank().length||
       new Set(s.ids).size!==s.ids.length||!s.ids.every(n=>Number.isInteger(n)&&bank()[n])||
       !Array.isArray(s.answers)||s.answers.length>s.ids.length||
       !s.answers.every(n=>[0,1,2].includes(n))||
       !Number.isInteger(s.at)||s.at<0||s.at>s.ids.length||s.answers.length<s.at||s.answers.length>s.at+1)return null;
     return s;
   }catch{return null;}
 }
 function storeQuiz(){
   if(!quiz)return;
   try{localStorage.setItem(reviewKey(),JSON.stringify(quiz));}catch{}
 }
 function startQuiz(ids){
   player.pause();
   quiz=ids?{ids,answers:[],at:0}:readQuiz()||{ids:bank().map((_,i)=>i),answers:[],at:0};
   storeQuiz();renderQuiz(true);
 }
 function renderQuiz(focus=false){
   const box=by('videoReview');
   if(!box)return;
   const state=quiz||readQuiz();
   const reviewing=state&&state.ids.length<bank().length;
   const complete=state&&state.at===state.ids.length;
   const total=state?.ids.length||bank().length;
   const heading=reviewing?t('Разбор ошибок','Review mistakes'):t('Практика по уроку','Lesson practice');
   const missed=state?.ids.filter((id,i)=>state.answers[i]>0)||[];
   if(!quiz){
     const label=complete?t('Результат','Results')+' '+(total-missed.length)+'/'+total:
       state?t('Продолжить','Resume')+' '+(state.at+1)+'/'+total:total+t(' заданий',' questions');
     box.innerHTML=`<button type="button" class="vr-open" data-vq="start">${book}<strong>${heading}</strong><span>${label} ›</span></button>`;
     return;
   }
   const progress=Math.min(total,quiz.at+1);
   const close=`<button type="button" data-vq="close" class="vr-close" aria-label="${t('Свернуть практику','Collapse practice')}">×</button>`;
   let body;
   if(complete){
     body=`<h3>${missed.length?t('Верные ответы','Correct answers'):t('Все ответы верны!','All correct!')} · ${total-missed.length}/${total}</h3>
       ${missed.length?`<button type="button" class="vr-main" data-vq="mistakes">${t('Повторить ошибки','Review mistakes')} · ${missed.length}</button>`:''}
       <button type="button" class="vr-replay" data-vq="restart">${t('Пройти все задания ещё раз','Try all questions again')}</button>`;
   }else{
     const [chapter,prompt,correct,a,b,ru,en]=bank()[quiz.ids[quiz.at]];
     const choice=quiz.answers[quiz.at],answered=choice!==undefined;
     const options=[correct,a,b];
     if(!quiz.order||quiz.order.length!==3||!Array.isArray(quiz.order)||![0,1,2].every(n=>quiz.order.includes(n))){
        quiz.order=shuffled([0,1,2]);storeQuiz();
     }
     const answerButtons=quiz.order.map(n=>{
       const style=answered?(n===0?' is-right':n===choice?' is-wrong':''):'';
       const mark=answered?(n===0?'✓ ':n===choice?'× ':''):'';
       return `<button type="button" class="vr-opt${style}" data-vq="choose" data-pick="${n}" ${answered?'disabled':''}>${mark}${options[n]}</button>`;
     }).join('');
     const target=film.chapters[chapter-1];
     const hint=answered?`<div class="vr-hint" role="status"><strong>${choice===0?t('Верно!','Correct!'):t('Правильный ответ — ','Correct answer is ')+correct}</strong> ${t(ru,en)}</div>
       <button type="button" class="vr-replay" data-vq="watch">${icon}${clock(target.at)} · ${t(target.name,target.en)}</button>
       <button type="button" class="vr-main" data-vq="next">${progress===total?t('Показать результат','See results'):t('Дальше','Next')}</button>`:'';
     body=`<div class="vr-meter"><i style="width:${100*quiz.answers.length/total}%"></i></div><h3>${prompt}</h3>${answerButtons}${hint}`;
   }
   box.innerHTML=`<div class="vr-run"><div class="vr-top"><span>${heading} · ${progress}/${total}</span>${close}</div>${body}</div>`;
   if(focus){
      box.focus({preventScroll:true});
      box.scrollIntoView({block:'nearest'});
   }
 }
 function quizAction(button){
   const op=button.dataset.vq;
   if(op==='start'){startQuiz();return;}
   if(!quiz)return;
   if(op==='close'){quiz=null;renderQuiz();return;}
   if(op==='restart'){startQuiz(bank().map((_,i)=>i));return;}
   if(op==='mistakes'){startQuiz(quiz.ids.filter((_,i)=>quiz.answers[i]>0));return;}
   if(quiz.at>=quiz.ids.length)return;
   if(op==='choose'&&quiz.answers.length===quiz.at){
     player.pause();quiz.answers.push(+button.dataset.pick);
   }else if(op==='next'&&quiz.answers.length>quiz.at){
     player.pause();quiz.at++;delete quiz.order;
   }else if(op==='watch'){
     const idx=bank()[quiz.ids[quiz.at]][0]-1;
     begin(Math.ceil(film.chapters[idx].at*8)/8);
     player.scrollIntoView({block:'center'});return;
   }else return;
   storeQuiz();renderQuiz(true);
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
     <div id="videoReview" tabindex="-1" aria-live="polite"></div>
     <div class="vl-next">${course.filter(x=>x!==film).map(row).join('')}
       ${film===first?`<p>${t('Первый урок бесплатный. Уроки 2–5 доступны с Premium.','Lesson one is free. Lessons 2–5 are included with Premium.')}</p>`:''}
     </div>
     ${list.length?`<h2 class="vl-chapterTitle">${t('Главы','Chapters')} <span>${list.length}</span></h2>
     <div class="vl-chapters">${list.map(c=>`<button type="button" data-at="${c.at}"><span>${clock(c.at)}</span>${t(c.name,c.en)}</button>`).join('')}</div>`:''}
     <button class="vl-to-practice" type="button" data-mode="practice">${t('Перейти к упражнениям','Go to exercises')}</button>`;
   renderQuiz();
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
     release();quiz=null;film=item;player.replaceChildren();player.removeAttribute('poster');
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
   quiz=null;film=first;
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
   if(previous==='videoLessons'&&page!==previous){quiz=null;release();player.replaceChildren();syncCaptions();home();}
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
   if('vq' in d){quizAction(b);return;}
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
     ['Задай два вопроса о привычках друга.','Ask two questions about your friend’s habits.'],
     ['Назначь встречу. Уточни место, день и время.','Arrange a meeting. Ask about the place, day and time.']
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
 // Deep links use the same access check as the lesson list.
 document.addEventListener('DOMContentLoaded',()=>{
   const params=new URLSearchParams(location.search);
   const target=tg?.initDataUnsafe?.start_param||params.get('tgWebAppStartParam')||params.get('lesson');
   const item=course.find(x=>target==='video'+x.id);
   if(!item||!by('home').classList.contains('active'))return;
   showPage('videoLessons');
   if(item!==first)openLesson(item);
 },{once:true});
})();
