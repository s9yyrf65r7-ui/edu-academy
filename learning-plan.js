// Finalise the authored lessons once, using the same inputs on the client and learning-sync.
(function () {
  'use strict';
  const EDU = window.EDU;
  const catalog = EDU.authoredCurriculum;
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const {normalize} = EDU.answers;
  const variants = {
    'i am at home': ["I'm home", 'I am home'],
    'you are at home': ["You're home", 'You are home'],
    'my name is anna': ["My name's Anna"],
    'i am alex': ["I'm Alex"],
    'i am from moscow': ["I'm from Moscow", 'I come from Moscow'],
    'je viens du canada': ['Je suis du Canada.'],
    "je voudrais de l'eau s'il vous plaît": ['Je voudrais de l’eau, s’il te plaît.'],
    "j'ai une petite sœur": ["J'ai une petite soeur."],
    'soy de rusia': ['Yo soy de Rusia.'],
    'quiero agua por favor': ['Quiero un poco de agua, por favor.', 'Quisiera agua, por favor.'],
    '我来自中国': ['我从中国来。'],
    '我想喝水': ['我想喝点水。'],
    'ich komme aus österreich': ['Ich bin aus Österreich.'],
    'ich möchte einen tee': ['Ich hätte gern einen Tee.', 'Ich hätte gerne einen Tee.'],
    'je voudrais un café': ["J’aimerais un café."],
    'me llamo ana': ['Mi nombre es Ana.'],
    '我叫安娜': ['我的名字是安娜。']
  };
  // Equivalent translations only. A gap or a word bank still requires the taught form.
  const translations={
    'i have a dog':["I've got a dog.",'I have got a dog.'],
    'you are right':["You're correct.",'You are correct.'],
    'i am not hungry':["I'm not hungry."],
    'my name is anna':["I'm Anna.",'I am Anna.'],
    'ich lerne am abend':['Am Abend lerne ich.','Ich lerne abends.','Abends lerne ich.'],
    'ich möchte einen tee':['Ich würde gern einen Tee trinken.','Ich möchte gern einen Tee.'],
    'ich fahre gern fahrrad':['Ich fahre gerne Fahrrad.','Ich fahre gern Rad.','Ich fahre gerne Rad.'],
    'wie viel kostet das zugticket':['Was kostet das Zugticket?','Wie viel kostet die Fahrkarte für den Zug?'],
    'ich habe meinen freund besucht':['Ich besuchte meinen Freund.'],
    'ich werde ein hotel buchen':['Ich werde ein Hotel reservieren.'],
    'ich bleibe zu hause weil ich krank bin':['Weil ich krank bin, bleibe ich zu Hause.','Ich bleibe zuhause, weil ich krank bin.'],
    'mein gepäck ist verloren gegangen':['Mein Gepäck ist verlorengegangen.'],
    'obwohl der kurs schwierig ist ist er nützlich':['Der Kurs ist nützlich, obwohl er schwierig ist.'],
    'quiero agua por favor':['Por favor, quiero agua.','Yo quiero agua, por favor.'],
    'desayuno por la mañana':['Por la mañana desayuno.','Por la mañana yo desayuno.'],
    'dónde está la parada de autobús':['¿Dónde queda la parada de autobús?','¿Dónde está la parada del autobús?'],
    'me gusta cocinar':['A mí me gusta cocinar.'],
    'cuánto cuesta esta camiseta':['¿Cuánto vale esta camiseta?'],
    'ya he visto la película':['Ya vi la película.','Yo ya he visto la película.'],
    'van a comprar los billetes':['Ellos van a comprar los billetes.','Ellas van a comprar los billetes.','Van a comprar billetes.','Van a comprar los boletos.'],
    'tienes que pedir cita con el médico':['Tienes que pedir una cita con el médico.','Necesitas pedir cita con el médico.'],
    'le envié un mensaje':['Le mandé un mensaje.','Le envié un mensaje a él.'],
    "je voudrais de l'eau s'il vous plaît":["J’aimerais de l’eau, s’il vous plaît.","Je voudrais de l’eau, s’il vous plait."],
    'où est la gare':['Où se trouve la gare ?','La gare est où ?'],
    'je dîne le soir':['Le soir, je dîne.'],
    'combien coûte ce café':['Ce café coûte combien ?','Combien est-ce que ce café coûte ?'],
    "j'ai acheté un nouveau livre":["J’ai acheté un livre neuf."],
    'nous allons réserver un hôtel':['On va réserver un hôtel.'],
    'tu dois consulter un médecin':['Il faut que tu consultes un médecin.','Tu dois voir un médecin.'],
    'pourriez vous répéter la question':['Est-ce que vous pourriez répéter la question ?'],
    '我有一个朋友':['我有个朋友。'],
    '我在家':['我在家里。'],
    '我今天学习':['今天我学习。'],
    '我喜欢音乐':['我爱音乐。'],
    '这本书多少钱':['这本书要多少钱？','这本书卖多少钱？'],
    '我每天七点起床':['每天我七点起床。','我每天七点钟起床。'],
    '这本书比那本书贵':['这本书比那本贵。'],
    '银行在医院旁边':['银行在医院的旁边。'],
    '今天有点儿冷':['今天有点冷。','今天有一点冷。','今天有一点儿冷。'],
    '我看过这部电影':['我已经看过这部电影了。','这部电影我看过了。','我已经看过这部电影。'],
    '我认为这很重要':['我觉得这很重要。','我认为这非常重要。','我觉得这非常重要。']
  };
  function addVariants(e, language) {
    if (!['translate','speaking','fill','word_order'].includes(e.type)) return;
    const forms = new Set([e.answer, ...(e.accept || [])]);
    if(e.type==='translate'){
      for(const alt of translations[normalize(e.answer)]||[])forms.add(alt);
    }
    if (language==='es' && e.type!=='word_order' && /^Soy |^Tengo |^Quiero |^Desayuno /.test(e.answer)) forms.add('Yo '+e.answer[0].toLowerCase()+e.answer.slice(1));
    if (language==='fr' && e.answer.includes('œ')) forms.add(e.answer.replace(/œ/g,'oe'));
    if (e.type !== 'word_order') {
      for (const alt of variants[normalize(e.answer)] || []) forms.add(alt);
      if (language === 'en') {
        for (const [full, short] of [['will not',"won't"],['cannot',"can't"],['should not',"shouldn't"],
          ['do not',"don't"],['does not',"doesn't"],['did not',"didn't"],['would not',"wouldn't"],
          ['could not',"couldn't"],['have not',"haven't"],['has not',"hasn't"],['had not',"hadn't"],
          ['is not',"isn't"],['are not',"aren't"],['was not',"wasn't"],['were not',"weren't"]]) {
          for (const form of [...forms]) {
            forms.add(form.replace(new RegExp('\\b'+full+'\\b','gi'),short));
            forms.add(form.replace(new RegExp('\\b'+short+'\\b','gi'),full));
          }
        }
        for (const form of [...forms]) {
          forms.add(form.replace(/\b(I|you|he|she|it|we|they) will\b/gi,"$1'll")
            .replace(/\b(I|you|he|she|it|we|they) would\b/gi,"$1'd")
            .replace(/\b(I|you|we|they) have\b(?= (?:got|been|done|seen|never|already)\b)/gi,"$1've"));
        }
      }
    }
    const seen = new Set();
    e.accept = [...forms].filter(f => {
      const k = normalize(f);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  const starters = [
    ['Бейдж ABC. Запиши все буквы строчными.', 'ABC', 'abc'],
    ['Бейдж JIM. Запиши все буквы строчными.', 'JIM', 'jim'],
    ['Бейдж TOP. Запиши все буквы строчными.', 'TOP', 'top'],
    ['Бейдж XYZ. Запиши все буквы строчными.', 'XYZ', 'xyz'],
    ['Поздоровайся утром и поблагодари за помощь.', 'Good morning! Thank you!', 'Good morning'],
    ['Напиши словами номер комнаты 5 и номер места 3 по порядку.', '5, 3', 'five three'],
    ['Напиши словами номера автобусов 8 и 11 по порядку.', '8, 11', 'eight eleven'],
    ['Напиши словами номера домов 15 и 18 по порядку.', '15, 18', 'fifteen eighteen'],
    ['Замени два имени одним местоимением. Анна и Том — это…', 'Anna + Tom', 'they'],
    ['Запиши два слова по порядку. Книга и ручка.', '📖 + 🖊', 'book pen'],
    ['Представься именем Алекс и спроси имя собеседника.', 'I am Alex. What is your name?', 'I am Alex'],
    ['Попроси говорить медленнее и поблагодари.', 'Speak slowly, please. Thank you!', 'Speak slowly please']
  ];
  function foundation(unit, index) {
    const [instruction, example, answer] = starters[index];
    const letters = index < 4;
    if (letters) {
      const names = ['эй','би','си','ди','и','эф','джи','эйч','ай','джей','кей','эл','эм','эн','оу','пи','кью','ар','эс','ти','ю','ви','дабл-ю','экс','уай','зи или зед'];
      const intro = unit.lessonGuide.sections[0];
      intro.body += ' Нажми ▶, повтори название вслух и только потом проверь себя. Русская запись передаёт звучание приблизительно.';
      intro.examples = intro.examples.map(pair=>pair+' · '+names[pair.charCodeAt(0)-65]);
    }
    const short = [4,10,11].includes(index);
    const prompt = short ? ['Поздоровайся по-английски утром.', 'Представься как Алекс с помощью I am.', 'Попроси говорить медленно. Начни со Speak.'][[4,10,11].indexOf(index)] : instruction;
    unit.writingTask = {
      instruction, targetWords: letters ? 3 : short ? 5 : index === 8 ? 1 : 2,
      focus: unit.grammar, modelAnswer: short ? example : answer,
      checklist: [letters ? 'Проверь регистр каждой буквы.' : 'Сверь смысл и написание с примером.', 'Закрой образец и повтори без него.']
    };
    for (const e of unit.exercises) {
      if (index===3 && /_(5|6)$/.test(e.id)) {
        e.prompt = 'Повторение. '+e.prompt;
        if (e.audioText) e.audioText = 'The '+e.audioText;
      }
      if (letters && e.type === 'translate') e.caseSensitive = true;
      if (e.type === 'translate') e.masteryStages.push('challenge');
      if (e.type === 'choice') e.masteryStages.push('practice');
    }
    unit.exercises.push({
      id: unit.id+'_apply', type:'fill', skill:'writing', prompt, answer, caseSensitive:letters,
      accept: index === 10 ? [answer,"I'm Alex"] : [answer],
      explanation: letters ? example+' → '+answer+'. Сохраняй порядок букв.' : unit.theory,
      masteryStages:['challenge'], transfer:true
    });
  }

  function english(unit, level, index) {
    if (level === 'A0') return foundation(unit,index);
    const reading = unit.exercises.find(e=>e.skill==='reading');
    [reading.theory,reading.prompt] = reading.prompt.split('\n\n');
    const transfer = EDU.transfer[level]?.[index];
    if (transfer) {
      const [guided, independent, reason] = transfer;
      [guided, independent].forEach((sentence,i) => {
        const answer = sentence.match(/\[([^\]]+)\]/)[1];
        unit.exercises.push({
          id:unit.id+'_apply_'+i, type:'fill', skill:'grammar',
          prompt:'Вставь пропущенную форму. '+sentence.replace('['+answer+']','___'),
          answer, explanation:reason, hint:unit.grammar, transfer:true,
          masteryStages:[i ? 'challenge' : 'practice']
        });
      });
      unit.lessonGuide.sections.push({title:'На что обратить внимание',body:reason,examples:[guided.replace(/[[\]]/g,'')]});
    }
    const seminar = EDU.seminars[level]?.[index];
    if (seminar) {
      const [text, question, answer, b, c, explanation, instruction] = seminar;
      unit.reading = text;
      unit.writingTask.instruction = instruction;
      unit.writingTask.modelAnswer = text;
      unit.exercises.push({
        id:unit.id+'_inference',type:'choice',skill:'reading',theory:text,prompt:question,
        options:[answer,b,c],answer,explanation,transfer:true,masteryStages:['challenge'],
        hint:'Сравни формулировку вывода с тем, что источник действительно утверждает.'
      });
    }
    // A recall task remains possible even when all other tasks are multiple choice.
    if (level !== 'A1') {
      const bank = unit.exercises.filter(e=>e.type === 'fill' && !e.transfer);
      for (const e of bank) {
        const [stem, options] = e.prompt.split('\nВарианты: ');
        // Keep the choices for ambiguous cloze prompts. New transfer tasks constrain the answer separately.
        e.prompt = stem + (options ? '\nИспользуй один из вариантов — '+options : '');
        e.hint2 = unit.theory;
        if (seminar) e.masteryStages.push('challenge');
      }
      const source = unit.exercises.find(e=>e.type === 'listening' && e.id.endsWith('_3'));
      const words = source.audioText.replace(/[.?!]$/,'').split(/\s+/);
      unit.exercises.push({id:unit.id+'_rebuild',type:'word_order',skill:'grammar',
        words,answer:source.audioText,prompt:'Составь вторую фразу. Начни со слова «'+words[0]+'».',
        explanation:source.explanation,masteryStages:['practice']});
    }
  }

  function multilingual(unit, language, rank, index) {
    const turns = unit.dialogue.split('\n').map(line => {
      const [phrase, ...rest] = line.split(' — ');
      const audio = phrase.replace(/^[^:：]+[:：]\s*/,'').replace(/\s*\([^)]*\)/g,'').trim();
      return {audio, translation:rest.join(' — ').trim()};
    });
    const target = turns[(index+1)%turns.length];
    unit.writingTask.instruction = EDU.briefs[language][rank][index];
    unit.writingTask.targetWords = (language==='zh' ? [12,25,45,75,110,150] : [15,35,60,90,130,180])[rank];
    if (language==='zh' && rank === 0) {
      [unit.reading,unit.translation] = unit.reading.split(' — ');
      unit.writingTask.modelAnswer = unit.reading;
      unit.exercises.find(e=>e.skill==='reading').theory = unit.reading;
    }
    for (const e of unit.exercises) {
      e.masteryStages = e.skill === 'reading' || e.type === 'speaking' ? ['challenge']
        : e.type === 'choice' || e.type === 'matching' ? ['learn','practice']
        : e.type === 'listening' ? ['learn','challenge']
        : e.type === 'translate' ? ['practice','challenge'] : ['learn','practice','challenge'];
    }
    const note = EDU.notes[language][rank][index];
    unit.grammar = unit.writingTask.focus = unit.title;
    for (const section of unit.lessonGuide.sections) {
      if (section.title.startsWith('Главная тема урока')) section.title = unit.title;
    }
    unit.lessonGuide.sections[0].body += ' '+note;
    const sentence = EDU.application[language][rank][index];
    const solution = sentence.match(/\[([^\]]+)\]/)[1];
    const complete = sentence.replace('['+solution+']',solution);
    unit.exercises.push({
      id:unit.id+'_apply',type:'fill',skill:'grammar',transfer:true,
      prompt:'Заполни пропуск. '+sentence.replace('['+solution+']','___'),
      answer:solution, explanation:complete+' '+note, hint:'Сначала определи, какая часть фразы пропущена.', hint2:note,
      masteryStages:['challenge']
    });
    unit.exercises.push({
      id:unit.id+'_turn',type:'listening',skill:'listening',dialogueComprehension:true,
      prompt:'Что означает реплика собеседника?',audioText:target.audio,answer:target.translation,
      options:turns.map(turn=>turn.translation), explanation:target.audio+' — '+target.translation,
      masteryStages:['practice','challenge'],dialogueTurn:true
    });
    const source = turns[(index+2)%turns.length];
    const words = source.audio.replace(/[!?.,¡¿;:。！？、，；：«»]/g,'').trim().split(/\s+/);
    const isChinese = language === 'zh';
    const tokens = isChinese ? Array.from(words.join('')) : words;
    // Leave the surrounding sentence visible; give a precise cue instead of an ambiguous translation.
    if (tokens.length >= 3) {
      const pos = Math.floor(tokens.length/2);
      const answer = tokens[pos];
      const marked = tokens.map((word,i)=>i===pos?'___':word).join(isChinese?'':' ');
      unit.exercises.push({
        id:unit.id+'_recall',type:'fill',skill:'language-use',
        prompt:'Вспомни реплику из диалога. '+source.translation+'\n'+marked,
        answer,explanation:source.audio+' — '+source.translation,
        hint:isChinese?'Впиши один иероглиф.':'Нужно одно слово из диалога.',
        masteryStages:['practice'],transfer:true
      });
    }
    unit.lessonGuide.mistakes = [unit.exercises.find(e=>e.type==='fill').explanation,
      unit.exercises.find(e=>e.type==='translate').explanation];
  }

  for (const language of ['en','de','es','fr','zh']) {
    const order = language === 'zh' ? levels.map((_,i)=>'HSK '+(i+1)) : language==='en' ? ['A0', ...levels] : levels;
    for (const level of order) {
      const course = catalog.getCourse(language,level);
      course.forEach((unit,index) => {
        if (language === 'en') english(unit,level,index);
        else multilingual(unit,language,order.indexOf(level),index);
        const plan = unit.learningStructure;
        if (language!=='en') {
          unit.writingTask.checklist = [
            'Я выполнил все части задания.',
            'Я использовал выражение из урока в своей ситуации.',
            language==='zh' ? 'Я проверил порядок слов, иероглифы и частицы.' : 'Я проверил порядок слов и формы глаголов.',
            'Я могу передать ту же мысль вслух без опоры на текст.'
          ];
        }
        plan.successCriteria=unit.writingTask.checklist;
        unit.canDo = unit.lessonGuide.goal = plan.objective = plan.outcome = unit.writingTask.instruction;
        const phases = [
          ['learn','Разобраться','Разбери пример и проверь, что узнаёшь новую форму.'],
          ['practice','Вспомнить','Восстанови фразу и объясни свой выбор.'],
          ['challenge','Применить','Проверь себя без опоры на образец.']
        ];
        plan.sequence = plan.lessonPath = phases.map(([id,title,description],i)=>({
          id,title,description,order:i+1,itemCount:unit.exercises.filter(e=>e.masteryStages.includes(id)).length
        }));
        plan.review.itemCount = unit.exercises.length;
        plan.coverage = [...new Set(unit.exercises.map(e=>e.skill))];
        for (const e of unit.exercises) {
          addVariants(e,language);
          e.learningPurpose ||= e.skill==='reading' ? 'Подкрепи ответ деталью из текста.'
            : e.type==='listening' ? 'Узнай смысл реплики на слух.' : 'Примени правило в новой фразе.';
          e.hint ||= e.type==='listening' ? 'Послушай ещё раз и выдели знакомую часть.' :
            e.type==='matching' ? 'Начни с пар, в которых уверен.' : unit.grammar;
          e.hint2 ||= e.skill==='reading' ? 'Отбрось утверждения, для которых в тексте нет оснований.'
            : e.type==='listening' ? 'Сначала определи, кто говорит и о чём.' : unit.theory;
        }
      });
    }
  }
})();
