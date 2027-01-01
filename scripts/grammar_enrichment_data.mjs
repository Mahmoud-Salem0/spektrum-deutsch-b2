// Verified trilingual B2 grammar enrichments for Spektrum Deutsch B2 (Kapitel 1–12, 36 modules)
// Strictly grounded in DATA.references:
// DE: IDS Grammis (grammis.ids-mannheim.de), Duden Online (www.duden.de), DWDS (www.dwds.de),
//     Goethe-Institut (www.goethe.de), Deutsche Welle (learngerman.dw.com), PONS (de.pons.com)
// EN: LEO (dict.leo.org), Linguee (www.linguee.de), Cambridge/Oxford/Collins
// AR: Almaany (www.almaany.com), Arabdict (www.arabdict.com), PONS Deutsch–Arabisch (de.pons.com)

export const TRUSTED_GRAMMAR_REFS = {
  grammis: { name: "IDS Grammis", url: "https://grammis.ids-mannheim.de/", lang: "DE" },
  duden: { name: "Duden Online", url: "https://www.duden.de/", lang: "DE" },
  dwds: { name: "DWDS", url: "https://www.dwds.de/", lang: "DE" },
  goethe: { name: "Goethe-Institut", url: "https://www.goethe.de/", lang: "DE" },
  dw: { name: "Deutsche Welle", url: "https://learngerman.dw.com/", lang: "DE" },
  leo: { name: "LEO", url: "https://dict.leo.org/englisch-deutsch/", lang: "EN" },
  linguee: { name: "Linguee", url: "https://www.linguee.de/deutsch-englisch/", lang: "EN" },
  ponsAr: { name: "PONS DE–AR", url: "https://de.pons.com/%C3%BCbersetzung/deutsch-arabisch", lang: "AR" },
  almaany: { name: "Almaany", url: "https://www.almaany.com/ar/dict/ar-de/", lang: "AR" },
  arabdict: { name: "Arabdict", url: "https://www.arabdict.com/en/deutsch-arabisch", lang: "AR" }
};

