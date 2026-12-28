// Explanations only. Grading and accepted answers stay in learning-answers.js.
(function(){
  'use strict';
  const E=window.EDU, esc=escapeHTML, norm=v=>E.answers.normalize(v);
  const t=(ru,en)=>typeof eduInterfaceLanguage!=='undefined'&&eduInterfaceLanguage==='en'?en:ru;
  const tokens=s=>E.answers.normalize(s,true).match(/\p{Script=Han}|[^\s\p{Script=Han}]+/gu)||[];
  const join=a=>a.join(' ').replace(/(\p{Script=Han}) (?=\p{Script=Han})/gu,'$1');
  const letters=s=>s.normalize('NFD').replace(/\p{M}/gu,'');
  function diff(answer,input){
    const target=tokens(answer),typed=tokens(input);
    let start=0,end=0;
    const len=Math.min(target.length,typed.length);
    while(start<len&&norm(target[start])===norm(typed[start]))start++;
    while(start+end<len&&norm(target.at(-end-1))===norm(typed.at(-end-1)))end++;
    const a=target.slice(start,target.length-end),b=typed.slice(start,typed.length-end);
    return {answer,target,typed,a,b,start,score:a.length+b.length};
  }
  function explain(v,lang){
    const {target,typed,a,b,start}=v;
    const wanted=join(a),got=join(b),before=target[start+a.length],after=target[start-1];
    if(!a.length&&!b.length)return t('Проверь заглавные и строчные буквы.','Check uppercase and lowercase letters.');
    if(a.length&&b.length&&letters(norm(wanted))===letters(norm(got)))
      return t(`Проверь знаки над буквами в «${wanted}». Они важны для написания.`,`Check the accent marks in “${wanted}”.`);
    if(a.length&&a.length===b.length&&a.map(norm).sort().join(' ')===b.map(norm).sort().join(' '))
      return t(`Все слова на месте. Порядок в этом фрагменте — «${wanted}».`,`You have all the words. Put this part in order — “${wanted}”.`);
    if(!b.length&&typed.length){
      if(lang==='en'&&norm(wanted)==='your'&&norm(before)==='name')
        return t('Name — «имя». Чтобы сказать «твоё имя», добавь your перед name.','Name is the noun. Add your before name to ask about the other person.');
      if(lang==='en'&&norm(wanted)==='an'&&norm(before)==='office')
        return t('Перед office нужен артикль an. Слово начинается с гласного звука.','Use an before office because it starts with a vowel sound.');
      const pos=before?t(`перед «${before}»`,`before “${before}”`):t(`после «${after}»`,`after “${after}”`);
      return t(`Добавь «${wanted}» ${pos}.`,`Add “${wanted}” ${pos}.`);
    }
    if(!a.length&&target.length)return t(`Попробуй убрать «${got}».`,`Try removing “${got}”.`);
    if(lang==='en'&&/^(am|is|are)$/.test(norm(wanted))&&/^(am|is|are)$/.test(norm(got)))
      return t('В настоящем времени запомни пары I am, he/she/it is, you/we/they are.','Remember these pairs in the present tense — I am, he/she/it is, you/we/they are.');
    if(a.length===1&&b.length===1&&got.length<40&&wanted.length<40){
      if(lang==='de'&&norm(wanted)==='heißt')return t('В вопросе с du глагол heißen принимает форму heißt. Обрати внимание на ß.','With du, heißen becomes heißt. Notice the ß.');
      if(norm(got).length>2&&norm(wanted).slice(0,2)===norm(got).slice(0,2))
        return t(`Сравни написание «${got}» и «${wanted}».`,`Compare the spelling of “${got}” and “${wanted}”.`);
    }
    if((start||before)&&wanted&&got&&wanted.length<48&&got.length<48)
      return t(`Замени «${got}» на «${wanted}».`,`Replace “${got}” with “${wanted}”.`);
    return '';
  }
  function gap(lang,s,input){
    const short=diff(s.chunk,input),full=diff(s.text,input);
    const suggestion=explain(short.score<=full.score?short:full,lang);
    if(suggestion)return suggestion;
    if(lang==='zh'&&s.chunk==='叫')return t('После 你 нужен глагол 叫 (jiào) — «зваться».','Add the verb 叫 (jiào), “to be called”, after 你.');
    return t(`Впиши «${s.chunk}». Затем произнеси фразу целиком.`,`Enter “${s.chunk}”, then say the whole sentence.`);
  }
  function pairs(ex,response){
    const key=x=>E.answers.normalize(x,ex.caseSensitive);
    const seen=new Set();
    return ex.pairs.filter(p=>key(response[p.left])!==key(p.right)).map(p=>{
      const chosen=response[p.left],other=ex.pairs.find(q=>key(q.right)===key(chosen));
      const clarify=other&&!seen.has(other.left);
      if(other)seen.add(other.left);
      return p.left+' — '+p.right+(clarify?t(`. Твой выбор «${chosen}» подходит к «${other.left}».`,`. “${chosen}” matches “${other.left}”.`):'');
    });
  }
  function feedback(ex,response,result,locale){
    const lang=locale?.split('-')[0];
    const lines=[],ok=result.correct;
    if(!ok){
      if(ex.type==='matching')lines.push(...pairs(ex,response));
      else{
        const typed=Array.isArray(response)?join(response):response;
        const variants=[result.expected,...(Array.isArray(ex.accept)?ex.accept:[])].filter(x=>typeof x==='string'&&norm(x));
        const best=variants.map(x=>diff(x,typed)).sort((a,b)=>a.score-b.score)[0];
        if(best){
          const cue=explain(best,lang);
          if(cue)lines.push(cue);
          lines.push(t('Образец — ','Example — ')+best.answer);
        }
      }
    }
    if(ok||ex.type!=='matching')lines.push(result.explanation,result.translation);
    const title=ok?t('Верно!','Correct!'):ex.type==='matching'?t('Разберём пары','Check the pairs'):t('Разберём ответ','Check your answer');
    return `<div class="edu-feedback coach-feedback ${ok?'correct':'incorrect'}" data-no-translate>
      ${E.motion.avatar(ok?'win':'think')}<strong>${title}</strong>
      ${[...new Set(lines.filter(Boolean))].map(s=>'<p>'+esc(s)+'</p>').join('')}</div>`;
  }

  // Use only unresolved, course-specific errors. No raw student answers in the suggestion.
  function focus(language,level){
    const key=language.toUpperCase()+'_'+level.replace(/\s+/g,'');
    const missed=E.quality?.report(key)?.mistakes?.filter(m=>!m.mastered&&!(m.lastCorrectAt>=m.at))||[];
    if(!missed.length)return null;
    const course=E.getAuthoredCourse(key);
    const q=missed.sort((a,b)=>b.occurrences-a.occurrences).find(m=>course?.units.some(u=>u.exercises.some(e=>e.id===m.id)));
    if(!q)return null;
    const unit=course.units.find(u=>u.exercises.some(e=>e.id===q.id));
    const skill={grammar:['Грамматика','Grammar'],listening:['Аудирование','Listening'],vocabulary:['Слова','Vocabulary'],
      speaking:['Речь','Speaking'],writing:['Письмо','Writing'],reading:['Чтение','Reading']}[q.skill]||['Практика','Practice'];
    const ex=unit.exercises.find(e=>e.id===q.id);
    const label=t(...skill);
    const task=ex.type==='matching'?ex.pairs.map(p=>p.left).join(', '):ex.prompt;
    const example=String(task||'').slice(0,200);
    return {label:t('Повторить · ','Review · ')+unit.title,prompt:t(
      `Мне пока трудно с темой «${unit.title}» (${label.toLowerCase()}). Пример из урока — «${example}». Дай похожее задание без ответа, дождись моей попытки и объясни ошибку, если она будет.`,
      `I need help with “${unit.title}” (${label.toLowerCase()}). Lesson example — “${example}”. Give me a similar exercise, wait for my answer, then explain any mistakes.`)};
  }
  E.coach={gap,feedback,focus};
})();
