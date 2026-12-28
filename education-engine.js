
(function () {
'use strict';

/* =========================================
   EDU ACADEMY — LANGUAGE ENGINE
   English A1–C2
   ========================================= */


const EDU = window.EDU || {};

// Compatibility bridge: use authoredCurriculum as the single source of truth
// while the progress engine still consumes the legacy courseCatalog interface.
if (!EDU.courseCatalog && EDU.authoredCurriculum) {
  const parseCourseKey = value => {
    const key = String(value || '').toUpperCase().replace(/\s+/g, '');
    const match = key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    if (match) return {
      language: match[1].toLowerCase(),
      level: match[2].startsWith('HSK') ? 'HSK ' + match[2].slice(3) : match[2]
    };
    return { language: 'en', level: key };
  };
  const languageNames = { en:'Английский', de:'Немецкий', es:'Испанский', fr:'Французский', zh:'Китайский' };
  EDU.courseCatalog = {
    getCourse(value) {
      const parsed = parseCourseKey(value);
      const units = EDU.authoredCurriculum.getCourse(parsed.language, parsed.level);
      if (!Array.isArray(units) || !units.length) return null;
      return {
        title: (languageNames[parsed.language] || parsed.language.toUpperCase()) + ' ' + parsed.level,
        description: 'Последовательная программа: изучение, практика и закрепление материала.',
        units
      };
    },
    getUnit(value, unitIndex) {
      return this.getCourse(value)?.units?.[Number(unitIndex)] || null;
    }
  };
}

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
  const curriculum = LEVELS[level] || EDU.courseCatalog?.getCourse(level);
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
  if (LEVELS[level]?.units[unitIndex]) return LEVELS[level].units[unitIndex];
  return EDU.courseCatalog?.getUnit(level, unitIndex) || null;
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

  const normalize = EDU.answers.normalize;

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
      const items = JSON.parse(localStorage.getItem((typeof eduAccountKey==="function"?eduAccountKey(REVIEW_KEY):REVIEW_KEY)) || '[]');
      return Array.isArray(items) ? items.filter(item => item && typeof item === 'object') : [];
    } catch {
      return [];
    }
  }

  function saveReview(items) {
    try { localStorage.setItem((typeof eduAccountKey==="function"?eduAccountKey(REVIEW_KEY):REVIEW_KEY), JSON.stringify(items)); } catch (error) { console.warn('EDU review storage unavailable', error); }
  }

  // One clock for graded mistakes, practice, and the skills dashboard.
  // An immediate repeat after seeing the key is not a delayed recall.
  function nextReview(previous, correct, assisted = false, now = Date.now()) {
    const retry = now + 10 * 60 * 1000;
    if (!correct) return {due:retry, interval:0, repetitions:0, updatedAt:now};
    if (previous?.due > now) return previous;
    if (assisted) return {due:retry, interval:0, repetitions:0, updatedAt:now};
    const repetitions = (Number(previous?.repetitions) || 0) + 1;
    const intervals = [1,3,7,14,30];
    const interval = intervals[Math.min(repetitions,intervals.length)-1];
    return {due:now + interval*86400000, interval, repetitions, updatedAt:now};
  }

  function addToReview(question, answer) {
    const items = readReview();
    const id = question.id || normalize(question.prompt || answer);
    const index = items.findIndex(item => item.id === id);
    const record = {id, mistakes:(Number(items[index]?.mistakes)||0)+1, ...nextReview(null,false)};
    // The full exercise, solution and explanation already exist in the course.
    if (index < 0) items.push(record);
    else items[index]=record;
    saveReview(items);
    return record;
  }

  function getReviewQueue(limit = 10) {
    const now = Date.now();

    return readReview()
      .filter(item => item.due <= now)
      .sort((a, b) => a.due - b.due)
      .slice(0, limit);
  }

  // Put due mistakes back into practice before unseen questions.
  // Keep the stage's normal rotation for the remaining unique exercises.
  function selectAdaptiveExercises(exercises, stageId, reviewItems, limit = 5) {
    const source = Array.isArray(exercises) ? exercises : [];
    if (!source.length) return { exercises: [], reviewCount: 0 };
    const byId = new Map(source.map(item => [String(item.id || ''), item]));
    const stageIndex = ({ learn: 0, practice: 1, challenge: 2 })[stageId];
    if (stageIndex === undefined) return { exercises: [], reviewCount: 0 };
    const due = (Array.isArray(reviewItems) ? reviewItems : [])
      .filter(item => item && byId.has(String(item.id || '')))
      .sort((a, b) => (Number(b.mistakes) || 0) - (Number(a.mistakes) || 0)
        || (Number(a.due) || 0) - (Number(b.due) || 0));
    const selected = [];
    const seen = new Set();
    due.forEach(item => {
      const id = String(item.id);
      if (selected.length < limit && !seen.has(id)) {
        selected.push(byId.get(id));
        seen.add(id);
      }
    });
    const start = (stageIndex * 2) % source.length;
    for (let offset = 0; offset < source.length && selected.length < limit; offset++) {
      const exercise = source[(start + offset) % source.length];
      const id = String(exercise.id || '');
      if (!seen.has(id)) {
        selected.push(exercise);
        seen.add(id);
      }
    }
    return { exercises: selected, reviewCount: Math.min(due.length, selected.length) };
  }

  function updateReview(id, correct, assisted = false) {
    const items = readReview();
    const index = items.findIndex(entry => entry.id === id);
    const item = items[index];
    if (!item) return;
    const next = nextReview(item,correct,assisted);
    if (next === item) return item;
    const mistakes = Math.max(0,(Number(item.mistakes)||0)+(correct ? assisted ? 0 : -1 : 1));
    items[index] = {id,mistakes,...next};
    saveReview(items);
    return items[index];
  }

  function checkExercise(exercise, response) {
    const correct = EDU.answers.matches(exercise, response);
    const expected = exercise.type === 'matching' ? exercise.pairs : exercise.answer;

    return {
      correct,
      expected,
      explanation: exercise.explanation || '',
      translation: exercise.translation || '',
      hint: exercise.hint || ''
    };
  }

  function shuffleWordBank(items) {
    const source = Array.isArray(items) ? [...items] : [];
    if (source.length < 2) return source;

    const shuffled = shuffle(source);
    if (shuffled.some((word, index) => word !== source[index])) return shuffled;

    // Не допускаем случай, когда случайная сортировка оставила исходный порядок.
    const differentIndex = source.findIndex((word, index) => index > 0 && word !== source[0]);
    if (differentIndex > 0) {
      [shuffled[0], shuffled[differentIndex]] = [shuffled[differentIndex], shuffled[0]];
    }
    return shuffled;
  }

  function createSession(lesson) {
    if (!lesson || !Array.isArray(lesson.exercises)) {
      throw new Error('Урок должен содержать массив exercises.');
    }

    // A fresh attempt gets a new exercise order; resumed attempts keep their saved order.
    const sessionSource = lesson.guidedOrder || (Array.isArray(lesson.resumeAnswers) && lesson.resumeAnswers.length)
      ? lesson.exercises.slice()
      : shuffle(lesson.exercises);
    const exercises = sessionSource.map((exercise, index) => ({
      ...exercise,
      ...(exercise.type === 'word_order' ? { words: shuffleWordBank(exercise.words) } : {}),
      ...(Array.isArray(exercise.options) && ['choice','listening'].includes(exercise.type)
        ? { options: shuffle(exercise.options) } : {}),
      ...(exercise.type === 'matching' && Array.isArray(exercise.pairs)
        ? { pairs: shuffle(exercise.pairs) } : {}),
      id: exercise.id || `${lesson.id || 'lesson'}_${index + 1}`
    }));
    const restoredAnswers = Array.isArray(lesson.resumeAnswers)
      ? lesson.resumeAnswers.slice(0, exercises.length)
      : [];

    let currentIndex = restoredAnswers.length;
    let correctCount = 0;
    let mistakeCount = 0;
    let finished = currentIndex >= exercises.length;
    let answered = false;
    const answerLog = restoredAnswers.slice();

    restoredAnswers.forEach((response, index) => {
      const result = checkExercise(exercises[index], response);
      if (result.correct) correctCount++;
      else mistakeCount++;
    });

    function current() {
      return finished ? null : exercises[currentIndex] || null;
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

    function summary() {
      const percent = exercises.length
        ? Math.round((correctCount / exercises.length) * 100)
        : 0;
      return {
        finished: true,
        correctCount,
        mistakeCount,
        total: exercises.length,
        percent,
        passed: percent >= (lesson.passPercent || 70),
        answers: answerLog.slice(),
        exerciseIds: exercises.map(exercise => exercise.id)
      };
    }

    function snapshot() {
      return {
        answers: answerLog.slice(),
        exerciseIds: exercises.map(exercise=>exercise.id),
        completed: answerLog.length,
        total: exercises.length,
        savedAt: Date.now()
      };
    }

    function submit(response, assisted = false) {
      if (finished || answered) {
        return { error: 'На это задание уже ответили.' };
      }

      const exercise = current();

      if (!exercise) {
        return { error: 'В уроке больше нет заданий.' };
      }

      const result = checkExercise(exercise, response);
      answerLog.push(response);
      answered = true;

      if (result.correct) {
        correctCount++;
        if (!lesson.correction) result.review = updateReview(exercise.id, true, assisted);

        if (!lesson.serverAuthoritative && !lesson.deferXP && typeof EDU.addXP === 'function') {
          EDU.addXP(exercise.xp || 5);
        }
      } else {
        mistakeCount++;
        if (!lesson.correction) {
          result.review = addToReview(exercise, result.expected);
          EDU.reviewPractice?.captureMistakes?.(exercise, response, {
            courseKey: lesson.courseKey || 'en:A1',
            unitIndex: exercise.unitIndex ?? lesson.unitIndex
          });
        }
      }

      return {
        ...result,
        assisted,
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
        return summary();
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
      snapshot,
      summary,
      get finished() {
        return finished;
      }
    };
  }

  let speechRequestId = 0;
  let speechStartTimer = null;

  function stopSpeaking() {
    speechRequestId++;
    EDU.lessonAudio?.stop();
    if (speechStartTimer !== null) {
      window.clearTimeout(speechStartTimer);
      speechStartTimer = null;
    }
    window.speechSynthesis?.cancel();
  }

  function speak(text, lang = 'en-US', slow = false, unavailable = () => {}) {
    const phrase = String(text ?? '').replace(/\s+/g,' ').trim();
    if (!phrase) return false;
    stopSpeaking();
    const requestId = speechRequestId;
    const locale = String(lang || 'en-US');
    const synth = window.speechSynthesis;
    const failed = () => { if (requestId === speechRequestId) unavailable(); };

    // Only fall back to a device voice when a recording is unavailable.
    function deviceVoice() {
      if (requestId !== speechRequestId) return false;
      if (!synth || !window.SpeechSynthesisUtterance) return false;
      synth.cancel();
      // iOS can replay an old utterance if cancel and speak share a tick.
      speechStartTimer = window.setTimeout(() => {
        speechStartTimer = null;
        if (requestId !== speechRequestId) return;
        try {
          const utterance = new window.SpeechSynthesisUtterance(phrase);
          utterance.text = phrase;
          utterance.lang = locale;
          utterance.rate = slow ? 0.75 : 0.94;
          const language = locale.toLowerCase().split(/[-_]/)[0];
          const voices = (synth.getVoices?.() || []).filter(voice =>
            voice.lang.toLowerCase().split(/[-_]/)[0] === language);
          const score = voice =>
            (voice.lang.toLowerCase() === locale.toLowerCase() ? 20 : 0) +
            (/enhanced|premium|neural|natural|siri/i.test(voice.name) ? 35 : 0) -
            (/compact|novelty|whisper|robot/i.test(voice.name) ? 60 : 0);
          if (voices.length) utterance.voice = voices.sort((a,b) => score(b)-score(a))[0];
          utterance.onerror = failed;
          synth.speak(utterance);
        } catch { failed(); }
      }, 120);
      return true;
    }

    return EDU.lessonAudio?.play(phrase,locale,slow,() => {
      if (!deviceVoice()) failed();
    }) || deviceVoice();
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
      let settled = false;
      let receivedResult = false;

      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        callback(value);
      };

      recognition.lang = lang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 3;

      recognition.onresult = event => {
        if (settled) return;
        const alternatives = [];
        const firstResult = event.results && event.results[0];

        if (firstResult) {
          for (const result of firstResult) {
            const transcript = String(result.transcript || '').trim();
            if (transcript && !alternatives.includes(transcript)) alternatives.push(transcript);
          }
        }

        if (alternatives.length) {
          receivedResult = true;
          finish(resolve, alternatives);
        }
      };

      recognition.onnomatch = () => {
        finish(reject, new Error('Не удалось разобрать речь. Повтори фразу чуть медленнее.'));
      };

      recognition.onerror = event => {
        const messages = {
          'no-speech': 'Речь не обнаружена. Разреши доступ к микрофону и попробуй ещё раз.',
          'audio-capture': 'Не удалось получить звук с микрофона.',
          'not-allowed': 'Нет доступа к микрофону. Разреши его в настройках браузера.',
          'service-not-allowed': 'Сервис распознавания речи недоступен в этом браузере.',
          'network': 'Ошибка сети при распознавании речи. Проверь подключение.',
          'aborted': 'Распознавание речи было остановлено.'
        };
        finish(reject, new Error(messages[event.error] || event.error || 'Ошибка распознавания речи.'));
      };

      recognition.onend = () => {
        if (!receivedResult) {
          finish(reject, new Error('Не удалось распознать ответ. Попробуй произнести его ещё раз.'));
        }
      };

      try {
        recognition.start();
      } catch (error) {
        finish(reject, new Error(error?.message || 'Не удалось запустить распознавание речи.'));
      }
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
      words: shuffleWordBank(data.words || []),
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
    nextReview,
    getReviewSchedule: readReview,
    getReviewQueue,
    selectAdaptiveExercises,
    updateReview,
    speak,
    stopSpeaking,
    recognizeSpeech,
    normalize
  };

})();

