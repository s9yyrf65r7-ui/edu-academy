
(function () {
'use strict';

/* =========================================
   EDU ACADEMY — LANGUAGE ENGINE
   English A1–C2
   ========================================= */

const EDU = window.EDU || {};
const STORAGE = {
  progress: 'edu_course_progress_v3',
  xp: 'edu_xp',
  completed: 'edu_completed',
  review: 'edu_spaced_review_v1',
  streak: 'edu_streak'
};

const LEVELS = {
  A1: {
    title: 'Beginner',
    description: 'Базовое повседневное общение',
    units: [
      {
        title: 'Personal information',
        topics: ['Introducing yourself','Countries and nationalities','Personal details','Questions about people'],
        grammar: ['Verb to be','Subject pronouns','Possessive adjectives','Basic questions'],
        vocabulary: ['identity','nationality','occupation','address','surname','neighbour','colleague'],
        canDo: 'Представляться, рассказывать о себе и задавать простые вопросы.'
      },
      {
        title: 'Family and relationships',
        topics: ['Family members','Describing people','Relationships','Possessions'],
        grammar: ['Possessive case','Have got','This / that / these / those'],
        vocabulary: ['relative','cousin','parents','sibling','friendly','married','single'],
        canDo: 'Рассказывать о семье и описывать людей.'
      },
      {
        title: 'Home and everyday life',
        topics: ['Rooms','Furniture','Household objects','Describing a home'],
        grammar: ['There is / There are','Articles','Prepositions of place'],
        vocabulary: ['apartment','cupboard','shelf','ceiling','comfortable','upstairs'],
        canDo: 'Описывать жильё и расположение предметов.'
      },
      {
        title: 'Daily routine',
        topics: ['Morning routine','Workday','Time','Habits'],
        grammar: ['Present Simple','Frequency adverbs','Do / Does'],
        vocabulary: ['commute','schedule','usually','rarely','weekday','shift','routine'],
        canDo: 'Рассказывать о распорядке дня и привычках.'
      },
      {
        title: 'Food and restaurants',
        topics: ['Meals','Ordering food','Ingredients','Preferences'],
        grammar: ['Countable and uncountable nouns','Some / Any','Much / Many'],
        vocabulary: ['ingredients','menu','bill','receipt','spicy','boiled','grilled'],
        canDo: 'Заказывать еду и обсуждать предпочтения.'
      },
      {
        title: 'Town and transport',
        topics: ['Places in town','Directions','Public transport','Tickets'],
        grammar: ['Imperatives','Prepositions of movement','Can / Cannot'],
        vocabulary: ['crossroads','platform','commute','traffic lights','destination','fare'],
        canDo: 'Спрашивать дорогу и пользоваться транспортом.'
      },
      {
        title: 'Free time',
        topics: ['Hobbies','Sports','Entertainment','Invitations'],
        grammar: ['Like / Love / Hate + ing','Can for ability','Object pronouns'],
        vocabulary: ['appointment','performance','competition','leisure','equipment'],
        canDo: 'Рассказывать об увлечениях и договариваться о встречах.'
      },
      {
        title: 'Shopping',
        topics: ['Clothes','Prices','Shops','Buying things'],
        grammar: ['Comparatives','Demonstratives','How much / How many'],
        vocabulary: ['discount','fitting room','exchange','refund','available','size'],
        canDo: 'Покупать вещи, спрашивать цену и сравнивать товары.'
      },
      {
        title: 'Health',
        topics: ['Symptoms','Body','At the pharmacy','Simple advice'],
        grammar: ['Should / Should not','Have got','Present Simple questions'],
        vocabulary: ['headache','symptom','appointment','medicine','painful','recover'],
        canDo: 'Описывать самочувствие и понимать простые рекомендации.'
      },
      {
        title: 'Past experiences',
        topics: ['Yesterday','Last weekend','Past events','Memories'],
        grammar: ['Past Simple','Regular verbs','Irregular verbs','Did questions'],
        vocabulary: ['journey','experience','unexpected','suddenly','remember','arrive'],
        canDo: 'Рассказывать о завершённых событиях в прошлом.'
      },
      {
        title: 'Plans and travel',
        topics: ['Future plans','Bookings','Hotels','Travel problems'],
        grammar: ['Going to','Will','Present Continuous for arrangements'],
        vocabulary: ['reservation','departure','arrival','luggage','accommodation','delay'],
        canDo: 'Обсуждать планы и решать простые проблемы в путешествии.'
      },
      {
        title: 'A1 Final Review',
        topics: ['Reading','Listening-style comprehension','Grammar review','Practical dialogues'],
        grammar: ['A1 grammar consolidation'],
        vocabulary: ['A1 vocabulary consolidation'],
        canDo: 'Использовать английский в основных повседневных ситуациях.'
      }
    ]
  },

  A2: {
    title: 'Elementary',
    description: 'Общение в знакомых ситуациях',
    units: [
      {title:'Travel experiences',topics:['Travel arrangements','Flight problems','Accommodation','Travel stories'],grammar:['Present Perfect introduction','Past Simple contrast'],vocabulary:['itinerary','destination','departure','refund','delayed','reservation'],canDo:'Обсуждать поездки и личный опыт.'},
      {title:'Work and responsibilities',topics:['Jobs','Responsibilities','Work schedules','Work problems'],grammar:['Present Continuous','Adverbs of manner','Have to'],vocabulary:['responsibility','colleague','deadline','application','experience','qualification'],canDo:'Описывать работу и обязанности.'},
      {title:'Technology',topics:['Devices','Applications','Internet','Digital communication'],grammar:['Present Perfect with already/yet','Infinitive of purpose'],vocabulary:['device','account','privacy','upload','download','connection'],canDo:'Обсуждать технологии и цифровые привычки.'},
      {title:'Stories and events',topics:['Unexpected events','Childhood','Memories','Narratives'],grammar:['Past Continuous','When / While','Past Simple contrast'],vocabulary:['embarrassed','fortunately','suddenly','realise','manage','refuse'],canDo:'Рассказывать истории и описывать события.'},
      {title:'Health and lifestyle',topics:['Healthy habits','Medical appointments','Advice','Lifestyle changes'],grammar:['Should','Must','Have to','Too / Enough'],vocabulary:['symptom','prescription','recover','balanced','exhausted','treatment'],canDo:'Обсуждать образ жизни и здоровье.'},
      {title:'Shopping and consumer choices',topics:['Online shopping','Complaints','Services','Comparisons'],grammar:['Comparatives and superlatives','Present Perfect'],vocabulary:['warranty','complaint','delivery','replacement','affordable','reliable'],canDo:'Сравнивать товары и решать проблемы с покупками.'},
      {title:'Education',topics:['Courses','Learning methods','Exams','Skills'],grammar:['Infinitive and gerund','Future forms'],vocabulary:['assignment','assessment','revision','concentrate','improve','achievement'],canDo:'Обсуждать образование и обучение.'},
      {title:'Social life',topics:['Invitations','Relationships','Making arrangements','Communication'],grammar:['Would like','Could','Present Continuous for plans'],vocabulary:['invitation','arrangement','relationship','conversation','suggestion','available'],canDo:'Поддерживать разговор и договариваться.'},
      {title:'Environment',topics:['Weather','Nature','Pollution','Everyday actions'],grammar:['First Conditional','Will / Might'],vocabulary:['pollution','recycle','waste','environment','reduce','protect'],canDo:'Говорить об окружающей среде.'},
      {title:'Media',topics:['Films','Books','News','Opinions'],grammar:['Relative clauses introduction','Adverbs'],vocabulary:['review','audience','plot','headline','report','opinion'],canDo:'Обсуждать медиа и выражать мнение.'},
      {title:'Problems and solutions',topics:['Everyday problems','Complaints','Suggestions','Consequences'],grammar:['First Conditional','Should have introduction'],vocabulary:['solution','consequence','prevent','avoid','decision','immediately'],canDo:'Объяснять проблему и предлагать решение.'},
      {title:'A2 Final Review',topics:['Reading','Dialogue comprehension','Grammar review','Practical communication'],grammar:['A2 consolidation'],vocabulary:['A2 vocabulary consolidation'],canDo:'Уверенно общаться в знакомых повседневных ситуациях.'}
    ]
  },

  B1: {
    title: 'Intermediate',
    description: 'Самостоятельное общение и аргументация',
    units: [
      {title:'Professional development',topics:['Career choices','Work culture','Interviews','Professional skills'],grammar:['Present Perfect vs Past Simple','Present Perfect Continuous'],vocabulary:['promotion','workload','recruitment','negotiate','qualification','performance'],canDo:'Обсуждать карьеру и профессиональный опыт.'},
      {title:'Education and research',topics:['Academic life','Learning strategies','Research','Presentations'],grammar:['Relative clauses','Reported speech'],vocabulary:['curriculum','assignment','research','evidence','methodology','feedback'],canDo:'Объяснять учебные процессы и представлять результаты.'},
      {title:'Society',topics:['Social changes','Communities','Public services','Social issues'],grammar:['Passive voice','Second Conditional'],vocabulary:['inequality','community','policy','impact','access','trend'],canDo:'Обсуждать общественные вопросы.'},
      {title:'Decision making',topics:['Difficult decisions','Risk','Opportunities','Consequences'],grammar:['Second Conditional','Third Conditional'],vocabulary:['alternative','consequence','estimate','hesitate','opportunity','outcome'],canDo:'Объяснять решения и гипотетические ситуации.'},
      {title:'Culture and identity',topics:['Traditions','Cultural differences','Communication','Identity'],grammar:['Reported speech','Modal verbs'],vocabulary:['assumption','custom','perspective','interpret','appropriate','misunderstanding'],canDo:'Обсуждать культурные различия.'},
      {title:'Environment and sustainability',topics:['Climate','Energy','Urban development','Solutions'],grammar:['Passive forms','Modals of deduction'],vocabulary:['emissions','renewable','infrastructure','sustainable','conservation','shortage'],canDo:'Аргументировать экологические решения.'},
      {title:'Media literacy',topics:['Journalism','Misinformation','Advertising','Public opinion'],grammar:['Reporting verbs','Advanced relative clauses'],vocabulary:['credibility','bias','allegation','disclose','contradict','scrutiny'],canDo:'Оценивать информацию и источники.'},
      {title:'Relationships and conflict',topics:['Disagreement','Boundaries','Negotiation','Resolution'],grammar:['Wish / If only','Modal verbs'],vocabulary:['compromise','conflict','mediate','assertive','misinterpret','resolve'],canDo:'Обсуждать разногласия и находить компромисс.'},
      {title:'Science and discovery',topics:['Research','Inventions','Scientific claims','Technology'],grammar:['Passive reporting','Conditionals'],vocabulary:['hypothesis','breakthrough','evidence','trial','implication','replicate'],canDo:'Объяснять научные идеи.'},
      {title:'Money and economics',topics:['Personal finance','Markets','Business','Economic change'],grammar:['Future perfect introduction','Complex clauses'],vocabulary:['revenue','expenditure','investment','inflation','budget','forecast'],canDo:'Обсуждать финансовые и экономические вопросы.'},
      {title:'Narrative and expression',topics:['Personal stories','Experiences','Descriptive writing','Point of view'],grammar:['Past narrative forms','Cohesion'],vocabulary:['unexpected','reluctant','eventually','meanwhile','whereas','despite'],canDo:'Создавать связные рассказы и тексты.'},
      {title:'B1 Final Review',topics:['Reading','Listening comprehension','Writing','Speaking scenarios'],grammar:['B1 consolidation'],vocabulary:['B1 vocabulary consolidation'],canDo:'Самостоятельно общаться на знакомые и абстрактные темы.'}
    ]
  },

  B2: {
    title: 'Upper Intermediate',
    description: 'Свободное общение и сложные дискуссии',
    units: [
      {title:'Business and economy',topics:['Corporate strategy','Markets','Management','Economic policy'],grammar:['Mixed conditionals','Inversion'],vocabulary:['stakeholder','revenue','acquisition','incentive','turnover','allocate'],canDo:'Анализировать деловые решения.'},
      {title:'Science and innovation',topics:['Research ethics','Technology trends','Evidence','Regulation'],grammar:['Cleft sentences','Participle clauses'],vocabulary:['hypothesis','replicate','viable','substantial','breakthrough','regulate'],canDo:'Обсуждать сложные научные вопросы.'},
      {title:'Politics and public debate',topics:['Public policy','Institutions','Elections','Media influence'],grammar:['Passive reporting','Advanced modals'],vocabulary:['legislation','accountability','constituency','controversial','scrutiny','mandate'],canDo:'Участвовать в общественных дискуссиях.'},
      {title:'Psychology and behaviour',topics:['Cognitive bias','Motivation','Decision making','Behaviour'],grammar:['Discourse markers','Complex noun phrases'],vocabulary:['perception','reinforce','trigger','tendency','impulse','awareness'],canDo:'Объяснять психологические процессы.'},
      {title:'Law and ethics',topics:['Legal responsibility','Privacy','Rights','Ethical dilemmas'],grammar:['Modal perfects','Passive structures'],vocabulary:['liability','compliance','consent','infringement','safeguard','enforce'],canDo:'Обсуждать право и этические дилеммы.'},
      {title:'Global challenges',topics:['Migration','Resources','International cooperation','Resilience'],grammar:['Inversion','Advanced conditionals'],vocabulary:['displacement','scarcity','resilience','mitigate','vulnerable','intervention'],canDo:'Аргументировать решения глобальных проблем.'},
      {title:'Literature and criticism',topics:['Literary movements','Narrative voice','Interpretation','Critical response'],grammar:['Stylistic variation','Advanced clauses'],vocabulary:['ambiguous','evocative','ironic','subtle','connotation','narrative'],canDo:'Анализировать художественные тексты.'},
      {title:'Negotiation and leadership',topics:['Conflict management','Persuasion','Leadership','Organisational change'],grammar:['Emphasis','Hedging'],vocabulary:['concession','impasse','leverage','consensus','delegate','contingency'],canDo:'Вести переговоры и убеждать.'},
      {title:'Digital society',topics:['Artificial intelligence','Data privacy','Automation','Digital ethics'],grammar:['Complex passive','Nominalisation'],vocabulary:['algorithm','surveillance','automation','dataset','vulnerability','regulation'],canDo:'Обсуждать цифровые технологии и их последствия.'},
      {title:'Global communication',topics:['Diplomacy','Cross-cultural work','International relations','Public speaking'],grammar:['Register control','Complex reporting'],vocabulary:['reciprocal','bilateral','diplomatic','precedent','consensus','provisional'],canDo:'Общаться в международной среде.'},
      {title:'Advanced argumentation',topics:['Debate','Counterarguments','Evidence','Persuasive writing'],grammar:['Advanced cohesion','Concession clauses'],vocabulary:['contention','premise','counterargument','corroborate','inference','validity'],canDo:'Защищать сложную позицию.'},
      {title:'B2 Final Review',topics:['Advanced reading','Listening','Essay writing','Debate'],grammar:['B2 consolidation'],vocabulary:['B2 vocabulary consolidation'],canDo:'Уверенно обсуждать сложные и абстрактные темы.'}
    ]
  },

  C1: {
    title: 'Advanced',
    description: 'Гибкое владение академическим и профессиональным языком',
    units: [
      {title:'Academic discourse',topics:['Research arguments','Academic conventions','Critical reading','Synthesis'],grammar:['Hedging','Nominalisation'],vocabulary:['premise','contention','corroborate','inference','methodology','validity'],canDo:'Строить академическую аргументацию.'},
      {title:'Leadership and governance',topics:['Corporate governance','Strategic decisions','Accountability','Change management'],grammar:['Complex noun phrases','Emphasis'],vocabulary:['governance','succession','delegation','consensus','restructure','contingency'],canDo:'Обсуждать стратегию и управление.'},
      {title:'Rhetoric and persuasion',topics:['Rhetorical devices','Public speeches','Tone','Persuasive language'],grammar:['Cleft structures','Fronting'],vocabulary:['connotation','ambiguity','euphemism','irony','persuasive','implication'],canDo:'Анализировать риторику и убеждать.'},
      {title:'Research methodology',topics:['Research design','Data interpretation','Limitations','Peer review'],grammar:['Participle clauses','Complex passives'],vocabulary:['longitudinal','replicate','variable','robust','tentative','dataset'],canDo:'Оценивать методологию и научные выводы.'},
      {title:'Diplomacy and negotiation',topics:['International negotiations','Formal correspondence','Conflict resolution','Policy language'],grammar:['Subjunctive','Formal inversion'],vocabulary:['concession','stipulate','reciprocal','leverage','contentious','mediate'],canDo:'Вести сложные формальные переговоры.'},
      {title:'Culture and identity',topics:['Representation','Cultural memory','Social narratives','Identity'],grammar:['Register variation','Pragmatics'],vocabulary:['heritage','assimilation','marginalise','belonging','intersection','pluralism'],canDo:'Точно обсуждать культурные и социальные темы.'},
      {title:'Advanced literature',topics:['Narrative perspective','Symbolism','Intertextuality','Critical interpretation'],grammar:['Stylistic syntax','Ellipsis'],vocabulary:['juxtaposition','allusion','subtext','motif','ambivalence','cadence'],canDo:'Интерпретировать сложные литературные тексты.'},
      {title:'Professional communication',topics:['Executive communication','Reports','Presentations','Difficult conversations'],grammar:['Conciseness','Register control'],vocabulary:['remit','ramifications','discrepancy','stringent','streamline','salient'],canDo:'Писать и говорить на профессиональном уровне.'},
      {title:'Ethics and philosophy',topics:['Moral reasoning','Responsibility','Justice','Philosophical debate'],grammar:['Complex conditionals','Argument structure'],vocabulary:['intrinsic','contingent','ethical','autonomy','equity','legitimacy'],canDo:'Обсуждать абстрактные философские идеи.'},
      {title:'Media and discourse',topics:['Framing','Public narratives','Information integrity','Discourse analysis'],grammar:['Implied meaning','Advanced cohesion'],vocabulary:['framing','discourse','presupposition','salient','equivocal','scrutiny'],canDo:'Анализировать сложные публичные дискуссии.'},
      {title:'Precision and nuance',topics:['Collocations','Idiomatic language','Pragmatic meaning','Stylistic choice'],grammar:['Nuanced modality','Advanced syntax'],vocabulary:['ostensibly','arguably','notwithstanding','unequivocal','perfunctory','scrupulous'],canDo:'Выражать тонкие смысловые оттенки.'},
      {title:'C1 Final Review',topics:['Academic reading','Listening','Research writing','Oral argument'],grammar:['C1 consolidation'],vocabulary:['C1 vocabulary consolidation'],canDo:'Гибко использовать английский в сложных контекстах.'}
    ]
  },

  C2: {
    title: 'Proficiency',
    description: 'Точное и естественное владение языком',
    units: [
      {title:'Nuance and implication',topics:['Implied meaning','Understatement','Irony','Pragmatic interpretation'],grammar:['Pragmatic structures','Ellipsis'],vocabulary:['understatement','hyperbole','sardonic','facetious','tacit','equivocal'],canDo:'Распознавать скрытые смыслы и тонкие оттенки.'},
      {title:'Literary interpretation',topics:['Subtext','Narrative ambiguity','Literary criticism','Stylistic effects'],grammar:['Stylistic analysis','Advanced syntax'],vocabulary:['juxtaposition','allusion','ambivalence','cadence','evocative','incongruous'],canDo:'Анализировать сложную художественную прозу.'},
      {title:'Diplomatic language',topics:['Formal negotiation','Policy statements','Diplomatic correspondence','International agreements'],grammar:['Formal register','Inversion'],vocabulary:['notwithstanding','proviso','conciliatory','unilateral','ratify','precedent'],canDo:'Использовать точный дипломатический язык.'},
      {title:'Complex reasoning',topics:['Logical fallacies','Paradox','Epistemology','Critical reasoning'],grammar:['Argument structure','Advanced conditionals'],vocabulary:['fallacy','paradox','conjecture','entail','premise','caveat'],canDo:'Формулировать и оценивать сложные рассуждения.'},
      {title:'Professional mastery',topics:['Executive reports','High-stakes communication','Due diligence','Strategic recommendations'],grammar:['Register control','Concision'],vocabulary:['ramifications','discrepancy','stringent','facilitate','salient','due diligence'],canDo:'Точно общаться в сложных профессиональных ситуациях.'},
      {title:'Language and society',topics:['Language change','Sociolinguistics','Pragmatics','Language ideology'],grammar:['Discourse analysis','Register variation'],vocabulary:['presupposition','confluence','discernment','pragmatics','eloquence','coherence'],canDo:'Анализировать язык как социальное явление.'},
      {title:'Advanced rhetoric',topics:['Persuasion','Subtle criticism','Public discourse','Stylistic control'],grammar:['Rhetorical emphasis','Complex cohesion'],vocabulary:['oblique','incisive','polemical','measured','succinct','compelling'],canDo:'Выстраивать убедительную и стилистически точную речь.'},
      {title:'Translation and interpretation',topics:['Semantic equivalence','Idioms','Register','Cultural context'],grammar:['Contrastive structures','Pragmatic equivalence'],vocabulary:['equivalence','connotation','collocation','idiomatic','contextual','register'],canDo:'Передавать смысл с учётом контекста и стиля.'},
      {title:'Advanced listening and inference',topics:['Implied arguments','Speaker intention','Accent variation','Dense information'],grammar:['Ellipsis','Discourse markers'],vocabulary:['inference','intonation','ambiguity','qualification','stance','subtlety'],canDo:'Понимать сложную устную речь и намерения говорящего.'},
      {title:'Integrated communication',topics:['Debate','Synthesis','Critical response','Spontaneous discussion'],grammar:['Integrated grammar review'],vocabulary:['synthesis','discernment','eloquence','coherence','nuance','articulate'],canDo:'Свободно интегрировать все языковые навыки.'},
      {title:'Mastery workshop',topics:['Precision','Style','Argument','Professional and academic tasks'],grammar:['C2 mastery review'],vocabulary:['C2 vocabulary consolidation'],canDo:'Демонстрировать точность, гибкость и естественность.'},
      {title:'C2 Final Review',topics:['Complex reading','Listening inference','Advanced writing','Oral defence'],grammar:['C2 consolidation'],vocabulary:['Full C2 review'],canDo:'Уверенно использовать язык практически в любой ситуации.'}
    ]
  }
};

/* Состояние курса */
const state = {
  language: 'en',
  level: 'A1',
  unit: 0,
  lesson: 0,
  task: 0,
  answers: [],
  session: null
};

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (_) {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProgress() {
  return load(STORAGE.progress, {});
}

function setProgress(data) {
  save(STORAGE.progress, data);
}

function getXP() {
  return Number(localStorage.getItem(STORAGE.xp) || 0);
}

function addXP(amount) {
  const next = getXP() + amount;
  localStorage.setItem(STORAGE.xp, String(next));
  return next;
}

function lessonKey(level, unit, lesson) {
  return `en_${level}_u${unit + 1}_l${lesson + 1}`;
}

function isLessonComplete(level, unit, lesson) {
  const progress = getProgress();
  return Boolean(progress[lessonKey(level, unit, lesson)]?.completed);
}

function getLevelProgress(level) {
  const curriculum = LEVELS[level];
  if (!curriculum) return null;

  let completed = 0;
  const total = curriculum.units.length * 3;

  curriculum.units.forEach((unit, unitIndex) => {
    for (let lesson = 0; lesson < 3; lesson++) {
      if (isLessonComplete(level, unitIndex, lesson)) completed++;
    }
  });

  return {
    completed,
    total,
    percent: Math.round(completed / total * 100)
  };
}

function getUnit(level, unitIndex) {
  return LEVELS[level]?.units[unitIndex] || null;
}

function canOpenUnit(level, unitIndex) {
  if (unitIndex === 0) return true;
  return isLessonComplete(level, unitIndex - 1, 2);
}

function getCurriculum() {
  return LEVELS;
}

/* Публичный интерфейс */
window.EDU = EDU;
EDU.levels = LEVELS;
EDU.state = state;
EDU.getXP = getXP;
EDU.addXP = addXP;
EDU.getProgress = getProgress;
EDU.getLevelProgress = getLevelProgress;
EDU.getUnit = getUnit;
EDU.canOpenUnit = canOpenUnit;
EDU.isLessonComplete = isLessonComplete;
EDU.lessonKey = lessonKey;
EDU.getCurriculum = getCurriculum;

})();
(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const REVIEW_KEY = 'edu_spaced_review_v2';

  function normalize(value) {
    return String(value ?? '')
      .toLowerCase()
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/[.,!?;:()[\]"]/g, '')
      .replace(/\s+/g, ' ');
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function readReview() {
    try {
      return JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveReview(items) {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(items));
  }

  function addToReview(question, answer, explanation) {
    const items = readReview();
    const id = question.id || normalize(question.prompt || answer);

    const existing = items.find(item => item.id === id);

    if (existing) {
      existing.interval = 1;
      existing.due = Date.now() + 10 * 60 * 1000;
      existing.mistakes = (existing.mistakes || 0) + 1;
    } else {
      items.push({
        id,
        question,
        answer,
        explanation: explanation || '',
        interval: 1,
        mistakes: 1,
        due: Date.now() + 10 * 60 * 1000
      });
    }

    saveReview(items);
  }

  function getReviewQueue(limit = 10) {
    const now = Date.now();

    return readReview()
      .filter(item => item.due <= now)
      .sort((a, b) => a.due - b.due)
      .slice(0, limit);
  }

  function updateReview(id, correct) {
    const items = readReview();
    const item = items.find(entry => entry.id === id);

    if (!item) return;

    if (correct) {
      item.interval = Math.min((item.interval || 1) * 2, 30);
      item.due = Date.now() + item.interval * 24 * 60 * 60 * 1000;
      item.mistakes = Math.max(0, (item.mistakes || 0) - 1);
    } else {
      item.interval = 1;
      item.due = Date.now() + 10 * 60 * 1000;
      item.mistakes = (item.mistakes || 0) + 1;
    }

    saveReview(items);
  }

  function checkExercise(exercise, response) {
    const type = exercise.type;
    let correct = false;
    let expected = exercise.answer;

    if (type === 'choice' || type === 'listening') {
      correct = normalize(response) === normalize(exercise.answer);
    }

    if (type === 'translate' || type === 'fill' || type === 'writing') {
      const answers = Array.isArray(exercise.accept)
        ? exercise.accept
        : [exercise.answer];

      correct = answers.some(answer =>
        normalize(response) === normalize(answer)
      );

      expected = answers[0];
    }

    if (type === 'word_order') {
      const actual = Array.isArray(response)
        ? response.join(' ')
        : response;

      correct = normalize(actual) === normalize(exercise.answer);
    }

    if (type === 'matching') {
      const expectedPairs = exercise.pairs || [];
      const actualPairs = response || {};

      correct = expectedPairs.length > 0 &&
        expectedPairs.every(pair =>
          normalize(actualPairs[pair.left]) === normalize(pair.right)
        );
    }

    if (type === 'speaking') {
      const accepted = exercise.accept || [exercise.answer];

      correct = accepted.some(answer =>
        normalize(response) === normalize(answer)
      );
    }

    return {
      correct,
      expected,
      explanation: exercise.explanation || '',
      translation: exercise.translation || '',
      hint: exercise.hint || ''
    };
  }

  function createSession(lesson) {
    if (!lesson || !Array.isArray(lesson.exercises)) {
      throw new Error('Урок должен содержать массив exercises.');
    }

    const exercises = lesson.exercises.map((exercise, index) => ({
      ...exercise,
      id: exercise.id || `${lesson.id || 'lesson'}_${index + 1}`
    }));

    let currentIndex = 0;
    let correctCount = 0;
    let mistakeCount = 0;
    let finished = false;
    let answered = false;

    function current() {
      return exercises[currentIndex] || null;
    }

    function progress() {
      return {
        current: Math.min(currentIndex + 1, exercises.length),
        total: exercises.length,
        percent: exercises.length
          ? Math.round((currentIndex / exercises.length) * 100)
          : 100
      };
    }

    function submit(response) {
      if (finished || answered) {
        return { error: 'На это задание уже ответили.' };
      }

      const exercise = current();

      if (!exercise) {
        return { error: 'В уроке больше нет заданий.' };
      }

      const result = checkExercise(exercise, response);
      answered = true;

      if (result.correct) {
        correctCount++;

        if (typeof EDU.addXP === 'function') {
          EDU.addXP(exercise.xp || 5);
        }
      } else {
        mistakeCount++;

        addToReview(
          exercise,
          result.expected,
          result.explanation
        );
      }

      return {
        ...result,
        progress: progress(),
        correctCount,
        mistakeCount
      };
    }

    function next() {
      if (!answered) {
        return { error: 'Сначала ответьте на задание.' };
      }

      currentIndex++;
      answered = false;

      if (currentIndex >= exercises.length) {
        finished = true;

        const percent = exercises.length
          ? Math.round((correctCount / exercises.length) * 100)
          : 0;

        return {
          finished: true,
          correctCount,
          mistakeCount,
          total: exercises.length,
          percent,
          passed: percent >= (lesson.passPercent || 70)
        };
      }

      return {
        finished: false,
        exercise: current(),
        progress: progress()
      };
    }

    return {
      lesson,
      current,
      submit,
      next,
      progress,
      get finished() {
        return finished;
      }
    };
  }

  function speak(text, lang = 'en-US') {
    if (!('speechSynthesis' in window)) {
      return false;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;

    window.speechSynthesis.speak(utterance);
    return true;
  }

  function recognizeSpeech(lang = 'en-US') {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      return Promise.reject(
        new Error('Распознавание речи не поддерживается этим браузером.')
      );
    }

    return new Promise((resolve, reject) => {
      const recognition = new SpeechRecognition();

      recognition.lang = lang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 3;

      recognition.onresult = event => {
        const alternatives = [];

        for (const result of event.results[0]) {
          alternatives.push(result.transcript);
        }

        resolve(alternatives);
      };

      recognition.onerror = event => {
        reject(new Error(event.error || 'Ошибка распознавания речи.'));
      };

      recognition.start();
    });
  }

  function buildChoiceExercise(data) {
    return {
      type: 'choice',
      prompt: data.prompt,
      options: shuffle(data.options || []),
      answer: data.answer,
      explanation: data.explanation || '',
      hint: data.hint || '',
      xp: data.xp || 5
    };
  }

  function buildWordOrderExercise(data) {
    return {
      type: 'word_order',
      prompt: data.prompt,
      words: shuffle(data.words || []),
      answer: data.answer,
      translation: data.translation || '',
      explanation: data.explanation || '',
      xp: data.xp || 5
    };
  }

  function buildFillExercise(data) {
    return {
      type: 'fill',
      prompt: data.prompt,
      answer: data.answer,
      accept: data.accept || [data.answer],
      explanation: data.explanation || '',
      hint: data.hint || '',
      xp: data.xp || 5
    };
  }

  EDU.lessonEngine = {
    createSession,
    checkExercise,
    buildChoiceExercise,
    buildWordOrderExercise,
    buildFillExercise,
    addToReview,
    getReviewQueue,
    updateReview,
    speak,
    recognizeSpeech,
    normalize
  };

})();
