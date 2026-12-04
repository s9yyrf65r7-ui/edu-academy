/* EDU Academy — structured language course engine
 * English A1: 12 units × 3 lessons = 36 authored lessons.
 * Integrates with the existing index.html language screens.
 * Does not modify Premium, Telegram Stars, Supabase or exam courses.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'edu_course_progress_v2';
  const COURSE_ID = 'en_A1';
  const LESSONS = [{"id":"a1-u01-l01","unit":1,"unitTitle":"Personal details","title":"Introducing yourself","objective":"Представляться и сообщать базовые сведения","theory":"В английском можно назвать имя, страну, город и род занятий отдельными простыми предложениями. Для имени используй конструкцию My name is…; для происхождения — I’m from…; для занятия — I’m a student / I work…","question":"Ты знакомишься с новым коллегой. Как естественно сказать «Я из Польши»?","options":["I from Poland.","I’m from Poland.","I am Poland.","I’m Poland."],"correct":1,"explanation":"В конструкции происхождения используется I’m from + страна или город."},{"id":"a1-u01-l02","unit":1,"unitTitle":"Personal details","title":"Personal information form","objective":"Заполнять анкету и понимать поля с личными данными","theory":"В анкетах часто встречаются поля first name (имя), surname / last name (фамилия), date of birth (дата рождения), nationality (гражданство), address (адрес), email address (электронная почта).","question":"В анкете поле “Surname” — что нужно указать?","options":["Имя","Фамилию","Город рождения","Гражданство"],"correct":1,"explanation":"Surname / last name означает фамилию; first name — имя."},{"id":"a1-u01-l03","unit":1,"unitTitle":"Personal details","title":"Formal and informal introductions","objective":"Выбирать уместное представление в разных ситуациях","theory":"Hi и Hello подходят для нейтрального общения. В формальной ситуации можно сказать Good morning или Pleased to meet you. На “Pleased to meet you” обычно отвечают “Pleased to meet you, too”.","question":"На деловой встрече собеседник говорит: “Pleased to meet you.” Как лучше ответить?","options":["See you yesterday.","Pleased to meet you, too.","I have 20 years.","What is your surname?"],"correct":1,"explanation":"Это вежливая стандартная ответная формула при знакомстве."},{"id":"a1-u02-l01","unit":2,"unitTitle":"Numbers, dates and time","title":"Numbers in real situations","objective":"Использовать числа в возрасте, телефонах и ценах","theory":"Возраст выражается через be: I’m 22. Не говори I have 22 years. Номера телефонов обычно произносят по одной цифре; цены и количества читаются как числительные.","question":"Выбери грамматически правильный вариант: «Мне 22 года».","options":["I have 22 years.","I am 22 years old.","I’m 22 year.","I has 22."],"correct":1,"explanation":"В английском возраст выражается глаголом be: I am 22 (years old)."},{"id":"a1-u02-l02","unit":2,"unitTitle":"Numbers, dates and time","title":"Dates and appointments","objective":"Называть даты и назначать встречу","theory":"Для даты используются порядковые числительные: the first of May / May first. Для времени: at 6 p.m.; для дня: on Monday; для месяца: in July.","question":"Как правильно сказать «Встречаемся в понедельник в шесть»?","options":["We meet in Monday on six.","Let’s meet on Monday at six.","Let’s meet at Monday in six.","We meeting Monday six."],"correct":1,"explanation":"On употребляется с днями недели, at — с конкретным временем."},{"id":"a1-u02-l03","unit":2,"unitTitle":"Numbers, dates and time","title":"Schedules and opening hours","objective":"Спрашивать расписание и понимать часы работы","theory":"Полезные вопросы: What time does it open? What time does it close? How long does it take? Ответы: It opens at nine. It’s open from 9 to 6.","question":"На двери написано “Open 9 a.m.–6 p.m.” Когда магазин закрывается?","options":["В 9 утра","В 6 вечера","В полночь","В 6 утра"],"correct":1,"explanation":"6 p.m. — шесть часов вечера."},{"id":"a1-u03-l01","unit":3,"unitTitle":"Family and people","title":"Family relationships","objective":"Называть членов семьи и описывать родственные связи","theory":"Mother, father, sister, brother, parents, husband, wife, cousin. Для принадлежности: my, your, his, her, our, their. Например: Her brother lives in Madrid.","question":"“Anna is Mark’s sister.” Кто Анна для Марка?","options":["Его мать","Его сестра","Его дочь","Его жена"],"correct":1,"explanation":"Sister означает сестра; ’s показывает принадлежность или отношение."},{"id":"a1-u03-l02","unit":3,"unitTitle":"Family and people","title":"Have got","objective":"Говорить о семье и том, что у тебя есть","theory":"Have got / has got используется для обладания и описания семьи: I’ve got two brothers. She’s got a small family. В вопросе: Have you got…? Has he got…?","question":"Выбери правильный вариант: «У неё есть младший брат».","options":["She have got a younger brother.","She has got a younger brother.","She got has a younger brother.","She is got a younger brother."],"correct":1,"explanation":"С he/she/it используется has got."},{"id":"a1-u03-l03","unit":3,"unitTitle":"Family and people","title":"Describing people","objective":"Описывать человека простыми, но точными фразами","theory":"Для описания внешности: tall, short, slim, curly hair, glasses. Для характера: friendly, quiet, funny, kind. Прилагательное обычно стоит перед существительным: a friendly person.","question":"Какое предложение правильно описывает человека в очках?","options":["He has glasses.","He is glasses.","He have a glasses.","He wearing glasses."],"correct":0,"explanation":"Для обладания используем has; glasses в значении очков обычно употребляется во множественном числе."},{"id":"a1-u04-l01","unit":4,"unitTitle":"Home and everyday life","title":"Rooms and furniture","objective":"Описывать квартиру и предметы дома","theory":"Rooms: kitchen, bedroom, bathroom, living room. Furniture: sofa, wardrobe, shelf, desk. A flat — квартира (брит. англ.), an apartment — квартира (амер. англ.).","question":"Где обычно находится “a fridge”?","options":["В ванной","На кухне","В спальне","В коридоре"],"correct":1,"explanation":"Fridge — холодильник; обычно он находится на кухне."},{"id":"a1-u04-l02","unit":4,"unitTitle":"Home and everyday life","title":"There is / there are","objective":"Говорить, что находится в комнате","theory":"There is используется с одним предметом или неисчисляемым существительным; there are — с множественным числом. Отрицание: there isn’t / there aren’t. Вопрос: Is there…? Are there…?","question":"Выбери правильный вариант: «В гостиной два окна».","options":["There is two windows in the living room.","There are two windows in the living room.","There have two windows in the living room.","It are two windows in the living room."],"correct":1,"explanation":"Windows — множественное число, поэтому требуется there are."},{"id":"a1-u04-l03","unit":4,"unitTitle":"Home and everyday life","title":"Prepositions of place","objective":"Точно указывать расположение предметов","theory":"Основные предлоги: in (внутри), on (на поверхности), under (под), next to (рядом), between (между), behind (за), in front of (перед).","question":"The keys are ___ the table. Ключи лежат на столе.","options":["under","between","on","behind"],"correct":2,"explanation":"On the table означает «на столе», на поверхности."},{"id":"a1-u05-l01","unit":5,"unitTitle":"Daily routines","title":"Present Simple: routines","objective":"Описывать ежедневные действия","theory":"Present Simple описывает привычки и регулярные действия: I start work at nine. Для he/she/it к глаголу обычно добавляется -s: She starts work at nine.","question":"Выбери правильное предложение: «Он работает по понедельникам».","options":["He work on Mondays.","He works on Mondays.","He working on Mondays.","He is work on Mondays."],"correct":1,"explanation":"В третьем лице единственного числа Present Simple добавляется -s."},{"id":"a1-u05-l02","unit":5,"unitTitle":"Daily routines","title":"Questions and negatives","objective":"Задавать вопросы и строить отрицания","theory":"В Present Simple используются do/does: Do you work here? Does she drive? Отрицание: don’t / doesn’t + начальная форма глагола. После does окончание -s у смыслового глагола исчезает.","question":"Как спросить «Она живёт здесь?»","options":["Does she lives here?","Do she live here?","Does she live here?","Is she live here?"],"correct":2,"explanation":"После does используется базовая форма live, без -s."},{"id":"a1-u05-l03","unit":5,"unitTitle":"Daily routines","title":"Frequency and routine","objective":"Говорить, как часто что-то происходит","theory":"Наречия частоты: always, usually, often, sometimes, hardly ever, never. Обычно они стоят перед смысловым глаголом: I usually walk. Но после be: She is often late.","question":"Как правильно сказать «Я обычно езжу на работу на автобусе»?","options":["I go usually to work by bus.","I usually go to work by bus.","I usually goes to work by bus.","I am usually go to work by bus."],"correct":1,"explanation":"Наречие usually обычно стоит перед смысловым глаголом; с I используется go."}
,{"id":"a1-u06-l01","unit":6,"unitTitle":"Food and ordering","title":"Food and quantities","objective":"Называть продукты и говорить о количестве","theory":"Исчисляемые: an apple, two eggs. Неисчисляемые: rice, milk, bread, water. Для количества: a piece of bread, a bottle of water, a cup of tea.","question":"Как правильно сказать «немного риса»?","options":["a few rice","a little rice","many rice","a rice"],"correct":1,"explanation":"Rice — неисчисляемое существительное; с ним используется a little."},{"id":"a1-u06-l02","unit":6,"unitTitle":"Food and ordering","title":"Some, any and much / many","objective":"Спрашивать о наличии продуктов и количестве","theory":"Some обычно употребляется в утвердительных предложениях: We have some milk. Any — часто в вопросах и отрицаниях: Do we have any eggs? How many — с исчисляемыми, how much — с неисчисляемыми.","question":"Какой вопрос подходит к неисчисляемому существительному “water”?","options":["How many water do we need?","How much water do we need?","How much bottles do we need?","How many water is there?"],"correct":1,"explanation":"How much используется с неисчисляемыми существительными, например water."},{"id":"a1-u06-l03","unit":6,"unitTitle":"Food and ordering","title":"Ordering politely","objective":"Заказывать еду и уточнять детали","theory":"В кафе вежливо использовать I’d like… или Could I have…? Например: I’d like a chicken sandwich, please. Could I have the bill?","question":"Ты хочешь заказать суп. Какая фраза звучит наиболее естественно и вежливо?","options":["Give soup.","I want soup now.","I’d like the soup, please.","Soup for me is."],"correct":2,"explanation":"I’d like — вежливая форма заказа или выражения желания."},{"id":"a1-u07-l01","unit":7,"unitTitle":"Town and transport","title":"Places in town","objective":"Спрашивать о городских местах","theory":"Полезные места: pharmacy, bank, railway station, bus stop, post office, supermarket. Вопрос: Is there a pharmacy near here? Ответ: Yes, there’s one opposite the bank.","question":"Тебе нужна аптека. Как спросить, есть ли она поблизости?","options":["Is pharmacy near?","Is there a pharmacy near here?","Does pharmacy near here?","There is pharmacy?"],"correct":1,"explanation":"Конструкция Is there…? используется, чтобы спросить о наличии одного объекта."},{"id":"a1-u07-l02","unit":7,"unitTitle":"Town and transport","title":"Directions","objective":"Понимать и давать простые указания","theory":"Turn left/right, go straight ahead, cross the street, go past the bank. Для ориентира: next to, opposite, near, between.","question":"Собеседник говорит: “Go straight ahead and turn left.” Что нужно сделать?","options":["Идти прямо и повернуть налево","Повернуть направо и вернуться","Перейти улицу и остановиться","Идти назад и повернуть налево"],"correct":0,"explanation":"Go straight ahead — идти прямо; turn left — повернуть налево."},{"id":"a1-u07-l03","unit":7,"unitTitle":"Town and transport","title":"Transport and tickets","objective":"Покупать билеты и говорить о поездках","theory":"By bus/train/car — способ передвижения. On foot — пешком. Вопросы: Which platform? How much is a return ticket? What time does the train leave?","question":"Как правильно сказать «Я добираюсь до работы на поезде»?","options":["I go to work with train.","I go to work by train.","I go work on train.","I am go by train to work."],"correct":1,"explanation":"Для транспорта используется by + вид транспорта: by train, by bus."},{"id":"a1-u08-l01","unit":8,"unitTitle":"Work, study and free time","title":"Jobs and workplaces","objective":"Рассказывать о работе и учёбе","theory":"I work as a designer. She works in a hospital. He studies engineering. Различай work as (кем) и work in (где / в какой сфере).","question":"Как сказать «Она работает врачом»?","options":["She works as a doctor.","She works like doctor.","She is work a doctor.","She work in doctor."],"correct":0,"explanation":"Work as + профессия; перед исчисляемой профессией в единственном числе нужен артикль a/an."},{"id":"a1-u08-l02","unit":8,"unitTitle":"Work, study and free time","title":"Like, love and hate","objective":"Говорить о предпочтениях и увлечениях","theory":"После like/love/hate можно использовать существительное или глагол с -ing: I like music. I enjoy cooking. He hates waiting. Вопрос: What do you like doing?","question":"Выбери грамматически правильный вариант: «Мне нравится готовить».","options":["I enjoy cook.","I enjoy cooking.","I enjoying to cook.","I am enjoy cooking."],"correct":1,"explanation":"После enjoy используется герундий — глагол с окончанием -ing."},{"id":"a1-u08-l03","unit":8,"unitTitle":"Work, study and free time","title":"Can and abilities","objective":"Говорить о способностях и просить разрешение","theory":"Can + начальная форма глагола: I can swim. She can’t drive. Вопрос: Can you help me? Для просьбы можно использовать Can I…?","question":"Как спросить «Ты умеешь водить машину?»","options":["Do you can drive?","Can you drive?","Are you can drive?","Can you to drive?"],"correct":1,"explanation":"После can используется глагол без to; вспомогательный do не нужен."}
                   ,{"id":"a1-u09-l01","unit":9,"unitTitle":"Shopping and services","title":"Clothes and sizes","objective":"Выбирать одежду и спрашивать размер","theory":"Clothes: jacket, trousers, shirt, dress, shoes. Размер: small, medium, large. В магазине: Do you have this in a medium? Can I try it on?","question":"Как спросить «Можно примерить это?»","options":["Can I try it on?","Can I test it?","May I wear it out?","Do I try this?"],"correct":0,"explanation":"Try it on — примерить одежду или обувь."},{"id":"a1-u09-l02","unit":9,"unitTitle":"Shopping and services","title":"Prices and demonstratives","objective":"Уточнять цену и различать предметы","theory":"This/that — один предмет; these/those — несколько. How much is this? How much are these? Указательные местоимения согласуются с числом существительного.","question":"Ты показываешь на несколько футболок. Как спросить об их цене?","options":["How much is these T-shirts?","How much are these T-shirts?","How many are this T-shirts?","How much do these T-shirts?"],"correct":1,"explanation":"These T-shirts — множественное число, поэтому используется are."},{"id":"a1-u09-l03","unit":9,"unitTitle":"Shopping and services","title":"Making a purchase","objective":"Завершать покупку и уточнять оплату","theory":"Could I pay by card? Do you accept cash? Would you like a receipt? I’m just looking, thanks. Эти фразы помогают вести короткий диалог с продавцом.","question":"Продавец спрашивает: “Would you like a receipt?” Что он предлагает?","options":["Скидку","Чек","Пакет","Другой размер"],"correct":1,"explanation":"Receipt — чек; receipt и recipe — разные слова."},{"id":"a1-u10-l01","unit":10,"unitTitle":"Health and everyday problems","title":"Parts of the body","objective":"Называть части тела и описывать боль","theory":"Head, throat, stomach, back, tooth, arm, leg. Для боли: My head hurts. I have a headache. I’ve got a sore throat.","question":"Как сказать «У меня болит голова»?","options":["My head is pain.","I have a headache.","I am headache.","My head hurt me."],"correct":1,"explanation":"A headache — головная боль; также можно сказать My head hurts."},{"id":"a1-u10-l02","unit":10,"unitTitle":"Health and everyday problems","title":"At the pharmacy","objective":"Объяснять простую проблему в аптеке","theory":"Фразы: I have a sore throat. Have you got anything for a cough? How often should I take it? Для реальных медицинских решений нужно следовать инструкции и совету специалиста.","question":"Ты спрашиваешь в аптеке средство от кашля. Какая фраза подходит?","options":["Have you got anything for a cough?","Where is my cough?","I am cough medicine.","Give me cough yesterday."],"correct":0,"explanation":"Anything for a cough — естественный способ спросить о средстве от кашля."},{"id":"a1-u10-l03","unit":10,"unitTitle":"Health and everyday problems","title":"Asking for help","objective":"Сообщать о проблеме и просить о помощи","theory":"I don’t feel well. Could you help me? I need a doctor. I’ve lost my phone. Вежливые просьбы часто начинаются с Could you…?","question":"Ты плохо себя чувствуешь и хочешь попросить помощи. Что сказать?","options":["I don’t feel well. Could you help me?","I no feel good yesterday.","You help me now.","I am not feeling doctor."],"correct":0,"explanation":"Фраза I don’t feel well сообщает о плохом самочувствии; Could you help me? — вежливая просьба."},{"id":"a1-u11-l01","unit":11,"unitTitle":"Travel and practical communication","title":"At the hotel","objective":"Заселяться в отель и уточнять условия","theory":"I have a reservation under the name… Could I check in? What time is breakfast? Is Wi-Fi included? В отеле полезно уметь назвать имя бронирования и даты проживания.","question":"На стойке регистрации нужно сообщить, что у тебя есть бронь. Что сказать?","options":["I have a reservation under the name Ivanov.","I am reservation Ivanov.","I reserve yesterday name Ivanov.","My name reservation is Ivanov."],"correct":0,"explanation":"Have a reservation — стандартная формулировка «у меня есть бронирование»."},{"id":"a1-u11-l02","unit":11,"unitTitle":"Travel and practical communication","title":"Travel problems","objective":"Объяснять простые проблемы в поездке","theory":"My train is delayed. I can’t find my platform. I’ve lost my bag. Where can I buy a ticket? Важно коротко и понятно описать проблему и задать конкретный вопрос.","question":"Поезд задерживается. Как сообщить об этом сотруднику?","options":["My train is delayed.","My train is delay.","My train delayed me.","The train is late yesterday."],"correct":0,"explanation":"Delayed — задержанный; My train is delayed — мой поезд задерживается."},{"id":"a1-u11-l03","unit":11,"unitTitle":"Travel and practical communication","title":"Putting it all together","objective":"Объединять навыки в практическом диалоге","theory":"В реальной ситуации нужно соединить несколько умений: представиться, уточнить информацию, понять ответ и вежливо отреагировать. Следи за порядком слов и формами be/do/does.","question":"Ты в незнакомом городе. Какой диалог звучит грамматически правильно?","options":["Excuse me, is there a bus stop near here? — Yes, it’s opposite the bank.","Excuse me, there is bus stop near? — Yes, opposite bank it.","Where bus stop? — It opposite bank.","Is bus stop near here are? — Yes, it opposite."],"correct":0,"explanation":"Вопрос Is there…? и ответ It’s opposite… образуют естественный короткий диалог."}
,{"id":"a1-u12-l01","unit":12,"unitTitle":"Course review and final assessment","title":"Everyday communication review","objective":"Объединять грамматику и лексику курса в практических ситуациях","theory":"В итоговой практике используй знакомые конструкции: Present Simple для привычек, there is/are для описания места, have got для принадлежности, can для способностей и вежливые просьбы с Could you…? Внимательно проверяй порядок слов в вопросах.","question":"Ты хочешь узнать, есть ли поблизости супермаркет, и попросить объяснить дорогу. Какой вариант правильный?","options":["Is there a supermarket near here? Could you tell me how to get there?","There is supermarket near? You tell me road?","Does a supermarket near here? Can you to explain?","Is supermarket there near here? Could tell road me?"],"correct":0,"explanation":"Is there…? — правильная конструкция вопроса о наличии места. Could you tell me…? — вежливая просьба."},{"id":"a1-u12-l02","unit":12,"unitTitle":"Course review and final assessment","title":"Reading for practical information","objective":"Извлекать основную информацию из короткого бытового сообщения","theory":"При чтении коротких объявлений ищи ключевые детали: время, место, цену, дату и условия. Необязательно переводить каждое слово — сначала определи, какую информацию требуется найти.","question":"Объявление: “The city library is open from 10 a.m. to 6 p.m. Monday to Saturday. It is closed on Sundays.” Когда библиотека закрыта?","options":["В субботу","В понедельник","В воскресенье","Каждый день после 10 утра"],"correct":2,"explanation":"В последнем предложении прямо сказано: It is closed on Sundays — по воскресеньям библиотека закрыта."},{"id":"a1-u12-l03","unit":12,"unitTitle":"Course review and final assessment","title":"A1 final checkpoint","objective":"Проверить, умеешь ли ты применять базовые навыки A1 в связном контексте","theory":"Финальная проверка объединяет темы курса: личная информация, повседневные действия, город, покупки и простые просьбы. На уровне A1 важно понимать короткие фразы и строить простые грамматически корректные предложения.","question":"Выбери грамматически правильный мини-диалог.","options":["A: What time does the shop open? B: It opens at nine.","A: What time do the shop opens? B: It open at nine.","A: When the shop open? B: It opening nine.","A: What time is shop open? B: It do open nine."],"correct":0,"explanation":"В вопросе с he/she/it используется does + начальная форма open. В ответе — opens с окончанием -s."}];
  const UNIT_COUNT = 12;
  const XP_PER_LESSON = 10;

  const originalOpenLanguageLevel = window.openLanguageLevel;
  const originalOpenStarterLanguageLesson = window.openStarterLanguageLesson;

  let activeLessonId = null;
  let selectedOption = null;
  let answerChecked = false;

  function readProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function completedSet() {
    const progress = readProgress();
    return new Set(Array.isArray(progress[COURSE_ID]) ? progress[COURSE_ID] : []);
  }

  function isDone(id) {
    return completedSet().has(id);
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function getLanguage(id) {
    return (window.languagePrograms || []).find(item => item.id === id);
  }

  function getUnitProgress(unitNumber) {
    const lessons = LESSONS.filter(item => item.unit === unitNumber);
    const done = lessons.filter(item => isDone(item.id)).length;
    return { done, total: lessons.length, percent: Math.round(done / lessons.length * 100) };
  }

  function renderLevel() {
    const target = document.getElementById('languageLevelContent');
    if (!target) return;

    const doneCount = LESSONS.filter(item => isDone(item.id)).length;
    const percent = Math.round(doneCount / LESSONS.length * 100);
    const unitsHtml = Array.from({ length: UNIT_COUNT }, (_, index) => {
      const unitNumber = index + 1;
      const unitLessons = LESSONS.filter(item => item.unit === unitNumber);
      const stats = getUnitProgress(unitNumber);
      const firstLesson = unitLessons[0];
      return `
        <div class="card">
          <div class="cardrow">
            <strong>${unitNumber}. ${esc(firstLesson.unitTitle)}</strong>
            <span class="tag">${stats.done}/${stats.total}</span>
          </div>
          <p class="muted">${esc(unitLessons[0].objective)} · ${stats.percent}% завершено</p>
          <div class="progress"><i style="width:${stats.percent}%"></i></div>
          <div class="lesson-list" style="margin-top:12px">
            ${unitLessons.map((lesson, index) => `
              <button class="lesson-item ${isDone(lesson.id) ? 'done' : ''}"
                onclick="openEDUCourseLesson('${lesson.id}')">
                <div class="lesson-num">${isDone(lesson.id) ? '✓' : (index + 1)}</div>
                <div class="lesson-info">
                  <strong>${esc(lesson.title)}</strong>
                  <small>${esc(lesson.objective)}</small>
                </div>
                <span>→</span>
                              </button>`).join('')}
          </div>
        </div>`;
    }).join('');

    target.innerHTML = `
      <div class="eyebrow">🇬🇧 ENGLISH · CEFR A1</div>
      <h1>Английский A1</h1>
      <p>Полноценный начальный курс: повседневные ситуации, базовая грамматика и практическое общение.</p>
      <div class="card">
        <div class="cardrow"><strong>Прогресс курса</strong><strong>${percent}%</strong></div>
        <div class="progress"><i style="width:${percent}%"></i></div>
        <p class="muted">${doneCount} из ${LESSONS.length} уроков завершено · ${UNIT_COUNT} тематических разделов</p>
        <span class="tag">36 уроков · ориентир A1</span>
      </div>
      <h2>Учебная программа</h2>
      ${unitsHtml}
      <div class="notice">Уроки открыты для самостоятельного прохождения. XP начисляется один раз за каждый урок; повторное прохождение не увеличивает опыт.</div>
      <button class="secondary" style="width:100%;margin-top:14px"
        onclick="openLanguage('en')">← К языкам</button>`;
  }

  function renderLesson(id) {
    const lesson = LESSONS.find(item => item.id === id);
    if (!lesson) return;
    activeLessonId = id;
    selectedOption = null;
    answerChecked = false;

    const target = document.getElementById('languageLessonContent');
    if (!target) return;

    const unitLessons = LESSONS.filter(item => item.unit === lesson.unit);
    const lessonIndex = unitLessons.findIndex(item => item.id === id);
    const alreadyDone = isDone(id);

    target.innerHTML = `
      <div class="eyebrow">🇬🇧 ENGLISH · A1 · UNIT ${lesson.unit}</div>
      <h1>${esc(lesson.title)}</h1>
      <p>${esc(lesson.unitTitle)} · Урок ${lessonIndex + 1} из ${unitLessons.length}</p>
      <div class="card">
        <span class="tag">ЦЕЛЬ УРОКА</span>
        <p style="color:#e1e9ee;margin-top:10px">${esc(lesson.objective)}</p>
      </div>
      <div class="card lesson-body">
        <div class="eyebrow">ОБЪЯСНЕНИЕ</div>
        <p>${esc(lesson.theory)}</p>
      </div>
      <h2>Практика</h2>
      <p style="color:#e1e9ee">${esc(lesson.question)}</p>
      <div id="eduA1Options">
        ${lesson.options.map((option, index) => `
          <button class="quiz-option" data-option="${index}"
            onclick="selectEDUA1Option(${index})">${String.fromCharCode(65 + index)}. ${esc(option)}</button>
        `).join('')}
      </div>
      <div id="eduA1Feedback"></div>
      <button class="primary" id="eduA1Check" style="width:100%;margin-top:12px"
        onclick="checkEDUA1Answer()">Проверить ответ</button>
      <button class="secondary" id="eduA1Finish" style="width:100%;margin-top:9px;display:none"
        onclick="finishEDUA1Lesson()">Завершить урок →</button>
      ${alreadyDone ? '<p class="muted">Урок уже завершён. Повторное прохождение не начисляет XP.</p>' : ''}
      <button class="ghost" style="width:100%;margin-top:10px"
        onclick="openLanguageLevel('en','A1')">← К программе A1</button>`;
    if (typeof window.showPage === 'function') window.showPage('languageLesson');
  }

  window.openEDUCourseLesson = renderLesson;

  window.selectEDUA1Option = function (index) {
    if (answerChecked) return;
    const lesson = LESSONS.find(item => item.id === activeLessonId);
    if (!lesson || index < 0 || index >= lesson.options.length) return;
    selectedOption = index;
    document.querySelectorAll('#eduA1Options .quiz-option').forEach((button, i) => {
      button.classList.toggle('selected', i === index);
    });
  };

  window.checkEDUA1Answer = function () {
    const lesson = LESSONS.find(item => item.id === activeLessonId);
    if (!lesson || selectedOption === null) {
      window.alert('Сначала выбери ответ.');
      return;
    }

    answerChecked = true;
    const correct = selectedOption === lesson.correct;
    document.querySelectorAll('#eduA1Options .quiz-option').forEach((button, index) => {
      if (index === lesson.correct) button.classList.add('correct');
      else if (index === selectedOption) button.classList.add('wrong');
    });

    const feedback = document.getElementById('eduA1Feedback');
    if (feedback) {
      feedback.innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}">
        <strong>${correct ? 'Верно!' : 'Ответ неверный'}</strong>
        <p>${esc(lesson.explanation)}</p>
        ${!correct ? '<p>Посмотри на объяснение и попробуй ещё раз.</p>' : ''}
      </div>`;
    }

    const check = document.getElementById('eduA1Check');
    const finish = document.getElementById('eduA1Finish');
    if (check) check.style.display = 'none';
    if (finish) {
      finish.style.display = 'block';
      finish.textContent = correct ? (isDone(lesson.id) ? 'Вернуться к программе →' : 'Завершить и получить 10 XP') : 'Повторить вопрос';
    }
  };

  window.finishEDUA1Lesson = function () {
    const lesson = LESSONS.find(item => item.id === activeLessonId);
    if (!lesson || !answerChecked) return;
    if (selectedOption !== lesson.correct) {
      renderLesson(lesson.id);
            return;
    }

    if (!isDone(lesson.id)) {
      const progress = readProgress();
      const completed = Array.isArray(progress[COURSE_ID]) ? progress[COURSE_ID] : [];
      completed.push(lesson.id);
      progress[COURSE_ID] = completed;
      writeProgress(progress);

      // Keep the app's existing XP and lesson counters in sync.
      let currentXP = Number(localStorage.getItem('edu_xp') || 0);
      currentXP += XP_PER_LESSON;
      localStorage.setItem('edu_xp', String(currentXP));

      let allCompleted = [];
      try { allCompleted = JSON.parse(localStorage.getItem('edu_completed') || '[]'); } catch (_) {}
      const completedId = 'language_en_A1_' + lesson.id;
      if (!allCompleted.includes(completedId)) {
        allCompleted.push(completedId);
        localStorage.setItem('edu_completed', JSON.stringify(allCompleted));
      }

      // Update the existing global variables when they are available.
      try { if (typeof xp !== 'undefined') xp = currentXP; } catch (_) {}
      try {
        if (typeof completedLessons !== 'undefined') {
          if (!completedLessons.includes(completedId)) completedLessons.push(completedId);
        }
      } catch (_) {}
      if (typeof window.renderStats === 'function') window.renderStats();
    }

    window.openLanguageLevel('en', 'A1');
  };

  window.openLanguageLevel = function (languageId, level) {
    if (languageId === 'en' && level === 'A1') {
      window.currentLanguage = 'en';
      window.currentLanguageLevel = 'A1';
      try {
        if (typeof currentLanguage !== 'undefined') currentLanguage = 'en';
        if (typeof currentLanguageLevel !== 'undefined') currentLanguageLevel = 'A1';
        if (typeof selectedLevels !== 'undefined') {
          selectedLevels.en = 'A1';
          localStorage.setItem('edu_language_levels', JSON.stringify(selectedLevels));
        }
      } catch (_) {}
      renderLevel();
      if (typeof window.renderLanguageCourses === 'function') window.renderLanguageCourses();
      if (typeof window.renderStats === 'function') window.renderStats();
      if (typeof window.showPage === 'function') window.showPage('languageLevel');
      return;
    }

    // Do not show the same beginner demo lesson for every advanced level.
    const language = getLanguage(languageId);
    const target = document.getElementById('languageLevelContent');
    if (target) {
      const levelName = esc(level);
      const languageName = language ? esc(language.name) : esc(languageId);
      target.innerHTML = `
        <div class="eyebrow">${language ? language.flag : ''} ${languageName.toUpperCase()}</div>
        <h1>${levelName}</h1>
        <div class="notice">
          Этот уровень не будет подменяться упражнениями для начинающих.
          Полноценная программа с отдельной лексикой, грамматикой, чтением,
          аудированием и итоговой проверкой ещё не подключена.
        </div>
        <button class="secondary" style="width:100%;margin-top:14px"
          onclick="openLanguage('${esc(languageId)}')">← К уровням языка</button>`;
      if (typeof window.showPage === 'function') window.showPage('languageLevel');
    } else if (typeof originalOpenLanguageLevel === 'function') {
      originalOpenLanguageLevel(languageId, level);
    }
  };

  window.openStarterLanguageLesson = function () {
    if (window.currentLanguage === 'en' && window.currentLanguageLevel === 'A1') {
      const next = LESSONS.find(item => !isDone(item.id)) || LESSONS[0];
      renderLesson(next.id);
      return;
    }
    if (typeof originalOpenStarterLanguageLesson === 'function') {
      originalOpenStarterLanguageLesson();
    }
  };

  // Expose a compact read-only catalogue for future course modules.
  window.EDUCourseEngine = {
    version: '2.0.0',
    getCourseInfo() {
      return { language: 'en', level: 'A1', units: UNIT_COUNT, lessons: LESSONS.length };
    },
    getProgress() {
      const done = LESSONS.filter(item => isDone(item.id)).length;
      return { completed: done, total: LESSONS.length, percent: Math.round(done / LESSONS.length * 100) };
    }
  };

  console.info('[EDU Academy] Course engine loaded:', LESSONS.length, 'English A1 lessons');
})();
