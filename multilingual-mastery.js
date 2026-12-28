// New topics append to the existing routes. Attempt IDs and revision keys stay stable.
(function () {
  'use strict';
  const E=window.EDU, catalog=E.authoredCurriculum, {normalize}=E.answers;
  const levels=['A0','A1','A2','B1','B2','C1','C2'];
  const phases=['learn','practice','challenge'];
  const clean=s=>s.replace(/\s*\([^)]*\)/g,'').trim();
  const choice=(value,i)=>value.split('/')[i]??value;
  const split=s=>s.split('~');
  const phrases=s=>[0,1].flatMap(i=>split(s).map(l=>l.replace(/\[([^\]]+)\]/g,(_,v)=>choice(v,i))));
  const chunks=s=>split(s).flatMap(l=>Array.from(l.matchAll(/\[([^\]]+)\]/g),m=>m[1]));
  const variable=s=>chunks(s).filter(k=>k.includes('/')).map(x=>x.split('/'));
  const words=(s,zh)=>zh?Array.from(s.replace(/[\s\p{P}]/gu,'')):s.split(/\s+/).filter(t=>/[\p{L}\d]/u.test(t));
  // Keep the marked expressions together in long sentences and Chinese word banks.
  function wordBank(line,template,variant,zh){
    const basic=words(line,zh);
    if(!zh&&basic.length<=10)return basic;
    const pieces=template.split(/(\[[^\]]+\])/).map(s=>s.startsWith('[')?choice(s.slice(1,-1),variant):s)
      .map(s=>zh?s.replace(/[\s\p{P}]/gu,''):s.trim()).filter(s=>/[\p{L}\d]/u.test(s));
    return pieces.length>=2?pieces:basic;
  }
  function variants(line,lang){
    const accepted=[line];
    if(lang==='de'&&line.includes('ß'))accepted.push(line.replaceAll('ß','ss'));
    if(lang==='es'&&/^(Soy|Estoy|Tengo|Quiero|Necesito|Vivo|Me llamo|Trabajo|Estudio) /u.test(line))
      accepted.push('Yo '+line[0].toLowerCase()+line.slice(1));
    if(lang==='es'&&line.startsWith('Yo '))accepted.push(line.slice(3));
    return accepted;
  }
  const pair=(left,right)=>({left,right});
  const unique=(rows,both=false)=>rows.filter((p,i)=>rows.findIndex(x=>normalize(x.left)===normalize(p.left)||
    both&&normalize(x.right)===normalize(p.right))===i);
  const show=p=>p.left+' — '+p.right;
  const extraWords={
    13:[['der Herr','el señor','monsieur','先生','господин'],['der Vorname','el nombre','le prénom','名字','имя']],
    25:[['die Tasse','la taza','la tasse','杯子','чашка'],['schwarz','negro','noir','黑色','чёрный']],
    28:[['die Kreuzung','el cruce','le carrefour','路口','перекрёсток'],['die Ampel','el semáforo','le feu','红绿灯','светофор']],
    36:[['das Hobby','la afición','le loisir','爱好','увлечение'],['selten','rara vez','rarement','很少','редко']],
    40:[['verloren','perdido','perdu','丢了','потерянный'],['die Suche','la búsqueda','la recherche','寻找','поиск'],['finden','encontrar','trouver','找到','найти']]
  };
  // Glosses for expressions whose grammatical boundaries differ from the Russian cue.
  const gloss={
    de:{15:['твой','ему … лет'],18:['кому','это принадлежит'],19:['находится','нет'],29:['выходите (с aus)','смените линию'],35:['у меня болит (с weh)','могу я']},
    es:{15:['твой','ему … лет'],18:['чей','принадлежит'],20:['где','рядом'],33:['могу я','они являются']},
    fr:{15:['твой','ему … лет'],18:['чей','принадлежит'],19:['имеется (в il y a)','нет'],20:['где','близко'],33:['можно мне','это']},
    zh:{15:['твой','он'],18:['чей','это'],22:['урок','мы'],24:['я хочу','добавить'],28:['затем'],30:['мне нужен','забронировать'],35:['болит','можно записаться'],37:['приходить','я'],39:['мочь','я сделаю'],41:['можешь помочь мне','мы'],45:['прости','я']}
  };
  function addTo(unit){
    return (key,type,skill,stages,prompt,answer,explanation,extra={})=>{
      const parts=stages.split(' ');
      unit.exercises.push({
        id:unit.id+'_'+key,type,skill,prompt,answer,explanation,masteryStages:parts,
        hint:unit.theory,hint2:explanation,
        learningPurpose:skill==='listening'?'Узнай важную деталь на слух.':
          skill==='reading'?'Проверь свой вывод по тексту.':type==='word_order'?'Восстанови порядок слов.':
          type==='speaking'?'Произнеси ответ без подсказки.':'Вспомни выражение в контексте.',
        ...(['fill','translate','speaking'].includes(type)?{accept:[answer]}:{}),...extra
      });
    };
  }
  function finish(u){
    u.masteryVersion=2;
    const plan=u.learningStructure;
    plan.review.itemCount=u.exercises.length;
    plan.coverage=[...new Set(u.exercises.map(q=>q.skill||'vocabulary'))];
    for(const phase of plan.sequence)phase.itemCount=u.exercises.filter(q=>q.masteryStages.includes(phase.id)).length;
  }
  function match(add,key,rows,heading){
    const pairs=unique(rows,true).slice(0,4);
    if(pairs.length<3)return;
    add(key,'matching','vocabulary','learn practice',heading,
      Object.fromEntries(pairs.map(p=>[p.left,p.right])),pairs.map(show).join(' · '),{pairs});
  }
  function extend(u,lang){
    u.previousStageSize=5;
    if(u.caseIndex!==undefined)return finish(u);
    const add=addTo(u), zh=lang==='zh';
    const vocab=u.vocab.map(v=>v.split(/\s+[—–-]\s+/)).map(([l,...r])=>pair(clean(l),r.join(' — ')));
    const deck=unique(vocab,true).slice(-4);
    match(add,'review_pairs',deck,'Собери пары по теме «'+u.title+'».');
    for(const [i,p] of deck.entries()){
      const clue=p.left.length>2?p.left[0]+'…':'';
      add('retrieve'+i,'fill','vocabulary','practice','Вспомни выражение из темы «'+u.title+'». '+p.right,p.left,show(p),
        {hint:clue?'Начало ответа — '+clue:'Вспомни слово в контексте урока.',hint2:show(p),accept:variants(p.left,lang)});
    }
    const turns=u.dialogue.split('\n').map(l=>{
      const [a,...r]=l.split(' — ');
      return pair(clean(a.replace(/^[^:：]+[:：]\s*/,'')),r.join(' — '));
    }).filter(p=>p.left&&p.right);
    for(const [i,p] of turns.entries()){
      const bank=words(p.left,zh);
      if(bank.length>1&&bank.length<=16)add('exchange'+i,'word_order','grammar','learn practice',
        'Собери реплику из разговора. '+p.right,p.left,show(p),{words:bank});
      if(i%2===1)add('response'+i,'speaking','speaking','challenge',
        'Ответь по образцу. '+turns[i-1].left+'\n'+p.right,p.left,show(p),{hint:turns[i-1].right,hint2:p.left});
    }
    const task=u.exercises.find(q=>q.id.endsWith('_apply'));
    if(task){
      task.masteryStages.push('practice');
      task.hint=u.lessonGuide.sections[0].body;
    }
    const note=u.lessonGuide.sections[0];
    u.theory=note.body;
    u.lessonGuide.mistakes=[...new Set([...u.lessonGuide.mistakes,task?.explanation].filter(Boolean))];
    u.writingTask.checklist[0]=u.canDo;
    finish(u);
  }
  function workshop(row,n,lang,langIndex,level,index){
    const [title,instruction,teaching,source]=row;
    const [script,tip]=row[4+langIndex].split('#');
    const [note,question,correct,other,last]=teaching.split('^');
    const theory=tip||note,zh=lang==='zh';
    const lines=phrases(script),ru=phrases(source),spoken=lines.map((l,i)=>pair(l,ru[i]));
    const targets=variable(script),meanings=variable(source);
    const marked=targets.flatMap((xs,i)=>xs.map((x,j)=>pair(x,meanings[i][j])));
    const fixed=s=>chunks(s).filter(x=>!x.includes('/'));
    const stem=fixed(script).map((x,i)=>pair(x,gloss[lang][n]?.[i]||fixed(source)[i]));
    const related=(extraWords[n]||[]).map(r=>pair(r[langIndex],r[4]));
    const core=unique([...marked,...stem,...related]);
    const examples=spoken.map((p,j)=>show(zh?pair(p.left+' ('+row[8][j]+')',p.right):p));
    const dialogue=spoken.map((p,j)=>(j%2?'B':'A')+': '+show(p)).join('\n');
    const dossier=n>=58?E.readingDossiers[(n-58)%5]:null;
    const followUp=n>=63;
    const passage=(locale,dialogue)=>[
      dossier?.[locale],followUp?dossier[locale+5]:null,dialogue.slice(2).join('\n')
    ].filter(Boolean).join('\n\n');
    const reading=passage(langIndex+1,lines);
    const id='workshop_'+lang+'_'+n;
    const unit={id,unitIndex:index,title,level,grammar:title,theory,canDo:instruction,
      vocab:unique([...spoken,...core]).map(show),dialogue,reading,translation:passage(0,ru),exercises:[]};
    const add=addTo(unit);
    match(add,'conversation',spoken,'Соедини реплики и их смысл. '+title);
    match(add,'chunks',core,'Сопоставь части фраз. '+title);
    for(let i=0;i<4;i++){
      const line=lines[i],meaning=ru[i],example=show(spoken[i]),first=i<2;
      const focus=targets[i%2][first?0:1];
      const prompt=split(script)[i%2].replace(/\[[^\]]+\/[^\]]+\]/,'___').replace(/[[\]]/g,'');
      const explain=example+' '+theory;
      add('hear'+i,'listening','listening',first?'learn practice':'practice challenge',
        'Какую реплику ты слышишь?',meaning,example,{audioText:line,options:ru,dialogueComprehension:true,
          hint:'Прислушайся к отличию двух вариантов.',hint2:example});
      add('understand'+i,'choice','language-use','learn','Что означает «'+line+'»?',meaning,example,{options:ru});
      const bank=wordBank(line,split(script)[i%2],first?0:1,zh);
      if(bank.length>1)add('arrange'+i,'word_order','grammar',first?'learn practice':'practice challenge',
        'Собери фразу. '+meaning,line,explain,{words:bank});
      add('restore'+i,'fill','language-use',first?'practice':'challenge',
        'Вставь пропуск по смыслу. '+meaning+'\n'+prompt,focus,explain,
        {transfer:true,hint:note,hint2:example,accept:variants(focus,lang)});
      const accept=variants(line,lang);
      const usePinyin=zh&&level==='A0';
      if(usePinyin)accept.push(row[8][i],row[8][i].replaceAll(' ',''));
      add('produce'+i,'translate','writing',first?'practice':'challenge',
        'Передай фразу по образцу урока. '+meaning+(usePinyin?'\nМожно ввести пиньинь со знаками тонов.':''),line,explain,
        {hint:prompt,hint2:examples[i],accept});
      if(i%2)add('reply'+i,'speaking','speaking','challenge','Ответь вслух по образцу. '+lines[i-1]+'\n'+meaning,line,explain,
        {hint:prompt,hint2:examples[i],accept});
    }
    add('read','choice','reading','challenge',question||'Как передать ответ во втором разговоре?',correct||ru[3],
      (correct?correct+'. ':'')+show(spoken[3])+' '+note,
      {theory:lines.slice(2).join('\n'),options:correct?[correct,other,last]:[ru[1],ru[3],ru[2]]});
    if(dossier){
      const [ask,right,wrongA,wrongB,basis]=dossier[followUp?11:10].split('^');
      unit.exercises.at(-1).masteryStages=['practice'];
      add('evidence','choice','reading','challenge',ask,right,basis,
        {theory:reading,options:[right,wrongA,wrongB],transfer:true,hint:note,hint2:basis});
    }
    const checklist=[instruction,'Я сохранил смысл обеих реплик.','Я могу заменить «'+marked[0].left+'» на «'+marked[1].left+'» и изменить ответ.'];
    unit.lessonGuide={goal:instruction,sections:[
      {title:'Разберём пример',body:theory,examples:examples.slice(0,2)},
      {title:'Меняем условие',body:tip?note:'Сравни две пары реплик. Что изменилось в ответе собеседника?',examples:examples.slice(2)}
    ],mistakes:[theory,show(marked[0])+' · '+show(marked[1])]};
    if(zh&&n===0)unit.lessonGuide.sections.push({
      title:'Четыре тона на одном слоге',
      body:'Послушай каждое слово и повтори. Затем закрой перевод и проверь, различаешь ли ты второй и третий тоны.',
      examples:['妈 (mā) — мама','麻 (má) — конопля','马 (mǎ) — лошадь','骂 (mà) — ругать']
    });
    const count=E.answers.countText(lines.join(' '),lang);
    unit.writingTask={instruction,focus:title,targetWords:level==='A0'?Math.max(1,Math.floor(count/2)):Math.max(12,count),
      modelAnswer:lines.join('\n'),checklist};
    if(dossier){
      checklist[1]='Я подтвердил вывод двумя деталями из текста.';
      checklist[2]='Я отличил сведения из текста от собственной оценки.';
      unit.writingTask.instruction+=' Сошлись на двух деталях текста и объясни, какой вывод они позволяют сделать.';
      unit.canDo=unit.lessonGuide.goal=unit.writingTask.instruction;
      const evidence=E.readingResponses[n-58][langIndex];
      unit.writingTask.modelAnswer=followUp?evidence:lines.slice(2).join(' ')+' '+evidence;
      unit.writingTask.targetWords=E.answers.countText(unit.writingTask.modelAnswer,lang);
    }
    const sequence=phases.map((stage,j)=>({id:stage,order:j+1,title:['Разбор','Тренировка','Проверка'][j],
      description:[note,'Собери и запиши фразу по памяти.',dossier?'Прочитай материал и найди в нём основания для ответа.':'Прочитай второй разговор и ответь без опоры.'][j]}));
    unit.learningStructure={objective:unit.canDo,outcome:unit.canDo,why:note,sequence,lessonPath:sequence,successCriteria:checklist,review:{}};
    unit.scenes=[0,1].map(j=>[title+' · '+meanings[0][j],
      'Начни разговор своими словами. '+ru[j*2],'Ответь от лица собеседника. '+ru[j*2+1]]);
    unit.models=[lines.slice(0,2).join(' '),lines.slice(2).join(' ')];
    finish(unit);
    return unit;
  }
  for(const [lang,i] of [['de',0],['es',1],['fr',2],['zh',3]]){
    const courses=catalog[lang];
    courses.A0=[];
    for(const list of Object.values(courses))if(Array.isArray(list))for(const u of list)extend(u,lang);
    E.languageWorkshops.forEach((row,n)=>{
      const rank=n<12?0:n<44?1:n<48?2:3+Math.floor((n-48)/5);
      const level=lang==='zh'&&rank?'HSK '+rank:levels[rank];
      const list=catalog.getCourse(lang,level);
      list.push(workshop(row,n,lang,i,level,list.length));
    });
  }
})();
