STUDY_CONTENT.add({
  units: ['cushing'],
  title: 'Cushing-Syndrom',
  verified: '2026-12-15',
  tiefe: 'kompakt',

  guidelines: [
    'Consensus on Diagnosis and Management of Cushing’s Disease – Guideline Update (Pituitary Society, internationaler Konsens 2021)',
    'ESE/ENSAT-Leitlinie Management von Nebenniereninzidentalomen (European Society of Endocrinology 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 174', 'Lernkarten S. 81–84', '444 S. 447–449', 'Innere Medizin in Frage und Antwort S. 94', 'Lehrbuch KP Medizin S. 211–212'],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Cushing-Syndrom = klinisches Bild eines Hypercortisolismus; Morbus Cushing = zentrale Form durch ACTH-produzierendes Hypophysenadenom (meist Mikroadenom)',
      'Am häufigsten exogen/iatrogen: Langzeit-Glucocorticoide oberhalb der „Cushing-Schwelle“ (ca. 7,5 mg Prednisolon-Äquivalent/d; Äquivalenzdosen → Paket Glucocorticoide)',
      'Endogen ACTH-abhängig (ca. 80 %): Morbus Cushing (häufigste endogene Ursache), ektopes ACTH (kleinzelliges Bronchialkarzinom, neuroendokrine Tumoren/Karzinoide)',
      'Endogen ACTH-unabhängig (ca. 20 %): NNR-Adenom, NNR-Karzinom, bilaterale Hyperplasie',
      'Pseudo-Cushing (funktioneller Hypercortisolismus): Alkoholismus, Depression, Angststörung, schwere Adipositas, schlecht eingestellter Diabetes – meist ohne proximale Muskelschwäche, Mitternachts-Cortisol niedrig (Tagesrhythmus erhalten); wichtigste klinische Differenzialdiagnose ist die Adipositas mit Diabetes und Hypertonie'
    ] },
    { h: 'Klinik', points: [
      'Stammfettsucht, Vollmondgesicht, Stiernacken; proximale Muskelatrophie und -schwäche (Aufstehen aus der Hocke)',
      'Haut: Striae rubrae (breit, livide), dünne Haut, Hämatome, Wundheilungsstörung, Akne',
      'Hypertonie, diabetische Stoffwechsellage, Osteoporose (Frakturen), Thromboseneigung, Infektanfälligkeit',
      'Psyche: Depression, Euphorie, Schlafstörung; Frauen: Hirsutismus, Zyklusstörungen (bei ACTH-abhängigen Formen und Karzinom durch Androgene)',
      'Ektopes ACTH: oft rascher Verlauf mit Hypokaliämie, Hyperpigmentierung, Gewichtsverlust statt Adipositas'
    ] },
    { h: 'Diagnostik Schritt 1: Hypercortisolismus?', points: [
      'Zuerst exogene Glucocorticoide ausschließen (auch Inhalativa, Salben, Injektionen)',
      'Screening (mind. 2 Tests): 1-mg-Dexamethason-Hemmtest (1 mg um 23 Uhr, Cortisol um 8 Uhr; > 1,8 µg/dl = 50 nmol/l nicht supprimiert), Mitternachts-Speichelcortisol (aufgehobener Tagesrhythmus), freies Cortisol im 24-h-Urin',
      'Falsch positiv: Östrogene/Pille (CBG ↑), Enzyminduktoren (Carbamazepin, Phenytoin, Rifampicin), Depression, Alkohol',
      'Labor: Hypokaliämie, Hyperglykämie, Hyperlipidämie, Leukozytose mit Lymphopenie und Eosinopenie'
    ] },
    { h: 'Diagnostik Schritt 2–3: Ursache', points: [
      'Plasma-ACTH: niedrig → adrenal (CT/MRT Nebennieren); normal/hoch → ACTH-abhängig',
      'ACTH-abhängig: MRT Hypophyse; CRH-Test (zentral: ACTH- und Cortisolanstieg, ektop: kein Anstieg); hochdosierter Dexamethason-Test (8 mg) wird heute kaum noch eingesetzt',
      'Goldstandard bei unklarem Befund: Sinus-petrosus-inferior-Katheter mit CRH-Stimulation (zentraler/peripherer ACTH-Gradient)',
      'Ektope Quelle suchen: CT Thorax/Abdomen, Somatostatinrezeptor-PET'
    ] },
    { h: 'Therapie', points: [
      'Exogen: Glucocorticoid so weit wie möglich reduzieren, immer ausschleichen (Gefahr der Addison-Krise)',
      'Morbus Cushing: transsphenoidale Adenomentfernung (1. Wahl); bei Persistenz Re-OP, Bestrahlung, Medikamente oder bilaterale Adrenalektomie (Risiko Nelson-Syndrom)',
      'Adrenal: laparoskopische Adrenalektomie; NNR-Karzinom: offene Resektion + Mitotan',
      'Ektop: Tumorresektion; sonst Steroidsynthesehemmer',
      'Medikamentös (präoperativ, inoperabel, bis zur Strahlenwirkung): Metyrapon, Osilodrostat, Ketoconazol; hypophysär zusätzlich Pasireotid, Cabergolin',
      'Postoperativ: Hydrocortison-Substitution, bis sich die supprimierte Achse erholt hat (oft Monate)'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Unbehandelt erhöhte Mortalität (kardiovaskulär, Thromboembolien, Infektionen) → Thromboseprophylaxe perioperativ',
      'Nelson-Syndrom: nach bilateraler Adrenalektomie wachsendes Hypophysenadenom mit ACTH ↑ und Hyperpigmentierung',
      'Inzidentalom der Nebenniere: immer 1-mg-Dexamethason-Test (milde autonome Cortisolsekretion)',
      'Bildgebung erst nach biochemischer Sicherung – Hypophysen-Inzidentalome sind häufig'
    ] }
  ],

  updates: [
    { text: 'Screening mit 1 mg Dexamethason (nicht 2 mg wie in den Lernkarten); Grenzwert Cortisol 1,8 µg/dl (50 nmol/l).', ref: 'Pituitary Society 2021; ESE 2023' },
    { text: 'Hochdosierter Dexamethason-Langtest gilt als weitgehend verlassen; zur Unterscheidung zentral vs. ektop dienen CRH-Test, MRT und Sinus-petrosus-Katheter.', ref: 'Pituitary Society 2021' },
    { text: 'Medikamentös neben Ketoconazol und Metyrapon heute auch Osilodrostat und Pasireotid; Ketoconazol nicht „mit Zytostatika“, Mitotan ist dem NNR-Karzinom vorbehalten.', ref: 'Pituitary Society 2021' }
  ],

  notes: {
    'Hypercortisolismus': 'Zu viel Cortisol im Körper, egal aus welcher Quelle.',
    'Morbus Cushing': 'Nur die Form, bei der ein Hypophysenadenom zu viel ACTH bildet. „Cushing-Syndrom“ ist der Oberbegriff für jede Cortisolüberproduktion.',
    'Mikroadenom': 'Hypophysenadenom kleiner als 1 cm – oft so klein, dass es im MRT nicht sichtbar ist.',
    'Cushing-Schwelle': 'Dauerdosis Cortison, ab der typische Cushing-Nebenwirkungen zu erwarten sind (etwa 7,5 mg Prednisolon pro Tag).',
    'Prednisolon-Äquivalent': 'Umgerechnete Dosis, als wäre es Prednisolon. So lassen sich verschiedene Cortisonpräparate vergleichen.',
    'ACTH': 'Adrenocorticotropes Hormon der Hypophyse: regt die Nebennierenrinde zur Cortisolbildung an.',
    'ektopes ACTH': 'ACTH wird nicht in der Hypophyse, sondern von einem Tumor an anderer Stelle gebildet (z. B. kleinzelliges Bronchialkarzinom).',
    'neuroendokrine Tumoren': 'Tumoren aus hormonbildenden Nervenzell-ähnlichen Zellen, oft in Lunge oder Darm; können Hormone wie ACTH bilden.',
    'Karzinoide': 'Alter Name für gut differenzierte neuroendokrine Tumoren.',
    'NNR': 'Nebennierenrinde.',
    'Pseudo-Cushing': 'Cortisol ist durch eine andere Ursache (Alkohol, Depression, Adipositas) etwas erhöht, ohne dass ein Tumor vorliegt. Bessert sich, wenn die Ursache wegfällt.',
    'Tagesrhythmus': 'Normal ist Cortisol morgens hoch und um Mitternacht sehr niedrig. Beim echten Cushing ist dieser Rhythmus aufgehoben.',
    'Stammfettsucht': 'Fett am Rumpf und im Gesicht, während Arme und Beine eher dünn bleiben (Muskelabbau).',
    'Stiernacken': 'Fettpolster im Nacken zwischen den Schultern („Büffelnacken“).',
    'Striae rubrae': 'Breite, rot-violette Dehnungsstreifen an Bauch und Oberschenkeln. Die dünne Haut lässt die Gefäße durchscheinen.',
    'Hirsutismus': 'Männliches Behaarungsmuster bei Frauen durch zu viele Androgene.',
    '1-mg-Dexamethason-Hemmtest': 'Abends 1 mg Dexamethason. Bei Gesunden bremst das die Hypophyse, morgens ist Cortisol niedrig; beim Cushing bleibt es hoch.',
    'Speichelcortisol': 'Cortisol im Speichel, einfach zu Hause zur Mitternacht gesammelt. Zeigt, ob der nächtliche Abfall fehlt.',
    'CBG': 'Cortisol-bindendes Globulin: Transporteiweiß für Cortisol. Östrogene steigern es, dann ist das Gesamtcortisol im Blut falsch hoch.',
    'Enzyminduktoren': 'Medikamente, die Leberenzyme anregen. Dexamethason wird schneller abgebaut und bremst nicht ausreichend – Test falsch positiv.',
    'Eosinopenie': 'Zu wenige eosinophile Granulozyten – typische Cortisolwirkung.',
    'Plasma-ACTH': 'ACTH im Blut: niedrig bei Nebennierenursache, normal bis hoch bei Hypophyse oder ektoper Quelle.',
    'MRT': 'Magnetresonanztomographie: Bildgebung der Hypophyse.',
    'CT': 'Computertomographie: Bildgebung der Nebennieren und Suche nach ektopen Tumoren.',
    'CRH': 'Corticotropin-Releasing-Hormon. Ein Hypophysenadenom reagiert darauf noch mit ACTH-Anstieg, ein ektoper Tumor nicht.',
    'Sinus-petrosus-inferior-Katheter': 'Katheter in die Venen direkt neben der Hypophyse. Ist dort deutlich mehr ACTH als im Arm, stammt es aus der Hypophyse.',
    'Somatostatinrezeptor-PET': 'Nuklearmedizinische Bildgebung, die neuroendokrine Tumoren über ihre Somatostatinrezeptoren sichtbar macht.',
    'ausschleichen': 'Dosis schrittweise senken, damit sich die eigene Nebenniere erholen kann.',
    'transsphenoidale': 'Operativer Zugang durch die Nase und die Keilbeinhöhle zur Hypophyse, ohne den Schädel zu eröffnen.',
    'Re-OP': 'Erneute Operation.',
    'Nelson-Syndrom': 'Nach Entfernung beider Nebennieren fehlt die Bremse durch Cortisol; das Hypophysenadenom wächst und bildet viel ACTH – die Haut wird dunkel.',
    'Steroidsynthesehemmer': 'Medikamente, die Enzyme der Cortisolbildung in der Nebenniere hemmen (Metyrapon, Osilodrostat, Ketoconazol).',
    'Pasireotid': 'Somatostatin-Analogon, das die ACTH-Bildung des Hypophysenadenoms hemmt.',
    'Cabergolin': 'Dopaminagonist, der bei manchen Hypophysenadenomen die ACTH-Bildung senkt.',
    'Inzidentalom': 'Zufällig entdeckter Tumor (z. B. bei einer CT aus anderem Grund).',
    'milde autonome Cortisolsekretion': 'Ein Nebennierenadenom bildet etwas zu viel Cortisol, ohne typische Cushing-Zeichen – erhöht aber Risiko für Diabetes, Bluthochdruck und Knochenschwund.',
    'Hypophysenmikroadenom': 'Gutartiger Hypophysentumor unter 1 cm.',
    'Mitotan': 'Medikament gegen Nebennierenkarzinom, das Nebennierenrindenzellen zerstört.',
    'OP': 'Operation.'
  },
  flashcards: [
    { q: 'Häufigste Ursache eines Cushing-Syndroms?', a: 'Exogene Glucocorticoidtherapie.' },
    { q: 'Häufigste Ursache des endogenen Cushing-Syndroms?', a: 'Morbus Cushing (ACTH-produzierendes Hypophysenmikroadenom).' },
    { q: 'Cushing-Schwelle?', a: 'Ca. 7,5 mg Prednisolon-Äquivalent pro Tag.' },
    { q: 'Screeningtests auf Hypercortisolismus?', a: '1-mg-Dexamethason-Hemmtest, Mitternachts-Speichelcortisol, freies Cortisol im 24-h-Urin.' },
    { q: 'Grenzwert im 1-mg-Dexamethason-Test?', a: 'Cortisol morgens > 1,8 µg/dl (50 nmol/l) = fehlende Suppression.' },
    { q: 'Plasma-ACTH bei adrenalem Cushing?', a: 'Supprimiert (niedrig).' },
    { q: 'Goldstandard zur Unterscheidung zentral vs. ektop?', a: 'Sinus-petrosus-inferior-Katheter mit CRH-Stimulation.' },
    { q: 'Therapie der Wahl beim Morbus Cushing?', a: 'Transsphenoidale Adenomentfernung.' },
    { q: 'Was ist das Nelson-Syndrom?', a: 'Progrediente Hypophysentumoren mit ACTH ↑ und Hyperpigmentierung nach bilateraler Adrenalektomie.' },
    { q: 'Was spricht bei Hypercortisolismus-Verdacht für ein Pseudo-Cushing?', a: 'Fehlende proximale Muskelschwäche und niedriges Mitternachts-Cortisol (z. B. bei Depression, Alkohol).' },
    { q: 'Was müssen Patienten nach Cushing-OP erhalten?', a: 'Hydrocortison-Substitution bis zur Erholung der Achse, sonst Addison-Krise.' }
  ],

  pruefung: [
    { q: 'Eine 38-jährige Frau hat zugenommen, livide Striae, Hypertonie und einen neu aufgetretenen Diabetes. Wie gehen Sie vor?', a: 'Ich denke an ein Cushing-Syndrom und frage zuerst nach jeder Form von Glucocorticoidanwendung, weil die exogene Form am häufigsten ist. Ist das ausgeschlossen, sichere ich den Hypercortisolismus mit mindestens zwei Tests, etwa dem 1-mg-Dexamethason-Hemmtest und dem Mitternachts-Speichelcortisol oder dem 24-h-Urin. Bei Bestätigung bestimme ich das Plasma-ACTH: Ist es niedrig, folgt eine Bildgebung der Nebennieren, ist es normal oder hoch, eine MRT der Hypophyse. Bei unklarem Befund folgt ein Sinus-petrosus-Katheter. Erst nach der biochemischen Sicherung veranlasse ich die Bildgebung.' },
    { q: 'Wie unterscheiden Sie zentrales und ektopes Cushing-Syndrom?', a: 'Beide sind ACTH-abhängig, das Plasma-ACTH ist also normal oder erhöht. Beim zentralen Cushing ist die Rückkopplung teilweise erhalten, daher steigen ACTH und Cortisol im CRH-Test an. Ektope Tumoren reagieren meist nicht. Klinisch spricht ein rascher Verlauf mit ausgeprägter Hypokaliämie und Gewichtsverlust für eine ektope Quelle, etwa ein kleinzelliges Bronchialkarzinom. Den sichersten Nachweis liefert der Sinus-petrosus-inferior-Katheter mit einem zentralen ACTH-Gradienten.' },
    { q: 'Worauf achten Sie, wenn Sie eine langjährige Prednisolontherapie beenden?', a: 'Die exogenen Glucocorticoide haben die Achse aus Hypothalamus, Hypophyse und Nebenniere supprimiert, die Rinde kann atrophiert sein. Deshalb setze ich nie abrupt ab, sondern reduziere schrittweise, unterhalb der physiologischen Dosis langsamer. Der Patient braucht während dieser Zeit bei Infekten oder Operationen eine Stressdosis und sollte einen Notfallausweis tragen. Bei Beschwerden oder vor dem endgültigen Absetzen kann ich die Achse mit dem morgendlichen Cortisol oder einem ACTH-Test prüfen.' }
  ],

  mcqs: [
    { q: 'Cushing-Klinik, Cortisol im 1-mg-Dexamethason-Test nicht supprimiert, Plasma-ACTH supprimiert. Nächster Schritt?', options: ['MRT der Hypophyse', 'CT der Nebennieren', 'Sinus-petrosus-Katheter', 'CT Thorax'], answer: 1, explain: 'A falsch: Bei supprimiertem ACTH ist die Ursache nicht hypophysär. B richtig: ACTH-unabhängig → adrenale Ursache suchen. C falsch: nur bei ACTH-abhängiger Form. D falsch: Suche nach ektoper ACTH-Quelle nur bei hohem ACTH.' }
  ]
});
