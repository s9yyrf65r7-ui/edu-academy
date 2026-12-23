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
