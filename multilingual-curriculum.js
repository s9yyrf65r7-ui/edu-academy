/* EDU Academy — multilingual A1 authoring pack.
   Original Russian-first lessons. CEFR A1 foundations for DE/ES/FR and HSK 1 foundations for ZH. */
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  const catalog = EDU.authoredCurriculum = EDU.authoredCurriculum || {};
  const make = (type,prompt,answer,extra={}) => ({type,prompt,answer,...extra});
  const choice = (prompt,answer,options,explanation,hint,hint2) => make('choice',prompt,answer,{options,explanation,hint,hint2});
  const fill = (prompt,answer,explanation,hint,hint2) => make('fill',prompt,answer,{explanation,hint,hint2});
  const translate = (prompt,answer,accept,explanation,hint,hint2) => make('translate',prompt,answer,{accept,explanation,hint,hint2});
  const order = (prompt,answer,words,explanation,hint,hint2) => make('word_order',prompt,answer,{words,explanation,hint,hint2});
  const speak = (prompt,answer,accept,explanation,hint,hint2) => make('speaking',prompt,answer,{accept,explanation,hint,hint2});
  const pack = {
    de: {
      title:'Немецкий A1', englishTitle:'German A1', locale:'de-DE',
      units:[
        {title:'Знакомство и первые фразы',englishTitle:'Hallo! First conversations',grammar:'Личные местоимения, sein, heißen, вопросы с wie и wo.',theory:'В немецком глагол меняется по лицам: ich bin, du bist, er/sie ist. Чтобы назвать имя, используйте heißen: Ich heiße Anna. Страна после aus: Ich komme aus Russland.',vocab:['Hallo — привет','Guten Morgen — доброе утро','Guten Tag — добрый день','Guten Abend — добрый вечер','Auf Wiedersehen — до свидания','ich — я','du — ты','heißen — называться','kommen — происходить, приезжать','aus — из'],dialogue:'A: Hallo! Wie heißt du? — Привет! Как тебя зовут?\nB: Ich heiße Anna. Und du? — Меня зовут Анна. А тебя?\nA: Ich bin Max. Woher kommst du? — Я Макс. Откуда ты?\nB: Ich komme aus Russland. — Я из России.',reading:'Anna ist 22 Jahre alt. Sie kommt aus Russland. Sie lernt Deutsch. Heute trifft sie Max. Sie sagen Hallo und sprechen miteinander.',exercises:[
          choice('Ich ___ Anna.',['bin','bist','ist','sind'][0],['bin','bist','ist','sind'],'Sein: ich bin.','Найди местоимение и подбери форму sein.','У ich своя форма глагола sein; исключи формы для du и er/sie.'),
          choice('Wie ___ du?','heißt',['heiße','heißt','heißen','seid'],'Вопрос к собеседнику: Wie heißt du?','Вспомни форму heißen для du.','Проверь, к какому лицу обращён вопрос.'),
          fill('Ich ___ aus Russland.','komme','Kommen с ich: ich komme.','Подлежащее ich требует форму первого лица.','Найди основу kommen и добавь окончание для ich.'),
          translate('Переведите: Меня зовут Анна.','Ich heiße Anna.',['Ich heiße Anna.','Mein Name ist Anna.'],'Для представления используют Ich heiße…','Выбери немецкий глагол со значением «называться».','Начни с Ich, затем поставь глагол и имя.'),
          order('Составьте предложение: Я из Германии.','Ich komme aus Deutschland.',['Ich','komme','aus','Deutschland'],'Порядок: подлежащее, глагол, остальные части.','В немецком личная форма глагола обычно стоит на втором месте.','Поставь Ich первым, а спрягаемый глагол — сразу после него.'),
          speak('Скажи по-немецки: «Добрый день! Меня зовут Анна».','Guten Tag! Ich heiße Anna.',['Guten Tag! Ich heiße Anna.','Guten Tag, ich heiße Anna.'],'Guten Tag — вежливое приветствие.','Произнеси сначала приветствие, затем фразу с Ich heiße.','В имени не нужен отдельный глагол sein: используй конструкцию с heißen.')
        ]},
        {title:'Семья и люди',englishTitle:'Family and people',grammar:'Артикли der/die/das, притяжательные mein/meine, haben.',theory:'Существительные в немецком пишутся с заглавной буквы. Артикль зависит от рода: der Vater, die Mutter, das Kind. Для «у меня есть» используйте ich habe; для принадлежности — mein Bruder, meine Schwester.',vocab:['die Familie — семья','der Vater — отец','die Mutter — мать','der Bruder — брат','die Schwester — сестра','das Kind — ребёнок','die Eltern — родители','mein — мой','meine — моя','haben — иметь'],dialogue:'A: Hast du Geschwister? — У тебя есть братья или сёстры?\nB: Ja, ich habe einen Bruder. — Да, у меня есть брат.\nA: Wie heißt er? — Как его зовут?\nB: Er heißt Paul. — Его зовут Пауль.',reading:'Das ist die Familie von Anna. Ihr Vater heißt Ivan und ihre Mutter heißt Maria. Anna hat einen Bruder. Er heißt Alex.',exercises:[
          choice('Das ist ___ Mutter.','meine',['mein','meine','meinen','meiner'],'Mutter — женского рода: meine Mutter.','Посмотри на род существительного Mutter.','Притяжательное слово согласуется с существительным, а не с владельцем.'),
          choice('Ich ___ einen Bruder.','habe',['habe','hast','hat','haben'],'С ich используется habe.','Вспомни спряжение haben.','Сравни формы ich, du и er/sie.'),
          fill('Meine ___ heißt Anna. (сестра)','Schwester','Schwester — сестра.','Нужно назвать члена семьи женского рода.','Это слово начинается на Schw-.'),
          translate('Переведите: У меня есть сестра.','Ich habe eine Schwester.',['Ich habe eine Schwester.'],'Haben + объект; Schwester женского рода.','Построй фразу от «Ich habe…».','Перед Schwester нужен неопределённый артикль женского рода.'),
          order('Составьте предложение: Мой отец работает.','Mein Vater arbeitet.',['Mein','Vater','arbeitet'],'В обычном предложении глагол стоит на втором месте.','Начни с притяжательного слова и члена семьи.','Спрягаемый глагол поставь вторым.'),
          speak('Скажи: «Это моя семья».','Das ist meine Familie.',['Das ist meine Familie.'],'Das ist… — «Это…».','Используй указательное Das и sein.','Familie — женского рода, поэтому притяжательная форма оканчивается на -e.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Es gibt, предлоги in/auf/unter, вопрос wo.',theory:'Es gibt означает «есть, имеется» и не меняется по числу. Для места используйте in (в), auf (на поверхности), unter (под), neben (рядом). Вопрос Wo? спрашивает о местоположении.',vocab:['das Haus — дом','die Wohnung — квартира','das Zimmer — комната','die Küche — кухня','das Bad — ванная','das Bett — кровать','der Tisch — стол','der Stuhl — стул','der Schrank — шкаф','neben — рядом'],dialogue:'A: Wo ist die Küche? — Где кухня?\nB: Die Küche ist neben dem Wohnzimmer. — Кухня рядом с гостиной.\nA: Gibt es einen Balkon? — Есть балкон?\nB: Ja, es gibt einen kleinen Balkon. — Да, есть небольшой балкон.',reading:'Meine Wohnung ist nicht groß. Es gibt ein Wohnzimmer, eine Küche und zwei Schlafzimmer. Das Bett steht im Schlafzimmer. Der Tisch steht in der Küche.',exercises:[
          choice('Das Buch liegt ___ dem Tisch.','auf',['auf','unter','zwischen','aus'],'Auf означает «на поверхности».','Представь, где лежит книга относительно стола.','Нужен предлог со значением «на».'),
          choice('___ gibt eine Küche.','Es',['Es','Er','Sie','Wir'],'Устойчивая конструкция Es gibt.','Вспомни выражение «имеется».','В этой конструкции используется безличное местоимение.'),
          fill('Das Bett ist im ___. (спальня)','Schlafzimmer','Schlafzimmer — спальня.','Подбери название комнаты для кровати.','Слово начинается на Schlaf-.'),
          translate('Переведите: Квартира маленькая.','Die Wohnung ist klein.',['Die Wohnung ist klein.'],'Wohnung — квартира; klein — маленький.','Сначала назови предмет, затем опиши его.','Не забудь артикль женского рода перед Wohnung.'),
          order('Составьте предложение: Стол стоит на кухне.','Der Tisch steht in der Küche.',['Der','Tisch','steht','in','der','Küche'],'Глагол stehen описывает расположение предмета.','Начни с предмета мебели.','После подлежащего поставь глагол stehen, затем место.'),
          speak('Скажи: «В моей квартире есть кухня».','In meiner Wohnung gibt es eine Küche.',['In meiner Wohnung gibt es eine Küche.'],'Es gibt вводит то, что имеется.','Начни с места: In meiner Wohnung…','Заверши конструкцией gibt es и названием комнаты.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Настоящее время регулярных действий, порядок слов, um + время.',theory:'Регулярные действия описываются Präsens: ich arbeite, du arbeitest, er arbeitet. Время с um: um sieben Uhr. В обычном повествовательном предложении спрягаемый глагол занимает вторую позицию.',vocab:['aufstehen — вставать','frühstücken — завтракать','arbeiten — работать','lernen — учиться','nach Hause — домой','morgens — по утрам','abends — по вечерам','heute — сегодня','um sieben Uhr — в семь часов','schlafen — спать'],dialogue:'A: Wann stehst du auf? — Когда ты встаёшь?\nB: Ich stehe um sieben Uhr auf. — Я встаю в семь.\nA: Arbeitest du heute? — Ты сегодня работаешь?\nB: Ja, ich arbeite bis fünf. — Да, я работаю до пяти.',reading:'Paul steht jeden Morgen um sieben Uhr auf. Er frühstückt und fährt zur Arbeit. Am Abend lernt er Deutsch und liest ein Buch.',exercises:[
          choice('Ich ___ jeden Morgen um sieben Uhr auf.','stehe',['stehe','stehst','steht','stehen'],'Отделяемая приставка auf- уходит в конец.','Подлежащее ich: выбери соответствующую форму stehen.','У глагола aufstehen приставка отделяется и ставится в конец.'),
          choice('Er ___ Deutsch.','lernt',['lerne','lernst','lernt','lernen'],'С er используется окончание -t.','Определи лицо: er.','В Präsens у третьего лица единственного числа типичное окончание -t.'),
          fill('Ich ___ um acht Uhr. (работать)','arbeite','Arbeiten с ich: arbeite.','Найди инфинитив arbeiten и подлежащее ich.','Удали -en и добавь окончание первого лица.'),
          translate('Переведите: Я учусь вечером.','Ich lerne am Abend.',['Ich lerne am Abend.'],'Am Abend — вечером.','Построй простое предложение с ich.','Поставь глагол на второе место, а время — после него.'),
          order('Составьте предложение: Она завтракает утром.','Sie frühstückt am Morgen.',['Sie','frühstückt','am','Morgen'],'Спрягаемый глагол стоит на втором месте.','Начни с Sie.','После подлежащего поставь форму глагола frühstücken.'),
          speak('Скажи: «Я работаю сегодня».','Ich arbeite heute.',['Ich arbeite heute.'],'Heute означает «сегодня».','Начни с Ich и используй arbeiten.','Спрягай глагол для ich.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Вежливые просьбы ich möchte, mögen, отрицание kein.',theory:'Для заказа используйте Ich möchte… (я хотел(а) бы) или Ein Wasser, bitte. Для отрицания существительного часто используется kein/keine: Ich habe keinen Kaffee. Вежливое bitte означает «пожалуйста».',vocab:['das Wasser — вода','der Kaffee — кофе','der Tee — чай','das Brot — хлеб','der Apfel — яблоко','der Salat — салат','die Speisekarte — меню','die Rechnung — счёт','möchten — хотеть (вежливо)','bitte — пожалуйста'],dialogue:'A: Guten Tag. Was möchten Sie? — Добрый день. Что желаете?\nB: Ich möchte einen Tee und einen Salat, bitte. — Я бы хотел чай и салат, пожалуйста.\nA: Noch etwas? — Что-нибудь ещё?\nB: Nein, danke. Die Rechnung, bitte. — Нет, спасибо. Счёт, пожалуйста.',reading:'Anna sitzt in einem Café. Sie bestellt einen Tee und ein Stück Kuchen. Der Tee ist heiß. Danach bezahlt sie die Rechnung.',exercises:[
          choice('Ich möchte ___ Kaffee.','einen',['ein','eine','einen','einem'],'Kaffee — мужской род; в винительном падеже einen.','Определи род слова Kaffee.','Это мужской род, а после möchte нужен Akkusativ.'),
          choice('Die ___, bitte. (счёт)','Rechnung',['Rechnung','Speisekarte','Küche','Familie'],'Rechnung — счёт.','Вспомни, что просят перед оплатой.','Это слово женского рода и начинается на Rechn-.'),
          fill('Ein Wasser, ___.','bitte','Bitte делает просьбу вежливой.','Вспомни стандартное слово в конце заказа.','Одно короткое слово со значением «пожалуйста».'),
          translate('Переведите: Я бы хотел чай.','Ich möchte einen Tee.',['Ich möchte einen Tee.'],'Ich möchte — я бы хотел.','Используй вежливую форму möchten.','Tee — мужского рода; после möchte нужен винительный падеж.'),
          order('Составьте заказ: Один салат, пожалуйста.','Einen Salat, bitte.',['Einen','Salat','bitte'],'Короткий заказ может состоять из объекта и bitte.','Начни с неопределённого артикля в нужной форме.','Salat — мужского рода; при заказе употребляется Akkusativ.'),
          speak('Скажи: «Счёт, пожалуйста».','Die Rechnung, bitte.',['Die Rechnung, bitte.'],'Это стандартная фраза в кафе.','Назови предмет, который нужен перед оплатой.','Используй существительное Rechnung с артиклем die.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Вопросы wo/wohin, предлоги nach/zu, модальный können.',theory:'Wo? — где, Wohin? — куда. Для направления в город обычно используют nach: nach Berlin. Для места назначения/человека часто zu: zum Bahnhof. Können помогает спросить о возможности: Können Sie mir helfen?',vocab:['der Bahnhof — вокзал','die Haltestelle — остановка','der Bus — автобус','der Zug — поезд','die Straße — улица','links — налево','rechts — направо','geradeaus — прямо','das Ticket — билет','helfen — помогать'],dialogue:'A: Entschuldigung, wo ist der Bahnhof? — Извините, где вокзал?\nB: Gehen Sie geradeaus und dann links. — Идите прямо, затем налево.\nA: Vielen Dank! — Большое спасибо!\nB: Bitte schön. — Пожалуйста.',reading:'Max fährt mit dem Bus ins Zentrum. Er kauft ein Ticket an der Haltestelle. Der Bahnhof ist neben dem großen Platz.',exercises:[
          choice('Wo ist ___ Bahnhof?','der',['der','die','das','den'],'Bahnhof — мужского рода.','Проверь род существительного Bahnhof.','В именительном падеже с вопросом Wo? здесь нужен определённый артикль мужского рода.'),
          choice('Gehen Sie ___. (прямо)','geradeaus',['links','rechts','geradeaus','zurück'],'Geradeaus — прямо.','Вспомни инструкцию, которая не меняет направление.','Слово состоит из gerade + aus.'),
          fill('Ich fahre ___ Berlin.','nach','С городами без артикля часто используется nach.','Это направление в город.','Выбери предлог направления, используемый перед названием города.'),
          translate('Переведите: Где остановка?','Wo ist die Haltestelle?',['Wo ist die Haltestelle?'],'Wo ist…? спрашивает о местоположении.','Начни с вопросительного слова «где».','Haltestelle — женского рода.'),
          order('Составьте просьбу: Вы можете мне помочь?','Können Sie mir helfen?',['Können','Sie','mir','helfen'],'Модальный глагол стоит первым в общем вопросе.','Вопрос начинается с Können.','После модального глагола поставь Sie, а смысловой глагол — в конец.'),
          speak('Скажи: «Идите прямо, пожалуйста».','Gehen Sie geradeaus, bitte.',['Gehen Sie geradeaus bitte.','Gehen Sie geradeaus, bitte.'],'Вежливая инструкция использует Sie.','Используй форму повелительного обращения на Sie.','Порядок: Gehen Sie + направление + bitte.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'mögen, gern, können, es ist.',theory:'Чтобы сказать, что нравится занятие, используйте gern с глаголом: Ich lese gern. Mögen употребляется с существительными: Ich mag Musik. Погоду описывают конструкцией Es ist… или Es regnet.',vocab:['die Musik — музыка','das Buch — книга','lesen — читать','spielen — играть','schwimmen — плавать','gern — охотно, нравится делать','das Wetter — погода','sonnig — солнечно','kalt — холодно','regnen — идти (о дожде)'],dialogue:'A: Was machst du gern? — Что ты любишь делать?\nB: Ich lese gern und höre Musik. — Я люблю читать и слушать музыку.\nA: Wie ist das Wetter heute? — Какая сегодня погода?\nB: Es ist sonnig, aber kalt. — Солнечно, но холодно.',reading:'Am Wochenende spielt Lisa Tennis. Danach liest sie ein Buch. Heute ist das Wetter sonnig. Am Abend hört sie Musik.',exercises:[
          choice('Ich ___ gern Bücher.','lese',['lese','liest','lesen','lest'],'С ich используется lese.','Найди подлежащее и глагол lesen.','Подлежащее ich требует окончание -e.'),
          choice('Heute ___ es kalt.','ist',['bin','bist','ist','sind'],'Безличное es сочетается с ist.','Подлежащее здесь es.','Вспомни форму sein для третьего лица.'),
          fill('Ich höre ___ gern. (музыка)','Musik','Musik — музыка.','Назови то, что можно слушать.','Слово начинается на M.'),
          translate('Переведите: Мне нравится плавать.','Ich schwimme gern.',['Ich schwimme gern.'],'Gern после глагола выражает удовольствие от действия.','Используй глагол schwimmen.','С ich глагол получает окончание первого лица.'),
          order('Составьте предложение: Сегодня идёт дождь.','Heute regnet es.',['Heute','regnet','es'],'В немецком безличное es обязательно в погодных выражениях.','Начни с Heute.','После обстоятельства времени поставь глагол, затем es.'),
          speak('Скажи: «Я люблю музыку».','Ich mag Musik.',['Ich mag Musik.'],'Mögen + существительное.','Используй mögen, а не gern + инфинитив.','С ich форма mögen — mag.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, Akkusativ, haben, простые советы с sollen.',theory:'В магазине спросите: Wie viel kostet das? — Сколько это стоит? Для самочувствия: Ich habe Kopfschmerzen — у меня болит голова. На уровне A1 важно уметь соединять знакомые фразы в короткий разговор.',vocab:['kaufen — покупать','kosten — стоить','teuer — дорогой','billig — дешёвый','die Größe — размер','die Hilfe — помощь','krank — больной','gesund — здоровый','Kopfschmerzen — головная боль','Wie viel kostet das? — Сколько это стоит?'],dialogue:'A: Wie viel kostet diese Tasche? — Сколько стоит эта сумка?\nB: Sie kostet zwanzig Euro. — Она стоит двадцать евро.\nA: Danke. Ich nehme sie. — Спасибо. Я её возьму.\nB: Gute Besserung! — Выздоравливайте! (в ответ на жалобу о здоровье)',reading:'Anna kauft eine Jacke. Sie fragt nach der Größe und dem Preis. Am Abend fühlt sie sich nicht gut und ruht sich aus.',exercises:[
          choice('Wie viel ___ das?','kostet',['kosten','kostet','koste','kostest'],'Das — третье лицо единственного числа.','Спроси о цене одного предмета.','Подлежащее das требует форму глагола для er/sie/es.'),
          choice('Ich habe ___. (головная боль)','Kopfschmerzen',['Kopfschmerzen','Wetter','Bahnhof','Schwester'],'Kopfschmerzen — головная боль.','Это слово описывает симптом.','Начинается на Kopf- (голова).'),
          fill('Die Tasche ist sehr ___. (дорогая)','teuer','Teuer — дорогой.','Подбери характеристику высокой цены.','Противоположность billig.'),
          translate('Переведите: Сколько это стоит?','Wie viel kostet das?',['Wie viel kostet das?'],'Устойчивый вопрос о цене.','Начни с Wie viel.','После вопросительного оборота поставь глагол kostet.'),
          order('Составьте предложение: Я покупаю куртку.','Ich kaufe eine Jacke.',['Ich','kaufe','eine','Jacke'],'Kaufen с ich: kaufe.','Начни с Ich.','Поставь глагол вторым, затем объект.'),
          speak('Скажи: «Мне нужна помощь».','Ich brauche Hilfe.',['Ich brauche Hilfe.'],'Brauchen означает «нуждаться».','Начни с Ich и используй brauchen.','После ich форма глагола оканчивается на -e.')
        ]}
      ]
    },
    es: {
      title:'Испанский A1',englishTitle:'Spanish A1',locale:'es-ES',
      units:[
        {title:'Приветствие и знакомство',englishTitle:'Hola! Introducing yourself',grammar:'Личные местоимения, ser, llamarse, вопросы cómo/de dónde.',theory:'Для имени используйте llamarse: Me llamo Ana. Для происхождения и национальности — ser: Soy de Rusia. В испанском местоимение часто опускается, потому что окончание глагола показывает лицо.',vocab:['hola — привет','buenos días — доброе утро','buenas tardes — добрый день','buenas noches — добрый вечер','adiós — до свидания','por favor — пожалуйста','gracias — спасибо','me llamo — меня зовут','ser — быть','de — из'],dialogue:'A: ¡Hola! ¿Cómo te llamas? — Привет! Как тебя зовут?\nB: Me llamo Ana. ¿Y tú? — Меня зовут Ана. А тебя?\nA: Soy Pablo. ¿De dónde eres? — Я Пабло. Откуда ты?\nB: Soy de Rusia. — Я из России.',reading:'Ana tiene veinte años. Es de Rusia y estudia español. Hoy conoce a Pablo. Se saludan y hablan un poco.',exercises:[
          choice('Yo ___ Ana.','soy',['soy','eres','es','somos'],'Ser: yo soy.','Найди местоимение yo.','У ser неправильное спряжение; выбери форму первого лица.'),
          choice('¿Cómo te ___?','llamas',['llamo','llamas','llama','llamamos'],'¿Cómo te llamas? — Как тебя зовут?','Вопрос обращён к tú.','Нужна форма llamarse для второго лица единственного числа.'),
          fill('Me ___ Ana.','llamo','Me llamo — меня зовут.','Вспомни устойчивую конструкцию для имени.','После me используй форму глагола llamarse для yo.'),
          translate('Переведите: Я из России.','Soy de Rusia.',['Soy de Rusia.'],'Ser + de указывает происхождение.','Начни с формы soy.','Для страны происхождения используй короткий предлог de.'),
          order('Составьте предложение: Меня зовут Карлос.','Me llamo Carlos.',['Me','llamo','Carlos'],'Me llamo — устойчивая конструкция.','Начни с возвратного местоимения me.','Поставь llamo после me, затем имя.'),
          speak('Скажи: «Доброе утро! Меня зовут Ана».','¡Buenos días! Me llamo Ana.',['Buenos días! Me llamo Ana.','¡Buenos días! Me llamo Ana.'],'Buenos días — утреннее приветствие.','Сначала поздоровайся, затем представься.','Используй Me llamo перед именем.')
        ]},
        {title:'Семья и описание людей',englishTitle:'Family and people',grammar:'tener, ser, прилагательные и согласование рода/числа.',theory:'Tener означает «иметь»: tengo, tienes, tiene. Прилагательные обычно согласуются с существительным: hermano alto, hermana alta. Для описания характера используйте ser: Mi madre es amable.',vocab:['la familia — семья','el padre — отец','la madre — мать','el hermano — брат','la hermana — сестра','los padres — родители','el hijo — сын','la hija — дочь','alto/alta — высокий/высокая','amable — добрый, любезный'],dialogue:'A: ¿Tienes hermanos? — У тебя есть братья или сёстры?\nB: Sí, tengo una hermana. — Да, у меня есть сестра.\nA: ¿Cómo es? — Какая она?\nB: Es amable y divertida. — Она добрая и весёлая.',reading:'Esta es la familia de Ana. Su madre es amable y su padre es alto. Ana tiene un hermano y una hermana.',exercises:[
          choice('Yo ___ una hermana.','tengo',['tengo','tienes','tiene','tenemos'],'Tener с yo: tengo.','Определи лицо yo.','Tener неправильный в первом лице: форма заканчивается на -go.'),
          choice('Mi hermana es ___.','alta',['alto','alta','altos','altas'],'Hermana — женский род.','Согласуй прилагательное с hermana.','Женская форма прилагательного обычно оканчивается на -a.'),
          fill('Mi ___ se llama Luis. (отец)','padre','Padre — отец.','Назови мужчину-родителя.','Слово начинается на p.'),
          translate('Переведите: У меня есть брат.','Tengo un hermano.',['Tengo un hermano.'],'Tengo — у меня есть; hermano — брат.','Начни с формы tener для yo.','Перед hermano мужского рода нужен un.'),
          order('Составьте предложение: Моя мама добрая.','Mi madre es amable.',['Mi','madre','es','amable'],'Ser связывает человека с характеристикой.','Начни с Mi madre.','Поставь форму es перед прилагательным.'),
          speak('Скажи: «Это моя семья».','Esta es mi familia.',['Esta es mi familia.'],'Esta es… — это… (женский род).','Используй указательное esta.','Familia — женского рода.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Hay, estar, предлоги en/debajo de/al lado de.',theory:'Hay означает «есть/имеется» и не меняется: Hay una mesa. Estar описывает расположение: La mesa está en la cocina. En — в/на, debajo de — под, al lado de — рядом.',vocab:['la casa — дом','el apartamento — квартира','la habitación — комната','la cocina — кухня','el baño — ванная','la cama — кровать','la mesa — стол','la silla — стул','la puerta — дверь','al lado de — рядом с'],dialogue:'A: ¿Dónde está la cocina? — Где кухня?\nB: Está al lado del salón. — Она рядом с гостиной.\nA: ¿Hay un balcón? — Есть балкон?\nB: Sí, hay un balcón pequeño. — Да, есть маленький балкон.',reading:'Mi apartamento es pequeño. Hay una cocina, un baño y dos habitaciones. La cama está en el dormitorio y la mesa está en la cocina.',exercises:[
          choice('___ una mesa en la cocina.','Hay',['Hay','Está','Es','Son'],'Hay вводит наличие предмета.','Здесь говорится, что предмет существует.','Выбери безличную форму «есть».'),
          choice('La cama está ___ el dormitorio.','en',['en','de','a','por'],'En означает «в».','Нужно обозначить местоположение внутри комнаты.','Выбери базовый предлог места.'),
          fill('La ___ está en la cocina. (стол)','mesa','Mesa — стол.','Назови предмет, за которым едят.','Слово женского рода, начинается на m.'),
          translate('Переведите: Моя квартира маленькая.','Mi apartamento es pequeño.',['Mi apartamento es pequeño.'],'Apartamento — мужского рода; pequeño согласуется с ним.','Начни с Mi apartamento.','Используй ser для постоянной характеристики.'),
          order('Составьте предложение: Книга на столе.','El libro está en la mesa.',['El','libro','está','en','la','mesa'],'Estar описывает расположение.','Начни с предмета и выбери глагол места.','После está укажи предлог и поверхность.'),
          speak('Скажи: «В доме есть кухня».','Hay una cocina en la casa.',['Hay una cocina en la casa.'],'Hay означает «есть».','Начни с hay.','Добавь предмет с артиклем и место en la casa.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Presente de indicativo, возвратные глаголы, время.',theory:'Настоящее время описывает привычки: trabajo, estudias, vive. Возвратные глаголы используют местоимение me/te/se: me levanto — я встаю. Время: a las siete — в семь часов.',vocab:['levantarse — вставать','desayunar — завтракать','trabajar — работать','estudiar — учиться','dormir — спать','por la mañana — утром','por la tarde — днём/вечером','hoy — сегодня','a las siete — в семь','todos los días — каждый день'],dialogue:'A: ¿A qué hora te levantas? — Во сколько ты встаёшь?\nB: Me levanto a las siete. — Я встаю в семь.\nA: ¿Trabajas hoy? — Ты сегодня работаешь?\nB: Sí, trabajo hasta las cinco. — Да, я работаю до пяти.',reading:'Pablo se levanta a las siete. Desayuna y va al trabajo. Por la tarde estudia español y escucha música.',exercises:[
          choice('Yo ___ a las siete. (встаю)','me levanto',['me levanto','te levantas','se levanta','nos levantamos'],'Для yo: me levanto.','Подлежащее yo, действие возвратное.','Используй местоимение me и форму глагола для yo.'),
          choice('Ella ___ español.','estudia',['estudio','estudias','estudia','estudian'],'Ella соответствует третьему лицу.','Найди форму для ella.','У глаголов на -ar для ella окончание -a.'),
          fill('Yo ___ en una oficina. (работаю)','trabajo','Trabajar с yo: trabajo.','Подлежащее yo.','У глагола на -ar окончание первого лица -o.'),
          translate('Переведите: Я завтракаю утром.','Desayuno por la mañana.',['Desayuno por la mañana.'],'Por la mañana — утром.','Используй глагол desayunar.','Для yo у правильного глагола на -ar окончание -o.'),
          order('Составьте предложение: Я учусь каждый день.','Estudio todos los días.',['Estudio','todos','los','días'],'Местоимение yo можно опустить.','Начни с формы глагола estudiar.','Добавь выражение частотности в конце.'),
          speak('Скажи: «Я встаю в семь».','Me levanto a las siete.',['Me levanto a las siete.'],'A las siete — в семь часов.','Начни с возвратного местоимения me.','После me поставь форму levanto.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Артикли, quiero, me gusta, вежливый заказ.',theory:'Quiero означает «я хочу», а me gusta — «мне нравится». Для заказа: Quiero un café, por favor. С исчисляемыми существительными используйте un/una; прилагательное обычно стоит после существительного.',vocab:['el agua — вода','el café — кофе','el té — чай','el pan — хлеб','la manzana — яблоко','la ensalada — салат','el menú — меню','la cuenta — счёт','querer — хотеть','por favor — пожалуйста'],dialogue:'A: Buenos días. ¿Qué desea? — Доброе утро. Что желаете?\nB: Quiero un té y una ensalada, por favor. — Я хочу чай и салат, пожалуйста.\nA: ¿Algo más? — Что-нибудь ещё?\nB: No, gracias. La cuenta, por favor. — Нет, спасибо. Счёт, пожалуйста.',reading:'Ana está en una cafetería. Pide un té y una ensalada. El té está caliente. Después paga la cuenta.',exercises:[
          choice('Quiero ___ café.','un',['un','una','unos','unas'],'Café — мужского рода.','Определи род существительного café.','Для мужского рода в единственном числе используется un.'),
          choice('La ___, por favor. (счёт)','cuenta',['cuenta','cocina','cama','calle'],'Cuenta — счёт.','Это просят перед оплатой.','Слово начинается на cuen-.'),
          fill('Me ___ el té. (нравится)','gusta','Me gusta — мне нравится.','Вспомни конструкцию выражения предпочтения.','После me используй форму gusta для одного предмета.'),
          translate('Переведите: Я хочу воду, пожалуйста.','Quiero agua, por favor.',['Quiero agua, por favor.'],'Quiero — хочу; agua — вода.','Начни с quiero.','В этой фразе перед agua обычно артикль не нужен.'),
          order('Составьте заказ: Один чай, пожалуйста.','Un té, por favor.',['Un','té','por','favor'],'Короткий заказ: предмет + por favor.','Начни с артикля мужского рода.','Добавь té и вежливое por favor.'),
          speak('Скажи: «Счёт, пожалуйста».','La cuenta, por favor.',['La cuenta, por favor.'],'Стандартная фраза в кафе.','Назови то, что нужно перед оплатой.','Cuenta — существительное женского рода.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Hay/estar, ir a, повелительные инструкции.',theory:'Для направления используйте ir a: Voy al centro. Местоположение — estar: El banco está aquí. Для простых инструкций: gira a la izquierda (поверни налево), sigue recto (иди прямо).',vocab:['la estación — станция/вокзал','la parada — остановка','el autobús — автобус','el tren — поезд','la calle — улица','a la izquierda — налево','a la derecha — направо','todo recto — прямо','el billete — билет','el centro — центр'],dialogue:'A: Perdón, ¿dónde está la estación? — Извините, где вокзал?\nB: Sigue todo recto y gira a la derecha. — Идите прямо и поверните направо.\nA: ¡Muchas gracias! — Большое спасибо!\nB: De nada. — Не за что.',reading:'Pablo va al centro en autobús. Compra un billete en la parada. La estación está cerca de la plaza.',exercises:[
          choice('¿Dónde ___ la estación?','está',['hay','está','es','son'],'Estar указывает местоположение конкретного объекта.','Здесь спрашивают, где находится вокзал.','Нужен глагол местоположения, а не наличия.'),
          choice('Gira a la ___. (налево)','izquierda',['izquierda','derecha','calle','estación'],'Izquierda — левая сторона.','Вспомни пару izquierda/derecha.','Нужно направление, противоположное derecha.'),
          fill('Voy ___ centro.','al','A + el сокращается в al.','Перед centro используется a + el.','Соедини предлог a и артикль el.'),
          translate('Переведите: Где автобусная остановка?','¿Dónde está la parada de autobús?',['¿Dónde está la parada de autobús?'],'Dónde está — где находится.','Начни с вопросительного слова dónde.','Используй estar и существительное parada.'),
          order('Составьте предложение: Я еду на вокзал.','Voy a la estación.',['Voy','a','la','estación'],'Ir в первом лице — voy.','Начни с формы voy.','Для направления используй a и артикль la.'),
          speak('Скажи: «Идите прямо».','Sigue todo recto.',['Sigue todo recto.','Sigue recto.'],'Sigue recto — иди прямо.','Используй повелительную форму seguir.','Заверши выражением направления recto.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'gustar, jugar, hacer, estar + прилагательное.',theory:'Me gusta + существительное или инфинитив: Me gusta leer. Для погоды используют hace frío/calor и está nublado. Играть в спорт: jugar al fútbol; музыкальный инструмент: tocar la guitarra.',vocab:['leer — читать','escuchar música — слушать музыку','jugar — играть','nadar — плавать','el deporte — спорт','el tiempo — погода','hace frío — холодно','hace calor — жарко','soleado — солнечный','llover — идти (о дожде)'],dialogue:'A: ¿Qué te gusta hacer? — Что тебе нравится делать?\nB: Me gusta leer y escuchar música. — Мне нравится читать и слушать музыку.\nA: ¿Qué tiempo hace hoy? — Какая сегодня погода?\nB: Hace sol, pero hace frío. — Солнечно, но холодно.',reading:'Los sábados Ana juega al tenis. Después lee un libro. Hoy hace sol y por la tarde escucha música.',exercises:[
          choice('Me ___ leer.','gusta',['gusto','gustas','gusta','gustan'],'С инфинитивом gustar используется gusta.','После me стоит инфинитив leer.','Когда нравится действие в форме инфинитива, выбери форму единственного числа.'),
          choice('Hoy hace ___. (холодно)','frío',['frío','calor','sol','lluvia'],'Hace frío — холодно.','Вспомни выражение для низкой температуры.','Это противоположность hace calor.'),
          fill('Me gusta escuchar ___. (музыку)','música','Música — музыка.','Что можно слушать?','Слово начинается на m.'),
          translate('Переведите: Мне нравится плавать.','Me gusta nadar.',['Me gusta nadar.'],'Me gusta + инфинитив.','Используй конструкцию me gusta.','После gusta поставь инфинитив nadar.'),
          order('Составьте предложение: Сегодня солнечно.','Hoy está soleado.',['Hoy','está','soleado'],'Для описания погоды можно использовать estar + прилагательное.','Начни с Hoy.','После está поставь прилагательное soleado.'),
          speak('Скажи: «Я люблю слушать музыку».','Me gusta escuchar música.',['Me gusta escuchar música.'],'Me gusta expresar предпочтение.','Начни с Me gusta.','После gusta используй инфинитив escuchar.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, necesitar, tener, базовые жалобы о здоровье.',theory:'В магазине спросите ¿Cuánto cuesta? — Сколько стоит? Для потребностей: Necesito una talla más grande. Самочувствие: Tengo dolor de cabeza. На уровне A1 важно объединять знакомые фразы в короткие практические диалоги.',vocab:['comprar — покупать','costar — стоить','barato/barata — дешёвый/дешёвая','caro/cara — дорогой/дорогая','la talla — размер','necesitar — нуждаться','enfermo/enferma — больной/больная','sano/sana — здоровый/здоровая','dolor de cabeza — головная боль','¿Cuánto cuesta? — Сколько стоит?'],dialogue:'A: ¿Cuánto cuesta esta camisa? — Сколько стоит эта рубашка?\nB: Cuesta veinte euros. — Она стоит двадцать евро.\nA: ¿Tiene una talla más grande? — У вас есть размер побольше?\nB: Sí, aquí tiene. — Да, вот.',reading:'Ana compra una camisa. Pregunta por el precio y la talla. Por la noche tiene dolor de cabeza y descansa en casa.',exercises:[
          choice('¿Cuánto ___ esta camisa?','cuesta',['cuesto','cuestas','cuesta','cuestan'],'Camisa — единственное число, третье лицо.','Спроси цену одной рубашки.','Подлежащее esta camisa требует форму для ella.'),
          choice('Tengo dolor de ___.','cabeza',['cabeza','cocina','calle','cuenta'],'Dolor de cabeza — головная боль.','Назови часть тела, которая болит.','Устойчивое выражение начинается с dolor de…'),
          fill('Necesito una ___. (размер)','talla','Talla — размер одежды.','Это слово спрашивают при примерке.','Слово начинается на t.'),
          translate('Переведите: Сколько это стоит?','¿Cuánto cuesta?',['¿Cuánto cuesta?'],'Вопрос о цене.','Начни с cuánto.','Используй глагол costar в форме для одного предмета.'),
          order('Составьте предложение: Я покупаю хлеб.','Compro pan.',['Compro','pan'],'Местоимение yo можно опустить.','Начни с формы comprar для yo.','Правильный глагол на -ar с yo заканчивается на -o.'),
          speak('Скажи: «Мне нужна помощь».','Necesito ayuda.',['Necesito ayuda.'],'Necesito — мне нужно.','Начни с формы necesitar для yo.','Добавь существительное ayuda.')
        ]}
      ]
    },
    fr: {
      title:'Французский A1',englishTitle:'French A1',locale:'fr-FR',
      units:[
        {title:'Приветствие и знакомство',englishTitle:'Bonjour! Introducing yourself',grammar:'Être, s’appeler, личные местоимения, вопросы comment/où.',theory:'Для имени используйте Je m’appelle… Для происхождения — Je viens de… Глагол être: je suis, tu es, il/elle est. Во французском написание и произношение часто отличаются, поэтому слушайте фразы целиком.',vocab:['bonjour — здравствуйте','salut — привет','bonsoir — добрый вечер','au revoir — до свидания','merci — спасибо','s’il vous plaît — пожалуйста','je — я','tu — ты','je m’appelle — меня зовут','venir de — быть родом из'],dialogue:'A: Bonjour ! Comment tu t’appelles ? — Здравствуйте! Как тебя зовут?\nB: Je m’appelle Anna. Et toi ? — Меня зовут Анна. А тебя?\nA: Je suis Paul. Tu viens d’où ? — Я Поль. Откуда ты?\nB: Je viens de Russie. — Я из России.',reading:'Anna a vingt ans. Elle vient de Russie et elle apprend le français. Aujourd’hui, elle rencontre Paul. Ils se saluent et parlent un peu.',exercises:[
          choice('Je ___ Anna.','suis',['suis','es','est','sommes'],'Être: je suis.','Найди местоимение je.','Выбери форму être для первого лица.'),
          choice('Comment tu t’___ ?','appelles',['appelle','appelles','appelons','appelez'],'Tu t’appelles — тебя зовут.','Вопрос обращён к tu.','Глагол s’appeler для tu оканчивается на -es.'),
          fill('Je ___ de Russie. (приезжаю/родом)','viens','Venir с je: je viens.','Подлежащее je.','Вспомни неправильную форму venir для je.'),
          translate('Переведите: Меня зовут Анна.','Je m’appelle Anna.',['Je m’appelle Anna.','Je m appelle Anna.'],'Je m’appelle — стандартное представление.','Используй возвратную конструкцию s’appeler.','Начни с Je m’, затем глагол appeller в форме je.'),
          order('Составьте предложение: Я из Франции.','Je viens de France.',['Je','viens','de','France'],'Venir de обозначает происхождение.','Начни с Je.','После формы viens поставь de и страну.'),
          speak('Скажи: «Здравствуйте! Меня зовут Анна».','Bonjour ! Je m’appelle Anna.',['Bonjour ! Je m’appelle Anna.','Bonjour, je m’appelle Anna.'],'Bonjour — нейтральное вежливое приветствие.','Сначала поздоровайся, затем представься.','Используй Je m’appelle перед именем.')
        ]},
        {title:'Семья и описание людей',englishTitle:'Family and people',grammar:'Avoir, être, притяжательные mon/ma/mes, согласование прилагательных.',theory:'Avoir означает «иметь»: j’ai, tu as, il/elle a. Притяжательное слово согласуется с существительным: mon frère, ma sœur, mes parents. Прилагательные часто меняют окончание по роду и числу.',vocab:['la famille — семья','le père — отец','la mère — мать','le frère — брат','la sœur — сестра','les parents — родители','le fils — сын','la fille — дочь','grand/grande — высокий/большой','gentil/gentille — добрый/добрая'],dialogue:'A: Tu as des frères et sœurs ? — У тебя есть братья и сёстры?\nB: Oui, j’ai une sœur. — Да, у меня есть сестра.\nA: Elle est comment ? — Какая она?\nB: Elle est gentille et drôle. — Она добрая и весёлая.',reading:'Voici la famille d’Anna. Sa mère est gentille et son père est grand. Anna a un frère et une sœur.',exercises:[
          choice('J’___ une sœur.','ai',['ai','as','a','avons'],'Avoir с je: j’ai.','Определи лицо je.','Вспомни короткую форму avoir для первого лица.'),
          choice('Ma sœur est ___.','grande',['grand','grande','grands','grandes'],'Sœur — женский род.','Согласуй прилагательное с sœur.','Для женского рода часто добавляется -e.'),
          fill('Mon ___ s’appelle Paul. (брат)','frère','Frère — брат.','Назови мужчину из семьи.','Слово с ударением grave на è.'),
          translate('Переведите: У меня есть брат.','J’ai un frère.',['J’ai un frère.','J ai un frère.'],'J’ai — у меня есть; un frère — брат.','Начни с avoir в форме je.','Перед frère мужского рода нужен un.'),
          order('Составьте предложение: Моя мама добрая.','Ma mère est gentille.',['Ma','mère','est','gentille'],'Être связывает человека с характеристикой.','Начни с Ma mère.','После est поставь прилагательное в женском роде.'),
          speak('Скажи: «Это моя семья».','C’est ma famille.',['C’est ma famille.','C est ma famille.'],'C’est — это.','Начни с C’est.','Famille — женского рода, используй ma.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Il y a, être, предлоги dans/sur/sous/à côté de.',theory:'Il y a означает «есть, имеется». Être описывает расположение: Le livre est sur la table. Dans — внутри, sur — на, sous — под, à côté de — рядом с.',vocab:['la maison — дом','l’appartement — квартира','la chambre — комната/спальня','la cuisine — кухня','la salle de bains — ванная','le lit — кровать','la table — стол','la chaise — стул','la porte — дверь','à côté de — рядом с'],dialogue:'A: Où est la cuisine ? — Где кухня?\nB: Elle est à côté du salon. — Она рядом с гостиной.\nA: Il y a un balcon ? — Есть балкон?\nB: Oui, il y a un petit balcon. — Да, есть небольшой балкон.',reading:'Mon appartement est petit. Il y a une cuisine, une salle de bains et deux chambres. Le lit est dans la chambre et la table est dans la cuisine.',exercises:[
          choice('Il ___ une table dans la cuisine.','y a',['y a','est','sont','ai'],'Il y a выражает наличие.','Здесь говорится, что предмет имеется.','Выбери устойчивую конструкцию «есть».'),
          choice('Le livre est ___ la table.','sur',['sur','sous','dans','de'],'Sur — на поверхности.','Представь положение книги.','Нужен предлог «на», не «под» и не «в».'),
          fill('Le ___ est dans la chambre. (кровать)','lit','Lit — кровать.','Назови предмет, на котором спят.','Короткое слово из трёх букв.'),
          translate('Переведите: Моя квартира маленькая.','Mon appartement est petit.',['Mon appartement est petit.'],'Appartement — мужского рода; petit согласуется с ним.','Начни с Mon appartement.','Используй être и прилагательное мужского рода.'),
          order('Составьте предложение: Стол на кухне.','La table est dans la cuisine.',['La','table','est','dans','la','cuisine'],'Être + предлог места.','Начни с предмета мебели.','После est укажи место через dans.'),
          speak('Скажи: «В доме есть кухня».','Il y a une cuisine dans la maison.',['Il y a une cuisine dans la maison.'],'Il y a вводит существование предмета.','Начни с Il y a.','Добавь une cuisine и место dans la maison.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Présent, глаголы на -er, se lever, à + время.',theory:'Большинство глаголов на -er в настоящем времени: je travaille, tu travailles, il travaille. Возвратный глагол se lever: je me lève. Время: à sept heures — в семь часов.',vocab:['se lever — вставать','prendre le petit-déjeuner — завтракать','travailler — работать','étudier — учиться','dormir — спать','le matin — утром','le soir — вечером','aujourd’hui — сегодня','à sept heures — в семь часов','tous les jours — каждый день'],dialogue:'A: À quelle heure tu te lèves ? — Во сколько ты встаёшь?\nB: Je me lève à sept heures. — Я встаю в семь.\nA: Tu travailles aujourd’hui ? — Ты сегодня работаешь?\nB: Oui, jusqu’à cinq heures. — Да, до пяти.',reading:'Paul se lève à sept heures. Il prend son petit-déjeuner et va au travail. Le soir, il étudie le français et lit un livre.',exercises:[
          choice('Je ___ à sept heures. (встаю)','me lève',['me lève','te lèves','se lève','nous levons'],'Se lever с je: je me lève.','Подлежащее je и возвратный глагол.','Нужно местоимение me и форма глагола для je.'),
          choice('Elle ___ le français.','étudie',['étudie','étudies','étudions','étudiez'],'Elle — третье лицо единственного числа.','Найди форму для elle.','Для глаголов на -er у elle окончание -e, хотя оно часто не слышно.'),
          fill('Je ___ dans un bureau. (работаю)','travaille','Travailler с je: travaille.','Подлежащее je.','Глагол на -er: основа travaill- плюс окончание je.'),
          translate('Переведите: Я завтракаю утром.','Je prends le petit-déjeuner le matin.',['Je prends le petit-déjeuner le matin.'],'Prendre le petit-déjeuner — завтракать.','Используй глагол prendre.','Вспомни неправильную форму prendre для je.'),
          order('Составьте предложение: Я учусь каждый день.','J’étudie tous les jours.',['J’étudie','tous','les','jours'],'Местоимение je сокращается перед гласной.','Начни с формы J’étudie.','Добавь выражение частотности в конце.'),
          speak('Скажи: «Я встаю в семь».','Je me lève à sept heures.',['Je me lève à sept heures.'],'À sept heures — в семь часов.','Начни с Je me…','Используй возвратную форму se lever.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Articles un/une/du/de la, vouloir, je voudrais.',theory:'Для заказа используйте Je voudrais… — «я бы хотел(а)». Частичные артикли du/de la обозначают неопределённое количество: du pain, de la salade. Вежливое s’il vous plaît — пожалуйста.',vocab:['l’eau — вода','le café — кофе','le thé — чай','le pain — хлеб','la pomme — яблоко','la salade — салат','le menu — меню','l’addition — счёт','je voudrais — я бы хотел(а)','s’il vous plaît — пожалуйста'],dialogue:'A: Bonjour. Vous désirez ? — Здравствуйте. Что желаете?\nB: Je voudrais un thé et une salade, s’il vous plaît. — Я бы хотел чай и салат, пожалуйста.\nA: Autre chose ? — Что-нибудь ещё?\nB: Non, merci. L’addition, s’il vous plaît. — Нет, спасибо. Счёт, пожалуйста.',reading:'Anna est dans un café. Elle commande un thé et une salade. Le thé est chaud. Après, elle paie l’addition.',exercises:[
          choice('Je voudrais ___ café.','un',['un','une','du','des'],'Café — мужского рода, исчисляемый предмет.','Определи род café.','Для одного предмета мужского рода нужен un.'),
          choice('L’___, s’il vous plaît. (счёт)','addition',['addition','cuisine','chambre','famille'],'Addition — счёт.','Это просят перед оплатой.','Слово начинается на add-.'),
          fill('Je voudrais ___ thé. (чай)','un','Thé — мужского рода.','Подбери артикль к слову thé.','Для одного предмета мужского рода используй un.'),
          translate('Переведите: Я бы хотел воду, пожалуйста.','Je voudrais de l’eau, s’il vous plaît.',['Je voudrais de l’eau, s’il vous plaît.','Je voudrais de l eau, s il vous plaît.'],'Je voudrais — вежливая просьба.','Начни с Je voudrais.','Для неисчисляемого eau используется de l’.'),
          order('Составьте заказ: Один чай, пожалуйста.','Un thé, s’il vous plaît.',['Un','thé','s’il','vous','plaît'],'Предмет + вежливая формула.','Начни с артикля и напитка.','Заверши формулой s’il vous plaît.'),
          speak('Скажи: «Счёт, пожалуйста».','L’addition, s’il vous plaît.',['L’addition, s’il vous plaît.','L addition, s il vous plaît.'],'Стандартная фраза в кафе.','Назови то, что нужно перед оплатой.','Используй l’ перед addition.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Aller à, être, вопросы où, повелительные инструкции.',theory:'Aller: je vais, tu vas, il/elle va. Направление: Je vais à la gare. Местоположение: La gare est ici. Для инструкций: tournez à gauche (поверните налево), allez tout droit (идите прямо).',vocab:['la gare — вокзал','l’arrêt — остановка','le bus — автобус','le train — поезд','la rue — улица','à gauche — налево','à droite — направо','tout droit — прямо','le billet — билет','le centre-ville — центр города'],dialogue:'A: Excusez-moi, où est la gare ? — Извините, где вокзал?\nB: Allez tout droit, puis tournez à gauche. — Идите прямо, затем поверните налево.\nA: Merci beaucoup ! — Большое спасибо!\nB: Je vous en prie. — Пожалуйста.',reading:'Paul va au centre-ville en bus. Il achète un billet à l’arrêt. La gare est près de la grande place.',exercises:[
          choice('Je ___ à la gare.','vais',['vais','vas','va','allons'],'Aller с je: je vais.','Подлежащее je.','Вспомни неправильную форму aller для первого лица.'),
          choice('Tournez à ___. (направо)','droite',['gauche','droite','rue','gare'],'Droite — правая сторона.','Вспомни пару gauche/droite.','Нужно направление, противоположное gauche.'),
          fill('Je vais ___ centre-ville.','au','À + le сокращается в au.','Перед centre-ville используется à + le.','Соедини предлог à и артикль le.'),
          translate('Переведите: Где вокзал?','Où est la gare ?',['Où est la gare ?','Ou est la gare ?'],'Où est…? спрашивает о местоположении.','Начни с вопросительного слова «где».','Используй être и существительное gare.'),
          order('Составьте предложение: Я еду на автобусе.','Je vais en bus.',['Je','vais','en','bus'],'Для транспорта используется en bus.','Начни с Je vais.','Добавь устойчивое выражение транспорта.'),
          speak('Скажи: «Идите прямо».','Allez tout droit.',['Allez tout droit.'],'Allez — вежливая форма aller.','Используй обращение на vous.','После allez поставь направление tout droit.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'Aimer + infinitif, faire, il fait, il pleut.',theory:'После aimer можно поставить инфинитив: J’aime lire. Для погоды: il fait chaud/froid, il pleut. Для предпочтений с существительным: J’aime la musique. Не забывайте артикли перед существительными.',vocab:['lire — читать','écouter de la musique — слушать музыку','jouer — играть','nager — плавать','le sport — спорт','le temps — погода','il fait froid — холодно','il fait chaud — жарко','ensoleillé — солнечный','pleuvoir — идти (о дожде)'],dialogue:'A: Qu’est-ce que tu aimes faire ? — Что ты любишь делать?\nB: J’aime lire et écouter de la musique. — Я люблю читать и слушать музыку.\nA: Quel temps fait-il aujourd’hui ? — Какая сегодня погода?\nB: Il fait beau, mais froid. — Хорошая, но холодная погода.',reading:'Le samedi, Anna joue au tennis. Ensuite, elle lit un livre. Aujourd’hui, il fait beau et elle écoute de la musique.',exercises:[
          choice('J’aime ___ des livres.','lire',['lire','lis','lit','lu'],'После aimer можно использовать инфинитив.','После j’aime назови действие.','Оставь глагол в начальной форме.'),
          choice('Aujourd’hui, il fait ___. (холодно)','froid',['froid','chaud','soleil','pluie'],'Il fait froid — холодно.','Вспомни выражение для низкой температуры.','Это противоположность il fait chaud.'),
          fill('J’écoute de la ___. (музыка)','musique','Musique — музыка.','Что можно слушать?','Слово начинается на m.'),
          translate('Переведите: Мне нравится плавать.','J’aime nager.',['J’aime nager.','J aime nager.'],'Aimer + infinitif.','Начни с J’aime.','После aimer используй инфинитив nager.'),
          order('Составьте предложение: Сегодня идёт дождь.','Aujourd’hui, il pleut.',['Aujourd’hui','il','pleut'],'Il pleut — безличная конструкция.','Начни с обстоятельства времени.','Заверши конструкцией с il.'),
          speak('Скажи: «Я люблю музыку».','J’aime la musique.',['J’aime la musique.','J aime la musique.'],'С существительным musique нужен артикль.','Начни с J’aime.','Добавь la перед musique.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, vouloir, avoir mal à, базовые описания.',theory:'В магазине спросите Combien ça coûte ? — Сколько это стоит? Для боли: J’ai mal à la tête — у меня болит голова. На уровне A1 важно уметь попросить нужный размер, назвать цену и кратко описать самочувствие.',vocab:['acheter — покупать','coûter — стоить','cher/chère — дорогой/дорогая','pas cher — недорогой','la taille — размер','avoir besoin de — нуждаться в','malade — больной','en bonne santé — здоровый','avoir mal à la tête — болит голова','Combien ça coûte ? — Сколько это стоит?'],dialogue:'A: Combien coûte cette chemise ? — Сколько стоит эта рубашка?\nB: Elle coûte vingt euros. — Она стоит двадцать евро.\nA: Vous avez une autre taille ? — У вас есть другой размер?\nB: Oui, bien sûr. — Да, конечно.',reading:'Anna achète une chemise. Elle demande le prix et la taille. Le soir, elle a mal à la tête et se repose à la maison.',exercises:[
          choice('Combien ___ cette chemise ?','coûte',['coûte','coûtes','coûtons','coûtez'],'Cette chemise — третье лицо единственного числа.','Спроси цену одной рубашки.','Подлежащее женского рода в единственном числе требует форму elle.'),
          choice('J’ai mal à la ___. (голова)','tête',['tête','gare','table','porte'],'Avoir mal à la tête — болит голова.','Назови часть тела.','Устойчивое выражение начинается с avoir mal à la…'),
          fill('Je voudrais une autre ___. (размер)','taille','Taille — размер.','Это спрашивают при примерке.','Слово начинается на t.'),
          translate('Переведите: Сколько это стоит?','Combien ça coûte ?',['Combien ça coûte ?','Combien ca coute ?'],'Вопрос о цене.','Начни с Combien.','Используй ça и форму coûte.'),
          order('Составьте предложение: Я покупаю хлеб.','J’achète du pain.',['J’achète','du','pain'],'Acheter с je: j’achète.','Начни с глагола acheter в форме je.','Для хлеба как продукта используется du.'),
          speak('Скажи: «Мне нужна помощь».','J’ai besoin d’aide.',['J’ai besoin d’aide.','J ai besoin d aide.'],'Avoir besoin de — нуждаться.','Начни с J’ai besoin.','Перед aide используй d’.')
        ]}
      ]
    },
    zh: {
      title:'Китайский HSK 1',englishTitle:'Chinese HSK 1',locale:'zh-CN',
      units:[
        {title:'Приветствие и знакомство',englishTitle:'你好! First conversations',grammar:'你好, 我, 你, 叫, 是, 吗; порядок слов SVO.',theory:'Китайское предложение обычно строится как «кто + действие + объект». 你好 (nǐ hǎo) — привет. 我叫… (wǒ jiào…) — меня зовут… Вопрос да/нет часто образуется частицей 吗 (ma) в конце.',vocab:['你好 (nǐ hǎo) — привет','您好 (nín hǎo) — здравствуйте (вежливо)','再见 (zàijiàn) — до свидания','谢谢 (xièxie) — спасибо','请 (qǐng) — пожалуйста','我 (wǒ) — я','你 (nǐ) — ты','叫 (jiào) — зваться','是 (shì) — быть','吗 (ma) — вопросительная частица'],dialogue:'A: 你好！你叫什么名字？(Nǐ hǎo! Nǐ jiào shénme míngzi?) — Привет! Как тебя зовут?\nB: 我叫安娜。(Wǒ jiào Ānnà.) — Меня зовут Анна.\nA: 你是学生吗？(Nǐ shì xuésheng ma?) — Ты студент?\nB: 是，我是学生。(Shì, wǒ shì xuésheng.) — Да, я студент.',reading:'我叫安娜。我是学生。我学习汉语。今天我认识一个朋友。 — Меня зовут Анна. Я студентка. Я изучаю китайский. Сегодня я знакомлюсь с другом.',exercises:[
          choice('Как сказать «привет»?','你好',['谢谢','你好','再见','学生'],'你好 (nǐ hǎo) — привет.','Вспомни самое распространённое приветствие.','Два иероглифа: 你 + 好.'),
          choice('我 ___ 安娜。','叫',['是','叫','吗','好'],'叫 используется для имени: 我叫安娜.','Здесь человек называет своё имя.','Нужен глагол «зваться», а не связка «быть».'),
          fill('你是学生___？','吗','吗 в конце превращает фразу в общий вопрос.','Найди частицу для вопроса да/нет.','Она ставится в самом конце предложения.'),
          translate('Переведите: Меня зовут Анна.','我叫安娜。',['我叫安娜。','我叫安娜'],'我叫… — меня зовут…','Начни с местоимения 我.','После 我 поставь глагол 叫 и имя.'),
          order('Составьте предложение: Я студент.','我是学生。',['我','是','学生'],'Порядок: подлежащее + 是 + существительное.','Начни с 我.','После 是 поставь слово «студент».'),
          speak('Произнеси: 你好，我叫安娜。','你好，我叫安娜。',['你好我叫安娜','你好，我叫安娜。'],'Сначала приветствие, затем имя.','Произнеси nǐ hǎo, затем wǒ jiào Ānnà.','Следи за тонами: nǐ hǎo — третий + третий тон.')
        ]},
        {title:'Семья и люди',englishTitle:'Family and people',grammar:'有, 的, 他/她, 几个.',theory:'有 (yǒu) означает «иметь/есть». Частица 的 (de) показывает принадлежность: 我的妈妈 — моя мама. 他 — он, 她 — она; произносятся одинаково (tā), но пишутся по-разному.',vocab:['家 (jiā) — семья/дом','爸爸 (bàba) — папа','妈妈 (māma) — мама','哥哥 (gēge) — старший брат','姐姐 (jiějie) — старшая сестра','弟弟 (dìdi) — младший брат','妹妹 (mèimei) — младшая сестра','朋友 (péngyou) — друг','有 (yǒu) — иметь','的 (de) — частица принадлежности'],dialogue:'A: 你有哥哥吗？(Nǐ yǒu gēge ma?) — У тебя есть старший брат?\nB: 有，我有一个哥哥。(Yǒu, wǒ yǒu yí ge gēge.) — Да, у меня есть старший брат.\nA: 这是你的妈妈吗？(Zhè shì nǐ de māma ma?) — Это твоя мама?\nB: 是，这是我妈妈。(Shì, zhè shì wǒ māma.) — Да, это моя мама.',reading:'我家有四个人：爸爸、妈妈、哥哥和我。我的家人很好。 — В моей семье четыре человека: папа, мама, старший брат и я. Моя семья очень хорошая.',exercises:[
          choice('Как сказать «мама»?','妈妈',['爸爸','妈妈','朋友','学生'],'妈妈 (māma) — мама.','Выбери слово для женщины-родителя.','Повторяется один и тот же иероглиф.'),
          choice('我 ___ 一个哥哥。','有',['是','叫','有','吗'],'有 означает «иметь».','Здесь говорится о наличии брата.','Выбери глагол обладания.'),
          fill('这是我___妈妈。','的','的 показывает принадлежность.','Нужно сказать «моя мама».','Поставь частицу после 我.'),
          translate('Переведите: У меня есть друг.','我有一个朋友。',['我有一个朋友。','我有一个朋友'],'有 выражает наличие; 一个 — один предмет/человек.','Начни с 我有.','После 有 поставь 一个 и слово 朋友.'),
          order('Составьте предложение: Это моя мама.','这是我妈妈。',['这','是','我','妈妈'],'这是… — это…','Начни с указательного 这.','После 是 поставь владельца и члена семьи.'),
          speak('Произнеси: 我有一个朋友。','我有一个朋友。',['我有一个朋友','我有一个朋友。'],'Фраза означает «У меня есть друг».','Скажи wǒ yǒu yí ge péngyou.','Обрати внимание на третий тон в yǒu.')
        ]},
        {title:'Дом и предметы',englishTitle:'Home and objects',grammar:'这/那, 在, 哪里, 里.',theory:'这 (zhè) — это/этот, 那 (nà) — то/тот. 在 (zài) указывает местоположение: 我在家 — я дома. 哪里 (nǎlǐ) означает «где», 里 (lǐ) — внутри.',vocab:['家 (jiā) — дом','房间 (fángjiān) — комната','学校 (xuéxiào) — школа','桌子 (zhuōzi) — стол','椅子 (yǐzi) — стул','书 (shū) — книга','水 (shuǐ) — вода','这里 (zhèlǐ) — здесь','那里 (nàlǐ) — там','哪里 (nǎlǐ) — где'],dialogue:'A: 书在哪里？(Shū zài nǎlǐ?) — Где книга?\nB: 书在桌子上。(Shū zài zhuōzi shàng.) — Книга на столе.\nA: 你在家吗？(Nǐ zài jiā ma?) — Ты дома?\nB: 是，我在家。(Shì, wǒ zài jiā.) — Да, я дома.',reading:'我家有一个房间。桌子在房间里，书在桌子上。 — В моём доме есть комната. Стол находится в комнате, книга — на столе.',exercises:[
          choice('Как спросить «где»?','哪里',['什么','哪里','谁','几'],'哪里 (nǎlǐ) — где.','Найди вопрос о месте.','Слово состоит из двух иероглифов.'),
          choice('我 ___ 家。','在',['是','叫','在','有'],'在 указывает местоположение.','Фраза означает «я дома».','Нужен глагол/предлог местонахождения.'),
          fill('书在桌子___。 (на столе)','上','上 означает «сверху/на».','Опиши положение книги относительно стола.','Используй противоположность 下.'),
          translate('Переведите: Я дома.','我在家。',['我在家。','我在家'],'在家 — находиться дома.','Начни с 我.','После местоимения поставь 在 и место 家.'),
          order('Составьте предложение: Где книга?','书在哪里？',['书','在','哪里'],'Порядок: предмет + 在 + вопрос о месте.','Начни с существительного 书.','Затем 在 и вопросительное 哪里.'),
          speak('Произнеси: 书在桌子上。','书在桌子上。',['书在桌子上','书在桌子上。'],'Книга на столе.','Скажи shū zài zhuōzi shàng.','Не пропусти 上 в конце.')
        ]},
        {title:'Учёба и распорядок дня',englishTitle:'Study and daily routine',grammar:'学习, 工作, 时间, 几点, 在 + действие.',theory:'学习 (xuéxí) — учиться, 工作 (gōngzuò) — работать. Вопрос 几点? спрашивает время по часам. Китайское предложение обычно ставит время перед действием: 我今天学习汉语 — сегодня я изучаю китайский.',vocab:['学习 (xuéxí) — учиться','工作 (gōngzuò) — работать','今天 (jīntiān) — сегодня','明天 (míngtiān) — завтра','早上 (zǎoshang) — утром','晚上 (wǎnshang) — вечером','现在 (xiànzài) — сейчас','几点 (jǐ diǎn) — который час','去 (qù) — идти/ехать','回家 (huí jiā) — возвращаться домой'],dialogue:'A: 你几点去学校？(Nǐ jǐ diǎn qù xuéxiào?) — Во сколько ты идёшь в школу?\nB: 我早上八点去学校。(Wǒ zǎoshang bā diǎn qù xuéxiào.) — Я иду в школу в восемь утра.\nA: 你晚上学习吗？(Nǐ wǎnshang xuéxí ma?) — Ты учишься вечером?\nB: 学习。(Xuéxí.) — Да, учусь.',reading:'我早上七点起床，八点去学校。晚上我学习汉语。 — Я встаю в семь утра, в восемь иду в школу. Вечером я изучаю китайский.',exercises:[
          choice('今天 означает…','сегодня',['завтра','сегодня','вчера','вечером'],'今天 (jīntiān) — сегодня.','Выбери слово о текущем дне.','Не путай с 明天 — завтра.'),
          choice('你 ___ 学习汉语。','去',['是','去','叫','吗'],'去 — идти/ехать.','Здесь нужно действие направления.','После подлежащего нужен глагол движения.'),
          fill('你几点去___？ (школа)','学校','学校 — школа.','Назови место учёбы.','Слово начинается с 学.'),
          translate('Переведите: Я сегодня учусь.','我今天学习。',['我今天学习。','我今天学习'],'Время 今天 ставится после 我 и перед действием.','Начни с 我今天.','Заверши глаголом 学习.'),
          order('Составьте предложение: Я вечером учусь.','我晚上学习。',['我','晚上','学习'],'Время обычно ставится перед действием.','Начни с 我, затем укажи время.','После 晚上 поставь действие 学习.'),
          speak('Произнеси: 我今天学习汉语。','我今天学习汉语。',['我今天学习汉语','我今天学习汉语。'],'Я сегодня изучаю китайский.','Скажи wǒ jīntiān xuéxí hànyǔ.','Сохрани порядок: кто → когда → действие → объект.')
        ]},
        {title:'Еда и напитки',englishTitle:'Food and drinks',grammar:'想, 要, measure word 个, 不.',theory:'想 (xiǎng) — хотеть/думать, 要 (yào) — хотеть/нужно. Для количества часто используется счётное слово 个 (gè): 一个苹果. 不 (bù) ставится перед глаголом для отрицания.',vocab:['水 (shuǐ) — вода','茶 (chá) — чай','米饭 (mǐfàn) — рис','苹果 (píngguǒ) — яблоко','水果 (shuǐguǒ) — фрукты','吃 (chī) — есть','喝 (hē) — пить','想 (xiǎng) — хотеть','要 (yào) — хотеть/нужно','一个 (yí ge) — один (счётное слово)'],dialogue:'A: 你想喝什么？(Nǐ xiǎng hē shénme?) — Что ты хочешь выпить?\nB: 我想喝茶。(Wǒ xiǎng hē chá.) — Я хочу чай.\nA: 你吃米饭吗？(Nǐ chī mǐfàn ma?) — Ты ешь рис?\nB: 吃，谢谢。(Chī, xièxie.) — Да, спасибо.',reading:'我喜欢水果。我吃苹果，也喝水。今天我想吃米饭。 — Я люблю фрукты. Я ем яблоки и пью воду. Сегодня я хочу поесть рис.',exercises:[
          choice('Как сказать «вода»?','水',['茶','水','米饭','苹果'],'水 (shuǐ) — вода.','Выбери напиток без вкуса и цвета.','Один иероглиф с третьим тоном.'),
          choice('我想 ___ 茶。','喝',['吃','喝','去','是'],'喝 означает пить.','Чай пьют, а не едят.','Выбери глагол для напитков.'),
          fill('我想吃一个___。 (яблоко)','苹果','苹果 — яблоко.','Назови фрукт.','Два иероглифа; второй 果.'),
          translate('Переведите: Я хочу пить воду.','我想喝水。',['我想喝水。','我想喝水'],'想喝 — хотеть пить.','Начни с 我想.','После 想 поставь глагол 喝 и объект 水.'),
          order('Составьте предложение: Я ем рис.','我吃米饭。',['我','吃','米饭'],'Базовый порядок SVO.','Начни с 我.','Поставь глагол 吃 перед едой.'),
          speak('Произнеси: 我想喝茶。','我想喝茶。',['我想喝茶','我想喝茶。'],'Я хочу чай.','Скажи wǒ xiǎng hē chá.','Сохрани порядок 想 + действие + напиток.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'去, 来, 在, 哪儿, 这/那.',theory:'去 — идти/ехать от говорящего, 来 — приходить к говорящему. Где находится место: 学校在哪儿？ Для простых направлений используйте 左边 (слева), 右边 (справа), 前面 (впереди).',vocab:['学校 (xuéxiào) — школа','商店 (shāngdiàn) — магазин','医院 (yīyuàn) — больница','车站 (chēzhàn) — остановка/станция','出租车 (chūzūchē) — такси','公共汽车 (gōnggòng qìchē) — автобус','左边 (zuǒbian) — слева','右边 (yòubian) — справа','前面 (qiánmiàn) — впереди','去 (qù) — идти/ехать'],dialogue:'A: 商店在哪儿？(Shāngdiàn zài nǎr?) — Где магазин?\nB: 在学校左边。(Zài xuéxiào zuǒbian.) — Слева от школы.\nA: 我们怎么去车站？(Wǒmen zěnme qù chēzhàn?) — Как нам добраться до станции?\nB: 坐公共汽车。(Zuò gōnggòng qìchē.) — На автобусе.',reading:'我今天去商店。商店在学校右边。我坐公共汽车去车站。 — Сегодня я иду в магазин. Магазин справа от школы. Я еду на автобусе к станции.',exercises:[
          choice('商店 означает…','магазин',['школа','магазин','больница','дом'],'商店 — магазин.','Выбери место, где покупают вещи.','Второй иероглиф 店 встречается в названиях магазинов.'),
          choice('左边 означает…','слева',['справа','слева','впереди','сзади'],'左边 — слева.','Вспомни пару 左边/右边.','Это сторона, противоположная 右边.'),
          fill('我坐公共___去学校。 (автобус)','汽车','公共汽车 — автобус.','Нужно дополнить название транспорта.','После 公共 идёт 汽车.'),
          translate('Переведите: Я иду в школу.','我去学校。',['我去学校。','我去学校'],'去学校 — идти в школу.','Начни с 我.','После местоимения поставь 去 и место 学校.'),
          order('Составьте предложение: Магазин слева от школы.','商店在学校左边。',['商店','在','学校','左边'],'Порядок: объект + 在 + место + сторона.','Начни с 商店.','После 在 укажи ориентир 学校 и сторону 左边.'),
          speak('Произнеси: 我去商店。','我去商店。',['我去商店','我去商店。'],'Я иду в магазин.','Скажи wǒ qù shāngdiàn.','После 我 поставь 去, затем 商店.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'喜欢, 会, 天气, 很, 不.',theory:'喜欢 (xǐhuan) означает «нравиться»: 我喜欢音乐. 会 (huì) — уметь. Для погоды: 今天天气很好 — сегодня хорошая погода. 很 часто связывает подлежащее с прилагательным.',vocab:['喜欢 (xǐhuan) — нравиться','音乐 (yīnyuè) — музыка','电影 (diànyǐng) — фильм','看 (kàn) — смотреть','听 (tīng) — слушать','运动 (yùndòng) — спорт','天气 (tiānqì) — погода','热 (rè) — жарко','冷 (lěng) — холодно','会 (huì) — уметь'],dialogue:'A: 你喜欢看电影吗？(Nǐ xǐhuan kàn diànyǐng ma?) — Ты любишь смотреть фильмы?\nB: 喜欢。我也喜欢听音乐。(Xǐhuan. Wǒ yě xǐhuan tīng yīnyuè.) — Да. Я также люблю слушать музыку.\nA: 今天天气怎么样？(Jīntiān tiānqì zěnmeyàng?) — Какая сегодня погода?\nB: 很热。(Hěn rè.) — Очень жарко.',reading:'我喜欢听音乐，也喜欢看电影。今天很冷，我在家看书。 — Я люблю слушать музыку и смотреть фильмы. Сегодня холодно, я читаю дома.',exercises:[
          choice('喜欢 означает…','нравиться',['работать','нравиться','идти','покупать'],'喜欢 — нравиться.','Выбери глагол предпочтения.','Вспомни выражение «мне нравится».'),
          choice('冷 означает…','холодно',['жарко','холодно','хорошо','сегодня'],'冷 — холодно.','Выбери противоположность 热.','Этот иероглиф обозначает низкую температуру.'),
          fill('我喜欢听___。 (музыка)','音乐','音乐 — музыка.','Что можно слушать?','Слово состоит из двух иероглифов.'),
          translate('Переведите: Я люблю музыку.','我喜欢音乐。',['我喜欢音乐。','我喜欢音乐'],'喜欢 выражает предпочтение.','Начни с 我喜欢.','Добавь объект 音乐.'),
          order('Составьте предложение: Сегодня холодно.','今天很冷。',['今天','很','冷'],'Сегодня + очень + холодно.','Начни с 今天.','Перед прилагательным поставь 很.'),
          speak('Произнеси: 我喜欢看电影。','我喜欢看电影。',['我喜欢看电影','我喜欢看电影。'],'Я люблю смотреть фильмы.','Скажи wǒ xǐhuan kàn diànyǐng.','После 喜欢 поставь действие 看 и объект 电影.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and HSK 1 review',grammar:'多少钱, 要, 个, 不舒服, повторение базовых структур.',theory:'Вопрос 多少钱？ (duōshao qián) означает «сколько стоит?». Для количества используйте счётное слово 个. Чтобы сказать о плохом самочувствии: 我不舒服 (wǒ bù shūfu). Повторите базовые модели: 我是…, 我有…, 我在…, 我想….',vocab:['买 (mǎi) — покупать','钱 (qián) — деньги','多少 (duōshao) — сколько','多少个 — сколько штук','衣服 (yīfu) — одежда','大小 (dàxiǎo) — размер','医生 (yīshēng) — врач','医院 (yīyuàn) — больница','不舒服 (bù shūfu) — плохо себя чувствовать','多少钱 (duōshao qián) — сколько стоит'],dialogue:'A: 这个多少钱？(Zhège duōshao qián?) — Сколько это стоит?\nB: 二十块。(Èrshí kuài.) — Двадцать юаней.\nA: 我要这个。谢谢！(Wǒ yào zhège. Xièxie!) — Я возьму это. Спасибо!\nB: 不客气。(Bú kèqi.) — Не за что.',reading:'我去商店买衣服。这个衣服很好看。晚上我不舒服，我去医院看医生。 — Я иду в магазин купить одежду. Эта одежда красивая. Вечером я плохо себя чувствую и иду в больницу к врачу.',exercises:[
          choice('多少钱 означает…','сколько стоит',['где находится','сколько стоит','который час','как зовут'],'多少钱 — сколько денег/сколько стоит.','Это вопрос о цене.','В выражении есть 钱 — деньги.'),
          choice('医生 означает…','врач',['учитель','врач','студент','друг'],'医生 — врач.','Выбери профессию, связанную с лечением.','Первый иероглиф 医 связан с медициной.'),
          fill('我不___。 (плохо себя чувствую)','舒服','不舒服 — плохо себя чувствовать.','Заверши устойчивую фразу о самочувствии.','После 不 поставь 舒服.'),
          translate('Переведите: Сколько это стоит?','这个多少钱？',['这个多少钱？','这个多少钱'],'这个 — это; 多少钱 — сколько стоит.','Начни с указания на предмет.','После 这个 поставь вопрос о цене.'),
          order('Составьте предложение: Я покупаю одежду.','我买衣服。',['我','买','衣服'],'Базовый порядок SVO.','Начни с 我.','После местоимения поставь 买, затем объект.'),
          speak('Произнеси: 我要这个。','我要这个。',['我要这个','我要这个。'],'我要这个 — я хочу/возьму это.','Скажи wǒ yào zhège.','Сначала 我, затем 要 и указание 这个.')
        ]}
      ]
    }
  };

  function parseVocab(line) {
    const parts = String(line || '').split(/\s+[—–-]\s+/);
    if (parts.length < 2) return null;
    return {term:parts.shift().trim(),translation:parts.join(' — ').trim()};
  }
  Object.entries(pack).forEach(([language,course]) => {
    catalog[language] = catalog[language] || {};
    catalog[language].A1 = course.units.map((unit,unitIndex) => {
      const pairs = unit.vocab.map(parseVocab).filter(Boolean);
      const listening = pairs.slice(0,2).map((pair,index) => ({
        type:'listening',
        prompt:'Прослушай фразу и выбери её значение.',
        audioText:pair.term,
        options:[pair.translation,...pairs.filter(item=>item.translation!==pair.translation).slice(index,index+3).map(item=>item.translation)].slice(0,4),
        answer:pair.translation,
        explanation:pair.term+' — '+pair.translation,
        hint:'Слушай целиком и улови знакомое ключевое слово.',
        hint2:'Сначала определи тему слова: приветствие, семья, место, действие или предмет.'
      }));
      return {
        ...unit,
        id:language+'_a1_unit_'+(unitIndex+1),
        level:language==='zh'?'HSK 1':'A1',
        unitIndex,
        exercises:unit.exercises.concat(listening).map((exercise,index)=>({
          ...exercise,
          id:language+'_a1_u'+(unitIndex+1)+'_e'+(index+1)
        }))
      };
    });
  });
  catalog.getCourse = function(language,level) {
    const code=String(language||'').toLowerCase();
    const normalized=String(level||'').toUpperCase();
    if(code==='en' && normalized==='A1') return catalog.en?.A1 || null;
    if(code==='zh' && normalized==='HSK 1') return catalog.zh?.A1 || null;
    return catalog[code]?.[normalized] || null;
  };
  catalog.hasCourse = function(language,level) {
    const course=catalog.getCourse(language,level);
    return Array.isArray(course) && course.length>0;
  };
  catalog.getLesson = function(language,level,unitIndex) {
    const course=catalog.getCourse(language,level);
    return course?.[unitIndex] || null;
  };

  // Expand the English A1 material with contextual language and richer vocabulary.
  const english = catalog.en?.A1 || [];
  const englishVocab = [
    ['surname — фамилия','country — страна','city — город','age — возраст','address — адрес'],
    ['friendly — дружелюбный','married — женат/замужем','single — не женат/не замужем','young — молодой','old — пожилой'],
    ['living room — гостиная','bathroom — ванная','window — окно','door — дверь','garden — сад'],
    ['go to bed — ложиться спать','finish work — заканчивать работу','every day — каждый день','at half past eight — в половине девятого','late — поздно'],
    ['breakfast — завтрак','lunch — обед','dinner — ужин','chicken — курица','vegetables — овощи'],
    ['museum — музей','hospital — больница','bus stop — автобусная остановка','near — близко','far — далеко'],
    ['watch films — смотреть фильмы','play games — играть в игры','weekend — выходные','windy — ветрено','cloudy — облачно'],
    ['buy — покупать','price — цена','cash — наличные','size — размер','try on — примерять'],
    ['stomach ache — боль в животе','toothache — зубная боль','tired — уставший','rest — отдыхать','feel better — чувствовать себя лучше','doctor — врач','headache — головная боль','medicine — лекарство','cold — простуда','healthy — здоровый'],
    ['yesterday — вчера','last week — на прошлой неделе','visited — посетил','went — ходил/ездил','saw — видел','had — имел','met — встретил','bought — купил','came back — вернулся','was — был'],
    ['tomorrow — завтра','next week — на следующей неделе','plan — план','visit — посещать','meet — встречать(ся)','going to — собираться','travel — путешествовать','ticket — билет','holiday — отпуск/каникулы','soon — скоро'],
    ['because — потому что','first — сначала','then — затем','after that — после этого','finally — наконец','conversation — разговор','question — вопрос','answer — ответ','understand — понимать','practice — практика'],
    ['review — повторение','conversation — разговор','question — вопрос','answer — ответ','understand — понимать','remember — помнить','forget — забывать','sentence — предложение','mistake — ошибка','improve — улучшать']
  ];
  const englishDialogs = [
    'A: Hi! What’s your name? — Привет! Как тебя зовут?\nB: My name is Alex. I’m from Moscow. — Меня зовут Алекс. Я из Москвы.\nA: Nice to meet you! — Приятно познакомиться!\nB: Nice to meet you too. — Мне тоже.',
    'A: Have you got a brother? — У тебя есть брат?\nB: Yes, I have. His name is Max. — Да. Его зовут Макс.\nA: What is he like? — Какой он?\nB: He is friendly and funny. — Он дружелюбный и весёлый.',
    'A: Where is your bedroom? — Где твоя спальня?\nB: It’s next to the bathroom. — Она рядом с ванной.\nA: Is there a garden? — Есть сад?\nB: Yes, there is. — Да.',
    'A: What time do you start work? — Во сколько ты начинаешь работу?\nB: I start at nine. — В девять.\nA: What do you do after work? — Что ты делаешь после работы?\nB: I go home and cook dinner. — Иду домой и готовлю ужин.',
    'A: Are you ready to order? — Готовы заказать?\nB: I’d like chicken and rice, please. — Я бы хотел курицу с рисом.\nA: Anything to drink? — Что-нибудь выпить?\nB: Water, please. — Воду, пожалуйста.',
    'A: Excuse me, where is the museum? — Извините, где музей?\nB: Go straight and turn left. — Идите прямо и поверните налево.\nA: Is it far? — Это далеко?\nB: No, it’s near the station. — Нет, рядом со станцией.',
    'A: What do you do at weekends? — Что ты делаешь по выходным?\nB: I play games and watch films. — Играю в игры и смотрю фильмы.\nA: What’s the weather like today? — Какая сегодня погода?\nB: It’s cloudy but warm. — Облачно, но тепло.',
    'A: Can I try this jacket on? — Можно примерить эту куртку?\nB: Of course. What size do you need? — Конечно. Какой размер нужен?\nA: Medium, please. — Средний, пожалуйста.\nB: The fitting room is over there. — Примерочная вон там.',
    'A: What’s the matter? — Что случилось?\nB: I have a headache and I feel tired. — У меня болит голова, и я устал.\nA: You should get some rest. — Тебе стоит отдохнуть.\nB: Thank you. — Спасибо.',
    'A: What did you do yesterday? — Что ты делал вчера?\nB: I visited my friend and watched a film. — Я навестил друга и посмотрел фильм.\nA: Did you enjoy it? — Тебе понравилось?\nB: Yes, it was great. — Да, было здорово.',
    'A: What are you going to do tomorrow? — Что ты собираешься делать завтра?\nB: I’m going to visit my family. — Я собираюсь навестить семью.\nA: Are you going by train? — Ты поедешь на поезде?\nB: Yes, I am. — Да.',
    'A: Can you tell me about your day? — Можешь рассказать о своём дне?\nB: First, I went to work. Then I met a friend. — Сначала я пошёл на работу. Затем встретил друга.\nA: That sounds nice! — Звучит здорово!\nB: It was a good day. — Это был хороший день.',
    'A: What did you learn this week? — Чему ты научился на этой неделе?\nB: I learned new words and practised speaking. — Я выучил новые слова и практиковал разговорную речь.\nA: Can you understand more now? — Ты теперь больше понимаешь?\nB: Yes, I can! — Да!'
  ];
  const englishReadings = [
    'My name is Alex. I am twenty-two years old. I live in Moscow and I study English. I want to travel and meet new people.',
    'My family is small. I live with my parents and my younger sister. My sister is friendly and she likes music.',
    'My flat has two bedrooms, a kitchen and a living room. There is a small table near the window.',
    'I get up at seven, have breakfast and go to work. I usually come home at six and read before bed.',
    'On weekdays I cook at home. At weekends I sometimes eat in a café with my friends. I usually drink tea.',
    'The station is opposite the supermarket. The bus stop is near my home. I go to work by bus.',
    'At weekends I play football, watch films and meet my friends. Today it is windy, so we are staying inside.',
    'I need a new jacket. I want to try on a blue one. It is not cheap, but it fits well.',
    'Tom does not feel well today. He has a headache and a sore throat. He drinks water and rests at home.',
    'Yesterday, Anna went to the city centre. She met her friend, bought a book and had lunch in a café. They came home at six.',
    'Next weekend, Alex is going to visit his parents. He is going to travel by train and stay for two days.',
    'My day was busy but good. First, I got up early. Then I went to work. After that, I met a friend. Finally, I came home and read a book.',
    'This week I studied English every day. I learned new words, practised speaking and read short stories. I can understand more now.'
  ];
  english.forEach((unit,index)=>{
    if(!unit) return;
    unit.vocab=[...new Set([...(unit.vocab||[]),...(englishVocab[index]||[])])];
    unit.dialogue=englishDialogs[index]||'';
    unit.reading=englishReadings[index]||'';
    (unit.exercises||[]).forEach(exercise=>{
      exercise.hint=exercise.hint||({
        choice:'Сначала найди подлежащее и определи, какое правило проверяется.',
        fill:'Определи грамматическую роль пропуска и вспомни нужную форму.',
        translate:'Собери предложение по частям: подлежащее, сказуемое, дополнение и обстоятельства.',
        word_order:'Найди начало предложения и поставь личную форму глагола на правильное место.'
      }[exercise.type]||'Раздели задание на маленькие части и проверь каждую.');
      exercise.hint2=exercise.hint2||({
        choice:'Убери варианты, которые не согласуются с подлежащим или временем.',
        fill:'Проверь окончание глагола и соседние слова: они подсказывают нужную форму.',
        translate:'Проверь порядок слов и наличие артиклей, предлогов или вспомогательных глаголов.',
        word_order:'Сначала собери грамматическую основу, затем добавь остальные слова.'
      }[exercise.type]||'Вернись к правилу темы и проверь грамматическую форму.');
    });
    const pairs=unit.vocab.map(parseVocab).filter(Boolean);
    pairs.slice(0,2).forEach((pair,j)=>unit.exercises.push({
      type:'listening',id:'en_a1_u'+(index+1)+'_listen_'+(j+1),
      prompt:'Прослушай слово и выбери правильный перевод.',
      audioText:pair.term,options:[pair.translation,...pairs.filter(x=>x.translation!==pair.translation).slice(j,j+3).map(x=>x.translation)].slice(0,4),
      answer:pair.translation,explanation:pair.term+' — '+pair.translation,
      hint:'Слушай звучание слова и вспомни тему этого раздела.',
      hint2:'Сопоставь услышанное слово с уже изученной лексикой.'
    }));
  });
})();