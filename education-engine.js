
(function () {
  'use strict';

  const originalOpenLevel = window.openLanguageLevel;
  const originalOpenLesson = window.openStarterLanguageLesson;

  const STORAGE_KEY = 'edu_en_a1_lessons';

  const lessons = [
    {
      id: 'greetings',
      title: 'Приветствия и знакомство',
      subtitle: 'Hello, Good morning, Goodbye',
      theory: 'В английском есть несколько способов поздороваться. Hello подходит почти для любой ситуации. Good morning говорят утром, Good afternoon — днём, Good evening — вечером. Goodbye используют при прощании.',
      words: [
        ['Hello', 'хэлоу', 'Привет'],
        ['Good morning', 'гуд морнинг', 'Доброе утро'],
        ['Good afternoon', 'гуд афтэнун', 'Добрый день'],
        ['Good evening', 'гуд ивнинг', 'Добрый вечер'],
        ['Goodbye', 'гудбай', 'До свидания'],
        ['Thank you', 'сэнк ю', 'Спасибо']
      ],
      example: 'Hello! Good morning. — Привет! Доброе утро.',
      tasks: [
        {
          type: 'choice',
          question: 'Как переводится Hello?',
          options: ['Спасибо', 'Привет', 'До свидания'],
          correct: 1,
          explanation: 'Hello — универсальное приветствие. Его можно использовать утром, днём и вечером.',
          hint: 'Это слово часто используют при встрече.'
        },
        {
          type: 'input',
          question: 'Напиши по-английски: «Спасибо».',
          answers: ['thank you', 'thanks'],
          placeholder: 'Введи перевод',
          explanation: 'Thank you — вежливое «спасибо». Thanks — более короткий разговорный вариант.',
          hint: 'Первое слово начинается на Thank.'
        },
        {
          type: 'arrange',
          question: 'Составь предложение: «Доброе утро».',
          words: ['morning', 'Good'],
          answer: 'Good morning',
          explanation: 'Good morning — устойчивое приветствие, которое используют утром.',
          hint: 'Сначала Good, затем morning.'
        },
        {
          type: 'gap',
          question: 'Выбери слово: Good _____!',
          options: ['night', 'morning', 'thank'],
          correct: 1,
          explanation: 'Good morning означает «Доброе утро».',
          hint: 'Так говорят утром.'
        },
        {
          type: 'listen',
          phrase: 'Goodbye',
          question: 'Прослушай слово и выбери перевод.',
          options: ['Привет', 'Спасибо', 'До свидания'],
          correct: 2,
          explanation: 'Goodbye — «до свидания». Нажми на кнопку прослушивания ещё раз, чтобы повторить произношение.'
        }
      ]
    },
    {
      id: 'introduce',
      title: 'Представляемся',
      subtitle: 'My name is… Nice to meet you',
      theory: 'Чтобы представиться, используй My name is… — «Меня зовут…». Также можно сказать I am… — «Я…». Фраза I am from… означает «Я из…». При знакомстве часто говорят Nice to meet you — «Приятно познакомиться».',
      words: [
        ['My name is...', 'май нейм из', 'Меня зовут...'],
        ['I am...', 'ай эм', 'Я...'],
        ['I am from...', 'ай эм фром', 'Я из...'],
        ['Nice to meet you', 'найс ту мит ю', 'Приятно познакомиться'],
        ['What about you?', 'уот эбаут ю', 'А ты?']
      ],
      example: 'Hello! My name is Alex. I am from Russia. — Привет! Меня зовут Алекс. Я из России.',
      tasks: [
        {
          type: 'choice',
          question: 'Как сказать «Меня зовут Анна»?',
          options: ['I name Anna', 'My name is Anna', 'Me Anna name'],
          correct: 1,
          explanation: 'My name is Anna — правильная конструкция для представления.',
          hint: 'Начни с My name...'
        },
        {
          type: 'input',
          question: 'Переведи: «Я из России».',
          answers: ['i am from russia', "i'm from russia"],
          placeholder: 'Введи предложение',
          explanation: 'I am from Russia. Можно также использовать сокращение I’m from Russia.',
          hint: 'I am from...'
        },
        {
          type: 'arrange',
          question: 'Составь: «Приятно познакомиться».',
          words: ['you', 'meet', 'Nice', 'to'],
          answer: 'Nice to meet you',
          explanation: 'Nice to meet you — стандартная фраза при знакомстве.',
          hint: 'Начни со слова Nice.'
        },
        {
          type: 'gap',
          question: 'My name _____ Alex.',
          options: ['are', 'is', 'am'],
          correct: 1,
          explanation: 'После My name используется is: My name is Alex.',
          hint: 'Name — это одно имя, поэтому используется is.'
        },
        {
          type: 'listen',
          phrase: 'Nice to meet you',
          question: 'Прослушай фразу и выбери перевод.',
          options: ['Как тебя зовут?', 'Приятно познакомиться', 'Я из России'],
          correct: 1,
          explanation: 'Nice to meet you — «Приятно познакомиться».'
        }
      ]
    },
    {
      id: 'to-be',
      title: 'Местоимения и глагол to be',
      subtitle: 'I am, You are, He is',
      theory: 'В английском глагол to be означает «быть» или «являться». В настоящем времени он меняется: I am — я; You are — ты или вы; He is — он; She is — она; It is — это. Не пропускай этот глагол в простых предложениях.',
      words: [
        ['I am', 'ай эм', 'Я'],
        ['You are', 'ю ар', 'Ты / Вы'],
        ['He is', 'хи из', 'Он'],
        ['She is', 'ши из', 'Она'],
        ['It is', 'ит из', 'Это'],
        ['We are', 'уи ар', 'Мы'],
        ['They are', 'зэй ар', 'Они']
      ],
      example: 'I am happy. — Я счастлив. She is Anna. — Она Анна. They are friends. — Они друзья.',
      tasks: [
        {
          type: 'choice',
          question: 'Выбери правильный вариант: I _____ happy.',
          options: ['is', 'are', 'am'],
          correct: 2,
          explanation: 'С местоимением I используется am: I am happy.',
          hint: 'Запомни сочетание I am.'
        },
        {
          type: 'choice',
          question: 'Как правильно сказать «Она Анна»?',
          options: ['She am Anna', 'She is Anna', 'She are Anna'],
          correct: 1,
          explanation: 'С He и She используется is.',
          hint: 'She + is.'
        },
        {
          type: 'input',
          question: 'Переведи: «Мы друзья».',
          answers: ['we are friends'],
          placeholder: 'Введи перевод',
          explanation: 'We are friends. С местоимением We используется are.',
          hint: 'We + are + friends.'
        },
        {
          type: 'gap',
          question: 'They _____ students.',
          options: ['am', 'is', 'are'],
          correct: 2,
          explanation: 'They означает «они». С They используется are.',
          hint: 'They are.'
        },
        {
          type: 'arrange',
          question: 'Составь: «Я счастлив».',
          words: ['happy', 'am', 'I'],
          answer: 'I am happy',
          explanation: 'В простом английском предложении сначала идёт подлежащее, затем глагол.',
          hint: 'I → am → happy.'
        }
      ]
    },
    {
      id: 'questions',
      title: 'Простые вопросы',
      subtitle: 'What’s your name? How are you?',
      theory: 'Научимся задавать первые вопросы. What is your name? — Как тебя зовут? Where are you from? — Откуда ты? How are you? — Как дела? В разговорной речи What is часто сокращают до What’s.',
      words: [
        ["What's your name?", 'уотс ёр нейм', 'Как тебя зовут?'],
        ['Where are you from?', 'уэа ар ю фром', 'Откуда ты?'],
        ['How are you?', 'хау ар ю', 'Как дела?'],
        ['I am fine', 'ай эм файн', 'У меня всё хорошо'],
        ['And you?', 'энд ю', 'А ты?']
      ],
      example: 'A: What’s your name? B: My name is Alex. A: How are you? B: I am fine, thank you.',
      tasks: [
        {
          type: 'choice',
          question: 'Как спросить «Как дела?»',
          options: ['Where are you?', 'How are you?', 'What is your name?'],
          correct: 1,
          explanation: 'How are you? — стандартный вопрос «Как дела?».',
          hint: 'Начинается со слова How.'
        },
        {
          type: 'input',
          question: 'Переведи: «Откуда ты?»',
          answers: ['where are you from'],
          placeholder: 'Введи вопрос',
          explanation: 'Where are you from? — «Откуда ты?».',
          hint: 'Where are you...'
        },
        {
          type: 'arrange',
          question: 'Составь вопрос: «Как тебя зовут?»',
          words: ['name', 'your', 'What', 'is'],
          answer: 'What is your name',
          explanation: 'What is your name? — правильный порядок слов в этом вопросе.',
          hint: 'Начни со слова What.'
        },
        {
          type: 'gap',
          question: 'How _____ you?',
          options: ['is', 'am', 'are'],
          correct: 2,
          explanation: 'С You используется are: How are you?',
          hint: 'You are.'
        },
        {
          type: 'listen',
          phrase: 'How are you?',
          question: 'Прослушай вопрос и выбери перевод.',
          options: ['Как дела?', 'Откуда ты?', 'Как тебя зовут?'],
          correct: 0,
          explanation: 'How are you? — «Как дела?». Ответить можно: I am fine, thank you.'
        }
      ]
    }
  ];

  function getDone() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (e) {
      return [];
    }
  }

  function saveDone(done) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  }

  function isEnglishA1(id, level) {
    return id === 'en' && level === 'A1';
  }

  function getNextLesson() {
    const done = getDone();
    return lessons.findIndex(lesson => !done.includes(lesson.id));
  }

  function openLevel(id, level) {
    if (!isEnglishA1(id, level)) {
      return originalOpenLevel(id, level);
    }

    currentLanguage = 'en';
    currentLanguageLevel = 'A1';

    selectedLevels.en = 'A1';
    localStorage.setItem('edu_language_levels', JSON.stringify(selectedLevels));

    const done = getDone();
    const next = getNextLesson();
    const percent = Math.round(done.length / lessons.length * 100);

    let html = `
      <div class="eyebrow">🇬🇧 ENGLISH · BEGINNER</div>
      <h1>Английский A1</h1>
      <p>Твой первый последовательный учебный раздел. Проходи уроки по порядку и закрепляй знания на практике.</p>

      <div class="card">
        <div class="cardrow">
          <strong>Прогресс раздела</strong>
          <strong>${percent}%</strong>
        </div>
        <div class="progress"><i style="width:${percent}%"></i></div>
        <p class="muted">${done.length} из ${lessons.length} уроков завершено</p>
      </div>

      <h2>Учебная программа</h2>
      <div class="lesson-list">
    `;

    lessons.forEach((lesson, index) => {
      const completed = done.includes(lesson.id);
      const locked = !completed && next !== -1 && index > next;
      const available = !locked;

      html += `
        <button class="lesson-item ${completed ? 'done' : ''}"
          ${available ? `onclick="openEDUA1Lesson(${index})"` : 'disabled'}>
          <div class="lesson-num">
            ${completed ? '✓' : locked ? '🔒' : index + 1}
          </div>
          <div class="lesson-info">
            <strong>${lesson.title}</strong>
            <small>
              ${completed ? 'Завершено · Можно повторить' :
                locked ? 'Сначала заверши предыдущий урок' :
                lesson.subtitle}
            </small>
          </div>
          <span>${locked ? 'Закрыто' : '→'}</span>
        </button>
      `;
    });

    html += `
      </div>
      <div class="notice">
        Каждый урок включает объяснение, новые выражения и пять практических заданий. За первое прохождение начисляется 10 XP.
      </div>
      ${next === -1 ? `
        <div class="card">
          <h3>Раздел завершён!</h3>
          <p>Ты прошёл все четыре урока английского A1. Можешь повторить любой из них.</p>
        </div>
      ` : `
        <button class="primary" style="width:100%;margin-top:14px"
          onclick="openEDUA1Lesson(${next})">
          Продолжить обучение →
        </button>
      `}
    `;

    document.getElementById('languageLevelContent').innerHTML = html;
    renderLanguageCourses();
    renderStats();
    showPage('languageLevel');
  }

  let currentIndex = 0;
  let taskIndex = 0;
  let selected = null;
  let arranged = [];
  let checked = false;

  function openLesson(index) {
    if (!Number.isInteger(index) || index < 0 || index >= lessons.length) return;

    const done = getDone();
    const next = getNextLesson();

    if (!done.includes(lessons[index].id) && next !== -1 && index > next) {
      alert('Сначала заверши предыдущий урок.');
      return;
    }

    currentIndex = index;
    taskIndex = 0;
    selected = null;
    arranged = [];
    checked = false;

    renderLesson();
    showPage('languageLesson');
  }

  function renderLesson() {
    const lesson = lessons[currentIndex];
    const done = getDone();
    const task = lesson.tasks[taskIndex];
    const percent = Math.round(taskIndex / lesson.tasks.length * 100);

    let html = `
      <div class="eyebrow">🇬🇧 ENGLISH A1 · УРОК ${currentIndex + 1}</div>
      <h1>${lesson.title}</h1>
      <p>${lesson.subtitle}</p>

      <div class="card">
        <div class="cardrow">
          <strong>Теория</strong>
          <span class="tag">${done.includes(lesson.id) ? 'Повторение' : 'Новый урок'}</span>
        </div>
        <div class="lesson-body"><p>${lesson.theory}</p></div>
      </div>

      <h2>Новые слова и выражения</h2>
      ${lesson.words.map(word => `
        <div class="word-card">
          <div class="foreign">${word[0]}</div>
          <div class="muted">Произношение: ${word[1]}</div>
          <div class="translation">${word[2]}</div>
        </div>
      `).join('')}

      <div class="card">
        <strong>Пример</strong>
        <p style="color:#e1e9ee">${lesson.example}</p>
      </div>

      <h2>Практика</h2>
      <div class="card">
        <div class="cardrow">
          <span class="muted">Задание ${taskIndex + 1} из ${lesson.tasks.length}</span>
          <strong>${Math.round((taskIndex + 1) / lesson.tasks.length * 100)}%</strong>
        </div>
        <div class="progress"><i style="width:${Math.round((taskIndex + 1) / lesson.tasks.length * 100)}%"></i></div>
      </div>

      <div class="test-question">
        <div class="tag">${taskTypeName(task.type)}</div>
        <h3 style="margin-top:12px">${task.question}</h3>
        <div id="eduTaskArea">${renderTask(task)}</div>
        <div id="eduFeedback"></div>
        <button class="ghost" style="width:100%;margin-top:9px"
          onclick="showEDUHint()">Подсказка</button>
        <div id="eduHint" class="muted" style="margin-top:9px"></div>
        <button class="primary" id="eduAction"
          style="width:100%;margin-top:14px"
          onclick="checkEDUTask()">Проверить ответ</button>
      </div>
    `;

    document.getElementById('languageLessonContent').innerHTML = html;
  }

  function taskTypeName(type) {
    return {
      choice: 'Выбор ответа',
      input: 'Перевод',
      arrange: 'Составление предложения',
      gap: 'Заполни пропуск',
      listen: 'Аудирование'
    }[type] || 'Практика';
  }

  function renderTask(task) {
    if (task.type === 'choice' || task.type === 'gap' || task.type === 'listen') {
      let html = '';

      if (task.type === 'gap') {
        html += `<div class="word-card"><div class="foreign">${task.question.replace('_____','______')}</div></div>`;
      }

      if (task.type === 'listen') {
        html += `
          <div class="word-card">
            <div class="muted">АУДИРОВАНИЕ</div>
            <button class="secondary" onclick="playEDUAudio()" style="width:100%;margin-top:10px">
              ▶ Прослушать фразу
            </button>
            <p class="muted">Слушай внимательно и выбери перевод.</p>
          </div>
        `;
      }

      html += task.options.map((option, i) => `
        <button class="quiz-option" id="eduOption${i}"
          onclick="selectEDUOption(${i})">${String.fromCharCode(65+i)}. ${option}</button>
      `).join('');

      return html;
    }

    if (task.type === 'input') {
      return `
        <input id="eduTextAnswer" placeholder="${task.placeholder || 'Введи ответ'}"
          autocomplete="off" autocapitalize="none"
          style="margin-top:12px">
      `;
    }

    if (task.type === 'arrange') {
      return `
        <div class="word-card">
          <div class="muted">ТВОЁ ПРЕДЛОЖЕНИЕ</div>
          <div id="eduArranged" style="min-height:35px;margin-top:12px;font-size:17px"></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
          ${task.words.map((word, i) => `
            <button class="secondary" id="eduWord${i}"
              onclick="addEDUWord(${i})">${word}</button>
          `).join('')}
        </div>
        <button class="ghost" style="margin-top:12px;width:100%"
          onclick="resetEDUWords()">Очистить</button>
      `;
    }

    return '';
  }

  function selectOption(index) {
    if (checked) return;
    selected = index;

    document.querySelectorAll('[id^="eduOption"]').forEach((button, i) => {
      button.classList.toggle('selected', i === index);
    });
  }

  function addWord(index) {
    if (checked || arranged.includes(index)) return;
    arranged.push(index);
    updateArranged();
  }

  function resetWords() {
    if (checked) return;
    arranged = [];
    updateArranged();
  }

  function updateArranged() {
    const output = document.getElementById('eduArranged');
    if (!output) return;

    output.textContent = arranged.map(index =>
      lessons[currentIndex].tasks[taskIndex].words[index]
    ).join(' ');

    lessons[currentIndex].tasks[taskIndex].words.forEach((word, i) => {
      const button = document.getElementById('eduWord' + i);
      if (button) button.disabled = arranged.includes(i);
    });
  }

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[.,!?;:]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/[’']/g, "'");
  }

  function isCorrect(task) {
    if (task.type === 'choice' || task.type === 'gap' || task.type === 'listen') {
      return selected === task.correct;
    }

    if (task.type === 'input') {
      const value = normalize(document.getElementById('eduTextAnswer')?.value);
      return task.answers.some(answer => normalize(answer) === value);
    }

    if (task.type === 'arrange') {
      const answer = arranged.map(index => task.words[index]).join(' ');
      return normalize(answer) === normalize(task.answer);
    }

    return false;
  }

  function checkTask() {
    const lesson = lessons[currentIndex];
    const task = lesson.tasks[taskIndex];
    const action = document.getElementById('eduAction');

    if (!action) return;

    if (checked) {
      if (isCorrect(task)) {
        taskIndex++;

        if (taskIndex >= lesson.tasks.length) {
          finishLesson();
        } else {
          selected = null;
          arranged = [];
          checked = false;
          renderLesson();
        }
      } else {
        selected = null;
        arranged = [];
        checked = false;
        renderLesson();
      }
      return;
    }

    if (task.type === 'input' &&
        !document.getElementById('eduTextAnswer')?.value.trim()) {
      alert('Сначала введи ответ.');
      return;
    }

    if ((task.type === 'choice' || task.type === 'gap' || task.type === 'listen') &&
        selected === null) {
      alert('Сначала выбери ответ.');
      return;
    }

    if (task.type === 'arrange' && arranged.length !== task.words.length) {
      alert('Составь предложение из всех слов.');
      return;
    }

    const correct = isCorrect(task);
    checked = true;

    const feedback = document.getElementById('eduFeedback');

    feedback.innerHTML = `
      <div class="feedback ${correct ? 'good' : 'bad'}">
        <strong>${correct ? 'Верно!' : 'Пока неверно.'}</strong>
        <p>${task.explanation}</p>
      </div>
    `;

    if (task.type === 'choice' || task.type === 'gap' || task.type === 'listen') {
      task.options.forEach((option, i) => {
        const button = document.getElementById('eduOption' + i);
        if (!button) return;
        if (i === task.correct) button.classList.add('correct');
        else if (i === selected) button.classList.add('wrong');
      });
    }

    action.textContent = correct ? 'Дальше →' : 'Попробовать ещё раз';
  }

  function showHint() {
    const task = lessons[currentIndex].tasks[taskIndex];
    const element = document.getElementById('eduHint');
    if (element) element.textContent = task.hint || 'Внимательно прочитай задание ещё раз.';
  }

  function playAudio() {
    const task = lessons[currentIndex].tasks[taskIndex];
    if (!task || !task.phrase) return;

    if (!('speechSynthesis' in window)) {
      alert('Озвучивание не поддерживается этим браузером. Фраза: ' + task.phrase);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(task.phrase);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  function finishLesson() {
    const lesson = lessons[currentIndex];
    const done = getDone();
    const firstCompletion = !done.includes(lesson.id);

    if (firstCompletion) {
      done.push(lesson.id);
      saveDone(done);

      const completedId = 'language_en_A1_' + lesson.id;

      if (!completedLessons.includes(completedId)) {
        completedLessons.push(completedId);
        localStorage.setItem('edu_completed', JSON.stringify(completedLessons));
      }

      xp += 10;
      localStorage.setItem('edu_xp', String(xp));
    }

    const next = getNextLesson();

    document.getElementById('languageLessonContent').innerHTML = `
      <div class="eyebrow">УРОК ЗАВЕРШЁН</div>
      <h1>${lesson.title}</h1>
      <div class="card">
        <div style="font-size:35px;text-align:center;margin:15px">✓</div>
        <h2 style="text-align:center;margin:10px">Отличная работа!</h2>
        <p style="text-align:center">
          ${firstCompletion ? 'Ты получил 10 XP.' : 'Ты повторил урок. XP повторно не начисляются.'}
        </p>
        <div class="stats">
          <div class="stat"><strong>${xp}</strong><span>Всего XP</span></div>
          <div class="stat"><strong>${done.length}/4</strong><span>Уроков</span></div>
          <div class="stat"><strong>${Math.round(done.length / 4 * 100)}%</strong><span>Прогресс</span></div>
        </div>
      </div>
      ${next === -1 ? `
        <div class="notice">Все четыре урока раздела завершены. Следующий этап — расширение программы A1.</div>
        <button class="primary" style="width:100%;margin-top:14px"
          onclick="openLanguageLevel('en','A1')">Вернуться к программе →</button>
      ` : `
        <button class="primary" style="width:100%;margin-top:14px"
          onclick="openEDUA1Lesson(${next})">Следующий урок →</button>
        <button class="secondary" style="width:100%;margin-top:9px"
          onclick="openLanguageLevel('en','A1')">К программе уровня</button>
      `}
    `;

    renderStats();
  }

  window.openLanguageLevel = openLevel;

  window.openStarterLanguageLesson = function () {
    if (isEnglishA1(currentLanguage, currentLanguageLevel)) {
      const next = getNextLesson();
      openLesson(next === -1 ? 0 : next);
    } else {
      originalOpenLesson();
    }
  };

  window.openEDUA1Lesson = openLesson;
  window.selectEDUOption = selectOption;
  window.addEDUWord = addWord;
  window.resetEDUWords = resetWords;
  window.checkEDUTask = checkTask;
  window.showEDUHint = showHint;
  window.playEDUAudio = playAudio;

})();
