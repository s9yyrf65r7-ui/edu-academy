/* EDU Academy English Mastery v2 — independent course assembly, browser and server share this file. */
(function(){
'use strict';
const EDU=window.EDU=window.EDU||{};
const catalog=EDU.authoredCurriculum;
if(!catalog||!catalog.en||!Array.isArray(catalog.en.A1))throw new Error('English A1 curriculum missing');
const sources=EDU.englishMasterySource||{};
const text=v=>String(v||'').trim();
const unique=items=>Array.from(new Set(items.map(text).filter(Boolean)));
const phases={
 learn:{title:'Теория и первые упражнения',description:'Изучи правило, примеры и ключевые слова.'},
 practice:{title:'Письменная тренировка',description:'Восстанови конструкцию самостоятельно и разбери ошибки.'},
 challenge:{title:'Контроль знаний',description:'Примени конструкцию в чтении, аудировании и самостоятельных ответах.'}
};
function addMatching(unit){
 if(unit.exercises.some(e=>e.type==='matching'))return;
 const pairs=unit.vocab.map(v=>v.split(' — ')).filter(a=>a.length===2&&a[0]&&a[1]).map(([left,right])=>({left,right}));
 if(pairs.length>=3&&new Set(pairs.map(p=>p.left)).size===pairs.length&&new Set(pairs.map(p=>p.right)).size===pairs.length){
  unit.exercises.push({id:unit.id+'_match',type:'matching',skill:'vocabulary',prompt:'Соедини слова с их значениями.',pairs,answer:Object.fromEntries(pairs.map(p=>[p.left,p.right])),explanation:'Повтори значения слов и их употребление.',masteryStages:['learn']});
 }
}
function finalize(unit){
 unit.masteryVersion=2;
 unit.grammar=unit.grammar||unit.lessonGuide.sections[0].formula;
 addMatching(unit);
 for(const e of unit.exercises){
  if(!e.masteryStages){
   e.masteryStages=e.type==='matching'?['learn']:e.skill==='reading'||e.type==='listening'||e.type==='speaking'?['challenge']:e.type==='word_order'?['learn','practice']:e.type==='translate'||e.type==='fill'?['practice','challenge']:['learn'];
  }
  e.learningPurpose=e.learningPurpose||({listening:'Узнай конструкцию в звучащей речи.',reading:'Найди смысл в контексте.',speaking:'Попрактикуйся произносить фразу вслух.',vocabulary:'Закрепи значение выражения.',grammar:'Отработай правило до уверенного применения.'}[e.skill]||'Примени материал урока.');
 }
 const sequence=Object.entries(phases).map(([id,p],i)=>({id,order:i+1,...p,itemCount:unit.exercises.filter(e=>e.masteryStages.includes(id)).length}));
 unit.learningStructure={framework:'EDU English Mastery v2',objective:unit.lessonGuide.goal,why:unit.theory,outcome:unit.lessonGuide.goal,sequence,lessonPath:sequence,review:{title:'Работа над ошибками',description:'Повторение трудных конструкций в следующих попытках.',itemCount:unit.exercises.length},coverage:['vocabulary','grammar','reading','listening','speaking','writing'],successCriteria:['Понимаю значение и форму конструкции.','Могу правильно восстановить фразу.','Могу применить правило самостоятельно.']};
 return unit;
}
const oldA1=catalog.en.A1;
catalog.en.A1=oldA1.map(finalize);
if(Array.isArray(catalog.en.A0))catalog.en.A0=catalog.en.A0.map(finalize);
for(const level of ['A2','B1','B2','C1','C2']){
 const rows=sources[level];
 if(!Array.isArray(rows)||!rows.length)throw new Error('Missing mastery level '+level);
 catalog.en[level]=rows.map(([title,formula,theory,mistake,vocab,raw,reading,question,rawOptions,instruction],i)=>{
  const id='en_mastery_v2_'+level.toLowerCase()+'_'+String(i+1).padStart(2,'0');
  const tasks=raw.split('§').map(s=>s.split('~'));
  const exercises=[];const examples=[];
  tasks.forEach(([gap,answer,wrong1,wrong2],j)=>{
   const full=gap.replace('___',answer);const options=unique([answer,wrong1,wrong2]);const explanation=full+' '+theory;
   examples.push(full);
   exercises.push(
    {id:id+'_choose_'+j,type:'choice',skill:'grammar',prompt:gap,options,answer,explanation,hint:formula,masteryStages:['learn']},
    {id:id+'_fill_'+j,type:'fill',skill:'grammar',prompt:'Впиши подходящий вариант: '+gap+'\nВарианты: '+options.slice().sort().join(' / '),answer,accept:[answer],explanation,hint:formula,masteryStages:['practice']},
    {id:id+'_listen_'+j,type:'listening',skill:'listening',prompt:'Прослушай предложение и восстанови пропуск: '+gap,audioText:full,options,answer,explanation,masteryStages:['challenge']}
   );
  });
  const ordered=examples[0].replace(/[.?!]$/,'').split(/\s+/);
  exercises.push({id:id+'_order',type:'word_order',skill:'grammar',prompt:'Восстанови порядок слов. Тема: '+title,words:ordered,answer:examples[0],accept:[examples[0]],explanation:examples[0]+' '+theory,hint:formula,masteryStages:['practice']});
  const options=rawOptions.split('~');
  exercises.push({id:id+'_read',type:'choice',skill:'reading',prompt:reading+'\n\n'+question,options,answer:options[0],explanation:'Правильный ответ: '+options[0]+'. Найди подтверждение в тексте.',masteryStages:['challenge']});
  const speak=examples[examples.length-1];
  exercises.push({id:id+'_speak',type:'speaking',skill:'speaking',prompt:'Произнеси вслух, не торопясь: '+speak,answer:speak,accept:[speak],explanation:'Сравни распознанную фразу с образцом: '+speak,masteryStages:['challenge']});
  const targetWords=({A2:40,B1:60,B2:90,C1:130,C2:180})[level];
  return finalize({id,title,level,unitIndex:i,theory,grammar:formula,vocab:vocab.split(';'),reading,canDo:'Уверенно применять тему: '+title,lessonGuide:{goal:'Научись применять тему «'+title+'» в контексте.',sections:[{title:'Правило и примеры',body:theory,formula,examples:examples.slice(0,3)}],mistakes:[mistake]},writingTask:{title:'Самостоятельная письменная работа',instruction,targetWords,focus:formula,modelAnswer:reading,checklist:['Выполни коммуникативную задачу.','Используй подходящую конструкцию.','Проверь точность смысла, связность и грамматику.']},exercises});
 });
}
catalog.getCourse=function(language,level){const code=String(language||'').toLowerCase(),normalized=String(level||'').toUpperCase();if(code==='zh'&&normalized==='HSK 1')return catalog.zh?.A1||null;return catalog[code]?.[normalized]||null;};
catalog.hasCourse=(language,level)=>Boolean(catalog.getCourse(language,level)?.length);
EDU.masteryCourseKey=function(key){const match=String(key||'').match(/^en:(A0|A1|A2|B1|B2|C1|C2)$/i);return match&&catalog.en[match[1].toUpperCase()]?.[0]?.masteryVersion===2?'en:'+match[1].toUpperCase()+'@v2':key;};
catalog.getLesson=(language,level,index)=>catalog.getCourse(language,level)?.[index]||null;
})();