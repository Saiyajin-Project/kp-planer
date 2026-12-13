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
