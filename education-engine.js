
(function () {
  'use strict';

  const originalOpenLevel = window.openLanguageLevel;
  const originalOpenLesson = window.openStarterLanguageLesson;
  const STORAGE_KEY = 'edu_en_a1_lessons';

  const lessons = [
    // 1. GREETINGS
    {
      id: 'greetings',
      title: 'Приветствия и знакомство',
      subtitle: 'Hello, Good morning, Goodbye',
      theory: 'В английском есть несколько способов поздороваться. Hello подходит почти для любой ситуации. Good morning говорят утром, Good afternoon — днём, Good evening — вечером. Goodbye используют при прощании. В неформальном общении также часто говорят Hi.',
      words: [
        ['Hello', 'хэлоу', 'Привет'],
        ['Hi', 'хай', 'Привет'],
        ['Good morning', 'гуд морнинг', 'Доброе утро'],
        ['Good afternoon', 'гуд афтэнун', 'Добрый день'],
        ['Good evening', 'гуд ивнинг', 'Добрый вечер'],
        ['Goodbye', 'гудбай', 'До свидания'],
        ['Thank you', 'сэнк ю', 'Спасибо'],
        ['Please', 'плиз', 'Пожалуйста']
      ],
      example: 'A: Hello! Good morning! B: Hi! — А: Привет! Доброе утро! Б: Привет!',
      tasks: [
        {
          type: 'choice',
          question: 'Как переводится Hello?',
          options: ['Спасибо', 'Привет', 'До свидания'],
          correct: 1,
          explanation: 'Hello — универсальное приветствие. Его можно использовать почти в любой ситуации.',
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
          question: 'Good _____!',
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
          explanation: 'Goodbye — «до свидания».'
        }
      ]
    },

    // 2. INTRODUCTIONS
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
        ['What about you?', 'уот эбаут ю', 'А ты?'],
        ['I live in...', 'ай лив ин', 'Я живу в...']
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

    // 3. TO BE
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

    // 4. QUESTIONS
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
    },

    // 5. NUMBERS AND AGE
    {
      id: 'numbers-age',
      title: 'Числа и возраст',
      subtitle: 'Numbers, How old are you?',
      theory: 'Научимся считать и говорить о возрасте. Числа от 1 до 10: one, two, three, four, five, six, seven, eight, nine, ten. Чтобы спросить возраст, скажи How old are you? — «Сколько тебе лет?». Ответ начинается с I am… years old. В английском не говорят I have 20 years для обозначения возраста.',
      words: [
        ['One', 'уан', 'Один'],
        ['Two', 'ту', 'Два'],
        ['Three', 'сри', 'Три'],
        ['Four', 'фо', 'Четыре'],
        ['Five', 'файв', 'Пять'],
        ['Ten', 'тэн', 'Десять'],
        ['Twenty', 'твэнти', 'Двадцать'],
        ['How old are you?', 'хау оулд ар ю', 'Сколько тебе лет?'],
        ['I am twenty years old', 'ай эм твэнти йирз оулд', 'Мне двадцать лет']
      ],
      example: 'A: How old are you? B: I am twenty years old. — А: Сколько тебе лет? Б: Мне двадцать лет.',
      tasks: [
        {
          type: 'choice',
          question: 'Как по-английски будет «пять»?',
          options: ['Four', 'Five', 'Seven'],
          correct: 1,
          explanation: 'Five — пять. Four — четыре, Seven — семь.',
          hint: 'Начинается на букву F.'
        },
        {
          type: 'input',
          question: 'Напиши по-английски число «три».',
          answers: ['three'],
          placeholder: 'Введи число',
          explanation: 'Three — три. Обрати внимание на сочетание th в начале слова.',
          hint: 'Слово начинается с th.'
        },
        {
          type: 'arrange',
          question: 'Составь вопрос: «Сколько тебе лет?»',
          words: ['you', 'old', 'are', 'How'],
          answer: 'How old are you',
          explanation: 'How old are you? — устойчивый вопрос о возрасте.',
          hint: 'Начни с How old.'
        },
        {
          type: 'gap',
          question: 'I _____ twenty years old.',
          options: ['am', 'is', 'are'],
          correct: 0,
          explanation: 'С I используется am: I am twenty years old.',
          hint: 'I am.'
        },
        {
          type: 'listen',
          phrase: 'I am ten years old',
          question: 'Прослушай фразу и выбери правильный перевод.',
          options: ['Мне десять лет', 'Мне двадцать лет', 'Я из десяти стран'],
          correct: 0,
          explanation: 'I am ten years old — «Мне десять лет».'
        }
      ]
    },

    // 6. COUNTRIES AND NATIONALITIES
    {
      id: 'countries',
      title: 'Страны и национальности',
      subtitle: 'Countries and nationalities',
      theory: 'Названия стран и национальностей в английском пишутся с заглавной буквы. Russia — Россия, Russian — русский / россиянин. Так же: Germany — German, Spain — Spanish, France — French. Чтобы сказать, откуда ты, используй I am from… Чтобы назвать национальность — I am Russian.',
      words: [
        ['Russia', 'раша', 'Россия'],
        ['Russian', 'рашэн', 'Русский / россиянин'],
        ['Germany', 'джёрмэни', 'Германия'],
        ['German', 'джёрмэн', 'Немецкий / немец'],
        ['Spain', 'спэйн', 'Испания'],
        ['Spanish', 'спэниш', 'Испанский / испанец'],
        ['France', 'франс', 'Франция'],
        ['French', 'фрэнч', 'Французский / француз'],
        ['Country', 'кантри', 'Страна']
      ],
      example: 'I am from Spain. I am Spanish. — Я из Испании. Я испанец / испанка.',
      tasks: [
        {
          type: 'choice',
          question: 'Как называется Германия по-английски?',
          options: ['German', 'Germany', 'France'],
          correct: 1,
          explanation: 'Germany — Германия. German — немецкий язык или немец.',
          hint: 'Название страны заканчивается на -many.'
        },
        {
          type: 'input',
          question: 'Переведи: «Я из Франции».',
          answers: ['i am from france', "i'm from france"],
          placeholder: 'Введи предложение',
          explanation: 'I am from France. Названия стран пишутся с заглавной буквы.',
          hint: 'I am from...'
        },
        {
          type: 'arrange',
          question: 'Составь: «Я русский».',
          words: ['Russian', 'am', 'I'],
          answer: 'I am Russian',
          explanation: 'I am Russian — «Я русский». После I используется am.',
          hint: 'I → am → Russian.'
        },
        {
          type: 'gap',
          question: 'I am from Spain. I am _____.',
          options: ['Spanish', 'Spain', 'French'],
          correct: 0,
          explanation: 'Spain — страна, Spanish — испанский / испанец.',
          hint: 'Нужна национальность, а не название страны.'
        },
        {
          type: 'listen',
          phrase: 'I am from Germany',
          question: 'Прослушай предложение и выбери перевод.',
          options: ['Я из Франции', 'Я из Германии', 'Я из Испании'],
          correct: 1,
          explanation: 'I am from Germany — «Я из Германии».'
        }
      ]
    },

    // 7. FAMILY
    {
      id: 'family',
      title: 'Семья и родственники',
      subtitle: 'Family members',
      theory: 'В этом уроке изучим названия членов семьи. В английском my означает «мой / моя», поэтому my mother — моя мама, my father — мой папа. Для описания семьи можно использовать конструкцию This is my… — «Это мой / моя…».',
      words: [
        ['Family', 'фэмили', 'Семья'],
        ['Mother', 'мазэ', 'Мама'],
        ['Father', 'фазэ', 'Папа'],
        ['Parents', 'пэрэнтс', 'Родители'],
        ['Sister', 'систэ', 'Сестра'],
        ['Brother', 'бразэ', 'Брат'],
        ['Daughter', 'дотэ', 'Дочь'],
        ['Son', 'сан', 'Сын'],
        ['Grandmother', 'грэндмазэ', 'Бабушка'],
        ['Grandfather', 'грэндфазэ', 'Дедушка']
      ],
      example: 'This is my mother. This is my brother. — Это моя мама. Это мой брат.',
      tasks: [
        {
          type: 'choice',
          question: 'Как переводится Brother?',
          options: ['Сестра', 'Брат', 'Отец'],
          correct: 1,
          explanation: 'Brother — брат. Sister — сестра.',
          hint: 'Это мужчина из твоей семьи, который не отец.'
        },
        {
          type: 'input',
          question: 'Напиши по-английски: «Моя мама».',
          answers: ['my mother', 'my mom'],
          placeholder: 'Введи перевод',
          explanation: 'My mother — моя мама. My mom — более разговорный вариант.',
          hint: 'My + Mother.'
        },
        {
          type: 'arrange',
          question: 'Составь: «Это мой отец».',
          words: ['father', 'my', 'is', 'This'],
          answer: 'This is my father',
          explanation: 'This is my father — «Это мой отец». После This используется is.',
          hint: 'This → is → my → father.'
        },
        {
          type: 'gap',
          question: 'My _____ is my female sibling.',
          options: ['brother', 'father', 'sister'],
          correct: 2,
          explanation: 'Sister — сестра. Brother — брат.',
          hint: 'Это слово означает «сестра».'
        },
        {
          type: 'listen',
          phrase: 'This is my family',
          question: 'Прослушай предложение и выбери перевод.',
          options: ['Это моя семья', 'Это мой брат', 'Это моя мама'],
          correct: 0,
          explanation: 'This is my family — «Это моя семья».'
        }
      ]
    },

    // 8. JOBS
    {
      id: 'jobs',
      title: 'Профессии и работа',
      subtitle: 'Jobs and occupations',
      theory: 'Изучим названия профессий и научимся рассказывать о работе. A teacher — учитель, a doctor — врач, a student — студент. Перед профессией в единственном числе обычно используется a или an: I am a student. Вопрос What do you do? означает «Кем ты работаешь?» или «Чем ты занимаешься?».',
      words: [
        ['Teacher', 'тичэ', 'Учитель'],
        ['Doctor', 'доктэ', 'Врач'],
        ['Student', 'стьюдэнт', 'Студент'],
        ['Driver', 'драйвэ', 'Водитель'],
        ['Engineer', 'энджиниэ', 'Инженер'],
        ['Worker', 'уоркэ', 'Рабочий'],
        ['Job', 'джоб', 'Работа / профессия'],
        ['What do you do?', 'уот ду ю ду', 'Кем ты работаешь?'],
        ['I am a student', 'ай эм э стьюдэнт', 'Я студент']
      ],
      example: 'A: What do you do? B: I am a teacher. — А: Кем ты работаешь? Б: Я учитель.',
      tasks: [
        {
          type: 'choice',
          question: 'Как переводится Teacher?',
          options: ['Врач', 'Учитель', 'Водитель'],
          correct: 1,
          explanation: 'Teacher — учитель. Doctor — врач, Driver — водитель.',
          hint: 'Это человек, который обучает других.'
        },
        {
          type: 'input',
          question: 'Переведи: «Я студент».',
          answers: ['i am a student', "i'm a student"],
          placeholder: 'Введи предложение',
          explanation: 'I am a student. Перед исчисляемой профессией или статусом в единственном числе нужен артикль a.',
          hint: 'I am a...'
        },
        {
          type: 'arrange',
          question: 'Составь вопрос: «Кем ты работаешь?»',
          words: ['do', 'you', 'What', 'do'],
          answer: 'What do you do',
          explanation: 'What do you do? — распространённый вопрос о работе или занятии.',
          hint: 'What → do → you → do.'
        },
        {
          type: 'gap',
          question: 'I am _____ doctor.',
          options: ['a', 'an', 'are'],
          correct: 0,
          explanation: 'Doctor начинается с согласного звука, поэтому используем a: a doctor.',
          hint: 'Перед doctor используется артикль a.'
        },
        {
          type: 'listen',
          phrase: 'I am a teacher',
          question: 'Прослушай предложение и выбери перевод.',
          options: ['Я студент', 'Я учитель', 'Я врач'],
          correct: 1,
          explanation: 'I am a teacher — «Я учитель».'
        }
      ]
    },

    // 9. EVERYDAY OBJECTS
    {
      id: 'objects',
      title: 'Повседневные предметы',
      subtitle: 'Objects, this and that',
      theory: 'Научимся называть обычные предметы. Book — книга, phone — телефон, table — стол. This означает «это» или «этот» для предмета рядом. That означает «то» или «тот» для предмета подальше. Например: This is a book — Это книга рядом со мной. That is a car — Вон та машина.',
      words: [
        ['Book', 'бук', 'Книга'],
        ['Phone', 'фоун', 'Телефон'],
        ['Table', 'тэйбл', 'Стол'],
        ['Chair', 'чэа', 'Стул'],
        ['Pen', 'пэн', 'Ручка'],
        ['Bag', 'бэг', 'Сумка'],
        ['Key', 'ки', 'Ключ'],
        ['This', 'зис', 'Этот / это (рядом)'],
        ['That', 'зэт', 'Тот / то (подальше)'],
        ['What is this?', 'уот из зис', 'Что это?']
      ],
      example: 'This is a book. That is a phone. — Это книга. Вон тот предмет — телефон.',
      tasks: [
        {
          type: 'choice',
          question: 'Как переводится Book?',
          options: ['Стол', 'Книга', 'Телефон'],
          correct: 1,
          explanation: 'Book — книга. Phone — телефон, Table — стол.',
          hint: 'Это можно читать.'
        },
        {
          type: 'input',
          question: 'Напиши по-английски: «Это книга».',
          answers: ['this is a book'],
          placeholder: 'Введи предложение',
          explanation: 'This is a book — «Это книга». Перед book нужен артикль a.',
          hint: 'This is a...'
        },
        {
          type: 'arrange',
          question: 'Составь вопрос: «Что это?»',
          words: ['this', 'What', 'is'],
          answer: 'What is this',
          explanation: 'What is this? — вопрос о предмете, который находится рядом.',
          hint: 'What → is → this.'
        },
        {
          type: 'gap',
          question: '_____ is a phone. (Предмет находится рядом.)',
          options: ['That', 'This', 'They'],
          correct: 1,
          explanation: 'This используют, когда предмет находится рядом с говорящим.',
          hint: 'Для предмета рядом используется This.'
        },
        {
          type: 'listen',
          phrase: 'That is a table',
          question: 'Прослушай предложение и выбери перевод.',
          options: ['Это стул', 'Вон тот стол', 'Это книга'],
          correct: 1,
          explanation: 'That is a table — «Вон тот стол». That указывает на предмет подальше.'
        }
      ]
    },

    // 10. FINAL A1 REVIEW
    {
      id: 'final-review',
      title: 'Итоговое повторение A1',
      subtitle: 'Проверь, чему ты научился',
      theory: 'Это итоговая практика по всему разделу. Вспомни приветствия, представление, глагол to be, вопросы, числа, страны, семью, профессии и предметы. Постарайся отвечать самостоятельно. Если ошибёшься, прочитай объяснение и попробуй снова.',
      words: [
        ['Hello', 'хэлоу', 'Привет'],
        ['My name is...', 'май нейм из', 'Меня зовут...'],
        ['I am', 'ай эм', 'Я'],
        ['How are you?', 'хау ар ю', 'Как дела?'],
        ['Twenty', 'твэнти', 'Двадцать'],
        ['Russian', 'рашэн', 'Русский / россиянин'],
        ['Family', 'фэмили', 'Семья'],
        ['Teacher', 'тичэ', 'Учитель'],
        ['Book', 'бук', 'Книга']
      ],
      example: 'Hello! My name is Alex. I am from Russia. I am twenty years old. I am a student. — Привет! Меня зовут Алекс. Я из России. Мне двадцать лет. Я студент.',
      tasks: [
        {
          type: 'choice',
          question: 'Выбери правильное предложение: «Она студентка».',
          options: ['She are a student', 'She is a student', 'She am student'],
          correct: 1,
          explanation: 'She is a student. С She используется is, а перед student нужен артикль a.',
          hint: 'She + is + a student.'
        },
        {
          type: 'input',
          question: 'Переведи: «Как тебя зовут?»',
          answers: ['what is your name', "what's your name"],
          placeholder: 'Введи вопрос',
          explanation: 'What is your name? Также правильно What’s your name? — сокращённая форма.',
          hint: 'What is your...'
        },
        {
          type: 'arrange',
          question: 'Составь: «Я из Германии».',
          words: ['Germany', 'from', 'am', 'I'],
          answer: 'I am from Germany',
          explanation: 'I am from Germany — правильный порядок слов. Названия стран пишутся с заглавной буквы.',
          hint: 'I → am → from → Germany.'
        },
        {
          type: 'gap',
          question: 'This is my _____. (моя сестра)',
          options: ['brother', 'sister', 'father'],
          correct: 1,
          explanation: 'Sister — сестра. Brother — брат, Father — отец.',
          hint: 'Выбери слово, которое означает «сестра».'
        },
        {
          type: 'listen',
          phrase: 'I am a student',
          question: 'Прослушай предложение и выбери перевод.',
          options: ['Я учитель', 'Я студент', 'Я из Испании'],
          correct: 1,
          explanation: 'I am a student — «Я студент». Ты повторил одну из основных конструкций уровня A1.'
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
    const completedCount = lessons.filter(lesson => done.includes(lesson.id)).length;
    const percent = Math.round(completedCount / lessons.length * 100);

    let html = `
      <div class="eyebrow">🇬🇧 ENGLISH · BEGINNER</div>
      <h1>Английский A1</h1>
      <p>Последовательная программа для начинающих. Изучай новые темы, тренируй навыки и закрепляй знания на практике.</p>

      <div class="card">
        <div class="cardrow">
          <strong>Прогресс раздела</strong>
          <strong>${percent}%</strong>
        </div>
        <div class="progress"><i style="width:${percent}%"></i></div>
        <p class="muted">${completedCount} из ${lessons.length} уроков завершено</p>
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
        Каждый урок включает объяснение, словарь и пять практических заданий. За первое прохождение начисляется 10 XP.
      </div>
      ${next === -1 ? `
        <div class="card">
          <h3>Раздел завершён!</h3>
          <p>Ты прошёл все ${lessons.length} уроков английского A1. Теперь можно повторять уроки и закреплять знания.</p>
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

    let html = `
      <div class="eyebrow">🇬🇧 ENGLISH A1 · УРОК ${currentIndex + 1} ИЗ ${lessons.length}</div>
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
    const completedCount = lessons.filter(item => done.includes(item.id)).length;
    const percent = Math.round(completedCount / lessons.length * 100);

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
          <div class="stat"><strong>${completedCount}/${lessons.length}</strong><span>Уроков</span></div>
          <div class="stat"><strong>${percent}%</strong><span>Прогресс</span></div>
        </div>
      </div>
      ${next === -1 ? `
        <div class="notice">
          Ты завершил все десять уроков английского A1! Это первый этап обучения. Следующий этап — расширение программы и переход к новым темам.
        </div>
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
