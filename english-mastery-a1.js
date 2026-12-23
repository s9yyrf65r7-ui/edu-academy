/* EDU Academy: original English A1 mastery curriculum v2. */
(function(){'use strict';
const EDU=window.EDU=window.EDU||{};
const catalog=EDU.authoredCurriculum=EDU.authoredCurriculum||{};
catalog.en=catalog.en||{};
const source=[
  [
    "Личные местоимения и I am",
    "I am + существительное или прилагательное",
    "I — я. Am употребляется только с I. Перед профессией в единственном числе обычно нужен a/an. I'm — сокращение I am.",
    "I is ready → I am ready.",
    "I am ready|Я готов;I am a student|Я студент;I am happy|Я счастлив;I am a doctor|Я врач;I am tired|Я устал;I am at home|Я дома",
    "ready — готовый;student — студент;doctor — врач"
  ],
  [
    "To be: you, we, they",
    "you/we/they + are",
    "Are связывает подлежащее с описанием. You означает ты или вы, we — мы, they — они.",
    "They is here → They are here.",
    "You are right|Ты прав;We are friends|Мы друзья;They are teachers|Они учителя;You are at home|Ты дома;We are ready|Мы готовы;They are busy|Они заняты",
    "right — правый/прав;friend — друг;busy — занятый"
  ],
  [
    "To be: he, she, it",
    "he/she/it + is",
    "Is используется с he, she, it и существительным в единственном числе. It's — it is. Для погоды и времени обычно требуется it.",
    "She are happy → She is happy.",
    "He is a doctor|Он врач;She is happy|Она счастлива;It is cold|Холодно;He is at work|Он на работе;She is a student|Она студентка;It is late|Поздно",
    "cold — холодный;late — поздний;work — работа"
  ],
  [
    "Отрицание to be",
    "am/is/are + not",
    "Not следует после формы be. Is not = isn't, are not = aren't, I am not = I'm not.",
    "I not ready → I am not ready.",
    "I am not hungry|Я не голоден;He is not ready|Он не готов;We are not late|Мы не опоздали;She is not tired|Она не устала;They are not at home|Они не дома;It is not cold|Не холодно",
    "hungry — голодный;ready — готовый;tired — уставший"
  ],
  [
    "Вопросы с to be",
    "Am/Is/Are + подлежащее + ...?",
    "В общем вопросе be переносится перед подлежащим. Краткий ответ: Yes, I am. No, I'm not. Do не нужен.",
    "Do you are ready? → Are you ready?",
    "Are you ready?|Ты готов?;Is she at home?|Она дома?;Are they busy?|Они заняты?;Is it cold?|Холодно?;Are we late?|Мы опоздали?;Am I right?|Я прав?",
    "home — дом;busy — занятый;late — опоздавший"
  ],
  [
    "Специальные вопросы с be",
    "What/Where/Who + be + подлежащее?",
    "What спрашивает что, where — где или откуда с from, who — кто, how — как. Сначала вопросительное слово, затем форма be.",
    "Where you are? → Where are you?",
    "Where are you?|Где ты?;What is your name?|Как тебя зовут?;Who is she?|Кто она?;Where are they from?|Откуда они?;How are you?|Как дела?;What is it?|Что это?",
    "where — где;who — кто;name — имя"
  ],
  [
    "Артикли a и an",
    "a/an + исчисляемое существительное в единственном числе",
    "A перед согласным звуком, an перед гласным: a university, an hour. Артикль не ставится перед my, your или существительным во множественном числе.",
    "She is engineer → She is an engineer.",
    "She is an engineer|Она инженер;He is a teacher|Он учитель;It is an apple|Это яблоко;It is a book|Это книга;I am an artist|Я художник;It is an old car|Это старая машина",
    "engineer — инженер;artist — художник;apple — яблоко"
  ],
  [
    "Множественное число",
    "noun + s/es; особые формы",
    "Обычно добавляем -s, после s, sh, ch, x — -es. Согласная + y меняется на -ies. Child → children, person → people.",
    "two childs → two children.",
    "They are students|Они студенты;They are children|Они дети;They are boxes|Это коробки;They are cities|Это города;They are my friends|Они мои друзья;They are buses|Это автобусы",
    "child — ребёнок;box — коробка;city — город"
  ],
  [
    "This, that, these, those",
    "this/that + singular; these/those + plural",
    "This и these — близкие предметы, that и those — дальние. С this/that используется is, с these/those — are.",
    "These is my books → These are my books.",
    "This is a book|Это книга (рядом);That is a car|То машина (вдалеке);These are my keys|Это мои ключи (рядом);Those are houses|То дома (вдалеке);This is my bag|Это моя сумка (рядом);Those are my friends|То мои друзья (вдалеке)",
    "key — ключ;house — дом;bag — сумка"
  ],
  [
    "Притяжательные my, your, his, her",
    "my/your/his/her/its/our/their + noun",
    "Эти слова показывают принадлежность и стоят перед существительным. His — его, her — её, their — их. После них артикль не нужен.",
    "She name is Anna → Her name is Anna.",
    "My name is Anna|Меня зовут Анна;Your bag is here|Твоя сумка здесь;His car is red|Его машина красная;Her brother is tall|Её брат высокий;Our house is small|Наш дом маленький;Their dog is big|Их собака большая",
    "brother — брат;small — маленький;tall — высокий"
  ],
  [
    "Объектные местоимения",
    "verb/preposition + me/you/him/her/it/us/them",
    "После глагола или предлога вместо I, he, she, we, they нужны me, him, her, us, them. You и it не меняются.",
    "She helps I → She helps me.",
    "She helps me|Она помогает мне;I know him|Я знаю его;He likes her|Она ему нравится;They see us|Они видят нас;We call them|Мы звоним им;I need it|Мне это нужно",
    "help — помогать;call — звонить;know — знать"
  ],
  [
    "Have и has",
    "I/you/we/they + have; he/she/it + has",
    "Have означает иметь. Has используется с третьим лицом единственного числа. В утвердительном предложении do не нужен.",
    "She have a car → She has a car.",
    "I have a dog|У меня есть собака;She has a sister|У неё есть сестра;We have two books|У нас есть две книги;He has a bicycle|У него есть велосипед;They have a garden|У них есть сад;You have a nice bag|У тебя красивая сумка",
    "garden — сад;bicycle — велосипед;sister — сестра"
  ],
  [
    "Притяжательный падеж 's",
    "person + 's + noun",
    "Для принадлежности человеку добавляем 's: Anna's book. После обычного множественного числа на -s ставим только апостроф: my parents' house.",
    "Anna book → Anna's book.",
    "This is Anna's bag|Это сумка Анны;Tom's car is red|Машина Тома красная;My sister's room is small|Комната моей сестры маленькая;This is John's phone|Это телефон Джона;My brother's bike is new|Велосипед моего брата новый;Emma's dog is here|Собака Эммы здесь",
    "room — комната;phone — телефон;new — новый"
  ],
  [
    "Present Simple: I, you, we, they",
    "подлежащее + начальная форма глагола",
    "Present Simple описывает привычки и факты. После I, you, we, they используем начальную форму без to.",
    "I works here → I work here.",
    "I work here|Я работаю здесь;We live in London|Мы живём в Лондоне;They play football|Они играют в футбол;You speak English|Ты говоришь по-английски;I like tea|Я люблю чай;We study every day|Мы учимся каждый день",
    "live — жить;study — учиться;play — играть"
  ],
  [
    "Present Simple: he, she, it",
    "he/she/it + verb-s/-es",
    "В утверждении с he, she, it добавляем -s: works. Go → goes, study → studies, have → has. Окончание не требуется после модальных глаголов.",
    "She work here → She works here.",
    "She works here|Она работает здесь;He plays football|Он играет в футбол;She studies English|Она изучает английский;He goes to school|Он ходит в школу;It costs ten pounds|Это стоит десять фунтов;She likes coffee|Она любит кофе",
    "cost — стоить;school — школа;coffee — кофе"
  ],
  [
    "Present Simple: отрицания",
    "don't/doesn't + начальная форма",
    "Do not (don't) — с I/you/we/they. Does not (doesn't) — с he/she/it. После doesn't глагол без -s.",
    "He doesn't likes tea → He doesn't like tea.",
    "I do not like tea|Я не люблю чай;He does not work here|Он не работает здесь;We do not speak French|Мы не говорим по-французски;She does not drink coffee|Она не пьёт кофе;They do not live here|Они не живут здесь;It does not work|Это не работает",
    "drink — пить;French — французский;tea — чай"
  ],
  [
    "Present Simple: вопросы",
    "Do/Does + subject + base verb?",
    "Вопрос о привычках начинается с do или does. После does смысловой глагол без окончания -s. С be do не употребляется.",
    "Does she likes tea? → Does she like tea?",
    "Do you like tea?|Ты любишь чай?;Does he work here?|Он работает здесь?;Do they speak English?|Они говорят по-английски?;Does she live in London?|Она живёт в Лондоне?;Do we need a ticket?|Нам нужен билет?;Does it work?|Это работает?",
    "need — нуждаться;ticket — билет;English — английский"
  ],
  [
    "Present Simple: вопросительные слова",
    "Where/What/When + do/does + subject + verb?",
    "Вопросительное слово стоит перед вспомогательным do/does. What time — во сколько; how often — как часто.",
    "Where does he lives? → Where does he live?",
    "Where do you live?|Где ты живёшь?;What do they eat?|Что они едят?;When does she work?|Когда она работает?;What time do you get up?|Во сколько ты встаёшь?;How often do you read?|Как часто ты читаешь?;Where does he study?|Где он учится?",
    "eat — есть;get up — вставать;read — читать"
  ],
  [
    "Наречия частотности",
    "subject + usually/often/never + verb; be + adverb",
    "Наречия частоты обычно ставятся перед смысловым глаголом, но после be. Never уже содержит отрицательный смысл.",
    "I am never late (не I never am late).",
    "I usually walk to work|Я обычно хожу на работу пешком;She often reads|Она часто читает;We never eat meat|Мы никогда не едим мясо;He is always busy|Он всегда занят;They sometimes play tennis|Они иногда играют в теннис;I always get up early|Я всегда рано встаю",
    "usually — обычно;often — часто;never — никогда"
  ],
  [
    "Предлоги времени",
    "at + время; on + день; in + месяц/год",
    "At употребляется с точным временем, on — с днями недели и датами, in — с месяцами, годами и частями дня. Исключения: at night, at the weekend (BrE).",
    "in Monday → on Monday.",
    "I get up at seven|Я встаю в семь;We work on Monday|Мы работаем в понедельник;She studies in the evening|Она учится вечером;My birthday is in May|Мой день рождения в мае;He works at night|Он работает ночью;The lesson starts at nine|Урок начинается в девять",
    "Monday — понедельник;evening — вечер;May — май"
  ],
  [
    "Can: способности и просьбы",
    "can/cannot + начальная форма",
    "Can означает могу/умею. Не меняется по лицам. Для вопроса can ставится перед подлежащим. Отрицание cannot или can't.",
    "He can to swim → He can swim.",
    "I can swim|Я умею плавать;She can drive|Она умеет водить машину;He cannot cook|Он не умеет готовить;Can you help me?|Ты можешь мне помочь?;We can speak English|Мы умеем говорить по-английски;Can they come?|Они могут прийти?",
    "swim — плавать;drive — водить;help — помогать"
  ],
  [
    "There is / there are",
    "there is + singular; there are + plural",
    "Эти конструкции сообщают о наличии предметов. В вопросе is/are переносится перед there. В отрицании — is not/are not.",
    "There is two chairs → There are two chairs.",
    "There is a table in the room|В комнате есть стол;There are two chairs in the kitchen|На кухне есть два стула;Is there a bank here?|Здесь есть банк?;There is no water|Воды нет;Are there two windows?|Есть два окна?;There are three books on the table|На столе три книги",
    "table — стол;chair — стул;kitchen — кухня"
  ],
  [
    "Предлоги места",
    "in/on/under/next to + noun",
    "In — внутри, on — на поверхности, under — под, next to — рядом. Behind — позади, between — между двумя предметами.",
    "on the room → in the room.",
    "The book is on the table|Книга на столе;The cat is under the chair|Кот под стулом;The keys are in the bag|Ключи в сумке;The bank is next to the station|Банк рядом с вокзалом;The garden is behind the house|Сад за домом;The lamp is between the chairs|Лампа между стульями",
    "under — под;behind — за;between — между"
  ],
  [
    "Повелительное наклонение",
    "base verb; don't + base verb",
    "Для инструкции или просьбы начальная форма глагола используется без подлежащего. Don't делает запрет; please смягчает просьбу.",
    "You turn left (как инструкция) → Turn left.",
    "Open the door|Открой дверь;Turn left|Поверни налево;Please sit down|Пожалуйста, садись;Do not touch it|Не трогай это;Close the window|Закрой окно;Go straight ahead|Иди прямо",
    "open — открывать;close — закрывать;turn — поворачивать"
  ],
  [
    "Some и any",
    "some + noun; any в вопросах и отрицаниях",
    "Some обычно используется в утверждениях и предложениях/просьбах, any — в нейтральных вопросах и отрицаниях. С water или bread не ставим a.",
    "I don't have some milk → I don't have any milk.",
    "I have some milk|У меня есть немного молока;Do you have any bread?|У тебя есть хлеб?;We do not have any rice|У нас нет риса;Can I have some water?|Можно мне немного воды?;There are some apples|Есть несколько яблок;Is there any coffee?|Есть кофе?",
    "milk — молоко;bread — хлеб;rice — рис"
  ],
  [
    "The: определённый артикль",
    "the + известный/конкретный предмет",
    "The указывает на предмет, который уже назвали, который понятен собеседникам или единственный в ситуации. A/an вводит один неизвестный предмет.",
    "A sun → The sun.",
    "The door is red|Дверь красная (известная);The sun is hot|Солнце горячее;The book is on the desk|Книга на письменном столе (известные предметы);Where is the station?|Где вокзал?;The kitchen is small|Кухня маленькая (известная);The window is open|Окно открыто (известное)",
    "sun — солнце;door — дверь;station — вокзал"
  ],
  [
    "How much / how many",
    "how many + plural; how much + uncountable",
    "Many используется с тем, что можно посчитать, much — с неисчисляемым. How much также спрашивает цену.",
    "How much apples? → How many apples?",
    "How many books do you have?|Сколько у тебя книг?;How much water do you need?|Сколько воды тебе нужно?;How many chairs are there?|Сколько там стульев?;How much is it?|Сколько это стоит?;How many students are here?|Сколько здесь студентов?;How much milk do you need?|Сколько молока тебе нужно?",
    "water — вода;price — цена;money — деньги"
  ],
  [
    "Present Continuous: утверждения",
    "am/is/are + verb-ing",
    "Описывает происходящее сейчас. Обе части обязательны: be и -ing. Make → making, run → running. Не все глаголы состояния используются в Continuous.",
    "She reading → She is reading.",
    "I am reading|Я сейчас читаю;She is cooking|Она сейчас готовит;They are playing football|Они сейчас играют в футбол;He is running|Он сейчас бежит;We are making dinner|Мы сейчас готовим ужин;It is raining|Идёт дождь",
    "cook — готовить;run — бегать;rain — идти (о дожде)"
  ],
  [
    "Like, love и enjoy",
    "like/love/enjoy + verb-ing",
    "Для занятий, которые нравятся, можно употреблять -ing. Like и love также допускают to + глагол; после enjoy — только -ing.",
    "I enjoy to read → I enjoy reading.",
    "I enjoy reading|Мне нравится читать;She likes swimming|Ей нравится плавать;We love cooking|Мы любим готовить;He enjoys playing tennis|Ему нравится играть в теннис;They like watching films|Им нравится смотреть фильмы;I enjoy learning English|Мне нравится изучать английский",
    "enjoy — получать удовольствие;swimming — плавание;film — фильм"
  ],
  [
    "Present Continuous: вопросы и отрицания",
    "be + not + -ing; be + subject + -ing?",
    "Для отрицания добавь not после be. Для вопроса перенеси be перед подлежащим. Do/does не используется.",
    "Do you are working? → Are you working?",
    "Are you working now?|Ты сейчас работаешь?;He is not sleeping|Он сейчас не спит;What are they doing?|Что они сейчас делают?;She is not listening|Она сейчас не слушает;Is it raining?|Идёт дождь?;We are not watching TV|Мы сейчас не смотрим телевизор",
    "sleep — спать;listen — слушать;watch — смотреть"
  ],
  [
    "Вежливые просьбы: would like",
    "would like + noun/to + verb",
    "Would like — вежливое «хотел бы». После существительного частица to не нужна; перед глаголом — нужна. I'd like = I would like.",
    "I would like drink → I would like to drink.",
    "I would like a coffee|Я бы хотел чашку кофе;She would like some water|Она бы хотела немного воды;Would you like some tea?|Хотите чаю?;I would like to go home|Я бы хотел пойти домой;We would like a table|Мы бы хотели столик;Would you like to come?|Ты хотел бы прийти?",
    "coffee — кофе;table — столик;come — приходить"
  ],
  [
    "Present Simple или Continuous",
    "every day → Simple; now → Continuous",
    "Simple описывает обычное действие, Continuous — происходящее сейчас. Know, like, want обычно употребляются в Simple.",
    "I am knowing → I know.",
    "I work every day|Я работаю каждый день;I am working now|Я сейчас работаю;She usually walks to school|Она обычно ходит в школу пешком;She is walking now|Она сейчас идёт пешком;They play tennis on Sundays|Они играют в теннис по воскресеньям;They are playing tennis now|Они сейчас играют в теннис",
    "now — сейчас;every day — каждый день;usually — обычно"
  ],
  [
    "Сравнительная степень",
    "adjective-er + than; more + long adjective",
    "Короткие прилагательные обычно получают -er, длинные — more. Good → better, bad → worse. После сравнения с другим объектом используется than.",
    "more taller → taller.",
    "He is taller than me|Он выше меня;This bag is cheaper|Эта сумка дешевле;My car is older than yours|Моя машина старше твоей;This book is more interesting|Эта книга интереснее;She is younger than him|Она младше него;This hotel is better|Этот отель лучше",
    "cheap — дешёвый;old — старый;interesting — интересный"
  ],
  [
    "Past Simple: was и were",
    "I/he/she/it + was; you/we/they + were",
    "Это прошедшие формы be. Вопрос строится перестановкой; отрицание — wasn't/weren't. Did не используется.",
    "They was at home → They were at home.",
    "I was at home yesterday|Я был дома вчера;She was tired|Она была уставшей;We were late|Мы опоздали;Were you at work?|Ты был на работе?;He was not ready|Он не был готов;They were happy|Они были счастливы",
    "yesterday — вчера;last night — вчера вечером;happy — счастливый"
  ],
  [
    "Past Simple: правильные глаголы",
    "subject + verb-ed",
    "Для завершённого действия в прошлом у правильных глаголов добавляется -ed: work → worked, live → lived, study → studied.",
    "I work yesterday → I worked yesterday.",
    "I worked yesterday|Я работал вчера;She visited her friend|Она навестила подругу;We watched a film|Мы посмотрели фильм;He studied English|Он изучал английский;They played football|Они играли в футбол;I cleaned my room|Я убрал свою комнату",
    "visit — навещать;clean — убирать;film — фильм"
  ],
  [
    "Past Simple: неправильные глаголы",
    "subject + irregular past form",
    "Некоторые глаголы имеют особую форму: go/went, see/saw, buy/bought, eat/ate, take/took, come/came. В утверждении используем вторую форму.",
    "I goed home → I went home.",
    "I went home yesterday|Я вчера пошёл домой;She bought a book|Она купила книгу;We saw a dog|Мы увидели собаку;He ate an apple|Он съел яблоко;They came home late|Они пришли домой поздно;I took a taxi|Я взял такси",
    "go/went — идти;see/saw — видеть;buy/bought — покупать"
  ],
  [
    "Past Simple: вопросы и отрицания",
    "did/didn't + base verb",
    "Did и didn't уже обозначают прошлое, поэтому смысловой глагол возвращается в начальную форму. Was/were работают без did.",
    "Did you went? → Did you go?",
    "Did you work yesterday?|Ты работал вчера?;I did not see him|Я его не видел;Where did she go?|Куда она пошла?;They did not buy a car|Они не купили машину;Did he eat breakfast?|Он завтракал?;We did not watch TV|Мы не смотрели телевизор",
    "did — вспомогательный глагол;see — видеть;buy — покупать"
  ],
  [
    "Be going to: планы",
    "am/is/are + going to + base verb",
    "Going to обозначает намерение или план. Форма be согласуется с подлежащим; в вопросе переносится перед ним.",
    "She going to study → She is going to study.",
    "I am going to study tomorrow|Я собираюсь заниматься завтра;She is going to travel|Она собирается путешествовать;We are going to cook dinner|Мы собираемся готовить ужин;Are you going to work tomorrow?|Ты собираешься работать завтра?;He is not going to drive|Он не собирается водить машину;They are going to visit us|Они собираются навестить нас",
    "tomorrow — завтра;travel — путешествовать;visit — навещать"
  ],
  [
    "Советы: should и shouldn't",
    "should/shouldn't + base verb",
    "Should выражает совет, а не строгий приказ. После него используется начальная форма глагола без to. Вопрос: Should I...?",
    "You should to rest → You should rest.",
    "You should rest|Тебе следует отдохнуть;He should drink water|Ему следует пить воду;You should not worry|Тебе не стоит волноваться;Should I call her?|Мне следует ей позвонить?;We should leave now|Нам следует уйти сейчас;She should see a doctor|Ей следует обратиться к врачу",
    "rest — отдыхать;worry — волноваться;leave — уходить"
  ],
  [
    "Will: решения и обещания",
    "will/won't + base verb",
    "Will используется для обещаний, прогнозов и решений, принятых в момент речи. Won't = will not. После will глагол без to и -s.",
    "She will goes → She will go.",
    "I will help you|Я помогу тебе;She will call tomorrow|Она позвонит завтра;We will not be late|Мы не опоздаем;Will you come?|Ты придёшь?;It will rain tomorrow|Завтра будет дождь;I will open the door|Я открою дверь",
    "tomorrow — завтра;rain — дождь;promise — обещать"
  ]
];
const contexts=[["I am Sam. I am a student. I am at home.","Who is Sam?","A student","A doctor","A teacher","Представься: напиши своё имя и две фразы с I am."],["We are Anna and Tom. We are friends. You are our new classmate.","Who are Anna and Tom?","Friends","Doctors","Teachers","Напиши три предложения о себе и своих друзьях с we/they/you + are."],["Lena is at work. She is a doctor. It is cold today.","What is Lena's job?","A doctor","A teacher","A student","Опиши двух людей и погоду, используя he/she/it + is."],["I am not hungry. My brother is not tired. We are not at home.","Are they at home?","No","Yes","The text does not say","Напиши три отрицательных предложения о себе и знакомых с not."],["A: Are you ready? B: Yes, I am. A: Is your sister ready? B: No, she isn't.","Is the sister ready?","No","Yes","We don't know","Задай собеседнику три вопроса с am/is/are."],["A: Where are you from? B: I'm from Italy. A: What's your name? B: Marco.","Where is Marco from?","Italy","Spain","France","Напиши короткий диалог знакомства с двумя разными вопросительными словами."],["I am an artist. My friend is a teacher. This is an old photo.","Which job does the speaker have?","An artist","A teacher","A doctor","Назови две профессии и два предмета с a/an."],["There are two children in the photo. They are students. The other people are teachers.","How many children are in the photo?","Two","Three","Four","Опиши три группы предметов или людей во множественном числе."],["This is my phone. These are my keys. That is your bag over there.","Which objects are near the speaker?","The phone and keys","The bag only","The bag and keys","Опиши четыре предмета рядом и вдалеке с this/that/these/those."],["My name is Ben. My sister is Mia. Her bag is blue. Our house is small.","Whose bag is blue?","Mia's","Ben's","Their father's","Напиши четыре фразы о семье или вещах с my, his, her, our."],["I know Mia. She helps me. I often call her. My friends know us.","Who helps the speaker?","Mia","His friends","Nobody","Напиши три предложения о людях с me/him/her/us/them."],["Ben has a bicycle. His sister has a dog. They have a garden.","What does Ben have?","A bicycle","A cat","A dog","Напиши, какие вещи есть у тебя и твоих знакомых."],["This is Anna's room. Tom's room is next to it. Their parents' room is upstairs.","Whose room is upstairs?","Their parents'","Anna's","Tom's","Опиши три предмета, которые принадлежат разным людям, используя 's."],["I live in Bristol. I work in a shop. We study English every evening.","When do they study English?","Every evening","Every morning","On Sundays only","Расскажи о своих обычных занятиях в трёх предложениях."],["Lily works in an office. She studies English at home. Her brother plays football.","What does Lily study?","English","French","Spanish","Опиши обычный день другого человека с глаголами на -s."],["I don't drink coffee. My sister doesn't eat meat. We don't work on Sundays.","What doesn't the sister eat?","Meat","Bread","Rice","Напиши три предложения о том, чего ты или другой человек обычно не делает."],["A: Do you work here? B: Yes, I do. A: Does your brother work here too? B: No, he doesn't.","Does the brother work here?","No","Yes","We don't know","Составь четыре вопроса о привычках: два с do и два с does."],["A: Where does Ben work? B: In a bank. A: When does he start? B: At nine.","What time does Ben start?","At nine","At eight","At ten","Задай вопросы о месте, времени и регулярности действия."],["Maya always walks to work. She sometimes takes a bus when it rains. She is never late.","What does Maya sometimes do?","Takes a bus","Drives a car","Rides a bicycle","Расскажи о своих привычках с always, usually, sometimes и never."],["The shop opens at nine. It closes at six. It is closed on Sunday.","When is the shop closed?","On Sunday","On Monday","On Saturday","Опиши своё расписание с at, on и in."],["Tom can swim, but he can't drive. His sister can drive and she can cook.","Who can drive?","Tom's sister","Tom","Both","Напиши, что умеешь и не умеешь делать, и задай вопрос с can."],["There is a table in the room. There are four chairs. There isn't a TV.","What is not in the room?","A TV","A table","A chair","Опиши комнату с there is, there are и отрицанием."],["The keys are in the bag. The bag is under the table. The lamp is next to the window.","Where is the bag?","Under the table","On the table","Next to the window","Опиши местоположение четырёх предметов в комнате."],["The sign says: Turn left at the bank. Go straight ahead. Don't cross the road here.","Where should you turn?","At the bank","At the station","At the shop","Напиши три инструкции и один запрет для человека, который ищет дорогу."],["We have some rice and apples. We don't have any milk. Can I have some water?","What is missing?","Milk","Rice","Apples","Напиши, какие продукты есть дома, чего нет, и сделай просьбу с some."],["I bought a book. The book is on the table. The table is near the window.","Where is the book?","On the table","Under the table","In a bag","Придумай две пары предложений: сначала a/an, затем the для того же предмета."],["A: How many eggs do we need? B: Four. A: How much milk? B: A litre.","How many eggs do they need?","Four","Two","Six","Составь четыре вопроса о количестве продуктов с how much и how many."],["It is raining. Ben is reading a book. His sister is cooking dinner.","What is Ben doing?","Reading a book","Cooking dinner","Watching TV","Опиши, что происходит вокруг тебя сейчас, используя am/is/are + -ing."],["Anna enjoys reading. Her brother loves swimming. They both like watching films.","What do both people like?","Watching films","Swimming","Reading","Расскажи о трёх любимых занятиях с like/love/enjoy."],["A: Are you working now? B: No, I'm not. I'm cooking. A: Is Tom sleeping? B: Yes, he is.","What is the speaker doing?","Cooking","Working","Sleeping","Напиши два вопроса и два отрицания в Present Continuous."],["A: Would you like some tea? B: Yes, please. I'd like a sandwich too.","What else would the guest like?","A sandwich","A salad","A cake","Напиши короткий диалог в кафе с двумя вежливыми просьбами."],["Nina usually works in an office. Today she is working at home. Her brother normally walks to school, but today he is taking a bus.","Where is Nina working today?","At home","In an office","At school","Сравни три обычных действия с тем, что происходит сегодня."],["The blue bag costs ten pounds. The red bag costs fifteen. The blue bag is cheaper, but the red bag is bigger.","Which bag is cheaper?","The blue bag","The red bag","They cost the same","Сравни три пары предметов или мест с -er/more и than."],["I was at home yesterday. My friends were at the cinema. The film was good.","Where were the friends?","At the cinema","At home","At work","Напиши четыре фразы о вчерашнем дне с was/were."],["Yesterday I visited my aunt. We cooked dinner and watched a film.","What did they watch?","A film","A football match","A concert","Расскажи о трёх завершённых действиях вчера с правильными глаголами."],["On Saturday, Max went to town. He bought a book and ate lunch in a café.","What did Max buy?","A book","A phone","A bag","Расскажи о вчерашнем дне, используя три разных неправильных глагола."],["A: Did you see Anna yesterday? B: No, I didn't. I called her, but she didn't answer.","Did the speaker see Anna?","No","Yes","We don't know","Напиши три вопроса о прошлом и два отрицания с did/didn't."],["Next week we are going to visit York. We are going to travel by train and stay for two days.","How are they going to travel?","By train","By car","By bus","Напиши три собственных плана с be going to."],["Mia has a headache. Her friend says: You should rest and drink some water. You shouldn't work tonight.","What should Mia do?","Rest and drink water","Work tonight","Go running","Дай человеку три совета и один совет не делать что-либо."],["A: I've forgotten my phone. B: I'll call you a taxi. A: Thank you. I'll pay you back tomorrow.","What will B do?","Call a taxi","Buy a phone","Pay tomorrow","Придумай три обещания или решения с will и won't."]];
const contractions=[[/\bI am\b/gi,"I'm"],[/\byou are\b/gi,"you're"],[/\bwe are\b/gi,"we're"],[/\bthey are\b/gi,"they're"],[/\bhe is\b/gi,"he's"],[/\bshe is\b/gi,"she's"],[/\bit is\b/gi,"it's"],[/\bis not\b/gi,"isn't"],[/\bare not\b/gi,"aren't"],[/\bdo not\b/gi,"don't"],[/\bdoes not\b/gi,"doesn't"],[/\bdid not\b/gi,"didn't"],[/\bcannot\b/gi,"can't"],[/\bwas not\b/gi,"wasn't"],[/\bwere not\b/gi,"weren't"]];
function variants(answer){const set=new Set([answer]); for(const [re,to] of contractions){for(const v of [...set])set.add(v.replace(re,to));}return [...set];}
catalog.en.A1=source.map(([title,formula,theory,mistake,raw,words],index)=>{
 const pairs=raw.split(';').map(x=>x.split('|'));const vocab=words.split(';');const id='en_mastery_v2_a1_'+String(index+1).padStart(2,'0');
 const [reading,question,correct,wrong1,wrong2,instruction]=contexts[index];
 const examples=pairs.slice(0,3).map(([en,ru])=>en+' — '+ru);
 const exercises=pairs.flatMap(([answer,ru],i)=>{
 const other=pairs.filter((_,j)=>j!==i).slice(0,3);
 const explanation=answer+' — '+ru+'. '+theory;
 return [
 {id:id+'_write_'+i,type:'translate',skill:'grammar',prompt:'Переведи на английский: '+ru,answer,accept:variants(answer),explanation,hint:formula},
 {id:id+'_order_'+i,type:'word_order',skill:'grammar',prompt:'Составь предложение: '+ru,words:answer.replace(/[.?!]$/,'').split(' '),answer,accept:variants(answer),explanation,hint:formula},
 {id:id+'_listen_'+i,type:'listening',skill:'listening',prompt:'Прослушай фразу '+(i+1)+' и выбери перевод.',audioText:answer,options:[ru,...other.map(p=>p[1])],answer:ru,explanation:answer+' — '+ru},
 {id:id+'_recognize_'+i,type:'choice',skill:'grammar',prompt:'Выбери английский вариант: '+ru,options:[answer,...other.map(p=>p[0])],answer,explanation,hint:formula}
 ];});
 exercises.push({id:id+'_read',type:'choice',skill:'reading',prompt:reading+'\n\n'+question,options:[correct,wrong1,wrong2],answer:correct,explanation:'Прочитай текст ещё раз. Правильный ответ: '+correct});
 const [speakEn,speakRu]=pairs[5];exercises.push({id:id+'_speak',type:'speaking',skill:'speaking',prompt:'Произнеси по-английски: '+speakRu,answer:speakEn,accept:variants(speakEn),explanation:speakEn+' — '+speakRu});
 const writingTask={title:'Самостоятельная практика',instruction,targetWords:12,focus:formula,modelAnswer:pairs.slice(0,3).map(p=>p[0].replace(/[.?!]?$/,'.')).join(' '),checklist:['Я использовал конструкцию урока.','Я написал собственные предложения.','Я проверил порядок слов и окончания.']};
 return {id,title,level:'A1',unitIndex:index,theory,vocab,reading,writingTask,canDo:'Применять правило «'+title+'» без готовых вариантов.',lessonGuide:{goal:'Научись самостоятельно строить предложения: '+title+'.',sections:[{title:'Правило',body:theory,formula,examples}],mistakes:[mistake]},exercises};
});
catalog.getLesson=function(language,level,unitIndex){return catalog[String(language||'').toLowerCase()]?.[String(level||'').toUpperCase()]?.[unitIndex]||null;};
})();