(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const COURSE = {
    A1: {
      title: 'Beginner',
      description: 'Базовое общение в повседневных ситуациях',
      units: [
        ['Personal information', 'Знакомство и личная информация', 'to be, личные местоимения, вопросы'],
        ['People and nationalities', 'Люди, страны и национальности', 'to be, страны и национальности'],
        ['Family and relationships', 'Семья и отношения', 'have got, притяжательная форма'],
        ['My home', 'Дом и комнаты', 'there is/are, предлоги места'],
        ['Daily routine', 'Распорядок дня и время', 'Present Simple, do/does, наречия частотности'],
        ['Food and cafés', 'Еда и заказ в кафе', 'исчисляемые/неисчисляемые, some/any'],
        ['Town and directions', 'Город и маршруты', 'can, повелительное наклонение, предлоги'],
        ['Work and abilities', 'Работа, учёба и способности', 'can/can’t, профессии, артикли'],
        ['Free time and hobbies', 'Свободное время и увлечения', 'like/love/enjoy + -ing, invitations'],
        ['Clothes and weather', 'Одежда и погода', 'Present Continuous vs Present Simple'],
        ['Health and advice', 'Здоровье и советы', 'have got, should/shouldn’t, mustn’t'],
        ['Past events', 'События в прошлом', 'Past Simple, was/were, did'],
        ['Future plans and review', 'Планы и итоговое повторение A1', 'be going to, интегрированная практика']
      ]
    },

    A2: {
      title: 'Elementary',
      description: 'Самостоятельное общение в знакомых ситуациях',
      units: [
        ['Life experiences', 'Жизненный опыт', 'Present Perfect: ever, never, just'],
        ['Travel situations', 'Путешествия', 'Past Simple vs Present Perfect'],
        ['Work and careers', 'Работа и карьера', 'сравнительные формы, наречия'],
        ['Relationships', 'Отношения', 'объектные местоимения, too/enough'],
        ['Technology', 'Технологии', 'инфинитив и герундий: базовые случаи'],
        ['Money and services', 'Деньги и услуги', 'модальные глаголы, просьбы'],
        ['Nature and environment', 'Природа и окружающая среда', 'will, might, first conditional'],
        ['Stories and memories', 'Истории и воспоминания', 'Past Continuous'],
        ['Food culture', 'Культура питания', 'quantifiers, much/many/a lot of'],
        ['Rules and advice', 'Правила и советы', 'must, have to, should'],
        ['Plans and arrangements', 'Планы и договорённости', 'Present Continuous for future'],
        ['Problem solving', 'Решение проблем', 'условные предложения первого типа']
      ]
    },

    B1: {
      title: 'Intermediate',
      description: 'Уверенное общение и самостоятельное изложение мыслей',
      units: [
        ['Personal development', 'Личное развитие', 'Present Perfect Continuous, used to'],
        ['Education systems', 'Системы образования', 'reported speech: statements'],
        ['Media and communication', 'Медиа и коммуникация', 'passive voice: основные времена'],
        ['Society and culture', 'Общество и культура', 'relative clauses'],
        ['Science and innovation', 'Наука и инновации', 'модальные глаголы вероятности'],
        ['Business and employment', 'Бизнес и занятость', 'gerund vs infinitive'],
        ['Travel challenges', 'Сложности путешествий', 'Past Perfect'],
        ['Psychology and behaviour', 'Психология и поведение', 'second conditional'],
        ['Environment and climate', 'Экология и климат', 'future forms, прогнозирование'],
        ['Crime and law', 'Преступность и право', 'passive voice, reporting verbs'],
        ['Art and literature', 'Искусство и литература', 'сложные связки и описание'],
        ['Debate and argumentation', 'Дискуссия и аргументация', 'сложные условные конструкции']
      ]
    },

    B2: {
      title: 'Upper-Intermediate',
      description: 'Свободное обсуждение сложных тем и аргументация',
      units: [
        ['Globalisation', 'Глобализация', 'mixed conditionals'],
        ['Economics', 'Экономика', 'сложные пассивные конструкции'],
        ['Politics and institutions', 'Политика и институты', 'inversion, emphasis'],
        ['Advanced psychology', 'Психология', 'cleft sentences'],
        ['Technology and ethics', 'Технологии и этика', 'modal perfect forms'],
        ['Professional communication', 'Деловая коммуникация', 'formal and informal register'],
        ['Research and evidence', 'Исследования и доказательства', 'hedging language'],
        ['Cultural identity', 'Культурная идентичность', 'advanced relative clauses'],
        ['Environmental policy', 'Экологическая политика', 'complex noun phrases'],
        ['Literary analysis', 'Анализ литературы', 'subjunctive and stylistic devices'],
        ['Negotiation', 'Переговоры', 'discourse markers and persuasion'],
        ['Critical thinking', 'Критическое мышление', 'advanced argument structures']
      ]
    },

    C1: {
      title: 'Advanced',
      description: 'Гибкое владение сложным языком в академической и профессиональной среде',
      units: [
        ['Academic discourse', 'Академический дискурс', 'nominalisation, complex clauses'],
        ['Rhetoric and persuasion', 'Риторика и убеждение', 'rhetorical devices'],
        ['Political discourse', 'Политический дискурс', 'framing, stance and register'],
        ['Advanced linguistics', 'Продвинутая лингвистика', 'pragmatics and ambiguity'],
        ['Corporate strategy', 'Корпоративная стратегия', 'executive vocabulary'],
        ['Scientific argument', 'Научная аргументация', 'evidence qualification'],
        ['Philosophy and ethics', 'Философия и этика', 'abstract reasoning'],
        ['Media criticism', 'Критика медиа', 'bias, implication, connotation'],
        ['Legal language', 'Юридический язык', 'complex passive and formal syntax'],
        ['Literary interpretation', 'Интерпретация литературы', 'tone, symbolism, subtext'],
        ['Negotiation and diplomacy', 'Переговоры и дипломатия', 'nuanced disagreement'],
        ['Research presentation', 'Научная презентация', 'synthesis and evaluation']
      ]
    },

    C2: {
      title: 'Proficiency',
      description: 'Точное, естественное и стилистически гибкое владение языком',
      units: [
        ['Nuance and ambiguity', 'Нюансы и неоднозначность', 'implicit meaning and ambiguity'],
        ['Advanced rhetoric', 'Высшая риторика', 'irony, satire, rhetorical control'],
        ['Literary translation', 'Художественный перевод', 'idiomatic equivalence'],
        ['Historical language change', 'Историческое развитие языка', 'register and semantic shifts'],
        ['Specialist discourse', 'Специализированный дискурс', 'domain-specific terminology'],
        ['Philosophical argument', 'Философская аргументация', 'complex logical structures'],
        ['Diplomatic communication', 'Дипломатическая коммуникация', 'subtle negotiation language'],
        ['Stylistic transformation', 'Стилистическая трансформация', 'register adaptation'],
        ['Critical interpretation', 'Критическая интерпретация', 'intertextuality and subtext'],
        ['Academic synthesis', 'Академический синтез', 'multi-source synthesis'],
        ['Idiomatic mastery', 'Мастерство идиом', 'idioms, collocations, phrasal nuance'],
        ['Mastery assessment', 'Итоговая проверка C2', 'integrated language mastery']
      ]
    }
  };

  const SAMPLE_LESSONS = {
    A1: {
      title: 'A typical weekday',
      theory: 'Present Simple описывает привычки, регулярные действия и факты. В третьем лице единственного числа к глаголу обычно добавляется -s или -es.',
      exercises: [
        {
          type: 'choice',
          prompt: 'She ___ to work by bus every morning.',
          options: ['go', 'goes', 'going', 'gone'],
          answer: 'goes',
          explanation: 'С he, she, it в Present Simple используется форма глагола с окончанием -s или -es.'
        },
        {
          type: 'fill',
          prompt: 'I ___ breakfast at seven every day.',
          answer: 'have',
          explanation: 'Для регулярного действия используется Present Simple.'
        },
        {
          type: 'translate',
          prompt: 'Переведи: Обычно я возвращаюсь домой после шести.',
          answer: 'I usually come home after six.',
          accept: [
            'I usually come home after six.',
            'I usually get home after six.'
          ],
          explanation: 'Usually показывает регулярность действия.'
        },
        {
          type: 'word_order',
          prompt: 'Составь предложение: Она никогда не опаздывает.',
          words: ['She', 'is', 'never', 'late'],
          answer: 'She is never late.',
          explanation: 'Наречие never обычно стоит после формы to be.'
        }
      ]
    },

    A2: {
      title: 'Talking about experiences',
      theory: 'Present Perfect используется, когда важен опыт или результат к настоящему моменту. Вопросы об опыте часто строятся с ever, отрицания — с never.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Have you ever ___ to Portugal?',
          options: ['been', 'went', 'go', 'being'],
          answer: 'been',
          explanation: 'После have/has используется третья форма глагола. Been обозначает посещение места.'
        },
        {
          type: 'fill',
          prompt: 'I have never ___ sushi.',
          answer: 'tried',
          explanation: 'Present Perfect: have + past participle.'
        },
        {
          type: 'translate',
          prompt: 'Переведи: Я уже отправил письмо.',
          answer: 'I have already sent the email.',
          accept: [
            'I have already sent the email.',
            'I have already sent the letter.'
          ],
          explanation: 'Already часто используется в утвердительных предложениях Present Perfect.'
        },
        {
          type: 'choice',
          prompt: 'We ___ the museum last Saturday.',
          options: ['have visited', 'visited', 'visit', 'have visit'],
          answer: 'visited',
          explanation: 'Last Saturday указывает на завершённое время в прошлом, поэтому нужен Past Simple.'
        }
      ]
    },

    B1: {
      title: 'Explaining decisions and consequences',
      theory: 'Second Conditional используется для гипотетических или маловероятных ситуаций. Типичная структура: If + Past Simple, would + infinitive.',
      exercises: [
        {
          type: 'choice',
          prompt: 'If I ___ more time, I would learn another language.',
          options: ['have', 'had', 'will have', 'would have'],
          answer: 'had',
          explanation: 'Во второй условной конструкции после if используется Past Simple.'
        },
        {
          type: 'fill',
          prompt: 'If she studied harder, she ___ pass the exam.',
          answer: 'would',
          explanation: 'Would используется в главной части Second Conditional.'
        },
        {
          type: 'translate',
          prompt: 'Переведи: Если бы у меня была возможность, я бы переехал за границу.',
          answer: 'If I had the opportunity, I would move abroad.',
          accept: [
            'If I had the opportunity, I would move abroad.',
            'If I had a chance, I would move abroad.'
          ],
          explanation: 'Гипотетическая ситуация: If + Past Simple, would + infinitive.'
        },
        {
          type: 'choice',
          prompt: 'Choose the correct reported speech: “I am exhausted,” he said.',
          options: [
            'He said he is exhausted.',
            'He said he was exhausted.',
            'He said he has exhausted.',
            'He said he exhausted.'
          ],
          answer: 'He said he was exhausted.',
          explanation: 'При стандартном согласовании времён Present Simple обычно смещается в Past Simple.'
        }
      ]
    },

    B2: {
      title: 'Evaluating arguments',
      theory: 'В академической и профессиональной речи важно отделять доказанные факты от предположений. Hedging language помогает выражать осторожную оценку: appears to, is likely to, may suggest.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Choose the most appropriately cautious academic statement.',
          options: [
            'This proves that the policy always works.',
            'This may suggest that the policy is effective under certain conditions.',
            'Everyone knows the policy is effective.',
            'The policy is definitely perfect.'
          ],
          answer: 'This may suggest that the policy is effective under certain conditions.',
          explanation: 'May suggest выражает осторожную интерпретацию, не преувеличивая силу доказательств.'
        },
        {
          type: 'fill',
          prompt: 'Had the company acted earlier, it ___ have avoided the losses.',
          answer: 'might',
          accept: ['might', 'could', 'would'],
          explanation: 'Инверсия Had the company... заменяет if в условной конструкции третьего типа.'
        },
        {
          type: 'choice',
          prompt: 'Which phrase best introduces a counterargument?',
          options: [
            'Having said that,',
            'For no reason,',
            'At the same time yesterday,',
            'In the first place only'
          ],
          answer: 'Having said that,',
          explanation: 'Having said that вводит ограничение или противоположный аргумент.'
        }
      ]
    },

    C1: {
      title: 'Qualifying complex claims',
      theory: 'На уровне C1 необходимо точно обозначать степень уверенности, ограничения и причинно-следственные связи. Используй конструкции вроде insofar as, notwithstanding, arguably, to a certain extent.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Choose the sentence with the most precise academic qualification.',
          options: [
            'The findings prove the theory completely.',
            'The findings lend qualified support to the theory, insofar as the sample is representative.',
            'The theory is obviously right.',
            'The findings are good and useful.'
          ],
          answer: 'The findings lend qualified support to the theory, insofar as the sample is representative.',
          explanation: 'Qualified support и insofar as ограничивают утверждение и обозначают условия его применимости.'
        },
        {
          type: 'choice',
          prompt: 'Choose the closest meaning of “notwithstanding”.',
          options: ['Despite', 'Because of', 'In addition to', 'As a result of'],
          answer: 'Despite',
          explanation: 'Notwithstanding означает «несмотря на» и часто встречается в формальном стиле.'
        },
        {
          type: 'fill',
          prompt: 'The proposal is compelling, ___ its implementation costs remain substantial.',
          answer: 'although',
          accept: ['although', 'though'],
          explanation: 'Although вводит уступительное придаточное и помогает сбалансировать аргумент.'
        }
      ]
    },

    C2: {
      title: 'Interpreting implication and subtext',
      theory: 'На уровне C2 важно понимать не только буквальный смысл, но и импликацию, иронию, регистр, культурные отсылки и намерения говорящего. Одна и та же мысль может выражаться разными способами в зависимости от контекста.',
      exercises: [
        {
          type: 'choice',
          prompt: 'A speaker says: “That is certainly one way of looking at it.” In a tense debate, what might this imply?',
          options: [
            'Unreserved agreement',
            'Polite or indirect disagreement',
            'A request for clarification',
            'A literal description of visual perspective'
          ],
          answer: 'Polite or indirect disagreement',
          explanation: 'В зависимости от интонации и контекста фраза может быть дипломатичным способом дистанцироваться от чужой позиции.'
        },
        {
          type: 'choice',
          prompt: 'Which revision best preserves a formal, restrained tone?',
          options: [
            'The argument is totally ridiculous.',
            'The argument is difficult to sustain in light of the available evidence.',
            'The argument makes no sense whatsoever.',
            'The argument is just bad.'
          ],
          answer: 'The argument is difficult to sustain in light of the available evidence.',
          explanation: 'Формулировка выражает критическую оценку без разговорной экспрессии.'
        },
        {
          type: 'translate',
          prompt: 'Переведи с сохранением смысла: Его замечание было формально нейтральным, но явно содержало скрытую критику.',
          answer: 'His remark was ostensibly neutral, but clearly contained an implicit criticism.',
          accept: [
            'His remark was ostensibly neutral, but clearly contained an implicit criticism.',
            'His comment was ostensibly neutral, but clearly contained an implicit criticism.'
          ],
          explanation: 'Ostensibly передаёт внешнюю видимость, а implicit criticism — скрытую критику.'
        }
      ]
    }
  };

  function getCourse(level) {
    const key = String(level).toUpperCase();
    const match = key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    if (match && EDU.authoredCurriculum?.getCourse) {
      const language = match[1].toLowerCase();
      const courseLevel = match[2].startsWith('HSK') ? 'HSK ' + match[2].slice(3) : match[2];
      const authored = EDU.authoredCurriculum.getCourse(language, courseLevel);
      if (Array.isArray(authored) && authored.length) {
        return {
          title: courseLevel,
          description: 'Авторская программа с последовательной практикой и повторением',
          language,
          courseLevel,
          units: authored.map(unit => [unit.englishTitle, unit.title, unit.grammar])
        };
      }
    }
    return COURSE[key] || null;
  }

  function getUnit(level, unitIndex) {
    const course = getCourse(level);
    if (!course || !Number.isInteger(unitIndex)) return null;
    const unit = course.units[unitIndex];
    if (!unit) return null;
    return { level:String(level).toUpperCase(), index:unitIndex, title:unit[1], englishTitle:unit[0], grammar:unit[2] };
  }

  function getSampleLesson(level) {
    const lesson = SAMPLE_LESSONS[String(level).toUpperCase()];

    if (!lesson) return null;

    return {
      ...lesson,
      id: `${String(level).toLowerCase()}_sample`,
      level: String(level).toUpperCase(),
      exercises: lesson.exercises.map((exercise, index) => ({
        ...exercise,
        id: `${String(level).toLowerCase()}_sample_${index + 1}`
      }))
    };
  }

  EDU.courseCatalog = {
    getCourse,
    getUnit,
    getSampleLesson,
    levels: Object.keys(COURSE)
  };

  // Final compatibility layer: this must run AFTER the legacy catalog is assigned.
  // The earlier bridge was overwritten by the assignment above.
  const legacyCatalog = EDU.courseCatalog;
  const parseAuthoredCourseKey = value => {
    const key = String(value || '').toUpperCase().replace(/\s+/g, '');
    const match = key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    if (!match) return null;
    return {
      language: match[1].toLowerCase(),
      level: match[2].startsWith('HSK') ? 'HSK ' + match[2].slice(3) : match[2]
    };
  };
  EDU.courseCatalog = {
    ...legacyCatalog,
    getCourse(value) {
      const parsed = parseAuthoredCourseKey(value);
      if (parsed && EDU.authoredCurriculum?.getCourse) {
        const authored = EDU.authoredCurriculum.getCourse(parsed.language, parsed.level);
        if (Array.isArray(authored) && authored.length) {
          const names = { en:'Английский', de:'Немецкий', es:'Испанский', fr:'Французский', zh:'Китайский' };
          return {
            title: (names[parsed.language] || parsed.language.toUpperCase()) + ' ' + parsed.level,
            description: 'Авторская программа с последовательной практикой и повторением.',
            language: parsed.language,
            courseLevel: parsed.level,
            units: authored
          };
        }
      }
      return legacyCatalog.getCourse(value);
    },
    getUnit(value, unitIndex) {
      const course = this.getCourse(value);
      if (!course || !Number.isInteger(Number(unitIndex))) return null;
      const unit = course.units?.[Number(unitIndex)];
      if (!unit) return null;
      if (!Array.isArray(unit)) return unit;
      return {
        level: String(value).toUpperCase(),
        index: Number(unitIndex),
        title: unit[1],
        englishTitle: unit[0],
        grammar: unit[2]
      };
    }
  };

  EDU.courseCatalogData = COURSE;

})();
(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const PROGRESS_KEY = 'edu_learning_progress_v1';
  const progressKey=()=>typeof eduAccountKey==='function'?eduAccountKey(PROGRESS_KEY):PROGRESS_KEY;
  const EXAMS_KEY = 'edu_level_exams_v1';

  const LESSON_STAGES = [
    {
      id: 'learn',
      title: 'Изучение',
      description: 'Новая лексика, грамматика и примеры'
    },
    {
      id: 'practice',
      title: 'Практика',
      description: 'Закрепление материала в упражнениях'
    },
    {
      id: 'challenge',
      title: 'Закрепление',
      description: 'Применение знаний в новых ситуациях'
    }
  ];

  function readStorage(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getProgressData() {
    return readStorage(progressKey(), {});
  }

  function getLevelData(data, level) {
    const raw = String(level).toUpperCase();
    const mastery = raw.match(/^(?:EN_)?(A0|A1|A2|B1|B2|C1|C2)(?:@V2)?$/);
    const normalized = mastery && EDU.authoredCurriculum?.en?.[mastery[1]]?.[0]?.masteryVersion === 2 ? 'EN_'+mastery[1]+'@V2' : raw;

    if (!data[normalized]) {
      data[normalized] = {
        units: {},
        exam: null
      };
    }

    return data[normalized];
  }

  function getUnitData(data, level, unitIndex) {
    const levelData = getLevelData(data, level);
    const key = String(unitIndex);

    if (!levelData.units[key]) {
      levelData.units[key] = {
        lessons: {},
        completed: false,
        bestScore: 0
      };
    }

    return levelData.units[key];
  }

  function getAuthoredCourse(level) {
    const match = String(level || '').toUpperCase().replace(/\s+/g, '').match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    if (!match || !EDU.authoredCurriculum?.getCourse) return null;
    const language = match[1].toLowerCase();
    const courseLevel = match[2].startsWith('HSK') ? 'HSK ' + match[2].slice(3) : match[2];
    const units = EDU.authoredCurriculum.getCourse(language, courseLevel);
    if (!Array.isArray(units) || !units.length) return null;
    const names = { en:'Английский', de:'Немецкий', es:'Испанский', fr:'Французский', zh:'Китайский' };
    return {
      language,
      level: courseLevel,
      title: (names[language] || language.toUpperCase()) + ' ' + courseLevel,
      description: 'Авторская программа с последовательной практикой и закреплением материала.',
      units
    };
  }
  EDU.getAuthoredCourse = getAuthoredCourse;

  function getUnitCount(level) {
    const authored = getAuthoredCourse(level);
    if (authored) return authored.units.length;
    const course = EDU.courseCatalog?.getCourse?.(level);
    return course && Array.isArray(course.units) ? course.units.length : 0;
  }

  function getUnitPath(level, unitIndex) {
    const authored = getAuthoredCourse(level);
    const unit = authored?.units?.[unitIndex] || EDU.courseCatalog?.getUnit?.(level, unitIndex);

    if (!unit) return null;

    const data = getProgressData();
    const levelData = getLevelData(data, level);
    const unitData = getUnitData(data, level, unitIndex);

    const previousCompleted =
      unitIndex === 0 ||
      Boolean(
        levelData.units[String(unitIndex - 1)]?.completed
      );
    const unlocked = unitIndex < 3 || previousCompleted;
    return {
      level: String(level).toUpperCase(),
      unitIndex,
      title: unit.title,
      englishTitle: unit.englishTitle,
      grammar: unit.grammar,
      unlocked,
      completed: unitData.completed,
      bestScore: unitData.bestScore,
      stages: LESSON_STAGES.map((stage, index) => {
        const saved = unitData.lessons[stage.id];

        const previousStageCompleted =
          index === 0 ||
          Boolean(unitData.lessons[LESSON_STAGES[index - 1].id]?.completed);

        return {
          ...stage,
          unlocked: unlocked && previousStageCompleted,
          completed: Boolean(saved?.completed),
          bestScore: saved?.bestScore || 0,
          lastScore: saved?.lastScore,
          completedAt: saved?.completedAt,
          firstCompletedAt: saved?.firstCompletedAt
        };
      })
    };
  }

  function completeStage(level, unitIndex, stageId, score) {
    const stageIndex = LESSON_STAGES.findIndex(
      stage => stage.id === stageId
    );

    if (stageIndex === -1) {
      return {
        success: false,
        error: 'Неизвестный этап урока.'
      };
    }

    const numericScore = Number(score);

    if (
      !Number.isFinite(numericScore) ||
      numericScore < 0 ||
      numericScore > 100
    ) {
      return {
        success: false,
        error: 'Результат должен быть от 0 до 100.'
      };
    }

    const data = getProgressData();
    const levelData = getLevelData(data, level);
    const unitData = getUnitData(data, level, unitIndex);

    const previousUnitCompleted =
      unitIndex === 0 ||
      Boolean(
        levelData.units[String(unitIndex - 1)]?.completed
      );

    if (unitIndex >= 3 && !previousUnitCompleted) {
      return {
        success: false,
        error: 'Сначала заверши предыдущий раздел.'
      };
    }

    if (stageIndex > 0) {
      const previousStage =
        LESSON_STAGES[stageIndex - 1].id;

      if (!unitData.lessons[previousStage]?.completed) {
        return {
          success: false,
          error: 'Сначала заверши предыдущий этап.'
        };
      }
    }

    const previous = unitData.lessons[stageId] || {};

    unitData.lessons[stageId] = {
      completed: numericScore >= 70 || previous.completed === true,
      bestScore: Math.max(previous.bestScore || 0, numericScore),
      lastScore: numericScore,
      attempts: (previous.attempts || 0) + 1,
      firstCompletedAt: previous.firstCompletedAt || (previous.completed && previous.completedAt) || Date.now(),
      completedAt: Date.now()
    };

    const allStagesCompleted = LESSON_STAGES.every(
      stage => unitData.lessons[stage.id]?.completed
    );

    if (allStagesCompleted) {
      unitData.completed = true;

      unitData.bestScore = Math.round(
        LESSON_STAGES.reduce(
          (sum, stage) =>
            sum + (unitData.lessons[stage.id]?.bestScore || 0),
          0
        ) / LESSON_STAGES.length
      );
    }

    writeStorage(progressKey(), data);

    return {
      success: true,
      stageCompleted: unitData.lessons[stageId].completed,
      unitCompleted: unitData.completed,
      bestScore: unitData.bestScore || 0
    };
  }

  function getLevelProgress(level) {
    const count = getUnitCount(level);

    if (!count) return null;

    const data = getProgressData();
    const levelData = getLevelData(data, level);

    const completed = Object.values(levelData.units)
      .filter(unit => unit.completed).length;

    return {
      level: String(level).toUpperCase(),
      totalUnits: count,
      completedUnits: completed,
      percent: Math.round(completed / count * 100),
      examPassed: Boolean(levelData.exam?.passed)
    };
  }

  function registerExam(level, exam) {
    const normalized = String(level).toUpperCase();

    if (!EDU.courseCatalog?.getCourse(normalized)) {
      throw new Error('Неизвестный уровень курса.');
    }

    if (!exam || !Array.isArray(exam.exercises) || !exam.exercises.length) {
      throw new Error('Экзамен должен содержать задания.');
    }

    const exams = readStorage(EXAMS_KEY, {});
    exams[normalized] = {
      ...exam,
      level: normalized,
      registeredAt: Date.now()
    };

    writeStorage(EXAMS_KEY, exams);

    return true;
  }

  function getExam(level) {
    const exams = readStorage(EXAMS_KEY, {});
    return exams[String(level).toUpperCase()] || null;
  }

  function submitExam(level, answers) {
    const normalized = String(level).toUpperCase();
    const exam = getExam(normalized);

    if (!exam) {
      return {
        success: false,
        error: 'Для этого уровня экзамен ещё не добавлен.'
      };
    }

    const data = getProgressData();
    const levelData = getLevelData(data, normalized);

    const totalUnits = getUnitCount(normalized);
    const completedUnits = Object.values(levelData.units)
      .filter(unit => unit.completed).length;

    if (completedUnits < totalUnits) {
      return {
        success: false,
        error: 'Для допуска к экзамену завершите все разделы уровня.'
      };
    }

    const results = exam.exercises.map((exercise, index) => {
      const response = answers?.[index];

      const result = EDU.lessonEngine
        ? EDU.lessonEngine.checkExercise(exercise, response)
        : { correct: false };

      return {
        question: index + 1,
        correct: result.correct,
        expected: result.expected,
        explanation: result.explanation
      };
    });

    const correct = results.filter(result => result.correct).length;
    const percent = Math.round(correct / results.length * 100);
    const passed = percent >= (exam.passPercent || 80);

    levelData.exam = {
      passed: passed || Boolean(levelData.exam?.passed),
      lastScore: percent,
      bestScore: Math.max(levelData.exam?.bestScore || 0, percent),
      attempts: (levelData.exam?.attempts || 0) + 1,
      completedAt: Date.now()
    };

    writeStorage(progressKey(), data);

    return {
      success: true,
      level: normalized,
      correct,
      total: results.length,
      percent,
      passed,
      results
    };
  }

  function getFullCourseOverview(level) {
    const count = getUnitCount(level);

    if (!count) return null;

    const units = [];

    for (let i = 0; i < count; i++) {
      units.push(getUnitPath(level, i));
    }

    return {
      level: String(level).toUpperCase(),
      units,
      progress: getLevelProgress(level)
    };
  }

  function importServerAttempts(attempts) {
    const data = getProgressData();
    (Array.isArray(attempts) ? attempts : []).forEach(attempt => {
      if (!attempt || attempt.completed !== true) return;
      const match = String(attempt.lesson_key || '').match(/^(en|de|es|fr|zh):(.+):unit-(\d+):(learn|practice|challenge)$/);
      if (!match) return;
      const language = match[1];
      const rawLevel = match[2];
      const courseLevel = rawLevel.replace(/@v2$/i,'');
      const mastery = language==='en' && EDU.authoredCurriculum?.en?.[courseLevel]?.[0]?.masteryVersion===2;
      if (mastery && !/@v2$/i.test(rawLevel)) return;
      if (/@v2$/i.test(rawLevel) && !mastery) return;
      const levelKey = language === 'en' && courseLevel === 'A1' && !mastery
        ? 'A1'
        : language.toUpperCase() + '_' + courseLevel.replace(/\s+/g, '').toUpperCase();
      const unitIndex = Number(match[3]) - 1;
      const stageId = match[4];
      if (unitIndex < 0 || unitIndex >= getUnitCount(levelKey)) return;
      const levelData = getLevelData(data, levelKey);
      const unitData = getUnitData(data, levelKey, unitIndex);
      const previous = unitData.lessons[stageId] || {};
      const at = Date.parse(attempt.completed_at) || 0;
      const previousTime = Number(previous.completedAt) || 0;
      unitData.lessons[stageId] = {
        completed: true,
        firstCompletedAt: Math.min(previous.firstCompletedAt || previousTime || at, at || previousTime),
        bestScore: Math.max(Number(previous.bestScore || 0), Number(attempt.score || 0)),
        lastScore: at >= previousTime ? Number(attempt.score || 0) : previous.lastScore,
        attempts: Math.max(Number(previous.attempts || 0), Number(attempt.attempt_number || 1)),
        completedAt: Math.max(previousTime,at)
      };
      const allDone = LESSON_STAGES.every(stage => unitData.lessons[stage.id]?.completed);
      unitData.completed = allDone;
      if (allDone) {
        unitData.bestScore = Math.round(LESSON_STAGES.reduce((sum, stage) =>
          sum + (unitData.lessons[stage.id]?.bestScore || 0), 0) / LESSON_STAGES.length);
      }
    });
    writeStorage(progressKey(), data);
    return true;
  }

  EDU.learningProgress = {
    getUnitPath,
    completeStage,
    getLevelProgress,
    getFullCourseOverview,
    importServerAttempts,
    registerExam,
    getExam,
    submitExam,
    lessonStages: LESSON_STAGES
  };

})();
(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const STYLES = `
    .edu-learning {
      width: 100%;
      color: var(--text-primary, #f5f5f5);
      font-family: inherit;
    }

    .edu-learning * {
      box-sizing: border-box;
    }

    .edu-course-header {
      margin-bottom: 20px;
    }

    .edu-course-header h2 {
      font-size: 24px;
      margin: 0 0 8px;
    }

    .edu-course-header p {
      opacity: .7;
      margin: 0;
      line-height: 1.5;
    }

    .edu-course-progress {
      height: 9px;
      background: rgba(255,255,255,.12);
      border-radius: 20px;
      overflow: hidden;
      margin: 16px 0;
    }

    .edu-course-progress div {
      height: 100%;
      background: #58cc02;
      border-radius: inherit;
      transition: width .25s;
    }

    .edu-unit-list {
      display: grid;
      gap: 10px;
      position: relative;
      padding: 2px 0 8px;
    }

    .edu-unit-card {
      position: relative;
      display: grid;
      grid-template-columns: 42px minmax(0,1fr);
      gap: 11px;
      align-items: start;
      padding: 12px;
      margin: 0;
      border-radius: 19px;
      border: 1px solid rgba(255,255,255,.09);
      background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.025));
      box-shadow: 0 7px 18px rgba(0,0,0,.12), inset 0 1px 0 rgba(255,255,255,.055);
    }

    .edu-unit-card.is-locked { opacity: .58; }
    .edu-unit-accordion { display:block; padding:0; overflow:hidden; }
    .edu-unit-summary { display:grid; grid-template-columns:40px minmax(0,1fr) 18px; gap:11px; align-items:center; padding:12px; cursor:pointer; list-style:none; -webkit-tap-highlight-color:transparent; }
    .edu-unit-summary::-webkit-details-marker { display:none; }
    .edu-unit-summary .edu-unit-main { display:block; min-width:0; }
    .edu-unit-subline { display:block; margin-top:4px; color:inherit; opacity:.62; font-size:11px; line-height:1.35; }
    .edu-unit-chevron { opacity:.55; font-size:20px; transition:transform .18s ease; }
    .edu-unit-accordion[open] .edu-unit-chevron { transform:rotate(180deg); }
    .edu-unit-accordion .edu-stage-list { margin:0 12px 12px 63px; padding-top:10px; border-top:1px solid rgba(255,255,255,.08); }
    .edu-unit-summary:focus-visible { outline:2px solid #8fc5f0; outline-offset:-3px; border-radius:14px; }
    .edu-stage-button { position:relative; z-index:1; pointer-events:auto; touch-action:manipulation; cursor:pointer; }
    .edu-unit-card.is-current {
      border-color: rgba(130,205,92,.48);
      background: linear-gradient(145deg, rgba(112,190,75,.16), rgba(255,255,255,.035));
      box-shadow: 0 8px 22px rgba(70,140,45,.12), inset 0 1px 0 rgba(255,255,255,.08);
    }

    .edu-unit-mascot {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 14px;
      font-size: 19px;
      background: linear-gradient(145deg, #f8d77b, #d99a42);
      color: #493016;
      box-shadow: 0 4px 0 rgba(105,65,20,.32), 0 7px 14px rgba(0,0,0,.15);
    }
    .edu-unit-card.is-locked .edu-unit-mascot {
      background: linear-gradient(145deg, #aeb8c2, #74818e);
      color: #26313b;
      box-shadow: 0 4px 0 rgba(0,0,0,.2);
    }
    .edu-unit-card.is-complete .edu-unit-mascot {
      background: linear-gradient(145deg, #a8e978, #56b82c);
      color: #17310d;
      box-shadow: 0 4px 0 rgba(34,105,19,.4);
    }

    .edu-unit-main { min-width: 0; }
    .edu-unit-topline {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 22px;
    }
    .edu-unit-card h3 {
      font-size: 14px;
      line-height: 1.25;
      margin: 0;
      font-weight: 800;
    }
    .edu-unit-card p {
      margin: 3px 0 0;
      opacity: .62;
      font-size: 11px;
      line-height: 1.35;
    }
    .edu-unit-state {
      flex: 0 0 auto;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: .045em;
      padding: 4px 7px;
      border-radius: 20px;
      color: var(--text-primary, #f5f5f5);
      background: rgba(255,255,255,.09);
    }
    .edu-unit-card.is-current .edu-unit-state {
      color: #c8f4ad;
      background: rgba(105,190,67,.18);
    }
    .edu-unit-card.is-complete .edu-unit-state {
      color: #baf18e;
      background: rgba(105,190,67,.18);
    }

    .edu-stage-list {
      display: grid;
      grid-template-columns: repeat(3, minmax(0,1fr));
      gap: 6px;
      margin-top: 10px;
    }
    .edu-stage-button {
      min-width: 0;
      min-height: 39px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 7px 5px;
      border-radius: 11px;
      text-align: center;
      font-size: 10px;
      line-height: 1.15;
      font-weight: 800;
      background: rgba(255,255,255,.065);
      border: 1px solid rgba(255,255,255,.08);
      color: inherit;
      box-shadow: inset 0 -2px 0 rgba(0,0,0,.10);
    }
    .edu-stage-button .edu-stage-icon { font-size: 13px; }
    .edu-stage-button.is-done {
      background: rgba(105,190,67,.17);
      border-color: rgba(105,190,67,.26);
      color: #c6f3a9;
    }
    .edu-stage-button.is-next {
      background: linear-gradient(145deg, #b8ef87, #7dce4e);
      border-color: rgba(255,255,255,.18);
      color: #203b12;
      box-shadow: 0 3px 0 rgba(49,112,25,.5), 0 5px 12px rgba(65,145,35,.16);
    }
    .edu-stage-button:disabled {
      opacity: .35;
      box-shadow: none;
    }
    .edu-course-header { margin-bottom: 12px; }
    .edu-course-header h2 { font-size: 19px; margin: 0 0 4px; }
    .edu-course-header p { font-size: 12px; line-height: 1.4; }
    .edu-course-progress {
      height: 7px;
      margin: 10px 0 6px;
      border-radius: 20px;
      background: rgba(255,255,255,.11);
      overflow: hidden;
    }
    .edu-course-progress div {
      height: 100%;
      background: var(--accent);
      border-radius: inherit;
      transition: width .3s ease;
    }
    .edu-route-summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 7px;
      font-size: 11px;
      opacity: .72;
    }
    .edu-route-summary strong { color: var(--text-primary, #f5f5f5); opacity: 1; }
    @media (max-width: 360px) {
      .edu-unit-card { grid-template-columns: 34px minmax(0,1fr); gap: 8px; padding: 10px; }
      .edu-unit-mascot { width: 34px; height: 34px; border-radius: 12px; font-size: 16px; }
      .edu-stage-button { font-size: 9px; padding: 6px 3px; }
    }

    .edu-lesson-structure {
      margin: 14px 0 16px;
      padding: 14px;
      border: 1px solid rgba(139,174,225,.2);
      border-radius: 16px;
      background: linear-gradient(145deg, rgba(91,124,184,.13), rgba(255,255,255,.025));
    }
    .edu-lesson-structure-head { display:grid; gap:7px; margin-bottom:12px; }
    .edu-lesson-structure-head > span { color:#9db7e7; font-size:9px; font-weight:900; letter-spacing:.13em; }
    .edu-lesson-structure-head > strong { color:#f1f5ff; font-size:13px; line-height:1.45; }
    .edu-lesson-why { margin:0 0 12px; padding:10px 11px; border-radius:11px; background:rgba(255,255,255,.045); }
    .edu-lesson-why b,.edu-lesson-success b { display:block; color:#dce8ff; font-size:11px; }
    .edu-lesson-why p { margin:5px 0 0; color:#c0cde4; font-size:10px; line-height:1.45; }
    .edu-lesson-success { grid-column:1/-1; margin-top:3px; padding:10px 11px; border-radius:11px; background:rgba(110,190,103,.08); }
    .edu-lesson-success ul { margin:7px 0 0; padding-left:17px; color:#c7d9d8; font-size:10px; line-height:1.5; }
    .edu-lesson-structure-steps { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
    .edu-lesson-structure-step { display:flex; align-items:flex-start; gap:8px; min-width:0; padding:9px; border-radius:11px; background:rgba(255,255,255,.045); }
    .edu-lesson-structure-number { flex:0 0 20px; width:20px; height:20px; display:grid; place-items:center; border-radius:7px; color:#dce8ff; background:rgba(130,163,222,.2); font-size:10px; font-weight:900; }
    .edu-lesson-structure-step b { display:block; color:#edf2ff; font-size:11px; line-height:1.25; }
    .edu-lesson-structure-step small { display:block; margin-top:3px; color:#aebbd2; font-size:9px; line-height:1.35; }
    .edu-lesson-structure-review { grid-column:1/-1; background:rgba(110,190,103,.09); }
    .edu-lesson-structure-review .edu-lesson-structure-number { background:rgba(110,190,103,.2); color:#c8f2bd; }
    .edu-writing-task { margin:14px 0; padding:14px; border:1px solid rgba(115,183,170,.23); border-radius:16px; background:linear-gradient(145deg,rgba(81,168,151,.12),rgba(255,255,255,.025)); }
    .edu-reading-task { margin:14px 0; padding:14px; border:1px solid rgba(130,159,224,.25); border-radius:16px; background:linear-gradient(145deg,rgba(85,112,181,.14),rgba(255,255,255,.025)); }
    .edu-reading-task h3 { margin:0 0 9px; color:#e7edff; font-size:14px; }
    .edu-reading-task p { color:#c7d2eb; font-size:12px; line-height:1.55; }
    .edu-reading-passage { padding:12px; border-radius:11px; background:rgba(0,0,0,.18); white-space:pre-line; }
    .edu-reading-task textarea { display:block; width:100%; min-height:100px; padding:12px; border:1px solid rgba(255,255,255,.16); border-radius:12px; color:#f2f5ff; background:rgba(0,0,0,.18); font:inherit; font-size:14px; line-height:1.5; resize:vertical; }
    .edu-reading-review { padding:10px 13px; border:1px solid rgba(139,162,229,.36); border-radius:10px; color:#edf1ff; background:rgba(103,129,196,.22); font:inherit; font-size:11px; font-weight:800; }
    .edu-reading-review:disabled { opacity:.6; }
    .edu-reading-ai-feedback { margin-top:12px; padding:12px; border:1px solid rgba(139,162,229,.25); border-radius:12px; color:#e4eaff; background:rgba(84,105,159,.16); font-size:12px; line-height:1.55; white-space:pre-wrap; overflow-wrap:anywhere; }
    .edu-writing-task h3 { margin:0 0 7px; color:#e7fff8; font-size:14px; }
    .edu-writing-task p { margin:6px 0; color:#c7d9d8; font-size:12px; line-height:1.5; }
    .edu-writing-task textarea { display:block; width:100%; min-height:125px; margin-top:10px; padding:12px; border:1px solid rgba(255,255,255,.16); border-radius:12px; color:#f2fffc; background:rgba(0,0,0,.18); font:inherit; font-size:14px; line-height:1.5; resize:vertical; }
    .edu-writing-tools { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:8px; color:#b9ceca; font-size:10px; }
    .edu-writing-save { padding:9px 13px; border:1px solid rgba(123,203,177,.3); border-radius:10px; color:#e5fff5; background:rgba(85,171,140,.18); font:inherit; font-size:11px; font-weight:800; }
    .edu-writing-review { padding:9px 13px; border:1px solid rgba(155,137,239,.38); border-radius:10px; color:#f0eaff; background:linear-gradient(135deg,rgba(117,91,191,.35),rgba(83,72,151,.24)); font:inherit; font-size:11px; font-weight:800; }
    .edu-writing-review:disabled { opacity:.6; }
    .edu-writing-ai-feedback { margin-top:12px; padding:12px; border:1px solid rgba(155,137,239,.25); border-radius:12px; color:#e8e4ff; background:rgba(93,78,157,.15); font-size:12px; line-height:1.55; white-space:pre-wrap; overflow-wrap:anywhere; }
    .edu-writing-checklist { display:grid; gap:7px; margin:10px 0; padding:0; list-style:none; }
    .edu-writing-checklist li { color:#c7d9d8; font-size:11px; line-height:1.4; }
    .edu-writing-checklist li::before { content:'□'; margin-right:7px; color:#8dd9bc; font-weight:900; }
    .edu-writing-example { margin-top:10px; border-top:1px solid rgba(255,255,255,.09); padding-top:9px; }
    .edu-writing-example summary { color:#bde8d9; font-size:11px; font-weight:800; cursor:pointer; }
    .edu-writing-example p { white-space:pre-wrap; }
    .edu-exercise-skill { display:inline-flex; align-items:center; width:max-content; max-width:100%; margin:14px 0 0; padding:5px 9px; border:1px solid rgba(151,174,237,.2); border-radius:20px; color:#c8d8fa; background:rgba(125,151,224,.1); font-size:9px; font-weight:900; letter-spacing:.07em; text-transform:uppercase; }
    .edu-exercise-purpose { margin:9px 0 12px; padding:9px 11px; border-left:2px solid rgba(145,168,240,.55); border-radius:0 9px 9px 0; background:rgba(125,151,224,.055); }
    .edu-exercise-purpose b { color:#cbd9f7; font-size:10px; }
    .edu-exercise-purpose p { margin:4px 0 0; color:#aebbd2; font-size:10px; line-height:1.45; }
    @media (max-width:380px) { .edu-lesson-structure-steps { grid-template-columns:minmax(0,1fr); } .edu-lesson-structure-review { grid-column:auto; } }

    .edu-stage-purpose {
      margin: 7px 0 14px;
      color: var(--text-secondary, #b8b1ce);
      font-size: 13px;
      line-height: 1.5;
    }

    .edu-lesson-card {
      background: var(--card-bg, #19232d);
      border-radius: 18px;
      padding: 18px;
    }

    .edu-lesson-question {
      font-size: 20px;
      font-weight: 700;
      line-height: 1.45;
      margin: 20px 0;
    }

    .edu-lesson-theory {
      background: rgba(88,204,2,.10);
      border-left: 4px solid #58cc02;
      border-radius: 8px;
      padding: 13px;
      line-height: 1.55;
      margin-bottom: 18px;
    }

    .edu-lesson-card {
      background: linear-gradient(150deg, #202f50, #151f38);
      border: 1px solid #3b507c;
      border-radius: 20px;
      padding: 18px;
      color: #eef2ff;
      box-shadow: inset 0 1px rgba(255,255,255,.07), 0 10px 24px rgba(0,0,0,.2);
    }
    .edu-lesson-meta { color: #aebbd8; }
    .edu-lesson-question { color: #f5f6ff; }
    .edu-lesson-theory {
      color: #dce5ff;
      background: linear-gradient(145deg, rgba(125,151,224,.15), rgba(125,151,224,.07));
      border: 1px solid rgba(151,174,237,.2);
      border-left: 3px solid #91a8f0;
      border-radius: 12px;
      padding: 13px;
      margin-bottom: 16px;
      line-height: 1.55;
    }
    .edu-answer-list {
      display: grid;
      gap: 10px;
    }
    .edu-answer-button {
      width: 100%;
      min-height: 52px;
      display: flex;
      align-items: center;
      padding: 13px 15px;
      border: 1px solid #465b88;
      border-radius: 13px;
      background: linear-gradient(145deg, #2a3c64, #202e50);
      color: #f0f3ff;
      text-align: left;
      font: inherit;
      font-size: 15px;
      line-height: 1.35;
      box-shadow: inset 0 1px rgba(255,255,255,.07), 0 3px 0 #111b32;
      -webkit-appearance: none;
      appearance: none;
    }
    .edu-answer-button:active { transform: translateY(2px); }
    .edu-answer-button.selected {
      border: 2px solid #58cc02;
      background: rgba(88,204,2,.12);
    }

    .edu-answer-button:disabled {
      opacity: .8;
    }

    .edu-answer-input {
      width: 100%;
      padding: 15px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,.2);
      background: rgba(255,255,255,.07);
      color: inherit;
      font: inherit;
      font-size: 16px;
    }

    .edu-feedback {
      padding: 14px;
      border-radius: 12px;
      margin-top: 16px;
      line-height: 1.5;
    }
    .edu-hint-button {
      width: 100%;
      justify-content: center;
      margin-top: 12px;
      color: #e4d7ff;
      border-color: rgba(173,145,255,.28);
      background: linear-gradient(145deg, rgba(113,86,174,.22), rgba(62,54,112,.25));
    }
    .edu-hint-button:disabled { opacity: .65; }
    .edu-hint-icon {
      display: inline-grid;
      place-items: center;
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: var(--wash);
      color: var(--accent);
      font-weight: 650;
    }
    .edu-hint-feedback {
      color: #eee8ff;
      background: rgba(133,105,205,.14);
      border: 1px solid rgba(173,145,255,.22);
    }
    .edu-hint-feedback p { margin: 6px 0 0; }

    .edu-feedback.correct {
      background: rgba(88,204,2,.15);
    }

    .edu-feedback.incorrect {
      background: rgba(255,90,90,.13);
    }

    .edu-lesson-meta {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 13px;
      opacity: .7;
    }

    .edu-word-bank {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 14px 0;
    }

    .edu-word-bank button {
      border-radius: 10px;
      padding: 9px 12px;
      border: 1px solid rgba(255,255,255,.15);
      background: rgba(255,255,255,.08);
      color: inherit;
      font: inherit;
    }

    /* Mobile course header: keep the level, description and progress in clear zones. */
    .edu-course-header {
      display: grid;
      grid-template-columns: minmax(78px, .72fr) minmax(0, 1.8fr);
      align-items: start;
      column-gap: 14px;
      row-gap: 8px;
    }
    .edu-course-header h2 {
      grid-column: 1;
      grid-row: 1;
      min-width: 0;
      font-size: clamp(19px, 5vw, 24px);
      line-height: 1.2;
      overflow-wrap: anywhere;
      margin: 0;
    }
    .edu-course-header > p {
      grid-column: 2;
      grid-row: 1;
      min-width: 0;
      font-size: 13px;
      line-height: 1.45;
    }
    .edu-course-header > .edu-course-progress {
      grid-column: 1 / -1;
      grid-row: 2;
      width: 100%;
      margin: 4px 0 0;
    }
    .edu-course-header > .edu-route-summary {
      grid-column: 1 / -1;
      grid-row: 3;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 4px 10px;
      margin-top: 0;
      font-size: 12px;
    }
    .edu-route-summary strong {
      white-space: nowrap;
      font-size: 12px;
    }

    /* Consistent exercise controls and deliberate spacing. */
    .edu-lesson-card .edu-answer-list {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
      width: 100%;
      margin: 12px 0 0;
    }
    .edu-lesson-card .edu-answer-button {
      display: flex;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      min-height: 54px;
      margin: 0;
      padding: 14px 16px;
      border-radius: 14px;
      line-height: 1.35;
      text-align: left;
    }
    .edu-lesson-card button[data-play-audio] {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: auto;
      min-height: 44px;
      margin: 4px 0 2px;
      padding: 0 16px;
      border-radius: 13px;
    }
    .edu-lesson-card .edu-hint-button {
      display: flex;
      width: 100%;
      min-height: 48px;
      margin: 16px 0 0;
      border-radius: 14px;
    }
    .edu-lesson-card [data-feedback] {
      margin-top: 12px;
    }
    .edu-lesson-card .edu-primary-button {
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 100%;
      min-height: 52px;
      margin: 14px 0 0;
      padding: 0 18px;
      border-radius: 14px;
      font: inherit;
      font-size: 15px;
      font-weight: 750;
      line-height: 1.2;
      appearance: none;
      -webkit-appearance: none;
      box-shadow: 0 3px 0 #6255b5;
    }
    @media (max-width: 360px) {
      .edu-course-header {
        grid-template-columns: minmax(68px, .65fr) minmax(0, 1.8fr);
        column-gap: 10px;
      }
      .edu-course-header h2 { font-size: 19px; }
      .edu-course-header > p { font-size: 12px; }
      .edu-route-summary strong { white-space: normal; }
    }
  `;

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function installStyles() {
    if (document.getElementById('edu-learning-styles')) return;

    const style = document.createElement('style');
    style.id = 'edu-learning-styles';
    style.textContent = STYLES;
    document.head.appendChild(style);
  }

  function renderOverview(container, level) {
    if (typeof container === 'string') container = document.querySelector(container);
    if (!container) throw new Error('Контейнер учебного интерфейса не найден.');

    const overview = EDU.learningProgress?.getFullCourseOverview(level);
    if (!overview) {
      container.innerHTML = '<p>Курс не найден.</p>';
      return;
    }

    installStyles();
    if (!document.getElementById('edu-course-flow-styles')) {
      const courseStyle = document.createElement('style');
      courseStyle.id = 'edu-course-flow-styles';
      courseStyle.textContent = `
        .edu-course-flow { display:grid; gap:12px; }
        .edu-course-flow .edu-course-header { padding:16px; border-radius:18px; }
        .edu-course-flow .edu-route-summary { margin-top:9px; }
        .edu-course-flow .edu-unit-card { display:block; padding:0; overflow:hidden; }
        .edu-course-flow .edu-unit-summary { grid-template-columns:42px minmax(0,1fr) 18px; padding:14px; }
        .edu-course-flow .edu-unit-mascot { width:42px; height:42px; display:grid; place-items:center; border-radius:13px; font-size:18px; }
        .edu-course-flow .edu-unit-subline { font-size:12px; }
        .edu-course-flow .edu-lesson-flow { display:grid; gap:9px; padding:0 13px 14px; }
        .edu-course-flow .edu-flow-stage { border:1px solid var(--border-color,rgba(255,255,255,.1)); border-radius:14px; padding:11px; background:var(--card-bg,rgba(255,255,255,.025)); }
        .edu-course-flow .edu-flow-stage-head { display:flex; align-items:center; gap:9px; margin-bottom:8px; }
        .edu-course-flow .edu-flow-stage-icon { width:30px; height:30px; flex:0 0 30px; display:grid; place-items:center; border-radius:10px; background:rgba(143,125,255,.14); font-size:15px; }
        .edu-course-flow .edu-flow-stage-head strong { display:block; font-size:13px; }
        .edu-course-flow .edu-flow-stage-head small { display:block; opacity:.62; margin-top:2px; font-size:11px; }
        .edu-course-flow .edu-flow-tasks { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; margin:0 0 10px; }
        .edu-course-flow .edu-flow-task { display:flex; align-items:flex-start; gap:7px; min-height:37px; padding:8px; border-radius:10px; background:rgba(255,255,255,.035); font-size:11px; line-height:1.25; }
        .edu-course-flow .edu-flow-task b { display:block; font-size:11px; font-weight:650; }
        .edu-course-flow .edu-flow-task small { display:block; margin-top:3px; opacity:.62; font-size:10px; line-height:1.3; }
        .edu-course-flow .edu-unit-objective { margin:0; padding:0 14px 12px; font-size:12px; line-height:1.45; opacity:.75; }
        .edu-course-flow .edu-flow-task-icon { color:var(--accent,#9d8cff); font-size:13px; flex:0 0 auto; }
        .edu-course-flow .edu-flow-stage .edu-stage-button { width:100%; min-height:42px; justify-content:center; border-radius:11px; font-size:12px; }
        .edu-course-flow .edu-flow-stage.is-done { border-color:rgba(74,190,145,.35); }
        .edu-course-flow .edu-flow-stage.is-locked { opacity:.58; }
        .edu-course-flow .edu-practice-shortcuts { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
        .edu-course-flow .edu-review-entry { min-width:0; padding:10px 8px; display:flex; flex-direction:column; align-items:flex-start; gap:4px; border-radius:13px; }
        .edu-course-flow .edu-review-entry-icon { font-size:17px; }
        .edu-course-flow .edu-review-entry strong { font-size:11px; }
        .edu-course-flow .edu-review-entry small { font-size:9px; line-height:1.25; }
        @media(max-width:360px) {
          .edu-course-flow .edu-flow-tasks { grid-template-columns:1fr; }
          .edu-course-flow .edu-practice-shortcuts { grid-template-columns:1fr; }
          .edu-course-flow .edu-review-entry { flex-direction:row; align-items:center; }
        }
      `;
      document.head.appendChild(courseStyle);
    }

    const course = EDU.getAuthoredCourse?.(level) || EDU.courseCatalog?.getCourse?.(level);
    if (!course) {
      container.innerHTML = '<p class="muted">Материалы курса пока не подключены.</p>';
      return;
    }
    const progress = overview.progress;
    let currentUnitFound = false;
    const stagePlan = [
      { id:'learn', title:'Изучение новой темы', subtitle:'Лексика, произношение, значение и объяснение правила', icon:'Aa', tasks:['Новые слова','Перевод и значение','Сопоставление','Понятное объяснение'] },
      { id:'practice', title:'Тренировка навыка', subtitle:'От контролируемой практики к самостоятельным фразам', icon:'▦', tasks:['Выбор формы','Заполнение пропусков','Сборка предложения','Перевод в контексте'] },
      { id:'challenge', title:'Применение и проверка', subtitle:'Понимание речи, чтение и самостоятельное использование языка', icon:'♫', tasks:['Аудирование','Чтение','Говорение или письмо','Итоговая проверка'] }
    ];
    const courseMatch = String(level).toUpperCase().match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK\s?\d+)$/);
    const curriculumLanguage = courseMatch ? courseMatch[1].toLowerCase() : 'en';
    const curriculumLevel = courseMatch ? courseMatch[2].replace(/^(HSK)\s?(\d+)$/, '$1 $2') : String(level);

    const unitsHTML = overview.units.map(unit => {
      const completedStages = unit.stages.filter(stage => stage.completed).length;
      const isComplete = unit.completed;
      const isCurrent = !isComplete && unit.unlocked && !currentUnitFound;
      if (isCurrent) currentUnitFound = true;
      const stateLabel = isComplete ? 'ЗАВЕРШЁН' : isCurrent ? 'ТЕКУЩИЙ УРОК' : unit.unlocked ? 'ДОСТУПЕН' : 'ЗАКРЫТ';
      const mascot = isComplete ? '✓' : String(unit.unitIndex + 1).padStart(2, '0');
      const authoredUnit = EDU.authoredCurriculum?.getLesson?.(curriculumLanguage, curriculumLevel, unit.unitIndex);
      const objective = authoredUnit?.canDo || authoredUnit?.learningStructure?.objective || '';
      const stageCards = stagePlan.map((plan, index) => {
        const stage = unit.stages.find(item => item.id === plan.id);
        if (!stage) return '';
        const unlocked = !!stage.unlocked;
        const done = !!stage.completed;
        const next = unlocked && !done && !unit.stages.slice(0,index).some(item => !item.completed);
        const actualExercises = authoredUnit?.exercises
          ? (EDU.selectStageExercises || selectStageExercises)(authoredUnit.exercises, plan.id, authoredUnit.masteryVersion===2?6:5, unit.unitIndex, String(level).toUpperCase() + (authoredUnit.masteryVersion===2?'@V2':'') + '_unit_' + unit.unitIndex + '_stage_' + plan.id)
          : [];
        return `
          <section class="edu-flow-stage ${done ? 'is-done' : ''} ${unlocked ? '' : 'is-locked'}">
            <div class="edu-flow-stage-head">
              <span class="edu-flow-stage-icon">${done ? '✓' : plan.icon}</span>
              <span><strong>${index + 1}. ${plan.title}</strong><small>${plan.subtitle} · ${actualExercises.length || 5} заданий</small></span>
            </div>
            <button type="button" class="edu-stage-button ${done ? 'is-done' : ''} ${next ? 'is-next' : ''}"
              data-unit="${unit.unitIndex}" data-stage="${escapeHTML(plan.id)}" ${unlocked ? '' : 'disabled'}>
              ${done ? 'Повторить этап' : next ? 'Начать этап' : unlocked ? 'Открыть этап' : 'Сначала предыдущий этап'}
            </button>
          </section>
        `;
      }).join('');

      return `
        <details class="edu-unit-card edu-unit-accordion ${isComplete ? 'is-complete' : ''} ${isCurrent ? 'is-current' : ''} ${unit.unlocked ? '' : 'is-locked'}" ${isCurrent ? 'open' : ''}>
          <summary class="edu-unit-summary">
            <span class="edu-unit-mascot" aria-hidden="true">${mascot}</span>
            <span class="edu-unit-main">
              <span class="edu-unit-topline"><h3>${escapeHTML(unit.title)}</h3><span class="edu-unit-state">${stateLabel}</span></span>
              <span class="edu-unit-subline">Тема ${unit.unitIndex + 1} · ${completedStages} из 3 этапов</span>
            </span>
            <span class="edu-unit-chevron" aria-hidden="true">⌄</span>
          </summary>
          ${objective ? '<p class="edu-unit-objective">' + escapeHTML(objective) + '</p>' : ''}
          <div class="edu-lesson-flow">${stageCards}</div>
        </details>
      `;
    }).join('');

    const practiceUnlocked = !!(overview.units.some(unit => unit.stages.some(stage => stage.id === 'learn' && stage.completed))
      || (String(level).toUpperCase() === 'A1' && localStorage.getItem('edu_lang_done_en_A1') === '1'));

    container.innerHTML = `
      <section class="edu-learning edu-course-flow">
        <header class="edu-course-header">
          <h2>${escapeHTML(level)} — ${escapeHTML(course.title)}</h2>
          <p>${escapeHTML(course.description)}</p>
          <div class="edu-course-progress"><div style="width:${progress.percent}%"></div></div>
          <div class="edu-route-summary"><span>Прогресс курса</span><strong>${progress.completedUnits} из ${progress.totalUnits} уроков · ${progress.percent}%</strong></div>
        </header>
        <div class="edu-practice-shortcuts" aria-label="Дополнительная практика">
          <button class="edu-review-entry" type="button" data-open-listening ${practiceUnlocked ? '' : 'disabled'}>
            <span class="edu-review-entry-icon">♫</span><span><strong>Аудирование</strong><small>Слушай и понимай</small></span>
          </button>
          <button class="edu-review-entry" type="button" data-open-vocabulary ${practiceUnlocked ? '' : 'disabled'}>
            <span class="edu-review-entry-icon">Aa</span><span><strong>Словарь</strong><small>Учи слова по темам</small></span>
          </button>
          <button class="edu-review-entry" type="button" data-open-review ${practiceUnlocked ? '' : 'disabled'}>
            <span class="edu-review-entry-icon">↻</span><span><strong>Повторение</strong><small><span data-review-due>0</span> слов к повтору</small></span>
          </button>
        </div>
        <div class="edu-unit-list">${unitsHTML}</div>
      </section>
    `;

    EDU.study?.decorateRoute(container,level);
    const reviewEntry = container.querySelector('[data-open-review]');
    if (reviewEntry) {
      const due = EDU.reviewPractice?.dueCount?.(level) || 0;
      const dueLabel = reviewEntry.querySelector('[data-review-due]');
      if (dueLabel) dueLabel.textContent = String(due);
      reviewEntry.addEventListener('click', () => { if (!reviewEntry.disabled) EDU.reviewPractice?.open(container, level); });
    }
    container.querySelector('[data-open-listening]')?.addEventListener('click', () => {
      if (!container.querySelector('[data-open-listening]')?.disabled) EDU.listeningPractice?.open(container, level);
    });
    container.querySelector('[data-open-vocabulary]')?.addEventListener('click', () => {
      if (!container.querySelector('[data-open-vocabulary]')?.disabled) EDU.vocabularyLibrary?.open(container, level);
    });
    container.querySelectorAll('[data-stage]').forEach(button => {
      button.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        if (button.disabled) return;
        const launch = EDU.onOpenStage || window.EDU?.onOpenStage;
        if (typeof launch !== 'function') {
          button.textContent = 'Загружаем урок…';
          button.disabled = true;
          window.setTimeout(() => { button.disabled = false; button.textContent = 'Попробовать ещё раз'; }, 900);
          return;
        }
        launch({
          level: String(level).toUpperCase(),
          unitIndex: Number(button.dataset.unit),
          stageId: button.dataset.stage
        });
      });
    });
  }

  function renderExercise(exercise, session, container, options = {}) {
    installStyles();

    let selected = null;
    let selectedWords = [];
    let answered = false;
    let hintLevel = 0;

    const lang = options.language || 'en-US';

    function draw() {
      const progress = session.progress();
      if (options.completedBefore) {
        progress.current += options.completedBefore;
        progress.total += options.completedBefore;
        progress.percent = Math.round((progress.current-1)*100/progress.total);
      }

      let inputHTML = '';

      if (exercise.type === 'choice' || exercise.type === 'listening') {
        inputHTML = `
          ${exercise.type === 'listening' && exercise.audioText ? EDU.lessonAudio.controls() : ''}
          <div class="edu-answer-list">
            ${(exercise.options || []).map((option, index) => `
              <button
                class="edu-answer-button"
                data-choice="${index}"
              >${escapeHTML(option)}</button>
            `).join('')}
          </div>
        `;
      } else if (exercise.type === 'word_order') {
        inputHTML = `
          <div class="edu-word-bank">
            ${(exercise.words || []).map((word, index) => `
              <button data-word="${index}">${escapeHTML(word)}</button>
            `).join('')}
          </div>
          <p class="edu-selected-words" aria-live="polite"></p>
          <button class="edu-stage-button" data-clear-words>Очистить</button>
        `;
      } else if (exercise.type === 'matching') {
        const rightOptions = (exercise.pairs || []).map(pair => pair.right);
        for (let index = rightOptions.length - 1; index > 0; index--) {
          const swapIndex = Math.floor(Math.random() * (index + 1));
          [rightOptions[index], rightOptions[swapIndex]] = [rightOptions[swapIndex], rightOptions[index]];
        }
        inputHTML = `
          <div class="edu-answer-list edu-matching-list">
            ${(exercise.pairs || []).map((pair, index) => `
              <label class="edu-matching-row">
                <span>${escapeHTML(pair.left)}</span>
                <select class="edu-answer-input" data-match-index="${index}">
                  <option value="">Выбери перевод</option>
                  ${rightOptions.map(option => `<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`).join('')}
                </select>
              </label>
            `).join('')}
          </div>
        `;
      } else if (exercise.type === 'speaking') {
        inputHTML = `
          <button class="edu-answer-button" data-speak>
            Начать распознавание речи
          </button>
          <p data-speech-result></p>
          <input class="edu-answer-input" data-answer
            placeholder="Или введите ответ вручную">
        `;
      } else {
        inputHTML = `
          <input class="edu-answer-input" data-answer
            placeholder="Введи ответ">
        `;
      }

      const skillLabels = {
        vocabulary:'Лексика', grammar:'Грамматика', reading:'Чтение',
        listening:'Аудирование', speaking:'Говорение', writing:'Письмо',
        'language-use':'Языковая практика'
      };
      const skillKey = exercise.skill || (exercise.type === 'matching' ? 'vocabulary' : exercise.type === 'listening' ? 'listening' : exercise.type === 'speaking' ? 'speaking' : exercise.type === 'writing' ? 'writing' : 'language-use');
      const skillLabel = skillLabels[skillKey] || skillLabels['language-use'];

      container.innerHTML = `
        <section class="edu-learning">
          <div class="edu-lesson-card">
            <div class="edu-lesson-meta">
              <span>Задание ${progress.current} из ${progress.total}</span>
              ${options.lives?'<button type="button" data-lives data-no-translate><img class="academy-token" src="lumi-heart.webp" width="24" height="24" alt=""><b></b></button>':''}
              <span>${progress.percent}%</span>
            </div>

            <div class="edu-course-progress">
              <div style="width:${progress.percent}%"></div>
            </div>

            ${exercise.theory ? `
              <div class="edu-lesson-theory">
                ${escapeHTML(exercise.theory)}
              </div>
            ` : ''}

            <div class="edu-exercise-skill">${escapeHTML(skillLabel)}</div>
            ${exercise.learningPurpose ? '<details class="edu-exercise-purpose"><summary>Зачем это задание</summary><p>' + escapeHTML(exercise.learningPurpose) + '</p></details>' : ''}
            <div class="edu-lesson-question">
              ${escapeHTML(exercise.prompt)}
            </div>

            ${inputHTML}

            <button class="edu-stage-button edu-hint-button" data-hint>
              <span class="edu-hint-icon">?</span> Подсказка <span data-hint-level>1/2</span>
            </button>

            <div data-feedback aria-live="polite"></div>

            <button class="edu-primary-button" data-submit>
              Проверить
            </button>
          </div>
        </section>
      `;

      bind();
    }

    function bind() {
      if(options.assessment)container.querySelector('[data-hint]')?.remove();
      if (options.exam) {
        container.querySelector('[data-hint]')?.remove();
        container.querySelector('[data-submit]').textContent = 'Принять ответ';
      }
      if(options.lives)EDU.lives.render();
      const submitButton = container.querySelector('[data-submit]');
      const feedback = container.querySelector('[data-feedback]');

      if (exercise.type === 'listening') EDU.lessonAudio.bind(container,exercise.audioText,lang);
      container.querySelectorAll('[data-choice]').forEach(button => {
        button.addEventListener('click', () => {
          if (answered) return;

          selected = exercise.options[Number(button.dataset.choice)];

          container.querySelectorAll('[data-choice]').forEach(item => {
            item.classList.toggle('selected', item === button);
          });
        });
      });

      container.querySelectorAll('[data-word]').forEach(button => {
        button.addEventListener('click', () => {
          if (answered) return;

          const index = Number(button.dataset.word);

          if (selectedWords.includes(index)) return;

          selectedWords.push(index);
          button.disabled = true;

          container.querySelector('.edu-selected-words').textContent =
            selectedWords.map(i => exercise.words[i]).join(lang==='zh-CN'?'':' ');
        });
      });

      container.querySelector('[data-clear-words]')?.addEventListener('click', () => {
        if (answered) return;

        selectedWords = [];
        draw();
      });

      const hintButton = container.querySelector('[data-hint]');
      hintButton?.addEventListener('click', () => {
        if (answered) return;
        hintLevel = Math.min(2, hintLevel + 1);
        const firstHint = exercise.hint || ({
          choice: 'Сравни варианты и найди тот, который грамматически подходит к словам в вопросе.',
          matching: 'Сначала вспомни знакомые слова, затем подбери к каждому точное значение.',
          fill: 'Вспомни правило и проверь, какая форма слова подходит к подлежащему.',
          translate: 'Сначала составь короткую основу предложения, затем добавь остальные слова.',
          word_order: 'Начни с главного слова: обычно это подлежащее или вопросительное слово.',
          listening: 'Прослушай фразу ещё раз и обрати внимание на ключевое слово.'
        }[exercise.type] || 'Раздели задание на маленькие части и проверь каждую по очереди.');
        const secondHint = exercise.hint2 || ({choice:'Сравни оставшиеся варианты с подлежащим и временем; правильная форма должна согласоваться с обоими.',matching:'Проверь каждую пару отдельно и не используй один перевод дважды.',fill:'Проверь окончание и грамматическую роль пропуска, не подставляя случайную форму.',translate:'Собери основу предложения и проверь порядок слов, артикли и предлоги.',word_order:'Сначала поставь подлежащее и спрягаемый глагол, затем собери остальные части.',listening:'Прослушай ещё раз и сравни звучание с ключевыми словами темы.',speaking:'Произнеси фразу короткими смысловыми группами и проверь порядок слов.'}[exercise.type] || 'Вернись к правилу темы и проверь грамматическую форму.');
        feedback.innerHTML = `
          <div class="edu-feedback edu-hint-feedback">
            <strong>${hintLevel === 1 ? 'Небольшая подсказка' : 'Подсказка посильнее'}</strong>
            <p>${escapeHTML(hintLevel === 1 ? firstHint : secondHint)}</p>
          </div>
        `;
        const levelLabel = hintButton.querySelector('[data-hint-level]');
        if (levelLabel) levelLabel.textContent = hintLevel + '/2';
        if (hintLevel >= 2) hintButton.disabled = true;
      });

      container.querySelector('[data-speak]')?.addEventListener('click', async () => {
        try {
          const alternatives = await EDU.lessonEngine.recognizeSpeech(lang);
          const input = container.querySelector('[data-answer]');

          if (input && alternatives.length) {
            const acceptedAlternative = alternatives.find(candidate =>
              EDU.lessonEngine.checkExercise(exercise, candidate).correct
            );
            input.value = acceptedAlternative || alternatives[0];
            container.querySelector('[data-speech-result]').textContent =
              acceptedAlternative
                ? 'Распознано: ' + acceptedAlternative
                : 'Распознано: ' + alternatives[0];
          }
        } catch (error) {
          feedback.innerHTML = `
            <div class="edu-feedback incorrect">
              ${escapeHTML(error.message)}
            </div>
          `;
        }
      });

      submitButton.addEventListener('click', () => {
        if (answered) return;

        let response;

        if (exercise.type === 'choice' || exercise.type === 'listening') {
          response = selected;
        } else if (exercise.type === 'word_order') {
          response = selectedWords.map(index => exercise.words[index]);
        } else if (exercise.type === 'matching') {
          response = {};
          container.querySelectorAll('[data-match-index]').forEach(select => {
            const pair = exercise.pairs[Number(select.dataset.matchIndex)];
            if (pair) response[pair.left] = select.value;
          });
        } else {
          response = container.querySelector('[data-answer]')?.value || '';
        }

        if (
          response === null ||
          response === undefined ||
          response === '' ||
          (typeof response === 'string' && !response.trim()) ||
          (Array.isArray(response) && response.length !== exercise.words.length) ||
          (exercise.type === 'matching' && Object.values(response).some(value => !value))
        ) {
          feedback.innerHTML = `
            <div class="edu-feedback incorrect">
              ${exercise.type==='word_order'?'Используй все слова.':'Сначала выбери или введи ответ.'}
            </div>
          `;
          return;
        }

        if(options.lives&&!EDU.lives.allow())return;
        const result = session.submit(response, hintLevel > 0);

        if (result.error) {
          feedback.textContent = result.error;
          return;
        }

        answered = true;
        container.querySelectorAll('input,select,[data-speak],[data-clear-words],[data-hint]').forEach(el=>el.disabled=true);
        if (!session.lesson.correction && session.lesson.courseKey) {
          EDU.studyModel?.noteRecall(session.lesson.courseKey,exercise,result.correct,hintLevel,new Date(),result.review);
        }
        if (typeof options.onProgress === 'function') {
          options.onProgress(session.snapshot(), result.correct, hintLevel > 0);
        }
        if(options.lives&&!result.correct)EDU.lives.spend();

        if (options.exam) {
          EDU.lessonEngine.stopSpeaking();
          const next=session.next();
          if (next.finished) options.onPracticeEnd(next);
          else renderExercise(next.exercise,session,container,options);
          container.scrollIntoView({block:'start'});
          return;
        }

        feedback.innerHTML=EDU.coach.feedback(exercise,response,result,lang);
        requestAnimationFrame(()=>{
          if(!submitButton.isConnected)return;
          if(submitButton.getBoundingClientRect().bottom>innerHeight-90){
            feedback.scrollIntoView({block:'center'});
          }
        });
        submitButton.textContent = 'Продолжить';
        submitButton.onclick = () => {
          const progress=session.progress();
          if(options.lives&&progress.current<progress.total&&!EDU.lives.allow())return;
          EDU.lessonEngine.stopSpeaking();
          const next = session.next();

          if (next.finished) {
            renderResult(container, next, options);
          } else {
            renderExercise(next.exercise, session, container, options);
          }
          container.scrollIntoView({block:'start'});
        };
      });
    }

    draw();
  }

  function renderResult(container, result, options = {}) {
    const passed = result.passed;
    if (options.onPracticeEnd) {
      options.onPracticeEnd(result);
      return;
    }
    const missed = (options.stageExercises || []).filter(exercise => {
      const index = result.exerciseIds.indexOf(exercise.id);
      return index >= 0 && !EDU.answers.matches(exercise, result.answers[index]);
    });

    container.innerHTML = `
      <section class="edu-learning">
        <div class="edu-lesson-card">
          <h2>${passed ? 'Задания выполнены' : 'Попробуй ещё раз'}</h2>
          <p>Правильных ответов: ${result.correctCount} из ${result.total}</p>
          <p>Ошибок: ${result.mistakeCount}</p>
          <div class="edu-course-progress">
            <div style="width:${result.percent}%"></div>
          </div>
          <h3>${result.percent}%</h3>
          <div data-repair></div>
          <button class="edu-primary-button" data-result-action>
            ${passed ? 'Вернуться к курсу' : 'Повторить урок'}
          </button>
        </div>
      </section>
    `;

    if (missed.length) {
      const area = container.querySelector('[data-repair]');
      area.innerHTML = '<p>Вернись к трудным местам без подсказки. Оценка первой попытки сохранится.</p>'+
        '<button class="edu-stage-button" data-correct>Разобрать ошибки · '+missed.length+'</button>';
      area.querySelector('[data-correct]').addEventListener('click', () => {
        const practice = EDU.lessonEngine.createSession({
          id:'correction', title:'Разбор ошибок', exercises:missed, correction:true, deferXP:true
        });
        renderExercise(practice.current(), practice, area, {
          language:options.language,
          onPracticeEnd:summary=>{
            area.innerHTML = '<p class="edu-note">При повторении верно '+summary.correctCount+' из '+summary.total+
              '. '+(summary.mistakeCount ? 'Перед следующей попыткой открой разбор и проговори правило своими словами.' :
                'Теперь повтори это по памяти позже. Задания вернутся через 10 минут.')+'</p>';
          }
        });
        area.scrollIntoView({block:'start'});
      });
    }
    if (options.stageExercises && container.parentElement.querySelector('.edu-extension')) {
      const extra = container.parentElement.querySelector('.edu-extension');
      extra.open = true;
      const link = document.createElement('button');
      link.className='edu-stage-button';
      link.textContent='Чтение и письмо ↓';
      link.addEventListener('click',()=>{ extra.open=true; extra.scrollIntoView({block:'start'}); });
      container.querySelector('[data-result-action]').before(link);
    }
    const main=container.querySelector('[data-result-action]');
    if(options.autoSave){
      const note=document.createElement('p'),retry=document.createElement('button');
      note.setAttribute('role','status');note.dataset.receipt='';note.className='edu-note';
      retry.type='button';retry.hidden=true;retry.dataset.saveAgain='';retry.className='edu-stage-button';retry.textContent='Повторить сохранение';
      main.before(note,retry);
      options.autoSave(result);
    }
    const actions=[main];
    if(passed && options.offerSituation){
      const apply=document.createElement('button');
      apply.type='button';
      apply.className='edu-primary-button';
      apply.dataset.situation='';
      apply.textContent='Применить в ситуации →';
      main.className='edu-stage-button';
      main.before(apply);
      actions.push(apply);
    }
    for(const action of actions)action.addEventListener('click',async()=>{
      if(action.disabled)return;
      actions.forEach(button=>button.disabled=true);
      try{
        if(typeof options.onFinish==='function')await options.onFinish(result,action!==main);
      }finally{actions.forEach(button=>button.disabled=false);}
    });
  }

  EDU.courseUI = {
    renderOverview,
    renderExercise,
    renderResult,
    installStyles
  };

})();


