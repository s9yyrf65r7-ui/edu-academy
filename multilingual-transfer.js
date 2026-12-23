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
