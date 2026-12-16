STUDY_CONTENT.add({
  units: ['conn'],
  title: 'Primärer Hyperaldosteronismus (Conn-Syndrom)',
  verified: '2026-12-15',
  tiefe: 'kompakt',

  guidelines: [
    'ESH-Leitlinie Management der arteriellen Hypertonie (European Society of Hypertension 2023)',
    'ESC-Leitlinie Erhöhter Blutdruck und Hypertonie (ESC 2024)',
    'Clinical Practice Guideline Management of Primary Aldosteronism (Endocrine Society 2016, ergänzend)'
  ],
  sources: ['444 S. 452–453', 'Innere Medizin in Frage und Antwort S. 95', 'Lehrbuch KP Medizin S. 213'],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Autonome, Renin-unabhängige Aldosteronproduktion der Nebennierenrinde → Natrium- und Wasserretention, Kalium- und H⁺-Verlust',
      'Häufigste endokrine Ursache einer sekundären Hypertonie (ca. 5–10 % aller Hypertoniker, bei therapieresistenter Hypertonie deutlich mehr)',
      'Bilaterale (idiopathische) NNR-Hyperplasie ca. 60–70 %, aldosteronproduzierendes Adenom ca. 30–40 %; selten Karzinom, familiäre Formen (Glucocorticoid-supprimierbar)',
      'Folge: höheres kardiovaskuläres Risiko (Vorhofflimmern, Schlaganfall, LVH) als bei gleich hoher essenzieller Hypertonie'
    ] },
    { h: 'Klinik', points: [
      'Leitsymptom: schwer einstellbare arterielle Hypertonie',
      'Hypokaliämie nur bei einer Minderheit (eher beim Adenom): Muskelschwäche, Obstipation, Polyurie/Polydipsie, Parästhesien, Herzrhythmusstörungen',
      'Metabolische Alkalose; Natrium hochnormal; keine Ödeme („Escape-Phänomen“)'
    ] },
    { h: 'Screening', points: [
      'Wen screenen: therapieresistente Hypertonie (≥ 3 Medikamente inkl. Diuretikum), Hypertonie mit (auch diuretikainduzierter) Hypokaliämie, Nebenniereninzidentalom, junge Hypertoniker, Hypertonie mit Vorhofflimmern oder Schlafapnoe, familiäre Belastung; neuere Leitlinien empfehlen großzügiges Screening',
      'Test: Aldosteron-Renin-Quotient (ARQ) morgens, nach ≥ 2 h aufrecht und 5–15 min Sitzen, bei normalem Kalium',
      'Störfaktoren: Mineralokortikoid-Rezeptorantagonisten (Spironolacton, Eplerenon) ca. 4 Wochen vorher absetzen; ACE-Hemmer, ARB, Diuretika → falsch negativ (Renin ↑); Betablocker → falsch positiv (Renin ↓)',
      'Zur Überbrückung Blutdrucktherapie mit Verapamil retard oder Doxazosin (beeinflussen den ARQ kaum)'
    ] },
    { h: 'Bestätigung & Lokalisation', points: [
      'Bestätigungstest bei erhöhtem ARQ: Kochsalzbelastungstest (2 l NaCl 0,9 % über 4 h, Aldosteron bleibt hoch), alternativ Captopril- oder Fludrocortison-Suppressionstest',
      'Bei spontaner Hypokaliämie, supprimiertem Renin und sehr hohem Aldosteron ist kein Bestätigungstest nötig',
      'Dann Dünnschicht-CT der Nebennieren',
      'Vor geplanter OP: seitengetrennte Nebennierenvenenkatheterisierung (Aldosteron/Cortisol), weil CT Adenom und Hyperplasie nicht sicher trennt (Ausnahme: junge Patienten mit eindeutigem einseitigem Adenom)'
    ] },
    { h: 'Therapie', points: [
      'Einseitige Produktion (Adenom): laparoskopische unilaterale Adrenalektomie → Hypokaliämie verschwindet, Blutdruck bessert sich oft deutlich',
      'Bilaterale Hyperplasie oder Inoperabilität: Mineralokortikoid-Rezeptorantagonist – Spironolacton (NW: Gynäkomastie, Libidoverlust, Zyklusstörung) oder Eplerenon',
      'Unter MRA Kalium und Kreatinin kontrollieren (Hyperkaliämie)',
      'Spironolacton typisch 50–100 mg/d (einschleichend); vor einer Adrenalektomie Hypokaliämie und Blutdruck medikamentös einstellen',
      'Ggf. zusätzliche Antihypertensiva, Kochsalzrestriktion'
    ] },
    { h: 'Differenzialdiagnosen & Prüfungsfalle', points: [
      'Sekundärer Hyperaldosteronismus: Aldosteron ↑ und Renin ↑ (Nierenarterienstenose, Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom, Diuretika, Laxanzienabusus, Erbrechen)',
      'Klinischer Unterschied: primär → Hypertonie ohne Ödeme; sekundär bei Zirrhose/Herzinsuffizienz → Ödeme und Aszites ohne Hypertonie (Ausnahme: renovaskuläre Ursache, Renin-produzierender Tumor)',
      'Pseudohyperaldosteronismus: Aldosteron ↓ und Renin ↓ (Lakritzabusus, Cushing, Liddle-Syndrom)',
      'Normokaliämie schließt ein Conn-Syndrom nicht aus',
      'Bildgebung erst nach hormoneller Sicherung – Inzidentalome sind häufig'
    ] }
  ],

  updates: [
    { text: 'Notiz aus 444: Orthostasetest zur Unterscheidung Adenom vs. Hyperplasie – heute verlassen; Standard ist die Nebennierenvenenkatheterisierung.', ref: 'Endocrine Society 2016; ESH 2023' },
    { text: 'Der normokaliämische primäre Hyperaldosteronismus ist die häufigere Form; die Hypokaliämie ist kein Screening-Kriterium mehr, sondern nur ein Hinweis.', ref: 'ESH 2023; ESC 2024' }
  ],

  notes: {
    'Renin-unabhängige': 'Die Aldosteronbildung folgt nicht mehr dem Renin-Signal der Niere; deshalb ist Renin unterdrückt, Aldosteron trotzdem hoch.',
    'Aldosteronproduktion': 'Aldosteron lässt die Niere Natrium und Wasser zurückhalten und Kalium sowie H⁺ ausscheiden. Zu viel davon erhöht den Blutdruck.',
    'NNR': 'Nebennierenrinde.',
    'sekundären Hypertonie': 'Bluthochdruck mit einer fassbaren Ursache (z. B. Hormon, Nierenarterie) – im Gegensatz zur essenziellen Hypertonie ohne erkennbare Ursache.',
    'Glucocorticoid-supprimierbar': 'Seltene erbliche Form, bei der Aldosteron unter ACTH-Kontrolle gebildet wird; niedrig dosiertes Cortison senkt es deshalb.',
    'LVH': 'Linksventrikuläre Hypertrophie: verdickter linker Herzmuskel durch Druckbelastung; Aldosteron fördert zusätzlich Fibrose.',
    'essenzieller Hypertonie': 'Bluthochdruck ohne erkennbare einzelne Ursache – häufigste Form.',
    'Escape-Phänomen': 'Nach anfänglicher Natriumretention schaltet die Niere auf vermehrte Natriumausscheidung um. Deshalb entstehen beim Conn-Syndrom keine Ödeme.',
    'Metabolische Alkalose': 'Das Blut wird basisch, weil Aldosteron die Ausscheidung von H⁺ in der Niere steigert.',
    'therapieresistente Hypertonie': 'Blutdruck bleibt trotz drei Medikamenten (eines davon ein Diuretikum) in voller Dosis zu hoch.',
    'Nebenniereninzidentalom': 'Zufällig in der Bildgebung entdeckter Nebennierentumor – muss hormonell abgeklärt werden.',
    'ARQ': 'Aldosteron-Renin-Quotient: Aldosteron geteilt durch Renin. Hoch, wenn Aldosteron hoch und Renin unterdrückt ist – Suchtest für das Conn-Syndrom.',
    'Mineralokortikoid-Rezeptorantagonisten': 'Blockieren die Aldosteronwirkung an der Niere (Spironolacton, Eplerenon). Sie steigern das Renin und verfälschen den Test.',
    'MRA': 'Mineralokortikoid-Rezeptor-Antagonist: blockiert die Wirkung von Aldosteron.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer erhöhen das Renin – der ARQ kann falsch niedrig ausfallen.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane): erhöhen wie ACE-Hemmer das Renin.',
    'falsch negativ': 'Der Test ist unauffällig, obwohl die Krankheit vorliegt.',
    'falsch positiv': 'Der Test ist auffällig, obwohl die Krankheit nicht vorliegt.',
    'Verapamil retard': 'Blutdruckmittel (Calciumantagonist), das Renin und Aldosteron kaum beeinflusst – deshalb zur Überbrückung vor dem Test geeignet.',
    'Doxazosin': 'Alpha-1-Blocker, der den ARQ kaum verfälscht.',
    'Kochsalzbelastungstest': 'Viel Kochsalz unterdrückt normalerweise Aldosteron. Bleibt es hoch, ist die Bildung autonom.',
    'Captopril': 'ACE-Hemmer; im Test senkt er normalerweise das Aldosteron, beim Conn-Syndrom nicht.',
    'Fludrocortison-Suppressionstest': 'Künstliches Mineralokortikoid plus Salz über mehrere Tage; bei autonomer Bildung bleibt Aldosteron trotzdem hoch.',
    'Dünnschicht-CT': 'CT mit sehr dünnen Schichten, um kleine Nebennierenadenome zu finden.',
    'Nebennierenvenenkatheterisierung': 'Blut wird direkt aus beiden Nebennierenvenen abgenommen. Zeigt, ob das Aldosteron aus einer oder beiden Nebennieren kommt.',
    'Adrenalektomie': 'Entfernung einer Nebenniere – heilt das einseitige Adenom.',
    'Gynäkomastie': 'Vergrößerung der männlichen Brustdrüse; Spironolacton wirkt auch antiandrogen.',
    'Eplerenon': 'Selektiverer Mineralokortikoid-Rezeptorantagonist ohne hormonelle Nebenwirkungen wie Gynäkomastie.',
    'Sekundärer Hyperaldosteronismus': 'Aldosteron ist hoch, weil die Niere zu wenig Blut bekommt und viel Renin ausschüttet – eine normale Reaktion, kein Tumor.',
    'Pseudohyperaldosteronismus': 'Bild wie bei zu viel Aldosteron, obwohl Aldosteron und Renin niedrig sind. Etwas anderes aktiviert den Mineralokortikoidrezeptor.',
    'Lakritzabusus': 'Großer Lakritzkonsum. Der Inhaltsstoff Glycyrrhizin lässt Cortisol am Aldosteronrezeptor wirken.',
    'Liddle-Syndrom': 'Erblicher Defekt mit dauerhaft aktivem Natriumkanal in der Niere – Hypertonie und Hypokaliämie ohne Aldosteron.',
    'Normokaliämie': 'Normales Kalium. Die meisten Conn-Patienten haben normales Kalium.',
    'NW': 'Nebenwirkungen.',
    'CT': 'Computertomographie.',
    'OP': 'Operation.',
    'NaCl': 'Natriumchlorid; NaCl 0,9 % ist isotone Kochsalzlösung.'
  },
  flashcards: [
    { q: 'Häufigste Ursache des primären Hyperaldosteronismus?', a: 'Bilaterale idiopathische NNR-Hyperplasie (vor dem Adenom).' },
    { q: 'Screeningtest?', a: 'Aldosteron-Renin-Quotient (ARQ).' },
    { q: 'Welches Medikament muss vor dem ARQ am längsten pausiert werden?', a: 'Mineralokortikoid-Rezeptorantagonisten (Spironolacton/Eplerenon), ca. 4 Wochen.' },
    { q: 'Wie verfälschen Betablocker den ARQ?', a: 'Sie senken Renin → ARQ falsch hoch (falsch positiv).' },
    { q: 'Bestätigungstest?', a: 'Kochsalzbelastungstest: Aldosteron wird nicht supprimiert.' },
    { q: 'Wie trennt man vor OP Adenom und Hyperplasie?', a: 'Seitengetrennte Nebennierenvenenkatheterisierung.' },
    { q: 'Therapie bei bilateraler Hyperplasie?', a: 'Spironolacton oder Eplerenon.' },
    { q: 'Säure-Basen-Störung beim Conn-Syndrom?', a: 'Metabolische Alkalose.' },
    { q: 'Labor bei sekundärem Hyperaldosteronismus?', a: 'Aldosteron ↑, Renin ↑.' }
  ],

  pruefung: [
    { q: 'Ein 42-jähriger Patient hat trotz drei Antihypertensiva einen Blutdruck von 165/100 mmHg und Kalium 3,2 mmol/l. Woran denken Sie und wie gehen Sie vor?', a: 'Ich denke an eine sekundäre Hypertonie, an erster Stelle an einen primären Hyperaldosteronismus. Zuerst prüfe ich die Medikamente und gleiche das Kalium aus, weil Hypokaliämie die Aldosteronsekretion senkt. Dann bestimme ich den Aldosteron-Renin-Quotienten, nachdem störende Medikamente möglichst umgestellt wurden, zum Beispiel auf Verapamil oder Doxazosin. Ist der Quotient erhöht, folgt ein Bestätigungstest wie der Kochsalzbelastungstest. Danach veranlasse ich eine CT der Nebennieren und vor einer möglichen Operation eine Nebennierenvenenkatheterisierung.' },
    { q: 'Wie behandeln Sie einen gesicherten primären Hyperaldosteronismus?', a: 'Die Therapie hängt davon ab, ob die Aldosteronproduktion einseitig oder beidseitig ist. Bei einseitigem Adenom ist die laparoskopische Adrenalektomie die Therapie der Wahl; danach normalisiert sich das Kalium, und der Blutdruck sinkt meist deutlich. Bei bilateraler Hyperplasie oder wenn der Patient nicht operiert werden will, gebe ich einen Mineralokortikoid-Rezeptorantagonisten, primär Spironolacton, bei Gynäkomastie Eplerenon. Ich kontrolliere Kalium und Nierenfunktion. Zusätzlich empfehle ich eine kochsalzarme Kost.' },
    { q: 'Welche Differenzialdiagnosen hat ein erhöhter Aldosteronspiegel?', a: 'Ich unterscheide nach dem Renin. Ist Renin supprimiert, liegt ein primärer Hyperaldosteronismus vor. Ist Renin ebenfalls erhöht, handelt es sich um einen sekundären Hyperaldosteronismus, etwa bei Nierenarterienstenose, Herzinsuffizienz, Leberzirrhose, nephrotischem Syndrom oder unter Diuretika. Sind Aldosteron und Renin beide niedrig, aber Hypertonie und Hypokaliämie vorhanden, denke ich an einen Pseudohyperaldosteronismus, etwa durch Lakritzkonsum, Cushing-Syndrom oder Liddle-Syndrom.' }
  ],

  mcqs: [
    { q: 'Hypertonie, Hypokaliämie, Aldosteron ↓, Renin ↓. Wahrscheinlichste Ursache?', options: ['Aldosteronproduzierendes Adenom', 'Nierenarterienstenose', 'Hoher Lakritzkonsum', 'Bilaterale NNR-Hyperplasie'], answer: 2, explain: 'A und D falsch: Beim primären Hyperaldosteronismus ist Aldosteron erhöht. B falsch: Nierenarterienstenose → Renin und Aldosteron ↑. C richtig: Glycyrrhizin hemmt die 11β-HSD2, Cortisol wirkt am Mineralokortikoidrezeptor – Pseudohyperaldosteronismus.' }
  ]
});
