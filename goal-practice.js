// Each scene is one communication goal in five languages. The brackets mark
// the chunk learners have to retrieve, never a translation inferred at runtime.
(function(){
  'use strict';
  const lines=`
Где вокзал?|Where is the station?|Where is [the station]?|Wo ist [der Bahnhof]?|¿Dónde está [la estación]?|Où est [la gare] ?|[火车站]在哪儿？|Huǒchēzhàn zài nǎr?
Один билет, пожалуйста.|One ticket, please.|[One ticket], please.|[Eine Fahrkarte], bitte.|[Un billete], por favor.|[Un billet], s’il vous plaît.|请给我[一张票]。|Qǐng gěi wǒ yì zhāng piào.
Когда отправляется поезд?|When does the train leave?|[When] does the train leave?|[Wann] fährt der Zug ab?|¿[Cuándo] sale el tren?|[Quand] part le train ?|火车[什么时候]开？|Huǒchē shénme shíhou kāi?
Я ищу отель.|I am looking for the hotel.|I am [looking for] the hotel.|Ich [suche] das Hotel.|[Busco] el hotel.|Je [cherche] l’hôtel.|我在[找]酒店。|Wǒ zài zhǎo jiǔdiàn.
У меня есть бронь.|I have a reservation.|I have [a reservation].|Ich habe [eine Reservierung].|Tengo [una reserva].|J’ai [une réservation].|我[预订]了房间。|Wǒ yùdìng le fángjiān.
Можно посмотреть меню?|May I see the menu?|May I see [the menu]?|Kann ich [die Speisekarte] sehen?|¿Puedo ver [la carta]?|Je peux voir [le menu] ?|我可以看一下[菜单]吗？|Wǒ kěyǐ kàn yíxià càidān ma?
Можно заплатить картой?|Can I pay by card?|Can I pay [by card]?|Kann ich [mit Karte] zahlen?|¿Puedo pagar [con tarjeta]?|Je peux payer [par carte] ?|我可以[刷卡]吗？|Wǒ kěyǐ shuākǎ ma?
Мне нужна помощь.|I need help.|I [need] help.|Ich [brauche] Hilfe.|[Necesito] ayuda.|J’[ai besoin] d’aide.|我[需要]帮助。|Wǒ xūyào bāngzhù.
Как тебя зовут?|What is your name?|What is [your name]?|Wie [heißt] du?|¿Cómo [te llamas]?|Comment [tu t’appelles] ?|你[叫]什么名字？|Nǐ jiào shénme míngzi?
Я живу рядом.|I live nearby.|I live [nearby].|Ich wohne [in der Nähe].|Vivo [cerca].|J’habite [tout près].|我住在[附近]。|Wǒ zhù zài fùjìn.
У меня есть брат.|I have a brother.|I have [a brother].|Ich habe [einen Bruder].|Tengo [un hermano].|J’ai [un frère].|我有[一个哥哥]。|Wǒ yǒu yí ge gēge.
Мне нравится музыка.|I like music.|I [like] music.|Ich [mag] Musik.|[Me gusta] la música.|[J’aime] la musique.|我[喜欢]音乐。|Wǒ xǐhuan yīnyuè.
Хочешь чаю?|Would you like tea?|[Would you like] some tea?|[Möchtest] du Tee?|¿[Quieres] té?|Tu [veux] du thé ?|你[想]喝茶吗？|Nǐ xiǎng hē chá ma?
Ты завтра свободен?|Are you free tomorrow?|Are you free [tomorrow]?|Hast du [morgen] Zeit?|¿Estás libre [mañana]?|Tu es libre [demain] ?|你[明天]有空吗？|Nǐ míngtiān yǒu kòng ma?
Давай встретимся в шесть.|Let’s meet at six.|Let’s meet [at six].|Treffen wir uns [um sechs].|Quedamos [a las seis].|On se retrouve [à six heures].|我们[六点]见吧。|Wǒmen liù diǎn jiàn ba.
Увидимся в субботу!|See you on Saturday!|See you [on Saturday]!|Bis [Samstag]!|¡Hasta el [sábado]!|À [samedi] !|[星期六]见！|Xīngqīliù jiàn!
Я работаю в офисе.|I work in an office.|I work [in an office].|Ich arbeite [in einem Büro].|Trabajo [en una oficina].|Je travaille [dans un bureau].|我在[办公室]工作。|Wǒ zài bàngōngshì gōngzuò.
Это моя команда.|This is my team.|This is [my team].|Das ist [mein Team].|Este es [mi equipo].|C’est [mon équipe].|这是[我的团队]。|Zhè shì wǒ de tuánduì.
Где проходит встреча?|Where is the meeting?|Where is [the meeting]?|Wo ist [die Besprechung]?|¿Dónde es [la reunión]?|Où est [la réunion] ?|[会议]在哪儿开？|Huìyì zài nǎr kāi?
Мы начинаем в девять.|We start at nine.|We [start] at nine.|Wir [fangen] um neun an.|[Empezamos] a las nueve.|Nous [commençons] à neuf heures.|我们九点[开始]。|Wǒmen jiǔ diǎn kāishǐ.
Я отправлю файл.|I’ll send the file.|I’ll send [the file].|Ich schicke [die Datei].|Voy a enviar [el archivo].|Je vais envoyer [le fichier].|我会发[文件]。|Wǒ huì fā wénjiàn.
Ты можешь мне позвонить?|Can you call me?|Can you [call me]?|Kannst du mich [anrufen]?|¿Puedes [llamarme]?|Tu peux [m’appeler] ?|你能给我[打电话]吗？|Nǐ néng gěi wǒ dǎ diànhuà ma?
Сегодня у меня нет времени.|I have no time today.|I have [no time] today.|Ich habe heute [keine Zeit].|Hoy [no tengo] tiempo.|Aujourd’hui, je [n’ai pas] le temps.|我今天[没有时间]。|Wǒ jīntiān méiyǒu shíjiān.
Спасибо за помощь.|Thanks for your help.|Thanks [for your help].|Danke [für deine Hilfe].|Gracias [por tu ayuda].|Merci [pour ton aide].|谢谢你[帮我]。|Xièxie nǐ bāng wǒ.
Где библиотека?|Where is the library?|Where is [the library]?|Wo ist [die Bibliothek]?|¿Dónde está [la biblioteca]?|Où est [la bibliothèque] ?|[图书馆]在哪儿？|Túshūguǎn zài nǎr?
Урок начинается в десять.|Class starts at ten.|Class starts [at ten].|Der Unterricht beginnt [um zehn].|La clase empieza [a las diez].|Le cours commence [à dix heures].|课[十点]开始。|Kè shí diǎn kāishǐ.
У меня есть вопрос.|I have a question.|I have [a question].|Ich habe [eine Frage].|Tengo [una pregunta].|J’ai [une question].|我有[一个问题]。|Wǒ yǒu yí ge wèntí.
Что значит это слово?|What does this word mean?|What does [this word] mean?|Was bedeutet [dieses Wort]?|¿Qué significa [esta palabra]?|Que veut dire [ce mot] ?|[这个词]是什么意思？|Zhège cí shì shénme yìsi?
Повторите, пожалуйста.|Please repeat that.|Please [repeat] that.|[Wiederholen] Sie das bitte.|[Repita], por favor.|[Répétez], s’il vous plaît.|请[再说一遍]。|Qǐng zài shuō yí biàn.
Говорите помедленнее, пожалуйста.|Please speak more slowly.|Please speak [more slowly].|Sprechen Sie bitte [langsamer].|Hable [más despacio], por favor.|Parlez [plus lentement], s’il vous plaît.|请说[慢一点]。|Qǐng shuō màn yìdiǎn.
Можно взять эту книгу?|May I borrow this book?|May I [borrow] this book?|Kann ich dieses Buch [ausleihen]?|¿Puedo tomar [prestado] este libro?|Je peux [emprunter] ce livre ?|我可以[借]这本书吗？|Wǒ kěyǐ jiè zhè běn shū ma?
Когда экзамен?|When is the exam?|When is [the exam]?|Wann ist [die Prüfung]?|¿Cuándo es [el examen]?|Quand est [l’examen] ?|[考试]是什么时候？|Kǎoshì shì shénme shíhou?
`.trim().split('\n').map(line=>line.split('|'));
  const langs=['en','de','es','fr','zh'];
  function scene(i,lang){
    const row=lines[i],phrase=row[2+langs.indexOf(lang)];
    const [before,chunk,after]=phrase.split(/[\[\]]/);
    return {i,ru:row[0],en:row[1],before,chunk,after,text:before+chunk+after,pinyin:lang==='zh'?row[7]:''};
  }
  window.EDU.phrases={scene,count:lines.length};
})();
