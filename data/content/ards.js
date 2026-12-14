STUDY_CONTENT.add({
  units: ['ards'],
  title: 'ARDS',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Invasive Beatmung und Einsatz extrakorporaler Verfahren bei akuter respiratorischer Insuffizienz (AWMF 001-021, DGAI, 2017)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, DGP, 2021)',
    'ESICM-Leitlinie Acute Respiratory Distress Syndrome (2023)',
    'Globale ARDS-Definition (internationale Konsensusdefinition, 2024)'
  ],
  sources: ['Amboss-Zusammenfassung S. 53–54'],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Akutes Lungenversagen durch Schädigung der alveolokapillären Membran → Permeabilitätsödem, Surfactantverlust, intrapulmonaler Rechts-links-Shunt',
      'Berlin-Definition: Beginn ≤ 1 Woche nach Auslöser, beidseitige Verschattungen (nicht durch Erguss, Atelektase, Rundherd erklärt), Ödem nicht allein kardial/hypervoläm, Horovitz-Quotient ≤ 300 mmHg bei PEEP ≥ 5 cmH₂O',
      'Direkt (pulmonal): Pneumonie (häufigste Ursache), Aspiration, Inhalationstrauma, Lungenkontusion, Beinahe-Ertrinken',
      'Indirekt (systemisch): Sepsis, Polytrauma, Schock, akute Pankreatitis, Verbrennung, Massentransfusion (TRALI)'
    ] },
    { h: 'Schweregrad & Pathophysiologie', points: [
      'Horovitz-Quotient = paO₂ / FiO₂ (normal 350–500 mmHg); Beispiel: paO₂ 120 mmHg bei FiO₂ 0,6 → 200 mmHg',
      'Mild 201–300 · moderat 101–200 · schwer ≤ 100 mmHg (jeweils PEEP ≥ 5 cmH₂O)',
      'Phasen: exsudativ (Tag 1–7) → proliferativ → fibrotisch',
      'Letalität steigt mit dem Schweregrad (schweres ARDS ca. 40–50 %)'
    ] },
    { h: 'Klinik & Diagnostik', points: [
      'Akut zunehmende Dyspnoe, Tachypnoe, Zyanose, Erschöpfung; Hypoxämie trotz O₂-Gabe (Shunt)',
      'BGA: früh hypoxämische Insuffizienz mit Hypokapnie, spät Hyperkapnie',
      'Röntgen/CT: beidseitige, oft dorsal betonte Infiltrate bis „weiße Lunge“',
      'Echokardiographie zum Ausschluss eines kardialen Lungenödems (normale linksventrikuläre Funktion, keine Stauung)',
      'Ursachensuche: Blutkulturen, Erregerdiagnostik, Lipase, Bronchoskopie/BAL bei Bedarf'
    ] },
    { h: 'Therapie: lungenprotektive Beatmung', points: [
      'Tidalvolumen ≤ 6 ml/kg Standardkörpergewicht (aus Größe und Geschlecht berechnet, nicht aus Ist-Gewicht)',
      'Plateaudruck ≤ 30 cmH₂O, Driving Pressure möglichst ≤ 15 cmH₂O',
      'PEEP nach FiO₂/PEEP-Tabelle, bei moderatem/schwerem ARDS höherer PEEP',
      'Zielwerte: SpO₂ ca. 90–94 % bzw. paO₂ 55–80 mmHg; permissive Hyperkapnie toleriert (pH ≥ 7,2)',
      'Bauchlagerung bei paO₂/FiO₂ < 150 mmHg für mindestens 16 h am Stück',
      'Refraktär schwer: vv-ECMO in einem Zentrum'
    ] },
    { h: 'Begleittherapie', points: [
      'Kausale Therapie des Auslösers (Antibiose, Fokussanierung)',
      'Restriktive, bilanzierte Flüssigkeitstherapie nach Stabilisierung des Kreislaufs',
      'Oberkörperhochlagerung ≥ 30°, VAP-Prävention, Thromboseprophylaxe, Frühmobilisation',
      'HFNC/NIV nur bei leichter Form unter Intensivüberwachung – Intubation nicht verzögern',
      'Kein Routineeinsatz von Glukokortikoiden (Ausnahmen: COVID-19 mit O₂-Bedarf, schwere CAP), Muskelrelaxanzien nicht routinemäßig'
    ] },
    { h: 'Differenzialdiagnosen & Prüfungsfalle', points: [
      'Kardiales Lungenödem (Echo: eingeschränkte LV-Funktion, NT-proBNP hoch, Besserung auf Diuretika)',
      'TRALI (≤ 6 h nach Transfusion, kein Volumenüberschuss) vs. TACO (Volumenüberladung, Hypertonie)',
      'Fluid Lung bei Niereninsuffizienz, beidseitige Pneumonie, Lungenembolie, diffuse alveoläre Blutung',
      'Falle: ARDS ist eine klinische Diagnose – ein Rechtsherzkatheter (Wedge-Druck) ist heute nicht mehr nötig'
    ] }
  ],
  updates: [
    { text: 'Globale Definition 2024 erweitert die Berlin-Kriterien: Diagnose auch mit SpO₂/FiO₂ ≤ 315 (bei SpO₂ ≤ 97 %) und unter High-Flow-Sauerstoff (≥ 30 l/min) ohne Intubation möglich.', ref: 'Globale ARDS-Definition (2024)' },
    { text: 'Die Quelle nennt NIV als Standard bei mildem bis moderatem ARDS. Laut Leitlinien höchstens Versuch bei leichter Hypoxämie unter engmaschiger Überwachung; bei Versagen frühe Intubation, da verzögerte Intubation die Letalität erhöht.', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 2017); ESICM (2023)' },
    { text: 'Bauchlagerung (≥ 16 h/Tag bei paO₂/FiO₂ < 150 mmHg) ist eine der wenigen Maßnahmen mit Letalitätssenkung und fehlt in der Quelle.', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 2017)' }
  ],
  bilder: [
    {titel: "Horovitz-Quotient: Schweregrade", abschnitt: "Schweregrad & Pathophysiologie", text: "Der Quotient setzt den Sauerstoff im arteriellen Blut (paO₂) ins Verhältnis zum eingeatmeten Sauerstoffanteil (FiO₂ als Dezimalzahl). Lungengesunde liegen bei Raumluft um 450. Je weiter der Wert nach links rutscht, desto mehr Blut fließt ungenutzt an kranken Alveolen vorbei (Shunt): ≤ 300 mild, ≤ 200 moderat, ≤ 100 schwer – immer unter einem PEEP von mindestens 5 cmH₂O gemessen.", svg: "<svg viewBox=\"0 0 420 212\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"210\" y=\"16\" text-anchor=\"middle\" class=\"b\">Horovitz-Quotient paO₂/FiO₂ – je kleiner, desto schwerer</text><rect class=\"fbad\" x=\"40.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"75.0\" y=\"58\" text-anchor=\"middle\" class=\"b tbad\">schwer</text><text x=\"75.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">≤ 100</text><rect class=\"fwarn\" x=\"110.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"145.0\" y=\"58\" text-anchor=\"middle\" class=\"b twarn\">moderat</text><text x=\"145.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">101–200</text><rect class=\"fa\" x=\"180.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"215.0\" y=\"58\" text-anchor=\"middle\" class=\"b tac\">mild</text><text x=\"215.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">201–300</text><rect class=\"fp\" x=\"250.0\" y=\"40\" width=\"35.0\" height=\"44\"/><rect class=\"fok\" x=\"285.0\" y=\"40\" width=\"105.0\" height=\"44\"/><text x=\"316.5\" y=\"58\" text-anchor=\"middle\" class=\"b tok\">normal</text><text x=\"316.5\" y=\"74\" text-anchor=\"middle\" class=\"sm\">350–500</text><path class=\"ln\" d=\"M40 84 H398.0\"/><path class=\"ln\" d=\"M390.0 84 L404.0 84\" stroke-width=\"1.5\"/><path class=\"ln\" d=\"M397.7 87.0 L404.0 84 L397.7 81.0\" stroke-width=\"1.5\"/><path class=\"ln thin\" d=\"M40.0 84 v5\"/><text x=\"40.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln thin\" d=\"M110.0 84 v5\"/><text x=\"110.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">100</text><path class=\"ln thin\" d=\"M180.0 84 v5\"/><text x=\"180.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">200</text><path class=\"ln thin\" d=\"M250.0 84 v5\"/><text x=\"250.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">300</text><path class=\"ln thin\" d=\"M320.0 84 v5\"/><text x=\"320.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">400</text><path class=\"ln thin\" d=\"M390.0 84 v5\"/><text x=\"390.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">500</text><text x=\"210\" y=\"118\" text-anchor=\"middle\" class=\"sm\">paO₂ / FiO₂ in mmHg (gemessen bei PEEP ≥ 5 cmH₂O)</text><path class=\"bad\" d=\"M180.0 84 V36\" stroke-width=\"2\"/><circle class=\"tbad\" cx=\"180.0\" cy=\"36\" r=\"4\"/><text x=\"40\" y=\"146\" text-anchor=\"start\" class=\"sm b tbad\">ARDS-Beispiel: paO₂ 120 mmHg ÷ FiO₂ 0,6 = 200 → moderat</text><path class=\"ok\" d=\"M356.4 84 V36\" stroke-width=\"2\"/><circle class=\"tok\" cx=\"356.4\" cy=\"36\" r=\"4\"/><text x=\"40\" y=\"164\" text-anchor=\"start\" class=\"sm b tok\">Lungengesund: paO₂ 95 mmHg ÷ FiO₂ 0,21 ≈ 450 → normal</text><text x=\"40\" y=\"186\" text-anchor=\"start\" class=\"sm tmut\">FiO₂ als Dezimalzahl: Raumluft 0,21 · reiner Sauerstoff 1,0</text><text x=\"40\" y=\"202\" text-anchor=\"start\" class=\"sm tmut\">Letalität steigt mit dem Schweregrad (schwer ca. 40–50 %)</text></svg>"},
    {titel: "Röntgen-Thorax bei ARDS", abschnitt: "Klinik & Diagnostik", text: "Intubierter Patient (Tubus in der Trachea, EKG-Elektroden): beidseits fleckige bis flächige Verschattungen, die weder durch Erguss noch durch Atelektase erklärt sind. Das Herz ist nicht wesentlich vergrößert – ein Hinweis gegen ein kardiales Lungenödem, das per Echo ausgeschlossen wird. Im Verlauf kann die Lunge ganz weiß werden.", quelle: "Wikimedia Commons", lizenz: "Public domain", link: "https://commons.wikimedia.org/wiki/File:Chest_Xray_40_yr_old_male_acute_respiratory_distress_syndrome_as_a_complication_of_murine_typhus._13-1421-F1.jpg", privat: false, src: "data:image/webp;base64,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"}
  ],
  notes: {
    'alveolokapillären Membran': 'Die hauchdünne Wand zwischen Alveole und Kapillare, durch die Sauerstoff ins Blut geht.',
    'Permeabilitätsödem': 'Die Wände sind undicht geworden, eiweißreiche Flüssigkeit läuft in die Alveolen. Anders als beim Herzödem liegt es nicht an hohem Druck.',
    'Surfactantverlust': 'Surfactant ist ein Film in den Alveolen, der verhindert, dass sie zusammenfallen. Fehlt er, kollabieren Alveolen beim Ausatmen.',
    'intrapulmonaler Rechts-links-Shunt': 'Blut fließt an Alveolen vorbei, die mit Flüssigkeit gefüllt oder kollabiert sind, und nimmt dort keinen Sauerstoff auf. Darum hilft mehr Sauerstoff kaum.',
    'Horovitz-Quotient': 'paO₂ geteilt durch den Sauerstoffanteil der Einatemluft (FiO₂). Zeigt, wie gut die Lunge Sauerstoff aufnimmt, egal wie viel man gibt. Gesund etwa 450.',
    'TRALI': 'Transfusionsassoziierte akute Lungeninsuffizienz: Antikörper im Spenderblut lösen in der Lunge des Empfängers ein Permeabilitätsödem aus.',
    '„weiße Lunge“': 'Beide Lungen sind im Röntgen fast komplett weiß, weil fast alle Alveolen mit Flüssigkeit gefüllt sind.',
    'Standardkörpergewicht': '„Ideales“ Gewicht, berechnet aus Größe und Geschlecht. Die Lungengröße hängt von der Körpergröße ab, nicht vom Bauchfett.',
    'Plateaudruck': 'Druck in den Alveolen am Ende der Einatmung, wenn kein Luftstrom mehr fließt. Über 30 cmH₂O werden die Alveolen überdehnt und geschädigt.',
    'Driving Pressure': 'Plateaudruck minus PEEP: der Druck, der für jeden Atemzug aufgewendet wird. Je niedriger, desto schonender.',
    'PEEP': 'Positiver Druck am Ende der Ausatmung. Er hält die Alveolen offen, damit sie nicht bei jedem Atemzug zusammenfallen und wieder aufreißen.',
    'permissive Hyperkapnie': 'Man nimmt ein erhöhtes CO₂ bewusst hin, weil kleine Atemzüge die Lunge schonen. Das ist weniger schädlich als eine Überdehnung der Lunge.',
    'Bauchlagerung': 'In Bauchlage werden die gut durchbluteten Rückenpartien der Lunge besser belüftet. Senkt beim schweren ARDS die Sterblichkeit.',
    'vv-ECMO': 'Veno-venöse ECMO: Blut wird aus einer Vene entnommen, in einer Maschine mit Sauerstoff beladen und zurückgegeben. Die Lunge kann sich ausruhen.',
    'VAP-Prävention': 'Maßnahmen gegen beatmungsassoziierte Pneumonie (Ventilator-Associated Pneumonia): Oberkörper hoch, Mundpflege, Beatmung so kurz wie möglich.',
    'HFNC': 'High-Flow-Nasenkanüle: angewärmter, befeuchteter Sauerstoff mit sehr hohem Fluss über die Nase. Sie entlastet die Atmung etwas.',
    'TACO': 'Transfusionsassoziierte Kreislaufüberladung: zu viel Flüssigkeit durch Transfusion, ein Lungenödem durch Druck (wie bei Herzinsuffizienz).',
    'Fluid Lung': 'Lungenödem durch Überwässerung, weil die Nieren kein Wasser ausscheiden.',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Die Lungenkapillaren werden durchlässig, die Alveolen laufen voll Flüssigkeit, es entsteht eine schwere Hypoxie trotz Sauerstoffgabe.',
    'BAL': 'Bronchoalveoläre Lavage: In der Bronchoskopie wird Kochsalzlösung in ein Lungensegment gespült und wieder abgesaugt; die Flüssigkeit wird auf Zellen und Erreger untersucht.',
    'BGA': 'Blutgasanalyse: misst pO₂, pCO₂, pH, Bikarbonat und Base Excess im (meist arteriellen) Blut.',
    'CAP': 'Community-Acquired Pneumonia, ambulant erworbene Pneumonie: außerhalb des Krankenhauses entstanden (bzw. in den ersten 48 h nach Aufnahme).',
    'COVID-19': 'Coronavirus Disease 2019: die Erkrankung durch das Virus SARS-CoV-2.',
    'CO₂': 'Kohlendioxid: Endprodukt des Stoffwechsels, wird über die Lunge abgeatmet. Steigt es im Blut, ist die Ventilation zu gering.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; deutlich genauer als das Röntgenbild, aber mit höherer Strahlendosis.',
    'FiO₂': 'Inspiratorische Sauerstofffraktion: Anteil von Sauerstoff im eingeatmeten Gas (Raumluft 0,21 = 21 %, reiner Sauerstoff 1,0).',
    'LV': 'Linker Ventrikel (linke Herzkammer).',
    'NIV': 'Nicht-invasive Beatmung: Beatmung über eine dicht sitzende Maske statt über einen Tubus; der Patient bleibt wach und kann sprechen.',
    'NT-proBNP': 'Herzhormon-Vorstufe, die bei Dehnung der Herzkammern freigesetzt wird. Hoch bei Herzinsuffizienz und Rechtsherzbelastung; ein normaler Wert macht eine kardiale Ursache unwahrscheinlich.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Pulsoxymeter (S = Sättigung, p = pulsoxymetrisch). Normal ≥ 94–95 %.',
    'cmH₂O': 'Zentimeter Wassersäule: Druckeinheit in der Beatmung (1 cmH₂O ≈ 0,74 mmHg).'
  },
  flashcards: [
    { q: 'Wie berechnet man den Horovitz-Quotienten?', a: 'paO₂ (mmHg) geteilt durch FiO₂ (als Dezimalzahl).' },
    { q: 'Schweregrade des ARDS nach Berlin-Definition?', a: 'Mild 201–300, moderat 101–200, schwer ≤ 100 mmHg, jeweils bei PEEP ≥ 5 cmH₂O.' },
    { q: 'Häufigste Ursachen eines ARDS?', a: 'Pneumonie und Sepsis.' },
    { q: 'Zeitkriterium der Berlin-Definition?', a: 'Beginn bzw. Verschlechterung innerhalb einer Woche nach bekanntem Auslöser.' },
    { q: 'Ziel-Tidalvolumen bei lungenprotektiver Beatmung?', a: '≤ 6 ml/kg Standardkörpergewicht.' },
    { q: 'Maximaler Plateaudruck bei ARDS?', a: '≤ 30 cmH₂O.' },
    { q: 'Ab welchem Horovitz-Quotienten ist Bauchlage indiziert?', a: '< 150 mmHg, für mindestens 16 Stunden am Stück.' },
    { q: 'Welche Untersuchung grenzt das ARDS vom kardialen Lungenödem ab?', a: 'Echokardiographie (LV-Funktion, Füllungsdrücke), ergänzt durch NT-proBNP.' },
    { q: 'Was ist permissive Hyperkapnie?', a: 'Tolerierter CO₂-Anstieg bei kleinen Tidalvolumina, solange der pH ≥ ca. 7,2 bleibt.' },
    { q: 'Letzte Eskalationsstufe beim therapierefraktären schweren ARDS?', a: 'Venovenöse ECMO in einem ECMO-Zentrum.' }
  ],
  pruefung: [
    { q: 'Was verstehen Sie unter einem ARDS und wie wird es definiert?', a: 'Das ARDS ist ein akutes Lungenversagen durch eine diffuse Schädigung der alveolokapillären Membran mit nicht-kardialem Permeabilitätsödem. Nach der Berlin-Definition beginnt es innerhalb einer Woche nach einem Auslöser, zeigt beidseitige Verschattungen in der Bildgebung, die nicht durch Erguss, Atelektase oder Rundherde erklärt sind, und ist nicht allein durch Herzinsuffizienz oder Überwässerung bedingt. Der Schweregrad richtet sich nach dem Horovitz-Quotienten unter einem PEEP von mindestens 5 cmH₂O: mild 201 bis 300, moderat 101 bis 200 und schwer bis 100 mmHg. Häufigste Ursachen sind Pneumonie und Sepsis.' },
    { q: 'Wie beatmen Sie einen Patienten mit schwerem ARDS?', a: 'Ich beatme lungenprotektiv mit einem Tidalvolumen von höchstens 6 ml pro kg Standardkörpergewicht und halte den Plateaudruck unter 30 cmH₂O, den Driving Pressure möglichst unter 15 cmH₂O. Den PEEP wähle ich eher hoch nach einer FiO₂/PEEP-Tabelle. Eine Hyperkapnie toleriere ich, solange der pH nicht unter etwa 7,2 fällt. Liegt der Horovitz-Quotient unter 150 mmHg, lagere ich den Patienten für mindestens 16 Stunden auf den Bauch. Bei therapierefraktärer Hypoxämie nehme ich früh Kontakt mit einem ECMO-Zentrum auf.' },
    { q: 'Wie unterscheiden Sie ein ARDS von einem kardialen Lungenödem?', a: 'Anamnestisch spricht eine bekannte Herzerkrankung, ein Infarkt oder eine Überwässerung für ein kardiales Ödem, ein Auslöser wie Sepsis oder Pneumonie für ein ARDS. Die wichtigste Untersuchung ist die Echokardiographie: Beim kardialen Lungenödem finden sich eine eingeschränkte linksventrikuläre Funktion, ein relevantes Vitium oder erhöhte Füllungsdrücke. Ein deutlich erhöhtes NT-proBNP und ein rasches Ansprechen auf Diuretika und Nitrate sprechen ebenfalls für eine kardiale Ursache. Radiologisch ist das kardiale Ödem eher zentral betont mit Kerley-B-Linien und Ergüssen, das ARDS eher fleckig-diffus und dorsal betont.' }
  ],
  mcqs: [
    { q: 'Ein beatmeter Patient hat bei FiO₂ 0,5 und PEEP 8 cmH₂O einen paO₂ von 60 mmHg. Wie ist das ARDS einzustufen?', options: ['Kein ARDS', 'Mild', 'Moderat', 'Schwer'], answer: 2, explain: '60 / 0,5 = 120 mmHg → moderat (101–200). Mild wäre 201–300, schwer ≤ 100; „kein ARDS“ ist falsch, da der Quotient unter 300 liegt.' },
    { q: 'Welche Maßnahme senkt beim schweren ARDS nachweislich die Letalität?', options: ['Hohe Tidalvolumina von 10 ml/kg', 'Bauchlagerung für ≥ 16 h', 'Routinemäßige hochdosierte Glukokortikoide', 'Großzügige Volumentherapie'], answer: 1, explain: 'Bauchlagerung (und kleine Tidalvolumina) senken die Letalität. Hohe Tidalvolumina schädigen die Lunge, Glukokortikoide sind nicht routinemäßig empfohlen, eine positive Flüssigkeitsbilanz verschlechtert den Gasaustausch.' }
  ]
});
