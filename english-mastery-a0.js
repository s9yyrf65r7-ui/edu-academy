/* EDU Academy English Mastery — introductory A0 foundations. */
(function(){'use strict';
const EDU=window.EDU=window.EDU||{};
const catalog=EDU.authoredCurriculum=EDU.authoredCurriculum||{};
catalog.en=catalog.en||{};
const rows=[
  [
    "Алфавит: A–G",
    "Английские буквы и их названия",
    "В английском алфавите 26 букв. У буквы есть название и звуки, которые она может обозначать в словах. Сейчас учим только названия. Слушай и повторяй, не пытайся читать слова по названию букв.",
    "A — это название буквы, а не единственный звук, который она обозначает.",
    "A|a;B|b;C|c;D|d;E|e;F|f;G|g",
    "letter — буква;alphabet — алфавит;name — название",
    "letters"
  ],
  [
    "Алфавит: H–N",
    "Заглавные и строчные буквы",
    "У каждой буквы есть заглавная и строчная форма. В аудировании ты услышишь название буквы. H называется aitch, J — jay, K — kay.",
    "I — заглавная буква; l — строчная буква L. Они выглядят похоже, но различаются.",
    "H|h;I|i;J|j;K|k;L|l;M|m;N|n",
    "capital letter — заглавная буква;small letter — строчная буква;spell — произносить по буквам",
    "letters"
  ],
  [
    "Алфавит: O–U",
    "Распознавание букв",
    "Продолжай знакомиться с названиями букв. Q обычно называется cue, R — ar, U — you. Название буквы не всегда совпадает с её звуком в слове.",
    "P и Q — разные буквы, а не варианты одной.",
    "O|o;P|p;Q|q;R|r;S|s;T|t;U|u",
    "listen — слушать;repeat — повторять;write — писать",
    "letters"
  ],
  [
    "Алфавит: V–Z и повторение",
    "Буквы V, W, X, Y, Z",
    "W называется double u, Y — why. Z в британском английском называется zed, в американском — zee. Повтори также буквы, с которыми часто путаются.",
    "V и W — разные буквы; название W состоит из двух слов.",
    "V|v;W|w;X|x;Y|y;Z|z;B|b;D|d",
    "English — английский;British — британский;American — американский",
    "letters"
  ],
  [
    "Первые приветствия",
    "Готовые фразы",
    "Hello и Hi — приветствия. Good morning говорят утром, Good evening — вечером. Goodbye и Bye — прощания. Thank you — спасибо.",
    "Good night обычно говорят при прощании перед сном, а не при встрече.",
    "Hello|Здравствуйте;Hi|Привет;Good morning|Доброе утро;Good evening|Добрый вечер;Goodbye|До свидания;Thank you|Спасибо;See you|До встречи",
    "hello — здравствуйте;morning — утро;evening — вечер",
    "phrases"
  ],
  [
    "Числа от 0 до 6",
    "Читаем и записываем числа",
    "Числа zero, one, two, three, four, five, six нужно запомнить целиком. В этом уроке записывай число английским словом, а не цифрой.",
    "Two — число 2; to — предлог, а не число.",
    "zero|0;one|1;two|2;three|3;four|4;five|5;six|6",
    "zero — ноль;number — число;count — считать",
    "numbers"
  ],
  [
    "Числа от 7 до 13",
    "Числа и произношение",
    "Seven, eight, nine, ten, eleven и twelve имеют собственные формы. Thirteen — тринадцать. Слушай слова целиком.",
    "Thirteen — 13, а не 30.",
    "seven|7;eight|8;nine|9;ten|10;eleven|11;twelve|12;thirteen|13",
    "seven — семь;ten — десять;twelve — двенадцать",
    "numbers"
  ],
  [
    "Числа от 14 до 20",
    "Окончание -teen",
    "Числа 14–19 заканчиваются на -teen. В словах fifteen и eighteen основа меняется. Twenty — двадцать.",
    "Fifteen — 15, fifty — 50.",
    "fourteen|14;fifteen|15;sixteen|16;seventeen|17;eighteen|18;nineteen|19;twenty|20",
    "fourteen — четырнадцать;fifteen — пятнадцать;twenty — двадцать",
    "numbers"
  ],
  [
    "Люди: кто есть кто",
    "Личные местоимения",
    "I — я, you — ты или вы, he — он, she — она, it — оно или это, we — мы, they — они. I всегда пишется с заглавной буквы. Изучаем значения, пока без сложной грамматики.",
    "I пишется заглавной буквой даже внутри предложения.",
    "I|Я;you|Ты или вы;he|Он;she|Она;it|Оно или это;we|Мы;they|Они",
    "person — человек;friend — друг;people — люди",
    "words"
  ],
  [
    "Повседневные слова",
    "Предметы вокруг нас",
    "Запоминай слово вместе с предметом, который оно обозначает. На этом этапе не нужно строить длинные предложения. Сначала научись узнавать знакомые слова на слух и писать их.",
    "Book — книга; notebook — блокнот или тетрадь.",
    "book|Книга;pen|Ручка для письма;table|Стол;chair|Стул;door|Дверь;window|Окно;bag|Сумка",
    "book — книга;door — дверь;bag — сумка",
    "words"
  ],
  [
    "Как представиться",
    "My name is…; I am…",
    "My name is… означает «Меня зовут…». I am… — «Я…». Nice to meet you — «Приятно познакомиться». Это готовые конструкции; грамматику подробно разберём на A1.",
    "My name Anna → My name is Anna.",
    "My name is Anna|Меня зовут Анна;I am Alex|Я Алекс;What is your name?|Как тебя зовут?;Nice to meet you|Приятно познакомиться;I am a student|Я студент;I am from Moscow|Я из Москвы;Where are you from?|Откуда ты?",
    "name — имя;student — студент;from — из",
    "phrases"
  ],
  [
    "Просьбы и вежливое общение",
    "Готовые фразы для разговора",
    "Please смягчает просьбу. Sorry — извините, Excuse me — способ привлечь внимание. I don't understand помогает сказать, что ты не понимаешь. Speak slowly, please — просьба говорить медленно.",
    "Thank you — спасибо, а You're welcome — ответ на благодарность.",
    "Please|Пожалуйста (в просьбе);Sorry|Извините (за ошибку);Excuse me|Извините (чтобы привлечь внимание);I don't understand|Я не понимаю;Speak slowly, please|Говорите медленно, пожалуйста;Can you help me?|Вы можете мне помочь?;You're welcome|Не за что",
    "please — пожалуйста;slowly — медленно;help — помощь/помогать",
    "phrases"
  ]
];
const tidy=s=>String(s).trim();
const alternate=(s)=>Array.from(new Set([s,s.replace(/\bI am\b/g,"I'm").replace(/\bWhat is\b/g,"What's"),s.replace(/\bdon't\b/g,"do not").replace(/\bYou're\b/g,"You are")]));
catalog.en.A0=rows.map(([title,formula,theory,mistake,raw,words,kind],index)=>{
 const pairs=raw.split(';').map(x=>x.split('|').map(tidy));
 const id='en_mastery_v2_a0_'+String(index+1).padStart(2,'0');
 const vocab=words.split(';');
 const letters=kind==='letters',numbers=kind==='numbers';
 const examples=pairs.map(([en,ru])=>en+' — '+ru);
 const exercises=[];
 pairs.forEach(([en,ru],i)=>{
  const others=pairs.filter((_,j)=>j!==i).slice(0,3);
  const explanation=letters?'Заглавная буква '+en+', строчная — '+ru+'.':en+' — '+ru+'.';
  exercises.push(
   {id:id+'_choose_'+i,type:'choice',skill:'vocabulary',prompt:letters?'Какая строчная буква соответствует '+en+'?':numbers?'Как по-английски пишется число '+ru+'?':'Как по-английски: '+ru+'?',options:letters?[ru,...others.map(p=>p[1])]:[en,...others.map(p=>p[0])],answer:letters?ru:en,explanation,masteryStages:['learn']},
   {id:id+'_write_'+i,type:'translate',skill:'writing',prompt:letters?'Напиши строчную букву для '+en+':':numbers?'Напиши число '+ru+' английским словом:':'Переведи на английский: '+ru,answer:letters?ru:en,accept:letters?[ru]:alternate(en),explanation,hint:letters?'Используй английскую раскладку.':numbers?'Напиши слово, а не цифру.':formula,masteryStages:['practice']},
   {id:id+'_listen_'+i,type:'listening',skill:'listening',prompt:'Прослушай '+(letters?'название буквы':numbers?'число':'выражение')+' №'+(i+1)+' и выбери ответ.',audioText:letters?'Letter '+en:en,options:letters?[en,...others.map(p=>p[0])]:[ru,...others.map(p=>p[1])],answer:letters?en:ru,explanation,masteryStages:['challenge']}
  );
  if(!letters&&!numbers&&en.includes(' ')) exercises.push({id:id+'_order_'+i,type:'word_order',skill:'grammar',prompt:'Составь фразу: '+ru,words:en.replace(/[.?!,]/g,'').split(/\s+/),answer:en,accept:alternate(en),explanation,masteryStages:['learn','practice']});
 });
 if(!letters&&!numbers) {
  const [en,ru]=pairs[0];
  exercises.push({id:id+'_speak',type:'speaking',skill:'speaking',prompt:'Произнеси: '+en,answer:en,accept:alternate(en),explanation:'Повтори фразу: '+en+' — '+ru,masteryStages:['challenge']});
 }
 return {id,title,level:'A0',unitIndex:index,theory,grammar:formula,vocab,canDo:'Освоить тему «'+title+'».',lessonGuide:{goal:'После урока ты сможешь узнавать и записывать изученные выражения или символы.',sections:[{title:'Объяснение',body:theory,formula,examples}],mistakes:[mistake]},exercises};
});
})();