export const GRAMMAR_ENRICHMENT = {
  g1a: {
    formula: "Vorzeitigkeit: nachdem + [Subjekt … Partizip II + hatte/war], + [Präteritum / Perfekt] + …",
    deepDe: "Laut IDS Grammis und Duden Online kennzeichnet das Tempus-System im B2-Stil nicht nur Zeitstufen, sondern auch Textsorten: Das Präteritum ist das Erzähl- und Berichtstempus (z. B. Zeitungsberichte, Biografien) und steht bei sein, haben sowie Modalverben auch mündlich. Das Perfekt überwiegt im Alltag und in persönlichen Nachrichten. Das Plusquamperfekt markiert Vorzeitigkeit vor einer vergangenen Handlung und verlangt im Hauptsatz zwingend Präteritum oder Perfekt.",
    deepEn: "Following IDS Grammis and Duden Online standards, German tenses signal both time order and register. Use Präteritum for written narratives/reports and for sein, haben, and modal verbs even in speech. Use Perfekt for spoken updates and everyday conversation. Use Plusquamperfekt (hatte/war + Partizip II) strictly for the earlier of two past events, paired with Präteritum or Perfekt in the main clause.",
    deepAr: "وفقاً لمعايير IDS Grammis وDuden Online، لا يقتصر نظام الأزمنة في مستوى B2 على تحديد الزمن فحسب، بل يعكس أيضاً نوع النص: يُستخدم الماضي البسيط (Präteritum) في التقارير والسرد المكتوب ومع أفعال sein وhaben والأفعال الناقصة حتى شفهياً، بينما يسود الماضي التام (Perfekt) في المحادثة اليومية. أما الماضي الأسبق (Plusquamperfekt) فيُستعمل للدلالة على حدث وقع قبل حدث ماضٍ آخر (غالباً مع nachdem).",
    steps: [
      { de: "1. Textsorte prüfen: Gespräch → Perfekt; Bericht/Modalverb → Präteritum.", en: "Check register: speech → Perfekt; report or modal/sein/haben → Präteritum.", ar: "حدد نوع النص: المحادثة ← Perfekt، التقرير والأفعال الناقصة ← Präteritum." },
      { de: "2. Vorzeitigkeit bilden: hatte/war + Partizip II im nachdem-Nebensatz (Verb am Ende).", en: "Build anteriority: hatte/war + Partizip II at the end of the nachdem-clause.", ar: "صُغ الأسبقية بـ hatte/war + Partizip II في نهاية جملة nachdem." },
      { de: "3. Zeitenfolge einhalten: Plusquamperfekt + Präteritum/Perfekt; Perfekt + Präsens.", en: "Match tense sequence: Plusquamperfekt pairs with Präteritum/Perfekt; Perfekt pairs with Präsens.", ar: "التزم بتتابع الأزمنة: الماضي الأسبق مع الماضي، والماضي التام مع المضارع." }
    ],
    wrongRight: {
      wrong: "Nachdem ich den Bericht las, schickte ich ihn ab.",
      right: "Nachdem ich den Bericht gelesen hatte, schickte ich ihn ab.",
      whyDe: "Nach 'nachdem' muss eine Vorzeitigkeit (Plusquamperfekt) stehen, wenn der Hauptsatz im Präteritum steht.",
      whyEn: "With a Präteritum main clause, the nachdem-clause requires Plusquamperfekt to mark the earlier action.",
      whyAr: "بعد nachdem يجب استخدام الماضي الأسبق (Plusquamperfekt) إذا كانت الجملة الرئيسية في الماضي البسيط."
    },
    examplesAr: [
      "بعد أن أعددتُ الجدول الزمني، تمكنتُ من العمل بهدوء أكبر بكثير.",
      "لقد ركض مسرعاً من موعد إلى آخر وفقد بذلك السيطرة على مجريات الأمور."
    ],
    refs: ["grammis", "duden", "dw", "almaany"]
  },

  g1b: {
    formula: "Nebensatz: obwohl + … + Verb-End | Hauptsatz: trotzdem/dennoch + Verb + Subjekt | Nominal: trotz + Genitiv",
    deepDe: "Konzessivsätze drücken nach IDS Grammis einen unerwarteten Gegengrund aus: Eine Folge tritt ein, obwohl die Bedingung dagegen spricht. Auf B2-Niveau müssen drei syntaktische Ebenen sicher beherrscht werden: (1) Subjunktion obwohl/obgleich (Verb-Endstellung), (2) Konjunktionaladverb trotzdem/dennoch auf Position 1 mit Inversion, und (3) Präposition trotz mit Genitiv (trotz des Zeitdrucks).",
    deepEn: "Concessive structures express an unexpected contrast (a result happens despite an obstacle). At B2 level (Goethe-Institut / IDS Grammis), master all three syntactic patterns: subordinating conjunctions (obwohl/obgleich → verb at the end), adverbial connectors (trotzdem/dennoch in Position 1 → verb-subject inversion), and the nominal preposition trotz + Genitive.",
    deepAr: "تُعبّر التراكيب الاستدراكية (Konzessivangaben) عن نتيجة غير متوقعة رغم وجود سبب مضاد. في مستوى B2 يجب إتقان ثلاثة أنماط نحوية: (1) أداة الربط obwohl/obgleich مع الفعل في نهاية الجملة الفرعية، (2) الظرف الرابط trotzdem/dennoch في الموقع الأول مع قلب الفعل والفاعل، (3) حرف الجر trotz متبوعاً بالمضاف إليه (Genitiv).",
    steps: [
      { de: "1. Nebensatz (Verb-End): Obwohl es spät war, arbeitete er weiter.", en: "Subordinate clause (verb-final): Obwohl es spät war, arbeitete er weiter.", ar: "جملة فرعية (الفعل في النهاية): Obwohl es spät war, arbeitete er weiter." },
      { de: "2. Hauptsatz (Pos. 1 + Inversion): Es war spät; trotzdem arbeitete er weiter.", en: "Main clause (Pos. 1 + inversion): Es war spät; trotzdem arbeitete er weiter.", ar: "جملة رئيسية (الموقع 1 + قلب): Es war spät; trotzdem arbeitete er weiter." },
      { de: "3. Nominalstil (trotz + Gen.): Trotz der späten Stunde arbeitete er weiter.", en: "Nominal style (trotz + Genitive): Trotz der späten Stunde arbeitete er weiter.", ar: "الأسلوب الاسمي (trotz + Genitiv): Trotz der späten Stunde arbeitete er weiter." }
    ],
    wrongRight: {
      wrong: "Er war erschöpft, trotzdem er kam pünktlich zur Sitzung.",
      right: "Er war erschöpft, trotzdem kam er pünktlich zur Sitzung.",
      whyDe: "trotzdem besetzt Position 1; das konjugierte Verb muss direkt auf Position 2 folgen.",
      whyEn: "trotzdem occupies Position 1, so the conjugated verb must follow immediately in Position 2.",
      whyAr: "يحتل الرابط trotzdem الموقع الأول، ولذلك يجب أن يليه الفعل المصرف مباشرة في الموقع الثاني."
    },
    examplesAr: [
      "رغم أن لديها القليل من الوقت، فإنها تساعد زملاءها دائماً.",
      "رغم ضيق الوقت الشديد، تم إنجاز المشروع في الموعد المحدد."
    ],
    refs: ["grammis", "duden", "goethe", "arabdict"]
  },

  g1c: {
    formula: "Genitiv: während / innerhalb / außerhalb | Dativ: seit / vor / ab / bei / nach | Akkusativ: für / über",
    deepDe: "Temporale Präpositionen strukturieren Zeitpunkte, Zeiträume und Fristen. Nach Duden Online und IDS Grammis regieren während, innerhalb und außerhalb den Genitiv (während des Vortrags, innerhalb einer Woche). Punktuelle oder andauernde Vergangenheits-/Gegenwartsbezüge wie seit, vor, ab und bei verlangen den Dativ; geplante Zeitspannen mit für oder über stehen im Akkusativ.",
    deepEn: "Temporal prepositions precisely distinguish points in time, durations, and deadlines (Duden Online / IDS Grammis). Formal span prepositions (während, innerhalb, außerhalb) govern the Genitive; origin/starting-point prepositions (seit, vor, ab, bei, nach) govern the Dative; intended durations (für einen Monat, über das Wochenende) govern the Accusative.",
    deepAr: "تُحدد حروف الجر الزمنية بدقة نقاط الزمن والمدد والمواعيد النهائية. وفقاً لـ Duden وIDS Grammis، يتطلب كل من während وinnerhalb وaußerhalb حالة المضاف إليه (Genitiv)، بينما تأخذ seit وvor وab وbei وnach حالة المجرور (Dativ)، وتأخذ für وüber حالة المنصوب (Akkusativ).",
    steps: [
      { de: "1. Frage 'Wie lange schon?' → seit + Dativ (seit zwei Jahren).", en: "Ask 'Since when / how long so far?' → seit + Dative.", ar: "للسؤال «منذ متى؟» ← استخدم seit + Dativ." },
      { de: "2. Frage 'In welchem Zeitraum?' → während / innerhalb + Genitiv.", en: "Ask 'During / within what span?' → während / innerhalb + Genitive.", ar: "للسؤال «خلال أي فترة؟» ← استخدم während / innerhalb + Genitiv." },
      { de: "3. Frage 'Für welche geplante Dauer?' → für + Akkusativ.", en: "Ask 'For what planned duration?' → für + Accusative.", ar: "للسؤال «لأي مدة مخططة؟» ← استخدم für + Akkusativ." }
    ],
    wrongRight: {
      wrong: "Innerhalb einen Monat müssen alle Unterlagen vorliegen.",
      right: "Innerhalb eines Monats müssen alle Unterlagen vorliegen.",
      whyDe: "innerhalb verlangt den Genitiv (eines Monats; alternativ im Plural ohne Artikel Dativ: innerhalb von drei Monaten).",
      whyEn: "innerhalb requires the Genitive (eines Monats), or innerhalb von + Dative.",
      whyAr: "يتطلب حرف الجر innerhalb حالة المضاف إليه (eines Monats)، أو يُستخدم بصيغة innerhalb von + Dativ."
    },
    examplesAr: [
      "يجب تقديم جميع المستندات المطلوبة في غضون أسبوع واحد."
    ],
    refs: ["duden", "grammis", "dwds", "ponsAr"]
  },

  g2a: {
    formula: "Gegenwart: würde/könnte/sollte + Inf. | Vergangenheit (Kritik): hätte + [Infinitiv] + [Modalverb-Infinitiv]",
    deepDe: "Im Berufs- und B2-Kontext erfüllt der Konjunktiv II drei Kernfunktionen (IDS Grammis / Goethe-Institut): (1) diplomatische Höflichkeit (Könnten Sie mir bitte … schicken?), (2) konstruktive Ratschläge (Du solltest rechtzeitig …), und (3) nachträgliche Kritik oder Reue für die Vergangenheit mit Doppelinfinitiv (Du hättest früher Bescheid sagen sollen).",
    deepEn: "In professional B2 communication (Goethe-Institut / IDS Grammis), Konjunktiv II serves three key functions: polite requests (könnten/würden/hätten gern), constructive advice (sollten), and past hindsight criticism using the double infinitive (hätte + main verb infinitive + modal verb infinitive).",
    deepAr: "يؤدي أسلوب الشرط والاحتمال (Konjunktiv II) في سياق العمل ومستوى B2 ثلاث وظائف أساسية: (1) الطلبات المهذبة (könnten/würden)، (2) تقديم النصائح (sollten)، (3) النقد بأثر رجعي أو الندم على الماضي باستخدام المصدر المزدوج (hätte + المصدر + الفعل الناقص في المصدر).",
    steps: [
      { de: "1. Höfliche Bitte: Könnten / Würden Sie bitte + Infinitiv?", en: "Polite request: Könnten / Würden Sie bitte + infinitive?", ar: "طلب مهذب: Könnten / Würden Sie bitte + المصدر؟" },
      { de: "2. Kritik an der Vergangenheit: Subjekt + hätte + … + Vollverb-Inf. + Modalverb-Inf.", en: "Past criticism: Subject + hätte + … + full-verb inf. + modal inf.", ar: "نقد الماضي: الفاعل + hätte + … + مصدر الفعل الرئيسي + مصدر الفعل الناقص." },
      { de: "3. Nebensatz-Regel: Im dass/weil-Satz springt 'hätte' VOR beide Infinitive.", en: "Subordinate clause rule: 'hätte' jumps BEFORE both infinitives.", ar: "قاعدة الجملة الفرعية: ينتقل الفعل hätte ليكون قبل كلا المصدرين." }
    ],
    wrongRight: {
      wrong: "Ich glaube, dass er uns früher anrufen sollen hätte.",
      right: "Ich glaube, dass er uns früher hätte anrufen sollen.",
      whyDe: "Beim Doppelinfinitiv im Nebensatz steht das finite Hilfsverb (hätte) immer VOR den beiden Infinitiven.",
      whyEn: "In a subordinate clause with a double infinitive, the finite auxiliary (hätte) precedes both infinitives.",
      whyAr: "مع المصدر المزدوج في الجملة الفرعية، يوضع الفعل المساعد المصرف (hätte) دائماً قبل المصدرين."
    },
    examplesAr: [
      "هل يمكنك من فضلك أن ترسل لي المحضر حتى يوم غد؟",
      "كان ينبغي عليك أن تخبرنا في وقت أبكر بأن الموعد قد أُلغي."
    ],
    refs: ["grammis", "duden", "goethe", "leo"]
  },

  g2b: {
    formula: "Nebensatz: weil / da (Verb-End) | Pos. 0: denn | Pos. 1 + Inv.: deshalb / daher / darum | Nominal: wegen / aufgrund + Gen.",
    deepDe: "Kausalangaben verknüpfen Grund und Folge auf vier syntaktischen Wegen (IDS Grammis / Duden): Subjunktionen (weil, da — wobei da häufig am Satzanfang bekannte Gründe einleitet), Konjunktion denn (Position 0, keine Inversion), Adverbien (deshalb, daher, darum, deswegen auf Position 1 mit Inversion) sowie Präpositionen (wegen/aufgrund + Genitiv; aus für bewusste Motive; vor für unwillkürliche Reaktionen).",
    deepEn: "Causal connectors link cause and effect across four grammatical levels (IDS Grammis / Duden): subordinating conjunctions (weil/da → verb-final; da typically opens the sentence with known context), coordinating denn (Position 0, normal word order), causal adverbs (deshalb/daher/darum → Position 1 + inversion), and prepositions (wegen/aufgrund + Genitive; aus for deliberate motives; vor for involuntary emotions).",
    deepAr: "تربط التراكيب السببية بين السبب والنتيجة عبر أربعة مستويات نحوية: أدوات الجملة الفرعية (weil وda مع الفعل في النهاية)، وأداة الربط denn (الموقع 0 دون قلب)، والظروف السببية (deshalb/daher/darum في الموقع 1 مع القلب)، وحروف الجر (wegen/aufgrund + Genitiv، وaus للدافع الواعي، وvor للشعور اللاإرادي).",
    steps: [
      { de: "1. Grund nennen: weil/da (Nebensatz) oder denn (Hauptsatz, Pos. 0).", en: "State the cause: weil/da (subordinate) or denn (Pos. 0).", ar: "اذكر السبب: weil/da (جملة فرعية) أو denn (الموقع 0)." },
      { de: "2. Folge nennen: deshalb / daher / darum auf Pos. 1 → Verb direkt auf Pos. 2.", en: "State the consequence: deshalb/daher/darum in Pos. 1 → verb in Pos. 2.", ar: "اذكر النتيجة: deshalb/daher/darum في الموقع 1 يليها الفعل مباشرة." },
      { de: "3. Nominalisieren: wegen/aufgrund + Gen. | aus + Motiv | vor + Gefühl.", en: "Nominalize: wegen/aufgrund + Gen. | aus + motive | vor + emotion.", ar: "للأسلوب الاسمي: wegen/aufgrund + Genitiv، وaus للدافع، وvor للشعور." }
    ],
    wrongRight: {
      wrong: "Er zitterte aus Angst und sagte wegen dem Stau ab.",
      right: "Er zitterte vor Angst und sagte wegen des Staus ab.",
      whyDe: "Unwillkürliche Gefühle stehen mit 'vor' (vor Angst); 'wegen' regiert im Standarddeutschen den Genitiv (wegen des Staus).",
      whyEn: "Involuntary emotions take 'vor' (vor Angst), and formal standard German uses Genitive after 'wegen' (wegen des Staus).",
      whyAr: "تأخذ المشاعر اللاإرادية حرف الجر vor (vor Angst)، ويأخذ wegen حالة المضاف إليه في الألمانية الفصحى (wegen des Staus)."
    },
    examplesAr: [
      "بما أن الموعد قد تأجل، أصبح لدينا وقت أطول للتحضير.",
      "لقد تصرف بدافع اللطف الصرف، وليس بدافع الخوف من الانتقاد."
    ],
    refs: ["grammis", "duden", "dw", "almaany"]
  },

  g2c: {
    formula: "Präteritum: musste/konnte | Perfekt: hat + Inf. + MV-Inf. | Ersatzform: fähig/verpflichtet/beauftragt sein + zu + Inf.",
    deepDe: "Modalverben bevorzugen in der Vergangenheit auch mündlich das Präteritum (musste, konnte, wollte, durfte, sollte). Wird dennoch das Perfekt mit einem Vollverb verwendet, entsteht nach IDS Grammis der Ersatzinfinitiv (hat absagen müssen). Im gehobenen B2-Berufsstil ersetzen feste Wendungen wie in der Lage sein (können), verpflichtet sein (müssen) oder berechtigt sein (dürfen) häufige Modalverben.",
    deepEn: "In past tenses, German modal verbs strongly prefer Präteritum even in spoken language. When Perfekt is used with a main verb, German replaces the participle with the double infinitive (hat absagen müssen). In formal B2 writing, modal substitutes (in der Lage sein, verpflichtet sein, berechtigt sein + zu + Infinitiv) elevate style.",
    deepAr: "تُفضّل الأفعال الناقصة صيغة الماضي البسيط (Präteritum) حتى في الحديث اليومي. وعند استخدام الماضي التام مع فعل رئيسي، يتكوّن المصدر المزدوج (hat absagen müssen). وفي أسلوب العمل الرسمي لمستوى B2 تُستخدم بدائل مثل in der Lage sein (قادر على) وverpflichtet sein (ملزم بـ) + zu + المصدر.",
    steps: [
      { de: "1. Vergangenheit wählen: Standardmäßig Präteritum (ich musste, er konnte).", en: "Choose past tense: default to Präteritum (ich musste, er konnte).", ar: "اختر الماضي البسيط افتراضياً مع الأفعال الناقصة (musste, konnte)." },
      { de: "2. Perfekt-Doppelinfinitiv: hat/haben + Vollverb-Inf. + Modalverb-Inf.", en: "Perfekt double infinitive: hat/haben + full verb inf. + modal inf.", ar: "في الماضي التام: hat/haben + مصدر الفعل الرئيسي + مصدر الفعل الناقص." },
      { de: "3. B2-Ersatzform nutzen: verpflichtet sein (= müssen), fähig sein (= können).", en: "Use B2 substitutes: verpflichtet sein (= müssen), fähig sein (= können).", ar: "استخدم البدائل الرسمية: verpflichtet sein بدل müssen، وfähig sein بدل können." }
    ],
    wrongRight: {
      wrong: "Er hat gestern länger im Büro bleiben gemusst.",
      right: "Er hat gestern länger im Büro bleiben müssen. (oder: Er musste … bleiben.)",
      whyDe: "Mit einem Vollverb bilden Modalverben im Perfekt den Ersatzinfinitiv (bleiben müssen), nicht *gemusst.",
      whyEn: "With a full verb, modals use the double infinitive in Perfekt (bleiben müssen), not the participle *gemusst.",
      whyAr: "عند وجود فعل رئيسي، يُستخدم المصدر المزدوج (bleiben müssen) وليس اسم المفعول *gemusst."
    },
    examplesAr: [
      "اضطررنا أمس إلى إلغاء الموعد لأسباب تنظيمية."
    ],
    refs: ["grammis", "duden", "leo", "arabdict"]
  },

  g3a: {
    formula: "Vorgangspassiv: werden + Part. II | Ersatzformen: sich lassen + Inf. | sein + zu + Inf. | Adjektiv auf -bar / -lich",
    deepDe: "Das Vorgangspassiv (werden + Partizip II) richtet den Fokus auf die Handlung statt auf den Handelnden. Nach IDS Grammis und Duden Online bietet das B2-Deutsch drei hochfrequente Passiversatzformen mit modaler Bedeutung: (1) sich lassen + Infinitiv (= können), (2) sein + zu + Infinitiv (= können oder müssen, je nach Kontext), und (3) Adjektive auf -bar/-lich (= können, z. B. lösbar, verständlich).",
    deepEn: "Action passive (werden + Partizip II) focuses on the process rather than the agent. IDS Grammis highlights three high-value B2 passive substitutes carrying modal meaning: sich lassen + Infinitiv (= can be done), sein + zu + Infinitiv (= can or must be done), and -bar/-lich adjectives (= can be done, e.g., umsetzbar, erklärlich).",
    deepAr: "يُركّز المبني للمجهول للحدث (Vorgangspassiv: werden + Partizip II) على الفعل لا على الفاعل. وفي مستوى B2 توجد ثلاث صيغ بديلة أساسية تحمل معنى الإمكانية أو الوجوب: (1) sich lassen + المصدر (= يمكن)، (2) sein + zu + المصدر (= يمكن أو يجب حسب السياق)، (3) الصفات المنتهية بـ bar/lich- (= قابل لـ).",
    steps: [
      { de: "1. Passiv + können → sich lassen + Inf. oder -bar/-lich (Das lässt sich lösen / ist lösbar).", en: "Passive + können → sich lassen + Inf. or -bar/-lich adjective.", ar: "المبني للمجهول + können ← sich lassen + المصدر أو صفة على وزن bar-." },
      { de: "2. Passiv + müssen → sein + zu + Inf. (Die Frist ist einzuhalten).", en: "Passive + müssen → sein + zu + Inf. (Die Frist ist einzuhalten).", ar: "المبني للمجهول + müssen ← sein + zu + المصدر (Die Frist ist einzuhalten)." },
      { de: "3. Urheber optional mit 'von' (+ Dat., Person) oder 'durch' (+ Akk., Mittel/Vorgang).", en: "Optional agent: 'von' (+ Dat.) for people, 'durch' (+ Akk.) for means/causes.", ar: "لذكر الفاعل اختيارياً: von (+ Dativ) للأشخاص، وdurch (+ Akkusativ) للوسيلة أو السبب." }
    ],
    wrongRight: {
      wrong: "Das Problem lässt sich schnell gelöst werden.",
      right: "Das Problem lässt sich schnell lösen.",
      whyDe: "sich lassen trägt bereits die Passivbedeutung und steht immer mit dem einfachen Infinitiv Aktiv (lösen).",
      whyEn: "sich lassen already encodes passive + können and always takes a bare active infinitive (lösen).",
      whyAr: "التركيب sich lassen يحمل معنى المبني للمجهول بذاته، ويأتي معه دائماً المصدر المبني للمعلوم فقط (lösen)."
    },
    examplesAr: [
      "يمكن حل هذه المشكلة بسرعة كبيرة وبصورة مبتكرة.",
      "يجب التحقق من الفاتورة بدقة قبل إتمام عملية الدفع."
    ],
    refs: ["grammis", "duden", "goethe", "ponsAr"]
  },

  g3b: {
    formula: "Nebensatz: sodass / so + Adj., dass (Verb-End) | Pos. 1 + Inv.: folglich / infolgedessen / demzufolge | Nominal: infolge + Gen.",
    deepDe: "Konsekutivangaben stellen eine logische Folge dar (IDS Grammis). Steht die Folge allgemein nach einem ganzen Satz, verwendet man sodass (ohne Komma zwischen so und dass). Wird hingegen ein Adjektiv oder Adverb im Hauptsatz gesteigert, trennt man so + Adj./Adv., dass. Im formellen B2-Stil verbinden folglich, infolgedessen oder demzufolge (Pos. 1 + Inversion) sowie die Präposition infolge (+ Genitiv) Ursache und Wirkung.",
    deepEn: "Consecutive structures express a logical result (IDS Grammis / Duden). Use unsplit sodass for a general consequence of the entire clause; split so + adj./adv., dass when intensifying a specific quality. Formal B2 equivalents include folglich / infolgedessen / demzufolge (Pos. 1 + inversion) and infolge + Genitive.",
    deepAr: "تُعبّر التراكيب النتيجية (Konsekutivangaben) عن النتيجة المنطقية لحدث سابق. نستخدم sodass متصلة لنتيجة عامة للجملة بأكملها، ونفصلها إلى so + صفة/ظرف, dass عند تشديد صفة معينة. وفي الأسلوب الرسمي تُستخدم folglich وinfolgedessen (في الموقع 1 مع القلب) وحرف الجر infolge (+ Genitiv).",
    steps: [
      { de: "1. Allgemeine Folge: Hauptsatz, sodass + … + Verb-End.", en: "General result: main clause, sodass + … + verb-final.", ar: "نتيجة عامة: جملة رئيسية، ثم sodass + الفعل في النهاية." },
      { de: "2. Verstärktes Adjektiv: … so + Adj./Adv., dass + … + Verb-End.", en: "Intensified quality: … so + adj./adv., dass + … + verb-final.", ar: "صفة مُشدَّدة: so + الصفة، ثم dass + الفعل في النهاية." },
      { de: "3. Formeller Hauptsatz: Infolgedessen / Folglich + Verb + Subjekt.", en: "Formal main clause: Infolgedessen / Folglich + verb + subject.", ar: "جملة رئيسية رسمية: Infolgedessen / Folglich + الفعل + الفاعل." }
    ],
    wrongRight: {
      wrong: "Das Angebot war günstig, so dass wir sofort bestellten.",
      right: "Das Angebot war so günstig, dass wir sofort bestellten. (oder: …, sodass wir …)",
      whyDe: "Nach aktueller Duden-Rechtschreibung schreibt man zusammen 'sodass' (allgemein) oder getrennt 'so [Adj.], dass'.",
      whyEn: "Per Duden orthography, write 'sodass' as one word for a general result, or split 'so + adj., dass' when intensifying an adjective.",
      whyAr: "وفق قواعد Duden الحديثة، تُكتب sodass كلمة واحدة للنتيجة العامة، أو تُفصل إلى so + صفة, dass عند تشديد الصفة."
    },
    examplesAr: [
      "كان العرض مغرياً جداً لدرجة أن المنتج نفد على الفور.",
      "انخفضت أسعار الشحن؛ ونتيجةً لذلك ارتفع الطلب عبر الإنترنت بشكل ملحوظ."
    ],
    refs: ["duden", "grammis", "linguee", "almaany"]
  },

  g3c: {
    formula: "Nominativ: man | Akkusativ: einen | Dativ: einem | (jemand / niemand: + -en Akk., + -em Dat. optional)",
    deepDe: "Das verallgemeinernde Indefinitpronomen man besitzt laut IDS Grammis und Duden keinen eigenen Akkusativ oder Dativ. Sobald das allgemeine Subjekt zum Objekt wird, übernimmt der flektierte unbestimmte Artikel einen (Akkusativ) bzw. einem (Dativ) diese Rolle. Das zugehörige Possessivpronomen lautet immer sein- (Man muss seine Ausgaben prüfen).",
    deepEn: "According to IDS Grammis and Duden, the impersonal pronoun man exists ONLY in the Nominative case. Whenever the generalized person becomes an object, German switches to einen (Accusative) and einem (Dative), and uses sein- as the possessive determiner.",
    deepAr: "لا يمتلك الضمير غير المحدد man (بمعنى المرء/الناس) صيغاً خاصة للنصب أو الجر؛ فعندما يصبح مفعولاً به يتحول إلى einen في حالة النصب (Akkusativ) وإلى einem في حالة الجر (Dativ)، وتكون صفة الملكية التابعة له دائماً sein-.",
    steps: [
      { de: "1. Subjekt (Wer?) → man (Man achtet auf Qualität).", en: "Subject (Nominative) → man.", ar: "فاعل (مرفوع) ← man." },
      { de: "2. Direktes Objekt (Wen?) → einen (Werbung beeinflusst einen).", en: "Direct object (Accusative) → einen.", ar: "مفعول به منصوب (Akkusativ) ← einen." },
      { de: "3. Indirektes Objekt (Wem?) → einem (Das hilft einem im Alltag).", en: "Indirect object (Dative) → einem.", ar: "مفعول به مجرور (Dativ) ← einem." }
    ],
    wrongRight: {
      wrong: "Ständige Werbung nervt man und hilft man überhaupt nicht.",
      right: "Ständige Werbung nervt einen und hilft einem überhaupt nicht.",
      whyDe: "nerven regiert Akkusativ (einen), helfen regiert Dativ (einem); 'man' ist nur im Nominativ erlaubt.",
      whyEn: "nerven takes Accusative (einen) and helfen takes Dative (einem); 'man' is strictly Nominative.",
      whyAr: "الفعل nerven يأخذ Akkusativ (einen) والفعل helfen يأخذ Dativ (einem)؛ ولا يجوز استخدام man إلا للرفع."
    },
    examplesAr: [
      "تُسهل الإعلانات الصادقة على المرء اتخاذ القرار الصحيح عند الشراء."
    ],
    refs: ["grammis", "duden", "dwds", "arabdict"]
  },

  g4a: {
    formula: "je + Komparativ + [Nebensatz … Verb-End], desto / umso + Komparativ + Verb + Subjekt",
    deepDe: "Proportionale Vergleichssätze mit je … desto/umso drücken nach IDS Grammis eine direkte wechselseitige Steigerung aus. Der je-Satz ist ein Nebensatz (Verb am Ende). Im folgenden Hauptsatz bilden desto/umso + Komparativ zusammen das gesamte Vorfeld (Position 1), sodass das finite Verb unmittelbar danach auf Position 2 steht.",
    deepEn: "Proportional comparisons (je … desto/umso = 'the more …, the more …') pair a verb-final subordinate clause (je + comparative) with a main clause where desto/umso + comparative fill Position 1 as one unit, placing the finite verb directly in Position 2.",
    deepAr: "تُعبّر صيغة المقارنة التناسبية (je … desto/umso = كلما ... كلما ...) عن تزايد متلازم بين أمرين: تبدأ بجملة فرعية مع je + صيغة التفضيل (والفعل في النهاية)، تليها جملة رئيسية يشغل فيها desto/umso + صيغة التفضيل الموقع الأول معاً، فيأتي الفعل المصرف بعدهما مباشرة.",
    steps: [
      { de: "1. je-Nebensatz bauen: je + Komparativ + Rest + Verb am Ende.", en: "Build je-clause: je + comparative + rest + verb at the end.", ar: "كوّن جملة je: أداة je + صيغة التفضيل + بقية الجملة + الفعل في النهاية." },
      { de: "2. desto/umso-Block: desto/umso + Komparativ (unzertrennlich auf Pos. 1).", en: "Keep desto/umso + comparative glued together in Position 1.", ar: "اجعل desto/umso + صيغة التفضيل كتلة واحدة في الموقع الأول." },
      { de: "3. Verb sofort danach: … desto höher steigen die Mieten.", en: "Place the finite verb immediately after the comparative.", ar: "ضع الفعل المصرف مباشرة بعد صيغة التفضيل (desto höher steigen…)." }
    ],
    wrongRight: {
      wrong: "Je zentraler eine Wohnung liegt, desto die Miete ist höher.",
      right: "Je zentraler eine Wohnung liegt, desto höher ist die Miete.",
      whyDe: "Der Komparativ (höher) steht direkt hinter 'desto', gefolgt vom finiten Verb (ist).",
      whyEn: "The comparative (höher) must stand right after 'desto', immediately followed by the finite verb (ist).",
      whyAr: "يجب أن تلي صيغة التفضيل (höher) كلمة desto مباشرة، ويتبعها الفعل المصرف (ist) فوراً."
    },
    examplesAr: [
      "كلما كان موقع الشقة أكثر مركزية، ارتفع الإيجار الشهري أكثر.",
      "كلما كانت المواصلات العامة أفضل تنظيماً، قلّ عدد السيارات في وسط المدينة."
    ],
    refs: ["grammis", "duden", "dw", "ponsAr"]
  },

  g4b: {
    formula: "Relativpronomen: Genus/Numerus vom Bezugswort + Kasus vom Relativsatz | Genitiv: dessen / deren | Orte: wo/wohin/woher",
    deepDe: "Relativsätze bestimmen ein Bezugswort näher (IDS Grammis / Duden). Das Relativpronomen übernimmt Genus und Numerus vom Bezugswort, seinen Kasus jedoch vom Verb oder der Präposition im Relativsatz (Dativ Plural: denen; Genitiv: mask./neutr. dessen, fem./Pl. deren). Bei Orts- und Ländernamen ohne Artikel stehen wo (Lage), wohin (Richtung) oder woher (Herkunft). Adversative Gegensätze werden mit während (NS), hingegen/dagegen (HS) oder im Gegensatz zu (+ Dat.) ausgedrückt.",
    deepEn: "Relative pronouns inherit gender and number from their antecedent, but take their case from the verb or preposition inside the relative clause (watch Dat. Pl. denen and Gen. dessen/deren). Use wo/wohin/woher for article-less cities/countries. Pair with adversative contrast markers: während (verb-final), hingegen/dagegen (main clause), or im Gegensatz zu (+ Dat.).",
    deepAr: "تُحدد جمل الوصل الاسم السابق بدقة: يطابق ضمير الوصل الاسم السابق في الجنس والعدد، لكنه يأخذ حالته الإعرابية من الفعل أو حرف الجر داخل جملة الوصل (انتبه إلى denen للجمع المجرور وdessen/deren للمضاف إليه). ومع أسماء المدن والدول بلا أداة نستخدم wo/wohin/woher. وللمقابلة نستخدم während وhingegen وim Gegensatz zu.",
    steps: [
      { de: "1. Bezugswort bestimmen: Genus (der/die/das) & Numerus (Sg./Pl.).", en: "Identify antecedent gender & number.", ar: "حدد جنس الاسم السابق وعدده (مذكر/مؤنث/محايد/جمع)." },
      { de: "2. Kasus im Relativsatz prüfen (Verb/Präposition); Genitiv = dessen/deren.", en: "Determine case inside the relative clause; Genitive = dessen (m/n) or deren (f/pl).", ar: "حدد الحالة الإعرابية داخل جملة الوصل؛ والمضاف إليه dessen للمذكر/المحايد وderen للمؤنث/الجمع." },
      { de: "3. Bei Städten/Ländern ohne Artikel: wo / wohin / woher statt in dem.", en: "For article-less places: use wo / wohin / woher.", ar: "مع المدن والدول بدون أداة: استخدم wo أو wohin أو woher." }
    ],
    wrongRight: {
      wrong: "Das ist die Stadt, in der dessen Architektur weltberühmt ist.",
      right: "Das ist die Stadt, deren Architektur weltberühmt ist.",
      whyDe: "Die Stadt ist feminin → Genitiv-Relativpronomen lautet 'deren' (ohne zusätzlichen Artikel).",
      whyEn: "die Stadt is feminine → the Genitive relative pronoun is 'deren' (replacing the article).",
      whyAr: "كلمة die Stadt مؤنثة، لذا يكون ضمير الوصل في حالة المضاف إليه deren (ويغني عن الأداة)."
    },
    examplesAr: [
      "هذه هي المدينة التي تشتهر عمارتها التاريخية في جميع أنحاء العالم.",
      "بينما ترتفع الإيجارات في وسط المدينة، تظل الأحياء الطرفية في متناول اليد نسبياً."
    ],
    refs: ["grammis", "duden", "goethe", "almaany"]
  },

  g4c: {
    formula: "Schwach (nach der/die/das): -e / -en | Gemischt (nach ein/kein/mein): Signale in Nom./Akk. | Stark (ohne Artikel): Artikel-Endung",
    deepDe: "Die deutsche Adjektivdeklination folgt nach IDS Grammis einem klaren Ökonomieprinzip (Monoflexion): Zeigt der Artikel bereits Genus und Kasus eindeutig an (der, die, das, dieser, jeder), trägt das Adjektiv nur noch die schwache Endung -e oder -en. Fehlt ein Artikel (Nullartikel), übernimmt das Adjektiv selbst die starke Artikelendung (Ausnahme Genitiv Sg. mask./neutr.: -en wegen des Nomen-s, z. B. kalten Wetters).",
    deepEn: "German adjective declension follows the principle of monoflexion (IDS Grammis / Duden): if a definite determiner already marks gender and case clearly, the adjective only takes weak -e or -en. Without an article, the adjective carries the strong article ending itself (except Genitive sg. m/n, which takes -en because the noun already ends in -(e)s).",
    deepAr: "يتبع تصريف الصفات في الألمانية مبدأ الإشارة الواحدة: إذا كانت أداة المعرفة (der/die/das/dieser) تُظهر الجنس والحالة بوضوح، تأخذ الصفة نهاية ضعيفة (-e أو -en فقط). أما عند غياب الأداة، فتحمل الصفة نفسها نهاية الأداة القوية (باستثناء المضاف إليه المفرد المذكر والمحايد حيث تأخذ -en لأن الاسم ينتهي بـ s-).",
    steps: [
      { de: "1. Artikel prüfen: der-Wort (schwach), ein-Wort (gemischt), kein Artikel (stark).", en: "Check determiner: der-word (weak), ein-word (mixed), no article (strong).", ar: "افحص الأداة قبل الصفة: معرفة (ضعيف)، نكرة/ملكية (مختلط)، بدون أداة (قوي)." },
      { de: "2. Merksatz Schwach: Nur 5 Felder haben -e (Nom. Sg. m/f/n + Akk. Sg. f/n); alle anderen -en!", en: "Weak shortcut: only 5 cells take -e (Nom. sg. m/f/n + Akk. sg. f/n); everything else is -en.", ar: "قاعدة الضعيف السريعة: 5 خانات فقط تأخذ -e، والباقي كله -en." },
      { de: "3. Ausnahme Stark Genitiv m/n: -en statt -es (trotz starken Verkehrs).", en: "Strong Genitive m/n exception: -en instead of -es (trotz starken Verkehrs).", ar: "استثناء القوي في المضاف إليه للمذكر والمحايد: -en بدلاً من -es." }
    ],
    wrongRight: {
      wrong: "Trotz starkes Verkehrs erreichten wir den Bahnhof pünktlich.",
      right: "Trotz starken Verkehrs erreichten wir den Bahnhof pünktlich.",
      whyDe: "Im Genitiv Singular maskulin/neutrum steht beim artikellosen Adjektiv immer -en (starken Verkehrs).",
      whyEn: "Strong Genitive singular masculine/neuter adjectives always take -en (starken Verkehrs), never -es.",
      whyAr: "في حالة المضاف إليه المفرد المذكر والمحايد بدون أداة، تأخذ الصفة دائماً النهاية -en (starken Verkehrs)."
    },
    examplesAr: [
      "رغم حركة المرور الكثيفة في ساعات الذروة، وصلنا إلى وسط المدينة في الموعد المحدد."
    ],
    refs: ["grammis", "duden", "leo", "arabdict"]
  },

  g5a: {
    formula: "Sicherheitsskala: muss (~95 %) > dürfte (~80 %) > wird wohl (~75 %) > könnte / mag / kann (~50 %)",
    deepDe: "Subjektive (epistemische) Modalverben drücken laut IDS Grammis und Duden nicht Pflicht oder Erlaubnis aus, sondern den Sicherheitsgrad einer Vermutung des Sprechers über die Gegenwart. Die Skala reicht von nahezu sicher (muss + Infinitiv) über sehr wahrscheinlich (dürfte + Infinitiv) und annehmend (wird wohl + Infinitiv) bis zu möglich (könnte/mag/kann + Infinitiv).",
    deepEn: "In epistemic (subjective) use (IDS Grammis / Goethe B2), modal verbs express how certain the speaker is about a present situation rather than obligation or permission: muss (~95% sure), dürfte (~80% likely), wird wohl (~75% presumed), and könnte/mag/kann (~50% possible).",
    deepAr: "تُعبّر الأفعال الناقصة في استخدامها الذاتي/الدلالي (Subjektive Modalität) عن درجة يقين المتحدث تجاه فرضية في الحاضر، وليس عن الإلزام أو السماح: يبدأ السلم بـ muss (شبه مؤكد ~95%)، ثم dürfte (مرجّح بقوة ~80%)، ثم wird wohl (مُفترض ~75%)، ثم könnte/mag/kann (محتمل ~50%).",
    steps: [
      { de: "1. Fast sicher (~95 %): Das muss an Schlafmangel liegen.", en: "Almost certain (~95%): muss + infinitive.", ar: "شبه مؤكد (~95%): muss + المصدر." },
      { de: "2. Sehr wahrscheinlich (~80 %): Der Arzt dürfte gleich kommen.", en: "Very likely (~80%): dürfte + infinitive.", ar: "مرجح بقوة (~80%): dürfte + المصدر." },
      { de: "3. Möglich (~50 %): Die Beschwerden könnten stressbedingt sein.", en: "Possible (~50%): könnte / mag / kann + infinitive.", ar: "محتمل (~50%): könnte / mag / kann + المصدر." }
    ],
    wrongRight: {
      wrong: "Er sieht blass aus — er darf eine Grippe haben.",
      right: "Er sieht blass aus — er dürfte eine Grippe haben.",
      whyDe: "Für wahrscheinliche Vermutungen steht ausschließlich der Konjunktiv II 'dürfte', niemals der Indikativ 'darf'.",
      whyEn: "Epistemic likelihood requires Konjunktiv II 'dürfte', never indicative 'darf'.",
      whyAr: "للتعبير عن الاحتمال المرجّح نستخدم حصراً صيغة dürfte وليس darf."
    },
    examplesAr: [
      "من المرجّح جداً أن يكون سبب الصداع ناتجاً عن قلة النوم.",
      "من المحتمل أن يكون الطبيب لا يزال في غرفة العمليات."
    ],
    refs: ["grammis", "duden", "goethe", "almaany"]
  },

  g5b: {
    formula: "Gleiches Subjekt: um … zu + Inf. | Verschiedene Subjekte: damit + … + Verb-End | Nominal: zu + Dat. / zwecks + Gen.",
    deepDe: "Finalsätze benennen nach IDS Grammis das Ziel oder die Absicht einer Handlung (Frage: Wozu? Mit welcher Absicht?). Sind die Subjekte in Haupt- und Nebensatz identisch, bevorzugt der B2-Stil die kompakte Infinitivkonstruktion um … zu + Infinitiv (ohne Modalverben wollen/sollen!). Bei verschiedenen Subjekten ist damit (+ Verb-End) obligatorisch. Nominal stehen zu (+ Dat.) oder formell zwecks (+ Gen.).",
    deepEn: "Final clauses express purpose or intention (Wozu?). When both clauses share the same subject, German prefers um … zu + infinitive (never combine um … zu with wollen/sollen). When subjects differ, damit (verb-final) is mandatory. Nominal forms use zu (+ Dat.) or formal zwecks (+ Gen.).",
    deepAr: "تُعبّر التراكيب الغائية (Finalangaben) عن الهدف أو القصد من الفعل (Wozu?). عند تطابق الفاعل بين الجملتين تُفضّل صيغة um … zu + المصدر (بدون wollen/sollen)، وعند اختلاف الفاعل يجب استخدام damit مع الفعل في النهاية. أما اسمياً فيُستخدم zu (+ Dativ) أو zwecks (+ Genitiv).",
    steps: [
      { de: "1. Subjekte vergleichen: Gleich → um … zu + Infinitiv; verschieden → damit.", en: "Compare subjects: same → um … zu + inf.; different → damit.", ar: "قارن الفاعلين: متطابقان ← um … zu، مختلفان ← damit." },
      { de: "2. Kein wollen/sollen doppelt verwenden (um gesund zu bleiben, nicht *um bleiben zu wollen).", en: "Drop wollen/sollen inside um … zu / damit clauses (purpose is already expressed).", ar: "احذف wollen/sollen لأن المعنى الغائي متضمن أصلاً في um … zu وdamit." },
      { de: "3. Nominalstil: zur Vorbeugung (+ Dat.) / zwecks besserer Genesung (+ Gen.).", en: "Nominalize with zu + Dat. or zwecks + Gen.", ar: "للأسلوب الاسمي: zur Vorbeugung (+ Dativ) أو zwecks (+ Genitiv)." }
    ],
    wrongRight: {
      wrong: "Der Arzt erklärt die Therapie genau, um der Patient sie versteht.",
      right: "Der Arzt erklärt die Therapie genau, damit der Patient sie versteht.",
      whyDe: "Subjekt 1 (der Arzt) ≠ Subjekt 2 (der Patient) → zwingend 'damit' mit Verb am Ende.",
      whyEn: "Different subjects (der Arzt vs. der Patient) require 'damit', never 'um … zu'.",
      whyAr: "الفاعل في الجملتين مختلف (الطبيب مقابل المريض)، لذا يجب استخدام damit وليس um … zu."
    },
    examplesAr: [
      "إنها تمارس الرياضة بانتظام لكي تحافظ على صحتها وقدرتها على الأداء.",
      "يشرح الطبيب العلاج بالتفصيل حتى يلتزم المريض بالخطة بدقة."
    ],
    refs: ["grammis", "duden", "dw", "ponsAr"]
  },

  g5c: {
    formula: "Feste Phraseologismen: [Artikel/Präposition + Körperteil] + [festes Verb] (bildhafte Gesamtbedeutung)",
    deepDe: "Redewendungen (Phraseologismen) mit Körperteilen besitzen laut Duden Online und DWDS eine übertragene, feste Gesamtbedeutung, die sich nicht wörtlich aus den Einzelwörtern ergibt. Artikel, Numerus und Verb sind fest vorgegeben (z. B. jemandem die Daumen drücken, etwas im Auge behalten, jemandem auf die Nerven gehen, die Nase voll haben).",
    deepEn: "Body-part idioms (Phraseologismen) documented in Duden Online and DWDS carry a fixed figurative meaning that cannot be translated word for word. Their article, singular/plural form, and governing verb are fixed chunks (e.g., die Daumen drücken, im Auge behalten, auf die Nerven gehen).",
    deepAr: "تحمل التعبيرات الاصطلاحية المرتبطة بأعضاء الجسم (Phraseologismen) في معاجم Duden وDWDS معنى مجازياً ثابتاً لا يُفهم بالترجمة الحرفية، وتأتي بأداة وعدد وفعل ثابتين لا يجوز تغييرهما (مثل: die Daumen drücken = يتمنى التوفيق، im Auge behalten = يراقب عن كثب).",
    steps: [
      { de: "1. Als festen Block lernen (inkl. Kasus): jdm. (Dat.) die Daumen drücken.", en: "Memorize the full chunk including case: jdm. (Dat.) die Daumen drücken.", ar: "احفظ التعبير ككتلة كاملة مع حالته الإعرابية: jdm. (Dat.) die Daumen drücken." },
      { de: "2. Bildhafte Bedeutung über DWDS/Duden/LEO prüfen statt wörtlich übersetzen.", en: "Check figurative meaning in DWDS/Duden/LEO instead of translating literally.", ar: "تحقق من المعنى المجازي في DWDS وDuden وAlmaany بدلاً من الترجمة الحرفية." },
      { de: "3. Register beachten: Ideal für B2-Sprechen & Alltag, sparsam in sehr formellen Berichten.", en: "Watch register: great for B2 speaking and conversation; use sparingly in legal/formal reports.", ar: "راعِ المقام: ممتاز لمحادثة B2 والحياة اليومية، ويُستخدم بحذر في التقارير شديدة الرسمية." }
    ],
    wrongRight: {
      wrong: "Ich drücke dir den Daumen für deine B2-Prüfung!",
      right: "Ich drücke dir die Daumen für deine B2-Prüfung!",
      whyDe: "Die feste Redewendung im Duden steht im Plural: 'jemandem die Daumen drücken'.",
      whyEn: "Per Duden, the idiomatic phrase uses the plural: 'jemandem die Daumen drücken'.",
      whyAr: "الصيغة الثابتة في Duden تأتي دائماً بالجمع: jemandem die Daumen drücken."
    },
    examplesAr: [
      "أتمنى لك كل التوفيق في امتحان B2 غداً!",
      "علينا أن نراقب تطورات التكاليف عن كثب خلال هذا الربع."
    ],
    refs: ["duden", "dwds", "leo", "arabdict"]
  },

  g6a: {
    formula: "Partizip I/II (großgeschrieben) + Adjektivendung (schwach / gemischt / stark) — z. B. der/ein Studierende(r)",
    deepDe: "Substantivierte Partizipien (Partizip I: Studierende, Lehrende, Auszubildende; Partizip II: Angestellte, Arbeitslose, Verletzte) werden nach Duden und IDS Grammis großgeschrieben, behalten aber grammatisch vollständig die Adjektivdeklination bei. Sie bilden im Plural zudem geschlechtsneutrale Personenbezeichnungen.",
    deepEn: "Nominalized participles (Partizip I like Studierende/Auszubildende; Partizip II like Angestellte/Verletzte) are capitalized as nouns (Duden / IDS Grammis) yet decline 100% like adjectives depending on the preceding article. In the plural, they also serve as standard gender-inclusive terms.",
    deepAr: "تُكتب أسماء الفاعل والمفعول المستخدمة كصفات للأشخاص بحرف كبير مثل الأسماء (مثل Studierende وAngestellte)، لكنها تُصرّف نحوياً بالكامل تماماً مثل الصفات (ضعيف/مختلط/قوي) حسب الأداة التي تسبقها، وتُستخدم في الجمع كصيغ محايدة للجنسين.",
    steps: [
      { de: "1. Partizip erkennen: aktiv/laufend → Part. I (Studierende); Zustand/passiv → Part. II (Angestellte).", en: "Distinguish active/ongoing Part. I (Studierende) vs. passive/result Part. II (Angestellte).", ar: "ميّز بين اسم الفاعل النشط (Studierende) واسم المفعول (Angestellte)." },
      { de: "2. Artikel-Test machen: 'der Studierende' (schwach -e) vs. 'ein Studierender' (gemischt -er).", en: "Apply the article test: der Studierende (-e) vs. ein Studierender (-er).", ar: "طبّق اختبار الأداة: der Studierende (-e) مقابل ein Studierender (-er)." },
      { de: "3. Dativ & Plural beachten: mit einem Studierenden / alle Studierenden / viele Studierende.", en: "Check Dative & Plural: mit einem Studierenden / alle Studierenden / viele Studierende.", ar: "انتبه للمجرور والجمع: mit einem Studierenden، وalle Studierenden، وviele Studierende." }
    ],
    wrongRight: {
      wrong: "Ein Studierende hat im Seminar eine wichtige Frage gestellt.",
      right: "Ein Studierender hat im Seminar eine wichtige Frage gestellt.",
      whyDe: "Nach dem unbestimmten Artikel 'ein' (mask. Nom.) braucht das substantivierte Partizip die starke Endung -er.",
      whyEn: "After indefinite 'ein' (masc. Nom.), the nominalized participle takes the mixed/strong ending -er.",
      whyAr: "بعد أداة النكرة المذكرة المرفوعة ein يحتاج الاسم المشتق من الصفة إلى النهاية -er (ein Studierender)."
    },
    examplesAr: [
      "يدرس أحد الطلاب في الفصل الخامس الهندسة الميكانيكية في ميونخ.",
      "طرح جميع المشاركين أسئلة جوهرية ومهمة للغاية في الندوة."
    ],
    refs: ["duden", "grammis", "dwds", "almaany"]
  },

  g6b: {
    formula: "Nebensatz: wenn / falls / sofern | Uneingeleitet: Verb auf Pos. 1, + [dann] Verb … | Nominal: bei + Dat. / im Falle + Gen.",
    deepDe: "Konditionalangaben formulieren Bedingungen (IDS Grammis / Goethe B2). Neben wenn (allgemein) drücken falls und sofern eine eher unsichere oder einschränkende Bedingung aus. Besonders stilistisch stark im B2-Schreiben ist der uneingeleitete Bedingungssatz mit Verb auf Position 1 (Haben Sie noch Fragen, wenden Sie sich …). Bei zweiteiligen Konnektoren wie zwar … aber vs. einerseits … andererseits ist die genaue Verbposition entscheidend.",
    deepEn: "Conditional structures express conditions (IDS Grammis / Goethe B2). Alongside general wenn, falls/sofern emphasize uncertainty or restriction. An elegant B2 alternative omits wenn and places the verb in Position 1 (Haben Sie Fragen, melden Sie sich). Pair with balanced double connectors (zwar … aber vs. einerseits … andererseits), paying close attention to inversion.",
    deepAr: "تُصاغ الجمل الشرطية في مستوى B2 عبر wenn (شرط عام) وfalls/sofern (شرط محتمل أو مقيَّد)، أو بالجملة الشرطية غير المبدوءة بأداة عبر تقديم الفعل في الموقع الأول (Haben Sie Fragen, …)، أو اسمياً عبر bei (+ Dativ) وim Falle (+ Genitiv). كما تُستخدم الروابط الثنائية لتوازن الحجج.",
    steps: [
      { de: "1. Verb-End mit wenn/falls/sofern: Falls das Seminar ausfällt, informieren wir Sie.", en: "Verb-final with wenn/falls/sofern.", ar: "الفعل في النهاية مع wenn/falls/sofern." },
      { de: "2. Verb-Erst (ohne wenn): Fällt das Seminar aus, (so/dann) informieren wir Sie.", en: "Verb-first (omit wenn): Fällt das Seminar aus, informieren wir Sie.", ar: "حذف wenn وتقديم الفعل في الموقع الأول: Fällt das Seminar aus, …" },
      { de: "3. Nominalisieren: Bei Ausfall des Seminars (+ Dat.) / Im Falle eines Ausfalls (+ Gen.).", en: "Nominalize with bei (+ Dat.) or im Falle (+ Gen.).", ar: "الأسلوب الاسمي: bei (+ Dativ) أو im Falle (+ Genitiv)." }
    ],
    wrongRight: {
      wrong: "Einerseits spart man Zeit, andererseits man verliert persönliche Kontakte.",
      right: "Einerseits spart man Zeit, andererseits verliert man persönliche Kontakte.",
      whyDe: "andererseits steht auf Position 1 und erzwingt Inversion (Verb vor Subjekt), anders als 'aber' (Pos. 0).",
      whyEn: "andererseits occupies Position 1 and requires inversion (verb before subject), unlike Pos. 0 'aber'.",
      whyAr: "يحتل الرابط andererseits الموقع الأول ويفرض قلب الفعل والفاعل، بخلاف aber الذي يقع في الموقع 0."
    },
    examplesAr: [
      "إذا كانت لديكم أي استفسارات أخرى، يُرجى التواصل مباشرةً مع أمانة القسم.",
      "من ناحية يُوفّر التعلم عبر الإنترنت وقتاً كثيراً، ومن ناحية أخرى يفتقر أحياناً للتواصل الشخصي."
    ],
    refs: ["grammis", "goethe", "duden", "ponsAr"]
  },

  g6c: {
    formula: "Aufzählung: sowohl … als auch | Steigerung: nicht nur … sondern auch | Negation: weder … noch | Kontrast: zwar … aber",
    deepDe: "Zweiteilige Konnektoren sind nach Goethe-Institut und IDS Grammis zentrale Strukturmittel für B2-Erörterungen und Vorträge. Sie verbinden Satzglieder oder ganze Hauptsätze paarweise: sowohl … als auch (additiv), nicht nur … sondern auch (steigernd), weder … noch (doppelt verneinend — ohne zusätzliches nicht/kein!), entweder … oder (alternativ) und zwar … aber (konzessiv-einschränkend).",
    deepEn: "Paired (two-part) connectors are core discourse tools for B2 essays and presentations (Goethe-Institut / IDS Grammis): sowohl … als auch (both … and), nicht nur … sondern auch (not only … but also), weder … noch (neither … nor — never add nicht/kein!), entweder … oder (either … or), and zwar … aber (admittedly … but).",
    deepAr: "تُعد الروابط الثنائية (Zweiteilige Konnektoren) أدوات أساسية لتنظيم المقالات والعروض في مستوى B2: sowohl … als auch (كلاهما)، nicht nur … sondern auch (ليس فقط … بل أيضاً)، weder … noch (لا هذا … ولا ذاك — دون إضافة nicht أو kein)، entweder … oder (إما … أو)، وzwar … aber (صحيح أن … لكن).",
    steps: [
      { de: "1. Funktion wählen: Addition (sowohl…als auch), Negation (weder…noch), Kontrast (zwar…aber).", en: "Pick logical relation: addition, double negation, alternative, or balanced contrast.", ar: "اختر العلاقة المنطقية: الإضافة، النفي المزدوج، التخيير، أو الاستدراك." },
      { de: "2. Doppelte Verneinung vermeiden: Er spricht weder Deutsch noch Englisch (kein 'nicht'!).", en: "Avoid double negation with weder … noch (no extra nicht/kein).", ar: "تجنب النفي المزدوج مع weder … noch (لا تُضف nicht أو kein)." },
      { de: "3. Verb-Kongruenz & Inversion prüfen: bei 'nicht nur' am Satzanfang folgt sofort das Verb.", en: "Check verb position: starting a clause with 'nicht nur' or 'weder' triggers inversion.", ar: "انتبه لقلب الفعل والفاعل عند البدء بـ nicht nur أو weder في أول الجملة." }
    ],
    wrongRight: {
      wrong: "Er hat weder keine Zeit noch kein Interesse an dem Kurs.",
      right: "Er hat weder Zeit noch Interesse an dem Kurs.",
      whyDe: "weder … noch verneint bereits beide Teile vollständig; ein zusätzliches 'kein' oder 'nicht' ist falsch.",
      whyEn: "weder … noch already negates both elements; adding 'kein' or 'nicht' creates an ungrammatical double negative.",
      whyAr: "الرابط weder … noch يحمل النفي بالكامل، ولا يجوز إضافة kein أو nicht معه."
    },
    examplesAr: [
      "إنها لا تتقن اللغة الألمانية بطلاقة فحسب، بل تتحدث أيضاً ثلاث لغات أجنبية أخرى."
    ],
    refs: ["grammis", "goethe", "dw", "arabdict"]
  },

  g7a: {
    formula: "n-Deklination (mask.): Nom. Sg. der [Nomen] → Akk./Dat./Gen. Sg. & Pl.: den/dem/des [Nomen + -(e)n]",
    deepDe: "Die schwache Deklination (n-Deklination) betrifft nach Duden Online und IDS Grammis ausschließlich maskuline Nomen — vor allem Lebewesen auf -e (der Kollege, der Kunde, der Franzose) sowie Fremdwörter mit den Endungen -ant, -ent, -ist, -oge, -graf, -nom (der Praktikant, der Student, der Tourist, der Biologe, der Fotograf). Sie erhalten in allen Kasus außer Nominativ Singular die Endung -(e)n. Sonderfälle mit -ns im Genitiv: der Name (des Namens), der Gedanke, das Herz.",
    deepEn: "Weak masculine nouns (n-Deklination, Duden / IDS Grammis) take -(e)n in Accusative, Dative, and Genitive singular (as well as plural). Key signals: masculine nouns ending in -e (Kollege, Kunde, Experte) and Latin/Greek suffixes -ant, -ent, -ist, -oge, -graf, -nom (Tourist, Student, Journalist). Special Genitive -ns group: der Name → des Namens, der Gedanke → des Gedankens, das Herz → des Herzens.",
    deepAr: "تشمل صيغة الإعراب الضعيف (n-Deklination) فئة محددة من الأسماء المذكرة (وخاصة الكائنات الحية المنتهية بـ e- مثل Kollege وKunde، والكلمات ذات اللواحق اللاتينية/اليونانية مثل -ant/-ent/-ist/-oge كـ Tourist وStudent وJournalist). وتأخذ هذه الأسماء النهاية -(e)n في النصب والجر والمضاف إليه في المفرد (باستثناء الرفع). وحالات خاصة تنتهي بـ -ns في المضاف إليه مثل der Name ← des Namens.",
    steps: [
      { de: "1. Signal-Endung erkennen: maskulin auf -e, -ant, -ent, -ist, -oge, -graf, -at.", en: "Spot signal endings: masculine nouns ending in -e, -ant, -ent, -ist, -oge, -graf, -at.", ar: "تعرّف على اللواحق الدالة: المذكر المنتهي بـ -e أو -ant/-ent/-ist/-oge/-graf." },
      { de: "2. Kasus prüfen: Nur Nominativ Singular bleibt ohne -(e)n; Akk./Dat./Gen. erhalten -(e)n.", en: "Check case: only Nominative singular stays bare; Akk./Dat./Gen. add -(e)n.", ar: "افحص الحالة الإعرابية: الرفع المفرد فقط يبقى بلا إضافة، وما عداه يأخذ -(e)n." },
      { de: "3. Ausnahme-Gruppe (-ns im Genitiv) merken: des Namens, des Gedankens, des Herzens.", en: "Memorize the -ns Genitive exceptions: des Namens, des Gedankens, des Herzens.", ar: "احفظ استثناءات -ns في المضاف إليه: des Namens وdes Gedankens وdes Herzens." }
    ],
    wrongRight: {
      wrong: "Ich habe gestern mit dem neuen Kollege und einem Tourist gesprochen.",
      right: "Ich habe gestern mit dem neuen Kollegen und einem Touristen gesprochen.",
      whyDe: "Kollege und Tourist gehören zur n-Deklination und brauchen im Dativ Singular zwingend -n/-en.",
      whyEn: "Both Kollege and Tourist belong to the n-Deklination and require -(e)n in Dative singular.",
      whyAr: "كلمتا Kollege وTourist من أسماء n-Deklination وتلزم إضافة -n/-en لهما في حالة الجر (Dativ)."
    },
    examplesAr: [
      "سألنا السائحَ الودودَ عن انطباعاته الأولى حول المدينة.",
      "لقد شرحتُ للزميلِ الجديدِ جميعَ الإجراءات والخطوات بالتفصيل."
    ],
    refs: ["duden", "grammis", "dwds", "almaany"]
  },

  g7b: {
    formula: "Partizip I (aktiv/gleichzeitig): Infinitiv + -d + Endung | Partizip II (passiv/abgeschlossen): Partizip II + Endung",
    deepDe: "Partizipien als Linksattribute vor dem Nomen verdichten Relativsätze zu kompakten B2-Ausdrücken (IDS Grammis / Duden). Partizip I (Infinitiv + -d + Adjektivendung) drückt eine aktive, gleichzeitig ablaufende Handlung aus (der abfahrende Zug = der Zug, der gerade abfährt). Partizip II (+ Adjektivendung) drückt bei transitiven Verben eine passive, abgeschlossene Handlung aus (das gebuchte Hotel = das Hotel, das gebucht wurde).",
    deepEn: "Attributive participles condense relative clauses into compact pre-nominal modifiers (IDS Grammis / Duden). Partizip I (Infinitiv + -d + adjective ending) is active and simultaneous (der abfahrende Zug = the train that is departing). Partizip II (+ adjective ending) is passive or completed (das gebuchte Hotel = the hotel that was booked).",
    deepAr: "تختصر أسماء الفاعل والمفعول المستخدمة كصفات قبل الاسم جمل الوصل الطويلة في تراكيب B2 موجزة: يُعبّر Partizip I (المصدر + d- + نهاية الصفة) عن فعل نشط ومتزامن (der abfahrende Zug = القطار المغادر)، بينما يُعبّر Partizip II (+ نهاية الصفة) عن فعل مبني للمجهول أو مكتمل (das gebuchte Hotel = الفندق المحجوز).",
    steps: [
      { de: "1. Aktiv vs. Passiv testen: Macht das Nomen die Aktion selbst? → Partizip I (Inf. + -d).", en: "Test active vs. passive: does the noun perform the action? → Partizip I (Inf. + -d).", ar: "اختبر الفاعلية: هل الاسم يقوم بالفعل بنفسه؟ ← استخدم Partizip I (المصدر + d-)." },
      { de: "2. Wird die Aktion am Nomen ausgeführt / ist sie beendet? → Partizip II.", en: "Is the action done to the noun or completed? → Partizip II.", ar: "هل وقع الفعل على الاسم أو اكتمل؟ ← استخدم Partizip II." },
      { de: "3. Adjektivendung anhängen (nach Artikel-Regel): ein gebuchtes Hotel / das gebuchte Hotel.", en: "Attach the standard adjective ending based on the preceding determiner.", ar: "أضف نهاية الصفة المناسبة حسب الأداة التي تسبق الاسم." }
    ],
    wrongRight: {
      wrong: "Die Reisenden warteten auf dem Bahnsteig auf den abgefahrenen Zug.",
      right: "Die Reisenden warteten auf dem Bahnsteig auf den ankommenden / abfahrenden Zug.",
      whyDe: "'abgefahren' (Partizip II) bedeutet, der Zug ist schon weg! Gleichzeitig laufende Bewegung braucht Partizip I.",
      whyEn: "'abgefahren' (Partizip II) means the train has already left; an ongoing action requires Partizip I.",
      whyAr: "صيغة abgefahren (اسم مفعول) تعني أن القطار قد غادر بالفعل! بينما الحدث الجاري يتطلب اسم الفاعل (Partizip I)."
    },
    examplesAr: [
      "القطار المغادر في تمام الساعة 08:15 ينطلق اليوم من الرصيف رقم 4.",
      "لقد تجاوز الفندق المحجوز عبر الإنترنت جميع توقعاتنا."
    ],
    refs: ["grammis", "duden", "goethe", "leo"]
  },

  g7c: {
    formula: "Wechselpräp.: Wo? → Dativ | Wohin? → Akkusativ | B2: entlang (+ Akk. nachgestellt / + Gen. vorangestellt), gegenüber (+ Dat.), außerhalb (+ Gen.)",
    deepDe: "Lokale Präpositionen unterscheiden nach Duden Online und IDS Grammis exakt zwischen statischer Lage (Wo? → Dativ: liegen, stehen, sitzen, hängen) und gerichteter Bewegung (Wohin? → Akkusativ: legen, stellen, setzen, hängen). Auf B2-Niveau treten räumliche Präpositionen mit fester Stellung und Kasus hinzu: entlang (nachgestellt + Akk.: den Fluss entlang; vorangestellt + Gen.: entlang des Flusses), gegenüber (+ Dat., nach Pronomen nachgestellt) und außerhalb/innerhalb/oberhalb/unterhalb (+ Gen.).",
    deepEn: "Spatial prepositions distinguish static position (Wo? → Dative) from directional movement (Wohin? → Accusative). At B2 (Duden / IDS Grammis), add entlang (postposed + Acc.: den Fluss entlang; preposed + Gen.: entlang des Flusses), gegenüber (+ Dat., placed after personal pronouns), and außerhalb/innerhalb/oberhalb/unterhalb (+ Genitive).",
    deepAr: "تُميّز حروف الجر المكانية بدقة بين الموقع الثابت (Wo? مع Dativ) والحركة المتجهة نحو مكان (Wohin? مع Akkusativ). وتُضاف في مستوى B2 حروف مكانية مهمة: entlang (بعد الاسم مع Akkusativ أو قبله مع Genitiv)، وgegenüber (+ Dativ، وتأتي بعد الضمير الشخصي)، وaußerhalb/innerhalb/oberhalb/unterhalb (+ Genitiv).",
    steps: [
      { de: "1. Lage vs. Ziel: Wo? (liegen/stehen) → Dativ; Wohin? (legen/stellen) → Akkusativ.", en: "Position vs. destination: Wo? → Dative; Wohin? → Accusative.", ar: "الموقع مقابل الاتجاه: Wo? (ثابت) ← Dativ، وWohin? (حركة) ← Akkusativ." },
      { de: "2. entlang-Stellung: Nach Nomen → Akk. (die Küste entlang); vor Nomen → Gen. (entlang der Küste).", en: "entlang word order: after noun → Acc.; before noun → Gen.", ar: "موضع entlang: بعد الاسم ← Akkusativ، وقبل الاسم ← Genitiv." },
      { de: "3. gegenüber + Dat.: Bei Personalpronomen immer nachgestellt (mir gegenüber).", en: "gegenüber + Dat.: always postposed after personal pronouns (mir gegenüber).", ar: "gegenüber + Dativ: تأتي دائماً بعد الضمير الشخصي (mir gegenüber)." }
    ],
    wrongRight: {
      wrong: "Gegenüber mir saß ein freundlicher Fahrgast aus Wien.",
      right: "Mir gegenüber saß ein freundlicher Fahrgast aus Wien.",
      whyDe: "Bei Personalpronomen steht 'gegenüber' im Standarddeutschen (Duden) immer nach dem Pronomen.",
      whyEn: "Per Duden, 'gegenüber' always follows personal pronouns (mir gegenüber).",
      whyAr: "مع الضمائر الشخصية يوضع حرف الجر gegenüber دائماً بعد الضمير (mir gegenüber)."
    },
    examplesAr: [
      "تنزّهنا مساءً على طول الساحل المضاء بشكل جميل."
    ],
    refs: ["duden", "grammis", "dw", "ponsAr"]
  },

  g8a: {
    formula: "Objekte: Pronomen vor Nomen (2 Pron.: Akk → Dat | 2 Nomen: Dat → Akk) | Angaben: Te → Ka → Mo → Lo",
    deepDe: "Die unmarkierte (neutrale) Wortstellung im deutschen Mittelfeld folgt laut IDS Grammis zwei Hauptregeln: (1) Bei den Ergänzungen stehen Personalpronomen vor Nomen; treffen zwei Pronomen aufeinander, steht Akkusativ vor Dativ (es ihm); treffen zwei Nomen aufeinander, steht Dativ vor Akkusativ (dem Gast die Karte). (2) Freie Angaben folgen der Reihenfolge TeKaMoLo: Temporal (wann?) → Kausal (warum?) → Modal (wie?) → Lokal (wo/wohin?).",
    deepEn: "Neutral word order in the German Mittelfeld (IDS Grammis) follows two core rules: (1) Pronouns precede nouns; two pronouns order Accusative before Dative (es ihm), whereas two nouns order Dative before Accusative (dem Gast die Karte). (2) Adverbials follow TeKaMoLo: Temporal → Kausal → Modal → Lokal.",
    deepAr: "يتبع الترتيب المحايد في وسط الجملة الألمانية (Mittelfeld) قاعدتين رئيستين وفق IDS Grammis: (1) تسبق الضمائر الأسماء؛ وإذا اجتمع ضميران يسبق المنصوب المجرور (es ihm)، وإذا اجتمع اسمان يسبق المجرور المنصوب (dem Gast die Karte). (2) تتبع القيود والظروف ترتيب TeKaMoLo: الزمان ← السبب ← الكيفية ← المكان.",
    steps: [
      { de: "1. Objekte ordnen: Pronomen zuerst (es ihm / es dem Gast / ihm die Karte); sonst Dativ vor Akkusativ.", en: "Order objects: pronouns first (Akk before Dat for 2 pronouns); 2 nouns → Dat before Akk.", ar: "رتب المفاعيل: الضمير أولاً (المنصوب قبل المجرور لضميرين)، ولاسمين المجرور قبل المنصوب." },
      { de: "2. Angaben nach TeKaMoLo sortieren: Wann (Te) → Warum (Ka) → Wie (Mo) → Wo (Lo).", en: "Sort adverbials via TeKaMoLo: Temporal → Kausal → Modal → Lokal.", ar: "رتب الظروف وفق TeKaMoLo: متى (زمان) ← لماذا (سبب) ← كيف (كيفية) ← أين (مكان)." },
      { de: "3. Lokale Richtungsangaben stehen möglichst nah am Satzende (vor der rechten Klammer).", en: "Keep directional/local complements close to the right verb bracket.", ar: "ضع ظرف المكان أو الوجهة قريباً من نهاية الجملة قبل القوس الفعلي الأيمن." }
    ],
    wrongRight: {
      wrong: "Er kauft im Biomarkt gern wegen der Qualität heute frisches Obst ein.",
      right: "Er kauft heute (Te) wegen der Qualität (Ka) gern (Mo) im Biomarkt (Lo) frisches Obst ein.",
      whyDe: "Die neutrale Abfolge der Angaben im Mittelfeld lautet Temporal → Kausal → Modal → Lokal (TeKaMoLo).",
      whyEn: "Neutral Mittelfeld adverbial order is Temporal → Kausal → Modal → Lokal (TeKaMoLo).",
      whyAr: "الترتيب الطبيعي للظروف في وسط الجملة هو: الزمان ← السبب ← الكيفية ← المكان (TeKaMoLo)."
    },
    examplesAr: [
      "إنه يتسوق اليوم بسبب الجودة العالية بكل سرور في متجر الأغذية العضوية.",
      "لقد أوصى النادلُ الضيوفَ بطبق اليوم الطازج."
    ],
    refs: ["grammis", "duden", "goethe", "arabdict"]
  },

  g8b: {
    formula: "Mittel: indem / dadurch, dass (NS) | Fehlen: ohne … zu / ohne dass | Ersatz: anstatt … zu / anstatt dass",
    deepDe: "Modalangaben beantworten nach IDS Grammis die Frage 'Wie?' oder 'Auf welche Weise?'. Mittel und Wege werden verbal mit indem oder dadurch, dass (+ Verb-End) sowie nominal mit durch (+ Akk.) oder mithilfe (+ Gen.) ausgedrückt. Ein fehlender Begleitumstand steht mit ohne … zu (gleiches Subjekt) bzw. ohne dass (verschiedene Subjekte); eine ersetzte Alternative mit anstatt/statt … zu bzw. anstatt/statt dass.",
    deepEn: "Modal clauses answer 'How / by what means?' (IDS Grammis / Duden). Express method with indem or dadurch, dass (verb-final) or nominal durch (+ Acc.) / mithilfe (+ Gen.). Express 'without doing' via ohne … zu (same subject) or ohne dass (different subjects), and 'instead of doing' via anstatt … zu / anstatt dass.",
    deepAr: "تُجيب التراكيب الكيفية (Modalangaben) عن سؤال «كيف / بأي وسيلة؟»: يُعبّر عن الوسيلة بـ indem أو dadurch, dass (مع الفعل في النهاية) أو اسمياً بـ durch (+ Akkusativ) وmithilfe (+ Genitiv). وللتعبير عن «بدون أن» نستخدم ohne … zu (تطابق الفاعل) أو ohne dass (اختلاف الفاعل)، ولـ «بدلاً من أن» نستخدم anstatt … zu أو anstatt dass.",
    steps: [
      { de: "1. Mittel/Methode: Man spart Geld, indem man regional einkauft (Verb-End).", en: "Method: use indem / dadurch, dass with verb at the end.", ar: "الوسيلة/الطريقة: استخدم indem أو dadurch, dass مع الفعل في النهاية." },
      { de: "2. Subjekt-Check bei ohne/anstatt: Gleiches Subjekt → … zu + Inf.; verschieden → … dass.", en: "Subject check for ohne/anstatt: same subject → … zu + inf.; different → … dass.", ar: "فحص الفاعل مع ohne/anstatt: نفس الفاعل ← zu + المصدر، فاعل مختلف ← dass." },
      { de: "3. Nominalisieren: durch bewusste Ernährung (+ Akk.) / statt industrieller Produkte (+ Gen.).", en: "Nominalize with durch (+ Acc.), mithilfe (+ Gen.), ohne (+ Acc.), statt (+ Gen.).", ar: "للأسلوب الاسمي: durch (+ Akk.) وmithilfe (+ Gen.) وstatt (+ Gen.)." }
    ],
    wrongRight: {
      wrong: "Er verließ das Restaurant, ohne die Rechnung bezahlen.",
      right: "Er verließ das Restaurant, ohne die Rechnung zu bezahlen.",
      whyDe: "Die Infinitivkonstruktion verlangt zwingend 'zu' direkt vor dem Infinitiv (ohne … zu bezahlen).",
      whyEn: "The modal infinitive construction strictly requires 'zu' before the infinitive (ohne … zu bezahlen).",
      whyAr: "يتطلب التركيب المصدري وجود أداة zu مباشرة قبل المصدر (ohne … zu bezahlen)."
    },
    examplesAr: [
      "يمكن للمرء أن يتغذى بصحة أفضل من خلال الطهي بمكونات طازجة يومياً.",
      "بدلاً من شراء الوجبات السريعة، نُفضّل تحضير سلطة طازجة بأنفسنا."
    ],
    refs: ["grammis", "duden", "dw", "almaany"]
  },

  g8c: {
    formula: "Dativverben: schaden, nützen, widersprechen, folgen, gelingen, begegnen | Genitivverben: bedürfen, sich erfreuen",
    deepDe: "Die Verbvalenz (IDS Grammis / DWDS) bestimmt, welche direkten Kasus-Ergänzungen ein Verb verlangt. Während die meisten deutschen Verben den Akkusativ regieren, fordern zentrale B2-Verben zwingend den Dativ (z. B. schaden, nützen, widersprechen, folgen, gelingen, begegnen, ähneln, vertrauen) — und im formellen Stil einzelne Verben den Genitiv (bedürfen = brauchen, sich erfreuen).",
    deepEn: "Verb valency (IDS Grammis / DWDS / LEO) fixes the exact direct case each verb governs. While most verbs take Accusative, high-frequency B2 verbs strictly require Dative (schaden, nützen, widersprechen, folgen, gelingen, begegnen, ähneln, vertrauen), and formal verbs like bedürfen ('to require') govern the Genitive.",
    deepAr: "تُحدد تكافؤية الفعل (Verbvalenz) في معاجم IDS Grammis وDWDS الحالة الإعرابية المباشرة التي يتطلبها الفعل: فبينما تأخذ معظم الأفعال حالة النصب (Akkusativ)، تتطلب أفعال B2 أساسية حالة الجر (Dativ) حصراً مثل schaden (يضر) وnützen (يفيد) وwidersprechen (يعارض) وfolgen (يتبع) وgelingen (ينجح لـ)، كما تأخذ أفعال رسمية مثل bedürfen حالة المضاف إليه (Genitiv).",
    steps: [
      { de: "1. Dativ-Kernliste einprägen: schaden, nützen, widersprechen, folgen, begegnen, gelingen.", en: "Memorize core Dative verbs: schaden, nützen, widersprechen, folgen, begegnen, gelingen.", ar: "احفظ قائمة أفعال Dativ الأساسية: schaden، nützen، widersprechen، folgen، begegnen، gelingen." },
      { de: "2. Doppelobjekte (Dat. Person + Akk. Sache): jemandem (Dat.) etwas (Akk.) empfehlen/erklären.", en: "Ditransitive pattern: Dative person + Accusative thing (empfehlen, anbieten, erklären).", ar: "الأفعال ذات المفعولين: شخص في Dativ + شيء في Akkusativ." },
      { de: "3. Formeller Genitiv: Das Projekt bedarf einer genauen Prüfung (Gen.).", en: "Formal Genitive verb: bedürfen + Genitive (einer genauen Prüfung).", ar: "فعل رسمي مع Genitiv: bedürfen (يحتاج إلى) + المضاف إليه." }
    ],
    wrongRight: {
      wrong: "Zu viel Zucker schadet den Körper und widerspricht eine gesunde Ernährung.",
      right: "Zu viel Zucker schadet dem Körper und widerspricht einer gesunden Ernährung.",
      whyDe: "Sowohl 'schaden' als auch 'widersprechen' regieren laut Duden/DWDS ausschließlich den Dativ.",
      whyEn: "Per Duden/DWDS, both 'schaden' and 'widersprechen' strictly govern the Dative case.",
      whyAr: "وفقاً لـ Duden وDWDS يأخذ كل من الفعلين schaden وwidersprechen حالة المجرور (Dativ) حصراً."
    },
    examplesAr: [
      "الإفراط في تناول السكر يضر بالصحة على المدى الطويل."
    ],
    refs: ["grammis", "dwds", "duden", "leo"]
  },

  g9a: {
    formula: "Instrumental: durch (+ Akk.), mittels/mithilfe (+ Gen.) | Kausal: aufgrund/angesichts (+ Gen.), dank (+ Dat./Gen.) | Konsekutiv: infolge (+ Gen.)",
    deepDe: "In der deutschen Wirtschaftssprache dominieren laut IDS Grammis und Duden präpositionale Angaben im Nominalstil, weil sie komplexe Zusammenhänge kompakt in einem Hauptsatz bündeln. Unterscheide sauber: Instrumental (durch + Akk., mittels/mithilfe + Gen.), Kausal (aufgrund/wegen/angesichts + Gen.; dank + Dat. oder Gen. für positive Gründe) und Konsekutiv (infolge + Gen.).",
    deepEn: "Business and economic German (IDS Grammis / Duden / Linguee) favors compact prepositional phrases over long subordinate clauses. Keep cases distinct: Instrumental (durch + Acc.; mittels/mithilfe + Gen.), Causal (aufgrund/angesichts + Gen.; dank + Dat./Gen. for positive causes), and Consecutive (infolge + Gen.).",
    deepAr: "تسود حروف الجر الاسمية في لغة الاقتصاد والأعمال الألمانية لأنها تختصر العلاقات السببية والوسائل والنتائج في جملة رئيسية واحدة موجزة: للوسيلة durch (+ Akk.) وmithilfe/mittels (+ Gen.)، وللسبب aufgrund/angesichts (+ Gen.) وdank (+ Dat./Gen. للأسباب الإيجابية)، وللنتيجة infolge (+ Gen.).",
    steps: [
      { de: "1. Positiver vs. neutraler Grund: dank (+ Dat./Gen.) für Positives; aufgrund/infolge (+ Gen.) neutral.", en: "Use dank (+ Dat./Gen.) for positive causes; aufgrund/infolge (+ Gen.) for neutral/negative ones.", ar: "استخدم dank للأسباب الإيجابية، وaufgrund/infolge للأسباب المحايدة أو السلبية." },
      { de: "2. Kasus exakt prüfen: durch → Akk.; mithilfe / aufgrund / angesichts / infolge → Genitiv.", en: "Verify exact case: durch → Acc.; mithilfe/aufgrund/angesichts/infolge → Genitive.", ar: "تحقق من الحالة الإعرابية بدقة: durch مع Akkusativ، والباقي مع Genitiv." },
      { de: "3. Vorfeld-Position nutzen: Aufgrund der hohen Nachfrage stieg der Umsatz.", en: "Place the prepositional phrase in Position 1 for formal business impact.", ar: "ضع العبارة الاسمية في الموقع الأول لإعطاء الجملة طابعاً مهنياً رسمياً." }
    ],
    wrongRight: {
      wrong: "Aufgrund dem starken Wachstum und durch modernen Software stieg der Gewinn.",
      right: "Aufgrund des starken Wachstums und durch moderne Software stieg der Gewinn.",
      whyDe: "aufgrund regiert den Genitiv (des starken Wachstums); durch regiert den Akkusativ (moderne Software).",
      whyEn: "aufgrund takes Genitive (des starken Wachstums), while durch takes Accusative (moderne Software).",
      whyAr: "يأخذ aufgrund حالة المضاف إليه (des starken Wachstums)، بينما يأخذ durch حالة النصب (moderne Software)."
    },
    examplesAr: [
      "بفضل التمويل السريع والمرن، تمكنت الشركة الناشئة من توسيع أعمالها فوراً.",
      "نتيجةً لارتفاع أسعار الطاقة، تكيفت العديد من الشركات سريعاً."
    ],
    refs: ["grammis", "duden", "linguee", "ponsAr"]
  },

  g9b: {
    formula: "Mittelfeld (unbetont, nie Pos. 1): mal (höflich) · doch (Erinnerung) · ja (Konsens/Staunen) · eben/halt (Fakt) · eigentlich (Neugier)",
    deepDe: "Redepartikeln (Modalpartikeln / Abtönungspartikeln) sind nach IDS Grammis und DWDS unveränderliche, unbetonte Wörter im Mittelfeld gesprochener Sätze. Sie verändern nicht die Grundaussage, steuern aber Haltung, Höflichkeit und Emotion: mal mildert Bitten ab, doch appelliert an bekanntes Wissen, ja signalisiert Einverständnis oder Überraschung, eben/halt drücken Unveränderlichkeit aus, eigentlich leitet höfliche Fragen oder Themenwechsel ein.",
    deepEn: "Discourse/modal particles (Redepartikeln, IDS Grammis / DWDS) are unstressed Mittelfeld words that convey speaker attitude, warmth, and pragmatics in spoken German: mal softens requests, doch appeals to shared knowledge, ja marks consensus or surprise, eben/halt signal acceptance of a fact, and eigentlich softens questions or topic shifts.",
    deepAr: "أدوات الخطاب والتلوين الدلالي (Redepartikeln) كلمات غير متصرفة وغير منبورة تقع في وسط الجملة المحكية (Mittelfeld)؛ لا تغيّر المعنى الأساسي لكنها تضبط النبرة واللباقة: mal تُلطّف الطلبات، وdoch تُذكّر بمعرفة مشتركة، وja تُظهر التوافق أو الدهشة، وeben/halt تدل على تقبل أمر واقع، وeigentlich تُلطّف الأسئلة أو تنقل الموضوع.",
    steps: [
      { de: "1. Position beachten: Immer im Mittelfeld (nach Pronomen, vor der Negation 'nicht') — nie auf Pos. 1!", en: "Position rule: always unstressed in the Mittelfeld (after pronouns, before 'nicht') — never Position 1.", ar: "قاعدة الموضع: دائماً غير منبورة في وسط الجملة (بعد الضمائر وقبل nicht) ولا تأتي في الموقع الأول أبداً." },
      { de: "2. Satzart prüfen: mal passt zu Bitten/Fragen; ja zu Aussagen; denn/eigentlich zu Fragen.", en: "Match sentence type: mal for requests/questions; ja for statements; denn/eigentlich for questions.", ar: "طابق نوع الجملة: mal للطلبات، وja للجمل الخبرية، وeigentlich/denn للأسئلة." },
      { de: "3. Stil-Trennung: Häufig in Smalltalk & B2-Sprechen, aber meiden in formellen Geschäftsbriefen.", en: "Keep register clear: natural in spoken German/Smalltalk, avoid in formal business reports.", ar: "فصل الأسلوب: طبيعية جداً في المحادثة وB2-Sprechen، وتُتجنب في التقارير الرسمية." }
    ],
    wrongRight: {
      wrong: "Eigentlich können wir das mal nicht verschieben?",
      right: "Können wir das eigentlich nicht mal verschieben?",
      whyDe: "Als Redepartikel steht 'eigentlich' unbetont im Mittelfeld (und bei Kombinationen steht 'eigentlich' vor 'nicht' und 'mal').",
      whyEn: "As a modal particle, 'eigentlich' belongs unstressed in the Mittelfeld rather than Position 1.",
      whyAr: "كأداة خطاب، تقع eigentlich غير منبورة في وسط الجملة وليس في الموقع الأول."
    },
    examplesAr: [
      "هل يمكنك من فضلك أن تتصل بي مجدداً بعد الظهر؟",
      "ما كان هذا ليخطر على البال حقاً — إنه حل ممتاز!"
    ],
    refs: ["grammis", "dwds", "duden", "arabdict"]
  },

  g9c: {
    formula: "Verbalstil (Nebensatz): weil die Kosten stiegen → Nominalstil (Präp. + Nomen): aufgrund der steigenden Kosten",
    deepDe: "Die Transformation zwischen Verbalstil (Nebensätze) und Nominalstil (Präpositionalgruppen) gehört nach Goethe-Institut und IDS Grammis zu den wichtigsten B2-Prüfungsfähigkeiten. Typische Nominalisierungsmittel sind Suffixe wie -ung (die Senkung), -heit/-keit (die Sicherheit), substantivierte Infinitive (das Sparen) sowie das Genitivattribut (die Steigerung des Umsatzes).",
    deepEn: "Converting between Verbalstil (clauses) and Nominalstil (prepositional noun phrases) is a core Goethe B2 exam skill (IDS Grammis / Duden). Nominalize verbs via -ung (Steigerung), capitalized infinitives (das Sparen), or adjectives via -heit/-keit, attaching the former subject/object as a Genitive attribute.",
    deepAr: "يُعد التحويل بين الأسلوب الفعلي (الجمل الفرعية) والأسلوب الاسمي (العبارات الاسمية بحروف الجر) من أهم مهارات امتحان Goethe B2. يتم تحويل الأفعال إلى أسماء عبر اللاحقة -ung (دائماً مؤنثة die) أو بتحويل المصدر إلى اسم محايد (das + المصدر)، وتحويل الصفات عبر -heit/-keit، مع ربط الفاعل أو المفعول كمضاف إليه (Genitiv).",
    steps: [
      { de: "1. Konnektor → Präposition: weil → wegen/aufgrund; obwohl → trotz; damit → zu/zwecks; wenn → bei.", en: "Map connector → preposition: weil → wegen/aufgrund; obwohl → trotz; damit → zu; wenn → bei.", ar: "حوّل الرابط إلى حرف جر: weil ← aufgrund، obwohl ← trotz، damit ← zu، wenn ← bei." },
      { de: "2. Verb/Adjektiv → Nomen: steigern → die Steigerung; prüfen → die Prüfung; flexibel → die Flexibilität.", en: "Nominalize verb/adjective: -ung/-heit/-keit/-tät (all feminine 'die') or 'das + Infinitiv'.", ar: "حوّل الفعل أو الصفة إلى اسم: -ung/-heit/-keit/-tät (كلها مؤنثة die) أو das + المصدر." },
      { de: "3. Objekt/Subjekt wird Genitivattribut: … zur Steigerung des Umsatzes.", en: "Attach the original object/subject as a Genitive attribute (des Umsatzes).", ar: "اربط المفعول أو الفاعل الأصلي كمضاف إليه (zur Steigerung des Umsatzes)." }
    ],
    wrongRight: {
      wrong: "Aufgrund der steigenden den Kosten mussten wir sparen.",
      right: "Aufgrund der steigenden Kosten mussten wir sparen.",
      whyDe: "Nach der Präposition 'aufgrund' steht der Genitiv Plural 'der steigenden Kosten' ohne doppelten Artikel.",
      whyEn: "After 'aufgrund', use the Genitive plural noun phrase 'der steigenden Kosten' directly.",
      whyAr: "بعد aufgrund يأتي المضاف إليه الجمع مباشرةً (der steigenden Kosten) دون تكرار الأداة."
    },
    examplesAr: [
      "بسبب الارتفاع المستمر في التكاليف، اضطررنا إلى تعديل الميزانية."
    ],
    refs: ["grammis", "goethe", "duden", "linguee"]
  },

  g10a: {
    formula: "Wunsch: Wenn ich doch … hätte! / Hätte ich doch …! | Vergleich: als ob + Verb-End / als + Verb-2",
    deepDe: "Konjunktiv II für irreale Sachverhalte umfasst nach IDS Grammis drei Strukturen: (1) irreale Wunschsätze (immer mit Partikel doch/bloß/nur, entweder mit 'Wenn …' oder uneingeleitet mit Verb auf Pos. 1), (2) irreale Bedingungssätze (Gegenwart: wäre/hätte/würde; Vergangenheit: wäre/hätte + Partizip II), und (3) irreale Vergleiche mit als ob (+ Verb-End) oder verkürzt mit als (+ Verb unmittelbar auf Pos. 2).",
    deepEn: "Unreal Konjunktiv II covers three B2 patterns (IDS Grammis / Duden): (1) unreal wishes (always add doch/bloß/nur, with wenn or verb-first), (2) unreal conditionals (present: wäre/hätte/würde; past: wäre/hätte + Partizip II), and (3) unreal comparisons using als ob (+ verb-final) or bare als (+ verb immediately after als).",
    deepAr: "يشمل Konjunktiv II للوقائع الافتراضية غير الحقيقية ثلاثة أنماط في مستوى B2: (1) جمل التمني غير الواقعية (وتتطلب دائماً doch أو bloß أو nur، مع wenn أو بتقديم الفعل أولاً)، (2) الجمل الشرطية الافتراضية في الحاضر والماضي، (3) المقارنات غير الواقعية بـ als ob (الفعل في النهاية) أو als وحدها (الفعل بعدها مباشرة).",
    steps: [
      { de: "1. Irrealer Wunsch: Hätte ich doch mehr Zeit! (Geg.) / Hätte ich bloß früher gelernt! (Verg.)", en: "Unreal wish: always include doch / bloß / nur + exclamation mark.", ar: "التمني غير الواقعي: أضف دائماً doch أو bloß أو nur مع علامة تعجب." },
      { de: "2. Irrealer Vergleich mit 'als ob': Er tut so, als ob er alles wüsste (Verb am Ende).", en: "Unreal comparison with 'als ob': verb goes to the end.", ar: "المقارنة مع als ob: يذهب الفعل المصرف إلى نهاية الجملة." },
      { de: "3. Verkürzt mit 'als': Er tut so, als wüsste er alles (Verb sofort nach 'als').", en: "Short form with bare 'als': verb stands immediately after 'als'.", ar: "الصيغة المختصرة مع als وحدها: يأتي الفعل المصرف مباشرةً بعد als." }
    ],
    wrongRight: {
      wrong: "Sie tat so, als sie das Problem gar nicht bemerkt hätte.",
      right: "Sie tat so, als ob sie das Problem gar nicht bemerkt hätte. (oder: …, als hätte sie …)",
      whyDe: "Ohne 'ob' verlangt 'als' sofort das finite Verb (als hätte sie …); mit 'als ob' steht das Verb am Ende.",
      whyEn: "Bare 'als' requires immediate verb inversion (als hätte sie …); verb-final order requires 'als ob'.",
      whyAr: "بدون ob يجب أن يلي الفعلُ كلمةَ als مباشرة (als hätte sie…)؛ أما وضع الفعل في النهاية فيتطلب als ob."
    },
    examplesAr: [
      "يا ليتني خصّصتُ في السابق وقتاً أطول لتعلم اللغات الأجنبية!",
      "إنه يتصرف وكأنه يعرف جميع التفاصيل بالفعل."
    ],
    refs: ["grammis", "duden", "goethe", "almaany"]
  },

  g10b: {
    formula: "Adjektiv + Präposition + Kasus: stolz auf (+ Akk.) · zufrieden mit (+ Dat.) · abhängig von (+ Dat.) · bekannt für (+ Akk.) · bewusst (+ Gen.)",
    deepDe: "Zahlreiche B2-Adjektive besitzen nach DWDS und Duden Online eine feste Rektion (Präposition + Kasus oder direkter Kasus). Wichtig für die Satzbildung: Bei präpositionalen Adjektiven stehen Pronominaladverbien für Sachen (stolz darauf, zufrieden damit, interessiert daran) und Präposition + Pronomen für Personen (stolz auf ihn). Einige gehobene Adjektive regieren den Genitiv (sich einer Sache bewusst sein) oder Dativ (jdm. dankbar/bekannt/ähnlich sein).",
    deepEn: "Many B2 adjectives govern fixed prepositions or direct cases (Duden / DWDS / LEO): stolz auf (+ Acc.), zufrieden mit (+ Dat.), abhängig von (+ Dat.), interessiert an (+ Dat.), bekannt für (+ Acc.), and direct Genitive (sich einer Sache bewusst sein). For things/clauses, combine with da-compounds (stolz darauf, zufrieden damit).",
    deepAr: "ترتبط صفات ألمانية عديدة بحروف جر وحالات إعرابية ثابتة في معاجم Duden وDWDS: مثل stolz auf (+ Akk.)، وzufrieden mit (+ Dat.)، وabhängig von (+ Dat.)، وinteressiert an (+ Dat.)، وbekannt für (+ Akk.)، وbewusst (+ Gen.). وعند الإشارة إلى أشياء أو جمل نستخدم da- (مثل stolz darauf, zufrieden damit).",
    steps: [
      { de: "1. Adjektiv + Präp. + Kasus als Einheit lernen (stolz auf + Akk., zufrieden mit + Dat.).", en: "Learn adjective + preposition + case as one fixed lexical chunk.", ar: "احفظ الصفة مع حرف الجر والحالة الإعرابية كوحدة واحدة." },
      { de: "2. Für Sachen/Nebensätze da-Adverb nutzen: Ich bin stolz darauf, dass …", en: "Use da-compounds before dass-clauses or things (stolz darauf, zufrieden damit).", ar: "استخدم صيغة da- قبل جملة dass أو عند الإشارة للأشياء (stolz darauf)." },
      { de: "3. Direkter Kasus: jdm. (Dat.) dankbar/treu sein; sich einer Gefahr (Gen.) bewusst sein.", en: "Check direct-case adjectives: Dat. (dankbar, ähnlich) vs. Gen. (bewusst, sicher).", ar: "انتبه للصفات ذات الحالة المباشرة: Dativ مع dankbar وähnlich، وGenitiv مع bewusst." }
    ],
    wrongRight: {
      wrong: "Wir sind sehr stolz über unseren Erfolg und abhängig auf Ihre Hilfe.",
      right: "Wir sind sehr stolz auf unseren Erfolg und abhängig von Ihrer Hilfe.",
      whyDe: "Laut Duden/DWDS lauten die festen Verbindungen 'stolz auf (+ Akk.)' und 'abhängig von (+ Dat.)'.",
      whyEn: "Per Duden/DWDS, the fixed pairings are 'stolz auf (+ Acc.)' and 'abhängig von (+ Dat.)'.",
      whyAr: "وفقاً لـ Duden وDWDS الصيغ الثابتة هي stolz auf (+ Akk.) وabhängig von (+ Dat.)."
    },
    examplesAr: [
      "إنه فخور جداً بالنجاح الكبير الذي حققه فريقه.",
      "بمجرد أن تنتهي الأمطار الغزيرة، سننطلق مباشرةً في جولتنا."
    ],
    refs: ["duden", "dwds", "leo", "ponsAr"]
  },

  g10c: {
    formula: "Gleichzeitigkeit: während, solange | Vorzeitigkeit: nachdem, sobald | Nachzeitigkeit: bevor, ehe, bis | Beginn→Jetzt: seitdem",
    deepDe: "Temporale Subjunktionen präzisieren nach IDS Grammis das genaue Zeitverhältnis zwischen Haupt- und Nebensatz (immer Verb-Endstellung): Gleichzeitigkeit über eine Dauer (während, solange), unmittelbare Vorzeitigkeit (sobald = sofort danach; nachdem = mit Zeitenfolge), Nachzeitigkeit (bevor, gehoben ehe; Endpunkt bis) und Beginn in der Vergangenheit bis zur Gegenwart (seit/seitdem).",
    deepEn: "Temporal subordinating conjunctions (IDS Grammis / Duden) encode exact time relations with verb-final order: simultaneity (während, solange), anteriority (nachdem with tense shift; sobald = as soon as), posteriority (bevor, formal ehe, endpoint bis), and ongoing duration from a past start (seit/seitdem).",
    deepAr: "تُحدد أدوات الجمل الزمنية الفرعية العلاقة الزمنية الدقيقة (مع الفعل دائماً في النهاية): التزامن (während بينما، solange طالما)، والأسبقية (nachdem بعد أن، sobald حالما)، واللاحقية (bevor/ehe قبل أن، bis حتى)، والبداية من الماضي حتى الحاضر (seitdem منذ أن).",
    steps: [
      { de: "1. Gleichzeitig (während / solange): Solange es regnet, bleiben wir drinnen.", en: "Simultaneous: während (while) / solange (as long as).", ar: "التزامن: während (بينما) وsolange (طالما)." },
      { de: "2. Sofort danach (sobald) vs. vorher (bevor/ehe) vs. Endpunkt (bis).", en: "Sequence: sobald (as soon as), bevor/ehe (before), bis (until).", ar: "التسلسل: sobald (حالما)، bevor/ehe (قبل أن)، bis (حتى)." },
      { de: "3. Präposition vs. Subjunktion trennen: vor/nach + Nomen vs. bevor/nachdem + Nebensatz.", en: "Never mix prepositions (vor/nach + noun) with conjunctions (bevor/nachdem + clause).", ar: "افصل بدقة بين حرف الجر للاسم (vor/nach) وأداة الربط للجملة (bevor/nachdem)." }
    ],
    wrongRight: {
      wrong: "Nach wir den Vertrag unterschrieben hatten, feierten wir gemeinsam.",
      right: "Nachdem wir den Vertrag unterschrieben hatten, feierten wir gemeinsam.",
      whyDe: "'nach' ist nur eine Präposition (+ Dativ); einen Nebensatz leitet immer 'nachdem' ein.",
      whyEn: "'nach' is strictly a preposition (+ Dative); a subordinate clause requires 'nachdem'.",
      whyAr: "كلمة nach حرف جر للأسماء فقط، أما لربط جملة فرعية فيجب استخدام nachdem."
    },
    examplesAr: [
      "طالما أن الطقس لا يزال مستقراً، يمكننا متابعة مسيرتنا بأمان."
    ],
    refs: ["grammis", "duden", "dw", "arabdict"]
  },

  g11a: {
    formula: "Futur I: werden + Infinitiv (Zukunft / Gegenwartsvermutung) | Futur II: werden + Partizip II + haben/sein (vollendet / Vergangenheitsvermutung)",
    deepDe: "Futur I und Futur II erfüllen nach IDS Grammis und Duden sowohl eine zeitliche als auch eine modale (vermutende) Funktion. Futur I (werden + Infinitiv) drückt Prognosen, feste Absichten oder Gegenwartsvermutungen (oft mit 'wohl') aus. Futur II (werden + Partizip II + haben/sein) bezeichnet entweder eine zu einem künftigen Zeitpunkt abgeschlossene Handlung (Bis 2035 wird sich … verändert haben) oder eine Vermutung über die Vergangenheit (Er wird den Zug wohl verpasst haben).",
    deepEn: "Both Futur I and Futur II carry temporal and epistemic (assumption) meanings (IDS Grammis / Duden). Futur I (werden + infinitive) states forecasts, firm intentions, or present assumptions (often with 'wohl'). Futur II (werden + Partizip II + haben/sein) expresses a future completed action ('will have done') or a past assumption ('must have done').",
    deepAr: "يحمل كل من المستقبل الأول والثاني وظيفة زمنية ووظيفة احتمالية/تخمينية: يُعبّر Futur I (werden + المصدر) عن التوقعات والنوايا أو التخمين في الحاضر (غالباً مع wohl)، بينما يُعبّر Futur II (werden + Partizip II + haben/sein) عن حدث سيكون قد اكتمل بحلول وقت مستقبلي أو عن تخمين يتعلق بالماضي.",
    steps: [
      { de: "1. Futur I bilden: werden (Pos. 2) + Infinitiv (Satzende).", en: "Form Futur I: conjugated werden (Pos. 2) + infinitive (end).", ar: "صُغ Futur I بـ werden في الموقع الثاني + المصدر في نهاية الجملة." },
      { de: "2. Futur II bilden: werden (Pos. 2) + … + Partizip II + haben/sein (ganz am Ende).", en: "Form Futur II: werden (Pos. 2) + … + Partizip II + haben/sein (very end).", ar: "صُغ Futur II بـ werden في الموقع الثاني + … + اسم المفعول + haben/sein في النهاية." },
      { de: "3. Signalwort 'wohl' erkennen: markiert Vermutungen (Gegenwart = Futur I, Vergangenheit = Futur II).", en: "Spot 'wohl': signals an assumption (present → Futur I; past → Futur II).", ar: "تعرّف على كلمة wohl: تشير للتخمين (حاضر ← Futur I، ماضٍ ← Futur II)." }
    ],
    wrongRight: {
      wrong: "Bis 2035 werden viele Länder auf Solarenergie haben umgestellt.",
      right: "Bis 2035 werden viele Länder auf Solarenergie umgestellt haben.",
      whyDe: "In der rechten Satzklammer des Futur II steht das Hilfsverb (haben/sein) immer HINTER dem Partizip II.",
      whyEn: "In the right bracket of Futur II, the auxiliary (haben/sein) always stands AFTER Partizip II.",
      whyAr: "في نهاية جملة Futur II يأتي الفعل المساعد (haben/sein) دائماً بعد اسم المفعول (umgestellt haben)."
    },
    examplesAr: [
      "بحلول عام 2035 سيكون المناخ قد تغيّر بشكل ملحوظ في العديد من المناطق.",
      "لا بد أن الغابة قد تضررت بشدة بسبب الجفاف الطويل."
    ],
    refs: ["grammis", "duden", "goethe", "almaany"]
  },

  g11b: {
    formula: "Vorgangspassiv (Prozess): werden + Partizip II | Zustandspassiv (Ergebnis/Zustand): sein + Partizip II (Prät.: war + Part. II)",
    deepDe: "IDS Grammis unterscheidet klar zwischen Vorgangspassiv (werden + Partizip II: eine Handlung läuft ab) und Zustandspassiv (sein + Partizip II: das Ergebnis einer abgeschlossenen Handlung liegt als Zustand vor). Beispiel: Der Nationalpark wird geschützt (Maßnahme läuft) → Der Nationalpark ist geschützt (Ergebnis/Status). Im Präteritum lautet das Zustandspassiv war + Partizip II.",
    deepEn: "IDS Grammis clearly distinguishes action passive (Vorgangspassiv: werden + Partizip II, ongoing action) from state passive (Zustandspassiv: sein + Partizip II, resulting state after an action). In the past tense, Zustandspassiv uses war + Partizip II (never wurde).",
    deepAr: "يُفرّق IDS Grammis بوضوح بين المبني للمجهول للحدث (Vorgangspassiv: werden + Partizip II لوصف فعل جارٍ) والمبني للمجهول للحالة (Zustandspassiv: sein + Partizip II لوصف الحالة أو النتيجة المستقرة بعد اكتمال الفعل). وفي الماضي البسيط يُستخدم war + Partizip II.",
    steps: [
      { de: "1. Frage 'Was passiert gerade?' → Vorgangspassiv (Die Tür wird geöffnet).", en: "Ask 'What is happening right now?' → Vorgangspassiv (werden + Part. II).", ar: "للسؤال «ماذا يحدث الآن؟» ← Vorgangspassiv باستخدام werden." },
      { de: "2. Frage 'Wie ist der Zustand danach?' → Zustandspassiv (Die Tür ist geöffnet).", en: "Ask 'What is the resulting state?' → Zustandspassiv (sein + Part. II).", ar: "للسؤال «ما الحالة الناتجة؟» ← Zustandspassiv باستخدام sein." },
      { de: "3. Vergangenheit trennen: wurde geöffnet (Vorgang) vs. war geöffnet (Zustand).", en: "Distinguish past forms: wurde geöffnet (action) vs. war geöffnet (state).", ar: "فرّق في الماضي: wurde geöffnet (حدث) مقابل war geöffnet (حالة)." }
    ],
    wrongRight: {
      wrong: "Als wir ankamen, wurde das Tor zum Nationalpark schon seit Stunden geschlossen.",
      right: "Als wir ankamen, war das Tor zum Nationalpark schon seit Stunden geschlossen.",
      whyDe: "'schon seit Stunden' beschreibt einen bestehenden Zustand → Zustandspassiv im Präteritum (war geschlossen).",
      whyEn: "'schon seit Stunden' describes an existing state → past Zustandspassiv (war geschlossen).",
      whyAr: "عبارة schon seit Stunden تصف حالة قائمة بالفعل، لذا يجب استخدام war geschlossen وليس wurde."
    },
    examplesAr: [
      "المتنزه الوطني محميٌّ بشكل صارم بموجب القانون منذ سنوات.",
      "لقد تنامى الاهتمام بالطاقات المتجددة بصورة هائلة في السنوات الأخيرة."
    ],
    refs: ["grammis", "duden", "dw", "ponsAr"]
  },

  g11c: {
    formula: "Nomen + Präp. + Kasus: Interesse an (+ Dat.) · Schutz vor (+ Dat.) · Beitrag zu (+ Dat.) · Verantwortung für (+ Akk.) · Nachfrage nach (+ Dat.)",
    deepDe: "Nomen mit präpositionalen Ergänzungen (Nomen-Rektion, Duden / DWDS) verlangen feste Präpositionen und Kasus — und weichen manchmal vom verwandten Verb ab! Klassisches B2-Prüfungsbeispiel: sich interessieren FÜR (+ Akk.), aber das Interesse AN (+ Dat.); zweifeln an (+ Dat.) → der Zweifel an (+ Dat.); beitragen zu (+ Dat.) → der Beitrag zu (+ Dat.).",
    deepEn: "Nouns with prepositional complements (Duden / DWDS / LEO) take fixed prepositions and cases — sometimes differing from their base verb! Classic B2 trap: sich interessieren FÜR (+ Acc.), but das Interesse AN (+ Dat.). Other B2 essentials: der Schutz vor (+ Dat.), der Beitrag zu (+ Dat.), die Verantwortung für (+ Acc.), die Nachfrage nach (+ Dat.).",
    deepAr: "تأخذ أسماء B2 مكمّلات بحروف جر وحالات إعرابية ثابتة في معاجم Duden وDWDS، وقد تختلف أحياناً عن حرف جر الفعل المشتق منه! أشهر فخ في امتحانات B2: الفعل sich interessieren FÜR (+ Akk.)، لكن الاسم das Interesse AN (+ Dat.). ومن الأساسيات أيضاً: Schutz vor (+ Dat.) وBeitrag zu (+ Dat.) وVerantwortung für (+ Akk.).",
    steps: [
      { de: "1. Verb vs. Nomen vergleichen: sich interessieren für (+ Akk.) ≠ das Interesse an (+ Dat.).", en: "Watch verb-vs-noun shifts: sich interessieren für (+ Acc.) vs. das Interesse an (+ Dat.).", ar: "انتبه للفارق بين الفعل والاسم: sich interessieren für (+ Akk.) مقابل das Interesse an (+ Dat.)." },
      { de: "2. Dativ-Gruppe merken: Interesse an, Schutz/Angst vor, Beitrag zu, Nachfrage nach, Zweifel an.", en: "Group Dative nouns: Interesse an, Schutz/Angst vor, Beitrag zu, Nachfrage nach, Zweifel an.", ar: "احفظ مجموعة Dativ: Interesse an وSchutz/Angst vor وBeitrag zu وNachfrage nach." },
      { de: "3. Akkusativ-Gruppe merken: Verantwortung für, Kampf gegen, Einfluss auf, Entscheidung über.", en: "Group Accusative nouns: Verantwortung für, Kampf gegen, Einfluss auf, Entscheidung über.", ar: "احفظ مجموعة Akkusativ: Verantwortung für وKampf gegen وEinfluss auf." }
    ],
    wrongRight: {
      wrong: "Das Interesse für den Klimaschutz und die Nachfrage über Solarstrom steigen.",
      right: "Das Interesse am Klimaschutz und die Nachfrage nach Solarstrom steigen.",
      whyDe: "Nach Duden/DWDS heißt es 'das Interesse an (+ Dat.)' und 'die Nachfrage nach (+ Dat.)'.",
      whyEn: "Per Duden/DWDS, the correct pairings are 'das Interesse an (+ Dat.)' and 'die Nachfrage nach (+ Dat.)'.",
      whyAr: "وفقاً لـ Duden وDWDS الصواب هو das Interesse an (+ Dat.) وdie Nachfrage nach (+ Dat.)."
    },
    examplesAr: [
      "تعد حماية الأنواع المهددة بالانقراض مسؤوليةً عالميةً مشتركة."
    ],
    refs: ["duden", "dwds", "leo", "arabdict"]
  },

  g12a: {
    formula: "Konjunktiv I: Präsensstamm + -e (er sage, sie habe, es sei, man könne) | Ersatzregel bei Indikativ-Gleichheit → Konjunktiv II",
    deepDe: "Der Konjunktiv I markiert nach IDS Grammis und Duden in Nachrichten, Reportagen und wissenschaftlichen Texten die neutrale indirekte Rede (Distanzierung des Berichterstatters). Bildung: Präsensstamm + -e (ohne Umlaut; Ausnahme sein: ich/er/sie/es sei). Ist die Konjunktiv-I-Form mit dem Indikativ identisch (z. B. 1. Sg. ich sage oder 3. Pl. sie sagen), weicht man nach der strengen Ersatzregel auf Konjunktiv II (sie sagten / würden sagen) aus.",
    deepEn: "In German journalism and formal reporting (IDS Grammis / Duden / Deutsche Welle), Konjunktiv I marks neutral indirect speech: present stem + -e (er sage, sie habe, man könne; irregular sein → er sei). Whenever Konjunktiv I matches the Indicative (e.g., 3rd pl. sie sagen), replace it with Konjunktiv II (sie sagten / würden sagen).",
    deepAr: "يُستخدم Konjunktiv I في الأخبار والتقارير الصحفية والعلمية لنقل الكلام غير المباشر بحيادية تامة. يُصاغ من جذر المضارع + e- (مثل er sage, sie habe، وشذوذ فعل sein ← er sei بلا e-). وإذا تطابقت صيغة Konjunktiv I مع المضارع العادي (مثل الجمع sie sagen)، ننتقل وفق قاعدة الاستبدال إلى Konjunktiv II (sie sagten أو würden sagen).",
    steps: [
      { de: "1. 3. Person Singular direkt bilden: Präsensstamm + -e (er gehe, sie habe, es sei, er könne).", en: "Form 3rd sg. directly: present stem + -e (er gehe, sie habe, es sei, er könne).", ar: "صُغ المفرد الغائب مباشرةً: جذر المضارع + e- (وsein ← sei)." },
      { de: "2. Ersatzregel prüfen: Ist K I = Indikativ (z. B. sie sagen)? → Konjunktiv II (sie sagten / würden sagen).", en: "Apply substitution rule: if K I = Indicative (e.g., sie sagen) → switch to Konjunktiv II.", ar: "طبّق قاعدة الاستبدال: إذا تطابق K I مع المضارع العادي ← استخدم Konjunktiv II." },
      { de: "3. Vergangenheit in indirekter Rede: habe/sei + Partizip II (Er sagte, er habe den Bericht gelesen).", en: "Past indirect speech: always use Perfekt-style K I (habe/sei + Partizip II).", ar: "للماضي في الخطاب غير المباشر: استخدم دائماً habe/sei + Partizip II." }
    ],
    wrongRight: {
      wrong: "Die Experten sagten, sie sehen neue Chancen, und die Lage seie stabil.",
      right: "Die Experten sagten, sie sähen (oder: würden sehen) neue Chancen, und die Lage sei stabil.",
      whyDe: "'sie sehen' ist identisch mit dem Indikativ → Konjunktiv II (sähen/würden sehen); 'sein' lautet im K I 'sei' (nie *seie).",
      whyEn: "'sie sehen' equals Indicative → switch to Konjunktiv II; 'sein' in 3rd sg. K I is 'sei' (never *seie).",
      whyAr: "صيغة sie sehen تطابق المضارع العادي فتُستبدل بـ Konjunktiv II، وصيغة sein هي sei دائماً (وليس *seie)."
    },
    examplesAr: [
      "صرّحت الوزيرة بأن مشروع القانون الجديد ذو أهمية حاسمة للمستقبل.",
      "أكّد الخبراء أنهم قد بحثوا في الآثار طويلة المدى بالتفصيل."
    ],
    refs: ["grammis", "duden", "dw", "almaany"]
  },

  g12b: {
    formula: "Funktionsverbgefüge (NVV): [Präp. +] Nomen + Funktionsverb (z. B. eine Entscheidung treffen · Kritik üben an + Dat. · zur Verfügung stehen)",
    deepDe: "Nomen-Verb-Verbindungen (Funktionsverbgefüge) bestehen nach IDS Grammis und DWDS aus einem bedeutungstragenden Nomen (oft mit Präposition) und einem semantisch verblassten Funktionsverb (treffen, stellen, nehmen, üben, stehen, kommen). Sie prägen gehobene Presse-, Verwaltungs- und B2-Prüfungstexte und drücken oft genauere Aktionsarten aus (in Gang setzen = beginnen, in Gang sein = laufen, zum Abschluss bringen = beenden).",
    deepEn: "Funktionsverbgefüge (noun-verb collocations, IDS Grammis / DWDS / Linguee) pair a meaning-carrying noun (often with a preposition) with a semantically light verb (treffen, stellen, nehmen, üben, stehen). They characterize formal journalism and B2 exams and often distinguish action phases (in Gang setzen vs. in Gang sein).",
    deepAr: "تتكون التراكيب الاسمية-الفعلية الثابتة (Nomen-Verb-Verbindungen / Funktionsverbgefüge) من اسم يحمل المعنى الأساسي (غالباً مع حرف جر) وفعل وظيفي خفيف المعنى (مثل treffen وstellen وnehmen وüben وstehen). وتُعد سمة بارزة للصحافة والنصوص الرسمية وامتحانات B2.",
    steps: [
      { de: "1. Exaktes Funktionsverb lernen: Entscheidung treffen, Antrag stellen, Kritik üben, Einfluss nehmen.", en: "Memorize the exact light verb: Entscheidung treffen, Antrag stellen, Kritik üben.", ar: "احفظ الفعل الوظيفي الدقيق لكل اسم: Entscheidung treffen، وAntrag stellen، وKritik üben." },
      { de: "2. Feste Präposition & Kasus mitlernen: Kritik üben an (+ Dat.), Einfluss nehmen auf (+ Akk.).", en: "Include required preposition + case: Kritik üben an (+ Dat.), Einfluss nehmen auf (+ Acc.).", ar: "احفظ حرف الجر والحالة مع التركيب: Kritik üben an (+ Dat.) وEinfluss nehmen auf (+ Akk.)." },
      { de: "3. Aktiv- vs. Passiv-Partner erkennen: zur Verfügung stellen (aktiv) vs. zur Verfügung stehen (passivisch).", en: "Notice active vs. passive-like pairs: zur Verfügung stellen vs. zur Verfügung stehen.", ar: "ميّز بين الصيغة الفاعلة والمبنية للمجهول دلالياً: zur Verfügung stellen مقابل zur Verfügung stehen." }
    ],
    wrongRight: {
      wrong: "Die Journalisten machten scharfe Kritik über die Entscheidung.",
      right: "Die Journalisten übten scharfe Kritik an der Entscheidung.",
      whyDe: "Die feste Nomen-Verb-Verbindung im Duden/DWDS lautet 'Kritik üben an (+ Dat.)', nicht *Kritik machen über.",
      whyEn: "Per Duden/DWDS, the fixed collocation is 'Kritik üben an (+ Dat.)', never *Kritik machen über.",
      whyAr: "التركيب الثابت في Duden وDWDS هو Kritik üben an (+ Dat.) وليس *Kritik machen über."
    },
    examplesAr: [
      "وجّه العديد من الصحفيين انتقادات حادة لخطة التقشف المعلنة.",
      "يتعين علينا اتخاذ قرار واضح اليوم بشأن مواصلة التمويل."
    ],
    refs: ["grammis", "dwds", "duden", "linguee"]
  },

  g12c: {
    formula: "4-Schritte-Struktur: 1. Thema & Quelle → 2. Spitzen-/Tiefstwerte → 3. Trends (um = Differenz / auf = Endwert) → 4. Fazit",
    deepDe: "Für die B2-Prüfung (Goethe-Institut / Deutsche Welle) folgt eine professionelle Grafik- und Statistikauswertung einer klaren Vier-Schritte-Struktur: (1) Thema, Quelle und Erhebungszeitraum objektiv benennen, (2) Extremwerte und Vergleiche mit Superlativ/Komparativ herausarbeiten, (3) Entwicklungen präzise unterscheiden — 'um X Prozent' bezeichnet immer die Differenz, 'auf X Prozent' den erreichten Endwert — und (4) eigene Bewertung sprachlich klar abtrennen.",
    deepEn: "Following Goethe-Institut B2 speaking/writing standards, evaluate charts and media statistics in four clear stages: (1) introduce topic, source, and timeframe objectively, (2) compare highest/lowest values, (3) distinguish trends precisely ('um X Prozent' = amount of change vs. 'auf X Prozent' = final value reached), and (4) separate your own conclusion clearly.",
    deepAr: "وفق معايير امتحان Goethe B2، يتبع تحليل الرسوم البيانية والإحصاءات أربع خطوات واضحة: (1) تقديم الموضوع والمصدر والفترة الزمنية بموضوعية، (2) مقارنة القيم العليا والدنيا، (3) وصف الاتجاهات بدقة مع التمييز الحاسم بين um X Prozent (مقدار التغير/الفرق) وauf X Prozent (القيمة النهائية)، (4) فصل تقييمك الشخصي في الخاتمة.",
    steps: [
      { de: "1. Einstieg: 'Die Grafik stammt von … und zeigt die Entwicklung von … im Zeitraum …'", en: "Opening: state source, subject, and timeframe objectively.", ar: "المقدمة: اذكر المصدر والموضوع والفترة الزمنية بموضوعية." },
      { de: "2. Präpositionen für Zahlen: steigen/sinken UM (+ Differenz) vs. AUF (+ Zielwert); liegen BEI (Stand).", en: "Number prepositions: change BY = um; reach TO = auf; stand AT = bei.", ar: "حروف الجر للأرقام: بمقدار التغير = um، إلى القيمة النهائية = auf، يقف عند = bei." },
      { de: "3. Bewertung trennen: 'Auffällig ist, dass … / Zusammenfassend lässt sich festhalten, dass …'", en: "Separate interpretation using objective framing phrases.", ar: "افصل الاستنتاج الشخصي بعبارات موضوعية (Auffällig ist… / Zusammenfassend…)." }
    ],
    wrongRight: {
      wrong: "Der Anteil stieg von 50 % auf 15 % auf insgesamt 65 %.",
      right: "Der Anteil stieg um 15 Prozentpunkte auf insgesamt 65 %.",
      whyDe: "Die Differenz (Zuwachs) steht mit 'um' (+ Akk.); der erreichte Endwert steht mit 'auf' (+ Akk.).",
      whyEn: "The amount of change takes 'um' (um 15 Prozentpunkte), while the final level reached takes 'auf' (auf 65 %).",
      whyAr: "مقدار الزيادة يأخذ um (بمقدار 15 نقطة مئوية)، بينما القيمة النهائية تأخذ auf (إلى 65%)."
    },
    examplesAr: [
      "ارتفعت نسبة استخدام الأخبار الرقمية بمقدار 18 بالمئة لتصل إلى 74 بالمئة."
    ],
    refs: ["goethe", "dw", "duden", "ponsAr"]
  }
};
