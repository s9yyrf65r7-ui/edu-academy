/* EDU Academy — authored English A1 curriculum. Original exercises aligned to CEFR A1 can-do outcomes. */
(function(){'use strict';
 const EDU = globalThis.EDU = globalThis.EDU || {};
 const units=[{"title":"Hello! Introducing yourself","theory":"Используй I am / I'm для имени и состояния. Вопрос What is your name? задаёт имя; Where are you from? — страну происхождения. Ответ: I'm from Russia. My означает «мой/моя» и ставится перед существительным: my bag. Артикль a/an ставится перед профессией в единственном числе: I'm a student.","vocab":["hello — здравствуйте","name — имя","from — из","student — студент","teacher — учитель"],"exercises":[{"type":"choice","prompt":"This is ___ bag. (Это моя сумка.)","options":["My","Me","I","Mine"],"answer":"My","explanation":"Перед существительным bag используется притяжательное местоимение my."},{"type":"choice","prompt":"Where ___ you from?","options":["is","are","am","be"],"answer":"are","explanation":"С местоимением you используется форма are."},{"type":"fill","prompt":"I ___ a student.","answer":"am","explanation":"С I используется am: I am a student."},{"type":"translate","prompt":"Переведи: Они из Италии.","answer":"They are from Italy.","accept":["They are from Italy.","They're from Italy."],"explanation":"They are from + название страны."},{"type":"word_order","prompt":"Составь вопрос: Откуда ты?","words":["Where","are","you","from"],"answer":"Where are you from?","explanation":"Вопросительное слово + are + подлежащее + from."},{"type":"choice","prompt":"Choose the correct sentence about a person’s job.","options":["She are a teacher.","She is a teacher.","She am teacher.","She be a teacher."],"answer":"She is a teacher.","explanation":"С he/she/it используется is; перед профессией в единственном числе нужен a/an."}]},{"title":"People, countries and nationalities","theory":"Названия стран и национальностей пишутся с заглавной буквы: Japan — Japanese, Spain — Spanish. Для описания человека используйте be: He is Italian. Вопросы: Is she...? Are they...?","vocab":["country — страна","nationality — национальность","Japanese — японец/японский","Spanish — испанец/испанский","Brazilian — бразилец/бразильский"],"exercises":[{"type":"choice","prompt":"Maria is from Spain. She is ___.","options":["Spain","Spanish","Spaniardly","a Spain"],"answer":"Spanish","explanation":"Для национальности используется Spanish."},{"type":"fill","prompt":"They ___ from Brazil.","answer":"are","explanation":"They сочетается с are."},{"type":"choice","prompt":"___ he from Germany?","options":["Are","Am","Is","Be"],"answer":"Is","explanation":"Вопрос с he строится с Is."},{"type":"translate","prompt":"Переведи: Мы из Японии.","answer":"We are from Japan.","accept":["We are from Japan.","We're from Japan."],"explanation":"We are from + страна."},{"type":"word_order","prompt":"Составь предложение: Она из Канады.","words":["She","is","from","Canada"],"answer":"She is from Canada.","explanation":"Утвердительный порядок: подлежащее + is + from + страна."},{"type":"choice","prompt":"Choose the correct question.","options":["Are they from Italy?","Is they from Italy?","They are from Italy?","Do they from Italy?"],"answer":"Are they from Italy?","explanation":"С they используется are; в общем вопросе are ставится перед подлежащим."}]},{"title":"Family and relationships","theory":"Притяжательное 's показывает принадлежность: Anna's brother. Have got обозначает наличие: I have got a sister; He has got two brothers. В отрицании: haven't got / hasn't got.","vocab":["parents — родители","brother — брат","sister — сестра","husband — муж","wife — жена","cousin — двоюродный брат/сестра"],"exercises":[{"type":"choice","prompt":"Tom ___ got two sisters.","options":["have","has","is","are"],"answer":"has","explanation":"С he/she/it используется has got."},{"type":"fill","prompt":"I have got one ___. (брат)","answer":"brother","explanation":"Brother означает «брат»."},{"type":"choice","prompt":"This is ___ car. (машина Анны)","options":["Anna","Annas","Anna's","Annas'"],"answer":"Anna's","explanation":"Апостроф + s обозначает принадлежность в единственном числе."},{"type":"translate","prompt":"Переведи: У меня нет сестры.","answer":"I haven't got a sister.","accept":["I haven't got a sister.","I do not have a sister.","I don't have a sister."],"explanation":"Отрицание have got — haven't got."},{"type":"word_order","prompt":"Составь предложение: У него большая семья.","words":["He","has","got","a","big","family"],"answer":"He has got a big family.","explanation":"He + has got + объект."},{"type":"choice","prompt":"___ you got any cousins?","options":["Has","Have","Are","Do"],"answer":"Have","explanation":"В вопросе с you используется Have you got...?"}]},{"title":"My home","theory":"There is используется с одним предметом, there are — с несколькими: There is a table. There are two chairs. Для местоположения используйте in, on, under, next to и between.","vocab":["kitchen — кухня","bedroom — спальня","living room — гостиная","shelf — полка","between — между","next to — рядом"],"exercises":[{"type":"choice","prompt":"There ___ a sofa in the living room.","options":["are","is","am","be"],"answer":"is","explanation":"Sofa — единственное число, поэтому there is."},{"type":"fill","prompt":"There ___ three windows in the room.","answer":"are","explanation":"Three windows — множественное число, поэтому there are."},{"type":"choice","prompt":"The book is ___ the table.","options":["on","between","under to","at"],"answer":"on","explanation":"On означает «на поверхности»."},{"type":"translate","prompt":"Переведи: На кухне есть два стула.","answer":"There are two chairs in the kitchen.","accept":["There are two chairs in the kitchen."],"explanation":"Two chairs — множественное число; место обозначается in the kitchen."},{"type":"word_order","prompt":"Составь предложение: Моя спальня рядом с кухней.","words":["My","bedroom","is","next","to","the","kitchen"],"answer":"My bedroom is next to the kitchen.","explanation":"Next to — устойчивый предлог «рядом с»."},{"type":"choice","prompt":"Which sentence correctly describes two desks?","options":["There are a desk.","There is two desks.","There are two desks.","There be two desks."],"answer":"There are two desks.","explanation":"С множественным числом используется there are."}]},{"title":"Daily routine and the time","theory":"Present Simple описывает привычки. I/you/we/they work; he/she/it works. Вопросы строятся с do/does. Наречия частотности usually, often, never обычно стоят перед смысловым глаголом.","vocab":["wake up — просыпаться","get dressed — одеваться","have breakfast — завтракать","usually — обычно","sometimes — иногда","at seven — в семь часов"],"exercises":[{"type":"choice","prompt":"She ___ up at 7 every day.","options":["wake","wakes","waking","woken"],"answer":"wakes","explanation":"В Present Simple после she к глаголу добавляется -s."},{"type":"fill","prompt":"I ___ breakfast at eight. (have)","answer":"have","explanation":"С I используется начальная форма глагола."},{"type":"choice","prompt":"___ he work on Sundays?","options":["Do","Does","Is","Are"],"answer":"Does","explanation":"Вопрос в Present Simple с he начинается с Does; основной глагол остаётся без -s."},{"type":"translate","prompt":"Переведи: Я обычно хожу на работу на автобусе.","answer":"I usually go to work by bus.","accept":["I usually go to work by bus.","I usually travel to work by bus."],"explanation":"Usually ставится перед смысловым глаголом; by bus — на автобусе."},{"type":"word_order","prompt":"Составь вопрос: Во сколько ты встаёшь?","words":["What","time","do","you","get","up"],"answer":"What time do you get up?","explanation":"What time + do + you + начальная форма глагола."},{"type":"choice","prompt":"Choose the correct negative sentence.","options":["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],"answer":"He doesn't like tea.","explanation":"После doesn't смысловой глагол используется без окончания -s."}]},{"title":"Food and ordering in a café","theory":"Исчисляемые существительные имеют форму множественного числа: an apple — apples. Неисчисляемые: water, rice, bread. Some обычно употребляется в утверждениях, any — в вопросах и отрицаниях. Вежливый заказ: I'd like..., Can I have...?","vocab":["menu — меню","bill — счёт","water — вода","bread — хлеб","some — немного/несколько","I'd like — я бы хотел"],"exercises":[{"type":"choice","prompt":"How ___ apples do you need?","options":["much","many","any","some"],"answer":"many","explanation":"Apples — исчисляемое существительное во множественном числе."},{"type":"choice","prompt":"There isn't ___ milk.","options":["some","many","any","a"],"answer":"any","explanation":"В отрицании с неисчисляемым существительным используется any."},{"type":"fill","prompt":"I'd ___ a cup of tea, please.","answer":"like","explanation":"Вежливая просьба: I'd like."},{"type":"translate","prompt":"Переведи: Можно мне меню, пожалуйста?","answer":"Can I have the menu, please?","accept":["Can I have the menu, please?","Could I have the menu, please?"],"explanation":"Can I have...? — стандартная вежливая просьба."},{"type":"word_order","prompt":"Составь фразу заказа: Я бы хотел салат.","words":["I'd","like","a","salad"],"answer":"I'd like a salad.","explanation":"I'd like + существительное; перед salad нужен артикль a."},{"type":"choice","prompt":"Which noun is uncountable?","options":["banana","sandwich","rice","tomato"],"answer":"rice","explanation":"Rice обычно неисчисляемое существительное."}]},{"title":"In the town and asking for directions","theory":"Can используется для просьб и возможностей: Can you help me? Повелительное наклонение даёт инструкции: Turn left, Go straight on. Предлоги: opposite — напротив, next to — рядом, between — между.","vocab":["turn left — поверните налево","go straight — идите прямо","opposite — напротив","traffic lights — светофор","station — станция/вокзал"],"exercises":[{"type":"choice","prompt":"___ you tell me the way to the station?","options":["Do","Are","Can","Have"],"answer":"Can","explanation":"Can you...? используется для вежливой просьбы."},{"type":"fill","prompt":"Go ___ on and turn right. (прямо)","answer":"straight","explanation":"Go straight on — идите прямо."},{"type":"choice","prompt":"The bank is ___ the supermarket. They are across the street.","options":["opposite","under","between","inside"],"answer":"opposite","explanation":"Opposite означает «напротив»."},{"type":"translate","prompt":"Переведи: Поверните налево у светофора.","answer":"Turn left at the traffic lights.","accept":["Turn left at the traffic lights.","Turn left at the traffic light."],"explanation":"Turn left — поверните налево; at the traffic lights — у светофора."},{"type":"word_order","prompt":"Составь вопрос: Где ближайшая автобусная остановка?","words":["Where","is","the","nearest","bus","stop"],"answer":"Where is the nearest bus stop?","explanation":"Where + is + определённая группа подлежащего."},{"type":"choice","prompt":"Choose the correct instruction.","options":["Turns right.","Turning right.","Turn right.","To turn right."],"answer":"Turn right.","explanation":"Повелительная форма глагола совпадает с начальной формой."}]},{"title":"Work, study and abilities","theory":"Can/can't выражает способность и разрешение. После can всегда используется начальная форма глагола без to: She can speak English. Вопрос: Can you...? Для профессий используйте a/an.","vocab":["job — работа","office — офис","colleague — коллега","learn — учиться/изучать","speak — говорить","drive — водить"],"exercises":[{"type":"choice","prompt":"My brother can ___ very well.","options":["swims","swimming","swim","to swim"],"answer":"swim","explanation":"После can используется инфинитив без to."},{"type":"fill","prompt":"She ___ speak French. (умеет)","answer":"can","explanation":"Can не меняется по лицам."},{"type":"choice","prompt":"He is ___ engineer.","options":["a","an","the","—"],"answer":"an","explanation":"Перед engineer используется an, так как слово начинается с гласного звука."},{"type":"translate","prompt":"Переведи: Я не умею водить машину.","answer":"I can't drive a car.","accept":["I can't drive a car.","I cannot drive a car."],"explanation":"Can't выражает отсутствие способности."},{"type":"word_order","prompt":"Составь вопрос: Ты говоришь по-английски?","words":["Can","you","speak","English"],"answer":"Can you speak English?","explanation":"Can ставится перед подлежащим в общем вопросе."},{"type":"choice","prompt":"Which sentence correctly describes an ability?","options":["She cans sing.","She can sings.","She can sing.","She can to sing."],"answer":"She can sing.","explanation":"Can не получает окончание -s; после него глагол без to."}]},{"title":"Free time and hobbies","theory":"Для предпочтений используйте like/love/hate + существительное или глагол с -ing: I like music. I enjoy reading. Для предложений и приглашений: Would you like to...? — не путайте с Do you like...?","vocab":["hobby — увлечение","reading — чтение","cycling — езда на велосипеде","enjoy — получать удовольствие","would you like — не хотели бы вы"],"exercises":[{"type":"choice","prompt":"I enjoy ___ books.","options":["read","to reading","reading","reads"],"answer":"reading","explanation":"После enjoy используется герундий — форма глагола с -ing."},{"type":"fill","prompt":"She likes ___ football. (play)","answer":"playing","explanation":"После like возможно -ing; здесь ожидается playing."},{"type":"choice","prompt":"___ you like to go to the cinema?","options":["Do","Would","Are","Have"],"answer":"Would","explanation":"Would you like to...? — приглашение или предложение."},{"type":"translate","prompt":"Переведи: Мне нравится кататься на велосипеде.","answer":"I like cycling.","accept":["I like cycling.","I like riding a bike."],"explanation":"Like + -ing описывает занятие, которое нравится."},{"type":"word_order","prompt":"Составь предложение: Они любят слушать музыку.","words":["They","love","listening","to","music"],"answer":"They love listening to music.","explanation":"Love + герундий; listen требует to перед music."},{"type":"choice","prompt":"Choose the natural invitation.","options":["Do you like come with us?","Would you like to come with us?","Are you like to come?","Would you like coming with us?"],"answer":"Would you like to come with us?","explanation":"После Would you like используется to + начальная форма."}]},{"title":"Clothes and the weather","theory":"Present Continuous описывает действие сейчас: am/is/are + глагол-ing. Сравни: I wear a coat every winter (привычка) и I'm wearing a coat now (сейчас). Для погоды: It's sunny/raining/cold.","vocab":["jacket — куртка","coat — пальто","trainers — кроссовки","cloudy — облачно","raining — идёт дождь","wear — носить"],"exercises":[{"type":"choice","prompt":"Look! It ___.","options":["rains","is raining","rain"," raining"],"answer":"is raining","explanation":"Look! указывает на происходящее сейчас; Present Continuous."},{"type":"fill","prompt":"She is ___ a blue jacket. (wear)","answer":"wearing","explanation":"Present Continuous: is + wearing."},{"type":"choice","prompt":"I usually ___ jeans to work.","options":["am wearing","wear","wearing","wears"],"answer":"wear","explanation":"Usually обозначает привычку, поэтому Present Simple."},{"type":"translate","prompt":"Переведи: Сейчас они играют в парке.","answer":"They are playing in the park now.","accept":["They are playing in the park now.","They're playing in the park now."],"explanation":"Now — маркер Present Continuous."},{"type":"word_order","prompt":"Составь вопрос: Что ты сейчас делаешь?","words":["What","are","you","doing","now"],"answer":"What are you doing now?","explanation":"Вопрос: What + are + you + глагол-ing."},{"type":"choice","prompt":"Choose the correct contrast.","options":["I am going to work every day.","I go to work every day.","I going to work every day.","I goes to work every day."],"answer":"I go to work every day.","explanation":"Регулярное действие выражается Present Simple."}]},{"title":"Health and giving advice","theory":"Have got описывает симптомы и состояния: I've got a headache. Should/shouldn't дают совет: You should rest. Для запрета или необходимости на базовом уровне используйте must/mustn't.","vocab":["headache — головная боль","stomach ache — боль в животе","cough — кашель","rest — отдыхать","should — следует","medicine — лекарство"],"exercises":[{"type":"choice","prompt":"I've got ___ headache.","options":["a","an","the","—"],"answer":"a","explanation":"Headache — исчисляемое существительное в единственном числе."},{"type":"fill","prompt":"You ___ drink more water. (совет)","answer":"should","explanation":"Should используется для рекомендации."},{"type":"choice","prompt":"You ___ smoke in a hospital.","options":["should","mustn't","can","are"],"answer":"mustn't","explanation":"Mustn't выражает строгий запрет."},{"type":"translate","prompt":"Переведи: Тебе следует отдохнуть.","answer":"You should rest.","accept":["You should rest.","You ought to rest."],"explanation":"Should + начальная форма глагола."},{"type":"word_order","prompt":"Составь предложение: У неё болит живот.","words":["She","has","got","a","stomach","ache"],"answer":"She has got a stomach ache.","explanation":"Have got в третьем лице принимает форму has got."},{"type":"choice","prompt":"Choose the correct advice.","options":["You should to see a doctor.","You should seeing a doctor.","You should see a doctor.","You should sees a doctor."],"answer":"You should see a doctor.","explanation":"После should используется начальная форма без to."}]},{"title":"Past events and memories","theory":"Past Simple описывает завершённые действия в прошлом. Для be: was с I/he/she/it, were с you/we/they. Правильные глаголы получают -ed; неправильные имеют отдельную форму: go — went, see — saw. В вопросах используется did + начальная форма.","vocab":["yesterday — вчера","last week — на прошлой неделе","visited — посетил","went — ходил/ездил","saw — видел","bought — купил"],"exercises":[{"type":"choice","prompt":"We ___ to the museum yesterday.","options":["go","went","gone","going"],"answer":"went","explanation":"Go — неправильный глагол; Past Simple — went."},{"type":"fill","prompt":"She ___ at home last night. (be)","answer":"was","explanation":"С she используется was."},{"type":"choice","prompt":"___ you watch the film yesterday?","options":["Do","Were","Did","Have"],"answer":"Did","explanation":"Вопрос Past Simple строится с did + начальная форма watch."},{"type":"translate","prompt":"Переведи: Вчера я купил новую книгу.","answer":"I bought a new book yesterday.","accept":["I bought a new book yesterday.","Yesterday I bought a new book."],"explanation":"Buy — bought в Past Simple."},{"type":"word_order","prompt":"Составь вопрос: Где ты был вчера?","words":["Where","were","you","yesterday"],"answer":"Where were you yesterday?","explanation":"С be вопрос строится перестановкой was/were перед подлежащим."},{"type":"choice","prompt":"Choose the correct negative.","options":["I didn't went there.","I not went there.","I didn't go there.","I don't went there."],"answer":"I didn't go there.","explanation":"После didn't используется начальная форма go."}]},{"title":"Future plans and A1 review","theory":"Be going to используется для планов и намерений: I'm going to study tonight. Вопрос: Are you going to...? Повтори базовые времена, вопросы, артикли и лексику. Итоговый блок проверяет применение материала в контексте.","vocab":["plan — план","tomorrow — завтра","next week — на следующей неделе","travel — путешествовать","intention — намерение"],"exercises":[{"type":"choice","prompt":"They ___ going to visit London next year.","options":["is","am","are","be"],"answer":"are","explanation":"С they используется are."},{"type":"fill","prompt":"I'm going to ___ English tonight. (study)","answer":"study","explanation":"После going to используется начальная форма глагола."},{"type":"choice","prompt":"___ she going to travel tomorrow?","options":["Does","Is","Do","Are"],"answer":"Is","explanation":"С she используется Is she going to...?"},{"type":"translate","prompt":"Переведи: Мы собираемся учиться вместе.","answer":"We are going to study together.","accept":["We are going to study together.","We're going to study together."],"explanation":"Be going to + начальная форма."},{"type":"word_order","prompt":"Составь предложение: Я собираюсь позвонить маме завтра.","words":["I'm","going","to","call","my","mum","tomorrow"],"answer":"I'm going to call my mum tomorrow.","explanation":"I'm going to + verb; tomorrow обозначает будущее время."},{"type":"choice","prompt":"Choose the grammatically correct sentence.","options":["She don't work on Mondays.","She doesn't works on Mondays.","She doesn't work on Mondays.","She isn't work on Mondays."],"answer":"She doesn't work on Mondays.","explanation":"Present Simple отрицание с she: doesn't + начальная форма."}]}];
 EDU.authoredCurriculum=EDU.authoredCurriculum||{};
 EDU.authoredCurriculum.en=EDU.authoredCurriculum.en||{};
 const lessonGuides = [{"goal":"Научишься представляться, называть имя, страну и профессию.","sections":[{"title":"Личные местоимения","body":"Местоимение заменяет имя человека или предмет. В английском важно выбрать правильное местоимение.","examples":["I — я","you — ты / вы","he — он, she — она, it — оно","we — мы, they — они"]},{"title":"Глагол to be: am / is / are","body":"To be означает «быть» или «являться». В русском настоящем времени его часто пропускают, но в английском предложении он обычно обязателен.","formula":"I am · he / she / it is · you / we / they are","examples":["I am Alex. — Я Алекс.","She is a student. — Она студентка.","They are from Spain. — Они из Испании."]},{"title":"Как задать вопрос","body":"Чтобы спросить имя, используй What is your name? Чтобы спросить страну — Where are you from? В вопросе с to be глагол ставится перед человеком.","formula":"Вопросительное слово + am / is / are + человек?","examples":["What is your name? — Как тебя зовут?","Are you a student? — Ты студент?"]},{"title":"Артикль a / an с профессией","body":"Перед профессией в единственном числе обычно нужен a или an. Выбор зависит от первого звука следующего слова: a teacher, an actor.","examples":["I am a teacher. — Я учитель.","She is an artist. — Она художница."]}],"mistakes":["I is Alex. → I am Alex.","I am student. → I am a student."]},{"goal":"Научишься говорить, откуда человек и какой у него национальности.","sections":[{"title":"Страна и национальность — не одно и то же","body":"Страна — место: Spain. Национальность — слово о человеке или его происхождении: Spanish. В английском названия стран и национальностей пишутся с заглавной буквы.","examples":["Japan — Japanese","Brazil — Brazilian","Germany — German","Russia — Russian"]},{"title":"Глагол to be для описания","body":"Используй am / is / are, чтобы сказать, откуда человек или какой он национальности.","formula":"He / She is + nationality. · They are + nationality.","examples":["He is Italian. — Он итальянец.","We are from Japan. — Мы из Японии."]},{"title":"Вопросы Is...? и Are...?","body":"Для вопроса поставь is или are перед подлежащим. Форма зависит от того, о ком спрашиваешь.","examples":["Is she from Canada? — Она из Канады?","Are they Brazilian? — Они бразильцы?"]}],"mistakes":["She are Spanish. → She is Spanish.","I am from russian. → I am from Russia."]},{"goal":"Научишься рассказывать о семье и говорить, что кому принадлежит.","sections":[{"title":"Притяжательные местоимения","body":"Они показывают, кому принадлежит предмет: my — мой, your — твой, his — его, her — её, our — наш, their — их. Ставятся перед существительным.","examples":["my sister — моя сестра","his father — его отец","their house — их дом"]},{"title":"Have got — иметь","body":"Have got / has got говорят о том, что у кого-то есть. С he, she, it используется has got; с I, you, we, they — have got.","formula":"I / you / we / they have got · he / she / it has got","examples":["I have got a sister. — У меня есть сестра.","He has got two brothers. — У него два брата."]},{"title":"Отрицание и вопрос","body":"Для отрицания добавь not: have not got (haven't got) или has not got (hasn't got). В вопросе have или has ставится перед человеком.","examples":["I haven't got a car. — У меня нет машины.","Have you got a cousin? — У тебя есть двоюродный брат или сестра?"]},{"title":"Притяжательное 's","body":"Чтобы показать принадлежность человеку, добавь апостроф и s к имени: Anna's book — книга Анны.","examples":["Tom's mother — мама Тома","My sister's phone — телефон моей сестры"]}],"mistakes":["He have got… → He has got…","Anna book → Anna's book."]},{"goal":"Научишься описывать комнату и говорить, где находятся вещи.","sections":[{"title":"There is и There are","body":"Эти конструкции означают «есть / находится». There is используется с одним предметом, there are — с несколькими.","formula":"There is + один предмет · There are + несколько предметов","examples":["There is a table. — Есть стол.","There are two chairs. — Есть два стула."]},{"title":"Артикли a / an","body":"A и an ставятся перед одним исчисляемым предметом, когда говорим о нём впервые. An используется перед гласным звуком, a — перед согласным.","examples":["a room — комната","an apple — яблоко"]},{"title":"Предлоги места","body":"Предлоги показывают, где находится предмет. Их удобно учить вместе с картинкой или реальным предметом.","examples":["in — внутри: in the room","on — на поверхности: on the table","under — под: under the chair","next to — рядом, between — между"]}],"mistakes":["There is two chairs. → There are two chairs.","The book is in the table (если книга сверху). → The book is on the table."]},{"goal":"Научишься рассказывать о привычках, распорядке дня и времени.","sections":[{"title":"Что такое Present Simple","body":"Present Simple — настоящее простое время. Оно описывает привычки, повторяющиеся действия, расписание и общеизвестные факты. Это не обязательно действие прямо сейчас.","examples":["I work every day. — Я работаю каждый день.","The sun rises in the east. — Солнце встаёт на востоке."]},{"title":"Утверждение","body":"С I, you, we, they используй обычную форму глагола. С he, she, it добавляй -s или -es. Если глагол заканчивается на согласную + y, обычно y меняется на ies: study → studies.","formula":"I / you / we / they work · he / she / it works","examples":["We study English. — Мы изучаем английский.","She watches TV. — Она смотрит телевизор."]},{"title":"Вопросы с do / does","body":"В Present Simple общий вопрос строится с do или does в начале. После does смысловой глагол возвращается к начальной форме без -s.","formula":"Do + I / you / we / they + verb? · Does + he / she / it + verb?","examples":["Do you work? — Ты работаешь?","Does he live here? — Он живёт здесь?"]},{"title":"Отрицание don't / doesn't","body":"Для отрицания используй don't или doesn't. После doesn't тоже ставится начальная форма глагола.","examples":["I don't drink coffee. — Я не пью кофе.","She doesn't drive. — Она не водит машину."]},{"title":"Наречия частотности","body":"Always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда. Обычно они стоят перед смысловым глаголом, но после be.","examples":["I usually get up at seven.","She is always busy."]}],"mistakes":["She work → She works.","Does he works? → Does he work?","He doesn't likes tea → He doesn't like tea."]},{"goal":"Научишься говорить о еде, количестве и делать заказ в кафе.","sections":[{"title":"Исчисляемые существительные","body":"Их можно посчитать поштучно: one apple, two apples. В единственном числе перед ними обычно нужен a/an.","examples":["an egg — одно яйцо","three eggs — три яйца"]},{"title":"Неисчисляемые существительные","body":"Их обычно не считают поштучно: water, milk, rice, bread. Не добавляй к ним обычное окончание множественного числа.","examples":["some water — немного воды","some bread — немного хлеба"]},{"title":"Some и any","body":"Some чаще используется в утвердительных предложениях. Any обычно используется в вопросах и отрицаниях. Есть исключения, например вежливые предложения с просьбой.","examples":["There is some milk. — Есть немного молока.","Is there any juice? — Есть сок?","I don't have any apples. — У меня нет яблок."]},{"title":"Вежливый заказ","body":"I'd like — вежливое «я бы хотел». Can I have...? — «Можно мне...?». Это естественные фразы для кафе.","examples":["I'd like a coffee, please. — Я бы хотел кофе, пожалуйста.","Can I have the menu? — Можно меню?"]}],"mistakes":["two bread → some bread / two pieces of bread.","I like a rice → I like rice."]},{"goal":"Научишься спрашивать дорогу и понимать простые инструкции.","sections":[{"title":"Can для просьб","body":"Can означает «мочь / уметь». С его помощью можно вежливо попросить о помощи. После can всегда идёт глагол в начальной форме без to.","formula":"Can + человек + verb?","examples":["Can you help me? — Вы можете мне помочь?","Can I ask a question? — Можно задать вопрос?"]},{"title":"Повелительные предложения","body":"Чтобы дать инструкцию или направление, используй начальную форму глагола без подлежащего you.","examples":["Turn left. — Поверните налево.","Go straight. — Идите прямо.","Cross the street. — Перейдите улицу."]},{"title":"Слова о расположении","body":"Они помогают объяснить, где находится место.","examples":["opposite — напротив","next to — рядом","between — между","near — недалеко от"]}],"mistakes":["Can you to help? → Can you help?","Turn to left → Turn left."]},{"goal":"Научишься говорить о работе, учёбе и своих умениях.","sections":[{"title":"Can и can't","body":"Can выражает умение или возможность, can't — отсутствие умения или невозможность. Форма can одинакова для всех лиц.","formula":"I / she / they can + verb · cannot / can't + verb","examples":["I can swim. — Я умею плавать.","He can't drive. — Он не умеет водить."]},{"title":"Вопрос с can","body":"Поставь can перед человеком. После него используй начальную форму глагола.","examples":["Can you speak English? — Ты умеешь говорить по-английски?","Can she use a computer? — Она умеет пользоваться компьютером?"]},{"title":"Профессии и a/an","body":"Перед профессией в единственном числе обычно ставится a или an.","examples":["He is a doctor. — Он врач.","She is an engineer. — Она инженер."]}],"mistakes":["She cans swim → She can swim.","I can to drive → I can drive."]},{"goal":"Научишься рассказывать о хобби и предпочтениях, приглашать людей.","sections":[{"title":"Like / love / hate","body":"Эти глаголы выражают отношение и предпочтения. После них можно поставить существительное или глагол с окончанием -ing.","formula":"like / love / hate + noun · like / love / hate + verb-ing","examples":["I like music. — Мне нравится музыка.","I love reading. — Я люблю читать.","He hates cooking. — Он ненавидит готовить."]},{"title":"Enjoy + -ing","body":"После enjoy используется форма глагола с -ing, а не инфинитив с to.","examples":["She enjoys dancing. — Ей нравится танцевать.","We enjoy travelling. — Нам нравится путешествовать."]},{"title":"Do you like? и Would you like?","body":"Do you like...? спрашивает о предпочтении вообще. Would you like...? предлагает что-то сейчас или приглашает.","examples":["Do you like tea? — Ты любишь чай?","Would you like some tea? — Хочешь чаю?"]}],"mistakes":["I enjoy to read → I enjoy reading.","Would you like go? → Would you like to go?"]},{"goal":"Научишься описывать одежду и погоду, отличать привычки от действий сейчас.","sections":[{"title":"Present Continuous","body":"Present Continuous описывает действие, которое происходит сейчас или в текущий период. Он строится из формы be и глагола с окончанием -ing.","formula":"am / is / are + verb-ing","examples":["I am reading now. — Я сейчас читаю.","They are playing. — Они играют."]},{"title":"Как добавить -ing","body":"Обычно добавь -ing: work → working. Если слово заканчивается на немую -e, убери её: make → making. В некоторых коротких словах согласная удваивается: run → running.","examples":["write → writing","swim → swimming"]},{"title":"Present Simple или Present Continuous","body":"Present Simple — привычка или регулярное действие. Present Continuous — действие прямо сейчас или временная ситуация.","examples":["I wear a coat every winter. — Я ношу пальто каждую зиму.","I'm wearing a coat now. — Сейчас на мне пальто."]},{"title":"Погода","body":"Для описания погоды часто используется it: It's sunny, It's cold, It's raining.","examples":["It's cloudy today. — Сегодня облачно.","It's raining now. — Сейчас идёт дождь."]}],"mistakes":["She is wear a coat → She is wearing a coat.","I am work every day → I work every day."]},{"goal":"Научишься назвать простые симптомы и давать советы.","sections":[{"title":"Как сказать, что болит","body":"Have got часто используется, чтобы сообщить о симптоме или состоянии. Перед некоторыми названиями недомоганий используется a.","examples":["I've got a headache. — У меня болит голова.","He's got a cough. — У него кашель."]},{"title":"Should и shouldn't","body":"Should — мягкий совет «следует». Shouldn't — совет не делать что-либо. После них используется начальная форма глагола без to.","formula":"should / shouldn't + verb","examples":["You should rest. — Тебе следует отдохнуть.","You shouldn't work when you're ill. — Не стоит работать, когда ты болеешь."]},{"title":"Must и mustn't","body":"Must выражает сильную необходимость или правило. Mustn't означает строгий запрет.","examples":["You must see a doctor. — Тебе нужно обратиться к врачу.","You mustn't take too much medicine. — Нельзя принимать слишком много лекарства."]}],"mistakes":["You should to rest → You should rest.","He should rests → He should rest."]},{"goal":"Научишься рассказывать о событиях, которые уже произошли.","sections":[{"title":"Что такое Past Simple","body":"Past Simple — простое прошедшее время. Оно описывает действие, которое произошло и завершилось в прошлом. Часто рядом стоят yesterday, last week, two days ago.","examples":["I visited my friend yesterday. — Я навестил друга вчера.","She bought a book last week. — Она купила книгу на прошлой неделе."]},{"title":"Правильные глаголы","body":"У правильных глаголов прошедшая форма обычно образуется добавлением -ed: work → worked. Если глагол заканчивается на -e, добавь только -d: live → lived. У согласной + y часто y меняется на ied: study → studied.","examples":["play → played","live → lived","study → studied"]},{"title":"Неправильные глаголы","body":"У неправильных глаголов прошедшая форма не образуется по общему правилу -ed. Её нужно запомнить: go → went, see → saw, buy → bought. Третья форма нужна в других временах, сейчас сосредоточься на второй форме.","examples":["go → went — идти → ходил","see → saw — видеть → видел","buy → bought — покупать → купил"]},{"title":"Was и were","body":"Прошедшие формы глагола be: was используется с I / he / she / it; were — с you / we / they.","examples":["I was at home. — Я был дома.","They were happy. — Они были счастливы."]},{"title":"Вопросы и отрицания с did","body":"В вопросе ставь did перед человеком, в отрицании используй didn't. После did / didn't смысловой глагол всегда возвращается к начальной форме.","formula":"Did + subject + verb? · subject + didn't + verb","examples":["Did you go? — Ты ходил?","I didn't see him. — Я его не видел."]}],"mistakes":["Did you went? → Did you go?","I didn't saw → I didn't see.","buyed → bought."]},{"goal":"Научишься говорить о планах и повторишь основные темы уровня A1.","sections":[{"title":"Be going to — планы","body":"Конструкция be going to используется, когда говорим о намерении или плане на будущее. Форма be меняется в зависимости от подлежащего.","formula":"am / is / are + going to + начальная форма глагола","examples":["I'm going to study tonight. — Я собираюсь заниматься сегодня вечером.","They are going to travel. — Они собираются путешествовать."]},{"title":"Вопросы и отрицания","body":"Вопрос строится перестановкой am / is / are перед человеком. Для отрицания добавь not после be.","examples":["Are you going to work tomorrow? — Ты собираешься работать завтра?","She isn't going to drive. — Она не собирается водить."]},{"title":"Как выбрать время","body":"Present Simple — привычки и факты. Present Continuous — то, что происходит сейчас. Past Simple — завершённое прошлое. Be going to — планы и намерения.","examples":["I work every day. — Я работаю каждый день.","I'm working now. — Я сейчас работаю.","I worked yesterday. — Я работал вчера.","I'm going to work tomorrow. — Я собираюсь работать завтра."]}],"mistakes":["I going to study → I'm going to study.","She is going to studies → She is going to study."]}];
 // Extra topic-specific prompts widen the random pool for every A1 unit.
 const additionalA1Exercises = [
  [
   {id:'en_a1_u1_pronoun',type:'choice',skill:'grammar',prompt:'___ is our new English teacher.',options:['She','Her','Hers','They'],answer:'She',explanation:'Перед сказуемым в роли подлежащего используем личное местоимение she.',hint:'Кто выполняет действие или кем является человек?',hint2:'Нужна форма именительного падежа.'},
   {id:'en_a1_u1_plural_be',type:'fill',skill:'grammar',prompt:'My friends ___ from Canada.',answer:'are',explanation:'С подлежащим во множественном числе my friends используется are.',hint:'My friends — это несколько человек.',hint2:'Выбери форму be для they.'}
  ],
  [
   {id:'en_a1_u2_italian',type:'choice',skill:'vocabulary',prompt:'Luca is from Italy. He is ___.',options:['Italian','Italy','Italish','an Italy'],answer:'Italian',explanation:'Italian — национальность человека из Italy.',hint:'Нужно название национальности, а не страны.',hint2:'Слово начинается так же, как Italy.'},
   {id:'en_a1_u2_from',type:'fill',skill:'grammar',prompt:'Are you ___ Brazil?',answer:'from',explanation:'From показывает происхождение: be from a country.',hint:'Вопрос о том, откуда человек родом.',hint2:'Используй предлог происхождения.'}
  ],
  [
   {id:'en_a1_u3_his',type:'choice',skill:'grammar',prompt:'This is my brother. ___ name is Leo.',options:['His','He','Him','Her'],answer:'His',explanation:'His — притяжательное местоимение перед существительным name.',hint:'Нужно показать, кому принадлежит имя.',hint2:'Речь о брате, поэтому выбери мужскую притяжательную форму.'},
   {id:'en_a1_u3_cousins',type:'fill',skill:'vocabulary',prompt:'We have got two ___.',answer:'cousins',explanation:'После two требуется существительное во множественном числе.',hint:'Это дети твоих тёти или дяди.',hint2:'Единственное число cousin; добавь окончание множественного числа.'}
  ],
  [
   {id:'en_a1_u4_between',type:'choice',skill:'vocabulary',prompt:'The lamp is ___ the sofa and the chair.',options:['between','under','behind','in'],answer:'between',explanation:'Between употребляется, когда предмет находится между двумя объектами.',hint:'В предложении названы два предмета.',hint2:'Выбери предлог со значением «между».'},
   {id:'en_a1_u4_there_is',type:'fill',skill:'grammar',prompt:'There ___ a bathroom upstairs.',answer:'is',explanation:'С одним предметом в конструкции there is используется is.',hint:'A bathroom — один предмет.',hint2:'Выбери форму be для единственного числа.'}
  ],
  [
   {id:'en_a1_u5_usually',type:'choice',skill:'vocabulary',prompt:'I ___ get up early on weekdays.',options:['usually','yesterday','tomorrow','now'],answer:'usually',explanation:'Usually обозначает регулярное действие и подходит для привычки.',hint:'Речь о том, что происходит регулярно.',hint2:'Выбери наречие частотности.'},
   {id:'en_a1_u5_at',type:'fill',skill:'grammar',prompt:'We have breakfast ___ 7:30.',answer:'at',explanation:'At используется с точным временем.',hint:'После пропуска указано конкретное время на часах.',hint2:'Для точного времени используй at.'}
  ],
  [
   {id:'en_a1_u6_water',type:'choice',skill:'vocabulary',prompt:'Could I have a glass of ___?',options:['water','apples','sandwiches','biscuits'],answer:'water',explanation:'Water — неисчисляемое существительное; оно естественно сочетается с a glass of.',hint:'Выбери напиток.',hint2:'После a glass of здесь нужно неисчисляемое существительное.'},
   {id:'en_a1_u6_much',type:'fill',skill:'grammar',prompt:'How ___ bread do we need?',answer:'much',explanation:'Much используется с неисчисляемыми существительными, включая bread.',hint:'Bread обычно не считают поштучно.',hint2:'Для неисчисляемого существительного в вопросе о количестве используй much.'}
  ],
  [
   {id:'en_a1_u7_opposite',type:'choice',skill:'vocabulary',prompt:'The pharmacy is ___ the bank. They are across the street.',options:['opposite','inside','between','above'],answer:'opposite',explanation:'Opposite означает «напротив», по другую сторону улицы.',hint:'Обрати внимание на across the street.',hint2:'Нужен предлог со значением «напротив».'},
   {id:'en_a1_u7_straight',type:'fill',skill:'vocabulary',prompt:'Walk ___ for two blocks.',answer:'straight',explanation:'Go или walk straight означает «идти прямо».',hint:'Это инструкция о направлении движения.',hint2:'Нужно слово со значением «прямо».'}
  ],
  [
   {id:'en_a1_u8_can',type:'choice',skill:'grammar',prompt:'My colleague ___ speak three languages.',options:['can','cans','is can','can to'],answer:'can',explanation:'После can используется начальная форма глагола без to и без окончания -s.',hint:'Речь о способности говорить на языках.',hint2:'Модальный глагол не меняется после he/she/it.'},
   {id:'en_a1_u8_in',type:'fill',skill:'grammar',prompt:'She works ___ an office.',answer:'in',explanation:'In an office обозначает место работы внутри офиса.',hint:'Нужно указать место работы.',hint2:'Используй предлог места in.'}
  ],
  [
   {id:'en_a1_u9_enjoy',type:'choice',skill:'grammar',prompt:'He enjoys ___ photos.',options:['taking','take','takes','to taking'],answer:'taking',explanation:'После enjoy используется герундий — форма глагола с окончанием -ing.',hint:'Вспомни, какая форма следует после enjoy.',hint2:'Добавь к take окончание -ing.'},
   {id:'en_a1_u9_to',type:'fill',skill:'grammar',prompt:'Would you like ___ join us?',answer:'to',explanation:'Would like употребляется с инфинитивом с частицей to.',hint:'Это вежливое приглашение или предложение.',hint2:'После would like перед глаголом нужна частица to.'}
  ],
  [
   {id:'en_a1_u10_raining',type:'choice',skill:'vocabulary',prompt:'Take an umbrella. It is ___.',options:['raining','sunny','wind','cloud'],answer:'raining',explanation:'Raining описывает дождь, поэтому зонтик здесь уместен.',hint:'Подумай, какая погода требует зонта.',hint2:'Нужна форма глагола rain с окончанием -ing.'},
   {id:'en_a1_u10_a',type:'fill',skill:'grammar',prompt:'She is wearing ___ coat today.',answer:'a',explanation:'Перед исчисляемым существительным coat в единственном числе нужен артикль a.',hint:'Coat — один предмет одежды.',hint2:'Слово coat начинается с согласного звука.'}
  ],
  [
   {id:'en_a1_u11_should',type:'choice',skill:'grammar',prompt:'You should ___ if you have a fever.',options:['rest','rests','resting','to rest'],answer:'rest',explanation:'После should используется начальная форма глагола.',hint:'Should вводит совет.',hint2:'Не добавляй -s, -ing или to после should.'},
   {id:'en_a1_u11_cough',type:'fill',skill:'vocabulary',prompt:'I have got a bad ___.',answer:'cough',explanation:'Cough — кашель; выражение a bad cough означает сильный кашель.',hint:'Это симптом, связанный с дыханием.',hint2:'Вспомни английское слово для «кашель».'}
  ],
  [
   {id:'en_a1_u12_bought',type:'choice',skill:'grammar',prompt:'They ___ a new car last month.',options:['bought','buy','buys','buying'],answer:'bought',explanation:'Last month указывает на Past Simple; buy — bought.',hint:'Действие завершилось в прошлом.',hint2:'Вспомни неправильную форму глагола buy.'},
   {id:'en_a1_u12_went',type:'fill',skill:'grammar',prompt:'We ___ to the coast last summer.',answer:'went',explanation:'Go — went в Past Simple.',hint:'Last summer указывает на прошедшее время.',hint2:'Используй неправильную форму глагола go.'}
  ],
  [
   {id:'en_a1_u13_visit',type:'choice',skill:'grammar',prompt:'I am going to ___ my grandparents tomorrow.',options:['visit','visits','visiting','visited'],answer:'visit',explanation:'После be going to используется начальная форма смыслового глагола.',hint:'Конструкция описывает план на будущее.',hint2:'После going to не ставь окончание времени или числа.'},
   {id:'en_a1_u13_next',type:'fill',skill:'vocabulary',prompt:'She is going to travel ___ week.',answer:'next',explanation:'Next week означает «на следующей неделе».',hint:'Речь о будущем периоде времени.',hint2:'Поставь слово перед week, которое означает «следующая».'}
  ]
 ];
 // Expand every A1 lesson with distinct interaction formats. Existing authored tasks remain unchanged.
 const enrichA1Exercises=(unit,index)=>{
   const base=unit.exercises.map((exercise,i)=>({...exercise,id:'en_a1_u'+(index+1)+'_e'+(i+1)}));
   const extras=[];
   const pairs=(unit.vocab||[]).map(item=>{
     const parts=String(item).split(/\\s+[—–-]\\s+/);
     return parts.length>1?{left:parts[0].trim(),right:parts.slice(1).join(' — ').trim()}:null;
   }).filter(pair=>pair&&pair.left&&pair.right).slice(0,4);
   if(pairs.length>=3) extras.push({
     id:'en_a1_u'+(index+1)+'_matching',type:'matching',skill:'vocabulary',
     prompt:'Соедини английские слова с правильными переводами.',
     pairs,explanation:'Связывай слово с его значением, а не только узнавай его в списке.'
   });
   const translation=base.find(item=>item.type==='translate'&&item.answer);
   if(translation){
     const answer=String(translation.answer);
     extras.push({
       id:'en_a1_u'+(index+1)+'_speaking',type:'speaking',skill:'speaking',
       prompt:'Произнеси фразу вслух: '+answer,
       answer,accept:translation.accept||[answer],
       explanation:'Произнеси фразу целиком, сохраняя порядок слов и окончания.'
     });
   }
   const scenarios=[["Hi, I'm Emma. I'm from Canada. I'm a teacher.","Where is Emma from?","Canada",["Canada","Italy","Spain"],"I'm a teacher.","Я учитель.","I am a teacher."],["Ken is from Japan. His friend Ana is from Spain.","Where is Ken from?","Japan",["Japan","Spain","Brazil"],"She is from Spain.","Она из Испании.","She's from Spain."],["Leo has got one sister and two brothers.","How many brothers has Leo got?","Two",["One","Two","Three"],"I have got a sister.","У меня есть сестра.","I've got a sister."],["There is a table in the kitchen. Two chairs are next to it.","How many chairs are there?","Two",["One","Two","Four"],"There is a table in the kitchen.","На кухне есть стол.","There's a table in the kitchen."],["Mia gets up at seven. She has breakfast at eight.","When does Mia have breakfast?","At eight",["At six","At seven","At eight"],"I get up at seven.","Я встаю в семь.","I get up at seven o'clock."],["Ben orders a sandwich and a glass of water.","What does Ben order to drink?","Water",["Water","Tea","Coffee"],"I'd like a cup of tea, please.","Я бы хотел чашку чая, пожалуйста.","I would like a cup of tea, please."],["Go straight on. The station is opposite the bank.","Where is the station?","Opposite the bank",["Opposite the bank","Inside the bank","Next to the bank"],"Turn right at the traffic lights.","Поверните направо у светофора.","Turn right at the traffic light."],["Nina works in an office. She can speak English and French.","Which languages can Nina speak?","English and French",["English and French","German and French","English and Spanish"],"I can speak English.","Я умею говорить по-английски.","I can speak English."],["Sam enjoys reading. On Saturdays he plays tennis.","What does Sam enjoy?","Reading",["Reading","Swimming","Cooking"],"I enjoy reading books.","Мне нравится читать книги.","I like reading books."],["It is raining today. Ella is wearing a coat.","What is Ella wearing?","A coat",["A coat","A dress","A hat"],"It is raining today.","Сегодня идёт дождь.","It's raining today."],["Max has got a headache. His friend says he should rest.","What should Max do?","Rest",["Rest","Run","Work"],"You should rest.","Тебе следует отдохнуть.","You should get some rest."],["Yesterday Anna went to the park and bought a book.","What did Anna buy?","A book",["A book","A bag","A coat"],"I went to the park yesterday.","Я вчера ходил в парк.","Yesterday I went to the park."],["Tomorrow Tom is going to visit his grandparents.","Who is Tom going to visit?","His grandparents",["His grandparents","His teacher","His friends"],"I'm going to study tomorrow.","Я собираюсь заниматься завтра.","I am going to study tomorrow."]];
   const [passage,question,correct,options,phrase,ru,variant]=scenarios[index];
   const prefix='en_a1_u'+(index+1)+'_context_';
   extras.push(
     {id:prefix+'read',type:'choice',skill:'reading',prompt:passage+'\n\n'+question,options,answer:correct,explanation:'В тексте указан ответ: '+correct+'. Перечитай текст и найди подтверждение.'},
     {id:prefix+'listen',type:'listening',skill:'listening',prompt:'Прослушай фразу и выбери её значение.',audioText:phrase,options:[ru,scenarios[(index+1)%scenarios.length][5],scenarios[(index+2)%scenarios.length][5]],answer:ru,explanation:phrase+' — '+ru},
     {id:prefix+'write',type:'translate',skill:'writing',prompt:'Напиши по-английски: '+ru,answer:phrase,accept:[phrase,variant],explanation:'Один из правильных вариантов: '+phrase}
   );
   const focusedDrills=[["I am ready|Я готов","She is a doctor|Она врач","They are friends|Они друзья","Are you ready?|Ты готов?","I am not tired|Я не устал"],["He is Italian|Он итальянец","She is from Japan|Она из Японии","We are from Spain|Мы из Испании"],["I have got a brother|У меня есть брат","She has got a sister|У неё есть сестра","Have you got a brother?|У тебя есть брат?"],["There is a bed in the room|В комнате есть кровать","There are two chairs|Есть два стула","The book is under the table|Книга под столом"],["I work every day|Я работаю каждый день","She works on Mondays|Она работает по понедельникам","Does he work here?|Он работает здесь?"],["Can I have some water?|Можно мне немного воды?","How many apples do you need?|Сколько яблок тебе нужно?","How much rice do you need?|Сколько риса тебе нужно?"],["Turn left|Поверните налево","Go straight on|Идите прямо","Where is the station?|Где вокзал?"],["I can swim|Я умею плавать","She can drive|Она умеет водить машину","Can you speak French?|Ты умеешь говорить по-французски?"],["I enjoy cooking|Мне нравится готовить","He likes reading|Ему нравится читать","Would you like to come?|Ты хотел бы прийти?"],["It is snowing|Идёт снег","She is wearing a coat|На ней пальто","They are walking|Они идут пешком"],["You should rest|Тебе следует отдохнуть","He has got a cough|У него кашель","You should see a doctor|Тебе следует обратиться к врачу"],["I went home yesterday|Я вчера пошёл домой","She bought a book|Она купила книгу","Did you work yesterday?|Ты работал вчера?"],["I am going to study tomorrow|Я собираюсь заниматься завтра","She is going to travel|Она собирается путешествовать","Are you going to work tomorrow?|Ты собираешься работать завтра?"]];
   const practice=focusedDrills[index].map((pair,i)=>{const [answer,ru]=pair.split('|');return {id:'en_a1_u'+(index+1)+'_focused_'+i,type:'translate',skill:'grammar',prompt:'Переведи на английский: '+ru,answer,explanation:answer+' — '+ru+'. '+unit.theory};});
   return base.concat(practice,extras,additionalA1Exercises[index]||[]);
 };
 EDU.authoredCurriculum.en.A1=units.map((unit,index)=>({...unit,lessonGuide:lessonGuides[index],id:'en_a1_unit_'+(index+1),level:'A1',unitIndex:index,exercises:enrichA1Exercises(unit,index)}));
 EDU.authoredCurriculum.getLesson=function(language,level,unitIndex){return EDU.authoredCurriculum[String(language||'').toLowerCase()]?.[String(level||'').toUpperCase()]?.[unitIndex]||null;};
})();


/* Additional authored language courses and level expansions. */
/* EDU Academy — multilingual A1 authoring pack.
   Original Russian-first lessons. CEFR A1 foundations for DE/ES/FR and HSK 1 foundations for ZH. */
(function () {
  'use strict';
  const root = globalThis as typeof globalThis & { EDU?: any };
  const EDU = root.EDU = root.EDU || {};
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
          translate('Переведи: Я из Австрии.','Ich komme aus Österreich.',['Ich komme aus Österreich.'],'Kommen aus обозначает происхождение.','Назови страну, из которой человек родом.','Используй Ich komme aus и название страны.'),
          order('Составь предложение: Я из Германии.','Ich komme aus Deutschland.',['Ich','komme','aus','Deutschland'],'Порядок: подлежащее, глагол, остальные части.','В немецком личная форма глагола обычно стоит на втором месте.','Поставь Ich первым, а спрягаемый глагол — сразу после него.'),
          speak('Скажи по-немецки: «До свидания!»','Auf Wiedersehen!',['Auf Wiedersehen!'],'Auf Wiedersehen — вежливое прощание.','Выбери фразу, которой завершают разговор.','Произнеси Auf Wiedersehen как единое выражение.')
        ]},
        {title:'Семья и люди',englishTitle:'Family and people',grammar:'Артикли der/die/das, притяжательные mein/meine, haben.',theory:'Существительные в немецком пишутся с заглавной буквы. Артикль зависит от рода: der Vater, die Mutter, das Kind. Для «у меня есть» используйте ich habe; для принадлежности — mein Bruder, meine Schwester.',vocab:['die Familie — семья','der Vater — отец','die Mutter — мать','der Bruder — брат','die Schwester — сестра','das Kind — ребёнок','die Eltern — родители','mein — мой','meine — моя','haben — иметь'],dialogue:'A: Hast du Geschwister? — У тебя есть братья или сёстры?\nB: Ja, ich habe einen Bruder. — Да, у меня есть брат.\nA: Wie heißt er? — Как его зовут?\nB: Er heißt Paul. — Его зовут Пауль.',reading:'Das ist die Familie von Anna. Ihr Vater heißt Ivan und ihre Mutter heißt Maria. Anna hat einen Bruder. Er heißt Alex.',exercises:[
          choice('Das ist ___ Mutter.','meine',['mein','meine','meinen','meiner'],'Mutter — женского рода: meine Mutter.','Посмотри на род существительного Mutter.','Притяжательное слово согласуется с существительным, а не с владельцем.'),
          choice('Ich ___ einen Bruder.','habe',['habe','hast','hat','haben'],'С ich используется habe.','Вспомни спряжение haben.','Сравни формы ich, du и er/sie.'),
          fill('Meine ___ heißt Anna. (сестра)','Schwester','Schwester — сестра.','Нужно назвать члена семьи женского рода.','Это слово начинается на Schw-.'),
          translate('Переведи: У меня есть сестра.','Ich habe eine Schwester.',['Ich habe eine Schwester.'],'Haben + объект; Schwester женского рода.','Построй фразу от «Ich habe…».','Перед Schwester нужен неопределённый артикль женского рода.'),
          order('Составь предложение: Мой отец работает.','Mein Vater arbeitet.',['Mein','Vater','arbeitet'],'В обычном предложении глагол стоит на втором месте.','Начни с притяжательного слова и члена семьи.','Спрягаемый глагол поставь вторым.'),
          speak('Скажи: «Моя сестра работает в больнице».','Meine Schwester arbeitet im Krankenhaus.',['Meine Schwester arbeitet im Krankenhaus.'],'Meine Schwester — моя сестра; arbeitet — работает.','Начни с притяжательного слова и члена семьи.','После подлежащего поставь форму arbeitet, затем место работы.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Es gibt, предлоги in/auf/unter, вопрос wo.',theory:'Es gibt означает «есть, имеется» и не меняется по числу. Для места используйте in (в), auf (на поверхности), unter (под), neben (рядом). Вопрос Wo? спрашивает о местоположении.',vocab:['das Haus — дом','die Wohnung — квартира','das Zimmer — комната','die Küche — кухня','das Bad — ванная','das Bett — кровать','der Tisch — стол','der Stuhl — стул','der Schrank — шкаф','neben — рядом'],dialogue:'A: Wo ist die Küche? — Где кухня?\nB: Die Küche ist neben dem Wohnzimmer. — Кухня рядом с гостиной.\nA: Gibt es einen Balkon? — Есть балкон?\nB: Ja, es gibt einen kleinen Balkon. — Да, есть небольшой балкон.',reading:'Meine Wohnung ist nicht groß. Es gibt ein Wohnzimmer, eine Küche und zwei Schlafzimmer. Das Bett steht im Schlafzimmer. Der Tisch steht in der Küche.',exercises:[
          choice('Das Buch liegt ___ dem Tisch.','auf',['auf','unter','zwischen','aus'],'Auf означает «на поверхности».','Представь, где лежит книга относительно стола.','Нужен предлог со значением «на».'),
          choice('___ gibt eine Küche.','Es',['Es','Er','Sie','Wir'],'Устойчивая конструкция Es gibt.','Вспомни выражение «имеется».','В этой конструкции используется безличное местоимение.'),
          fill('Das Bett ist im ___. (спальня)','Schlafzimmer','Schlafzimmer — спальня.','Подбери название комнаты для кровати.','Слово начинается на Schlaf-.'),
          translate('Переведи: Квартира маленькая.','Die Wohnung ist klein.',['Die Wohnung ist klein.'],'Wohnung — квартира; klein — маленький.','Сначала назови предмет, затем опиши его.','Не забудь артикль женского рода перед Wohnung.'),
          order('Составь предложение: Стол стоит на кухне.','Der Tisch steht in der Küche.',['Der','Tisch','steht','in','der','Küche'],'Глагол stehen описывает расположение предмета.','Начни с предмета мебели.','После подлежащего поставь глагол stehen, затем место.'),
          speak('Скажи: «В моей квартире есть кухня».','In meiner Wohnung gibt es eine Küche.',['In meiner Wohnung gibt es eine Küche.'],'Es gibt вводит то, что имеется.','Начни с места: In meiner Wohnung…','Заверши конструкцией gibt es и названием комнаты.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Настоящее время регулярных действий, порядок слов, um + время.',theory:'Регулярные действия описываются Präsens: ich arbeite, du arbeitest, er arbeitet. Время с um: um sieben Uhr. В обычном повествовательном предложении спрягаемый глагол занимает вторую позицию.',vocab:['aufstehen — вставать','frühstücken — завтракать','arbeiten — работать','lernen — учиться','nach Hause — домой','morgens — по утрам','abends — по вечерам','heute — сегодня','um sieben Uhr — в семь часов','schlafen — спать'],dialogue:'A: Wann stehst du auf? — Когда ты встаёшь?\nB: Ich stehe um sieben Uhr auf. — Я встаю в семь.\nA: Arbeitest du heute? — Ты сегодня работаешь?\nB: Ja, ich arbeite bis fünf. — Да, я работаю до пяти.',reading:'Paul steht jeden Morgen um sieben Uhr auf. Er frühstückt und fährt zur Arbeit. Am Abend lernt er Deutsch und liest ein Buch.',exercises:[
          choice('Ich ___ jeden Morgen um sieben Uhr auf.','stehe',['stehe','stehst','steht','stehen'],'Отделяемая приставка auf- уходит в конец.','Подлежащее ich: выбери соответствующую форму stehen.','У глагола aufstehen приставка отделяется и ставится в конец.'),
          choice('Er ___ Deutsch.','lernt',['lerne','lernst','lernt','lernen'],'С er используется окончание -t.','Определи лицо: er.','В Präsens у третьего лица единственного числа типичное окончание -t.'),
          fill('Ich ___ um acht Uhr. (работать)','arbeite','Arbeiten с ich: arbeite.','Найди инфинитив arbeiten и подлежащее ich.','Удали -en и добавь окончание первого лица.'),
          translate('Переведи: Я учусь вечером.','Ich lerne am Abend.',['Ich lerne am Abend.'],'Am Abend — вечером.','Построй простое предложение с ich.','Поставь глагол на второе место, а время — после него.'),
          order('Составь предложение: Она завтракает утром.','Sie frühstückt am Morgen.',['Sie','frühstückt','am','Morgen'],'Спрягаемый глагол стоит на втором месте.','Начни с Sie.','После подлежащего поставь форму глагола frühstücken.'),
          speak('Скажи: «Я работаю сегодня».','Ich arbeite heute.',['Ich arbeite heute.'],'Heute означает «сегодня».','Начни с Ich и используй arbeiten.','Спрягай глагол для ich.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Вежливые просьбы ich möchte, mögen, отрицание kein.',theory:'Для заказа используйте Ich möchte… (я хотел(а) бы) или Ein Wasser, bitte. Для отрицания существительного часто используется kein/keine: Ich habe keinen Kaffee. Вежливое bitte означает «пожалуйста».',vocab:['das Wasser — вода','der Kaffee — кофе','der Tee — чай','das Brot — хлеб','der Apfel — яблоко','der Salat — салат','die Speisekarte — меню','die Rechnung — счёт','möchten — хотеть (вежливо)','bitte — пожалуйста'],dialogue:'A: Guten Tag. Was möchten Sie? — Добрый день. Что желаете?\nB: Ich möchte einen Tee und einen Salat, bitte. — Я бы хотел чай и салат, пожалуйста.\nA: Noch etwas? — Что-нибудь ещё?\nB: Nein, danke. Die Rechnung, bitte. — Нет, спасибо. Счёт, пожалуйста.',reading:'Anna sitzt in einem Café. Sie bestellt einen Tee und ein Stück Kuchen. Der Tee ist heiß. Danach bezahlt sie die Rechnung.',exercises:[
          choice('Ich möchte ___ Kaffee.','einen',['ein','eine','einen','einem'],'Kaffee — мужской род; в винительном падеже einen.','Определи род слова Kaffee.','Это мужской род, а после möchte нужен Akkusativ.'),
          choice('Die ___, bitte. (счёт)','Rechnung',['Rechnung','Speisekarte','Küche','Familie'],'Rechnung — счёт.','Вспомни, что просят перед оплатой.','Это слово женского рода и начинается на Rechn-.'),
          fill('Ein Wasser, ___.','bitte','Bitte делает просьбу вежливой.','Вспомни стандартное слово в конце заказа.','Одно короткое слово со значением «пожалуйста».'),
          translate('Переведи: Я бы хотел чай.','Ich möchte einen Tee.',['Ich möchte einen Tee.'],'Ich möchte — я бы хотел.','Используй вежливую форму möchten.','Tee — мужского рода; после möchte нужен винительный падеж.'),
          order('Составь заказ: Один салат, пожалуйста.','Einen Salat, bitte.',['Einen','Salat','bitte'],'Короткий заказ может состоять из объекта и bitte.','Начни с неопределённого артикля в нужной форме.','Salat — мужского рода; при заказе употребляется Akkusativ.'),
          speak('Скажи: «Можно меню, пожалуйста?»','Die Speisekarte, bitte.',['Die Speisekarte, bitte.'],'Speisekarte — меню; bitte делает просьбу вежливой.','Попроси документ, где перечислены блюда.','Используй артикль die перед Speisekarte.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Вопросы wo/wohin, предлоги nach/zu, модальный können.',theory:'Wo? — где, Wohin? — куда. Для направления в город обычно используют nach: nach Berlin. Для места назначения/человека часто zu: zum Bahnhof. Können помогает спросить о возможности: Können Sie mir helfen?',vocab:['der Bahnhof — вокзал','die Haltestelle — остановка','der Bus — автобус','der Zug — поезд','die Straße — улица','links — налево','rechts — направо','geradeaus — прямо','das Ticket — билет','helfen — помогать'],dialogue:'A: Entschuldigung, wo ist der Bahnhof? — Извините, где вокзал?\nB: Gehen Sie geradeaus und dann links. — Идите прямо, затем налево.\nA: Vielen Dank! — Большое спасибо!\nB: Bitte schön. — Пожалуйста.',reading:'Max fährt mit dem Bus ins Zentrum. Er kauft ein Ticket an der Haltestelle. Der Bahnhof ist neben dem großen Platz.',exercises:[
          choice('Wo ist ___ Bahnhof?','der',['der','die','das','den'],'Bahnhof — мужского рода.','Проверь род существительного Bahnhof.','В именительном падеже с вопросом Wo? здесь нужен определённый артикль мужского рода.'),
          choice('Gehen Sie ___. (прямо)','geradeaus',['links','rechts','geradeaus','zurück'],'Geradeaus — прямо.','Вспомни инструкцию, которая не меняет направление.','Слово состоит из gerade + aus.'),
          fill('Ich fahre ___ Berlin.','nach','С городами без артикля часто используется nach.','Это направление в город.','Выбери предлог направления, используемый перед названием города.'),
          translate('Переведи: Где остановка?','Wo ist die Haltestelle?',['Wo ist die Haltestelle?'],'Wo ist…? спрашивает о местоположении.','Начни с вопросительного слова «где».','Haltestelle — женского рода.'),
          order('Составь просьбу: Вы можете мне помочь?','Können Sie mir helfen?',['Können','Sie','mir','helfen'],'Модальный глагол стоит первым в общем вопросе.','Вопрос начинается с Können.','После модального глагола поставь Sie, а смысловой глагол — в конец.'),
          speak('Скажи: «Идите прямо, пожалуйста».','Gehen Sie geradeaus, bitte.',['Gehen Sie geradeaus bitte.','Gehen Sie geradeaus, bitte.'],'Вежливая инструкция использует Sie.','Используй форму повелительного обращения на Sie.','Порядок: Gehen Sie + направление + bitte.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'mögen, gern, können, es ist.',theory:'Чтобы сказать, что нравится занятие, используйте gern с глаголом: Ich lese gern. Mögen употребляется с существительными: Ich mag Musik. Погоду описывают конструкцией Es ist… или Es regnet.',vocab:['die Musik — музыка','das Buch — книга','lesen — читать','spielen — играть','schwimmen — плавать','gern — охотно, нравится делать','das Wetter — погода','sonnig — солнечно','kalt — холодно','regnen — идти (о дожде)'],dialogue:'A: Was machst du gern? — Что ты любишь делать?\nB: Ich lese gern und höre Musik. — Я люблю читать и слушать музыку.\nA: Wie ist das Wetter heute? — Какая сегодня погода?\nB: Es ist sonnig, aber kalt. — Солнечно, но холодно.',reading:'Am Wochenende spielt Lisa Tennis. Danach liest sie ein Buch. Heute ist das Wetter sonnig. Am Abend hört sie Musik.',exercises:[
          choice('Ich ___ gern Bücher.','lese',['lese','liest','lesen','lest'],'С ich используется lese.','Найди подлежащее и глагол lesen.','Подлежащее ich требует окончание -e.'),
          choice('Heute ___ es kalt.','ist',['bin','bist','ist','sind'],'Безличное es сочетается с ist.','Подлежащее здесь es.','Вспомни форму sein для третьего лица.'),
          fill('Ich höre ___ gern. (музыка)','Musik','Musik — музыка.','Назови то, что можно слушать.','Слово начинается на M.'),
          translate('Переведи: Я люблю кататься на велосипеде.','Ich fahre gern Fahrrad.',['Ich fahre gern Fahrrad.'],'Gern выражает удовольствие от действия; Fahrrad fahren — ездить на велосипеде.','Назови занятие, которое тебе нравится.','Используй ich fahre gern и слово Fahrrad.'),
          order('Составь предложение: Сегодня идёт дождь.','Heute regnet es.',['Heute','regnet','es'],'В немецком безличное es обязательно в погодных выражениях.','Начни с Heute.','После обстоятельства времени поставь глагол, затем es.'),
          speak('Скажи: «Я люблю музыку».','Ich mag Musik.',['Ich mag Musik.'],'Mögen + существительное.','Используй mögen, а не gern + инфинитив.','С ich форма mögen — mag.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, Akkusativ, haben, простые советы с sollen.',theory:'В магазине спросите: Wie viel kostet das? — Сколько это стоит? Для самочувствия: Ich habe Kopfschmerzen — у меня болит голова. На уровне A1 важно уметь соединять знакомые фразы в короткий разговор.',vocab:['kaufen — покупать','kosten — стоить','teuer — дорогой','billig — дешёвый','die Größe — размер','die Hilfe — помощь','krank — больной','gesund — здоровый','Kopfschmerzen — головная боль','Wie viel kostet das? — Сколько это стоит?'],dialogue:'A: Wie viel kostet diese Tasche? — Сколько стоит эта сумка?\nB: Sie kostet zwanzig Euro. — Она стоит двадцать евро.\nA: Danke. Ich nehme sie. — Спасибо. Я её возьму.\nB: Gern geschehen. Auf Wiedersehen! — Пожалуйста. До свидания.',reading:'Anna kauft eine Jacke. Sie fragt nach der Größe und dem Preis. Am Abend fühlt sie sich nicht gut und ruht sich aus.',exercises:[
          choice('Wie viel ___ das?','kostet',['kosten','kostet','koste','kostest'],'Das — третье лицо единственного числа.','Спроси о цене одного предмета.','Подлежащее das требует форму глагола для er/sie/es.'),
          choice('Ich habe ___. (головная боль)','Kopfschmerzen',['Kopfschmerzen','Wetter','Bahnhof','Schwester'],'Kopfschmerzen — головная боль.','Это слово описывает симптом.','Начинается на Kopf- (голова).'),
          fill('Die Tasche ist sehr ___. (дорогая)','teuer','Teuer — дорогой.','Подбери характеристику высокой цены.','Противоположность billig.'),
          translate('Переведи: Сколько стоит билет на поезд?','Wie viel kostet das Zugticket?',['Wie viel kostet das Zugticket?'],'Zugticket — билет на поезд; вопрос строится с Wie viel kostet…?','Сначала назови вопрос о цене, затем предмет.','После kostet поставь составное существительное Zugticket.'),
          order('Составь предложение: Я покупаю куртку.','Ich kaufe eine Jacke.',['Ich','kaufe','eine','Jacke'],'Kaufen с ich: kaufe.','Начни с Ich.','Поставь глагол вторым, затем объект.'),
          speak('Скажи: «Где находится вокзал?»','Wo ist der Bahnhof?',['Wo ist der Bahnhof?'],'Wo ist…? спрашивает о местоположении.','Спроси, где находится важное место в городе.','Начни с вопросительного слова Wo.')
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
          translate('Переведи: Я из России.','Soy de Rusia.',['Soy de Rusia.'],'Ser + de указывает происхождение.','Начни с формы soy.','Для страны происхождения используй короткий предлог de.'),
          order('Составь предложение: Меня зовут Карлос.','Me llamo Carlos.',['Me','llamo','Carlos'],'Me llamo — устойчивая конструкция.','Начни с возвратного местоимения me.','Поставь llamo после me, затем имя.'),
          speak('Di: «¡Hasta pronto!»','¡Hasta pronto!',['¡Hasta pronto!'],'Hasta pronto — до скорой встречи.','Выбери выражение для прощания.','Начни с Hasta и закончи pronto.')
        ]},
        {title:'Семья и описание людей',englishTitle:'Family and people',grammar:'tener, ser, прилагательные и согласование рода/числа.',theory:'Tener означает «иметь»: tengo, tienes, tiene. Прилагательные обычно согласуются с существительным: hermano alto, hermana alta. Для описания характера используйте ser: Mi madre es amable.',vocab:['la familia — семья','el padre — отец','la madre — мать','el hermano — брат','la hermana — сестра','los padres — родители','el hijo — сын','la hija — дочь','alto/alta — высокий/высокая','amable — добрый, любезный'],dialogue:'A: ¿Tienes hermanos? — У тебя есть братья или сёстры?\nB: Sí, tengo una hermana. — Да, у меня есть сестра.\nA: ¿Cómo es? — Какая она?\nB: Es amable y divertida. — Она добрая и весёлая.',reading:'Esta es la familia de Ana. Su madre es amable y su padre es alto. Ana tiene un hermano y una hermana.',exercises:[
          choice('Yo ___ una hermana.','tengo',['tengo','tienes','tiene','tenemos'],'Tener с yo: tengo.','Определи лицо yo.','Tener неправильный в первом лице: форма заканчивается на -go.'),
          choice('Mi hermana es ___.','alta',['alto','alta','altos','altas'],'Hermana — женский род.','Согласуй прилагательное с hermana.','Женская форма прилагательного обычно оканчивается на -a.'),
          fill('Mi ___ se llama Luis. (отец)','padre','Padre — отец.','Назови мужчину-родителя.','Слово начинается на p.'),
          translate('Переведи: У меня есть брат.','Tengo un hermano.',['Tengo un hermano.'],'Tengo — у меня есть; hermano — брат.','Начни с формы tener для yo.','Перед hermano мужского рода нужен un.'),
          order('Составь предложение: Моя мама добрая.','Mi madre es amable.',['Mi','madre','es','amable'],'Ser связывает человека с характеристикой.','Начни с Mi madre.','Поставь форму es перед прилагательным.'),
          speak('Di: «Mi hermano estudia en la universidad».','Mi hermano estudia en la universidad.',['Mi hermano estudia en la universidad.'],'Mi hermano — мой брат; estudia — учится.','Назови родственника и его занятие.','После Mi hermano поставь форму estudia.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Hay, estar, предлоги en/debajo de/al lado de.',theory:'Hay означает «есть/имеется» и не меняется: Hay una mesa. Estar описывает расположение: La mesa está en la cocina. En — в/на, debajo de — под, al lado de — рядом.',vocab:['la casa — дом','el apartamento — квартира','la habitación — комната','la cocina — кухня','el baño — ванная','la cama — кровать','la mesa — стол','la silla — стул','la puerta — дверь','al lado de — рядом с'],dialogue:'A: ¿Dónde está la cocina? — Где кухня?\nB: Está al lado del salón. — Она рядом с гостиной.\nA: ¿Hay un balcón? — Есть балкон?\nB: Sí, hay un balcón pequeño. — Да, есть маленький балкон.',reading:'Mi apartamento es pequeño. Hay una cocina, un baño y dos habitaciones. La cama está en el dormitorio y la mesa está en la cocina.',exercises:[
          choice('___ una mesa en la cocina.','Hay',['Hay','Está','Es','Son'],'Hay вводит наличие предмета.','Здесь говорится, что предмет существует.','Выбери безличную форму «есть».'),
          choice('La cama está ___ el dormitorio.','en',['en','de','a','por'],'En означает «в».','Нужно обозначить местоположение внутри комнаты.','Выбери базовый предлог места.'),
          fill('La ___ está en la cocina. (стол)','mesa','Mesa — стол.','Назови предмет, за которым едят.','Слово женского рода, начинается на m.'),
          translate('Переведи: Моя комната большая.','Mi habitación es grande.',['Mi habitación es grande.'],'Habitación — комната; grande — большая.','Назови комнату и опиши её размер.','Используй Mi habitación es и прилагательное grande.'),
          order('Составь предложение: Книга на столе.','El libro está en la mesa.',['El','libro','está','en','la','mesa'],'Estar описывает расположение.','Начни с предмета и выбери глагол места.','После está укажи предлог и поверхность.'),
          speak('Скажи: «В доме есть кухня».','Hay una cocina en la casa.',['Hay una cocina en la casa.'],'Hay означает «есть».','Начни с hay.','Добавь предмет с артиклем и место en la casa.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Presente de indicativo, возвратные глаголы, время.',theory:'Настоящее время описывает привычки: trabajo, estudias, vive. Возвратные глаголы используют местоимение me/te/se: me levanto — я встаю. Время: a las siete — в семь часов.',vocab:['levantarse — вставать','desayunar — завтракать','trabajar — работать','estudiar — учиться','dormir — спать','por la mañana — утром','por la tarde — днём/вечером','hoy — сегодня','a las siete — в семь','todos los días — каждый день'],dialogue:'A: ¿A qué hora te levantas? — Во сколько ты встаёшь?\nB: Me levanto a las siete. — Я встаю в семь.\nA: ¿Trabajas hoy? — Ты сегодня работаешь?\nB: Sí, trabajo hasta las cinco. — Да, я работаю до пяти.',reading:'Pablo se levanta a las siete. Desayuna y va al trabajo. Por la tarde estudia español y escucha música.',exercises:[
          choice('Yo ___ a las siete. (встаю)','me levanto',['me levanto','te levantas','se levanta','nos levantamos'],'Для yo: me levanto.','Подлежащее yo, действие возвратное.','Используй местоимение me и форму глагола для yo.'),
          choice('Ella ___ español.','estudia',['estudio','estudias','estudia','estudian'],'Ella соответствует третьему лицу.','Найди форму для ella.','У глаголов на -ar для ella окончание -a.'),
          fill('Yo ___ en una oficina. (работаю)','trabajo','Trabajar с yo: trabajo.','Подлежащее yo.','У глагола на -ar окончание первого лица -o.'),
          translate('Переведи: Я завтракаю утром.','Desayuno por la mañana.',['Desayuno por la mañana.'],'Por la mañana — утром.','Используй глагол desayunar.','Для yo у правильного глагола на -ar окончание -o.'),
          order('Составь предложение: Я учусь каждый день.','Estudio todos los días.',['Estudio','todos','los','días'],'Местоимение yo можно опустить.','Начни с формы глагола estudiar.','Добавь выражение частотности в конце.'),
          speak('Скажи: «Я встаю в семь».','Me levanto a las siete.',['Me levanto a las siete.'],'A las siete — в семь часов.','Начни с возвратного местоимения me.','После me поставь форму levanto.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Артикли, quiero, me gusta, вежливый заказ.',theory:'Quiero означает «я хочу», а me gusta — «мне нравится». Для заказа: Quiero un café, por favor. С исчисляемыми существительными используйте un/una; прилагательное обычно стоит после существительного.',vocab:['el agua — вода','el café — кофе','el té — чай','el pan — хлеб','la manzana — яблоко','la ensalada — салат','el menú — меню','la cuenta — счёт','querer — хотеть','por favor — пожалуйста'],dialogue:'A: Buenos días. ¿Qué desea? — Доброе утро. Что желаете?\nB: Quiero un té y una ensalada, por favor. — Я хочу чай и салат, пожалуйста.\nA: ¿Algo más? — Что-нибудь ещё?\nB: No, gracias. La cuenta, por favor. — Нет, спасибо. Счёт, пожалуйста.',reading:'Ana está en una cafetería. Pide un té y una ensalada. El té está caliente. Después paga la cuenta.',exercises:[
          choice('Quiero ___ café.','un',['un','una','unos','unas'],'Café — мужского рода.','Определи род существительного café.','Для мужского рода в единственном числе используется un.'),
          choice('La ___, por favor. (счёт)','cuenta',['cuenta','cocina','cama','calle'],'Cuenta — счёт.','Это просят перед оплатой.','Слово начинается на cuen-.'),
          fill('Me ___ el té. (нравится)','gusta','Me gusta — мне нравится.','Вспомни конструкцию выражения предпочтения.','После me используй форму gusta для одного предмета.'),
          translate('Переведи: Я хочу воду, пожалуйста.','Quiero agua, por favor.',['Quiero agua, por favor.'],'Quiero — хочу; agua — вода.','Начни с quiero.','В этой фразе перед agua обычно артикль не нужен.'),
          order('Составь заказ: Один чай, пожалуйста.','Un té, por favor.',['Un','té','por','favor'],'Короткий заказ: предмет + por favor.','Начни с артикля мужского рода.','Добавь té и вежливое por favor.'),
          speak('Di: «Una mesa para dos, por favor».','Una mesa para dos, por favor.',['Una mesa para dos, por favor.'],'Una mesa para dos — столик на двоих.','Попроси место для двух человек.','Используй una перед существительным mesa.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Hay/estar, ir a, повелительные инструкции.',theory:'Для направления используйте ir a: Voy al centro. Местоположение — estar: El banco está aquí. Для простых инструкций: gira a la izquierda (поверни налево), sigue recto (иди прямо).',vocab:['la estación — станция/вокзал','la parada — остановка','el autobús — автобус','el tren — поезд','la calle — улица','a la izquierda — налево','a la derecha — направо','todo recto — прямо','el billete — билет','el centro — центр'],dialogue:'A: Perdón, ¿dónde está la estación? — Извините, где вокзал?\nB: Sigue todo recto y gira a la derecha. — Идите прямо и поверните направо.\nA: ¡Muchas gracias! — Большое спасибо!\nB: De nada. — Не за что.',reading:'Pablo va al centro en autobús. Compra un billete en la parada. La estación está cerca de la plaza.',exercises:[
          choice('¿Dónde ___ la estación?','está',['hay','está','es','son'],'Estar указывает местоположение конкретного объекта.','Здесь спрашивают, где находится вокзал.','Нужен глагол местоположения, а не наличия.'),
          choice('Gira a la ___. (налево)','izquierda',['izquierda','derecha','calle','estación'],'Izquierda — левая сторона.','Вспомни пару izquierda/derecha.','Нужно направление, противоположное derecha.'),
          fill('Voy ___ centro.','al','A + el сокращается в al.','Перед centro используется a + el.','Соедини предлог a и артикль el.'),
          translate('Переведи: Где автобусная остановка?','¿Dónde está la parada de autobús?',['¿Dónde está la parada de autobús?'],'Dónde está — где находится.','Начни с вопросительного слова dónde.','Используй estar и существительное parada.'),
          order('Составь предложение: Я еду на вокзал.','Voy a la estación.',['Voy','a','la','estación'],'Ir в первом лице — voy.','Начни с формы voy.','Для направления используй a и артикль la.'),
          speak('Скажи: «Идите прямо».','Sigue todo recto.',['Sigue todo recto.','Sigue recto.'],'Sigue recto — иди прямо.','Используй повелительную форму seguir.','Заверши выражением направления recto.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'gustar, jugar, hacer, estar + прилагательное.',theory:'Me gusta + существительное или инфинитив: Me gusta leer. Для погоды используют hace frío/calor и está nublado. Играть в спорт: jugar al fútbol; музыкальный инструмент: tocar la guitarra.',vocab:['leer — читать','escuchar música — слушать музыку','jugar — играть','nadar — плавать','el deporte — спорт','el tiempo — погода','hace frío — холодно','hace calor — жарко','soleado — солнечный','llover — идти (о дожде)'],dialogue:'A: ¿Qué te gusta hacer? — Что тебе нравится делать?\nB: Me gusta leer y escuchar música. — Мне нравится читать и слушать музыку.\nA: ¿Qué tiempo hace hoy? — Какая сегодня погода?\nB: Hace sol, pero hace frío. — Солнечно, но холодно.',reading:'Los sábados Ana juega al tenis. Después lee un libro. Hoy hace sol y por la tarde escucha música.',exercises:[
          choice('Me ___ leer.','gusta',['gusto','gustas','gusta','gustan'],'С инфинитивом gustar используется gusta.','После me стоит инфинитив leer.','Когда нравится действие в форме инфинитива, выбери форму единственного числа.'),
          choice('Hoy hace ___. (холодно)','frío',['frío','calor','sol','lluvia'],'Hace frío — холодно.','Вспомни выражение для низкой температуры.','Это противоположность hace calor.'),
          fill('Me gusta escuchar ___. (музыку)','música','Música — музыка.','Что можно слушать?','Слово начинается на m.'),
          translate('Переведи: Мне нравится готовить.','Me gusta cocinar.',['Me gusta cocinar.'],'Me gusta + инфинитив выражает предпочтение.','Назови занятие, которое тебе нравится.','После gusta поставь инфинитив cocinar.'),
          order('Составь предложение: Сегодня солнечно.','Hoy está soleado.',['Hoy','está','soleado'],'Для описания погоды можно использовать estar + прилагательное.','Начни с Hoy.','После está поставь прилагательное soleado.'),
          speak('Скажи: «Я люблю слушать музыку».','Me gusta escuchar música.',['Me gusta escuchar música.'],'Me gusta expresar предпочтение.','Начни с Me gusta.','После gusta используй инфинитив escuchar.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, necesitar, tener, базовые жалобы о здоровье.',theory:'В магазине спросите ¿Cuánto cuesta? — Сколько стоит? Для потребностей: Necesito una talla más grande. Самочувствие: Tengo dolor de cabeza. На уровне A1 важно объединять знакомые фразы в короткие практические диалоги.',vocab:['comprar — покупать','costar — стоить','barato/barata — дешёвый/дешёвая','caro/cara — дорогой/дорогая','la talla — размер','necesitar — нуждаться','enfermo/enferma — больной/больная','sano/sana — здоровый/здоровая','dolor de cabeza — головная боль','¿Cuánto cuesta? — Сколько стоит?'],dialogue:'A: ¿Cuánto cuesta esta camisa? — Сколько стоит эта рубашка?\nB: Cuesta veinte euros. — Она стоит двадцать евро.\nA: ¿Tiene una talla más grande? — У вас есть размер побольше?\nB: Sí, aquí tiene. — Да, вот.',reading:'Ana compra una camisa. Pregunta por el precio y la talla. Por la noche tiene dolor de cabeza y descansa en casa.',exercises:[
          choice('¿Cuánto ___ esta camisa?','cuesta',['cuesto','cuestas','cuesta','cuestan'],'Camisa — единственное число, третье лицо.','Спроси цену одной рубашки.','Подлежащее esta camisa требует форму для ella.'),
          choice('Tengo dolor de ___.','cabeza',['cabeza','cocina','calle','cuenta'],'Dolor de cabeza — головная боль.','Назови часть тела, которая болит.','Устойчивое выражение начинается с dolor de…'),
          fill('Necesito una ___. (размер)','talla','Talla — размер одежды.','Это слово спрашивают при примерке.','Слово начинается на t.'),
          translate('Переведи: Сколько стоит эта футболка?','¿Cuánto cuesta esta camiseta?',['¿Cuánto cuesta esta camiseta?'],'Esta camiseta — эта футболка; cuesta согласуется с одним предметом.','Назови предмет одежды, цену которого спрашиваешь.','Используй esta перед существительным camiseta.'),
          order('Составь предложение: Я покупаю хлеб.','Compro pan.',['Compro','pan'],'Местоимение yo можно опустить.','Начни с формы comprar для yo.','Правильный глагол на -ar с yo заканчивается на -o.'),
          speak('Di: «¿Dónde está la parada?»','¿Dónde está la parada?',['¿Dónde está la parada?'],'¿Dónde está…? спрашивает о местоположении; parada — остановка.','Спроси, где находится остановка.','Начни с вопросительного слова Dónde.')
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
          translate('Переведи: Я из Канады.','Je viens du Canada.',['Je viens du Canada.'],'Venir de обозначает происхождение.','Назови страну, откуда человек родом.','Используй Je viens de; перед Canada форма de du.'),
          order('Составь предложение: Я из Франции.','Je viens de France.',['Je','viens','de','France'],'Venir de обозначает происхождение.','Начни с Je.','После формы viens поставь de и страну.'),
          speak('Dis : «Au revoir !»','Au revoir !',['Au revoir !'],'Au revoir — до свидания.','Выбери обычную фразу для завершения разговора.','Произнеси Au revoir как единое выражение.')
        ]},
        {title:'Семья и описание людей',englishTitle:'Family and people',grammar:'Avoir, être, притяжательные mon/ma/mes, согласование прилагательных.',theory:'Avoir означает «иметь»: j’ai, tu as, il/elle a. Притяжательное слово согласуется с существительным: mon frère, ma sœur, mes parents. Прилагательные часто меняют окончание по роду и числу.',vocab:['la famille — семья','le père — отец','la mère — мать','le frère — брат','la sœur — сестра','les parents — родители','le fils — сын','la fille — дочь','grand/grande — высокий/большой','gentil/gentille — добрый/добрая'],dialogue:'A: Tu as des frères et sœurs ? — У тебя есть братья и сёстры?\nB: Oui, j’ai une sœur. — Да, у меня есть сестра.\nA: Elle est comment ? — Какая она?\nB: Elle est gentille et drôle. — Она добрая и весёлая.',reading:'Voici la famille d’Anna. Sa mère est gentille et son père est grand. Anna a un frère et une sœur.',exercises:[
          choice('J’___ une sœur.','ai',['ai','as','a','avons'],'Avoir с je: j’ai.','Определи лицо je.','Вспомни короткую форму avoir для первого лица.'),
          choice('Ma sœur est ___.','grande',['grand','grande','grands','grandes'],'Sœur — женский род.','Согласуй прилагательное с sœur.','Для женского рода часто добавляется -e.'),
          fill('Mon ___ s’appelle Paul. (брат)','frère','Frère — брат.','Назови мужчину из семьи.','Слово с ударением grave на è.'),
          translate('Переведи: У меня есть младшая сестра.','J’ai une petite sœur.',['J’ai une petite sœur.','J ai une petite sœur.'],'Petite sœur — младшая сестра; petite согласуется с sœur.','Добавь характеристику возраста к слову sœur.','После une поставь petite, затем sœur.'),
          order('Составь предложение: Мой отец высокий.','Mon père est grand.',['Mon','père','est','grand'],'Être связывает человека с характеристикой; grand согласуется с père.','Начни с притяжательного слова и члена семьи.','После est поставь прилагательное мужского рода grand.'),
          speak('Dis : «Mon frère travaille à Paris».','Mon frère travaille à Paris.',['Mon frère travaille à Paris.','Mon frere travaille a Paris.'],'Mon frère — мой брат; travaille — работает.','Назови родственника и место его работы.','Используй mon перед frère и à перед городом.')
        ]},
        {title:'Дом и комнаты',englishTitle:'Home and rooms',grammar:'Il y a, être, предлоги dans/sur/sous/à côté de.',theory:'Il y a означает «есть, имеется». Être описывает расположение: Le livre est sur la table. Dans — внутри, sur — на, sous — под, à côté de — рядом с.',vocab:['la maison — дом','l’appartement — квартира','la chambre — комната/спальня','la cuisine — кухня','la salle de bains — ванная','le lit — кровать','la table — стол','la chaise — стул','la porte — дверь','à côté de — рядом с'],dialogue:'A: Où est la cuisine ? — Где кухня?\nB: Elle est à côté du salon. — Она рядом с гостиной.\nA: Il y a un balcon ? — Есть балкон?\nB: Oui, il y a un petit balcon. — Да, есть небольшой балкон.',reading:'Mon appartement est petit. Il y a une cuisine, une salle de bains et deux chambres. Le lit est dans la chambre et la table est dans la cuisine.',exercises:[
          choice('Il ___ une table dans la cuisine.','y a',['y a','est','sont','ai'],'Il y a выражает наличие.','Здесь говорится, что предмет имеется.','Выбери устойчивую конструкцию «есть».'),
          choice('Le livre est ___ la table.','sur',['sur','sous','dans','de'],'Sur — на поверхности.','Представь положение книги.','Нужен предлог «на», не «под» и не «в».'),
          fill('Le ___ est dans la chambre. (кровать)','lit','Lit — кровать.','Назови предмет, на котором спят.','Короткое слово из трёх букв.'),
          translate('Переведи: Моя квартира маленькая.','Mon appartement est petit.',['Mon appartement est petit.'],'Appartement — мужского рода; petit согласуется с ним.','Начни с Mon appartement.','Используй être и прилагательное мужского рода.'),
          order('Составь предложение: Стол на кухне.','La table est dans la cuisine.',['La','table','est','dans','la','cuisine'],'Être + предлог места.','Начни с предмета мебели.','После est укажи место через dans.'),
          speak('Скажи: «В моей квартире есть балкон».','Il y a un balcon dans mon appartement.',['Il y a un balcon dans mon appartement.'],'Il y a вводит то, что имеется; un balcon — балкон.','Назови предмет, который есть в квартире.','Начни с Il y a, затем добавь un balcon и место.')
        ]},
        {title:'Распорядок дня и время',englishTitle:'Daily routine and time',grammar:'Présent, глаголы на -er, se lever, à + время.',theory:'Большинство глаголов на -er в настоящем времени: je travaille, tu travailles, il travaille. Возвратный глагол se lever: je me lève. Время: à sept heures — в семь часов.',vocab:['se lever — вставать','prendre le petit-déjeuner — завтракать','travailler — работать','étudier — учиться','dormir — спать','le matin — утром','le soir — вечером','aujourd’hui — сегодня','à sept heures — в семь часов','tous les jours — каждый день'],dialogue:'A: À quelle heure tu te lèves ? — Во сколько ты встаёшь?\nB: Je me lève à sept heures. — Я встаю в семь.\nA: Tu travailles aujourd’hui ? — Ты сегодня работаешь?\nB: Oui, jusqu’à cinq heures. — Да, до пяти.',reading:'Paul se lève à sept heures. Il prend son petit-déjeuner et va au travail. Le soir, il étudie le français et lit un livre.',exercises:[
          choice('Je ___ à sept heures. (встаю)','me lève',['me lève','te lèves','se lève','nous levons'],'Se lever с je: je me lève.','Подлежащее je и возвратный глагол.','Нужно местоимение me и форма глагола для je.'),
          choice('Elle ___ le français.','étudie',['étudie','étudies','étudions','étudiez'],'Elle — третье лицо единственного числа.','Найди форму для elle.','Для глаголов на -er у elle окончание -e, хотя оно часто не слышно.'),
          fill('Je ___ dans un bureau. (работаю)','travaille','Travailler с je: travaille.','Подлежащее je.','Глагол на -er: основа travaill- плюс окончание je.'),
          translate('Переведи: Я ужинаю вечером.','Je dîne le soir.',['Je dîne le soir.'],'Dîner — ужинать; le soir — вечером.','Назови вечерний приём пищи.','Используй глагол dîner в форме je и добавь le soir.'),
          order('Составь предложение: Я работаю по будням.','Je travaille en semaine.',['Je','travaille','en','semaine'],'Travailler — работать; en semaine — по будням.','Начни с местоимения je.','Поставь форму travaille после je, затем добавь en semaine.'),
          speak('Скажи: «Я ложусь спать в десять».','Je me couche à dix heures.',['Je me couche à dix heures.'],'Se coucher — ложиться спать; à dix heures — в десять часов.','Используй возвратный глагол для действия перед сном.','Начни с Je me couche и добавь время.')
        ]},
        {title:'Еда и кафе',englishTitle:'Food and cafés',grammar:'Articles un/une/du/de la, vouloir, je voudrais.',theory:'Для заказа используйте Je voudrais… — «я бы хотел(а)». Частичные артикли du/de la обозначают неопределённое количество: du pain, de la salade. Вежливое s’il vous plaît — пожалуйста.',vocab:['l’eau — вода','le café — кофе','le thé — чай','le pain — хлеб','la pomme — яблоко','la salade — салат','le menu — меню','l’addition — счёт','je voudrais — я бы хотел(а)','s’il vous plaît — пожалуйста'],dialogue:'A: Bonjour. Vous désirez ? — Здравствуйте. Что желаете?\nB: Je voudrais un thé et une salade, s’il vous plaît. — Я бы хотел чай и салат, пожалуйста.\nA: Autre chose ? — Что-нибудь ещё?\nB: Non, merci. L’addition, s’il vous plaît. — Нет, спасибо. Счёт, пожалуйста.',reading:'Anna est dans un café. Elle commande un thé et une salade. Le thé est chaud. Après, elle paie l’addition.',exercises:[
          choice('Je voudrais ___ café.','un',['un','une','du','des'],'Café — мужского рода, исчисляемый предмет.','Определи род café.','Для одного предмета мужского рода нужен un.'),
          choice('L’___, s’il vous plaît. (счёт)','addition',['addition','cuisine','chambre','famille'],'Addition — счёт.','Это просят перед оплатой.','Слово начинается на add-.'),
          fill('Je voudrais ___ thé. (чай)','un','Thé — мужского рода.','Подбери артикль к слову thé.','Для одного предмета мужского рода используй un.'),
          translate('Переведи: Я бы хотел воду, пожалуйста.','Je voudrais de l’eau, s’il vous plaît.',['Je voudrais de l’eau, s’il vous plaît.','Je voudrais de l eau, s il vous plaît.'],'Je voudrais — вежливая просьба.','Начни с Je voudrais.','Для неисчисляемого eau используется de l’.'),
          order('Составь заказ: Одну минеральную воду, пожалуйста.','Une eau minérale, s’il vous plaît.',['Une','eau','minérale','s’il','vous','plaît'],'Une eau minérale — минеральная вода; s’il vous plaît — пожалуйста.','Попроси напиток в вежливой форме.','Начни с une eau minérale и заверши s’il vous plaît.'),
          speak('Dis : «Je voudrais un thé, s’il vous plaît».','Je voudrais un thé, s’il vous plaît.',['Je voudrais un thé, s’il vous plaît.'],'Je voudrais — я бы хотел(а); un thé — чай.','Сделай вежливый заказ напитка.','Начни с Je voudrais и добавь un thé.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'Aller à, être, вопросы où, повелительные инструкции.',theory:'Aller: je vais, tu vas, il/elle va. Направление: Je vais à la gare. Местоположение: La gare est ici. Для инструкций: tournez à gauche (поверните налево), allez tout droit (идите прямо).',vocab:['la gare — вокзал','l’arrêt — остановка','le bus — автобус','le train — поезд','la rue — улица','à gauche — налево','à droite — направо','tout droit — прямо','le billet — билет','le centre-ville — центр города'],dialogue:'A: Excusez-moi, où est la gare ? — Извините, где вокзал?\nB: Allez tout droit, puis tournez à gauche. — Идите прямо, затем поверните налево.\nA: Merci beaucoup ! — Большое спасибо!\nB: Je vous en prie. — Пожалуйста.',reading:'Paul va au centre-ville en bus. Il achète un billet à l’arrêt. La gare est près de la grande place.',exercises:[
          choice('Je ___ à la gare.','vais',['vais','vas','va','allons'],'Aller с je: je vais.','Подлежащее je.','Вспомни неправильную форму aller для первого лица.'),
          choice('Tournez à ___. (направо)','droite',['gauche','droite','rue','gare'],'Droite — правая сторона.','Вспомни пару gauche/droite.','Нужно направление, противоположное gauche.'),
          fill('Je vais ___ centre-ville.','au','À + le сокращается в au.','Перед centre-ville используется à + le.','Соедини предлог à и артикль le.'),
          translate('Переведи: Где вокзал?','Où est la gare ?',['Où est la gare ?','Ou est la gare ?'],'Où est…? спрашивает о местоположении.','Начни с вопросительного слова «где».','Используй être и существительное gare.'),
          order('Составь предложение: Я еду на автобусе.','Je vais en bus.',['Je','vais','en','bus'],'Для транспорта используется en bus.','Начни с Je vais.','Добавь устойчивое выражение транспорта.'),
          speak('Скажи: «Поверните налево».','Tournez à gauche.',['Tournez à gauche.'],'Tournez — вежливая форма повелительного наклонения; à gauche — налево.','Дай вежливую инструкцию прохожему.','Начни с Tournez и добавь направление à gauche.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'Aimer + infinitif, faire, il fait, il pleut.',theory:'После aimer можно поставить инфинитив: J’aime lire. Для погоды: il fait chaud/froid, il pleut. Для предпочтений с существительным: J’aime la musique. Не забывайте артикли перед существительными.',vocab:['lire — читать','écouter de la musique — слушать музыку','jouer — играть','nager — плавать','le sport — спорт','le temps — погода','il fait froid — холодно','il fait chaud — жарко','ensoleillé — солнечный','pleuvoir — идти (о дожде)'],dialogue:'A: Qu’est-ce que tu aimes faire ? — Что ты любишь делать?\nB: J’aime lire et écouter de la musique. — Я люблю читать и слушать музыку.\nA: Quel temps fait-il aujourd’hui ? — Какая сегодня погода?\nB: Il fait beau, mais froid. — Хорошая, но холодная погода.',reading:'Le samedi, Anna joue au tennis. Ensuite, elle lit un livre. Aujourd’hui, il fait beau et elle écoute de la musique.',exercises:[
          choice('J’aime ___ des livres.','lire',['lire','lis','lit','lu'],'После aimer можно использовать инфинитив.','После j’aime назови действие.','Оставь глагол в начальной форме.'),
          choice('Aujourd’hui, il fait ___. (холодно)','froid',['froid','chaud','soleil','pluie'],'Il fait froid — холодно.','Вспомни выражение для низкой температуры.','Это противоположность il fait chaud.'),
          fill('J’écoute de la ___. (музыка)','musique','Musique — музыка.','Что можно слушать?','Слово начинается на m.'),
          translate('Переведи: Мне нравится танцевать.','J’aime danser.',['J’aime danser.','J aime danser.'],'Aimer + infinitif выражает предпочтение.','Назови занятие, которое тебе нравится.','После J’aime поставь инфинитив danser.'),
          order('Составь предложение: Сегодня холодно.','Aujourd’hui, il fait froid.',['Aujourd’hui','il','fait','froid'],'Il fait froid — сегодня холодно.','Начни с обстоятельства времени.','После Aujourd’hui используй безличную конструкцию il fait и слово froid.'),
          speak('Скажи: «Я слушаю музыку каждый вечер».','J’écoute de la musique chaque soir.',['J’écoute de la musique chaque soir.','J ecoute de la musique chaque soir.'],'Écouter — слушать; chaque soir — каждый вечер.','Начни с действия, которое ты выполняешь регулярно.','После j’écoute используй de la musique и добавь время.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and A1 review',grammar:'Цены, vouloir, avoir mal à, базовые описания.',theory:'В магазине спросите Combien ça coûte ? — Сколько это стоит? Для боли: J’ai mal à la tête — у меня болит голова. На уровне A1 важно уметь попросить нужный размер, назвать цену и кратко описать самочувствие.',vocab:['acheter — покупать','coûter — стоить','cher/chère — дорогой/дорогая','pas cher — недорогой','la taille — размер','avoir besoin de — нуждаться в','malade — больной','en bonne santé — здоровый','avoir mal à la tête — болит голова','Combien ça coûte ? — Сколько это стоит?'],dialogue:'A: Combien coûte cette chemise ? — Сколько стоит эта рубашка?\nB: Elle coûte vingt euros. — Она стоит двадцать евро.\nA: Vous avez une autre taille ? — У вас есть другой размер?\nB: Oui, bien sûr. — Да, конечно.',reading:'Anna achète une chemise. Elle demande le prix et la taille. Le soir, elle a mal à la tête et se repose à la maison.',exercises:[
          choice('Combien ___ cette chemise ?','coûte',['coûte','coûtes','coûtons','coûtez'],'Cette chemise — третье лицо единственного числа.','Спроси цену одной рубашки.','Подлежащее женского рода в единственном числе требует форму elle.'),
          choice('J’ai mal à la ___. (голова)','tête',['tête','gare','table','porte'],'Avoir mal à la tête — болит голова.','Назови часть тела.','Устойчивое выражение начинается с avoir mal à la…'),
          fill('Je voudrais une autre ___. (размер)','taille','Taille — размер.','Это спрашивают при примерке.','Слово начинается на t.'),
          translate('Переведи: Сколько стоит этот кофе?','Combien coûte ce café ?',['Combien coûte ce café ?','Combien coute ce cafe ?'],'Ce café — этот кофе; вопрос строится с coûter.','Назови напиток, цену которого спрашиваешь.','Поставь ce перед существительным мужского рода café.'),
          order('Составь предложение: Я покупаю яблоки.','J’achète des pommes.',['J’achète','des','pommes'],'Acheter с je: j’achète; des pommes — яблоки.','Начни с глагола acheter в форме je.','После J’achète поставь des pommes.'),
          speak('Dis : «Où est la pharmacie ?»','Où est la pharmacie ?',['Où est la pharmacie ?','Ou est la pharmacie ?'],'Où est…? спрашивает о местоположении; pharmacie — аптека.','Спроси, где находится аптека.','Начни с вопросительного слова Où.')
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
          translate('Переведи: Я из Китая.','我来自中国。',['我来自中国。','我来自中国'],'来自 означает «быть родом из».','Назови страну своего происхождения.','Используй 我来自 перед названием страны.'),
          order('Составь предложение: Я студент.','我是学生。',['我','是','学生'],'Порядок: подлежащее + 是 + существительное.','Начни с 我.','После 是 поставь слово «студент».'),
          speak('Произнеси: 再见！','再见！',['再见！','再见'],'再见 — до свидания.','Выбери фразу для прощания.','Произнеси zàijiàn, с четвёртым тоном в обоих слогах.')
        ]},
        {title:'Семья и люди',englishTitle:'Family and people',grammar:'有, 的, 他/她, 几个.',theory:'有 (yǒu) означает «иметь/есть». Частица 的 (de) показывает принадлежность: 我的妈妈 — моя мама. 他 — он, 她 — она; произносятся одинаково (tā), но пишутся по-разному.',vocab:['家 (jiā) — семья/дом','爸爸 (bàba) — папа','妈妈 (māma) — мама','哥哥 (gēge) — старший брат','姐姐 (jiějie) — старшая сестра','弟弟 (dìdi) — младший брат','妹妹 (mèimei) — младшая сестра','朋友 (péngyou) — друг','有 (yǒu) — иметь','的 (de) — частица принадлежности'],dialogue:'A: 你有哥哥吗？(Nǐ yǒu gēge ma?) — У тебя есть старший брат?\nB: 有，我有一个哥哥。(Yǒu, wǒ yǒu yí ge gēge.) — Да, у меня есть старший брат.\nA: 这是你的妈妈吗？(Zhè shì nǐ de māma ma?) — Это твоя мама?\nB: 是，这是我妈妈。(Shì, zhè shì wǒ māma.) — Да, это моя мама.',reading:'我家有四个人：爸爸、妈妈、哥哥和我。我的家人很好。 — В моей семье четыре человека: папа, мама, старший брат и я. Моя семья очень хорошая.',exercises:[
          choice('Как сказать «мама»?','妈妈',['爸爸','妈妈','朋友','学生'],'妈妈 (māma) — мама.','Выбери слово для женщины-родителя.','Повторяется один и тот же иероглиф.'),
          choice('我 ___ 一个哥哥。','有',['是','叫','有','吗'],'有 означает «иметь».','Здесь говорится о наличии брата.','Выбери глагол обладания.'),
          fill('这是我___妈妈。','的','的 показывает принадлежность.','Нужно сказать «моя мама».','Поставь частицу после 我.'),
          translate('Переведи: У меня есть друг.','我有一个朋友。',['我有一个朋友。','我有一个朋友'],'有 выражает наличие; 一个 — один предмет/человек.','Начни с 我有.','После 有 поставь 一个 и слово 朋友.'),
          order('Составь предложение: Это моя мама.','这是我妈妈。',['这','是','我','妈妈'],'这是… — это…','Начни с указательного 这.','После 是 поставь владельца и члена семьи.'),
          speak('Произнеси: 我有一个朋友。','我有一个朋友。',['我有一个朋友','我有一个朋友。'],'Фраза означает «У меня есть друг».','Скажи wǒ yǒu yí ge péngyou.','Обрати внимание на третий тон в yǒu.')
        ]},
        {title:'Дом и предметы',englishTitle:'Home and objects',grammar:'这/那, 在, 哪里, 里.',theory:'这 (zhè) — это/этот, 那 (nà) — то/тот. 在 (zài) указывает местоположение: 我在家 — я дома. 哪里 (nǎlǐ) означает «где», 里 (lǐ) — внутри.',vocab:['家 (jiā) — семья/дом','房间 (fángjiān) — комната','学校 (xuéxiào) — школа','桌子 (zhuōzi) — стол','椅子 (yǐzi) — стул','书 (shū) — книга','水 (shuǐ) — вода','这里 (zhèlǐ) — здесь','那里 (nàlǐ) — там','哪里 (nǎlǐ) — где'],dialogue:'A: 书在哪里？(Shū zài nǎlǐ?) — Где книга?\nB: 书在桌子上。(Shū zài zhuōzi shàng.) — Книга на столе.\nA: 你在家吗？(Nǐ zài jiā ma?) — Ты дома?\nB: 是，我在家。(Shì, wǒ zài jiā.) — Да, я дома.',reading:'我家有一个房间。桌子在房间里，书在桌子上。 — В моём доме есть комната. Стол находится в комнате, книга — на столе.',exercises:[
          choice('Как спросить «где»?','哪里',['什么','哪里','谁','几'],'哪里 (nǎlǐ) — где.','Найди вопрос о месте.','Слово состоит из двух иероглифов.'),
          choice('我 ___ 家。','在',['是','叫','在','有'],'在 указывает местоположение.','Фраза означает «я дома».','Нужен глагол/предлог местонахождения.'),
          fill('书在桌子___。 (на столе)','上','上 означает «сверху/на».','Опиши положение книги относительно стола.','Используй противоположность 下.'),
          translate('Переведи: Я дома.','我在家。',['我在家。','我在家'],'在家 — находиться дома.','Начни с 我.','После местоимения поставь 在 и место 家.'),
          order('Составь предложение: Где книга?','书在哪里？',['书','在','哪里'],'Порядок: предмет + 在 + вопрос о месте.','Начни с существительного 书.','Затем 在 и вопросительное 哪里.'),
          speak('Произнеси: 书在桌子上。','书在桌子上。',['书在桌子上','书在桌子上。'],'Книга на столе.','Скажи shū zài zhuōzi shàng.','Не пропусти 上 в конце.')
        ]},
        {title:'Учёба и распорядок дня',englishTitle:'Study and daily routine',grammar:'学习, 工作, 时间, 几点, 在 + действие.',theory:'学习 (xuéxí) — учиться, 工作 (gōngzuò) — работать. Вопрос 几点? спрашивает время по часам. Китайское предложение обычно ставит время перед действием: 我今天学习汉语 — сегодня я изучаю китайский.',vocab:['学习 (xuéxí) — учиться','工作 (gōngzuò) — работать','今天 (jīntiān) — сегодня','明天 (míngtiān) — завтра','早上 (zǎoshang) — утром','晚上 (wǎnshang) — вечером','现在 (xiànzài) — сейчас','几点 (jǐ diǎn) — который час','去 (qù) — идти/ехать','回家 (huí jiā) — возвращаться домой'],dialogue:'A: 你几点去学校？(Nǐ jǐ diǎn qù xuéxiào?) — Во сколько ты идёшь в школу?\nB: 我早上八点去学校。(Wǒ zǎoshang bā diǎn qù xuéxiào.) — Я иду в школу в восемь утра.\nA: 你晚上学习吗？(Nǐ wǎnshang xuéxí ma?) — Ты учишься вечером?\nB: 学习。(Xuéxí.) — Да, учусь.',reading:'我早上七点起床，八点去学校。晚上我学习汉语。 — Я встаю в семь утра, в восемь иду в школу. Вечером я изучаю китайский.',exercises:[
          choice('今天 означает…','сегодня',['завтра','сегодня','вчера','вечером'],'今天 (jīntiān) — сегодня.','Выбери слово о текущем дне.','Не путай с 明天 — завтра.'),
          choice('你 ___ 学习汉语。','去',['是','去','叫','吗'],'去 — идти/ехать.','Здесь нужно действие направления.','После подлежащего нужен глагол движения.'),
          fill('你几点去___？ (школа)','学校','学校 — школа.','Назови место учёбы.','Слово начинается с 学.'),
          translate('Переведи: Я сегодня учусь.','我今天学习。',['我今天学习。','我今天学习'],'Время 今天 ставится после 我 и перед действием.','Начни с 我今天.','Заверши глаголом 学习.'),
          order('Составь предложение: Я вечером учусь.','我晚上学习。',['我','晚上','学习'],'Время обычно ставится перед действием.','Начни с 我, затем укажи время.','После 晚上 поставь действие 学习.'),
          speak('Произнеси: 我今天学习汉语。','我今天学习汉语。',['我今天学习汉语','我今天学习汉语。'],'Я сегодня изучаю китайский.','Скажи wǒ jīntiān xuéxí hànyǔ.','Сохрани порядок: кто → когда → действие → объект.')
        ]},
        {title:'Еда и напитки',englishTitle:'Food and drinks',grammar:'想, 要, measure word 个, 不.',theory:'想 (xiǎng) — хотеть/думать, 要 (yào) — хотеть/нужно. Для количества часто используется счётное слово 个 (gè): 一个苹果. 不 (bù) ставится перед глаголом для отрицания.',vocab:['水 (shuǐ) — вода','茶 (chá) — чай','米饭 (mǐfàn) — рис','苹果 (píngguǒ) — яблоко','水果 (shuǐguǒ) — фрукты','吃 (chī) — есть','喝 (hē) — пить','想 (xiǎng) — хотеть','要 (yào) — хотеть/нужно','一个 (yí ge) — один (счётное слово)'],dialogue:'A: 你想喝什么？(Nǐ xiǎng hē shénme?) — Что ты хочешь выпить?\nB: 我想喝茶。(Wǒ xiǎng hē chá.) — Я хочу чай.\nA: 你吃米饭吗？(Nǐ chī mǐfàn ma?) — Ты ешь рис?\nB: 吃，谢谢。(Chī, xièxie.) — Да, спасибо.',reading:'我喜欢水果。我吃苹果，也喝水。今天我想吃米饭。 — Я люблю фрукты. Я ем яблоки и пью воду. Сегодня я хочу поесть рис.',exercises:[
          choice('Как сказать «вода»?','水',['茶','水','米饭','苹果'],'水 (shuǐ) — вода.','Выбери напиток без вкуса и цвета.','Один иероглиф с третьим тоном.'),
          choice('我想 ___ 茶。','喝',['吃','喝','去','是'],'喝 означает пить.','Чай пьют, а не едят.','Выбери глагол для напитков.'),
          fill('我想吃一个___。 (яблоко)','苹果','苹果 — яблоко.','Назови фрукт.','Два иероглифа; второй 果.'),
          translate('Переведи: Я хочу пить воду.','我想喝水。',['我想喝水。','我想喝水'],'想喝 — хотеть пить.','Начни с 我想.','После 想 поставь глагол 喝 и объект 水.'),
          order('Составь предложение: Я ем рис.','我吃米饭。',['我','吃','米饭'],'Базовый порядок SVO.','Начни с 我.','Поставь глагол 吃 перед едой.'),
          speak('Произнеси: 我想喝茶。','我想喝茶。',['我想喝茶','我想喝茶。'],'Я хочу чай.','Скажи wǒ xiǎng hē chá.','Сохрани порядок 想 + действие + напиток.')
        ]},
        {title:'Город и транспорт',englishTitle:'Town and transport',grammar:'去, 来, 在, 哪儿, 这/那.',theory:'去 — идти/ехать от говорящего, 来 — приходить к говорящему. Где находится место: 学校在哪儿？ Для простых направлений используйте 左边 (слева), 右边 (справа), 前面 (впереди).',vocab:['学校 (xuéxiào) — школа','商店 (shāngdiàn) — магазин','医院 (yīyuàn) — больница','车站 (chēzhàn) — остановка/станция','出租车 (chūzūchē) — такси','公共汽车 (gōnggòng qìchē) — автобус','左边 (zuǒbian) — слева','右边 (yòubian) — справа','前面 (qiánmiàn) — впереди','去 (qù) — идти/ехать'],dialogue:'A: 商店在哪儿？(Shāngdiàn zài nǎr?) — Где магазин?\nB: 在学校左边。(Zài xuéxiào zuǒbian.) — Слева от школы.\nA: 我们怎么去车站？(Wǒmen zěnme qù chēzhàn?) — Как нам добраться до станции?\nB: 坐公共汽车。(Zuò gōnggòng qìchē.) — На автобусе.',reading:'我今天去商店。商店在学校右边。我坐公共汽车去车站。 — Сегодня я иду в магазин. Магазин справа от школы. Я еду на автобусе к станции.',exercises:[
          choice('商店 означает…','магазин',['школа','магазин','больница','дом'],'商店 — магазин.','Выбери место, где покупают вещи.','Второй иероглиф 店 встречается в названиях магазинов.'),
          choice('左边 означает…','слева',['справа','слева','впереди','сзади'],'左边 — слева.','Вспомни пару 左边/右边.','Это сторона, противоположная 右边.'),
          fill('我坐公共___去学校。 (автобус)','汽车','公共汽车 — автобус.','Нужно дополнить название транспорта.','После 公共 идёт 汽车.'),
          translate('Переведи: Я иду в школу.','我去学校。',['我去学校。','我去学校'],'去学校 — идти в школу.','Начни с 我.','После местоимения поставь 去 и место 学校.'),
          order('Составь предложение: Магазин слева от школы.','商店在学校左边。',['商店','在','学校','左边'],'Порядок: объект + 在 + место + сторона.','Начни с 商店.','После 在 укажи ориентир 学校 и сторону 左边.'),
          speak('Произнеси: 我去商店。','我去商店。',['我去商店','我去商店。'],'Я иду в магазин.','Скажи wǒ qù shāngdiàn.','После 我 поставь 去, затем 商店.')
        ]},
        {title:'Свободное время и погода',englishTitle:'Free time and weather',grammar:'喜欢, 会, 天气, 很, 不.',theory:'喜欢 (xǐhuan) означает «нравиться»: 我喜欢音乐. 会 (huì) — уметь. Для погоды: 今天天气很好 — сегодня хорошая погода. 很 часто связывает подлежащее с прилагательным.',vocab:['喜欢 (xǐhuan) — нравиться','音乐 (yīnyuè) — музыка','电影 (diànyǐng) — фильм','看 (kàn) — смотреть','听 (tīng) — слушать','运动 (yùndòng) — спорт','天气 (tiānqì) — погода','热 (rè) — жарко','冷 (lěng) — холодно','会 (huì) — уметь'],dialogue:'A: 你喜欢看电影吗？(Nǐ xǐhuan kàn diànyǐng ma?) — Ты любишь смотреть фильмы?\nB: 喜欢。我也喜欢听音乐。(Xǐhuan. Wǒ yě xǐhuan tīng yīnyuè.) — Да. Я также люблю слушать музыку.\nA: 今天天气怎么样？(Jīntiān tiānqì zěnmeyàng?) — Какая сегодня погода?\nB: 很热。(Hěn rè.) — Очень жарко.',reading:'我喜欢听音乐，也喜欢看电影。今天很冷，我在家看书。 — Я люблю слушать музыку и смотреть фильмы. Сегодня холодно, я читаю дома.',exercises:[
          choice('喜欢 означает…','нравиться',['работать','нравиться','идти','покупать'],'喜欢 — нравиться.','Выбери глагол предпочтения.','Вспомни выражение «мне нравится».'),
          choice('冷 означает…','холодно',['жарко','холодно','хорошо','сегодня'],'冷 — холодно.','Выбери противоположность 热.','Этот иероглиф обозначает низкую температуру.'),
          fill('我喜欢听___。 (музыка)','音乐','音乐 — музыка.','Что можно слушать?','Слово состоит из двух иероглифов.'),
          translate('Переведи: Я люблю музыку.','我喜欢音乐。',['我喜欢音乐。','我喜欢音乐'],'喜欢 выражает предпочтение.','Начни с 我喜欢.','Добавь объект 音乐.'),
          order('Составь предложение: Зимой в Пекине очень холодно.','冬天北京很冷。',['冬天','北京','很','冷'],'冬天 — зимой; 北京 — Пекин; 很冷 — очень холодно.','Сначала укажи время года, затем город.','Построй фразу: 冬天 + 北京 + 很冷.'),
          speak('Произнеси: 我喜欢看电影。','我喜欢看电影。',['我喜欢看电影','我喜欢看电影。'],'Я люблю смотреть фильмы.','Скажи wǒ xǐhuan kàn diànyǐng.','После 喜欢 поставь действие 看 и объект 电影.')
        ]},
        {title:'Покупки, здоровье и итог',englishTitle:'Shopping, health and HSK 1 review',grammar:'多少钱, 要, 个, 不舒服, повторение базовых структур.',theory:'Вопрос 多少钱？ (duōshao qián) означает «сколько стоит?». Для количества используйте счётное слово 个. Чтобы сказать о плохом самочувствии: 我不舒服 (wǒ bù shūfu). Повтори базовые модели: 我是…, 我有…, 我在…, 我想….',vocab:['买 (mǎi) — покупать','钱 (qián) — деньги','多少 (duōshao) — сколько','多少个 — сколько штук','衣服 (yīfu) — одежда','大小 (dàxiǎo) — размер','医生 (yīshēng) — врач','医院 (yīyuàn) — больница','不舒服 (bù shūfu) — плохо себя чувствовать','多少钱 (duōshao qián) — сколько стоит'],dialogue:'A: 这个多少钱？(Zhège duōshao qián?) — Сколько это стоит?\nB: 二十块。(Èrshí kuài.) — Двадцать юаней.\nA: 我要这个。谢谢！(Wǒ yào zhège. Xièxie!) — Я возьму это. Спасибо!\nB: 不客气。(Bú kèqi.) — Не за что.',reading:'我去商店买衣服。这件衣服很好看。晚上我不舒服，我去医院看医生。 — Я иду в магазин купить одежду. Эта одежда красивая. Вечером я плохо себя чувствую и иду в больницу к врачу.',exercises:[
          choice('多少钱 означает…','сколько стоит',['где находится','сколько стоит','который час','как зовут'],'多少钱 — сколько денег/сколько стоит.','Это вопрос о цене.','В выражении есть 钱 — деньги.'),
          choice('医生 означает…','врач',['учитель','врач','студент','друг'],'医生 — врач.','Выбери профессию, связанную с лечением.','Первый иероглиф 医 связан с медициной.'),
          fill('我不___。 (плохо себя чувствую)','舒服','不舒服 — плохо себя чувствовать.','Заверши устойчивую фразу о самочувствии.','После 不 поставь 舒服.'),
          translate('Переведи: Сколько стоит эта книга?','这本书多少钱？',['这本书多少钱？','这本书多少钱'],'这本书 — эта книга; 多少钱 спрашивает о цене.','Сначала укажи на книгу, затем спроси цену.','Используй счётное слово 本 перед 书.'),
          order('Составь предложение: Я покупаю одежду.','我买衣服。',['我','买','衣服'],'Базовый порядок SVO.','Начни с 我.','После местоимения поставь 买, затем объект.'),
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
  function spokenTerm(language, term) {
    const value = String(term || '').trim();
    // Pinyin is a reading aid for learners, not part of the spoken Chinese word.
    return language === 'zh' ? value.replace(/\s*\([^)]*\)\s*$/, '').trim() : value;
  }
  const textbookRules = {
    de: [
      {re:/\bsein\b|личн.*местоимен|глагол.*sein/i,title:'Глагол sein — быть',body:'Sein — один из главных немецких глаголов. Его форма меняется в зависимости от лица. В немецком нельзя просто убрать глагол-связку, как часто получается в русском.',formula:'ich bin · du bist · er/sie/es ist · wir sind · ihr seid · sie/Sie sind',examples:['Ich bin müde. — Я устал.','Du bist hier. — Ты здесь.'],mistakes:['Ich ist… → Ich bin…','Du bin… → Du bist…']},
      {re:/haben|haben\s*\/|иметь/i,title:'Глагол haben — иметь',body:'Haben обозначает обладание. Форма меняется по лицам; существительное после него может требовать нужного падежа.',formula:'ich habe · du hast · er/sie/es hat · wir haben · ihr habt · sie/Sie haben',examples:['Ich habe Zeit. — У меня есть время.','Sie hat einen Bruder. — У неё есть брат.'],mistakes:['Er habe… → Er hat…']},
      {re:/артикл|der\/die\/das|род|единственн.*множеств/i,title:'Род существительных и артикли',body:'В немецком у каждого существительного есть грамматический род: мужской, женский или средний. Учить новое существительное лучше сразу вместе с артиклем. Во множественном числе используется die.',formula:'der Tisch · die Lampe · das Buch · die Bücher',examples:['der Vater — отец','die Mutter — мать','das Kind — ребёнок'],mistakes:['Не учи только Tisch: запоминай der Tisch.']},
      {re:/порядок слов|глагол.*втор|предложени.*немец/i,title:'Порядок слов в немецком предложении',body:'В обычном повествовательном предложении личная форма глагола занимает вторую позицию. На первом месте может быть не только подлежащее, но и время или место.',formula:'Подлежащее + глагол + остальная часть · Heute + lerne + ich Deutsch.',examples:['Ich lerne heute Deutsch. — Я сегодня учу немецкий.','Heute lerne ich Deutsch. — Сегодня я учу немецкий.'],mistakes:['Heute ich lerne… → Heute lerne ich…']},
      {re:/вопрос|вопросительн.*слова|ja.?nein|инверси/i,title:'Как задавать вопросы',body:'В вопросе без вопросительного слова глагол обычно стоит на первом месте. Если есть вопросительное слово, оно занимает первое место, а глагол — второе.',formula:'Verb + Person? · Fragewort + Verb + Person?',examples:['Kommst du heute? — Ты придёшь сегодня?','Wo wohnst du? — Где ты живёшь?'],mistakes:['Du kommst? → Kommst du? (нейтральный вопрос)']},
      {re:/аккузатив|винительн|падеж|einen|den\b/i,title:'Падежи и Akkusativ',body:'Падеж показывает роль существительного в предложении. Akkusativ часто обозначает прямой объект действия. В мужском роде артикль меняется: der → den, ein → einen.',formula:'Ich sehe den Mann. · Ich kaufe einen Apfel.',examples:['Ich habe einen Bruder. — У меня есть брат.','Wir sehen den Film. — Мы смотрим фильм.'],mistakes:['Ich sehe der Mann → Ich sehe den Mann.']},
      {re:/модальн|können|müssen|wollen|dürfen/i,title:'Модальные глаголы',body:'Модальный глагол выражает возможность, необходимость, желание или разрешение. Он спрягается, а второй глагол уходит в конец предложения в начальной форме.',formula:'Person + Modalverb + … + Infinitiv.',examples:['Ich kann schwimmen. — Я умею плавать.','Du musst heute lernen. — Тебе нужно сегодня учиться.'],mistakes:['Ich kann schwimme → Ich kann schwimmen.']},
      {re:/perfekt|partizip|прошедш/i,title:'Прошедшее время Perfekt',body:'В разговорной речи прошедшее часто строится с haben или sein и третьей формой смыслового глагола (Partizip II). Вспомогательный глагол стоит на втором месте, Partizip II — в конце.',formula:'haben/sein + Partizip II · Ich habe gelernt. · Ich bin gefahren.',examples:['Ich habe gearbeitet. — Я работал.','Wir sind nach Hause gegangen. — Мы пошли домой.'],mistakes:['Ich habe gehen → Ich bin gegangen.']},
      {re:/отделяем|trennbar|приставк/i,title:'Отделяемые приставки',body:'У некоторых немецких глаголов приставка отделяется в обычном предложении и переходит в конец. В инфинитиве и после модального глагола она остаётся вместе с глаголом.',formula:'Ich stehe um sieben auf. · Ich muss früh aufstehen.',examples:['aufstehen — вставать','Ich rufe dich an. — Я тебе позвоню.'],mistakes:['Ich aufstehe… → Ich stehe … auf.']}
    ],
    es: [
      {re:/ser\b|estar\b|быть|состояни/i,title:'Ser и estar — два способа сказать «быть»',body:'В испанском есть два основных глагола «быть». Ser обычно описывает идентичность, происхождение и устойчивые характеристики. Estar — местоположение и состояние. Это полезное правило, но у обоих глаголов есть устойчивые исключения.',formula:'ser: soy, eres, es, somos, sois, son · estar: estoy, estás, está, estamos, estáis, están',examples:['Soy de Rusia. — Я из России.','Estoy cansado. — Я устал.'],mistakes:['Soy cansado (если «я сейчас устал») → Estoy cansado.']},
      {re:/артикл|род|el\/la|множеств/i,title:'Род и число существительных',body:'Испанские существительные обычно мужского или женского рода. Артикль согласуется с существительным. Во множественном числе часто добавляется -s или -es.',formula:'el libro → los libros · la casa → las casas',examples:['el chico — мальчик','la chica — девочка'],mistakes:['la libro → el libro. Учить слово нужно вместе с артиклем.']},
      {re:/настоящ.*времен|presente|спряжен|глагол.*-ar|-er| -ir/i,title:'Настоящее время и спряжение',body:'Окончание испанского глагола меняется в зависимости от того, кто выполняет действие. У правильных глаголов три основные группы: -ar, -er и -ir.',formula:'hablar: hablo, hablas, habla, hablamos, habláis, hablan',examples:['Yo trabajo. — Я работаю.','Ella vive aquí. — Она живёт здесь.'],mistakes:['Yo hablas → Yo hablo.']},
      {re:/tener|иметь|возраст/i,title:'Глагол tener — иметь',body:'Tener означает «иметь». Он также используется в некоторых выражениях возраста и потребностей. Его форма меняется по лицам.',formula:'tengo · tienes · tiene · tenemos · tenéis · tienen',examples:['Tengo un hermano. — У меня есть брат.','Tengo veinte años. — Мне двадцать лет.'],mistakes:['Tengo veinte años, не soy veinte años.']},
      {re:/gustar|нрав|предпочтен/i,title:'Как сказать, что тебе нравится',body:'В конструкции gustar грамматически нравится не человек, а предмет или действие. Поэтому форма зависит от того, что нравится: gusta для одного предмета или инфинитива, gustan для множественного числа.',formula:'Me gusta el café. · Me gustan los libros.',examples:['Me gusta bailar. — Мне нравится танцевать.','¿Te gustan los perros? — Тебе нравятся собаки?'],mistakes:['Me gusto los libros → Me gustan los libros.']},
      {re:/возвратн|reflexiv|levant|se\s/i,title:'Возвратные глаголы',body:'Возвратный глагол показывает, что действие относится к самому человеку. Перед глаголом ставится местоимение me, te, se, nos, os или se.',formula:'me levanto · te levantas · se levanta',examples:['Me levanto a las siete. — Я встаю в семь.','Se llama Ana. — Её зовут Ана.'],mistakes:['Yo levanto a las siete (если «я встаю») → Me levanto a las siete.']},
      {re:/gerund|estar.*-ando|estar.*-iendo|действи.*сейчас/i,title:'Estar + gerundio',body:'Эта конструкция описывает действие, которое происходит прямо сейчас или в данный период. Для глаголов -ar используется -ando, для -er и -ir — -iendo.',formula:'estar + hablando / comiendo / viviendo',examples:['Estoy estudiando. — Я сейчас занимаюсь.','Estamos comiendo. — Мы едим.'],mistakes:['Estoy estudio → Estoy estudiando.']},
      {re:/прошедш|pretérito|indefinido|imperfecto/i,title:'Прошедшее время',body:'Испанский использует разные прошедшие времена. Pretérito indefinido обычно описывает завершённое событие, а imperfecto — фон, привычку или повторявшееся действие в прошлом.',formula:'Ayer estudié. · Cuando era niño, jugaba.',examples:['Ayer fui al cine. — Вчера я ходил в кино.','Antes vivía aquí. — Раньше я жил здесь.'],mistakes:['Не выбирай время только по русскому переводу: учитывай, завершено ли событие и описывается ли фон.']},
      {re:/будущ|ir a|futuro/i,title:'Ближайшее будущее ir a',body:'Чтобы рассказать о плане, используй ir в нужной форме, затем a и начальную форму второго глагола.',formula:'voy/vas/va/vamos/vais/van + a + infinitivo',examples:['Voy a estudiar. — Я собираюсь учиться.','Vamos a viajar. — Мы собираемся путешествовать.'],mistakes:['Voy estudiar → Voy a estudiar.']}
    ],
    fr: [
      {re:/être\b|глагол être|быть/i,title:'Глагол être — быть',body:'Être — один из главных французских глаголов. Он нужен, чтобы назвать себя, описать человека или состояние. Его формы нужно запомнить.',formula:'je suis · tu es · il/elle est · nous sommes · vous êtes · ils/elles sont',examples:['Je suis étudiant. — Я студент.','Elle est contente. — Она довольна.'],mistakes:['Je est → Je suis.']},
      {re:/avoir\b|глагол avoir|иметь/i,title:'Глагол avoir — иметь',body:'Avoir означает «иметь» и используется во многих устойчивых выражениях, например для возраста. Формы глагола меняются по лицам.',formula:'j’ai · tu as · il/elle a · nous avons · vous avez · ils/elles ont',examples:['J’ai un frère. — У меня есть брат.','J’ai vingt ans. — Мне двадцать лет.'],mistakes:['Je suis vingt ans → J’ai vingt ans.']},
      {re:/артикл|un\/une|le\/la|род существ/i,title:'Артикли и род',body:'Во французском существительные мужского или женского рода. Неопределённые артикли un/une обозначают один предмет; определённые le/la — конкретный или уже известный предмет. Перед гласной часто используется l’.',formula:'un livre · une table · le livre · la table · l’école',examples:['un ami — друг','une amie — подруга'],mistakes:['Учи существительное вместе с родом и артиклем: не только table, а une table.']},
      {re:/настоящ.*времен|présent|глагол.*-er|спряжен/i,title:'Настоящее время и глаголы -er',body:'Многие французские глаголы заканчиваются на -er. Чтобы спрягать правильный глагол, убери -er и добавь окончание для нужного лица. Окончания часто не слышны, поэтому обращай внимание на местоимение.',formula:'parler: je parle · tu parles · il parle · nous parlons · vous parlez · ils parlent',examples:['Je travaille. — Я работаю.','Nous parlons français. — Мы говорим по-французски.'],mistakes:['Tu parle → Tu parles.']},
      {re:/отрицан|ne.*pas/i,title:'Отрицание ne … pas',body:'В нейтральной письменной французской речи отрицание обычно обрамляет спрягаемый глагол: ne перед ним, pas после. Перед гласной ne сокращается до n’. В разговорной речи ne часто опускают, но новичку полезно освоить полную форму.',formula:'Sujet + ne/n’ + verbe + pas',examples:['Je ne parle pas anglais. — Я не говорю по-английски.','Il n’aime pas le café. — Он не любит кофе.'],mistakes:['Je ne pas parle → Je ne parle pas.']},
      {re:/вопрос|est-ce que|инверси/i,title:'Как задавать вопросы',body:'Во французском есть несколько способов задать вопрос. Для новичка удобна конструкция est-ce que перед обычным порядком слов. В разговоре часто используют интонацию.',formula:'Est-ce que + sujet + verbe ? · Tu habites où ?',examples:['Est-ce que tu parles anglais ? — Ты говоришь по-английски?','Où habites-tu ? — Где ты живёшь?'],mistakes:['Не забывай est-ce que перед обычным порядком слов в нейтральном вопросе.']},
      {re:/согласован|прилагательн|женск.*род.*-e/i,title:'Согласование прилагательных',body:'Французское прилагательное обычно согласуется с существительным по роду и числу. Часто для женского рода добавляется -e, для множественного числа — -s, но есть исключения.',formula:'petit → petite · petit → petits · petite → petites',examples:['un petit appartement — маленькая квартира','une petite maison — маленький дом'],mistakes:['un maison petite → une petite maison (обычный порядок прилагательного petit).']},
      {re:/passé composé|прошедш|participe passé/i,title:'Прошедшее время passé composé',body:'Passé composé образуется с avoir или être в настоящем времени и participe passé смыслового глагола. Большинство глаголов используют avoir; ряд глаголов движения и все возвратные — être.',formula:'avoir/être + participe passé · J’ai parlé. · Elle est arrivée.',examples:['J’ai étudié. — Я занимался.','Nous sommes allés. — Мы ходили.'],mistakes:['J’ai allé → Je suis allé.']},
      {re:/futur proche|будущ|aller.*infinitif/i,title:'Ближайшее будущее futur proche',body:'Чтобы рассказать о ближайшем плане, используй aller в настоящем времени и начальную форму основного глагола.',formula:'aller conjugué + infinitif · Je vais étudier.',examples:['Je vais travailler. — Я собираюсь работать.','Nous allons partir. — Мы собираемся уехать.'],mistakes:['Je vais travaille → Je vais travailler.']}
    ],
    zh: [
      {re:/是|身份|判断|быть|shì/i,title:'Конструкция 是 — назвать, кто это',body:'是 связывает человека или предмет с его идентичностью или категорией. В простом китайском предложении порядок обычно такой: кто + 是 + кто/что. Не добавляй 是 перед обычным прилагательным состояния.',formula:'主语 + 是 + 名词 · 我是学生。',examples:['我是学生。— Я студент.','他是老师。— Он учитель.'],mistakes:['我很高兴，不是我是很高兴。 Для обычного прилагательного 是 обычно не нужно.']},
      {re:/有|обладан|существован|есть/i,title:'Конструкция 有 — иметь или существовать',body:'有 означает «иметь» или «существовать/быть в наличии». Отрицание обычно строится с 没有, а не с 不有.',formula:'人 + 有 + предмет · 地方 + 有 + предмет',examples:['我有一本书。— У меня есть книга.','桌子上有水。— На столе есть вода.'],mistakes:['不有 → 没有.']},
      {re:/吗|вопрос.*да|вопросительн.*частиц/i,title:'Вопросительная частица 吗',body:'Чтобы превратить утверждение в общий вопрос «да или нет», поставь 吗 в конце предложения. Порядок слов внутри фразы обычно не меняется.',formula:'Утверждение + 吗？',examples:['你是学生吗？— Ты студент?','你喜欢茶吗？— Тебе нравится чай?'],mistakes:['Не ставь 吗 в начало предложения: оно обычно стоит в конце.']},
      {re:/不|没|отрицан/i,title:'Отрицания 不 и 没',body:'不 чаще отрицает настоящее, будущее, привычку или намерение. 没有 / 没 часто отрицает наличие или завершённое действие. Выбор зависит от смысла.',formula:'不 + глагол/прилагательное · 没(有) + наличие/прошедшее действие',examples:['我不喝咖啡。— Я не пью кофе.','我没有钱。— У меня нет денег.'],mistakes:['不有 → 没有.']},
      {re:/量词|счётн.*слов|счётн.*класс|个|本|杯/i,title:'Счётные слова',body:'В китайском перед существительным после числа обычно ставится счётное слово. Оно связывает количество с типом предмета. 个 — универсальное частое слово, но для многих предметов есть специальные классификаторы.',formula:'число + счётное слово + существительное · 一个人 · 一本书',examples:['一个学生 — один ученик','三本书 — три книги'],mistakes:['Не говори два предмета только через число: используй число + счётное слово + существительное.']},
      {re:/的|притяжател|принадлеж/i,title:'Частица 的',body:'的 связывает определение или владельца с существительным. Она часто выражает принадлежность, похожую на русское «мой/твой», и может соединять описание с предметом.',formula:'владелец/описание + 的 + существительное',examples:['我的书 — моя книга','漂亮的衣服 — красивая одежда'],mistakes:['Не ставь 的 после самого существительного, которое описывается: 我的书.']},
      {re:/在|местонахожд|предлог места/i,title:'在 — находиться где-либо',body:'在 помогает сказать, где находится человек или предмет. Место обычно ставится после 在 и перед основным действием или сказуемым.',formula:'主语 + 在 + место + 动词/сказуемое',examples:['我在家。— Я дома.','他在学校学习。— Он учится в школе.'],mistakes:['Сначала назови 在, затем место: 在家.']},
      {re:/了|завершён|аспект/i,title:'Частица 了',body:'了 часто отмечает изменение ситуации или завершённость действия. Это не прямой эквивалент русского прошедшего времени: значение определяется контекстом.',formula:'глагол + 了 · 我买了书。',examples:['我吃了饭。— Я поел.','下雨了。— Начался дождь.'],mistakes:['Не добавляй 了 автоматически к каждому предложению о прошлом.']}
    ]
  };
  function makeTextbookGuide(language, level, unit) {
    const source = String(unit.grammar || '') + ' ' + String(unit.title || '');
    const rules = (textbookRules[language] || []).filter(rule => rule.re.test(source)).slice(0,4);
    const dialogueExamples = String(unit.dialogue || '').split('\n').map(line => line.replace(/^[AB]:\s*/, '').trim()).filter(Boolean).slice(0,4);
    const sections = rules.map(rule => ({title:rule.title,body:rule.body,formula:rule.formula,examples:rule.examples,mistakes:rule.mistakes}));
    if (!sections.length) {
      sections.push({
        title:'Главная тема урока: ' + String(unit.grammar || unit.title || 'Новая тема'),
        body:String(unit.theory || 'В этом уроке разберём новую тему и научимся применять её в речи.'),
        formula:null,
        examples:dialogueExamples.length ? dialogueExamples : (unit.vocab || []).slice(0,3),
        mistakes:['Проверяй форму слова и порядок слов по модели из урока.','Не переноси русскую грамматику в изучаемый язык дословно.']
      });
    }
    const intro = {
      goal:'После урока ты сможешь применять тему «' + String(unit.title || '') + '» в простых ситуациях. Уровень: ' + level + '.',
      sections:sections.map(section=>({title:section.title,body:section.body,formula:section.formula,examples:section.examples})),
      mistakes:Array.from(new Set(sections.flatMap(section=>section.mistakes || []).concat(['Не переводи предложение слово в слово: сначала определи грамматическую конструкцию.']))).slice(0,5)
    };
    if (dialogueExamples.length && intro.sections.length < 4) {
      intro.sections.push({title:'Пример в живом диалоге',body:'Прочитай реплики вслух и обрати внимание, как правило работает в реальном разговоре.',examples:dialogueExamples});
    }
    return intro;
  }
  Object.entries(pack).forEach(([language,course]) => {
    catalog[language] = catalog[language] || {};
    catalog[language].A1 = course.units.map((unit,unitIndex) => {
      const pairs = unit.vocab.map(parseVocab).filter(Boolean);
      const listening = pairs.slice(0,2).map((pair,index) => ({
        type:'listening',
        prompt:'Прослушай фразу и выбери её значение.',
        audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,
        explanation:pair.term+' — '+pair.translation,
        hint:'Слушай целиком и улови знакомое ключевое слово.',
        hint2:'Сначала определи тему слова: приветствие, семья, место, действие или предмет.'
      }));
      return {
        ...unit,
        lessonGuide:makeTextbookGuide(language,language==='zh'?'HSK 1':'A1',unit),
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
    ['surname — фамилия','city — город','age — возраст','address — адрес','introduce — представлять'],
    ['language — язык','passport — паспорт','culture — культура','continent — континент','foreign — иностранный','capital — столица'],
    ['aunt — тётя','uncle — дядя','grandparents — бабушка и дедушка','daughter — дочь','son — сын','relative — родственник'],
    ['bathroom — ванная','window — окно','door — дверь','garden — сад','floor — пол','wall — стена'],
    ['go to bed — ложиться спать','finish work — заканчивать работу','every day — каждый день','at half past eight — в половине девятого','late — поздно','early — рано'],
    ['soup — суп','salad — салат','rice — рис','tea — чай','coffee — кофе','dessert — десерт'],
    ['museum — музей','hospital — больница','bus stop — автобусная остановка','near — близко','far — далеко','corner — угол'],
    ['company — компания','manager — менеджер','customer — клиент','computer — компьютер','busy — занятый','meeting — встреча'],
    ['watch films — смотреть фильмы','play games — играть в игры','weekend — выходные','music — музыка','swimming — плавание','dancing — танцы'],
    ['trousers — брюки','sweater — свитер','boots — ботинки','sunny — солнечно','windy — ветрено','cold — холодно'],
    ['tired — уставший','doctor — врач','healthy — здоровый','feel better — чувствовать себя лучше','temperature — температура','sick — больной'],
    ['last night — прошлой ночью','last weekend — в прошлые выходные','met — встретил','had — имел/поел','came back — вернулся','spent — провёл'],
    ['going to — собираться','ticket — билет','holiday — отпуск/каникулы','soon — скоро','book — бронировать','decide — решать']
  ];
  const englishDialogs = [
    "A: Hi! What's your name? — Привет! Как тебя зовут?\nB: My name is Alex. I'm from Moscow. — Меня зовут Алекс. Я из Москвы.\nA: Nice to meet you! — Приятно познакомиться!\nB: Nice to meet you too. — Мне тоже.",
    "A: Where are you from? — Откуда ты?\nB: I'm from Spain. — Я из Испании.\nA: Are you Spanish? — Ты испанец?\nB: Yes, I am. — Да.",
    "A: Have you got any brothers or sisters? — У тебя есть братья или сёстры?\nB: Yes, I've got a brother and a sister. — Да, у меня есть брат и сестра.\nA: Do they live with you? — Они живут с тобой?\nB: Yes, they do. — Да.",
    "A: Is there a kitchen in your flat? — В твоей квартире есть кухня?\nB: Yes, there is. It's next to the living room. — Да. Она рядом с гостиной.\nA: Is there a garden? — Есть сад?\nB: No, there isn't. — Нет.",
    "A: What time do you get up? — Во сколько ты встаёшь?\nB: I get up at seven and have breakfast at eight. — Я встаю в семь и завтракаю в восемь.\nA: What do you do after work? — Что ты делаешь после работы?\nB: I go home and cook dinner. — Иду домой и готовлю ужин.",
    "A: Are you ready to order? — Готовы заказать?\nB: I'd like chicken and rice, please. — Я бы хотел курицу с рисом.\nA: Anything to drink? — Что-нибудь выпить?\nB: Water, please. — Воду, пожалуйста.",
    "A: Excuse me, where is the museum? — Извините, где музей?\nB: Go straight and turn left. — Идите прямо и поверните налево.\nA: Is it far? — Это далеко?\nB: No, it's near the station. — Нет, рядом со станцией.",
    "A: Where do you work? — Где ты работаешь?\nB: I work in an office. — Я работаю в офисе.\nA: What do you do there? — Что ты там делаешь?\nB: I work with a small team and study English after work. — Я работаю в небольшой команде и изучаю английский после работы.",
    "A: What do you do at weekends? — Что ты делаешь по выходным?\nB: I read, ride my bike and watch films. — Я читаю, катаюсь на велосипеде и смотрю фильмы.\nA: Would you like to go to the cinema? — Не хочешь сходить в кино?\nB: Yes, I'd love to. — Да, с удовольствием.",
    "A: What's the weather like today? — Какая сегодня погода?\nB: It's cold and cloudy. — Холодно и облачно.\nA: What are you wearing? — Что на тебе надето?\nB: I'm wearing a coat and trainers. — На мне пальто и кроссовки.",
    "A: What's the matter? — Что случилось?\nB: I've got a headache and I feel tired. — У меня болит голова, и я устал.\nA: You should get some rest. — Тебе стоит отдохнуть.\nB: Thank you. — Спасибо.",
    "A: What did you do yesterday? — Что ты делал вчера?\nB: I visited my friend and watched a film. — Я навестил друга и посмотрел фильм.\nA: Did you enjoy it? — Тебе понравилось?\nB: Yes, it was great. — Да, было здорово.",
    "A: What are you going to do next week? — Что ты собираешься делать на следующей неделе?\nB: I'm going to visit London. — Я собираюсь посетить Лондон.\nA: How are you going to travel? — Как ты собираешься добираться?\nB: I'm going to go by train. — Я собираюсь поехать на поезде."
  ];
  const englishReadings = [
    'My name is Alex. I am twenty-two years old. I live in Moscow and I study English. I want to travel and meet new people.',
    'Maria is from Spain. She speaks Spanish and English. Her friend Ken is from Japan. They study together and enjoy learning about different countries.',
    'My family is small. I live with my parents and my younger sister. My brother lives in another city. We often call each other.',
    'My flat has two bedrooms, a kitchen and a living room. There is a small table near the window. The bathroom is next to my bedroom.',
    'I get up at seven, have breakfast and go to work. I usually come home at six. In the evening, I cook dinner and read before bed.',
    'On weekdays I cook at home. At weekends I sometimes eat in a café with my friends. I would like soup and chicken, and I usually drink tea.',
    'The station is opposite the supermarket. The bus stop is near my home. Go straight, turn left at the traffic lights, and you will see the museum.',
    'I work in a small office. My colleagues are friendly. I speak to customers, learn new things and study English after work.',
    'At weekends I read books, ride my bike and watch films. Sometimes I play games with my friends. I enjoy doing different things in my free time.',
    'Today it is cold and windy. It is raining, so I am wearing a warm coat and trainers. In summer, I usually wear a T-shirt.',
    'Tom does not feel well today. He has a headache and a sore throat. He drinks water, takes his medicine and rests at home.',
    'Yesterday, Anna went to the city centre. She met her friend, bought a book and had lunch in a café. They came home at six.',
    'Next week, Alex is going to visit London. He is going to travel by train and stay for two days. He has already bought his ticket.'
  ];
  const englishSpeaking = [
    {prompt:'Представься по-английски: «Привет! Меня зовут Алекс. Я из Москвы».',answer:"Hello! My name is Alex. I'm from Moscow.",accept:["Hello! My name is Alex. I'm from Moscow.","Hello! My name is Alex. I am from Moscow.","Hi! My name is Alex. I'm from Moscow.","Hi! My name is Alex. I am from Moscow."]},
    {prompt:'Скажи: «Я из Испании. Я испанец».',answer:"I'm from Spain. I'm Spanish.",accept:["I'm from Spain. I'm Spanish.","I am from Spain. I am Spanish.","I am from Spain. I'm Spanish."]},
    {prompt:'Скажи: «У меня есть брат и сестра».',answer:'I have a brother and a sister.',accept:['I have a brother and a sister.','I have got a brother and a sister.',"I've got a brother and a sister."]},
    {prompt:'Опиши квартиру: «В моей квартире есть кухня и гостиная».',answer:'There is a kitchen and a living room in my flat.',accept:['There is a kitchen and a living room in my flat.','My flat has a kitchen and a living room.','There is a kitchen and a living room in my apartment.']},
    {prompt:'Скажи: «Я просыпаюсь в семь и завтракаю в восемь».',answer:'I wake up at seven and have breakfast at eight.',accept:['I wake up at seven and have breakfast at eight.','I get up at seven and have breakfast at eight.']},
    {prompt:'Закажи напиток: «Я бы хотел чашку чая, пожалуйста».',answer:"I'd like a cup of tea, please.",accept:["I'd like a cup of tea, please.",'I would like a cup of tea, please.']},
    {prompt:'Объясни дорогу: «Идите прямо и поверните налево».',answer:'Go straight and turn left.',accept:['Go straight and turn left.','Go straight ahead and turn left.']},
    {prompt:'Скажи: «Я работаю в офисе и изучаю английский».',answer:'I work in an office and study English.',accept:['I work in an office and study English.','I work in an office and I study English.']},
    {prompt:'Расскажи о свободном времени: «Я читаю и катаюсь на велосипеде».',answer:'I read and ride my bike in my free time.',accept:['I read and ride my bike in my free time.','In my free time, I read and ride my bike.','I read and cycle in my free time.']},
    {prompt:'Опиши погоду и одежду: «Сегодня холодно и идёт дождь. На мне пальто».',answer:"It's cold and raining today. I'm wearing a coat.",accept:["It's cold and raining today. I'm wearing a coat.",'It is cold and raining today. I am wearing a coat.']},
    {prompt:'Скажи: «У меня болит голова. Мне следует отдохнуть».',answer:"I've got a headache. I should rest.",accept:["I've got a headache. I should rest.",'I have a headache. I should rest.']},
    {prompt:'Расскажи о вчерашнем дне: «Вчера я встретил друга и посмотрел фильм».',answer:'Yesterday, I met a friend and watched a film.',accept:['Yesterday, I met a friend and watched a film.','Yesterday I met a friend and watched a movie.']},
    {prompt:'Расскажи о планах: «На следующей неделе я собираюсь поехать в Лондон».',answer:"I'm going to travel to London next week.",accept:["I'm going to travel to London next week.",'I am going to travel to London next week.','Next week, I am going to travel to London.']}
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
    const speaking=englishSpeaking[index];
    if(speaking)unit.exercises.push({
      type:'speaking',id:'en_a1_u'+(index+1)+'_speak_1',
      prompt:speaking.prompt,answer:speaking.answer,accept:speaking.accept,
      explanation:'Сравни свой ответ с примером. Допустимые варианты учитывают естественные формы и сокращения.',
      hint:'Сначала произнеси короткую фразу целиком, не торопясь.',
      hint2:'Следи за порядком слов и формой глагола в каждом предложении.'
    });

  });

  // English A2: a second, more independent level with narrative and practical communication.
  const a2Units = [
    {title:'Прошедшие события',englishTitle:'Past simple: telling what happened',grammar:'Past Simple: правильные и неправильные глаголы, did/didn’t.',theory:'Past Simple описывает завершённое действие в прошлом. У правильных глаголов добавляется -ed: work → worked. Неправильные формы нужно запоминать: go → went, see → saw, have → had. В вопросах и отрицаниях используется did/didn’t, а основной глагол возвращается в начальную форму.',vocab:['yesterday — вчера','last night — прошлой ночью','last weekend — в прошлые выходные','visited — посетил','bought — купил','went — пошёл/поехал','saw — увидел','had — имел/поел','met — встретил','spent — провёл (время/деньги)'],dialogue:'A: What did you do last weekend? — Что ты делал в прошлые выходные?\nB: I went to the city centre and met my friend. — Я ездил в центр и встретил друга.\nA: Did you have a good time? — Хорошо провёл время?\nB: Yes, we had lunch and watched a film. — Да, мы пообедали и посмотрели фильм.',reading:'Last Saturday, Emma went to the city centre. She bought a book, met her friend and had lunch in a small café. They talked for two hours and went home by bus.',exercises:[
      choice('Yesterday, I ___ to the cinema.','went',['go','went','gone','going'],'Go имеет неправильную форму прошедшего времени went.','В предложении есть указание на прошлое yesterday.','Для завершённого действия в прошлом нужна вторая форма глагола go.'),
      choice('She ___ a new phone last week.','bought',['buy','buys','bought','buying'],'Buy → bought.','Найди неправильный глагол buy.','Вторая форма buy начинается на b и заканчивается на -ought.'),
      fill('We ___ our friends yesterday. (встретили)','met','Meet → met.','Нужно прошедшее время от meet.','У meet короткая неправильная форма из трёх букв.'),
      translate('Переведи: Я посмотрел фильм вчера.','I watched a film yesterday.',['I watched a film yesterday.'],'Watch — правильный глагол: watched.','Найди подлежащее, затем глагол в Past Simple.','Для правильного глагола добавь -ed и поставь yesterday в конец.'),
      order('Составь предложение: Она купила новую сумку.','She bought a new bag.',['She','bought','a','new','bag'],'В утвердительном Past Simple вспомогательный did не нужен.','Начни с She, затем используй прошедшую форму buy.','Поставь bought сразу после подлежащего.'),
      speak('Скажи: «Вчера я ходил в парк».','Yesterday I went to the park.',['Yesterday I went to the park.','I went to the park yesterday.'],'Go в Past Simple — went.','Используй указание времени yesterday и глагол движения.','Не используй did в утвердительном предложении.')
    ]},
    {title:'Вопросы и истории в прошлом',englishTitle:'Past simple: questions and stories',grammar:'Did/didn’t, вопросительный порядок, связки first/then/after that.',theory:'В вопросе Did ставится перед подлежащим: Did you see it? В отрицании — didn’t + начальная форма: I didn’t go. Чтобы рассказать историю последовательно, используйте first, then, after that и finally.',vocab:['did — вспомогательный глагол прошедшего времени','didn’t — не делал','first — сначала','then — затем','after that — после этого','finally — наконец','because — потому что','when — когда','story — история','remember — помнить'],dialogue:'A: Did you call Alex yesterday? — Ты звонил Алексу вчера?\nB: No, I didn’t. I sent him a message. — Нет. Я отправил ему сообщение.\nA: Why didn’t you call? — Почему ты не позвонил?\nB: Because I was at work. — Потому что я был на работе.',reading:'First, Mark got up late. Then he missed the bus. After that, he called a taxi. Finally, he arrived at work, but he was twenty minutes late.',exercises:[
      choice('___ you see the new film?','Did',['Do','Does','Did','Are'],'Вопрос о завершённом прошлом начинается с Did.','Проверь, к какому времени относится вопрос.','Для Past Simple используй did, а не do/does.'),
      choice('I didn’t ___ breakfast.','have',['had','has','have','having'],'После didn’t используется начальная форма.','Вспомогательный did уже показывает прошедшее время.','Не ставь вторую форму после didn’t.'),
      fill('Why ___ she leave early?','did','Вопрос в Past Simple строится с did.','Вспомни вспомогательный глагол прошедшего времени.','Поставь did перед подлежащим she.'),
      translate('Переведи: Я не видел его вчера.','I didn’t see him yesterday.',['I didn’t see him yesterday.','I did not see him yesterday.'],'Отрицание: didn’t + начальная форма see.','Сначала поставь I didn’t.','После didn’t используй see, а не saw.'),
      order('Составь вопрос: Ты работал вчера?','Did you work yesterday?',['Did','you','work','yesterday'],'Общий вопрос в Past Simple начинается с Did.','Поставь Did на первое место.','После подлежащего используй начальную форму work.'),
      speak('Скажи: «Сначала я позавтракал, затем пошёл на работу».','First I had breakfast, then I went to work.',['First I had breakfast then I went to work.','First, I had breakfast, then I went to work.'],'Свяжи два события словами first и then.','Используй две формы прошедшего времени.','Have → had, go → went.')
    ]},
    {title:'Планы и намерения',englishTitle:'Future plans: going to',grammar:'Be going to для планов и намерений, вопросы и отрицания.',theory:'Be going to используется для заранее намеченных планов: I’m going to travel. Форма be меняется: I am, you/we/they are, he/she is. После going to ставится начальная форма глагола.',vocab:['plan — план','be going to — собираться','tomorrow — завтра','next weekend — в следующие выходные','travel — путешествовать','book a ticket — забронировать билет','visit — посетить','meet — встретить','decide — решать','soon — скоро'],dialogue:'A: What are you going to do this weekend? — Что ты собираешься делать в эти выходные?\nB: I’m going to visit my grandparents. — Я собираюсь навестить бабушку и дедушку.\nA: Are you going to travel by train? — Ты собираешься ехать на поезде?\nB: No, we’re going to drive. — Нет, мы поедем на машине.',reading:'Lena is going to visit Spain next month. She is going to fly to Madrid and stay there for five days. She has already booked a hotel.',exercises:[
      choice('She ___ going to study tonight.','is',['am','is','are','be'],'She сочетается с is.','Определи подлежащее.','Для третьего лица единственного числа нужна форма is.'),
      choice('We are going to ___ a new language.','learn',['learn','learning','learned','learns'],'После going to используется инфинитив без to.','Посмотри на конструкцию после going to.','Не добавляй -ing или -ed к основному глаголу.'),
      fill('I ___ going to visit my friend tomorrow.','am','I am going to — я собираюсь.','Подлежащее I.','Вспомни единственную форму be для I.'),
      translate('Переведи: Мы собираемся путешествовать летом.','We are going to travel in summer.',['We are going to travel in summer.'],'We are going to + начальная форма travel.','Начни с We are going to.','После конструкции поставь travel без окончания.'),
      order('Составь вопрос: Ты собираешься готовить ужин?','Are you going to cook dinner?',['Are','you','going','to','cook','dinner'],'Вопрос начинается с формы be.','Перенеси are перед you.','Сохрани конструкцию going to + cook.'),
      speak('Скажи: «Завтра я собираюсь встретиться с друзьями».','I’m going to meet my friends tomorrow.',['I’m going to meet my friends tomorrow.','I am going to meet my friends tomorrow.'],'Meet — встречаться/встречать.','Используй I’m going to и действие meet.','После going to поставь начальную форму meet.')
    ]},
    {title:'Что происходит сейчас',englishTitle:'Present continuous vs present simple',grammar:'Present Continuous и Present Simple: сейчас и регулярно.',theory:'Present Simple описывает привычки и факты: I work every day. Present Continuous описывает действие прямо сейчас: I am working now. Формула Continuous: am/is/are + глагол-ing. Маркеры now/right now часто указывают на действие в момент речи.',vocab:['now — сейчас','right now — прямо сейчас','usually — обычно','often — часто','at the moment — в данный момент','wear — носить (одежду)','wait — ждать','talk — разговаривать','happen — происходить','every day — каждый день'],dialogue:'A: What are you doing now? — Что ты сейчас делаешь?\nB: I’m waiting for a bus. — Я жду автобус.\nA: Do you usually take this bus? — Ты обычно ездишь на этом автобусе?\nB: Yes, I take it every day. — Да, я езжу на нём каждый день.',reading:'It is Saturday. Kate is sitting in a café and reading a book. She usually studies at home, but today she is meeting a friend.',exercises:[
      choice('Look! The children ___ football.','are playing',['play','plays','are playing','is playing'],'The children — множественное число; действие происходит сейчас.','Обрати внимание на Look! — действие видно в данный момент.','Используй are + глагол с -ing.'),
      choice('He usually ___ coffee in the morning.','drinks',['is drinking','drink','drinks','drinking'],'Usually указывает на привычку.','Это регулярное действие, а не происходящее прямо сейчас.','Для he в Present Simple добавь -s.'),
      fill('I am ___ for my friend now. (ждать)','waiting','Wait + ing = waiting.','Сейчас используется Present Continuous.','После am нужна форма глагола с -ing.'),
      translate('Переведи: Сейчас я готовлю ужин.','I am cooking dinner now.',['I am cooking dinner now.','I’m cooking dinner now.'],'Сейчас — маркер Present Continuous.','Используй am + действие с -ing.','Cook превращается в cooking.'),
      order('Составь предложение: Она сейчас разговаривает по телефону.','She is talking on the phone now.',['She','is','talking','on','the','phone','now'],'Формула: подлежащее + is + глагол-ing.','Начни с She is.','Поставь talking после is.'),
      speak('Скажи: «Я обычно хожу пешком, но сегодня еду на автобусе».','I usually walk, but today I’m taking the bus.',['I usually walk but today I’m taking the bus.','I usually walk, but today I am taking the bus.'],'Сравни привычку usually и действие today.','Для привычки используй Present Simple, для сегодняшнего действия — Continuous.','Walk — без be; taking — после am.')
    ]},
    {title:'Сравнения и описания',englishTitle:'Comparatives and superlatives',grammar:'Сравнильная и превосходная степени прилагательных, than/the.',theory:'Короткие прилагательные обычно получают -er/-est: small, smaller, the smallest. Длинные — more/the most: more interesting, the most interesting. В сравнении используйте than: My city is bigger than this town.',vocab:['bigger — больше','smaller — меньше','better — лучше','worse — хуже','more expensive — дороже','the best — самый лучший','the most popular — самый популярный','than — чем','as…as — такой же…как','comfortable — удобный'],dialogue:'A: Is the train faster than the bus? — Поезд быстрее автобуса?\nB: Yes, but it’s more expensive. — Да, но он дороже.\nA: What is the cheapest way to travel? — Какой самый дешёвый способ путешествовать?\nB: The bus is usually the cheapest. — Автобус обычно самый дешёвый.',reading:'The new flat is bigger than our old one. It is also more comfortable. The kitchen is the brightest room, but the balcony has the best view.',exercises:[
      choice('My new phone is ___ than my old phone.','better',['good','best','better','more good'],'Good имеет неправильную сравнительную форму better.','В предложении есть than — требуется сравнительная степень.','Запомни неправильную пару good → better.'),
      choice('This is the ___ restaurant in town.','best',['better','good','best','most good'],'Превосходная степень good — the best.','Сравнивается ресторан со всеми в городе.','Для превосходной степени good используй особую форму.'),
      fill('A train is usually ___ than a bus. (быстрее)','faster','Fast + er = faster.','Есть than, значит нужна сравнительная степень.','К короткому прилагательному fast добавь -er.'),
      translate('Переведи: Этот отель дороже, чем тот.','This hotel is more expensive than that one.',['This hotel is more expensive than that one.'],'Для длинного прилагательного используйте more.','Найди длинное прилагательное «дорогой».','Построй конструкцию more + adjective + than.'),
      order('Составь предложение: Это самый интересный фильм.','This is the most interesting film.',['This','is','the','most','interesting','film'],'Для длинного прилагательного используется the most.','Начни с This is.','Поставь the most перед interesting.'),
      speak('Скажи: «Мой город меньше, чем Москва».','My city is smaller than Moscow.',['My city is smaller than Moscow.'],'Small образует сравнительную степень с -er.','Используй than для сравнения двух городов.','Small → smaller.')
    ]},
    {title:'Еда, количество и покупки',englishTitle:'Countable and uncountable nouns',grammar:'Исчисляемые/неисчисляемые существительные, some/any, much/many, a lot of.',theory:'Many используется с исчисляемыми существительными во множественном числе: many apples. Much — с неисчисляемыми: much water. Some чаще встречается в утверждениях, any — в вопросах и отрицаниях. A lot of подходит для обоих типов.',vocab:['some — немного/несколько','any — сколько-нибудь','much — много (неисчисляемое)','many — много (исчисляемое)','a lot of — много','a few — несколько','a little — немного','enough — достаточно','bottle — бутылка','piece — кусок/штука'],dialogue:'A: Do we have any milk? — У нас есть молоко?\nB: Yes, we have a little milk. — Да, у нас немного молока.\nA: How many apples do we need? — Сколько яблок нам нужно?\nB: We need a few apples. — Нам нужно несколько яблок.',reading:'For the picnic, we bought some bread, a lot of fruit and a few bottles of water. We didn’t buy much cheese because we already had enough.',exercises:[
      choice('How ___ apples do you need?','many',['much','many','some','any'],'Apples — исчисляемое множественное число.','Можно посчитать отдельные яблоки.','С исчисляемыми существительными используй many.'),
      choice('There isn’t ___ water in the bottle.','much',['many','much','a few','several'],'Water — неисчисляемое существительное.','Вода не считается поштучно.','С неисчисляемыми существительными используй much.'),
      fill('Would you like ___ tea?','some','В предложении-предложении/просьбе часто используется some.','Это вежливое предложение, а не обычный вопрос о наличии.','Вежливо предложить напиток можно через some.'),
      translate('Переведи: У нас есть несколько яблок.','We have a few apples.',['We have a few apples.'],'A few используется с исчисляемыми существительными.','Apples можно посчитать.','Поставь a few перед существительным во множественном числе.'),
      order('Составь вопрос: У тебя есть немного молока?','Do you have any milk?',['Do','you','have','any','milk'],'В вопросе о наличии обычно используется any.','Начни с Do you have.','Поставь any перед неисчисляемым milk.'),
      speak('Скажи: «Мне нужно немного воды и несколько яблок».','I need a little water and a few apples.',['I need a little water and a few apples.'],'Water неисчисляемое, apples исчисляемое.','Используй a little для воды и a few для яблок.','Раздели фразу на две части по типу существительного.')
    ]},
    {title:'Советы, обязанности и возможности',englishTitle:'Modal verbs: should, must, have to, could',grammar:'Модальные глаголы и have to: советы, правила, необходимость.',theory:'Should даёт совет: You should rest. Must выражает сильную необходимость или правило. Have to говорит о внешней обязанности: I have to work. Could — вежливая просьба или прошлая возможность. После модального глагола ставится начальная форма без to.',vocab:['should — следует/стоит','shouldn’t — не следует','must — должен','mustn’t — нельзя','have to — быть вынужденным','don’t have to — не обязательно','could — мог бы','rule — правило','advice — совет','necessary — необходимый'],dialogue:'A: I have a bad headache. — У меня сильно болит голова.\nB: You should drink some water and rest. — Тебе стоит выпить воды и отдохнуть.\nA: Do I have to see a doctor? — Мне обязательно нужно к врачу?\nB: If it gets worse, you should. — Если станет хуже, стоит.',reading:'At the library, you must be quiet. You mustn’t use your phone in the reading room. You don’t have to buy a ticket, but you should bring your library card.',exercises:[
      choice('You ___ see a doctor if you feel worse.','should',['should','shouldn’t','mustn’t','don’t'],'Should is used for advice.','Это рекомендация, а не запрет.','Выбери модальный глагол для совета.'),
      choice('You ___ smoke here. It is forbidden.','mustn’t',['must','have to','mustn’t','could'],'Mustn’t expresses prohibition.','В предложении сказано, что действие запрещено.','Для запрета используй mustn’t.'),
      fill('I ___ wear a uniform at work. It is a rule.','have to','Have to expresses an external obligation.','Это требование на работе.','Для обязанности по правилу используй have to.'),
      translate('Переведи: Тебе не следует опаздывать.','You shouldn’t be late.',['You shouldn’t be late.','You should not be late.'],'Shouldn’t даёт отрицательный совет.','Начни с You shouldn’t.','После модального глагола используй be, а не are.'),
      order('Составь просьбу: Не могли бы вы мне помочь?','Could you help me?',['Could','you','help','me'],'Could делает просьбу вежливой.','Поставь Could в начало вопроса.','После you используй начальную форму help.'),
      speak('Скажи: «Мне нужно закончить работу сегодня».','I have to finish work today.',['I have to finish work today.'],'Have to выражает необходимость.','Используй конструкцию I have to.','После to поставь начальную форму finish.')
    ]},
    {title:'Опыт и путешествия',englishTitle:'Present perfect: experiences and travel',grammar:'Present Perfect: have/has + past participle, ever/never, сравнение с Past Simple.',theory:'Present Perfect связывает прошлый опыт с настоящим: I have visited Italy. Формула: have/has + третья форма глагола. Ever используется в вопросах об опыте, never — чтобы сказать «никогда». Если указано точное завершённое время (yesterday, last year), используйте Past Simple.',vocab:['have been — побывал','have visited — посетил','ever — когда-либо','never — никогда','already — уже','yet — ещё/уже (в вопросах)','experience — опыт','abroad — за границей','passport — паспорт','journey — путешествие'],dialogue:'A: Have you ever been to Italy? — Ты когда-нибудь был в Италии?\nB: Yes, I have. I went there last year. — Да. Я ездил туда в прошлом году.\nA: What did you see? — Что ты видел?\nB: I visited Rome and tried local food. — Я посетил Рим и попробовал местную еду.',reading:'Mia has travelled to three countries. She has never visited Asia, but she has always wanted to go to Japan. Last summer, she went to Spain and stayed there for a week.',exercises:[
      choice('I have ___ visited London.','never',['ever','never','yet','last'],'Never означает «никогда».','Предложение сообщает об отсутствии такого опыта.','Поставь наречие со значением «ни разу».'),
      choice('Have you ever ___ sushi?','tried',['try','tried','trying','tries'],'После have нужен past participle.','Это вопрос об опыте к настоящему моменту.','Используй третью форму try.'),
      fill('She has ___ to France twice. (бывала)','been','Be → been в Present Perfect.','После has нужна третья форма глагола be.','Вспомни формы be: was/were — been.'),
      translate('Переведи: Ты когда-нибудь был в Испании?','Have you ever been to Spain?',['Have you ever been to Spain?'],'Ever используется в вопросе об опыте.','Начни с Have you ever.','После ever поставь been to и страну.'),
      order('Составь предложение: Я никогда не летал на самолёте.','I have never flown by plane.',['I','have','never','flown','by','plane'],'Never ставится после have и перед третьей формой.','Начни с I have.','Fly → flown; затем добавь by plane.'),
      speak('Скажи: «Я уже посетил три страны».','I have already visited three countries.',['I have already visited three countries.'],'Already подчёркивает, что действие уже выполнено.','Используй have already + третью форму.','Visit — правильный глагол, третья форма visited.')
    ]}
  ];
  catalog.en.A2 = a2Units.map((unit,unitIndex) => {
    const pairs=unit.vocab.map(parseVocab).filter(Boolean);
    const listening=pairs.slice(0,2).map((pair,index)=>({
      type:'listening',prompt:'Прослушай фразу и выбери её значение.',audioText:pair.term,
      options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
      answer:pair.translation,explanation:pair.term+' — '+pair.translation,
      hint:'Улови ключевое слово и соотнеси его с темой раздела.',
      hint2:'Слушай всю фразу целиком, затем выбери перевод, который соответствует смыслу.'
    }));
    return {...unit,id:'en_a2_unit_'+(unitIndex+1),level:'A2',unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:'en_a2_u'+(unitIndex+1)+'_e'+(index+1)}))};
  });

  const b1Units = [
    {title:'Рассказывать истории и события',englishTitle:'Narratives and past events',grammar:'Past Continuous vs Past Simple; when/while; последовательность событий.',theory:'Past Continuous описывает процесс в определённый момент прошлого: I was walking home. Past Simple — короткое завершённое событие, которое часто прерывает процесс: I was walking when it started to rain. While обычно вводит длительное действие, when — событие.',vocab:['while — пока, в то время как','when — когда','suddenly — внезапно','as soon as — как только','meanwhile — тем временем','eventually — в конце концов','realise — осознавать','recognise — узнавать','occur — происходить','fortunately — к счастью'],dialogue:'A: What happened on your way home? — Что случилось по дороге домой?\nB: I was waiting for the bus when I heard a strange noise. — Я ждал автобус, когда услышал странный звук.\nA: What did you do? — Что ты сделал?\nB: I turned around, but nobody was there. — Я обернулся, но никого не было.',reading:'I was cycling home when the weather suddenly changed. While I was looking for shelter, I noticed a small café. I went inside and waited until the rain stopped. Fortunately, I met an old friend there.',exercises:[
      choice('I ___ dinner when the phone rang.','was cooking',['cooked','was cooking','am cooking','have cooked'],'Длительное действие было прервано коротким событием.','Phone rang — короткое событие, которое произошло во время процесса.','Используй was/were + ing для фонового действия.'),
      choice('While we ___, the lights went out.','were studying',['studied','were studying','are studying','have studied'],'While вводит длительный процесс в прошлом.','Действие уже происходило, когда выключился свет.','We — множественное число: were + studying.'),
      fill('She was walking home when it ___ to rain. (начался)','started','Past Simple обозначает короткое событие.','Дождь начался в конкретный момент.','Используй вторую форму start.'),
      translate('Переведи: Я читал, когда она позвонила.','I was reading when she called.',['I was reading when she called.'],'Процесс reading прерывается событием called.','Раздели процесс и короткое событие.','Past Continuous + when + Past Simple.'),
      order('Составь: Пока я готовил, мой брат смотрел телевизор.','While I was cooking, my brother was watching TV.',['While','I','was','cooking','my','brother','was','watching','TV'],'Два параллельных процесса в прошлом используют Past Continuous.','Начни с While и первого процесса.','Оба действия оформляются was + глагол-ing.'),
      speak('Расскажи: «Я шёл домой, когда встретил друга».','I was walking home when I met a friend.',['I was walking home when I met a friend.'],'Длительное движение прерывается встречей.','Walking — процесс, met — короткое событие.','Используй was walking + when + met.')
    ]},
    {title:'Обязанности, правила и советы',englishTitle:'Obligations, permission and advice',grammar:'Must, have to, should, may, might, be allowed to; оттенки значения.',theory:'Must выражает сильную необходимость со стороны говорящего; have to — внешнее правило или обстоятельство. Mustn’t означает запрет, don’t have to — отсутствие необходимости. May/might выражают вероятность, а be allowed to — разрешение.',vocab:['obligation — обязанность','permission — разрешение','prohibited — запрещённый','compulsory — обязательный','optional — необязательный','reliable — надёжный','strict — строгий','regulation — правило/положение','recommend — рекомендовать','likely — вероятный'],dialogue:'A: Do we have to wear formal clothes? — Мы обязаны быть в официальной одежде?\nB: Yes, it’s a company rule. — Да, это правило компании.\nA: Are we allowed to leave early? — Нам разрешено уйти пораньше?\nB: You may, but you should tell your manager. — Можно, но стоит предупредить руководителя.',reading:'Visitors must show identification at reception. They are not allowed to enter restricted areas. You do not have to print your ticket because a digital copy is accepted. Staff should report any problem immediately.',exercises:[
      choice('You ___ bring your passport; it is a legal requirement.','have to',['should','might','have to','could'],'Внешнее обязательное требование — have to.','Это требование закона, а не личный совет.','Выбери конструкцию внешней обязанности.'),
      choice('You ___ park here. It is forbidden.','mustn’t',['don’t have to','mustn’t','might not','shouldn’t'],'Mustn’t выражает запрет.','Здесь прямо сказано forbidden.','Отличай запрет от отсутствия необходимости.'),
      fill('You ___ bring food. We provide lunch, so it is not necessary.','don’t have to','Don’t have to означает, что делать это необязательно.','Lunch уже предоставляют.','Нужно выразить отсутствие необходимости, не запрет.'),
      translate('Переведи: Возможно, поезд опоздает.','The train might be late.',['The train might be late.','The train may be late.'],'Might/may выражают вероятность.','Это не точный факт, а возможность.','Используй might + начальная форма be.'),
      order('Составь: Сотрудникам разрешено работать из дома.','Employees are allowed to work from home.',['Employees','are','allowed','to','work','from','home'],'Разрешение: be allowed to + verb.','Начни с Employees are allowed.','После to поставь начальную форму work.'),
      speak('Скажи: «Тебе следует сообщить им заранее».','You should let them know in advance.',['You should let them know in advance.'],'Should вводит рекомендацию.','Используй устойчивое выражение let someone know.','После should ставится начальная форма let.')
    ]},
    {title:'Опыт, результаты и изменения',englishTitle:'Present perfect and present perfect continuous',grammar:'Present Perfect Simple vs Continuous; for/since; already/yet/still.',theory:'Present Perfect Simple подчёркивает результат или количество: I have written three emails. Present Perfect Continuous подчёркивает длительность процесса: I have been writing for an hour. For указывает период, since — начальную точку.',vocab:['for — в течение','since — с (момента)','recently — недавно','lately — в последнее время','so far — пока что','already — уже','yet — ещё/уже','ongoing — продолжающийся','achievement — достижение','improvement — улучшение'],dialogue:'A: How long have you been learning English? — Как долго ты учишь английский?\nB: I’ve been studying for six months. — Я занимаюсь уже шесть месяцев.\nA: Have you noticed any progress? — Ты заметил прогресс?\nB: Yes, I’ve learned a lot of useful expressions. — Да, я выучил много полезных выражений.',reading:'Our team has been working on the project since January. We have already completed the research and designed the first version. We have been testing it for two weeks, and so far the results have been encouraging.',exercises:[
      choice('I ___ this book for three days and still haven’t finished it.','have been reading',['read','have read','have been reading','am read'],'Акцент на продолжающемся процессе и длительности.','For three days и still haven’t finished указывают на процесс.','Используй have been + ing.'),
      choice('She ___ five reports so far.','has written',['has been writing','has written','wrote','is writing'],'Подчёркнуто количество готовых результатов.','Five reports — измеримый завершённый результат.','Используй Present Perfect Simple.'),
      fill('We have lived here ___ 2021.','since','Since ставится перед точкой начала.','2021 — момент начала, не длительность.','For + период; since + дата/момент.'),
      translate('Переведи: Я работаю здесь уже два года.','I have been working here for two years.',['I have been working here for two years.','I have worked here for two years.'],'Обе формы возможны; continuous подчёркивает длительность.','Используй for two years.','Для акцента на продолжающемся процессе: have been working.'),
      order('Составь: Она ещё не закончила отчёт.','She hasn’t finished the report yet.',['She','hasn’t','finished','the','report','yet'],'Yet часто стоит в конце отрицания Present Perfect.','Начни с She hasn’t.','После hasn’t используй третью форму finished.'),
      speak('Скажи: «Мы изучаем этот вопрос с понедельника».','We have been studying this issue since Monday.',['We have been studying this issue since Monday.'],'Since Monday обозначает начало периода.','Подлежащее we, затем have been + studying.','Не путай since Monday с for Monday.')
    ]},
    {title:'Условные ситуации и последствия',englishTitle:'Zero, first and second conditionals',grammar:'Zero/First/Second Conditional; unless; вероятные и гипотетические ситуации.',theory:'Zero Conditional описывает общие закономерности: If you heat ice, it melts. First Conditional — реальное будущее условие: If it rains, we’ll stay home. Second Conditional — воображаемая или маловероятная ситуация: If I had more time, I would travel. После if в условной части обычно не ставится will.',vocab:['condition — условие','consequence — последствие','unless — если не','otherwise — иначе','provided that — при условии что','suppose — предположим','likely — вероятный','unlikely — маловероятный','affect — влиять','outcome — результат'],dialogue:'A: What will you do if you miss the train? — Что ты сделаешь, если опоздаешь на поезд?\nB: I’ll take the next one unless it’s fully booked. — Я сяду на следующий, если только он не будет полностью забронирован.\nA: And if you had a car? — А если бы у тебя была машина?\nB: I would drive instead. — Тогда я бы поехал на машине.',reading:'If you leave earlier, you will avoid the traffic. If you had a more flexible schedule, you could travel during the week. Unless we plan ahead, we may have to pay more for tickets.',exercises:[
      choice('If you heat water to 100°C, it ___.','boils',['will boil','boils','would boil','boiling'],'Общая научная закономерность — Zero Conditional.','Это всегда верно, а не отдельный план на будущее.','В обеих частях Zero Conditional используется Present Simple.'),
      choice('If I see Anna, I ___ her your message.','will give',['give','would give','will give','gave'],'Реальное будущее условие — First Conditional.','Ситуация возможна в будущем.','В главной части используй will + verb.'),
      fill('If I ___ more free time, I would learn Japanese. (have)','had','Second Conditional использует Past Simple в if-части.','Это гипотетическая ситуация сейчас.','После if поставь прошедшую форму have.'),
      translate('Переведи: Если ты не поторопишься, ты опоздаешь.','Unless you hurry, you will be late.',['Unless you hurry, you will be late.','If you don’t hurry, you will be late.'],'Unless означает if not.','Начни с Unless или If you don’t.','В условной части используй Present Simple.'),
      order('Составь: Если бы я знал ответ, я бы сказал тебе.','If I knew the answer, I would tell you.',['If','I','knew','the','answer','I','would','tell','you'],'Second Conditional: If + Past Simple, would + verb.','Начни с If I knew.','В результате используй would tell.'),
      speak('Скажи: «Если будет хорошая погода, мы поедем за город».','If the weather is good, we will go out of town.',['If the weather is good we will go out of town.','If the weather is good, we will go out of town.'],'First Conditional для реального будущего плана.','После if используй is, не will be.','В главной части поставь will go.')
    ]},
    {title:'Мнение, согласие и дискуссия',englishTitle:'Expressing opinions and agreeing',grammar:'Маркеры мнения, согласие/несогласие, аргументы и связки.',theory:'Чтобы выразить мнение, используйте In my view, I believe, From my perspective. Аргумент вводят because, since, one reason is. Для контраста — however, although, whereas. Вежливое несогласие: I see your point, but…; I’m not entirely convinced that…',vocab:['in my view — по моему мнению','perspective — точка зрения','evidence — доказательство','whereas — тогда как','nevertheless — тем не менее','convince — убеждать','claim — утверждать','drawback — недостаток','benefit — преимущество','reasonable — разумный'],dialogue:'A: I think remote work is more productive. — Я считаю, что удалённая работа продуктивнее.\nB: I see your point, but it depends on the type of job. — Понимаю твою точку зрения, но это зависит от работы.\nA: That’s true. One major benefit is flexibility. — Верно. Одно из главных преимуществ — гибкость.\nB: Exactly. However, communication can be harder. — Именно. Однако общаться бывает сложнее.',reading:'In my view, public transport should be improved. It is usually cheaper than driving and produces less pollution. However, services must be reliable; otherwise, people will continue to depend on private cars. Local authorities should therefore invest in better connections.',exercises:[
      choice('___ my view, public transport should be cheaper.','In',['At','On','In','From'],'Устойчивая конструкция — in my view.','Это вводная фраза для собственного мнения.','Запомни сочетание In my view.'),
      choice('I understand your argument. ___, I disagree with the conclusion.','However',['Because','However','For example','Therefore'],'However вводит контраст.','Вторая часть противопоставлена первой.','Выбери связку со значением «однако».'),
      fill('One major ___ of online learning is flexibility. (преимущество)','benefit','Benefit означает преимущество/пользу.','Нужно назвать положительную сторону.','Подходит существительное benefit.'),
      translate('Переведи: Я понимаю твою точку зрения, но не согласен.','I see your point, but I disagree.',['I see your point, but I disagree.','I understand your point, but I disagree.'],'Вежливое признание позиции собеседника перед несогласием.','Начни с I see your point.','Затем добавь but I disagree.'),
      order('Составь: С одной стороны, это удобно; с другой — дорого.','On the one hand, it is convenient; on the other hand, it is expensive.',['On','the','one','hand','it','is','convenient','on','the','other','hand','it','is','expensive'],'Устойчивая парная связка on the one hand / on the other hand.','Сначала введи первую сторону.','Повтори конструкцию on the other hand для контраста.'),
      speak('Скажи: «На мой взгляд, главный недостаток — высокая цена».','In my view, the main drawback is the high cost.',['In my view the main drawback is the high cost.','In my view, the main drawback is the high cost.'],'Drawback — недостаток.','Начни с In my view.','Используй main drawback и high cost.')
    ]},
    {title:'Работа, обучение и профессиональное общение',englishTitle:'Work, study and professional communication',grammar:'Косвенные вопросы, вежливые просьбы, фразовые глаголы и деловые выражения.',theory:'В косвенном вопросе сохраняется прямой порядок слов: Could you tell me where the station is? Вежливые просьбы: Would you mind + -ing? / Could you possibly…? Фразовые глаголы часто имеют переносное значение: find out, carry out, deal with.',vocab:['deadline — крайний срок','appointment — встреча/запись','available — доступный/свободный','reschedule — перенести','find out — выяснить','carry out — выполнять','deal with — иметь дело','look into — изучить вопрос','attend — посещать','feedback — обратная связь'],dialogue:'A: Could you tell me when the meeting starts? — Не могли бы вы сказать, когда начинается встреча?\nB: It starts at half past ten. — Она начинается в половине одиннадцатого.\nA: Would you mind sending me the agenda? — Не могли бы вы отправить мне повестку?\nB: Not at all. I’ll send it shortly. — Конечно. Скоро отправлю.',reading:'The project team has a tight deadline. Before Friday, they need to carry out the final tests and look into two technical issues. The manager has asked everyone to attend a short meeting and provide feedback.',exercises:[
      choice('Could you tell me where the nearest bank ___?','is',['is','does it','the bank','be'],'В косвенном вопросе прямой порядок слов.','После where не нужен порядок обычного вопроса.','Подлежащее nearest bank идёт перед is.'),
      choice('Would you mind ___ the window?','opening',['open','to open','opening','opened'],'После Would you mind используется -ing.','Это вежливая просьба.','Поставь глагол с окончанием -ing.'),
      fill('We need to ___ the problem before Friday. (изучить)','look into','Look into означает изучить/расследовать вопрос.','Нужно внимательно разобраться в проблеме.','Подходит фразовый глагол look into.'),
      translate('Переведи: Не могли бы вы перенести встречу?','Could you reschedule the meeting?',['Could you reschedule the meeting?','Could you possibly reschedule the meeting?'],'Вежливая просьба начинается с Could you.','Используй глагол reschedule.','Поставь объект the meeting после глагола.'),
      order('Составь: Можете сказать, когда поезд прибывает?','Could you tell me when the train arrives?',['Could','you','tell','me','when','the','train','arrives'],'В косвенном вопросе — the train arrives, не does the train arrive.','Начни с Could you tell me.','В придаточной части используй прямой порядок слов.'),
      speak('Скажи: «Я свяжусь с вами до конца дня».','I’ll get back to you by the end of the day.',['I’ll get back to you by the end of the day.','I will get back to you by the end of the day.'],'Get back to someone — вернуться с ответом/связаться.','Используй устойчивое выражение get back to you.','Заверши сроком by the end of the day.')
    ]}
  ];
  const b2Units = [
    {title:'Сложные времена и временные оттенки',englishTitle:'Advanced tense contrasts',grammar:'Past Perfect, Past Perfect Continuous, narrative tenses and time clauses.',theory:'Past Perfect показывает действие, завершившееся до другого прошлого события: The train had left before we arrived. Past Perfect Continuous подчёркивает длительность до прошлого момента: She had been working for hours. В повествовании сочетайте Past Simple, Past Continuous и Past Perfect, чтобы ясно выстроить последовательность.',vocab:['by the time — к тому времени как','previously — ранее','eventually — в конечном счёте','hardly — едва','no sooner — едва только','duration — длительность','sequence — последовательность','prior to — до','interrupt — прерывать','recollect — вспоминать'],dialogue:'A: Why did you miss the presentation? — Почему ты пропустил презентацию?\nB: By the time I arrived, it had already started. — К тому времени, как я приехал, она уже началась.\nA: Had you been waiting for a taxi long? — Ты долго ждал такси?\nB: Yes, the road had been blocked for nearly an hour. — Да, дорога была перекрыта почти час.',reading:'When the rescue team finally reached the village, the storm had destroyed several roads. Residents had been waiting for assistance since dawn. Although emergency services had received the first call hours earlier, difficult weather had delayed their arrival.',exercises:[
      choice('By the time we got to the station, the train ___.','had left',['left','has left','had left','was leaving'],'Уход поезда произошёл раньше нашего прибытия.','Два события в прошлом: одно случилось раньше другого.','Для более раннего события используй Past Perfect.'),
      choice('He was exhausted because he ___ all night.','had been working',['worked','had worked','had been working','has been working'],'Причина усталости — длительный процесс до прошлого момента.','Подчёркнута продолжительность работы.','Используй had been + ing.'),
      fill('She ___ never ___ such a difficult decision before. (make)','had made','Past Perfect: had + past participle.','Слово before связывает опыт с прошлым моментом.','Вставь had и третью форму make.'),
      translate('Переведи: Когда мы приехали, фильм уже закончился.','When we arrived, the film had already ended.',['When we arrived, the film had already ended.'],'Завершение фильма предшествовало нашему приезду.','Раздели более раннее и более позднее событие.','Фильм had already ended; мы arrived.'),
      order('Составь: Она ждала час, прежде чем автобус приехал.','She had been waiting for an hour before the bus arrived.',['She','had','been','waiting','for','an','hour','before','the','bus','arrived'],'Длительность до другого прошлого события — Past Perfect Continuous.','Начни с She had been waiting.','После before поставь Past Simple arrived.'),
      speak('Скажи: «Я понял, что оставил ключи дома».','I realised that I had left my keys at home.',['I realised that I had left my keys at home.','I realized that I had left my keys at home.'],'Оставить ключи произошло раньше осознания.','После realised опиши более раннее действие.','Используй had left.')
    ]},
    {title:'Все типы условных предложений',englishTitle:'Mixed conditionals and advanced conditionals',grammar:'Third Conditional, mixed conditionals, inversion, provided that, even if.',theory:'Third Conditional описывает нереальное прошлое: If I had known, I would have helped. Mixed Conditional связывает прошлое условие с настоящим результатом: If I had studied medicine, I would be a doctor now. В формальном стиле возможна инверсия без if: Had I known… Условия также вводятся provided that, as long as, even if.',vocab:['regret — сожалеть','otherwise — иначе','provided that — при условии что','as long as — пока/при условии','even if — даже если','supposing — предположим','consequence — последствие','hypothetical — гипотетический','outcome — исход','blame — обвинять'],dialogue:'A: Would you have accepted the offer? — Ты бы принял предложение?\nB: If they had offered a remote position, I would have considered it. — Если бы они предложили удалённую работу, я бы подумал.\nA: And would you move abroad now? — А сейчас ты бы переехал за границу?\nB: If I had saved more money, I might be living there already. — Если бы я накопил больше денег, возможно, я бы уже там жил.',reading:'If the company had invested in training, staff turnover might be lower now. Some employees would have stayed if they had seen opportunities for development. Had management listened earlier, the situation could have been different.',exercises:[
      choice('If I had known about the delay, I ___ earlier.','would have left',['would leave','will leave','would have left','had left'],'Нереальное условие в прошлом — Third Conditional.','Речь о том, что уже нельзя изменить.','Формула результата: would have + третья форма.'),
      choice('If she had taken the job, she ___ in London now.','would be living',['would live','would have lived','would be living','will live'],'Прошлое условие имеет результат в настоящем.','Маркер now указывает на смешанное условное.','Используй would + be + ing для нынешнего результата.'),
      fill('Had I ___ earlier, I would have caught the train. (leave)','left','Инверсия Had I left заменяет If I had left.','После Had I нужна третья форма глагола.','Leave → left → left.'),
      translate('Переведи: Если бы ты предупредил меня, я бы помог.','If you had warned me, I would have helped.',['If you had warned me, I would have helped.'],'Оба события относятся к нереальному прошлому.','Условная часть начинается с If you had.','Результат: would have + helped.'),
      order('Составь: Даже если будет дождь, мы всё равно пойдём.','Even if it rains, we will still go.',['Even','if','it','rains','we','will','still','go'],'Even if вводит условие, которое не изменит решение.','Начни с Even if.','В условной части будущего используй Present Simple rains.'),
      speak('Скажи: «Если бы я был на твоём месте, я бы не согласился».','If I were you, I wouldn’t agree.',['If I were you, I wouldn’t agree.'],'Устойчивая гипотетическая конструкция If I were you.','Используй were, а не was в формальном совете.','Результат: I wouldn’t agree.')
    ]},
    {title:'Пассивный залог и каузативные конструкции',englishTitle:'Passive voice and causative structures',grammar:'Passive across tenses; have/get something done; reporting passive.',theory:'Passive Voice выдвигает на первый план объект действия: The results were published yesterday. Формула — be в нужном времени + past participle. Have something done означает заказать услугу: I had my laptop repaired. В формальном стиле: It is believed that… / He is said to…',vocab:['be carried out — проводиться','be required — требоваться','be supposed to — предполагаться/быть обязанным','have something done — заказать услугу','undergo — проходить','maintenance — обслуживание','procedure — процедура','announcement — объявление','allegedly — предположительно','widely regarded — широко считается'],dialogue:'A: Did you repair the laptop yourself? — Ты сам починил ноутбук?\nB: No, I had it repaired at a service centre. — Нет, я отдал его в ремонт в сервисный центр.\nA: Was it fixed quickly? — Его быстро починили?\nB: It was returned the next morning. — Его вернули на следующее утро.',reading:'The new bridge is expected to be completed next year. Safety checks are carried out every month, and the structure is monitored continuously. Last month, several components were replaced by a specialist team.',exercises:[
      choice('The documents ___ yesterday.','were signed',['signed','were signed','have signing','are sign'],'Past Simple Passive: were + past participle.','Документы получили действие.','Используй be в прошедшем времени и третью форму.'),
      choice('I need to ___ my phone repaired.','have',['make','have','do','let'],'Have something done — заказать выполнение услуги.','Ремонт выполнит другой человек.','Конструкция начинается с have.'),
      fill('The new policy is expected to be ___ next month. (introduce)','introduced','После be используется третья форма.','Это Passive Voice.','Introduce → introduced.'),
      translate('Переведи: Говорят, что он очень опытный специалист.','He is said to be a highly experienced specialist.',['He is said to be a highly experienced specialist.','It is said that he is a highly experienced specialist.'],'Reporting passive: He is said to…','Используй конструкцию is said.','После to поставь be и описание.'),
      order('Составь: Мне вчера починили компьютер.','I had my computer repaired yesterday.',['I','had','my','computer','repaired','yesterday'],'Have something done — услуга, выполненная для тебя.','Начни с I had my computer.','Заверши третьей формой repaired.'),
      speak('Скажи: «Все заявки проверяются вручную».','All applications are checked manually.',['All applications are checked manually.'],'Объект действия становится подлежащим.','Используй Present Simple Passive.','Are + checked + обстоятельство.')
    ]},
    {title:'Косвенная речь и точная передача слов',englishTitle:'Reported speech and reporting verbs',grammar:'Reported statements/questions, backshift, reporting verbs and infinitives.',theory:'При переходе к косвенной речи время часто сдвигается назад: “I am busy” → He said he was busy. Вопрос становится придаточным с прямым порядком слов: She asked where I lived. Reporting verbs уточняют намерение: admit, deny, suggest, warn, promise; некоторые требуют -ing, другие — to-infinitive.',vocab:['admit — признавать','deny — отрицать','insist — настаивать','suggest — предлагать','warn — предупреждать','promise — обещать','remind — напоминать','claim — утверждать','encourage — побуждать','apologise — извиняться'],dialogue:'A: What did the manager say? — Что сказал руководитель?\nB: She said that the deadline had been moved. — Она сказала, что срок перенесли.\nA: Did she explain why? — Она объяснила почему?\nB: Yes, she asked us to submit the report earlier. — Да, она попросила нас отправить отчёт раньше.',reading:'The witness told the police that he had seen a vehicle near the building. He denied knowing the driver but admitted that he had spoken to him once. Officers warned him not to discuss the investigation publicly.',exercises:[
      choice('“I can help,” she said. → She said she ___ help.','could',['can','could','will','may'],'Can обычно сдвигается в could.','Это косвенная речь о сказанном ранее.','Сделай backshift can → could.'),
      choice('He asked me where I ___.','lived',['did I live','live','lived','do I live'],'В косвенном вопросе используется прямой порядок слов.','Не сохраняй инверсию прямого вопроса.','Подлежащее ставится перед глаголом: I lived.'),
      fill('She suggested ___ a short break. (take)','taking','Suggest + gerund.','После suggest в этой конструкции используется -ing.','Take превращается в taking.'),
      translate('Переведи: Он предупредил меня не опаздывать.','He warned me not to be late.',['He warned me not to be late.'],'Warn someone not to do something.','Начни с He warned me.','Далее используй not to + verb.'),
      order('Составь: Она пообещала отправить документы.','She promised to send the documents.',['She','promised','to','send','the','documents'],'Promise + to-infinitive.','После promised поставь to.','Используй send без окончания.'),
      speak('Передай косвенно: «Я закончил проект», — сказал он.','He said that he had finished the project.',['He said that he had finished the project.','He said he had finished the project.'],'Past Simple обычно сдвигается в Past Perfect.','Начни с He said.','Используй had finished.')
    ]},
    {title:'Сложная лексика и академическая аргументация',englishTitle:'Nuance, collocations and academic argument',grammar:'Hedging, nominalisation, collocations, cohesive devices and register.',theory:'В академической и профессиональной речи важно избегать категоричности без доказательств: appears to, tends to, is likely to, may suggest. Сочетания слов лучше изучать блоками: pose a challenge, reach a conclusion, conduct research. Связки moreover, nevertheless, consequently показывают логику аргумента.',vocab:['substantial — значительный','nevertheless — тем не менее','consequently — следовательно','underlying — лежащий в основе','assumption — предположение','evidence — доказательства','draw a conclusion — сделать вывод','conduct research — проводить исследование','pose a challenge — представлять трудность','address an issue — решать проблему'],dialogue:'A: Do the findings prove that the new method works? — Результаты доказывают, что новый метод работает?\nB: They appear to support it, although further research is needed. — Похоже, они подтверждают это, хотя нужны дополнительные исследования.\nA: So we should be cautious? — Значит, нужно быть осторожными?\nB: Exactly. The evidence is promising but not conclusive. — Именно. Данные обнадёживают, но не окончательны.',reading:'The study appears to indicate a substantial improvement in performance. Nevertheless, the sample was relatively small, which limits the conclusions that can be drawn. Further research should address this limitation and examine whether the findings can be replicated.',exercises:[
      choice('The results ___ indicate a positive trend, but more data is needed.','appear to',['must','appear to','prove to','are'],'Appear to смягчает утверждение, показывая осторожную оценку.','Автор не заявляет о стопроцентной уверенности.','Выбери выражение академической осторожности.'),
      choice('The team decided to ___ research into the issue.','conduct',['make','do','conduct','performing'],'Устойчивая коллокация — conduct research.','Подумай, какой глагол сочетается с research в академическом стиле.','Используй conduct.'),
      fill('The findings are promising; ___, they are not conclusive.','nevertheless','Nevertheless вводит контраст.','Вторая часть ограничивает первую.','Подходит связка «тем не менее».'),
      translate('Переведи: Это может свидетельствовать о значительном улучшении.','This may indicate a substantial improvement.',['This may indicate a substantial improvement.'],'May indicate — осторожное предположение.','Используй may перед начальной формой.','Substantial improvement — значительное улучшение.'),
      order('Составь: Следовательно, необходимы дополнительные исследования.','Consequently, further research is required.',['Consequently','further','research','is','required'],'Consequently обозначает логическое следствие.','Начни со связки Consequently.','Research — неисчисляемое, поэтому is required.'),
      speak('Скажи: «Несмотря на ограничения, результаты обнадёживают».','Despite the limitations, the results are encouraging.',['Despite the limitations the results are encouraging.','Despite the limitations, the results are encouraging.'],'Despite вводит существительное или герундий.','После despite поставь the limitations.','Не используй although + существительное без предложения.')
    ]}
    ,{title:'Инверсия, акцент и сложные конструкции',englishTitle:'Inversion, emphasis and advanced structures',grammar:'Negative adverbial inversion, cleft sentences, participle clauses and emphasis.',theory:'В формальной речи отрицательные или ограничительные наречия могут вызывать инверсию: Never have I seen…; Not only did she… . Cleft sentences выделяют важную часть: What I need is more time; It was John who called. Причастные обороты помогают сделать письменную речь компактнее: Having finished the report, she left.',vocab:['hardly ever — почти никогда','rarely — редко','under no circumstances — ни при каких обстоятельствах','not only — не только','what matters — то, что важно','the very reason — именно причина','having done — сделав/после того как сделал','whereas — тогда как','regardless — независимо','emphasis — акцент'],dialogue:'A: What impressed you most about the conference? — Что произвело на тебя наибольшее впечатление на конференции?\nB: What I found most useful was the practical workshop. — Самым полезным для меня оказался практический семинар.\nA: Did the speakers offer new ideas? — Спикеры предложили новые идеи?\nB: Not only did they share research, but they also demonstrated real projects. — Они не только поделились исследованиями, но и показали реальные проекты.',reading:'Rarely do people have the opportunity to discuss such complex issues with specialists from so many fields. What made the event particularly valuable was the range of perspectives. Having reviewed the feedback, the organisers decided to make the conference an annual event.',exercises:[
      choice('Never ___ such a convincing explanation.','have I heard',['I have heard','have I heard','I heard','did I heard'],'После Never в начале предложения используется инверсия.','Отрицательное наречие вынесено в начало.','Поставь вспомогательный have перед подлежащим I.'),
      choice('Not only ___ the report, but she also presented the results.','did she write',['she wrote','did she write','she did wrote','has she wrote'],'Not only в начале вызывает инверсию.','Нужно вспомогательное did перед подлежащим.','После did используй начальную форму write.'),
      fill('What I ___ most is the opportunity to learn. (ценю)','value','Cleft sentence: What I value most is…','В этой конструкции нужен глагол «ценить».','После I поставь начальную форму value.'),
      translate('Переведи: Именно этот опыт изменил моё мнение.','It was this experience that changed my mind.',['It was this experience that changed my mind.'],'Cleft sentence выделяет this experience.','Используй It was … that.','После that поставь changed my mind.'),
      order('Составь: Закончив встречу, она отправила заметки.','Having finished the meeting, she sent the notes.',['Having','finished','the','meeting','she','sent','the','notes'],'Причастный оборот показывает, что первое действие завершилось раньше.','Начни с Having finished.','Затем добавь основное действие she sent the notes.'),
      speak('Скажи: «Редко мы видим такие впечатляющие результаты».','Rarely do we see such impressive results.',['Rarely do we see such impressive results.'],'Rarely в начале требует инверсии с do.','Поставь do перед we.','После do используй see без окончания.')
    ]}

  ];

  function buildUpperLevel(units, level) {
    return units.map((unit, unitIndex) => {
      const pairs = unit.vocab.map(parseVocab).filter(Boolean);
      const listening = pairs.slice(0, 2).map((pair, index) => ({
        type:'listening',
        prompt:'Прослушай фразу и выбери её значение.',
        audioText:pair.term,
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,
        explanation:pair.term+' — '+pair.translation,
        hint:'Улови ключевое выражение и определи его функцию в контексте.',
        hint2:'Слушай фразу целиком и обрати внимание на устойчивое сочетание.'
      }));
      return {
        ...unit,
        id:'en_'+level.toLowerCase()+'_unit_'+(unitIndex+1),
        level,
        unitIndex,
        exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:'en_'+level.toLowerCase()+'_u'+(unitIndex+1)+'_e'+(index+1)}))
      };
    });
  }
  catalog.en.B1 = buildUpperLevel(b1Units, 'B1');
  catalog.en.B2 = buildUpperLevel(b2Units, 'B2');

  const c1Units = [
    {title:'Точная аргументация и оттенки уверенности',englishTitle:'Precision, stance and hedging',grammar:'Hedging, stance markers, modal perfects and degrees of certainty.',theory:'На C1 важно не только выражать мнение, но и точно обозначать степень уверенности. Must have + V3 указывает на сильный вывод о прошлом; may/might/could have — на возможность; can’t have — на невозможность. Hedging: arguably, to some extent, it would appear that. Выбирайте формулировку по силе доказательств.',vocab:['arguably — можно утверждать','presumably — предположительно','plausible — правдоподобный','tentative — предварительный/осторожный','compelling — убедительный','ambiguous — неоднозначный','inference — вывод','assumption — предположение','substantiate — подкреплять доказательствами','conclusive — окончательный'],dialogue:'A: Does the evidence prove the policy failed? — Доказательства доказывают провал политики?\nB: Not conclusively. It may have contributed, but other factors were involved. — Не окончательно. Она могла повлиять, но были и другие факторы.\nA: So the conclusion is tentative? — Значит, вывод предварительный?\nB: Exactly. Further data would be needed to substantiate it. — Именно. Чтобы подтвердить его, нужны дополнительные данные.',reading:'The findings arguably point to a shift in public attitudes. However, the evidence remains inconclusive, partly because the sample was relatively narrow. It would therefore be premature to claim a direct causal relationship. Further research may help substantiate the initial hypothesis.',exercises:[
      choice('The lights are on and the door is locked. They ___ forgotten we were coming.','must have',['must','must have','should','might'],'Must have + V3 выражает сильный вывод о прошлом.','Ты делаешь логический вывод по имеющимся признакам.','Выбери modal perfect, а не обычный модальный глагол.'),
      choice('The figures are incomplete, so the result ___ be accurate.','can’t',['must','can’t','should','would'],'Can’t выражает уверенность в невозможности.','Недостаток данных делает точность невозможной.','Для отрицательного логического вывода используй can’t.'),
      fill('It would be ___ to draw a conclusion at this stage. (преждевременно)','premature','Premature означает слишком ранний/преждевременный.','Сейчас ещё недостаточно информации.','Подходит прилагательное со значением «слишком рано».'),
      translate('Переведи: Возможно, они неверно истолковали результаты.','They may have misinterpreted the results.',['They may have misinterpreted the results.','They might have misinterpreted the results.'],'May/might have + V3 — возможность в прошлом.','Речь о вероятном прошлом действии.','После may have нужна третья форма misinterpret.'),
      order('Составь: Было бы преждевременно делать окончательный вывод.','It would be premature to draw a definitive conclusion.',['It','would','be','premature','to','draw','a','definitive','conclusion'],'It would be + adjective + to-infinitive.','Начни с It would be premature.','Далее используй to draw a definitive conclusion.'),
      speak('Скажи: «Данные, по-видимому, подтверждают первоначальную гипотезу».','The data would appear to support the initial hypothesis.',['The data would appear to support the initial hypothesis.','The data appears to support the initial hypothesis.'],'Would appear to — осторожная формулировка.','Используй would appear to.','Заверши выражением support the initial hypothesis.')
    ]},
    {title:'Сложные уступки и логические связи',englishTitle:'Concession, contrast and cohesion',grammar:'Concessive clauses, despite/in spite of, whereas, notwithstanding, discourse markers.',theory:'Сложный аргумент строится на точных связках. Although/even though вводят придаточное с подлежащим и глаголом; despite/in spite of — существительное или герундий. Much as вводит сильную уступку: Much as I admire it… . Notwithstanding — формальный вариант «несмотря на».',vocab:['notwithstanding — несмотря на','albeit — хотя и','whereas — тогда как','conversely — наоборот','nevertheless — тем не менее','insofar as — постольку поскольку','granted — допустим','by contrast — напротив','regardless of — независимо от','concession — уступка'],dialogue:'A: The proposal is expensive. — Предложение дорогое.\nB: Granted, but it could save money in the long term. — Допустим, но в долгосрочной перспективе оно может сэкономить деньги.\nA: Even so, implementation will be difficult. — И всё же внедрение будет сложным.\nB: True. Much as I support it, the risks need addressing. — Верно. Как бы я ни поддерживал идею, риски нужно устранить.',reading:'Notwithstanding its considerable cost, the scheme attracted widespread support. Critics, by contrast, questioned whether the benefits would materialise. Much as the proposal promises long-term gains, its immediate impact remains uncertain. The debate is therefore far from settled.',exercises:[
      choice('___ the initial cost, the project was approved.','Despite',['Although','Despite','Even though','Whereas'],'Despite + существительная группа.','После пропуска стоит the initial cost, а не целое предложение.','Выбери предлог уступки, а не союз.'),
      choice('___ I appreciate the proposal, I remain unconvinced.','Much as',['Despite','Much as','Nevertheless','Whereas'],'Much as + подлежащее + глагол выражает уступку.','После пропуска стоит I appreciate.','Нужна уступительная конструкция с целым предложением.'),
      fill('The first option is affordable, ___ the second is more reliable.','whereas','Whereas противопоставляет два факта.','Сравниваются два варианта.','Используй связку со значением «тогда как».'),
      translate('Переведи: Несмотря на задержку, запуск прошёл успешно.','Notwithstanding the delay, the launch was successful.',['Notwithstanding the delay, the launch was successful.','Despite the delay, the launch was successful.'],'Notwithstanding/Despite + noun phrase.','Начни с формальной уступительной конструкции.','После неё поставь the delay.'),
      order('Составь: Как бы я ни ценил опыт, важнее результат.','Much as I value experience, the outcome matters more.',['Much','as','I','value','experience','the','outcome','matters','more'],'Much as вводит уступку перед главным утверждением.','Начни с Much as I value.','Вторая часть — the outcome matters more.'),
      speak('Скажи: «Тем не менее, вопрос остаётся открытым».','Nevertheless, the issue remains unresolved.',['Nevertheless the issue remains unresolved.','Nevertheless, the issue remains unresolved.'],'Nevertheless вводит контрастный вывод.','Начни со связки nevertheless.','Используй remains unresolved.')
    ]},
    {title:'Инверсия и стилистическое выделение',englishTitle:'Inversion and information structure',grammar:'Inversion after restrictive adverbials, clefting, fronting and emphasis.',theory:'Инверсия в формальной речи: Rarely have we seen…, Under no circumstances should…, Only after the meeting did… . В конструкциях cleft выделяется важная информация: What matters is…; It was the timing that… . Fronting помогает управлять фокусом текста, но не должно превращать речь в искусственную.',vocab:['under no circumstances — ни при каких обстоятельствах','only after — только после','seldom — редко','not until — только когда','what distinguishes — что отличает','the extent to which — степень, в которой','emphasis — акцент','foreground — выдвигать на первый план','salient — наиболее заметный','subtle — тонкий/неочевидный'],dialogue:'A: What made the review so persuasive? — Что сделало обзор таким убедительным?\nB: What stood out was the quality of the evidence. — Больше всего выделялось качество доказательств.\nA: Was the conclusion obvious from the start? — Вывод был очевиден с самого начала?\nB: Not until the final section did the pattern become clear. — Только в последнем разделе закономерность стала ясна.',reading:'Only after the data had been re-examined did the researchers identify the underlying pattern. What makes the discovery significant is not merely its scale, but the extent to which it challenges established assumptions. Under no circumstances should the findings be interpreted without considering their limitations.',exercises:[
      choice('Only after the interview ___ how demanding the role was.','did I realise',['I realised','did I realise','I did realised','have I realised'],'Only after в начале вызывает инверсию.','Обстоятельство вынесено перед подлежащим.','Используй did + subject + base verb.'),
      choice('Under no circumstances ___ confidential data.','should you disclose',['you should disclose','should you disclose','you disclose','you are disclose'],'Under no circumstances требует инверсии с модальным глаголом.','Это категорический запрет.','Поставь should перед подлежащим you.'),
      fill('What ___ the proposal apart is its flexibility. (отличает)','sets','Set something apart — отличать.','Нужен глагол в Present Simple для what.','Устойчивая конструкция sets apart.'),
      translate('Переведи: Только после проверки ошибка стала очевидной.','Only after the review did the mistake become apparent.',['Only after the review did the mistake become apparent.'],'Only after в начале требует did перед подлежащим.','Начни с Only after the review.','Затем did the mistake become apparent.'),
      order('Составь: Именно качество доказательств делает вывод убедительным.','It is the quality of the evidence that makes the conclusion convincing.',['It','is','the','quality','of','the','evidence','that','makes','the','conclusion','convincing'],'It-cleft выделяет причину/фактор.','Начни с It is the quality.','После that используй makes the conclusion convincing.'),
      speak('Скажи: «Ни при каких обстоятельствах нельзя игнорировать эти данные».','Under no circumstances should this data be ignored.',['Under no circumstances should this data be ignored.'],'Формальная инверсия после Under no circumstances.','Поставь should перед подлежащим.','Заверши пассивом be ignored.')
    ]},
    {title:'Регистры речи и профессиональная дипломатичность',englishTitle:'Register, diplomacy and tact',grammar:'Formal/informal register, mitigation, indirectness, politeness strategies.',theory:'C1 требует управлять регистром. В письме и переговорах вместо резкого You are wrong можно сказать I’m not sure that interpretation fully accounts for… . Could you clarify… смягчает просьбу. I would be grateful if… подходит для официального запроса. Избегайте чрезмерно разговорных выражений в формальных документах.',vocab:['I would appreciate — буду признателен','clarification — уточнение','misunderstanding — недопонимание','feasible — осуществимый','inconvenient — неудобный','tentatively — предварительно','respectfully — с уважением','accommodate — учитывать/идти навстречу','concern — опасение','propose — предлагать'],dialogue:'A: We need your feedback by tomorrow. — Нам нужна ваша обратная связь к завтрашнему дню.\nB: I’m afraid that may be difficult. Would Friday be feasible? — Боюсь, это может быть сложно. Подойдёт ли пятница?\nA: Friday should be fine. — Пятница подойдёт.\nB: Thank you. I appreciate your flexibility. — Спасибо. Ценю вашу гибкость.',reading:'I am writing to request clarification regarding the revised schedule. While I appreciate the need to accommodate changing priorities, the proposed deadline may be difficult to meet. I would be grateful if an extension could be considered. Please let me know whether this would be feasible.',exercises:[
      choice('Which is the most tactful way to disagree?','I’m not entirely convinced that this addresses the issue.',['That is completely wrong.','You clearly misunderstood.','I’m not entirely convinced that this addresses the issue.','No, that makes no sense.'],'Мягкая формулировка выражает сомнение без личной атаки.','Выбирай профессиональный и уважительный регистр.','Избегай категоричных и обвинительных фраз.'),
      choice('I would be grateful if you ___ the figures.','could review',['review','will review','could review','reviewed yesterday'],'Вежливая официальная просьба использует could.','Это формальный запрос.','После if используется could + verb.'),
      fill('Would Friday be ___ for you? (осуществим/подходящ)','feasible','Feasible означает осуществимый/подходящий.','Спрашивают, можно ли реализовать план.','Подходит прилагательное feasible.'),
      translate('Переведи: Буду признателен, если вы уточните этот пункт.','I would appreciate it if you could clarify this point.',['I would appreciate it if you could clarify this point.'],'Формальная дипломатичная просьба.','Начни с I would appreciate it if.','Затем could clarify this point.'),
      order('Составь: Боюсь, предложенный срок будет сложно соблюсти.','I’m afraid the proposed deadline may be difficult to meet.',['I’m','afraid','the','proposed','deadline','may','be','difficult','to','meet'],'I’m afraid смягчает неприятную информацию.','Начни с I’m afraid.','Используй may be difficult to meet.'),
      speak('Скажи: «Не могли бы вы пояснить, что вы имеете в виду?»','Could you clarify what you mean?',['Could you clarify what you mean?','Would you mind clarifying what you mean?'],'Clarify — уточнить/прояснить.','Используй вежливое could you.','В косвенном вопросе порядок слов прямой: what you mean.')
    ]},
    {title:'Исследование, данные и академический стиль',englishTitle:'Research, evidence and academic writing',grammar:'Nominalisation, passive reporting, complex noun phrases and cautious claims.',theory:'Академический стиль часто использует nominalisation: analyse → analysis, fail → failure. Это делает текст компактнее, но избыток существительных ухудшает ясность. Для передачи исследований: The study suggests…, The findings indicate…, It has been argued that… . Различайте correlation и causation.',vocab:['correlation — корреляция','causation — причинно-следственная связь','methodology — методология','sample size — размер выборки','limitation — ограничение','replicate — воспроизвести','validity — достоверность','reliability — надёжность','bias — предвзятость/смещение','implication — следствие/значение'],dialogue:'A: Can we conclude that the intervention caused the improvement? — Можем ли мы заключить, что вмешательство вызвало улучшение?\nB: Not necessarily. The study found a correlation, not causation. — Не обязательно. Исследование выявило корреляцию, а не причинность.\nA: What would strengthen the claim? — Что укрепило бы это утверждение?\nB: A larger sample and independent replication. — Более крупная выборка и независимое воспроизведение.',reading:'The study provides evidence of a correlation between sleep quality and performance. However, its observational design does not establish causation. The relatively small sample size is another limitation. These findings should therefore be replicated using a more diverse population before firm conclusions are drawn.',exercises:[
      choice('The study found a correlation, but it did not establish ___.','causation',['causation','casualty','casualness','causeful'],'Causation — причинно-следственная связь.','Нужно противопоставить корреляцию причинности.','Используй термин causation.'),
      choice('The findings should be ___ by an independent team.','replicated',['replicating','replicate','replicated','replicates'],'После should be нужен пассивный инфинитив.','Независимая команда должна повторить исследование.','Should be + past participle.'),
      fill('A small sample size is a significant ___. (ограничение)','limitation','Limitation — ограничение исследования.','Речь о слабой стороне методологии.','Подходит существительное limitation.'),
      translate('Переведи: Результаты требуют независимого подтверждения.','The findings require independent verification.',['The findings require independent verification.'],'Require verification — требовать проверки.','Начни с The findings require.','Заверши independent verification.'),
      order('Составь: Нельзя установить причинно-следственную связь.','A causal relationship cannot be established.',['A','causal','relationship','cannot','be','established'],'Пассивный залог с модальным глаголом.','Начни с A causal relationship.','После cannot используй be established.'),
      speak('Скажи: «Эти результаты следует интерпретировать с осторожностью».','These findings should be interpreted with caution.',['These findings should be interpreted with caution.'],'Should be interpreted — пассивная рекомендация.','Используй should be.','Заверши выражением with caution.')
    ]},
    {title:'Идиомы, коллокации и естественная беглость',englishTitle:'Idiomatic range and natural fluency',grammar:'Collocations, idiomatic expressions, phrasal verbs and lexical precision.',theory:'Продвинутая беглость строится не на редких словах, а на естественных сочетаниях. Обращайте внимание на collocations: raise an issue, meet a deadline, take something into account. Фразовые глаголы могут иметь формальные альтернативы: put off → postpone, find out → discover. Подбирайте выражение по контексту и регистру.',vocab:['raise an issue — поднять вопрос','take into account — учитывать','meet a deadline — уложиться в срок','come to terms with — смириться/принять','rule out — исключить','carry weight — иметь значение','bear in mind — иметь в виду','get across — донести мысль','fall short — не оправдать ожиданий','take its toll — сказываться'],dialogue:'A: The plan looks good, but we need to take the costs into account. — План хороший, но нужно учесть расходы.\nB: Absolutely. We also need to bear in mind the deadline. — Безусловно. Также нужно помнить о сроке.\nA: Can we rule out the cheaper option? — Можем исключить более дешёвый вариант?\nB: Not yet. It may still carry weight in the final decision. — Пока нет. Он всё ещё может иметь значение при окончательном решении.',reading:'The first proposal fell short of expectations because it failed to take practical constraints into account. The revised version, however, managed to get the key ideas across. Decision-makers should bear in mind that even a well-designed plan can take its toll on staff if resources are limited.',exercises:[
      choice('We must ___ the possible risks before deciding.','take into account',['take into account','make into account','do into account','put into account'],'Устойчивая коллокация — take into account.','Нужно сказать «учесть риски».','Запомни глагольную часть take.'),
      choice('The proposal ___ expectations and was rejected.','fell short of',['fell short from','fell short of','dropped short of','fell shortly of'],'Fall short of expectations — не оправдать ожиданий.','Идиома описывает результат хуже ожидаемого.','Правильный предлог — of.'),
      fill('Please ___ in mind that the figures are preliminary.','bear','Bear in mind — иметь в виду.','Это устойчивое выражение для напоминания.','Начни выражение с bear.'),
      translate('Переведи: Нам нужно уложиться в срок.','We need to meet the deadline.',['We need to meet the deadline.'],'Meet a deadline — выполнить к установленному сроку.','Используй meet, не do.','После meet поставь the deadline.'),
      order('Составь: Это решение может сказаться на всей команде.','This decision could take its toll on the whole team.',['This','decision','could','take','its','toll','on','the','whole','team'],'Take its toll on — негативно сказываться на ком-то/чём-то.','Начни с This decision could.','Заверши take its toll on the whole team.'),
      speak('Скажи: «Нам следует учитывать долгосрочные последствия».','We should take the long-term implications into account.',['We should take the long-term implications into account.'],'Implications — последствия/значение.','Используй should take into account.','Объект implications ставится между take и into account.')
    ]}
  ];
  const c2Units = [
    {title:'Риторика и убедительное воздействие',englishTitle:'Rhetoric, persuasion and nuance',grammar:'Rhetorical devices, parallelism, antithesis, inversion and persuasive framing.',theory:'На C2 важна осознанная риторика. Parallelism повторяет грамматическую структуру для эффекта; antithesis противопоставляет идеи; anaphora повторяет начало фраз. Риторический вопрос усиливает позицию, но не заменяет доказательство. Выбирайте интенсивность языка с учётом аудитории.',vocab:['antithesis — антитеза','parallelism — параллелизм','anaphora — анафора','rhetorical — риторический','underscore — подчёркивать','reinforce — усиливать','compelling — убедительный','resonant — значимый/созвучный','subtlety — тонкость','persuasive — убедительный'],dialogue:'A: The speech was powerful. — Речь была сильной.\nB: Yes. The speaker contrasted short-term convenience with long-term responsibility. — Да. Спикер противопоставил краткосрочное удобство долгосрочной ответственности.\nA: The repeated opening phrases were effective too. — Повторяющиеся начала фраз тоже сработали.\nB: They reinforced the central message without making it feel forced. — Они усилили главную мысль, не создавая ощущения искусственности.',reading:'The argument gains force through a carefully balanced contrast: what is easy is not always what is right. The repeated phrase underscores the central claim, while the final rhetorical question invites the audience to examine its own assumptions. The result is persuasive precisely because the language remains controlled rather than overstated.',exercises:[
      choice('The deliberate repetition of a phrase at the beginning of successive clauses is ___.','anaphora',['antithesis','anaphora','metonymy','hyperbole'],'Anaphora — повторение начального элемента.','Вопрос описывает повтор в начале последовательных фраз.','Выбери термин для повторения начала.'),
      choice('The contrast between two opposing ideas is called ___.','antithesis',['parallelism','anaphora','antithesis','alliteration'],'Antithesis противопоставляет идеи.','В условии говорится об opposing ideas.','Выбери термин для смыслового контраста.'),
      fill('The final paragraph serves to ___ the central argument. (усилить)','reinforce','Reinforce — усиливать/подкреплять.','Нужно усилить уже изложенную мысль.','Подходит глагол reinforce.'),
      translate('Переведи: Автор намеренно подчёркивает это противоречие.','The author deliberately underscores this contradiction.',['The author deliberately underscores this contradiction.'],'Underscore — подчёркивать, акцентировать.','Используй наречие deliberately перед глаголом.','Подбери точный глагол underscores.'),
      order('Составь: Сила аргумента заключается в его сдержанности.','The strength of the argument lies in its restraint.',['The','strength','of','the','argument','lies','in','its','restraint'],'Lie in означает заключаться в чём-либо.','Начни с The strength of the argument.','Затем lies in its restraint.'),
      speak('Скажи: «Убедительность речи заключается не в громкости, а в точности».','The persuasiveness of a speech lies not in volume but in precision.',['The persuasiveness of a speech lies not in volume but in precision.'],'Конструкция not in X but in Y противопоставляет два критерия.','Используй lies not in.','Заверши but in precision.')
    ]},
    {title:'Идиоматическая точность и культурный контекст',englishTitle:'Idiomatic precision and cultural context',grammar:'Pragmatics, implicature, idiom choice, connotation and register.',theory:'Идиома может быть грамматически правильной, но неуместной по тону. Connotation — эмоциональный оттенок слова; implicature — подразумеваемый смысл, который не произносится прямо. Учитывайте регион, аудиторию и степень формальности. Не переводите русские идиомы дословно: ищите функциональный эквивалент.',vocab:['connotation — коннотация/оттенок','implication — подразумеваемый смысл','understatement — преуменьшение','overstatement — преувеличение','sarcasm — сарказм','tactful — тактичный','blunt — прямолинейный','idiomatic — идиоматичный','contextual — контекстный','ambivalent — двойственный'],dialogue:'A: Was the feedback negative? — Отзыв был негативным?\nB: Not exactly. “There is room for improvement” was an understatement. — Не совсем. «Есть куда расти» было преуменьшением.\nA: So the criticism was stronger than it sounded? — То есть критика была сильнее, чем звучала?\nB: Yes. The context made the implication clear. — Да. Контекст прояснял подразумеваемый смысл.',reading:'Language carries more than its literal meaning. A phrase that sounds neutral in one setting may seem blunt in another. Understatement can soften criticism, while sarcasm relies on a gap between the literal wording and the intended message. Interpreting either requires attention to context, relationship and shared cultural knowledge.',exercises:[
      choice('The emotional association a word carries beyond its literal meaning is its ___.','connotation',['definition','connotation','syntax','pronunciation'],'Connotation — дополнительный эмоциональный оттенок.','Речь не о словарном значении, а об ассоциациях.','Выбери термин для оттенка значения.'),
      choice('A statement that deliberately makes something seem less important is an ___.','understatement',['overstatement','understatement','implication','idiom'],'Understatement намеренно преуменьшает.','Смысл — сделать менее значительным.','Выбери противоположность overstatement.'),
      fill('His reply was accurate but unnecessarily ___. (резкий/прямолинейный)','blunt','Blunt — резкий, чрезмерно прямой.','Описывается неуместная прямота.','Подходит прилагательное blunt.'),
      translate('Переведи: Смысл этой фразы зависит от контекста.','The implication of this phrase depends on the context.',['The implication of this phrase depends on the context.','The meaning of this phrase depends on the context.'],'Implication передаёт подразумеваемый смысл.','Используй implication или более общий meaning.','Заверши depends on the context.'),
      order('Составь: Его замечание прозвучало более резко, чем он намеревался.','His remark came across as blunter than he intended.',['His','remark','came','across','as','blunter','than','he','intended'],'Come across as — производить впечатление/звучать как.','Начни с His remark came across.','Сравни степень blunt: blunter than he intended.'),
      speak('Скажи: «Важно учитывать не только слова, но и подразумеваемый смысл».','It is important to consider not only the words but also the implication.',['It is important to consider not only the words but also the implication.'],'Not only…but also подчёркивает два аспекта.','Начни с It is important to consider.','Используй not only the words but also the implication.')
    ]},
    {title:'Сложные тексты и интерпретация позиции автора',englishTitle:'Critical reading and authorial stance',grammar:'Concessive nuance, modality, evaluative language and discourse analysis.',theory:'C2 reading требует различать тезис, предпосылки, оговорки и скрытую позицию автора. Обращайте внимание на модальность (must, might, would), оценочную лексику и ограничители (to some extent, arguably, scarcely). Автор может формально признавать альтернативу, но затем ограничивать её значение. Не приписывайте тексту более сильный тезис, чем он содержит.',vocab:['premise — предпосылка','qualify — ограничивать/уточнять','concede — признавать','counterargument — контраргумент','implicit — подразумеваемый','explicit — явный','evaluate — оценивать','scrutinise — тщательно изучать','plausibility — правдоподобие','reservation — оговорка'],dialogue:'A: Does the author reject the alternative view? — Автор отвергает альтернативную точку зрения?\nB: Not outright. They concede one point, then question its relevance. — Не прямо. Автор признаёт один пункт, а затем ставит под сомнение его значимость.\nA: So the position is qualified rather than absolute? — Значит, позиция уточнённая, а не абсолютная?\nB: Precisely. The reservation is central to the argument. — Именно. Эта оговорка — центральная часть аргумента.',reading:'The author concedes that the policy may have produced short-term gains. That concession, however, is carefully qualified: the gains are described as uneven and difficult to sustain. The central claim is therefore not that the policy achieved nothing, but that its apparent success rests on assumptions that warrant closer scrutiny.',exercises:[
      choice('To qualify a claim is to ___.','limit or make it more precise',['repeat it exactly','limit or make it more precise','reject it completely','make it emotional'],'Qualify означает уточнить или ограничить силу утверждения.','Речь о более точной формулировке, не об отказе от тезиса.','Выбери вариант про ограничение/уточнение.'),
      choice('An argument opposing the main position is a ___.','counterargument',['premise','counterargument','conclusion','connotation'],'Counterargument — контраргумент.','Это противоположная позиция в дискуссии.','Сочетание начинается с counter-.'),
      fill('The author ___ that the policy had some short-term benefits. (признаёт)','concedes','Concede — признать аргумент или факт.','Автор допускает часть позиции оппонента.','Нужен глагол concedes.'),
      translate('Переведи: Это утверждение требует более тщательной проверки.','This claim warrants closer scrutiny.',['This claim warrants closer scrutiny.','This statement warrants closer scrutiny.'],'Warrant scrutiny — требовать внимательного изучения.','Используй claim и scrutiny.','Глагол warrants согласуется с this claim.'),
      order('Составь: Автор признаёт это ограничение, но ставит под сомнение его значимость.','The author concedes this limitation but questions its significance.',['The','author','concedes','this','limitation','but','questions','its','significance'],'Concede + object, затем but + contrasting verb.','Начни с The author concedes.','Продолжи but questions its significance.'),
      speak('Скажи: «Позиция автора скорее уточнённая, чем категоричная».','The author’s position is qualified rather than categorical.',['The author’s position is qualified rather than categorical.','The authors position is qualified rather than categorical.'],'Rather than противопоставляет два описания.','Используй qualified rather than categorical.','Не забудь притяжательное author’s.')
    ]},
    {title:'Стилистическое мастерство и редактирование',englishTitle:'Style, editing and lexical economy',grammar:'Sentence rhythm, concision, parallelism, nominalisation and punctuation.',theory:'Сильный текст не обязательно сложный. Редактирование убирает повторения, неопределённые местоимения и тяжёлые nominalisations. Используй параллельные конструкции в списках, меняйте длину предложений для ритма, ставьте тире и двоеточие осознанно. Проверяйте, чтобы каждое предложение добавляло новую мысль.',vocab:['concise — лаконичный','redundant — избыточный','coherent — связный','succinct — краткий и ёмкий','wordy — многословный','parallelism — параллелизм','ambiguous — двусмысленный','streamline — упрощать/оптимизировать','precision — точность','flow — плавность текста'],dialogue:'A: The draft is accurate, but it feels rather wordy. — Черновик точный, но довольно многословный.\nB: I agree. We can streamline the opening and remove repeated points. — Согласен. Можно упростить вступление и убрать повторы.\nA: Should we shorten every sentence? — Нужно сократить каждое предложение?\nB: Not necessarily. The aim is rhythm and clarity, not uniform length. — Не обязательно. Цель — ритм и ясность, а не одинаковая длина.',reading:'Good editing is an exercise in judgement. A concise sentence can clarify a complex point, but excessive compression may obscure the logic. Repetition should be removed when it adds no emphasis; it should be retained when it creates a deliberate rhetorical pattern. Precision, coherence and rhythm matter more than complexity for its own sake.',exercises:[
      choice('A sentence containing unnecessary repeated information is ___.','redundant',['coherent','redundant','succinct','precise'],'Redundant означает избыточный/повторяющийся без необходимости.','Вопрос о лишней информации.','Выбери слово со значением unnecessary repetition.'),
      choice('To make a process simpler and more efficient is to ___.','streamline',['streamline','lengthen','complicate','duplicate'],'Streamline — оптимизировать/упростить.','Нужно убрать лишние этапы.','Выбери глагол со значением сделать эффективнее.'),
      fill('The revised paragraph is more ___ and easier to follow. (связный)','coherent','Coherent — логически связный.','Читателю легче следить за мыслью.','Подходит прилагательное coherent.'),
      translate('Переведи: Цель редактирования — ясность, а не сложность.','The aim of editing is clarity, not complexity.',['The aim of editing is clarity, not complexity.'],'Параллельное противопоставление двух существительных.','Начни с The aim of editing.','Заверши clarity, not complexity.'),
      order('Составь: Точность важнее сложности ради самой сложности.','Precision matters more than complexity for its own sake.',['Precision','matters','more','than','complexity','for','its','own','sake'],'For its own sake — ради самого себя/самой себя.','Начни с Precision matters more than.','Заверши complexity for its own sake.'),
      speak('Скажи: «Хороший текст должен быть точным, связным и лаконичным».','Good writing should be precise, coherent and concise.',['Good writing should be precise coherent and concise.','Good writing should be precise, coherent and concise.'],'Три однородных прилагательных образуют параллельный ряд.','Используй три прилагательных после should be.','Precise, coherent, concise.')
    ]},
    {title:'Синтез, переговоры и решение неоднозначных задач',englishTitle:'Synthesis, negotiation and complex problem-solving',grammar:'Summarising competing positions, conditional negotiation, strategic clarification.',theory:'На самом высоком уровне нужно синтезировать несколько позиций, а не просто перечислять их. Отделяйте факты от интерпретаций, формулируйте общую основу, обозначайте компромисс и последствия. В переговорах используйте условные формулы: Were we to…, Provided that…, That would be acceptable on the understanding that… .',vocab:['trade-off — компромисс между выгодами','feasibility — осуществимость','stakeholder — заинтересованная сторона','consensus — консенсус','contingency — непредвиденное обстоятельство','mitigate — смягчать/снижать','reconcile — согласовать','mutually beneficial — взаимовыгодный','implementation — внедрение','sustainable — устойчивый'],dialogue:'A: We agree on the objective, but not on the timeline. — Мы согласны с целью, но не со сроками.\nB: Could we phase the implementation? — Можем ли мы внедрять поэтапно?\nA: That would be acceptable, provided that the review points are clearly defined. — Это приемлемо, при условии что контрольные точки будут чётко определены.\nB: Agreed. That gives both sides enough flexibility. — Согласен. Это даст обеим сторонам достаточно гибкости.',reading:'The stakeholders broadly agree that the proposal is desirable, although they differ on its feasibility and cost. A phased implementation could reconcile these concerns, provided that measurable review points are established. Such an arrangement would not eliminate every risk; it would, however, mitigate the most immediate ones while preserving the option to revise the plan.',exercises:[
      choice('A compromise involving gains and losses on both sides is a ___.','trade-off',['consensus','trade-off','contingency','stakeholder'],'Trade-off — компромисс между преимуществами и издержками.','Решение предполагает обмен одной выгоды на другую.','Выбери термин для такого компромисса.'),
      choice('To reduce the severity of a risk is to ___ it.','mitigate',['eliminate','mitigate','intensify','postpone'],'Mitigate означает смягчить/снизить, не обязательно полностью устранить.','Речь о снижении воздействия риска.','Выбери точный глагол mitigate.'),
      fill('The plan is acceptable, provided that costs remain ___. (управляемыми)','manageable','Manageable — такой, с которым можно справиться/который можно контролировать.','Условие касается контроля расходов.','Подходит прилагательное manageable.'),
      translate('Переведи: Поэтапное внедрение могло бы согласовать эти интересы.','A phased implementation could reconcile these interests.',['A phased implementation could reconcile these interests.'],'Reconcile — согласовать, примирить разные интересы.','Начни с A phased implementation.','Используй could reconcile these interests.'),
      order('Составь: Это приемлемо при условии, что сроки будут пересмотрены.','That is acceptable on the understanding that the timeline will be revised.',['That','is','acceptable','on','the','understanding','that','the','timeline','will','be','revised'],'On the understanding that вводит условие соглашения.','Начни с That is acceptable.','Затем on the understanding that.'),
      speak('Скажи: «Такой подход снижает риски, сохраняя возможность пересмотреть план».','This approach mitigates risks while preserving the option to revise the plan.',['This approach mitigates risks while preserving the option to revise the plan.'],'While здесь означает «при этом/одновременно».','Используй mitigates risks while preserving.','Заверши the option to revise the plan.')
    ]}
    ,{title:'Метафора, подтекст и интерпретация',englishTitle:'Metaphor, subtext and interpretation',grammar:'Figurative language, metaphorical framing, irony, allusion and register shifts.',theory:'Продвинутое понимание языка включает переносные значения. Metaphor переносит свойства одного явления на другое; irony создаёт расхождение между буквальным и подразумеваемым смыслом; allusion отсылает к культурному или литературному контексту. При анализе объясняйте эффект приёма, а не только называйте его.',vocab:['metaphor — метафора','irony — ирония','allusion — аллюзия','subtext — подтекст','undertone — скрытый оттенок','evoke — вызывать ассоциацию','portray — изображать','symbolise — символизировать','ambience — атмосфера','interpretation — интерпретация'],dialogue:'A: Why does the writer describe the city as “a restless machine”? — Почему автор описывает город как «неутомимую машину»?\nB: The metaphor suggests constant movement and a lack of personal space. — Метафора передаёт постоянное движение и нехватку личного пространства.\nA: Is the description entirely negative? — Описание полностью негативное?\nB: Not quite. There is also admiration for its energy. — Не совсем. В нём есть и восхищение его энергией.',reading:'The city is portrayed as a restless machine, endlessly consuming time and attention. Yet the metaphor carries an ambivalent undertone: the same energy that exhausts its inhabitants also gives the place its appeal. The writer does not explicitly condemn urban life; instead, the imagery invites readers to weigh its vitality against its demands.',exercises:[
      choice('A reference to another literary, historical or cultural work is an ___.','allusion',['metaphor','allusion','simile','hyperbole'],'Allusion — косвенная отсылка к известному источнику.','Это не прямое сравнение, а культурная отсылка.','Выбери термин для отсылки к другому произведению/событию.'),
      choice('The implied meaning beneath the literal words is the ___.','subtext',['syntax','subtext','register','outline'],'Subtext — скрытый смысл/подтекст.','Речь о том, что не сказано напрямую.','Выбери слово со значением hidden meaning.'),
      fill('The description seems positive, but carries a critical ___. (оттенок)','undertone','Undertone — скрытый эмоциональный оттенок.','Нужно назвать незаметную оценку под поверхностью текста.','Подходит существительное undertone.'),
      translate('Переведи: Метафора вызывает ощущение изоляции.','The metaphor evokes a sense of isolation.',['The metaphor evokes a sense of isolation.'],'Evoke — вызывать чувство или ассоциацию.','Используй evokes a sense of.','Заверши существительным isolation.'),
      order('Составь: Образ одновременно выражает восхищение и тревогу.','The image conveys both admiration and unease.',['The','image','conveys','both','admiration','and','unease'],'Both…and соединяет два равноправных элемента.','Начни с The image conveys.','Поставь both admiration and unease.'),
      speak('Скажи: «Автор оставляет интерпретацию открытой для читателя».','The writer leaves the interpretation open to the reader.',['The writer leaves the interpretation open to the reader.'],'Leave something open to someone — оставлять открытым для кого-либо.','Используй leaves the interpretation open.','Заверши to the reader.')
    ]}

  ];

  function buildExpertLevel(units,level) {
    return units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери его точное значение.',audioText:pair.term,
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Определи оттенок выражения и его функцию в контексте.',
        hint2:'Слушай сочетание целиком: значение может отличаться от буквального перевода.'
      }));
      return {...unit,id:'en_'+level.toLowerCase()+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:'en_'+level.toLowerCase()+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  }
  catalog.en.C1=buildExpertLevel(c1Units,'C1');
  catalog.en.C2=buildExpertLevel(c2Units,'C2');

  const a2Packs = {
    de: [
      {title:'Прошедшее время и личный опыт',englishTitle:'Talking about past experiences',grammar:'Perfekt: haben/sein + Partizip II; выбор вспомогательного глагола.',theory:'В разговорном немецком прошедшее время обычно образуется с haben/sein + Partizip II: Ich habe gearbeitet. Для движения и изменения состояния часто используется sein: Ich bin gefahren, ich bin aufgestanden. Приставка ge- часто стоит перед основой, но у отделяемых приставок и глаголов на -ieren есть особенности.',vocab:['gestern — вчера','letzte Woche — на прошлой неделе','gemacht — сделал','gefahren — поехал','gesehen — увидел','aufgestanden — встал','besucht — посетил','vergessen — забыл','erlebt — пережил','erzählt — рассказал'],dialogue:'A: Was hast du am Wochenende gemacht? — Что ты делал на выходных?\nB: Ich bin nach Berlin gefahren und habe ein Museum besucht. — Я ездил в Берлин и посетил музей.\nA: Hat es dir gefallen? — Тебе понравилось?\nB: Ja, ich habe viel Interessantes gesehen. — Да, я увидел много интересного.',reading:'Letztes Wochenende ist Lena früh aufgestanden. Sie ist mit dem Zug nach Köln gefahren und hat dort ihre Freundin besucht. Zusammen haben sie ein Museum gesehen und in einem kleinen Café gegessen.',exercises:[
        choice('Ich ___ gestern nach Hause gefahren.','bin',['habe','bin','ist','war'],'Fahren в Perfekt движения обычно использует sein.','Это перемещение из одного места в другое.','Выбери форму sein для ich.'),
        choice('Wir haben einen Film ___.','gesehen',['sehen','gesieht','gesehen','sah'],'Partizip II от sehen — gesehen.','После haben нужна третья форма.','Вспомни форму gesehen.'),
        fill('Sie ist früh ___. (встала)','aufgestanden','Aufstehen образует Partizip II: aufgestanden.','Это отделяемый глагол с sein.','Нужна форма Partizip II от aufstehen.'),
        translate('Переведи: Я посетил своего друга.','Ich habe meinen Freund besucht.',['Ich habe meinen Freund besucht.'],'Besuchen в Perfekt: haben + besucht.','Начни с Ich habe.','Затем meinen Freund besucht.'),
        order('Составь: Вчера мы ездили в Мюнхен.','Gestern sind wir nach München gefahren.',['Gestern','sind','wir','nach','München','gefahren'],'В повествовании обстоятельство времени может стоять первым.','Начни с Gestern.','После sind поставь wir, в конце gefahren.'),
        speak('Скажи: «Я вчера много работал».','Ich habe gestern viel gearbeitet.',['Ich habe gestern viel gearbeitet.'],'Arbeiten образует Partizip II gearbeitet.','Используй haben и gearbeitet.','Порядок: Ich habe gestern viel gearbeitet.')
      ]},
      {title:'Планы и договорённости',englishTitle:'Plans and arrangements',grammar:'Futur I, Präsens для планов, werden + Infinitiv.',theory:'Планы часто выражаются настоящим временем с указанием даты: Morgen treffe ich Anna. Futur I: werden + Infinitiv — прогноз или намерение: Ich werde später anrufen. В придаточном предложении спрягаемый глагол уходит в конец.',vocab:['morgen — завтра','nächste Woche — на следующей неделе','der Termin — встреча/запись','vereinbaren — договариваться','verschieben — переносить','die Reise — поездка','wahrscheinlich — вероятно','später — позже','vorhaben — намереваться','die Einladung — приглашение'],dialogue:'A: Hast du morgen Zeit? — У тебя есть время завтра?\nB: Ja, ich treffe um sechs meine Schwester. — Да, в шесть я встречаюсь с сестрой.\nA: Werden wir danach essen gehen? — Потом мы пойдём поесть?\nB: Gute Idee. Ich werde einen Tisch reservieren. — Хорошая идея. Я забронирую столик.',reading:'Nächste Woche fährt Paul nach Hamburg. Er hat schon ein Hotel gebucht. Am Freitag wird er an einer Konferenz teilnehmen und am Samstag seine Freunde treffen.',exercises:[
        choice('Morgen ___ ich meine Großeltern.','besuche',['besuchen','besucht','besuche','besuchst'],'Для запланированного действия часто достаточно Präsens + morgen.','Подлежащее ich.','Окончание глагола для ich — -e.'),
        choice('Ich ___ dich später anrufen.','werde',['bin','habe','werde','war'],'Futur I: werden + Infinitiv.','Нужно выразить будущее намерение.','Для ich используется werde.'),
        fill('Wir ___ nächste Woche nach Wien fahren. (будем)','werden','Futur I использует werden.','Подлежащее wir.','Форма werden для wir такая же: werden.'),
        translate('Переведи: Я забронирую гостиницу.','Ich werde ein Hotel buchen.',['Ich werde ein Hotel buchen.'],'Futur I: werde + buchen.','Начни с Ich werde.','После него поставь ein Hotel buchen.'),
        order('Составь: Завтра мы встретимся в центре.','Morgen treffen wir uns im Zentrum.',['Morgen','treffen','wir','uns','im','Zentrum'],'В Präsens обстоятельство времени может стоять первым.','Начни с Morgen.','Спрягаемый глагол treffen стоит на втором месте.'),
        speak('Скажи: «На следующей неделе я буду работать дома».','Nächste Woche werde ich zu Hause arbeiten.',['Nächste Woche werde ich zu Hause arbeiten.'],'Futur I с обстоятельством времени.','Начни с Nächste Woche.','Затем werde ich и инфинитив arbeiten в конце.')
      ]},
      {title:'Сравнения и характеристики',englishTitle:'Comparisons and descriptions',grammar:'Komparativ, Superlativ, als и so…wie.',theory:'Сравнильная степень часто образуется с -er: schnell → schneller. Для сравнения используется als: schneller als. Равенство: so…wie. Превосходная степень в роли сказуемого: am schnellsten; перед существительным: der schnellste Zug. Некоторые формы неправильные: gut → besser → am besten.',vocab:['schneller — быстрее','am besten — лучше всего','größer — больше/выше','kleiner — меньше','teurer — дороже','billiger — дешевле','bequem — удобный','gefährlich — опасный','ähnlich — похожий','der Unterschied — различие'],dialogue:'A: Ist der Zug schneller als der Bus? — Поезд быстрее автобуса?\nB: Ja, aber das Flugzeug ist am schnellsten. — Да, но самолёт самый быстрый.\nA: Und welches Verkehrsmittel ist am billigsten? — А какой транспорт самый дешёвый?\nB: Der Bus ist meistens billiger. — Автобус обычно дешевле.',reading:'Das neue Hotel ist größer als das alte. Die Zimmer sind bequemer und das Frühstück ist besser. Am schönsten ist aber der Garten mit Blick auf den Fluss.',exercises:[
        choice('Ein Flugzeug ist ___ als ein Zug.','schneller',['schnell','schneller','am schnellsten','schnelle'],'Сравнение двух объектов — Komparativ.','Есть als после пропуска.','Добавь -er к schnell.'),
        choice('Das ist der ___ Weg zum Bahnhof.','kürzeste',['kurz','kürzer','kürzeste','am kürzesten'],'Перед существительным нужна форма Superlativ с окончанием.','Есть определённый артикль der и существительное Weg.','Используй der kürzeste Weg.'),
        fill('Mein Zimmer ist so groß ___ dein Zimmer.','wie','So…wie выражает равенство.','Сравниваются одинаковые характеристики.','Вставь wie после прилагательного.'),
        translate('Переведи: Этот вариант лучше, чем тот.','Diese Option ist besser als die andere.',['Diese Option ist besser als die andere.'],'Gut образует Komparativ besser.','Используй besser als.','Не добавляй -er к gut.'),
        order('Составь: Это самый интересный фильм.','Das ist der interessanteste Film.',['Das','ist','der','interessanteste','Film'],'Superlativ перед существительным получает окончание.','Начни с Das ist der.','Затем interessanteste Film.'),
        speak('Скажи: «Поезд удобнее автобуса».','Der Zug ist bequemer als der Bus.',['Der Zug ist bequemer als der Bus.'],'Bequem образует Komparativ bequemer.','Используй als для сравнения.','Bequemer als der Bus.')
      ]},
      {title:'Здоровье и рекомендации',englishTitle:'Health and giving advice',grammar:'Modalverben, sollte, müssen, dürfen; придаточные с weil.',theory:'Модальные глаголы меняют смысл основного действия: müssen — необходимость, dürfen — разрешение, sollen — рекомендация/обязанность, können — возможность. Основной инфинитив ставится в конец. С weil спрягаемый глагол придаточного также стоит в конце.',vocab:['die Gesundheit — здоровье','die Untersuchung — обследование','das Rezept — рецепт','die Schmerzen — боль','sich ausruhen — отдыхать','regelmäßig — регулярно','vermeiden — избегать','die Bewegung — движение','müssen — быть должным','sollte — следовало бы'],dialogue:'A: Was fehlt dir? — Что с тобой?\nB: Ich habe Kopfschmerzen und bin müde. — У меня болит голова, и я устал.\nA: Du solltest dich ausruhen. — Тебе стоит отдохнуть.\nB: Ja, ich muss heute früher schlafen. — Да, сегодня мне нужно лечь раньше.',reading:'Gesundheit ist wichtig. Man sollte regelmäßig Sport treiben und genug Wasser trinken. Wenn man krank ist, muss man sich ausruhen. Man darf Medikamente nicht ohne ärztlichen Rat nehmen.',exercises:[
        choice('Du ___ mehr Wasser trinken. (совет)','solltest',['musst','darfst','solltest','willst'],'Solltest выражает рекомендацию.','Это совет, а не строгая обязанность.','Выбери форму sollen для du.'),
        choice('Man ___ hier nicht rauchen. (запрещено)','darf',['darf','muss','soll','kann'],'Dürfen в отрицании выражает запрет.','Здесь нельзя курить.','Используй darf nicht.'),
        fill('Ich muss heute früh ___. (лечь спать)','schlafen','После модального глагола идёт инфинитив.','Muss уже спрягается.','В конце поставь schlafen.'),
        translate('Переведи: Я остаюсь дома, потому что я болен.','Ich bleibe zu Hause, weil ich krank bin.',['Ich bleibe zu Hause, weil ich krank bin.'],'После weil глагол bin уходит в конец.','Начни с Ich bleibe zu Hause.','В придаточной части: weil ich krank bin.'),
        order('Составь: Тебе следует обратиться к врачу.','Du solltest zum Arzt gehen.',['Du','solltest','zum','Arzt','gehen'],'Модальный глагол на втором месте, инфинитив в конце.','Начни с Du solltest.','Заверши zum Arzt gehen.'),
        speak('Скажи: «Мне нельзя принимать это лекарство».','Ich darf dieses Medikament nicht nehmen.',['Ich darf dieses Medikament nicht nehmen.'],'Dürfen + nicht выражает запрет.','Используй Ich darf … nicht.','Инфинитив nehmen в конце.')
      ]},
      {title:'Путешествия и решение проблем',englishTitle:'Travel and solving problems',grammar:'Wechselpräpositionen, Dativ/Akkusativ, höfliche Fragen.',theory:'Предлоги an, auf, in, neben и другие могут требовать Akkusativ (направление: wohin?) или Dativ (место: wo?). Вопрос о направлении: Ich gehe in die Stadt. Местонахождение: Ich bin in der Stadt. Вежливый запрос: Könnten Sie mir bitte helfen?',vocab:['die Unterkunft — жильё','die Buchung — бронирование','die Verspätung — опоздание','der Anschluss — пересадка','die Rezeption — стойка регистрации','die Richtung — направление','umsteigen — пересаживаться','verloren — потерянный','die Erstattung — возврат денег','Könnten Sie…? — не могли бы вы…?'],dialogue:'A: Entschuldigung, wo ist der Bahnhof? — Извините, где вокзал?\nB: Gehen Sie geradeaus und dann nach links. — Идите прямо, затем налево.\nA: Könnten Sie mir bitte den Weg zeigen? — Не могли бы вы показать дорогу?\nB: Natürlich. — Конечно.',reading:'Als Maria am Flughafen ankam, hatte ihr Zug Verspätung. Sie ging zur Information und fragte höflich nach einer anderen Verbindung. Die Mitarbeiterin erklärte ihr, dass sie in Frankfurt umsteigen musste.',exercises:[
        choice('Ich gehe ___ Supermarkt. (куда?)','in den',['in dem','in den','im','ins dem'],'Направление требует Akkusativ.','Вопрос wohin? — куда?','Der Supermarkt в Akkusativ — den Supermarkt.'),
        choice('Das Hotel liegt ___ Stadtzentrum. (где?)','im',['in den','ins','im','in die'],'Местонахождение требует Dativ.','Вопрос wo? — где?','In dem сокращается до im.'),
        fill('Könnten Sie mir bitte ___? (помочь)','helfen','Вежливый запрос с könnten.','После modal verb инфинитив в конце.','Поставь helfen.'),
        translate('Переведи: У меня потерялся багаж.','Mein Gepäck ist verloren gegangen.',['Mein Gepäck ist verloren gegangen.'],'Verloren gehen — потеряться.','Начни с Mein Gepäck.','Используй Perfekt ist … gegangen.'),
        order('Составь: Не могли бы вы повторить это?','Könnten Sie das bitte wiederholen?',['Könnten','Sie','das','bitte','wiederholen'],'Вежливый вопрос начинается с Könnten Sie.','Поставь глагол Könnten на первое место.','Инфинитив wiederholen в конце.'),
        speak('Скажи: «Где находится ближайшая остановка?»','Wo ist die nächste Haltestelle?',['Wo ist die nächste Haltestelle?'],'Вопрос о местонахождении.','Начни с Wo ist.','Используй nächste Haltestelle.')
      ]},
      {title:'Мнение и обсуждение',englishTitle:'Opinions and discussion',grammar:'weil, obwohl, deshalb, trotzdem; порядок слов в сложных предложениях.',theory:'Чтобы аргументировать мнение, используйте meiner Meinung nach, ich finde, dass… . После dass и weil глагол стоит в конце. Deshalb и trotzdem занимают позицию 1 и вызывают инверсию: Deshalb lerne ich… . Obwohl вводит уступку и отправляет глагол в конец придаточного.',vocab:['meiner Meinung nach — по моему мнению','die Meinung — мнение','der Vorteil — преимущество','der Nachteil — недостаток','obwohl — хотя','deshalb — поэтому','trotzdem — несмотря на это','zustimmen — соглашаться','ablehnen — отклонять','überzeugen — убеждать'],dialogue:'A: Was hältst du von Onlinekursen? — Что ты думаешь об онлайн-курсах?\nB: Meiner Meinung nach sind sie sehr praktisch. — По моему мнению, они очень удобны.\nA: Obwohl man zu Hause lernt, fehlt manchmal der Kontakt. — Хотя учишься дома, иногда не хватает общения.\nB: Das stimmt. Trotzdem spare ich viel Zeit. — Это верно. Несмотря на это, я экономлю много времени.',reading:'Viele Menschen lernen gern online, weil sie flexibel bleiben möchten. Obwohl der persönliche Kontakt fehlt, sind digitale Kurse oft günstiger. Deshalb entscheiden sich immer mehr Studierende für diese Lernform.',exercises:[
        choice('Ich bleibe zu Hause, ___ ich krank bin.','weil',['deshalb','trotzdem','weil','obwohl'],'Weil вводит причину и глагол уходит в конец.','Во второй части объясняется причина.','Выбери союз причины weil.'),
        choice('Es regnet. ___ gehe ich spazieren.','Trotzdem',['Weil','Obwohl','Trotzdem','Dass'],'Trotzdem выражает действие вопреки обстоятельству.','Дождь не мешает прогулке.','После trotzdem глагол идёт сразу на второе место.'),
        fill('Ich finde, ___ Deutsch sehr interessant ist.','dass','После ich finde, dass вводится придаточное.','Глагол ist в конце.','Вставь союз dass.'),
        translate('Переведи: Хотя курс сложный, он полезен.','Obwohl der Kurs schwierig ist, ist er nützlich.',['Obwohl der Kurs schwierig ist, ist er nützlich.'],'Obwohl вводит уступительное придаточное.','Начни с Obwohl der Kurs.','В придаточном ist в конце, затем главное предложение.'),
        order('Составь: Поэтому я учу немецкий каждый день.','Deshalb lerne ich jeden Tag Deutsch.',['Deshalb','lerne','ich','jeden','Tag','Deutsch'],'Deshalb занимает первое место, затем глагол.','Начни с Deshalb.','После него поставь lerne, затем ich.'),
        speak('Скажи: «По моему мнению, практика очень важна».','Meiner Meinung nach ist Übung sehr wichtig.',['Meiner Meinung nach ist Übung sehr wichtig.'],'Meiner Meinung nach — вводная фраза мнения.','После неё глагол ist стоит на втором месте.','Заверши Übung sehr wichtig.')
      ]}
    ],
    es: [
      {title:'Рассказывать о прошлом',englishTitle:'Talking about past events',grammar:'Pretérito indefinido и pretérito perfecto; маркеры времени.',theory:'Pretérito indefinido описывает завершённые события в определённый момент: Ayer fui al centro. Pretérito perfecto связывает прошлое с настоящим или периодом, который ещё продолжается: Hoy he trabajado mucho. Выбор зависит от временного контекста и региональной нормы.',vocab:['ayer — вчера','anteayer — позавчера','la semana pasada — на прошлой неделе','he visto — я видел','fui — я ходил/ездил','hice — я сделал','llegar — прибывать','quedarse — оставаться','contar — рассказывать','recuerdo — воспоминание'],dialogue:'A: ¿Qué hiciste ayer? — Что ты делал вчера?\nB: Fui al centro y vi a unos amigos. — Я ездил в центр и увидел друзей.\nA: ¿Has probado el restaurante nuevo? — Ты уже пробовал новый ресторан?\nB: Sí, he ido dos veces este mes. — Да, я ходил туда дважды в этом месяце.',reading:'El sábado pasado, Marta fue a Valencia. Visitó el centro histórico, comió en un restaurante pequeño y compró algunos regalos. Esta semana ha contado el viaje a todos sus amigos.',exercises:[
        choice('Ayer ___ al cine con mis amigos.','fui',['voy','he ido','fui','iba'],'Ayer указывает на завершённый период — indefinido.','Временной маркер «вчера».','Используй форму fui от ir.'),
        choice('Hoy ___ mucho trabajo.','he tenido',['tuve','tengo','he tenido','tenía'],'Hoy — период, который ещё продолжается; часто используется perfecto.','День ещё не закончился.','Используй he + participio.'),
        fill('La semana pasada ___ a Madrid. (я ездил)','fui','Ir в indefinido для yo — fui.','La semana pasada — завершённый период.','Нужна форма fui.'),
        translate('Переведи: Я уже посмотрел фильм.','Ya he visto la película.',['Ya he visto la película.'],'Pretérito perfecto: he + visto.','Используй ya и форму he visto.','Собери Ya he visto la película.'),
        order('Составь: Вчера мы посетили музей.','Ayer visitamos el museo.',['Ayer','visitamos','el','museo'],'Ayer + indefinido.','Начни с Ayer.','Затем visitamos el museo.'),
        speak('Скажи: «В прошлом году я путешествовал по Испании».','El año pasado viajé por España.',['El año pasado viajé por España.'],'В завершённом прошлом используется indefinido.','Начни с El año pasado.','Viajé — форма yo от viajar.')
      ]},
      {title:'Будущие планы и намерения',englishTitle:'Future plans and intentions',grammar:'Ir a + infinitivo, futuro simple, выражения времени.',theory:'Ближайшие планы выражаются ir a + infinitivo: Voy a estudiar. Futuro simple используется для прогнозов и предположений: Mañana lloverá. Ir a согласуется с подлежащим: voy, vas, va, vamos, vais, van.',vocab:['mañana — завтра','el próximo mes — в следующем месяце','voy a — собираюсь','quedar — встречаться/договариваться','el plan — план','reservar — бронировать','quizás — возможно','seguramente — наверняка','el futuro — будущее','la cita — встреча/запись'],dialogue:'A: ¿Qué vas a hacer este fin de semana? — Что ты собираешься делать в эти выходные?\nB: Voy a visitar a mi familia. — Я собираюсь навестить семью.\nA: ¿Vais a viajar en tren? — Вы поедете на поезде?\nB: Sí, reservaremos los billetes hoy. — Да, мы забронируем билеты сегодня.',reading:'El próximo verano, Pablo va a viajar a México. Va a pasar dos semanas allí y conocerá varias ciudades. También visitará a unos amigos que viven en Guadalajara.',exercises:[
        choice('Este sábado ___ a visitar a mi abuela.','voy',['voy','va','vamos','van'],'Подлежащее yo требует voy.','Конструкция ir a + infinitivo.','Форма ir для yo — voy.'),
        choice('Mañana el tiempo ___ mejor.','estará',['está','estuvo','estará','estaría'],'Futuro simple для прогноза.','Речь о завтрашнем дне.','Используй futuro simple estará.'),
        fill('Nosotros ___ a estudiar esta tarde. (собираемся)','vamos','Nosotros + vamos a.','Подлежащее nosotros.','Форма ir — vamos.'),
        translate('Переведи: Они собираются купить билеты.','Van a comprar los billetes.',['Van a comprar los billetes.','Van a comprar los boletos.'],'Ir a + infinitivo.','Начни с Van a.','Затем comprar los billetes.'),
        order('Составь: В следующем месяце я буду жить в Мадриде.','El próximo mes viviré en Madrid.',['El','próximo','mes','viviré','en','Madrid'],'Futuro simple от vivir — viviré.','Начни с El próximo mes.','Затем viviré en Madrid.'),
        speak('Скажи: «Сегодня вечером мы собираемся приготовить ужин».','Esta noche vamos a preparar la cena.',['Esta noche vamos a preparar la cena.'],'Ir a + infinitivo для плана.','Используй vamos a preparar.','Заверши la cena.')
      ]},
      {title:'Сравнения и выбор',englishTitle:'Comparisons and making choices',grammar:'Comparativos, superlativos, tan…como, mejor/peor.',theory:'Сравнение: más/menos + adjetivo + que. Равенство: tan + adjetivo + como. Превосходная степень: el/la más… . Неправильные формы: bueno → mejor, malo → peor, grande → mayor (возраст/важность) или más grande (размер).',vocab:['más barato — дешевле','más caro — дороже','mejor — лучше','peor — хуже','tan…como — такой же…как','el más rápido — самый быстрый','la mayoría — большинство','la opción — вариант','comparar — сравнивать','elegir — выбирать'],dialogue:'A: ¿Qué móvil prefieres? — Какой телефон ты предпочитаешь?\nB: Este es más barato y tiene una cámara mejor. — Этот дешевле и у него камера лучше.\nA: ¿Es tan rápido como el otro? — Он такой же быстрый, как другой?\nB: Sí, y la batería es mucho más grande. — Да, и батарея намного больше.',reading:'Para viajar, el tren suele ser más cómodo que el autobús. El avión es más rápido, pero también más caro. La mejor opción depende del presupuesto y del tiempo disponible.',exercises:[
        choice('Este hotel es ___ caro que el otro.','menos',['tan','menos','muy','mejor'],'Menos…que выражает меньшую степень.','Сравниваются две цены.','Используй menos + adjetivo + que.'),
        choice('Este es el restaurante ___ de la ciudad.','mejor',['más bueno','mejor','bueno','peor'],'Bueno имеет неправильную сравнительную форму mejor.','Нужен лучший ресторан.','Выбери irregular mejor.'),
        fill('Mi casa es tan grande ___ la tuya.','como','Tan…como выражает равенство.','Сравниваются одинаковые размеры.','После tan + adjetivo ставится como.'),
        translate('Переведи: Этот вариант удобнее другого.','Esta opción es más cómoda que la otra.',['Esta opción es más cómoda que la otra.'],'Más + adjetivo + que.','Используй más cómoda que.','Собери Esta opción es más cómoda que la otra.'),
        order('Составь: Это самое дешёвое место.','Es el lugar más barato.',['Es','el','lugar','más','barato'],'El más + adjetivo для превосходной степени.','Начни с Es el lugar.','Затем más barato.'),
        speak('Скажи: «Поезд быстрее автобуса, но дороже».','El tren es más rápido que el autobús, pero más caro.',['El tren es más rápido que el autobús, pero más caro.'],'Más…que сравнивает два транспорта.','Используй más rápido que.','Добавь pero más caro.')
      ]},
      {title:'Здоровье и повседневные советы',englishTitle:'Health and everyday advice',grammar:'Imperativo, deber, tener que, hay que; советы и инструкции.',theory:'Deber + infinitivo даёт совет или обязанность: Debes descansar. Tener que выражает необходимость: Tengo que trabajar. Hay que — безличная рекомендация: Hay que beber agua. Утвердительный императив меняется по лицам: habla, come, vive; отрицательный использует subjuntivo: no hables.',vocab:['descansar — отдыхать','la receta — рецепт','la farmacia — аптека','la fiebre — температура','doler — болеть','deber — следует','tener que — быть должным','hay que — нужно','evitar — избегать','la cita médica — приём врача'],dialogue:'A: Me duele la cabeza. — У меня болит голова.\nB: Debes descansar y beber agua. — Тебе следует отдохнуть и пить воду.\nA: ¿Tengo que ir al médico? — Мне нужно идти к врачу?\nB: Si tienes fiebre, sí. — Если у тебя температура, да.',reading:'Para estar sano, hay que dormir bien y hacer ejercicio. Si te duele la garganta, debes descansar. No tomes medicamentos sin consultar a un profesional.',exercises:[
        choice('Tú ___ descansar más.','debes',['debe','debes','debemos','deben'],'Tú требует debes.','Это совет одному человеку.','Форма deber для tú — debes.'),
        choice('___ beber suficiente agua cada día.','Hay que',['Tienes que','Hay que','Debes que','Es que'],'Hay que — безличное «нужно».','Совет общий для всех.','Используй hay que + infinitivo.'),
        fill('No ___ medicamentos sin consultar al médico. (принимай)','tomes','Отрицательный императив tú использует subjuntivo.','Это запрет/совет не делать.','Для tomar форма subjuntivo — tomes.'),
        translate('Переведи: Тебе нужно записаться к врачу.','Tienes que pedir cita con el médico.',['Tienes que pedir cita con el médico.','Debes pedir cita con el médico.'],'Tener que + infinitivo.','Начни с Tienes que.','Затем pedir cita con el médico.'),
        order('Составь: Не ешь слишком много сахара.','No comas demasiado azúcar.',['No','comas','demasiado','azúcar'],'Отрицательный императив tú: no + subjuntivo.','Начни с No.','Используй comas.'),
        speak('Скажи: «Нужно делать упражнения регулярно».','Hay que hacer ejercicio regularmente.',['Hay que hacer ejercicio regularmente.'],'Hay que + infinitivo.','Начни с Hay que hacer.','Заверши ejercicio regularmente.')
      ]},
      {title:'Работа, услуги и общение',englishTitle:'Work, services and communication',grammar:'Pedir/solicitar, por/para, indirect object pronouns.',theory:'Por часто указывает причину, средство или обмен; para — цель, адресата или срок. Косвенные местоимения me/te/le/nos/os/les обозначают получателя: Le envié un correo. Для просьбы: ¿Podría…? / Quisiera… .',vocab:['el plazo — срок','el sueldo — зарплата','solicitar — подавать заявку','la entrevista — собеседование','el horario — расписание','el compañero — коллега','enviar — отправлять','el cliente — клиент','por favor — пожалуйста','para mañana — к завтрашнему дню'],dialogue:'A: ¿Podría enviarme el informe para mañana? — Не могли бы вы отправить мне отчёт к завтрашнему дню?\nB: Claro, se lo envío esta tarde. — Конечно, отправлю его сегодня вечером.\nA: Muchas gracias. — Большое спасибо.\nB: De nada. — Не за что.',reading:'Laura trabaja en una empresa internacional. Esta semana tiene una entrevista para un nuevo puesto. Ha preparado su currículum y ha pedido a un compañero que revise la carta de presentación.',exercises:[
        choice('Este documento es ___ el director.','para',['por','para','de','con'],'Para обозначает адресата.','Документ предназначен директору.','Используй para + получатель.'),
        choice('Te llamo ___ preguntarte una cosa.','para',['por','para','desde','sobre'],'Para выражает цель действия.','Зачем звоню? Чтобы спросить.','Используй para + infinitivo.'),
        fill('Le ___ un correo ayer. (я отправил)','envié','Pretérito indefinido yo от enviar — envié.','Действие завершилось вчера.','Используй форму envié.'),
        translate('Переведи: Я отправил ему сообщение.','Le envié un mensaje.',['Le envié un mensaje.'],'Le обозначает получателя.','Начни с косвенного местоимения Le.','Затем envié un mensaje.'),
        order('Составь: Не могли бы вы помочь мне?','¿Podría ayudarme?',['¿Podría','ayudarme?'],'Вежливая просьба с condicional.','Начни с ¿Podría.','Инфинитив ayudar + местоимение me.'),
        speak('Скажи: «Я подал заявку на новую должность».','He solicitado un puesto nuevo.',['He solicitado un puesto nuevo.','He solicitado un nuevo puesto.'],'Pretérito perfecto: he + solicitado.','Используй He solicitado.','Заверши un puesto nuevo.')
      ]}

      ,{title:'Привычки в прошлом и изменения',englishTitle:'Past habits and changes',grammar:'Imperfecto vs indefinido; solía + infinitivo; antes/ahora.',theory:'Pretérito imperfecto описывает привычки, фон и повторяющиеся действия в прошлом: Cuando era niño, jugaba al fútbol. Indefinido обозначает отдельное завершённое событие: Ayer jugué. Solía + infinitivo означает «раньше обычно»: Antes solía vivir aquí.',vocab:['antes — раньше','ahora — сейчас','solía — обычно раньше','cuando era niño — когда я был ребёнком','cada verano — каждое лето','de repente — внезапно','mientras — пока','la infancia — детство','acostumbrarse — привыкать','cambiar — меняться'],dialogue:'A: ¿Dónde vivías antes? — Где ты жил раньше?\nB: Vivía en un pueblo, pero hace dos años me mudé a la ciudad. — Я жил в деревне, но два года назад переехал в город.\nA: ¿Te gustaba el pueblo? — Тебе нравилась деревня?\nB: Sí, solía pasar mucho tiempo al aire libre. — Да, я обычно проводил много времени на свежем воздухе.',reading:'Cuando Laura era pequeña, vivía cerca del mar. Cada verano nadaba y jugaba con sus primos. Un día conoció a una familia nueva y se hicieron amigos. Ahora vive en Madrid, pero recuerda mucho su infancia.',exercises:[
        choice('Cuando era niño, ___ al fútbol todos los días.','jugaba',['jugué','jugaba','juego','jugaré'],'Imperfecto описывает привычку в прошлом.','Todos los días указывает на повторяемость.','Используй imperfecto jugaba.'),
        choice('Ayer ___ a mi mejor amigo.','vi',['veía','veo','vi','veré'],'Ayer указывает на завершённое событие.','Это один конкретный случай.','Используй indefinido vi.'),
        fill('Antes ___ vivir en un pueblo. (я обычно)','solía','Solía + infinitivo описывает прошлую привычку.','Нужно сказать «раньше обычно».','Используй solía перед vivir.'),
        translate('Переведи: Раньше я часто ездил к бабушке.','Antes iba a menudo a casa de mi abuela.',['Antes iba a menudo a casa de mi abuela.'],'Imperfecto для повторяющейся привычки.','Начни с Antes iba a menudo.','Заверши a casa de mi abuela.'),
        order('Составь: Когда я был ребёнком, я жил в Севилье.','Cuando era niño, vivía en Sevilla.',['Cuando','era','niño','vivía','en','Sevilla'],'Imperfecto описывает возраст и место проживания в прошлом.','Начни с Cuando era niño.','Затем vivía en Sevilla.'),
        speak('Скажи: «Раньше мы каждое лето путешествовали.','Antes viajábamos cada verano.',['Antes viajábamos cada verano.'],'Imperfecto от viajar для nosotros — viajábamos.','Используй Antes и imperfecto.','Заверши cada verano.')
      ]}

    ],
    fr: [
      {title:'Рассказывать о прошлом',englishTitle:'Talking about past events',grammar:'Passé composé avec avoir/être; accord du participe passé.',theory:'Passé composé образуется с avoir или être + participe passé. Большинство глаголов используют avoir: j’ai travaillé. Глаголы движения и возвратные часто используют être: je suis allé(e). С être причастие согласуется с подлежащим: elle est partie.',vocab:['hier — вчера','la semaine dernière — на прошлой неделе','j’ai vu — я видел','je suis allé — я ходил/ездил','fait — сделал','rencontrer — встречать','partir — уезжать','rester — оставаться','oublier — забывать','raconter — рассказывать'],dialogue:'A: Qu’est-ce que tu as fait hier? — Что ты делал вчера?\nB: Je suis allé au centre-ville et j’ai rencontré Paul. — Я ездил в центр и встретил Поля.\nA: Vous avez visité le musée? — Вы посетили музей?\nB: Oui, nous avons vu une exposition intéressante. — Да, мы посмотрели интересную выставку.',reading:'Samedi dernier, Claire est partie tôt. Elle est allée à Lyon en train et a visité le vieux quartier. Elle a pris des photos et a acheté un cadeau pour sa sœur.',exercises:[
        choice('Hier, je ___ au cinéma.','suis allé',['ai allé','suis allé','suis aller','vais allé'],'Aller использует être в passé composé.','Это глагол движения.','Форма: je suis allé.'),
        choice('Nous avons ___ un bon film.','vu',['voir','vois','vu','voyé'],'Voir → vu в participe passé.','После avons нужна форма причастия.','Запомни vu.'),
        fill('Elle est ___ à Paris. (уехала)','partie','Partir использует être, причастие согласуется с elle.','Женский род: -e.','Parti + e = partie.'),
        translate('Переведи: Я купил новую книгу.','J’ai acheté un nouveau livre.',['J’ai acheté un nouveau livre.'],'Acheter использует avoir.','Начни с J’ai.','Затем acheté un nouveau livre.'),
        order('Составь: Вчера мы гуляли в парке.','Hier, nous nous sommes promenés dans le parc.',['Hier','nous','nous','sommes','promenés','dans','le','parc'],'Se promener в passé composé использует être; nous promenés согласуется с nous.','Начни с Hier и используй возвратный глагол se promener.','Собери nous nous sommes promenés, затем добавь место dans le parc.'),
        speak('Скажи: «Она приехала поздно».','Elle est arrivée tard.',['Elle est arrivée tard.'],'Arriver использует être, женский род — arrivée.','Начни с Elle est.','Не забудь согласование -e.')
      ]},
      {title:'Будущее и планы',englishTitle:'Future plans and intentions',grammar:'Futur proche, futur simple, expressions de temps.',theory:'Futur proche: aller au présent + infinitif — ближайший план: je vais partir. Futur simple — прогноз или более отдалённое будущее: je partirai. Основа многих глаголов образуется от инфинитива, окончания: -ai, -as, -a, -ons, -ez, -ont.',vocab:['demain — завтра','la semaine prochaine — на следующей неделе','bientôt — скоро','prévoir — планировать','réserver — бронировать','le rendez-vous — встреча','le séjour — пребывание','partir — уезжать','je vais — я собираюсь','je pourrai — я смогу'],dialogue:'A: Qu’est-ce que tu vas faire demain? — Что ты собираешься делать завтра?\nB: Je vais visiter ma sœur. — Я собираюсь навестить сестру.\nA: Et l’été prochain? — А следующим летом?\nB: Je voyagerai en Italie. — Я буду путешествовать по Италии.',reading:'Le mois prochain, Hugo va déménager à Bordeaux. Il va chercher un appartement près de son travail. Il pense qu’il trouvera rapidement un logement.',exercises:[
        choice('Demain, je ___ visiter mes parents.','vais',['va','vais','allons','aller'],'Je + aller = vais.','Futur proche: aller + infinitif.','Для je используй vais.'),
        choice('L’année prochaine, nous ___ en France.','voyagerons',['voyageons','voyagerons','avons voyagé','voyager'],'Futur simple для будущего плана/прогноза.','Есть маркер l’année prochaine.','Voyager + ons для nous.'),
        fill('Tu ___ bientôt comprendre. (сможешь)','pourras','Pouvoir в futur simple для tu — pourras.','Нужно будущее время pouvoir.','Форма tu — pourras.'),
        translate('Переведи: Мы собираемся забронировать гостиницу.','Nous allons réserver un hôtel.',['Nous allons réserver un hôtel.'],'Aller au présent + infinitif.','Начни с Nous allons.','Затем réserver un hôtel.'),
        order('Составь: Завтра она будет работать дома.','Demain, elle travaillera à la maison.',['Demain','elle','travaillera','à','la','maison'],'Futur simple travailler → travaillera.','Начни с Demain.','Затем elle travaillera à la maison.'),
        speak('Скажи: «Я собираюсь начать новый курс».','Je vais commencer un nouveau cours.',['Je vais commencer un nouveau cours.'],'Futur proche.','Используй Je vais commencer.','Заверши un nouveau cours.')
      ]},
      {title:'Сравнения и описания',englishTitle:'Comparisons and descriptions',grammar:'Comparatif, superlatif, meilleur/mieux.',theory:'Сравнильная степень: plus…que (более), moins…que (менее), aussi…que (так же). Превосходная: le/la/les plus или moins. Bon → meilleur (прилагательное), bien → mieux (наречие).',vocab:['plus grand — больше/выше','moins cher — дешевле','aussi…que — такой же…как','meilleur — лучший','mieux — лучше (наречие)','le plus rapide — самый быстрый','la qualité — качество','le choix — выбор','comparer — сравнивать','pratique — удобный'],dialogue:'A: Tu préfères cette voiture? — Ты предпочитаешь эту машину?\nB: Oui, elle est moins chère et plus pratique. — Да, она дешевле и удобнее.\nA: Mais l’autre est plus rapide. — Но другая быстрее.\nB: C’est vrai, mais celle-ci est meilleure pour la ville. — Верно, но эта лучше для города.',reading:'Le train est souvent plus confortable que le bus. L’avion est le moyen le plus rapide, mais il est aussi plus cher. Le meilleur choix dépend de la distance et du budget.',exercises:[
        choice('Ce restaurant est ___ bon que l’autre.','meilleur',['plus bon','meilleur','mieux','le mieux'],'Bon образует сравнительную степень meilleur.','Сравниваются два ресторана.','Используй meilleur, не plus bon.'),
        choice('Elle parle français ___ que moi.','mieux',['meilleur','mieux','plus bon','bonne'],'Bien как наречие сравнивается через mieux.','Описывается действие parler.','Для наречия bien используй mieux.'),
        fill('Cette solution est aussi simple ___ l’autre.','que','Aussi…que выражает равенство.','После aussi + adjectif ставится que.','Вставь que.'),
        translate('Переведи: Это самый интересный музей.','C’est le musée le plus intéressant.',['C’est le musée le plus intéressant.'],'Superlatif: le plus + adjectif.','Начни с C’est le musée.','Затем le plus intéressant.'),
        order('Составь: Этот вариант дешевле другого.','Cette option est moins chère que l’autre.',['Cette','option','est','moins','chère','que','l’autre'],'Moins…que выражает меньшую степень.','Начни с Cette option est.','Затем moins chère que l’autre.'),
        speak('Скажи: «Велосипед медленнее машины».','Le vélo est plus lent que la voiture.',['Le vélo est plus lent que la voiture.'],'Plus lent que выражает сравнение по скорости.','Сравни два вида транспорта.','Используй Le vélo est plus lent que и назови второй транспорт.')
      ]},
      {title:'Здоровье и советы',englishTitle:'Health and giving advice',grammar:'Devoir, il faut, impératif, parce que.',theory:'Devoir + infinitif выражает необходимость или совет: tu dois te reposer. Il faut + infinitif — общее правило: il faut dormir. Императив используется для инструкций: repose-toi, prenez ce médicament. Parce que вводит причину.',vocab:['la santé — здоровье','la douleur — боль','la fièvre — температура','se reposer — отдыхать','le médicament — лекарство','il faut — нужно','devoir — быть должным','éviter — избегать','la pharmacie — аптека','le médecin — врач'],dialogue:'A: Je ne me sens pas bien. — Я плохо себя чувствую.\nB: Tu dois te reposer. — Тебе нужно отдохнуть.\nA: Il faut prendre un médicament? — Нужно принять лекарство?\nB: Demande conseil au médecin. — Спроси совета у врача.',reading:'Pour rester en bonne santé, il faut dormir suffisamment et faire du sport. Si tu as de la fièvre, tu dois te reposer. Ne prends pas de médicaments sans avis médical.',exercises:[
        choice('Tu ___ boire plus d’eau.','dois',['dois','doit','devons','devez'],'Devoir для tu — dois.','Это совет одному человеку.','Выбери форму dois.'),
        choice('Il ___ faire attention.','faut',['dois','faut','doivent','falloir'],'Безличная конструкция il faut.','Нужно выразить общее правило.','Используй il faut + infinitif.'),
        fill('Ne ___ pas ce médicament sans avis médical. (принимай)','prends','Отрицательный impératif от prendre — ne prends pas.','Это запрет.','Форма prends для tu.'),
        translate('Переведи: Тебе нужно обратиться к врачу.','Tu dois consulter un médecin.',['Tu dois consulter un médecin.'],'Devoir + infinitif.','Начни с Tu dois.','Затем consulter un médecin.'),
        order('Составь: Нужно регулярно заниматься спортом.','Il faut faire du sport régulièrement.',['Il','faut','faire','du','sport','régulièrement'],'Il faut + infinitif.','Начни с Il faut.','Затем faire du sport régulièrement.'),
        speak('Скажи: «Отдохни и пей воду».','Repose-toi et bois de l’eau.',['Repose-toi et bois de l’eau.'],'Два повелительных глагола.','Используй repose-toi и bois.','Соедини их через et.')
      ]},
      {title:'Работа и формальное общение',englishTitle:'Work and formal communication',grammar:'Conditionnel de politesse, pronoms indirects, pour/depuis.',theory:'Conditionnel présent используется для вежливых просьб: Pourriez-vous…? Je voudrais… . Косвенные местоимения lui/leur заменяют получателя: Je lui envoie un message. Depuis + présent описывает действие, начавшееся в прошлом и продолжающееся сейчас: Je travaille ici depuis deux ans.',vocab:['le poste — должность','le salaire — зарплата','le délai — срок','la candidature — заявка','l’entretien — собеседование','envoyer — отправлять','pourriez-vous — не могли бы вы','depuis — с/уже в течение','le collègue — коллега','la réunion — встреча'],dialogue:'A: Pourriez-vous m’envoyer le document? — Не могли бы вы отправить мне документ?\nB: Bien sûr, je vous l’envoie cet après-midi. — Конечно, отправлю его вам сегодня днём.\nA: Merci beaucoup. — Большое спасибо.\nB: Je vous en prie. — Не за что.',reading:'Sophie travaille dans une entreprise depuis trois ans. Elle souhaite changer de poste et prépare sa candidature. Elle a demandé à son collègue de relire sa lettre avant l’entretien.',exercises:[
        choice('Je ___ un poste dans cette entreprise.','voudrais',['veux','voudrais','voulu','voudrai'],'Conditionnel de politesse: je voudrais.','Это вежливое выражение желания.','Выбери conditionnel voudrais.'),
        choice('Je ___ envoie le rapport demain.','lui',['le','lui','la','les'],'Lui заменяет получателя «ему/ей».','Отправляю кому? Коллеге.','Используй косвенное местоимение lui.'),
        fill('Je travaille ici ___ deux ans.','depuis','Depuis + présent для продолжающегося периода.','Работа продолжается сейчас.','Используй depuis перед длительностью.'),
        translate('Переведи: Не могли бы вы повторить вопрос?','Pourriez-vous répéter la question?',['Pourriez-vous répéter la question?'],'Вежливая просьба через conditionnel.','Начни с Pourriez-vous.','Затем répéter la question.'),
        order('Составь: Я отправлю ему письмо сегодня.','Je lui enverrai un courriel aujourd’hui.',['Je','lui','enverrai','un','courriel','aujourd’hui'],'Lui стоит перед глаголом; futur simple от envoyer — enverrai.','Начни с Je lui.','Затем enverrai un courriel aujourd’hui.'),
        speak('Скажи: «Я работаю здесь уже пять лет».','Je travaille ici depuis cinq ans.',['Je travaille ici depuis cinq ans.'],'Depuis показывает период, продолжающийся сейчас.','Используй présent travaille.','Заверши depuis cinq ans.')
      ]}

      ,{title:'Путешествия и городская среда',englishTitle:'Travel and getting around',grammar:'Pronoms y/en, impératif, prépositions de lieu and asking for directions.',theory:'Y заменяет место или конструкцию с à: J’y vais. En заменяет количество или конструкцию с de: J’en ai deux. Императив используется для инструкций: prenez la deuxième rue, tournez à gauche. Для маршрута полезны au bout de, en face de, à côté de.',vocab:['le carrefour — перекрёсток','le quartier — район','tout droit — прямо','à gauche — налево','à droite — направо','en face de — напротив','au bout de — в конце','y — туда/там','en — оттуда/этого','se déplacer — передвигаться'],dialogue:'A: Excusez-moi, comment aller à la gare? — Извините, как пройти к вокзалу?\nB: Allez tout droit, puis tournez à gauche. — Идите прямо, затем поверните налево.\nA: C’est loin d’ici? — Это далеко отсюда?\nB: Non, vous y serez dans cinq minutes. — Нет, вы будете там через пять минут.',reading:'Pour visiter le vieux quartier, prenez le métro jusqu’à la station centrale. Sortez de la station et allez tout droit. La place se trouve en face de la mairie, au bout de la rue.',exercises:[
        choice('La banque est en face ___ la poste.','de',['à','de','du','en'],'En face de — напротив.','Это устойчивый предлог места.','После en face всегда используется de.'),
        choice('Vous ___ trouverez facilement.','y',['en','y','le','lui'],'Y заменяет место, о котором уже говорили.','Здесь значение «найдёте там».','Используй местоимение y.'),
        fill('Tournez ___ gauche au prochain carrefour.','à','Устойчивое выражение à gauche.','Направление поворота налево.','Вставь предлог à.'),
        translate('Переведи: Идите прямо до площади.','Allez tout droit jusqu’à la place.',['Allez tout droit jusqu’à la place.'],'Императив allez + tout droit.','Начни с Allez tout droit.','Заверши jusqu’à la place.'),
        order('Составь: Музей находится рядом с вокзалом.','Le musée se trouve à côté de la gare.',['Le','musée','se','trouve','à','côté','de','la','gare'],'À côté de — рядом с.','Начни с Le musée se trouve.','Заверши à côté de la gare.'),
        speak('Скажи: «Я туда поеду на автобусе».','J’y vais en bus.',['J’y vais en bus.','Je vais y aller en bus.'],'Y заменяет направление/место.','Используй J’y vais.','Заверши en bus.')
      ]}

    ],
    zh: [
      {title:'Время и распорядок дня',englishTitle:'Time and daily routine',grammar:'了 для завершённого действия; 点、分、半; последовательность действий.',theory:'Время обычно ставится перед глаголом: 我七点起床。了 может обозначать завершённое действие или изменение ситуации: 我吃了饭。Для времени: 七点半 — половина восьмого, 差五分八点 — без пяти восемь. Последовательность можно связывать словами 然后 и 后来.',vocab:['起床 — вставать','睡觉 — спать','已经 — уже','刚才 — только что','然后 — затем','半 — половина','分钟 — минута','每天 — каждый день','迟到 — опаздывать','休息 — отдыхать'],dialogue:'A: 你每天几点起床？ — Во сколько ты встаёшь каждый день?\nB: 我七点半起床。 — Я встаю в половине восьмого.\nA: 你吃早饭了吗？ — Ты позавтракал?\nB: 吃了，然后去上班。 — Да, потом иду на работу.',reading:'小王每天七点起床，七点半吃早饭。然后他坐地铁去公司。晚上六点下班以后，他常常运动半个小时。',exercises:[
        choice('我每天七点___。','起床',['起床','睡觉','昨天','分钟'],'起床 — вставать.','В предложении ежедневный распорядок.','Выбери действие, которое происходит утром.'),
        choice('现在七点___。 (7:30)','半',['分','半','刻','点'],'半 после часа обозначает половину часа.','Нужно сказать 7:30.','Используй 七点半.'),
        fill('我吃饭___。 (уже поел)','了','了 отмечает завершённое действие.','Действие уже завершилось.','Добавь частицу 了 после глагольной группы.'),
        translate('Переведи: Я каждый день встаю в семь часов.','我每天七点起床。',['我每天七点起床。','我每天七点起床'],'Время ставится перед глаголом.','Порядок: 我 + 每天 + 七点 + 起床.','Не забудь 每天.'),
        order('Составь: Сначала я завтракаю, потом иду на работу.','我先吃早饭，然后去上班。',['我','先','吃','早饭','然后','去','上班'],'先…然后… обозначает последовательность.','Начни с 我先.','Затем 然后去上班.'),
        speak('Произнеси: «Я вчера отдыхал дома».','我昨天在家休息了。',['我昨天在家休息了。','我昨天在家休息了'],'Вчера — 昨天; отдыхать — 休息.','Начни с 我昨天.','Добавь 在家休息了.')
      ]},
      {title:'Покупки и количество',englishTitle:'Shopping and quantities',grammar:'Measure words, 比 comparisons, 还是/或者.',theory:'В китайском перед существительным обычно нужен счётный классификатор: 一个苹果, 两本书, 三杯茶. 比 используется для сравнения: 这个比那个贵。В вопросах выбора 还是, в утверждениях с альтернативами 或者.',vocab:['便宜 — дешёвый','贵 — дорогой','合适 — подходящий','一共 — всего','块 — юань (разг.)','件 — классификатор одежды','双 — пара','颜色 — цвет','试 — примерять/пробовать','还是 — или (вопрос выбора)'],dialogue:'A: 这件衣服多少钱？ — Сколько стоит эта одежда?\nB: 一百块。 — Сто юаней.\nA: 有便宜一点的吗？ — Есть что-нибудь подешевле?\nB: 这件比那件便宜。 — Эта вещь дешевле той.',reading:'小李去商店买衣服。他试了两件衬衫，觉得蓝色的更合适。最后他买了一件蓝衬衫和一双鞋，一共三百块。',exercises:[
        choice('两___书','本',['个','本','杯','件'],'本 — классификатор для книг.','Существительное 书 — книга.','Выбери счётное слово для книг.'),
        choice('这个比那个___。','便宜',['便宜','便宜的','很便宜比','贵的'],'比 вводит сравнение, затем прилагательное.','Нужно сказать «дешевле».','Поставь прилагательное после 比那个.'),
        fill('我买了三___苹果。 (три яблока)','个','个 — универсальный классификатор для отдельных предметов.','苹果 — исчисляемый предмет.','Используй 三个苹果.'),
        translate('Переведи: Эта книга дороже той.','这本书比那本书贵。',['这本书比那本书贵。','这本书比那本书贵'],'比 + объект сравнения + прилагательное.','Начни с 这本书比那本书.','Заверши 贵.'),
        order('Составь: Ты хочешь чай или кофе?','你想喝茶还是咖啡？',['你','想','喝','茶','还是','咖啡？'],'Вопрос выбора использует 还是.','Начни с 你想喝.','Поставь 还是 между вариантами.'),
        speak('Скажи: «Я хочу купить две чашки чая».','我想买两杯茶。',['我想买两杯茶。','我想买两杯茶'],'两杯茶 — две чашки чая.','Используй 我想买.','Счётное слово 杯 перед 茶.')
      ]},
      {title:'Место и направление',englishTitle:'Places and directions',grammar:'在, 从, 到, 往; локативы 里/外/前/后/旁边.',theory:'在 обозначает местонахождение: 我在学校。Отправная точка — 从, направление/пункт назначения — 到. 往 указывает направление движения. Локативы ставятся после существительного: 学校旁边, 房子里面. Вопрос о пути: 怎么走？',vocab:['旁边 — рядом','附近 — поблизости','里面 — внутри','外面 — снаружи','前面 — впереди','后面 — позади','从 — от/из','到 — до/в','往 — по направлению к','路口 — перекрёсток'],dialogue:'A: 请问，银行怎么走？ — Скажите, как пройти к банку?\nB: 一直往前走，在路口左转。 — Идите прямо и на перекрёстке поверните налево.\nA: 银行在超市旁边吗？ — Банк рядом с супермаркетом?\nB: 对，就在旁边。 — Да, прямо рядом.',reading:'学校附近有一个公园。从学校出来，往右走五分钟就到了。公园在银行的后面，超市的旁边。',exercises:[
        choice('银行在超市___。 (рядом)','旁边',['里面','旁边','昨天','一起'],'旁边 — рядом.','Нужно указать положение объекта.','Выбери локатив «рядом».'),
        choice('请一直往___走。','前',['前','后','里','外'],'往前走 — идти вперёд.','Инструкция движения прямо.','Используй 前.'),
        fill('我___学校到家。 (из школы домой)','从','从 указывает исходную точку.','Речь о маршруте от школы.','Поставь 从 перед 学校.'),
        translate('Переведи: Банк находится рядом с больницей.','银行在医院旁边。',['银行在医院旁边。','银行在医院旁边'],'在 + место + 旁边.','Начни с 银行在医院.','Заверши 旁边.'),
        order('Составь: Идите прямо, затем поверните направо.','一直往前走，然后向右转。',['一直','往前','走','然后','向右','转'],'然后 связывает последовательные инструкции.','Начни с 一直往前走.','Затем 然后向右转.'),
        speak('Скажи: «Мой дом находится рядом со школой».','我家在学校旁边。',['我家在学校旁边。','我家在学校旁边'],'在…旁边 — находиться рядом.','Начни с 我家在.','Добавь 学校旁边.')
      ]},
      {title:'Погода и самочувствие',englishTitle:'Weather and how you feel',grammar:'比较程度: 很/太/有点儿; 因为…所以….',theory:'很 часто связывает подлежащее с прилагательным: 今天很冷. 太…了 усиливает степень: 太热了. 有点儿 обычно перед прилагательным с оттенком нежелательного: 有点儿累. Причина и результат: 因为…所以….',vocab:['天气 — погода','晴天 — солнечно','阴天 — пасмурно','刮风 — ветрено','下雨 — идти (о дожде)','感冒 — простудиться','舒服 — комфортно','有点儿 — немного','所以 — поэтому','因为 — потому что'],dialogue:'A: 今天天气怎么样？ — Какая сегодня погода?\nB: 有点儿冷，还刮风。 — Немного холодно, ещё и ветрено.\nA: 你不舒服吗？ — Ты плохо себя чувствуешь?\nB: 是的，因为我感冒了。 — Да, потому что я простудился.',reading:'今天是阴天，还下雨。小王觉得有点儿冷，所以他穿了外套。他不想出去，准备在家休息。',exercises:[
        choice('今天太热___！','了',['吗','的','了','呢'],'太…了 усиливает степень.','Это эмоциональная оценка «слишком жарко».','Заверши конструкцию частицей 了.'),
        choice('我___累，想休息一下。','有点儿',['很有','有点儿','太的','一点是'],'有点儿累 — немного устал.','Нужна умеренная степень.','Используй 有点儿 перед прилагательным.'),
        fill('因为下雨，___我不出去。','所以','因为…所以… — причина и результат.','Вторая часть — следствие.','Поставь 所以 перед результатом.'),
        translate('Переведи: Сегодня немного холодно.','今天有点儿冷。',['今天有点儿冷。','今天有点儿冷'],'有点儿 + прилагательное.','Начни с 今天.','Затем 有点儿冷.'),
        order('Составь: Потому что я простудился, поэтому я дома отдыхаю.','因为我感冒了，所以我在家休息。',['因为','我','感冒','了','所以','我','在家','休息'],'Пара 因为…所以….','Начни с 因为我感冒了.','Затем 所以我在家休息.'),
        speak('Скажи: «Сегодня солнечно и очень тепло».','今天天气晴朗，很暖和。',['今天天气晴朗，很暖和。','今天天气晴朗很暖和'],'晴朗 — солнечно/ясно; 暖和 — тепло.','Начни с 今天.','Добавь 天气晴朗 и 很暖和.')
      ]},
      {title:'Опыт и повседневные события',englishTitle:'Experiences and everyday events',grammar:'过 для опыта, 正在 для процесса, 先…再… для последовательности.',theory:'过 после глагола показывает опыт: 我去过北京 — я бывал в Пекине. 正在 перед глаголом показывает действие в процессе: 我正在学习. 先…再… задаёт порядок действий: 先吃饭，再学习. Не смешивайте 过 (опыт) и 了 (конкретное завершённое действие).',vocab:['去过 — бывал','看过 — смотрел/видел (опыт)','正在 — прямо сейчас','以前 — раньше','以后 — потом/в будущем','参加 — участвовать','比赛 — соревнование','旅行 — путешествовать','第一次 — впервые','已经 — уже'],dialogue:'A: 你去过中国吗？ — Ты бывал в Китае?\nB: 去过一次。 — Был один раз.\nA: 你现在在做什么？ — Что ты сейчас делаешь?\nB: 我正在准备旅行。 — Я сейчас готовлюсь к поездке.',reading:'小安以前没参加过比赛。这个星期他正在练习跑步。周末他要参加第一次比赛，希望能跑得很好。',exercises:[
        choice('我去___北京两次。','过',['了','过','着','在'],'过 обозначает жизненный опыт.','Речь о том, что бывал дважды.','Поставь частицу опыта 过.'),
        choice('他___看书呢。','正在',['已经','正在','以前','过'],'正在 показывает процесс прямо сейчас.','Действие происходит в данный момент.','Используй 正在 перед глаголом.'),
        fill('我以前没参加___比赛。','过','没…过 обозначает отсутствие опыта.','Речь о том, чего раньше не делал.','Добавь 过 после глагольной группы.'),
        translate('Переведи: Я уже смотрел этот фильм.','我看过这部电影。',['我看过这部电影。','我看过这部电影'],'过 показывает опыт просмотра.','Начни с 我看过.','Добавь 这部电影.'),
        order('Составь: Сначала я ем, потом учусь.','我先吃饭，再学习。',['我','先','吃饭','再','学习'],'先…再… задаёт последовательность.','Начни с 我先吃饭.','Затем 再学习.'),
        speak('Скажи: «Я сейчас готовлюсь к экзамену».','我正在准备考试。',['我正在准备考试。','我正在准备考试'],'正在 + глагол показывает процесс.','Используй 我正在.','Заверши 准备考试.')
      ]},
      {title:'Мнение и объяснение причин',englishTitle:'Opinions and explaining reasons',grammar:'觉得, 认为, 应该; 因为…所以…; 但是/虽然.',theory:'觉得 часто вводит личное ощущение или мнение: 我觉得很好. 认为 — более формальное «считать». 应该 выражает совет или ожидание. 虽然…但是… — уступительная конструкция «хотя…, но…».',vocab:['觉得 — считать/чувствовать','认为 — полагать','应该 — следует','当然 — конечно','其实 — на самом деле','虽然 — хотя','但是 — но','重要 — важный','方便 — удобный','问题 — проблема/вопрос'],dialogue:'A: 你觉得网上学习怎么样？ — Что ты думаешь об онлайн-обучении?\nB: 我觉得很方便，但是需要自觉。 — Думаю, это удобно, но нужна самодисциплина.\nA: 虽然有点儿难，你还喜欢吗？ — Хотя немного трудно, тебе всё равно нравится?\nB: 当然，我认为很有用。 — Конечно, я считаю это очень полезным.',reading:'我认为学习语言很重要。虽然每天练习有点儿累，但是进步很快。我觉得听和说特别有用，所以我每天都练习。',exercises:[
        choice('我___这个办法很好。','觉得',['觉得','天气','因为','旁边'],'觉得 вводит личное мнение.','Нужно сказать «я считаю».','Выбери глагол мнения 觉得.'),
        choice('虽然很忙，___他每天学习。','但是',['所以','但是','因为','然后'],'虽然…但是… — хотя…, но….','Это уступительная конструкция.','После 虽然 части обычно идёт 但是.'),
        fill('你___早点儿休息。 (следует)','应该','应该 выражает совет.','Нужно дать рекомендацию.','Поставь модальный глагол 应该.'),
        translate('Переведи: Я считаю, что это очень важно.','我认为这很重要。',['我认为这很重要。','我觉得这很重要。'],'认为/觉得 вводит мнение.','Начни с 我认为.','Заверши 这很重要.'),
        order('Составь: Хотя трудно, но я хочу попробовать.','虽然很难，但是我想试试。',['虽然','很难','但是','我','想','试试'],'虽然…但是… вводит уступку.','Начни с 虽然很难.','Затем 但是我想试试.'),
        speak('Скажи: «Я думаю, что практика очень полезна».','我觉得练习很有用。',['我觉得练习很有用。','我认为练习很有用。'],'觉得/认为 — выражение мнения.','Начни с 我觉得.','Заверши 练习很有用.')
      ]}
    ]
  };
  Object.entries(a2Packs).forEach(([language,units])=>{
    catalog[language]=catalog[language]||{};
    const level=language==='zh'?'HSK 2':'A2';
    catalog[language][level]=units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери перевод.',audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Узнай знакомое слово и определи тему.',
        hint2:'Слушай выражение целиком и сопоставь его с контекстом.'
      }));
      return {...unit,lessonGuide:makeTextbookGuide(language,level,unit),id:language+'_'+level.toLowerCase().replace(' ','_')+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:language+'_'+level.toLowerCase().replace(' ','_')+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  });

  const b1Packs = {
    de: [
      {title:'Рассказы и временные связи',englishTitle:'Narratives and time relationships',grammar:'Präteritum, Perfekt, Plusquamperfekt; nachdem/bevor/während.',theory:'В рассказах письменный Präteritum часто используется с sein, haben и модальными глаголами, а также в повествовании: Er war müde. Perfekt типичен для разговорной речи. Plusquamperfekt показывает действие, которое произошло раньше другого прошлого: Nachdem ich gegessen hatte, ging ich spazieren. В придаточном глагол стоит в конце.',vocab:['nachdem — после того как','bevor — прежде чем','während — пока','sobald — как только','die Erinnerung — воспоминание','der Vorfall — происшествие','schließlich — наконец','zuvor — прежде','inzwischen — тем временем','sich erinnern — вспоминать'],dialogue:'A: Warum warst du gestern so müde? — Почему ты вчера был таким уставшим?\nB: Ich hatte die ganze Nacht gearbeitet. — Я работал всю ночь.\nA: Und was hast du danach gemacht? — А что ты делал потом?\nB: Nachdem ich gefrühstückt hatte, bin ich schlafen gegangen. — После завтрака я пошёл спать.',reading:'Als Nina am Bahnhof ankam, war der Zug bereits abgefahren. Sie hatte die Abfahrtszeit falsch gelesen. Nachdem sie ein neues Ticket gekauft hatte, wartete sie eine Stunde auf den nächsten Zug.',exercises:[
        choice('Nachdem er gegessen ___, ging er spazieren.','hatte',['hat','hatte','hat gehabt','haben'],'Plusquamperfekt: hatte + Partizip II.','Действие еды произошло раньше прогулки.','Используй hatte gegessen.'),
        choice('Bevor ich das Haus verließ, ___ ich die Fenster geschlossen.','hatte',['habe','hatte','bin','werde'],'Более раннее действие — Plusquamperfekt.','Сначала закрыл окна, затем вышел.','Нужна форма hatte.'),
        fill('Während sie lernte, ___ ihr Bruder Musik. (слушал)','hörte','Präteritum от hören для er — hörte.','Фоновое действие в повествовании.','Используй Präteritum hörte.'),
        translate('Переведи: Когда я приехал, они уже ушли.','Als ich ankam, waren sie schon gegangen.',['Als ich ankam, waren sie schon gegangen.'],'Plusquamperfekt показывает, что уход произошёл раньше.','Начни с Als ich ankam.','Затем waren sie schon gegangen.'),
        order('Составь: После того как мы закончили, мы поехали домой.','Nachdem wir fertig waren, fuhren wir nach Hause.',['Nachdem','wir','fertig','waren','fuhren','wir','nach','Hause'],'После nachdem глагол в придаточном уходит в конец.','Начни с Nachdem wir fertig waren.','Главная часть: fuhren wir nach Hause.'),
        speak('Скажи: «Я не смог прийти, потому что заболел».','Ich konnte nicht kommen, weil ich krank geworden war.',['Ich konnte nicht kommen, weil ich krank geworden war.'],'Plusquamperfekt в придаточном объясняет предшествующую причину.','Используй konnte nicht kommen.','После weil глагол в конец: geworden war.')
      ]},
      {title:'Относительные предложения и детали',englishTitle:'Relative clauses and detailed descriptions',grammar:'Relativpronomen der/die/das; падежи в относительных предложениях.',theory:'Relativsatz уточняет существительное и отделяется запятыми. Род и число относительного местоимения определяются существительным, а падеж — ролью внутри придаточного: Der Mann, der hier wohnt…; Die Frau, mit der ich spreche… . Глагол относительного предложения ставится в конец.',vocab:['derjenige — тот, кто','diejenige — та, кто','wessen — чей','dessen — которого/чей','worüber — о чём','womit — чем/с помощью чего','die Eigenschaft — качество','die Voraussetzung — условие','die Umgebung — окружение','die Gelegenheit — возможность'],dialogue:'A: Kennst du die Frau, die nebenan wohnt? — Ты знаешь женщину, которая живёт по соседству?\nB: Ja, das ist die Kollegin, mit der ich zusammenarbeite. — Да, это коллега, с которой я работаю.\nA: Ist das der Mann, dessen Auto vor dem Haus steht? — Это мужчина, чья машина стоит перед домом?\nB: Genau. — Именно.',reading:'Das ist das Projekt, an dem unser Team seit Monaten arbeitet. Die Kollegin, deren Idee am Anfang ungewöhnlich schien, hat inzwischen eine Lösung gefunden, die alle überzeugt.',exercises:[
        choice('Das ist der Mann, ___ hier arbeitet.','der',['den','der','dem','dessen'],'Мужской род, Nominativ в придаточном.','Мужчина сам выполняет действие arbeitet.','Используй der.'),
        choice('Die Frau, mit ___ ich spreche, ist Ärztin.','der',['die','der','den','deren'],'После mit требуется Dativ.','Mit управляет Dativ.','Dativ женского рода — der.'),
        fill('Das ist das Buch, ___ ich gestern gekauft habe.','das','Buch — средний род, Akkusativ.','Книга является объектом gekauft habe.','Используй das.'),
        translate('Переведи: Это коллега, с которой я работаю.','Das ist die Kollegin, mit der ich arbeite.',['Das ist die Kollegin, mit der ich arbeite.'],'Mit + Dativ, женский род — der.','Начни с Das ist die Kollegin.','Затем mit der ich arbeite.'),
        order('Составь: Я ищу квартиру, которая находится в центре.','Ich suche eine Wohnung, die im Zentrum liegt.',['Ich','suche','eine','Wohnung','die','im','Zentrum','liegt'],'Относительное предложение уточняет Wohnung.','Начни с Ich suche eine Wohnung.','В конце придаточного поставь liegt.'),
        speak('Скажи: «Это человек, чья идея нам помогла».','Das ist die Person, deren Idee uns geholfen hat.',['Das ist die Person, deren Idee uns geholfen hat.'],'Deren указывает на принадлежность женского рода.','Используй deren Idee.','В конце придаточного: geholfen hat.')
      ]},
      {title:'Пассивный залог и формальные процессы',englishTitle:'Passive voice and formal processes',grammar:'Vorgangspassiv, Zustandspassiv, werden + Partizip II.',theory:'Vorgangspassiv описывает процесс: Der Bericht wird geschrieben. В прошедшем: wurde geschrieben. Zustandspassiv с sein описывает результат: Die Tür ist geschlossen. В формальных текстах пассив помогает сосредоточиться на процессе, а не на исполнителе.',vocab:['der Antrag — заявление','bearbeiten — обрабатывать','genehmigen — одобрять','ablehnen — отклонять','die Vorschrift — предписание','die Maßnahme — мера','durchführen — проводить','die Behörde — ведомство','die Frist — срок','der Bescheid — официальное решение'],dialogue:'A: Ist mein Antrag schon bearbeitet worden? — Моё заявление уже обработали?\nB: Ja, er wurde gestern geprüft. — Да, его проверили вчера.\nA: Wann wird die Entscheidung mitgeteilt? — Когда сообщат решение?\nB: Sie wird Ihnen schriftlich zugeschickt. — Его отправят вам письменно.',reading:'Die neuen Vorschriften wurden im letzten Monat veröffentlicht. Alle Anträge werden sorgfältig geprüft. Sobald eine Entscheidung getroffen worden ist, wird der Antragsteller schriftlich informiert.',exercises:[
        choice('Der Antrag ___ morgen bearbeitet.','wird',['wird','hat','ist','war'],'Vorgangspassiv Präsens: werden + Partizip II.','Речь о процессе в будущем/настоящем.','Используй wird bearbeitet.'),
        choice('Die Entscheidung ___ gestern getroffen.','wurde',['wird','wurde','hat','ist'],'Präteritum Passiv: wurde + Partizip II.','Есть маркер gestern.','Используй wurde getroffen.'),
        fill('Die Dokumente sind bereits ___ worden. (проверены)','geprüft','Perfekt Passiv: sein + Partizip II + worden.','Нужна форма Partizip II от prüfen.','Вставь geprüft.'),
        translate('Переведи: Заявление будет отправлено завтра.','Der Antrag wird morgen geschickt.',['Der Antrag wird morgen geschickt.'],'werden + Partizip II.','Начни с Der Antrag wird.','Заверши morgen geschickt.'),
        order('Составь: Все документы проверяются сотрудниками.','Alle Dokumente werden von den Mitarbeitern geprüft.',['Alle','Dokumente','werden','von','den','Mitarbeitern','geprüft'],'Vorgangspassiv с von для исполнителя.','Начни с Alle Dokumente werden.','В конце поставь geprüft.'),
        speak('Скажи: «Новые правила были опубликованы вчера».','Die neuen Regeln wurden gestern veröffentlicht.',['Die neuen Regeln wurden gestern veröffentlicht.'],'Präteritum Passiv.','Используй wurden.','Заверши gestern veröffentlicht.')
      ]},
      {title:'Гипотезы и вежливые предложения',englishTitle:'Hypotheticals and polite suggestions',grammar:'Konjunktiv II, würde + Infinitiv, hätte/wäre/könnte.',theory:'Konjunktiv II выражает гипотезу, желание, совет и вежливую просьбу: Wenn ich mehr Zeit hätte, würde ich reisen. Для sein/haben и модальных глаголов есть собственные формы: wäre, hätte, könnte. В условных предложениях würde обычно стоит в главной части.',vocab:['wäre — был бы','hätte — имел бы','könnte — мог бы','würde — сделал бы','der Vorschlag — предложение','die Möglichkeit — возможность','an deiner Stelle — на твоём месте','vorausgesetzt — при условии','ansonsten — иначе','empfehlen — рекомендовать'],dialogue:'A: Was würdest du an meiner Stelle tun? — Что бы ты сделал на моём месте?\nB: Ich würde zuerst mit dem Chef sprechen. — Я бы сначала поговорил с начальником.\nA: Und wenn er nicht zustimmen würde? — А если бы он не согласился?\nB: Dann könnte man eine andere Lösung suchen. — Тогда можно было бы поискать другое решение.',reading:'Wenn ich mehr Freizeit hätte, würde ich einen Sprachkurs besuchen. An deiner Stelle würde ich mich zuerst informieren. Es wäre außerdem sinnvoll, verschiedene Angebote zu vergleichen.',exercises:[
        choice('Wenn ich mehr Geld ___, würde ich reisen.','hätte',['habe','hatte','hätte','haben'],'Konjunktiv II от haben — hätte.','Это гипотетическая ситуация.','Используй форму hätte.'),
        choice('An deiner Stelle ___ ich den Vertrag lesen.','würde',['werde','würde','wurde','bin'],'Совет в гипотетической форме: würde + Infinitiv.','«На твоём месте я бы…».','Выбери würde.'),
        fill('Das ___ eine gute Idee. (было бы)','wäre','Konjunktiv II от sein — wäre.','Нужно выразить гипотезу.','Вставь wäre.'),
        translate('Переведи: Я бы хотел задать вопрос.','Ich würde gern eine Frage stellen.',['Ich würde gern eine Frage stellen.'],'Вежливое желание через würde gern.','Начни с Ich würde gern.','Заверши eine Frage stellen.'),
        order('Составь: Если бы у меня было время, я бы помог.','Wenn ich Zeit hätte, würde ich helfen.',['Wenn','ich','Zeit','hätte','würde','ich','helfen'],'Wenn + Konjunktiv II, затем würde + Infinitiv.','Начни с Wenn ich Zeit hätte.','Главная часть: würde ich helfen.'),
        speak('Скажи: «Не могли бы вы мне помочь?»','Könnten Sie mir bitte helfen?',['Könnten Sie mir bitte helfen?'],'Вежливая просьба через könnten.','Поставь Könnten в начало.','Заверши mir bitte helfen.')
      ]},
      {title:'Причины, последствия и аргументация',englishTitle:'Reasons, consequences and argumentation',grammar:'Konsekutivsätze, obwohl/trotzdem, indem, sodass.',theory:'Чтобы строить сложную аргументацию, используйте sodass для результата, indem для способа, obwohl для уступки. Trotzdem — наречие, после которого глагол стоит на втором месте. Deshalb/folglich вводят следствие. Следите за порядком слов: союз в придаточном отправляет глагол в конец.',vocab:['sodass — так что','indem — тем что/посредством','folglich — следовательно','dennoch — тем не менее','der Zusammenhang — связь','die Auswirkung — влияние','die Ursache — причина','die Folge — последствие','berücksichtigen — учитывать','vermeiden — избегать'],dialogue:'A: Warum wurde der Termin verschoben? — Почему встречу перенесли?\nB: Weil mehrere Teilnehmer krank waren. — Потому что несколько участников заболели.\nA: Können wir das künftig vermeiden? — Можем ли мы избежать этого в будущем?\nB: Ja, indem wir einen Ersatztermin einplanen. — Да, предусмотрев запасную дату.',reading:'Die Firma hat ihre Arbeitsabläufe verändert, sodass die Kommunikation schneller geworden ist. Obwohl die Umstellung zunächst schwierig war, konnten dadurch mehrere Probleme vermieden werden.',exercises:[
        choice('Er lernte jeden Tag, ___ er die Prüfung bestand.','sodass',['obwohl','sodass','indem','während'],'Sodass вводит результат.','Вторая часть — следствие ежедневной учёбы.','Используй союз результата sodass.'),
        choice('Sie verbesserte ihr Deutsch, ___ sie jeden Tag las.','indem',['sodass','obwohl','indem','trotzdem'],'Indem объясняет способ действия.','Как именно улучшила немецкий?','Выбери союз способа indem.'),
        fill('___ es regnete, gingen wir spazieren. (хотя)','Obwohl','Obwohl вводит уступительное придаточное.','Дождь не помешал прогулке.','Вставь obwohl.'),
        translate('Переведи: Несмотря на трудности, проект был успешным.','Trotz der Schwierigkeiten war das Projekt erfolgreich.',['Trotz der Schwierigkeiten war das Projekt erfolgreich.','Obwohl es Schwierigkeiten gab, war das Projekt erfolgreich.'],'Trotz + Genitiv или obwohl + придаточное.','Начни с Trotz der Schwierigkeiten.','Затем war das Projekt erfolgreich.'),
        order('Составь: Он объяснил всё так, что все поняли.','Er erklärte alles, sodass alle es verstanden.',['Er','erklärte','alles','sodass','alle','es','verstanden'],'Sodass вводит результат.','Начни с Er erklärte alles.','В придаточном глагол verstanden в конце.'),
        speak('Скажи: «Мы можем сэкономить время, планируя заранее».','Wir können Zeit sparen, indem wir im Voraus planen.',['Wir können Zeit sparen, indem wir im Voraus planen.'],'Indem вводит способ действия.','Начни с Wir können Zeit sparen.','Заверши indem wir im Voraus planen.')
      ]}
    ],
    es: [
      {title:'Прошлые события и фон',englishTitle:'Past events and background',grammar:'Imperfecto vs indefinido; pluscuamperfecto; mientras/cuando.',theory:'Imperfecto описывает фон, привычки и длительные состояния; indefinido — отдельные завершённые события. Pluscuamperfecto (había + participio) показывает, что действие произошло раньше другого прошлого: Cuando llegué, ya habían salido. Сочетайте времена, чтобы строить связный рассказ.',vocab:['mientras — пока','de repente — внезапно','ya había — уже было','solía — обычно раньше','el recuerdo — воспоминание','la ocasión — случай','darse cuenta — осознавать','ocurrir — происходить','finalmente — наконец','anteriormente — ранее'],dialogue:'A: ¿Qué pasó ayer? — Что случилось вчера?\nB: Estaba caminando cuando empezó a llover. — Я шёл, когда начался дождь.\nA: ¿Llevabas paraguas? — У тебя был зонт?\nB: No, lo había dejado en casa. — Нет, я оставил его дома.',reading:'Cuando Marta llegó a la estación, el tren ya había salido. Había salido de casa con tiempo, pero había olvidado la cartera. Mientras volvía a buscarla, perdió el tren.',exercises:[
        choice('Cuando llegué, ellos ya ___.','habían salido',['salieron','han salido','habían salido','salían'],'Pluscuamperfecto — действие раньше другого прошлого.','Они ушли до моего прихода.','Используй habían + participio.'),
        choice('Yo ___ cuando sonó el teléfono.','estaba durmiendo',['dormí','estaba durmiendo','he dormido','duermo'],'Imperfecto описывает процесс, прерванный событием.','Звонок прервал сон.','Используй estaba + gerundio.'),
        fill('Mientras nosotros ___, empezó a nevar. (говорили)','hablábamos','Imperfecto для фонового действия.','Mientras вводит длительный процесс.','Форма nosotros — hablábamos.'),
        translate('Переведи: Когда я приехал, она уже поела.','Cuando llegué, ella ya había comido.',['Cuando llegué, ella ya había comido.'],'Pluscuamperfecto для более раннего действия.','Сначала llegó, до этого había comido.','Собери Cuando llegué, ella ya había comido.'),
        order('Составь: Я читал, когда ты позвонил.','Estaba leyendo cuando llamaste.',['Estaba','leyendo','cuando','llamaste'],'Фоновое действие + короткое событие.','Начни с Estaba leyendo.','Затем cuando llamaste.'),
        speak('Скажи: «Мы уже закончили, когда они пришли».','Ya habíamos terminado cuando llegaron.',['Ya habíamos terminado cuando llegaron.'],'Habíamos terminado — действие раньше другого прошлого.','Начни с Ya habíamos terminado.','Заверши cuando llegaron.')
      ]},
      {title:'Subjuntivo для желаний и эмоций',englishTitle:'Subjunctive for wishes and emotions',grammar:'Presente de subjuntivo after querer que, esperar que, es importante que.',theory:'Subjuntivo используется, когда главная часть выражает желание, эмоцию, сомнение или оценку: Quiero que vengas. Espero que todo salga bien. Для правильных глаголов окончания меняются: hablar → hable, comer → coma, vivir → viva. Важно, чтобы в предложении были разные субъекты.',vocab:['ojalá — если бы/хотелось бы','esperar que — надеяться, что','querer que — хотеть, чтобы','es importante que — важно, чтобы','aunque — хотя','dudar — сомневаться','aconsejar — советовать','permitir — позволять','la posibilidad — возможность','el deseo — желание'],dialogue:'A: Espero que puedas venir mañana. — Надеюсь, ты сможешь прийти завтра.\nB: Ojalá tenga tiempo. — Хотелось бы, чтобы у меня было время.\nA: Es importante que llegues temprano. — Важно, чтобы ты пришёл рано.\nB: Haré lo posible. — Я сделаю всё возможное.',reading:'La profesora quiere que todos participen en clase. También recomienda que los estudiantes practiquen un poco cada día. Es importante que nadie tenga miedo de cometer errores.',exercises:[
        choice('Quiero que tú ___ conmigo.','vengas',['vienes','vengas','vendrás','venir'],'Querer que требует subjuntivo.','Главная часть выражает желание.','Для venir, tú — vengas.'),
        choice('Espero que todo ___ bien.','salga',['sale','saldrá','salga','salir'],'Esperar que + subjuntivo.','Это надежда, а не утверждение факта.','Используй salga.'),
        fill('Es importante que ella ___ temprano. (приходит)','llegue','Оценочная конструкция es importante que требует subjuntivo.','Глагол llegar для ella.','Форма subjuntivo — llegue.'),
        translate('Переведи: Надеюсь, что ты хорошо проведёшь время.','Espero que lo pases bien.',['Espero que lo pases bien.'],'Esperar que + subjuntivo pases.','Начни с Espero que.','Заверши lo pases bien.'),
        order('Составь: Я хочу, чтобы вы говорили медленно.','Quiero que habléis despacio.',['Quiero','que','habléis','despacio'],'Querer que требует subjuntivo.','Начни с Quiero que.','Для vosotros от hablar — habléis.'),
        speak('Скажи: «Хотелось бы, чтобы всё получилось».','Ojalá todo salga bien.',['Ojalá todo salga bien.'],'Ojalá обычно требует subjuntivo.','Начни с Ojalá.','Используй salga bien.')
      ]},
      {title:'Условные предложения и гипотезы',englishTitle:'Conditionals and hypothetical situations',grammar:'Si + presente/futuro; imperfecto de subjuntivo + condicional.',theory:'Реальное условие: Si tengo tiempo, iré. Гипотетическое настоящее: Si tuviera tiempo, viajaría. В условной части гипотетического предложения используется imperfecto de subjuntivo, в результате — condicional. Не используй condicional сразу после si в стандартной модели.',vocab:['si tuviera — если бы у меня было','viajaría — я бы путешествовал','la condición — условие','la consecuencia — последствие','en caso de — в случае','a menos que — если только не','de lo contrario — иначе','la hipótesis — гипотеза','posible — возможный','depender — зависеть'],dialogue:'A: ¿Qué harías si ganaras la lotería? — Что бы ты сделал, если бы выиграл в лотерею?\nB: Compraría una casa y viajaría por el mundo. — Я бы купил дом и путешествовал по миру.\nA: ¿Y si no ganaras nada? — А если бы ничего не выиграл?\nB: Seguiría trabajando como siempre. — Я бы продолжил работать как обычно.',reading:'Si tuviera más tiempo, aprendería otro idioma. También viajaría más, aunque todo dependería del presupuesto. Si pudiera elegir cualquier lugar, visitaría Japón.',exercises:[
        choice('Si tuviera dinero, ___ un coche.','compraría',['compro','compraré','compraría','compraba'],'Si + imperfecto de subjuntivo, condicional.','Гипотетическая ситуация.','Для результата используй compraría.'),
        choice('Si mañana hace buen tiempo, ___ al parque.','iremos',['iríamos','vamos ayer','iremos','fuéramos'],'Реальное будущее условие: presente + futuro.','Это вполне возможный план.','В главной части поставь iremos.'),
        fill('Si yo ___ más tiempo, estudiaría francés. (имел)','tuviera','Tener в imperfecto de subjuntivo — tuviera.','Это гипотеза.','Вставь tuviera.'),
        translate('Переведи: Если бы я знал ответ, я бы помог тебе.','Si supiera la respuesta, te ayudaría.',['Si supiera la respuesta, te ayudaría.'],'Si + imperfecto de subjuntivo, condicional.','Начни с Si supiera.','Заверши te ayudaría.'),
        order('Составь: На твоём месте я бы принял предложение.','En tu lugar, aceptaría la oferta.',['En','tu','lugar','aceptaría','la','oferta'],'En tu lugar часто вводит совет через condicional.','Начни с En tu lugar.','Затем aceptaría la oferta.'),
        speak('Скажи: «Если бы у нас была машина, мы бы поехали».','Si tuviéramos coche, viajaríamos.',['Si tuviéramos coche, viajaríamos.','Si tuviéramos un coche, viajaríamos.'],'Гипотетическое условие.','Используй tuviéramos и viajaríamos.','Проверь ударение в окончаниях.')
      ]},
      {title:'Пассивные конструкции и безличные формы',englishTitle:'Passive and impersonal structures',grammar:'Pasiva refleja con se; ser + participio; se impersonal.',theory:'Pasiva refleja строится с se и глаголом в согласовании с объектом: Se venden pisos. Безличное se не имеет конкретного подлежащего: Se vive bien aquí. Ser + participio используется в формальном стиле: La ley fue aprobada. Выбирайте конструкцию в зависимости от того, важен ли исполнитель.',vocab:['se vende — продаётся','se necesita — требуется','fue aprobado — был одобрен','la solicitud — заявление','la norma — правило','el anuncio — объявление','la vivienda — жильё','el alquiler — аренда','el permiso — разрешение','la mayoría — большинство'],dialogue:'A: ¿Se alquilan habitaciones aquí? — Здесь сдают комнаты?\nB: Sí, se alquilan dos habitaciones. — Да, сдаются две комнаты.\nA: ¿Se puede pagar con tarjeta? — Можно платить картой?\nB: Sí, se acepta tarjeta. — Да, карты принимаются.',reading:'En esta ciudad se construyen muchos edificios nuevos. También se ofrecen viviendas en alquiler. El año pasado fue aprobada una nueva norma para regular los precios.',exercises:[
        choice('En esta tienda se ___ libros usados.','venden',['vende','venden','vendió','vender'],'Venden согласуется с множественным числом libros.','Объект во множественном числе.','Используй se venden.'),
        choice('La ley ___ aprobada el año pasado.','fue',['es','fue','ha','será'],'Indefinido de ser для пассивной конструкции.','Есть el año pasado.','Используй fue aprobada.'),
        fill('Aquí se ___ muy bien. (живётся)','vive','Безличное se с глаголом в единственном числе.','Нет конкретного подлежащего.','Используй vive.'),
        translate('Переведи: Здесь продаются квартиры.','Aquí se venden pisos.',['Aquí se venden pisos.'],'Pasiva refleja: se + verbo согласуется с объектом.','Начни с Aquí se venden.','Заверши pisos.'),
        order('Составь: Заявление было одобрено вчера.','La solicitud fue aprobada ayer.',['La','solicitud','fue','aprobada','ayer'],'Ser + participio для пассива в прошлом.','Начни с La solicitud.','Затем fue aprobada ayer.'),
        speak('Скажи: «В этом ресторане подают завтрак».','En este restaurante se sirve el desayuno.',['En este restaurante se sirve el desayuno.'],'Безличная/пассивная конструкция с se.','Начни с En este restaurante.','Используй se sirve el desayuno.')
      ]},
      {title:'Относительные предложения и связная речь',englishTitle:'Relative clauses and connected speech',grammar:'Que/quien/el que/cuyo; connectors and discourse organisation.',theory:'Que — универсальное относительное местоимение; quien чаще относится к людям после предлога: la persona con quien hablé. Cuyo выражает принадлежность и согласуется с последующим существительным: el autor cuya obra… . Для связности используйте además, sin embargo, por lo tanto, en cambio.',vocab:['quien — кто/который','cuyo — чей','el cual — который','sin embargo — однако','por lo tanto — следовательно','además — кроме того','en cambio — напротив','la relación — связь','el argumento — аргумент','la conclusión — вывод'],dialogue:'A: ¿Conoces a la persona con quien hablé ayer? — Ты знаешь человека, с которым я вчера говорил?\nB: Sí, es el profesor cuya clase empieza a las diez. — Да, это преподаватель, чьё занятие начинается в десять.\nA: ¿Es exigente? — Он требовательный?\nB: Sí, sin embargo explica muy bien. — Да, однако объясняет очень хорошо.',reading:'El libro que estoy leyendo trata de una científica cuya investigación cambió el sector. La autora presenta varios argumentos; sin embargo, también reconoce sus limitaciones. Por lo tanto, la conclusión resulta equilibrada.',exercises:[
        choice('La persona con ___ hablé es mi vecina.','quien',['que','quien','cuyo','donde'],'После предлога con для человека — quien.','Речь о человеке, с которым говорил.','Используй con quien.'),
        choice('Es la escritora ___ novela ganó un premio.','cuya',['que','quien','cuya','donde'],'Cuyo согласуется с novela, женский род.','Выражается принадлежность.','Используй cuya novela.'),
        fill('El tema sobre ___ hablamos es importante.','el que','После sobre можно использовать el que.','Предлог требует относительной конструкции.','Вставь el que.'),
        translate('Переведи: Это компания, в которой я работаю.','Es la empresa en la que trabajo.',['Es la empresa en la que trabajo.','Es la empresa donde trabajo.'],'En la que/donde указывают место.','Начни с Es la empresa.','Затем en la que trabajo.'),
        order('Составь: Это автор, чья книга получила премию.','Es el autor cuyo libro ganó un premio.',['Es','el','autor','cuyo','libro','ganó','un','premio'],'Cuyo согласуется с libro, а не с autor.','Начни с Es el autor.','Затем cuyo libro ganó un premio.'),
        speak('Скажи: «Однако результат зависит от ситуации».','Sin embargo, el resultado depende de la situación.',['Sin embargo, el resultado depende de la situación.'],'Sin embargo вводит контраст.','Начни со связки Sin embargo.','Заверши depende de la situación.')
      ]}
    ],
    fr: [
      {title:'Прошлые времена и повествование',englishTitle:'Past tenses in narration',grammar:'Imparfait vs passé composé; plus-que-parfait; depuis/pendant.',theory:'Imparfait описывает фон, привычки и состояния: Il faisait froid. Passé composé — отдельные события: Le train est arrivé. Plus-que-parfait показывает более раннее действие: Quand je suis arrivé, elle était déjà partie. Pendant указывает длительность завершённого периода, depuis — период, продолжающийся до настоящего.',vocab:['autrefois — раньше','tout à coup — внезапно','pendant que — пока','depuis — с/уже в течение','la veille — накануне','auparavant — прежде','se rendre compte — осознавать','le souvenir — воспоминание','finalement — в конце концов','la situation — ситуация'],dialogue:'A: Pourquoi es-tu arrivé en retard? — Почему ты опоздал?\nB: Le métro était en panne quand je suis arrivé. — Метро не работало, когда я приехал.\nA: Tu avais pris un autre chemin? — Ты выбрал другой маршрут?\nB: Oui, mais j’avais déjà perdu beaucoup de temps. — Да, но я уже потерял много времени.',reading:'Quand Paul est arrivé à la gare, le train était déjà parti. Il avait quitté la maison tôt, mais il avait oublié son billet. Pendant qu’il retournait le chercher, le train est parti.',exercises:[
        choice('Quand je suis arrivé, elle ___ déjà partie.','était',['a','était','est','avait'],'Plus-que-parfait: était + partie.','Её уход произошёл раньше моего приезда.','Для partir с être используй était partie.'),
        choice('Il ___ quand nous sommes sortis.','pleuvait',['a plu','pleuvait','pleut','pleuvra'],'Imparfait описывает фон.','Дождь шёл в момент выхода.','Используй imparfait pleuvait.'),
        fill('Nous ___ déjà mangé avant son arrivée. (уже поели)','avions','Plus-que-parfait: avions + participe passé.','Действие произошло раньше приезда.','Вставь форму avoir avions.'),
        translate('Переведи: Когда я позвонил, они уже ушли.','Quand j’ai appelé, ils étaient déjà partis.',['Quand j’ai appelé, ils étaient déjà partis.'],'Plus-que-parfait для более раннего ухода.','Начни с Quand j’ai appelé.','Затем ils étaient déjà partis.'),
        order('Составь: Пока она готовила, я накрывал на стол.','Pendant qu’elle cuisinait, je mettais la table.',['Pendant','qu’elle','cuisinait','je','mettais','la','table'],'Два фоновых действия в imparfait.','Начни с Pendant qu’elle cuisinait.','Затем je mettais la table.'),
        speak('Скажи: «Я уже закончил, когда ты пришёл».','J’avais déjà terminé quand tu es arrivé.',['J’avais déjà terminé quand tu es arrivé.'],'Plus-que-parfait + passé composé.','Начни с J’avais déjà terminé.','Заверши quand tu es arrivé.')
      ]},
      {title:'Условность и вежливые гипотезы',englishTitle:'Conditionnel and hypothetical situations',grammar:'Conditionnel présent/passé; si + imparfait/plus-que-parfait.',theory:'Conditionnel présent выражает гипотезу, желание или вежливую просьбу: Je voudrais, pourriez-vous. Si + imparfait, conditionnel: Si j’avais le temps, je voyagerais. Conditionnel passé выражает нереализованное прошлое: J’aurais accepté si j’avais su. После si не ставится conditionnel в стандартной модели.',vocab:['je voudrais — я хотел бы','pourriez-vous — не могли бы вы','à ta place — на твоём месте','si seulement — если бы только','j’aurais — я бы имел','la possibilité — возможность','le conseil — совет','la condition — условие','éventuellement — возможно','regretter — сожалеть'],dialogue:'A: Que ferais-tu à ma place? — Что бы ты сделал на моём месте?\nB: Je demanderais plus de temps. — Я бы попросил больше времени.\nA: Et si tu avais accepté l’offre? — А если бы ты принял предложение?\nB: J’aurais déménagé à Lyon. — Я бы переехал в Лион.',reading:'Si j’avais plus de temps, je reprendrais mes études. Je choisirais un programme qui me permettrait de travailler en même temps. Si j’avais su cela plus tôt, j’aurais pris une autre décision.',exercises:[
        choice('Si j’avais le choix, je ___ à la campagne.','vivrais',['vis','vivrai','vivrais','vivre'],'Si + imparfait, conditionnel présent.','Это гипотетическое желание.','Используй vivrais.'),
        choice('Je ___ vous poser une question.','voudrais',['veux','voudrais','voulais hier','voudrai'],'Conditionnel de politesse.','Вежливая формулировка.','Выбери voudrais.'),
        fill('Si nous avions su, nous ___ venus plus tôt. (пришли бы)','serions','Conditionnel passé: serions + venus.','Нереализованное прошлое.','Вспомогательный être в conditionnel — serions.'),
        translate('Переведи: На твоём месте я бы отказался.','À ta place, je refuserais.',['À ta place, je refuserais.'],'À ta place + conditionnel.','Начни с À ta place.','Заверши je refuserais.'),
        order('Составь: Если бы я знал, я бы тебе сказал.','Si j’avais su, je te l’aurais dit.',['Si','j’avais','su','je','te','l’aurais','dit'],'Si + plus-que-parfait, conditionnel passé.','Начни с Si j’avais su.','Затем je te l’aurais dit.'),
        speak('Скажи: «Не могли бы вы повторить, пожалуйста?»','Pourriez-vous répéter, s’il vous plaît?',['Pourriez-vous répéter, s’il vous plaît?'],'Conditionnel для вежливой просьбы.','Начни с Pourriez-vous.','Заверши s’il vous plaît.')
      ]},
      {title:'Subjonctif и оценка',englishTitle:'Subjunctive for judgement and necessity',grammar:'Subjonctif présent after il faut que, bien que, pour que, afin que.',theory:'Subjonctif используется после выражений необходимости, эмоции, сомнения и цели: Il faut que tu viennes; Je suis content que tu sois là; pour que tout fonctionne. Bien que вводит уступку и требует subjonctif. После pour que также используется subjonctif.',vocab:['il faut que — необходимо, чтобы','bien que — хотя','pour que — чтобы','afin que — для того чтобы','il est essentiel — важно','le doute — сомнение','la nécessité — необходимость','réussir — преуспеть','suffire — быть достаточным','prendre en compte — учитывать'],dialogue:'A: Il faut que nous terminions ce projet. — Нам необходимо закончить этот проект.\nB: Bien que ce soit difficile, nous pouvons y arriver. — Хотя это трудно, мы можем справиться.\nA: Que faut-il faire pour que tout fonctionne? — Что нужно сделать, чтобы всё работало?\nB: Il faut que chacun participe. — Нужно, чтобы каждый участвовал.',reading:'Il est essentiel que les participants soient informés à l’avance. Bien que le délai soit court, il faut que chacun fasse un effort. Nous organiserons une réunion afin que les problèmes soient discutés.',exercises:[
        choice('Il faut que tu ___ à l’heure.','arrives',['arrives','arriveras','arrive','arriver'],'Il faut que требует subjonctif.','Это необходимость.','Для tu от arriver — arrives.'),
        choice('Bien qu’il ___ fatigué, il continue.','soit',['est','sera','soit','être'],'Bien que + subjonctif.','Уступительная конструкция.','Subjonctif от être — soit.'),
        fill('Je parle lentement pour que tu ___ comprendre. (мог)','puisses','Pour que требует subjonctif.','Глагол pouvoir для tu.','Форма subjonctif — puisses.'),
        translate('Переведи: Важно, чтобы все были готовы.','Il est important que tout le monde soit prêt.',['Il est important que tout le monde soit prêt.'],'Il est important que + subjonctif.','Начни с Il est important que.','Для tout le monde — soit.'),
        order('Составь: Хотя задача сложная, она выполнима.','Bien que la tâche soit difficile, elle est réalisable.',['Bien','que','la','tâche','soit','difficile','elle','est','réalisable'],'Bien que требует subjonctif soit.','Начни с Bien que la tâche soit difficile.','Затем elle est réalisable.'),
        speak('Скажи: «Нужно, чтобы ты пришёл раньше».','Il faut que tu viennes plus tôt.',['Il faut que tu viennes plus tôt.'],'Venir в subjonctif для tu — viennes.','Используй Il faut que.','Заверши tu viennes plus tôt.')
      ]},
      {title:'Местоимения и сложные дополнения',englishTitle:'Pronouns and complex objects',grammar:'Y/en, double object pronouns, relative pronouns dont/où/lequel.',theory:'Y заменяет место или дополнение с à: J’y pense. En заменяет de + noun или количество: J’en parle, j’en ai trois. Два местоимения обычно стоят перед глаголом в порядке me/te/se/nous/vous → le/la/les → lui/leur → y → en. Dont заменяет de + antecedent: le livre dont je parle.',vocab:['dont — о котором/чьего','auquel — к которому','laquelle — которая','en — этого/оттуда','y — туда/там','s’en souvenir — помнить об этом','en avoir besoin — нуждаться в этом','s’intéresser à — интересоваться','le complément — дополнение','la référence — ссылка/отсылка'],dialogue:'A: Tu as pensé à la réunion? — Ты подумал о встрече?\nB: Oui, j’y ai pensé. — Да, я об этом подумал.\nA: Et les documents, tu en as besoin? — А документы тебе нужны?\nB: Oui, j’en ai besoin pour le rapport. — Да, они нужны мне для отчёта.',reading:'Voici le dossier dont je t’ai parlé. J’y ai ajouté les informations dont nous avons besoin. Il contient aussi trois annexes; j’en ai gardé une copie pour l’équipe.',exercises:[
        choice('C’est le sujet ___ nous avons discuté.','dont',['que','qui','dont','où'],'Discuter de quelque chose → dont.','Глагол требует de.','Используй dont.'),
        choice('Tu as besoin de ces documents? Oui, j’___ ai besoin.','en',['y','en','les','leur'],'En заменяет de + существительное.','Avoir besoin de quelque chose.','Используй en.'),
        fill('Tu penses à ce problème? Oui, j’___ pense.','y','Y заменяет à + объект.','Penser à quelque chose.','Используй y.'),
        translate('Переведи: Это книга, о которой я говорил.','C’est le livre dont j’ai parlé.',['C’est le livre dont j’ai parlé.'],'Parler de → dont.','Начни с C’est le livre.','Заверши dont j’ai parlé.'),
        order('Составь: Я уже отправил им эти документы.','Je leur ai déjà envoyé ces documents.',['Je','leur','ai','déjà','envoyé','ces','documents'],'Leur — косвенное местоимение перед вспомогательным глаголом.','Начни с Je leur ai.','Затем déjà envoyé ces documents.'),
        speak('Скажи: «Я об этом часто думаю».','J’y pense souvent.',['J’y pense souvent.'],'Y заменяет à cela.','Используй J’y pense.','Добавь souvent.')
      ]},
      {title:'Пассивный залог и формальный стиль',englishTitle:'Passive voice and formal register',grammar:'Voix passive, faire + infinitif, on impersonnel.',theory:'Пассив: être + participe passé, с согласованием: La décision a été prise. Faire + infinitif означает, что действие организовано через другого исполнителя: faire réparer sa voiture. On часто используется для обобщённых утверждений, но в официальном стиле пассив может быть точнее.',vocab:['être chargé de — отвечать за','être tenu de — быть обязанным','la décision — решение','la demande — запрос','la mesure — мера','être mis en place — быть внедрённым','faire réparer — отдать в ремонт','la procédure — процедура','le règlement — положение','la responsabilité — ответственность'],dialogue:'A: La demande a-t-elle été acceptée? — Заявка была принята?\nB: Oui, elle a été approuvée hier. — Да, её одобрили вчера.\nA: Et la voiture? — А машина?\nB: Je l’ai fait réparer ce matin. — Я отдал её в ремонт сегодня утром.',reading:'Une nouvelle procédure a été mise en place cette année. Toutes les demandes sont examinées par un comité. Les candidats sont ensuite informés de la décision par courrier.',exercises:[
        choice('La décision ___ prise hier.','a été',['est','a été','avait','sera'],'Passé composé passif: a été + participe passé.','Решение было принято вчера.','Используй a été prise.'),
        choice('Je vais faire ___ ma voiture.','réparer',['réparé','réparer','répare','réparant'],'Faire + infinitif: организовать действие через другого.','Мастер будет ремонтировать машину.','После faire ставится infinitif.'),
        fill('Les demandes sont ___ par le comité. (рассматриваются)','examinées','Пассив с être + participe passé, согласование с demandes.','Женский род, множественное число.','Examiné получает -es.'),
        translate('Переведи: Новая система была внедрена в прошлом году.','Un nouveau système a été mis en place l’année dernière.',['Un nouveau système a été mis en place l’année dernière.'],'Passé composé passif.','Начни с Un nouveau système a été.','Заверши mis en place l’année dernière.'),
        order('Составь: Все сотрудники были проинформированы.','Tous les employés ont été informés.',['Tous','les','employés','ont','été','informés'],'Passif au passé composé.','Начни с Tous les employés.','Затем ont été informés.'),
        speak('Скажи: «Я отдал компьютер в ремонт».','J’ai fait réparer mon ordinateur.',['J’ai fait réparer mon ordinateur.'],'Faire + infinitif для услуги.','Используй J’ai fait réparer.','Заверши mon ordinateur.')
      ]}
    ],
    zh: [
      {title:'Опыт и изменения',englishTitle:'Experiences and changes',grammar:'过 for experience, 了 for completed changes, 越来越 for gradual change.',theory:'过 обозначает опыт: 我去过上海。了 отмечает завершённое действие или изменение: 天气冷了。越来越 + прилагательное показывает постепенное изменение: 天气越来越冷。Не ставьте 过 и 了 автоматически вместе — выбирайте частицу по смыслу.',vocab:['经验 — опыт','变化 — изменение','越来越 — всё более','以前 — раньше','最近 — недавно','参加 — участвовать','成功 — успех','失败 — неудача','提高 — повышать','习惯 — привычка'],dialogue:'A: 你以前学过中文吗？ — Ты раньше изучал китайский?\nB: 学过一点儿，但是现在说得越来越好了。 — Немного, но сейчас говорю всё лучше.\nA: 你最近有什么变化？ — Что изменилось у тебя недавно?\nB: 我的听力提高了很多。 — Моё аудирование сильно улучшилось.',reading:'小李以前没学过中文。去年他开始上课，现在已经能看懂简单的文章了。他觉得自己的中文越来越好，也认识了很多新朋友。',exercises:[
        choice('他吃过___烤鸭。','北京',['北京','上海','广州','成都'],'北京烤鸭 — пекинская утка.','Выбери город, с которым связано это блюдо.','Это известное блюдо китайской столицы.'),
        choice('天气___冷了。','越来越',['非常的','越来越','以前','正在'],'越来越 показывает постепенное изменение.','Погода становится всё холоднее.','Выбери 越来越.'),
        fill('我的中文提高___。 (улучшился)','了','了 отмечает изменение состояния.','Уровень языка изменился.','Добавь 了 в конец.'),
        translate('Переведи: Я никогда не был в Китае.','我没去过中国。',['我没去过中国。','我没有去过中国。'],'没…过 обозначает отсутствие опыта.','Начни с 我没去过.','Заверши 中国.'),
        order('Составь: Его китайский становится всё лучше.','他的中文越来越好了。',['他的','中文','越来越','好','了'],'越来越 + прилагательное + 了.','Начни с 他的中文.','Затем 越来越好了.'),
        speak('Скажи: «Я участвовал в соревновании один раз».','我参加过一次比赛。',['我参加过一次比赛。','我参加过一次比赛'],'过 обозначает прошлый опыт.','Используй 我参加过.','Заверши 一次比赛.')
      ]},
      {title:'Результативные дополнения',englishTitle:'Result complements',grammar:'完、好、到、懂、清楚; verb + result complement.',theory:'Результативное дополнение показывает итог действия: 看完 — дочитать, 做好 — сделать хорошо/закончить, 找到 — найти, 听懂 — понять на слух, 说清楚 — ясно объяснить. Отрицание часто строится через 没 + verb + complement: 我没听懂。',vocab:['做完 — закончить делать','准备好 — подготовить','找到 — найти','听懂 — понять на слух','看清楚 — разглядеть','说清楚 — объяснить ясно','写错 — написать неправильно','记住 — запомнить','完成 — завершить','结果 — результат'],dialogue:'A: 你做完作业了吗？ — Ты закончил домашнее задание?\nB: 做完了，但是有一个问题没听懂。 — Закончил, но один вопрос не понял на слух.\nA: 我可以给你解释清楚。 — Я могу объяснить тебе ясно.\nB: 太好了，谢谢！ — Отлично, спасибо!',reading:'昨天我找到了以前的照片。我看完了所有照片，还把最喜欢的几张发给了朋友。朋友说他终于看清楚了照片里的地方。',exercises:[
        choice('我没听___老师的话。','懂',['到','完','懂','好'],'听懂 — понять услышанное.','Речь о понимании речи.','Выбери результативное дополнение 懂.'),
        choice('我已经做___作业了。','完',['懂','完','到','清楚'],'做完 — закончить работу.','Действие завершено.','Используй 完.'),
        fill('我终于找___手机了。 (нашёл)','到','找到 — найти, достичь результата поиска.','Нужно обозначить успешный результат.','Добавь 到.'),
        translate('Переведи: Я не понял этот вопрос.','我没听懂这个问题。',['我没听懂这个问题。','我没有听懂这个问题。'],'没 + 听懂 для отсутствия результата.','Начни с 我没听懂.','Заверши 这个问题.'),
        order('Составь: Пожалуйста, объясни это ясно.','请把这件事说清楚。',['请','把','这件事','说','清楚'],'把 выдвигает объект перед глаголом.','Начни с 请把这件事.','Заверши 说清楚.'),
        speak('Скажи: «Я уже закончил читать эту книгу».','我已经看完这本书了。',['我已经看完这本书了。','我已经看完这本书了'],'看完 — дочитать до конца.','Используй 我已经看完.','Добавь 这本书了.')
      ]},
      {title:'Конструкция 把 и управление объектом',englishTitle:'The 把 construction',grammar:'把 + object + verb + result/direction complement.',theory:'把 используется, когда говорящий показывает, что произошло с конкретным объектом: 请把门关上。После 把 объект ставится перед глаголом, а глагольная группа обычно содержит результат, направление или другое дополнение. Не используй 把, если действие не имеет ясного воздействия на объект.',vocab:['把 — конструкция 把','关上 — закрыть','打开 — открыть','放在 — положить в/на','拿出来 — достать','带走 — унести','整理 — привести в порядок','弄丢 — потерять','收好 — убрать/сохранить','位置 — место/позиция'],dialogue:'A: 你能把窗户打开吗？ — Можешь открыть окно?\nB: 可以。你把书放在哪里？ — Конечно. Куда ты положил книгу?\nA: 我把书放在桌子上了。 — Я положил книгу на стол.\nB: 好，我一会儿拿出来。 — Хорошо, я скоро достану её.',reading:'回家以后，小王把外套挂在门后，把钥匙放在桌子上。他先把房间整理好，然后把电脑打开，开始工作。',exercises:[
        choice('请把门___。','关上',['关上','关着的','关门','关了上'],'关上 — закрыть; результативная форма после 把.','Нужно завершить действие с дверью.','Используй глагол + результат 上.'),
        choice('我把书___桌子上。','放在',['放在','放到在','在放','放了在'],'把 + object + 放在 + место.','Нужно указать, куда положили книгу.','Используй 放在.'),
        fill('请把灯打开___。','吧','吧 смягчает просьбу/предложение.','Это дружелюбная просьба.','Добавь частицу 吧 в конец.'),
        translate('Переведи: Положи телефон на стол.','把手机放在桌子上。',['把手机放在桌子上。','请把手机放在桌子上。'],'把 + объект + действие + место.','Начни с 把手机.','Заверши 放在桌子上.'),
        order('Составь: Я убрал документы в сумку.','我把文件放进包里了。',['我','把','文件','放进','包里','了'],'把 подчёркивает изменение положения объекта.','Начни с 我把文件.','Заверши 放进包里了.'),
        speak('Скажи: «Пожалуйста, закрой дверь».','请把门关上。',['请把门关上。','请把门关上'],'把 + 门 + 关上.','Начни с 请把门.','Заверши 关上.')
      ]},
      {title:'Условия и последовательность',englishTitle:'Conditions and sequencing',grammar:'如果…就…, 只要…就…, 除非…; 先…再…最后….',theory:'如果…就… выражает условие и результат. 只要…就… — «если только/достаточно лишь». 除非…否则… — «если только не…, иначе…». Для последовательности используйте 先、再、然后、最后. Следите за логической связью, а не переводите русские союзы дословно.',vocab:['如果 — если','只要 — достаточно лишь','除非 — если только не','否则 — иначе','先 — сначала','再 — затем','最后 — наконец','同时 — одновременно','条件 — условие','安排 — планировать'],dialogue:'A: 如果明天下雨，我们怎么办？ — Что будем делать, если завтра пойдёт дождь?\nB: 如果下雨，我们就在家学习。 — Если пойдёт дождь, будем учиться дома.\nA: 只要你有时间，就给我打电话。 — Если у тебя будет время, просто позвони мне.\nB: 好的。 — Хорошо.',reading:'周末我们有一个计划。先去超市买东西，再回家做饭。吃完饭以后，如果天气好，我们就去公园散步。最后回家看电影。',exercises:[
        choice('如果明天有时间，我___去看你。','就',['才','就','又','还'],'如果…就… — условие и результат.','Вторая часть — результат условия.','Используй 就.'),
        choice('只要你努力，___能成功。','就',['才','就','也','又'],'只要…就… — достаточно выполнить условие.','Связка результата.','Поставь 就.'),
        fill('除非你现在走，___会迟到。 (иначе)','否则','除非…否则… — если не…, иначе….','Вторая часть показывает последствие.','Вставь 否则.'),
        translate('Переведи: Если будет хорошая погода, мы пойдём гулять.','如果天气好，我们就去散步。',['如果天气好，我们就去散步。','如果天气好的话，我们就去散步。'],'如果…就… для условия.','Начни с 如果天气好.','Заверши 我们就去散步.'),
        order('Составь: Сначала поешь, потом делай домашнее задание.','先吃饭，再做作业。',['先','吃饭','再','做','作业'],'先…再… задаёт порядок действий.','Начни с 先吃饭.','Затем 再做作业.'),
        speak('Скажи: «Если у меня будет время, я тебе позвоню».','如果我有时间，就给你打电话。',['如果我有时间，就给你打电话。','如果我有时间，我就给你打电话。'],'如果…就… — условие.','Начни с 如果我有时间.','Затем 就给你打电话.')
      ]},
      {title:'Сравнения и мнение',englishTitle:'Comparisons and expressing opinions',grammar:'比, 没有, 跟…一样, 越来越; 觉得/认为/应该.',theory:'比 сравнивает два объекта: A 比 B + adjective. 没有 выражает уступающую степень: A 没有 B 高. 跟…一样 — равенство. 越来越 показывает изменение. Чтобы выразить мнение, используйте 我觉得 или 我认为; совет — 应该.',vocab:['比 — по сравнению с','没有 — не такой как','一样 — одинаковый','越来越 — всё более','觉得 — считать/чувствовать','认为 — полагать','应该 — следует','方便 — удобный','重要 — важный','适合 — подходить'],dialogue:'A: 你觉得这个办法怎么样？ — Что ты думаешь об этом способе?\nB: 我认为很方便，而且比以前的方法简单。 — Думаю, он удобный и проще прежнего.\nA: 你觉得我们应该试试吗？ — Как считаешь, нам стоит попробовать?\nB: 我觉得应该。 — Думаю, стоит.',reading:'现在网上学习越来越方便。它比以前的方法灵活，但是没有面对面学习那么容易交流。我认为两种方法都有优点，应该根据自己的需要选择。',exercises:[
        choice('今天比昨天___。','冷',['冷','冷的','很冷比','最冷'],'比 + объект + прилагательное.','Сравнение двух дней.','Поставь прилагательное после 昨天.'),
        choice('我没有你___。','高',['高','高的','比高','更高'],'没有…高 выражает «не такой высокий».','Сравнивается рост.','Используй прилагательное 高.'),
        fill('他们跟我们一样___。 (忙)','忙','跟…一样 выражает равенство.','После 一样 ставится прилагательное.','Вставь 忙.'),
        translate('Переведи: Этот способ удобнее прежнего.','这个办法比以前的方便。',['这个办法比以前的方便。','这个方法比以前的方便。'],'比 сравнивает способ с прежним.','Начни с 这个办法比以前的.','Заверши 方便.'),
        order('Составь: Я считаю, что практика очень важна.','我认为练习很重要。',['我','认为','练习','很','重要'],'认为 вводит мнение.','Начни с 我认为.','Затем 练习很重要.'),
        speak('Скажи: «Китайский становится всё интереснее».','中文越来越有意思了。',['中文越来越有意思了。','中文越来越有意思了'],'越来越 показывает постепенное изменение.','Начни с 中文越来越.','Заверши 有意思了.')
      ]}
    ]
  };
  Object.entries(b1Packs).forEach(([language,units])=>{
    catalog[language]=catalog[language]||{};
    const level=language==='zh'?'HSK 3':'B1';
    catalog[language][level]=units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери его перевод.',audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Определи ключевое слово и грамматическую конструкцию.',
        hint2:'Слушай выражение целиком и учитывай контекст.'
      }));
      return {...unit,id:language+'_'+level.toLowerCase().replace(' ','_')+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:language+'_'+level.toLowerCase().replace(' ','_')+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  });

  const b2Packs = {
    de: [
      {title:'Сложный пассив и формальный язык',englishTitle:'Advanced passive and formal register',grammar:'Passiv mit Modalverben, Zustandspassiv, man/sein zu + Infinitiv.',theory:'В формальном немецком пассив сочетается с модальными глаголами: Die Unterlagen müssen geprüft werden. Sein + zu + Infinitiv выражает необходимость или возможность: Die Aufgabe ist zu erledigen. Zustandspassiv с sein подчёркивает состояние результата, Vorgangspassiv с werden — процесс.',vocab:['die Umsetzung — реализация','die Voraussetzung — предпосылка','gewährleisten — гарантировать','vorgesehen — предусмотренный','verbindlich — обязательный','die Einhaltung — соблюдение','die Zuständigkeit — компетенция','die Bearbeitung — обработка','sichergestellt — обеспеченный','die Genehmigung — разрешение'],dialogue:'A: Müssen die Unterlagen heute eingereicht werden? — Документы нужно подать сегодня?\nB: Ja, sie sind bis 17 Uhr einzureichen. — Да, их необходимо подать до 17 часов.\nA: Ist die Genehmigung bereits erteilt? — Разрешение уже выдано?\nB: Nein, der Antrag wird noch bearbeitet. — Нет, заявление ещё обрабатывается.',reading:'Die Einhaltung der neuen Vorschriften muss regelmäßig überprüft werden. Alle erforderlichen Unterlagen sind fristgerecht einzureichen. Sobald die Genehmigung erteilt worden ist, kann mit der Umsetzung begonnen werden.',exercises:[
        choice('Die Unterlagen müssen bis Freitag eingereicht ___.','werden',['sein','werden','worden','haben'],'Passiv mit Modalverb: müssen + Partizip II + werden.','После eingereicht нужен вспомогательный пассива.','Используй werden.'),
        choice('Die Aufgabe ist bis morgen ___.','zu erledigen',['erledigt werden','zu erledigen','erledigen','erledigt zu'],'Sein + zu + Infinitiv выражает необходимость.','Это формальная инструкция.','Выбери zu erledigen.'),
        fill('Die Einhaltung der Regeln muss gewährleistet ___.','werden','Модальный пассив требует werden в конце.','Muss уже спрягается.','Добавь werden.'),
        translate('Переведи: Все документы должны быть проверены.','Alle Dokumente müssen geprüft werden.',['Alle Dokumente müssen geprüft werden.'],'Modalverb + Partizip II + werden.','Начни с Alle Dokumente müssen.','Заверши geprüft werden.'),
        order('Составь: Заявление ещё обрабатывается.','Der Antrag wird noch bearbeitet.',['Der','Antrag','wird','noch','bearbeitet'],'Vorgangspassiv Präsens.','Начни с Der Antrag wird.','Заверши noch bearbeitet.'),
        speak('Скажи: «Это необходимо сделать до конца месяца».','Dies ist bis zum Monatsende zu erledigen.',['Dies ist bis zum Monatsende zu erledigen.'],'Sein + zu + Infinitiv в формальном стиле.','Используй ist … zu erledigen.','Заверши bis zum Monatsende.')
      ]},
      {title:'Конъюнктив I и передача чужой речи',englishTitle:'Reported speech and Konjunktiv I',grammar:'Konjunktiv I in indirect speech; Konjunktiv II as substitute; reporting verbs.',theory:'Konjunktiv I используется в косвенной речи, особенно в новостях и формальных текстах: Er sagt, er sei krank. Если форма совпадает с Indikativ, часто используется Konjunktiv II: Sie erklärten, sie hätten keine Zeit. Важно сохранять дистанцию автора от передаваемого утверждения.',vocab:['die Aussage — заявление','behaupten — утверждать','berichten — сообщать','bestreiten — отрицать','angeblich — якобы','laut — согласно','die Quelle — источник','die Stellungnahme — комментарий','widersprechen — противоречить','die Darstellung — изложение'],dialogue:'A: Was hat die Sprecherin erklärt? — Что объяснила представительница?\nB: Sie sagte, die Verhandlungen seien noch nicht abgeschlossen. — Она сказала, что переговоры ещё не завершены.\nA: Und was behauptet die andere Seite? — А что утверждает другая сторона?\nB: Sie habe bereits eine Einigung erzielt. — Якобы она уже достигла соглашения.',reading:'Der Minister erklärte, die Regierung sei zu weiteren Gesprächen bereit. Die Opposition entgegnete, es gebe bislang keine konkreten Vorschläge. Laut mehreren Quellen seien die Verhandlungen jedoch bereits weit fortgeschritten.',exercises:[
        choice('Er sagte, er ___ krank.','sei',['ist','sei','war','wäre'],'Konjunktiv I от sein — sei.','Это косвенная речь.','Используй sei.'),
        choice('Die Sprecherin erklärte, man ___ eine Lösung gefunden.','habe',['hat','habe','hatte','haben'],'Konjunktiv I от haben — habe.','Передаётся чужое заявление.','Выбери habe.'),
        fill('Sie behaupteten, sie ___ keine Zeit. (имели бы/имели)','hätten','Konjunktiv II заменяет совпадающую форму Konjunktiv I.','Форма sie haben совпадает с Indikativ.','Используй hätten.'),
        translate('Переведи: Он заявил, что переговоры продолжаются.','Er erklärte, die Verhandlungen dauerten an.',['Er erklärte, die Verhandlungen dauerten an.','Er sagte, die Verhandlungen würden weitergehen.'],'Косвенная речь может использовать Konjunktiv I/II.','Начни с Er erklärte.','Передай продолжающееся действие в косвенной речи.'),
        order('Составь: По словам компании, проект будет завершён вовремя.','Laut dem Unternehmen werde das Projekt pünktlich abgeschlossen.',['Laut','dem','Unternehmen','werde','das','Projekt','pünktlich','abgeschlossen'],'Konjunktiv I Futur/werden в косвенной речи.','Начни с Laut dem Unternehmen.','Затем werde das Projekt pünktlich abgeschlossen.'),
        speak('Скажи: «Она утверждает, что не знает об этом».','Sie behauptet, sie wisse nichts davon.',['Sie behauptet, sie wisse nichts davon.'],'Konjunktiv I от wissen — wisse.','Начни с Sie behauptet.','Заверши sie wisse nichts davon.')
      ]},
      {title:'Уступка, причина и сложные союзы',englishTitle:'Concession and complex conjunctions',grammar:'während, wohingegen, sofern, falls, zumal, indem, ohne dass.',theory:'B2 требует выбирать союз по точному логическому отношению. Sofern/falls вводят условие; zumal — дополнительную причину; wohingegen — контраст; ohne dass — действие без ожидаемого результата. В придаточных глагол ставится в конец.',vocab:['sofern — при условии что','wohingegen — тогда как','zumal — тем более что','insofern — в той мере','ohne dass — без того чтобы','soweit — насколько','folglich — следовательно','demzufolge — соответственно','die Abwägung — взвешивание','der Umstand — обстоятельство'],dialogue:'A: Können wir den Termin verschieben? — Можем перенести встречу?\nB: Sofern alle zustimmen, wäre das möglich. — При условии, что все согласны, это возможно.\nA: Die Kundin braucht mehr Zeit, wohingegen das Team früher fertig ist. — Клиентке нужно больше времени, тогда как команда уже закончила.\nB: Dann sollten wir eine Lösung finden, zumal der Zeitplan flexibel ist. — Тогда нужно найти решение, тем более что график гибкий.',reading:'Sofern die Finanzierung gesichert ist, kann das Vorhaben beginnen. Die erste Phase ist bereits abgeschlossen, wohingegen die zweite noch vorbereitet wird. Eine Verzögerung wäre problematisch, zumal mehrere Partner auf den Start warten.',exercises:[
        choice('___ alle zustimmen, können wir den Plan ändern.','Sofern',['Obwohl','Sofern','Während','Damit'],'Sofern вводит условие.','Нужно «при условии, что».','Выбери союз условия sofern.'),
        choice('Die erste Lösung ist günstig, ___ die zweite zuverlässiger ist.','wohingegen',['zumal','wohingegen','sodass','indem'],'Wohingegen вводит противопоставление.','Сравниваются два варианта.','Используй wohingegen.'),
        fill('Er blieb zu Hause, ___ er sich nicht gut fühlte. (тем более что)','zumal','Zumal вводит дополнительную причину.','Это объясняет и усиливает причину.','Вставь zumal.'),
        translate('Переведи: При условии, что данные верны, вывод правдоподобен.','Sofern die Daten korrekt sind, ist die Schlussfolgerung plausibel.',['Sofern die Daten korrekt sind, ist die Schlussfolgerung plausibel.'],'Sofern + придаточное с глаголом в конце.','Начни с Sofern die Daten korrekt sind.','Главная часть: ist die Schlussfolgerung plausibel.'),
        order('Составь: Он ушёл, не попрощавшись.','Er ging, ohne sich zu verabschieden.',['Er','ging','ohne','sich','zu','verabschieden'],'Ohne zu + Infinitiv при одном субъекте.','Начни с Er ging.','Заверши ohne sich zu verabschieden.'),
        speak('Скажи: «Тем более что у нас достаточно времени».','Zumal wir genügend Zeit haben.',['Zumal wir genügend Zeit haben.'],'Zumal вводит дополнительную причину.','Начни с Zumal wir.','Заверши genügend Zeit haben.')
      ]},
      {title:'Номинализация и академическая точность',englishTitle:'Nominalisation and academic precision',grammar:'Nominalstil, Funktionsverbgefüge, Partizipialattribute.',theory:'Номинальный стиль характерен для официальных и академических текстов: nachdem geprüft wurde → nach der Prüfung. Funktionsverbgefüge: eine Entscheidung treffen, in Betracht ziehen, zur Verfügung stellen. Причастные определения позволяют компактно описывать существительные: die im Bericht dargestellten Ergebnisse.',vocab:['die Durchführung — проведение','die Erhebung — сбор данных','in Betracht ziehen — рассматривать','zur Verfügung stellen — предоставлять','eine Entscheidung treffen — принимать решение','die Voraussetzung — предпосылка','die Auswertung — анализ','die Umsetzung — реализация','die Abweichung — отклонение','ausschlaggebend — решающий'],dialogue:'A: Wann wird die Auswertung abgeschlossen? — Когда завершат анализ?\nB: Nach der Überprüfung aller Daten. — После проверки всех данных.\nA: Werden die Ergebnisse veröffentlicht? — Результаты опубликуют?\nB: Nach der endgültigen Entscheidung der Leitung. — После окончательного решения руководства.',reading:'Nach der Durchführung der Erhebung erfolgte die Auswertung der gesammelten Daten. Die im Bericht dargestellten Ergebnisse wurden anschließend mit früheren Untersuchungen verglichen. Auf dieser Grundlage traf das Team eine Entscheidung über die weitere Umsetzung.',exercises:[
        choice('Nach ___ der Daten wurde ein Bericht erstellt.','der Auswertung',['auswerten','der Auswertung','ausgewertet','die Auswertung'],'Nach + Dativ, nominalisierte Form.','После предлога nach нужен Dativ.','Используй der Auswertung.'),
        choice('Wir müssen mehrere Möglichkeiten in Betracht ___.','ziehen',['nehmen','ziehen','stellen','bringen'],'Устойчивая конструкция in Betracht ziehen.','Это означает рассмотреть варианты.','Используй ziehen.'),
        fill('Die Ergebnisse werden den Teilnehmenden zur Verfügung ___.','gestellt','Zur Verfügung stellen в пассиве: gestellt werden.','Нужно «предоставляются».','Вставь Partizip II gestellt.'),
        translate('Переведи: После завершения проверки было принято решение.','Nach Abschluss der Prüfung wurde eine Entscheidung getroffen.',['Nach Abschluss der Prüfung wurde eine Entscheidung getroffen.'],'Номинализация Abschluss + Passiv.','Начни с Nach Abschluss der Prüfung.','Заверши wurde eine Entscheidung getroffen.'),
        order('Составь: Команда приняла окончательное решение.','Das Team traf eine endgültige Entscheidung.',['Das','Team','traf','eine','endgültige','Entscheidung'],'Eine Entscheidung treffen — принять решение.','Начни с Das Team traf.','Заверши eine endgültige Entscheidung.'),
        speak('Скажи: «Эти результаты имеют решающее значение».','Diese Ergebnisse sind von ausschlaggebender Bedeutung.',['Diese Ergebnisse sind von ausschlaggebender Bedeutung.'],'Von Bedeutung sein — иметь значение.','Используй von … Bedeutung.','Вставь ausschlaggebender.')
      ]},
      {title:'Сложные фразовые глаголы и оттенки смысла',englishTitle:'Idiomatic verbs and shades of meaning',grammar:'Trennbare/untrennbare Verben, Präpositionen and idiomatic collocations.',theory:'Многие немецкие глаголы требуют устойчивого предлога и падежа: sich beziehen auf + Akk, bestehen aus + Dat, abhängen von + Dat. Значение часто меняется с приставкой: feststellen, darstellen, herausfinden, voraussetzen. Учите глагол вместе с управлением и примером.',vocab:['sich beziehen auf — относиться к','abhängen von — зависеть от','bestehen aus — состоять из','sich auseinandersetzen mit — разбираться/полемизировать','herausfinden — выяснить','feststellen — установить','voraussetzen — предполагать','darstellen — представлять/изображать','die Auswirkung — последствие','die Herangehensweise — подход'],dialogue:'A: Worauf bezieht sich diese Aussage? — К чему относится это утверждение?\nB: Sie bezieht sich auf die Ergebnisse der letzten Studie. — Оно относится к результатам последнего исследования.\nA: Hängt die Entscheidung von den Kosten ab? — Решение зависит от расходов?\nB: Ja, und sie setzt eine genaue Prüfung voraus. — Да, и оно предполагает тщательную проверку.',reading:'Die Wirksamkeit der Maßnahme hängt von mehreren Faktoren ab. Der Bericht setzt sich ausführlich mit den möglichen Auswirkungen auseinander und stellt verschiedene Lösungsansätze dar.',exercises:[
        choice('Die Entscheidung hängt ___ den Kosten ab.','von',['auf','an','von','mit'],'Abhängen von + Dativ.','Нужно «зависеть от».','Используй von.'),
        choice('Der Bericht setzt sich ___ dem Problem auseinander.','mit',['auf','über','mit','für'],'Sich auseinandersetzen mit + Dativ.','Устойчивое управление.','Используй mit.'),
        fill('Diese Regel bezieht sich ___ alle Mitarbeitenden.','auf','Sich beziehen auf + Akkusativ.','Речь о том, к кому относится правило.','Вставь auf.'),
        translate('Переведи: Результат зависит от многих факторов.','Das Ergebnis hängt von vielen Faktoren ab.',['Das Ergebnis hängt von vielen Faktoren ab.'],'Abhängen von + Dativ.','Начни с Das Ergebnis hängt.','Заверши von vielen Faktoren ab.'),
        order('Составь: Исследование состоит из трёх частей.','Die Untersuchung besteht aus drei Teilen.',['Die','Untersuchung','besteht','aus','drei','Teilen'],'Bestehen aus + Dativ.','Начни с Die Untersuchung besteht.','Заверши aus drei Teilen.'),
        speak('Скажи: «Нам нужно выяснить причину».','Wir müssen die Ursache herausfinden.',['Wir müssen die Ursache herausfinden.'],'Herausfinden — выяснить.','Используй müssen и инфинитив в конце.','Заверши die Ursache herausfinden.')
      ]}
    ],
    es: [
      {title:'Subjuntivo в сложных контекстах',englishTitle:'Advanced subjunctive contexts',grammar:'Subjuntivo after aunque, cuando, antes de que, siempre que; indicative vs subjunctive.',theory:'Subjuntivo используется не только после желаний, но и при неопределённости, цели и будущих обстоятельствах: Te llamaré cuando llegue. Aunque puede llevar indicativo si el hecho es conocido, или subjuntivo если гипотетический: Aunque es caro… / Aunque sea caro… . Antes de que всегда требует subjuntivo.',vocab:['antes de que — прежде чем','siempre que — при условии что','a menos que — если только не','aunque — хотя','en cuanto — как только','con tal de que — при условии что','la incertidumbre — неопределённость','el requisito — требование','la excepción — исключение','el propósito — цель'],dialogue:'A: Te llamaré cuando llegue. — Я позвоню, когда приеду.\nB: Avísame antes de que salgas. — Предупреди меня, прежде чем уйдёшь.\nA: ¿Vendrás aunque llueva? — Ты придёшь, даже если будет дождь?\nB: Sí, siempre que no sea demasiado tarde. — Да, при условии, что не будет слишком поздно.',reading:'El equipo continuará el proyecto siempre que reciba financiación. Antes de que empiecen las obras, será necesario obtener varios permisos. Aunque el proceso sea complejo, esperan terminarlo a tiempo.',exercises:[
        choice('Te llamaré cuando ___ a casa.','llegue',['llego','llegaré','llegue','llegaba'],'Будущее обстоятельство после cuando требует subjuntivo.','Событие ещё не произошло.','Используй llegue.'),
        choice('Aunque ___ difícil, lo intentaré.','sea',['es','será','sea','era'],'Гипотетическая уступка — subjuntivo.','Неизвестно, насколько трудно.','Используй sea.'),
        fill('Antes de que tú ___, necesito hablar contigo. (уйдёшь)','salgas','Antes de que требует subjuntivo.','Речь о будущем действии.','Для salir, tú — salgas.'),
        translate('Переведи: Мы начнём, как только они приедут.','Empezaremos en cuanto lleguen.',['Empezaremos en cuanto lleguen.'],'En cuanto + subjuntivo для будущего.','Начни с Empezaremos.','Заверши en cuanto lleguen.'),
        order('Составь: При условии, что ты согласишься, мы сможем продолжить.','Siempre que estés de acuerdo, podemos continuar.',['Siempre','que','estés','de','acuerdo','podemos','continuar'],'Siempre que + subjuntivo для условия.','Начни с Siempre que estés de acuerdo.','Затем podemos continuar.'),
        speak('Скажи: «Я останусь, если только не станет слишком поздно».','Me quedaré a menos que sea demasiado tarde.',['Me quedaré a menos que sea demasiado tarde.'],'A menos que требует subjuntivo.','Используй me quedaré.','Заверши a menos que sea demasiado tarde.')
      ]},
      {title:'Пассив, безличность и формальный регистр',englishTitle:'Passive, impersonal structures and register',grammar:'Pasiva perifrástica, pasiva refleja, se impersonal and formal reporting.',theory:'В официальной речи можно использовать ser + participio: La propuesta fue aprobada. Pasiva refleja с se звучит естественно для общих процессов: Se publicaron los resultados. Безличное se: Se vive bien aquí. В формальных текстах избегайте чрезмерного использования пассива, если активная форма яснее.',vocab:['ser aprobado — быть одобренным','se publicó — было опубликовано','la convocatoria — объявление/набор','el procedimiento — процедура','la normativa — нормативы','el organismo — организация/ведомство','la solicitud — заявка','la resolución — постановление','el requisito — требование','la transparencia — прозрачность'],dialogue:'A: ¿Cuándo se publicarán los resultados? — Когда опубликуют результаты?\nB: Se publicarán la próxima semana. — Их опубликуют на следующей неделе.\nA: ¿La propuesta ya fue aprobada? — Предложение уже одобрили?\nB: Sí, fue aprobada ayer por el comité. — Да, его одобрили вчера комитетом.',reading:'La nueva normativa fue aprobada por el consejo el mes pasado. Desde entonces se han publicado varias instrucciones y se han recibido numerosas solicitudes. Las decisiones se comunicarán individualmente.',exercises:[
        choice('La propuesta ___ aprobada por el comité.','fue',['fue','ha','es de','será de'],'Pasiva perifrástica en indefinido.','Решение уже состоялось.','Используй fue aprobada.'),
        choice('En esta oficina se ___ muchas solicitudes.','reciben',['recibe','reciben','recibió','recibiendo'],'Se пассивное согласуется с множественным числом.','Solicitudes — множественное число.','Используй reciben.'),
        fill('Los resultados se ___ publicado esta mañana. (были)','han','Pretérito perfecto пассива refleja: se han publicado.','Нужно вспомогательное haber.','Вставь han.'),
        translate('Переведи: Заявки будут рассмотрены завтра.','Las solicitudes serán revisadas mañana.',['Las solicitudes serán revisadas mañana.'],'Futuro пассив: serán + participio.','Начни с Las solicitudes serán.','Заверши revisadas mañana.'),
        order('Составь: Результаты были опубликованы вчера.','Los resultados se publicaron ayer.',['Los','resultados','se','publicaron','ayer'],'Pasiva refleja en indefinido.','Начни с Los resultados.','Затем se publicaron ayer.'),
        speak('Скажи: «Решение будет сообщено каждому участнику».','La decisión será comunicada a cada participante.',['La decisión será comunicada a cada participante.'],'Futuro пассива.','Используй será comunicada.','Заверши a cada participante.')
      ]},
      {title:'Условные конструкции и сожаление',englishTitle:'Advanced conditionals and regret',grammar:'Third conditional, mixed conditionals, ojalá and si clauses.',theory:'Condicional compuesto описывает нереализованный результат прошлого: Si hubiera sabido, habría venido. Mixed conditional связывает прошлое с настоящим: Si hubiera estudiado, tendría otro trabajo ahora. Ojalá + subjuntivo выражает желание; для сожаления о прошлом — ojalá hubiera… .',vocab:['si hubiera — если бы было','habría podido — смог бы','ojalá — если бы только','de haber sabido — если бы знал','el arrepentimiento — сожаление','la oportunidad — возможность','perderse — упустить','aprovechar — воспользоваться','debería haber — следовало бы','en retrospectiva — оглядываясь назад'],dialogue:'A: ¿Habrías aceptado el trabajo? — Ты бы принял эту работу?\nB: Sí, si me hubieran ofrecido mejores condiciones. — Да, если бы мне предложили лучшие условия.\nA: ¿Y ahora? — А сейчас?\nB: Si hubiera aceptado, viviría en otra ciudad. — Если бы я согласился, сейчас жил бы в другом городе.',reading:'En retrospectiva, habría tomado otra decisión. Si hubiera pedido consejo, quizá habría evitado algunos errores. Aun así, la experiencia me ha enseñado mucho y ahora sé qué haría de otra manera.',exercises:[
        choice('Si hubiera estudiado más, ___ el examen.','habría aprobado',['aprobaría','habría aprobado','aprobé','aprobaré'],'Third Conditional: hubiera + participio, habría + participio.','Речь о нереальном прошлом.','Используй habría aprobado.'),
        choice('Si hubiera aceptado, ahora ___ en Madrid.','viviría',['habría vivido','vivía','viviría','viví'],'Mixed conditional: прошлое условие, настоящий результат.','Маркер ahora.','Используй condicional simple viviría.'),
        fill('Ojalá ___ más tiempo ayer. (у меня было бы)','hubiera tenido','Ojalá + pluscuamperfecto de subjuntivo для сожаления о прошлом.','Желание относится к завершённому вчерашнему дню.','Вставь hubiera tenido.'),
        translate('Переведи: Если бы я знал, я бы тебе позвонил.','Si lo hubiera sabido, te habría llamado.',['Si lo hubiera sabido, te habría llamado.'],'Third Conditional.','Начни с Si lo hubiera sabido.','Заверши te habría llamado.'),
        order('Составь: Жаль, что я не воспользовался возможностью.','Ojalá hubiera aprovechado la oportunidad.',['Ojalá','hubiera','aprovechado','la','oportunidad'],'Ojalá + pluscuamperfecto subjuntivo.','Начни с Ojalá hubiera.','Заверши aprovechado la oportunidad.'),
        speak('Скажи: «Тебе следовало бы сказать мне раньше».','Deberías habérmelo dicho antes.',['Deberías habérmelo dicho antes.'],'Deberías haber + participio выражает сожаление/упрёк.','Начни с Deberías haber.','Используй habérmelo dicho.')
      ]},
      {title:'Связность, идиомы и точная лексика',englishTitle:'Cohesion, idioms and lexical precision',grammar:'Discourse markers, collocations, idiomatic expressions and register.',theory:'B2 предполагает точное управление связностью: por consiguiente — следовательно, no obstante — тем не менее, a fin de cuentas — в конечном счёте. Устойчивые сочетания нельзя переводить дословно: tener en cuenta, llevar a cabo, poner de manifiesto. Выбирайте регистр и не перегружайте текст связками.',vocab:['no obstante — тем не менее','por consiguiente — следовательно','a fin de cuentas — в конечном счёте','poner de manifiesto — выявить','llevar a cabo — осуществить','tener en cuenta — учитывать','dar lugar a — приводить к','el planteamiento — подход','la repercusión — влияние','la coherencia — связность'],dialogue:'A: El plan es ambicioso. — План амбициозный.\nB: Sí, no obstante, tenemos recursos suficientes. — Да, тем не менее у нас достаточно ресурсов.\nA: ¿Has tenido en cuenta los riesgos? — Ты учёл риски?\nB: Por supuesto. El análisis puso de manifiesto varios problemas. — Конечно. Анализ выявил несколько проблем.',reading:'El estudio puso de manifiesto una mejora significativa. No obstante, conviene tener en cuenta las limitaciones de la muestra. Por consiguiente, los resultados deben interpretarse con cautela. A fin de cuentas, la investigación ofrece una base útil para futuros trabajos.',exercises:[
        choice('El informe puso ___ varios problemas.','de manifiesto',['en cuenta','de manifiesto','a cabo','por consiguiente'],'Poner de manifiesto — выявить/обнаружить.','Нужно сказать «выявил проблемы».','Используй устойчивое сочетание de manifiesto.'),
        choice('Debemos tener ___ todos los factores.','en cuenta',['de manifiesto','en cuenta','a cabo','por medio'],'Tener en cuenta — учитывать.','Речь об учёте факторов.','Выбери en cuenta.'),
        fill('El equipo llevó ___ el proyecto con éxito.','a cabo','Llevar a cabo — осуществить.','Проект был успешно реализован.','Вставь a cabo.'),
        translate('Переведи: Тем не менее, мы должны продолжить.','No obstante, debemos continuar.',['No obstante, debemos continuar.'],'No obstante вводит контраст.','Начни с No obstante.','Заверши debemos continuar.'),
        order('Составь: В конечном счёте, решение зависит от бюджета.','A fin de cuentas, la decisión depende del presupuesto.',['A','fin','de','cuentas','la','decisión','depende','del','presupuesto'],'A fin de cuentas — в конечном счёте.','Начни с A fin de cuentas.','Заверши la decisión depende del presupuesto.'),
        speak('Скажи: «Следовательно, результаты нужно интерпретировать осторожно».','Por consiguiente, los resultados deben interpretarse con cautela.',['Por consiguiente, los resultados deben interpretarse con cautela.'],'Por consiguiente — следовательно.','Начни с Por consiguiente.','Заверши deben interpretarse con cautela.')
      ]}
      ,{title:'Относительные конструкции и номинализация',englishTitle:'Relative clauses and nominalisation',grammar:'Cuyo, el cual, lo que; nominalisation and formal collocations.',theory:'В формальном испанском используются el cual/la cual/los cuales/las cuales, особенно после предлогов. Cuyo выражает принадлежность и согласуется с последующим существительным. Номинализация превращает действие в существительное: decidir → decisión, desarrollar → desarrollo. Она характерна для официальных текстов, но не должна ухудшать ясность.',vocab:['el cual — который','cuyo — чей','lo que — то, что','el desarrollo — развитие','la decisión — решение','la aprobación — одобрение','la mejora — улучшение','la investigación — исследование','el cumplimiento — соблюдение','la consecuencia — последствие'],dialogue:'A: ¿Has leído el informe, el cual se publicó ayer? — Ты прочитал отчёт, который опубликовали вчера?\nB: Sí. La decisión cuya aprobación esperábamos aparece al final. — Да. Решение, одобрения которого мы ждали, указано в конце.\nA: ¿Y qué opinas de lo que propone? — А что думаешь о том, что он предлагает?\nB: El desarrollo es interesante, aunque requiere más análisis. — Развитие интересное, хотя требует дополнительного анализа.',reading:'El informe, en el cual se analizan los resultados, destaca varias mejoras. La aprobación del nuevo procedimiento dependerá del cumplimiento de ciertos requisitos. Lo que resulta más importante es que la decisión se tome con transparencia.',exercises:[
        choice('La empresa, en ___ trabajé, ha cambiado mucho.','la cual',['que','la cual','cuyo','quien'],'После предлога en используется el cual/la cual.','Empresa — женский род.','Выбери en la cual.'),
        choice('Es el autor ___ libro ganó un premio.','cuyo',['que','quien','cuyo','lo que'],'Cuyo согласуется с libro.','Выражается принадлежность.','Используй cuyo libro.'),
        fill('No entiendo ___ quieres decir. (то, что)','lo que','Lo que означает «то, что».','Нужно местоименное выражение для целой мысли.','Вставь lo que.'),
        translate('Переведи: Это решение, одобрение которого мы ждали.','Es la decisión cuya aprobación esperábamos.',['Es la decisión cuya aprobación esperábamos.'],'Cuyo согласуется с aprobación, женский род.','Начни с Es la decisión.','Затем cuya aprobación esperábamos.'),
        order('Составь: То, что он предлагает, требует анализа.','Lo que propone requiere un análisis.',['Lo','que','propone','requiere','un','análisis'],'Lo que вводит придаточную конструкцию.','Начни с Lo que propone.','Затем requiere un análisis.'),
        speak('Скажи: «Решение должно быть принято прозрачно».','La decisión debe tomarse con transparencia.',['La decisión debe tomarse con transparencia.'],'Debe + infinitivo pronominal tomarse.','Начни с La decisión debe.','Заверши tomarse con transparencia.')
      ]}
    ],

    fr: [
      {title:'Сложный subjonctif и оттенки значения',englishTitle:'Advanced subjunctive and nuance',grammar:'Subjonctif passé, bien que, quoique, à condition que, pourvu que.',theory:'Subjonctif passé образуется с avoir/être au subjonctif + participe passé: Je suis content que tu sois venu. Уступительные союзы bien que и quoique требуют subjonctif. À condition que/pourvu que выражают условие. Indicatif/subjonctif после bien que не выбирается по времени, а обязателен по конструкции.',vocab:['quoique — хотя','pourvu que — при условии что','à condition que — при условии что','il est peu probable — маловероятно','bien que — хотя','la nuance — оттенок','la réserve — оговорка','l’éventualité — возможность','s’avérer — оказаться','la condition — условие'],dialogue:'A: Tu viendras, pourvu que tu sois libre? — Ты придёшь, если будешь свободен?\nB: Oui, à condition que la réunion soit terminée. — Да, при условии, что встреча закончится.\nA: Je suis content que tu aies accepté. — Я рад, что ты согласился.\nB: Bien que ce soit compliqué, je ferai de mon mieux. — Хотя это сложно, я сделаю всё возможное.',reading:'Bien que le projet ait rencontré plusieurs difficultés, il a été mené à bien. Les responsables sont satisfaits que les équipes aient pu collaborer efficacement, pourvu que les ressources nécessaires soient disponibles.',exercises:[
        choice('Je suis heureux que tu ___ venu.','sois',['es','sois','seras','étais'],'Subjonctif passé de venir: sois venu.','После heureux que требуется subjonctif.','Используй sois.'),
        choice('Bien qu’il ___ tard, nous continuons.','soit',['est','sera','soit','était'],'Bien que + subjonctif.','Уступительная конструкция.','Выбери soit.'),
        fill('Pourvu que tout ___ bien! (проходит)','se passe','Pourvu que + subjonctif.','Надежда/условие.','Форма subjonctif se passe.'),
        translate('Переведи: Я рад, что вы пришли.','Je suis ravi que vous soyez venus.',['Je suis ravi que vous soyez venus.','Je suis contente que vous soyez venus.'],'Subjonctif passé: soyez venus.','Начни с Je suis ravi que.','Заверши vous soyez venus.'),
        order('Составь: При условии, что все согласны, мы продолжим.','À condition que tout le monde soit d’accord, nous continuerons.',['À','condition','que','tout','le','monde','soit','d’accord','nous','continuerons'],'À condition que + subjonctif.','Начни с À condition que.','Затем nous continuerons.'),
        speak('Скажи: «Хотя это и сложно, решение возможно».','Quoique ce soit difficile, la solution est possible.',['Quoique ce soit difficile, la solution est possible.'],'Quoique требует subjonctif.','Начни с Quoique ce soit difficile.','Заверши la solution est possible.')
      ]},
      {title:'Сложные условные конструкции',englishTitle:'Advanced conditionals and hypothetical reasoning',grammar:'Si + plus-que-parfait/conditionnel passé; inversion formelle; sans que.',theory:'Для нереального прошлого: Si j’avais su, je serais venu. Для формального условия возможна инверсия: Eût-il accepté, nous aurions commencé. Sans que требует subjonctif. Различайте conditionnel как гипотезу и futur dans le passé в повествовании.',vocab:['à supposer que — предположим, что','dans l’hypothèse où — в случае если','faute de — за неимением','sans que — без того чтобы','à défaut de — при отсутствии','l’hypothèse — гипотеза','la conséquence — последствие','regretter — сожалеть','l’éventualité — вероятность','sous réserve que — при условии что'],dialogue:'A: Et si nous avions choisi l’autre option? — А если бы мы выбрали другой вариант?\nB: Nous aurions probablement gagné du temps. — Вероятно, мы бы сэкономили время.\nA: À supposer que le budget soit disponible, que proposerais-tu? — Предположим, бюджет доступен, что бы ты предложил?\nB: Je lancerais une phase pilote. — Я бы запустил пилотный этап.',reading:'Dans l’hypothèse où les résultats seraient confirmés, le programme pourrait être étendu. Faute de ressources suffisantes, il faudrait toutefois revoir le calendrier. La décision devrait être prise sans que les équipes soient mises sous pression.',exercises:[
        choice('Si nous avions su, nous ___ plus tôt.','serions venus',['venions','serons venus','serions venus','sommes venus'],'Plus-que-parfait + conditionnel passé.','Нереализованное прошлое.','Выбери serions venus.'),
        choice('Je partirai sans que tu ___ besoin de m’accompagner.','aies',['as','auras','aies','avais'],'Sans que требует subjonctif.','Это придаточное с безличной необходимостью.','Форма subjonctif avoir — aies.'),
        fill('À supposer qu’il ___ disponible, nous commencerons. (быть)','soit','À supposer que + subjonctif.','Гипотетическое условие.','Вставь soit.'),
        translate('Переведи: Если бы я знал, я бы не согласился.','Si j’avais su, je n’aurais pas accepté.',['Si j’avais su, je n’aurais pas accepté.'],'Si + plus-que-parfait, conditionnel passé.','Начни с Si j’avais su.','Заверши je n’aurais pas accepté.'),
        order('Составь: При отсутствии доказательств, вывод невозможен.','Faute de preuves, la conclusion est impossible.',['Faute','de','preuves','la','conclusion','est','impossible'],'Faute de + nom выражает отсутствие.','Начни с Faute de preuves.','Затем la conclusion est impossible.'),
        speak('Скажи: «Предположим, что всё пойдёт по плану».','À supposer que tout se passe comme prévu.',['À supposer que tout se passe comme prévu.'],'À supposer que + subjonctif.','Начни с À supposer que.','Используй se passe comme prévu.')
      ]},
      {title:'Сложные местоименные конструкции',englishTitle:'Advanced pronoun structures',grammar:'Double pronouns, lequel forms, dont/duquel, en/y and relative clauses.',theory:'Относительные местоимения lequel/laquelle/lesquels согласуются с antecedent и часто идут после предлога: avec lequel, à laquelle. Dont заменяет de + antecedent. Duquel используется после сложных предлогов: près duquel. Порядок двойных местоимений важен: Je le lui donne; J’y en ai mis (редкие сочетания требуют контекста).',vocab:['auquel — которому/к которому','duquel — которого/от которого','laquelle — которая','lesquels — которые','dont — о котором/чьего','auprès de — рядом с/у','à l’égard de — по отношению к','se souvenir de — помнить','faire référence à — ссылаться на','le pronom relatif — относительное местоимение'],dialogue:'A: C’est le dossier auquel tu fais référence? — Это то досье, на которое ты ссылаешься?\nB: Oui, c’est celui dont je t’ai parlé. — Да, это то, о котором я тебе говорил.\nA: Et la collègue avec laquelle tu travailles? — А коллега, с которой ты работаешь?\nB: Elle a déjà envoyé les documents. — Она уже отправила документы.',reading:'Le rapport auquel nous faisons référence a été publié hier. Les conclusions dont il est question sont détaillées dans la deuxième partie, près de laquelle se trouve une annexe explicative.',exercises:[
        choice('C’est le projet auquel nous ___ intéressons.','nous',['nous','y','en','le'],'S’intéresser à quelque chose; pronominal verb uses nous.','Подлежащее nous.','Используй nous nous intéressons, но здесь после auquel — nous.'),
        choice('La personne avec ___ je travaille est experte.','laquelle',['qui','laquelle','dont','où'],'Après avec, lequel согласуется с personne.','Формальный относительный оборот.','Выбери laquelle.'),
        fill('Le sujet ___ je parle est complexe.','dont','Parler de quelque chose → dont.','Глагол требует de.','Вставь dont.'),
        translate('Переведи: Это документ, на который я ссылаюсь.','C’est le document auquel je fais référence.',['C’est le document auquel je fais référence.'],'Faire référence à → auquel.','Начни с C’est le document.','Заверши auquel je fais référence.'),
        order('Составь: Коллега, с которой я работаю, живёт в Лионе.','La collègue avec laquelle je travaille habite à Lyon.',['La','collègue','avec','laquelle','je','travaille','habite','à','Lyon'],'Avec laquelle — согласование с коллегой, женский род.','Начни с La collègue.','Затем avec laquelle je travaille habite à Lyon.'),
        speak('Скажи: «Это вопрос, о котором мы говорили».','C’est la question dont nous avons parlé.',['C’est la question dont nous avons parlé.'],'Parler de → dont.','Начни с C’est la question.','Заверши dont nous avons parlé.')
      ]},
      {title:'Аргументация, связность и стилистика',englishTitle:'Argumentation, cohesion and style',grammar:'Connecteurs logiques, nominalisation, concession and formal collocations.',theory:'B2 письменная речь требует точных логических связок: toutefois, dès lors, en revanche, par conséquent. Номинализация помогает формальному стилю: améliorer → amélioration. Устойчивые сочетания: prendre en considération, mettre en œuvre, remettre en question. Не используй сложные связки механически — они должны отражать логику.',vocab:['toutefois — однако','dès lors — с этого момента/следовательно','en revanche — напротив','par conséquent — следовательно','mettre en œuvre — реализовать','remettre en question — ставить под сомнение','prendre en considération — учитывать','l’amélioration — улучшение','la mise en place — внедрение','la pertinence — уместность'],dialogue:'A: La proposition est intéressante. — Предложение интересное.\nB: Toutefois, sa mise en œuvre sera coûteuse. — Однако его внедрение будет дорогим.\nA: A-t-on pris les risques en considération? — Риски учли?\nB: Oui, par conséquent, le calendrier a été adapté. — Да, поэтому график скорректировали.',reading:'La mise en place de cette réforme pourrait améliorer le service. Toutefois, sa pertinence dépendra des moyens disponibles. Les responsables devront prendre en considération les besoins des usagers et remettre en question certaines procédures existantes.',exercises:[
        choice('La réforme est utile; ___, elle reste coûteuse.','toutefois',['par conséquent','toutefois','dès lors','en effet'],'Toutefois вводит контраст.','Вторая часть ограничивает первую.','Выбери связку «однако».'),
        choice('Il faut prendre les besoins des usagers en ___.','considération',['question','œuvre','considération','place'],'Prendre en considération — учитывать.','Устойчивая формальная коллокация.','Выбери considération.'),
        fill('La nouvelle politique sera mise en ___ en septembre.','œuvre','Mettre en œuvre — реализовать.','Фраза о внедрении политики.','Вставь œuvre.'),
        translate('Переведи: Следовательно, график необходимо пересмотреть.','Par conséquent, le calendrier doit être revu.',['Par conséquent, le calendrier doit être revu.'],'Par conséquent — следовательно.','Начни с Par conséquent.','Заверши le calendrier doit être revu.'),
        order('Составь: Однако его уместность остаётся спорной.','Toutefois, sa pertinence reste discutable.',['Toutefois','sa','pertinence','reste','discutable'],'Toutefois вводит уступку/контраст.','Начни с Toutefois.','Затем sa pertinence reste discutable.'),
        speak('Скажи: «Нужно учитывать долгосрочные последствия».','Il faut prendre en considération les conséquences à long terme.',['Il faut prendre en considération les conséquences à long terme.'],'Prendre en considération — учитывать.','Начни с Il faut.','Используй prendre en considération.')
      ]}
      ,{title:'Пассив, причинность и сложные формальные обороты',englishTitle:'Passive voice and formal structures',grammar:'Voix passive in multiple tenses; faire/laisser + infinitif; nominalisation.',theory:'Пассив строится с être + participe passé и согласуется с подлежащим: Les mesures ont été prises. Faire + infinitif показывает, что действие поручено другому: faire vérifier un document. В официальной речи часто встречается номинализация: mettre en œuvre → la mise en œuvre. Старайтесь сохранять ясность и не злоупотреблять пассивом.',vocab:['la mise en œuvre — реализация','être pris en compte — учитываться','être remis en cause — ставиться под сомнение','faire vérifier — поручить проверить','la démarche — подход/процедура','la prise en charge — принятие на себя','la responsabilité — ответственность','la réglementation — регулирование','la conséquence — последствие','le dispositif — механизм/система'],dialogue:'A: Les nouvelles mesures ont-elles été mises en œuvre? — Новые меры уже реализованы?\nB: Oui, elles ont été appliquées le mois dernier. — Да, их применили в прошлом месяце.\nA: Les résultats seront-ils vérifiés? — Результаты проверят?\nB: Oui, nous allons les faire examiner par un expert. — Да, мы поручим эксперту их изучить.',reading:'Les nouvelles dispositions ont été adoptées après plusieurs consultations. Leur mise en œuvre sera suivie par un comité indépendant. Les éventuelles difficultés devront être prises en compte afin que le dispositif puisse être amélioré.',exercises:[
        choice('Les mesures ___ prises la semaine dernière.','ont été',['ont','ont été','étaient de','seront'],'Passé composé passif: avoir + été + participe passé.','Меры были приняты.','Используй ont été prises.'),
        choice('Nous allons faire ___ le document.','vérifier',['vérifié','vérifier','vérification','vérifiant'],'Faire + infinitif.','Кто-то другой проверит документ.','После faire ставится infinitif.'),
        fill('Les difficultés doivent être prises en ___. (учтены)','compte','Être pris en compte — учитываться.','Устойчивое выражение.','Добавь compte.'),
        translate('Переведи: Эти правила были введены в прошлом году.','Ces règles ont été mises en place l’année dernière.',['Ces règles ont été mises en place l’année dernière.'],'Passé composé passif.','Начни с Ces règles ont été.','Заверши mises en place l’année dernière.'),
        order('Составь: Результаты будут проверены независимым комитетом.','Les résultats seront vérifiés par un comité indépendant.',['Les','résultats','seront','vérifiés','par','un','comité','indépendant'],'Futur simple passif.','Начни с Les résultats seront.','Затем vérifiés par un comité indépendant.'),
        speak('Скажи: «Нам нужно поручить эксперту проверить документы».','Nous devons faire vérifier les documents par un expert.',['Nous devons faire vérifier les documents par un expert.'],'Faire + infinitif выражает порученное действие.','Начни с Nous devons faire vérifier.','Заверши les documents par un expert.')
      ]}
    ],

    zh: [
      {title:'Пассивная конструкция 被',englishTitle:'The 被 passive construction',grammar:'被 + agent + verb; 让/叫 passive; result complements.',theory:'被 показывает, что подлежащее подвергается действию: 我的手机被弟弟拿走了。Исполнитель может быть указан после 被 или опущен. В отличие от 把, где фокус на воздействии на объект, 被 фокусирует на том, что произошло с объектом. Часто употребляется с результативным дополнением или 了.',vocab:['被 — пассивная конструкция','拿走 — унести','打破 — разбить','弄坏 — испортить','偷 — украсть','发现 — обнаружить','受到 — подвергаться/получать','影响 — влияние','保护 — защищать','损失 — потеря'],dialogue:'A: 你的手机怎么了？ — Что случилось с твоим телефоном?\nB: 我的手机被弟弟拿走了。 — Мой телефон унёс младший брат.\nA: 后来找到了吗？ — Потом нашёлся?\nB: 找到了，但是屏幕被打破了。 — Нашёлся, но экран разбили.',reading:'昨天办公室的电脑被人拿走了。大家发现以后马上报告了经理。后来电脑在会议室找到了，但是里面的一些文件被删除了。',exercises:[
        choice('我的自行车___人偷走了。','被',['把','被','给','对'],'被 вводит пассивное действие.','Велосипед подвергся краже.','Используй 被.'),
        choice('窗户被风___了。','打破',['打破','打开','打好','打走'],'打破 — разбить, результат действия.','Ветер разбил окно.','Выбери результативный глагол 打破.'),
        fill('我的包被别人拿___了。','走','拿走 — унести.','Результат действия — вещь унесли.','Добавь направление/результат 走.'),
        translate('Переведи: Мой телефон был украден.','我的手机被偷了。',['我的手机被偷了。','我的手机被人偷了。'],'被 + действие + 了.','Начни с 我的手机被.','Заверши 偷了.'),
        order('Составь: Его машину вчера отремонтировали.','他的车昨天被修好了。',['他的车','昨天','被','修好','了'],'被 + глагол + результат + 了.','Начни с 他的车昨天被.','Заверши 修好了.'),
        speak('Скажи: «Дверь была закрыта».','门被关上了。',['门被关上了。','门被关上了'],'被 + 关上 + 了.','Начни с 门被.','Заверши 关上了.')
      ]},
      {title:'Сложные дополнения и направление',englishTitle:'Directional and result complements',grammar:'复合趋向补语, 得/不 result potential, 把/被 in context.',theory:'Направительные дополнения могут быть сложными: 走进来 — войти сюда, 拿出去 — вынести наружу, 跑上去 — забежать наверх. Потенциальная форма 得/不 показывает, возможно ли достичь результата: 看得懂 / 看不懂, 拿得动 / 拿不动. Выбирайте направление относительно говорящего.',vocab:['走进来 — войти сюда','拿出去 — вынести наружу','跑上去 — забежать наверх','送回来 — принести обратно','看得懂 — могу понять прочитанное','听不清 — не расслышать','拿得动 — могу поднять','放不下 — не помещается','方向 — направление','结果 — результат'],dialogue:'A: 你能把这个箱子拿上去吗？ — Можешь отнести эту коробку наверх?\nB: 太重了，我拿不动。 — Слишком тяжёлая, я не могу поднять.\nA: 那我帮你拿进去。 — Тогда я помогу занести её внутрь.\nB: 谢谢，我们一起搬。 — Спасибо, понесём вместе.',reading:'小王把书拿进来以后，放在桌子上。他想把大箱子搬上楼，但是箱子太重，搬不动。最后他请朋友帮忙把箱子送上去了。',exercises:[
        choice('这个字太小，我看___。','不清楚',['得清楚','不清楚','得懂','不动'],'看不清楚 — не удаётся ясно разглядеть.','Слишком мелкий шрифт.','Используй потенциальное дополнение 不清楚.'),
        choice('箱子太重了，我拿___。','不动',['得动','不动','不清楚','得懂'],'拿不动 — не могу поднять/нести.','Речь о физической возможности.','Выбери 不动.'),
        fill('请把椅子搬___来。 (сюда)','进','搬进来 — внести сюда.','Направление к говорящему внутрь.','Используй 进来.'),
        translate('Переведи: Я не могу понять эту статью.','我看不懂这篇文章。',['我看不懂这篇文章。','我看不懂这篇文章'],'看不懂 — не могу понять прочитанное.','Начни с 我看不懂.','Заверши 这篇文章.'),
        order('Составь: Он вынес коробку наружу.','他把箱子拿出去了。',['他','把','箱子','拿','出去','了'],'把 + объект + направление + 了.','Начни с 他把箱子.','Заверши 拿出去了.'),
        speak('Скажи: «Я могу понять этот текст».','我看得懂这篇文章。',['我看得懂这篇文章。','我看得懂这篇文章'],'看得懂 — способен понять текст.','Используй 看得懂.','Заверши 这篇文章.')
      ]},
      {title:'Сложные условные и уступительные связи',englishTitle:'Advanced conditions and concession',grammar:'即使…也…, 不管…都…, 既然…就…, 除非…否则….',theory:'即使…也… — даже если, 不管…都… — независимо от того, 既然…就… — раз уж…, 除非…否则… — если только не…, иначе. Эти конструкции связывают части предложения и задают логическое отношение. Не заменяйте их друг другом: условие, уступка и исход различаются.',vocab:['即使 — даже если','不管 — независимо от','既然 — раз уж','除非 — если только не','否则 — иначе','无论 — независимо от того','条件 — условие','结果 — результат','坚持 — продолжать/настаивать','决定 — решение'],dialogue:'A: 即使下雨，你也要去吗？ — Даже если будет дождь, ты всё равно пойдёшь?\nB: 是的，我已经决定了。 — Да, я уже решил.\nA: 既然你决定了，我就不劝你了。 — Раз ты решил, я не буду тебя отговаривать.\nB: 谢谢你理解。 — Спасибо за понимание.',reading:'不管遇到什么困难，我们都应该坚持学习。即使进步很慢，也不要放弃。既然已经开始了，就要给自己足够的时间。',exercises:[
        choice('___天气怎么样，我们都要出发。','不管',['即使','不管','既然','除非'],'不管…都… выражает независимость от условия.','Погода не меняет решение.','Используй 不管.'),
        choice('即使很难，___我也要试试。','我',['我','因为','所以','如果'],'即使…也… — уступительная пара.','Нужно подлежащее второй части.','Поставь 我 перед 也.'),
        fill('既然你来了，___一起吃饭吧。','就','既然…就… — раз уж…, то….','Вторая часть — следствие.','Добавь 就.'),
        translate('Переведи: Даже если будет трудно, я не сдамся.','即使很难，我也不会放弃。',['即使很难，我也不会放弃。','即使困难，我也不会放弃。'],'即使…也… выражает уступку.','Начни с 即使很难.','Заверши 我也不会放弃.'),
        order('Составь: Если не поторопишься, иначе опоздаешь.','除非你快一点儿，否则会迟到。',['除非','你','快一点儿','否则','会','迟到'],'除非…否则… задаёт условие и последствие.','Начни с 除非你快一点儿.','Затем 否则会迟到.'),
        speak('Скажи: «Раз ты уже решил, я поддержу тебя».','既然你已经决定了，我就支持你。',['既然你已经决定了，我就支持你。','既然你已经决定了我就支持你'],'既然…就… для логического следствия.','Начни с 既然你已经决定了.','Затем 我就支持你.')
      ]},
      {title:'Абстрактные понятия и аргументация',englishTitle:'Abstract concepts and argumentation',grammar:'不但…而且…, 与其…不如…, 对…而言, 从…来看.',theory:'Для аргументации используйте 不但…而且… (не только…, но и…), 与其…不如… (вместо того чтобы…, лучше…), 对…而言 (для/с точки зрения), 从…来看 (с точки зрения). Эти конструкции помогают выражать сравнение стратегий и обосновывать позицию.',vocab:['不但 — не только','而且 — к тому же','与其 — вместо того чтобы','不如 — лучше','对…而言 — с точки зрения','从…来看 — исходя из','影响 — влияние','原因 — причина','选择 — выбор','观点 — точка зрения'],dialogue:'A: 你觉得这个办法怎么样？ — Что ты думаешь об этом способе?\nB: 对我而言，不但方便，而且效率很高。 — Для меня он не только удобен, но и очень эффективен.\nA: 与其现在决定，不如再考虑一下。 — Вместо того чтобы решать сейчас, лучше ещё подумать.\nB: 你说得有道理。 — Ты прав.',reading:'从长远来看，学习外语不但能提高沟通能力，而且能让人更了解不同文化。与其害怕犯错，不如多练习。对每个人而言，坚持都很重要。',exercises:[
        choice('他___会说中文，___会说法语。','不但；而且',['虽然；但是','不但；而且','因为；所以','如果；就'],'不但…而且… — не только…, но и….','Перечисляются два навыка.','Выбери парную конструкцию.'),
        choice('与其等别人，不如自己___。','开始',['开始','因为','所以','虽然'],'与其…不如… советует лучший вариант.','Лучше начать самому.','Поставь глагол 开始.'),
        fill('对我___，健康最重要。','而言','对…而言 — с точки зрения.','Нужно завершить устойчивую конструкцию.','Добавь 而言.'),
        translate('Переведи: С точки зрения будущего, это очень важно.','从未来来看，这很重要。',['从未来来看，这很重要。','从长远来看，这很重要。'],'从…来看 вводит перспективу.','Начни с 从…来看.','Заверши 这很重要.'),
        order('Составь: Вместо того чтобы жаловаться, лучше искать решение.','与其抱怨，不如寻找办法。',['与其','抱怨','不如','寻找','办法'],'与其…不如… противопоставляет два варианта.','Начни с 与其抱怨.','Затем 不如寻找办法.'),
        speak('Скажи: «Для меня практика важнее теории».','对我而言，练习比理论更重要。',['对我而言，练习比理论更重要。','对我来说，练习比理论更重要。'],'对我而言 — для меня.','Начни с 对我而言.','Заверши 练习比理论更重要.')
      ]},
      {title:'Сложные дополнения и естественная речь',englishTitle:'Advanced complements and natural speech',grammar:'把/被, 趋向补语, 结果补语, 兼语句 and collocations.',theory:'Продвинутая речь сочетает конструкции в контексте. 把 показывает воздействие на объект; 被 — пассив. 兼语句: 请你帮我一下 (попросить кого-то сделать что-то). Устойчивые сочетания помогают звучать естественно: 取得进步, 解决问题, 提出建议. Изучайте словосочетания целиком.',vocab:['取得进步 — добиться прогресса','解决问题 — решить проблему','提出建议 — предложить совет','保持联系 — поддерживать связь','安排时间 — планировать время','受到欢迎 — пользоваться популярностью','认真考虑 — серьёзно обдумать','提高效率 — повысить эффективность','互相帮助 — помогать друг другу','适应环境 — адаптироваться к среде'],dialogue:'A: 你能帮我解决这个问题吗？ — Можешь помочь мне решить эту проблему?\nB: 可以。你先把情况说清楚。 — Конечно. Сначала объясни ситуацию ясно.\nA: 我已经提出了两个建议。 — Я уже предложил два решения.\nB: 很好，我们一起认真考虑。 — Отлично, давай вместе всё тщательно обдумаем.',reading:'为了提高效率，团队决定重新安排时间。大家提出了几个建议，并一起解决了主要问题。虽然过程不容易，但是每个人都取得了进步。',exercises:[
        choice('我们需要___这个问题。','解决',['解决','提出','保持','受到'],'解决问题 — решить проблему.','Нужен глагол для устранения проблемы.','Выбери 解决.'),
        choice('她的建议受到了大家的___。','欢迎',['效率','欢迎','时间','环境'],'受到欢迎 — быть хорошо принятым.','Речь о реакции людей.','Выбери 欢迎.'),
        fill('我们应该保持___。 (связь)','联系','保持联系 — поддерживать связь.','Устойчивое сочетание.','Добавь 联系.'),
        translate('Переведи: Он добился большого прогресса.','他取得了很大的进步。',['他取得了很大的进步。','他取得很大进步了。'],'取得进步 — добиться прогресса.','Начни с 他取得了.','Заверши 很大的进步.'),
        order('Составь: Пожалуйста, помоги мне решить эту проблему.','请你帮我解决这个问题。',['请','你','帮','我','解决','这个','问题'],'兼语句: 请你帮我…','Начни с 请你帮我.','Заверши 解决这个问题.'),
        speak('Скажи: «Мы должны серьёзно обдумать это предложение».','我们应该认真考虑这个建议。',['我们应该认真考虑这个建议。','我们应该认真考虑这个建议'],'认真考虑 — серьёзно обдумать.','Начни с 我们应该.','Заверши 认真考虑这个建议.')
      ]}
    ]
  };
  Object.entries(b2Packs).forEach(([language,units])=>{
    catalog[language]=catalog[language]||{};
    const level=language==='zh'?'HSK 4':'B2';
    catalog[language][level]=units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери его точный перевод.',audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Обрати внимание на грамматическую конструкцию и устойчивое сочетание.',
        hint2:'Слушай выражение целиком и выбери перевод по смыслу.'
      }));
      return {...unit,id:language+'_'+level.toLowerCase().replace(' ','_')+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:language+'_'+level.toLowerCase().replace(' ','_')+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  });

  const c1Packs = {
    de: [
      {title:'Точность утверждений и модальность',englishTitle:'Precision and modality',grammar:'Modal particles, Konjunktiv II past, modal verbs for inference.',theory:'Немецкие модальные частицы ja, doch, eben, wohl меняют тон и отношение говорящего. Модальные глаголы в прошедшем могут выражать вывод: Er muss es vergessen haben. Konjunktiv II Vergangenheit описывает нереализованное прошлое: Ich hätte früher anrufen sollen. Выбирайте форму по степени уверенности и контексту.',vocab:['offenbar — очевидно/по-видимому','vermutlich — вероятно','keineswegs — ни в коем случае','durchaus — вполне','angeblich — якобы','wohl — вероятно/пожалуй','der Zweifel — сомнение','die Vermutung — предположение','nachvollziehbar — понятный/обоснованный','zutreffend — верный'],dialogue:'A: Er hat den Termin offenbar vergessen. — По-видимому, он забыл о встрече.\nB: Er muss sehr beschäftigt gewesen sein. — Должно быть, он был очень занят.\nA: Trotzdem hätte er Bescheid sagen sollen. — Тем не менее он должен был предупредить.\nB: Das ist durchaus nachvollziehbar. — Это вполне понятно.',reading:'Die Entscheidung war keineswegs überraschend. Offenbar hatte die Leitung bereits früher davon erfahren. Dennoch hätte sie die Mitarbeitenden rechtzeitig informieren sollen. Die Kritik ist daher durchaus nachvollziehbar.',exercises:[
        choice('Er ___ den Zug verpasst haben; er ist noch nicht da.','muss',['muss','soll','darf','will'],'Muss + Infinitiv Perfekt выражает сильный вывод.','Есть признаки, позволяющие сделать вывод.','Используй muss verpasst haben.'),
        choice('Du ___ mich früher informieren sollen.','hättest',['hast','hättest','wirst','habest'],'Konjunktiv II Vergangenheit для упрёка/нереализованного действия.','Информирование не произошло.','Используй hättest + Infinitiv + sollen.'),
        fill('Das ist durchaus ___. (обоснованно/понятно)','nachvollziehbar','Nachvollziehbar — понятный, логичный.','Оценка аргумента.','Вставь прилагательное nachvollziehbar.'),
        translate('Переведи: Вероятно, он неправильно понял сообщение.','Er hat die Nachricht vermutlich falsch verstanden.',['Er hat die Nachricht vermutlich falsch verstanden.'],'Vermutlich смягчает утверждение.','Начни с Er hat die Nachricht.','Добавь vermutlich falsch verstanden.'),
        order('Составь: Он должен был предупредить нас заранее.','Er hätte uns vorher Bescheid sagen sollen.',['Er','hätte','uns','vorher','Bescheid','sagen','sollen'],'Konjunktiv II Vergangenheit с модальным глаголом.','Начни с Er hätte uns.','Заверши vorher Bescheid sagen sollen.'),
        speak('Скажи: «Это вполне можно понять».','Das ist durchaus nachvollziehbar.',['Das ist durchaus nachvollziehbar.'],'Durchaus усиливает согласие/оценку.','Используй durchaus nachvollziehbar.','Сохрани порядок Das ist…')
      ]},
      {title:'Стилистические регистры и дипломатия',englishTitle:'Register and diplomatic language',grammar:'Indirekte Kritik, höfliche Distanz, nominal style and modal softening.',theory:'В академической и деловой речи прямую критику часто смягчают: Es wäre sinnvoll, wenn…; Ich würde vorschlagen…; Das könnte darauf hindeuten, dass… . Используй Konjunktiv II для вежливой дистанции. Избегайте категоричности, если данные неполные.',vocab:['die Einschätzung — оценка','der Einwand — возражение','die Bedenken — опасения','in Erwägung ziehen — рассмотреть','naheliegend — очевидный/логичный','fragwürdig — сомнительный','die Rückmeldung — обратная связь','der Spielraum — пространство для манёвра','gegebenenfalls — при необходимости','sachlich — объективный'],dialogue:'A: Was halten Sie von unserem Vorschlag? — Что вы думаете о нашем предложении?\nB: Grundsätzlich sinnvoll. Allerdings hätte ich einige Bedenken. — В целом разумно. Однако у меня есть некоторые опасения.\nA: Was würden Sie ändern? — Что бы вы изменили?\nB: Ich würde eine längere Testphase in Erwägung ziehen. — Я бы рассмотрел более длительный тестовый период.',reading:'Die Einschätzung des Teams ist grundsätzlich positiv. Dennoch sollten mögliche Risiken sachlich geprüft werden. Es wäre sinnvoll, eine zusätzliche Testphase in Erwägung zu ziehen, bevor eine endgültige Entscheidung getroffen wird.',exercises:[
        choice('Es ___ sinnvoll, eine weitere Prüfung vorzunehmen.','wäre',['ist','war','wäre','sei'],'Konjunktiv II смягчает предложение.','Это дипломатичная рекомендация.','Используй wäre.'),
        choice('Ich würde diesen Einwand in Erwägung ___.','ziehen',['nehmen','ziehen','stellen','bringen'],'In Erwägung ziehen — рассмотреть.','Устойчивая конструкция.','Выбери ziehen.'),
        fill('Ich hätte einige ___. (опасения)','Bedenken','Bedenken — опасения.','Вежливо обозначается несогласие.','Вставь существительное Bedenken.'),
        translate('Переведи: Возможно, стоит продлить тестовый период.','Es wäre möglicherweise sinnvoll, die Testphase zu verlängern.',['Es wäre möglicherweise sinnvoll, die Testphase zu verlängern.'],'Смягчённая рекомендация через wäre sinnvoll.','Начни с Es wäre möglicherweise sinnvoll.','Заверши die Testphase zu verlängern.'),
        order('Составь: Я бы предложил рассмотреть альтернативу.','Ich würde vorschlagen, eine Alternative in Betracht zu ziehen.',['Ich','würde','vorschlagen','eine','Alternative','in','Betracht','zu','ziehen'],'Vorschlagen + Infinitivgruppe.','Начни с Ich würde vorschlagen.','Заверши eine Alternative in Betracht zu ziehen.'),
        speak('Скажи: «У меня есть некоторые сомнения относительно этого подхода».','Ich habe einige Bedenken hinsichtlich dieses Ansatzes.',['Ich habe einige Bedenken hinsichtlich dieses Ansatzes.'],'Hinsichtlich + Genitiv — относительно.','Используй Bedenken hinsichtlich.','Заверши dieses Ansatzes.')
      ]},
      {title:'Сложные придаточные и логическая структура',englishTitle:'Complex clauses and logical structure',grammar:'Je…desto, insofern als, zumal, geschweige denn, ohne dass.',theory:'Je…desto выражает пропорциональную зависимость: Je länger…, desto schwieriger… . Insofern als уточняет степень применимости тезиса. Geschweige denn усиливает отрицание. Ohne dass вводит действие, которое не произошло ожидаемым образом. Следите за порядком слов и логикой связок.',vocab:['je…desto — чем…тем','insofern als — постольку поскольку','geschweige denn — не говоря уже о','zumal — тем более что','folglich — следовательно','demgegenüber — в противоположность','dermaßen — настолько','die Wechselwirkung — взаимосвязь','die Tragweite — масштаб последствий','die Einschränkung — ограничение'],dialogue:'A: Je länger wir warten, desto schwieriger wird die Umsetzung. — Чем дольше мы ждём, тем сложнее будет реализация.\nB: Das stimmt, zumal die Kosten steigen. — Верно, тем более что расходы растут.\nA: Können wir wenigstens einen Teil beginnen? — Можем хотя бы начать часть?\nB: Ja, insofern als die Finanzierung gesichert ist. — Да, постольку поскольку финансирование обеспечено.',reading:'Je komplexer die Ausgangslage ist, desto sorgfältiger müssen die Folgen geprüft werden. Eine schnelle Lösung ist kaum möglich, geschweige denn eine nachhaltige. Die vorgeschlagene Maßnahme ist insofern sinnvoll, als sie langfristige Risiken reduziert.',exercises:[
        choice('Je mehr man übt, ___ sicherer wird man.','desto',['denn','desto','obwohl','sodass'],'Je…desto — чем…, тем….','Первая часть задаёт пропорцию.','Используй desto.'),
        choice('Er kann kaum Deutsch, ___ Englisch.','geschweige denn',['zumal','geschweige denn','insofern','während'],'Geschweige denn усиливает отрицание.','Не умеет даже немецкий, не говоря уже об английском.','Выбери geschweige denn.'),
        fill('Je länger wir warten, ___ höher werden die Kosten.','desto','Je…desto требует парную связку.','Вторая часть — результат изменения.','Вставь desto.'),
        translate('Переведи: Чем сложнее задача, тем больше времени она требует.','Je schwieriger die Aufgabe ist, desto mehr Zeit benötigt sie.',['Je schwieriger die Aufgabe ist, desto mehr Zeit benötigt sie.'],'Je…desto для пропорционального отношения.','Начни с Je schwieriger die Aufgabe ist.','Затем desto mehr Zeit benötigt sie.'),
        order('Составь: Он не смог объяснить это, не говоря уже о доказательстве.','Er konnte es nicht erklären, geschweige denn beweisen.',['Er','konnte','es','nicht','erklären','geschweige','denn','beweisen'],'Geschweige denn усиливает невозможность.','Начни с Er konnte es nicht erklären.','Заверши geschweige denn beweisen.'),
        speak('Скажи: «Тем более что у нас недостаточно информации».','Zumal uns nicht genügend Informationen vorliegen.',['Zumal uns nicht genügend Informationen vorliegen.'],'Zumal вводит дополнительную причину.','Начни с Zumal uns.','Заверши nicht genügend Informationen vorliegen.')
      ]},
      {title:'Академический стиль и анализ источников',englishTitle:'Academic style and source evaluation',grammar:'Quellenbezug, Passiv, nominalisation and cautious conclusions.',theory:'В академическом тексте различайте источник, интерпретацию и вывод. Формулы: Die Studie legt nahe…, Daraus lässt sich schließen…, Es kann nicht ausgeschlossen werden… . Номинализации делают стиль формальным, но избыток существительных затрудняет чтение. Всегда обозначайте ограничения данных.',vocab:['die Aussagekraft — доказательная сила','die Stichprobe — выборка','die Erhebung — исследование/сбор данных','die Verzerrung — искажение','die Schlussfolgerung — вывод','die Einschränkung — ограничение','nahelegen — предполагать/указывать','ausschließen — исключать','die Zuverlässigkeit — надёжность','die Übertragbarkeit — применимость'],dialogue:'A: Ist die Studie aussagekräftig? — Исследование убедительное?\nB: Teilweise. Die Stichprobe ist relativ klein. — Частично. Выборка относительно небольшая.\nA: Was lässt sich daraus schließen? — Какой вывод можно сделать?\nB: Die Ergebnisse sind interessant, aber nicht ohne Einschränkungen übertragbar. — Результаты интересны, но не могут применяться без ограничений.',reading:'Die Studie legt nahe, dass regelmäßige Übung die Leistung verbessert. Aufgrund der kleinen Stichprobe kann die Aussagekraft jedoch eingeschränkt sein. Eine Übertragbarkeit auf andere Gruppen lässt sich daher nicht ohne Weiteres annehmen.',exercises:[
        choice('Die Ergebnisse legen nahe, dass ___.','weitere Untersuchungen nötig sind',['weitere Untersuchungen nötig sind','alle Fragen geklärt wurden','keine Daten vorliegen','die Studie beendet ist'],'Die Ergebnisse legen nahe, dass + придаточное с глаголом в конце.','Нужно выбрать логичное продолжение осторожного вывода.','В придаточном немецкий глагол стоит в конце: nötig sind.'),
        choice('Die ___ der Studie ist aufgrund der kleinen Stichprobe begrenzt.','Aussagekraft',['Aussagekraft','Aussage','Aussagen','aussagekräftig'],'Aussagekraft — доказательная сила.','Оценивается качество исследования.','Используй существительное Aussagekraft.'),
        fill('Die Ergebnisse lassen sich nicht ohne Weiteres ___. (обобщать)','übertragen','Übertragen — переносить/обобщать на другие группы.','Речь о применимости результатов.','Вставь übertragen.'),
        translate('Переведи: Нельзя исключить влияние других факторов.','Ein Einfluss anderer Faktoren kann nicht ausgeschlossen werden.',['Ein Einfluss anderer Faktoren kann nicht ausgeschlossen werden.'],'Формальная безличная пассивная конструкция.','Начни с Ein Einfluss anderer Faktoren.','Заверши kann nicht ausgeschlossen werden.'),
        order('Составь: Из этого можно сделать осторожный вывод.','Daraus lässt sich eine vorsichtige Schlussfolgerung ziehen.',['Daraus','lässt','sich','eine','vorsichtige','Schlussfolgerung','ziehen'],'Sich lassen + Infinitiv выражает возможность.','Начни с Daraus lässt sich.','Заверши eine vorsichtige Schlussfolgerung ziehen.'),
        speak('Скажи: «Данные указывают на возможную взаимосвязь».','Die Daten weisen auf einen möglichen Zusammenhang hin.',['Die Daten weisen auf einen möglichen Zusammenhang hin.'],'Hinweisen auf + Akkusativ.','Используй weisen auf … hin.','Заверши einen möglichen Zusammenhang hin.')
      ]},
      {title:'Идиомы, оттенки и выразительность',englishTitle:'Idiomatic nuance and expressive range',grammar:'Idiomatic collocations, modal particles and register shifts.',theory:'C1 требует естественного выбора слов и частиц. Например, etwas in Kauf nehmen — сознательно мириться с последствиями; auf etwas hinauslaufen — сводиться к чему-то; etwas auf die Beine stellen — организовать. Частицы eben, nun einmal, immerhin и allerdings передают отношение говорящего. Учите выражения в контексте.',vocab:['in Kauf nehmen — мириться с','darauf hinauslaufen — сводиться к','auf die Beine stellen — организовать','den Nagel auf den Kopf treffen — попасть в точку','etwas aufgreifen — подхватить тему','die Kehrseite — обратная сторона','die Herausforderung — вызов','durchaus — вполне','immerhin — всё-таки','allerdings — однако'],dialogue:'A: Das Projekt war eine große Herausforderung. — Проект был большим вызовом.\nB: Allerdings. Wir mussten viele Verzögerungen in Kauf nehmen. — Безусловно. Нам пришлось мириться со многими задержками.\nA: Aber am Ende habt ihr etwas Beeindruckendes auf die Beine gestellt. — Но в итоге вы организовали нечто впечатляющее.\nB: Danke, das trifft es ziemlich genau. — Спасибо, это довольно точно.',reading:'Die neue Lösung läuft letztlich darauf hinaus, dass weniger manuelle Arbeit erforderlich ist. Allerdings müssen dafür höhere Anfangskosten in Kauf genommen werden. Immerhin wurde damit eine flexible Grundlage geschaffen.',exercises:[
        choice('Wir mussten die Verzögerung in Kauf ___.','nehmen',['stellen','nehmen','geben','treffen'],'In Kauf nehmen — принять/перетерпеть последствия.','Устойчивая идиома.','Выбери nehmen.'),
        choice('Die Diskussion läuft auf eine Grundsatzfrage ___.','hinaus',['heraus','hinaus','auf','ein'],'Auf etwas hinauslaufen — сводиться к.','Устойчивое сочетание.','Выбери hinaus.'),
        fill('Das Team hat ein großes Projekt auf die Beine ___.','gestellt','Auf die Beine stellen — организовать.','Нужна форма Partizip II.','Вставь gestellt.'),
        translate('Переведи: Это попало в самую точку.','Das trifft den Nagel auf den Kopf.',['Das trifft den Nagel auf den Kopf.'],'Устойчивая идиома.','Начни с Das trifft.','Заверши den Nagel auf den Kopf.'),
        order('Составь: Однако нам пришлось мириться с дополнительными расходами.','Allerdings mussten wir zusätzliche Kosten in Kauf nehmen.',['Allerdings','mussten','wir','zusätzliche','Kosten','in','Kauf','nehmen'],'In Kauf nehmen — мириться с чем-то.','Начни с Allerdings mussten wir.','Заверши zusätzliche Kosten in Kauf nehmen.'),
        speak('Скажи: «В конечном итоге всё сводится к доверию».','Letztlich läuft alles auf Vertrauen hinaus.',['Letztlich läuft alles auf Vertrauen hinaus.'],'Auf etwas hinauslaufen.','Начни с Letztlich läuft alles.','Заверши auf Vertrauen hinaus.')
      ]}
    ],
    es: [
      {title:'Модальность и точность высказывания',englishTitle:'Modality and precision',grammar:'Futuro de probabilidad, condicional de conjetura, perífrasis modales.',theory:'В испанском futuro может выражать предположение о настоящем: Estará en casa — наверное, он дома. Condicional может выражать предположение о прошлом: Serían las ocho — должно быть, было около восьми. Перифразы deber de, tener que, haber de и poder выражают разные степени вероятности и необходимости.',vocab:['probablemente — вероятно','al parecer — по-видимому','deber de — должно быть','a juzgar por — судя по','la certeza — уверенность','la hipótesis — гипотеза','la evidencia — доказательство','presuntamente — предположительно','la probabilidad — вероятность','descartar — исключать'],dialogue:'A: ¿Dónde estará Marta? — Где, наверное, Марта?\nB: Estará en casa; suele trabajar allí. — Наверное, дома; она обычно там работает.\nA: ¿Y por qué no contestó ayer? — А почему она вчера не ответила?\nB: Serían las diez y estaría durmiendo. — Должно быть, было десять, и она спала.',reading:'A juzgar por los datos, la demanda habría aumentado durante el último trimestre. Probablemente se deba a varios factores, aunque no se puede descartar la influencia de la nueva campaña.',exercises:[
        choice('No contesta. ___ estará ocupado.','Probablemente',['Probablemente','Ayer','Aunque','Por eso'],'Probablemente вводит предположение.','Нужно выразить вероятность.','Выбери наречие вероятности.'),
        choice('A estas horas ya ___ en casa.','estará',['está','estuvo','estará','estaría ayer'],'Futuro simple может выражать предположение о настоящем.','Говорящий предполагает, где он сейчас.','Используй estará.'),
        fill('A juzgar ___ los resultados, el plan funciona.','por','A juzgar por — судя по.','Устойчивое выражение.','Добавь por.'),
        translate('Переведи: Должно быть, они уже приехали.','Probablemente ya habrán llegado.',['Probablemente ya habrán llegado.'],'Futuro perfecto может выражать предположение о прошлом.','Начни с Probablemente.','Заверши ya habrán llegado.'),
        order('Составь: Судя по всему, решение было принято раньше.','Al parecer, la decisión se tomó antes.',['Al','parecer','la','decisión','se','tomó','antes'],'Al parecer — по-видимому.','Начни с Al parecer.','Затем la decisión se tomó antes.'),
        speak('Скажи: «Нельзя исключать другие объяснения».','No se pueden descartar otras explicaciones.',['No se pueden descartar otras explicaciones.'],'Descartar — исключать.','Начни с No se pueden.','Заверши descartar otras explicaciones.')
      ]},
      {title:'Риторика и сложная аргументация',englishTitle:'Rhetoric and advanced argumentation',grammar:'Concession, emphasis, parallel structures and discourse framing.',theory:'Для убедительной речи используйте не только связки, но и структуру аргумента. Por más que + subjuntivo выражает сильную уступку. No es que… sino que… корректирует предположение. De ahí que требует subjuntivo. Следите за тем, чтобы контраргумент был признан и логически ограничен.',vocab:['por más que — как бы ни','de ahí que — отсюда следует, что','no es que — дело не в том, что','sino que — а в том, что','la premisa — предпосылка','el matiz — оттенок','la objeción — возражение','la postura — позиция','la coherencia — связность','la contundencia — убедительность'],dialogue:'A: ¿No es que el plan sea imposible? — Дело не в том, что план невозможен?\nB: No es que sea imposible, sino que requiere más recursos. — Дело не в невозможности, а в том, что нужно больше ресурсов.\nA: De ahí que propongas aplazarlo. — Отсюда и твоё предложение отложить его.\nB: Exactamente. — Именно.',reading:'Por más que la propuesta resulte atractiva, su viabilidad depende de la financiación. No es que falten ideas, sino que todavía no se han definido las prioridades. De ahí que sea necesario revisar el calendario.',exercises:[
        choice('Por más que ___ difícil, merece la pena intentarlo.','sea',['es','será','sea','era'],'Por más que + subjuntivo для уступки.','Это гипотетическая оценка.','Используй sea.'),
        choice('No es que no quiera, ___ no tengo tiempo.','sino que',['pero','aunque','sino que','porque'],'No es que… sino que… корректирует причину.','Не отказ, а другое объяснение.','Выбери sino que.'),
        fill('De ahí que sea necesario ___ el plan. (пересмотреть)','revisar','De ahí que требует subjuntivo sea; далее инфинитив.','Нужно действие «пересмотреть».','Вставь revisar.'),
        translate('Переведи: Как бы ни была привлекательна идея, она требует ресурсов.','Por más que la idea sea atractiva, requiere recursos.',['Por más que la idea sea atractiva, requiere recursos.'],'Por más que + subjuntivo.','Начни с Por más que la idea sea atractiva.','Затем requiere recursos.'),
        order('Составь: Дело не в том, что это сложно, а в том, что нужно время.','No es que sea difícil, sino que requiere tiempo.',['No','es','que','sea','difícil','sino','que','requiere','tiempo'],'No es que… sino que…','Начни с No es que sea difícil.','Затем sino que requiere tiempo.'),
        speak('Скажи: «Отсюда следует, что нам нужно пересмотреть стратегию».','De ahí que tengamos que revisar la estrategia.',['De ahí que tengamos que revisar la estrategia.'],'De ahí que + subjuntivo.','Начни с De ahí que tengamos.','Заверши que revisar la estrategia.')
      ]},
      {title:'Номинализация и официальная речь',englishTitle:'Nominalisation and formal register',grammar:'Nominalisations, passive reporting, formal collocations and impersonal style.',theory:'Формальный испанский часто использует существительные вместо глагольных конструкций: decidir → decisión, desarrollar → desarrollo, cumplir → cumplimiento. Обороты llevar a cabo, poner de relieve, proceder a и tener lugar характерны для официальной речи. Используй их умеренно и сохраняйте понятность.',vocab:['el cumplimiento — соблюдение','el desarrollo — развитие','la puesta en marcha — запуск','poner de relieve — подчеркнуть','llevar a cabo — осуществить','tener lugar — состояться','la evaluación — оценка','la solicitud — заявка','la aprobación — одобрение','la repercusión — влияние'],dialogue:'A: ¿Cuándo tendrá lugar la evaluación? — Когда состоится оценка?\nB: Después de la puesta en marcha del programa. — После запуска программы.\nA: ¿Se llevará a cabo en todas las sedes? — Она пройдёт во всех филиалах?\nB: Sí, siempre que se cumplan los requisitos. — Да, при условии соблюдения требований.',reading:'La puesta en marcha del programa tuvo lugar en enero. La evaluación inicial puso de relieve varias dificultades. No obstante, el cumplimiento de los objetivos ha mejorado desde la introducción de nuevas medidas.',exercises:[
        choice('La reunión tendrá ___ mañana.','lugar',['parte','lugar','cuenta','caso'],'Tener lugar — состояться.','Устойчивое формальное выражение.','Выбери lugar.'),
        choice('El informe puso ___ la importancia de la formación.','de relieve',['en marcha','de relieve','a cabo','en cuenta'],'Poner de relieve — подчеркнуть.','Нужно выделить важность.','Выбери de relieve.'),
        fill('La ___ del proyecto comenzará en junio. (реализация/запуск)','puesta en marcha','Puesta en marcha — запуск.','Номинальная конструкция.','Вставь puesta en marcha.'),
        translate('Переведи: Оценка выявила несколько проблем.','La evaluación puso de relieve varios problemas.',['La evaluación puso de relieve varios problemas.'],'Poner de relieve — выявить/подчеркнуть.','Начни с La evaluación.','Заверши puso de relieve varios problemas.'),
        order('Составь: Проект был осуществлён в прошлом году.','El proyecto se llevó a cabo el año pasado.',['El','proyecto','se','llevó','a','cabo','el','año','pasado'],'Llevarse a cabo — быть осуществлённым.','Начни с El proyecto se.','Заверши llevó a cabo el año pasado.'),
        speak('Скажи: «Соблюдение требований обязательно».','El cumplimiento de los requisitos es obligatorio.',['El cumplimiento de los requisitos es obligatorio.'],'Cumplimiento — соблюдение.','Начни с El cumplimiento de.','Заверши los requisitos es obligatorio.')
      ]},
      {title:'Идиомы и культурная уместность',englishTitle:'Idioms and pragmatic appropriateness',grammar:'Idiomatic expressions, understatement, register and regional variation.',theory:'Продвинутая речь требует понимать не только буквальный смысл. Dar por hecho — считать само собой разумеющимся; quedarse corto — недооценить/не дотянуть; echar en falta — скучать/испытывать нехватку. Некоторые выражения различаются по регионам. Выбирайте нейтральные варианты для международной аудитории.',vocab:['dar por hecho — считать само собой разумеющимся','quedarse corto — не дотянуть','echar en falta — испытывать нехватку','tener en cuenta — учитывать','salir adelante — справиться','estar al tanto — быть в курсе','dar marcha atrás — отступить','la sutileza — тонкость','la ambigüedad — неоднозначность','el registro — регистр речи'],dialogue:'A: ¿Damos por hecho que todos están de acuerdo? — Будем считать, что все согласны?\nB: No. No conviene dar nada por hecho. — Нет. Не стоит ничего считать само собой разумеющимся.\nA: Tienes razón; el resumen se quedó corto. — Ты прав; краткое изложение было недостаточным.\nB: Añadiremos los detalles que faltan. — Добавим недостающие детали.',reading:'El primer informe se quedó corto porque no tuvo en cuenta las diferencias regionales. La nueva versión está al tanto de esas particularidades y evita dar por hecho que todos los lectores comparten el mismo contexto cultural.',exercises:[
        choice('No debemos dar nada por ___.','hecho',['hecho','cuenta','falta','corto'],'Dar por hecho — считать само собой разумеющимся.','Устойчивая идиома.','Выбери hecho.'),
        choice('El informe se quedó ___ en algunos aspectos.','corto',['largo','corto','lejos','fuera'],'Quedarse corto — быть недостаточным.','Отчёт не охватил всё.','Используй corto.'),
        fill('Debemos tener ___ las diferencias culturales.','en cuenta','Tener en cuenta — учитывать.','Устойчивое выражение.','Вставь en cuenta.'),
        translate('Переведи: Я скучаю по своим друзьям.','Echo en falta a mis amigos.',['Echo en falta a mis amigos.'],'Echar en falta — скучать/испытывать нехватку.','Начни с Echo en falta.','Заверши a mis amigos.'),
        order('Составь: Не стоит считать это само собой разумеющимся.','No conviene darlo por hecho.',['No','conviene','darlo','por','hecho'],'Dar por hecho — считать очевидным.','Начни с No conviene.','Заверши darlo por hecho.'),
        speak('Скажи: «Мы должны быть в курсе последних изменений».','Debemos estar al tanto de los últimos cambios.',['Debemos estar al tanto de los últimos cambios.'],'Estar al tanto — быть в курсе.','Начни с Debemos estar al tanto.','Заверши de los últimos cambios.')
      ]},
      {title:'Интерпретация, доказательства и синтез',englishTitle:'Interpretation, evidence and synthesis',grammar:'Hedging, attribution, concession and synthesis of sources.',theory:'C1 требует синтезировать несколько источников, а не пересказывать их по очереди. Используй según, de acuerdo con, los datos apuntan a, cabe señalar que. Разделяйте correlación и causalidad. Уточняйте ограничения и не делайте более сильных выводов, чем позволяют данные.',vocab:['la correlación — корреляция','la causalidad — причинность','apuntar a — указывать на','cabe señalar — следует отметить','la limitación — ограничение','la muestra — выборка','la atribución — атрибуция','la fiabilidad — надёжность','la interpretación — интерпретация','la síntesis — синтез'],dialogue:'A: ¿Los datos demuestran una relación causal? — Данные доказывают причинную связь?\nB: No necesariamente. Apuntan a una correlación. — Не обязательно. Они указывают на корреляцию.\nA: ¿Qué limitaciones hay? — Какие есть ограничения?\nB: Cabe señalar que la muestra es reducida. — Следует отметить, что выборка небольшая.',reading:'Los estudios revisados apuntan a una correlación entre ambos factores. Sin embargo, no permiten establecer causalidad. Cabe señalar que la muestra es limitada y que las diferencias metodológicas dificultan una síntesis definitiva.',exercises:[
        choice('Los datos apuntan ___ una posible relación.','a',['de','con','a','por'],'Apuntar a — указывать на.','Устойчивое управление.','Используй a.'),
        choice('Cabe ___ que la muestra es pequeña.','señalar',['señalando','señalar','señala','señalado'],'Cabe + infinitivo.','Нужно «следует отметить».','Вставь señalar.'),
        fill('No se puede establecer la ___. (причинность)','causalidad','Causalidad — причинно-следственная связь.','Противопоставляется корреляции.','Вставь causalidad.'),
        translate('Переведи: Результаты указывают на возможную связь.','Los resultados apuntan a una posible relación.',['Los resultados apuntan a una posible relación.'],'Apuntar a + noun.','Начни с Los resultados apuntan.','Заверши a una posible relación.'),
        order('Составь: Следует отметить, что данные ограничены.','Cabe señalar que los datos son limitados.',['Cabe','señalar','que','los','datos','son','limitados'],'Cabe señalar que вводит оговорку.','Начни с Cabe señalar que.','Заверши los datos son limitados.'),
        speak('Скажи: «Эти данные не позволяют сделать окончательный вывод».','Estos datos no permiten llegar a una conclusión definitiva.',['Estos datos no permiten llegar a una conclusión definitiva.'],'Permitir + infinitivo.','Начни с Estos datos no permiten.','Заверши llegar a una conclusión definitiva.')
      ]}
    ],
    fr: [
      {title:'Модальность, вероятность и осторожность',englishTitle:'Modality and cautious claims',grammar:'Futur/conditionnel de conjecture, devoir/pouvoir, il semblerait que.',theory:'Futur simple может выражать предположение о настоящем: Il sera chez lui. Conditionnel — предположение о прошлом: Il aurait oublié. Для осторожного утверждения используйте il semblerait que + subjonctif, il est probable que + indicatif, il se peut que + subjonctif. Различайте степень уверенности.',vocab:['vraisemblablement — вероятно','il semblerait — по-видимому','éventuellement — возможно','la probabilité — вероятность','l’hypothèse — гипотеза','la certitude — уверенность','nuancer — смягчать/уточнять','présumé — предполагаемый','l’indice — признак','la supposition — предположение'],dialogue:'A: Où est-il? — Где он?\nB: Il sera probablement chez lui. — Вероятно, он дома.\nA: Pourquoi n’a-t-il pas répondu? — Почему он не ответил?\nB: Il aurait oublié son téléphone. — Возможно, он забыл телефон.',reading:'Les résultats sembleraient indiquer une amélioration. Il se peut toutefois que d’autres facteurs aient joué un rôle. Il serait donc prématuré de tirer une conclusion définitive.',exercises:[
        choice('Il ___ chez lui; la lumière est allumée.','sera',['est','sera','était','soit'],'Futur de conjecture — предположение о настоящем.','Делается вывод по признаку.','Используй sera.'),
        choice('Il ___ oublié le rendez-vous.','aurait',['aura','aurait','avait','ait'],'Conditionnel passé выражает предположение о прошлом.','Неизвестно, забыл ли он.','Выбери aurait oublié.'),
        fill('Il se peut qu’elle ___ en retard. (быть)','soit','Il se peut que требует subjonctif.','Глагол être для elle.','Вставь soit.'),
        translate('Переведи: Было бы преждевременно делать вывод.','Il serait prématuré de tirer une conclusion.',['Il serait prématuré de tirer une conclusion.'],'Conditionnel смягчает оценку.','Начни с Il serait prématuré.','Заверши de tirer une conclusion.'),
        order('Составь: По-видимому, он неправильно понял вопрос.','Il semblerait qu’il ait mal compris la question.',['Il','semblerait','qu’il','ait','mal','compris','la','question'],'Il semblerait que + subjonctif passé.','Начни с Il semblerait.','Затем qu’il ait mal compris la question.'),
        speak('Скажи: «Возможно, другие факторы повлияли на результат».','Il se peut que d’autres facteurs aient influencé le résultat.',['Il se peut que d’autres facteurs aient influencé le résultat.'],'Il se peut que + subjonctif passé.','Начни с Il se peut que.','Заверши aient influencé le résultat.')
      ]},
      {title:'Риторика и сложные связки',englishTitle:'Rhetoric and complex connectors',grammar:'Non seulement…mais encore, quand bien même, encore faut-il que, quitte à.',theory:'Продвинутая аргументация использует точные связки: quand bien même — даже если; encore faut-il que — ещё необходимо, чтобы; quitte à — даже если придётся. Non seulement… mais encore усиливает перечисление. Эти конструкции требуют правильного наклонения и порядка слов.',vocab:['quand bien même — даже если','encore faut-il que — ещё нужно, чтобы','quitte à — даже если придётся','non seulement — не только','mais encore — но и','à supposer que — предположим, что','l’argument — аргумент','la concession — уступка','la nuance — оттенок','la cohérence — связность'],dialogue:'A: Le projet est ambitieux. — Проект амбициозный.\nB: Quand bien même il serait coûteux, il mérite d’être étudié. — Даже если он дорогой, его стоит изучить.\nA: Encore faut-il que le financement soit disponible. — Ещё нужно, чтобы финансирование было доступно.\nB: Tout à fait. — Совершенно верно.',reading:'Non seulement cette réforme pourrait réduire les coûts, mais elle améliorerait également la qualité du service. Quand bien même sa mise en œuvre serait complexe, elle mérite une étude approfondie. Encore faut-il que les ressources nécessaires soient réunies.',exercises:[
        choice('Quand bien même il ___ difficile, nous continuerions.','serait',['est','sera','serait','soit'],'Quand bien même может вводить гипотезу с conditionnel.','Ситуация гипотетическая.','Используй serait.'),
        choice('Encore faut-il que les fonds ___ disponibles.','soient',['sont','seront','soient','étaient'],'Encore faut-il que требует subjonctif.','После que выражается необходимость.','Вставь soient.'),
        fill('Non seulement il est compétent, ___ il est très expérimenté.','mais encore','Non seulement… mais encore — не только…, но и….','Парная связка.','Вставь mais encore.'),
        translate('Переведи: Даже если это займёт время, стоит попробовать.','Quand bien même cela prendrait du temps, il faudrait essayer.',['Quand bien même cela prendrait du temps, il faudrait essayer.'],'Conditionnel после quand bien même.','Начни с Quand bien même.','Заверши il faudrait essayer.'),
        order('Составь: Ещё нужно, чтобы все согласились.','Encore faut-il que tout le monde soit d’accord.',['Encore','faut-il','que','tout','le','monde','soit','d’accord'],'Инверсия faut-il и subjonctif soit.','Начни с Encore faut-il que.','Заверши tout le monde soit d’accord.'),
        speak('Скажи: «Даже если это сложно, проект заслуживает внимания».','Quand bien même ce serait difficile, le projet mérite attention.',['Quand bien même ce serait difficile, le projet mérite attention.','Quand bien même ce serait difficile, le projet mérite de l’attention.'],'Quand bien même вводит гипотезу.','Начни с Quand bien même.','Заверши le projet mérite de l’attention.')
      ]},
      {title:'Номинализация и аналитическое письмо',englishTitle:'Nominalisation and analytical writing',grammar:'Nominalisation, participial clauses, impersonal constructions and precision.',theory:'Номинализация помогает строить компактный формальный текст: décider → décision, mettre en œuvre → mise en œuvre. Причастные обороты: Les données recueillies… . Безличные конструкции: il convient de, il ressort de, il n’en demeure pas moins que. Сохраняйте ясность и не превращайте каждую мысль в тяжёлое существительное.',vocab:['il convient de — следует','il ressort de — следует из','la mise en œuvre — реализация','la prise en compte — учёт','la collecte — сбор','la démarche — подход','la portée — значение/масштаб','la lacune — пробел','la pertinence — уместность','la conséquence — следствие'],dialogue:'A: Que ressort-il de cette analyse? — Что следует из этого анализа?\nB: Il ressort que la mise en œuvre prendra plus de temps. — Следует, что реализация займёт больше времени.\nA: Il convient donc de revoir le calendrier. — Значит, следует пересмотреть график.\nB: Oui, tout en tenant compte des contraintes. — Да, учитывая ограничения.',reading:'Il ressort de l’analyse que la mise en œuvre de la réforme nécessitera des ajustements. Il convient de prendre en compte les contraintes locales. La collecte de données supplémentaires permettrait de combler certaines lacunes.',exercises:[
        choice('Il ___ de revoir le calendrier.','convient',['convient','faut de','ressort de','semble à'],'Il convient de — следует.','Безличная рекомендация.','Выбери convient.'),
        choice('Il ressort ___ l’analyse que…','de',['à','de','en','sur'],'Il ressort de — следует из.','Устойчивое управление.','Используй de.'),
        fill('La ___ des données prendra deux semaines. (сбор)','collecte','Collecte — сбор данных.','Нужна номинализация.','Вставь collecte.'),
        translate('Переведи: Следует учитывать местные ограничения.','Il convient de prendre en compte les contraintes locales.',['Il convient de prendre en compte les contraintes locales.'],'Il convient de + infinitif.','Начни с Il convient de.','Заверши prendre en compte les contraintes locales.'),
        order('Составь: Анализ выявил несколько пробелов.','L’analyse a mis en évidence plusieurs lacunes.',['L’analyse','a','mis','en','évidence','plusieurs','lacunes'],'Mettre en évidence — выявить.','Начни с L’analyse a mis.','Заверши en évidence plusieurs lacunes.'),
        speak('Скажи: «Дополнильные данные позволили бы уточнить вывод».','Des données supplémentaires permettraient de préciser la conclusion.',['Des données supplémentaires permettraient de préciser la conclusion.'],'Conditionnel для осторожного предложения.','Начни с Des données supplémentaires.','Заверши permettraient de préciser la conclusion.')
      ]},
      {title:'Идиоматическая речь и стилистическая гибкость',englishTitle:'Idiomatic range and stylistic flexibility',grammar:'Idiomatic expressions, register shifts, metaphor and pragmatic nuance.',theory:'C1 требует естественно переключать регистр и понимать устойчивые выражения. Mettre les choses au clair — прояснить ситуацию; tenir la route — быть убедительным; faire preuve de — проявлять; aller de soi — быть само собой разумеющимся. Не переносите идиомы в формальный текст, если они снижают точность.',vocab:['mettre les choses au clair — прояснить ситуацию','tenir la route — быть убедительным','faire preuve de — проявлять','aller de soi — быть само собой разумеющимся','prendre du recul — отстраниться/взглянуть со стороны','à juste titre — справедливо','la subtilité — тонкость','le sous-entendu — подтекст','la réserve — оговорка','l’enjeu — ставка/значение'],dialogue:'A: Ton argument tient la route. — Твой аргумент убедителен.\nB: Merci, mais il faut mettre les choses au clair sur un point. — Спасибо, но нужно прояснить один момент.\nA: Lequel? — Какой?\nB: La réussite ne va pas de soi; elle demande du travail. — Успех не само собой разумеется; он требует работы.',reading:'L’idée peut sembler évidente, mais sa mise en pratique ne va pas de soi. Il faut prendre du recul et examiner les enjeux. Le rapport tient la route, à condition que ses réserves soient clairement formulées.',exercises:[
        choice('Son explication ne ___ pas la route.','tient',['fait','prend','tient','met'],'Tenir la route — быть убедительным.','Идиома о логичности аргумента.','Используй tient.'),
        choice('Il faut faire ___ de prudence.','preuve',['attention','preuve','cas','part'],'Faire preuve de — проявлять.','Устойчивая конструкция.','Выбери preuve.'),
        fill('Cette réussite ne va pas de ___.','soi','Aller de soi — быть само собой разумеющимся.','Устойчивая идиома.','Вставь soi.'),
        translate('Переведи: Нам нужно прояснить ситуацию.','Nous devons mettre les choses au clair.',['Nous devons mettre les choses au clair.'],'Mettre les choses au clair — прояснить.','Начни с Nous devons.','Заверши mettre les choses au clair.'),
        order('Составь: Он справедливо указал на эту проблему.','Il a souligné ce problème à juste titre.',['Il','a','souligné','ce','problème','à','juste','titre'],'À juste titre — справедливо/обоснованно.','Начни с Il a souligné.','Заверши à juste titre.'),
        speak('Скажи: «Нужно взглянуть на ситуацию со стороны».','Il faut prendre du recul.',['Il faut prendre du recul.'],'Prendre du recul — отстраниться, взглянуть со стороны.','Начни с Il faut.','Заверши prendre du recul.')
      ]},
      {title:'Синтез источников и критическая оценка',englishTitle:'Source synthesis and critical evaluation',grammar:'Attribution, hedging, concession, causal reasoning and source comparison.',theory:'В сложном академическом тексте сопоставляйте источники и оценивайте качество доказательств. Формулы: les données tendent à montrer…, il convient toutefois de nuancer…, rien ne permet d’affirmer que… . Различайте cause, corrélation и coïncidence. Указывайте, где авторская интерпретация начинается вместо факта.',vocab:['tendre à montrer — склоняться к выводу','nuancer — смягчать/уточнять','la causalité — причинность','la corrélation — корреляция','la coïncidence — совпадение','l’échantillon — выборка','la fiabilité — надёжность','l’interprétation — интерпретация','la convergence — совпадение выводов','la divergence — расхождение'],dialogue:'A: Les études aboutissent-elles à la même conclusion? — Исследования приходят к одному выводу?\nB: Pas tout à fait. Il existe une convergence sur les tendances, mais une divergence sur les causes. — Не совсем. Есть совпадение по тенденциям, но расхождение по причинам.\nA: Peut-on affirmer un lien causal? — Можно утверждать причинную связь?\nB: Rien ne permet encore de l’affirmer. — Пока ничто не позволяет это утверждать.',reading:'Les études tendent à montrer une corrélation entre les deux phénomènes. Il convient toutefois de nuancer cette interprétation, car les échantillons diffèrent. Rien ne permet d’affirmer une causalité directe à ce stade.',exercises:[
        choice('Les données tendent ___ montrer une amélioration.','à',['de','à','pour','en'],'Tendre à + infinitif.','Устойчивое управление.','Используй à.'),
        choice('Il convient de ___ cette conclusion.','nuancer',['nuancer','nuance','nuancé','nuançant'],'Nuancer — уточнить/смягчить категоричность.','Вывод требует оговорки.','Вставь infinitif nuancer.'),
        fill('Rien ne permet d’affirmer une ___ directe. (причинность)','causalité','Causalité — причинно-следственная связь.','Нужно отличить от корреляции.','Вставь causalité.'),
        translate('Переведи: Ничто не позволяет утверждать обратное.','Rien ne permet d’affirmer le contraire.',['Rien ne permet d’affirmer le contraire.'],'Permettre de + infinitif.','Начни с Rien ne permet.','Заверши d’affirmer le contraire.'),
        order('Составь: Выводы двух исследований расходятся.','Les conclusions des deux études divergent.',['Les','conclusions','des','deux','études','divergent'],'Diverger — расходиться.','Начни с Les conclusions.','Заверши des deux études divergent.'),
        speak('Скажи: «Следует уточнить эту интерпретацию».','Il convient de nuancer cette interprétation.',['Il convient de nuancer cette interprétation.'],'Il convient de + infinitif.','Начни с Il convient de.','Заверши nuancer cette interprétation.')
      ]}
    ],
    zh: [
      {title:'Абстрактные связки и логика дискуссии',englishTitle:'Abstract connectors and argumentation',grammar:'尽管…仍然…, 既…又…, 不仅…还…, 由此可见.',theory:'Для сложных аргументов используйте 尽管…仍然… (несмотря на…, всё же), 既…又… (и…, и…), 不仅…还… (не только…, но и…), 由此可见 (из этого видно). Важно сохранять логическую структуру и не использовать связки без реального отношения между частями.',vocab:['尽管 — несмотря на','仍然 — всё ещё/тем не менее','既…又… — и…, и…','不仅…还… — не только…, но и…','由此可见 — из этого видно','因此 — поэтому','然而 — однако','观点 — точка зрения','证据 — доказательство','结论 — вывод'],dialogue:'A: 这个方案有什么优点？ — Какие преимущества у этого плана?\nB: 它既节省时间，又提高效率。 — Он и экономит время, и повышает эффективность.\nA: 尽管成本比较高，仍然值得考虑吗？ — Несмотря на высокую стоимость, его всё равно стоит рассмотреть?\nB: 是的，由此可见长期效果更重要。 — Да, из этого видно, что долгосрочный эффект важнее.',reading:'尽管这个项目需要较多资金，仍然有很多公司愿意参加。它不仅能提高效率，还能减少长期成本。由此可见，短期投入可能带来更大的长期收益。',exercises:[
        choice('这个办法既方便，___很有效。','又',['也','又','还','才'],'既…又… соединяет два качества.','Перечисляются два преимущества.','Используй 又.'),
        choice('不仅学生参加，老师___参加。','也',['才','就','也','又'],'不仅…也/还… — не только…, но и….','Вторая часть добавляет участников.','Выбери 也.'),
        fill('___天气不好，我们仍然出发了。 (несмотря на)','尽管','尽管…仍然… — уступительная конструкция.','Погода не изменила решение.','Вставь 尽管.'),
        translate('Переведи: Из этого видно, что опыт很重要.','由此可见，经验很重要。',['由此可见，经验很重要。','由此可见经验很重要'],'由此可见 вводит вывод.','Начни с 由此可见.','Заверши 经验很重要.'),
        order('Составь: Несмотря на трудности, мы всё же добились успеха.','尽管有困难，我们仍然取得了成功。',['尽管','有','困难','我们','仍然','取得','了','成功'],'尽管…仍然… выражает уступку.','Начни с 尽管有困难.','Затем 我们仍然取得了成功.'),
        speak('Скажи: «Этот метод не только эффективен, но и удобен».','这个方法不仅有效，而且方便。',['这个方法不仅有效，而且方便。','这个方法不仅有效而且方便'],'不仅…而且… усиливает два качества.','Начни с 这个方法不仅.','Заверши 而且方便.')
      ]},
      {title:'Формальная речь и точность формулировок',englishTitle:'Formal language and precision',grammar:'鉴于, 关于, 对于, 有关, 据…; formal written constructions.',theory:'В формальном китайском часто используются связки 鉴于 (учитывая), 关于 (касательно), 对于 (что касается), 据… (согласно источнику), 有关 (относящийся к). Они задают рамку высказывания. Следите за тем, чтобы тема и комментарий были связаны ясно.',vocab:['鉴于 — учитывая','关于 — касательно','对于 — что касается','据 — согласно','有关 — относящийся к','此外 — кроме того','因此 — следовательно','实施 — осуществлять','规定 — положение/предписывать','申请 — подавать заявку'],dialogue:'A: 关于新的规定，你有什么看法？ — Что ты думаешь о новых правилах?\nB: 鉴于目前的情况，我认为应该调整计划。 — Учитывая текущую ситуацию, думаю, план нужно скорректировать.\nA: 据报告，实施工作已经开始。 — Согласно отчёту, реализация уже началась.\nB: 此外，还需要检查结果。 — Кроме того, нужно проверить результаты.',reading:'鉴于目前的资源有限，项目将分阶段实施。关于具体安排，负责人会发布进一步通知。据初步报告，第一阶段已经完成。',exercises:[
        choice('___目前的情况，我们需要调整计划。','鉴于',['虽然','鉴于','因为','如果'],'鉴于 — учитывая обстоятельства.','Формальное введение причины/условия.','Выбери 鉴于.'),
        choice('___报告，项目已经完成。','据',['对','关于','据','把'],'据 + источник — согласно.','Указывается источник информации.','Используй 据.'),
        fill('___这个问题，我们以后再讨论。 (касательно)','关于','关于 вводит тему.','Нужно обозначить тему разговора.','Вставь 关于.'),
        translate('Переведи: Учитывая ситуацию, мы изменим计划.','鉴于情况，我们会改变计划。',['鉴于情况，我们会改变计划。','鉴于目前的情况，我们会改变计划。'],'鉴于 вводит обстоятельства.','Начни с 鉴于情况.','Заверши 我们会改变计划.'),
        order('Составь: Согласно отчёту, работа уже началась.','据报告，工作已经开始了。',['据','报告','工作','已经','开始','了'],'据报告 — согласно отчёту.','Начни с 据报告.','Затем 工作已经开始了.'),
        speak('Скажи: «Кроме того, необходимо проверить результаты».','此外，还需要检查结果。',['此外，还需要检查结果。','此外还需要检查结果'],'此外 вводит дополнительный пункт.','Начни с 此外.','Заверши 还需要检查结果.')
      ]},
      {title:'Устойчивые выражения и точные коллокации',englishTitle:'Idiomatic collocations and lexical precision',grammar:'Verb-object collocations, 成语 in context, register selection.',theory:'На продвинутом уровне важно использовать естественные сочетания: 采取措施 (принять меры), 提出建议 (предложить совет), 达成协议 (достичь соглашения), 承担责任 (нести ответственность). 成语 часто имеют переносное значение; не вставляйте их без понимания контекста и стиля.',vocab:['采取措施 — принять меры','提出建议 — предложить совет','达成协议 — достичь соглашения','承担责任 — нести ответственность','取得成果 — добиться результатов','发挥作用 — играть роль','做出决定 — принять решение','保持稳定 — сохранять стабильность','解决争议 — разрешить спор','付诸行动 — перейти к действиям'],dialogue:'A: 双方达成协议了吗？ — Стороны достигли соглашения?\nB: 还没有，但是已经提出了新的建议。 — Пока нет, но уже предложили новые варианты.\nA: 接下来应该采取什么措施？ — Какие меры нужно принять дальше?\nB: 双方都要承担责任，并付诸行动。 — Обе стороны должны взять ответственность и перейти к действиям.',reading:'为了取得更好的成果，团队采取了几项措施。负责人提出建议以后，大家做出了决定，并开始付诸行动。每个人都承担责任，项目因此取得了进展。',exercises:[
        choice('双方终于___了协议。','达成',['提出','承担','达成','发挥'],'达成协议 — достичь соглашения.','Устойчивое сочетание.','Выбери 达成.'),
        choice('政府决定采取___。','措施',['作用','措施','责任','建议'],'采取措施 — принять меры.','Нужно назвать меры.','Используй 措施.'),
        fill('每个人都应该承担___。 (ответственность)','责任','承担责任 — нести ответственность.','Устойчивое сочетание.','Вставь 责任.'),
        translate('Переведи: Команда добилась хороших результатов.','团队取得了很好的成果。',['团队取得了很好的成果。','团队取得了良好的成果。'],'取得成果 — добиться результатов.','Начни с 团队取得了.','Заверши 很好的成果.'),
        order('Составь: Нам нужно перейти от слов к действиям.','我们需要把话付诸行动。',['我们','需要','把','话','付诸','行动'],'付诸行动 — перейти к действиям.','Начни с 我们需要.','Заверши 把话付诸行动.'),
        speak('Скажи: «Это решение играет важную роль».','这个决定发挥了重要作用。',['这个决定发挥了重要作用。','这个决定发挥重要作用'],'发挥作用 — играть роль.','Начни с 这个决定.','Заверши 发挥了重要作用.')
      ]},
      {title:'Сложные причинно-следственные связи',englishTitle:'Complex cause and effect',grammar:'既然…便…, 以免, 以至于, 从而, 进而.',theory:'既然…便… показывает логическое следствие из уже известного факта. 以免 вводит цель предотвращения; 以至于 — настолько, что; 从而 и 进而 обозначают последовательное следствие. Эти конструкции помогают точно описывать цепочки причин и результатов.',vocab:['既然 — раз уж','便 — тогда','以免 — чтобы не','以至于 — настолько что','从而 — тем самым','进而 — далее/в результате','导致 — приводить к','造成 — вызывать','避免 — избегать','后果 — последствия'],dialogue:'A: 既然已经决定了，便应该开始准备。 — Раз уж решение принято, нужно начинать подготовку.\nB: 我们要提前检查设备，以免出现问题。 — Нужно заранее проверить оборудование, чтобы не возникло проблем.\nA: 如果准备不足，可能导致延误。 — Если подготовка будет недостаточной, это может привести к задержке.\nB: 我们会认真安排。 — Мы всё тщательно организуем.',reading:'团队提前检查了所有设备，以免发生故障。由于准备充分，活动顺利进行，从而避免了不必要的延误。',exercises:[
        choice('提前准备，以免___问题。','出现',['出现','因为','所以','但是'],'以免 вводит предотвращаемое событие.','Нужно избежать появления проблем.','Используй 出现.'),
        choice('准备不足可能___严重后果。','导致',['从而','导致','便','以免'],'导致 — приводить к последствиям.','Нужен глагол причины.','Выбери 导致.'),
        fill('既然你已经决定了，___开始吧。 (тогда)','便','既然…便… — раз уж…, тогда….','Логическое следствие.','Вставь 便.'),
        translate('Переведи: Мы проверили всё заранее, чтобы избежать ошибок.','我们提前检查了一切，以免出错。',['我们提前检查了一切，以免出错。','我们提前检查了所有东西，以免出错。'],'以免 вводит цель предотвращения.','Начни с 我们提前检查.','Заверши 以免出错.'),
        order('Составь: Он работал настолько много, что заболел.','他工作得太多，以至于生病了。',['他','工作','得','太多','以至于','生病','了'],'以至于 вводит последствие.','Начни с 他工作得太多.','Затем 以至于生病了.'),
        speak('Скажи: «Это повысило эффективность и тем самым сэкономило время».','这提高了效率，从而节省了时间。',['这提高了效率，从而节省了时间。','这提高效率，从而节省时间'],'从而 вводит результат.','Начни с 这提高了效率.','Заверши 从而节省了时间.')
      ]},
      {title:'Синтез информации и критическое мышление',englishTitle:'Synthesis and critical thinking',grammar:'据此, 由此, 相比之下, 归根结底; attribution and qualification.',theory:'При синтезе информации отделяйте наблюдение от вывода. 据此/由此 вводят заключение на основе данных; 相比之下 — сравнение; 归根结底 — в конечном счёте. Ограничивайте утверждения: 在一定程度上 (в определённой степени), 不一定 (не обязательно).',vocab:['据此 — на основании этого','由此 — отсюда','相比之下 — по сравнению с этим','归根结底 — в конечном счёте','在一定程度上 — в определённой степени','不一定 — не обязательно','证实 — подтвердить','推测 — предполагать','分析 — анализировать','结论 — вывод'],dialogue:'A: 这些数据能证实我们的观点吗？ — Эти данные подтверждают нашу точку зрения?\nB: 在一定程度上可以，但还需要更多证据。 — В определённой степени да, но нужны дополнительные доказательства.\nA: 相比之下，另一个研究有什么结果？ — А какие результаты у другого исследования?\nB: 结论不同。归根结底，我们需要继续分析。 — Выводы отличаются. В конечном счёте нужно продолжить анализ.',reading:'据此可以看出，两个方案各有优点。相比之下，第一个方案成本较低，第二个方案效率更高。归根结底，选择取决于实际需求。',exercises:[
        choice('___可以看出，这个方法有效。','由此',['虽然','由此','否则','既然'],'由此 вводит вывод из предыдущего.','Нужно сказать «отсюда видно».','Используй 由此.'),
        choice('___，我们需要更多证据。','归根结底',['例如','归根结底','同时','突然'],'归根结底 — в конечном счёте.','Подводится общий вывод.','Выбери 归根结底.'),
        fill('___之下，第二个方案更便宜。 (по сравнению)','相比','相比之下 — по сравнению с этим.','Устойчивое выражение.','Вставь 相比.'),
        translate('Переведи: На основании этих данных можно сделать вывод.','据这些数据可以得出结论。',['据这些数据可以得出结论。','根据这些数据可以得出结论。'],'据/根据 вводит основание.','Начни с 据这些数据.','Заверши 可以得出结论.'),
        order('Составь: В конечном счёте выбор зависит от потребностей.','归根结底，选择取决于需求。',['归根结底','选择','取决于','需求'],'归根结底 вводит общий вывод.','Начни с 归根结底.','Затем 选择取决于需求.'),
        speak('Скажи: «В определённой степени это подтверждает нашу гипотезу».','在一定程度上，这证实了我们的假设。',['在一定程度上，这证实了我们的假设。','在一定程度上这证实了我们的假设'],'在一定程度上 смягчает степень утверждения.','Начни с 在一定程度上.','Заверши 这证实了我们的假设.')
      ]}
    ]
  };
  Object.entries(c1Packs).forEach(([language,units])=>{
    catalog[language]=catalog[language]||{};
    const level=language==='zh'?'HSK 5':'C1';
    catalog[language][level]=units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери его точный перевод.',audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Определи оттенок выражения и его роль в аргументе.',
        hint2:'Слушай сочетание целиком, не ограничивайся отдельными словами.'
      }));
      return {...unit,id:language+'_'+level.toLowerCase().replace(' ','_')+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:language+'_'+level.toLowerCase().replace(' ','_')+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  });

  const c2Packs = {
    de: [
      {title:'Риторика, подтекст и стилистическая точность',englishTitle:'Rhetoric, subtext and stylistic precision',grammar:'Ironie, Antithese, rhetorische Fragen, Ellipse and register control.',theory:'На C2 важно управлять не только грамматикой, но и воздействием текста. Антитеза противопоставляет идеи; ирония создаёт разрыв между буквальным и подразумеваемым; эллипсис опускает очевидные элементы. В формальной речи избегайте разговорных частиц, если они размывают тон. При анализе объясняйте эффект приёма.',vocab:['die Antithese — антитеза','die Anspielung — аллюзия','der Unterton — подтекст/оттенок','die Doppeldeutigkeit — двусмысленность','die Zuspitzung — заострение','die Nuancierung — уточнение оттенков','die Wirkung — воздействие','die Bildsprache — образный язык','die Pointe — кульминация/острота','die Mehrdeutigkeit — многозначность'],dialogue:'A: Die Rede war erstaunlich zurückhaltend. — Речь была удивительно сдержанной.\nB: Gerade dadurch war die Kritik umso deutlicher. — Именно поэтому критика была ещё яснее.\nA: Die Ironie war kaum zu überhören. — Иронию невозможно было не заметить.\nB: Ja, der Unterton war entscheidend. — Да, подтекст был решающим.',reading:'Die Rede verzichtet auf offene Konfrontation. Stattdessen entsteht durch die Gegenüberstellung von Anspruch und Wirklichkeit eine subtile Antithese. Der ironische Unterton verstärkt die Kritik, ohne sie ausdrücklich zu formulieren. Gerade diese Zurückhaltung verleiht dem Text seine Wirkung.',exercises:[
        choice('Eine Gegenüberstellung gegensätzlicher Begriffe nennt man ___.','Antithese',['Ellipse','Antithese','Anspielung','Metonymie'],'Antithese противопоставляет идеи.','В условии говорится о контрасте.','Выбери Antithese.'),
        choice('Eine bewusst ausgelassene, aber erschließbare Satzkomponente ist eine ___.','Ellipse',['Anspielung','Ellipse','Übertreibung','Metapher'],'Ellipse — пропуск очевидного элемента.','Часть предложения опущена, но понятна.','Используй Ellipse.'),
        fill('Der ironische ___ des Kommentars war unverkennbar. (подтекст)','Unterton','Unterton — скрытый оттенок/подтекст.','Речь о неявной оценке.','Вставь Unterton.'),
        translate('Переведи: Именно сдержанность усиливает критику.','Gerade die Zurückhaltung verstärkt die Kritik.',['Gerade die Zurückhaltung verstärkt die Kritik.'],'Gerade подчёркивает именно этот фактор.','Начни с Gerade die Zurückhaltung.','Заверши verstärkt die Kritik.'),
        order('Составь: Образный язык придаёт тексту особую выразительность.','Die Bildsprache verleiht dem Text eine besondere Wirkung.',['Die','Bildsprache','verleiht','dem','Text','eine','besondere','Wirkung'],'Verleihen + Dativ + Akkusativ.','Начни с Die Bildsprache verleiht.','Заверши dem Text eine besondere Wirkung.'),
        speak('Скажи: «Подтекст здесь важнее буквального значения».','Der Unterton ist hier wichtiger als die wörtliche Bedeutung.',['Der Unterton ist hier wichtiger als die wörtliche Bedeutung.'],'Сравнильная степень wichtiger als.','Начни с Der Unterton ist hier.','Заверши wichtiger als die wörtliche Bedeutung.')
      ]},
      {title:'Сложная идиоматика и культурные оттенки',englishTitle:'Idiomatic nuance and cultural references',grammar:'Idioms, pragmatic implication, regional variation and register.',theory:'C2 предполагает точное понимание идиом, аллюзий и прагматики. Выражения können etwas auf die Spitze treiben, den Nagel auf den Kopf treffen, etwas aus dem Ärmel schütteln имеют образный смысл. Учитывайте контекст, регион и отношение собеседников. Не всякая идиома уместна в академическом или официальном тексте.',vocab:['auf die Spitze treiben — доводить до крайности','den Nagel auf den Kopf treffen — попасть в точку','aus dem Ärmel schütteln — сделать без усилий','zwischen den Zeilen lesen — читать между строк','mit zweierlei Maß messen — применять двойные стандарты','der Wink — намёк','die Anspielung — аллюзия','der Sprachgebrauch — словоупотребление','die Vertrautheit — близость/непринуждённость','der Spott — насмешка'],dialogue:'A: Seine Bemerkung war ziemlich spitz. — Его замечание было довольно колким.\nB: Man musste nur zwischen den Zeilen lesen. — Нужно было лишь читать между строк.\nA: Er hat den Nagel auf den Kopf getroffen. — Он попал в точку.\nB: Allerdings hat er es etwas auf die Spitze getrieben. — Однако он немного перегнул палку.',reading:'Die Kritik trifft den Kern der Sache, auch wenn sie stellenweise überzogen wirkt. Wer zwischen den Zeilen liest, erkennt eine deutliche Anspielung auf frühere Entscheidungen. Der Autor treibt die Gegenüberstellung bewusst auf die Spitze.',exercises:[
        choice('Die Redewendung „zwischen den Zeilen lesen“ bedeutet ___.','das Implizite verstehen',['laut vorlesen','das Implizite verstehen','einen Text übersetzen','Fehler korrigieren'],'Идиома означает понимать скрытый смысл.','Речь о том, что прямо не сказано.','Выбери das Implizite verstehen.'),
        choice('„Den Nagel auf den Kopf treffen“ heißt ___.','genau das Richtige sagen',['etwas beschädigen','genau das Richtige sagen','eine Aufgabe vermeiden','übertreiben'],'Идиома означает точно сформулировать суть.','Это похвала точному замечанию.','Выбери genau das Richtige sagen.'),
        fill('Er hat die Situation völlig auf die Spitze ___.','getrieben','Etwas auf die Spitze treiben — довести до крайности.','Нужен Partizip II от treiben.','Вставь getrieben.'),
        translate('Переведи: Нужно читать между строк.','Man muss zwischen den Zeilen lesen.',['Man muss zwischen den Zeilen lesen.'],'Устойчивая идиома.','Начни с Man muss.','Заверши zwischen den Zeilen lesen.'),
        order('Составь: Он попал в самую точку.','Er hat den Nagel auf den Kopf getroffen.',['Er','hat','den','Nagel','auf','den','Kopf','getroffen'],'Идиома den Nagel auf den Kopf treffen.','Начни с Er hat.','Заверши den Nagel auf den Kopf getroffen.'),
        speak('Скажи: «Он немного перегнул палку».','Er hat es etwas auf die Spitze getrieben.',['Er hat es etwas auf die Spitze getrieben.'],'Auf die Spitze treiben — перегнуть палку.','Начни с Er hat es etwas.','Заверши auf die Spitze getrieben.')
      ]},
      {title:'Синтез аргументов и логическая строгость',englishTitle:'Argument synthesis and logical rigour',grammar:'Argument mapping, concessive qualification, counterfactual reasoning and precision.',theory:'Сложный аргумент должен различать предпосылки, доказательства, выводы и контраргументы. Используй einerseits/andererseits, insofern als, selbst wenn, unter der Voraussetzung, dass. Не подменяйте причинность корреляцией. Формулируйте ограничения явно и не делайте выводов шире исходных данных.',vocab:['die Prämisse — предпосылка','der Gegenbeleg — контрдоказательство','die Folgerung — вывод','die Tragweite — масштаб последствий','die Kausalität — причинность','die Korrelation — корреляция','die Einschränkung — оговорка','die Plausibilität — правдоподобие','die Schlussfolgerung — заключение','die Beweislast — бремя доказывания'],dialogue:'A: Die Korrelation ist eindeutig. — Корреляция очевидна.\nB: Das mag sein, beweist aber keine Kausalität. — Возможно, но это не доказывает причинность.\nA: Welche Einschränkung ist entscheidend? — Какая оговорка решающая?\nB: Die Stichprobe erlaubt keine Verallgemeinerung. — Выборка не позволяет обобщать.',reading:'Die Befunde stützen die Annahme eines Zusammenhangs. Daraus folgt jedoch nicht zwangsläufig eine kausale Beziehung. Unter der Voraussetzung, dass weitere Untersuchungen die Ergebnisse bestätigen, ließe sich die Hypothese präzisieren. Bis dahin bleibt die Schlussfolgerung vorläufig.',exercises:[
        choice('Eine Korrelation beweist nicht automatisch ___.','Kausalität',['Plausibilität','Kausalität','Prämisse','Tragweite'],'Korrelation не равна причинности.','Нужно назвать причинно-следственную связь.','Выбери Kausalität.'),
        choice('Unter der Voraussetzung, dass… leitet eine ___ ein.','Bedingung',['Folgerung','Bedingung','Gegenbehauptung','Metapher'],'Unter der Voraussetzung, dass — при условии, что.','Это условие для вывода.','Выбери Bedingung.'),
        fill('Die Ergebnisse erlauben keine ___. (обобщение)','Verallgemeinerung','Verallgemeinerung — обобщение.','Выборка слишком ограничена.','Вставь Verallgemeinerung.'),
        translate('Переведи: Из этого не следует причинно-следственная связь.','Daraus folgt keine kausale Beziehung.',['Daraus folgt keine kausale Beziehung.'],'Folgen aus — следовать из.','Начни с Daraus folgt.','Заверши keine kausale Beziehung.'),
        order('Составь: До тех пор вывод остаётся предварительным.','Bis dahin bleibt die Schlussfolgerung vorläufig.',['Bis','dahin','bleibt','die','Schlussfolgerung','vorläufig'],'Bis dahin задаёт временное ограничение.','Начни с Bis dahin.','Затем bleibt die Schlussfolgerung vorläufig.'),
        speak('Скажи: «Корреляция сама по себе не доказывает причинность».','Eine Korrelation allein beweist keine Kausalität.',['Eine Korrelation allein beweist keine Kausalität.'],'Allein подчёркивает ограничение доказательства.','Начни с Eine Korrelation allein.','Заверши beweist keine Kausalität.')
      ]},
      {title:'Стилистическое редактирование и точность',englishTitle:'Stylistic editing and precision',grammar:'Sentence architecture, information density, nominal style and cohesion.',theory:'C2 требует редактировать текст на уровне ритма, фокуса и информационной нагрузки. Убирайте лишние номинализации, неопределённые ссылки и повторения. Меняйте длину предложений осознанно. Сложность не равна качеству: точная простая фраза часто сильнее тяжёлой конструкции.',vocab:['die Prägnanz — лаконичность','die Redundanz — избыточность','die Kohärenz — связность','die Lesbarkeit — читабельность','die Gewichtung — расстановка акцентов','die Verdichtung — уплотнение','die Mehrdeutigkeit — неоднозначность','die Überarbeitung — редактура','die Aussagekraft — выразительность/доказательная сила','der Lesefluss — плавность чтения'],dialogue:'A: Der Text ist fachlich korrekt, aber schwer lesbar. — Текст профессионально точный, но тяжело читается.\nB: Dann sollten wir die Nominalisierungen reduzieren. — Тогда следует сократить номинализации.\nA: Und die Argumentation? — А аргументация?\nB: Die bleibt, aber wir ordnen die Schwerpunkte klarer. — Она остаётся, но мы яснее расставим акценты.',reading:'Die Überarbeitung zielte nicht auf eine Vereinfachung der Inhalte, sondern auf eine Verbesserung der Lesbarkeit. Redundante Passagen wurden gestrichen, unklare Verweise präzisiert und die Argumente neu gewichtet. Dadurch gewann der Text an Kohärenz.',exercises:[
        choice('Eine unnötige Wiederholung ist eine ___.','Redundanz',['Kohärenz','Redundanz','Prägnanz','Lesbarkeit'],'Redundanz — избыточность.','Речь о повторе без функции.','Выбери Redundanz.'),
        choice('Ein Text, der leicht zu lesen ist, hat eine hohe ___.','Lesbarkeit',['Mehrdeutigkeit','Redundanz','Lesbarkeit','Verdichtung'],'Lesbarkeit — читабельность.','Оценивается удобство чтения.','Выбери Lesbarkeit.'),
        fill('Die Argumente wurden neu ___. (взвешены/расставлены по значимости)','gewichtet','Gewichten — взвешивать/расставлять акценты.','Нужен Partizip II.','Вставь gewichtet.'),
        translate('Переведи: Редактура улучшила связность текста.','Die Überarbeitung verbesserte die Kohärenz des Textes.',['Die Überarbeitung verbesserte die Kohärenz des Textes.'],'Kohärenz — связность.','Начни с Die Überarbeitung.','Заверши verbesserte die Kohärenz des Textes.'),
        order('Составь: Простота не означает поверхностность.','Einfachheit bedeutet nicht Oberflächlichkeit.',['Einfachheit','bedeutet','nicht','Oberflächlichkeit'],'Абстрактные существительные противопоставлены.','Начни с Einfachheit bedeutet.','Заверши nicht Oberflächlichkeit.'),
        speak('Скажи: «Точность важнее сложности ради самой сложности».','Präzision ist wichtiger als Komplexität um ihrer selbst willen.',['Präzision ist wichtiger als Komplexität um ihrer selbst willen.'],'Um ihrer selbst willen — ради неё самой.','Начни с Präzision ist wichtiger.','Заверши als Komplexität um ihrer selbst willen.')
      ]},
      {title:'Культурные аллюзии и прагматический смысл',englishTitle:'Cultural allusion and pragmatic meaning',grammar:'Allusion, irony, implicature, understatement and audience awareness.',theory:'C2 предполагает распознавать культурные аллюзии, иронию и подразумеваемые смыслы. Учитывайте, кто говорит, кому, с какой целью и в какой ситуации. Ирония не всегда равна сарказму; understatement намеренно преуменьшает; аллюзия может быть непонятна без культурного контекста. В переводе важнее функция, чем буквальная форма.',vocab:['der Kulturverweis — культурная отсылка','die Untertreibung — преуменьшение','die Übertreibung — преувеличение','die Ironie — ирония','der Sarkasmus — сарказм','die Implikation — подразумеваемый смысл','der Kontext — контекст','die Zielgruppe — целевая аудитория','die Andeutung — намёк','die Lesart — интерпретация'],dialogue:'A: War das als Lob gemeint? — Это было сказано как похвала?\nB: Nicht unbedingt. Der Kontext deutet eher auf Ironie hin. — Не обязательно. Контекст скорее указывает на иронию.\nA: Also sollte man zwischen den Zeilen lesen? — То есть нужно читать между строк?\nB: Genau. Die wörtliche Bedeutung reicht hier nicht aus. — Именно. Буквального значения здесь недостаточно.',reading:'Die Formulierung wirkt auf den ersten Blick anerkennend. Im Kontext erweist sie sich jedoch als ironische Untertreibung. Wer die kulturelle Anspielung nicht erkennt, könnte die Aussage missverstehen. Die pragmatische Bedeutung ergibt sich erst aus dem Zusammenspiel von Wortlaut und Situation.',exercises:[
        choice('Eine bewusst abgeschwächte Darstellung nennt man ___.','Untertreibung',['Übertreibung','Untertreibung','Sarkasmus','Anspielung'],'Untertreibung — преуменьшение.','Смысл намеренно смягчается.','Выбери Untertreibung.'),
        choice('Die Bedeutung, die über den Wortlaut hinausgeht, ist die ___.','Implikation',['Grammatik','Implikation','Aussprache','Syntax'],'Implikation — подразумеваемый смысл.','Речь о том, что не сказано прямо.','Используй Implikation.'),
        fill('Die Aussage muss im ___ verstanden werden. (контекст)','Kontext','Im Kontext — в контексте.','Нужно учитывать ситуацию.','Вставь Kontext.'),
        translate('Переведи: Буквального значения здесь недостаточно.','Die wörtliche Bedeutung reicht hier nicht aus.',['Die wörtliche Bedeutung reicht hier nicht aus.'],'Nicht ausreichen — быть недостаточным.','Начни с Die wörtliche Bedeutung.','Заверши reicht hier nicht aus.'),
        order('Составь: Смысл зависит от ситуации и аудитории.','Die Bedeutung hängt von Situation und Zielgruppe ab.',['Die','Bedeutung','hängt','von','Situation','und','Zielgruppe','ab'],'Abhängen von + Dativ.','Начни с Die Bedeutung hängt.','Заверши von Situation und Zielgruppe ab.'),
        speak('Скажи: «Контекст меняет интерпретацию высказывания».','Der Kontext verändert die Lesart der Aussage.',['Der Kontext verändert die Lesart der Aussage.'],'Lesart — интерпретация/прочтение.','Начни с Der Kontext verändert.','Заверши die Lesart der Aussage.')
      ]}
    ],
    es: [
      {title:'Риторическая точность и прагматика',englishTitle:'Rhetorical precision and pragmatics',grammar:'Ironía, eufemismo, atenuación, implicatura and register.',theory:'C2 требует распознавать подтекст, эвфемизм, иронию и прагматическую цель высказывания. Atenuación смягчает категоричность; eufemismo заменяет прямое выражение более нейтральным; implicatura — подразумеваемый смысл. Анализируйте эффект с учётом отношений собеседников и ситуации.',vocab:['la implicatura — импликатура/подтекст','la atenuación — смягчение','el eufemismo — эвфемизм','la ironía — ирония','el sarcasmo — сарказм','el doble sentido — двойной смысл','la connotación — коннотация','la intención — намерение','la cortesía — вежливость','el matiz — оттенок'],dialogue:'A: ¿Fue una crítica directa? — Это была прямая критика?\nB: No exactamente. La formulación estaba bastante atenuada. — Не совсем. Формулировка была довольно смягчённой.\nA: ¿Y la implicatura? — А подтекст?\nB: El contexto dejaba claro que no estaba satisfecho. — Контекст ясно показывал, что он недоволен.',reading:'La frase parece neutral, pero contiene una implicatura crítica. La atenuación reduce la confrontación directa, mientras que el contexto permite reconstruir la intención del hablante. Sin esa información pragmática, la interpretación literal sería incompleta.',exercises:[
        choice('Una expresión más suave que sustituye otra directa es un ___.','eufemismo',['sarcasmo','eufemismo','doble sentido','insulto'],'Eufemismo смягчает прямое выражение.','Это нейтральная замена.','Выбери eufemismo.'),
        choice('La información que se comunica sin decirla explícitamente es la ___.','implicatura',['gramática','implicatura','entonación','ortografía'],'Implicatura — подразумеваемый смысл.','Не выражено буквально.','Используй implicatura.'),
        fill('La ___ reduce la fuerza de una afirmación. (смягчение)','atenuación','Atenuación — смягчение.','Нужно существительное для снижения категоричности.','Вставь atenuación.'),
        translate('Переведи: Контекст проясняет намерение говорящего.','El contexto aclara la intención del hablante.',['El contexto aclara la intención del hablante.'],'Aclarar la intención — прояснить намерение.','Начни с El contexto aclara.','Заверши la intención del hablante.'),
        order('Составь: Буквальная интерпретация была бы неполной.','La interpretación literal sería incompleta.',['La','interpretación','literal','sería','incompleta'],'Condicional для гипотетической оценки.','Начни с La interpretación literal.','Заверши sería incompleta.'),
        speak('Скажи: «Ирония зависит от контекста».','La ironía depende del contexto.',['La ironía depende del contexto.'],'Depender de — зависеть от.','Начни с La ironía.','Заверши depende del contexto.')
      ]},
      {title:'Синтез и оценка доказательств',englishTitle:'Synthesis and evaluation of evidence',grammar:'Attribution, qualification, counterargument and causal inference.',theory:'В C2 нужно интегрировать источники, оценивать надёжность и ограничивать выводы. Различайте evidencia directa, indicios и opiniones. Формулы: los datos no bastan para concluir…, cabe matizar…, la hipótesis sigue sin verificarse. Не путай причинность с совпадением.',vocab:['la evidencia — доказательство','el indicio — признак','la inferencia — вывод','la fiabilidad — надёжность','la limitación — ограничение','la causalidad — причинность','la coincidencia — совпадение','la hipótesis — гипотеза','matizar — уточнять оттенки','verificar — проверять'],dialogue:'A: ¿Podemos afirmar que la medida causó la mejora? — Можем утверждать, что мера вызвала улучшение?\nB: Los datos no bastan para concluirlo. — Данных недостаточно для такого вывода.\nA: ¿Qué haría falta? — Что потребовалось бы?\nB: Una muestra mayor y una verificación independiente. — Более крупная выборка и независимая проверка.',reading:'Los resultados son compatibles con la hipótesis inicial, pero no la verifican de manera concluyente. La coincidencia temporal no demuestra causalidad. Cabe matizar, además, que la muestra no representa a toda la población.',exercises:[
        choice('La coincidencia temporal no demuestra ___.','causalidad',['fiabilidad','causalidad','ortografía','intención'],'Causalidad — причинно-следственная связь.','Совпадение по времени не доказывает причину.','Выбери causalidad.'),
        choice('Los datos no bastan para ___ una conclusión definitiva.','extraer',['extraer','sacar de','llevar','hacer por'],'Extraer una conclusión — сделать вывод.','Устойчивая коллокация.','Используй extraer.'),
        fill('La hipótesis aún no ha sido ___. (проверена)','verificada','Verificar — проверять/подтверждать.','Нужен participio в пассиве.','Вставь verificada.'),
        translate('Переведи: Следует уточнить этот вывод.','Cabe matizar esta conclusión.',['Cabe matizar esta conclusión.'],'Cabe + infinitivo выражает необходимость/уместность.','Начни с Cabe matizar.','Заверши esta conclusión.'),
        order('Составь: Выборка не представляет всё население.','La muestra no representa a toda la población.',['La','muestra','no','representa','a','toda','la','población'],'Representar a + объект.','Начни с La muestra no representa.','Заверши a toda la población.'),
        speak('Скажи: «Данных недостаточно для окончательного вывода».','Los datos no bastan para una conclusión definitiva.',['Los datos no bastan para una conclusión definitiva.'],'No bastar para — быть недостаточным для.','Начни с Los datos no bastan.','Заверши para una conclusión definitiva.')
      ]},
      {title:'Стиль, ритм и редактирование текста',englishTitle:'Style, rhythm and textual editing',grammar:'Sentence rhythm, parallelism, lexical economy and register consistency.',theory:'Редактирование C2 направлено на ясность, ритм и точность. Убирайте повторяющиеся идеи, но сохраняйте повтор как риторический приём, если он намеренный. Следите за параллелизмом, согласованностью регистра и двусмысленными местоимениями. Сложность должна служить смыслу.',vocab:['la concisión — краткость','la redundancia — избыточность','la cohesión — связность','la coherencia — логичность','la fluidez — плавность','la ambigüedad — неоднозначность','la precisión — точность','la revisión — редактура','el paralelismo — параллелизм','la estructura — структура'],dialogue:'A: El texto es correcto, pero demasiado denso. — Текст корректен, но слишком плотный.\nB: Podemos mejorar la fluidez sin perder precisión. — Можно улучшить плавность, не потеряв точность.\nA: ¿Quitamos todas las repeticiones? — Уберём все повторы?\nB: Solo las redundantes; algunas refuerzan el argumento. — Только избыточные; некоторые усиливают аргумент.',reading:'La revisión no consistió en simplificar el contenido, sino en mejorar su cohesión. Se eliminaron redundancias, se aclararon referencias ambiguas y se reorganizaron los párrafos. El resultado conserva la precisión y gana fluidez.',exercises:[
        choice('Una repetición innecesaria es una ___.','redundancia',['cohesión','redundancia','fluidez','precisión'],'Redundancia — избыточность.','Речь о лишнем повторе.','Выбери redundancia.'),
        choice('La claridad y la conexión entre partes del texto es la ___.','cohesión',['ambigüedad','redundancia','cohesión','estructura'],'Cohesión — связность частей текста.','Описывается связь между фрагментами.','Используй cohesión.'),
        fill('La revisión mejoró la ___ del texto. (плавность)','fluidez','Fluidez — плавность.','Текст стал легче читаться.','Вставь fluidez.'),
        translate('Переведи: Нужно устранить двусмысленность.','Es necesario eliminar la ambigüedad.',['Es necesario eliminar la ambigüedad.'],'Eliminar la ambigüedad — устранить двусмысленность.','Начни с Es necesario.','Заверши eliminar la ambigüedad.'),
        order('Составь: Сложность должна служить смыслу.','La complejidad debe estar al servicio del sentido.',['La','complejidad','debe','estar','al','servicio','del','sentido'],'Estar al servicio de — служить чему-либо.','Начни с La complejidad debe.','Заверши estar al servicio del sentido.'),
        speak('Скажи: «Точность важнее сложности».','La precisión es más importante que la complejidad.',['La precisión es más importante que la complejidad.'],'Más importante que — важнее, чем.','Начни с La precisión.','Заверши es más importante que la complejidad.')
      ]},
      {title:'Аллюзии, метафоры и культурный контекст',englishTitle:'Allusion, metaphor and cultural context',grammar:'Figurative language, irony, understatement and cultural references.',theory:'C2 чтение требует понимать метафоры, культурные отсылки и иронию. Выражение puede ser una crítica velada — скрытая критика. Различайте метафору и буквальное описание. В переводе ищите функциональный эквивалент и учитывайте, знакома ли аллюзия целевой аудитории.',vocab:['la alusión — аллюзия','la metáfora — метафора','la ironía — ирония','el subtexto — подтекст','la crítica velada — скрытая критика','la referencia — отсылка','la imagen — образ','el simbolismo — символизм','el matiz cultural — культурный оттенок','la interpretación — интерпретация'],dialogue:'A: ¿Por qué compara la ciudad con un laberinto? — Почему автор сравнивает город с лабиринтом?\nB: La metáfora sugiere confusión y falta de orientación. — Метафора подразумевает растерянность и отсутствие ориентира.\nA: ¿Es una crítica directa? — Это прямая критика?\nB: No, más bien una crítica velada. — Нет, скорее скрытая критика.',reading:'La ciudad aparece como un laberinto que absorbe a sus habitantes. La imagen no es meramente descriptiva: sugiere una pérdida de control. La referencia cultural añade una capa de significado que no se percibe mediante una lectura literal.',exercises:[
        choice('Una referencia indirecta a una obra o hecho cultural es una ___.','alusión',['metáfora','alusión','descripción','conclusión'],'Alusión — косвенная культурная отсылка.','Не прямое описание, а намёк на известный источник.','Выбери alusión.'),
        choice('El significado implícito de un texto es el ___.','subtexto',['título','subtexto','resumen','argumento'],'Subtexto — подтекст.','То, что подразумевается.','Используй subtexto.'),
        fill('La metáfora añade una nueva capa de ___. (значение)','significado','Capa de significado — слой смысла.','Нужно назвать смысловой уровень.','Вставь significado.'),
        translate('Переведи: Это скорее скрытая критика, чем описание.','Es más bien una crítica velada que una descripción.',['Es más bien una crítica velada que una descripción.'],'Más bien…que противопоставляет интерпретации.','Начни с Es más bien.','Заверши una crítica velada que una descripción.'),
        order('Составь: Образ подразумевает потерю контроля.','La imagen sugiere una pérdida de control.',['La','imagen','sugiere','una','pérdida','de','control'],'Sugerir — подразумевать/указывать.','Начни с La imagen sugiere.','Заверши una pérdida de control.'),
        speak('Скажи: «Буквальное прочтение не раскрывает весь смысл».','La lectura literal no revela todo el significado.',['La lectura literal no revela todo el significado.'],'Revelar — раскрывать.','Начни с La lectura literal.','Заверши no revela todo el significado.')
      ]},
      {title:'Переговоры и синтез позиций',englishTitle:'Negotiation and synthesis of positions',grammar:'Concession, compromise, conditional proposals and diplomatic phrasing.',theory:'C2 переговоры требуют синтезировать интересы и точно формулировать компромисс. Используй siempre que, con tal de que, en la medida en que, por nuestra parte. Разделяйте уступку и согласие: conceder un punto no significa aceptar toda la propuesta. Уточняйте условия и последствия.',vocab:['la concesión — уступка','el compromiso — компромисс/обязательство','la contraparte — другая сторона','la viabilidad — осуществимость','el margen — пространство/запас','la condición previa — предварительное условие','ceder — уступать','conciliar — согласовывать','mutuamente — взаимно','la propuesta alternativa — альтернативное предложение'],dialogue:'A: Podemos aceptar el calendario, siempre que se revise el presupuesto. — Мы можем принять график при условии пересмотра бюджета.\nB: Por nuestra parte, eso sería viable. — Со своей стороны, это осуществимо.\nA: Entonces tenemos un compromiso. — Значит, мы договорились.\nB: Sí, con una condición previa: definir los indicadores. — Да, с предварительным условием: определить показатели.',reading:'Ambas partes reconocen la viabilidad general de la propuesta, aunque mantienen reservas sobre los plazos. La concesión mutua permitiría conciliar los intereses, siempre que se establezcan condiciones verificables. El acuerdo no elimina las diferencias, pero crea un marco de cooperación.',exercises:[
        choice('Podemos aceptar, siempre que se ___ las condiciones.','revisen',['revisan','revisaron','revisen','revisar'],'Siempre que + subjuntivo для условия.','Речь о будущем условии.','Используй revisen.'),
        choice('La propuesta debe ser ___ para ambas partes.','viable',['viable','viabilidad','viabilizar','viablemente'],'Viable — осуществимый.','Нужно прилагательное.','Выбери viable.'),
        fill('La concesión mutua puede ___ los intereses. (согласовать)','conciliar','Conciliar intereses — согласовать интересы.','Нужно действие по примирению позиций.','Вставь conciliar.'),
        translate('Переведи: С нашей стороны, это было бы приемлемо.','Por nuestra parte, eso sería aceptable.',['Por nuestra parte, eso sería aceptable.'],'Por nuestra parte — с нашей стороны.','Начни с Por nuestra parte.','Заверши eso sería aceptable.'),
        order('Составь: Соглашение создаёт основу для сотрудничества.','El acuerdo crea un marco de cooperación.',['El','acuerdo','crea','un','marco','de','cooperación'],'Marco de cooperación — основа/рамка сотрудничества.','Начни с El acuerdo crea.','Заверши un marco de cooperación.'),
        speak('Скажи: «Компромисс возможен при условии проверяемых критериев».','El compromiso es posible siempre que haya criterios verificables.',['El compromiso es posible siempre que haya criterios verificables.'],'Siempre que + subjuntivo haya.','Начни с El compromiso es posible.','Заверши siempre que haya criterios verificables.')
      ]}
    ],
    fr: [
      {title:'Риторика и скрытый смысл',englishTitle:'Rhetoric and implied meaning',grammar:'Ironie, litote, euphémisme, implicature and rhetorical structure.',theory:'C2 требует понимать litote (сказать меньше, подразумевая больше), euphémisme, ironie и implicature. Фраза Ce n’est pas mauvais может быть осторожной похвалой или сдержанной критикой — решает контекст. В письменном анализе объясняйте, как приём влияет на восприятие.',vocab:['la litote — литота','l’euphémisme — эвфемизм','l’implicite — подразумеваемое','le sous-entendu — подтекст','la portée — значение/масштаб','la connotation — коннотация','la réserve — оговорка','l’ironie — ирония','la formule — формулировка','la réception — восприятие'],dialogue:'A: Quand il dit «ce n’est pas inintéressant», est-ce un compliment? — Когда он говорит «это небезынтересно», это комплимент?\nB: Cela dépend du ton. Il peut s’agir d’une litote. — Зависит от тона. Это может быть литота.\nA: Donc le sous-entendu compte davantage que les mots? — Значит, подтекст важнее слов?\nB: Exactement. — Именно.',reading:'La formule paraît modeste, mais sa portée peut être plus forte qu’il n’y paraît. En recourant à la litote, l’auteur laisse au lecteur le soin de reconstruire l’évaluation implicite. La réception dépend donc largement du contexte et du ton.',exercises:[
        choice('Dire «ce n’est pas mauvais» pour exprimer une appréciation positive peut être une ___.','litote',['hyperbole','litote','métaphore','anaphore'],'Litote выражает больше через ослабленную формулировку.','Буквально сказано меньше, чем подразумевается.','Выбери litote.'),
        choice('Un sens qui n’est pas formulé directement est ___.','implicite',['explicite','implicite','littéral','neutre'],'Implicite — подразумеваемый.','Не сказано напрямую.','Используй implicite.'),
        fill('Le ___ dépend souvent du ton et du contexte. (подтекст)','sous-entendu','Sous-entendu — подтекст.','Речь о скрытом смысле.','Вставь sous-entendu.'),
        translate('Переведи: Подтекст важнее буквального смысла.','Le sous-entendu est plus important que le sens littéral.',['Le sous-entendu est plus important que le sens littéral.'],'Сравнение plus…que.','Начни с Le sous-entendu.','Заверши est plus important que le sens littéral.'),
        order('Составь: Восприятие зависит от контекста.','La réception dépend du contexte.',['La','réception','dépend','du','contexte'],'Dépendre de — зависеть от.','Начни с La réception.','Заверши dépend du contexte.'),
        speak('Скажи: «Автор оставляет читателю возможность интерпретации».','L’auteur laisse au lecteur une marge d’interprétation.',['L’auteur laisse au lecteur une marge d’interprétation.'],'Laisser une marge — оставлять пространство.','Начни с L’auteur laisse.','Заверши au lecteur une marge d’interprétation.')
      ]},
      {title:'Синтез аргументов и интеллектуальная честность',englishTitle:'Synthesis and intellectual integrity',grammar:'Qualification, counterargument, epistemic limits and attribution.',theory:'Сильный академический текст различает факт, интерпретацию и предположение. Используй il n’en demeure pas moins que, rien ne permet d’affirmer, dans la mesure où. Признавайте контраргумент, уточняйте пределы выборки и не подменяйте доказательство уверенностью автора.',vocab:['la présupposition — предпосылка','l’inférence — вывод','le contre-argument — контраргумент','la limite — ограничение','l’échantillon — выборка','l’extrapolation — экстраполяция','la validité — валидность','la fiabilité — надёжность','étayer — подкреплять','remettre en cause — ставить под сомнение'],dialogue:'A: Les données étayent-elles cette conclusion? — Данные подкрепляют этот вывод?\nB: Partiellement, mais l’échantillon reste limité. — Частично, но выборка остаётся ограниченной.\nA: Peut-on extrapoler ces résultats? — Можно ли экстраполировать результаты?\nB: Rien ne permet de l’affirmer avec certitude. — Ничто не позволяет утверждать это с уверенностью.',reading:'Les données semblent étayer l’hypothèse, mais la taille de l’échantillon limite la portée des conclusions. Il n’en demeure pas moins que les tendances observées méritent une étude plus approfondie. Toute extrapolation devrait donc être formulée avec prudence.',exercises:[
        choice('Les données semblent ___ l’hypothèse.','étayer',['étayer','établir de','étendre','étendre à'],'Étayer — подкреплять доказательствами.','Нужно поддержать гипотезу данными.','Выбери étayer.'),
        choice('Rien ne permet d’affirmer cela avec ___.','certitude',['certitude','confiance de','sûr','évidence de'],'Avec certitude — с уверенностью.','Устойчивое выражение.','Вставь certitude.'),
        fill('Toute ___ devrait être formulée avec prudence. (экстраполяция)','extrapolation','Extrapolation — перенос вывода за пределы данных.','Нужно назвать риск обобщения.','Вставь extrapolation.'),
        translate('Переведи: Размер выборки ограничивает значение выводов.','La taille de l’échantillon limite la portée des conclusions.',['La taille de l’échantillon limite la portée des conclusions.'],'Limiter la portée — ограничивать значимость/охват.','Начни с La taille de l’échantillon.','Заверши limite la portée des conclusions.'),
        order('Составь: Тем не менее, эти тенденции заслуживают изучения.','Il n’en demeure pas moins que ces tendances méritent une étude.',['Il','n’en','demeure','pas','moins','que','ces','tendances','méritent','une','étude'],'Il n’en demeure pas moins que — тем не менее.','Начни с Il n’en demeure pas moins que.','Заверши ces tendances méritent une étude.'),
        speak('Скажи: «Любая экстраполяция должна быть осторожной».','Toute extrapolation doit être formulée avec prudence.',['Toute extrapolation doit être formulée avec prudence.'],'Пассивная формулировка рекомендации.','Начни с Toute extrapolation.','Заверши doit être formulée avec prudence.')
      ]},
      {title:'Редактирование, ритм и информационная структура',englishTitle:'Editing, rhythm and information structure',grammar:'Clefting, fronting, parallelism, nominalisation and lexical economy.',theory:'На C2 важно управлять тем, что читатель замечает первым. Вынос темы, расщеплённые конструкции c’est…qui/que и параллелизм помогают выделять ключевые элементы. Удаляйте лишние слова, но сохраняйте ритм и акценты. Проверяйте, чтобы местоимения имели однозначные референты.',vocab:['la mise en relief — выделение','la concision — лаконичность','la redondance — избыточность','la cohésion — связность','la fluidité — плавность','la hiérarchie — иерархия','le référent — референт','la reprise — повтор/подхват','la formulation — формулировка','la lisibilité — читабельность'],dialogue:'A: Le texte est dense, mais le fil argumentatif est clair. — Текст плотный, но логика ясна.\nB: Il faudrait alléger certaines phrases. — Следовало бы облегчить некоторые предложения.\nA: Sans supprimer les répétitions utiles? — Не удаляя полезные повторы?\nB: Exactement. Elles assurent parfois la cohésion. — Именно. Иногда они обеспечивают связность.',reading:'La révision a porté sur la hiérarchie de l’information. Les idées centrales ont été mises en relief, tandis que les redondances non fonctionnelles ont été supprimées. Le texte gagne ainsi en lisibilité sans perdre sa densité argumentative.',exercises:[
        choice('La répétition inutile d’une information est une ___.','redondance',['cohésion','redondance','fluidité','hiérarchie'],'Redondance — лишний повтор.','Информация дублируется без функции.','Выбери redondance.'),
        choice('Mettre une idée au premier plan, c’est la mettre en ___.','relief',['reprise','relief','référent','ordre'],'Mise en relief — выделение.','Идея становится заметнее.','Используй relief.'),
        fill('La révision a amélioré la ___ du texte. (читабельность)','lisibilité','Lisibilité — читабельность.','Текст стал легче восприниматься.','Вставь lisibilité.'),
        translate('Переведи: Нужно выделить главную мысль.','Il faut mettre en relief l’idée principale.',['Il faut mettre en relief l’idée principale.'],'Mettre en relief — выделить.','Начни с Il faut.','Заверши mettre en relief l’idée principale.'),
        order('Составь: Текст стал яснее без потери глубины.','Le texte est devenu plus clair sans perdre sa profondeur.',['Le','texte','est','devenu','plus','clair','sans','perdre','sa','profondeur'],'Sans + infinitif выражает отсутствие потери.','Начни с Le texte est devenu.','Заверши plus clair sans perdre sa profondeur.'),
        speak('Скажи: «Лаконичность не должна вредить точности».','La concision ne doit pas nuire à la précision.',['La concision ne doit pas nuire à la précision.'],'Nuire à — вредить чему-либо.','Начни с La concision.','Заверши ne doit pas nuire à la précision.')
      ]},
      {title:'Идиомы, культурные отсылки и переговоры',englishTitle:'Idioms, cultural references and negotiation',grammar:'Pragmatic idioms, concession, conditional compromise and register.',theory:'C2 предполагает естественное владение идиомами и культурными отсылками. Faire la part des choses — отделять одно от другого; ne pas être au bout de ses peines — трудности ещё не закончились; couper la poire en deux — найти компромисс. В переговорах уточняйте условия и не путайте уступку с полным согласием.',vocab:['faire la part des choses — отделять одно от другого','couper la poire en deux — найти компромисс','ne pas être au bout de ses peines — трудности ещё впереди','mettre les points sur les i — прояснить детали','tenir compte de — учитывать','la contrepartie — встречное условие','la marge de manœuvre — пространство для манёвра','la concession — уступка','le terrain d’entente — общий язык','la réserve — оговорка'],dialogue:'A: Nous ne sommes pas d’accord sur le calendrier. — Мы не согласны по срокам.\nB: Pour avancer, il faudrait couper la poire en deux. — Чтобы продвинуться, нужно найти компромисс.\nA: À condition que les coûts soient plafonnés. — При условии, что расходы будут ограничены.\nB: D’accord, mais mettons les points sur les i. — Хорошо, но давайте проясним детали.',reading:'Les deux parties ont fini par trouver un terrain d’entente. Chacune a fait une concession, tout en tenant compte de ses contraintes. Il reste toutefois à mettre les points sur les i concernant les délais et les responsabilités.',exercises:[
        choice('Trouver un compromis, c’est ___.','couper la poire en deux',['faire la part des choses','couper la poire en deux','mettre les points sur les i','être au bout de ses peines'],'Couper la poire en deux — разделить разницу/найти компромисс.','Идиома о взаимной уступке.','Выбери couper la poire en deux.'),
        choice('Un terrain d’entente est ___.','un accord possible',['un conflit','un accord possible','une réserve','un délai'],'Terrain d’entente — общая точка согласия.','Стороны находят общее.','Выбери un accord possible.'),
        fill('Il faut tenir ___ des contraintes de chacun.','compte','Tenir compte de — учитывать.','Устойчивая конструкция.','Вставь compte.'),
        translate('Переведи: Давайте проясним детали.','Mettons les points sur les i.',['Mettons les points sur les i.'],'Идиома — прояснить конкретные детали.','Начни с Mettons.','Заверши les points sur les i.'),
        order('Составь: Каждая сторона пошла на уступку.','Chaque partie a fait une concession.',['Chaque','partie','a','fait','une','concession'],'Faire une concession — пойти на уступку.','Начни с Chaque partie.','Заверши a fait une concession.'),
        speak('Скажи: «Нам нужно найти общий язык».','Nous devons trouver un terrain d’entente.',['Nous devons trouver un terrain d’entente.'],'Trouver un terrain d’entente — найти общий язык.','Начни с Nous devons trouver.','Заверши un terrain d’entente.')
      ]}

      ,{title:'Переговоры, компромисс и сложные решения',englishTitle:'Negotiation, compromise and complex decisions',grammar:'Concession, condition, compromise, diplomatic framing and conditional proposals.',theory:'В сложных переговорах нужно отделять позиции от интересов. Формулы: sous réserve que (при условии, что), à condition que, dans la mesure où, quitte à. Признавайте часть аргумента, уточняйте пределы уступки и формулируйте проверяемые условия. Согласие с одним пунктом не означает принятия всей позиции.',vocab:['sous réserve que — при условии что','à condition que — при условии что','dans la mesure où — постольку поскольку','quitte à — даже если придётся','la contrepartie — встречное условие','la concession — уступка','le compromis — компромисс','la marge de manœuvre — пространство для манёвра','concilier — согласовать','l’engagement — обязательство'],dialogue:'A: Nous pouvons accepter le calendrier, sous réserve que le budget soit révisé. — Мы можем принять график при условии пересмотра бюджета.\nB: Cette contrepartie nous semble raisonnable. — Это встречное условие кажется нам разумным.\nA: Il faudrait également préciser les responsabilités. — Также нужно уточнить ответственность.\nB: D’accord, dans la mesure où chaque partie dispose d’une marge de manœuvre suffisante. — Согласны, постольку поскольку у каждой стороны достаточно пространства для манёвра.',reading:'Les négociations ont abouti à un compromis, sans pour autant effacer toutes les divergences. Chaque partie a accepté une concession, sous réserve que les engagements soient formalisés. Dans la mesure où les responsabilités sont clairement réparties, la mise en œuvre paraît envisageable.',exercises:[
        choice('Nous signerons, sous réserve que les conditions ___ respectées.','soient',['sont','seront','soient','étaient'],'Sous réserve que требует subjonctif.','Условие ещё не подтверждено.','Используй soient.'),
        choice('Il faut concilier les intérêts des deux ___.','parties',['parties','partis','partages','partements'],'Les deux parties — обе стороны.','Речь о сторонах переговоров.','Выбери parties.'),
        fill('Chaque partie doit respecter ses ___. (обязательства)','engagements','Engagements — обязательства.','После соглашения стороны должны выполнить обещанное.','Вставь engagements.'),
        translate('Переведи: Соглашение возможно при условии ясного распределения обязанностей.','Un accord est possible à condition que les responsabilités soient clairement réparties.',['Un accord est possible à condition que les responsabilités soient clairement réparties.'],'À condition que + subjonctif.','Начни с Un accord est possible.','Заверши à condition que les responsabilités soient clairement réparties.'),
        order('Составь: Каждая сторона должна пойти на уступку.','Chaque partie doit faire une concession.',['Chaque','partie','doit','faire','une','concession'],'Faire une concession — пойти на уступку.','Начни с Chaque partie doit.','Заверши faire une concession.'),
        speak('Скажи: «Это разумное встречное условие».','C’est une contrepartie raisonnable.',['C’est une contrepartie raisonnable.'],'Contrepartie — встречное условие/компенсация.','Начни с C’est une.','Заверши contrepartie raisonnable.')
      ]}
    ],
    zh: [
      {title:'Деловая и официальная коммуникация',englishTitle:'Business and formal communication',grammar:'正式书面语, 鉴于/关于/兹, 特此, 敬请 and document conventions.',theory:'В официальном китайском используются формулы: 兹 (настоящим), 特此通知 (настоящим уведомляем), 敬请 (просим), 鉴于 (учитывая), 关于 (касательно). Важно различать письменный официальный стиль и повседневную речь. Формулы должны соответствовать жанру: уведомление, заявление, письмо или отчёт.',vocab:['兹 — настоящим','特此 — настоящим (в документе)','敬请 — просим/будьте добры','鉴于 — учитывая','关于 — касательно','通知 — уведомление','申请 — заявление','批准 — одобрить','提交 — подать','附件 — приложение к документу'],dialogue:'A: 关于申请材料，您还需要什么？ — Что ещё нужно по документам заявки?\nB: 请提交身份证明和相关附件。 — Пожалуйста, подайте удостоверение личности и соответствующие приложения.\nA: 材料提交后多久能得到通知？ — Через сколько после подачи будет уведомление?\nB: 审核完成后，我们会及时通知您。 — После проверки мы своевременно вас уведомим.',reading:'兹通知各位申请人，材料提交截止日期为本月底。请按照要求填写申请表，并附上相关证明。审核完成后，结果将通过电子邮件通知。',exercises:[
        choice('正式通知常用“特此___”。','通知',['聊天','通知','吃饭','休息'],'特此通知 — настоящим уведомляем.','Формула официального документа.','Выбери 通知.'),
        choice('请___相关材料。 (подать)','提交',['提交','提出','提供','进行'],'提交 — подать документы.','Нужно официально отправить документы.','Выбери 提交.'),
        fill('审核完成后，我们会及时___您。 (уведомить)','通知','通知 — уведомить.','После проверки сообщат результат.','Вставь 通知.'),
        translate('Переведи: Просим подать документы до конца месяца.','敬请于本月底前提交材料。',['敬请于本月底前提交材料。','请于本月底前提交相关材料。'],'敬请 — официальная вежливая просьба.','Начни с 敬请.','Заверши 于本月底前提交材料.'),
        order('Составь: Результаты будут сообщены по электронной почте.','结果将通过电子邮件通知。',['结果','将','通过','电子邮件','通知'],'将 + passive-like notice; через email.','Начни с 结果将.','Заверши 通过电子邮件通知.'),
        speak('Скажи: «Настоящим уведомляем всех заявителей».','特此通知各位申请人。',['特此通知各位申请人。','特此通知各位申请人'],'特此通知 — формула уведомления.','Начни с 特此通知.','Заверши 各位申请人.')
      ]},
      {title:'Абстрактная лексика и точные оттенки',englishTitle:'Abstract vocabulary and nuance',grammar:'抽象名词, 程度副词, 语气 and collocation precision.',theory:'Для точной речи различайте близкие слова: 影响 (влияние), 效果 (эффект), 作用 (функция/роль), 意义 (значение), 价值 (ценность). Степень оценки задают 相当、极其、未必、未必一定. Не используй близкие слова как синонимы без проверки коллокации.',vocab:['影响 — влияние','效果 — эффект','作用 — роль/функция','意义 — значение','价值 — ценность','相当 — довольно/весьма','极其 — чрезвычайно','未必 — не обязательно','本质 — сущность','层面 — уровень/аспект'],dialogue:'A: 这个政策的效果怎么样？ — Каков эффект этой политики?\nB: 短期效果相当明显，但长期影响还不确定。 — Краткосрочный эффект довольно заметен, но долгосрочное влияние пока неопределённо.\nA: 它有什么意义？ — Какое у неё значение?\nB: 从社会层面来看，价值很高。 — С социальной точки зрения ценность высока.',reading:'这项研究不仅具有理论意义，也有实际价值。短期效果相当明显，但其长期影响未必能够马上看出来。因此，需要从不同层面进行评估。',exercises:[
        choice('这项研究具有重要的理论___。','意义',['效果','意义','影响','作用'],'理论意义 — теоретическое значение.','Устойчивая коллокация.','Выбери 意义.'),
        choice('这个办法未必___适合所有人。','都',['很','都','极其','相当'],'未必都 — не обязательно для всех.','Смягчение всеобщности.','Используй 都.'),
        fill('它的长期___还不确定。 (влияние)','影响','长期影响 — долгосрочное влияние.','Нужно назвать влияние.','Вставь 影响.'),
        translate('Переведи: Это имеет практическую ценность.','这具有实际价值。',['这具有实际价值。','这有实际价值。'],'实际价值 — практическая ценность.','Начни с 这具有.','Заверши 实际价值.'),
        order('Составь: Краткосрочный эффект довольно заметен.','短期效果相当明显。',['短期','效果','相当','明显'],'相当 усиливает прилагательное.','Начни с 短期效果.','Затем 相当明显.'),
        speak('Скажи: «Нужно оценить это с разных точек зрения».','需要从不同层面进行评估。',['需要从不同层面进行评估。','需要从不同角度进行评估'],'从不同层面/角度 — с разных аспектов.','Начни с 需要.','Заверши 从不同层面进行评估.')
      ]},
      {title:'Сложные идиомы и культурные образы',englishTitle:'Advanced idioms and cultural imagery',grammar:'成语, 典故, metaphorical meaning and context-sensitive use.',theory:'成语 часто состоят из четырёх иероглифов и несут культурную историю. Например，画蛇添足 — сделать лишнее, 亡羊补牢 — исправить после ошибки, 水到渠成 — результат приходит естественно. Не переводите по отдельным иероглифам; изучайте происхождение, смысл и уместность.',vocab:['画蛇添足 — сделать лишнее','亡羊补牢 — исправить после ошибки','水到渠成 — результат придёт естественно','因小失大 — потерять большое из-за малого','一举两得 — убить двух зайцев','事半功倍 — меньшими усилиями добиться большего','见多识广 — много видеть и знать','不可思议 — невероятный','恰到好处 — в самый раз','举足轻重 — иметь решающее значение'],dialogue:'A: 你觉得还需要加一个步骤吗？ — Думаешь, нужно добавить ещё один шаг?\nB: 不必，免得画蛇添足。 — Не нужно, чтобы не сделать лишнего.\nA: 那我们就按现在的计划做。 — Тогда действуем по текущему плану.\nB: 对，准备好了，结果自然水到渠成。 — Верно, если подготовка хорошая, результат придёт естественно.',reading:'解决问题以后还要总结经验，不能只顾眼前。亡羊补牢虽然不算太晚，但提前预防更好。做事要恰到好处，避免因小失大。',exercises:[
        choice('“画蛇添足”形容做事___。','多此一举',['恰到好处','多此一举','事半功倍','一举两得'],'画蛇添足 — сделать лишнее.','Идиома описывает ненужное добавление.','Выбери 多此一举.'),
        choice('“亡羊补牢”强调___。','及时补救',['不做准备','及时补救','浪费时间','夸大问题'],'亡羊补牢 — исправить после ошибки.','Смысл — исправить ситуацию.','Выбери 及时补救.'),
        fill('这个办法恰到___。 (в самый раз)','好','恰到好处 — идеально/в самый раз.','Устойчивая идиома.','Добавь 好.'),
        translate('Переведи: Не стоит делать лишнее.','不要画蛇添足。',['不要画蛇添足。','不必画蛇添足。'],'画蛇添足 — делать лишнее.','Начни с 不要.','Заверши 画蛇添足.'),
        order('Составь: Хорошая подготовка приводит к естественному успеху.','准备充分，事情就会水到渠成。',['准备','充分','事情','就会','水到渠成'],'水到渠成 — результат приходит естественно.','Начни с 准备充分.','Заверши 事情就会水到渠成.'),
        speak('Скажи: «Этот метод позволяет меньшими усилиями добиться большего».','这个方法能让我们事半功倍。',['这个方法能让我们事半功倍。','这个方法让我们事半功倍'],'事半功倍 — меньшими усилиями больший результат.','Начни с 这个方法.','Заверши 事半功倍.')
      ]},
      {title:'Сложная аргументация и оговорки',englishTitle:'Advanced argumentation and qualification',grammar:'固然…但是…, 与其…倒不如…, 未必, 并非 and evidence qualification.',theory:'Сложная аргументация требует признавать сильные стороны альтернативы и затем уточнять вывод. 固然…但是… признаёт факт, но ограничивает его; 与其…倒不如… предлагает предпочтительную альтернативу; 并非 отрицает упрощённое утверждение; 未必 смягчает уверенность.',vocab:['固然 — конечно/хотя и','但是 — однако','倒不如 — лучше уж','并非 — вовсе не','未必 — не обязательно','前提 — предпосылка','论据 — аргумент/доказательство','结论 — вывод','局限 — ограничение','权衡 — взвешивать'],dialogue:'A: 这个方案固然便宜，但是风险很高。 — Этот план, конечно, дешевле, но рискован.\nB: 与其追求最低成本，倒不如保证质量。 — Вместо погони за минимальной стоимостью лучше обеспечить качество.\nA: 你认为这个选择并非最合适吗？ — Ты считаешь, что этот выбор не самый подходящий?\nB: 至少目前未必是。 — По крайней мере сейчас — не обязательно.',reading:'成本低固然有吸引力，但是并非唯一标准。与其只看短期收益，倒不如权衡长期影响。这个结论未必适用于所有情况，还需要结合具体前提分析。',exercises:[
        choice('成本低固然重要，___质量也不能忽视。','但是',['所以','但是','因为','如果'],'固然…但是… признаёт и ограничивает.','Вторая часть противопоставляет.','Выбери 但是.'),
        choice('这并非唯一的___。','标准',['问题','标准','方法','机会'],'并非唯一的标准 — не единственный критерий.','Нужно существительное «критерий».','Используй 标准.'),
        fill('与其等待，倒不如现在开始___。 (действовать)','行动','倒不如 предлагает предпочтительное действие.','Нужно «действовать».','Вставь 行动.'),
        translate('Переведи: Это не обязательно лучший выбор.','这未必是最好的选择。',['这未必是最好的选择。','这不一定是最好的选择。'],'未必 — не обязательно.','Начни с 这未必.','Заверши 是最好的选择.'),
        order('Составь: Вместо того чтобы смотреть только на цену, лучше учитывать качество.','与其只看价格，倒不如考虑质量。',['与其','只看','价格','倒不如','考虑','质量'],'与其…倒不如… предлагает альтернативу.','Начни с 与其只看价格.','Заверши 倒不如考虑质量.'),
        speak('Скажи: «Этот вывод не подходит для всех случаев».','这个结论未必适用于所有情况。',['这个结论未必适用于所有情况。','这个结论不一定适用于所有情况'],'未必 смягчает универсальность утверждения.','Начни с 这个结论未必.','Заверши 适用于所有情况.')
      ]},
      {title:'Синтез и профессиональная коммуникация',englishTitle:'Synthesis and professional communication',grammar:'Formal summaries, conditions, negotiation language and written register.',theory:'На продвинутом уровне нужно кратко синтезировать позиции и формулировать условия. Используй 综合来看 (в целом), 基于上述原因 (по указанным причинам), 在此基础上 (на этой основе), 双方达成共识 (стороны достигли консенсуса). В деловом письме будьте точны, избегайте двусмысленности и обозначайте дальнейшие шаги.',vocab:['综合来看 — в целом','基于上述原因 — по указанным причинам','在此基础上 — на этой основе','达成共识 — достичь консенсуса','进一步 — дальнейший','落实 — реализовать на практике','协调 — координировать','责任方 — ответственная сторона','后续安排 — дальнейшие меры','确认 — подтвердить'],dialogue:'A: 双方已经达成共识了吗？ — Стороны уже достигли консенсуса?\nB: 基本达成了，还需要确认后续安排。 — В основном да, нужно ещё подтвердить дальнейшие шаги.\nA: 谁负责落实这些措施？ — Кто отвечает за реализацию мер?\nB: 责任方会在会议后确认。 — Ответственные стороны подтвердят после встречи.',reading:'综合来看，双方的主要分歧已经解决。在此基础上，团队将协调后续安排，并明确各责任方。基于上述原因，建议尽快确认实施时间。',exercises:[
        choice('双方终于达成了___。','共识',['责任','共识','安排','影响'],'达成共识 — достичь консенсуса.','Устойчивое сочетание.','Выбери 共识.'),
        choice('___，我们建议尽快开始实施。','综合来看',['突然','综合来看','尽管','除此之外'],'综合来看 вводит обобщённый вывод.','Нужно «в целом».','Используй 综合来看.'),
        fill('请确认后续___。 (меры/планы)','安排','后续安排 — дальнейшие шаги/планы.','Деловая формула.','Вставь 安排.'),
        translate('Переведи: На этой основе мы продолжим работу.','在此基础上，我们将继续工作。',['在此基础上，我们将继续工作。','在这个基础上，我们会继续工作。'],'在此基础上 — на этой основе.','Начни с 在此基础上.','Заверши 我们将继续工作.'),
        order('Составь: Ответственные стороны должны подтвердить сроки.','责任方需要确认时间安排。',['责任方','需要','确认','时间','安排'],'责任方 — ответственная сторона.','Начни с 责任方需要.','Заверши 确认时间安排.'),
        speak('Скажи: «По указанным причинам, предлагается скорректировать план».','基于上述原因，建议调整计划。',['基于上述原因，建议调整计划。','基于以上原因，建议调整计划'],'基于上述原因 — по указанным причинам.','Начни с 基于上述原因.','Заверши 建议调整计划.')
      ]}
    ]
  };
  Object.entries(c2Packs).forEach(([language,units])=>{
    catalog[language]=catalog[language]||{};
    const level=language==='zh'?'HSK 6':'C2';
    catalog[language][level]=units.map((unit,unitIndex)=>{
      const pairs=unit.vocab.map(parseVocab).filter(Boolean);
      const listening=pairs.slice(0,2).map((pair,index)=>({
        type:'listening',prompt:'Прослушай выражение и выбери его точный перевод.',audioText:spokenTerm(language,pair.term),
        options:Array.from(new Set([pair.translation,...pairs.filter(item=>item.translation!==pair.translation).map(item=>item.translation)])).slice(0,4),
        answer:pair.translation,explanation:pair.term+' — '+pair.translation,
        hint:'Определи не только значение, но и прагматический оттенок выражения.',
        hint2:'Слушай всё сочетание в контексте, затем выбери наиболее точный смысл.'
      }));
      return {...unit,id:language+'_'+level.toLowerCase().replace(' ','_')+'_unit_'+(unitIndex+1),level,unitIndex,exercises:unit.exercises.concat(listening).map((exercise,index)=>({...exercise,id:language+'_'+level.toLowerCase().replace(' ','_')+'_u'+(unitIndex+1)+'_e'+(index+1)}))};
    });
  });

  // Listening must not repeat the same spoken vocabulary item inside one course.
  // If a term appears in several units, replace the later audio prompt with the next
  // unused authored vocabulary item from that unit while preserving its exercise slot.
  Object.entries(catalog).forEach(([language, levels]) => {
    Object.entries(levels || {}).forEach(([level, units]) => {
      if (!Array.isArray(units)) return;
      const seenAudio = new Set();
      units.forEach(unit => {
        const vocabPairs = (unit.vocab || []).map(parseVocab).filter(Boolean);
        (unit.exercises || []).filter(exercise => exercise.type === 'listening').forEach(exercise => {
          const normalizeAudio = value => String(value || '').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
          let key = normalizeAudio(exercise.audioText);
          if (seenAudio.has(key)) {
            const replacement = vocabPairs.find(pair => !seenAudio.has(normalizeAudio(spokenTerm(language,pair.term))));
            if (!replacement) {
              throw new Error('No unique listening vocabulary remains for ' + language + ' ' + level + ' ' + unit.title);
            }
            exercise.audioText = spokenTerm(language,replacement.term);
            exercise.answer = replacement.translation;
            exercise.options = Array.from(new Set([
              replacement.translation,
              ...vocabPairs.filter(pair => pair.translation !== replacement.translation).map(pair => pair.translation)
            ])).slice(0, 4);
            exercise.explanation = replacement.term + ' — ' + replacement.translation;
            key = normalizeAudio(exercise.audioText);
          }
          seenAudio.add(key);
        });
      });
    });
  });

  // Normalize distractors across all authored courses: remove duplicate/whitespace-only options
  // while guaranteeing that the canonical answer remains selectable.
  Object.values(catalog).forEach(levels => {
    Object.values(levels || {}).forEach(units => {
      if (!Array.isArray(units)) return;
      units.forEach(unit => {
        (unit.exercises || []).forEach(exercise => {
          if (!Array.isArray(exercise.options)) return;
          const answer = String(exercise.answer ?? '').trim();
          const options = Array.from(new Set(exercise.options.map(option => String(option).trim()).filter(Boolean)));
          if (answer && !options.includes(answer)) options.unshift(answer);
          exercise.answer = answer || exercise.answer;
          exercise.options = options;
        });
      });
    });
  });
  // Ensure every authored language/level lesson has a structured, beginner-readable theory block.
  Object.entries(catalog).forEach(([language,levels]) => {
    if (!levels || typeof levels !== 'object') return;
    Object.entries(levels).forEach(([level,units]) => {
      if (!Array.isArray(units)) return;
      units.forEach(unit => {
        if (!unit.lessonGuide) unit.lessonGuide = makeTextbookGuide(language,level,unit);
      });
    });
  })
  // Add real dialogue-comprehension listening and response practice to every authored course.
  // Unlike isolated word playback, these tasks use a complete conversational turn and its meaning.
  Object.entries(catalog).forEach(([language, levels]) => {
    Object.entries(levels || {}).forEach(([level, units]) => {
      if (!Array.isArray(units) || !units.length) return;
      const dialogueItems = units.map(unit => {
        const lines = String(unit.dialogue || '').split('\\n');
        const aLine = lines.find(line => /^\\s*A\\s*:/i.test(line));
        const bLine = lines.find(line => /^\\s*B\\s*:/i.test(line));
        const parseLine = line => {
          if (!line) return null;
          const body = line.replace(/^\\s*[AB]\\s*:\\s*/i, '').trim();
          const parts = body.split(/\\s+[—–-]\\s+/);
          if (parts.length < 2) return null;
          return { spoken:parts[0].trim(), meaning:parts.slice(1).join(' — ').trim() };
        };
        return { a:parseLine(aLine), b:parseLine(bLine) };
      });
      units.forEach((unit, unitIndex) => {
        const dialogue = dialogueItems[unitIndex];
        if (!dialogue?.b?.spoken || !dialogue.b.meaning) return;
        const hasDialogueListening = (unit.exercises || []).some(item => item.type === 'listening' && item.dialogueComprehension);
        if (!hasDialogueListening) {
          const distractors = dialogueItems
            .filter((item, index) => index !== unitIndex && item?.b?.meaning && item.b.meaning !== dialogue.b.meaning)
            .map(item => item.b.meaning);
          const uniqueOptions = Array.from(new Set([dialogue.b.meaning, ...distractors])).slice(0, 4);
          if (uniqueOptions.length >= 3) {
            const shift = unitIndex % uniqueOptions.length;
            const options = uniqueOptions.slice(shift).concat(uniqueOptions.slice(0, shift));
            unit.exercises = Array.isArray(unit.exercises) ? unit.exercises : [];
            unit.exercises.push({
              id:String(language) + '_' + String(level).replace(/\\s+/g, '_') + '_u' + (unitIndex + 1) + '_dialogue_listening',
              type:'listening', skill:'listening', dialogueComprehension:true,
              prompt:'Прослушай реплику из диалога и выбери, что собеседник сообщает.',
              audioText:dialogue.b.spoken, options, answer:dialogue.b.meaning,
              explanation:'В реплике говорится: ' + dialogue.b.meaning,
              hint:'Не пытайся переводить каждое слово. Определи, какую информацию передаёт собеседник.',
              hint2:'Прослушай ключевые слова и соотнеси их с одним из вариантов.'
            });
          }
        }
        const hasSpeaking = (unit.exercises || []).some(item => item.type === 'speaking' || item.skill === 'speaking');
        if (!hasSpeaking && dialogue.a?.spoken) {
          unit.exercises = Array.isArray(unit.exercises) ? unit.exercises : [];
          unit.exercises.push({
            id:String(language) + '_' + String(level).replace(/\\s+/g, '_') + '_u' + (unitIndex + 1) + '_dialogue_speaking',
            type:'speaking', skill:'speaking', dialogueResponse:true,
            prompt:'Ответь вслух на реплику собеседника: «' + dialogue.a.spoken + '»',
            answer:dialogue.b.spoken, accept:[dialogue.b.spoken],
            explanation:'Сравни ответ с репликой из диалога. Смысл и естественная формулировка важнее механического повторения.',
            hint:'Сначала сформулируй короткий естественный ответ по теме диалога.',
            hint2:'Вспомни лексику урока и сохрани порядок слов изучаемого языка.'
          });
        }
      });
    });
  });

  // Give every authored unit a consistent textbook-style learning sequence.
  // Sections are marked available only when the unit contains real authored material.
  const learningSectionDefinitions = [
    { id:'vocabulary', title:'Лексика', description:'Новые слова и выражения в контексте', available:unit=>Array.isArray(unit.vocab)&&unit.vocab.length>0, count:unit=>(unit.vocab||[]).length },
    { id:'grammar', title:'Грамматика', description:'Правило, схема, примеры и частые ошибки', available:unit=>Array.isArray(unit.lessonGuide?.sections)&&unit.lessonGuide.sections.length>0, count:unit=>unit.lessonGuide?.sections?.length||0 },
    { id:'reading', title:'Чтение', description:'Понимание текста и поиск нужной информации', available:unit=>Boolean(unit.reading)||(unit.exercises||[]).some(item=>item.skill==='reading'), count:unit=>(unit.exercises||[]).filter(item=>item.skill==='reading').length+(unit.reading?1:0) },
    { id:'listening', title:'Аудирование', description:'Понимание звучащей речи и деталей', available:unit=>(unit.exercises||[]).some(item=>item.type==='listening'||item.skill==='listening'), count:unit=>(unit.exercises||[]).filter(item=>item.type==='listening'||item.skill==='listening').length },
    { id:'speaking', title:'Говорение', description:'Самостоятельные ответы и речевые ситуации', available:unit=>(unit.exercises||[]).some(item=>item.type==='speaking'||item.skill==='speaking'), count:unit=>(unit.exercises||[]).filter(item=>item.type==='speaking'||item.skill==='speaking').length },
    { id:'writing', title:'Письмо', description:'Самостоятельное создание письменного текста', available:unit=>(unit.exercises||[]).some(item=>item.type==='writing'||item.skill==='writing'), count:unit=>(unit.exercises||[]).filter(item=>item.type==='writing'||item.skill==='writing').length }
  ];
  Object.entries(catalog).forEach(([language, levels]) => {
    Object.entries(levels || {}).forEach(([level, units]) => {
      if (!Array.isArray(units)) return;
      units.forEach((unit, unitIndex) => {
        (unit.exercises || []).forEach(exercise => {
          if (!exercise.skill) {
            exercise.skill = exercise.type === 'listening' ? 'listening'
              : exercise.type === 'speaking' ? 'speaking'
              : exercise.type === 'writing' ? 'writing'
              : exercise.skill || 'language-use';
          }
        });
        const sections = learningSectionDefinitions
          .filter(section => section.available(unit))
          .map((section, index) => ({
            id:section.id, order:index+1, title:section.title,
            description:section.description, itemCount:section.count(unit)
          }));
        unit.learningStructure = {
          framework:'CEFR-inspired communicative syllabus',
          objective:unit.canDo || unit.lessonGuide?.goal || ('После темы «'+String(unit.title||'')+'» ученик сможет применять новую лексику и грамматику в контексте.'),
          sequence:sections,
          review:{title:'Повторение и проверка', description:'Смешанная практика по материалу темы', itemCount:(unit.exercises||[]).length},
          coverage:sections.map(section=>section.id)
        };
      });
    });
  });

  // Add one genuine reading-comprehension task to every authored unit.
  // The passage is displayed as lesson theory; answer choices are sentences from
  // other units in the same course, so only the current passage's first statement fits.
  Object.entries(catalog).forEach(([language, levels]) => {
    if (!levels || typeof levels !== 'object') return;
    Object.entries(levels).forEach(([level, units]) => {
      if (!Array.isArray(units) || units.length < 2) return;
      const getPassage = unit => String(unit.reading || unit.lessonGuide?.reading || '')
        .replace(/\s+—\s+[\u0400-\u04FF].*$/u, '').trim();
      const passages = units.map(unit => {
        const text = getPassage(unit);
        const match = text.match(/[^.!?。！？]+[.!?。！？]?/u);
        return match ? match[0].trim() : '';
      });
      units.forEach((unit, index) => {
        const passage = getPassage(unit);
        if (!passage || (unit.exercises || []).some(exercise => exercise.skill === 'reading')) return;
        const correct = passages[index];
        if (!correct) return;
        const distractors = passages.filter((sentence, otherIndex) =>
          otherIndex !== index && sentence && sentence !== correct && !passage.toLowerCase().includes(sentence.toLowerCase())
        );
        if (!distractors.length) return;
        const choices = [correct, ...distractors.slice(0, 3)];
        const shift = index % choices.length;
        const options = choices.slice(shift).concat(choices.slice(0, shift));
        unit.exercises = Array.isArray(unit.exercises) ? unit.exercises : [];
        unit.exercises.push({
          id: String(language) + '_' + String(level).replace(/\s+/g, '_') + '_u' + (index + 1) + '_reading',
          type: 'choice',
          skill: 'reading',
          theory: passage,
          prompt: 'Прочитай текст и выбери верное утверждение.',
          options,
          answer: correct,
          explanation: 'В тексте прямо сказано: ' + correct,
          hint: 'Найди в тексте имена, числа и ключевые слова.',
          hint2: 'Сверь каждое утверждение с информацией из текста.'
        });
      });
    });
  });
;
  // Complete each unit with a guided writing assignment and finalize its textbook roadmap.
  Object.entries(catalog).forEach(([language, levels]) => {
    Object.entries(levels || {}).forEach(([level, units]) => {
      if (!Array.isArray(units)) return;
      units.forEach(unit => {
        const sections = unit.learningStructure?.sequence || [];
        const hasReading = (unit.exercises || []).some(item => item.skill === 'reading');
        if (hasReading && !sections.some(item => item.id === 'reading')) {
          sections.push({id:'reading',order:0,title:'Чтение',description:'Понимание текста и поиск нужной информации',itemCount:(unit.exercises||[]).filter(item=>item.skill==='reading').length});
        }
        const levelCode = String(level).toUpperCase();
        const levelMatch = levelCode.match(/(?:A|B|C)([12])|HSK\s*([1-6])/);
        const band = levelCode.startsWith('HSK') ? Number(levelMatch?.[2] || 1) : Number(levelMatch?.[1] || 1);
        const writingTargets = levelCode.startsWith('HSK') ? [20,35,55,80,110,140] : [25,40,65,90,120,150];
        const targetWords = writingTargets[Math.max(0,Math.min(5,band-1))];
        const dialogueSample = String(unit.dialogue || '').split('\n')
          .map(line=>line.replace(/^[AB]:\s*/,'').split(/\s+[—–-]\s+/)[0].trim())
          .filter(line=>line && !/^[AB]:$/.test(line));
        const modelAnswer = String(unit.reading || '').trim()
          || dialogueSample.join(' ')
          || (unit.exercises || []).map(item=>String(item.answer || '').trim()).filter(Boolean).slice(0,4).join(' ');
        unit.writingTask = {
          title:'Напиши собственный текст',
          instruction:'Напиши на изучаемом языке текст по теме «'+String(unit.title || 'тема урока')+'». Передай свою мысль, а не переписывай пример дословно.',
          targetWords,
          focus: String(unit.grammar || 'Используй новую лексику и грамматические конструкции темы.'),
          modelAnswer,
          checklist:[
            'Я ответил на задание и раскрыл тему.',
            'Я использовал не менее трёх выражений из новой лексики.',
            'Я применил грамматическую конструкцию этого урока.',
            'Мои предложения связаны по смыслу.',
            'Я проверил порядок слов, окончания и пунктуацию.'
          ]
        };
        if (!sections.some(item=>item.id==='writing')) {
          sections.push({id:'writing',order:0,title:'Письмо',description:'Самостоятельный текст с опорой на лексику и грамматику темы',itemCount:1});
        }
        sections.forEach((section,index)=>{ section.order=index+1; });
        if (unit.learningStructure) {
          unit.learningStructure.review.itemCount = (unit.exercises || []).length;
          unit.learningStructure.sequence = sections;
          unit.learningStructure.coverage = sections.map(section=>section.id);
        }
      });
    });
  });

  // English Mastery: original communicative course design using a clear textbook
  // progression. The linked video course is a methodological reference only;
  // no transcripts, exercises, or protected lesson text are copied.
  const englishPhaseDefinitions = [
    {id:'vocabulary',title:'Слова в ситуации',description:'Сначала понимаем ключевые слова и выражения в контексте',count:unit=>(unit.vocab||[]).length,available:unit=>(unit.vocab||[]).length>0},
    {id:'grammar',title:'Понять правило',description:'Разбираем форму, значение, примеры и типичные ошибки',count:unit=>unit.lessonGuide?.sections?.length||0,available:unit=>(unit.lessonGuide?.sections||[]).length>0},
    {id:'guided-practice',title:'Отработать с поддержкой',description:'Переходим от узнавания формы к самостоятельному построению',count:unit=>(unit.exercises||[]).filter(item=>!['reading','listening','speaking','writing'].includes(item.skill)&&!['listening','speaking','writing'].includes(item.type)).length,available:unit=>(unit.exercises||[]).some(item=>!['reading','listening','speaking','writing'].includes(item.skill)&&!['listening','speaking','writing'].includes(item.type))},
    {id:'reading',title:'Прочитать и понять',description:'Находим смысл и детали в тексте с изучаемой конструкцией',count:unit=>(unit.exercises||[]).filter(item=>item.skill==='reading').length,available:unit=>(unit.exercises||[]).some(item=>item.skill==='reading')},
    {id:'listening',title:'Услышать и распознать',description:'Учимся понимать звучащую речь, а не только видеть слова',count:unit=>(unit.exercises||[]).filter(item=>item.type==='listening'||item.skill==='listening').length,available:unit=>(unit.exercises||[]).some(item=>item.type==='listening'||item.skill==='listening')},
    {id:'speaking',title:'Сказать самому',description:'Используем новые знания в собственной речи',count:unit=>(unit.exercises||[]).filter(item=>item.type==='speaking'||item.skill==='speaking').length,available:unit=>(unit.exercises||[]).some(item=>item.type==='speaking'||item.skill==='speaking')},
    {id:'writing',title:'Написать самому',description:'Создаём собственный текст и проверяем точность языка',count:()=>1,available:unit=>Boolean(unit.writingTask)}
  ];
  const englishExercisePurposes = {
    vocabulary:'Это задание помогает закрепить значение слова и научиться узнавать его без перевода по памяти.',
    grammar:'Это задание тренирует конкретную грамматическую конструкцию, чтобы ты мог самостоятельно строить такие предложения.',
    'language-use':'Здесь ты переносишь правило из объяснения в самостоятельное предложение. Это шаг от знания правила к его использованию.',
    reading:'Это задание проверяет, умеешь ли ты извлекать смысл и детали из связного текста, а не переводить каждое слово.',
    listening:'Это задание тренирует понимание английской речи на слух: важно узнавать знакомые слова в звучащем потоке.',
    speaking:'Здесь ты сам произносишь фразу и тренируешь активную речь, а не только узнавание правильного ответа.',
    writing:'Здесь ты самостоятельно создаёшь письменную фразу и учишься применять лексику и грамматику без готовых вариантов.'
  };
  Object.entries({A1:catalog.en?.A1,A2:catalog.en?.A2,B1:catalog.en?.B1,B2:catalog.en?.B2,C1:catalog.en?.C1,C2:catalog.en?.C2})
    .forEach(([level,units])=>{
      if(!Array.isArray(units)) return;
      units.forEach(unit=>{
        const outcome=String(unit.canDo||unit.lessonGuide?.goal||('Уверенно использовать тему «'+unit.title+'» в реальном общении.')).trim();
        const action=outcome.replace(/^(Научишься|Сможешь|Научитесь|Сможете)\s*/i,'').replace(/^([А-ЯЁ])/u,letter=>letter.toLowerCase());
        unit.learningStructure=unit.learningStructure||{};
        unit.learningStructure.framework='EDU English Mastery · communicative, cumulative learning';
        unit.learningStructure.objective=outcome;
        unit.learningStructure.why='Эта тема нужна, чтобы знания не остались правилом в учебнике. Ты сможешь '+action.replace(/[.!?]+$/,'')+' в реальной ситуации.';
        unit.learningStructure.outcome=outcome;
        unit.learningStructure.successCriteria=[
          'Я могу объяснить смысл новой конструкции своими словами.',
          'Я могу выполнить задание без подсказки, а не только узнать готовый ответ.',
          'Я могу применить тему в собственном предложении или разговоре.'
        ];
        unit.learningStructure.sequence=englishPhaseDefinitions
          .filter(phase=>phase.available(unit))
          .map((phase,phaseIndex)=>({id:phase.id,order:phaseIndex+1,title:phase.title,description:phase.description,itemCount:phase.count(unit)}));
        unit.learningStructure.lessonPath=unit.learningStructure.sequence.map(phase=>({
          ...phase,
          reason:phase.id==='vocabulary'?'Без ключевых слов невозможно понять и применить тему.':
            phase.id==='grammar'?'Сначала разбираемся, как устроена конструкция и когда она нужна.':
            phase.id==='guided-practice'?'Сначала тренируемся с опорой, чтобы снизить количество случайных ошибок.':
            phase.id==='reading'?'Проверяем, узнаёшь ли ты тему в связном тексте.':
            phase.id==='listening'?'Проверяем, узнаёшь ли ты знакомые конструкции на слух.':
            phase.id==='speaking'?'Переводим пассивное знание в самостоятельную речь.':
            'Закрепляем тему в собственном тексте.'
        }));
        (unit.exercises||[]).forEach(exercise=>{
          const skill=String(exercise.skill||(exercise.type==='listening'?'listening':exercise.type==='speaking'?'speaking':exercise.type==='writing'?'writing':'language-use'));
          exercise.learningPurpose=englishExercisePurposes[skill]||englishExercisePurposes['language-use'];
        });
      });
    });

  // Add a real vocabulary-matching task to every authored unit.
  // The same exercise bank is used by the browser and the server validator.
  Object.entries(catalog).forEach(([language, levels]) => {
    Object.entries(levels || {}).forEach(([level, units]) => {
      if (!Array.isArray(units)) return;
      units.forEach((unit, unitIndex) => {
        if (!Array.isArray(unit.exercises) || unit.exercises.some(item => item.type === 'matching')) return;
        const seenTerms = new Set(), seenTranslations = new Set();
        const pairs = (unit.vocab || []).map(parseVocab).filter(Boolean).filter(pair => {
          if (!pair.term || !pair.translation || seenTerms.has(pair.term) || seenTranslations.has(pair.translation)) return false;
          seenTerms.add(pair.term);
          seenTranslations.add(pair.translation);
          return true;
        }).slice(0, 4);
        if (pairs.length < 3) return;
        const answer = Object.fromEntries(pairs.map(pair => [pair.term, pair.translation]));
        unit.exercises.push({
          type: 'matching',
          id: String(unit.id || (language + '_' + level.replace(/\\s+/g, '') + '_unit_' + (unitIndex + 1))) + '_vocabulary_match',
          prompt: 'Сопоставь слова с правильными переводами по теме «' + unit.title + '».',
          pairs: pairs.map(pair => ({ left: pair.term, right: pair.translation })),
          answer,
          explanation: 'Повтори пары слов и переводы. Старайся вспоминать значение, а не угадывать по похожему написанию.',
          learningPurpose: 'Это упражнение тренирует активное извлечение слов из памяти и помогает быстрее узнавать лексику без подсказки.',
          hint: 'Начни с тех слов, значение которых уже хорошо помнишь.',
          hint2: 'Смотри на часть речи и тему раздела: они помогут отличить похожие варианты.'
        });
        if (unit.learningStructure && unit.learningStructure.review) {
          unit.learningStructure.review.itemCount = unit.exercises.length;
        }
      });
    });
  });
})();

const masteryRoot = globalThis as typeof globalThis & { EDU: any };
export const legacyEnglish = {...masteryRoot.EDU.authoredCurriculum.en};
const window = masteryRoot;
/* EDU Academy English Mastery — introductory A0 foundations. */
(function(){'use strict';
const EDU=window.EDU=window.EDU||{};
const catalog=EDU.authoredCurriculum=EDU.authoredCurriculum||{};
catalog.en=catalog.en||{};
const rows=[
  [
    "Алфавит: A–G",
    "Английские буквы и их названия",
    "В английском алфавите 26 букв. У буквы есть название и звуки, которые она может обозначать в словах. Сейчас учим только названия. Слушай и повторяй, не пытайся читать слова по названию букв.",
    "A — это название буквы, а не единственный звук, который она обозначает.",
    "A|a;B|b;C|c;D|d;E|e;F|f;G|g",
    "letter — буква;alphabet — алфавит;name — название",
    "letters"
  ],
  [
    "Алфавит: H–N",
    "Заглавные и строчные буквы",
    "У каждой буквы есть заглавная и строчная форма. В аудировании ты услышишь название буквы. H называется aitch, J — jay, K — kay.",
    "I — заглавная буква; l — строчная буква L. Они выглядят похоже, но различаются.",
    "H|h;I|i;J|j;K|k;L|l;M|m;N|n",
    "capital letter — заглавная буква;small letter — строчная буква;spell — произносить по буквам",
    "letters"
  ],
  [
    "Алфавит: O–U",
    "Распознавание букв",
    "Продолжай знакомиться с названиями букв. Q обычно называется cue, R — ar, U — you. Название буквы не всегда совпадает с её звуком в слове.",
    "P и Q — разные буквы, а не варианты одной.",
    "O|o;P|p;Q|q;R|r;S|s;T|t;U|u",
    "listen — слушать;repeat — повторять;write — писать",
    "letters"
  ],
  [
    "Алфавит: V–Z и повторение",
    "Буквы V, W, X, Y, Z",
    "W называется double u, Y — why. Z в британском английском называется zed, в американском — zee. Повтори также буквы, с которыми часто путаются.",
    "V и W — разные буквы; название W состоит из двух слов.",
    "V|v;W|w;X|x;Y|y;Z|z;B|b;D|d",
    "English — английский;British — британский;American — американский",
    "letters"
  ],
  [
    "Первые приветствия",
    "Готовые фразы",
    "Hello и Hi — приветствия. Good morning говорят утром, Good evening — вечером. Goodbye и Bye — прощания. Thank you — спасибо.",
    "Good night обычно говорят при прощании перед сном, а не при встрече.",
    "Hello|Здравствуйте;Hi|Привет;Good morning|Доброе утро;Good evening|Добрый вечер;Goodbye|До свидания;Thank you|Спасибо;See you|До встречи",
    "hello — здравствуйте;morning — утро;evening — вечер",
    "phrases"
  ],
  [
    "Числа от 0 до 6",
    "Читаем и записываем числа",
    "Числа zero, one, two, three, four, five, six нужно запомнить целиком. В этом уроке записывай число английским словом, а не цифрой.",
    "Two — число 2; to — предлог, а не число.",
    "zero|0;one|1;two|2;three|3;four|4;five|5;six|6",
    "zero — ноль;number — число;count — считать",
    "numbers"
  ],
  [
    "Числа от 7 до 13",
    "Числа и произношение",
    "Seven, eight, nine, ten, eleven и twelve имеют собственные формы. Thirteen — тринадцать. Слушай слова целиком.",
    "Thirteen — 13, а не 30.",
    "seven|7;eight|8;nine|9;ten|10;eleven|11;twelve|12;thirteen|13",
    "seven — семь;ten — десять;twelve — двенадцать",
    "numbers"
  ],
  [
    "Числа от 14 до 20",
    "Окончание -teen",
    "Числа 14–19 заканчиваются на -teen. В словах fifteen и eighteen основа меняется. Twenty — двадцать.",
    "Fifteen — 15, fifty — 50.",
    "fourteen|14;fifteen|15;sixteen|16;seventeen|17;eighteen|18;nineteen|19;twenty|20",
    "fourteen — четырнадцать;fifteen — пятнадцать;twenty — двадцать",
    "numbers"
  ],
  [
    "Люди: кто есть кто",
    "Личные местоимения",
    "I — я, you — ты или вы, he — он, she — она, it — оно или это, we — мы, they — они. I всегда пишется с заглавной буквы. Изучаем значения, пока без сложной грамматики.",
    "I пишется заглавной буквой даже внутри предложения.",
    "I|Я;you|Ты или вы;he|Он;she|Она;it|Оно или это;we|Мы;they|Они",
    "person — человек;friend — друг;people — люди",
    "words"
  ],
  [
    "Повседневные слова",
    "Предметы вокруг нас",
    "Запоминай слово вместе с предметом, который оно обозначает. На этом этапе не нужно строить длинные предложения. Сначала научись узнавать знакомые слова на слух и писать их.",
    "Book — книга; notebook — блокнот или тетрадь.",
    "book|Книга;pen|Ручка для письма;table|Стол;chair|Стул;door|Дверь;window|Окно;bag|Сумка",
    "book — книга;door — дверь;bag — сумка",
    "words"
  ],
  [
    "Как представиться",
    "My name is…; I am…",
    "My name is… означает «Меня зовут…». I am… — «Я…». Nice to meet you — «Приятно познакомиться». Это готовые конструкции; грамматику подробно разберём на A1.",
    "My name Anna → My name is Anna.",
    "My name is Anna|Меня зовут Анна;I am Alex|Я Алекс;What is your name?|Как тебя зовут?;Nice to meet you|Приятно познакомиться;I am a student|Я студент;I am from Moscow|Я из Москвы;Where are you from?|Откуда ты?",
    "name — имя;student — студент;from — из",
    "phrases"
  ],
  [
    "Просьбы и вежливое общение",
    "Готовые фразы для разговора",
    "Please смягчает просьбу. Sorry — извините, Excuse me — способ привлечь внимание. I don't understand помогает сказать, что ты не понимаешь. Speak slowly, please — просьба говорить медленно.",
    "Thank you — спасибо, а You're welcome — ответ на благодарность.",
    "Please|Пожалуйста (в просьбе);Sorry|Извините (за ошибку);Excuse me|Извините (чтобы привлечь внимание);I don't understand|Я не понимаю;Speak slowly, please|Говорите медленно, пожалуйста;Can you help me?|Вы можете мне помочь?;You're welcome|Не за что",
    "please — пожалуйста;slowly — медленно;help — помощь/помогать",
    "phrases"
  ]
];
const tidy=s=>String(s).trim();
const alternate=(s)=>Array.from(new Set([s,s.replace(/\bI am\b/g,"I'm").replace(/\bWhat is\b/g,"What's"),s.replace(/\bdon't\b/g,"do not").replace(/\bYou're\b/g,"You are")]));
catalog.en.A0=rows.map(([title,formula,theory,mistake,raw,words,kind],index)=>{
 const pairs=raw.split(';').map(x=>x.split('|').map(tidy));
 const id='en_mastery_v2_a0_'+String(index+1).padStart(2,'0');
 const vocab=words.split(';');
 const letters=kind==='letters',numbers=kind==='numbers';
 const examples=pairs.map(([en,ru])=>en+' — '+ru);
 const exercises=[];
 pairs.forEach(([en,ru],i)=>{
  const others=pairs.filter((_,j)=>j!==i).slice(0,3);
  const explanation=letters?'Заглавная буква '+en+', строчная — '+ru+'.':en+' — '+ru+'.';
  exercises.push(
   {id:id+'_choose_'+i,type:'choice',skill:'vocabulary',prompt:letters?'Какая строчная буква соответствует '+en+'?':numbers?'Как по-английски пишется число '+ru+'?':'Как по-английски: '+ru+'?',options:letters?[ru,...others.map(p=>p[1])]:[en,...others.map(p=>p[0])],answer:letters?ru:en,explanation,masteryStages:['learn']},
   {id:id+'_write_'+i,type:'translate',skill:'writing',prompt:letters?'Напиши строчную букву для '+en+':':numbers?'Напиши число '+ru+' английским словом:':'Переведи на английский: '+ru,answer:letters?ru:en,accept:letters?[ru]:alternate(en),explanation,hint:letters?'Используй английскую раскладку.':numbers?'Напиши слово, а не цифру.':formula,masteryStages:['practice']},
   {id:id+'_listen_'+i,type:'listening',skill:'listening',prompt:'Прослушай '+(letters?'название буквы':numbers?'число':'выражение')+' №'+(i+1)+' и выбери ответ.',audioText:letters?'Letter '+en:en,options:letters?[en,...others.map(p=>p[0])]:[ru,...others.map(p=>p[1])],answer:letters?en:ru,explanation,masteryStages:['challenge']}
  );
  if(!letters&&!numbers&&en.includes(' ')) exercises.push({id:id+'_order_'+i,type:'word_order',skill:'grammar',prompt:'Составь фразу: '+ru,words:en.replace(/[.?!,]/g,'').split(/\s+/),answer:en,accept:alternate(en),explanation,masteryStages:['learn','practice']});
 });
 if(!letters&&!numbers) {
  const [en,ru]=pairs[0];
  exercises.push({id:id+'_speak',type:'speaking',skill:'speaking',prompt:'Произнеси: '+en,answer:en,accept:alternate(en),explanation:'Повтори фразу: '+en+' — '+ru,masteryStages:['challenge']});
 }
 return {id,title,level:'A0',unitIndex:index,theory,grammar:formula,vocab,canDo:'Освоить тему «'+title+'».',lessonGuide:{goal:'После урока ты сможешь узнавать и записывать изученные выражения или символы.',sections:[{title:'Объяснение',body:theory,formula,examples}],mistakes:[mistake]},exercises};
});
})();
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
/* Original EDU Academy focused grammar and communication syllabus. */
(function(){'use strict';const EDU=window.EDU=window.EDU||{};EDU.englishMasterySource=EDU.englishMasterySource||{};Object.assign(EDU.englishMasterySource,{
  "A2": [
    [
      "Present Perfect: опыт",
      "have/has + past participle",
      "Описываем опыт без конкретного законченного времени. Ever — когда-либо, never — никогда. С yesterday нужен Past Simple.",
      "I have went → I have gone.",
      "abroad — за границей;experience — опыт;ride — ездить верхом",
      "I have never ___ abroad.~been~went~be§___ you ever tried sushi?~Have~Did~Has§She has ___ three countries.~visited~visit~visiting§He has never ___ a horse.~ridden~rode~ride§They ___ seen this film before.~have~has~did",
      "Maya has visited Italy and Spain. She has never been to Japan.",
      "Which country hasn't Maya visited?",
      "Japan~Spain~Italy",
      "Расскажи о трёх приобретённых впечатлениях и двух вещах, которые ещё не пробовал."
    ],
    [
      "Present Perfect: already, just, yet",
      "have/has + participle",
      "Already — уже, just — только что, yet обычно в конце вопросов и отрицаний. Используй третью форму глагола.",
      "I have just send it → I have just sent it.",
      "send — отправлять;reply — отвечать;pack — собирать вещи",
      "I have just ___ the email.~sent~send~sending§She hasn't replied ___.~yet~already~ago§Have you finished ___?~yet~never~ago§He has already ___ the tickets.~bought~buy~buying§They have just ___ home.~arrived~arrive~arriving",
      "Emma has already packed her bag, but she hasn't printed her ticket yet.",
      "What must Emma still do?",
      "Print her ticket~Pack her bag~Buy a bag",
      "Напиши другу сообщение о подготовке к поездке."
    ],
    [
      "Past Continuous",
      "was/were + verb-ing",
      "Действие в процессе в определённый момент прошлого. Past Simple может обозначать короткое событие, которое его прервало.",
      "I was cook → I was cooking.",
      "while — пока;interrupt — прерывать;arrive — прибывать",
      "I ___ dinner when you called.~was cooking~were cooking~am cooking§While they ___, the rain started.~were walking~was walking~walked now§At eight yesterday, she ___.~was working~is working~were working§What ___ you doing then?~were~was~did§He wasn't ___ attention.~paying~pay~paid",
      "Leo was driving home when his phone rang. He stopped the car before answering.",
      "What was Leo doing when the phone rang?",
      "Driving~Answering~Waiting at home",
      "Расскажи о событии: что происходило в тот момент и что случилось."
    ],
    [
      "Сравнения",
      "comparative + than / the superlative",
      "Сравниваем два объекта с than, выделяем один из группы с the. Good → better → best, bad → worse → worst.",
      "more cheaper → cheaper.",
      "comfortable — удобный;crowded — переполненный;journey — поездка",
      "The train is ___ than the bus.~faster~fastest~more fast§This is ___ hotel in town.~the cheapest~cheaper~most cheap§Today is ___ than yesterday.~worse~worst~badder§This seat is ___ comfortable than that one.~more~most~muchest§Which route is ___?~the safest~safest than~more safe than",
      "The bus costs £5 and takes an hour. The train costs £12 and takes twenty minutes. Anna is late, so she chooses the train.",
      "Why does Anna choose the train?",
      "It is faster~It is cheaper~It is more crowded",
      "Сравни три способа добраться до работы."
    ],
    [
      "Обязанность и запрет",
      "must / have to / don't have to / mustn't",
      "Mustn't — запрет, don't have to — отсутствие необходимости. Have to меняется по лицам и временам.",
      "You mustn't come (если это необязательно) → You don't have to come.",
      "required — обязательный;permission — разрешение;rule — правило",
      "You ___ wear a helmet here; it is required.~must~mustn't~don't have to§You ___ smoke in the library.~mustn't~don't have to~should to§She ___ work on Saturdays; it's her job.~has to~have to~must to§You ___ bring food; lunch is provided.~don't have to~mustn't~haven't to§Did you ___ pay yesterday?~have to~must~had to",
      "Visitors must show a ticket. They don't have to print it. They mustn't bring large bags inside.",
      "Which action is forbidden?",
      "Bringing large bags~Showing a ticket~Using a digital ticket",
      "Составь правила для музея."
    ],
    [
      "First Conditional",
      "if + Present Simple, will + base verb",
      "Реальное возможное условие в будущем. В обычной части if используется Present Simple.",
      "If it will rain → If it rains.",
      "unless — если не;delay — задержка;weather — погода",
      "If it ___, we'll stay home.~rains~will rain~rained§If you hurry, you ___ the bus.~will catch~caught~would caught§We will call you if we ___ late.~are~will be~were§If she studies, she ___ pass.~will~would~has§Unless you ___, we'll miss the train.~leave now~will leave now~left now",
      "Leo will go cycling if the weather is fine. If it rains, he will visit a museum instead.",
      "What will Leo do if it rains?",
      "Visit a museum~Go cycling~Stay at work",
      "Составь три плана с условиями и последствиями."
    ],
    [
      "Gerund и infinitive",
      "enjoy/avoid + -ing; decide/want + to",
      "После enjoy и avoid ставится -ing, после decide, want, hope — инфинитив с to.",
      "She decided going → She decided to go.",
      "avoid — избегать;decide — решать;hope — надеяться",
      "I enjoy ___ books.~reading~to read~read§We decided ___ early.~to leave~leaving~leave§She avoids ___ late.~arriving~to arrive~arrive§They hope ___ you soon.~to see~seeing~see§He wants ___ a new language.~to learn~learning~learn",
      "Emma enjoys cooking but avoids washing dishes. She has decided to take a weekend cooking class.",
      "What has Emma decided to do?",
      "Take a cooking class~Stop cooking~Buy a dishwasher",
      "Расскажи о предпочтениях и планах с пятью глаголами."
    ],
    [
      "Относительные предложения",
      "who / which / that / where",
      "Who — о людях, which — о предметах, where — о месте. That может заменять who/which в определительном придаточном.",
      "A person which works here → a person who works here.",
      "relative — относительный;repair — чинить;shop — магазин",
      "A doctor is someone ___ helps sick people.~who~which~where§This is the café ___ we met.~where~who~whose§I bought a phone ___ has a good camera.~which~where~who§The man ___ lives next door is friendly.~who~which~where§This is the shop ___ sells books.~that~who~where",
      "The shop that sells second-hand books is beside the café where we meet. A woman who used to teach English runs the shop.",
      "Who runs the shop?",
      "A former teacher~The café owner~A student",
      "Опиши три места или предмета так, чтобы собеседник мог их угадать."
    ],
    [
      "Вежливые просьбы",
      "Could you…? / Would you mind + -ing?",
      "Could you — вежливая просьба, would you mind + -ing — более мягкий вариант. No, not at all — согласие помочь.",
      "Would you mind to open → Would you mind opening?",
      "mind — возражать;borrow — брать взаймы;lend — давать взаймы",
      "Could you ___ me your pen?~lend~to lend~lending§Would you mind ___ the window?~opening~to open~open§___ I borrow your charger?~Could~Would to~Do could§Shall we ___ a taxi?~take~to take~taking§Would you like ___ for a walk?~to go~going~go",
      "A: Would you mind turning the music down? B: Not at all. Sorry, I didn't realise it was loud.",
      "How does B respond?",
      "Agrees to lower the volume~Refuses to help~Asks for louder music",
      "Напиши диалог в отеле с тремя вежливыми просьбами."
    ],
    [
      "Пассивный залог",
      "be + past participle",
      "Внимание на действии и объекте, а не исполнителе. Время определяется формой be.",
      "The room cleaned every day → The room is cleaned every day.",
      "deliver — доставлять;produce — производить;build — строить",
      "The rooms ___ cleaned every day.~are~is~do§This bridge was ___ in 1990.~built~build~building§English is ___ in many countries.~spoken~spoke~speak§The letters ___ delivered yesterday.~were~are~did§The cake is ___ with fresh fruit.~made~make~making",
      "The museum was built in 1890. Its rooms are cleaned every morning.",
      "When was the museum built?",
      "In 1890~Every morning~Last year",
      "Опиши процесс производства или обслуживания с пассивом."
    ]
  ],
  "B1": [
    [
      "Past Perfect",
      "had + past participle",
      "Действие до другого момента в прошлом. Когда порядок очевиден, Past Simple тоже бывает возможен.",
      "He had went → He had gone.",
      "by the time — к тому времени;realise — осознавать;leave — уходить",
      "By the time I arrived, the train had ___.~left~leave~leaving§She realised she had ___ her keys.~lost~lose~losing§They ___ already eaten when we called.~had~have~were§After he had ___ the report, he went home.~finished~finish~finishing§I had never ___ snow before that trip.~seen~saw~see",
      "When Mia reached the station, the last train had left. She had forgotten to check the timetable, so she booked a hotel.",
      "Why did Mia book a hotel?",
      "She missed the last train~She wanted a holiday~The station was closed",
      "Расскажи историю с двумя событиями, произошедшими до другого события."
    ],
    [
      "Present Perfect Continuous",
      "have/has been + -ing",
      "Длительная или продолжающаяся деятельность. Since — точка начала, for — период. Глаголы состояния обычно в Simple.",
      "I've been knowing her → I've known her.",
      "since — с момента;for — в течение;recently — недавно",
      "I have been ___ for two hours.~waiting~waited~wait§She has been working here ___ March.~since~for~during§They have been studying ___ three months.~for~since~from§How long ___ you been learning English?~have~did~are§It has been ___ all morning.~raining~rained~rain",
      "Sam has been repairing his bike since breakfast. He has fixed the brakes but hasn't finished the wheels yet.",
      "What remains unfinished?",
      "The wheels~The brakes~Breakfast",
      "Опиши длительную деятельность и её текущий результат."
    ],
    [
      "Second Conditional",
      "if + Past Simple, would + verb",
      "Воображаемая ситуация в настоящем или будущем. В части if обычно не употребляется would.",
      "If I would have time → If I had time.",
      "hypothetical — воображаемый;afford — позволить себе;opportunity — возможность",
      "If I ___ more time, I'd travel.~had~have~would have§If I were you, I ___ apologise.~would~will~am§She would move if she ___ afford it.~could~can~will§If we lived closer, we ___ more often.~would meet~will meet~meet yesterday§What would you do if you ___ your phone?~lost~lose~would lose",
      "Nina would move abroad if she received a good job offer. At the moment, she has no offer.",
      "Is the move definite?",
      "No, it's hypothetical~Yes, she has tickets~Yes, she has an offer",
      "Опиши воображаемую ситуацию и пять решений."
    ],
    [
      "Third Conditional",
      "if + had + participle, would have + participle",
      "Воображаемое изменение прошлого и альтернативный результат.",
      "If I would have known → If I had known.",
      "regret — сожалеть;miss — пропустить;prevent — предотвращать",
      "If I had known, I ___ helped.~would have~will have~would to§If we had left earlier, we wouldn't have ___ the train.~missed~miss~missing§She ___ have called if she'd had your number.~would~will~was§If he had studied, he would have ___.~passed~pass~passing§They would have arrived if the taxi had ___.~come~came~coming",
      "Tom forgot to set his alarm and missed his interview. If he had checked it, he would have arrived on time.",
      "Why did Tom miss the interview?",
      "He overslept~It was cancelled~The taxi was early",
      "Расскажи о неудачной ситуации и альтернативных результатах."
    ],
    [
      "Reported Speech",
      "said (that) / told + person + clause",
      "При пересказе после прошедшего said времена часто сдвигаются. Told требует адресата. Сдвиг может не требоваться для актуального факта.",
      "She told that… → She said that… / She told me that…",
      "report — сообщать;mention — упоминать;promise — обещать",
      "He told ___ he was tired.~me~that me~to me§She said she ___ busy the previous day.~had been~is yesterday~has been yesterday§They said they ___ come the next day.~would~will yesterday~are§Tom told us he ___ lost his wallet.~had~has yesterday~was§She said that she ___ at home at that moment.~was~were~be",
      "At noon, Lily said she would call later. At six, she told Max that she had lost her phone.",
      "Why hadn't Lily called?",
      "She had lost her phone~She was angry~She had already called",
      "Перескажи пять реплик собеседника."
    ],
    [
      "Косвенные вопросы",
      "question word + subject + verb",
      "Внутри косвенного вопроса порядок слов как в утверждении. Для общих вопросов — if/whether.",
      "Do you know where is it? → Do you know where it is?",
      "whether — ли;information — информация;direction — направление",
      "Could you tell me where the station ___?~is~does~be§Do you know ___ she lives?~where~where does~where is§I wonder ___ he is coming.~whether~does~is§Could you tell me what time the shop ___?~opens~does open~open§Do you know ___ the meeting starts?~when~when does~when is",
      "A visitor asks where the library is. The receptionist explains that it is on the second floor.",
      "Where is the library?",
      "Second floor~Ground floor~Outside",
      "Составь пять вежливых косвенных вопросов для поездки."
    ],
    [
      "Модальные выводы",
      "must/might/can't + base verb",
      "Must — сильный положительный вывод, can't — сильный отрицательный, might/could — возможность.",
      "He must to be tired → He must be tired.",
      "evidence — свидетельство;likely — вероятный;assume — предполагать",
      "Her coat is wet. It ___ be raining.~might~mustn't~has to rain§He just called from Berlin. He ___ be in London now.~can't~must~has to§She worked all night. She ___ be tired.~must~mustn't~can't§I'm not sure, but this ___ be the right address.~could~must to~can't to§They ___ be at work; I don't know.~might~must to~are to be",
      "The office is dark, but a computer is running. Max thinks someone might be inside, although he is not certain.",
      "How certain is Max?",
      "He thinks it is possible~He knows someone is inside~He knows nobody is inside",
      "Сделай выводы по трём ситуациям с разной степенью уверенности."
    ],
    [
      "Used to / be used to",
      "used to + verb; be/get used to + -ing",
      "Used to — прошлая привычка, которой теперь нет. Be used to — быть привыкшим, get used to — привыкать.",
      "I'm used to wake up early → I'm used to waking up early.",
      "habit — привычка;adjust — приспосабливаться;routine — распорядок",
      "I used to ___ coffee every morning.~drink~drinking~drank§I'm used to ___ early now.~getting up~get up~got up§She is getting used to ___ alone.~living~live~lived§Did you use to ___ here?~work~working~worked§He wasn't used to ___ in winter.~driving~drive~drove",
      "Maya used to live in a village. She has moved to the city and is getting used to the noise.",
      "What is changing?",
      "She is adapting to city life~She is returning to her village~She is learning to drive",
      "Расскажи о старой привычке, новой привычке и адаптации."
    ],
    [
      "Причина и контраст",
      "because / because of; although / despite",
      "Because/although вводят предложение. Because of/despite — существительное или -ing. Despite не требует of.",
      "Despite of the rain → Despite the rain.",
      "although — хотя;despite — несмотря на;therefore — поэтому",
      "We stayed home ___ the heavy rain.~because of~because~although§___ it was cold, we went out.~Although~Despite~Because of§She passed ___ being tired.~despite~although~despite of§The road was closed, ___ we took another route.~so~although~because§He left early ___ he was ill.~because~because of~despite",
      "Although the weather was terrible, the concert continued. Some people left because of the rain, but most stayed until the end.",
      "What happened despite the rain?",
      "The concert continued~It was cancelled~Everyone left",
      "Напиши абзац с причиной, противопоставлением и результатом."
    ],
    [
      "Пассив: разные времена",
      "be в нужном времени + participle",
      "Perfect Passive: has/have been done. Future Passive: will be done. Continuous Passive: is/are being done.",
      "The report has been wrote → The report has been written.",
      "approve — утверждать;publish — публиковать;repair — ремонтировать",
      "The report has been ___.~written~wrote~writing§The road is ___ repaired now.~being~been~be§The results will be ___ tomorrow.~published~publish~publishing§The packages have been ___.~delivered~deliver~delivering§The room was being ___ when we arrived.~cleaned~cleaning~clean",
      "The old bridge is being repaired. The work has been delayed twice, but the new opening date will be announced tomorrow.",
      "What will happen tomorrow?",
      "The date will be announced~The bridge will definitely open~The repair will start",
      "Напиши короткую новость с тремя формами пассива."
    ]
  ],
  "B2": [
    [
      "Mixed Conditionals",
      "if + had + participle, would + verb; if + Past Simple, would have + participle",
      "Прошлая причина с настоящим результатом либо нынешняя характеристика с прошлым следствием.",
      "If I had studied, I would be qualified now.",
      "consequence — последствие;qualification — квалификация;regret — сожаление",
      "If I'd accepted the job, I ___ in Rome now.~would live~would have lived yesterday~will live§If she were more organised, she ___ the deadline yesterday.~wouldn't have missed~wouldn't miss yesterday~won't miss§If we had saved more, we ___ a house now.~could buy~could have bought yesterday~can buy yesterday§If he spoke French, he ___ the interview last week.~would have passed~will pass~would pass last week§If I hadn't moved, I ___ here today.~wouldn't be~won't be~wouldn't have been yesterday",
      "Sam turned down an overseas job five years ago. He thinks he would have a different career now.",
      "What is the present consequence?",
      "His current career~The original offer~The date of the decision",
      "Проанализируй одно прошлое решение и его нынешние последствия."
    ],
    [
      "Модальные выводы о прошлом",
      "must/might/can't have + participle",
      "Must have — сильный вывод, might have — возможность, can't have — практически исключённое событие. Should have — сожаление или совет о прошлом.",
      "He must have went → He must have gone.",
      "deduction — вывод;overlook — упускать;certainty — уверенность",
      "Someone might have ___ the door open.~left~leave~leaving§She can't have ___ the meeting in Paris.~attended~attend~attending§He must have ___ hard.~studied~study~studying§We should have ___ earlier.~booked~book~booking§They may have ___ the message.~missed~miss~missing",
      "A package disappeared from reception. The delivery record proves it arrived, but nobody knows who took it.",
      "What is certain?",
      "The package arrived~A visitor stole it~The receptionist took it",
      "Предложи объяснения неизвестному событию с разной степенью уверенности."
    ],
    [
      "Future Perfect / Continuous",
      "will have + participle; will be + -ing",
      "Future Perfect — завершение к сроку, Future Continuous — процесс в момент будущего.",
      "By Friday I'll have finished; at noon I'll be working.",
      "deadline — крайний срок;completion — завершение;ongoing — продолжающийся",
      "By Friday, we'll have ___ the work.~finished~finish~finishing§At noon tomorrow, I'll be ___ to Berlin.~flying~flown~fly§By next year, she will have ___ her degree.~completed~complete~completing§This time next week, we will be ___ on the beach.~relaxing~relaxed~relax§By the time you arrive, they'll have ___.~left~leave~leaving",
      "The team will be testing the app tomorrow morning. By Friday, they expect to have fixed the major bugs.",
      "What should be finished by Friday?",
      "Fixing major bugs~Starting tests~Creating a company",
      "Составь план проекта с процессами и сроками."
    ],
    [
      "Causative",
      "have/get + object + participle",
      "Организовать выполнение действия другим человеком: have the car repaired. Также пережитое событие: have a wallet stolen.",
      "I had my phone repair → I had my phone repaired.",
      "service — услуга;arrange — организовать;maintenance — обслуживание",
      "I had my hair ___ yesterday.~cut~cutting~to cut§She is getting her car ___ tomorrow.~serviced~service~servicing§We need to have the roof ___.~repaired~repair~repairing§He had his wallet ___ on the train.~stolen~stole~steal§They got the documents ___ last week.~translated~translate~translating",
      "Maya hired a decorator and had the walls painted before moving in.",
      "Who painted the walls?",
      "A decorator~Maya~The previous tenant",
      "Опиши пять услуг, которые ты заказал бы при переезде."
    ],
    [
      "Participle clauses",
      "-ing / past participle / having + participle",
      "Оборот сжимает информацию при совпадении логического субъекта. -ing обычно активное значение, participle — пассивное, having done — предшествующее действие.",
      "Walking home, the rain started → Walking home, I felt the rain.",
      "precede — предшествовать;compress — сокращать;subject — подлежащее",
      "___ the report, she sent it to her manager.~Having checked~Had checked~Having check§___ in 1920, the building is now a museum.~Built~Building~Having build§___ the noise, he closed the window.~Hearing~Heard by~Having hear§Not ___ the answer, I asked for help.~knowing~known~know§___ by the news, they called their family.~Shocked~Shocking by~Shock",
      "Having reviewed the figures, the manager postponed the launch. Concerned about the budget, she requested a revised plan.",
      "Why was the launch postponed?",
      "Budget concerns~Figures were never reviewed~The manager resigned",
      "Перепиши три пары предложений с причастными оборотами."
    ],
    [
      "Non-defining relative clauses",
      "noun, who/which/whose…, + clause",
      "Добавочная информация выделяется запятыми и не допускает that. Whose — принадлежность. Which может относиться ко всему высказыванию.",
      "My sister, that lives in Leeds → My sister, who lives in Leeds.",
      "additional — дополнительный;refer — относиться;clause — придаточное",
      "My sister, ___ lives in Leeds, is a nurse.~who~that~where§The laptop, ___ I bought last year, is broken.~which~that~who§His boss, ___ name I forgot, called today.~whose~which~where§The flight was cancelled, ___ caused problems.~which~that~who§Paris, ___ we stayed for a week, was lovely.~where~that~who",
      "The library, which reopened last month, has extended its opening hours.",
      "What extra fact is given about the library?",
      "It reopened last month~Demand is low~It is closed",
      "Опиши события с добавочной информацией."
    ],
    [
      "Инверсия",
      "negative expression + auxiliary + subject",
      "В формальном стиле начальный отрицательный или ограничительный элемент вызывает инверсию. При отсутствии вспомогательного используется do/does/did.",
      "Never I have seen → Never have I seen.",
      "rarely — редко;circumstances — обстоятельства;emphasis — акцент",
      "Never ___ I seen such a result.~have~had have~I have§Rarely ___ she arrive late.~does~she does~is does§Not until midnight ___ we hear the news.~did~we did~were did§Under no circumstances ___ you share the password.~should~you should~do should§Only then ___ he understand the problem.~did~he did~has did",
      "Under no circumstances were visitors allowed to enter the laboratory without supervision.",
      "What was prohibited?",
      "Entering without supervision~Entering with a supervisor~Reading the rules",
      "Перепиши пять правил или наблюдений с инверсией."
    ],
    [
      "Wish и if only",
      "wish + Past Simple / Past Perfect / would",
      "Желание изменить настоящее — Past Simple; сожаление о прошлом — Past Perfect; wish + would — желание изменения поведения или ситуации.",
      "I wish I had went → I wish I had gone.",
      "regret — сожаление;frustration — раздражение;circumstance — обстоятельство",
      "I wish I ___ more free time.~had~have~will have§If only we had ___ earlier.~left~leave~leaving§I wish it ___ stop raining.~would~will~can to§She wishes she ___ speak German.~could~can~will§He wishes he hadn't ___ the offer.~refused~refuse~refusing",
      "Mia wishes she had accepted the scholarship. She cannot change her decision now, but hopes to apply again.",
      "What is Mia regretting?",
      "A past decision~The next application~Her current scholarship",
      "Опиши два желания о настоящем и два сожаления о прошлом."
    ],
    [
      "Collocations",
      "make / do / take / get",
      "Устойчивые сочетания выбираются по узусу, а не прямому переводу: make a decision, do research, take responsibility.",
      "do a decision → make a decision.",
      "decision — решение;responsibility — ответственность;progress — прогресс",
      "We need to ___ a decision.~make~do~take§She is ___ research on education.~doing~making~taking§He refused to ___ responsibility.~take~make~do§Could you ___ me a favour?~do~make~take§The team has ___ significant progress.~made~done~taken",
      "The researchers made progress. Their manager took responsibility for the final decision.",
      "Who took responsibility?",
      "The manager~The researchers as a group~The participants",
      "Напиши деловой отчёт с пятью устойчивыми сочетаниями."
    ],
    [
      "Аргументация и осторожные выводы",
      "although / whereas / nevertheless / suggest",
      "Although вводит уступку внутри предложения, nevertheless связывает предложения. Suggest, may и tend to смягчают вывод при ограниченных данных.",
      "The small survey proves X → The small survey suggests X.",
      "trade-off — компромисс;drawback — недостаток;tentative — предварительный",
      "___ the plan was costly, it succeeded.~Although~Despite of~Nevertheless of§The old model is cheap, ___ the new one is more reliable.~whereas~despite~nevertheless of§The evidence was limited. ___, the team continued.~Nevertheless~Although of~Whereas of§The findings ___ that the policy may help.~suggest~proves~guarantees§People tend ___ remember recent events.~to~for~that to",
      "A small survey suggests flexible hours may improve satisfaction. The sample is too small to establish causation.",
      "What limitation is acknowledged?",
      "The sample is too small for causal conclusions~The survey proves causation~There were no participants",
      "Напиши аргументированный абзац с уступкой, контраргументом и осторожным выводом."
    ]
  ]
});})();
/* Original EDU Academy advanced English syllabus: C1–C2. */
(function(){'use strict';const EDU=window.EDU=window.EDU||{};EDU.englishMasterySource=EDU.englishMasterySource||{};Object.assign(EDU.englishMasterySource,{
  "C1": [
    [
      "Cleft sentences: фокус высказывания",
      "It is/was X that…; What… is…",
      "Расщеплённое предложение выделяет конкретную часть сообщения. It was Maya who called подчёркивает исполнителя; What we need is time выделяет необходимое.",
      "What we need are to wait → What we need is to wait.",
      "emphasis — акцент;clarify — уточнять;priority — приоритет",
      "It was the delay ___ caused the problem.~that~what~where§___ I find surprising is the lack of evidence.~What~That what~Which of§It was not until Friday ___ we heard the news.~that~when that~what§What the team needs ___ a clear deadline.~is~are to~be§It was Maya ___ took the final decision.~who~which~what",
      "The issue was not that the proposal lacked ambition. What concerned the panel was the absence of a credible funding plan.",
      "What is being emphasised?",
      "The absence of credible funding~The lack of ambition~The panel's existence",
      "Переформулируй пять утверждений, меняя фокус на причину, исполнителя и время."
    ],
    [
      "Номинализация",
      "verb/adjective → noun phrase",
      "Номинализация позволяет сделать аналитический текст компактнее: prices increased → an increase in prices. Не перегружай текст существительными, если важен исполнитель.",
      "The improve of services → The improvement of services.",
      "allocation — распределение;implementation — внедрение;decline — снижение",
      "The ___ of the new system took six months.~implementation~implement~implementing of§A sharp ___ in demand affected sales.~decline~declining of~declined§The ___ of resources requires planning.~allocation~allocate~allocated§Their ___ to cooperate delayed the project.~reluctance~reluctant~reluctantly§The ___ of the findings remains uncertain.~interpretation~interpret~interpreted",
      "The expansion of the network reduced travel times. However, the allocation of maintenance funds remained uneven.",
      "Which process was still uneven?",
      "Allocation of funds~Expansion of the network~Reduction in travel times",
      "Перепиши абзац отчёта, используя номинализацию там, где она повышает ясность."
    ],
    [
      "Subjunctive и рекомендации",
      "recommend/insist/essential + that + base verb",
      "В формальном американском и международном английском mandative subjunctive использует начальную форму даже с he/she. В британском возможен should + verb. Отличай insist о требовании от insist о факте.",
      "They demanded that he apologises (mandative) → They demanded that he apologise.",
      "requirement — требование;mandatory — обязательный;compliance — соответствие",
      "The board recommends that she ___ appointed.~be~is being~was to§It is essential that every applicant ___ the form.~complete~completes yesterday~completed yesterday§They demanded that the payment ___ made immediately.~be~was~being§The committee proposed that the rule ___ revised.~be~has been~revises§We suggest that he ___ the evidence first.~review~reviewing~reviewed yesterday",
      "The panel recommended that the draft be revised before publication. This was a requirement, not a prediction that revision had already occurred.",
      "What is the panel expressing?",
      "A recommendation for future action~A report of completed revision~A prediction of failure",
      "Напиши пять рекомендаций комиссии, используя формальный mandative subjunctive."
    ],
    [
      "Уступка и сложные связки",
      "albeit / notwithstanding / even if / provided that",
      "Albeit вводит сокращённую уступку, notwithstanding означает несмотря на, provided that — строгое условие. Even if не утверждает, что условие действительно выполнено.",
      "Provided that the data are verified, we can proceed.",
      "constraint — ограничение;provision — условие;feasible — осуществимый",
      "The proposal is feasible, ___ expensive.~albeit~although of~despite of§We can proceed ___ the data are verified.~provided that~notwithstanding of~despite that§___ these concerns, the decision stands.~Notwithstanding~Although of~Provided that of§Even ___ costs rise, the service will continue.~if~despite~provided of§The plan was approved, ___ with reservations.~albeit~even despite of~although of",
      "The scheme is promising, albeit costly. It will proceed provided that independent reviewers confirm its safety; notwithstanding public pressure, the review cannot be skipped.",
      "Is implementation unconditional?",
      "No, safety must be confirmed~Yes, costs are irrelevant~Yes, pressure overrides review",
      "Напиши формальный абзац с уступкой, ограничением и условием."
    ],
    [
      "Hedging и степень достоверности",
      "appears to / is consistent with / cannot rule out",
      "Различай наблюдение и причинный вывод. Consistent with не доказывает гипотезу, cannot rule out оставляет альтернативу открытой. Формулируй уверенность соразмерно данным.",
      "The correlation establishes causation → The correlation is consistent with the hypothesis.",
      "plausible — правдоподобный;causal — причинный;preliminary — предварительный",
      "The observations are consistent ___ the hypothesis.~with~to~for§We cannot rule ___ an alternative explanation.~out~off~away§The findings appear ___ support the claim.~to~for~that to§The evidence is ___ conclusive.~far from~far to~far away of§It would be premature ___ draw a firm conclusion.~to~for~that to",
      "The pilot showed improved retention, but participants selected themselves. The authors therefore cannot rule out selection bias and recommend a controlled follow-up.",
      "Which conclusion is warranted?",
      "The pilot suggests improvement but not causation~The intervention certainly caused improvement~Selection bias has been disproved",
      "Напиши осторожную интерпретацию результатов исследования с двумя альтернативными объяснениями."
    ],
    [
      "Reporting verbs: точность намерения",
      "deny/admit + -ing; claim + to; accuse + of; warn + against",
      "Глаголы пересказа передают позицию и намерение. Deny отрицает обвинение, admit признаёт факт, claim заявляет без подтверждения, accuse of указывает на обвинение.",
      "He denied to take it → He denied taking it.",
      "allege — утверждать без доказательств;acknowledge — признавать;misconduct — проступок",
      "She denied ___ the documents.~altering~to alter~alter§He claimed ___ witnessed the event.~to have~having to~that to§They accused him ___ misleading investors.~of~for to~with§The manager warned us ___ sharing the file.~against~to against~from to§She admitted ___ a mistake.~making~to make~make",
      "The employee acknowledged sending the email but denied disclosing confidential data. The company alleged misconduct; no finding has yet been made.",
      "What has actually been admitted?",
      "Sending the email~Disclosing confidential data~All alleged misconduct",
      "Перескажи пять заявлений участников конфликта, точно сохраняя их намерения."
    ],
    [
      "Ellipsis и substitution",
      "do so / so do I / neither do I / one(s)",
      "Опускай повторяемые элементы, когда смысл однозначен. Do so заменяет действие; one/ones — исчисляемый предмет; so/neither + auxiliary + subject выражают согласие.",
      "I like it. So I do (для согласия с другим человеком) → So do I.",
      "substitute — заменять;redundant — избыточный;referent — референт",
      "Mia has finished the report and Ben has ___ too.~done so~done it so~made so§I don't agree, and neither ___ my colleague.~does~is~has§The blue notebooks are cheaper than the red ___.~ones~one~those ones of§She can speak French, and so ___ he.~can~does~is§If you need to cancel, please do ___ by Friday.~so~it so~that so",
      "Some departments have adopted the policy; others have promised to do so next year. The latter have not yet implemented it.",
      "What does do so refer to?",
      "Adopting the policy~Promising next year~Closing departments",
      "Сократи повторения в пяти предложениях, сохранив однозначность отсылок."
    ],
    [
      "Formal register: запрос и отказ",
      "I would appreciate… / regret to inform… / subject to…",
      "Профессиональный регистр сочетает вежливость с ясностью. Regret to inform — сообщение неприятной новости; subject to — при условии. Не прячь отказ за бессмысленными эвфемизмами.",
      "I look forward to hear → I look forward to hearing.",
      "clarification — уточнение;availability — наличие;exception — исключение",
      "I would appreciate ___ if you could reply today.~it~that it~of it§We regret ___ inform you that the deadline has passed.~to~for~that to§The offer is subject ___ availability.~to~for~with§I look forward to ___ from you.~hearing~hear~heard§Could you clarify ___ the fee includes?~what~what does~which does",
      "A supplier cannot meet the requested delivery date. A professional response acknowledges the inconvenience, gives a realistic alternative and avoids promising what cannot be delivered.",
      "Which response best preserves trust?",
      "Acknowledge the problem and offer a realistic date~Promise any date without checking~Ignore the inconvenience",
      "Напиши формальное письмо с ясным отказом и конструктивной альтернативой."
    ],
    [
      "Лексическая точность: dependent prepositions",
      "account for / attribute to / rely on / susceptible to",
      "Предлог часто задаётся конкретным словом. Account for — объяснять или составлять долю, attribute X to Y — приписывать X причине Y, susceptible to — подверженный.",
      "depend of → depend on.",
      "account for — объяснять;attribute — приписывать;reliance — зависимость",
      "The increase can be attributed ___ higher demand.~to~with~for§Small firms account ___ half of the total.~for~to~with§The system relies ___ accurate input.~on~of~to§The material is susceptible ___ moisture.~to~for~with§We need to distinguish evidence ___ speculation.~from~of~with",
      "Analysts attributed the rise to seasonal demand, which accounted for most of the additional sales. They cautioned against assuming the pattern would continue.",
      "What was considered the main explanation?",
      "Seasonal demand~A permanent increase in productivity~Speculation alone",
      "Напиши аналитический абзац с пятью точными сочетаниями."
    ],
    [
      "Синтез аргументов",
      "while / by contrast / taken together / in light of",
      "Синтез сопоставляет источники по общему вопросу, а не пересказывает их по очереди. Указывай различия, ограничения и обоснованный общий вывод.",
      "Both sources prove different things → The sources offer complementary but limited evidence.",
      "complementary — взаимодополняющий;limitation — ограничение;implication — следствие",
      "Taken ___, the findings support further investigation.~together~along of~apart from of§In light ___ the new evidence, we revised the estimate.~of~for~with§___ the first study focused on costs, the second examined access.~While~Despite of~Nevertheless of§The results should be interpreted ___ caution.~with~for~at§The two accounts differ ___ their assumptions.~in~of~to",
      "One report found lower operating costs after automation. Another documented higher training expenses during transition. Neither examined long-term customer satisfaction.",
      "What synthesis is warranted?",
      "Costs changed in different ways; customer impact remains unknown~Automation certainly improves satisfaction~The two reports contradict every claim",
      "Напиши синтез двух источников, отделив общий вывод от нерешённых вопросов."
    ]
  ],
  "C2": [
    [
      "Риторика: параллелизм и антитеза",
      "parallel grammatical forms / balanced contrast",
      "Параллелизм создаёт структурный ритм, антитеза — контраст смыслов. Сопоставляй грамматически равные элементы; риторический эффект не должен подменять доказательство.",
      "The aim is to inform, persuading and entertainment → to inform, to persuade and to entertain.",
      "antithesis — антитеза;parallelism — параллелизм;cadence — ритм",
      "The policy aims to inform, to persuade and to ___.~educate~education~educating of§Not because it is easy, ___ because it is necessary.~but~and of~despite of§The sentence contrasts short-term gain with long-term ___.~loss~lose~losing of§Repetition at the start of successive clauses is called ___.~anaphora~metonymy~euphemism§The phrase 'less noise, more substance' uses ___.~antithesis~onomatopoeia~literal definition",
      "The campaign declares: 'We need less spectacle and more scrutiny; fewer slogans and better evidence.' Its symmetry makes the contrast memorable without establishing that the proposed reforms will work.",
      "What is the passage's main rhetorical technique?",
      "Balanced contrast~Statistical proof~Chronological narration",
      "Составь короткую убедительную речь с параллелизмом и антитезой, не подменяя аргументы эффектными фразами."
    ],
    [
      "Прагматика: импликатура и ирония",
      "literal meaning versus context-dependent implication",
      "Смысл реплики может отличаться от буквального. 'Some' может намекать на 'not all', но это не логическое следствие. Иронию определяют контекст, интонация и общие знания.",
      "Some students passed не доказывает, что не все сдали.",
      "implicature — импликатура;literal — буквальный;understatement — преуменьшение",
      "An implication inferred from context rather than explicitly stated is an ___.~implicature~entailment~inflection§'Some of the guests arrived' does not logically entail that ___ arrived.~not all~some~at least one§Calling a disastrous trip 'rather eventful' may be an ___.~understatement~exact measurement~apostrophe§In 'Could you close the door?', the usual function is a ___.~request~test of physical strength~historical claim§The remark 'Brilliant timing!' after a long delay may be ___.~ironic~a literal compliment necessarily~a numerical comparison",
      "A colleague arrives forty minutes late and says, 'Well, at least I'm here.' The host answers, 'A triumph of punctuality.' The surrounding facts strongly support a critical, rather than congratulatory, reading.",
      "What does the host most likely imply?",
      "The colleague was not punctual~The colleague was unusually early~Punctuality is irrelevant",
      "Проанализируй три неоднозначные реплики, объясни буквальный смысл и вероятную импликатуру."
    ],
    [
      "Семантическая точность: близкие слова",
      "denotation / connotation / context",
      "Близкие слова могут различаться оценкой и оттенком. Economical — экономный, economic — экономический; credible — заслуживающий доверия, credulous — легковерный; disinterested — беспристрастный.",
      "A credulous witness is not necessarily a credible witness.",
      "connotation — коннотация;credible — достоверный;disinterested — беспристрастный",
      "The report analyses the ___ impact of the reform.~economic~economical~economised§The new engine is more ___ to run.~economical~economic in theory~economics§A judge must be ___.~impartial~indifferent to evidence~credulous§The witness gave a ___ account supported by records.~credible~credulous~creditable of§Someone too ready to believe unsupported claims is ___.~credulous~credible~credibly",
      "The article calls the reviewer disinterested, then clarifies that she examined every submission carefully and had no personal stake in the outcome.",
      "What does disinterested mean here?",
      "Impartial~Bored~Uninformed",
      "Перепиши пять предложений, заменяя приблизительные слова точными и объясняя изменение оттенка."
    ],
    [
      "Epistemic stance: доказательность",
      "corroborate / substantiate / entail / refute / be compatible with",
      "Corroborate — независимо подкреплять, substantiate — обосновывать, entail — логически влечь, refute — опровергать, be compatible with — не противоречить. Не смешивай силу утверждений.",
      "Evidence compatible with a theory does not necessarily establish it.",
      "corroboration — подтверждение;entailment — логическое следствие;refutation — опровержение",
      "Independent records ___ the witness's account.~corroborate~contradict of~entail to§A claim requires evidence to ___ it.~substantiate~speculate~assume of§The premises do not logically ___ the conclusion.~entail~enquire~emphasise to§The new data are compatible ___ both explanations.~with~to~for§A decisive counterexample may ___ a universal claim.~refute~corroborate~summarise",
      "Two models predict the same observed outcome. A new measurement matches both. The research team argues that the observation is informative but cannot discriminate between the models.",
      "What is justified?",
      "The observation is compatible with both models~One model has been disproved~Both models have been proven true",
      "Напиши оценку аргумента, точно различая совместимость, подтверждение и доказательство."
    ],
    [
      "Дискурс: когезия и отсылки",
      "reference / substitution / lexical chains",
      "Когезия связывает текст через местоимения, замены и повтор ключевых понятий. Когерентность требует логического единства, а не только связок. Следи за однозначным antecedent.",
      "When Anna told Mia she was late — уточни, кто опоздал.",
      "antecedent — антецедент;coherence — связность;cohesion — сцепление",
      "A noun phrase to which a pronoun refers is its ___.~antecedent~predicate~suffix§The text's logical unity is its ___.~coherence~punctuation~alliteration§The repeated reference to one topic forms a lexical ___.~chain~tense~article§Using 'the former' requires an unambiguous ___.~referent~rhyme~comparative§A paragraph can be cohesive but still lack logical ___.~coherence~capitalisation~pronunciation",
      "The report states that the contractor contacted the supplier after it missed the deadline. Both organisations could plausibly have missed it. Later conclusions depend on which organisation was responsible.",
      "What is the main defect?",
      "Ambiguous pronoun reference~An incorrect verb tense~Lack of a rhetorical question",
      "Отредактируй неоднозначный абзац так, чтобы отсылки и логическая последовательность были ясны."
    ],
    [
      "Register и стилистическая экономия",
      "plain language / appropriate register / concision",
      "Высокий уровень проявляется в точном выборе регистра, а не искусственной сложности. In order to часто сокращается до to; notwithstanding уместно в формальном тексте, despite — нейтральнее.",
      "Due to the fact that → Because (если не меняется смысл).",
      "concise — лаконичный;redundancy — избыточность;accessible — доступный",
      "A concise replacement for 'at this point in time' is ___.~now~in the current moment of time~temporally speaking§'Due to the fact that' can often be replaced by ___.~because~despite~nevertheless§A message to a friend usually calls for a more ___ register.~informal~legalistic~bureaucratic§The phrase 'repeat again' contains ___.~redundancy~ambiguity necessarily~alliteration§A precise alternative to 'a thing that measures temperature' is ___.~thermometer~measurement~temperature",
      "The memo requests that all team members 'undertake the initiation of the process of checking the figures.' The revision reads: 'Please start checking the figures.' Both convey the action, but the revision removes needless abstraction.",
      "What is the revision's advantage?",
      "Greater clarity without loss of meaning~More technical terminology~A different instruction",
      "Перепиши один текст в трёх регистрах: официальный, нейтральный и разговорный."
    ],
    [
      "Сложные контрфактуальные конструкции",
      "Had/Were/Should + subject; but for; otherwise",
      "Формальная условная инверсия заменяет if: Had I known; Were it not for; Should you require. But for вводит условие, отсутствие которого изменило бы результат. Otherwise указывает альтернативное последствие.",
      "Had I knew → Had I known.",
      "counterfactual — контрфактуальный;contingency — непредвиденное условие;intervention — вмешательство",
      "Had we ___ earlier, the result might have differed.~acted~act~acting§Were it not ___ her support, we would struggle.~for~of~with§Should you ___ further information, contact us.~require~required~requiring§But ___ the timely intervention, the plan would have failed.~for~to~with§The backup worked; ___, we would have lost the data.~otherwise~therefore~similarly",
      "Had the archive not been digitised, the flood might have destroyed its only copies. The digital records survived, but the damage to the originals remains irreparable.",
      "What is counterfactual?",
      "The possible loss without digitisation~The actual flood~The actual survival of digital records",
      "Составь анализ альтернативных исходов, используя инверсию и but for."
    ],
    [
      "Идиоматические сочетания в контексте",
      "idiomatic collocation / figurative meaning",
      "Идиомы требуют контекста и правильного регистра: draw a distinction — провести различие, strike a balance — найти баланс, take issue with — возразить. Не используй буквальный перевод.",
      "Make a balance between X and Y → Strike a balance between X and Y.",
      "scrutiny — тщательная проверка;distinction — различие;compromise — компромисс",
      "We need to ___ a distinction between the two claims.~draw~paint~build§The policy must ___ a balance between speed and accuracy.~strike~hit to~make to§Several reviewers took issue ___ the conclusion.~with~to~for§The proposal came under close ___.~scrutiny~scrutinise~scrutinised§The new evidence sheds light ___ the problem.~on~for~at",
      "The committee sought to strike a balance between confidentiality and public accountability. Several members took issue with the proposed exemptions, arguing that they were too broad.",
      "What did some members do?",
      "Objected to the exemptions~Accepted every exemption~Ended the debate without comment",
      "Напиши абзац переговоров с пятью естественными сочетаниями, соблюдая регистр."
    ],
    [
      "Аргументативные уловки и логика",
      "concession / qualified claim / alternative explanation",
      "Отличай обоснованный вывод от ложной дилеммы, подмены тезиса и поспешного обобщения. Контраргумент должен отвечать на реальную позицию, а не её карикатуру.",
      "A few examples do not establish that every case behaves identically.",
      "fallacy — логическая ошибка;premise — посылка;generalisation — обобщение",
      "Presenting only two options when others exist is a false ___.~dilemma~analogy necessarily~syllable§Misrepresenting an opponent's argument to attack it is a straw ___ argument.~man~poll~hat§Inferring a universal rule from too few examples is a hasty ___.~generalisation~definition~translation§A premise is a statement offered in support of a ___.~conclusion~syllable~punctuation mark§A counterexample may challenge a ___ claim.~universal~purely personal preference necessarily~grammatical inflection",
      "The editorial claims that either the city funds every proposed project or it abandons public transport altogether. It dismisses a critic who proposed phased funding as someone opposed to buses.",
      "Which weakness is evident?",
      "False dilemma and misrepresentation~A properly controlled experiment~A comprehensive cost comparison",
      "Напиши корректный контраргумент, признавая сильную часть исходной позиции."
    ],
    [
      "Синтез сложных текстов и критическая оценка",
      "source attribution / synthesis / evaluation",
      "Синтез высокого уровня сопоставляет предпосылки, методы и ограничения. Цитируй позицию автора отдельно от своего вывода; оцени применимость доказательств, не выдумывая фактов.",
      "Both reports agree on everything → They converge on X but differ in their assessment of Y.",
      "convergence — сближение;generalisability — обобщаемость;methodological — методологический",
      "The reports converge ___ the central finding.~on~to~for§The sample limits the ___ of the results.~generalisability~generalise~generalising of§The conclusion is contingent ___ several assumptions.~on~with~of§The second study calls the earlier interpretation ___ question.~into~for~at§The evidence should be assessed ___ its methodological context.~in~to~of",
      "A longitudinal study associates stable employment with better wellbeing. A smaller interview study suggests that flexibility matters more to some workers than stability. The first cannot establish every causal mechanism; the second cannot estimate population-wide effects.",
      "What synthesis best reflects both sources?",
      "Stability and flexibility may matter; their effects need further study~Flexibility always matters more than stability~Stable employment definitively causes wellbeing for everyone",
      "Напиши критический синтез двух источников на 180–220 слов с атрибуцией и ограничениями."
    ]
  ]
});})();
/* EDU Academy English Mastery v2 — independent course assembly, browser and server share this file. */
(function(){
'use strict';
const EDU=window.EDU=window.EDU||{};
const catalog=EDU.authoredCurriculum;
if(!catalog||!catalog.en||!Array.isArray(catalog.en.A1))throw new Error('English A1 curriculum missing');
const sources=EDU.englishMasterySource||{};
const text=v=>String(v||'').trim();
const unique=items=>Array.from(new Set(items.map(text).filter(Boolean)));
const phases={
 learn:{title:'Теория и первые упражнения',description:'Изучи правило, примеры и ключевые слова.'},
 practice:{title:'Письменная тренировка',description:'Восстанови конструкцию самостоятельно и разбери ошибки.'},
 challenge:{title:'Контроль знаний',description:'Примени конструкцию в чтении, аудировании и самостоятельных ответах.'}
};
function addMatching(unit){
 if(unit.exercises.some(e=>e.type==='matching'))return;
 const pairs=unit.vocab.map(v=>v.split(' — ')).filter(a=>a.length===2&&a[0]&&a[1]).map(([left,right])=>({left,right}));
 if(pairs.length>=3&&new Set(pairs.map(p=>p.left)).size===pairs.length&&new Set(pairs.map(p=>p.right)).size===pairs.length){
  unit.exercises.push({id:unit.id+'_match',type:'matching',skill:'vocabulary',prompt:'Соедини слова с их значениями.',pairs,answer:Object.fromEntries(pairs.map(p=>[p.left,p.right])),explanation:'Повтори значения слов и их употребление.',masteryStages:['learn']});
 }
}
function finalize(unit){
 unit.masteryVersion=2;
 unit.grammar=unit.grammar||unit.lessonGuide.sections[0].formula;
 addMatching(unit);
 for(const e of unit.exercises){
  if(!e.masteryStages){
   e.masteryStages=e.type==='matching'?['learn']:e.skill==='reading'||e.type==='listening'||e.type==='speaking'?['challenge']:e.type==='word_order'?['learn','practice']:e.type==='translate'||e.type==='fill'?['practice','challenge']:['learn'];
  }
  e.learningPurpose=e.learningPurpose||({listening:'Узнай конструкцию в звучащей речи.',reading:'Найди смысл в контексте.',speaking:'Попрактикуйся произносить фразу вслух.',vocabulary:'Закрепи значение выражения.',grammar:'Отработай правило до уверенного применения.'}[e.skill]||'Примени материал урока.');
 }
 const sequence=Object.entries(phases).map(([id,p],i)=>({id,order:i+1,...p,itemCount:unit.exercises.filter(e=>e.masteryStages.includes(id)).length}));
 unit.learningStructure={framework:'EDU English Mastery v2',objective:unit.lessonGuide.goal,why:unit.theory,outcome:unit.lessonGuide.goal,sequence,lessonPath:sequence,review:{title:'Работа над ошибками',description:'Повторение трудных конструкций в следующих попытках.',itemCount:unit.exercises.length},coverage:['vocabulary','grammar','reading','listening','speaking','writing'],successCriteria:['Понимаю значение и форму конструкции.','Могу правильно восстановить фразу.','Могу применить правило самостоятельно.']};
 return unit;
}
const oldA1=catalog.en.A1;
catalog.en.A1=oldA1.map(finalize);
if(Array.isArray(catalog.en.A0))catalog.en.A0=catalog.en.A0.map(finalize);
for(const level of ['A2','B1','B2','C1','C2']){
 const rows=sources[level];
 if(!Array.isArray(rows)||!rows.length)throw new Error('Missing mastery level '+level);
 catalog.en[level]=rows.map(([title,formula,theory,mistake,vocab,raw,reading,question,rawOptions,instruction],i)=>{
  const id='en_mastery_v2_'+level.toLowerCase()+'_'+String(i+1).padStart(2,'0');
  const tasks=raw.split('§').map(s=>s.split('~'));
  const exercises=[];const examples=[];
  tasks.forEach(([gap,answer,wrong1,wrong2],j)=>{
   const full=gap.replace('___',answer);const options=unique([answer,wrong1,wrong2]);const explanation=full+' '+theory;
   examples.push(full);
   exercises.push(
    {id:id+'_choose_'+j,type:'choice',skill:'grammar',prompt:gap,options,answer,explanation,hint:formula,masteryStages:['learn']},
    {id:id+'_fill_'+j,type:'fill',skill:'grammar',prompt:'Впиши подходящий вариант: '+gap+'\nВарианты: '+options.slice().sort().join(' / '),answer,accept:[answer],explanation,hint:formula,masteryStages:['practice']},
    {id:id+'_listen_'+j,type:'listening',skill:'listening',prompt:'Прослушай предложение и восстанови пропуск: '+gap,audioText:full,options,answer,explanation,masteryStages:['challenge']}
   );
  });
  const ordered=examples[0].replace(/[.?!]$/,'').split(/\s+/);
  exercises.push({id:id+'_order',type:'word_order',skill:'grammar',prompt:'Восстанови порядок слов. Тема: '+title,words:ordered,answer:examples[0],accept:[examples[0]],explanation:examples[0]+' '+theory,hint:formula,masteryStages:['practice']});
  const options=rawOptions.split('~');
  exercises.push({id:id+'_read',type:'choice',skill:'reading',prompt:reading+'\n\n'+question,options,answer:options[0],explanation:'Правильный ответ: '+options[0]+'. Найди подтверждение в тексте.',masteryStages:['challenge']});
  const speak=examples[examples.length-1];
  exercises.push({id:id+'_speak',type:'speaking',skill:'speaking',prompt:'Произнеси вслух, не торопясь: '+speak,answer:speak,accept:[speak],explanation:'Сравни распознанную фразу с образцом: '+speak,masteryStages:['challenge']});
  const targetWords=({A2:40,B1:60,B2:90,C1:130,C2:180})[level];
  return finalize({id,title,level,unitIndex:i,theory,grammar:formula,vocab:vocab.split(';'),reading,canDo:'Уверенно применять тему: '+title,lessonGuide:{goal:'Научись применять тему «'+title+'» в контексте.',sections:[{title:'Правило и примеры',body:theory,formula,examples:examples.slice(0,3)}],mistakes:[mistake]},writingTask:{title:'Самостоятельная письменная работа',instruction,targetWords,focus:formula,modelAnswer:reading,checklist:['Выполни коммуникативную задачу.','Используй подходящую конструкцию.','Проверь точность смысла, связность и грамматику.']},exercises});
 });
}
catalog.getCourse=function(language,level){const code=String(language||'').toLowerCase(),normalized=String(level||'').toUpperCase();if(code==='zh'&&normalized==='HSK 1')return catalog.zh?.A1||null;return catalog[code]?.[normalized]||null;};
catalog.hasCourse=(language,level)=>Boolean(catalog.getCourse(language,level)?.length);
EDU.masteryCourseKey=function(key){const match=String(key||'').match(/^en:(A0|A1|A2|B1|B2|C1|C2)$/i);return match&&catalog.en[match[1].toUpperCase()]?.[0]?.masteryVersion===2?'en:'+match[1].toUpperCase()+'@v2':key;};
catalog.getLesson=(language,level,index)=>catalog.getCourse(language,level)?.[index]||null;
})();
// Independent prompts for unseen contexts. Brackets mark the missing form. The last field explains the decision.
(function () {
  'use strict';
  window.EDU.transfer = {
    A1: [
      ['I [am] in class today.', 'Hello, I [am] Leo.', 'С I нужна форма am, даже если дальше идёт имя или место.'],
      ['My friends and I [are] hungry.', 'You [are] early today.', 'My friends and I можно заменить на we. С we и you ставим are.'],
      ['Our teacher [is] here.', 'The bus [is] late.', 'Один человек или предмет заменяется на he, she или it. Нужна форма is.'],
      ['Сделай отрицание одним словом. I am [not] a pilot.', 'Сделай отрицание одним словом. They are [not] asleep.', 'В отрицании с be слово not идёт сразу после am, is или are.'],
      ['[Are] your sisters at work?', '[Is] your brother OK?', 'В вопросе с be сначала идёт глагол. Сверь его с числом существительного.'],
      ['Спроси о месте. [Where] is my coat?', 'Спроси имя. [What] is her name?', 'Where спрашивает о месте, What is … name? — об имени.'],
      ['It is [an] old map.', 'She is [a] nurse.', 'Выбирай артикль по первому звуку следующего слова. Old начинается с гласного.'],
      ['One city, two [cities].', 'One box, six [boxes].', 'После согласной y меняется на ies. После x добавляется es.'],
      ['Рядом со мной. [These] are my glasses.', 'Далеко от нас. [That] is my school.', 'Сначала определи расстояние, затем число. These — рядом и много, that — далеко и один.'],
      ['Ben has a bike. It is [his] bike.', 'Kim has a cat. She loves [her] cat.', 'Притяжательное слово зависит от владельца. He → his, she → her.'],
      ['This is Jane. I know [her].', 'Those are my friends. Please call [them].', 'После know и call местоимение обозначает объект. She → her, they → them.'],
      ['Our house [has] a garden.', 'My parents [have] a car.', 'Один предмет требует has. Для нескольких людей ставим have.'],
      ["Это рюкзак Тома. This is [Tom’s] bag.", "Это телефон Анны. This is [Anna’s] phone.", "Прибавь к имени владельца ’s и поставь его перед предметом."],
      ['We [walk] to school every day. (walk)', 'I [read] at night. (read)', 'С I, you, we, they в Present Simple берём начальную форму.'],
      ['Sam [watches] TV in the evening. (watch)', 'My sister [studies] art. (study)', 'После ch прибавь es. После согласной конечная y меняется на ies.'],
      ['Одно слово. He [does] not eat fish.', 'Одно слово. They [do] not work here.', 'Форма does берёт окончание на себя. Основной глагол остаётся без s.'],
      ['[Does] Kate live here?', '[Do] the boys play tennis?', 'Перед he, she, it ставь does. Для they нужно do.'],
      ['Спроси, где. [Where] does he teach?', 'Спроси, когда. [When] do you get up?', 'После вопросительного слова сохрани порядок do/does + человек + действие.'],
      ['He is [always] polite. (всегда)', 'We [never] eat meat. (никогда)', 'Наречие частоты идёт после be, но перед обычным глаголом.'],
      ['We meet [on] Friday.', 'The train leaves [at] noon.', 'Перед днём недели ставь on, перед точным временем — at.'],
      ['Can Lisa [dance]? (dance)', 'Tom can [cook]. (cook)', 'После can нет to и окончания s. Это верно и для вопросов.'],
      ['There [are] five windows.', 'There [is] a desk in my room.', 'Посмотри на существительное после пропуска. Один предмет — is, несколько — are.'],
      ['Кот под кроватью. The cat is [under] the bed.', 'Мяч в коробке. The ball is [in] the box.', 'Under означает «ниже предмета», in — «внутри».'],
      ['[Close] your book, please. (close)', 'Do not [touch] the glass. (touch)', 'Для команды нужна начальная форма. Для запрета перед ней ставим do not.'],
      ['We have [some] juice. (some/any)', 'There are not [any] chairs. (some/any)', 'Some подходит для утверждения о количестве, any — для отрицания.'],
      ['I see a bus. [The] bus is blue.', 'Here is a cup. [The] cup is empty.', 'Во второй фразе предмет уже известен. Читатель понимает, о каком именно предмете речь.'],
      ['How [much] water is there?', 'How [many] cups do we need?', 'Воду измеряют, чашки можно посчитать. Для исчисляемых предметов используй many.'],
      ['The dog is [running]. (run)', 'We are [making] lunch. (make)', 'Run удваивает последнюю согласную. Make теряет немую e перед ing.'],
      ['I enjoy [cycling]. (cycle)', 'They enjoy [cooking]. (cook)', 'После enjoy действие выражается формой на ing.'],
      ['[Are] the children sleeping now?', 'She [is] not driving today.', 'В вопросе поставь be перед подлежащим. В отрицании — перед not.'],
      ['I would [like] some soup, please.', 'We would like [to] pay, please.', 'Перед предметом достаточно would like. Перед действием добавь to.'],
      ['He usually [writes] at home. (write)', 'Look! He is [writing] on the wall. (write)', 'Usually сообщает о привычке, Look! обращает внимание на действие прямо сейчас.'],
      ['My room is [bigger] than yours. (big)', 'This bus is [faster] than ours. (fast)', 'Короткие прилагательные принимают er. В big перед er удваиваем g.'],
      ['The streets [were] quiet last night.', 'Yesterday I [was] ill.', 'В прошлом с I нужна форма was, с they — were.'],
      ['We [stopped] at a café yesterday. (stop)', 'She [carried] a box last night. (carry)', 'Stop удваивает p перед ed. У carry меняем y на i.'],
      ['He [took] the last bus yesterday. (take)', 'We [saw] a fox last night. (see)', 'У этих глаголов особая форма прошедшего времени. Take → took, see → saw.'],
      ['Did she [go] home? (go)', 'He did not [buy] a coat. (buy)', 'Did уже обозначает прошлое. После него нужна исходная форма.'],
      ['Mia is going [to] move next year.', 'They [are] going to study tonight.', 'Для плана нужны три части перед действием — be, going, to.'],
      ['You should [sleep] more. (sleep)', 'You should not [skip] breakfast. (skip)', 'После should и should not используй глагол без to.'],
      ['I will [bring] your book tomorrow. (bring)', 'We will not [forget]. (forget)', 'После will и will not глагол остаётся в начальной форме.']
    ],
    A2: [
      ['Have you ever [written] a poem? (write)', 'Has Luis ever [flown] alone? (fly)', 'После have или has нужна третья форма. Write → written, fly → flown.'],
      ['They have not arrived [yet]. (ещё)', 'She has [just] left. (только что)', 'Yet обычно завершает отрицание. Just стоит между has и третьей формой.'],
      ['I [was] cooking when you rang.', 'The boys [were] playing at six.', 'У действия в процессе есть фон в прошлом. Согласуй was или were с действующим лицом.'],
      ['This road is [narrower] than ours. (narrow, одно слово)', 'This is the [best] route. (good)', 'Than сигнализирует о сравнении двух объектов, the best выделяет один из всех.'],
      ['Запрет с must. You [must not] park here.', 'Нет необходимости. We [do not have to] pay. (have to)', 'Запрет исключает действие. Отсутствие обязанности оставляет выбор.'],
      ['If the shop [opens], I will call. (open)', 'We will wait if it [rains]. (rain)', 'После if для реального условия о будущем берём Present Simple.'],
      ['We decided [to wait]. (wait)', 'She avoids [driving] at night. (drive)', 'Запоминай парами. Decide + to, avoid + форма на ing.'],
      ['A dentist is someone [who] checks teeth. (who/where)', 'A bakery is a place [where] people buy bread. (who/where)', 'Who обозначает человека, where вводит описание места действия.'],
      ['Would you mind [moving] over? (move)', 'Could you [pass] the salt? (pass)', 'После mind используй ing. После could — начальную форму.'],
      ['The rooms are [cleaned] daily. (clean)', 'This letter was [written] in 1980. (write)', 'Здесь предмет испытывает действие. После be нужна третья форма.']
    ],
    B1: [
      ['By the time I called, she had [left]. (leave)', 'We were nervous because we had never [driven] abroad. (drive)', 'Событие произошло до другой точки в прошлом. После had нужна третья форма.'],
      ['He has been [waiting] since noon. (wait)', 'I have [been] learning Welsh for a year.', 'Период до настоящего момента передаётся сочетанием have/has been с формой на ing.'],
      ['If I [knew] the answer, I would tell you. (know)', 'I would go if it [cost] less. (cost)', 'После if в воображаемой ситуации настоящего ставим Past Simple.'],
      ['If I had [seen] her, I would have waved. (see)', 'We would have [won] if we had trained. (win)', 'Обе части говорят о несостоявшемся прошлом. Используй третью форму после had и would have.'],
      ['Перенеси время назад. “I am busy.” She said she [was] busy.', 'Согласуй времена. “I will try.” He said he [would] try.', 'При переносе точки отсчёта am меняется на was, will на would.'],
      ['Do you know where the key [is]? (be)', 'I wonder what she [wants]. (want)', 'Внутри косвенного вопроса ставь подлежащее перед глаголом.'],
      ['Сильная уверенность. He [must] be home. (must/might)', 'Невозможно. It [cannot] be true. (can, отрицание)', 'Выбирай форму по силе вывода. Must выражает уверенность, cannot исключает возможность.'],
      ['I am used to [sharing] a room. (share)', 'He used to [live] here. (live)', 'После be used to нужен объект или ing. Прежняя привычка выражается used to + глагол.'],
      ['[Although] it was late, we stayed. (although/despite)', 'We stayed despite [feeling] tired. (feel)', 'После although идёт предложение, после despite — существительное или ing.'],
      ['The report has been [sent]. (send)', 'The old station is being [rebuilt]. (rebuild)', 'Время передаёт вспомогательная часть. Смысловой глагол остаётся в третьей форме.']
    ],
    B2: [
      ['If I had taken that job, I [would be] abroad now. (would, be)', 'If she were more careful, she would not have [lost] it yesterday. (lose)', 'Сначала определи время результата. Now относится к настоящему, yesterday — к прошлому.'],
      ['They must have [missed] the exit. (miss)', 'It cannot have [been] easy. (be)', 'Вывод о прошлом строится с have и третьей формой, независимо от степени уверенности.'],
      ['By Friday we will have [finished]. (finish)', 'At noon tomorrow we will be [flying] home. (fly)', 'Различай завершение к сроку и процесс в конкретный момент будущего.'],
      ['She had her phone [repaired]. (repair)', 'We got the locks [changed]. (change)', 'Работу выполняет другой человек. После объекта нужна третья форма.'],
      ['[Having] missed the bus, Jo walked. (have, форма на ing)', '[Seen] from above, the port looks tiny. (see)', 'Джо действует сам. Порт видят со стороны, поэтому нужна пассивная форма.'],
      ['The museum, [which] reopened in May, is free. (that/which)', 'Lea, [whose] novel won, thanked her editor. (who/whose)', 'После запятой не ставим that. Whose связывает человека с его произведением.'],
      ['Never [have] I seen such a crowd. (Present Perfect)', 'Rarely [does] he speak in public. (Present Simple)', 'После начального отрицательного наречия вспомогательный глагол идёт перед подлежащим.'],
      ['I wish I [knew] her number now. (know)', 'If only we had [booked] earlier. (book)', 'Сожаление о настоящем требует Past Simple, о прошлом — Past Perfect.'],
      ['We need to [make] a decision. (make/do)', 'She [took] responsibility yesterday. (take)', 'Сочетание учим целиком. Make a decision и take responsibility.'],
      ['The evidence [suggests] a link. (suggest)', 'This may [reflect] a reporting bias. (reflect)', 'Согласуй suggests с evidence. После may используй исходную форму.']
    ]
  };
})();

// Passage, inference question, correct answer, distractors, rationale, independent production.
(function () {
  'use strict';
  window.EDU.seminars = {
    C1: [
      [`The library board was ready to cut its evening service. Only a handful of visitors borrowed books after six, and the cost per loan looked indefensible. It was the caretaker who suggested counting people as well as books. For a fortnight she recorded who was still in the building when the lending desk closed.

What she found changed the terms of the debate. Most evening visitors were using the computers, attending a language exchange or simply looking for a quiet place to study. The board retained two late nights and asked for a review in September. It was not the cost estimate that had proved unreliable. It was the assumption about what counted as use.`,
       'What does the final contrast shift attention towards?', 'The choice of measure', 'The accuracy of payroll records', 'The caretaker’s qualifications',
       'Сумму расходов никто не оспаривает. Конструкция It was … that выделяет ошибочное определение пользы.',
       'Напиши записку совету. Дважды смести акцент с затрат на потребности посетителей с помощью It was … и What … . Предложи способ проверки в сентябре.'],
      [`A resident wrote to ask why the tram stop outside her building had disappeared. The reply stated that “the relocation of boarding facilities followed the completion of a consultation exercise”. It gave neither the name of the department that had moved the stop nor the number of people consulted.

When a reporter requested the minutes, she found that two transport officers had interviewed drivers about visibility. No passengers had been contacted. The officers had good reason to worry about the bend in the road. Yet the formal reply had made a narrow safety inquiry sound like an invitation to the whole neighbourhood to express a view.`,
       'What did the nominalisations obscure?', 'Who was involved and who was left out', 'How much the work cost', 'How many buses used the road',
       'Relocation и completion называют процессы без исполнителей. Из протокола узнаём, что опросили только водителей.',
       'Подготовь два ответа жительнице. Сначала опиши процедуру официально через существительные, затем назови исполнителей и объясни, что изменилось в тоне.'],
      [`After the flood, the museum’s insurers insisted that each damaged object be photographed before it was moved. The conservators objected. Damp textiles, they explained, could not be left in sealed cases while a photographer worked through the entire collection. They proposed that a camera be placed at the entrance to the drying room instead.

The compromise was adopted for fabrics alone. Large pieces of furniture had to remain where they were until an engineer declared the floor safe. In its report the museum recommended that the revised procedure be tested in a drill. The report did not claim that such a drill had already taken place.`,
       'Which action is presented as a recommendation only?', 'Testing the procedure in a drill', 'Moving the camera for fabrics', 'Keeping heavy furniture in place initially',
       'Recommended that … be tested выражает рекомендацию. Её выполнение в тексте не подтверждено.',
       'Составь протокол для музея. Отдели принятые меры от двух новых рекомендаций с insist и recommend.'],
      [`The cooperative sells its bread at a single price throughout the city. Admittedly, this makes little commercial sense on routes where a driver spends an hour delivering six loaves. Even so, the board has repeatedly turned down proposals for a distance surcharge. The customers most likely to pay it are also the least likely to have a local shop.

A recent increase in fuel costs has forced a concession. Outlying villages will now receive deliveries on alternate days, although residents may order larger quantities without paying extra. Whether this arrangement survives the winter depends less on demand than on the space available in customers’ freezers.`,
       'Which principle survives the concession?', 'Equal prices across locations', 'Identical delivery frequency', 'A guaranteed daily supply',
       'Уступка касается графика. Even so вводит решение сохранить равную цену, хотя поездки обходятся дорого.',
       'Ответь от лица жителя деревни. Признай аргумент о расходах, предложи другой компромисс и объясни его недостаток.'],
      [`Students who attended the optional workshops submitted their essays earlier than their classmates. According to a draft report, the workshops “eliminated procrastination”. A tutor asked the authors to look at the previous term. The same students, it emerged, had already been submitting work ahead of schedule.

This does not rule out a benefit. The gap between the groups widened slightly, and several participants described useful changes in their routines. But attendance was voluntary, and the number of students involved was small. The revised report suggests that workshops may support existing habits. It stops short of claiming that they create those habits in the first place.`,
       'Which observation most directly weakens the original causal claim?', 'A difference existed before the workshops', 'Some students found the workshops useful', 'The report was revised',
       'Ключ к выводу — already. Различие наблюдалось до занятий. May support аккуратно ограничивает силу вывода.',
       'Напиши осторожное резюме исследования. Отдели факт от интерпретации и назови два способа проверить эффект.'],
      [`At the meeting the director acknowledged that a delivery had arrived late. She disputed the suggestion that staff had ignored the warning system and declined to name the supplier until the investigation was complete. A headline the following morning read “Director admits staff ignored alarm”.

In a correction, the editor conceded that the headline had gone beyond the evidence. He pointed out, however, that the director had not explained why the alarm log was blank. The union welcomed the correction but urged the paper to publish the recording. Acknowledging a delay, its spokesperson observed, was quite different from accepting a particular account of its cause.`,
       'What did the director actually concede?', 'The delivery was late', 'Staff ignored a warning', 'The supplier was at fault',
       'Acknowledged относится к задержке. Причину директор оспорила, на что указывает disputed.',
       'Перепиши новость от лица независимого редактора. Используй три точных глагола сообщения и укажи, что осталось неизвестным.'],
      [`The northern clinic can process samples on site. The southern one cannot, although it expects to be able to by June. Until then, a courier leaves at noon. If the van misses the ferry, the clinic sends a second one in the evening, provided the weather permits.

The council has offered to pay for a laboratory technician at each site. The northern team would welcome one, and so would the southern team, but only the former has somewhere to put the equipment. Hiring both technicians now would be straightforward. Giving them both useful work would be rather less so.`,
       'What is missing after “expects to be able to”?', 'Process samples on site', 'Hire a courier', 'Pay both technicians',
       'Пропущенное действие восстанавливается из первого предложения. Слово one после southern заменяет clinic.',
       'Сравни две клиники в письме совету. Сократи повторы через one, so и эллипсис, затем проверь, что у каждой отсылки один смысл.'],
      [`Thank you for offering to lend us the original drawings for our autumn exhibition. We would be grateful if you could confirm whether the insurance policy covers transport by rail. Our usual carrier is unable to guarantee the temperature range specified in the loan agreement.

Much as we would like to include the originals, we are unable to accept responsibility for their transport under the present arrangements. Should suitable cover prove unavailable, we would welcome permission to display the digital reproductions instead. A decision by Friday would allow us to credit your collection in the printed catalogue, which goes to press on Monday.`,
       'What is being declined?', 'Responsibility for transport on current terms', 'Any future collaboration', 'Permission to reproduce the drawings',
       'Under the present arrangements ограничивает отказ текущими условиями. Should … вводит запасной вариант.',
       'Ответь от имени владельца коллекции. Вежливо откажи в одном пункте, уточни другое условие и предложи конкретный срок.'],
      [`The engineers attributed the cracks to changes in temperature. The building manager, by contrast, was concerned about the weight of the new shelving. Both explanations were consistent with the photographs, but neither accounted for the fact that damage was confined to a single room.

An inspection revealed that a ventilation duct had been sealed during repairs. The resulting build-up of moisture had made the plaster particularly susceptible to changes in temperature. The engineers were therefore right about the immediate trigger. Their initial account was incomplete, however, because it failed to distinguish between the trigger and the conditions that made the damage possible.`,
       'Which finding explains the location of the damage?', 'A sealed duct in the affected room', 'The weight of books throughout the building', 'A change in the outdoor temperature alone',
       'Susceptible to описывает уязвимость. Именно перекрытая вентиляция объясняет, почему пострадала одна комната.',
       'Подготовь заключение для управляющего. Используй account for, attribute … to и distinguish between для разделения причины и условий.'],
      [`The harbour authority reports that the new booking system has reduced the average time boats spend at the quay. The fishermen’s association reports that crews now spend longer waiting to unload. Both groups have published their records, and neither set of figures appears to contain a calculation error.

The authority starts its clock when a boat is tied up. The association starts when the crew radios for a slot. Under the new rules, vessels must wait offshore until called in. A faster turnaround at the quay may therefore coexist with a longer working day. The missing figure is the time between the first radio call and departure after unloading.`,
       'How can both findings be true?', 'The groups measure different intervals', 'One group included only larger boats', 'Both groups measured the full working day',
       'Часы запускают в разные моменты. Время ожидания в море попадает только в одну из оценок.',
       'Составь единое заключение из двух отчётов. Объясни совместимость выводов и предложи общую метрику.']
    ],
    C2: [
      [`“We asked for a timetable and were given a vision. We asked for a crossing and were given a consultation. We asked for a date and were given another meeting.” By the third sentence the audience knew where to applaud. Few noticed that the speaker had quietly changed the status of the request. A timetable had indeed been promised. A crossing had been proposed, and a date had never been discussed.

The transport officer’s reply was accurate, patient and almost inaudible above the applause. She conceded the missed deadline and began to distinguish a feasibility study from a commitment to build. By then the three requests had acquired, through the sheer symmetry of their presentation, the force of three broken promises.

The local paper printed the speech in full. It described the reply in a single sentence, remarking that the officer had disputed two of the speaker’s claims. The following morning, readers were debating which two promises the council intended to abandon.`,
       'What does the parallel structure encourage the audience to assume?', 'All three requests had equal contractual status', 'The officer rejected every request', 'The crossing had already been built',
       'Повтор We asked … and were given … уравнивает обещание, предложение и неподтверждённое ожидание. Аплодисменты не подтверждают факты.',
       'Напиши две заключительные речи, одну с параллелизмом, вторую с точным разграничением обязательств. Оцени, что теряет каждая версия.'],
      [`When the chair said that the contractor had shown “an admirable respect for tradition”, the interpreter hesitated. In the previous item the same chair had praised a carpenter for restoring the original windows. But the committee was now discussing a lift which had broken down on the first Monday of every month since its installation.

The contractor thanked her. A member at the back laughed. The minutes, which routinely stripped out anything resembling a joke, recorded that the chair had expressed satisfaction with the maintenance arrangements. Nobody challenged the wording until the document was submitted in support of a bid to renew the contract.

Asked to clarify, the chair said she had meant exactly what she had said. This answer delighted the newspaper columnist and exasperated the procurement officer, who needed a sentence that would survive quotation without the company of a raised eyebrow. The committee finally replaced the remark with a list of dates.`,
       'Why are the dates preferable for the procurement officer?', 'They preserve the relevant evidence without relying on tone', 'They prove the chair intended praise', 'They establish who caused each breakdown',
       'Ирония зависит от контекста и интонации. Даты сохраняют наблюдаемый факт без догадки о намерении автора.',
       'Составь официальный протокол и ироническую колонку об одном заседании. Укажи, какая фраза изменит смысл при цитировании.'],
      [`The draft obituary described the botanist as a solitary figure. Her daughter asked for the word to be changed to private. The editor, mindful of the photographs of a woman walking alone across open moorland, wondered whether the distinction would matter to anyone outside the family.

Then the letters arrived. There were hundreds of them, addressed to teachers, gardeners and amateur collectors. She had shared preliminary findings freely, corrected identification errors with considerable tact and arranged for promising students to visit laboratories that would otherwise have been closed to them. Almost none of the letters mentioned her own circumstances.

The editor dropped the photograph he had intended to use. He chose instead a page of field notes in which three different hands had annotated the same specimen. The caption named all three contributors. The revised obituary still said little about the botanist’s personal life, a silence her daughter took to be the most accurate detail in it.`,
       'What distinction motivates the revision?', 'Discretion about oneself need not imply social isolation', 'Fieldwork is always a collective activity', 'The family wanted a fuller account of domestic life',
       'Private характеризует границы личного. Solitary могло бы создать ложное впечатление, будто исследовательница почти не общалась с коллегами.',
       'Напиши редактору обоснование выбора между private, solitary и reclusive. Подкрепи два смысловых различия деталями из писем.'],
      [`No trace of the dye was detected in the river samples collected downstream from the mill. The company took this to establish that no dye had been discharged. The laboratory, whose name appeared in large type on the company’s statement, asked to have a footnote restored.

The samples had been collected at regular intervals during daylight hours. The dye was known to break down rapidly when exposed to sunlight, and the equipment could detect it only above a specified concentration. There was no evidence that the mill operated at night. There was, equally, no independent record of when its storage tanks were emptied.

The laboratory proposed a second round of sampling. Campaigners described this as an admission that the first tests had failed. In a letter to the council the chemist responsible replied that the tests had answered the question they had been designed to answer. The trouble lay in the ease with which a narrower question had come to stand for a much wider one.`,
       'Which conclusion survives all the qualifications?', 'The samples tested were below the detection threshold', 'No discharge ever occurred', 'The mill concealed night-time operations',
       'Отрицательный результат относится к конкретным пробам и порогу прибора. Обе стороны расширяют вывод за пределы данных.',
       'Сопоставь заявления компании и активистов. Сформулируй максимально сильный защищаемый вывод и план проверки конкурирующих гипотез.'],
      [`The trustees agreed to postpone the sale of the house and to commission a survey of its contents. This was welcomed by the local history society, which had been pressing for an inventory for years. In its newsletter, however, the society thanked the trustees for saving the house.

The distinction mattered because the two decisions had different expiry dates. The survey was to begin immediately and continue until every object had been photographed. The postponement was to last six weeks. When the auctioneer circulated a revised catalogue, the trustees maintained that they had honoured both undertakings. The society accused them of reversing the former.

At the next meeting the secretary read the disputed paragraph aloud. Stripped of its heading, “A permanent home for the collection”, the paragraph contained no undertaking to keep either the building or its contents. It was the heading, added by a volunteer after the text had been approved, that had supplied the missing promise.`,
       'What does “the former” refer to in the initial pair of decisions?', 'Postponement of the sale', 'Completion of the inventory', 'Permanent preservation of the collection',
       'В первом предложении postponement стоит первым. Заголовок ошибочно превращает отсрочку в постоянную гарантию.',
       'Перепиши новость так, чтобы у this, both и former не осталось двусмысленности. Отдельно объясни роль заголовка.'],
      [`The notice occupied most of the door. It informed visitors that, in the interests of facilitating the uninterrupted operation of essential services, access to the premises would be subject to temporary restrictions for the duration of the works. A pencilled addition at the bottom read “Use the side door”.

The hospital’s communications team adopted the shorter version with enthusiasm. Within an hour a porter had taken it down. The side entrance was reached by a flight of steps, and the bell at the accessible entrance could be heard only in an office that closed at four.

The second revision ran to forty words. It named the entrance, described the steps and gave a number to call for assistance after four. The porter left it in place. At a subsequent training session, the original and the pencilled instruction were shown as examples of the same failure. Both required the reader to supply information that the writer had taken for granted.`,
       'What principle underlies the porter’s decision?', 'Brevity is useful only if readers can act on the information', 'Longer texts are inherently more inclusive', 'Technical vocabulary prevents errors',
       'Краткая версия пропустила ограничение доступности. Критерий качества — возможность выполнить инструкцию.',
       'Предложи объявление до 45 слов и приложи редакторскую записку с объяснением каждой сохранённой детали.'],
      [`Had the bridge been closed when the first warning was issued, the village would have been cut off for a week. That, at least, was the mayor’s defence of the decision to keep it open. It rested on the assumption that the ferry, withdrawn the previous winter, could not have been brought back into service.

The inquiry established that a crew had been available and that the vessel had passed its inspection. What it could not establish was whether the tide would have allowed the ferry to operate on the two days when deliveries were most urgent. The mayor’s critics, who had claimed that the village need never have been isolated, were accordingly invited to amend their evidence as well.

Were the same warning to be issued today, the council would have a third option. A temporary road built during the inquiry now links the village to the main route. Its existence makes the old decision harder to imagine, though no easier to judge.`,
       'Why does the new road fail to settle the dispute?', 'It was unavailable at the relevant time', 'Its construction proved the ferry was unsafe', 'It confirms the original tidal forecast',
       'Had … been closed рассматривает прошлое, Were … today — нынешние условия. Новая дорога не входила в исходный выбор.',
       'Напиши вывод комиссии. Сопоставь два прошлых сценария и одно нынешнее условие, явно обозначив границы знания.'],
      [`The phrase “to draw a line under the affair” appeared in the chairman’s statement, in the union’s response and in the editorial that followed. The repetition was taken as evidence of a sudden consensus. For the chairman it meant that no further claims would be entertained. For the union it meant that compensation would be paid promptly, after which there would be no outstanding claims to pursue.

The editor had intended something else again. His paper had secured an interview with the former accountant, and he wanted the inquiry concluded before the interview appeared. The line he had in mind marked the beginning of a rather promising series of articles.

Only the mediator declined to use the expression. She asked each party to specify what it would do on Monday morning. The meeting, which had been expected to last ten minutes, continued until the caretaker pointed out that the last bus was due.`,
       'What does the mediator expose by asking about Monday?', 'Agreement on an idiom conceals incompatible commitments', 'Everyone has accepted immediate compensation', 'The chairman has withdrawn his statement',
       'Draw a line under означает завершение дела. Разные участники связывают с этим противоположные действия.',
       'Составь проект соглашения с конкретными сроками и действиями. Объясни, почему две идиомы создали бы риск разного толкования.'],
      [`Either the town builds a concert hall or it abandons its young musicians. The appeal was printed above a photograph of a school orchestra rehearsing in a corridor. The photograph was genuine. So was the shortage of rehearsal space. Less clear was the connection between that shortage and a proposed hall which the orchestra could afford to hire twice a year.

A music teacher suggested converting two empty classrooms into practice rooms. The campaign replied that nobody who had heard the children play could seriously wish to deprive them of a proper stage. The teacher, who had conducted the orchestra for eleven years, was not asked to respond.

When the funding committee requested a comparison of the two schemes, it was accused of putting a price on inspiration. Its eventual decision to fund the rooms and reserve money for an annual public performance attracted little attention. By then the campaign had turned to the question of who should open the hall.`,
       'How does the reply sidestep the teacher’s proposal?', 'It substitutes the teacher’s supposed motives for an evaluation of the alternative', 'It demonstrates that practice rooms cost more', 'It contests the authenticity of the photograph',
       'Предложение касалось места для репетиций. Кампания подменила его утверждением, будто учитель хочет лишить детей сцены.',
       'Напиши ответ кампании, устранив ложную дилемму и подмену тезиса. Сформулируй сильный довод в пользу зала и ответь на него.'],
      [`An archive reports that requests for original documents fell by half after its online collection opened. Its annual report presents the fall as evidence that the public can now obtain what it needs without travelling. A survey conducted by a group of historians offers a less reassuring account. Respondents frequently abandoned searches because the catalogue used unfamiliar place names.

The archive points out that the survey was circulated through a forum devoted to difficult searches. The historians reply that the annual report counts successful downloads but cannot tell whether a visitor found the document originally sought. Both objections carry weight. Neither source records how many people had intended to visit the reading room before consulting the website.

A pilot project now invites a random sample of visitors to state their aim on arrival and report the outcome on departure. Those who leave without answering the second question may be precisely the people whose experience the project most needs to capture.`,
       'Which bias could persist even with random invitations?', 'Unsuccessful visitors may disproportionately skip the exit question', 'Only historians can receive an invitation', 'All downloads are counted twice',
       'Случайный отбор приглашённых не гарантирует случайность ответов. Ушедшие без результата могут чаще пропускать второй вопрос.',
       'Напиши независимый обзор двух источников. Предложи изменение эксперимента и объясни, какой пробел останется даже после него.']
    ]
  };
})();

// One new, constrained production task per lesson, distinct from the example dialogue.
// Each cue identifies the intended word or the grammatical contrast.
(function () {
  'use strict';
  window.EDU.application = {
    de: [
      [
        'Wir [sind] neu in Berlin. (sein)',
        'Das ist [meine] Tante. (mein)',
        'In meinem Zimmer steht [ein] Tisch. (неопределённый артикль)',
        'Um sieben [stehe] ich auf. (aufstehen)',
        'Ich nehme [einen] Kaffee. (неопределённый артикль)',
        'Wir fahren mit [dem] Bus. (определённый артикль)',
        'Am Samstag [spielt] Mia Tennis. (spielen)',
        'Was [kostet] diese Jacke? (kosten)'
      ],[
        'Gestern [bin] ich nach Bonn gefahren. (Perfekt)',
        'Wir [treffen] uns morgen um acht. (sich treffen, Präsens)',
        'Das Fahrrad ist [billiger] als das Auto. (billig)',
        'Du [solltest] mehr Wasser trinken. (sollen, мягкий совет)',
        'Ich habe meinen Anschluss [verpasst]. (verpassen)',
        'Ich bleibe hier, weil ich morgen frei [habe]. (haben)'
      ],[
        'Als der Bus kam, [hatte] ich schon bezahlt. (Plusquamperfekt)',
        'Die Frau, [der] ich geholfen habe, wohnt hier. (относительное местоимение)',
        'Die Briefe [werden] jeden Morgen sortiert. (Vorgangspassiv, Präsens)',
        '[Könnten] Sie mir bitte den Weg zeigen? (können, Konjunktiv II)',
        'Der Zug fiel aus. [Deshalb] nahmen wir ein Taxi. (deshalb/weil)'
      ],[
        'Der Antrag muss erneut geprüft [werden]. (пассив процесса)',
        'Der Sprecher erklärte, die Lage [sei] stabil. (sein, Konjunktiv I)',
        '[Obwohl] es regnete, blieben wir draußen. (obwohl/trotz)',
        'Die [Prüfung] der Belege dauert an. (существительное от prüfen)',
        'Wir gehen morgen auf Ihren Vorschlag [ein]. (eingehen)'
      ],[
        'Die Kosten [dürften] höher liegen. (dürfen, предположение в Konjunktiv II)',
        'Ich [wäre] Ihnen für eine Rückmeldung dankbar. (sein, Konjunktiv II)',
        'Je genauer wir messen, [desto] belastbarer ist der Befund. (desto/obwohl)',
        'Der Studie [zufolge] ist der Effekt begrenzt. (zufolge/trotz)',
        'Die Kritik trifft den Nagel auf den [Kopf]. (попасть в точку)'
      ],[
        'Die Wirkung beruht auf einer bewussten [Untertreibung]. (преуменьшение, от untertreiben)',
        'Seine offene Frage brachte das Eis zum [Schmelzen]. (schmelzen, субстантивированный инфинитив)',
        'Aus der Korrelation [folgt] keine Kausalität. (folgen, Präsens)',
        'Сократи оборот zu diesem Zeitpunkt до наречия на d. [Damals] fehlten uns die Daten.',
        'Mit der Reform öffnete er die Büchse der [Pandora]. (мифологическая отсылка)'
      ]
    ],
    es: [
      [
        'Nosotros [somos] de Lima. (ser)',
        'Mis hermanas [son] altas. (ser)',
        'En la cocina [hay] dos sillas. (haber, настоящее время)',
        'Yo [desayuno] a las ocho. (desayunar)',
        'Para mí, una taza [de] té. (de/a)',
        'Voy [al] centro en metro. (a + el)',
        'Me [gustan] los días de sol. (gustar)',
        '¿Cuánto [cuestan] estos zapatos? (costar)'
      ],[
        'Ayer [visité] el museo. (visitar, yo, indefinido)',
        'Marta va [a] estudiar en Sevilla. (ir a + infinitivo)',
        'Mi piso es más pequeño [que] el tuyo. (que/de)',
        'Tú [deberías] descansar un poco. (deber, condicional)',
        '¿[Podría] usted enviarme la factura? (poder, condicional)',
        'De niña, Julia [jugaba] aquí todos los días. (jugar, imperfecto)'
      ],[
        'Mientras yo [leía], sonó el teléfono. (leer, imperfecto)',
        'Espero que tú [vengas] mañana. (venir, presente)',
        'Si tuviera tiempo, [viajaría] más. (viajar, yo, condicional)',
        'Se [venden] libros usados. (vender, presente)',
        'La vecina [que] me ayudó vive arriba. (que/quien, без предлога)'
      ],[
        'En cuanto [llegues], llámame. (llegar, tú, будущее событие)',
        'Las medidas fueron [aprobadas] ayer. (aprobar)',
        'Si me hubieras avisado, habría [venido]. (venir)',
        'El precio es alto. [Sin embargo], la demanda sigue creciendo. (sin embargo/por eso)',
        'La [reducción] del plazo exige más personal. (существительное от reducir)'
      ],[
        'Serán [las] diez. (артикль при указании приблизительного времени)',
        'Por muy útil que [sea], habrá que revisar el plan. (ser, presente de subjuntivo)',
        'La [aplicación] de la norma será gradual. (существительное от aplicar)',
        'Por fin dio en el [clavo]. (попал в точку)',
        'Los datos coinciden [con] las previsiones. (предлог при coincidir)'
      ],[
        'No deja [de] ser curioso que nadie proteste. (уступительный оборот dejar de)',
        'La conclusión carece [de] fundamento empírico. (предлог при carecer)',
        'Замени en este momento одним словом на a. [Ahora] faltan pruebas.',
        'El plazo es el talón de [Aquiles] del proyecto. (мифологическая отсылка)',
        'Las partes cedieron [a] cambio de garantías. (a cambio de)'
      ]
    ],
    fr: [
      [
        'Nous [sommes] de Lille. (être)',
        'Elle a [deux] frères. (число 2 словом)',
        'Il y [a] une lampe sur la table. (avoir)',
        'Paul [commence] à neuf heures. (commencer)',
        'Je voudrais [du] pain. (частичный артикль)',
        'Nous allons [au] marché. (à + le)',
        'Elle [aime] lire quand il pleut. (aimer)',
        'Combien [coûtent] ces fleurs ? (coûter)'
      ],[
        'Hier, Léa est [partie] tôt. (partir)',
        'Demain, nous [irons] à Lyon. (aller, futur simple)',
        'Ce sac est moins lourd [que] le mien. (que/de)',
        'Tu [devrais] te reposer. (devoir, conditionnel)',
        'Pourriez-vous [envoyer] le devis ? (envoyer)',
        'Nous revenons [du] musée. (de + le)'
      ],[
        'Je [lisais] quand le train est arrivé. (lire, imparfait)',
        'Si nous avions une voiture, nous [partirions]. (partir, conditionnel présent)',
        'Il faut que tu [fasses] attention. (faire)',
        'Tu penses à ce voyage ? Oui, j’[y] pense. (y/en)',
        'Les portes ont été [fermées] à minuit. (fermer)'
      ],[
        'Bien qu’il [soit] tard, le débat continue. (être, présent)',
        'Si elle avait su, elle serait [venue]. (venir)',
        'Tu donnes ce livre à Léa ? Oui, je [le lui] donne. (два местоимения)',
        'Le coût reste élevé. [Pourtant], les ventes progressent. (pourtant/donc)',
        'Ils ont fait [réparer] le toit. (réparer, faire + infinitif)'
      ],[
        'Il se peut que les résultats [soient] provisoires. (être, présent)',
        'Encore [faut]-il le démontrer. (falloir, présent)',
        'La [fermeture] du site entraîne des coûts. (существительное от fermer)',
        'Il faut mettre les points sur les [i]. (расставить все точки над i)',
        'Les deux études divergent [sur] ce point. (sur/à)'
      ],[
        '« Ce n’est pas mauvais » peut être une [litote]. (литота)',
        'Cette réserve ne remet pas [en] cause le principe. (remettre en cause)',
        'Сократи à l’heure actuelle до одного слова на a. [Actuellement], le projet est suspendu.',
        'Cette question est une pomme de [discorde] entre les deux groupes. (яблоко раздора)',
        'Sous [réserve] de vérification, nous acceptons. (при условии проверки)'
      ]
    ],
    zh: [
      [
        '你[叫]什么名字？ (зваться, jiào)',
        '她[有]两个哥哥。 (иметь, yǒu)',
        '书[在]桌子上。 (находиться, zài)',
        '我[今天]去学校。 (сегодня, jīntiān)',
        '我想[喝]茶。 (пить, hē)',
        '我们[坐]地铁去。 (ехать на транспорте, zuò)',
        '他[喜欢]看书。 (нравиться, xǐhuan)',
        '这个杯子多少[钱]？ (деньги, qián)'
      ],[
        '我每天七[点]起床。 (час)',
        '我要买三[本]书。 (счётное слово для книг)',
        '银行在学校[旁边]。 (рядом, pángbiān)',
        '今天比昨天[冷]。 (холодно)',
        '你去[过]上海吗？ (частица опыта)',
        '因为下雨，[所以]我们没去。 (поэтому, suǒyǐ)'
      ],[
        '我以前没见[过]他。 (опыт)',
        '这本书我看[完]了。 (дочитал до конца)',
        '请[把]护照放在桌子上。 (выдели объект)',
        '如果明天下雨，我们[就]在家学习。 (если… то…)',
        '今天[比]昨天暖和。 (сравнение)'
      ],[
        '我的自行车[被]人骑走了。 (пассив)',
        '我在楼下，请把书拿下[来]。 (движение ко мне)',
        '即使下雨，我们[也]要出发。 (даже если… всё равно…)',
        '这个决定对环境有很大的[影响]。 (влияние, yǐngxiǎng)',
        '他跑[得]非常快。 (частица перед дополнением степени)'
      ],[
        '他不仅提出了问题，[而且]给出了解决方案。 (но и, érqiě)',
        '[鉴于]天气恶劣，比赛延期。 (учитывая, jiànyú)',
        '双方终于[达成]了共识。 (достичь, dáchéng)',
        '由于设备故障，生产[被迫]中断。 (вынужденно, bèipò)',
        '现有证据[不足以]支持这一结论。 (недостаточно для, bù zú yǐ)'
      ],[
        '会议改至周五，[特此]通知。 (официальная формула, tècǐ)',
        '两者有本质上的[区别]。 (различие, qūbié)',
        '一叶障[目]，不见泰山。 (заверши чэнъюй о листе, заслоняющем взгляд)',
        '与其盲目扩张，[不如]先提高质量。 (вместо… лучше…)',
        '双方将进一步[落实]协议。 (претворить в жизнь, luòshí)'
      ]
    ]
  };
})();

// Explanations for the application prompts, in course order. Keep the example distinct from the test.
(function () {
  'use strict';
  window.EDU.notes = {
    de: [
      [
        'Подставь местоимение перед sein. С ich нужна форма bin, с du — bist, с wir — sind.',
        'В именительном падеже перед женским родом mein получает окончание e. Сравни mein Onkel и meine Tante.',
        'Если впервые называешь один предмет мужского рода в роли подлежащего, нужен ein. Позиция после глагола этого не меняет.',
        'Если в начале стоит время, личная форма глагола занимает второе место. Отделяемая приставка остаётся в конце.',
        'После nehmen заказ — прямое дополнение. У слова мужского рода артикль ein меняется на einen.',
        'После mit нужен дательный падеж. Для мужского и среднего рода получается dem.',
        'День недели в начале фразы не меняет того, кто выполняет действие. Найди подлежащее и выбери окончание глагола.',
        'Проверь, сколько вещей покупают. Одна вещь kostet, несколько вещей kosten.'
      ],[
        'В Perfekt при перемещении из одного места в другое fahren обычно требует sein. Форму sein выбирай по подлежащему.',
        'Для договорённости достаточно настоящего времени с указанием даты. С wir у treffen сохраняется окончание en.',
        'При сравнении двух цен прибавь er к прилагательному и поставь als перед вторым объектом.',
        'Совет с du solltest звучит мягче прямого требования du musst.',
        'Неотделяемая приставка ver не допускает добавочного ge в Partizip II.',
        'Союз weil отправляет спрягаемый глагол в конец придаточного. Лицо и число сохраняются.'
      ],[
        'Более раннее из двух прошлых событий обозначь через hatte или war с Partizip II. Bezahlen сочетается с haben.',
        'Род относительного местоимения определяет существительное. Падеж задаёт глагол придаточного, а helfen требует дательного.',
        'В пассиве процесса werden согласуется с тем, что подвергается действию. Partizip II остаётся в конце.',
        'Для вежливой просьбы с Sie используй форму Konjunktiv II множественного числа и поставь её перед Sie.',
        'Deshalb связывает причину с результатом в главном предложении. После него сразу ставь личную форму глагола.'
      ],[
        'Модальный глагол занимает позицию личной формы. В конце пассивного оборота остаётся Partizip II и инфинитив werden.',
        'Форма sei показывает, что говорящий передаёт чужие слова. Она не подтверждает истинность сообщения.',
        'После obwohl идёт полное придаточное с глаголом в конце. После trotz ожидается именная группа.',
        'Суффикс ung превращает действие в существительное женского рода. Объект проверки можно выразить родительным падежом.',
        'В конструкции auf etwas eingehen приставка отделяется и замыкает главное предложение.'
      ],[
        'Dürfte и dürften передают обоснованное предположение. Согласуй форму с числом подлежащего.',
        'В деловом запросе wäre смягчает прямую формулировку благодарности, создавая дистанцию.',
        'В паре je … desto обе части содержат сравнительную степень. Во второй части за ней следует личный глагол.',
        'Zufolge после источника требует дательного падежа и показывает, кому принадлежит утверждение.',
        'Den Nagel auf den Kopf treffen означает точно выразить суть. В официальной записке можно сказать den Kern treffen.'
      ],[
        'Untertreibung уменьшает явную силу оценки. Её эффект зависит от того, может ли читатель восстановить подразумеваемый масштаб.',
        'После zum инфинитив становится существительным. Das Eis zum Schmelzen bringen переносно означает преодолеть скованность.',
        'Из совпадения двух наблюдений ещё не следует, что одно вызвало другое. В конструкции aus … folgen вывод служит подлежащим.',
        'Damals экономно отсылает к ранее названному времени. Без такой опоры укажи дату.',
        'Die Büchse der Pandora öffnen означает запустить цепь непредвиденных бед. Проверь, оправдана ли такая сила оценки.'
      ]
    ],
    es: [
      [
        'Происхождение выражают с ser и de. С nosotros глагол принимает форму somos.',
        'При описании людей форма ser согласуется с числом. Прилагательное согласуется и в числе, и в роде.',
        'Hay сообщает о наличии предметов. Эта форма одинакова для одного и нескольких предметов.',
        'В настоящем времени у правильных глаголов на ar с yo окончание o.',
        'Чтобы назвать содержимое чашки или стакана, соедини название ёмкости и напиток предлогом de.',
        'Перед существительным мужского рода a и el сливаются в al. Сравни al museo и a la plaza.',
        'В конструкции с gustar согласуй глагол с тем, что нравится. Нравится один день — gusta, несколько — gustan.',
        'Цена относится к самим товарам. Со множественным числом используй cuestan, сохраняя чередование o → ue.'
      ],[
        'Для завершённого действия в конкретный момент прошлого у правильного глагола на ar с yo нужно ударное é.',
        'Намерение передаётся сочетанием личной формы ir, предлога a и инфинитива.',
        'При сравнении двух объектов после más или menos обычно ставят que. Перед числовой границей бывает de.',
        'Condicional смягчает совет. К целому инфинитиву deber при обращении на tú добавь ías.',
        'У poder в condicional основа podr. С usted выбери окончание третьего лица единственного числа.',
        'Повторяющаяся в детстве привычка — фон рассказа. В imperfecto у глаголов на ar в третьем лице единственного числа окончание aba.'
      ],[
        'Длительный фон передаёт imperfecto. Короткое событие, которое его прервало, выражает indefinido.',
        'После espero que ожидание касается другого человека. В presente de subjuntivo используй основу veng и окончание as с tú.',
        'При воображаемом условии результат обычно стоит в condicional. С yo к инфинитиву добавь ía.',
        'В пассивном обороте с se название продаваемых вещей выступает подлежащим. Согласуй с ним глагол.',
        'В ограничительном определении без предлога после обозначения человека обычно используют que.'
      ],[
        'Когда событие после en cuanto ещё только ожидается, нужен subjuntivo. Чтобы сохранить звук г перед e, напиши gu.',
        'В пассиве с ser причастие согласуется с подлежащим в роде и числе. У женского множественного числа окончание as.',
        'После habría нужен неизменяемый participio. У venir это venido.',
        'Sin embargo вводит неожиданный контраст. Por eso обозначало бы ожидаемое следствие.',
        'При переходе от reducir к существительному действие выражается словом reducción с двойной c и ударным ó.'
      ],[
        'Будущее время ser может выражать догадку о текущем времени. Перед часами, кроме часа дня или ночи, ставим las.',
        'Оборот por muy … que с subjuntivo признаёт качество, но не позволяет ему изменить вывод.',
        'Существительное aplicación удобно для описания процедуры. Указывай исполнителя отдельно, если это существенно.',
        'Dar en el clavo означает попасть в самую точку. В официальном тексте можно заменить на acertar.',
        'Coincidir con обозначает соответствие другому источнику. Coincidir en указывает, в чём именно стороны согласны.'
      ],[
        'No dejar de перед инфинитивом здесь подчёркивает оценку через сдержанное отрицание.',
        'Carecer de означает отсутствие основания. Не путай отсутствие доказательства с доказательством обратного.',
        'Ahora сокращает временной оборот. Если важна точная дата, лучше назвать её прямо.',
        'Talón de Aquiles обозначает уязвимое место сильной в остальном системы. У читателя должна быть понятная опора для сравнения.',
        'A cambio de называет встречное условие уступки. Проверь, ясно ли, кто и что получает.'
      ]
    ],
    fr: [
      [
        'При сообщении о происхождении употребляют être с de. С nous нужна форма sommes.',
        'Числительное deux одинаково для мужского и женского рода. После него существительное стоит во множественном числе.',
        'В обороте il y a глагол avoir сохраняет форму a при любом количестве предметов.',
        'У commencer с il или именем одного человека в настоящем времени окончание e. Перед e буква c уже обозначает звук с.',
        'Неопределённое количество продукта мужского рода перед согласным обозначают с помощью du.',
        'Предлог à и артикль le сливаются в au. Перед la слияния нет.',
        'После личной формы aimer второе действие передаётся инфинитивом. С elle окончание первого глагола e.',
        'Найди подлежащее после глагола. Во множественном числе у глагола на er пишется окончание ent.'
      ],[
        'В passé composé partir требует être. Причастие согласуется с подлежащим, поэтому для женского рода добавь e.',
        'У aller в futur simple основа ir. Для nous добавь ons.',
        'После сравнительного оборота с moins второй объект вводит que. De часто ставят перед числовой границей.',
        'Conditionnel смягчает рекомендацию. Для tu соедини основу devr с окончанием ais.',
        'После модального pouvoir следующий глагол сохраняет форму инфинитива.',
        'Для места, откуда возвращаются, нужен de. В сочетании с le получается du.'
      ],[
        'Imparfait описывает действие, которое уже шло к моменту другого события. Возьми основу lis и окончание ais.',
        'После условия si с imparfait в части результата используй conditionnel présent. Для nous окончание ions.',
        'Il faut que вводит необходимость и требует subjonctif. С tu у faire форма fasses.',
        'Местоимение y заменяет à с неодушевлённым дополнением. En обычно заменяет дополнение с de.',
        'В пассиве причастие согласуется с подлежащим. Проверь женский род и множественное число.'
      ],[
        'Bien que вводит уступку и требует subjonctif. В безличном обороте с il для être нужна форма soit.',
        'В conditionnel passé глагол venir сочетается с être. Причастие согласуется с elle.',
        'Прямое дополнение le предшествует косвенному lui. Вместе они ставятся перед личной формой глагола.',
        'Pourtant показывает, что следующее наблюдение расходится с ожидаемым результатом. Donc вводило бы следствие.',
        'После faire исполнитель может быть не назван. Само действие остаётся в инфинитиве.'
      ],[
        'Il se peut que выражает возможность. Для множественного числа être в subjonctif принимает форму soient.',
        'В обороте encore faut-il инверсия подчёркивает дополнительное необходимое условие. Falloir употребляется с il.',
        'Fermeture называет действие как процесс. Укажи, кто принял решение, если это важно для аргумента.',
        'Mettre les points sur les i означает прояснить спорные моменты. В официальном общении можно сказать clarifier la situation.',
        'Diverger sur вводит конкретный предмет разногласия. Различай предмет спора и источник данных.'
      ],[
        'Литота может выразить одобрение через отрицание противоположного. Для вывода о силе оценки нужен контекст.',
        'Remettre en cause означает поставить под сомнение. Отрицание сохраняет общий принцип при частной оговорке.',
        'Actuellement сжимает оборот о текущем времени в одно слово. Не путай с английским actually.',
        'Pomme de discorde обозначает причину раздора. Для нейтрального протокола подойдёт point de désaccord.',
        'Sous réserve de вводит условие, от которого зависит действие договорённости. Далее укажи конкретную проверку.'
      ]
    ],
    zh: [
      [
        '叫 jiào связывает человека с его именем. Вопросительное слово 什么 ставят на место неизвестной части ответа.',
        '有 yǒu показывает, что у кого-то что-то есть. Порядок такой — владелец, 有, предмет или человек.',
        'Когда предмет уже известен, начни с него. Затем поставь 在 zài и назови место.',
        'Обозначение времени 今天 jīntiān обычно идёт перед действием. Его также можно вынести в начало.',
        'После 想 xiǎng назови желаемое действие. Для напитков подходит 喝 hē.',
        'Для поездки в транспорте используй 坐 zuò перед его названием, затем назови направление движения.',
        'После 喜欢 xǐhuan можно сразу назвать занятие. Дополнительный предлог не нужен.',
        'В вопросе о цене 多少 duōshao означает «сколько», а 钱 qián указывает, что речь идёт о деньгах.'
      ],[
        'Чтобы назвать час, после числа поставь 点 diǎn. Время обычно идёт перед действием.',
        'Между числом и названием книги поставь счётное слово 本 běn.',
        'Сначала назови ориентир. Затем укажи положение относительно него с помощью 旁边 pángbiān.',
        'В сравнении с 比 признак идёт после второго объекта. 冷 lěng означает «холодный».',
        'Частица 过 guo после действия спрашивает, был ли такой опыт хотя бы раз.',
        '因为 yīnwèi вводит причину, а 所以 suǒyǐ связывает с ней следствие.'
      ],[
        'Для отрицания опыта используй 没 с глаголом и частицей 过. Частица остаётся после глагола.',
        'Дополнение 完 wán сразу после действия означает, что оно доведено до конца.',
        'С 把 bǎ известный объект ставится перед действием. В конце укажи результат или новое место.',
        'Если первая часть задаёт условие с 如果, то 就 jiù перед действием связывает с ним результат.',
        'Сравниваемый предмет ставят первым. Затем идут 比 bǐ, второй предмет и признак.'
      ],[
        'После 被 bèi можно назвать исполнителя действия. В начале фразы остаётся объект, с которым что-то произошло.',
        '来 lái направляет движение к говорящему. 去 qù указывало бы движение от него.',
        'В паре 即使…也 результат сохраняется вопреки условию. 也 yě ставится перед сказуемым.',
        'Устойчивое сочетание 对…有影响 обозначает влияние на объект. 影响 yǐngxiǎng здесь существительное.',
        '得 de связывает действие с характеристикой его выполнения. Описание степени идёт после 得.'
      ],[
        'После 不仅 можно добавить более весомый аргумент с 而且 érqiě. При общем подлежащем его достаточно назвать один раз.',
        '鉴于 jiànyú вводит основание для официального решения. Само решение следует дальше.',
        'С 共识 обычно сочетается 达成 dáchéng. Вместе они означают достижение согласия.',
        '被迫 bèipò подчёркивает вынужденный характер действия вследствие внешней причины.',
        '不足以 bù zú yǐ ограничивает силу вывода. Недостаточные доказательства ещё не опровергают гипотезу.'
      ],[
        '特此 tècǐ используется перед 通知 в официальных уведомлениях. В личном сообщении эта формула избыточна.',
        '区别 qūbié называет различие. Сочетание 本质上的 уточняет, что оно принципиальное.',
        '目 mù означает «глаз». В образе один лист заслоняет целую гору, как частность мешает увидеть общую картину.',
        'В конструкции 与其…不如 сначала называют менее желательную альтернативу, затем предпочтительную.',
        '落实 luòshí описывает переход к исполнению согласованного решения. 达成 указывало бы на сам факт достижения договорённости.'
      ]
    ]
  };
})();

// Final speaking/writing briefs in the order of the authored lessons.
(function () {
  'use strict';
  const firstSteps = [
    'Представься новому соседу. Назови имя, расскажи, чем занимаешься, и задай вопрос.',
    'Подпиши семейное фото. Представь двух людей и расскажи, чем они отличаются.',
    'Друг ищет свой рюкзак у тебя дома. Назови комнату и два ориентира.',
    'Согласуй встречу после занятий. Назови два дела, время и свободный промежуток.',
    'Закажи напиток и еду, уточни цену и поблагодари за заказ.',
    'Объясни гостю, как добраться от остановки до твоего дома. Укажи транспорт и ориентир.',
    'Пригласи друга на прогулку и предложи другой план на случай дождя.',
    'В аптеке скажи, как ты себя чувствуешь. Спроси, есть ли нужный товар и сколько он стоит.'
  ];
  window.EDU.briefs = {
    de: [firstSteps, [
      'Напиши открытку из поездки. Расскажи, куда ездил, что увидел и что понравилось. Используй Perfekt.',
      'Перенеси встречу. Объясни причину, предложи две даты и попроси подтвердить одну.',
      'Сравни две квартиры по трём признакам и объясни свой выбор.',
      'Друг жалуется на усталость. Уточни симптомы и дай два простых совета.',
      'На вокзале сообщи о пропущенной пересадке и попроси другой билет.',
      'Ответь на предложение работать по субботам. Укажи причину и предложи альтернативу.'
    ], [
      'Объясни опоздание. Укажи, что произошло ещё до выхода из дома и что случилось по пути.',
      'Опиши потерянную вещь и человека, который её нашёл, через два относительных предложения.',
      'Опиши путь посылки от приёма до выдачи. В двух шагах поставь процесс в центр фразы.',
      'Попроси коллегу о замене. Предложи два варианта с Konjunktiv II.',
      'Объясни рост расходов клуба. Раздели причины, последствия и собственное предложение.'
    ], [
      'Напиши официальное уведомление о ремонте. Укажи, что уже сделано и что ещё должно быть проверено.',
      'Передай позицию мэра через Konjunktiv I и отдели от неё два собственных наблюдения.',
      'Защити проект велодорожки. Признай одно возражение, назови причину и условие поддержки.',
      'Опиши эксперимент глаголами, затем сожми описание для отчёта с помощью номинализации.',
      'Составь письмо о переносе поставки. Объясни причины и последующие действия тремя глаголами из урока.'
    ], [
      'Опиши снижение спроса. Раздели проверенные данные, вероятную причину и слабое предположение.',
      'Откажи в просьбе сначала другу, затем деловому партнёру. Сохрани причину и измени тон.',
      'Обоснуй изменение графика, связав в одном рассуждении условие, уступку и следствие.',
      'Сопоставь мнение очевидца и отчёт о событии. Укажи границу применимости каждого источника.',
      'Расскажи о рабочем конфликте коллеге с двумя идиомами и изложи тот же случай нейтрально.'
    ], [
      'Составь сдержанную и резкую рецензии на одно решение. Поясни, как адресат прочтёт подтекст.',
      'Передай шутку с идиомой иностранному гостю. Предложи функциональную замену и объясни потери.',
      'Сравни два объяснения роста цен. Выяви скрытую предпосылку каждого и предложи проверку.',
      'Отредактируй бюрократическое письмо для жителей. Объясни, какие уточнения нельзя убрать.',
      'Напиши газетную колонку с культурной отсылкой и адаптируй её для читателя без фоновых знаний.'
    ]],
    es: [firstSteps, [
      'Расскажи о вчерашней поездке и одном неожиданном событии. Укажи время каждого действия.',
      'Договорись о поездке. Назови два намерения и задай вопрос о планах собеседника.',
      'Сравни два отеля по цене, расположению и удобству. Объясни свой выбор.',
      'У друга болит горло. Спроси о самочувствии и дай два бытовых совета.',
      'Вежливо попроси сервисную службу изменить заказ, укажи причину и срок.',
      'Сопоставь два детских увлечения с нынешними привычками. Покажи, что изменилось.'
    ], [
      'Опиши обстановку на площади и внезапное событие. Разведи фон и завершённое действие.',
      'Пожелай другу успеха и расскажи, что тебя радует и тревожит в его переезде.',
      'Объясни, как изменился бы твой день, если бы работа начиналась позже.',
      'Составь объявление для посетителей. Опиши правила входа и порядок выдачи документов с se.',
      'Помоги найти пропавшего питомца. Уточни признаки, место и человека, который видел его последним.'
    ], [
      'Предложи сотрудничество. Назови условие, срок и обстоятельство, которое не изменит план.',
      'Оформи отчёт о собрании. Передай принятые решения безлично и укажи ответственных за исполнение.',
      'Объясни, что можно было сделать иначе при отмене рейса и как изменился бы итог.',
      'Ответь на критику городского проекта. Свяжи аргументы и уместно используй одну идиому.',
      'Сократи новость о реформе через номинализацию. Добавь уточнение об адресатах реформы.'
    ], [
      'Оцени прогноз на год. Различи факт, вероятный сценарий и маловероятное исключение.',
      'Напиши обращение к совету города. Начни с сильного аргумента оппонента, затем оспорь предпосылку.',
      'Преобразуй рассказ участника проверки в официальный отчёт. Сохрани ответственность и хронологию.',
      'Передай одну претензию другу и клиенту. Обоснуй, где допустима идиома.',
      'Сопоставь два отчёта об одной школе. Раздели данные, трактовку и собственный вывод.'
    ], [
      'Напиши две версии косвенного отказа с разной степенью категоричности. Объясни роль контекста.',
      'Сопоставь личное свидетельство и статистику. Покажи, в каком смысле они совместимы.',
      'Составь короткую речь. Перестрой ритм и порядок информации для газетной публикации.',
      'Адаптируй метафору из местной прессы для международной аудитории. Обоснуй замену.',
      'Подготовь соглашение арендатора и владельца. Отдели реальные обязательства от общих пожеланий.'
    ]],
    fr: [firstSteps, [
      'Напиши другу о выходных. Расскажи, что сделал и куда ездил, используя avoir и être.',
      'Расскажи о планах на каникулы и уточни, что сделаешь при плохой погоде.',
      'Сравни жизнь в центре и на окраине по трём признакам. Обоснуй выбор.',
      'Ответь другу, который плохо спит. Уточни причину и предложи два изменения режима.',
      'Запроси у работодателя справку. Укажи срок и заверши письмо вежливой формулой.',
      'Составь маршрут гостю города. Укажи транспорт, пересадку и место встречи.'
    ], [
      'Опиши, что происходило в кафе, когда пропал свет, и чем всё закончилось.',
      'Попроси хозяина квартиры о ремонте. Предложи решение на случай, если он занят.',
      'Оцени изменения в школе. Вырази радость, сомнение и необходимость одного действия.',
      'Объясни, кому ты вернул книги и сколько оставил себе. Избегай повторов с помощью местоимений.',
      'Напиши заметку об открытии музея. Укажи выполненные работы и их исполнителей в пассиве.'
    ], [
      'Изложи условия поездки, вырази сомнение и уступку. Проверь выбор наклонения.',
      'Разбери провал проекта. Раздели упущенную возможность в прошлом и последствия сегодня.',
      'Опиши передачу документов. Замени повторяющиеся объекты двумя местоимениями в одной фразе.',
      'Напиши читательский отклик. Свяжи тезис, контраргумент, уступку и итог.',
      'Подготовь отчёт о задержке. Покажи, что было вызвано внешними факторами и что поручили подрядчику.'
    ], [
      'Напиши прогноз по неполным данным. Раздели подтверждённое, вероятное и возможное.',
      'Подготовь выступление о платном въезде в центр. Признай ограничение и ответь на возражение.',
      'Преобразуй устное объяснение задержки в аналитическую записку с номинализациями.',
      'Расскажи о провале переговоров другу и руководителю. Сохрани факты и смени регистр.',
      'Сравни опрос и личный опыт. Опиши границы каждого источника и общий вывод.'
    ], [
      'Напиши отзыв с литотой и покажи два прочтения при разной интонации.',
      'Объедини два спорных тезиса. Сформулируй сильнейшее возражение против собственного вывода.',
      'Перестрой абзац так, чтобы новая информация стала финальным акцентом. Объясни ритмический эффект.',
      'Составь реплику на переговорах с идиомой и её версию для переводчика. Укажи риск неверного понимания.',
      'Подготовь компромисс по бюджету. Зафиксируй взаимные уступки, срок пересмотра и условия выхода.'
    ]],
    zh: [[
      firstSteps[0], firstSteps[1], firstSteps[2], firstSteps[3],
      'Закажи еду и напиток. Уточни количество и попроси ещё одну порцию.',
      firstSteps[5], firstSteps[6], firstSteps[7]
    ], [
      'Опиши утро в учебный день. Укажи три времени и порядок действий.',
      'Составь диалог в магазине. Укажи количество двух товаров со счётными словами и уточни цену.',
      'Объясни путь от станции к магазину. Укажи поворот и ориентир.',
      'Расскажи, как изменилась погода и как ты себя чувствуешь. Предложи новый план.',
      'Расскажи о месте, где уже бывал, и о конкретном действии во вчерашней поездке.',
      'Выбери одно из двух мест для встречи. Назови причину и спроси мнение друга.'
    ], [
      'Сравни свой первый и недавний визит в город. Покажи опыт и произошедшее изменение.',
      'Сообщи, что закончил читать, что понял и чего найти не удалось. Покажи результат действия.',
      'Попроси соседа навести порядок. Скажи, куда положить три вещи с помощью 把.',
      'Дай инструкцию по регистрации. Укажи условие и последовательность действий.',
      'Сравни две школы и поясни, по какому признаку одна подходит тебе больше.'
    ], [
      'Опиши, что произошло с посылкой и кем было совершено действие. Употреби 被.',
      'Объясни курьеру, что нужно принести наверх и что вынести из комнаты. Выбери точку отсчёта.',
      'Предложи план мероприятия. Назови обязательное условие и объясни, что произойдёт даже при дожде.',
      'Защити идею гибкого графика. Подкрепи аргумент примером и ответь на возражение.',
      'Опиши освоение нового навыка. Передай степень трудности и достигнутый результат.'
    ], [
      'Напиши ответ участнику дискуссии. Свяжи уступку, причину и ограниченный вывод.',
      'Составь уведомление об изменении срока. Укажи основание, адресатов и требуемые действия.',
      'Расскажи о командном проекте с двумя устойчивыми сочетаниями. Объясни их смысл в контексте.',
      'Разбери задержку поставки. Отдели исходное условие, непосредственную причину и косвенное следствие.',
      'Сопоставь два сообщения о качестве воздуха. Объясни расхождение и предложи способ проверки.'
    ], [
      'Составь официальное уведомление о приёме заявок. Укажи основание, срок и действие для опоздавших.',
      'Сравни два близких термина из урока в аналитической записке. Приведи контекст, где замена меняет смысл.',
      'Используй чэнъюй в выступлении и раскрой его образ для аудитории без культурного контекста.',
      'Сравни дешёвый и надёжный планы. Признай сильную сторону первого и сформулируй оговорку к выбору.',
      'Составь резюме переговоров для руководства. Укажи общую позицию, разногласия, риски и следующий шаг.'
    ]]
  };
})();

// Shared client/server answer semantics. Preserve meaningful accents, apostrophes and case tasks.
(function () {
  'use strict';
  const EDU = window.EDU = window.EDU || {};
  function normalize(value, caseSensitive = false) {
    const clean = String(value ?? '').normalize('NFKC')
      .replace(/[’‘ʼ＇]/g, "'").replace(/[^\p{L}\p{M}\p{N}']/gu, ' ')
      .replace(/\s+/g, ' ').trim()
      .replace(/(\p{Script=Han}) (?=\p{Script=Han})/gu, '$1');
    return caseSensitive ? clean : clean.toLowerCase();
  }
  function matches(exercise, response) {
    const key = value => normalize(value, !!exercise.caseSensitive);
    if (exercise.type === 'matching') {
      const pairs = exercise.pairs;
      return Array.isArray(pairs) && pairs.length > 0 && !!response &&
        typeof response === 'object' && !Array.isArray(response) &&
        Object.keys(response).length === pairs.length &&
        pairs.every(pair => Object.hasOwn(response, pair.left) &&
          typeof response[pair.left] === 'string' && key(response[pair.left]) === key(pair.right));
    }
    const value = exercise.type === 'word_order' && Array.isArray(response) ? response.join(' ') : response;
    const accepted = [exercise.answer, ...(Array.isArray(exercise.accept) ? exercise.accept : [])];
    return typeof value === 'string' && !!key(value) && accepted.some(answer => key(value) === key(answer));
  }
  function countText(text, language) {
    const han = String(text).match(/\p{Script=Han}/gu) || [];
    if (language === 'zh') return han.length;
    return (String(text).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
  }
  EDU.answers = { normalize, matches, countText };

})();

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

// Each case contains a brief, a comprehension test and a four-turn exchange.
// Brackets align teachable chunks across languages. Keep case order stable for saved lessons.
(function () {
  'use strict';
  const EDU = window.EDU;
  const cases = `
Пересадка на поезд|Объясни, почему ты опоздал, и уточни условия обмена билета.|Свяжи причину с последствием. При уточнении условий отдели цену билета от доплаты.|Что нужно выяснить перед обменом?|Нужна ли доплата|Где находится автобус|Кто отменил поезд
Вы [опоздали на поезд]?|Да, [автобус] пришёл [слишком поздно].|Я могу [обменять] ваш билет.|[Нужно ли мне] [доплатить]?
Did you [miss the train]?|Yes, [the bus] arrived [too late].|I can [exchange] your ticket.|[Do I have to] [pay extra]?
Haben Sie [den Zug verpasst]?|Ja, [der Bus] kam [zu spät].|Ich kann Ihre Fahrkarte [umtauschen].|[Muss ich] [etwas dazuzahlen]?
¿Ha [perdido el tren]?|Sí, [el autobús] llegó [demasiado tarde].|Puedo [cambiar] su billete.|¿[Tengo que] [pagar un suplemento]?
Vous avez [raté le train] ?|Oui, [le bus] est arrivé [trop tard].|Je peux [échanger] votre billet.|[Dois-je] [payer un supplément] ?
您[没赶上火车]吗？|对，[公共汽车]来得[太晚了]。|我可以帮您[改签]。|[我需要][多付钱]吗？

Квартира и ремонт|Сообщи хозяину о поломке и договорись о времени визита.|Укажи, с какого момента длится проблема. Если время неудобно, предложи конкретную замену.|О чём ещё нужно договориться?|О времени после шести|Об оплате за вчера|О дате переезда
Что [сломалось]?|[Со вчерашнего дня] нет [горячей воды].|Можно зайти [в полдень]?|[Я работаю] до пяти. [После шести] можно?
What [broke]?|We've had no [hot water] [since yesterday].|Can I come by [at noon]?|[I work] until five. Is [after six] possible?
Was ist [kaputt]?|[Seit gestern] haben wir kein [warmes Wasser].|Kann ich [um zwölf Uhr mittags] vorbeikommen?|[Ich arbeite] bis fünf. Geht es [nach sechs]?
¿Qué se ha [estropeado]?|[Desde ayer] no tenemos [agua caliente].|¿Puedo pasar [al mediodía]?|[Trabajo] hasta las cinco. ¿Podría ser [después de las seis]?
Qu’est-ce qui est [en panne] ?|[Depuis hier], nous n’avons plus [d’eau chaude].|Je peux passer [à midi] ?|[Je travaille] jusqu’à cinq heures. Est-ce possible [après six heures] ?
什么东西[坏了]？|[从昨天开始]就没有[热水]了。|我[中午]来可以吗？|[我工作]到五点。[六点以后]可以吗？

Запись в поликлинику|Перенеси приём и спроси, что взять с собой.|Сначала отклони предложенное время, затем назови удобное. В конце проверь, какие документы нужны.|Какое время подходит пациенту?|Утро пятницы|Утро среды|Любой вечер
Вам подходит [среда]?|[К сожалению], я могу только [в пятницу утром].|Есть [свободное время] в девять.|[Мне взять с собой] [паспорт]?
Does [Wednesday] suit you?|[Unfortunately], I'm only free [on Friday morning].|There's [an opening] at nine.|[Should I bring] [my passport]?
Passt Ihnen [Mittwoch]?|[Leider] kann ich nur [am Freitagmorgen].|Um neun ist [ein Termin frei].|[Soll ich] [meinen Pass] mitbringen?
¿Le viene bien [el miércoles]?|[Por desgracia], solo puedo [el viernes por la mañana].|Hay [un hueco] a las nueve.|¿[Debo llevar] [mi pasaporte]?
[Mercredi] vous convient ?|[Malheureusement], je suis libre uniquement [vendredi matin].|Il y a [un créneau] à neuf heures.|[Dois-je apporter] [mon passeport] ?
[星期三]您方便吗？|[很抱歉]，我只有[星期五上午]有空。|九点有[空位]。|[我要带][护照]吗？

Ошибка в заказе|Объясни, чем полученный товар отличается от заказа, и выбери способ возврата.|Противопоставь заказ и доставку. Назови причину, по которой обмен тебе не подходит.|Почему покупатель просит вернуть деньги?|Он уезжает завтра|Нет нужного размера|Цена изменилась
Что [вам доставили]?|Я заказал [синие туфли], [но получил] чёрные.|Хотите [обменять их]?|[Лучше верните деньги], [я завтра уезжаю].
What [was delivered to you]?|I ordered [blue shoes] [but got] black ones.|Would you like to [exchange them]?|[I'd prefer a refund] because [I'm leaving tomorrow].
Was [wurde Ihnen geliefert]?|Ich habe [blaue Schuhe] bestellt, [aber] schwarze bekommen.|Möchten Sie [sie umtauschen]?|[Ich hätte lieber mein Geld zurück], denn [ich fahre morgen weg].
¿Qué [le han entregado]?|Pedí [zapatos azules], [pero recibí] unos negros.|¿Quiere [cambiarlos]?|[Prefiero un reembolso] porque [mañana me voy].
Qu’est-ce qu’on [vous a livré] ?|J’ai commandé [des chaussures bleues], [mais j’ai reçu] des noires.|Voulez-vous [les échanger] ?|[Je préfère un remboursement], car [je pars demain].
他们[给您送了]什么？|我订了[蓝色的鞋]，[可是收到的]是黑色的。|您想[换货]吗？|[还是退款吧]，[我明天要走了]。

Планы на выходные|Предложи запасной план на случай дождя и выбери место встречи.|Условие касается будущего. Покажи, что обсуждаешь возможный дождь, не утверждая, что он уже идёт.|Что зависит от погоды?|Поход в музей|Существование станции|Наличие часов
А если [пойдёт дождь]?|[В таком случае] пойдём [в музей].|[Где встретимся]?|[Перед вокзалом], [под часами].
What if [it rains]?|[In that case], let's go [to the museum].|[Where shall we meet]?|[Outside the station], [under the clock].
Was machen wir, wenn [es regnet]?|[In dem Fall] gehen wir [ins Museum].|[Wo treffen wir uns]?|[Vor dem Bahnhof], [unter der Uhr].
¿Y si [llueve]?|[En ese caso], vamos [al museo].|¿[Dónde quedamos]?|[Delante de la estación], [debajo del reloj].
Et s’il [pleut] ?|[Dans ce cas], allons [au musée].|[Où est-ce qu’on se retrouve] ?|[Devant la gare], [sous l’horloge].
要是[下雨]呢？|[那样的话]，我们就去[博物馆]吧。|[在哪儿见面]？|[车站前面]，[钟下面]。

Переговоры о сроках|Напиши клиенту, что успеешь подготовить к среде, и уточни условие полной поставки.|Раздели твёрдое обещание и условный срок. Поставь оговорку рядом с той частью работы, к которой она относится.|Что обещано без дополнительных условий?|Черновик к среде|Полный отчёт к среде|Перевод к понедельнику
Весь отчёт будет [к среде]?|[Черновик] будет готов, [а вот перевод] займёт больше времени.|Когда вы пришлёте [полную версию]?|[К пятнице], [при условии, что] мы получим данные сегодня.
Will the whole report be ready [by Wednesday]?|[The draft] will be ready, [but the translation] will take longer.|When will you send [the full version]?|[By Friday], [provided that] we get the data today.
Wird der gesamte Bericht [bis Mittwoch] fertig?|[Der Entwurf] wird fertig, [die Übersetzung hingegen] dauert länger.|Wann schicken Sie [die vollständige Fassung]?|[Bis Freitag], [vorausgesetzt], wir bekommen die Daten heute.
¿Estará listo todo el informe [para el miércoles]?|[El borrador] estará listo, [pero la traducción] llevará más tiempo.|¿Cuándo enviará [la versión completa]?|[Para el viernes], [siempre que] recibamos los datos hoy.
Tout le rapport sera prêt [pour mercredi] ?|[Le brouillon] sera prêt, [mais la traduction] prendra plus de temps.|Quand enverrez-vous [la version intégrale] ?|[D’ici vendredi], [à condition que] nous recevions les données aujourd’hui.
整份报告[周三之前]能完成吗？|[初稿]没问题，[但翻译]还需要一些时间。|您什么时候发[完整版]？|[周五之前]，[前提是]我们今天能拿到数据。

Собеседование и инициатива|Опиши сложную ситуацию на работе, своё действие и измеримый результат.|Для ответа на собеседовании свяжи проблему с действием. Сравни показатели в одних единицах за сопоставимые периоды.|Что изменилось вдвое?|Время ожидания|Число сотрудников|Число заявок
С какой [трудностью] вы столкнулись?|[Заявки] терялись, поэтому я ввёл [общий журнал].|Как вы [измерили результат]?|[Время ожидания] [сократилось вдвое] за месяц.
What [difficulty] did you encounter?|[Requests] were getting lost, so I introduced [a shared log].|How did you [measure the outcome]?|[Waiting times] [fell by half] in a month.
Auf welche [Schwierigkeit] sind Sie gestoßen?|[Anfragen] gingen verloren, deshalb führte ich [ein gemeinsames Protokoll] ein.|Wie haben Sie [das Ergebnis gemessen]?|[Die Wartezeit] [halbierte sich] innerhalb eines Monats.
¿Con qué [dificultad] se encontró?|[Las solicitudes] se perdían, así que introduje [un registro compartido].|¿Cómo [midió el resultado]?|[El tiempo de espera] [se redujo a la mitad] en un mes.
Quelle [difficulté] avez-vous rencontrée ?|[Les demandes] se perdaient, j’ai donc instauré [un registre commun].|Comment avez-vous [mesuré le résultat] ?|[Le temps d’attente] [a diminué de moitié] en un mois.
您遇到了什么[困难]？|[申请]经常丢失，所以我建立了[共享登记表]。|您如何[衡量效果]？|[等待时间]在一个月内[缩短了一半]。

Обсуждение городского проекта|Предложи компромисс между тишиной ночью и доступностью транспорта.|Сначала признай пользу чужого решения. Назови конкретную группу, которой оно может помешать, и предложи исключение.|Кому особенно нужен компромисс?|Тем, кто работает ночью|Водителям такси днём|Туристам летом
Стоит ли [отменить ночной автобус]?|[Хотя] станет тише, [работники ночной смены] останутся без транспорта.|Какое [решение] вы предлагаете?|[Сохранить] два рейса и [изменить маршрут].
Should we [cancel the night bus]?|[Although] it would be quieter, [night workers] would lose their ride.|What [solution] do you suggest?|[Keep] two services and [change the route].
Sollten wir [den Nachtbus abschaffen]?|[Obwohl] es ruhiger wäre, hätten [Nachtschichtarbeiter] keine Verbindung mehr.|Welche [Lösung] schlagen Sie vor?|Zwei Fahrten [beibehalten] und [die Strecke ändern].
¿Deberíamos [suprimir el autobús nocturno]?|[Aunque] habría menos ruido, [los trabajadores del turno de noche] se quedarían sin transporte.|¿Qué [solución] propone?|[Mantener] dos servicios y [cambiar la ruta].
Faut-il [supprimer le bus de nuit] ?|[Même si] ce serait plus calme, [les travailleurs de nuit] se retrouveraient sans transport.|Quelle [solution] proposez-vous ?|[Maintenir] deux départs et [modifier le trajet].
应该[取消夜班公交车]吗？|[虽然]会更安静，但[上夜班的人]就没车坐了。|您有什么[解决办法]？|[保留]两个班次，同时[调整路线]。

Спорный счёт|Оспорь лишнее списание и попроси письменное подтверждение возврата.|В официальном обращении приведи проверяемый факт. В просьбе назови документ, срок и способ ответа.|Какого подтверждения ждёт клиент?|Письменного до понедельника|Устного при встрече|Нового счёта за месяц
Почему вы [оспариваете счёт]?|Плата за [одну и ту же услугу] была списана [дважды].|Мы можем [вернуть разницу].|[Прошу подтвердить] это [письменно] до понедельника.
Why are you [disputing the bill]?|I was charged [twice] for [the same service].|We can [refund the difference].|[Please confirm] this [in writing] by Monday.
Warum [beanstanden Sie die Rechnung]?|Mir wurde [dieselbe Leistung] [zweimal] berechnet.|Wir können [die Differenz erstatten].|[Bitte bestätigen Sie] das bis Montag [schriftlich].
¿Por qué [impugna la factura]?|Me cobraron [dos veces] por [el mismo servicio].|Podemos [devolver la diferencia].|[Le ruego que confirme] esto [por escrito] antes del lunes.
Pourquoi [contestez-vous la facture] ?|On m’a facturé [deux fois] [le même service].|Nous pouvons [rembourser la différence].|[Veuillez confirmer] cela [par écrit] avant lundi.
您为什么[对账单有异议]？|[同一项服务]被扣了[两次]费。|我们可以[退还差额]。|[请您]在周一前[书面]确认此事。

Условие в договоре|Ответь арендодателю, при каких условиях ты продлишь договор, и запроси поправку.|Различай согласие, уже вступившее в силу, и намерение согласиться в будущем. Не оставляй срок действия условия неясным.|Что требуется до подписания?|Зафиксировать цену на год|Сразу заплатить за два года|Расторгнуть договор
Вы готовы [продлить договор]?|[Только если] [арендная плата] останется прежней на год.|Достаточно [устной договорённости]?|[Я бы предпочёл] [внести это в договор].
Are you ready to [renew the lease]?|[Only if] [the rent] stays the same for a year.|Is [a verbal agreement] enough?|[I'd prefer] [to put it in the contract].
Möchten Sie [den Mietvertrag verlängern]?|[Nur wenn] [die Miete] ein Jahr lang gleich bleibt.|Genügt [eine mündliche Vereinbarung]?|[Ich würde es vorziehen], [das im Vertrag festzuhalten].
¿Desea [renovar el contrato]?|[Solo si] [el alquiler] se mantiene un año sin cambios.|¿Basta con [un acuerdo verbal]?|[Preferiría] [incluirlo en el contrato].
Souhaitez-vous [renouveler le bail] ?|[Seulement si] [le loyer] reste inchangé pendant un an.|[Un accord verbal] suffit-il ?|[Je préférerais] [l’inscrire dans le contrat].
您愿意[续签合同]吗？|[只有][租金]一年内保持不变，我才愿意。|[口头约定]够吗？|[我更希望][把这一点写进合同]。

Причина или совпадение|Подготовь записку о росте продаж. Раздели наблюдение и гипотезу, предложи проверку.|Последовательность событий допускает несколько объяснений. Укажи фактор, который мог измениться одновременно, и подбери контрольную группу.|Почему вывод о рекламе преждевременен?|Одновременно изменились цены|Продажи упали|Кампанию отменили
Рост продаж [вызван рекламой]?|[Не обязательно], [цены тоже снизились].|Как [отделить эффект] рекламы?|[Сравним] магазины [без рекламной кампании].
Did [advertising cause] the rise in sales?|[Not necessarily], [prices also fell].|How do we [isolate the effect] of advertising?|[Let's compare] stores [without a campaign].
Ist der Umsatzanstieg [auf Werbung zurückzuführen]?|[Nicht unbedingt], [die Preise sind ebenfalls gesunken].|Wie können wir [den Werbeeffekt isolieren]?|[Vergleichen wir] die Filialen [ohne Werbekampagne].
¿El aumento de las ventas [se debe a la publicidad]?|[No necesariamente], [también bajaron los precios].|¿Cómo podemos [aislar el efecto] de la publicidad?|[Comparemos] las tiendas [sin campaña publicitaria].
La hausse des ventes [est-elle due à la publicité] ?|[Pas forcément], [les prix ont aussi baissé].|Comment [isoler l’effet] de la publicité ?|[Comparons] les magasins [sans campagne publicitaire].
销量增长是[广告带来的]吗？|[不一定]，[价格也下降了]。|怎样[单独衡量]广告的效果？|[我们来比较一下][没有开展广告活动的]门店。

Границы опроса|Отредактируй заголовок опроса и объясни, кого могла пропустить выборка.|Число ответов и представительность измеряют разные вещи. Уточни, кто мог увидеть приглашение и к кому применим вывод.|О ком можно говорить увереннее всего?|Об ответивших подписчиках|Обо всех горожанах|Только о тех, кто не читает рассылку
[Большинство жителей] поддерживает план?|[Судя по ответам], [сторонники преобладают].|Как [отбирали участников]?|[Анкету] получили [только подписчики].
Do [most residents] support the plan?|[Judging by the responses], [supporters are in the majority].|How [were participants selected]?|[The survey] went [only to subscribers].
Befürworten [die meisten Einwohner] den Plan?|[Den Antworten nach] [sind die Befürworter in der Mehrheit].|Wie [wurden die Teilnehmer ausgewählt]?|[Den Fragebogen] erhielten [nur Abonnenten].
¿Apoya el plan [la mayoría de los vecinos]?|[A juzgar por las respuestas], [predominan los partidarios].|¿Cómo [se seleccionó a los participantes]?|[El cuestionario] se envió [solo a los suscriptores].
[La majorité des habitants] soutient-elle le projet ?|[À en juger par les réponses], [les partisans sont majoritaires].|Comment [les participants ont-ils été choisis] ?|[Le questionnaire] a été envoyé [aux seuls abonnés].
[大多数居民]都支持该计划吗？|[从答复来看]，[支持者占多数]。|参与者是怎么[选出来的]？|[问卷]发给了[订阅者]，其他人没收到。

Посредничество в конфликте|Составь протокол разногласий. Отдели факт задержки от оценки намерений и предложи общую договорённость.|Приписывание умысла усиливает конфликт. Опиши наблюдаемое действие, его последствия и следующий шаг с конкретным сроком.|Какой вывод нельзя сделать из задержки?|Коллеги действовали намеренно|Уведомление пришло поздно|Стороны обсуждают срок
Они [намеренно] нас исключили?|[Пока ясно лишь одно] — нас [поздно уведомили].|Как [избежать повторения]?|[Договоримся] предупреждать [за двое суток].
Did they [deliberately] leave us out?|[All we know so far] is that we [were notified late].|How can we [prevent a recurrence]?|[Let's agree] to give [two days' notice].
Haben sie uns [absichtlich] ausgeschlossen?|[Bislang wissen wir nur], dass wir [zu spät informiert wurden].|Wie können wir [eine Wiederholung vermeiden]?|[Vereinbaren wir] eine Frist [von zwei Tagen] für die Benachrichtigung.
¿Nos excluyeron [deliberadamente]?|[Lo único que sabemos] es que [nos avisaron tarde].|¿Cómo podemos [evitar que se repita]?|[Acordemos] avisar [con dos días de antelación].
Nous ont-ils [délibérément] écartés ?|[Tout ce que nous savons], c’est que nous [avons été prévenus tard].|Comment [éviter que cela se reproduise] ?|[Convenons] de prévenir [deux jours à l’avance].
他们是[故意]把我们排除在外的吗？|[目前只能确定一点]，我们[收到通知太晚了]。|如何[避免重蹈覆辙]？|[我们约定][提前两天]通知吧。

Перевод для неспециалиста|Перепиши заключение о риске для пациента. Покажи исходную и конечную частоту, сохрани точность.|Относительное изменение без исходного числа вводит в заблуждение. У двух частот должен быть один знаменатель и один срок наблюдения.|На сколько случаев из тысячи снизился риск?|На один|На пятьсот|На сто
Что значит [снижение на половину]?|[Вместо двух случаев] наблюдается один [на тысячу].|Это [исключает риск]?|[Риск сохраняется], [хотя он стал меньше].
What does [a fifty per cent reduction] mean?|[Instead of two cases], we see one [per thousand].|Does that [eliminate the risk]?|[The risk remains], [although it is lower].
Was bedeutet [eine Halbierung]?|[Statt zweier Fälle] beobachten wir einen [pro Tausend].|Ist damit [das Risiko ausgeschlossen]?|[Das Risiko bleibt bestehen], [auch wenn es geringer ist].
¿Qué supone [una reducción a la mitad]?|[En lugar de dos casos], observamos uno [por cada mil].|¿Eso [elimina el riesgo]?|[El riesgo persiste], [aunque es menor].
Que signifie [une réduction de moitié] ?|[Au lieu de deux cas], on en observe un [pour mille].|Cela [élimine-t-il le risque] ?|[Le risque subsiste], [même s’il est moindre].
[减少一半]是什么意思？|[原来有两例]，现在每[一千人中]只有一例。|这就能[消除风险]吗？|[风险依然存在]，[尽管有所降低]。

Степень уверенности в прогнозе|Составь публичный прогноз открытия моста. Укажи неопределённость и условие пересмотра срока.|Различай наиболее вероятный сценарий и обязательство. Сообщи, какое новое свидетельство изменит прогноз.|При каком условии придётся пересмотреть срок?|Если проверка выявит трещины|Если открытие состоится в мае|Если проверка закончится досрочно
Вы [гарантируете] открытие в мае?|[На данный момент] май [наиболее вероятен].|Что может [сдвинуть срок]?|[Если проверка выявит трещины], [открытие отложат].
Can you [guarantee] a May opening?|[As things stand], May [is most likely].|What could [push the date back]?|[If the inspection reveals cracks], [the opening will be postponed].
[Können Sie garantieren], dass die Eröffnung im Mai stattfindet?|[Nach heutigem Stand] ist der Mai [am wahrscheinlichsten].|Was könnte [den Termin verschieben]?|[Sollte die Prüfung Risse ergeben], [wird die Eröffnung verschoben].
¿[Garantiza] la apertura en mayo?|[Por ahora], mayo [es lo más probable].|¿Qué podría [retrasar la fecha]?|[Si la inspección revela grietas], [se aplazará la apertura].
[Garantissez-vous] une ouverture en mai ?|[En l’état actuel des choses], mai [reste le plus probable].|Qu’est-ce qui pourrait [repousser la date] ?|[Si le contrôle révèle des fissures], [l’ouverture sera reportée].
您能[保证]五月开放吗？|[就目前而言]，五月[最有可能]。|什么情况会[导致延期]？|[如果检查发现裂缝]，[开放时间将会推迟]。

Ирония в рецензии|Напиши две версии рецензии, ироническую и нейтральную. Объясни, откуда читатель считывает оценку.|Проверь, совместима ли буквальная похвала с описанными фактами. В нейтральной версии сохрани факты и назови последствие прямо.|На чём держится ирония?|Похвала противоречит трёхчасовой задержке|Встречу провели раньше срока|Собеседники обсуждают стоимость
Вы [восхищены] их пунктуальностью?|[Безусловно], мы ждали [всего три часа].|Как сказать это [без иронии]?|[Из-за задержки] [обсуждение пришлось сократить].
Do you [admire] their punctuality?|[Absolutely], we waited [a mere three hours].|How would you put that [without irony]?|[Owing to the delay], [the discussion had to be cut short].
[Bewundern Sie] ihre Pünktlichkeit?|[Selbstverständlich], wir haben [gerade einmal drei Stunden] gewartet.|Wie klänge das [ohne Ironie]?|[Wegen der Verzögerung] [musste die Aussprache verkürzt werden].
¿[Admira] su puntualidad?|[Desde luego], esperamos [apenas tres horas].|¿Cómo lo diría [sin ironía]?|[A raíz del retraso], [hubo que acortar el debate].
[Admirez-vous] leur ponctualité ?|[Bien entendu], nous avons attendu [à peine trois heures].|Comment le dire [sans ironie] ?|[En raison du retard], [il a fallu écourter le débat].
您[欣赏]他们的守时吗？|[当然]，我们[才等了三个小时]。|[不用反讽]该怎么说？|[由于延误]，[讨论时间不得不缩短]。

Оговорка в публичном обещании|Отредактируй обещание о бесплатном доступе. Покажи, как место ограничителя меняет круг получателей.|Уточни, к чему относится ограничение — ко времени, виду услуги или категории посетителей. Проверь смысл на пограничном примере.|Кто вправе рассчитывать на бесплатный вход?|Все по воскресеньям|Только студенты каждый день|Все без ограничения по дням
Музей станет [бесплатным для всех]?|[Да, но только по воскресеньям], [независимо от возраста].|Как [снять двусмысленность]?|[Каждое воскресенье] [вход свободный] для всех посетителей.
Will the museum be [free for everyone]?|[Yes, but only on Sundays], [regardless of age].|How do we [remove the ambiguity]?|[Every Sunday], [admission is free] for all visitors.
Ist der Museumsbesuch [für alle kostenlos]?|[Ja, aber nur sonntags], [unabhängig vom Alter].|Wie lässt sich [die Mehrdeutigkeit beseitigen]?|[Jeden Sonntag] ist der Eintritt für alle Besucher [frei].
¿Será el museo [gratuito para todos]?|[Sí, pero solo los domingos], [sin distinción de edad].|¿Cómo [despejar la ambigüedad]?|[Todos los domingos], [la entrada es gratuita] para todos los visitantes.
Le musée sera-t-il [gratuit pour tous] ?|[Oui, mais le dimanche seulement], [quel que soit l’âge].|Comment [lever l’ambiguïté] ?|[Chaque dimanche], [l’entrée est libre] pour tous les visiteurs.
博物馆将[对所有人免费]吗？|[是的，但仅限周日]，[不分年龄]。|如何[消除歧义]？|[每逢周日]，所有参观者均可[免费入馆]。

Исправление цитаты|Напиши редакционное уточнение. Восстанови пропущенное условие и объясни, как оно меняет смысл цитаты.|Цитата может быть дословной и всё же искажать позицию говорящего. Верни условие, от которого зависит согласие.|Какой смысл исказило сокращение?|Условное согласие стало безоговорочным|Отказ превратился в вопрос|Сумма уже была одобрена
Вы сказали [«Я поддержу проект»]?|[Фраза оборвана] на словах [«если расходы»].|Как звучала [полная реплика]?|[Я поддержу проект], [если расходы не превысят смету].
Did you say [“I will back the project”]?|[The quotation breaks off] at [“if costs”].|What was [the full statement]?|[I will back the project] [if costs stay within budget].
Sagten Sie [„Ich werde das Projekt unterstützen“]?|[Das Zitat bricht] bei [„sofern die Kosten“] ab.|Wie lautete [die vollständige Aussage]?|[Ich werde das Projekt unterstützen], [sofern die Kosten im Rahmen des Budgets bleiben].
¿Dijo [«Apoyaré el proyecto»]?|[La cita se interrumpe] en [«si los gastos»].|¿Cuál fue [la declaración íntegra]?|[Apoyaré el proyecto] [si los gastos no superan el presupuesto].
Avez-vous dit [« Je soutiendrai le projet »] ?|[La citation s’arrête] aux mots [« si les dépenses »].|Quelle était [la déclaration complète] ?|[Je soutiendrai le projet] [si les dépenses ne dépassent pas le budget].
您说过[“我会支持这个项目”]吗？|[引文]到[“如果开支”]就被截断了。|[原话]是什么？|[我会支持这个项目]，[前提是开支不超出预算]。

Дипломатический отказ|Напиши отказ партнёру в двух регистрах. Оставь возможность вернуться к переговорам, не обещая сделки.|Похвала перед отказом защищает отношения. Проверь, не превращает ли вежливое завершение письма возможность в обещание.|Какое решение принято сейчас?|Предложение отклонено в текущем виде|Договор уже заключён|Согласована дата подписания
Мы можем [считать вопрос решённым]?|[При всей привлекательности идеи] мы [не готовы принять эти условия].|Это [окончательный отказ]?|[Переговоры возможны], [если пересмотреть гарантии].
Can we [consider the matter settled]?|[For all its merits], we [cannot accept the proposal on these terms].|Is that [a definitive refusal]?|[Talks could resume] [if the guarantees were revised].
Können wir [die Sache als erledigt betrachten]?|[Bei allen Vorzügen des Vorschlags] [können wir diesen Bedingungen nicht zustimmen].|Ist das [eine endgültige Absage]?|[Weitere Gespräche wären denkbar], [sofern die Garantien überarbeitet würden].
¿Podemos [dar el asunto por zanjado]?|[Pese al atractivo de la idea], [no podemos aceptar estas condiciones].|¿Es [una negativa definitiva]?|[Cabría retomar el diálogo] [si se revisaran las garantías].
Peut-on [tenir l’affaire pour conclue] ?|[Si séduisante que soit l’idée], nous [ne saurions accepter ces conditions].|Est-ce [un refus définitif] ?|[Les pourparlers pourraient reprendre] [si les garanties étaient revues].
能否[就此定案]？|[尽管构想颇具吸引力]，我们仍[无法接受这些条件]。|这是[最终的拒绝]吗？|[谈判仍有可能重启]，[前提是重新审议担保条款]。

Ответственность и залог|Сравни две версии публичного извинения. Верни действующее лицо и сформулируй проверяемое обязательство.|Безличная фраза может скрыть того, кто принимал решение. Назови ответственного, ущерб и действие с явным сроком.|Что добавляет последняя реплика?|Исполнителя и срок исправления|Объяснение причины сбоя|Отказ признавать ошибку
Вам достаточно фразы [«Были допущены ошибки»]?|[Она умалчивает] о том, [кто принял решение].|Что следует [признать публично]?|[Мы ошибочно отклонили заявки] и [рассмотрим их повторно до пятницы].
Is [“Mistakes were made”] sufficient?|[It glosses over] [who took the decision].|What should we [acknowledge publicly]?|[We wrongly rejected the applications] and [will reconsider them by Friday].
Genügt Ihnen [„Es wurden Fehler gemacht“]?|[Das verschweigt], [wer die Entscheidung getroffen hat].|Was sollten wir [öffentlich einräumen]?|[Wir haben die Anträge zu Unrecht abgelehnt] und [werden sie bis Freitag erneut prüfen].
¿Le basta con [«Se cometieron errores»]?|[Esa frase oculta] [quién tomó la decisión].|¿Qué deberíamos [reconocer públicamente]?|[Rechazamos indebidamente las solicitudes] y [volveremos a examinarlas antes del viernes].
[« Des erreurs ont été commises »] vous suffit-il ?|[Cette formule passe sous silence] [qui a pris la décision].|Que devrions-nous [reconnaître publiquement] ?|[Nous avons rejeté les demandes à tort] et [les réexaminerons d’ici vendredi].
您觉得[“工作中出现了失误”]就够了吗？|[这种说法回避了][究竟是谁作出决定]的问题。|我们应该[公开承认]什么？|[我们错误地驳回了申请]，[将在周五前重新审核]。`.trim().split(/\n\s*\n/);

  // Longer sources for close reading and the independent assessment.
  const articles = [
    "When the bakery introduced its first radio advertisement in May, the manager promised to share the figures with staff. By June, the number of loaves sold each morning had risen by a third. The advertising agency asked to feature the bakery in its next brochure. Before signing, the manager checked her diary. On the very day the advertisement went out, a cheaper supplier had enabled her to cut the price of bread. Two other branches had made the same price cut but had been outside the reach of the local radio station. Neither branch had yet submitted its sales figures.",
    "An editor proposed the headline ‘Town backs new waterfront’ after a reader survey attracted more than a thousand responses. Almost three quarters of those who replied favoured the plans. A reporter asked whether the team had approached anyone on the waterfront itself. It turned out that the invitation had appeared exclusively in a newsletter sent to paying subscribers. Neighbours who had organised a petition against the scheme tended to rely on free local papers. There was no evidence that any response had been counted twice. The editor kept the figures but agreed to narrow the claim made in the headline.",
    "Minutes from a planning meeting show that the design team received an invitation seventeen minutes before the vote. The team had been expected to prepare a cost estimate, which would have taken at least an hour. Its manager accused the organisers of deliberately excluding her staff. The organisers produced a draft invitation dated the previous week but could find no record of when it had been sent. Rather than settle the question of motive, the chair asked both sides to agree on a minimum notice period. They proposed two full days, with an explicit request for confirmation of receipt.",
    "A leaflet about a preventive treatment stated that the risk of a particular complication had been cut in half. Several patients understood this to mean that fifty people in every hundred would avoid the complication. The clinic therefore added a table. Among a thousand people receiving standard care, two experienced the complication during the year. Among a thousand receiving the new treatment, one did. Both groups had been observed for the same length of time. The leaflet now presents both frequencies before giving the relative reduction. It also makes clear that the figures describe groups and cannot predict any one patient's outcome.",
    "The council has pencilled in May for the opening of the new footbridge. Several traders have already ordered extra stock for the proposed opening weekend, treating the date printed in the council newsletter as a firm commitment. The project engineer is less certain. Although the last section of the deck has now been fitted, the joints have yet to be inspected under load. If the inspection reveals cracks, the bridge will remain closed while the affected sections are replaced. No alternative date has been set. The engineer has asked the council to publish an update as soon as the inspection report arrives.",
    "The programme promised an evening devoted to the art of listening. When we arrived, the doors were locked and a handwritten notice informed us that the hosts would be with us shortly. It is hard to overstate my admiration for their punctuality. After a mere three hours on the pavement, we were ushered inside to hear an apology of remarkable brevity. The hall had to be vacated at ten, a condition apparently more binding than the advertised starting time. The chair regretted that the delay left little room for discussion and invited questions by email instead. As we filed out, a volunteer handed each of us a card asking whether the organisers had given sufficient attention to our views. I kept mine. It seemed too eloquent a summary of the evening to surrender to a collection box.",
    "The museum's announcement that admission would be free for all visitors was greeted with considerable enthusiasm. A qualification, relegated to a footnote beneath a list of opening hours, confined the offer to Sundays. By the time the first complaints arrived, several schools had booked coaches for weekday visits. The director pointed out that no age restriction had been imposed and maintained that the word ‘all’ was therefore defensible. The schools, for their part, had understood the announcement to concern the general admission policy rather than an exception to it. In the revised notice, the day of the week appears at the beginning of the sentence, immediately before the promise of free entry. A separate line specifies the ordinary weekday rates. The policy has not changed, although anyone comparing the two notices might reasonably wonder whether it had.",
    "An evening bulletin carried a recording of the councillor saying that she would back the project. Each of the words attributed to her could be heard distinctly on the original recording. What listeners could not hear was the qualification that followed without so much as a pause for breath. Her support depended on costs remaining within the published budget. The producer explained that a longer extract would have displaced a report on the closing of a local school. He offered to publish the complete interview on the station's website. The councillor welcomed the offer but insisted on a correction in the next bulletin. Those who had heard her apparent endorsement on their way home, she argued, were unlikely to seek out a transcript of an interview they had no reason to believe had been abridged.",
    "The letter opened with a generous assessment of the proposal and closed with an invitation to remain in touch. Read in isolation, either passage might have justified the confidence with which the sales director announced a deal to his colleagues. Between them, however, lay a single sentence declining to accept the guarantees on offer. The writer went on to say that talks might conceivably resume if an independent institution agreed to underwrite the first year of the contract. No such institution had been approached, and no date for further discussions was suggested. The director's assistant drafted a reply thanking the writer for agreeing to meet again. Before it was sent, a lawyer replaced the expression of thanks with a question about whether a particular form of guarantee would warrant another meeting. The distinction spared both parties a rather awkward exchange.",
    "The board's first statement acknowledged that mistakes had been made in the assessment of applications. It described the volume of correspondence received by the office and thanked applicants for their patience. It did not say who had rejected the applications or whether anyone intended to reopen the files. A second statement, issued after a meeting with the applicants, was considerably shorter. ‘We wrongly rejected the applications and will reconsider them by Friday.’ The revised wording did little to explain how the error had occurred, a matter the board reserved for a subsequent inquiry. It did, however, give the applicants a date on which they could reasonably ask for evidence that something had been done. For those whose funding depended on a timely decision, that modest addition was worth rather more than the elaborate apology it replaced."
  ];

  const plain = line => line.replace(/[\[\]]/g,'');
  const chunks = line => [...line.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]);
  const languages = ['en','de','es','fr','zh'];
  EDU.cases = {};
  for (const [i,raw] of cases.entries()) {
    const [meta,translation,...versions] = raw.split('\n').map(line=>line.split('|'));
    const [title,instruction,theory,question,...choices] = meta;
    const rank = Math.floor(i/5);
    languages.forEach((language,langIndex)=>{
      const level = language==='zh' ? 'HSK '+(rank+3) : ['B1','B2','C1','C2'][rank];
      const course = EDU.authoredCurriculum.getCourse(language,level);
      const unitIndex = course.length;
      const id = 'case_'+language+'_'+(i+1);
      const marked = versions[langIndex], lines = marked.map(plain), ru = translation.map(plain);
      const terms = marked.flatMap(chunks), meanings = translation.flatMap(chunks);
      // Word order differs in these translations. Keep the flashcard meanings aligned.
      const reverse = (i===1 && language==='en') || (i===8 && ['en','es','fr'].includes(language));
      if (reverse) [meanings[1],meanings[2]]=[meanings[2],meanings[1]];
      const glosses = {
        de:{3:{2:'но'},10:{3:'отделить эффект рекламы'},16:{5:'свободный'}},
        zh:{8:{4:'прошу вас'},10:{3:'измерить отдельно'},11:{5:'подписчики'},13:{2:'из тысячи человек'},17:{1:'цитата'}},
        es:{4:{0:'пойдёт дождь'}},
        fr:{1:{2:'горячей воды'}}
      };
      Object.assign(meanings,glosses[language]?.[i]||{});
      const pairs = terms.map((left,j)=>({left,right:meanings[j]}));
      const vocab = [...pairs.map(p=>p.left+' — '+p.right),...lines.map((l,j)=>l+' — '+ru[j])];
      const dialogue = lines.map((l,j)=>(j%2?'B':'A')+': '+l+' — '+ru[j]).join('\n');
      const reading = (language==='en' && i>=10) ? articles[i-10] : lines.map((l,j)=>(j%2?'B':'A')+': '+l).join('\n');
      const exercises = [];
      function add(suffix,type,skill,stages,prompt,answer,explanation,extra={}) {
        exercises.push({id:id+'_'+suffix,type,skill,prompt,answer,explanation,
          masteryStages:stages.split(' '),hint:theory,hint2:ru.join(' '),
          learningPurpose:skill==='listening'?'Узнай смысл целой реплики на слух.':
            skill==='reading'?'Обоснуй вывод словами из источника.':
            type==='speaking'?'Повтори реплику собеседника с естественными паузами.':'Вспомни, как выразить эту мысль в разговоре.',...extra});
      }
      for (let j=0;j<2;j++) {
        const part = pairs.slice(j*3,j*3+3);
        add('pairs'+j,'matching','vocabulary','learn','Найди значения выражений из '+(j?'конца':'начала')+' разговора.',
          Object.fromEntries(part.map(p=>[p.left,p.right])),part.map(p=>p.left+' — '+p.right).join('. '),{pairs:part});
      }
      lines.forEach((line,j)=>{
        const example = line+' — '+ru[j];
        add('audio'+j,'listening','listening',j%2?'challenge':'learn practice','Какой смысл у реплики?',ru[j],example,
          {options:ru,audioText:line,dialogueComprehension:true});
        add('sense'+j,'choice','vocabulary','learn','Что означает «'+line+'»?',ru[j],example,{options:ru});
        const words = language==='zh' ? Array.from(line.replace(/\p{P}/gu,'')) : line.split(/\s+/);
        add('order'+j,'word_order','grammar','practice','Восстанови реплику. '+ru[j],line,example,{words});
        for (const [k,word] of chunks(marked[j]).entries()) {
          const cue = plain(marked[j].replace('['+word+']','___'));
          add('gap'+j+'_'+k,'fill','language-use',j%2?'challenge':'practice',
            'Верни выражение из диалога. '+ru[j]+'\n'+cue,word,example,
            {accept:[word],transfer:j%2===0,hint:'Первая буква или иероглиф — '+EDU.answers.normalize(word)[0]+'.',hint2:example});
        }
        if (j%2) add('speech'+j,'speaking','speaking','challenge','Повтори вслух. '+line,line,example,{accept:[line]});
      });
      add('read','choice','reading','challenge',question,choices[0],choices[0]+'. '+theory,
        {options:choices,theory:reading,transfer:true});
      const checklist = ['Я ответил на все части задания.','Я использовал два выражения из диалога.',theory];
      const sequence = ['learn','practice','challenge'].map((phase,j)=>({
        id:phase,order:j+1,title:['Разбор','Тренировка','Проверка'][j],
        description:['Разбери смысл реплик и послушай пример.','Восстанови выражения по памяти.','Обоснуй ответ и примени вывод в своей ситуации.'][j],
        itemCount:exercises.filter(e=>e.masteryStages.includes(phase)).length
      }));
      (EDU.cases[language] ||= []).push({title,instruction,lines,ru,marked,level,unitIndex});
      course.push({id,level,unitIndex,title,englishTitle:'',theory,grammar:title,dialogue,reading,
        ...(language==='en'?{masteryVersion:2}:{}),vocab,canDo:instruction,exercises,caseIndex:i,
        lessonGuide:{goal:instruction,sections:[{title:'Разговор по ролям',body:theory,examples:vocab.slice(6)},
          {title:'Полезные выражения',body:'Выбери две фразы и придумай, как использовать их с другим собеседником.',examples:vocab.slice(0,6)}],
          mistakes:[choices[1]+' — этот вариант не подтверждается в тексте.',theory]},
        writingTask:{instruction,focus:title,targetWords:[60,90,130,180][rank],modelAnswer:reading,checklist},
        learningStructure:{objective:instruction,outcome:instruction,why:theory,successCriteria:checklist,
          sequence,lessonPath:sequence,review:{itemCount:exercises.length},coverage:[...new Set(exercises.map(e=>e.skill))]}});
    });
  }
})();

// Parallel dialogues. A slash inside brackets selects the detail for the second exchange.
// Each row holds a goal, a teaching note, Russian cues, DE/ES/FR/ZH lines and Chinese readings.
window.EDU.languageWorkshops = [
  ["Первые звуки и приветствия", "Поздоровайся утром и вечером. Ответь на приветствие.", "Подбери приветствие ко времени суток. Повтори за диктором сначала медленно, потом в обычном темпе.", "[Доброе утро/Добрый вечер], Анна!~[Привет/Добрый вечер], Макс!", "[Guten Morgen/Guten Abend], Anna!~[Hallo/Guten Abend], Max!#В Guten звук g произносится твёрдо. В конце Abend буква d звучит как т.", "[¡Buenos días/¡Buenas noches], Ana!~[¡Hola/¡Buenas noches], Max!#В hola буква h не звучит. В días ударение на í, гласные произносятся раздельно.", "[Bonjour/Bonsoir], Anna !~[Salut/Bonsoir], Max !#В bon губы округлены, воздух идёт и через нос. В salut конечная t молчит.", "安娜，[早上好/晚上好]！~马克斯，[你好/晚上好]！#В mā голос ровный, в má идёт вверх, в mǎ сначала вниз, в mà резко падает. В 你好 два третьих тона подряд, поэтому на слух первое слово похоже на ní.", ["ān nà zǎoshang hǎo", "mǎ kè sī nǐ hǎo", "ān nà wǎnshang hǎo", "mǎ kè sī wǎnshang hǎo"]],
  ["Как назвать себя", "Представься и запомни имя собеседника.", "Сначала послушай имя, затем повтори всю фразу без паузы перед именем.", "Меня зовут [Миа/Лена].~А я [Лео/Том].", "Ich heiße [Mia/Lena].~Und ich bin [Leo/Tom].#В ich мягкий звук ch. В heiße сочетание ei звучит как ай, а ß читается как с.", "Me llamo [Mía/Lena].~Y yo soy [Leo/Tom].#Сочетание ll в llamo часто звучит близко к й. В испанском вопросе и восклицании знак ставят с двух сторон.", "Je m’appelle [Mia/Léna].~Et moi, c’est [Léo/Tom].#В je звук j похож на ж. В m’appelle апостроф соединяет два слова, пауза не нужна.", "我叫[米娅/丽娜]。~我是[利奥/汤姆]。#В 我叫 имя идёт сразу после 叫 jiào с падающим тоном. В 我是 после 是 можно назвать себя.", ["wǒ jiào mǐ yà", "wǒ shì lì ào", "wǒ jiào lì nà", "wǒ shì tāng mǔ"]],
  ["На слух и на письме", "Уточни, какой предмет лежит перед тобой.", "Сначала узнай слово по звучанию. Закрой перевод и проверь, какие буквы или знаки ты запомнил.", "Это [книга/тетрадь]?~Да, вот [книга/тетрадь].", "Ist das [ein Buch/ein Heft]?~Ja, hier ist [das Buch/das Heft].#В Buch после u звук ch глубже, чем в ich. Названия предметов пиши с большой буквы.", "¿Es [un libro/un cuaderno]?~Sí, aquí está [el libro/el cuaderno].#В cuaderno сочетание cua произносится слитно. В sí ударение отличает «да» от si «если».", "C’est [un livre/un cahier] ?~Oui, voici [le livre/le cahier].#В cahier буква h не звучит, а финальное ier звучит как йе. Запоминай название с артиклем.", "这是[书/本子]吗？~对，这就是[书/本子]。#书 shū читается с первым тоном. В 本子 второй слог без ударения. Вопросительная частица 吗 идёт в конце.", ["zhè shì shū ma", "duì zhè jiù shì shū", "zhè shì běnzi ma", "duì zhè jiù shì běnzi"]],
  ["Произношение и цвет", "Спроси о цвете и уточни, какой предмет нужен.", "Выдели голосом цвет. В ответе проверь, меняется ли форма слова рядом с предметом.", "Это [красное/синее]?~Да, мне нужно [красное/синее].", "Ist das [rot/blau]?~Ja, ich brauche [Rot/Blau].#В blau сочетание au звучит как ау. В ответе цвет назван как существительное и пишется с прописной.", "¿Es [rojo/azul]?~Sí, necesito [el rojo/el azul].#Буква j в rojo звучит близко к х. В azul ударение падает на последний слог.", "C’est [rouge/bleu] ?~Oui, je veux [le rouge/le bleu].#В rouge звук ou произносится как у. Для eu в bleu округли губы, сохраняя язык впереди.", "这是[红色/蓝色]吗？~对，我要[红色的/蓝色的]。#红 hóng и 蓝 lán имеют восходящий тон. Прислушайся к разнице между конечными ng и n.", ["zhè shì hóng sè ma", "duì wǒ yào hóng sè de", "zhè shì lán sè ma", "duì wǒ yào lán sè de"]],
  ["Числа от одного до пяти", "Назови количество билетов и мест.", "Раздели числа на две группы. Проговори первую пару, вторую восстанови по памяти.", "Нам нужно [два билета/три билета].~Осталось [четыре места/пять мест].", "Wir brauchen [zwei Karten/drei Karten].~Es sind noch [vier Plätze/fünf Plätze] frei.#Один — eins. Буква z в zwei передаёт ц, v в vier звучит как ф. Для ü в fünf округли губы.", "Necesitamos [dos entradas/tres entradas].~Quedan [cuatro plazas/cinco plazas].#Один — uno. Перед существительным женского рода употребляй una, например una entrada.", "Il nous faut [deux billets/trois billets].~Il reste [quatre places/cinq places].#Один — un. В deux billets конечный x молчит, а в deux amis появляется связующий звук з.", "我们要[两张票/三张票]。~还剩[四个座位/五个座位]。#一、二、三、四、五 читаются yī, èr, sān, sì, wǔ. Для двух билетов говорят 两张票. 张 подходит для плоских предметов.", ["wǒ men yào liǎng zhāng piào", "hái shèng sì gè zuò wèi", "wǒ men yào sān zhāng piào", "hái shèng wǔ gè zuò wèi"]],
  ["Числа от шести до десяти", "Уточни номер автобуса и время отправления.", "Выдели два числа. Первое называет маршрут, второе объясняет, когда нужно прийти.", "Это автобус номер [шесть/семь]?~Да, он уходит в [восемь/девять].", "Ist das der Bus Nummer [sechs/sieben]?~Ja, er fährt um [acht/neun] ab.#В sechs сочетание chs звучит как кс. В sieben звук ie долгий. Десять — zehn.", "¿Es el autobús número [seis/siete]?~Sí, sale a las [ocho/nueve].#В ocho сочетание ch читается как ч. Десять — diez. Ударение в autobús приходится на последний слог.", "C’est le bus numéro [six/sept] ?~Oui, il part à [huit heures/neuf heures].#В six перед паузой звучит с. Перед heures в neuf буква f звучит как в. Десять — dix.", "这是[六/七]路车吗？~对，[八点/九点]发车。#六、七、八、九、十 читаются liù, qī, bā, jiǔ, shí. 路 обозначает маршрут, 点 — часы.", ["zhè shì liù lù chē ma", "duì bā diǎn fā chē", "zhè shì qī lù chē ma", "duì jiǔ diǎn fā chē"]],
  ["Я и ты", "Назови своё занятие и задай вопрос о собеседнике.", "При переходе от себя к собеседнику прислушайся к началу обеих фраз.", "Я [учусь/работаю].~А ты [работаешь/учишься]?", "Ich [lerne/arbeite].~Und [arbeitest/lernst] du?#С ich глагол обычно заканчивается на e, с du на st. После основы arbeit добавь e перед st.", "Yo [estudio/trabajo].~¿Y tú [trabajas/estudias]?#С yo у этих глаголов окончание o, с tú — as. Личное местоимение можно опустить, когда понятно, о ком речь.", "Je [révise/travaille].~Et toi, tu [travailles/révises] ?#Окончания e и es звучат одинаково. На письме у формы с tu есть s.", "我在[学习/工作]。~你在[工作/学习]吗？#我 и 你 обозначают участников разговора. Глагол не меняется. 在 перед ним показывает, что действие идёт сейчас.", ["wǒ zài xué xí", "nǐ zài gōng zuò ma", "wǒ zài gōng zuò", "nǐ zài xué xí ma"]],
  ["Это моё", "Покажи две вещи и скажи, кому они принадлежат.", "Повтори название предмета вместе со словом, которое указывает на владельца.", "Это [моя сумка/мой ключ].~А это [твой ключ/твоя сумка]?", "Das ist [meine Tasche/mein Schlüssel].~Und ist das [dein Schlüssel/deine Tasche]?#У слова Tasche женский род, поэтому meine. У Schlüssel мужской, в этом предложении нужен mein.", "Esta es [mi bolsa/mi llave].~¿Y esta es [tu llave/tu bolsa]?#Форма mi подходит для любого рода. Запомни разницу на письме между tu «твой» и tú «ты».", "C’est [mon sac/ma clé].~Et ça, c’est [ta clé/ton sac] ?#Выбирай mon или ma по роду предмета. Слова sac и clé имеют разный род.", "这是[我的包/我的钥匙]。~那是[你的钥匙/你的包]吗？#Между владельцем и предметом поставь 的. В 钥匙 второй слог произносится легко.", ["zhè shì wǒ de bāo", "nà shì nǐ de yào shi ma", "zhè shì wǒ de yào shi", "nà shì nǐ de bāo ma"]],
  ["Да, нет и исправление", "Исправь неверное предположение о месте.", "В ответе сначала отвергни догадку, потом назови правильное место.", "Ты [дома/в школе]?~Нет, я [в школе/дома].", "Bist du [zu Hause/in der Schule]?~Nein, ich bin [in der Schule/zu Hause].#Для ответа на вопрос используй nein. Для отрицания внутри предложения используй nicht.", "¿Estás [en casa/en la escuela]?~No, estoy [en la escuela/en casa].#Местонахождение выражай формами estar. Вопрос к собеседнику начинается с estás, ответ о себе с estoy.", "Tu es [chez toi/à l’école] ?~Non, je suis [à l’école/chez moi].#Chez меняет смысл вместе с местоимением. Chez moi — у меня дома, chez toi — у тебя.", "你在[家/学校]吗？~不，我在[学校/家]。#Для места используй 在. В коротком отрицательном ответе 不在 первый слог произносится bú перед четвёртым тоном.", ["nǐ zài jiā ma", "bù wǒ zài xué xiào", "nǐ zài xué xiào ma", "bù wǒ zài jiā"]],
  ["Вода и чай", "Закажи напиток и добавь вежливую просьбу.", "Попробуй заказать другой напиток, сохранив вежливую форму.", "Вы хотите [чай/воду]?~Мне, пожалуйста, [воду/чай].", "Möchten Sie [Tee/Wasser]?~Für mich bitte [Wasser/Tee].#Вежливое Sie пиши с большой буквы. Слово bitte смягчает короткий заказ.", "¿Quiere [té/agua]?~Para mí, [agua/té], por favor.#В té «чай» и mí «мне» нужны ударения. Произнеси por favor как одно целое.", "Vous voulez [du thé/de l’eau] ?~Pour moi, [de l’eau/du thé], s’il vous plaît.#Перед гласной в eau употребляется de l’. Слово eau звучит как о.", "您要[茶/水]吗？~请给我[水/茶]。#Чай — 茶 chá, вода — 水 shuǐ. Сравни восходящий и третий тоны. 您 — вежливое обращение.", ["nín yào chá ma", "qǐng gěi wǒ shuǐ", "nín yào shuǐ ma", "qǐng gěi wǒ chá"]],
  ["Вчера, сегодня, завтра", "Договорись о дне встречи.", "Произнеси три ориентира времени по порядку, затем назови нужный день в разговоре.", "Мы увидимся [сегодня/завтра]?~Да, [сегодня вечером/завтра утром].", "Sehen wir uns [heute/morgen]?~Ja, [heute Abend/morgen früh].#Вчера — gestern. Morgen с большой буквы означает «утро», morgen с маленькой — «завтра».", "¿Nos vemos [hoy/mañana]?~Sí, [esta noche/mañana por la mañana].#Вчера — ayer. Буква ñ в mañana звучит близко к нь. Второе mañana в ответе значит «утро».", "On se voit [aujourd’hui/demain] ?~Oui, [ce soir/demain matin].#Вчера — hier. В demain и matin одинаковая носовая гласная в конце.", "我们[今天/明天]见吗？~好，[今天晚上/明天早上]见。#昨天 zuótiān, 今天 jīntiān, 明天 míngtiān. В китайском сначала указывают день, затем часть дня.", ["wǒ men jīn tiān jiàn ma", "hǎo jīn tiān wǎnshang jiàn", "wǒ men míng tiān jiàn ma", "hǎo míng tiān zǎoshang jiàn"]],
  ["Если не расслышал", "Попроси повторить или записать незнакомое слово.", "Закончи разговор так, чтобы собеседник понял, какая помощь нужна.", "Можете [повторить/записать] это?~Конечно, я [повторю/запишу] это.", "Können Sie das [wiederholen/aufschreiben]?~Natürlich, ich [wiederhole es/schreibe es auf].#После können инфинитив стоит в конце. Когда aufschreiben становится главным глаголом, auf уходит в конец.", "¿Puede [repetir/escribir] eso?~Claro, lo [repito/escribo].#После puede оставь глагол в начальной форме. В ответе lo заменяет то, о чём спросили.", "Vous pouvez [répéter/écrire] ça ?~Bien sûr, je [répète/écris].#Различай повторяющееся é в répéter и открытое è в répète. После pouvez нужен инфинитив.", "您能[再说一遍/写下来]吗？~当然，我[再说一遍/写下来]。#再 значит «ещё раз», 一遍 — один раз от начала до конца. 下来 в 写下来 передаёт фиксацию на бумаге.", ["nín néng zài shuō yī biàn ma", "dāng rán wǒ zài shuō yī biàn", "nín néng xiě xià lái ma", "dāng rán wǒ xiě xià lái"]],
  ["Родной город", "Скажи, откуда ты и где живёшь сейчас.", "Место происхождения и место жительства могут отличаться. Отметь слова, которые показывают эту разницу.", "Я [из] [Берлина/Парижа].~[Сейчас] я живу в [Риме/Мадриде].", "Ich komme [aus] [Berlin/Paris].~[Jetzt] wohne ich in [Rom/Madrid].#После jetzt сразу поставь wohne, а затем ich. Спрягаемый глагол занимает вторую позицию.", "Soy [de] [Berlín/París].~[Ahora] vivo en [Roma/Madrid].#Для происхождения используй ser de, для адреса — vivir en.", "Je viens [de] [Berlin/Paris].~[Maintenant], j’habite à [Rome/Madrid].#Перед названием города de выражает происхождение, à отвечает на вопрос «где».", "我[来自][柏林/巴黎]。~我[现在]住在[罗马/马德里]。#来自 указывает на происхождение. В 住在 место ставится сразу после 在.", ["wǒ lái zì bó lín", "wǒ xiàn zài zhù zài luó mǎ", "wǒ lái zì bā lí", "wǒ xiàn zài zhù zài mǎ dé lǐ"]],
  ["Обращение к незнакомцу", "Спроси фамилию и поблагодари за ответ.", "В официальном разговоре выбор обращения так же важен, как правильная форма глагола.", "[Вы] господин [Ли/Мартен]?~Да, [моя фамилия] [Ли/Мартен].", "Sind [Sie] Herr [Li/Martin]?~Ja, [mein Nachname] ist [Li/Martin].#В вопросе с ответом «да» или «нет» начинай с глагола. Sie требует формы sind.", "¿Es [usted] el señor [Li/Martín]?~Sí, [mi apellido] es [Li/Martín].#Формальное usted согласуется с глаголом в третьем лице. С одним собеседником употребляй es.", "[Vous] êtes monsieur [Li/Martin] ?~Oui, [mon nom] est [Li/Martin].#В êtes произнеси конечный звук т. В vous êtes между словами слышится з.", "[您]是[李/马丁]先生吗？~是的，[我姓][李/马丁]。#先生 ставится после фамилии. Конструкция 我姓 уже включает глагол, поэтому 是 здесь не требуется.", ["nín shì lǐ xiān shēng ma", "shì de wǒ xìng lǐ", "nín shì mǎ dīng xiān shēng ma", "shì de wǒ xìng mǎ dīng"]],
  ["Языки общения", "Уточни, на каком языке говорить, и назови второй язык.", "Слово «тоже» добавляет ещё один язык. Найди, куда его поставил собеседник.", "Ты [говоришь] по-[испански/французски]?~Да, и [по-немецки/по-английски] [тоже].", "[Sprichst] du [Spanisch/Französisch]?~Ja, und [Deutsch/Englisch] [auch].#В sprechen с du гласная e меняется на i. Название языка здесь существительное.", "¿[Hablas] [español/francés]?~Sí, y [también] [alemán/inglés].#Названия языков пишутся со строчной буквы. Сочетание hablar español не требует артикля.", "Tu [parles] [espagnol/français] ?~Oui, et [allemand/anglais] [aussi].#В конструкции parler français артикль обычно опускают. Сравни с j’aime le français.", "你会[说][西班牙语/法语]吗？~会，我[也]会说[德语/英语]。#Для приобретённого умения ставь 会 перед действием. 也 стоит перед 会.", ["nǐ huì shuō xī bān yá yǔ ma", "huì wǒ yě huì shuō dé yǔ", "nǐ huì shuō fǎ yǔ ma", "huì wǒ yě huì shuō yīng yǔ"]],
  ["Сколько лет", "Спроси о возрасте родственника и ответь числом.", "Проверь, каким глаголом в этом языке выражают возраст.", "Сколько лет [твоему] [брату/другу]?~[Ему] [двадцать/тридцать] лет.", "Wie alt ist [dein] [Bruder/Freund]?~[Er ist] [zwanzig/dreißig] Jahre alt.#В обоих предложениях есть alt. В ответе оно стоит после количества лет.", "¿Cuántos años tiene [tu] [hermano/amigo]?~[Tiene] [veinte/treinta] años.#Возраст выражают с tener. Различай años с ñ и слова с обычным n.", "Quel âge a [ton] [frère/ami] ?~[Il a] [vingt/trente] ans.#Для возраста нужен avoir. В vingt ans последняя t связывается с ans.", "[你的][哥哥/朋友]多大了？~[他][二十/三十]岁了。#Слово 岁 добавь сразу после числа. Между человеком и возрастом связка 是 не нужна.", ["nǐ dī gē gē duō dà le", "tā èr shí suì le", "nǐ de péngyou duō dà le", "tā sān shí suì le"]],
  ["Домашние животные", "Уточни, есть ли питомец, и назови его имя.", "В первой реплике питомца называют впервые, а во второй говорят уже о знакомом животном.", "У тебя [есть] [собака/кот]?~Да, [его зовут] [Рекс/Феликс].", "[Hast] du [einen Hund/einen Kater]?~Ja, [er heißt] [Rex/Felix].#После haben оба существительных мужского рода требуют форму einen.", "¿[Tienes] [un perro/un gato]?~Sí, [se llama] [Rex/Félix].#Когда называешь имя другого, используй se llama. Для своего имени говорят me llamo.", "Tu [as] [un chien/un chat] ?~Oui, [il s’appelle] [Rex/Félix].#В сочетании il s’appelle перед гласной у se исчезает e.", "你[有][一只狗/一只猫]吗？~有，[它叫][雷克斯/菲利克斯]。#Для кошки и собаки подходит счётное слово 只. В письменной речи животное можно обозначить 它.", ["nǐ yǒu yī zhī gǒu ma", "yǒu tā jiào léi kè sī", "nǐ yǒu yī zhī māo ma", "yǒu tā jiào fēi lì kè sī"]],
  ["Количество предметов", "Спроси, сколько предметов на столе, и уточни количество.", "Сопоставь форму названия предмета после одного и после нескольких.", "[Сколько] [яблок/апельсинов] на столе?~[На столе] [одно яблоко/три апельсина].", "[Wie viele] [Äpfel/Orangen] liegen auf dem Tisch?~[Auf dem Tisch] [liegt ein Apfel/liegen drei Orangen].#Единственное число меняет liegen на liegt. Множественное число Apfel получает умлаут.", "¿[Cuántas] [manzanas/naranjas] hay en la mesa?~[En la mesa] hay [una manzana/tres naranjas].#Hay остаётся одинаковым с одним и несколькими предметами, а cuántas согласуется с существительным.", "Il y a [combien] [de pommes/d’oranges] sur la table ?~[Sur la table], il y a [une pomme/trois oranges].#Перед гласной в oranges сочетание de нужно сократить до d’.", "桌上有[几个][苹果/橙子]？~[桌上]有[一个苹果/三个橙子]。#В вопросе 几 занимает то место, где в ответе появится число. Счётное слово 个 сохраняется.", ["zhuō shàng yǒu jǐ gè píng guǒ", "zhuō shàng yǒu yí gè píng guǒ", "zhuō shàng yǒu jǐ gè chéng zi", "zhuō shàng yǒu sān gè chéng zi"]],
  ["Чей это телефон", "Спроси о владельце вещи и исправь ошибку.", "Различай вопрос о человеке и вопрос о принадлежности.", "[Чей] это [телефон/зонт]?~[Это вещь] [Анны/Марка].", "[Wem] gehört [dieses Handy/dieser Schirm]?~[Das gehört] [Anna/Mark].#Глагол gehören требует дательного падежа, поэтому вопрос к владельцу начинается с wem.", "¿[De quién] es [este teléfono/este paraguas]?~[Es de] [Ana/Marcos].#Paraguas мужского рода, хотя заканчивается на s. Для одного зонта подходит este.", "[À qui] est [ce téléphone/ce parapluie] ?~[C’est à] [Anna/Marc].#В ответе C’est à перед именем показывает владельца вещи.", "这是[谁的][手机/雨伞]？~[这是][安娜的/马克的]。#Вместо повторения названия вещи достаточно имени с 的.", ["zhè shì shéi de shǒu jī", "zhè shì ān nà de", "zhè shì shéi de yǔ sǎn", "zhè shì mǎ kè de"]],
  ["Что лежит в сумке", "Назови предмет и уточни, есть ли ещё один.", "Запомни отрицание существительного и сравни его с обычным ответом «нет».", "В сумке [есть] [ручка/карандаш]?~[Нет], там только [ключ/билет].", "[Ist] [ein Stift/ein Bleistift] in der Tasche?~[Nein], da ist nur [ein Schlüssel/eine Fahrkarte].#В развёрнутом отрицании замени ein на kein. С женским родом используй keine.", "¿[Hay] [un bolígrafo/un lápiz] en la bolsa?~[No], solo hay [una llave/un billete].#Hay сообщает о наличии. Если предмет уже известен и нужно его найти, употребляй está.", "Il y [a] [un stylo/un crayon] dans le sac ?~[Non], il y a seulement [une clé/un billet].#Полное отрицание il n’y a pas de меняет un или une на de.", "包里[有][钢笔/铅笔]吗？~[没有]，只有[一把钥匙/一张票]。#Отрицание 有 образуется с 没. Сочетание 只有 значит «есть только».", ["bāo lǐ yǒu gāng bǐ ma", "méi yǒu zhǐ yǒu yī bǎ yào shi", "bāo lǐ yǒu qiān bǐ ma", "méi yǒu zhǐ yǒu yī zhāng piào"]],
  ["Внутри, рядом и напротив", "Укажи место и назови ориентир.", "Представь карту. Сначала найди ориентир, затем расположи рядом с ним нужное здание.", "[Где] [аптека/почта]?~Она [рядом с] [банком/рынком].", "[Wo] ist [die Apotheke/die Post]?~Sie ist [neben] [der Bank/dem Markt].#Для неподвижного объекта после neben используй дательный падеж.", "¿[Dónde] está [la farmacia/la oficina de correos]?~Está [junto] [al banco/al mercado].#Слово dónde несёт ударение. Для места конкретного объекта используй estar.", "[Où] est [la pharmacie/la poste] ?~Elle est [près] [de la banque/du marché].#В où «где» ставь знак над u. Без него ou значит «или».", "[药店/邮局]在[哪儿]？~在[银行/市场][旁边]。#В китайском ориентир предшествует слову 旁边.", ["yào diàn zài nǎ ér", "zài yín háng páng biān", "yóu jú zài nǎ ér", "zài shì chǎng páng biān"]],
  ["Утром и вечером", "Сравни две привычки в разное время дня.", "Сначала назови время, затем действие. Сравни, где окажется подлежащее.", "[Утром] я [читаю/бегаю].~[Вечером] я [готовлю/отдыхаю].", "[Morgens] [lese/laufe] ich.~[Abends] [koche ich/ruhe ich mich aus].#Когда время на первом месте, глагол идёт перед ich.", "[Por la mañana] [leo/corro].~[Por la noche] [cocino/descanso].#Повторяющуюся часть дня часто обозначают сочетанием por la.", "[Le matin], je [lis/cours].~[Le soir], je [cuisine/me repose].#Артикль le перед частью дня помогает говорить о привычке.", "[早上]我[看书/跑步]。~[晚上]我[做饭/休息]。#Указание времени можно вынести перед 我.", ["zǎoshang wǒ kàn shū", "wǎnshang wǒ zuò fàn", "zǎoshang wǒ pǎo bù", "wǎnshang wǒ xiū xī"]],
  ["Дни недели", "Согласуй день занятия и предложи другой день.", "Отличай вопрос о конкретном дне от ответа с исправлением.", "[Урок] в [понедельник/среду]?~Нет, [мы встречаемся] в [четверг/пятницу].", "Ist [der Unterricht] am [Montag/Mittwoch]?~Nein, [wir treffen uns] am [Donnerstag/Freitag].#Для дня недели используй am, для точного времени um.", "¿[La clase] es el [lunes/miércoles]?~No, [nos vemos] el [jueves/viernes].#Для конкретного дня достаточно el. Названия дней пишут со строчной.", "[Le cours] est [lundi/mercredi] ?~Non, [on se voit] [jeudi/vendredi].#Без артикля jeudi обозначает конкретный четверг. Le jeudi передаёт регулярность.", "[星期一/星期三]有[课]吗？~不，[我们][星期四/星期五]见。#После 星期 назови порядковое число дня без 第.", ["xīng qī yī yǒu kè ma", "bù wǒ men xīng qī sì jiàn", "xīng qī sān yǒu kè ma", "bù wǒ men xīng qī wǔ jiàn"]],
  ["Во сколько открывается", "Узнай часы работы и назови время закрытия.", "Раздели начало и конец работы, затем проверь обе цифры.", "[Музей] открывается в [девять/десять]?~Да, он [закрывается] в [пять/шесть].", "Öffnet [das Museum] um [neun/zehn]?~Ja, es [schließt] um [fünf/sechs].#Время после um не требует артикля.", "¿Abre [el museo] a las [nueve/diez]?~Sí, [cierra] a las [cinco/seis].#Для целых часов после часа дня употребляй a las.", "[Le musée] ouvre à [neuf heures/dix heures] ?~Oui, il [ferme] à [cinq heures/six heures].#После числа произнеси heures. В dix heures слышна связка з.", "[博物馆][九点/十点]开门吗？~对，[五点/六点][关门]。#Пара 开门 и 关门 обозначает открытие и закрытие заведения.", ["bó wù guǎn jiǔ diǎn kāi mén ma", "duì wǔ diǎn guān mén", "bó wù guǎn shí diǎn kāi mén ma", "duì liù diǎn guān mén"]],
  ["Первый заказ", "Закажи блюдо и укажи, что добавить.", "Сохрани вежливую форму и замени только еду и дополнение.", "[Я бы хотел] [суп/салат].~[С] [хлебом/сыром], пожалуйста.", "[Ich möchte] [eine Suppe/einen Salat].~[Mit] [Brot/Käse], bitte.#После möchte у мужского рода ein меняется на einen.", "[Quisiera] [una sopa/una ensalada].~[Con] [pan/queso], por favor.#Quisiera смягчает просьбу в кафе.", "[Je voudrais] [une soupe/une salade].~[Avec] [du pain/du fromage], s’il vous plaît.#Du используется для неопределённого количества продукта.", "[我想要][一碗汤/一份沙拉]。~请[加][面包/奶酪]。#Суп считают мисками 碗, а порции салата словом 份.", ["wǒ xiǎng yào yī wǎn tāng", "qǐng jiā miàn bāo", "wǒ xiǎng yào yī fèn shā lā", "qǐng jiā nǎi lào"]],
  ["Без сахара", "Уточни состав напитка и попроси убрать добавку.", "Сначала проверь состав. В ответе собеседник исключает добавку.", "[Кофе] с [молоком/сахаром]?~Нет, [без] [молока/сахара].", "[Den Kaffee] mit [Milch/Zucker]?~Nein, [ohne] [Milch/Zucker].#Mit выражает добавление, ohne — отсутствие. В коротком заказе den Kaffee подразумевается глагол.", "¿[El café] con [leche/azúcar]?~No, [sin] [leche/azúcar].#Предлог con заменяется на sin без изменения существительного.", "[Le café] avec [du lait/du sucre] ?~Non, [sans] [lait/sucre].#После sans в таком заказе артикль опускается.", "[咖啡]加[牛奶/糖]吗？~不，[不加][牛奶/糖]。#Перед 加 достаточно 不. В 不加 у 不 четвёртый тон.", ["kā fēi jiā niú nǎi ma", "bù bù jiā niú nǎi", "kā fēi jiā táng ma", "bù bù jiā táng"]],
  ["Счёт и сдача", "Уточни сумму и посчитай сдачу с десяти.", "Проверь, дают ли сумма заказа и сдача вместе десять денежных единиц.", "Счёт [всего] на [шесть/восемь] евро?~Да, [ваша сдача] — [четыре/два] евро.", "Beträgt die Rechnung [insgesamt] [sechs/acht] Euro?~Ja, [Ihr Wechselgeld] beträgt [vier/zwei] Euro.#После числа название валюты Euro здесь остаётся без окончания.", "¿Son [seis/ocho] euros [en total]?~Sí, [su cambio] es de [cuatro/dos] euros.#В ответе можно назвать сумму с помощью es de.", "[En tout], la note est de [six/huit] euros ?~Oui, [votre monnaie] est de [quatre/deux] euros.#В six euros и deux euros между словами произноси з.", "[一共]是[六/八]欧元吗？~对，[找您][四/两]欧元。#В кассе 找您 означает, что вам дают сдачу.", ["yī gòng shì liù ōu yuán ma", "duì zhǎo nín sì ōu yuán", "yī gòng shì bā ōu yuán ma", "duì zhǎo nín liǎng ōu yuán"]],
  ["По дороге в город", "Скажи, куда едешь, и уточни вид транспорта.", "Место назначения и транспорт отвечают на разные вопросы.", "Я [еду] [в центр/в аэропорт].~Ты поедешь [туда] [на метро/на автобусе]?", "Ich [fahre] [ins Zentrum/zum Flughafen].~Fährst du [mit der U-Bahn/mit dem Bus] [dorthin]?#Ins образовано из in das, zum — из zu dem.", "[Voy] [al centro/al aeropuerto].~¿Vas [allí] [en metro/en autobús]?#Перед el предлог a образует al. Транспорт обозначай через en.", "[Je vais] [au centre-ville/à l’aéroport].~Tu [y] vas [en métro/en bus] ?#Y заменяет уже названное место и стоит перед vas.", "我[去][市中心/机场]。~你[坐地铁/坐公交车]去[那儿]吗？#Перед 去 сначала назови транспорт с 坐.", ["wǒ qù shì zhōng xīn", "nǐ zuò dì tiě qù nà ér ma", "wǒ qù jī chǎng", "nǐ zuò gōng jiāo chē qù nà ér ma"]],
  ["Как пройти пешком", "Объясни направление и укажи, где повернуть.", "Проверь, к какому ориентиру относится поворот.", "[Идите] [прямо/до моста].~[Затем] поверните [налево/направо].", "[Gehen Sie] [geradeaus/bis zur Brücke].~[Dann] biegen Sie [links/rechts] ab.#В указаниях отделяемая часть ab завершает команду.", "[Siga] [recto/hasta el puente].~[Después] gire a la [izquierda/derecha].#Для обращения на usted используй siga и gire.", "[Allez] [tout droit/jusqu’au pont].~[Puis] tournez [à gauche/à droite].#У команд для vous сохраняется окончание ez.", "请[一直往前走/走到桥边]。~[然后]往[左/右]拐。#Направление ставят между 往 и глаголом 拐.", ["qǐng yì zhí wǎng qián zǒu", "rán hòu wǎng zuǒ guǎi", "qǐng zǒu dào qiáo biān", "rán hòu wǎng yòu guǎi"]],
  ["Остановки и пересадки", "Уточни, где выходить и на какую линию перейти.", "Заметь разницу между выходом и пересадкой.", "[Выходите] [у парка/у театра].~[Пересядьте] на [первую/вторую] линию.", "[Steigen Sie] [am Park/am Theater] aus.~[Wechseln Sie] zur Linie [eins/zwei].#В aussteigen первая часть уходит в конец команды. Номер линии называют обычным числом.", "[Baje] [en el parque/en el teatro].~[Cambie] a la línea [uno/dos].#Сочетание cambiar a вводит новый маршрут.", "[Descendez] [au parc/au théâtre].~[Prenez] la ligne [un/deux].#Названия линий после ligne обычно содержат количественное числительное.", "请在[公园/剧院][下车]。~请[换乘][一号线/二号线]。#号线 используется после номера линии метро.", ["qǐng zài gōng yuán xià chē", "qǐng huàn chéng yī hào xiàn", "qǐng zài jù yuàn xià chē", "qǐng huàn chéng èr hào xiàn"]],
  ["Ночь в отеле", "Забронируй номер и укажи срок.", "Уточни, что относится к комнате, а что к длительности поездки.", "[Мне нужен] [одноместный номер/двухместный номер].~[На] [одну ночь/две ночи], пожалуйста.", "[Ich brauche] [ein Einzelzimmer/ein Doppelzimmer].~[Für] [eine Nacht/zwei Nächte], bitte.#Ночь во множественном числе получает умлаут и окончание e.", "[Necesito] [una habitación individual/una habitación doble].~[Para] [una noche/dos noches], por favor.#Прилагательное типа номера ставь после habitación.", "[Il me faut] [une chambre simple/une chambre double].~[Pour] [une nuit/deux nuits], s’il vous plaît.#Il me faut — готовый оборот для обозначения потребности.", "[我需要][单人间/双人间]。~请[订][一晚/两晚]。#Для срока проживания используй 晚. Две ночи — 两晚.", ["wǒ xū yào dān rén jiān", "qǐng dìng yī wǎn", "wǒ xū yào shuāng rén jiān", "qǐng dìng liǎng wǎn"]],
  ["Этажи и лифт", "Спроси, на каком этаже комната и где лифт.", "Обрати внимание на местные различия в нумерации этажей.", "[Ваш номер] на [втором/третьем] этаже.~[Лифт] [слева/справа].", "[Ihr Zimmer] ist im [zweiten/dritten] Stock.~[Der Aufzug] ist [links/rechts].#После im у порядкового числительного окончание en. В Германии этаж на уровне земли называется Erdgeschoss.", "[Su habitación] está en el [segundo/tercer] piso.~[El ascensor] está [a la izquierda/a la derecha].#Перед существительным мужского рода tercero сокращается до tercer.", "[Votre chambre] est au [deuxième/troisième] étage.~[L’ascenseur] est [à gauche/à droite].#Выше rez-de-chaussée этажи называют порядковыми числительными.", "[您的房间]在[二楼/三楼]。~[电梯]在[左边/右边]。#Номер этажа ставят перед 楼. Этаж на уровне земли обычно 一楼.", ["nín de fáng jiān zài èr lóu", "diàn tī zài zuǒ biān", "nín de fáng jiān zài sān lóu", "diàn tī zài yòu biān"]],
  ["Цена и размер", "Попроси вещь другого размера и спроси цену.", "При повторном упоминании вещи можно заменить её коротким словом.", "[У вас есть] [эта куртка/эта рубашка] в другом размере?~[Сколько стоит] [куртка/рубашка]?", "[Haben Sie] [diese Jacke/dieses Hemd] in einer anderen Größe?~[Was kostet] [die Jacke/das Hemd]?#У das Hemd указательное слово dieses, у die Jacke — diese.", "¿[Tiene] [esta chaqueta/esta camisa] en otra talla?~¿[Cuánto cuesta] [la chaqueta/la camisa]?#В вопросе о единственном предмете выбери cuesta.", "[Vous avez] [cette veste/cette chemise] dans une autre taille ?~[Combien coûte] [la veste/la chemise] ?#Для обоих предметов нужен женский род cette.", "[这件外套/这件衬衫][有]别的尺码吗？~[外套/衬衫][多少钱]？#Счётное слово 件 подходит для многих предметов одежды.", ["zhè jiàn wài tào yǒu bié de chǐ mǎ ma", "wài tào duō shǎo qián", "zhè jiàn chèn shān yǒu bié de chǐ mǎ ma", "chèn shān duō shǎo qián"]],
  ["Примерка", "Попроси разрешения примерить вещь и оцени посадку.", "Прилагательное «слишком» указывает на проблему, по которой вещь не подходит.", "[Можно] примерить [эти брюки/эти туфли]?~[Они] [слишком длинные/слишком тесные].", "[Darf ich] [diese Hose/diese Schuhe] anprobieren?~[Sie] [ist zu lang/sind zu eng].#Die Hose в немецком единственного числа, а die Schuhe множественного. Меняется и глагол.", "¿[Puedo] probarme [estos pantalones/estos zapatos]?~[Son] [demasiado largos/demasiado estrechos].#В probarme частица me прикрепляется к концу инфинитива.", "[Je peux] essayer [ce pantalon/ces chaussures] ?~[C’est] [trop long/trop serré].#В разговорной оценке всей примерки C’est не меняется.", "[我可以]试试[这条裤子/这双鞋]吗？~[它们][太长了/太紧了]。#Штаны считают через 条, а пару ботинок через 双.", ["wǒ kě yǐ shì shì zhè tiáo kù zi ma", "tā men tài zhǎng le", "wǒ kě yǐ shì shì zhè shuāng xié ma", "tā men tài jǐn le"]],
  ["Погода и одежда", "Опиши погоду и предложи, что взять с собой.", "Свяжи совет с погодой. Сначала опиши обстановку, затем дай короткую команду.", "[Сегодня] [холодно/идёт дождь].~[Возьми] [куртку/зонт]!", "[Heute] [ist es kalt/regnet es].~[Nimm] [eine Jacke/einen Schirm] mit!#После heute на втором месте окажется ist или regnet. В обоих случаях нужен es.", "[Hoy] [hace frío/llueve].~¡[Lleva] [una chaqueta/un paraguas]!#Для холода нужен оборот hace frío, а llueve уже обозначает дождь.", "[Aujourd’hui], [il fait froid/il pleut].~[Prends] [une veste/un parapluie] !#В погодных оборотах il никого конкретно не обозначает.", "[今天][很冷/下雨]。~[带上][外套/雨伞]吧！#Частица 吧 делает совет мягче.", ["jīn tiān hěn lěng", "dài shàng wài tào ba", "jīn tiān xià yǔ", "dài shàng yǔ sǎn ba"]],
  ["Самочувствие", "Скажи, что болит, и попроси записать тебя на приём.", "Выбери часть тела и уточни нужное время.", "[У меня болит] [голова/горло].~[Можно записаться] на [сегодня/завтра]?", "[Mir tut] [der Kopf/der Hals] weh.~[Kann ich] für [heute/morgen] einen Termin bekommen?#В конструкции mir tut … weh часть тела получает определённый артикль.", "[Me duele] [la cabeza/la garganta].~¿[Puedo pedir cita] para [hoy/mañana]?#Если болит одна часть тела, употребляй duele. Для нескольких нужна форма duelen.", "[J’ai mal] [à la tête/à la gorge].~[Je peux prendre rendez-vous] pour [aujourd’hui/demain] ?#В avoir mal à не забудь артикль перед названием части тела.", "我[头/嗓子][疼]。~[可以预约][今天/明天]吗？#Сначала назови часть тела, затем поставь 疼. Отдельный глагол «иметь» не нужен.", ["wǒ tóu téng", "kě yǐ yù yuē jīn tiān ma", "wǒ sǎng zi téng", "kě yǐ yù yuē míng tiān ma"]],
  ["Свободное время", "Уточни, чем человек любит заниматься, и расскажи о себе.", "Передай предпочтение без буквального перевода русского «люблю».", "Ты [любишь] [плавать/танцевать]?~Да, я [часто] [плаваю/танцую].", "[Schwimmst/Tanzt] du [gern]?~Ja, ich [schwimme/tanze] [oft].#Для любимого занятия после глагола можно добавить gern.", "¿[Te gusta] [nadar/bailar]?~Sí, [nado/bailo] [a menudo].#После gusta действие оставляют в инфинитиве.", "Tu [aimes] [nager/danser] ?~Oui, je [nage/danse] [souvent].#Второй глагол после aimer употребляется в начальной форме.", "你[喜欢][游泳/跳舞]吗？~喜欢，我[经常][游泳/跳舞]。#Слова частоты обычно предшествуют действию.", ["nǐ xǐ huān yóu yǒng ma", "xǐ huān wǒ jīng cháng yóu yǒng", "nǐ xǐ huān tiào wǔ ma", "xǐ huān wǒ jīng cháng tiào wǔ"]],
  ["Приглашение в гости", "Пригласи человека и подтверди время встречи.", "Назови день и уточни час, чтобы встречу можно было занести в календарь.", "[Приходи] ко мне [в субботу/в воскресенье].~Хорошо, [я приду] [в три/в четыре].", "[Komm] [am Samstag/am Sonntag] zu mir.~Gut, [ich komme] [um drei/um vier].#В дружеской команде Komm нет местоимения du.", "[Ven] a mi casa [el sábado/el domingo].~Vale, [iré] [a las tres/a las cuatro].#Ven — форма приглашения от venir. В ответе приглашённый использует ir.", "[Viens] chez moi [samedi/dimanche].~D’accord, [je viendrai] [à trois heures/à quatre heures].#Команда Viens образована от venir. Форму je viendrai удобно запомнить целиком.", "[星期六/星期天][来]我家吧。~好，[我][三点/四点]来。#В приглашении в свой дом используй 来. Слово 吧 смягчает предложение.", ["xīng qī liù lái wǒ jiā ba", "hǎo wǒ sān diǎn lái", "xīng qī tiān lái wǒ jiā ba", "hǎo wǒ sì diǎn lái"]],
  ["Вежливый отказ", "Отклони приглашение, назови причину и предложи другое время.", "После отказа назови конкретную альтернативу.", "[Извини], я [занят/на работе].~[Может быть], [завтра/в пятницу]?", "[Tut mir leid], ich [bin beschäftigt/bin bei der Arbeit].~[Vielleicht] [morgen/am Freitag]?#Tut mir leid — сокращённое извинение. Для конкретного дня добавь am.", "[Perdona], estoy [ocupado/en el trabajo].~¿[Quizá] [mañana/el viernes]?#Здесь говорит мужчина. Женщина сказала бы ocupada.", "[Désolé], je suis [occupé/au travail].~[Peut-être] [demain/vendredi] ?#Для говорящей женщины на письме добавь e в désolée и occupée.", "[对不起]，我[很忙/在上班]。~[明天/星期五][怎么样]？#В конце предложения 怎么样 приглашает собеседника оценить вариант.", ["duì bù qǐ wǒ hěn máng", "míng tiān zěn me yàng", "duì bù qǐ wǒ zài shàng bān", "xīng qī wǔ zěn me yàng"]],
  ["Чат и звонок", "Попроси связаться с тобой и уточни время.", "Посмотри, как меняется местоимение рядом с разными глаголами.", "[Можешь] [позвонить мне/написать мне]?~Да, [я сделаю это] [после обеда/после урока].", "[Kannst du] [mich anrufen/mir schreiben]?~Ja, [ich mache das] [nach dem Mittagessen/nach dem Unterricht].#Anrufen требует mich, schreiben с адресатом требует mir.", "¿[Puedes] [llamarme/escribirme]?~Sí, [lo haré] [después de comer/después de clase].#К инфинитиву можно присоединить me. Возможен и порядок me puedes llamar.", "[Tu peux] [m’appeler/m’écrire] ?~Oui, [je le ferai] [après le déjeuner/après le cours].#Перед гласной местоимение me превращается в m’.", "你[能][给我打电话/给我写信]吗？~可以，[我会][午饭后/下课后]联系你。#Получатель действия стоит после 给. Для времени после события добавь 后.", ["nǐ néng gěi wǒ dǎ diàn huà ma", "kě yǐ wǒ huì wǔ fàn hòu lián xì nǐ", "nǐ néng gěi wǒ xiě xìn ma", "kě yǐ wǒ huì xià kè hòu lián xì nǐ"]],
  ["Поиск вещи", "Объясни, что ищешь и где вещь была раньше.", "Сопоставь предмет и последнее известное место.", "[Я ищу] [очки/ключи].~[Они] [были на стуле/были на полке].", "[Ich suche] [meine Brille/meine Schlüssel].~[Sie] [war auf dem Stuhl/waren im Regal].#Brille имеет единственное число, поэтому war. У Schlüssel во множественном числе используй waren.", "[Busco] [mis gafas/mis llaves].~[Estaban en la silla/Estaban en el estante].#Множественное число в прошедшем описании места требует estaban.", "[Je cherche] [mes lunettes/mes clés].~[Elles] [étaient sur la chaise/étaient sur l’étagère].#Оба существительных женского рода во множественном числе, поэтому elles.", "[我在找][眼镜/钥匙]。~刚才[在椅子上/在架子上]。#刚才 означает «только что». На расположение сверху указывает 上.", ["wǒ zài zhǎo yǎn jìng", "gāng cái zài yǐ zi shàng", "wǒ zài zhǎo yào shi", "gāng cái zài jià zi shàng"]],
  ["Просьба о помощи", "Попроси помочь с задачей и договорись, когда начать.", "Сделай просьбу вопросом и дождись подтверждения.", "[Поможешь мне] с [заданием/багажом]?~Конечно, [давай начнём] [сейчас/через минуту].", "[Hilfst du mir] [bei der Aufgabe/mit dem Gepäck]?~Klar, [fangen wir] [jetzt/in einer Minute] an.#После helfen адресат стоит в дательном падеже. Выбирай mir.", "¿[Me ayudas] con [la tarea/el equipaje]?~Claro, [empecemos] [ahora/en un minuto].#В вопросе с личной формой ayudas короткое me идёт перед глаголом.", "[Tu m’aides] avec [le devoir/les bagages] ?~Bien sûr, [commençons] [maintenant/dans une minute].#Dans перед сроком значит «через». Не путай с pendant, которое задаёт длительность.", "你[能帮我][做作业/拿行李]吗？~当然，[我们][现在/一分钟后]开始吧。#После 帮我 можно сразу поставить действие человека, который помогает.", ["nǐ néng bāng wǒ zuò zuò yè ma", "dāng rán wǒ men xiàn zài kāi shǐ ba", "nǐ néng bāng wǒ ná xíng lǐ ma", "dāng rán wǒ men yì fēn zhōng hòu kāi shǐ ba"]],
  ["Учимся спрашивать", "Уточни непонятное слово и попроси привести пример.", "Отличай вопрос о значении от просьбы показать употребление.", "[Что значит] [это слово/эта фраза]?~[Покажите] мне [пример/картинку], пожалуйста.", "[Was bedeutet] [dieses Wort/dieser Satz]?~[Zeigen Sie] mir bitte [ein Beispiel/ein Bild].#Вежливая просьба начинается с глагола, а Sie остаётся после него.", "¿[Qué significa] [esta palabra/esta frase]?~[Muéstreme] [un ejemplo/una imagen], por favor.#В muéstreme сохрани ударение при присоединении me к глаголу.", "[Que veut dire] [ce mot/cette phrase] ?~[Montrez-moi] [un exemple/une image], s’il vous plaît.#В утвердительной команде moi ставят после глагола через дефис.", "[这个词/这句话][是什么意思]？~请[给我看][一个例子/一张图]。#Для слова подходит 个, для предложения — 句.", ["zhè ge cí shì shénme yì si", "qǐng gěi wǒ kàn yí gè lì zi", "zhè jù huà shì shénme yì si", "qǐng gěi wǒ kàn yī zhāng tú"]],
  ["Договорились о встрече", "Согласуй место, день и время в короткой переписке.", "Проверь, что ответ подтверждает место и добавляет время.", "[Встретимся] завтра [в кафе/в парке]?~[Договорились], в [два/семь]!", "[Treffen wir uns] morgen [im Café/im Park]?~[Abgemacht], um [zwei/sieben] Uhr!", "¿[Quedamos] mañana [en la cafetería/en el parque]?~[De acuerdo], ¡a las [dos/siete]!", "[On se retrouve] demain [au café/au parc] ?~[D’accord], à [deux/sept] heures !", "明天[在咖啡馆/在公园][见面]吗？~[说好了]，[两点/七点]见！#После времени добавь 见 для короткого прощания с договорённостью о встрече.", ["míng tiān zài kā fēi guǎn jiàn miàn ma", "shuō hǎo le liǎng diǎn jiàn", "míng tiān zài gōng yuán jiàn miàn ma", "shuō hǎo le qī diǎn jiàn"]],
  ["Неожиданный выходной", "Расскажи, как изменились планы и чем закончился день.", "Отдели намерение от результата. Вторая реплика объясняет, чем человек занялся в итоге.^Где человек в итоге провёл время во второй истории?^В саду^В кино^В музее", "[Вчера] мы хотели [сходить в музей/пойти в кино].~[Вместо этого] мы [остались дома/работали в саду].", "[Gestern] wollten wir [ins Museum gehen/ins Kino gehen].~[Stattdessen] [sind wir zu Hause geblieben/haben wir im Garten gearbeitet].#С bleiben в Perfekt нужен sein, а с arbeiten — haben.", "[Ayer] queríamos [ir al museo/ir al cine].~[En vez de eso], [nos quedamos en casa/trabajamos en el jardín].#Queríamos описывает намерение в прошлом, а nos quedamos сообщает о результате.", "[Hier], nous voulions [aller au musée/aller au cinéma].~[À la place], nous [sommes restés chez nous/avons travaillé dans le jardin].#Для фона используй imparfait, для произошедшего события — passé composé.", "[昨天]我们本来想[去博物馆/去看电影]。~[结果]我们[待在家里/在花园里干活了]。#本来想 вводит исходный замысел. 结果 показывает, что получилось в действительности.", ["zuó tiān wǒ men běn lái xiǎng qù bó wù guǎn", "jié guǒ wǒ men dài zài jiā lǐ", "zuó tiān wǒ men běn lái xiǎng qù kàn diàn yǐng", "jié guǒ wǒ men zài huā yuán lǐ gàn huó le"]],
  ["Опоздание и предупреждение", "Сообщи причину опоздания и ожидаемое время прибытия.", "Оцени, что уже случилось, а что пока только прогноз.^Что известно о второй поездке?^Человек ещё в пути^Человек уже прибыл^Встречу отменили", "[Прости], я [пропустил автобус/застрял в пробке].~[Буду] примерно через [десять минут/полчаса].", "[Entschuldige], ich [habe den Bus verpasst/stecke im Stau].~[Ich bin] in etwa [zehn Minuten/einer halben Stunde] da.#Для срока через некоторое время используй in с дательным падежом.", "[Perdona], [he perdido el autobús/estoy en un atasco].~[Llegaré] dentro de unos [diez minutos/treinta minutos].#Dentro de задаёт отсчёт от настоящего момента. Llegaré указывает на будущее.", "[Excuse-moi], [j’ai raté le bus/je suis dans les embouteillages].~[J’arrive] dans [dix minutes environ/une demi-heure environ].#J’arrive в настоящем времени может обозначать близкое будущее.", "[对不起]，我[没赶上公交车/堵在路上了]。~[我]大概[十分钟/半个小时]后到。#没赶上 передаёт неудавшуюся попытку успеть, а 大概 делает срок примерным.", ["duì bù qǐ wǒ méi gǎn shàng gōng jiāo chē", "wǒ dà gài shí fēn zhōng hòu dào", "duì bù qǐ wǒ dǔ zài lù shàng le", "wǒ dà gài bàn gè xiǎo shíhou dào"]],
  ["Два варианта жилья", "Сопоставь два жилья и обоснуй выбор.", "Уступка сохраняет недостаток выбранного варианта. При пересказе не теряй его.^В чём преимущество второй квартиры?^Близость к работе^Большая кухня^Низкая цена", "[Эта квартира] [дешевле/меньше], чем та.~[Но] она [дальше от метро/ближе к работе].", "[Diese Wohnung] ist [billiger/kleiner] als die andere.~[Aber] sie ist [weiter von der U-Bahn entfernt/näher am Arbeitsplatz].#Сравнительная степень требует als. У nah при сравнении появляется ä.", "[Este piso] es [más barato/más pequeño] que el otro.~[Pero] está [más lejos del metro/más cerca del trabajo].#Для свойства используй es, для расстояния — está.", "[Cet appartement] est [moins cher/plus petit] que l’autre.~[Mais] il est [plus loin du métro/plus près du travail].#Plus и moins задают направление сравнения, que вводит второй объект.", "[这套房子]比那套[便宜/小]。~[但是]它[离地铁站更远/离上班的地方更近]。#После 比 сначала укажи второй объект и лишь затем признак.", ["zhè tào fáng zi bǐ nà tào pián yi", "dàn shì tā lí dì tiě zhàn gèng yuǎn", "zhè tào fáng zi bǐ nà tào xiǎo", "dàn shì tā lí shàng bān de dì fāng gèng jìn"]],
  ["Дела до отъезда", "Объясни, что уже сделано и что ещё осталось.", "Раздели выполненное действие и незаконченный пункт списка.^Что осталось сделать во втором случае?^Собрать чемодан^Купить билеты^Забронировать номер", "Я [уже] [купил билеты/забронировал номер].~[Осталось] [распечатать билеты/собрать чемодан].", "Ich habe [schon] [die Fahrkarten gekauft/das Zimmer gebucht].~[Ich muss noch] [die Fahrkarten ausdrucken/den Koffer packen].#После muss глагол действия идёт в конец как инфинитив.", "[Ya] he [comprado los billetes/reservado la habitación].~[Me falta] [imprimir los billetes/hacer la maleta].#После me falta назови оставшееся действие в инфинитиве.", "J’ai [déjà] [acheté les billets/réservé la chambre].~[Il me reste à] [imprimer les billets/faire ma valise].#Déjà ставь между вспомогательным глаголом и причастием.", "我[已经][买好票了/订好房间了]。~[还得][把票打印出来/收拾行李]。#Дополнение 好 указывает на готовый результат. 还得 выражает оставшуюся необходимость.", ["wǒ yǐ jīng mǎi hǎo piào le", "hái dé bǎ piào dǎ yìn chū lái", "wǒ yǐ jīng dìng hǎo fáng jiān le", "hái dé shōu shí xíng lǐ"]],
  ["Два события в прошлом", "Опиши, что происходило в момент неожиданного события.", "Найди длительное действие и событие, которое его прервало.^Что произошло во время второй беседы?^Погас свет^Пришёл поезд^Зазвонил телефон", "[Когда] мы [ждали поезд/обсуждали план], случилось неожиданное.~[Вдруг] [зазвонил телефон/погас свет].", "[Als] wir [auf den Zug warteten/den Plan besprachen], passierte etwas Unerwartetes.~[Plötzlich] [klingelte das Telefon/ging das Licht aus].", "[Mientras] [esperábamos el tren/comentábamos el plan], pasó algo inesperado.~[De repente], [sonó el teléfono/se apagó la luz].", "[Pendant que] nous [attendions le train/discutions du projet], un imprévu est survenu.~[Soudain], [le téléphone a sonné/la lumière s’est éteinte].", "我们[等火车/讨论计划]的[时候]，发生了一件意外的事。~[突然]，[电话响了/灯灭了]。", ["wǒ men děng huǒ chē de shíhou fā shēng le yī jiàn yì wài de shì", "tū rán diàn huà xiǎng le", "wǒ men tǎo lùn jì huà de shíhou fā shēng le yī jiàn yì wài de shì", "tū rán dēng miè le"]],
  ["Посылка с условием", "Дай курьеру условную инструкцию и договорись об уведомлении.", "Действие зависит от условия. Отделяй инструкцию курьеру от обещания в ответ.^Что обещает второй собеседник?^Отправить сообщение^Оставить коробку у двери^Отменить доставку", "[Если] меня не будет, [оставьте посылку у соседей/позвоните в офис].~[Хорошо], я [вам перезвоню/отправлю вам сообщение].", "[Wenn] ich nicht da bin, [geben Sie das Paket bei den Nachbarn ab/rufen Sie im Büro an].~[In Ordnung], ich [rufe Sie zurück/schicke Ihnen eine Nachricht].", "[Si] no estoy, [deje el paquete a los vecinos/llame a la oficina].~[De acuerdo], [le devolveré la llamada/le enviaré un mensaje].", "[Si] je suis absent, [laissez le colis aux voisins/appelez le bureau].~[Entendu], je [vous rappellerai/vous enverrai un message].", "[如果]我不在，请[把包裹交给邻居/给办公室打电话]。~[好的]，我会[给您回电话/给您发消息]。", ["rú guǒ wǒ bù zài qǐng bǎ bāo guǒ jiāo gěi lín jū", "hǎo de wǒ huì gěi nín huí diàn huà", "rú guǒ wǒ bù zài qǐng gěi bàn gōng shì dǎ diàn huà", "hǎo de wǒ huì gěi nín fā xiāo xī"]],
  ["Привычки в прошлом", "Сравни прежний распорядок с сегодняшним и объясни изменение.", "Маркеры времени помогают отличить устойчивую привычку от разового события.^Как изменился способ добираться на работу во втором случае?^Теперь человек идёт пешком^Теперь ездит на работу на машине^Теперь работает из дома", "[Раньше] я [ездил в офис на автобусе/ездил на работу на машине].~[Теперь] я [работаю из дома/хожу на работу пешком].", "[Früher] [fuhr ich mit dem Bus ins Büro/fuhr ich mit dem Auto zur Arbeit].~[Heute] [arbeite ich von zu Hause aus/gehe ich zu Fuß zur Arbeit].", "[Antes] [iba a la oficina en autobús/iba al trabajo en coche].~[Ahora] [trabajo desde casa/voy al trabajo a pie].", "[Avant], [je prenais le bus pour aller au bureau/j’allais au travail en voiture].~[Maintenant], [je travaille de chez moi/je vais au travail à pied].", "[以前]我[坐公交车去办公室/开车上班]。~[现在]我[在家工作/走路上班]。", ["yǐ qián wǒ zuò gōng jiāo chē qù bàn gōng shì", "xiàn zài wǒ zài jiā gōng zuò", "yǐ qián wǒ kāi chē shàng bān", "xiàn zài wǒ zǒu lù shàng bān"]],
  ["Косвенный вопрос", "Вежливо запроси информацию и передай полученный ответ.", "Встраивай вопрос в просьбу. Проверь порядок слов во второй части.^К какому сроку нужно подать вторую заявку?^До пятницы^До понедельника^После пятницы", "[Подскажите], [где получить справку/когда заканчивается приём заявок]?~[Мне сказали], что [её выдают внизу/подать заявку нужно до пятницы].", "[Können Sie mir sagen], [wo ich die Bescheinigung bekomme/wann die Anmeldefrist endet]?~[Mir wurde gesagt], [dass man sie unten bekommt/dass man sich vor Freitag anmelden muss].#В косвенном вопросе спрягаемый глагол переходит в конец придаточного.", "¿[Podría decirme] [dónde recoger el certificado/cuándo termina el plazo de inscripción]?~[Me dijeron] que [lo entregan abajo/hay que inscribirse antes del viernes].#Сохраняй ударения в dónde и cuándo даже внутри косвенного вопроса.", "[Pourriez-vous me dire] [où retirer l’attestation/quand les inscriptions se terminent] ?~[On m’a dit] [qu’on la délivre en bas/qu’il faut s’inscrire avant vendredi].#Инверсия возможна в главной просьбе. Во вложенном вопросе оставь прямой порядок.", "[请问]，[在哪里领证明/报名什么时候截止]？~[有人告诉我]，[在楼下领/要在星期五之前报名]。#Наречие времени 什么时候 ставится на место ожидаемого ответа.", ["qǐng wèn zài nǎ lǐ lǐng zhèng míng", "yǒu rén gào sù wǒ zài lóu xià lǐng", "qǐng wèn bào míng shénme shíhou jié zhǐ", "yǒu rén gào sù wǒ yào zài xīng qī wǔ zhī qián bào míng"]],
  ["Объяснение маршрута", "Уточни, какой путь доступен, и предложи обход.", "Отличи временную недоступность от постоянного запрета.^Почему во втором разговоре советуют лестницу?^Лифт не работает^Лестницу ремонтируют^Вход в здание закрыт", "[К сожалению], [мост закрыт на ремонт/лифт временно не работает].~[Поэтому] лучше [пройти через парк/подняться по лестнице].", "[Leider] [ist die Brücke wegen Bauarbeiten gesperrt/ist der Aufzug vorübergehend außer Betrieb].~[Deshalb] sollten Sie [durch den Park gehen/die Treppe nehmen].", "[Por desgracia], [el puente está cerrado por obras/el ascensor no funciona temporalmente].~[Por eso] es mejor [cruzar el parque/subir por las escaleras].", "[Malheureusement], [le pont est fermé pour travaux/l’ascenseur est momentanément hors service].~Il vaut [donc] mieux [traverser le parc/prendre l’escalier].", "[很遗憾]，[桥正在维修，暂时封闭/电梯暂时停用]。~[所以]最好[穿过公园/走楼梯]。", ["hěn yí hàn qiáo zhèng zài wéi xiū zàn shí fēng bì", "suǒ yǐ zuì hǎo chuān guò gōng yuán", "hěn yí hàn diàn tī zàn shí tíng yòng", "suǒ yǐ zuì hǎo zǒu lóu tī"]],
  ["Дистанция в пересказе", "Передай заявление организации и обозначь, что проверено независимо.", "Источник и подтверждение — разные части сообщения. Уточни, кто отвечает за исходное утверждение.^Что можно утверждать после второй реплики?^Проверка ещё идёт^Отчёт подтверждён полностью^Проверку отменили", "[По словам компании], [расходы сократились/качество улучшилось].~[Однако] независимая проверка [не подтвердила эту оценку/ещё не завершена].", "[Laut Unternehmen] [seien die Kosten gesunken/habe sich die Qualität verbessert].~[Allerdings] [hat eine unabhängige Prüfung die Einschätzung nicht bestätigt/ist die unabhängige Prüfung noch nicht abgeschlossen].#Формы seien и habe в косвенной речи помогают отделить слова источника от голоса автора.", "[Según la empresa], [los gastos se han reducido/la calidad ha mejorado].~[Sin embargo], una auditoría independiente [no confirmó esa valoración/aún no ha concluido].", "[Selon l’entreprise], [les dépenses auraient diminué/la qualité se serait améliorée].~[Toutefois], une vérification indépendante [n’a pas confirmé cette appréciation/n’est pas encore terminée].#Условное наклонение прошедшего времени может маркировать сведения, которые автор не подтверждает лично.", "[据公司称]，[成本有所下降/质量有所提高]。~[然而]，独立审查[未能证实这一判断/尚未结束]。", ["jù gōng sī chēng chéng běn yǒu suǒ xià jiàng", "rán ér dú lì shěn chá wèi néng zhèng shí zhè yī pàn duàn", "jù gōng sī chēng zhì liàng yǒu suǒ tí gāo", "rán ér dú lì shěn chá shàng wèi jié shù"]],
  ["Исключение из правила", "Назови правило и объясни, когда возможно отступление.", "Сначала выдели стандартный порядок, потом укажи, кто и при каком условии может его изменить.^Кто вправе разрешить исключение по второй версии?^Руководитель^Любой сотрудник^Сам посетитель", "[Как правило], [заявки принимаются онлайн/доступ предоставляется на месяц].~[Исключение] возможно [при техническом сбое/с согласия руководителя].", "[In der Regel] [werden Anträge online eingereicht/wird der Zugang für einen Monat gewährt].~[Eine Ausnahme] ist [bei einer technischen Störung/mit Zustimmung der Leitung] möglich.", "[Por regla general], [las solicitudes se presentan en línea/el acceso se concede por un mes].~Cabe [una excepción] [en caso de fallo técnico/con el visto bueno de la dirección].", "[En règle générale], [les demandes sont déposées en ligne/l’accès est accordé pour un mois].~[Une dérogation] est possible [en cas de panne technique/avec l’accord de la direction].", "[一般来说]，[申请须在线提交/访问权限有效期为一个月]。~[遇到技术故障时/经主管同意]可以[破例]。", ["yì bān lái shuō shēn qǐng xū zài xiàn tí jiāo", "yù dào jì shù gù zhàng shí kě yǐ pò lì", "yì bān lái shuō fǎng wèn quán xiàn yǒu xiào qī wèi yí gè yuè", "jīng zhǔ guǎn tóng yì kě yǐ pò lì"]],
  ["Несостоявшаяся возможность", "Объясни, чего не произошло и какое последствие можно было предотвратить.", "В нереальном условии прошедшего времени названный результат только воображается.^Какой факт подразумевается во второй версии?^Поезд ушёл без говорящих^Поезд отменили^Билеты были возвращены", "[Если бы] мы [получили письмо/вышли пораньше], всё сложилось бы иначе.~[Тогда] мы бы [не пропустили срок/успели на поезд].", "[Hätten] wir [den Brief erhalten/das Haus früher verlassen], wäre alles anders gekommen.~[Dann] hätten wir [die Frist nicht versäumt/den Zug erreicht].#Условие без wenn может начинаться с hätten. Причастие остаётся в конце.", "[Si] [hubiéramos recibido la carta/hubiéramos salido antes], todo habría sido distinto.~[Entonces] [no habríamos incumplido el plazo/habríamos llegado a tiempo para tomar el tren].#В условии ставь hubiera с причастием, в результате — habría с причастием.", "[Si] nous [avions reçu la lettre/étions partis plus tôt], tout aurait été différent.~[Dans ce cas], nous [n’aurions pas dépassé le délai/aurions eu notre train].#После si используй plus-que-parfait. Условное наклонение относится к результату.", "[要是]我们[收到了那封信/早点出门]，结果就不同了。~[那样的话]，我们就[不会错过截止日期了/能赶上火车了]。#要是 и 就 соединяют условие и следствие. Контекст показывает, что возможность упущена.", ["yào shì wǒ men shōu dào le nà fēng xìn jié guǒ jiù bù tóng le", "nà yàng de huà wǒ men jiù bú huì cuò guò jié zhǐ rì qī le", "yào shì wǒ men zǎo diǎn chū mén jié guǒ jiù bù tóng le", "nà yàng de huà wǒ men jiù néng gǎn shàng huǒ chē le"]],
  ["Две стороны решения", "Изложи выгоду, назови издержку и предложи критерий выбора.", "Уступка признаёт сильную сторону решения. Основная часть ограничивает вывод.^Какой риск остался во втором предложении?^Придётся дольше ждать^Оборудование не сертифицировано^Тариф обязательно вырастет", "[Хотя] [тариф ниже/новый маршрут короче], есть и обратная сторона.~[В частности], [оборудование оплачивается отдельно/интервалы между автобусами больше].", "[Obwohl] [der Tarif günstiger ist/die neue Strecke kürzer ist], gibt es einen Nachteil.~[Insbesondere] [muss die Ausrüstung separat bezahlt werden/sind die Abstände zwischen den Bussen größer].", "[Aunque] [la tarifa es más baja/la nueva ruta es más corta], hay un inconveniente.~[En concreto], [el equipo se paga aparte/los autobuses pasan con menos frecuencia].", "[Bien que] [le tarif soit plus bas/le nouveau trajet soit plus court], il y a un inconvénient.~[En particulier], [le matériel est facturé à part/les bus passent moins souvent].#После bien que употреби subjonctif. У être в третьем лице здесь форма soit.", "[虽然][价格更低/新路线更短]，但也有不足。~[具体来说]，[设备要另收费/公交车的发车间隔更长]。", ["suī rán jià gé gèng dī dàn yě yǒu bù zú", "jù tǐ lái shuō shè bèi yào lìng shōu fèi", "suī rán xīn lù xiàn gèng duǎn dàn yě yǒu bù zú", "jù tǐ lái shuō gōng jiāo chē de fā chē jiàn gé gèng zhǎng"]],
  ["Деловая переписка", "Запроси уточнение без обвинения и предложи срок ответа.", "Смягчи просьбу условной формой и укажи, какую именно информацию нужно получить.^Что просят сообщить во втором письме?^Дату поставки^Причину задержки^Итоговую стоимость", "[Будем признательны], если вы [уточните сумму/подтвердите дату поставки].~[По возможности] ответьте [до полудня/до среды].", "[Wir wären Ihnen dankbar], wenn Sie [den Betrag präzisieren/den Liefertermin bestätigen] könnten.~Bitte antworten Sie [nach Möglichkeit] [vor Mittag/vor Mittwoch].", "[Le agradeceríamos] que [aclarara el importe/confirmara la fecha de entrega].~[Si es posible], responda [antes del mediodía/antes del miércoles].", "[Nous vous serions reconnaissants] de [préciser le montant/confirmer la date de livraison].~[Si possible], merci de répondre [avant midi/avant mercredi].", "[烦请]您[说明具体金额/确认交货日期]。~[如方便]，请在[中午前/周三前]回复。", ["fán qǐng nín shuō míng jù tǐ jīn é", "rú fāng biàn qǐng zài zhōng wǔ qián huí fù", "fán qǐng nín què rèn jiāo huò rì qī", "rú fāng biàn qǐng zài zhōu sān qián huí fù"]],
  ["Пределы обобщения", "Сформулируй осторожный вывод и укажи границу применимости.", "Сравни состав выборки с группой людей, о которых собираются сделать вывод.^Почему второй вывод нельзя распространить на всех жителей?^Изучали только посетителей библиотеки^Исследование охватило все районы^Отчёт не содержит дат", "[Исследование охватывает] только [выпускников одного года/посетителей библиотеки].~[Поэтому] вывод нельзя распространить [на все поколения/на всех жителей города].", "[Die Studie erfasst] nur [einen Abschlussjahrgang/Bibliotheksbesucher].~[Daher] lässt sich der Befund nicht [auf alle Generationen/auf die gesamte Stadtbevölkerung] übertragen.", "[El estudio abarca] únicamente [a los graduados de un mismo año/a los usuarios de la biblioteca].~[Por consiguiente], la conclusión no puede extrapolarse [a todas las generaciones/a todos los habitantes de la ciudad].", "[L’étude porte] uniquement sur [une promotion de diplômés/les usagers de la bibliothèque].~[Par conséquent], on ne saurait étendre cette conclusion [à toutes les générations/à l’ensemble des habitants].", "[研究对象]仅限于[同一届毕业生/图书馆的读者]。~[因此]，这一结论不能推广到[所有年龄段/全体市民]。", ["yán jiū duì xiàng jǐn xiàn yú tóng yī jiè bì yè shēng", "yīn cǐ zhè yī jié lùn bù néng tuī guǎng dào suǒ yǒu nián líng duàn", "yán jiū duì xiàng jǐn xiàn yú tú shū guǎn de dú zhě", "yīn cǐ zhè yī jié lùn bù néng tuī guǎng dào quán tǐ shì mín"]],
  ["Причина или необходимое условие", "Укажи необходимое условие и объясни, почему его недостаточно.", "Условие может быть обязательным для результата, но не гарантировать его. Сохрани обе части рассуждения.^Достаточно ли второй группе зарегистрироваться?^Нет, ещё нужен отбор^Да, место уже гарантировано^Регистрация вообще не требуется", "[Для участия] необходимо [получить разрешение/зарегистрироваться заранее].~[Само по себе] это [не заменяет страховку/не освобождает от отбора].", "[Für die Teilnahme] muss man [eine Genehmigung einholen/sich vorab anmelden].~Das [allein] [ersetzt keine Versicherung/befreit nicht vom Auswahlverfahren].", "[Para participar] es imprescindible [obtener un permiso/inscribirse con antelación].~Eso [por sí solo] [no sustituye al seguro/no exime del proceso de selección].", "[Pour participer], il faut [obtenir une autorisation/s’inscrire au préalable].~Cela [en soi] [ne remplace pas une assurance/ne dispense pas de la sélection].", "[要参加活动]，必须[取得许可/提前报名]。~[仅凭]这一点，[不能代替保险/还不能免去选拔环节]。", ["yào cān jiā huó dòng bì xū qǔ dé xǔ kě", "jǐn píng zhè yì diǎn bù néng dài tì bǎo xiǎn", "yào cān jiā huó dòng bì xū tí qián bào míng", "jǐn píng zhè yì diǎn hái bù néng miǎn qù xuǎn bá huán jié"]],
  ["Скрытая оговорка в договоре", "Перефразируй обязательство, сохранив ограничение его действия.", "Слова «при условии» ограничивают обещание. Проверь, на ком лежит необходимое действие.^Когда возможна вторая выплата?^Когда расходы подтверждены^До подачи документов^При любом исходе", "[Договор предусматривает] [возврат взноса/возмещение расходов].~[При условии], что [заявка отозвана в срок/расходы документально подтверждены].", "[Der Vertrag sieht] [die Rückzahlung des Beitrags/die Erstattung der Kosten] vor.~[Vorausgesetzt], [der Antrag wird fristgerecht zurückgezogen/die Kosten werden durch Belege nachgewiesen].", "[El contrato prevé] [la devolución de la cuota/el reembolso de los gastos].~[Siempre que] [se retire la solicitud a tiempo/se justifiquen los gastos documentalmente].", "[Le contrat prévoit] [le remboursement de la cotisation/le remboursement des frais].~[À condition que] [la demande soit retirée à temps/les frais soient justifiés par des pièces comptables].", "[合同规定]可以[退还会费/报销费用]。~[前提是][在规定期限内撤回申请/提供费用凭证]。", ["hé tóng guī dìng kě yǐ tuì huán huì fèi", "qián tí shì zài guī dìng qī xiàn nèi chè huí shēn qǐng", "hé tóng guī dìng kě yǐ bào xiāo fèi yòng", "qián tí shì tí gōng fèi yòng píng zhèng"]],
  ["Условная рекомендация", "Дай рекомендацию с оговоркой и укажи, когда её пересмотреть.", "Отдели действие на сегодня от сигнала, при котором решение нужно пересмотреть.^Когда вернутся ко второму решению?^При росте числа жалоб^В конце любого месяца^После покупки оборудования", "[Пока что] разумно [сохранить расписание/оставить тариф без изменений].~[Вернёмся к вопросу], если [снизится посещаемость/жалоб станет больше].", "[Vorerst] erscheint es sinnvoll, [den Fahrplan beizubehalten/den Tarif unverändert zu lassen].~[Wir greifen die Frage wieder auf], falls [die Besucherzahlen sinken/die Beschwerden zunehmen].", "[Por el momento] conviene [mantener el horario/dejar la tarifa intacta].~[Retomaremos la cuestión] si [baja la asistencia/aumentan las quejas].", "[Pour l’instant], il paraît judicieux de [maintenir les horaires/laisser le tarif inchangé].~[Nous réexaminerons la question] si [la fréquentation baisse/les réclamations se multiplient].", "[目前]最好[保留原来的时间表/维持原价]。~如果[到场人数减少/投诉增多]，[我们将重新讨论这个问题]。", ["mù qián zuì hǎo bǎo liú yuán lái de shí jiān biǎo", "rú guǒ dào chǎng rén shù jiǎn shǎo wǒ men jiāng chóng xīn tǎo lùn zhè ge wèn tí", "mù qián zuì hǎo wéi chí yuán jià", "rú guǒ tóu sù zēng duō wǒ men jiāng chóng xīn tǎo lùn zhè ge wèn tí"]],
  ["Различие между источниками", "Сопоставь два отчёта, не приписывая авторам прямого противоречия.", "Прежде чем сравнивать цифры, выясни, что измерялось и за какой период.^Почему во втором случае цифры могут различаться?^Годовую сумму сопоставили с квартальной^Изменили валюту^Один из источников поддельный", "[Первый отчёт] учитывает [только продажи в магазинах/выручку за весь год].~[Второй же] охватывает [также интернет-заказы/только последний квартал].", "[Der erste Bericht] erfasst [nur stationäre Verkäufe/den gesamten Jahresumsatz].~[Der zweite hingegen] berücksichtigt [auch Onlinebestellungen/nur das letzte Quartal].", "[El primer informe] recoge [solo las ventas en tiendas físicas/los ingresos de todo el año].~[El segundo, en cambio], incluye [también los pedidos por internet/solo el último trimestre].", "[Le premier rapport] recense [les seules ventes en magasin/les recettes de toute l’année].~[Le second, en revanche], inclut [aussi les commandes en ligne/uniquement le dernier trimestre].", "[第一份报告]统计的是[实体店的销售额/全年营业收入]。~[第二份报告则][还包括网络订单/仅涉及最后一个季度]。", ["dì yī fèn bào gào tǒng jì de shì shí tǐ diàn de xiāo shòu é", "dì èr fèn bào gào zé hái bāo kuò wǎng luò dìng dān", "dì yī fèn bào gào tǒng jì de shì quán nián yíng yè shōu rù", "dì èr fèn bào gào zé jǐn shè jí zuì hòu yí gè jì dù"]],
  ["Подтекст сдержанной похвалы", "Объясни скрытую оценку и перефразируй её нейтрально.", "Сопоставь буквальную похвалу с тем, что автор намеренно обходит молчанием. Подтекст — возможное прочтение, не установленный факт.^Какой вывод осторожнее во второй версии?^Автор сомневается в доказательствах^Работа доказала гипотезу^Автор отказывается читать статью", "[Надо признать], у автора [редкая смелость/богатое воображение].~[Жаль только], что [источники не указаны/доказательства куда скромнее].", "[Zugegeben], der Autor verfügt über [bemerkenswerten Mut/eine rege Fantasie].~[Schade nur], dass [die Quellenangaben fehlen/die Belege weitaus dürftiger ausfallen].", "[Hay que reconocer] que al autor no le falta [valentía/imaginación].~[Lástima] que [no cite sus fuentes/las pruebas sean bastante más modestas].", "[Il faut reconnaître] à l’auteur [une audace rare/une imagination fertile].~[Dommage toutefois] que [les sources ne soient pas citées/les preuves soient bien plus modestes].", "[不得不承认]，作者[勇气可嘉/想象力丰富]。~[只可惜][没有注明出处/证据远没有那么充分]。", ["bù dé bù chéng rèn zuò zhě yǒng qì kě jiā", "zhǐ kě xī méi yǒu zhù míng chū chǔ", "bù dé bù chéng rèn zuò zhě xiǎng xiàng lì fēng fù", "zhǐ kě xī zhèng jù yuǎn méi yǒu nà me chōng fèn"]],
  ["Смена смыслового акцента", "Передай одну позицию дважды, меняя фокус возражения.", "Установи, какую часть чужого вывода говорящий принимает. Отрицание относится лишь к спорной части.^Что именно отвергает второй говорящий?^Неизбежность последствий^Саму возможность риска^Все данные исследования", "[Я не оспариваю] [подлинность документа/существование риска].~[Сомнение вызывает] [его толкование/неизбежность последствий].", "[Ich bestreite] [die Echtheit des Dokuments/das Bestehen eines Risikos] nicht.~[Fraglich ist] [dessen Auslegung/die Unausweichlichkeit der Folgen].", "[No pongo en duda] [la autenticidad del documento/la existencia del riesgo].~[Lo cuestionable es] [su interpretación/la inevitabilidad de las consecuencias].", "[Je ne conteste pas] [l’authenticité du document/l’existence du risque].~[Ce qui prête à discussion, c’est] [son interprétation/le caractère inéluctable des conséquences].", "[我并不否认][文件的真实性/风险的存在]。~[值得商榷的是][对文件的解读/后果的必然性]。", ["wǒ bìng bù fǒu rèn wén jiàn de zhēn shí xìng", "zhí de shāng què de shì duì wén jiàn de jiě dú", "wǒ bìng bù fǒu rèn fēng xiǎn de cún zài", "zhí de shāng què de shì hòu guǒ de bì rán xìng"]],
  ["Неоднозначное согласие", "Раздели согласие с целью и согласие со способом её достижения.", "Уступительное начало не предсказывает итоговую позицию. Передай, что именно остаётся предметом переговоров.^Что поддержано во втором случае?^Принцип реформы^Конкретная дата запуска^Ускорение любой ценой", "[Я разделяю] [вашу обеспокоенность/основную идею реформы].~[Из этого не следует], что я [одобряю запрет/согласен со сроками].", "[Ich teile] [Ihre Bedenken/den Grundgedanken der Reform].~[Daraus folgt nicht], dass ich [das Verbot befürworte/mit dem Zeitplan einverstanden bin].", "[Comparto] [su preocupación/la idea central de la reforma].~[De ahí no se desprende] que [apruebe la prohibición/esté de acuerdo con los plazos].", "[Je partage] [votre inquiétude/l’idée directrice de la réforme].~[Cela ne signifie pas] que [j’approuve l’interdiction/j’accepte le calendrier proposé].", "[我认同][您的担忧/改革的基本理念]。~[这并不意味着]我[赞成禁令/同意这一时间安排]。", ["wǒ rèn tóng nín de dān yōu", "zhè bìng bù yì wèi zhe wǒ zàn chéng jìn lìng", "wǒ rèn tóng gǎi gé de jī běn lǐ niàn", "zhè bìng bù yì wèi zhe wǒ tóng yì zhè yī shí jiān ān pái"]],
  ["Сила отрицания", "Убери двусмысленность и точно обозначь предел отрицания.", "Различай отсутствие подтверждения и подтверждение отсутствия. В выводе не должно появиться более сильное утверждение.^Какой заголовок точен для второй версии?^Влияние пока не установлено^Влияние исключено^Причина уже доказана", "[Комиссия] не смогла [обнаружить следы вмешательства/установить влияние погоды].~[Это не доказывает], что [вмешательства не было/погода не сыграла роли].", "[Die Kommission] konnte [keine Spuren eines Eingriffs feststellen/den Einfluss des Wetters nicht nachweisen].~[Das beweist nicht], dass [kein Eingriff stattgefunden hat/das Wetter keine Rolle gespielt hat].", "[La comisión] no logró [detectar indicios de intervención/determinar la influencia del tiempo].~[Eso no demuestra] que [no hubiera intervención/el tiempo no influyera].", "[La commission] n’a pu [déceler de traces d’intervention/établir l’influence de la météo].~[Cela ne prouve pas] [qu’il n’y ait pas eu d’intervention/que la météo n’ait joué aucun rôle].", "[委员会]未能[发现干预的痕迹/确定天气的影响]。~[这并不能证明][没有发生过干预/天气没有起作用]。", ["wěi yuán huì wèi néng fā xiàn gān yù de hén jì", "zhè bìng bù néng zhèng míng méi yǒu fā shēng guò gān yù", "wěi yuán huì wèi néng què dìng tiān qì de yǐng xiǎng", "zhè bìng bù néng zhèng míng tiān qì méi yǒu qǐ zuò yòng"]],
  ["Финальная редактура заявления", "Составь короткое публичное уточнение, сохранив автора решения и степень обязательства.", "Сравни намерение, рекомендацию и юридическое обязательство. В исправленном варианте укажи, чей голос звучит в тексте.^Что следует из второй редакции?^Обязанность ещё не введена^Совет уже утвердил правило^Правило имеет обратную силу", "[В первоначальном сообщении] говорилось, что [срок гарантирован/правило обязательно].~[Уточняем], что совет [обозначил лишь ориентир/лишь рекомендовал эту меру].", "[In der ursprünglichen Mitteilung] hieß es, [der Termin sei garantiert/die Regel sei verbindlich].~[Wir stellen klar], dass der Rat [lediglich einen Richtwert genannt hat/die Maßnahme lediglich empfohlen hat].", "[En el comunicado inicial] se afirmó que [el plazo estaba garantizado/la norma era obligatoria].~[Precisamos] que el consejo [se limitó a fijar una fecha orientativa/se limitó a recomendar la medida].", "[Le communiqué initial] indiquait que [le délai était garanti/la règle était contraignante].~[Nous précisons] que le conseil [a simplement donné une date indicative/s’est borné à recommander cette mesure].", "[最初的公告]称[期限已有保证/该规定具有强制性]。~[特此澄清]，理事会[只是提出了一个参考日期/只是建议采取这一措施]。", ["zuì chū de gōng gào chēng qī xiàn yǐ yǒu bǎo zhèng", "tè cǐ chéng qīng lǐ shì huì zhǐ shì tí chū le yí gè cān kǎo rì qī", "zuì chū de gōng gào chēng gāi guī dìng jù yǒu qiáng zhì xìng", "tè cǐ chéng qīng lǐ shì huì zhǐ shì jiàn yì cǎi qǔ zhè yī cuò shī"]]
];

// A C1 report and its C2 follow-up. Both include the Russian translation, then DE, ES, FR, ZH.
// The two questions require evidence from the report or follow-up, beyond the short dialogue.
window.EDU.readingDossiers = [
  [
    "Библиотека при вокзале стала закрываться в десять вечера по четвергам. После восьми там за две недели опросили 120 человек, из них 96 попросили сохранить график. В газете появилось сообщение, что четыре пятых жителей за продление работы. В анкете не спрашивали место жительства. По журналу посещений известно, что вечером в зале ждут пересадок многие пассажиры. Листовки выдавали только на стойке возврата книг. Тот, кто ушёл раньше, ответить не мог.",
    "Seit zwei Wochen schließt die Bibliothek am Bahnhof donnerstags erst um zehn Uhr abends. Nach acht Uhr befragte das Personal an beiden Donnerstagen insgesamt 120 Personen. Davon wollten 96 die längeren Öffnungszeiten beibehalten. In der Lokalzeitung war daraufhin zu lesen, vier Fünftel der Stadtbevölkerung seien dafür. Nach dem Wohnort hatte sich allerdings niemand erkundigt. Aus dem Gästebuch geht hervor, dass abends auch viele Reisende die Wartezeit bis zum Anschlusszug im Lesesaal verbringen. Fragebögen lagen ausschließlich an der Rückgabetheke aus. Wer vor acht gegangen war, hatte keine Gelegenheit, sich zu äußern.",
    "Desde hace dos semanas, los jueves la biblioteca de la estación cierra a las diez de la noche. A partir de las ocho, el personal encuestó a un total de 120 personas, de las cuales 96 pidieron que se mantuviera el nuevo horario. El periódico local anunció que cuatro de cada cinco habitantes apoyaban la medida. Sin embargo, el cuestionario no incluía ninguna pregunta sobre el lugar de residencia. Según el libro de visitas, muchos viajeros esperan allí su próximo tren. Los impresos solo se entregaban en el mostrador de devoluciones. Quienes se marcharon antes de las ocho no pudieron opinar.",
    "Depuis deux semaines, la bibliothèque de la gare ferme à vingt-deux heures le jeudi. Sur les 120 personnes interrogées après vingt heures au cours de ces deux soirées, 96 ont souhaité le maintien du nouvel horaire. Le journal local en a conclu que quatre habitants sur cinq étaient favorables à la mesure. Or le questionnaire ne comportait aucune rubrique sur le lieu de résidence. À en croire le livre d’or, bien des voyageurs attendent leur correspondance dans la salle de lecture. Les formulaires étaient distribués uniquement au comptoir des retours. Les personnes parties plus tôt n’ont donc pas pu se prononcer.",
    "两周前，火车站旁的图书馆开始试行延时开放，每逢周四晚上十点才闭馆。工作人员在这两个周四晚上八点以后共访问了一百二十人，其中九十六人希望保留新作息。当地报纸据此声称，全市五分之四的居民赞成延长开放时间。然而，问卷上并没有要求填写居住地。翻阅留言簿就会发现，不少旅客晚上到阅览室来，是为了等候下一班列车。况且，问卷只在还书处发放，八点以前离馆的人根本没有机会表达意见。",
    "В рецензии на статью редактор напомнил, что корреспондент за один вечер успел «поговорить со всем городом, не отойдя от стойки». Он советует сохранить в заголовке число 96, но заменить «горожан» на «опрошенных посетителей». Корреспондент просит объяснить первую фразу. Редактор ответил так.",
    "Der Redakteur merkte in seiner Besprechung an, dem Verfasser sei es gelungen, „an einem einzigen Abend mit der ganzen Stadt zu sprechen, ohne sich auch nur einen Schritt vom Schalter zu entfernen“. Die Zahl 96 dürfe in der Überschrift stehen bleiben, sofern von befragten Gästen statt von Einwohnern die Rede sei. Auf die Bitte, das vermeintliche Lob zu erläutern, erwiderte er Folgendes.",
    "En su reseña el editor señaló que el autor había logrado «hablar con la ciudad entera en una sola tarde sin apartarse del mostrador». Aconsejó conservar la cifra de 96 en el titular siempre que se sustituyera «vecinos» por «visitantes encuestados». El periodista le pidió que aclarara el sentido de aquel aparente elogio. Esta fue la respuesta del editor.",
    "Dans sa critique, le rédacteur en chef observe que l’auteur a réussi à « consulter toute la ville en une soirée sans quitter le comptoir ». Il suggère de conserver le chiffre de 96 dans le titre, à condition de remplacer « habitants » par « usagers interrogés ». Prié de préciser le sens de ce qui semblait être un compliment, il répond en ces termes.",
    "主编在评语里写道，记者竟然“在一个晚上走访了全城，连柜台都没离开半步”。他建议标题里保留九十六这个数字，前提是把“市民”改成“受访读者”。记者拿不准那句话是否真的在夸自己，便请主编解释。主编这样回答。",
    "Какая деталь мешает даже определить долю местных среди респондентов?^В анкете нет вопроса о месте жительства^В газете нет названия города^Вопросы задавали только в поездах^Пассажиры могли жить в другом городе. Время выдачи анкет дополнительно исключало ранних посетителей.",
    "Может ли редактор сохранить число 96 и при этом отвергнуть вывод газеты?^Да, число относится к опрошенным посетителям^Нет, он отверг все измерения^Да, число доказывает мнение всего города^Ирония направлена на подмену группы. Число верно для выборки, а её представительность остаётся под вопросом."
  ],
  [
    "Городской оркестр устроил открытое прослушивание на двенадцать мест. До пятницы кандидату нужно заполнить анкету и прислать запись без имени. Система сразу сообщает, что документы приняты. Жюри прослушает файлы в понедельник и пригласит двадцать человек во второй тур. В прошлом году несколько кандидатов приняли автоматическое письмо за приглашение и приехали к зданию без назначенного времени. Поэтому в этом году организаторы просят не покупать билеты до получения личного письма с указанием зала и часа.",
    "Das Stadtorchester schreibt zwölf Plätze aus. Wer vorspielen möchte, muss bis Freitag ein Formular ausfüllen und eine Aufnahme ohne Namensangabe einreichen. Das System bestätigt den Eingang der Unterlagen umgehend. Am Montag hört die Jury die Aufnahmen an und lädt zwanzig Personen zur zweiten Runde ein. Im vergangenen Jahr hatten mehrere Bewerberinnen und Bewerber die automatische Bestätigung bereits für eine Einladung gehalten und waren ohne Termin vor dem Gebäude erschienen. Deshalb bittet die Leitung diesmal ausdrücklich darum, mit dem Kauf einer Fahrkarte zu warten, bis ein persönlich adressiertes Schreiben mit Saalnummer und Uhrzeit vorliegt.",
    "La orquesta municipal convoca audiciones para cubrir doce plazas. Antes del viernes hay que rellenar un formulario y enviar una grabación sin nombre. El sistema confirma de inmediato la recepción de los documentos. El lunes el jurado escuchará los archivos e invitará a veinte personas a la segunda ronda. El año pasado varios aspirantes confundieron el acuse de recibo automático con una invitación y se presentaron en la puerta sin cita. Para evitar que se repita la situación, la organización ruega este año que nadie compre un billete de tren hasta recibir una carta personal con el número de sala y la hora.",
    "L’orchestre municipal organise des auditions pour pourvoir douze postes. Les candidats doivent remplir une fiche et déposer un enregistrement anonyme avant vendredi. Un accusé de réception leur parvient aussitôt. Lundi, le jury écoutera les enregistrements et invitera vingt personnes à participer au second tour. L’an dernier, plusieurs candidats avaient pris le message automatique pour une convocation et s’étaient présentés devant le bâtiment sans rendez-vous. La direction leur demande donc cette année de différer l’achat de leur billet de train jusqu’à la réception d’un courrier personnel précisant le numéro de la salle et l’heure de passage.",
    "市乐团公开招考十二名演奏员。报考者须在星期五前填好表格，上传一份没有署名的录音。系统随即发出回执，告知材料已经收到。评委将在星期一听取录音，挑选二十人进入第二轮。去年，有几个报考者误把系统自动发出的回执当成了复试通知，没约时间就赶到了门口。为了避免类似情况再次发生，主办方今年特意提醒大家，等收到写有考场号码和具体时间的个人通知之后，再购买前往考场的火车票。",
    "Один из музыкантов считает, что раз текст автоматического письма остался прежним, прошлогодняя путаница неизбежно повторится. Секретарь замечает, что теперь над письмом видна надпись «Только подтверждение получения». Она просит отложить вывод до второго тура и добавляет следующее.",
    "Ein Musiker meint, die Verwechslung vom Vorjahr werde sich zwangsläufig wiederholen, da der Wortlaut der automatischen Nachricht unverändert geblieben sei. Die Sekretärin gibt zu bedenken, dass über dem Schreiben inzwischen der deutlich sichtbare Hinweis „Nur eine Eingangsbestätigung“ stehe. Man möge doch die zweite Runde abwarten, ehe man ein Urteil fälle, fügt sie hinzu und präzisiert ihre Haltung.",
    "Un músico sostiene que, puesto que el texto del correo automático sigue intacto, la confusión del año pasado se repetirá irremediablemente. La secretaria recuerda que encima del mensaje figura ahora un aviso bien visible que dice «Solo acuse de recibo». Pide que se espere a la segunda ronda antes de sacar conclusiones y puntualiza su postura en los siguientes términos.",
    "Un musicien juge que la confusion de l’an dernier se reproduira fatalement puisque le texte du message automatique est resté inchangé. La secrétaire fait observer que le courrier est désormais précédé d’une mention bien visible, « Simple accusé de réception ». Elle demande que l’on attende le second tour pour se prononcer et tient à apporter la précision suivante.",
    "一位乐手认为，自动回复的正文既然一字未改，去年的误会今年就必然重演。秘书提醒他，正文上方如今多了一行醒目的大字，写着“本邮件仅为收件回执”。她建议大家等第二轮结束再下结论，接着又补充了自己的看法。",
    "Когда кандидат может планировать поездку согласно объявлению?^Когда получит письмо с залом и временем^Как только система примет запись^После объявления о двенадцати местах^Первое письмо подтверждает приём файла. Во второй тур пригласят отдельно, причём мест меньше, чем приглашений.",
    "Почему секретарь упоминает новую надпись?^Появилось обстоятельство, которое может изменить результат^Она считает, что все прочитают письмо правильно^Она отрицает прошлогоднюю ошибку^Изменение оформления ослабляет довод о неизбежности ошибки. Его эффективность пока неизвестна."
  ],
  [
    "Участникам летней школы возмещают расходы на поездку. На сайте крупно написано, что фонд оплачивает дорогу. В приложении к договору есть два уточнения. Возвращают только стоимость билетов второго класса и только по квитанции с датой и ценой. Лена сохранила бронь без цены и выписку с общей суммой за поездку и гостиницу. Бухгалтер попросил перевозчика прислать дубликат квитанции. Заявка остаётся открытой до конца месяца. Отсутствие выплаты сегодня ещё не означает отказа.",
    "Den Teilnehmenden der Sommerakademie werden die Reisekosten erstattet. Auf der Internetseite steht in großen Buchstaben, die Stiftung übernehme die Fahrtkosten. Wer den Anhang zum Vertrag liest, stößt auf zwei Einschränkungen. Erstattet werden ausschließlich Fahrkarten zweiter Klasse, und zwar gegen Vorlage eines Belegs mit Datum und Preis. Lena hat lediglich eine Reservierung ohne Preisangabe und einen Kontoauszug aufbewahrt, auf dem Fahrt und Unterkunft zusammen abgerechnet wurden. Der Buchhalter hat beim Verkehrsunternehmen eine Zweitschrift der Quittung angefordert. Der Antrag bleibt bis Monatsende offen. Dass bislang kein Geld eingegangen ist, bedeutet noch keine Ablehnung.",
    "La escuela de verano reembolsa los gastos de viaje. En la página web se anuncia en letras grandes que la fundación se hace cargo del desplazamiento. Quien lea el anexo del contrato encontrará dos restricciones. Solo se reembolsa el importe de los billetes de segunda clase y es imprescindible presentar un justificante en el que consten la fecha y el precio. Lena conservó una reserva sin precio y un extracto que agrupaba transporte y alojamiento en un único cargo. El contable ha solicitado un duplicado al transportista. El expediente seguirá abierto hasta fin de mes. La falta de pago no implica que se haya denegado la solicitud.",
    "L’école d’été rembourse les frais de déplacement. Sur le site, il est écrit en gros caractères que la fondation prend le voyage en charge. La lecture de l’annexe au contrat révèle deux restrictions. Seuls les billets de seconde classe sont remboursés, sur présentation d’un reçu portant la date et le prix. Léna a conservé une réservation sans indication de prix et un relevé bancaire où le transport et l’hébergement figurent sous un montant global. Le comptable a demandé un duplicata du reçu au transporteur. Le dossier reste ouvert jusqu’à la fin du mois. L’absence de versement ne vaut donc pas refus.",
    "暑期学校为学员报销路费。网站上用大号字体写着，往返费用由基金会承担。仔细阅读合同附件才会发现，这项承诺有两个限制。报销范围仅限于二等座车票，而且申请人必须提交注明日期和金额的收据。莉娜只保留了一张没有标价的订票单和一份银行账单，账单上车费与住宿费合并成了一笔支出。会计已经请运输公司补开收据。申请在月底前仍处于受理状态，目前还没有收到款项，并不意味着申请已被驳回。",
    "Оргкомитет предлагает со следующей недели перейти на электронные квитанции. Представительница участников поддерживает упрощение отчётности. Она просит сохранить бумажные квитанции до конца сезона, потому что некоторые перевозчики ещё не выдают электронные. В протоколе её позиция сокращена до слова «согласна». Она просит добавить оговорку.",
    "Der Ausschuss schlägt vor, bereits in der kommenden Woche auf elektronische Belege umzustellen. Die Sprecherin der Teilnehmenden begrüßt jede Vereinfachung der Abrechnung. Da einige Unternehmen noch keine digitalen Quittungen ausstellen, bittet sie allerdings darum, Papierbelege bis zum Saisonende anzuerkennen. Als ihre Stellungnahme im Protokoll auf das Wort „einverstanden“ verkürzt wird, verlangt sie folgenden Zusatz.",
    "El comité propone exigir justificantes electrónicos a partir de la próxima semana. La portavoz de los participantes celebra que se simplifiquen los trámites. Pide, no obstante, que se admitan recibos en papel hasta el final de la temporada, pues algunas compañías aún no los emiten en formato digital. Al ver su intervención reducida en el acta a un «de acuerdo», pide que se añada esta salvedad.",
    "Le comité propose de passer aux justificatifs électroniques dès la semaine prochaine. La représentante des stagiaires salue la simplification des démarches. Elle souhaite toutefois que les reçus papier restent recevables jusqu’à la fin de la saison, certains transporteurs ne délivrant pas encore de reçus électroniques. Sa position ayant été réduite dans le procès-verbal à la mention « avis favorable », elle demande l’ajout de la réserve suivante.",
    "组委会提议从下周起改用电子收据。学员代表赞成简化报销手续，但考虑到部分运输公司暂时还不能出具电子收据，她希望在本季结束之前仍可使用纸质凭证。会议记录把她的发言缩成了“同意”两个字。她要求补上一段说明。",
    "Почему выписки Лены пока недостаточно?^В ней нельзя отделить цену билета от стоимости жилья^В заявке нет имени участницы^Школа уже закрыла приём документов^Бронь не содержит цены, а выписка объединяет две разные услуги. Дубликат позволит выделить стоимость проезда.",
    "Что исчезло при сокращении протокола?^Просьба о переходном периоде^Требование полностью отказаться от цифровых квитанций^Отказ участников возмещать расходы^Представительница согласна с направлением реформы. Просьба временно принимать бумажные документы касается даты её введения."
  ],
  [
    "Летний кинотеатр повысил цену пятничного билета. За четыре недели число проданных билетов снизилось с восьмисот до шестисот. На двух сеансах из четырёх шёл дождь. В мае кинотеатр получил шесть жалоб на цену, в июне их было столько же. Директор предложил оставить цену до конца июля, но вернуться к обсуждению раньше, если жалоб станет больше. Для сравнения кассиры будут отдельно отмечать погоду и время начала каждого сеанса.",
    "Das Freilichtkino hat den Eintrittspreis für die Freitagsvorstellungen angehoben. Innerhalb von vier Wochen ging die Zahl der verkauften Karten von achthundert auf sechshundert zurück. Bei zwei der vier Vorführungen regnete es. Im Mai gingen sechs Beschwerden über die Höhe des Eintrittspreises ein, im Juni waren es ebenso viele. Der Geschäftsführer schlug vor, den Preis bis Ende Juli beizubehalten, die Frage bei einer Zunahme der Beschwerden jedoch schon früher auf die Tagesordnung zu setzen. Um spätere Vergleiche zu erleichtern, soll das Kassenpersonal für jede Vorstellung sowohl das Wetter als auch die Anfangszeit gesondert festhalten.",
    "El cine al aire libre subió el precio de las entradas de los viernes. En cuatro semanas, el número de entradas vendidas pasó de ochocientas a seiscientas. Llovió durante dos de las cuatro proyecciones. En mayo se recibieron seis quejas por el precio de las entradas y en junio se registró la misma cifra. El director propuso mantener la tarifa hasta finales de julio, con la posibilidad de adelantar el debate si aumentaban las quejas. Para facilitar futuras comparaciones, el personal de taquilla anotará por separado el tiempo que haga y la hora de inicio de cada sesión.",
    "Le cinéma en plein air a augmenté le prix des places du vendredi. En quatre semaines, le nombre de billets vendus est passé de huit cents à six cents. Il a plu pendant deux des quatre projections. En mai, la direction a reçu six réclamations concernant le tarif et elle en a reçu autant en juin. Le directeur a proposé de maintenir le prix jusqu’à la fin juillet, quitte à rouvrir le débat plus tôt si les réclamations se multipliaient. Pour faciliter les comparaisons, le personnel de caisse relèvera séparément la météo et l’heure de début de chaque séance.",
    "露天电影院上调了周五场次的票价。四周内，售出的电影票从八百张降到了六百张。四场电影中有两场放映时下了雨。五月份，影院一共收到了六起有关票价的投诉，六月份接到的投诉数量与上月持平。经理建议在七月底之前维持现价，不过，一旦投诉增多，就提前把这个问题重新列入议程。为了方便今后对照分析，售票处的工作人员将从现在起分别记录每场电影放映时的天气状况和开场时间。",
    "В июле выяснилось, что оба дождливых сеанса начались на час позже обычного. Из-за ремонта до кинотеатра не ходил автобус. Данных о дождливых показах с обычным расписанием за тот же период нет. Газета собирается выпустить заметку под заголовком «Дождь ни при чём». Комиссия предложила иную формулировку.",
    "Im Juli stellte sich heraus, dass beide verregneten Vorstellungen eine Stunde später als üblich begonnen hatten. Wegen Bauarbeiten war zudem die Busverbindung zum Kino unterbrochen. Angaben zu verregneten Abenden mit regulärem Vorstellungsbeginn lagen für denselben Zeitraum nicht vor. Die Zeitung wollte ihren Bericht mit „Am Regen lag es nicht“ überschreiben. Die Kommission schlug eine andere Formulierung vor.",
    "En julio se supo que las dos sesiones con lluvia habían comenzado una hora más tarde de lo habitual. Además, unas obras habían dejado al cine sin servicio de autobús. No había datos del mismo período sobre sesiones lluviosas que hubieran empezado a la hora habitual. El periódico se disponía a titular la noticia «La lluvia no tuvo nada que ver». La comisión propuso otra redacción.",
    "En juillet, on a appris que les deux projections sous la pluie avaient commencé avec une heure de retard. Des travaux avaient aussi interrompu la desserte du cinéma par autobus. Aucune donnée ne portait, pour la même période, sur des séances pluvieuses à l’heure habituelle. Le journal s’apprêtait à titrer « La pluie est hors de cause ». La commission a suggéré une autre formulation.",
    "七月，调查人员发现，两个下雨的晚上，电影都比平时晚开场一个小时。由于道路施工，通往影院的公交车也停运了。在同一时期，找不到既下雨又按原定时间开场的场次供比较。报社打算用“与降雨无关”做标题。委员会建议换一种说法。",
    "Выполнено ли к концу июня условие для досрочного обсуждения?^Нет, в каждом месяце было по шесть жалоб^Да, продажи снизились на четверть^Да, половина сеансов прошла под дождём^Сигналом служит рост жалоб. Продажи упали, но число жалоб осталось прежним.",
    "Какого сравнения не хватает для проверки заголовка?^Сеансов в разную погоду при одинаковом расписании и доступном транспорте^Стоимости билета и стоимости поездки^Мнения кассира и позиции газеты^В дождливые дни менялись и другие обстоятельства. Данных для исключения влияния погоды недостаточно."
  ],
  [
    "Музей выпустил две таблицы о работе сувенирного магазина. В годовом отчёте указана выручка 120 тысяч евро, в справке за последний квартал — 42 тысячи. В обоих документах учтены заказы через сайт и покупки на месте. Член совета вычел вторую сумму из первой и объявил о падении продаж. Бухгалтер попросила найти данные за те же три месяца прошлого года. В декабре магазин работает дольше, чем летом, поэтому средняя выручка за квартал тоже может ввести в заблуждение.",
    "Das Museum hat zwei Tabellen zum Betrieb seines Ladens veröffentlicht. Der Jahresbericht weist einen Umsatz von 120.000 Euro aus, die Übersicht für das letzte Quartal dagegen 42.000 Euro. Beide Aufstellungen berücksichtigen sowohl Bestellungen über die Internetseite als auch Einkäufe vor Ort. Ein Mitglied des Rates zog den zweiten Betrag vom ersten ab und verkündete einen Umsatzrückgang. Die Buchhalterin bat darum, zunächst die Zahlen für dieselben drei Monate des Vorjahres herauszusuchen. Da der Laden im Dezember länger geöffnet ist als im Sommer, könnte selbst ein Vergleich mit dem durchschnittlichen Quartalsumsatz zu einem irreführenden Ergebnis führen.",
    "El museo ha publicado dos cuadros sobre la actividad de su tienda. La memoria anual recoge una facturación de 120.000 euros, mientras que el informe del último trimestre indica 42.000 euros. En ambos documentos se incluyen los pedidos por internet y las compras realizadas en el local. Un miembro del consejo restó la segunda cantidad de la primera y anunció una caída de las ventas. La contable pidió que se localizaran las cifras de los mismos tres meses del año anterior. Como en diciembre el horario es más amplio que en verano, incluso una comparación con la media trimestral podría inducir a error.",
    "Le musée a publié deux tableaux sur l’activité de sa boutique. Le rapport annuel fait état d’un chiffre d’affaires de 120 000 euros, contre 42 000 euros dans le relevé du dernier trimestre. Les deux documents englobent les commandes en ligne et les achats sur place. Un membre du conseil a soustrait le second montant du premier et annoncé une baisse des ventes. La comptable a demandé les chiffres des trois mêmes mois de l’année précédente. La boutique restant ouverte plus longtemps en décembre qu’en été, même une comparaison avec la moyenne trimestrielle risquerait de fausser l’interprétation.",
    "博物馆发布了两张有关纪念品商店经营情况的报表。年度报告显示营业额为十二万欧元，而最后一个季度的报表上写的是四万二千欧元。两份文件都包括网上订单和到店消费。一位理事用第一个数字减去第二个数字，就宣布销售额下降了。会计请大家先找出去年同期那三个月的数据。由于商店十二月份每天的营业时间比夏季长，即使拿最后一个季度的营业额同全年各季度的平均值相比，也有可能得出误导性的结论。",
    "После заседания пресс-служба написала, что отныне к каждой таблице обязательно прилагать данные за тот же период прошлого года. В протоколе сказано, что совет предложил этот порядок для обсуждения. Правила публикации меняет директор, который пока не подписывал распоряжений. Редакция готовит поправку.",
    "Nach der Sitzung teilte die Pressestelle mit, fortan müsse jede Tabelle um die Vergleichswerte aus dem entsprechenden Vorjahreszeitraum ergänzt werden. Dem Protokoll zufolge hatte der Rat das Verfahren lediglich zur Diskussion gestellt. Über Änderungen der Veröffentlichungsvorschriften entscheidet die Museumsleitung, die bislang keine entsprechende Anordnung unterzeichnet hat. Die Redaktion bereitet daher eine Berichtigung vor.",
    "Tras la reunión, la oficina de prensa anunció que a partir de entonces sería obligatorio acompañar cada cuadro de las cifras del mismo período del año anterior. Según el acta, el consejo sometió la propuesta a debate. Corresponde a la dirección cambiar las normas de publicación y aún no se ha firmado ninguna orden. La redacción prepara una rectificación.",
    "À l’issue de la séance, le service de presse a annoncé que tout tableau devrait désormais comporter les chiffres de la période correspondante de l’année précédente. D’après le procès-verbal, le conseil a soumis cette proposition au débat. Seule la direction peut modifier les règles de publication et elle n’a encore signé aucune instruction en ce sens. La rédaction prépare un rectificatif.",
    "会后，新闻办公室宣布，从即日起，每张报表都必须附上去年同期的数据。可是会议记录表明，理事会只是把这一做法提交讨论。修改发布规定的权限在馆长手中，而馆长迄今尚未签署有关命令。编辑部正在起草更正声明。",
    "Зачем бухгалтер просит данные за те же три месяца прошлого года?^Чтобы сравнить периоды с похожим сезонным графиком^Чтобы вычесть заказы через сайт^Чтобы заменить данные о выручке числом посетителей^Сезон влияет на часы работы. Одинаковая длина периодов сама по себе не устраняет это различие.",
    "Что в пресс-релизе изменило статус решения?^Предложение совета назвали вступившим в силу требованием^Справку назвали приложением к отчёту^Редакция указала неверную сумму^Обязательное правило мог ввести директор. В протоколе зафиксировано лишь обсуждение предложения."
  ]
];

// Suggested supporting evidence in the language of study, in workshop order.
window.EDU.readingResponses = [
  ["Von den 120 Personen, die nach acht Uhr geantwortet haben, befürworten 96 die längere Öffnung. Offen bleibt, wie viele von ihnen in der Stadt wohnen. Wer früher nach Hause geht, kommt in der Befragung gar nicht vor.","De las 120 personas encuestadas después de las ocho, 96 apoyan el nuevo horario. Ignoramos cuántas viven en la ciudad. Quienes salieron antes no tuvieron ocasión de expresar su opinión.","Sur les 120 personnes interrogées après vingt heures, 96 souhaitent conserver le nouvel horaire. On ignore combien d’entre elles habitent la ville. Les usagers partis plus tôt n’ont pas pu donner leur avis.","在晚上八点以后接受访问的一百二十人中，有九十六人希望延长开放时间。问卷没有询问居住地，旅客也可能填了问卷，而提早离开的读者没有机会表态。"],
  ["Die automatische Antwort besagt nur, dass die Aufnahme eingegangen ist. Erst am Montag entscheidet die Jury, welche zwanzig Personen sie einlädt. Selbst diese Einladung sichert noch keinen der zwölf Plätze.","La respuesta automática solo acredita que ha llegado la grabación. El lunes el jurado decidirá a qué veinte personas convoca. Ni siquiera esa invitación garantiza una de las doce plazas.","Le courriel automatique confirme uniquement la réception de l’enregistrement. Lundi, le jury choisira les vingt personnes à convoquer. Même cette convocation ne garantit pas l’un des douze postes.","系统发出的回执只能证明录音已经收到。星期一评委才会决定邀请哪二十个人参加复试。即使拿到了正式通知，也不一定能获得十二个名额中的一个。"],
  ["Die Zusage gilt nur für die zweite Klasse. Lenas Reservierung enthält keinen Preis, und der Kontoauszug weist den Fahrpreis nicht gesondert aus. Bis zum Monatsende kann die fehlende Quittung noch nachgereicht werden.","La cobertura se limita a la segunda clase. En la reserva de Lena no figura el precio y en el extracto no se distingue el transporte del alojamiento. Todavía puede presentar el duplicado antes de fin de mes.","Seule la seconde classe est couverte. La réservation de Léna n’indique aucun prix et le relevé ne permet pas d’isoler le coût du trajet. Un duplicata peut encore être fourni avant la fin du mois.","这项承诺只适用于二等座。莉娜的订票单没有注明金额，银行账单也没有单独列出车费。在月底之前，她仍有机会补交注明日期和金额的收据。"],
  ["Bis Ende Juli würde ich die Einnahmen und das Wetter getrennt erfassen. Zwar wurden zweihundert Karten weniger verkauft, doch die Zahl der Beschwerden blieb mit sechs pro Monat konstant. Ein sofortiger Preisnachlass wäre deshalb voreilig.","Hasta finales de julio registraría por separado la recaudación y las condiciones meteorológicas. Se vendieron doscientas entradas menos, pero el número de quejas se mantuvo en seis al mes. Sería prematuro bajar ya el precio.","D’ici à la fin juillet, je relèverais séparément les recettes et les conditions météorologiques. On a vendu deux cents billets de moins, mais les réclamations sont restées au nombre de six par mois. Une baisse immédiate me paraît prématurée.","建议在七月底之前分别记录收入和天气状况。虽然少卖了两百张票，但每月有关票价的投诉仍是六起。现有数据不足以说明必须立刻降价。"],
  ["Die 42.000 Euro sind in den 120.000 Euro bereits enthalten. Aus der Differenz ergibt sich der Umsatz der übrigen neun Monate. Wegen der längeren Öffnungszeiten im Dezember wäre das Vorjahresquartal der bessere Maßstab.","Los 42.000 euros ya están incluidos en los 120.000. La diferencia corresponde a los nueve meses restantes. Dado el horario especial de diciembre, convendría comparar el último trimestre con el mismo período del año anterior.","Les 42 000 euros sont déjà compris dans les 120 000 euros. La différence correspond aux neuf autres mois. Compte tenu des horaires de décembre, le dernier trimestre de l’année précédente constituerait un meilleur repère.","四万二千欧元已经包含在十二万欧元之内，两者之差是其余九个月的营业额。考虑到十二月份营业时间较长，最好与去年最后一个季度的数据进行比较。"],
  ["Das vermeintliche Lob ist ironisch gemeint. Indem der Redakteur den Schalter der ganzen Stadt gegenüberstellt, macht er die Lücke zwischen Beobachtung und Behauptung sichtbar. Sachlich ließe sich der Befund so formulieren. Von 120 abends befragten Gästen sprachen sich 96 für die längere Öffnung aus. Wie die übrige Bevölkerung darüber denkt, geht aus der Erhebung nicht hervor.","El elogio es irónico. Al contraponer el mostrador a la ciudad entera, el editor señala la distancia entre lo observado y lo afirmado. Una versión neutral diría que 96 de los 120 visitantes encuestados por la noche apoyaban la ampliación del horario. Los datos no permiten saber qué opinan los demás habitantes.","Le compliment est ironique. En opposant le comptoir à la ville entière, le rédacteur souligne l’écart entre les observations et la conclusion. Une formulation neutre serait la suivante. Sur 120 usagers interrogés en soirée, 96 approuvaient la prolongation des horaires. L’avis du reste de la population demeure inconnu.","主编把一个柜台和整座城市放在一起，看似称赞记者效率高，实际上是在提醒他，结论超出了调查范围。用中立的语言可以这样表述。晚上接受访问的一百二十名读者中，九十六人赞成延长开放时间。至于全市居民怎么看，现有数据无法回答。"],
  ["Dass der Wortlaut gleich geblieben ist, räume ich ein. Der neue Hinweis könnte dennoch verhindern, dass jemand die Bestätigung mit einer Einladung verwechselt. Anders ausgedrückt, aus dem Fehler des Vorjahres lässt sich ein Risiko ableiten, aber keine sichere Vorhersage. Erst die zweite Runde wird zeigen, ob die Änderung ihren Zweck erfüllt hat.","Admito que el texto sigue siendo el mismo. Aun así, el nuevo aviso podría evitar que se confundiera el acuse de recibo con la convocatoria. Dicho de otro modo, el precedente justifica cierta cautela, pero no permite predecir con certeza el resultado. Hasta la segunda ronda no sabremos si el cambio ha surtido efecto.","J’admets que le texte reste le même. La nouvelle mention pourrait néanmoins éviter une confusion entre accusé de réception et convocation. Autrement dit, si le précédent justifie la prudence, il ne permet pas de prédire une répétition certaine de l’erreur. Il faudra attendre le second tour pour juger de l’efficacité de la mesure.","我承认邮件正文没有修改，但新增的提示也许能帮助考生区分收件回执和复试通知。换个角度说，去年的教训值得重视，却不足以断言同样的误会一定会重演。提示是否有效，还得等第二轮结束才能判断。"],
  ["Die Abrechnung soll einfacher werden. Dieses Ziel unterstütze ich ausdrücklich. Solange einzelne Verkehrsunternehmen nur Papierbelege ausstellen, würde eine sofortige Umstellung jedoch gerade diejenigen benachteiligen, die auf diese Anbieter angewiesen sind. Ich bitte deshalb darum, beide Formen bis zum Saisonende zuzulassen und diese Übergangsfrist ausdrücklich ins Protokoll aufzunehmen.","Apoyo la simplificación de los trámites. Sin embargo, mientras algunas compañías solo expidan recibos en papel, exigir el formato digital la próxima semana perjudicaría a quienes dependan de ellas. Solicito que se acepten ambos formatos hasta el final de la temporada y que el acta recoja expresamente este período de transición.","Je soutiens pleinement la simplification des démarches. Toutefois, tant que certains transporteurs ne délivreront que des reçus papier, une application immédiate pénaliserait les personnes qui dépendent de ces compagnies. Je demande donc que les deux formats soient admis jusqu’à la fin de la saison et que cette période transitoire figure expressément au procès-verbal.","我赞成简化报销手续，但部分运输公司目前只能提供纸质凭证。如果下周就全面改用电子收据，依赖这些公司的学员将很难报销。因此，我建议在本季结束之前同时接受两种凭证，并请在会议记录中明确写出这段过渡期。"],
  ["An beiden Regentagen begann der Film später, und der Bus fiel aus. Hätte allein das Wetter gewechselt, wäre ein Vergleich aussagekräftiger gewesen. Unter diesen Umständen lässt sich der Anteil des Regens am Rückgang der Verkäufe weder beziffern noch ausschließen. Als Überschrift wäre „Ursache des Besucherrückgangs weiterhin offen“ angemessen.","Las dos sesiones con lluvia empezaron más tarde y no hubo servicio de autobús. Si solo hubiera cambiado el tiempo, la comparación sería más informativa. En estas condiciones no se puede cuantificar ni descartar el efecto de la lluvia sobre las ventas. Un titular prudente sería «Se desconoce aún la causa del descenso de público».","Les deux soirs de pluie, la séance a commencé plus tard et le bus ne circulait pas. Si seule la météo avait changé, la comparaison aurait été plus probante. Dans ces conditions, on ne peut ni mesurer ni exclure l’effet de la pluie. Je proposerais comme titre « Les causes de la baisse de fréquentation restent à déterminer ».","两个下雨的晚上，电影都推迟了开场时间，公交车也停运了。如果只有天气发生变化，对照的结果会更有说服力。现在既无法估计降雨对票房的影响，也不能排除这种影响。标题改为“观众减少的原因尚待查明”较为稳妥。"],
  ["Der Rat hat vorgeschlagen, jeder Tabelle die Zahlen des entsprechenden Vorjahreszeitraums beizufügen. Über die Einführung einer solchen Pflicht entscheidet die Museumsleitung. Eine Anordnung liegt bislang nicht vor. Bis zu einer entsprechenden Entscheidung gelten die bisherigen Veröffentlichungsvorschriften unverändert weiter. Wir bitten, die unzutreffende Formulierung in unserer ersten Mitteilung zu entschuldigen.","El consejo propuso acompañar cada cuadro de las cifras del mismo período del año anterior. La decisión corresponde a la dirección del museo, que hasta la fecha no ha firmado ninguna orden al respecto. Mientras no se adopte una resolución, siguen vigentes las normas anteriores. Lamentamos la imprecisión del primer comunicado.","Le conseil a proposé de joindre à chaque tableau les chiffres de la période correspondante de l’année précédente. La décision appartient à la direction du musée, qui n’a signé aucune instruction à ce jour. Dans l’attente de cette décision, les règles de publication restent inchangées. Nous regrettons l’imprécision de notre premier communiqué.","理事会提出在每张报表中附上去年同期的数据。是否将这一做法列为强制性要求，由馆长决定。截至目前，馆长尚未签署有关命令。在正式决定公布之前，原来的发布规定继续有效。对于此前公告中不准确的表述，我们谨致歉意。"]
];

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

// Shared by the browser and the Telegram-authenticated learning-sync endpoint.
// The server accepts practice metadata and graded answers through separate paths.
(function(){
  'use strict';
  const EDU=window.EDU;
  const day=86400000;
  function course(code){
    const match=/^(en|de|es|fr|zh):(A[0-2]|[BC][12]|HSK [1-6])(@v2)?$/.exec(code);
    if(!match || (match[1]==='en')!==!!match[3])return null;
    const [,language,level]=match;
    if(!EDU.authoredCurriculum.hasCourse(language,level))return null;
    const key=language.toUpperCase()+'_'+level.replace(' ','');
    return {code,key,units:EDU.authoredCurriculum.getCourse(language,level)};
  }
  // Alternate two disjoint sets. Each starts with production, before any choice
  // can give away a phrase. No dependence on audio support or a paid AI review.
  function questions(unit,round){
    const bank=unit.exercises;
    const written=bank.filter(q=>['fill','translate'].includes(q.type));
    const other=bank.filter(q=>['choice','word_order'].includes(q.type)&&q.skill!=='reading');
    const take=(pool,prefer,avoid)=>{
      const candidates=pool.filter(q=>!avoid.has(EDU.answers.normalize(q.answer)));
      const order=candidates.length?candidates:pool;
      const chosen=order.find(prefer)||order[0];
      if(!chosen)throw new Error('Insufficient practice items');
      pool.splice(pool.indexOf(chosen),1);
      avoid.add(EDU.answers.normalize(chosen.answer));
      return chosen;
    };
    const sets=[[],[]],used=[new Set(),new Set()];
    for(const i of [0,1])sets[i].push(take(written,q=>i===0?!!q.transfer:q.type==='translate',used[i]));
    for(const i of [1,0]){
      const pool=written.length?written:other;
      sets[i].push(take(pool,q=>q.type==='fill'||q.type==='word_order',used[i]));
    }
    for(const i of [0,1])sets[i].push(take(other,q=>q.type==='word_order',used[i]));
    return sets[round%2];
  }
  const due=last=>!last?0:last.at+(last.round===0?7:last.missed.length?1:30)*day;
  function grade(unit,history,round,responses,now){
    const last=history.at(-1);
    if(round!==(last?last.round+1:0)||due(last)>now)return null;
    const items=questions(unit,round);
    if(!Array.isArray(responses)||responses.length!==items.length)return null;
    const missed=[];
    for(const [i,q] of items.entries()){
      const response=responses[i];
      if(q.type==='word_order'){
        if(!Array.isArray(response)||response.length!==q.words.length||
           JSON.stringify(response.slice().sort())!==JSON.stringify(q.words.slice().sort()))return null;
      }else if(typeof response!=='string'||!response.trim()||response.length>1600||
        (q.type==='choice'&&!q.options.includes(response)))return null;
      if(!EDU.answers.matches(q,response))missed.push(q.id);
    }
    return {round,at:now,missed};
  }

  // Rebuild every accepted record from an explicit list of fields. Never upload
  // learner text, transcripts, AI replies, lesson drafts, or an arbitrary blob.
  function merge(c,left,right,now=Date.now()){
    const out={situations:{},memory:{},recall:{},week:{},fixes:{},blocks:{}};
    const ids=new Set(c.units.flatMap(u=>u.exercises.map(q=>q.id)));
    const time=t=>Number.isSafeInteger(t)&&t>0&&t<=now+300000;
    const count=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
    const recent=t=>time(t)&&t>now-8*day;
    for(const src of [left,right]){
      if(!src)continue;
      for(const unit of c.units){
        const row=src.situations?.[unit.id];
        if(!row)continue;
        const dest=out.situations[unit.id]||{};
        for(const part of ['first','second']){
          const mark=row[part];
          if(!time(mark?.at)||!count(mark.met,2)||dest[part]?.at<=mark.at)continue;
          if(part==='second'&&(!dest.first||mark.at-dest.first.at<7*day))continue;
          dest[part]={at:mark.at,met:mark.met,voice:!!mark.voice,ai:!!mark.ai};
        }
        if(dest.first)out.situations[unit.id]=dest;
      }
      const p=src.practice;
      if(time(p?.started)&&time(p.at)&&p.at>=p.started){
        const current=out.practice;
        const newer=!current||p.started>current.started||p.started===current.started&&!current.done&&
          (p.done||p.results?.length>current.results.length||p.results?.length===current.results.length&&p.at>current.at);
        if(newer && p.done)out.practice={started:p.started,at:p.at,done:true};
        else if(newer&&Array.isArray(p.ids)&&p.ids.length===5&&new Set(p.ids).size===5&&p.ids.every(id=>ids.has(id))
          &&Array.isArray(p.results)&&p.results.length<=5&&p.results.every(n=>[-1,0,1].includes(n))){
          out.practice={started:p.started,at:p.at,ids:p.ids,results:p.results};
        }
      }
      for(const [id,t] of Object.entries(src.fixes||{})){
        if(ids.has(id)&&time(t)&&t>(out.fixes[id]||0))out.fixes[id]=t;
      }
      for(const [id,card] of Object.entries(src.memory||{})){
        if(!ids.has(id)||!time(card?.updatedAt)||out.memory[id]?.updatedAt>=card.updatedAt)continue;
        const {updatedAt,interval,repetitions,due}=card;
        if(card.removed)out.memory[id]={updatedAt,removed:true};
        else if(count(repetitions,10000)&&count(interval,30)&&Number.isSafeInteger(due)&&due>=updatedAt&&due<=updatedAt+30*day)
          out.memory[id]={updatedAt,interval,repetitions,due};
      }
      for(const [date,log] of Object.entries(src.recall||{})){
        if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date)||!recent(log?.at))continue;
        const entry=out.recall[date]||={at:log.at,items:{}};
        for(const [id,status] of Object.entries(log.items||{})){
          if(ids.has(id)&&[-1,0,1].includes(status)&&(!Object.hasOwn(entry.items,id)||log.at<entry.at))entry.items[id]=status;
        }
        entry.at=Math.min(entry.at,log.at);
      }
      for(const [date,row] of Object.entries(src.week||{})){
        if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date))continue;
        for(const kind of ['drill','exam','talk']){
          const item=row?.[kind],at=item?.at;
          if(!recent(at)||out.week[date]?.[kind]?.at>=at)continue;
          const dest=out.week[date]||={};
          if(kind==='drill'&&item.total===5&&count(item.correct,5)&&count(item.assisted||0,item.correct))
            dest.drill={at,total:5,correct:item.correct,assisted:item.assisted||0};
          if(kind==='exam'&&count(item.score,100)&&count(item.block,9))dest.exam={at,score:item.score,block:item.block};
          if(kind==='talk'&&count(item.scene,24))dest.talk={at,scene:item.scene,voice:!!item.voice};
        }
      }
      for(const [i,b] of Object.entries(src.blocks||{})){
        if(!/^[0-9]$/.test(i)||!time(b?.at)||!count(b.last,100)||!count(b.best,100)||!count(b.attempts,100000))continue;
        const prev=out.blocks[i], latest=prev?.at>b.at?prev:b;
        out.blocks[i]={at:latest.at,last:latest.last,best:Math.max(prev?.best||0,b.best,b.last),attempts:Math.max(prev?.attempts||0,b.attempts)};
      }
    }
    return out;
  }
  EDU.practiceCore={course,questions,grade,due,merge};
})();

export const answers = masteryRoot.EDU.answers;
export const practiceCore = masteryRoot.EDU.practiceCore;

export const authoredCurriculum = (globalThis as typeof globalThis & { EDU: any }).EDU.authoredCurriculum;