(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const GAME_KEY = 'edu_gamification_v2';
  const DAILY_KEY = 'edu_daily_tasks_v2';

  const DEFAULT_GOAL = 20;

  function today() {
    const date = new Date();
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }

  function yesterday() {
    const date = new Date();
    date.setDate(date.getDate() - 1);

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }

  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getState() {
    return read(GAME_KEY, {
      xp: 0,
      totalLessons: 0,
      streak: 0,
      bestStreak: 0,
      lastActiveDate: null,
      goal: DEFAULT_GOAL,
      activity: {},
      awarded: {},
      level: 1
    });
  }

  function getXPForLevel(level) {
    return 100 + (Math.max(1, level) - 1) * 50;
  }

  function calculateLevel(xp) {
    let level = 1;
    let remaining = Math.max(0, xp);

    while (remaining >= getXPForLevel(level)) {
      remaining -= getXPForLevel(level);
      level++;
    }

    return {
      level,
      currentXP: remaining,
      nextLevelXP: getXPForLevel(level),
      percent: Math.round(
        remaining / getXPForLevel(level) * 100
      )
    };
  }

  function updateActivity(state, amount = 1) {
    const date = today();

    state.activity[date] = (state.activity[date] || 0) + Math.max(1, Math.floor(Number(amount) || 1));

    if (state.lastActiveDate === date) {
      return;
    }

    if (state.lastActiveDate === yesterday()) {
      state.streak++;
    } else {
      state.streak = 1;
    }

    state.bestStreak = Math.max(
      state.bestStreak,
      state.streak
    );

    state.lastActiveDate = date;
  }

  function addXP(amount, sourceId) {
    const state = getState();
    const numericAmount = Number(amount);

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      numericAmount > 1000
    ) {
      return {
        success: false,
        error: 'Некорректное количество XP.'
      };
    }

    if (sourceId) {
      if (state.awarded[sourceId]) {
        return {
          success: false,
          duplicate: true,
          xp: state.xp
        };
      }

      state.awarded[sourceId] = Date.now();
    }

    const oldLevel = calculateLevel(state.xp).level;

    state.xp += Math.floor(numericAmount);

    updateActivity(state, numericAmount);

    const newLevel = calculateLevel(state.xp).level;

    state.level = newLevel;

    write(GAME_KEY, state);
    updateTaskProgress('xp', Math.floor(numericAmount));

    return {
      success: true,
      gained: Math.floor(numericAmount),
      totalXP: state.xp,
      level: newLevel,
      levelUp: newLevel > oldLevel,
      streak: state.streak
    };
  }

  function getDailyGoal() {
    const state = getState();
    const earned = state.activity[today()] || 0;

    return {
      goal: state.goal,
      earned,
      completed: earned >= state.goal,
      percent: Math.min(
        100,
        Math.round(earned / state.goal * 100)
      )
    };
  }

  function setDailyGoal(goal) {
    const value = Number(goal);

    if (!Number.isInteger(value) || value < 5 || value > 200) {
      return false;
    }

    const state = getState();
    state.goal = value;

    write(GAME_KEY, state);

    return true;
  }

  function getStats() {
    const state = getState();
    const level = calculateLevel(state.xp);

    return {
      xp: state.xp,
      level: level.level,
      currentLevelXP: level.currentXP,
      nextLevelXP: level.nextLevelXP,
      levelPercent: level.percent,
      streak: state.streak,
      bestStreak: state.bestStreak,
      totalLessons: state.totalLessons,
      dailyGoal: getDailyGoal()
    };
  }

  function recordLessonCompletion(lessonId, score) {
    const state = getState();

    const id = String(lessonId || '');

    if (!id) {
      return {
        success: false,
        error: 'Не указан идентификатор урока.'
      };
    }

    const completedKey = 'lesson:' + id;

    if (state.awarded[completedKey]) {
      return {
        success: false,
        duplicate: true
      };
    }

    state.awarded[completedKey] = Date.now();
    state.totalLessons++;

    write(GAME_KEY, state);
    updateTaskProgress('lessons', 1);

    const points = Math.max(
      5,
      Math.min(30, Math.round(Number(score) / 10) || 5)
    );

    return addXP(points, 'lesson-xp:' + id);
  }

  const TASKS = [
    {
      id: 'one_lesson',
      title: 'Первый урок',
      description: 'Заверши один урок',
      target: 1,
      reward: 10,
      metric: 'lessons'
    },
    {
      id: 'three_lessons',
      title: 'Учебный ритм',
      description: 'Заверши три урока',
      target: 3,
      reward: 20,
      metric: 'lessons'
    },
    {
      id: 'earn_xp',
      title: 'Наберите опыт',
      description: 'Получите 20 XP',
      target: 20,
      reward: 10,
      metric: 'xp'
    }
  ];

  function getDailyTasks() {
    const saved = read(DAILY_KEY, {});

    if (saved.date !== today()) {
      const fresh = {
        date: today(),
        progress: {},
        claimed: {}
      };

      write(DAILY_KEY, fresh);

      return fresh;
    }

    return saved;
  }

  function getTaskProgress() {
    const daily = getDailyTasks();
    const stats = getStats();

    return TASKS.map(task => {
      let value = daily.progress[task.id] || 0;

      return {
        ...task,
        progress: Math.min(task.target, value),
        completed: value >= task.target,
        claimed: Boolean(daily.claimed[task.id])
      };
    });
  }

  function updateTaskProgress(metric, amount) {
    const daily = getDailyTasks();

    TASKS.filter(task => task.metric === metric)
      .forEach(task => {
        daily.progress[task.id] =
          (daily.progress[task.id] || 0) + amount;
      });

    write(DAILY_KEY, daily);
  }

  async function claimTask(taskId) {
    const daily = getDailyTasks();
    const task = TASKS.find(item => item.id === taskId);
    if (!task) return { success: false, error: 'Задание не найдено.' };
    if ((daily.progress[taskId] || 0) < task.target) return { success: false, error: 'Задание ещё не выполнено.' };
    if (daily.claimed[taskId]) return { success: false, error: 'Награда уже получена.' };
    if (typeof EDU.claimLearningReward !== 'function') return { success: false, error: 'Сервер наград пока недоступен.' };
    const result = await EDU.claimLearningReward('task', taskId, daily.date);
    if (!result?.success) return { success: false, error: result?.error || 'Сервер не подтвердил награду.' };
    daily.claimed[taskId] = true;
    write(DAILY_KEY, daily);
    return { success: true, reward: Number(result.reward) || task.reward, already_claimed: Boolean(result.already_claimed) };
  }

  function applyServerTaskState(server = {}) {
    if (!server || !server.metrics || server.period !== today()) return getTaskProgress();
    const daily = getDailyTasks();
    const claimed = new Set(Array.isArray(server.claimed) ? server.claimed.map(String) : []);
    TASKS.forEach(task => {
      if (Object.prototype.hasOwnProperty.call(server.metrics, task.metric)) {
        daily.progress[task.id] = Math.min(task.target, Math.max(0, Number(server.metrics[task.metric]) || 0));
      }
      if (claimed.has(task.id)) daily.claimed[task.id] = true;
    });
    write(DAILY_KEY, daily);
    return getTaskProgress();
  }

  function getActivityCalendar(days = 30) {
    const state = getState();
    const result = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
      ].join('-');

      result.push({
        date: key,
        active: Boolean(state.activity[key]),
        count: state.activity[key] || 0
      });
    }

    return result;
  }

  function getStreakMilestones() {
    const streak = getState().streak;

    return [
      { days: 2, title: 'Первый огонёк' },
      { days: 7, title: 'Неделя знаний' },
      { days: 30, title: 'Железная воля' },
      { days: 100, title: 'Несгибаемый' },
      { days: 180, title: 'Полгода в деле' },
      { days: 365, title: 'Год знаний' }
    ].map(item => ({
      ...item,
      unlocked: streak >= item.days,
      remaining: Math.max(0, item.days - streak)
    }));
  }

  function importLegacyState(legacyXP, legacyLessons, legacyIds = []) {
    const state = getState();
    const xpValue = Math.max(0, Math.floor(Number(legacyXP) || 0));
    const lessonValue = Math.max(0, Math.floor(Number(legacyLessons) || 0));
    state.xp = Math.max(state.xp || 0, xpValue);
    state.totalLessons = Math.max(state.totalLessons || 0, lessonValue);
    if (!state.awarded || typeof state.awarded !== 'object') state.awarded = {};
    (Array.isArray(legacyIds) ? legacyIds : []).forEach(rawId => {
      const id = String(rawId || '');
      if (!id) return;
      const normalized = id.startsWith('language_') ? id : 'course_' + id;
      state.awarded['lesson:' + normalized] = state.awarded['lesson:' + normalized] || Date.now();
      state.awarded['lesson-xp:' + normalized] = state.awarded['lesson-xp:' + normalized] || Date.now();
    });
    state.level = calculateLevel(state.xp).level;
    state.legacyImported = true;
    write(GAME_KEY, state);
    return { success: true, xp: state.xp, totalLessons: state.totalLessons };
  }

  function applyServerState(server = {}) {
    const state = getState();
    if (server.xp != null) state.xp = Math.max(0, Math.floor(Number(server.xp) || 0));
    if (server.totalLessons != null) state.totalLessons = Math.max(Number(state.totalLessons) || 0, Math.max(0, Math.floor(Number(server.totalLessons) || 0)));
    if (server.streak != null) state.streak = Math.max(0, Math.floor(Number(server.streak) || 0));
    if (server.bestStreak != null) state.bestStreak = Math.max(Number(state.bestStreak) || 0, Math.max(0, Math.floor(Number(server.bestStreak) || 0)));
    if (Object.prototype.hasOwnProperty.call(server, 'lastActiveDate')) {
      state.lastActiveDate = server.lastActiveDate ? String(server.lastActiveDate) : null;
    }
    if (Array.isArray(server.activity)) {
      const activity = { ...(state.activity || {}) };
      server.activity.forEach(day => {
        if (day?.activity_date) {
          const key = String(day.activity_date);
          activity[key] = Math.max(Number(activity[key]) || 0, Number(day.lessons_completed) || 0);
        }
      });
      state.activity = activity;
    }
    state.level = calculateLevel(state.xp).level;
    write(GAME_KEY, state);
    return getStats();
  }

  EDU.gamification = {
    addXP,
    importLegacyState,
    applyServerState,
    getStats,
    calculateLevel,
    getDailyGoal,
    setDailyGoal,
    recordLessonCompletion,
    getTaskProgress,
    applyServerTaskState,
    claimTask,
    getActivityCalendar,
    getStreakMilestones
  };

})();

