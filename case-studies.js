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
