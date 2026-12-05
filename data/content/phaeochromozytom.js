STUDY_CONTENT.add({
  units: ['phaeochromozytom'],
  title: 'Phäochromozytom',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'ESH-Leitlinie Management der arteriellen Hypertonie – sekundäre Hypertonie (European Society of Hypertension 2023)',
    'ESE/ENSAT-Leitlinie Management von Nebenniereninzidentalomen (European Society of Endocrinology 2023)',
    'Clinical Practice Guideline Pheochromocytoma and Paraganglioma (Endocrine Society 2014, ergänzend)'
  ],
  sources: ['Amboss-Zusammenfassung S. 215', '444 S. 451–452'],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Katecholaminproduzierender neuroendokriner Tumor der chromaffinen Zellen; ca. 80–85 % im Nebennierenmark (Phäochromozytom), Rest extraadrenal in sympathischen Paraganglien (Paragangliom)',
      'Meist benigne; Malignität (Metastasen) bei ca. 10–15 %, bei extraadrenalen und SDHB-Tumoren häufiger',
      'Bis zu 30–40 % hereditär: MEN 2 (RET), Von-Hippel-Lindau, Neurofibromatose Typ 1, SDH-Mutationen → genetische Beratung/Testung für alle Patienten',
      'Seltene, aber gefährliche Ursache einer sekundären Hypertonie'
    ] },
    { h: 'Klinik', points: [
      'Hypertonie, dauerhaft oder paroxysmal mit hypertensiven Krisen',
      'Klassische Trias im Anfall: Kopfschmerzen, Schwitzen, Palpitationen/Tachykardie',
      'Blässe, Tremor, Angst/Unruhe, Übelkeit, Gewichtsverlust, Hyperglykämie; Orthostase möglich',
      'Auslöser von Krisen: Druck auf das Abdomen, Narkose/OP, Kontrastmittel, Glucocorticoide, Metoclopramid, trizyklische Antidepressiva, Betablocker ohne Alphablockade',
      'Komplikationen: hypertensive Krise, Katecholamin-Kardiomyopathie (auch Takotsubo-ähnlich), Herzrhythmusstörungen, Schlaganfall'
    ] },
    { h: 'Diagnostik', points: [
      'Biochemie zuerst: freie Metanephrine und Normetanephrine im Plasma (im Liegen nach ca. 30 min Ruhe) oder fraktionierte Metanephrine im angesäuerten 24-h-Urin',
      'Deutlich erhöhte Werte (mehrfach über der Norm) sichern die Diagnose; bei grenzwertigen Werten Clonidin-Hemmtest (Normetanephrin wird beim Tumor nicht supprimiert)',
      'Störfaktoren: trizyklische Antidepressiva, Phenoxybenzamin, Stress, Sitzen bei Blutentnahme',
      'Danach Lokalisation: CT oder MRT Abdomen (MRT bei Kontrastmittelbedenken, Kindern, Schwangeren)',
      'Funktionelle Bildgebung bei Metastasen-/Multifokalitätsverdacht: 68Ga-DOTATATE- oder 18F-DOPA-PET/CT; 123I-MIBG-Szintigraphie vor geplanter MIBG-Therapie',
      'Nebenniereninzidentalom: Metanephrine bestimmen, außer bei eindeutig lipidreichem Adenom (≤ 10 HU in der nativen CT)'
    ] },
    { h: 'Therapie', points: [
      'Laparoskopische Adrenalektomie (bei hereditären bilateralen Tumoren ggf. rindenerhaltend)',
      'Präoperativ ca. 7–14 Tage Alphablockade: Phenoxybenzamin (nicht selektiv) oder Doxazosin (selektiv α1); dazu reichlich Flüssigkeit und Kochsalz',
      'Betablocker nur bei Tachykardie und erst nach ausreichender Alphablockade – sonst ungehemmte α-Vasokonstriktion → hypertensive Krise',
      'Intraoperativ: schonende Präparation („no touch“), Anästhesie auf Blutdruckspitzen vorbereitet',
      'Postoperativ: Hypotonie (Volumen), Hypoglykämie (Rebound-Insulin) überwachen; Metanephrine nach ca. 2–6 Wochen und lebenslange Nachsorge',
      'Inoperabel/metastasiert: dauerhafte Alphablockade, 131I-MIBG- oder Peptidrezeptor-Radionuklidtherapie (bei Somatostatinrezeptor-Positivität), Chemotherapie, lokale Verfahren'
    ] },
    { h: 'Hypertensive Krise & Prüfungsfalle', points: [
      'Krise: Phentolamin i. v. (in Deutschland eingeschränkt verfügbar) oder Urapidil i. v.; Nitroprussid als Reserve',
      'Nie Betablocker zuerst geben',
      'Bei jedem Phäochromozytom an MEN 2 denken (Calcitonin, Calcium/PTH) – bei MEN 2 wird das Phäochromozytom vor der Schilddrüse operiert',
      'Keine Biopsie einer Nebennierenraumforderung vor Ausschluss eines Phäochromozytoms (Krise)'
    ] }
  ],

  updates: [
    { text: 'Die „10er-Regel“ (10 % familiär) ist überholt: bis zu 30–40 % haben eine Keimbahnmutation; alle Patienten erhalten eine genetische Beratung.', ref: 'ESH 2023; Endocrine Society 2014' },
    { text: 'Funktionelle Bildgebung heute bevorzugt mit PET/CT (68Ga-DOTATATE, 18F-DOPA) statt primärer MIBG-Szintigraphie.', ref: 'EANM/SNMMI-Leitlinie 2019' },
    { text: 'Präoperativ ist neben Phenoxybenzamin auch Doxazosin gleichwertig einsetzbar.', ref: 'Endocrine Society 2014' }
  ],

  flashcards: [
    { q: 'Klassische Symptomtrias beim Phäochromozytom?', a: 'Kopfschmerzen, Schwitzen, Palpitationen (bei Hypertonie).' },
    { q: 'Wichtigster biochemischer Test?', a: 'Freie Metanephrine/Normetanephrine im Plasma (oder fraktioniert im 24-h-Urin).' },
    { q: 'Wann Clonidin-Hemmtest?', a: 'Bei grenzwertig erhöhten Metanephrinen: beim Tumor keine Suppression.' },
    { q: 'Präoperative Vorbereitung?', a: '7–14 Tage Alphablockade (Phenoxybenzamin oder Doxazosin) plus Volumen/Kochsalz.' },
    { q: 'Warum nie zuerst Betablocker?', a: 'Ungehemmte α-Wirkung → Vasokonstriktion → hypertensive Krise.' },
    { q: 'Hereditäre Syndrome mit Phäochromozytom?', a: 'MEN 2, Von-Hippel-Lindau, Neurofibromatose Typ 1, SDH-Mutationen.' },
    { q: 'Postoperative Komplikationen?', a: 'Hypotonie und Hypoglykämie.' },
    { q: 'Was ist ein Paragangliom?', a: 'Extraadrenaler Tumor der Paraganglien (sympathisch oder parasympathisch).' }
  ],

  pruefung: [
    { q: 'Eine 35-jährige Patientin berichtet über Anfälle mit Kopfschmerzen, Herzrasen und Schweißausbrüchen; im Anfall Blutdruck 220/120 mmHg. Wie gehen Sie vor?', a: 'Ich denke an ein Phäochromozytom, Differenzialdiagnosen sind Panikattacken, Hyperthyreose und Drogenkonsum. Zuerst bestimme ich die freien Metanephrine im Plasma, im Liegen abgenommen, alternativ im 24-h-Urin. Sind sie deutlich erhöht, lokalisiere ich den Tumor mit CT oder MRT des Abdomens, bei Verdacht auf mehrere Herde mit einer PET/CT. Wegen der häufigen erblichen Formen biete ich eine genetische Beratung an und prüfe Calcitonin und Calcium im Hinblick auf MEN 2. Danach folgt die Operation nach Alphablockade.' },
    { q: 'Wie bereiten Sie einen Patienten mit Phäochromozytom auf die Operation vor?', a: 'Der Patient erhält etwa ein bis zwei Wochen vor der Operation einen Alphablocker, zum Beispiel Phenoxybenzamin oder Doxazosin, einschleichend bis zur Blutdrucknormalisierung. Weil die Alphablockade das eingeengte Gefäßbett öffnet, soll er reichlich trinken und salzreich essen. Erst wenn die Alphablockade wirkt und eine Tachykardie besteht, gebe ich zusätzlich einen Betablocker. Intraoperativ ist mit Blutdruckspitzen zu rechnen, nach Entfernung des Tumors mit Hypotonie und Hypoglykämie, die engmaschig überwacht werden.' },
    { q: 'Warum ist ein Betablocker allein bei Phäochromozytom gefährlich?', a: 'Die Katecholamine wirken über α-Rezeptoren gefäßverengend und über β2-Rezeptoren teilweise gefäßerweiternd. Blockiere ich nur die β-Rezeptoren, fällt die Vasodilatation weg, und die α-Wirkung bleibt ungebremst. Dadurch kann der Blutdruck krisenhaft ansteigen, zudem droht ein akutes Herzversagen. Deshalb gilt: immer zuerst Alphablockade, Betablocker nur zusätzlich.' }
  ],

  mcqs: [
    { q: 'Welches Medikament ist zur Akuttherapie einer Phäochromozytom-Krise am wenigsten geeignet?', options: ['Urapidil i. v.', 'Phentolamin i. v.', 'Metoprolol i. v. als Monotherapie', 'Nitroprussid-Natrium'], answer: 2, explain: 'A falsch: Alphablocker, geeignet. B falsch: klassischer Alphablocker der Krise. C richtig: Betablocker ohne Alphablockade verschärft die Krise. D falsch: potenter Vasodilatator als Reserve.' }
  ]
});