(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const ACHIEVEMENTS_KEY = 'edu_achievements_v1';

  const ACHIEVEMENTS = [
    // ОБУЧЕНИЕ
    { id: 'first_lesson', title: 'Первый шаг', description: 'Завершить первый урок', category: 'learning', rarity: 'common', target: 1, metric: 'lessons' },
    { id: 'ten_lessons', title: 'Книжный червь', description: 'Завершить 10 уроков', category: 'learning', rarity: 'common', target: 10, metric: 'lessons' },
    { id: 'hundred_lessons', title: 'Ученик года', description: 'Завершить 100 уроков', category: 'learning', rarity: 'rare', target: 100, metric: 'lessons' },
    { id: 'five_hundred_lessons', title: 'Мастер знаний', description: 'Завершить 500 уроков', category: 'learning', rarity: 'epic', target: 500, metric: 'lessons' },
    { id: 'thousand_lessons', title: 'Легенда EDU', description: 'Завершить 1000 уроков', category: 'learning', rarity: 'legendary', target: 1000, metric: 'lessons' },

    // СЕРИИ
    { id: 'streak_two', title: 'Первый огонёк', description: 'Заниматься 2 дня подряд', category: 'streak', rarity: 'common', target: 2, metric: 'streak' },
    { id: 'streak_seven', title: 'Не сбавляй обороты', description: 'Заниматься 7 дней подряд', category: 'streak', rarity: 'rare', target: 7, metric: 'streak' },
    { id: 'streak_thirty', title: 'Железная воля', description: 'Заниматься 30 дней подряд', category: 'streak', rarity: 'epic', target: 30, metric: 'streak' },
    { id: 'streak_hundred', title: 'Несгибаемый', description: 'Заниматься 100 дней подряд', category: 'streak', rarity: 'legendary', target: 100, metric: 'streak' },
    { id: 'streak_180', title: 'Полгода в деле', description: 'Заниматься 180 дней подряд', category: 'streak', rarity: 'legendary', target: 180, metric: 'streak' },
    { id: 'streak_365', title: 'Год знаний', description: 'Заниматься 365 дней подряд', category: 'streak', rarity: 'legendary', target: 365, metric: 'streak' },

    // XP
    { id: 'xp_100', title: 'Первые 100', description: 'Набрать 100 XP', category: 'xp', rarity: 'common', target: 100, metric: 'xp' },
    { id: 'xp_1000', title: 'Разгон', description: 'Набрать 1000 XP', category: 'xp', rarity: 'common', target: 1000, metric: 'xp' },
    { id: 'xp_5000', title: 'Тысяча за спиной', description: 'Набрать 5000 XP', category: 'xp', rarity: 'rare', target: 5000, metric: 'xp' },
    { id: 'xp_10000', title: 'Опытный ученик', description: 'Набрать 10000 XP', category: 'xp', rarity: 'epic', target: 10000, metric: 'xp' },
    { id: 'xp_50000', title: 'Неудержимый', description: 'Набрать 50000 XP', category: 'xp', rarity: 'epic', target: 50000, metric: 'xp' },
    { id: 'xp_100000', title: 'Миллионер знаний', description: 'Набрать 100000 XP', category: 'xp', rarity: 'legendary', target: 100000, metric: 'xp' },

    // ЯЗЫКИ И НАВЫКИ
    { id: 'two_languages', title: 'Полиглот', description: 'Начать изучать 2 языка', category: 'languages', rarity: 'rare', target: 2, metric: 'languages' },
    { id: 'three_languages', title: 'Три языка', description: 'Начать изучать 3 языка', category: 'languages', rarity: 'epic', target: 3, metric: 'languages' },
    { id: 'five_languages', title: 'Без границ', description: 'Начать изучать все 5 языков', category: 'languages', rarity: 'legendary', target: 5, metric: 'languages' },
    { id: 'words_100', title: 'Первые слова', description: 'Изучить 100 слов', category: 'languages', rarity: 'common', target: 100, metric: 'words' },
    { id: 'words_500', title: 'Словарный запас', description: 'Изучить 500 слов', category: 'languages', rarity: 'rare', target: 500, metric: 'words' },
    { id: 'words_1000', title: 'Ходячий словарь', description: 'Изучить 1000 слов', category: 'languages', rarity: 'epic', target: 1000, metric: 'words' },
    { id: 'grammar_50', title: 'Грамматический гений', description: 'Выполнить 50 грамматических заданий', category: 'languages', rarity: 'rare', target: 50, metric: 'grammar' },
    { id: 'pronunciation_30', title: 'Идеальное произношение', description: 'Выполнить 30 заданий на произношение', category: 'languages', rarity: 'epic', target: 30, metric: 'pronunciation' },

    // СОЦИАЛЬНЫЕ
    { id: 'friend_one', title: 'Не один', description: 'Добавить первого друга', category: 'social', rarity: 'common', target: 1, metric: 'friends' },
    { id: 'friends_five', title: 'Своя компания', description: 'Добавить 5 друзей', category: 'social', rarity: 'rare', target: 5, metric: 'friends' },
    { id: 'friends_twenty', title: 'Популярный', description: 'Добавить 20 друзей', category: 'social', rarity: 'epic', target: 20, metric: 'friends' },
    { id: 'team_task', title: 'Командный игрок', description: 'Выполнить совместное задание', category: 'social', rarity: 'rare', target: 1, metric: 'teamTasks' },
    { id: 'competition_win', title: 'Соперник', description: 'Победить в первом соревновании', category: 'social', rarity: 'epic', target: 1, metric: 'competitionWins' },
    { id: 'weekly_champion', title: 'Чемпион недели', description: 'Занять первое место в недельной лиге', category: 'social', rarity: 'legendary', target: 1, metric: 'weeklyWins' },

    // ОСОБЫЕ
    { id: 'perfect_test', title: 'Без ошибок', description: 'Пройти тест без ошибок', category: 'special', rarity: 'rare', target: 1, metric: 'perfectTests' },
    { id: 'ten_perfect_tests', title: 'Перфекционист', description: 'Пройти 10 тестов на 100%', category: 'special', rarity: 'epic', target: 10, metric: 'perfectTests' },
    { id: 'return_student', title: 'Возвращение', description: 'Вернуться после 14 дней отсутствия', category: 'special', rarity: 'rare', target: 1, metric: 'returns' },
    { id: 'all_languages', title: 'Исследователь', description: 'Завершить первый курс каждого языка', category: 'special', rarity: 'legendary', target: 5, metric: 'finishedLanguages' },
    { id: 'first_voice', title: 'Голос ученика', description: 'Выполнить первое голосовое задание', category: 'special', rarity: 'common', target: 1, metric: 'voiceTasks' }
  ];

  function readProgress() {
    try {
      return JSON.parse(
        localStorage.getItem(ACHIEVEMENTS_KEY) || '{}'
      );
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    localStorage.setItem(
      ACHIEVEMENTS_KEY,
      JSON.stringify(data)
    );
  }

  function getMetrics() {
    const stats = EDU.gamification?.getStats?.() || {};

    return {
      lessons: stats.totalLessons || 0,
      streak: stats.streak || 0,
      xp: stats.xp || 0
    };
  }

  function updateMetrics(metrics) {
    const progress = readProgress();

    Object.entries(metrics || {}).forEach(([key, value]) => {
      const number = Number(value);

      if (Number.isFinite(number) && number >= 0) {
        progress[key] = number;
      }
    });

    saveProgress(progress);

    return checkAchievements();
  }

  function checkAchievements() {
    const progress = readProgress();
    const metrics = getMetrics();

    const unlocked = [];

    ACHIEVEMENTS.forEach(achievement => {
      if (progress['unlocked:' + achievement.id]) {
        return;
      }

      const current = Math.max(
        metrics[achievement.metric] || 0,
        progress[achievement.metric] || 0
      );

      if (current >= achievement.target) {
        progress['unlocked:' + achievement.id] = {
          unlockedAt: Date.now()
        };

        unlocked.push(achievement);
      }
    });

    saveProgress(progress);

    return unlocked;
  }

  function getAchievements() {
    const progress = readProgress();
    const metrics = getMetrics();

    return ACHIEVEMENTS.map(achievement => {
      const unlocked = Boolean(
        progress['unlocked:' + achievement.id]
      );

      const current = Math.min(
        achievement.target,
        Math.max(
          metrics[achievement.metric] || 0,
          progress[achievement.metric] || 0
        )
      );

      return {
        ...achievement,
        unlocked,
        progress: current,
        percent: Math.round(
          current / achievement.target * 100
        ),
        unlockedAt:
          progress['unlocked:' + achievement.id]?.unlockedAt || null
      };
    });
  }

  function getAchievementStats() {
    const achievements = getAchievements();

    return {
      total: achievements.length,
      unlocked: achievements.filter(item => item.unlocked).length,
      remaining: achievements.filter(item => !item.unlocked).length,
      percent: Math.round(
        achievements.filter(item => item.unlocked).length /
        achievements.length * 100
      )
    };
  }

  function getRecentAchievements(limit = 5) {
    return getAchievements()
      .filter(item => item.unlocked)
      .sort((a, b) => b.unlockedAt - a.unlockedAt)
      .slice(0, limit);
  }

  function getRarityLabel(rarity) {
    return {
      common: 'Обычное',
      rare: 'Редкое',
      epic: 'Эпическое',
      legendary: 'Легендарное'
    }[rarity] || 'Обычное';
  }

  EDU.achievements = {
    catalog: ACHIEVEMENTS,
    updateMetrics,
    checkAchievements,
    getAchievements,
    getAchievementStats,
    getRecentAchievements,
    getRarityLabel
  };

})();
(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const PROFILE_KEY = 'edu_user_profile_v1';

  const DEFAULT_PROFILE = {
    nickname: 'Ученик EDU',
    avatar: '',
    bio: '',
    country: '',
    joinedAt: Date.now(),
    selectedLanguages: ['en'],
    isPublic: true
  };

  function readProfile() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(PROFILE_KEY) || 'null'
      );

      return {
        ...DEFAULT_PROFILE,
        ...(saved && typeof saved === 'object' ? saved : {})
      };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  function saveProfile(profile) {
    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(profile)
    );

    return profile;
  }

  function updateProfile(changes) {
    const current = readProfile();

    const updated = {
      ...current,
      ...changes
    };

    if (typeof updated.nickname !== 'string') {
      throw new Error('Некорректный никнейм');
    }

    updated.nickname = updated.nickname
      .trim()
      .slice(0, 24);

    if (!updated.nickname) {
      throw new Error('Никнейм не может быть пустым');
    }

    if (!Array.isArray(updated.selectedLanguages)) {
      updated.selectedLanguages = [];
    }

    updated.selectedLanguages = [
      ...new Set(
        updated.selectedLanguages.filter(
          language => typeof language === 'string'
        )
      )
    ];

    return saveProfile(updated);
  }

  function getStats() {
    const game = EDU.gamification?.getStats?.() || {};
    const achievements =
      EDU.achievements?.getAchievementStats?.() || {};

    const xp =
      Number(game.xp || EDU.getXP?.() || 0);

    const lessons =
      Number(game.totalLessons || 0);

    const streak =
      Number(game.streak || 0);

    return {
      xp,
      lessons,
      streak,
      achievementsUnlocked: achievements.unlocked || 0,
      achievementsTotal: achievements.total || 0,
      achievementPercent: achievements.percent || 0
    };
  }

  function getLevelFromXP(xp) {
    let level = 1;
    let remaining = Math.max(0, Number(xp) || 0);
    let required = 100;

    while (remaining >= required) {
      remaining -= required;
      level++;
      required = Math.floor(100 * Math.pow(level, 1.35));
    }

    return {
      level,
      currentXP: remaining,
      nextLevelXP: required,
      progress: Math.min(
        100,
        Math.floor(remaining / required * 100)
      )
    };
  }

  function getLanguageInfo() {
    const profile = readProfile();

    const languages = {
      en: { name: 'Английский', flag: '🇬🇧' },
      de: { name: 'Немецкий', flag: '🇩🇪' },
      es: { name: 'Испанский', flag: '🇪🇸' },
      fr: { name: 'Французский', flag: '🇫🇷' },
      zh: { name: 'Китайский', flag: '🇨🇳' }
    };

    return profile.selectedLanguages.map(code => ({
      code,
      ...(languages[code] || {
        name: code.toUpperCase(),
        flag: '🌐'
      })
    }));
  }

  function getPublicProfile() {
    const profile = readProfile();

    if (!profile.isPublic) {
      return {
        available: false,
        message: 'Этот профиль закрыт'
      };
    }

    const stats = getStats();
    const level = getLevelFromXP(stats.xp);

    return {
      available: true,
      nickname: profile.nickname,
      avatar: profile.avatar,
      bio: profile.bio,
      country: profile.country,
      joinedAt: profile.joinedAt,
      languages: getLanguageInfo(),
      stats,
      level,
      achievements:
        EDU.achievements?.getRecentAchievements?.(5) || []
    };
  }

  function renderProfile(container) {
    if (!container) return;

    const profile = readProfile();
    const stats = getStats();
    const level = getLevelFromXP(stats.xp);
    const languages = getLanguageInfo();

    const escape = value =>
      String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char]));

    const avatar = profile.avatar
      ? `<img src="${escape(profile.avatar)}" alt="Аватар" class="edu-profile-avatar">`
      : `<div class="edu-profile-avatar edu-profile-placeholder">👤</div>`;

    container.innerHTML = `
      <section class="edu-profile">
        <div class="edu-profile-header">
          ${avatar}

          <div class="edu-profile-identity">
            <h2>${escape(profile.nickname)}</h2>
            <p>Уровень ${level.level}</p>
          </div>
        </div>

        <div class="edu-profile-xp">
          <div class="edu-profile-xp-label">
            <span>Прогресс уровня</span>
            <span>${level.currentXP} / ${level.nextLevelXP} XP</span>
          </div>

          <div class="edu-profile-progress">
            <div style="width:${level.progress}%"></div>
          </div>
        </div>

        <div class="edu-profile-stats">
          <div>
            <strong>${stats.xp.toLocaleString('ru-RU')}</strong>
            <span>Всего XP</span>
          </div>

          <div>
            <strong>${stats.lessons}</strong>
            <span>Уроков</span>
          </div>

          <div>
            <strong>${stats.streak}</strong>
            <span>Дней подряд</span>
          </div>
        </div>

        <div class="edu-profile-section">
          <h3>Мои языки</h3>

          <div class="edu-profile-languages">
            ${languages.length
              ? languages.map(language => `
                <span>
                  ${language.flag}
                  ${escape(language.name)}
                </span>
              `).join('')
              : '<p>Пока нет выбранных языков</p>'
            }
          </div>
        </div>

        <div class="edu-profile-section">
          <h3>Достижения</h3>

          <p>
            ${stats.achievementsUnlocked}
            из
            ${stats.achievementsTotal}
            получено
          </p>

          <div class="edu-profile-progress">
            <div style="width:${stats.achievementPercent}%"></div>
          </div>
        </div>

        <button type="button" class="edu-profile-edit">
          Редактировать профиль
        </button>
      </section>
    `;

    const editButton = container.querySelector(
      '.edu-profile-edit'
    );

    editButton.addEventListener('click', () => {
      renderProfileEditor(container);
    });
  }

  function renderProfileEditor(container) {
    if (!container) return;

    const profile = readProfile();

    const escape = value =>
      String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char]));

    const availableLanguages = [
      ['en', '🇬🇧 Английский'],
      ['de', '🇩🇪 Немецкий'],
      ['es', '🇪🇸 Испанский'],
      ['fr', '🇫🇷 Французский'],
      ['zh', '🇨🇳 Китайский']
    ];

    container.innerHTML = `
      <section class="edu-profile-editor">
        <h2>Настройки профиля</h2>

        <label>
          Никнейм
          <input
            id="edu-profile-nickname"
            maxlength="24"
            value="${escape(profile.nickname)}"
          >
        </label>

        <label>
          Ссылка на аватар
          <input
            id="edu-profile-avatar"
            type="url"
            value="${escape(profile.avatar)}"
            placeholder="https://..."
          >
        </label>

        <label>
          О себе
          <textarea
            id="edu-profile-bio"
            maxlength="120"
          >${escape(profile.bio)}</textarea>
        </label>

        <label>
          Страна
          <input
            id="edu-profile-country"
            maxlength="40"
            value="${escape(profile.country)}"
          >
        </label>

        <h3>Изучаемые языки</h3>

        <div class="edu-profile-language-options">
          ${availableLanguages.map(([code, title]) => `
            <label>
              <input
                type="checkbox"
                value="${code}"
                ${profile.selectedLanguages.includes(code)
                  ? 'checked'
                  : ''}
              >
              ${title}
            </label>
          `).join('')}
        </div>

        <label class="edu-profile-public">
          <input
            id="edu-profile-public"
            type="checkbox"
            ${profile.isPublic ? 'checked' : ''}
          >
          Показывать мой профиль другим ученикам
        </label>

        <div class="edu-profile-editor-actions">
          <button type="button" id="edu-profile-save">
            Сохранить
          </button>

          <button type="button" id="edu-profile-cancel">
            Отмена
          </button>
        </div>

        <p id="edu-profile-error"></p>
      </section>
    `;

    container.querySelector('#edu-profile-cancel')
      .addEventListener('click', () => {
        renderProfile(container);
      });

    container.querySelector('#edu-profile-save')
      .addEventListener('click', () => {
        const nickname = container.querySelector(
          '#edu-profile-nickname'
        ).value;

        const avatar = container.querySelector(
          '#edu-profile-avatar'
        ).value.trim();

        const bio = container.querySelector(
          '#edu-profile-bio'
        ).value;

        const country = container.querySelector(
          '#edu-profile-country'
        ).value;

        const selectedLanguages = [
          ...container.querySelectorAll(
            '.edu-profile-language-options input:checked'
          )
        ].map(input => input.value);

        const isPublic = container.querySelector(
          '#edu-profile-public'
        ).checked;

        try {
          if (
            avatar &&
            !/^https?:\/\//i.test(avatar)
          ) {
            throw new Error(
              'Укажи корректную ссылку на изображение'
            );
          }

          updateProfile({
            nickname,
            avatar,
            bio,
            country,
            selectedLanguages,
            isPublic
          });

          renderProfile(container);
        } catch (error) {
          container.querySelector(
            '#edu-profile-error'
          ).textContent = error.message;
        }
      });
  }

  function installStyles() {
    if (document.getElementById('edu-profile-styles')) {
      return;
    }

    const style = document.createElement('style');
    style.id = 'edu-profile-styles';

    style.textContent = `
      .edu-profile,
      .edu-profile-editor {
        color: var(--text-color, #fff);
        padding: 18px;
        border-radius: 18px;
        background: var(--card-bg, #17212b);
      }

      .edu-profile-header {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 22px;
      }

      .edu-profile-avatar {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        object-fit: cover;
        background: #263746;
        flex-shrink: 0;
      }

      .edu-profile-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 34px;
      }

      .edu-profile-identity h2 {
        margin: 0 0 5px;
      }

      .edu-profile-identity p {
        margin: 0;
        opacity: .7;
      }

      .edu-profile-xp {
        margin-bottom: 22px;
      }

      .edu-profile-xp-label {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        font-size: 13px;
        margin-bottom: 8px;
      }

      .edu-profile-progress {
        height: 9px;
        border-radius: 20px;
        overflow: hidden;
        background: #344452;
      }

      .edu-profile-progress div {
        height: 100%;
        background: #58cc02;
        border-radius: inherit;
      }

      .edu-profile-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        margin-bottom: 24px;
      }

      .edu-profile-stats div {
        padding: 13px 7px;
        text-align: center;
        border-radius: 13px;
        background: rgba(255,255,255,.05);
      }

      .edu-profile-stats strong,
      .edu-profile-stats span {
        display: block;
      }

      .edu-profile-stats strong {
        font-size: 19px;
      }

      .edu-profile-stats span {
        font-size: 11px;
        opacity: .7;
        margin-top: 5px;
      }

      .edu-profile-section {
        margin: 20px 0;
      }

      .edu-profile-languages {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .edu-profile-languages span {
        padding: 9px 12px;
        background: rgba(255,255,255,.07);
        border-radius: 10px;
      }

      .edu-profile-edit,
      .edu-profile-editor button {
        width: 100%;
        padding: 13px;
        border: 0;
        border-radius: 12px;
        background: #58cc02;
        color: #14210c;
        font-weight: 700;
        margin-top: 12px;
      }

      .edu-profile-editor label {
        display: block;
        margin: 15px 0;
      }

      .edu-profile-editor input:not([type="checkbox"]),
      .edu-profile-editor textarea {
        display: block;
        box-sizing: border-box;
        width: 100%;
        margin-top: 7px;
        padding: 12px;
        border: 1px solid #405363;
        border-radius: 10px;
        color: inherit;
        background: #101a23;
      }

      .edu-profile-editor textarea {
        min-height: 75px;
        resize: vertical;
      }

      .edu-profile-language-options label {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .edu-profile-public {
        display: flex !important;
        align-items: center;
        gap: 8px;
      }

      .edu-profile-editor-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .edu-profile-editor-actions button:last-child {
        background: #405363;
        color: white;
      }

      #edu-profile-error {
        color: #ff7777;
      }
    `;

    document.head.appendChild(style);
  }

  installStyles();

  EDU.profile = {
    get: readProfile,
    update: updateProfile,
    getStats,
    getLevelFromXP,
    getLanguages: getLanguageInfo,
    getPublicProfile,
    render: renderProfile,
    renderEditor: renderProfileEditor
  };

})();
(function () {
  'use strict';

  const EDU = window.EDU = window.EDU || {};

  const QUEST_KEY = 'edu_quests_v1';

  const DAILY_TEMPLATES = [
    { id: 'daily_lesson', title: 'Первый урок', description: 'Заверши 1 урок', metric: 'lessons', target: 1, reward: 20 },
    { id: 'daily_two_lessons', title: 'Два шага вперёд', description: 'Заверши 2 урока', metric: 'lessons', target: 2, reward: 30 },
    { id: 'daily_three_lessons', title: 'Учебный марафон', description: 'Заверши 3 урока', metric: 'lessons', target: 3, reward: 40 },
    { id: 'daily_five_lessons', title: 'На полной скорости', description: 'Заверши 5 уроков', metric: 'lessons', target: 5, reward: 60 },
    { id: 'daily_xp_30', title: 'Разогрев', description: 'Получи 30 XP за уроки', metric: 'xp', target: 30, reward: 15 },
    { id: 'daily_xp', title: 'Набери обороты', description: 'Получи 50 XP за уроки', metric: 'xp', target: 50, reward: 25 },
    { id: 'daily_xp_80', title: 'Большой рывок', description: 'Получи 80 XP за уроки', metric: 'xp', target: 80, reward: 35 },
    { id: 'daily_xp_100', title: 'Сотня опыта', description: 'Получи 100 XP за уроки', metric: 'xp', target: 100, reward: 45 },
    { id: 'daily_perfect_1', title: 'Точность прежде всего', description: 'Заверши 1 урок с результатом не ниже 90%', metric: 'highAccuracyLessons', target: 1, reward: 20 },
    { id: 'daily_perfect_2', title: 'Безупречная практика', description: 'Заверши 2 урока с результатом не ниже 90%', metric: 'highAccuracyLessons', target: 2, reward: 35 }
  ];

  const WEEKLY_TEMPLATES = [
    {
      id: 'weekly_lessons',
      title: 'Неделя обучения',
      description: 'Заверши 15 уроков',
      metric: 'lessons',
      target: 15,
      reward: 150
    },
    {
      id: 'weekly_xp',
      title: 'Мастер опыта',
      description: 'Набери 500 XP',
      metric: 'xp',
      target: 500,
      reward: 120
    },
    {
      id: 'weekly_streak',
      title: 'Стабильность',
      description: 'Занимайся 5 дней за неделю',
      metric: 'activeDays',
      target: 5,
      reward: 100
    },
    {
      id: 'weekly_perfect',
      title: 'Точность',
      description: 'Пройди 5 уроков с результатом не ниже 90%',
      metric: 'highAccuracyLessons',
      target: 5,
      reward: 150
    }
  ];

  function dateKey(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Moscow',
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(date);
    const value = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return value.year + '-' + value.month + '-' + value.day;
  }

  function getWeekKey(date = new Date()) {
    const [year, month, dayOfMonth] = dateKey(date).split('-').map(Number);
    const d = new Date(Date.UTC(year, month - 1, dayOfMonth));

    const day = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - day);

    const yearStart = new Date(Date.UTC(
      d.getUTCFullYear(), 0, 1
    ));

    const week = Math.ceil(
      (((d - yearStart) / 86400000) + 1) / 7
    );

    return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
  }

  function readState() {
    try {
      return JSON.parse(
        localStorage.getItem(QUEST_KEY) || 'null'
      ) || {
        daily: null,
        weekly: null
      };
    } catch {
      return {
        daily: null,
        weekly: null
      };
    }
  }

  function saveState(state) {
    localStorage.setItem(
      QUEST_KEY,
      JSON.stringify(state)
    );
  }

  function createQuest(template, period, bonus = false) {
    return {
      ...template,
      bonus,
      progress: 0,
      claimed: false,
      completed: false,
      period
    };
  }

  function selectDaily(date, previousQuests = []) {
    const previousIds = (Array.isArray(previousQuests) ? previousQuests : [])
      .map(item => String(item?.id || '')).sort().join('|');
    const categories = ['lessons', 'xp', 'highAccuracyLessons'];
    let selected = [];
    let bonus = null;
    for (let attempt = 0; attempt < 16; attempt++) {
      selected = categories.map(metric => {
        const pool = DAILY_TEMPLATES.filter(item => item.metric === metric);
        return pool[Math.floor(Math.random() * pool.length)];
      });
      for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i], selected[j]] = [selected[j], selected[i]];
      }
      const bonusPool = DAILY_TEMPLATES.filter(template => !selected.includes(template));
      bonus = bonusPool[Math.floor(Math.random() * bonusPool.length)] || null;
      const fullSetIds = [...selected, ...(bonus ? [bonus] : [])]
        .map(item => item.id).sort().join('|');
      if (fullSetIds !== previousIds) break;
    }
    return [
      ...selected.map(template => createQuest(template, date)),
      ...(bonus ? [createQuest(bonus, date, true)] : [])
    ];
  }

  function selectWeekly(week) {
    return WEEKLY_TEMPLATES.map(template =>
      createQuest(template, week)
    );
  }

  function ensureCurrentQuests() {
    const state = readState();

    const today = dateKey();
    const week = getWeekKey();

    const supportedDaily = new Set(DAILY_TEMPLATES.map(item => item.id));
    const supportedWeekly = new Set(WEEKLY_TEMPLATES.map(item => item.id));
    if (!state.daily || state.daily.date !== today ||
        !Array.isArray(state.daily.quests) ||
        state.daily.quests.some(item => !supportedDaily.has(item.id))) {
      state.daily = { date: today, quests: selectDaily(today, state.daily?.quests) };
    }

    if (!state.weekly || state.weekly.week !== week ||
        !Array.isArray(state.weekly.quests) ||
        state.weekly.quests.some(item => !supportedWeekly.has(item.id))) {
      state.weekly = { week, quests: selectWeekly(week) };
    }

    saveState(state);

    return state;
  }

  function updateQuestProgress(type, metric, amount = 1) {
    const state = ensureCurrentQuests();

    const collection = type === 'weekly'
      ? state.weekly.quests
      : state.daily.quests;

    collection.forEach(quest => {
      if (
        quest.metric !== metric ||
        quest.completed
      ) {
        return;
      }

      quest.progress = Math.min(
        quest.target,
        quest.progress + Math.max(0, Number(amount) || 0)
      );

      quest.completed =
        quest.progress >= quest.target;
    });

    saveState(state);

    return state;
  }

  function track(event, payload = {}) {
    const amount = Math.max(
      0,
      Number(payload.amount ?? 1) || 0
    );

    switch (event) {
      case 'lesson_completed':
        updateQuestProgress('daily', 'lessons', amount);
        updateQuestProgress('weekly', 'lessons', amount);

        if (Number(payload.accuracy) >= 90) {
          updateQuestProgress(
            'weekly',
            'highAccuracyLessons',
            1
          );
        }
        break;

      case 'xp_earned':
        updateQuestProgress('daily', 'xp', amount);
        updateQuestProgress('weekly', 'xp', amount);
        break;

      case 'word_learned':
        updateQuestProgress('daily', 'words', amount);
        updateQuestProgress('weekly', 'words', amount);
        break;

      case 'pronunciation_completed':
        updateQuestProgress(
          'daily',
          'pronunciation',
          amount
        );
        break;

      case 'active_day':
        updateQuestProgress(
          'weekly',
          'activeDays',
          amount
        );
        break;
    }

    return getAllQuests();
  }

  function applyServerQuestState(server = {}) {
    const state = ensureCurrentQuests();
    const apply = (collection, payload) => {
      if (!payload || !payload.metrics) return;
      const claimed = new Set(Array.isArray(payload.claimed) ? payload.claimed.map(String) : []);
      collection.forEach(quest => {
        if (Object.prototype.hasOwnProperty.call(payload.metrics, quest.metric)) {
          quest.progress = Math.min(quest.target, Math.max(0, Number(payload.metrics[quest.metric]) || 0));
          quest.completed = quest.progress >= quest.target;
        }
        quest.claimed = claimed.has(quest.id);
      });
    };
    if (server.daily?.period === state.daily.date) apply(state.daily.quests, server.daily);
    if (server.weekly?.period === state.weekly.week) apply(state.weekly.quests, server.weekly);
    saveState(state);
    return getAllQuests();
  }

  function getAllQuests() {
    const state = ensureCurrentQuests();

    return {
      daily: state.daily.quests,
      weekly: state.weekly.quests
    };
  }

  async function claimQuest(type, questId) {
    const state = ensureCurrentQuests();
    const collection = type === 'weekly' ? state.weekly.quests : state.daily.quests;
    const quest = collection.find(item => item.id === questId);
    if (!quest) return { success: false, message: 'Задание не найдено' };
    if (!quest.completed) return { success: false, message: 'Сначала выполни задание' };
    if (quest.claimed) return { success: false, message: 'Награда уже получена' };
    if (typeof EDU.claimLearningReward !== 'function') return { success: false, message: 'Сервер наград пока недоступен' };
    const result = await EDU.claimLearningReward(type, quest.id, quest.period);
    if (!result?.success) return { success: false, message: result?.error || 'Сервер не подтвердил награду' };
    quest.claimed = true;
    saveState(state);
    const reward = Number(result.reward) || Number(quest.reward) || 0;
    return { success: true, reward, already_claimed: Boolean(result.already_claimed), message: 'Получено ' + reward + ' XP!' };
  }

  function getQuestStats() {
    const quests = getAllQuests();

    const all = [
      ...quests.daily,
      ...quests.weekly
    ];

    return {
      total: all.length,
      completed: all.filter(q => q.completed).length,
      claimed: all.filter(q => q.claimed).length,
      availableRewards: all
        .filter(q => q.completed && !q.claimed)
        .reduce((sum, q) => sum + q.reward, 0)
    };
  }

  function renderQuestList(container, type) {
    if (!container) return;

    const quests = getAllQuests()[type];

    container.innerHTML = quests.map(quest => {
      const percent = Math.min(
        100,
        Math.round(quest.progress / quest.target * 100)
      );

      const buttonText = quest.claimed
        ? 'Получено'
        : quest.completed
          ? `Забрать ${quest.reward} XP`
          : 'В процессе';

      return `
        <article class="edu-quest">
          <div class="edu-quest-top">
            <div>
              ${quest.bonus ? '<span class="edu-quest-bonus">Дополнительное</span>' : ''}
              <h3>${escapeHTML(quest.title)}</h3>
              <p>${escapeHTML(quest.description)}</p>
            </div>

            <strong>+${quest.reward} XP</strong>
          </div>

          <div class="edu-quest-progress">
            <div style="width:${percent}%"></div>
          </div>

          <div class="edu-quest-bottom">
            <span>
              ${quest.progress} / ${quest.target}
            </span>

            <button
              type="button"
              data-quest="${escapeHTML(quest.id)}"
              ${!quest.completed || quest.claimed ? 'disabled' : ''}
            >
              ${buttonText}
            </button>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-quest]')
      .forEach(button => {
        button.addEventListener('click', async () => {
          if (button.disabled) return;
          const originalText = button.textContent;
          button.disabled = true;
          button.textContent = 'Проверяем…';
          try {
            const result = await claimQuest(type, button.dataset.quest);
            if (result.success) renderQuestList(container, type);
            else { button.disabled = false; button.textContent = result.message || originalText; }
          } catch (_) {
            button.disabled = false;
            button.textContent = 'Не удалось. Повтори';
          }
        });
      });
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function installStyles() {
    if (document.getElementById('edu-quests-styles')) {
      return;
    }

    const style = document.createElement('style');

    style.id = 'edu-quests-styles';

    style.textContent = `
      .edu-quest {
        padding: 16px;
        margin-bottom: 12px;
        border-radius: 15px;
        background: var(--card-bg, #17212b);
        color: var(--text-color, #fff);
      }

      .edu-quest-top,
      .edu-quest-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }

      .edu-quest h3 {
        margin: 0 0 5px;
        font-size: 16px;
      }

      .edu-quest p {
        margin: 0;
        opacity: .7;
        font-size: 13px;
      }

      .edu-quest-top strong {
        color: #58cc02;
        white-space: nowrap;
      }

      .edu-quest-progress {
        height: 8px;
        background: #354452;
        border-radius: 20px;
        overflow: hidden;
        margin: 15px 0 10px;
      }

      .edu-quest-progress div {
        height: 100%;
        background: #58cc02;
        border-radius: inherit;
      }

      .edu-quest-bottom span {
        font-size: 12px;
        opacity: .7;
      }

      .edu-quest-bottom button {
        border: 0;
        border-radius: 9px;
        padding: 9px 12px;
        background: #58cc02;
        color: #14210c;
        font-weight: 700;
      }

      .edu-quest-bottom button:disabled {
        opacity: .5;
        background: #52616d;
        color: white;
      }
    `;

    document.head.appendChild(style);
  }

  installStyles();
  ensureCurrentQuests();

  EDU.quests = {
    getAll: getAllQuests,
    track,
    claim: claimQuest,
    getStats: getQuestStats,
    render: renderQuestList,
    refresh: ensureCurrentQuests,
    applyServerState: applyServerQuestState
  };

})();



/* EDU Academy legacy-interface integration.
   Keeps old user data, routes successful lesson completions into one XP ledger,
   and connects achievements and quests without touching payment code. */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const STORAGE = {
    xp: 'edu_xp',
    completed: 'edu_completed'
  };

  function readLegacyXP() {
    const value = Number(localStorage.getItem(STORAGE.xp) || 0);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }

  function readLegacyCompleted() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE.completed) || '[]');
      return Array.isArray(value) ? value.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function syncLegacyDisplay() {
    const stats = EDU.gamification && EDU.gamification.getStats
      ? EDU.gamification.getStats() : null;
    if (!stats) return;
    try {
      if (typeof xp !== 'undefined') xp = stats.xp;
      if (typeof streak !== 'undefined') streak = stats.streak;
    } catch (_) {}
    localStorage.setItem(STORAGE.xp, String(stats.xp));
    localStorage.setItem('edu_streak', String(stats.streak));
    if (typeof renderStats === 'function') renderStats();
    if (EDU.achievements && EDU.achievements.updateMetrics) {
      EDU.achievements.updateMetrics({
        xp: stats.xp,
        lessons: stats.totalLessons,
        streak: stats.streak
      });
    }
  }

  function trackLesson(id, accuracy, serverResult) {
    if (!id || !EDU.gamification) return;
    // Server-authoritative stages must never award XP again in the browser.
    const result = serverResult
      ? { success: true, duplicate: !(Number(serverResult.gained) > 0), gained: Math.max(0, Math.floor(Number(serverResult.gained) || 0)) }
      : EDU.gamification.recordLessonCompletion(String(id), accuracy || 100);
    if (result && !result.duplicate) {
      if (EDU.quests && EDU.quests.track) {
        EDU.quests.track('lesson_completed', { amount: 1, accuracy: accuracy || 100 });
        if (result.gained) EDU.quests.track('xp_earned', { amount: result.gained });
        const activeNow = new Date();
        const activeDate = [
          activeNow.getFullYear(),
          String(activeNow.getMonth() + 1).padStart(2, '0'),
          String(activeNow.getDate()).padStart(2, '0')
        ].join('-');
        if (localStorage.getItem('edu_quest_active_day') !== activeDate) {
          localStorage.setItem('edu_quest_active_day', activeDate);
          EDU.quests.track('active_day', { amount: 1 });
        }
      }
      if (EDU.achievements && EDU.achievements.updateMetrics) {
        const stats = EDU.gamification.getStats();
        EDU.achievements.updateMetrics({
          xp: stats.xp,
          lessons: stats.totalLessons,
          streak: stats.streak
        });
      }
    }
    syncLegacyDisplay();
    renderProgressHub();
    renderHomeActivity();
  }

  function renderProgressHub() {
    const root = document.getElementById('eduProgressHub');
    if (!root || !EDU.gamification) return;

    const goal = EDU.gamification.getDailyGoal();
    const tasks = EDU.gamification.getTaskProgress() || [];
    const achievements = EDU.achievements ? EDU.achievements.getAchievements() : [];
    const questData = EDU.quests ? EDU.quests.getAll() : { daily: [], weekly: [] };
    const safe = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const percent = value => Math.max(0, Math.min(100, Number(value) || 0));
    const statCount = achievements.filter(item => item.unlocked).length;
    const allTasks = [
      ...tasks.map(task => ({...task, kind:'dailyTask'})),
      ...(questData.daily || []).map(task => ({...task, kind:'dailyQuest'})),
      ...(questData.weekly || []).map(task => ({...task, kind:'weeklyQuest'}))
    ];
    const pending = allTasks.filter(task => task.completed && !task.claimed).length;

    const taskMarkup = allTasks.length ? allTasks.map(task => {
      const ratio = task.target ? percent(task.progress / task.target * 100) : 0;
      const claim = task.completed && !task.claimed
        ? (task.kind === 'dailyTask'
          ? '<button class="secondary" onclick="EDU.claimDailyTask(\'' + safe(task.id) + '\')">Забрать ' + Number(task.reward || 0) + ' XP</button>'
          : '<button class="secondary" onclick="EDU.claimQuestReward(\'' + (task.kind === 'weeklyQuest' ? 'weekly' : 'daily') + '\',\'' + safe(task.id) + '\')">Забрать ' + Number(task.reward || 0) + ' XP</button>')
        : '<span class="section-meta">' + (task.claimed ? 'Награда получена' : task.completed ? 'Выполнено' : '') + '</span>';
      return '<div class="edu-profile-item"><div class="edu-profile-item-head"><strong>' + safe(task.title) + '</strong><span class="section-meta">' + Number(task.progress || 0) + '/' + Number(task.target || 0) + '</span></div>' +
        (task.description ? '<p>' + safe(task.description) + '</p>' : '') +
        '<div class="progress"><i style="width:' + ratio + '%"></i></div>' + claim + '</div>';
    }).join('') : '<p class="edu-profile-note">Новые задания появятся здесь.</p>';

    const achievementMarkup = achievements.length ? achievements.map(item => {
      const value = item.unlocked ? 100 : percent(item.percent);
      return '<div class="edu-profile-item"><div class="edu-profile-item-head"><strong>' + safe(item.title || item.name || item.id) + '</strong><span class="section-meta">' + (item.unlocked ? 'Получено' : value + '%') + '</span></div>' +
        (item.description ? '<p>' + safe(item.description) + '</p>' : '') +
        '<div class="progress"><i style="width:' + value + '%"></i></div></div>';
    }).join('') : '<p class="edu-profile-note">Пока нет достижений. Первый урок станет началом.</p>';

    root.innerHTML =
      '<div class="edu-profile-summary">' +
        '<div class="edu-profile-goal"><strong>Цель на сегодня</strong><span>' + Number(goal.earned || 0) + ' / ' + Number(goal.goal || 0) + ' XP</span></div>' +
        '<div class="progress"><i style="width:' + percent(goal.percent) + '%"></i></div>' +
      '</div>' +
      '<details class="edu-profile-section"><summary><span>Задания за XP</span><span class="section-meta">' + (pending ? 'Можно забрать · ' + pending : allTasks.length + ' всего') + '</span></summary><div class="edu-profile-content">' + taskMarkup + '</div></details>' +
      '<details class="edu-profile-section"><summary><span>Учебные значки</span><span class="section-meta">' + statCount + ' из ' + achievements.length + '</span></summary><div class="edu-profile-content">' + achievementMarkup + '</div></details>';
  }

  function renderHomeActivity() {
    const calendarRoot = document.getElementById('homeActivityCalendar');
    if (!calendarRoot || !EDU.gamification) return;
    const stats = EDU.gamification.getStats();
    const calendar = EDU.gamification.getActivityCalendar(30) || [];
    const streakNode = document.getElementById('streak');
    if (streakNode) streakNode.textContent = Number(stats.streak || 0);
    calendarRoot.innerHTML = calendar.map(day =>
      '<span class="home-calendar-day' + (day.active ? ' active' : '') +
      '" title="' + String(day.date || '').replace(/["<>]/g, '') +
      ': ' + Number(day.count || 0) + '"></span>'
    ).join('');
    const note = document.getElementById('homeActivityNote');
    if (note) note.textContent = stats.streak
      ? 'Личный рекорд: ' + Number(stats.bestStreak || 0) + ' дней. Не прерывай привычку.'
      : 'Начни сегодня — первый день серии уже близко.';
  }

  window.EDU = EDU;
  EDU.claimLearningReward = async function (type, id, period) {
    const app = window.Telegram?.WebApp;
    if (!app?.initData || typeof supabaseClient === 'undefined' || !supabaseClient) {
      return { success: false, error: 'Открой EDU Academy через Telegram, чтобы получить награду.' };
    }
    const { data, error } = await supabaseClient.functions.invoke('learning-sync', {
      body: {
        action: 'claim_quest_reward',
        initData: app.initData,
        questType: type,
        questId: id,
        period,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    });
    if (error) {
      let detail = '';
      try { if (error.context?.json) detail = (await error.context.json())?.error || ''; } catch (_) {}
      return { success: false, error: detail || 'Не удалось связаться с сервером наград.' };
    }
    if (!data?.success) return { success: false, error: data?.error || 'Сервер не подтвердил награду.' };
    await syncLearningState();
    return data;
  };
  EDU.claimQuestReward = async function (type, id) {
    const result = await EDU.quests.claim(type, id);
    if (result && result.success) { syncLegacyDisplay(); renderProgressHub(); }
    else window.alert(result && (result.message || result.error) ? (result.message || result.error) : 'Не удалось получить награду.');
  };
  EDU.claimDailyTask = async function (id) {
    const result = await EDU.gamification.claimTask(id);
    if (result && result.success) {
      syncLegacyDisplay();
      renderProgressHub();
    } else {
      window.alert(result && result.error ? result.error : 'Не удалось получить награду.');
    }
  };

  function renderEngineCourseMap(language, level) {
    // These values are declared in index.html's script scope and are not
    // visible as globals from this IIFE. Always receive them explicitly.
    const courseLanguage = String(language || '');
    const courseLevel = String(level || '');
    if (!courseLanguage || !courseLevel || !EDU.courseUI || !EDU.courseCatalog) return;
    if (!EDU.authoredCurriculum?.hasCourse?.(courseLanguage, courseLevel)) return;
    const container = document.getElementById('languageLevelContent');
    if (!container) return;
    let root = document.getElementById('eduEngineCourseMap');
    if (!root) {
      root = document.createElement('div');
      root.id = 'eduEngineCourseMap';
      const heading = document.createElement('h2');
      heading.textContent = 'Полная учебная карта';
      container.appendChild(heading);
      container.appendChild(root);
    }
    const courseKey = courseLanguage.toUpperCase() + '_' + courseLevel.replace(/\s+/g, '');
    EDU.courseUI.renderOverview(root, courseKey);
  }

  function applyServerLearningStats(data) {
    if (!data) return;
    const profile = data.profile || data;
    EDU.motion?.record(profile);
    const legacyXp = Number(localStorage.getItem('edu_xp') || 0);
    const legacyStreak = Math.max(0, Number(localStorage.getItem('edu_streak') || 0));
    const legacyDate = localStorage.getItem('edu_last_visit') || '';
    const hasServerXp = profile.xp !== null && profile.xp !== undefined && Number.isFinite(Number(profile.xp));
    const mergedXp = hasServerXp ? Math.max(0, Math.floor(Number(profile.xp))) : legacyXp;
    const mergedStreak = Math.max(0, Number(profile.current_streak ?? legacyStreak) || 0);
    const serverDate = String(profile.last_activity_date || '');
    const mergedDate = serverDate || legacyDate;
    localStorage.setItem('edu_xp', String(mergedXp));
    localStorage.setItem('edu_streak', String(mergedStreak));
    if (mergedDate) localStorage.setItem('edu_last_visit', mergedDate);
    else localStorage.removeItem('edu_last_visit');
    try {
      if (typeof xp !== 'undefined') xp = mergedXp;
      if (typeof streak !== 'undefined') streak = mergedStreak;
    } catch (_) {}
    let completedIds = [];
    try { completedIds = JSON.parse(localStorage.getItem('edu_completed') || '[]'); } catch (_) {}
    if (!Array.isArray(completedIds)) completedIds = [];
    if (data.attempts) {
      const serverIds = data.attempts.filter(item => item.completed).map(item => {
        const match = String(item.lesson_key || '').match(/^(en|de|es|fr|zh):(.+):unit-(\d+):(learn|practice|challenge)$/);
        if (!match) return null;
        const language = match[1];
        const courseLevel = match[2];
        const levelKey = language === 'en' && courseLevel === 'A1'
          ? 'A1'
          : language.toUpperCase() + '_' + courseLevel.replace(/\s+/g, '').toUpperCase();
        return 'engine_' + levelKey + '_unit' + (Number(match[3]) - 1) + '_' + match[4];
      }).filter(Boolean);
      completedIds = [...new Set([...completedIds, ...serverIds])];
      localStorage.setItem('edu_completed', JSON.stringify(completedIds));
      if (EDU.gamification && EDU.gamification.importLegacyState) {
        EDU.gamification.importLegacyState(mergedXp, completedIds.length, completedIds);
      }
    }
    if (EDU.gamification && EDU.gamification.applyServerState) {
      const uniqueCount = [...new Set(completedIds)].length;
      EDU.gamification.applyServerState({
        xp: mergedXp,
        totalLessons: Math.max(uniqueCount, Number(data.completed_stages) || 0),
        streak: mergedStreak,
        bestStreak: Math.max(legacyStreak, Number(profile.longest_streak) || 0),
        lastActiveDate: mergedDate,
        activity: data.activity
      });
    }
    if (EDU.achievements?.updateMetrics && Array.isArray(data.courses)) {
      const languages = new Set(data.courses.map(course => String(course.language_code || '').toLowerCase()).filter(Boolean));
      const finishedLanguages = new Set(data.courses
        .filter(course => course.completed_at || course.status === 'completed')
        .map(course => String(course.language_code || '').toLowerCase()).filter(Boolean));
      EDU.achievements.updateMetrics({
        languages: languages.size,
        finishedLanguages: finishedLanguages.size
      });
    }
    if (EDU.learningProgress && EDU.learningProgress.importServerAttempts && data.attempts) {
      EDU.learningProgress.importServerAttempts(data.attempts);
      EDU.tutor?.refreshCourse();
    }
    if (typeof syncLegacyDisplay === 'function') syncLegacyDisplay();
    if (typeof renderStats === 'function') renderStats();
    if (typeof renderProgressHub === 'function') renderProgressHub();
    if (typeof renderHomeActivity === 'function') renderHomeActivity();
  }

  async function syncLearningState() {
    try {
      if (window.eduStateReady) await window.eduStateReady;
      const app = window.Telegram?.WebApp;
      if (!app?.initData || typeof supabaseClient === 'undefined' || !supabaseClient) return;
      const { data, error } = await supabaseClient.functions.invoke('learning-sync', {
        body: { action: 'state', initData: app.initData, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }
      });
      if (error || !data?.success) {
        console.warn('EDU learning state sync unavailable', error || data?.error);
        return;
      }
      applyServerLearningStats(data);
      const questResult = await supabaseClient.functions.invoke('learning-sync', {
        body: { action: 'quest_state', initData: app.initData, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }
      });
      if (!questResult.error && questResult.data?.success && EDU.quests?.applyServerState) {
        EDU.quests.applyServerState(questResult.data);
        if (EDU.gamification?.applyServerTaskState && questResult.data.tasks) {
          EDU.gamification.applyServerTaskState(questResult.data.tasks);
        }
      }
      // Social counters change less often than lesson progress; refresh them at most every five minutes.
      const socialSyncKey = 'edu_social_achievements_synced_at';
      const lastSocialSync = Number(localStorage.getItem(socialSyncKey) || 0);
      if (Date.now() - lastSocialSync >= 5 * 60 * 1000) {
        const [friendsResult, battlesResult] = await Promise.all([
          supabaseClient.functions.invoke('friends', {
            body: { action: 'list', initData: app.initData }
          }),
          supabaseClient.functions.invoke('friends', {
            body: { action: 'battle_list', initData: app.initData }
          })
        ]);
        let socialMetricsUpdated = false;
        if (!friendsResult.error && friendsResult.data?.success && Array.isArray(friendsResult.data.friends)) {
          const friendsCount = friendsResult.data.friends.length;
          localStorage.setItem('edu_friends_count', String(friendsCount));
          if (EDU.achievements?.updateMetrics) EDU.achievements.updateMetrics({ friends: friendsCount });
          socialMetricsUpdated = true;
        }
        if (!battlesResult.error && battlesResult.data?.success
          && Number.isFinite(Number(battlesResult.data.completedBattleCount))) {
          localStorage.setItem('edu_battles_completed', String(Math.max(0, Number(battlesResult.data.completedBattleCount))));
          socialMetricsUpdated = true;
        }
        if (socialMetricsUpdated) {
          localStorage.setItem(socialSyncKey, String(Date.now()));
          if (typeof refreshAchievements === 'function') refreshAchievements();
        }
      }
    } catch (error) {
      console.warn('EDU learning state sync failed', error);
    }
  }

  async function syncLearningStage(stage, result, submissionId) {
    const levelKey = String(stage?.level || '').toUpperCase();
    const composite = levelKey.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    const language = composite ? composite[1].toLowerCase() : 'en';
    const courseLevel = composite
      ? (composite[2].startsWith('HSK') ? 'HSK ' + composite[2].slice(3) : composite[2])
      : levelKey;
    const units = EDU.authoredCurriculum?.getCourse?.(language, courseLevel);
    if (!Array.isArray(units) || !units.length) {
      return { success: false, error: 'Не удалось определить программу этого уровня.' };
    }
    const app = window.Telegram?.WebApp;
    if (!app?.initData || typeof supabaseClient === 'undefined' || !supabaseClient) {
      return { success: false, error: 'Открой EDU Academy через Telegram, чтобы сохранить результат.' };
    }
    const { data, error } = await supabaseClient.functions.invoke('learning-sync', {
      body: {
        action: 'complete_stage', submissionId, stageSize: 6,
        initData: app.initData,
        courseKey: EDU.masteryCourseKey?.(language + ':' + courseLevel) || language + ':' + courseLevel,
        unitIndex: stage.unitIndex,
        stageId: stage.stageId,
        answers: result.answers || [],
        exerciseIds: result.exerciseIds || [],
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    });
    if (error) {
      let detail;
      try{detail=(await error.context?.json())?.error;}catch{}
      return {success:false,error:detail||'Сервер не подтвердил результат. Проверь подключение и повтори сохранение.'};
    }
    if (!data?.success) return { success: false, error: data?.error || 'Сервер не подтвердил результат.' };

    return data;
  }

  // Short textbook-style definitions for grammar terms used in authored lessons.
  function getCourseGlossary(language,sample) {
    if(language==='en')return getLessonGrammarGlossary(sample);
    const text=[sample.title,sample.grammar,sample.theory,sample.dialogue].join(' ');
    const notes={
      de:[
        [/звук|букв|произношен/i,'Долгота гласного','В немецком длина гласного может менять значение слова. Сравни короткий и долгий звук.','Stadt — город, Staat — государство.'],
        [/артикл|падеж|существительн/i,'Артикль и падеж','Запоминай существительное с артиклем. Когда объект действия мужского рода, der часто меняется на den.','Der Hund schläft. Ich sehe den Hund.'],
        [/\b(ich bin|du bist|wir sind|sie sind|er ist|sie ist)\b/i,'Формы sein','Глагол «быть» меняет форму в зависимости от того, кто говорит и о ком идёт речь.','Ich bin hier. Wir sind hier.'],
        [/отделя|aufstehen|einsteigen|aussteigen/i,'Отделяемая приставка','В простом утверждении приставка уходит в конец, а изменяемая часть глагола остаётся на втором месте.','aufstehen → Ich stehe um sieben Uhr auf.'],
        [/\b(weil|obwohl|dass|falls)\b|придаточн/i,'Глагол в придаточном','После weil, obwohl, dass и falls спрягаемая часть обычно стоит в конце придаточного.','Ich bleibe hier, weil es regnet.'],
        [/косвенн|конъюнктив|\b(sei|habe man)\b/i,'Чужая речь','Форма sei от sein помогает передать слова другого человека, не подтверждая их от своего имени.','Die Zeitung schreibt, die Straße sei gesperrt.']
      ],
      es:[
        [/звук|букв|произношен|ударен/i,'Ударение','Знак над гласной указывает ударный слог. В коротких словах он также помогает различить значения.','si — если, sí — да.'],
        [/\b(soy|eres|estoy|estamos|ser|estar)\b|está(?!\p{L})/iu,'Ser и estar','Чтобы назвать профессию, используй ser. Чтобы сказать, где сейчас находится человек, используй estar.','Soy médico. Estoy en casa.'],
        [/\bhay\b|наличи/i,'Hay','С помощью hay сообщают, что что-то есть. Форма одинакова для одного и нескольких предметов.','Hay una mesa. Hay dos mesas.'],
        [/артикл|существительн|мужского рода|женского рода/i,'Род и число','Артикль обычно согласуется с существительным в роде и числе. Запоминай их вместе.','el libro → los libros, la casa → las casas.'],
        [/\b(me llamo|te llamas|se llama)\b|возвратн/i,'Возвратный глагол','Когда меняется лицо, меняются и местоимение, и окончание глагола.','Me llamo Ana. ¿Cómo te llamas?'],
        [/subjuntivo|сослагательн|siempre que|aunque|es posible que/i,'Subjuntivo','После выражения желания или возможности с que часто нужна особая форма глагола.','Viene hoy. Es posible que venga hoy.']
      ],
      fr:[
        [/звук|букв|произношен|носов/i,'Носовой гласный','В сочетаниях on и an перед согласной или в конце слова воздух частично идёт через нос. Отдельное n обычно не звучит.','bon — хороший, sans — без.'],
        [/[a-z][’']|апостроф/i,'Апостроф','Перед гласной или немым h конечная гласная некоторых коротких слов выпадает. Произноси слова слитно.','je + aime → j’aime, le + ami → l’ami.'],
        [/\b(au|aux|du)\b|слитн.*артикл/i,'Слитный артикль','Сочетания à и de с определённым артиклем le сливаются в одно слово.','à + le → au musée, de + le → du musée.'],
        [/\b(je suis|tu es|nous sommes|vous êtes)\b/i,'Формы être','Форма глагола «быть» зависит от подлежащего. В предложении обычно нужны и подлежащее, и глагол.','Je suis ici. Nous sommes ici.'],
        [/\b(ne|pas|jamais)\b|отрицан/i,'Отрицание','В письменной речи ne и pas обычно стоят по обе стороны спрягаемого глагола.','Je comprends. Je ne comprends pas.'],
        [/subjonctif|сослагательн|à condition que|bien que/i,'Subjonctif','После à condition que и bien que употребляют сослагательное наклонение.','Je viens à condition que tu sois là.']
      ],
      zh:[
        [/пиньин|звук|тон[а-я]*\s|произношен/i,'Пиньинь и тон','Пиньинь записывает звучание иероглифа латинскими буквами. Знак над гласной показывает движение голоса.','买 mǎi — покупать, 卖 mài — продавать.'],
        [/吗/,'Общий вопрос','Для вопроса с ответом «да» или «нет» можно добавить 吗 в конце утверждения. У частицы нейтральный тон.','你在家。→ 你在家吗？'],
        [/[你您我他她它]的|принадлежност/i,'Принадлежность','Владелец обычно стоит перед 的, предмет после неё.','我的书 (wǒ de shū) — моя книга.'],
        [/счётн|[一两三四五六七八九十几][个张本只杯]/i,'Счётное слово','Между числом и существительным часто стоит отдельное слово. Его выбор зависит от предмета.','一本书 — одна книга, 两张票 — два билета.'],
        [/在[家学公银]|местонахождени|在哪/,'Место','Чтобы сказать, где кто-то находится, поставь 在 перед названием места.','我在学校 (wǒ zài xuéxiào) — я в школе.'],
        [/如果|只要|只有|услови/i,'Достаточное и необходимое условие','只要…就 означает «достаточно, чтобы…». 只有…才 означает «только если…».','只要报名就能参加 — достаточно записаться. 只有报名才能参加 — участвовать можно только после записи.']
      ]
    };
    return (notes[language]||[]).filter(([pattern])=>pattern.test(text)).slice(0,3)
      .map(([,title,body,example])=>({title,body,example}));
  }
  function getLessonGrammarGlossary(sample) {
    const source = [sample?.grammar, sample?.theory, sample?.title].filter(Boolean).join(' ');
    const entries = [
      {title:'Глагол',match:/\bглагол\b|\bverb\b|глагол/,body:'Глагол — слово, которое обозначает действие или состояние: читать, работать, быть. В английском: read, work, be.',example:'I read. — Я читаю.'},
      {title:'Правильные глаголы',match:/правильн\w* глагол\w*|regular verbs?/i,body:'Правильные глаголы образуют прошедшее время по общему правилу: к основной форме обычно добавляется -ed. Например, work → worked. Написание иногда меняется по орфографическим правилам.',example:'I work every day. → I worked yesterday.'},
      {title:'Неправильные глаголы',match:/неправильн\w* глагол\w*|irregular verbs?/i,body:'Неправильные глаголы не образуют прошедшую форму простым добавлением -ed. Их формы нужно запоминать и повторять: go → went → gone, see → saw → seen.',example:'I go to school. → I went to school yesterday.'},
      {title:'Существительное',match:/существительн\w*|\bnoun\b/i,body:'Существительное — слово, которое называет человека, предмет, место или явление: student (студент), book (книга), city (город).',example:'The student has a book. — У студента есть книга.'},
      {title:'Прилагательное',match:/прилагательн\w*|\badjective\b/i,body:'Прилагательное — слово, которое описывает предмет или человека и отвечает на вопрос «какой?». Например: big — большой, kind — добрый, interesting — интересный.',example:'She has a beautiful bag. — У неё красивая сумка.'},
      {title:'Местоимение',match:/местоимен\w*|\bpronouns?\b/i,body:'Местоимение заменяет имя или предмет, чтобы не повторять его каждый раз: I — я, you — ты/вы, he — он, she — она, it — оно, we — мы, they — они.',example:'Anna is a student. She is kind. — Анна студентка. Она добрая.'},
      {title:'Артикль a / an / the',match:/артикл\w*|\barticles?\b|\ba\s*\/\s*an\b/i,body:'Артикль — короткое слово перед существительным. A/an обычно говорят об одном предмете, который упоминается впервые; the — о конкретном, уже известном собеседникам предмете. A ставится перед согласным звуком, an — перед гласным.',example:'I see a dog. The dog is black. — Я вижу собаку. Эта собака чёрная.'},
      {title:'Предлог',match:/предлог\w*|\bprepositions?\b/i,body:'Предлог показывает связь между словами: место, время или направление. Например: in — в, on — на, under — под, at — у/в определённой точке.',example:'The book is on the table. — Книга на столе.'},
      {title:'Наречие',match:/наречи\w*|\badverbs?\b/i,body:'Наречие уточняет, как, когда, где или насколько происходит действие: slowly — медленно, often — часто, today — сегодня, very — очень.',example:'She speaks slowly. — Она говорит медленно.'},
      {title:'Подлежащее и сказуемое',match:/подлежащ\w*|сказуем\w*|subject and predicate/i,body:'Подлежащее — тот, о ком или о чём говорится. Сказуемое сообщает, что он делает или каков он. В простом английском предложении обычно сначала стоит подлежащее, затем сказуемое.',example:'Tom (подлежащее) works (сказуемое). — Том работает.'},
      {title:'Инфинитив',match:/инфинитив\w*|\binfinitive\b|начальн\w* форм\w* глагол/i,body:'Инфинитив — начальная форма глагола, которая называет действие без указания, кто и когда его выполняет. В английском часто используется с частицей to: to read — читать.',example:'I want to learn. — Я хочу учиться.'},
      {title:'Present Simple',match:/present simple/i,body:'Present Simple — настоящее простое время. Оно используется для привычек, расписания и фактов. В утверждении с he/she/it к большинству глаголов добавляется -s или -es. В вопросах и отрицаниях обычно нужны do/does.',example:'I play every day. She plays every day. — Я играю каждый день. Она играет каждый день.'},
      {title:'Past Simple',match:/past simple/i,body:'Past Simple — простое прошедшее время. Оно описывает действие, которое произошло и завершилось в прошлом. У правильных глаголов обычно появляется -ed, у неправильных используется особая форма.',example:'We watched a film yesterday. — Мы посмотрели фильм вчера.'},
      {title:'To be: am / is / are',match:/verb to be|\bto be\b|\bam\s*\/\s*is\s*\/\s*are\b/i,body:'To be означает «быть», «являться» или помогает описывать состояние. В настоящем времени: I am, he/she/it is, you/we/they are. В русском языке слово «есть» часто не произносится, но в английском форма be обычно нужна.',example:'I am tired. She is a teacher. They are at home.'},
      {title:'Единственное и множественное число',match:/множественн\w* числ\w*|единственн\w* числ\w*|plural|singular/i,body:'Единственное число — один предмет (a book). Множественное — несколько предметов. В английском у большинства существительных для множественного числа добавляется -s или -es.',example:'one book → two books; one box → two boxes.'},
      {title:'Вопросительные слова',match:/вопросительн\w* слов\w*|question words?|\bwhat\b.*\bwhere\b/i,body:'Вопросительные слова помогают уточнить информацию: what — что/какой, where — где/куда, when — когда, who — кто, why — почему, how — как.',example:'Where do you live? — Где ты живёшь?'}
    ];
    return entries.filter(entry => entry.match.test(source));
  }

  // Select exercises by the learning purpose of each stage instead of rotating
  // through the same mixed pool. Due mistakes remain a priority in practice/challenge.
  const stageExerciseSelectionCache = EDU.stageExerciseSelectionCache || (EDU.stageExerciseSelectionCache = new Map());

  function selectStageExercises(source, stageId, limit = 5, unitIndex = 0) {
    const selectionKey = String(arguments[4] || '');
    const consumeCached = arguments[5] === true;
    const fingerprint = item => String(item.type || '') + ':' + String(item.type === 'listening' ? item.audioText || item.id : item.prompt || item.id || '').normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
    const unique = new Map();
    (Array.isArray(source) ? source : []).filter(Boolean).forEach(item => {
      const key = fingerprint(item);
      if (!unique.has(key)) unique.set(key, item);
    });
    const items = Array.from(unique.values());
    const owner=typeof window!=='undefined'&&window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
    const historyKey = selectionKey ? (owner?'study.user:'+owner+':':'')+'edu_exercise_history_v2:' + selectionKey.replace(/_stage_[^_]+$/, '') : '';
    let history = [];
    try { if (historyKey) { const saved = JSON.parse(localStorage.getItem(historyKey) || '[]'); if (Array.isArray(saved)) history = saved; } } catch (_) {}
    const remember = result => {
      if (!historyKey) return;
      const keys = result.map(fingerprint);
      try { localStorage.setItem(historyKey, JSON.stringify(history.filter(key => !keys.includes(key)).concat(keys).slice(-Math.max(5, items.length)))); } catch (_) {}
    };
    if (selectionKey && stageExerciseSelectionCache.has(selectionKey)) {
      const cached = stageExerciseSelectionCache.get(selectionKey).slice();
      if (consumeCached) { stageExerciseSelectionCache.delete(selectionKey); remember(cached); }
      return cached;
    }
    // Mastery stages intentionally train different interaction types.
    if (items.some(item=>Array.isArray(item.masteryStages))) {
      const eligible=items.filter(item=>item.masteryStages?.includes(stageId));
      const keyOf=fingerprint, conceptOf=item=>String(item.id||'').replace(/_(write|order|listen|recognize|choose|fill)_(\d+)$/,'_concept_$2');
      const due = new Set((EDU.lessonEngine?.getReviewQueue?.(500) || []).map(x=>String(x.id)));
      const score = item => due.has(item.id) ? -2 : history.indexOf(keyOf(item));
      const ordered = eligible.map(item=>({item,r:Math.random()}))
        .sort((a,b)=>score(a.item)-score(b.item)||a.r-b.r).map(x=>x.item);
      const selected=[], seen=new Set(), concepts=new Set();
      const take = (item,allowRepeat=false) => {
        if (!item || selected.length>=limit || seen.has(item.id) || (!allowRepeat && concepts.has(conceptOf(item)))) return;
        selected.push(item);
        seen.add(item.id);
        concepts.add(conceptOf(item));
      };
      const choose = test => take(ordered.find(e=>test(e) && !seen.has(e.id) && !concepts.has(conceptOf(e))));
      const groups = stageId==='learn'
        ? [e=>e.type==='matching', e=>e.type==='choice', e=>e.type==='word_order', e=>e.type==='listening']
        : stageId==='practice'
          ? [e=>e.type==='word_order', e=>e.transfer && e.type==='fill', e=>e.type==='translate',
             e=>e.type==='listening', e=>e.type==='choice'&&!selected.some(x=>x.type==='listening')]
          : [e=>e.transfer, e=>e.skill==='reading'&&!selected.some(x=>x.skill==='reading'),
             e=>e.type==='speaking', e=>e.type==='listening'&&!selected.some(x=>x.type==='listening'),
             e=>e.type==='translate', e=>e.type==='fill' && !selected.some(x=>x.type==='fill')];
      groups.forEach(choose);
      for (const item of ordered) take(item);
      for (const item of ordered) take(item,true);
      if(selectionKey&&!consumeCached)stageExerciseSelectionCache.set(selectionKey,selected.slice());
      if(consumeCached)remember(selected);
      return selected;
    }
    const typeOf = item => String(item.type || '').toLowerCase();
    const skillOf = item => String(item.skill || '').toLowerCase();
    const isChallenge = item => {
      const type = typeOf(item), skill = skillOf(item);
      return ['listening','speaking','reading','writing','comprehension'].includes(type)
        || ['listening','speaking','reading','writing'].includes(skill);
    };
    const isVocabulary = item => ['vocabulary','matching'].includes(typeOf(item))
      || skillOf(item) === 'vocabulary';
    const isGuided = item => ['translate','word_order','fill'].includes(typeOf(item))
      || ['grammar','language-use','writing'].includes(skillOf(item));
    const isFoundation = item => isVocabulary(item)
      || ['choice','fill'].includes(typeOf(item))
      || skillOf(item) === 'grammar';
    const shuffle = list => {
      const result = list.slice();
      for (let index = result.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
      }
      return result;
    };
    const freshItems = items.filter(item => !history.includes(fingerprint(item)));
    const pool = freshItems.length >= limit ? freshItems : items;
    const priority = stageId === 'learn'
      ? [pool.filter(item => isVocabulary(item)), pool.filter(item => isFoundation(item) && !isChallenge(item)), pool.filter(item => isGuided(item) && !isChallenge(item)), pool.filter(item => isChallenge(item))]
      : stageId === 'practice'
        ? [pool.filter(item => isGuided(item) && !isChallenge(item)), pool.filter(item => isFoundation(item) && !isVocabulary(item) && !isChallenge(item)), pool.filter(item => isVocabulary(item)), pool.filter(item => isChallenge(item))]
        : stageId === 'challenge'
          ? [pool.filter(item => isChallenge(item)), pool.filter(item => isGuided(item) && !isChallenge(item)), pool.filter(item => isFoundation(item)), pool.filter(item => isVocabulary(item))]
          : [];
    const selected = [];
    const seen = new Set();
    const typeCounts = new Map();
    const keyOf = fingerprint;
    const freshness = exercise => history.indexOf(keyOf(exercise));
    const ordered = list => shuffle(list).sort((a,b) => freshness(a) - freshness(b));
    const take = exercise => {
      const key = keyOf(exercise);
      if (selected.length >= limit || seen.has(key)) return false;
      selected.push(exercise);
      seen.add(key);
      const type = typeOf(exercise);
      typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
      return true;
    };
    // Revisit due mistakes only in practice and challenge, retaining room for new material.
    if (stageId === 'practice' || stageId === 'challenge') {
      const due = EDU.lessonEngine?.getReviewQueue?.(500) || [];
      const dueIds = new Set(due.map(item => String(item.id)));
      items.filter(item => item.id && dueIds.has(String(item.id))).slice(0, Math.min(2, limit)).forEach(take);
    }
    // A check needs production as well as recognition, even on a retake with a short fresh pool.
    if(stageId==='challenge'||stageId==='practice'){
      const produce=e=>['fill','translate'].includes(e.type);
      if(!selected.some(produce))ordered(items.filter(produce)).slice(0,1).forEach(take);
      if(stageId==='challenge'&&!selected.some(e=>e.type==='listening'))
        ordered(items.filter(e=>e.type==='listening')).slice(0,1).forEach(take);
    }
    if (freshItems.length < limit) ordered(freshItems).forEach(take);
    // First draw from each pedagogical priority group, preferring a new interaction type.
    priority.forEach(group => {
      const candidates = ordered(group).filter(exercise => !seen.has(keyOf(exercise)));
      const diverse = candidates.find(exercise => (typeCounts.get(typeOf(exercise)) || 0) === 0);
      if (diverse) take(diverse);
      else if (candidates.length) take(candidates[0]);
    });
    // Fill the remaining places from the whole lesson bank, not a fixed rotation.
    const remaining = ordered(pool.filter(exercise => !seen.has(keyOf(exercise))));
    remaining.forEach(exercise => {
      if (selected.length < limit && (typeCounts.get(typeOf(exercise)) || 0) < 2) take(exercise);
    });
    if (selected.length < limit) remaining.forEach(take);
    // Shuffle the final set too: the same exercise types should not always appear in the same order.
    const result = shuffle(selected).slice(0, limit);
    if (selectionKey && !consumeCached) stageExerciseSelectionCache.set(selectionKey, result.slice());
    if (consumeCached) remember(result);
    return result;
  }
  // Export for the course renderer, which is declared in a separate IIFE.
  EDU.selectStageExercises = selectStageExercises;

  function openEngineStage(stage) {
    if (!stage || stage.level == null) return;

    const courseKey = String(stage.level).toUpperCase();
    const composite = courseKey.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    const language = composite ? composite[1].toLowerCase() : 'en';
    const courseLevel = composite ? (composite[2].startsWith('HSK') ? 'HSK ' + composite[2].slice(3) : composite[2]) : courseKey;
    const serverAuthoritative = true;
    EDU.quality?.setContext?.(language.toUpperCase() + '_' + courseLevel.replace(/\s+/g, ''));
    if (!EDU.authoredCurriculum?.hasCourse?.(language, courseLevel)) {
      const root = document.getElementById('eduEngineCourseMap');
      if (root) {
        const note = document.createElement('div');
        note.className = 'notice';
        note.textContent = 'Материалы этого уровня ещё готовятся. Сейчас можно пройти доступный авторский курс A1.';
        root.prepend(note);
      }
      return;
    }
    const authoredLesson = EDU.authoredCurriculum.getLesson(language, courseLevel, stage.unitIndex);
    const sample = authoredLesson;
    if (!sample || !Array.isArray(sample.exercises) || !sample.exercises.length) {
      const root = document.getElementById('eduEngineCourseMap');
      if (root) {
        const note = document.createElement('div');
        note.className = 'notice';
        note.textContent = 'Полноценные материалы этого уровня ещё готовятся. Сейчас доступны авторские уроки английского A1.';
        root.prepend(note);
      }
      return;
    }

    EDU.study?.setActive(language,courseLevel);
    const stages = ['learn', 'practice', 'challenge'];
    const stageIndex = stages.indexOf(stage.stageId);
    if (stageIndex < 0) return;

    // Each stage has a distinct pedagogical focus; practice/challenge revisit due mistakes.
    const mastery = sample.masteryVersion===2;
    const selectionKey = courseKey + (mastery?'@V2':'') + '_unit_' + stage.unitIndex + '_stage_' + stage.stageId;
    const stageSelection = selectStageExercises(sample.exercises, stage.stageId, mastery?6:5, stage.unitIndex, selectionKey, true);
    // Stable IDs must refer to the authored exercise, not its random position in this attempt.
    // This keeps spaced repetition accurate when a different random subset is selected next time.
    const exercises = stageSelection.map(exercise => ({
      ...exercise,
      id: exercise.id || sample.id + '_unit' + stage.unitIndex + '_exercise' + (sample.exercises.indexOf(exercise) + 1)
    }));
    const lesson = {
      ...sample,
      guidedOrder: true,
      courseKey: EDU.masteryCourseKey?.(language + ':' + courseLevel) || language + ':' + courseLevel,
      unitIndex: stage.unitIndex,
      serverAuthoritative,
      deferXP: !serverAuthoritative,
      id: sample.id + '_unit' + stage.unitIndex + '_' + stage.stageId,
      title: sample.title,
      exercises
    };
    const page = document.getElementById('languageLesson');
    const container = document.getElementById('languageLessonContent');
    if (!page || !container) return;
    const escapeLessonText = value => String(value || '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
    const vocabularyHTML = stage.stageId === 'learn' && Array.isArray(sample.vocab)
      ? '<ul>' + sample.vocab.map(item => '<li>' + escapeLessonText(item) + '</li>').join('') + '</ul>'
      : '';
    container.classList.add('edu-mastery-lesson');
    const speechLocale = ({en:'en-US',de:'de-DE',es:'es-ES',fr:'fr-FR',zh:'zh-CN'})[language] || 'en-US';
    const renderExample = example => {
      const phrase = String(example).split(/\s*—\s*/)[0].replace(/^[AB]:\s*/,'').trim();
      const spoken = language==='zh' ? phrase.replace(/\s*\([^)]*\)/g,'') :
        language==='en' && courseLevel==='A0' && stage.unitIndex<4 ? 'Letter '+phrase : phrase;
      const text = '<span>'+escapeLessonText(example)+'</span>';
      const audio = spoken && !/[А-Яа-яЁё]|___|→/.test(spoken) ?
        '<button class="edu-sample" type="button" aria-label="Прослушать пример '+escapeLessonText(spoken)+'" data-sample="'+escapeLessonText(spoken)+'">▶</button>' : '';
      return '<li>'+text+audio+'</li>';
    };
    const guide = sample.lessonGuide;
    const lessonGuideHTML = guide
      ? '<details class="card lesson-body edu-textbook edu-lesson-fold"'+(stage.stageId==='learn'?' open':'')+'><summary>Разбор и примеры</summary><div class="edu-lesson-fold-content">' +
        guide.sections.map((section, index) => '<div class="edu-textbook-section"><h4>' + (index + 1) + '. ' + escapeLessonText(section.title) + '</h4><p>' + escapeLessonText(section.body) + '</p>' +
          (section.formula ? '<div class="edu-textbook-formula"><b>Схема:</b> ' + escapeLessonText(section.formula) + '</div>' : '') +
          (Array.isArray(section.examples) ? '<ul class="edu-textbook-examples">' + section.examples.map(renderExample).join('') + '</ul>' : '') +
        '</div>').join('') +
        (Array.isArray(guide.mistakes) ? '<div class="edu-textbook-mistakes"><b>Частые ошибки и как их избежать</b><ul>' + guide.mistakes.map(item => '<li>' + escapeLessonText(item) + '</li>').join('') + '</ul></div>' : '') +
        '</div></details>'
      : '';
    const glossaryEntries = getCourseGlossary(language,sample);
    const glossaryHTML = glossaryEntries.length
      ? '<details class="card lesson-body edu-grammar-glossary edu-lesson-fold"><summary>Разберём правила простыми словами</summary><div class="edu-lesson-fold-content"><p>Если ты впервые видишь эти термины — всё нормально. Вот что они означают и как работают:</p>' +
        glossaryEntries.map(entry => '<div class="edu-grammar-note"><strong>' + escapeLessonText(entry.title) + '</strong><p>' + escapeLessonText(entry.body) + '</p><p class="edu-grammar-example"><b>Пример:</b> ' + escapeLessonText(entry.example) + '</p></div>').join('') +
        '</div></details>'
      : '';
    const dialogueHTML = sample.dialogue
      ? '<details class="card lesson-body edu-lesson-fold"><summary>Живой диалог</summary><div class="edu-lesson-fold-content"><p style="white-space:pre-line">' + escapeLessonText(sample.dialogue) + '</p></div></details>'
      : '';
    const readingHTML = sample.reading && stage.stageId === 'challenge'
      ? '<section class="edu-reading-task"><h3>Чтение с проверкой понимания</h3><p class="edu-reading-passage">' + escapeLessonText(sample.reading) + '</p>' +
        (sample.translation ? '<details><summary>Посмотреть перевод после попытки</summary><p>'+escapeLessonText(sample.translation)+'</p></details>' : '')+
        '<p><b>Задание:</b> перескажи прочитанное на изучаемом языке в 1–3 предложениях. Назови минимум два факта из текста и не копируй его целиком.</p><textarea data-reading-response placeholder="Напиши краткий пересказ своими словами…"></textarea><div class="edu-reading-tools"><button type="button" class="edu-reading-review" data-reading-review>Проверить понимание с ИИ</button></div><div data-reading-feedback aria-live="polite"></div></section>'
      : '';
    const phase = sample.learningStructure.sequence[stageIndex];
    const structureHTML = '<div class="edu-mastery-phase" aria-label="Этап урока">'+
      ['Разбор','Тренировка','Проверка'].map((name,i)=>'<span'+(i===stageIndex?' class="active" aria-current="step"':'')+'>'+
        (i+1)+'. '+name+'</span>').join('')+'</div>'+
      '<div class="edu-goal"><b>Задача темы</b><p>'+escapeLessonText(sample.canDo)+'</p>'+
      '<small>'+escapeLessonText(phase.description)+' Чтобы пройти этап, ответь верно на '+Math.ceil(exercises.length*.7)+' из '+exercises.length+' вопросов.</small></div>';
    const writingTask = stage.stageId === 'challenge' ? sample.writingTask : null;
    const writingKey = eduAccountKey('edu_writing_drafts_v1');
    let savedWritingDraft = '';
    try {
      const drafts = JSON.parse(localStorage.getItem(writingKey) || '{}');
      savedWritingDraft = String(drafts[sample.id + '_writing'] || '');
    } catch (_) {}
    const letters = language==='en' && courseLevel==='A0' && stage.unitIndex<4;
    const countWriting = text => letters ? (text.match(/[A-Za-z]/g)||[]).length : EDU.answers.countText(text,language);
    const countLabel = letters ? 'букв' : language==='zh' ? 'иероглифов' : 'слов';
    const writingHTML = writingTask
      ? '<section class="edu-writing-task"><h3>Письменная практика</h3><p>' + escapeLessonText(writingTask.instruction) + '</p><p><b>Фокус:</b> ' + escapeLessonText(writingTask.focus) + '</p><p>Ориентир: ' + writingTask.targetWords + ' '+countLabel+'. Сначала напиши самостоятельно, затем получи разбор.</p><textarea data-writing-draft placeholder="Начни писать здесь…">' + escapeLessonText(savedWritingDraft) + '</textarea><div class="edu-writing-tools"><span data-writing-count>0 слов</span><button type="button" class="edu-writing-save" data-writing-save>Сохранить черновик</button><button type="button" class="edu-writing-review" data-writing-review>Проверить с ИИ</button></div><ul class="edu-writing-checklist">' + writingTask.checklist.map(item=>'<li>' + escapeLessonText(item) + '</li>').join('') + '</ul><details class="edu-writing-example"><summary>Свериться с материалом урока</summary><p>' + escapeLessonText(writingTask.modelAnswer) + '</p></details><div data-writing-feedback aria-live="polite"></div><p data-writing-status aria-live="polite"></p></section>'
      : '';
    const languageNames = {en:'АНГЛИЙСКИЙ',de:'НЕМЕЦКИЙ',es:'ИСПАНСКИЙ',fr:'ФРАНЦУЗСКИЙ',zh:'КИТАЙСКИЙ'};
    const independentHTML = writingTask
      ? '<details class="edu-extension edu-lesson-fold"><summary>Самостоятельная работа · без баллов</summary>'+
        '<p>После проверки попробуй выполнить задачу темы своими словами. Сверься с критериями. Разбор ИИ доступен по подписке.</p>'+
        readingHTML+writingHTML+'</details>' : '';
    container.innerHTML =
      '<button class="back" type="button" data-engine-back>← К учебному маршруту</button>' +
      '<div class="eyebrow">' + languageNames[language] + ' · ' + escapeLessonText(courseLevel) + ' · ТЕМА ' + (stage.unitIndex + 1) + '</div>' +
      '<h1>' + escapeLessonText(lesson.title) + '</h1>' +
      structureHTML +
      (lessonGuideHTML || '<details class="card lesson-body edu-lesson-fold"><summary>Объяснение темы</summary><div class="edu-lesson-fold-content"><p>' + escapeLessonText(sample.theory) + '</p></div></details>') + glossaryHTML + (vocabularyHTML ? '<details class="card lesson-body edu-lesson-fold"><summary>Новые слова</summary><div class="edu-lesson-fold-content">' + vocabularyHTML + '</div></details>' : '') + dialogueHTML +
      '<div data-warmup></div><div id="eduEngineStageExercise"></div>' + independentHTML;
    container.querySelector('[data-engine-back]')?.addEventListener('click', () => {
      EDU.lessonEngine.stopSpeaking();
      renderEngineCourseMap(language, courseLevel);
      showPage('languageLevel');
    });
    container.querySelectorAll('[data-sample]').forEach(button=>{
      button.addEventListener('click',()=>{
        if (!EDU.lessonEngine.speak(button.dataset.sample, speechLocale)) {
          button.closest('li').querySelector('span').append(' · Озвучивание недоступно');
          button.disabled=true;
        }
      });
    });
    const writingInput = container.querySelector('[data-writing-draft]');
    const writingCount = container.querySelector('[data-writing-count]');
    const updateWritingCount = () => {
      if (!writingInput || !writingCount) return;
      const count = countWriting(writingInput.value);
      writingCount.textContent = countLabel + ' · ' + count + ' / ' + (writingTask?.targetWords || 0);
    };
    updateWritingCount();
    writingInput?.addEventListener('input', updateWritingCount);
    container.querySelector('[data-reading-review]')?.addEventListener('click', async event => {
      const button = event.currentTarget;
      const response = String(container.querySelector('[data-reading-response]')?.value || '').trim();
      const feedback = container.querySelector('[data-reading-feedback]');
      if (response.length>4000) {
        if (feedback) feedback.textContent = 'Сократи пересказ до 4 000 символов.';
        return;
      }
      if (!response || EDU.answers.countText(response,language) < 3) {
        if (feedback) feedback.textContent = 'Напиши хотя бы короткий пересказ, чтобы проверить понимание.';
        return;
      }
      if (typeof supabaseClient === 'undefined' || !supabaseClient?.functions?.invoke) {
        if (feedback) feedback.textContent = 'Проверка ИИ сейчас недоступна.';
        return;
      }
      if(!eduPremiumAccessActive){
        return EDU.membership.offer('languageLesson');
      }
      button.disabled = true;
      button.textContent = 'Проверяю…';
      if (feedback) feedback.textContent = 'Сверяю факты из твоего пересказа с текстом…';
      const languageNames = {en:'английском',de:'немецком',es:'испанском',fr:'французском',zh:'китайском'};
      const prompt = [
        'Проверь понимание прочитанного учеником EDU Academy.',
        'Язык: ' + (languageNames[language] || language) + '. Уровень: ' + courseLevel + '. Тема: ' + sample.title + '.',
        'Исходный текст:',
        String(sample.reading || ''),
        'Пересказ ученика:',
        response,
        'Отвечай по-русски. Оцени отдельно: точность понимания (0–100), насколько полно переданы факты, и качество языка для указанного уровня.',
        'Укажи, какие факты переданы верно, что пропущено или искажено. Исправь только реальные языковые ошибки, покажи естественный вариант пересказа и задай один вопрос по содержанию текста.',
        'Не требуй дословного перевода. Принимай корректные перефразирования и не выдумывай факты, которых нет в исходном тексте.'
      ].join('\n');
      try {
        const result = await supabaseClient.functions.invoke('ai-tutor', {
          body:{initData:window.Telegram?.WebApp?.initData || '',message:prompt,history:[],context:{language,level:courseLevel,lessonTitle:sample.title,mode:'reading_comprehension'}}
        });
        if (result?.error || !result?.data?.success) throw new Error(result?.data?.error || 'Не удалось проверить пересказ. Возможно, нужна активная подписка Premium.');
        if (feedback) {
          feedback.className = 'edu-reading-ai-feedback';
          feedback.textContent = String(result.data.reply || 'ИИ не вернул разбор.');
        }
      } catch (error) {
        if (feedback) feedback.textContent = error?.message || 'Не удалось проверить ответ. Попробуй позже.';
      } finally {
        button.disabled = false;
        button.textContent = 'Проверить понимание с ИИ';
      }
    });
    container.querySelector('[data-writing-save]')?.addEventListener('click', () => {
      try {
        const drafts = JSON.parse(localStorage.getItem(writingKey) || '{}');
        drafts[sample.id + '_writing'] = writingInput?.value || '';
        localStorage.setItem(writingKey, JSON.stringify(drafts));
        const status = container.querySelector('[data-writing-status]');
        if (status) status.textContent = 'Черновик сохранён на этом устройстве.';
      } catch (_) {
        const status = container.querySelector('[data-writing-status]');
        if (status) status.textContent = 'Не удалось сохранить черновик. Скопируй текст перед выходом.';
      }
    });
    container.querySelector('[data-writing-review]')?.addEventListener('click', async event => {
      const button = event.currentTarget;
      const draft = String(writingInput?.value || '').trim();
      const feedback = container.querySelector('[data-writing-feedback]');
      const status = container.querySelector('[data-writing-status]');
      const words = countWriting(draft);
      if (!draft || words < Math.min(5,writingTask.targetWords)) {
        if (status) status.textContent = 'Добавь деталей, чтобы получить содержательный разбор.';
        return;
      }
      if (draft.length > 5000) {
        if (status) status.textContent = 'Сократи текст до 5 000 символов и отправь ещё раз.';
        return;
      }
      if (typeof supabaseClient === 'undefined' || !supabaseClient?.functions?.invoke) {
        if (status) status.textContent = 'Проверка ИИ сейчас недоступна.';
        return;
      }
      if(!eduPremiumAccessActive){
        return EDU.membership.offer('languageLesson');
      }
      button.disabled = true;
      button.textContent = 'Проверяю…';
      if (status) status.textContent = 'Проверяю грамматику, лексику и естественность текста…';
      if (feedback) feedback.textContent = '';
      const languageNames = {en:'английском',de:'немецком',es:'испанском',fr:'французском',zh:'китайском'};
      const prompt = [
        'Проведи подробную, но понятную проверку письменной работы ученика EDU Academy.',
        'Язык: ' + (languageNames[language] || language) + '. Уровень: ' + courseLevel + '. Тема урока: ' + sample.title + '.',
        'Цель и грамматический фокус: ' + String(writingTask.focus || sample.grammar || 'материал урока') + '.',
        'Задание: ' + String(writingTask.instruction || ''),
        ...(sample.reading && ['C1','C2'].includes(courseLevel) ? ['Исходный текст для анализа:',sample.reading] : []),
        'Текст ученика:',
        draft,
        'Отвечай по-русски, сохрани исходный смысл. Структура ответа:',
        '1. Итоговая оценка 0–100 и краткое объяснение.',
        '2. Исправь два самых важных фрагмента и объясни выбор.',
        '3. Проверь выполнение задания и логику текста. Если ошибок нет, предложи более естественный вариант.',
        '4. Что уже хорошо получилось (конкретно, без пустой похвалы).',
        '5. Одно короткое упражнение на самую важную повторяющуюся ошибку.',
        'Не считай допустимые разговорные варианты ошибками. Не выдумывай ошибки и не завышай оценку. Если уровень текста выше или ниже указанного, скажи об этом.'
      ].join('\n');
      try {
        const result = await supabaseClient.functions.invoke('ai-tutor', {
          body: {
            initData:window.Telegram?.WebApp?.initData || '',
            message:prompt,
            history:[],
            context:{language,level:courseLevel,lessonTitle:sample.title,mode:'writing_review'}
          }
        });
        if (result?.error || !result?.data?.success) {
          throw new Error(result?.data?.error || 'Не удалось проверить текст. Возможно, нужна активная подписка Premium.');
        }
        if (feedback) {
          feedback.className = 'edu-writing-ai-feedback';
          feedback.textContent = String(result.data.reply || 'ИИ не вернул разбор.');
        }
        if (status) status.textContent = 'Проверка завершена. Исправления и упражнение выше.';
      } catch (error) {
        if (status) status.textContent = error?.message || 'Не удалось проверить текст. Попробуй позже.';
      } finally {
        button.disabled = false;
        button.textContent = 'Проверить с ИИ';
      }
    });
    const exerciseContainer = document.getElementById('eduEngineStageExercise');
    if (stage.stageId==='learn') {
      const jump=document.createElement('button');
      jump.type='button';
      jump.className='study-jump';
      jump.textContent='К заданиям ↓';
      jump.onclick=()=>exerciseContainer.scrollIntoView({block:'start'});
      container.querySelector('.edu-goal')?.append(jump);
    }
    showPage('languageLesson');
    const key = 'edu_lesson_checkpoint_v2:' + [lesson.courseKey, sample.id, stage.stageId].join(':');
    const checkpointKey = EDU.practiceSync?.scoped(key)||key;
    let resumeAnswers = [], submissionId=globalThis.crypto?.randomUUID?.();
    try {
      const checkpoint = JSON.parse(localStorage.getItem(checkpointKey) || 'null');
      // Preserve existing answers and add the sixth item to a five-question checkpoint.
      if (sample.previousStageSize && checkpoint?.total===sample.previousStageSize &&
          Array.isArray(checkpoint.exerciseIds) && checkpoint.exerciseIds.length===checkpoint.total) {
        const extra=exercises.find(e=>!checkpoint.exerciseIds.includes(e.id));
        if(extra){checkpoint.exerciseIds.push(extra.id);checkpoint.total++;}
      }
      if (checkpoint && Array.isArray(checkpoint.answers) && Array.isArray(checkpoint.exerciseIds) && checkpoint.total===exercises.length && checkpoint.exerciseIds.length===exercises.length && new Set(checkpoint.exerciseIds).size===exercises.length) {
        const byId=new Map(sample.exercises.map(e=>[String(e.id),e]));
        const restored=checkpoint.exerciseIds.map(id=>byId.get(String(id)));
        if(restored.every(e=>e&&(!mastery||e.masteryStages?.includes(stage.stageId)))) {
          lesson.exercises=restored;
          if(checkpoint.submissionId)submissionId=checkpoint.submissionId;
          else localStorage.setItem(checkpointKey,JSON.stringify({...checkpoint,submissionId}));
          resumeAnswers=checkpoint.answers.slice(0,exercises.length);
        }
      }
    } catch (_) {}
    lesson.resumeAnswers = resumeAnswers;
    const currentLesson={unit:stage.unitIndex+1,stage:stage.stageId,answered:resumeAnswers.length,total:exercises.length};
    EDU.openLesson={language,level:courseLevel,lesson:currentLesson};
    EDU.tutor?.rememberLesson(EDU.openLesson);

    const session = EDU.lessonEngine.createSession(lesson);

    // Only completed topics in this course are eligible. No checkpoint, XP or graded answers are touched.
    if (!resumeAnswers.length && stage.stageId==='learn' && stage.unitIndex>0) {
      const completed = EDU.learningProgress.getFullCourseOverview(stage.level).units
        .filter(u=>u.completed && u.unitIndex<stage.unitIndex);
      const pool = completed.flatMap(u=>EDU.authoredCurriculum.getLesson(language,courseLevel,u.unitIndex).exercises);
      const byId = new Map(pool.map(e=>[e.id,e]));
      const due = EDU.lessonEngine.getReviewQueue(500).map(q=>byId.get(q.id)).filter(Boolean);
      const recall = pool.filter(e=>['translate','fill'].includes(e.type));
      const prior = due[0] || recall[Math.floor(Math.random()*recall.length)];
      if (prior) {
        const warmup = container.querySelector('[data-warmup]');
        warmup.innerHTML = '<button type="button" class="edu-stage-button" data-recall>'+
          (due.length ? 'Вспомнить прошлую ошибку' : 'Разминка по прошлой теме')+' · без баллов</button>';
        warmup.querySelector('[data-recall]').onclick=()=>{
          const review = EDU.lessonEngine.createSession({title:'Разминка',courseKey:lesson.courseKey,
            exercises:[prior],deferXP:true});
          EDU.courseUI.renderExercise(review.current(),review,warmup,{
            language:speechLocale,
            onPracticeEnd:summary=>{
              warmup.innerHTML='<p class="edu-note">'+(summary.passed?'Вспомнил верно. Переходи к новой теме.':
                'Вернёмся к заданию позже. Сейчас переходи к новой теме.')+'</p>';
            }
          });
        };
      }
    }
    // The last answer starts the submission. Rendering results and navigation share the same receipt.
    let sending=null, receipt=null, saveError='', completedLevel=false;
    const current=()=>exerciseContainer.isConnected&&document.getElementById('languageLesson')?.classList.contains('active');
    function status(){
      const node=exerciseContainer.querySelector('[data-receipt]');
      if(!node)return;
      node.textContent=receipt?(receipt.passed?'Зачёт сохранён ✓':'Попытка сохранена'):(saveError||'Сохраняем результат…');
      const retry=exerciseContainer.querySelector('[data-save-again]');
      retry.hidden=!saveError;
      retry.onclick=()=>saveAttempt(session.summary());
      if(receipt&&current()&&!exerciseContainer.querySelector('[data-rate]')){
        EDU.motion?.celebrate(exerciseContainer,receipt,stage,completedLevel);
        EDU.lumi?.result(exerciseContainer,lesson.courseKey+':unit-'+(stage.unitIndex+1)+':'+stage.stageId,
          stage.level,completedLevel);
      }
    }
    async function commit(result){
      const serverResult=await syncLearningStage(stage,result,submissionId);
      if(!serverResult.success)throw Error(serverResult.error||'Не удалось сохранить результат.');
      if((EDU.practiceSync?.scoped(key)||key)!==checkpointKey)return;
      const local=JSON.parse(localStorage.getItem(checkpointKey)||'null');
      if(!local||local.submissionId===submissionId){
        localStorage.removeItem(checkpointKey);
        if(EDU.openLesson?.lesson===currentLesson)EDU.tutor?.rememberLesson(null);
      }
      receipt=serverResult;
      if(serverResult.passed && result.passed){
        const finished=()=>EDU.learningProgress.getFullCourseOverview(stage.level)?.units.every(u=>u.completed);
        const possible=stage.stageId==='challenge'&&!serverResult.replayed&&!finished();
        const saved=EDU.learningProgress.completeStage(stage.level,stage.unitIndex,stage.stageId,serverResult.score);
        completedLevel=possible&&saved.success&&finished();
        if(saved.success&&!serverResult.replayed){
          applyServerLearningStats({profile:{xp:serverResult.total_xp,current_streak:serverResult.current_streak},
            completed_stages:serverResult.completed_stages});
          trackLesson('engine_'+(mastery?'EN_'+courseLevel+'@V2':stage.level)+'_unit'+stage.unitIndex+'_'+stage.stageId,
            serverResult.score,{gained:serverResult.xp_awarded});
        }
        await syncLearningState();
        if(document.getElementById('home')?.classList.contains('active'))EDU.study?.home();
      }
    }
    function saveAttempt(result){
      if(receipt){status();return Promise.resolve(receipt);}
      if(sending)return sending;
      saveError='';status();
      sending=commit(result).catch(error=>{
        saveError=error?.message||'Проверь подключение и повтори сохранение.';
      }).finally(()=>{sending=null;status();});
      return sending;
    }
    const finishStage = async (result,openSituation=false) => {
      await saveAttempt(result);
      if(!receipt||!current())return;
      if(!receipt.passed){openEngineStage(stage);return;}
      if(openSituation&&stage.stageId==='challenge'&&EDU.study?.openSituation(language,courseLevel,stage.unitIndex))return;
      renderEngineCourseMap(language,courseLevel);
      showPage('languageLevel');
    };
    if(stage.stageId==='challenge'){
      const note=document.createElement('p');
      note.className='edu-note';
      note.textContent='Проверка без подсказок · для зачёта нужно '+Math.ceil(exercises.length*.7)+' из '+exercises.length+'.';
      exerciseContainer.before(note);
    }
    const exerciseOptions = {
      language: speechLocale,
      assessment:stage.stageId==='challenge',
      autoSave:saveAttempt,
      offerSituation: stage.stageId==='challenge' && !!EDU.situations?.pair(sample.id),
      lives:!!EDU.lives,
      stageExercises:lesson.exercises,
      onProgress: checkpoint => {
        currentLesson.answered=checkpoint.completed;
        EDU.tutor?.rememberLesson({language,level:courseLevel,lesson:currentLesson});
        try {
          localStorage.setItem(checkpointKey, JSON.stringify({...checkpoint,submissionId}));
        } catch (_) {}
        if(checkpoint.completed===checkpoint.total)saveAttempt(session.summary());
      },
      onFinish: finishStage
    };
    if (resumeAnswers.length) requestAnimationFrame(()=>exerciseContainer.scrollIntoView({block:'start'}));
    if (session.finished) {
      EDU.courseUI.renderResult(exerciseContainer, session.summary(), exerciseOptions);
    } else {
      EDU.courseUI.renderExercise(session.current(), session, exerciseContainer, exerciseOptions);
      EDU.lives?.allow();
    }
  }

  function install() {
    // The course map must render independently from optional gamification.
    EDU.onOpenStage = openEngineStage;
    // Only the legacy progress bridge depends on gamification.
    if (!EDU.gamification || window.__eduLegacyBridgeInstalled) return;
    window.__eduLegacyBridgeInstalled = true;

    const legacyCompleted = readLegacyCompleted();
    EDU.gamification.importLegacyState(readLegacyXP(), legacyCompleted.length, legacyCompleted);

    if (typeof window.completeLesson === 'function') {
      const originalCompleteLesson = window.completeLesson;
      window.completeLesson = function () {
        const lesson = typeof currentLesson !== 'undefined' ? currentLesson : null;
        const valid = !!(lesson && typeof answerChecked !== 'undefined' &&
          answerChecked && typeof selectedAnswer !== 'undefined' &&
          Number(selectedAnswer) === Number(lesson.correct_index));
        const result = originalCompleteLesson.apply(this, arguments);
        if (valid && lesson) trackLesson('course_' + lesson.id, 100);
        return result;
      };
    }

    if (typeof window.finishLanguageLesson === 'function') {
      const originalFinishLanguageLesson = window.finishLanguageLesson;
      window.finishLanguageLesson = function () {
        const language = typeof currentLanguage !== 'undefined' ? currentLanguage : '';
        const level = typeof currentLanguageLevel !== 'undefined' ? currentLanguageLevel : '';
        const key = 'edu_lang_done_' + language + '_' + level;
        const wasDone = localStorage.getItem(key) === '1';
        const valid = typeof langAnswerChecked !== 'undefined' &&
          langAnswerChecked && typeof langAnswer !== 'undefined' &&
          typeof starterLessons !== 'undefined' && starterLessons[language] &&
          Number(langAnswer) === Number(starterLessons[language].correct);
        const result = originalFinishLanguageLesson.apply(this, arguments);
        if (valid && !wasDone) trackLesson('language_' + language + '_' + level + '_lesson1', 100);
        return result;
      };
    }

    syncLegacyDisplay();
    if (EDU.quests && EDU.quests.refresh) EDU.quests.refresh();
    renderProgressHub();
    renderHomeActivity();
    syncLearningState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();


/* EDU ACADEMY — lightweight spaced vocabulary review */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const KEY = 'edu_review_cards_v1';
  const DAY = 86400000;
  const read = () => {
    try {
      const cards = JSON.parse(localStorage.getItem((typeof eduAccountKey==="function"?eduAccountKey(KEY):KEY)) || '[]');
      if (!Array.isArray(cards)) return [];
      // Remove legacy cards that were bulk-seeded for every lesson word.
      // The new queue contains only cards created from actual mistakes.
      const filtered = cards.filter(card => !/^[a-z]{2}-[a-z0-9-]+-u\d+-\d+$/.test(String(card?.id || '')));
      if (filtered.length !== cards.length) localStorage.setItem((typeof eduAccountKey==="function"?eduAccountKey(KEY):KEY), JSON.stringify(filtered));
      return filtered;
    } catch (_) { return []; }
  };
  const write = cards => localStorage.setItem((typeof eduAccountKey==="function"?eduAccountKey(KEY):KEY), JSON.stringify(cards));
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function parsePair(line) {
    const parts = String(line || '').split(/\s+[—–-]\s+/);
    if (parts.length < 2) return null;
    const english = parts.shift().trim();
    const russian = parts.join(' — ').trim();
    return english && russian ? { english, russian } : null;
  }

  function dueCards() {
    const now = Date.now();
    return read().filter(card => Number(card.dueAt) <= now).sort((a,b) => a.dueAt - b.dueAt);
  }
  function normalizeCourseKey(level) {
    const key=String(level).toUpperCase();
    if(key==='A1') return EDU.masteryCourseKey?.('en:A1')||'en:A1';
    const match=key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    if(!match) return String(level);
    const courseKey=match[1].toLowerCase()+':'+(match[2].startsWith('HSK')?'HSK '+match[2].slice(3):match[2]);
    return EDU.masteryCourseKey?.(courseKey)||courseKey;
  }
  function dueCount(level) {
    const queue=dueCards();
    if(!level)return queue.length;
    const courseKey=normalizeCourseKey(level);
    return queue.filter(card=>(card.courseKey||'en:A1')===courseKey).length;
  }
  function getStats() {
    const cards = read();
    return {
      totalWords: cards.length,
      learnedWords: cards.filter(card => Number(card.reps) > 0).length,
      dueWords: dueCards().length
    };
  }
  const normalizeAnswer = value => EDU.answers.normalize(value);
  function acceptedAnswers(value) {
    const alternatives = String(value || '').split(/\s*(?:;|\/|\|)\s*/);
    // Pinyin is a pronunciation aid. Typing just the Hanzi is a valid recall.
    return alternatives.flatMap(item=>[
      item, item.replace(/^([\p{Script=Han}]+)\s*\([^)]*\)$/u,'$1')
    ]).map(normalizeAnswer).filter(Boolean);
  }
  function open(container, level, onBack) {
    if (!container) return;
    const backToCaller = () => {
      if (typeof onBack === 'function') onBack();
      else EDU.courseUI.renderOverview(container, level);
    };
    const courseKey = normalizeCourseKey(level);
    const queue = dueCards().filter(card => (card.courseKey || 'en:A1') === courseKey);
    let index = 0;
    let checked = false;
    let correct = false;
    let typedAnswer = '';
    function draw() {
      const card = queue[index];
      if (!card) {
        const remaining = read().filter(item => (item.courseKey || 'en:A1') === courseKey && item.dueAt > Date.now()).length;
        container.innerHTML = '<section class="edu-review-screen"><button type="button" class="edu-review-back" data-review-back>← К маршруту</button><div class="edu-review-empty"><div class="edu-review-star">✦</div><h2>' + (queue.length ? 'Отличная работа!' : 'Пока нечего повторять') + '</h2><p>' + (queue.length ? 'Карточки на сегодня закончились. Следующий повтор появится по расписанию.' : 'Сюда попадают только слова, в которых ты ошибся при выполнении заданий. Продолжай практику — сложные слова появятся здесь.') + '</p><small>Карточек ожидают следующего повтора: ' + remaining + '</small></div></section>';
        container.querySelector('[data-review-back]')?.addEventListener('click', backToCaller);
        return;
      }
      const result = checked
        ? '<div class="edu-review-feedback ' + (correct ? 'is-correct' : 'is-wrong') + '"><b>' + (correct ? 'Верно!' : 'Пока неверно') + '</b><span>' + (correct ? 'Хороший ответ. Так держать.' : 'Правильный перевод: ' + escape(card.answer)) + '</span></div>'
        : '<label class="edu-review-input-label" for="edu-review-answer">Твой перевод</label><input id="edu-review-answer" class="edu-review-answer-input" data-review-input type="text" autocomplete="off" autocapitalize="sentences" placeholder="Введи перевод…"><button type="button" class="edu-review-check" data-review-check>Проверить</button>';
      const ratings = checked
        ? (correct
          ? '<div class="edu-review-ratings"><button data-grade="again"><b>Повторить</b><small>Если было сложно</small></button><button data-grade="good"><b>Знаю</b><small>По графику</small></button><button data-grade="easy"><b>Легко</b><small>Дольше</small></button></div>'
          : '<div class="edu-review-ratings"><button data-grade="again"><b>Повторить</b><small>Вернётся через 10 минут</small></button></div>')
        : '';
      container.innerHTML = '<section class="edu-review-screen"><button type="button" class="edu-review-back" data-review-back>← К маршруту</button><div class="edu-review-top"><span>ПОВТОРЕНИЕ СЛОВ</span><b>' + (index + 1) + ' / ' + queue.length + '</b></div><div class="edu-review-meter"><i style="width:' + (index / queue.length * 100) + '%"></i></div><article class="edu-review-card"><small>ПЕРЕВЕДИ НА ИЗУЧАЕМЫЙ ЯЗЫК</small><h2>' + escape(card.prompt) + '</h2></article><div class="edu-review-answer-area">' + result + '</div>' + ratings + '</section>';
      container.querySelector('[data-review-back]')?.addEventListener('click', backToCaller);
      const input = container.querySelector('[data-review-input]');
      if (input) {
        input.value = typedAnswer;
        input.addEventListener('input', () => { typedAnswer = input.value; });
        input.addEventListener('keydown', event => {
          if (event.key === 'Enter') checkAnswer();
        });
      }
      container.querySelector('[data-review-check]')?.addEventListener('click', checkAnswer);
      function checkAnswer() {
        const field = container.querySelector('[data-review-input]');
        typedAnswer = field ? field.value : typedAnswer;
        if (!normalizeAnswer(typedAnswer)) {
          if (field) {
            field.focus();
            field.setAttribute('aria-invalid', 'true');
          }
          return;
        }
        correct = acceptedAnswers(card.answer).some(answer => answer === normalizeAnswer(typedAnswer));
        checked = true;
        draw();
      }
      container.querySelectorAll('[data-grade]').forEach(button => button.addEventListener('click', () => {
        const cards = read();
        const saved = cards.find(item => item.id === card.id);
        if (saved) {
          const now = Date.now();
          if (button.dataset.grade === 'again') {
            saved.reps = 0; saved.interval = 10 / 1440; saved.lapses = (saved.lapses || 0) + 1;
            saved.ease = Math.max(1.3, (saved.ease || 2.5) - 0.2);
          } else {
            const easy = button.dataset.grade === 'easy';
            saved.interval = easy ? Math.max(3, (saved.interval || 1) * (saved.ease || 2.5) * 1.3) : (saved.reps === 0 ? 1 : saved.reps === 1 ? 3 : (saved.interval || 3) * (saved.ease || 2.5));
            if (easy) saved.ease = Math.min(3.2, (saved.ease || 2.5) + 0.15);
            saved.reps = (saved.reps || 0) + 1;
          }
          saved.dueAt = now + saved.interval * DAY;
          saved.lastReviewedAt = now;
          write(cards);
          if (EDU.achievements?.updateMetrics) {
            EDU.achievements.updateMetrics({ words: cards.filter(item => Number(item.reps) > 0).length });
          }
        }
        index++; checked = false; correct = false; typedAnswer = ''; draw();
      }));
    }
    if (!document.getElementById('edu-review-styles')) {
      const style = document.createElement('style');
      style.id = 'edu-review-styles';
      style.textContent = '.edu-review-entry{width:100%;display:flex;align-items:center;gap:12px;margin:12px 0 2px;padding:12px 14px;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:linear-gradient(135deg,rgba(169,154,255,.16),rgba(255,255,255,.035));color:inherit;text-align:left;box-shadow:0 5px 14px rgba(0,0,0,.1)}.edu-review-entry-icon{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:linear-gradient(145deg,#b7adff,#7168b4);color:#fff;font-size:23px;box-shadow:0 3px 0 #4d477e}.edu-review-entry span:nth-child(2){display:grid;gap:3px;flex:1}.edu-review-entry small{opacity:.65;font-size:11px}.edu-review-entry>b{min-width:28px;padding:5px 8px;border-radius:10px;background:rgba(255,255,255,.1);text-align:center}.edu-review-screen{padding:4px 0 20px}.edu-review-back{border:0;background:transparent;color:inherit;padding:8px 0;font:inherit;opacity:.75}.edu-review-top{display:flex;justify-content:space-between;margin:22px 2px 10px;font-size:11px;letter-spacing:.08em;opacity:.72}.edu-review-meter{height:6px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}.edu-review-meter i{display:block;height:100%;background:#a99aff;border-radius:9px}.edu-review-card{margin:18px 0 14px;min-height:180px;padding:24px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid rgba(255,255,255,.1);border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.025));box-shadow:0 12px 25px rgba(0,0,0,.16),inset 0 1px 0 rgba(255,255,255,.08)}.edu-review-card>small{font-size:10px;letter-spacing:.1em;opacity:.6}.edu-review-card h2{font-size:clamp(25px,6vw,34px);margin:18px 0}.edu-review-answer-area{display:grid;gap:10px}.edu-review-input-label{font-size:12px;color:var(--muted);font-weight:700}.edu-review-answer-input{width:100%;min-height:52px;padding:14px;border:1px solid #536a7b;border-radius:13px;background:#111b24;color:var(--text);font:inherit;font-size:17px;outline:none}.edu-review-answer-input:focus{border-color:#9abbd2;box-shadow:0 0 0 2px rgba(154,187,210,.15)}.edu-review-check{width:100%;padding:14px;border:0;border-radius:12px;background:#a9bdcb;color:#17212a;font-weight:800}.edu-review-feedback{display:grid;gap:6px;padding:14px;border-radius:12px;line-height:1.45}.edu-review-feedback.is-correct{background:rgba(91,167,128,.16);border:1px solid rgba(91,167,128,.35)}.edu-review-feedback.is-wrong{background:rgba(201,133,136,.13);border:1px solid rgba(201,133,136,.35)}.edu-review-feedback b{font-size:15px}.edu-review-feedback span{font-size:13px}.edu-review-ratings{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}.edu-review-ratings button{display:grid;gap:5px;padding:13px 5px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:rgba(255,255,255,.05);color:inherit}.edu-review-ratings button:first-child{border-color:rgba(220,140,100,.35)}.edu-review-ratings small{font-size:10px;opacity:.65}.edu-review-empty{padding:46px 18px;text-align:center;border-radius:22px;background:rgba(255,255,255,.04)}.edu-review-empty h2{margin:12px 0 8px}.edu-review-empty p,.edu-review-empty small{opacity:.7}.edu-review-star{font-size:38px;color:#c9c0ff}';
      document.head.appendChild(style);
    }
    draw();
  }
  function captureMistakes(exercise, response, context = {}) {
    if (!exercise || exercise.type !== 'matching' || !Array.isArray(exercise.pairs)) return 0;
    const submitted = response && typeof response === 'object' ? response : {};
    const cards = read();
    const now = Date.now();
    let added = 0;
    exercise.pairs.forEach(pair => {
      const left = String(pair.left || '').trim();
      const right = String(pair.right || '').trim();
      if (!left || !right || normalizeAnswer(submitted[left]) === normalizeAnswer(right)) return;
      const id = 'missed:' + String(exercise.id || 'matching') + ':' + normalizeAnswer(left).replace(/\s+/g,'-');
      const existing = cards.find(card => card.id === id);
      if (existing) {
        existing.dueAt = now;
        existing.interval = 0;
        existing.reps = 0;
        existing.lapses = (existing.lapses || 0) + 1;
      } else {
        cards.push({
          id,
          courseKey: context.courseKey || 'en:A1',
          unitIndex: Number(context.unitIndex) || 0,
          prompt: right,
          answer: left,
          dueAt: now,
          interval: 0,
          ease: 2.5,
          reps: 0,
          lapses: 1
        });
        added++;
      }
    });
    if (added || cards.some(card => String(card.id).startsWith('missed:' + String(exercise.id || 'matching') + ':'))) write(cards);
    return added;
  }
  EDU.reviewPractice = { captureMistakes, dueCount, getStats, open };
})();


/* EDU ACADEMY — browser-native listening practice */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function parseVocab(value) {
    const parts = String(value || '').split(/\s+[—–-]\s+/);
    if (parts.length < 2) return null;
    const english = parts.shift().trim();
    const russian = parts.join(' — ').trim();
    return english && russian ? { english, russian } : null;
  }
  function open(container, level) {
    if (!container || !EDU.authoredCurriculum?.getLesson) return;
    const key=String(level).toUpperCase();
    const match=key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    const language=match?match[1].toLowerCase():'en';
    const courseLevel=match?(match[2].startsWith('HSK')?'HSK '+match[2].slice(3):match[2]):key;
    const locale=({en:'en-US',de:'de-DE',es:'es-ES',fr:'fr-FR',zh:'zh-CN'})[language]||'en-US';
    if(!EDU.authoredCurriculum.hasCourse(language,courseLevel)){container.innerHTML='<p>Аудирование для этого курса пока недоступно.</p>';return;}
    const overview = EDU.learningProgress?.getFullCourseOverview(level);
    const unlocked = new Set((overview?.units || []).filter(unit => unit.unlocked).map(unit => unit.unitIndex));
    const pool = [];
    const seenAudio = new Set();
    const normalizeAudioKey = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
    unlocked.forEach(unitIndex => {
      const lesson = EDU.authoredCurriculum.getLesson(language, courseLevel, unitIndex);
      // Authored listening exercises are the source of truth: never rebuild their
      // spoken prompt from a separately parsed vocabulary list.
      const authoredListening = (lesson?.exercises || []).filter(exercise =>
        exercise.type === 'listening'
        && typeof exercise.audioText === 'string'
        && exercise.audioText.trim()
        && typeof exercise.answer === 'string'
        && exercise.answer.trim()
        && Array.isArray(exercise.options)
        && exercise.options.includes(exercise.answer)
      );
      if (authoredListening.length) {
        authoredListening.forEach(exercise => {
          const audioText = exercise.audioText.trim();
          const key = normalizeAudioKey(audioText);
          if (seenAudio.has(key)) return;
          seenAudio.add(key);
          pool.push({
            audioText,
            translation: exercise.answer.trim(),
            unitIndex
          });
        });
        return;
      }
      // Fallback only for older lessons without authored listening exercises.
      (lesson?.vocab || []).forEach(value => {
        const pair = parseVocab(value);
        if (!pair) return;
        const audioText = pair.english.trim();
        const key = normalizeAudioKey(audioText);
        if (!key || seenAudio.has(key)) return;
        seenAudio.add(key);
        pool.push({audioText, translation: pair.russian.trim(), unitIndex});
      });
    });
    if (pool.length < 2) {
      container.innerHTML = '<p>Открой первый урок, чтобы начать аудирование.</p>';
      return;
    }
    const shuffle = values => {
      const result = values.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    };
    const questions = shuffle(pool).slice(0, Math.min(10, pool.length)).map(item => {
      const translationKey = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
      const distractors = [];
      const seenTranslations = new Set([translationKey(item.translation)]);
      for (const candidate of shuffle(pool.filter(other =>
        normalizeAudioKey(other.audioText) !== normalizeAudioKey(item.audioText)
        && translationKey(other.translation) !== translationKey(item.translation)
      ))) {
        const key = translationKey(candidate.translation);
        if (!key || seenTranslations.has(key)) continue;
        seenTranslations.add(key);
        distractors.push(candidate.translation);
        if (distractors.length === 3) break;
      }
      return {...item, options: shuffle([item.translation, ...distractors])};
    });
    let index = 0, correct = 0, selected = null, answered = false;
    function draw() {
      if (index >= questions.length) {
        EDU.lessonEngine?.stopSpeaking?.();
        container.innerHTML = '<section class="edu-review-screen"><button type="button" class="edu-review-back" data-listen-back>← К маршруту</button><div class="edu-review-empty"><div class="edu-review-star">♫</div><h2>Тренировка завершена!</h2><p>Правильных ответов: ' + correct + ' из ' + questions.length + '</p><small>Регулярное аудирование помогает быстрее узнавать слова на слух.</small></div></section>';
        container.querySelector('[data-listen-back]')?.addEventListener('click', () => { EDU.lessonEngine?.stopSpeaking?.(); EDU.courseUI.renderOverview(container, level); });
        return;
      }
      EDU.lessonEngine?.stopSpeaking?.();
      const q = questions[index];
      selected = null; answered = false;
      container.innerHTML = '<section class="edu-review-screen"><button type="button" class="edu-review-back" data-listen-back>← К маршруту</button><div class="edu-review-top"><span>АУДИРОВАНИЕ · ' + escape(courseLevel) + '</span><b>' + (index + 1) + ' / ' + questions.length + '</b></div><div class="edu-review-meter"><i style="width:' + (index / questions.length * 100) + '%"></i></div><article class="edu-review-card"><div class="edu-listen-orb">♫</div><h2>Что ты услышал?</h2><p>Нажми на кнопку и выбери перевод.</p>'+EDU.lessonAudio.controls()+'<small class="edu-listen-repeat">Можно прослушать несколько раз</small></article><div class="edu-listen-options">' + q.options.map((option,i) => '<button type="button" data-listen-choice="' + i + '">' + escape(option) + '</button>').join('') + '</div><div data-listen-feedback></div><button class="edu-review-reveal edu-listen-check" type="button" data-listen-check disabled>Проверить</button></section>';
      container.querySelector('[data-listen-back]')?.addEventListener('click', () => { EDU.lessonEngine?.stopSpeaking?.(); EDU.courseUI.renderOverview(container, level); });
      EDU.lessonAudio.bind(container,q.audioText,locale);
      container.querySelectorAll('[data-listen-choice]').forEach(button => button.addEventListener('click', () => {
        if (answered) return;
        selected = q.options[Number(button.dataset.listenChoice)];
        container.querySelectorAll('[data-listen-choice]').forEach(item => item.classList.toggle('selected', item === button));
        container.querySelector('[data-listen-check]').disabled = false;
      }));
      container.querySelector('[data-listen-check]')?.addEventListener('click', () => {
        if (answered || selected === null) return;
        answered = true;
        const isCorrect = selected === q.translation;
        if (isCorrect) correct++;
        container.querySelector('[data-listen-feedback]').innerHTML = '<div class="edu-feedback ' + (isCorrect ? 'correct' : 'incorrect') + '"><strong>' + (isCorrect ? 'Верно!' : 'Почти!') + '</strong><p>' + escape(q.audioText) + ' — ' + escape(q.translation) + '</p></div>';
        const button = container.querySelector('[data-listen-check]');
        button.disabled = false;
        button.textContent = 'Следующее слово';
        button.onclick = () => { EDU.lessonEngine?.stopSpeaking?.(); index++; draw(); };
      });
    }
    if (!document.getElementById('edu-listening-styles')) {
      const style = document.createElement('style');
      style.id = 'edu-listening-styles';
      style.textContent = '.edu-practice-shortcuts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 2px}.edu-practice-shortcuts .edu-review-entry{margin:0;min-width:0;padding:10px;gap:8px}.edu-practice-shortcuts .edu-review-entry-icon{width:32px;height:32px;flex:0 0 32px}.edu-practice-shortcuts .edu-review-entry span:nth-child(2){min-width:0}.edu-practice-shortcuts .edu-review-entry strong{font-size:12px}.edu-practice-shortcuts .edu-review-entry small{font-size:10px;line-height:1.25}.edu-listen-entry .edu-review-entry-icon{background:linear-gradient(145deg,#b7adff,#7168b4);box-shadow:0 3px 0 #4d477e}.edu-listen-orb{display:grid;place-items:center;width:66px;height:66px;margin:0 auto 8px;border-radius:22px;background:linear-gradient(145deg,#9cc8f0,#527eae);color:white;font-size:34px;box-shadow:0 7px 0 #365c86,0 12px 22px rgba(0,0,0,.2)}.edu-listen-repeat{margin-top:12px;opacity:.6;font-size:11px}.edu-listen-options{display:grid;grid-template-columns:1fr 1fr;gap:9px}.edu-listen-options button{min-height:54px;padding:10px;border:1px solid rgba(255,255,255,.12);border-radius:14px;background:rgba(255,255,255,.055);color:inherit;font:inherit}.edu-listen-options button.selected{border:2px solid #78b888;background:rgba(120,184,136,.14)}.edu-listen-check{width:100%;margin-top:14px}.edu-listen-check:disabled{opacity:.45}@media(max-width:360px){.edu-practice-shortcuts{grid-template-columns:1fr}}.edu-review-card{border:1px solid #303d68!important;border-radius:22px!important;background:linear-gradient(145deg,#172342,#111a31)!important;box-shadow:0 12px 28px #03081755!important;padding:24px 18px!important}.edu-listen-orb{width:58px!important;height:58px!important;border-radius:18px!important;background:#28345e!important;border:1px solid #586ba5!important;color:#c9c0ff!important;box-shadow:none!important;font-size:28px!important}.edu-review-card h2{color:#f1f2ff!important;margin:15px 0 7px!important}.edu-review-card p{color:#aeb9d8!important;font-size:13px!important}.edu-review-reveal[data-play-audio]{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:9px!important;min-height:44px!important;padding:0 17px!important;border:1px solid #7168b4!important;border-radius:13px!important;background:#292f5b!important;color:#e8e5ff!important;font-size:14px!important;font-weight:650!important;letter-spacing:0!important;box-shadow:none!important;transform:none!important}.edu-review-reveal[data-play-audio]:before{content:\"▶\";font-size:12px;color:#c4bbff}.edu-review-reveal[data-play-audio]:active{background:#353b70!important;transform:scale(.985)!important}.edu-listen-repeat{display:block!important;margin-top:9px!important;color:#8795ba!important;opacity:1!important;font-size:11px!important;letter-spacing:0!important}.edu-listen-options button{background:#1b2646!important;border:1px solid #3b4a78!important;box-shadow:none!important;border-radius:15px!important;color:#e9ecff!important}.edu-listen-options button.selected{background:#343568!important;border:1px solid #a99aff!important;box-shadow:0 0 0 2px #a99aff22!important}.edu-listen-check{width:100%!important;border-radius:14px!important;box-shadow:none!important}.edu-review-back{color:#bcb3ff!important}';
      document.head.appendChild(style);
    }
    draw();
  }
  EDU.listeningPractice = { open };
})();


/* EDU ACADEMY — searchable vocabulary library */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function parse(value) {
    const parts = String(value || '').split(/\s+[—–-]\s+/);
    if (parts.length < 2) return null;
    const english = parts.shift().trim(), russian = parts.join(' — ').trim();
    return english && russian ? {english,russian} : null;
  }
  function open(container, level) {
    if (!container) return;
    if (!EDU.authoredCurriculum?.getLesson) return;
    const key=String(level).toUpperCase();
    const match=key.match(/^([A-Z]{2})_(A0|A1|A2|B1|B2|C1|C2|HSK[1-9])$/);
    const language=match?match[1].toLowerCase():'en';
    const courseLevel=match?(match[2].startsWith('HSK')?'HSK '+match[2].slice(3):match[2]):key;
    const locale=({en:'en-US',de:'de-DE',es:'es-ES',fr:'fr-FR',zh:'zh-CN'})[language]||'en-US';
    if(!EDU.authoredCurriculum.hasCourse(language,courseLevel)){container.innerHTML='<p>Словарь для этого курса пока недоступен.</p>';return;}
    const overview = EDU.learningProgress?.getFullCourseOverview(level);
    const units = (overview?.units || []).filter(unit => unit.unlocked).map(unit => {
      const lesson = EDU.authoredCurriculum.getLesson(language,courseLevel,unit.unitIndex);
      return {index:unit.unitIndex,title:unit.title,words:(lesson?.vocab || []).map(parse).filter(Boolean)};
    }).filter(unit => unit.words.length);
    const all = units.flatMap(unit => unit.words.map(word => ({...word,unitIndex:unit.index,unitTitle:unit.title})));
    function draw(query='') {
      const q = query.trim().toLowerCase();
      const matches = all.filter(word => !q || (word.english+' '+word.russian+' '+word.unitTitle).toLowerCase().includes(q));
      container.innerHTML = '<section class="edu-review-screen"><button type="button" class="edu-review-back" data-vocab-back>← К маршруту</button><div class="edu-review-top"><span>МОЙ СЛОВАРЬ · '+escape(courseLevel)+'</span><b>'+all.length+' слов</b></div><input class="edu-answer-input edu-vocab-search" type="search" placeholder="Найти слово или перевод…" value="'+escape(query)+'"><div class="edu-vocab-list">'+(matches.length?matches.map((word,i)=>'<article class="edu-vocab-row"><div><strong>'+escape(word.english)+'</strong><span>'+escape(word.russian)+'</span><small>'+escape(word.unitTitle)+'</small></div><button type="button" data-vocab-speak="'+i+'" aria-label="Прослушать">♫</button></article>').join(''):'<p class="edu-vocab-empty">Ничего не найдено. Попробуй другое слово.</p>')+'</div><button type="button" class="edu-review-reveal edu-vocab-add" data-vocab-add>Добавить лексику открытых тем в повторение</button></section>';
      container.querySelector('[data-vocab-back]')?.addEventListener('click',()=>{EDU.lessonEngine?.stopSpeaking?.();EDU.courseUI.renderOverview(container,level);});
      const search=container.querySelector('.edu-vocab-search');
      search?.addEventListener('input',()=>{const value=search.value;const cursor=value.length;draw(value);const next=container.querySelector('.edu-vocab-search');next?.focus();next?.setSelectionRange(cursor,cursor);});
      container.querySelectorAll('[data-vocab-speak]').forEach(button=>button.addEventListener('click',()=>{
        const word=matches[Number(button.dataset.vocabSpeak)];
        if(!word)return;
        const spokenWord=language==='zh'?String(word.english).replace(/\s*\([^)]*\)\s*$/,'').trim():word.english;
        EDU.lessonEngine.speak(spokenWord,locale);
      }));
      container.querySelector('[data-vocab-add]')?.addEventListener('click',()=>{
        units.forEach(unit=>EDU.reviewPractice?.seed(unit.index, EDU.authoredCurriculum.getLesson(language,courseLevel,unit.index)?.vocab||[], language+':'+courseLevel));
        const button=container.querySelector('[data-vocab-add]');
        if(button){button.textContent='Лексика добавлена в повторение';button.disabled=true;}
      });
    }
    if(!document.getElementById('edu-vocabulary-styles')){
      const style=document.createElement('style');style.id='edu-vocabulary-styles';
      style.textContent='.edu-vocab-entry .edu-review-entry-icon{background:linear-gradient(145deg,#b7adff,#7168b4);box-shadow:0 3px 0 #4d477e;color:#fff}.edu-vocab-search{margin:12px 0 14px}.edu-vocab-list{display:grid;gap:8px;max-height:55vh;overflow:auto}.edu-vocab-row{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid rgba(255,255,255,.09);border-radius:14px;background:rgba(255,255,255,.045)}.edu-vocab-row>div{display:grid;gap:3px;flex:1;min-width:0}.edu-vocab-row strong{font-size:15px}.edu-vocab-row span{font-size:13px;opacity:.85}.edu-vocab-row small{font-size:10px;opacity:.55}.edu-vocab-row button{width:38px;height:38px;border:0;border-radius:12px;background:rgba(169,154,255,.16);color:inherit;font-size:20px}.edu-vocab-empty{padding:24px;text-align:center;opacity:.65}.edu-vocab-add{width:100%;margin-top:14px}';
      document.head.appendChild(style);
    }
    draw();
  }
  EDU.vocabularyLibrary={open};
})();
