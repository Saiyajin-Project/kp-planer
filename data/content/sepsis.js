STUDY_CONTENT.add({
  units: ['sepsis'],
  title: 'Sepsis',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Sepsis – Prävention, Diagnose, Therapie und Nachsorge (DSG/DIVI, AWMF 079-001, 2018)',
    'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock (SCCM/ESICM 2021)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI, AWMF 001-020, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 315–319', 'Lernkarten S. 190–193', '444 S. 548–549'],
  summary: [
    { h: 'Definition (Sepsis-3)', points: [
      'Sepsis = lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion; Organdysfunktion = akuter Anstieg des SOFA-Scores um ≥ 2 Punkte; der Verdacht auf Infektion genügt',
      'Septischer Schock = Sepsis mit Vasopressorbedarf für MAP ≥ 65 mmHg trotz adäquater Volumengabe und Laktat > 2 mmol/l; Sterblichkeit ca. 40–60 %',
      'SOFA: Lunge (PaO₂/FiO₂), Gerinnung (Thrombozyten), Leber (Bilirubin), Kreislauf (MAP/Katecholamine), ZNS (GCS), Niere (Kreatinin/Urinmenge)',
      'qSOFA (je 1 Punkt): Atemfrequenz ≥ 22/min, RR sys ≤ 100 mmHg, veränderter Bewusstseinszustand (GCS < 15); ≥ 2 Punkte = erhöhtes Sterberisiko',
      'SIRS-Kriterien (Temperatur > 38 °C oder < 36 °C, HF > 90/min, AF > 20/min bzw. PaCO₂ < 32 mmHg, Leukozyten > 12.000 oder < 4.000/µl) sind unspezifisch und kein Bestandteil der aktuellen Definition'
    ] },
    { h: 'Ätiologie & Klinik', points: [
      'Häufigste Foki: Lunge (Pneumonie), Abdomen, Harnwege (Urosepsis), Haut/Weichteile, Katheter/Fremdmaterial, ZNS, Endokarditis',
      'Häufigste Erreger: E. coli, S. aureus, Streptokokken (u. a. Pneumokokken), Klebsiellen, Pseudomonas; selten Pilze',
      'Pathophysiologie: Erregerbestandteile → Zytokinfreisetzung (TNF-α, IL-1, IL-6) → Vasodilatation (NO), Kapillarleck, Gerinnungsaktivierung (DIC), Mikrozirkulationsstörung → Organversagen',
      'Klinik: Fieber/Schüttelfrost oder Hypothermie, Tachykardie, Tachypnoe, Verwirrtheit, Hypotonie, Oligurie, anfangs warme, später marmorierte kalte Haut; Petechien (Waterhouse-Friderichsen bei Meningokokken)',
      'Ältere und Immunsupprimierte oft ohne Fieber – Verwirrtheit oder Sturz können das einzige Zeichen sein'
    ] },
    { h: 'Diagnostik', points: [
      'Mindestens 2 Blutkulturpaare (aerob + anaerob) aus getrennten Punktionen vor der ersten Antibiotikagabe – ohne die Antibiose zu verzögern',
      'Laktat sofort und im Verlauf (Wiederholung bei > 2 mmol/l), BGA, BB (Leukozytose/-penie, Thrombozytopenie), CRP, Procalcitonin (bakterielle Infektion, Verlaufs- und Absetzhilfe), Kreatinin, Bilirubin, Gerinnung (DIC: Thrombozyten ↓, Fibrinogen ↓, AT ↓, D-Dimere ↑)',
      'Fokussuche: Urinstatus/-kultur, Röntgen-Thorax, Abdomensonographie (Harnstau, Cholestase, Abszess, freie Flüssigkeit), CT je nach Verdacht, Echokardiographie (Endokarditis), Liquor (Meningitis), Katheter- und Wundinspektion',
      'Screening auf Stationen z. B. mit qSOFA oder Frühwarnscores (NEWS) – qSOFA allein ist als Screeninginstrument zu wenig sensitiv'
    ] },
    { h: 'Therapie – die erste Stunde', points: [
      'Breite kalkulierte Antibiose i. v. möglichst innerhalb von 1 h (bei Schock sofort): z. B. Piperacillin/Tazobactam 4/0,5 g alle 6–8 h oder Meropenem 1 g alle 8 h, je nach Fokus und Resistenzlage; bei MRSA-Risiko zusätzlich Vancomycin oder Linezolid',
      'Volumen: balancierte Kristalloide, bei Hypotonie oder Laktat ≥ 4 mmol/l initial ca. 30 ml/kgKG innerhalb von 3 h, danach nach Volumenreagibilität; kein HES, Albumin erwägen bei großem Volumenbedarf',
      'Noradrenalin als Vasopressor der ersten Wahl, Ziel-MAP ≥ 65 mmHg (Beginn bei Bedarf über peripheren Zugang möglich); bei steigendem Bedarf zusätzlich Vasopressin; Dobutamin bei septischer Kardiomyopathie',
      'Fokussanierung so früh wie möglich (Ziel innerhalb von 6–12 h): Abszessdrainage, Harnstauentlastung, OP bei Peritonitis, Entfernung infizierter Katheter',
      'Hydrocortison 200 mg/d bei weiter steigendem Vasopressorbedarf (z. B. Noradrenalin ≥ 0,25 µg/kgKG/min über ≥ 4 h)'
    ] },
    { h: 'Weiterbehandlung auf der Intensivstation', points: [
      'Antibiose alle 48–72 h reevaluieren, nach Antibiogramm deeskalieren; Dauer meist 7–10 Tage, kürzer bei rascher Besserung (PCT-gesteuert); β-Lactame ggf. als verlängerte Infusion',
      'Blutzucker: Insulin ab > 180 mg/dl, Ziel 144–180 mg/dl; EK-Transfusion meist ab Hb < 7 g/dl',
      'Thromboseprophylaxe mit niedermolekularem Heparin (bei schwerer Niereninsuffizienz unfraktioniertes Heparin); Stressulkusprophylaxe (PPI) bei Blutungsrisikofaktoren',
      'Frühe enterale Ernährung (innerhalb 48–72 h); lungenprotektive Beatmung bei ARDS; Nierenersatztherapie nur bei klarer Indikation; Bicarbonat nur bei pH ≤ 7,2 mit akutem Nierenversagen erwägen'
    ] },
    { h: 'Komplikationen & Prüfungsfallen', points: [
      'Komplikationen: septische Kardiomyopathie, ARDS, akutes Nierenversagen, septische Enzephalopathie, DIC, Critical-Illness-Polyneuropathie/-Myopathie (distale schlaffe Paresen, Weaning-Versagen; nur Frühmobilisation hilft)',
      'Nachsorge: Post-Sepsis-Syndrom mit kognitiven, psychischen und körperlichen Folgen – Rehabilitation planen',
      'Falle: Blutkulturen nie zur Verzögerung der Antibiose nutzen – Zeit bis zur Antibiose bestimmt die Sterblichkeit',
      'Falle: SIRS ≠ Sepsis; Sepsis setzt eine (vermutete) Infektion mit Organdysfunktion voraus',
      'Falle: CRP steigt verzögert (12–24 h), PCT und IL-6 früher'
    ] }
  ],
  updates: [
    { text: 'qSOFA-Kriterien: Atemfrequenz ≥ 22/min (Lernkarten: „> 22/min“) und RR sys ≤ 100 mmHg; qSOFA soll nicht als alleiniges Screeninginstrument verwendet werden.', ref: 'Surviving Sepsis Campaign (SCCM/ESICM 2021)' },
    { text: 'Stressulkusprophylaxe nicht routinemäßig, sondern nur bei Blutungsrisikofaktoren; Bicarbonat nur bei pH ≤ 7,2 und akutem Nierenversagen.', ref: 'Surviving Sepsis Campaign 2021' },
    { text: 'Kombination mit Fluorchinolon oder Aminoglykosid nicht routinemäßig, sondern bei hohem Risiko multiresistenter Erreger.', ref: 'Surviving Sepsis Campaign 2021' },
    { text: 'Die Begriffe „schwere Sepsis“ und SIRS-basierte Sepsisdefinition sind veraltet (Sepsis-3 seit 2016).', ref: 'S3-Leitlinie Sepsis (AWMF 079-001, 2018)' }
  ],
  flashcards: [
    { q: 'Definition Sepsis nach Sepsis-3?', a: 'Lebensbedrohliche Organdysfunktion (SOFA-Anstieg ≥ 2) durch fehlregulierte Wirtsantwort auf eine Infektion.' },
    { q: 'Kriterien des septischen Schocks?', a: 'Vasopressorbedarf für MAP ≥ 65 mmHg trotz Volumen plus Laktat > 2 mmol/l.' },
    { q: 'Die drei qSOFA-Kriterien?', a: 'AF ≥ 22/min, RR sys ≤ 100 mmHg, veränderter Bewusstseinszustand.' },
    { q: 'Wie viele Blutkulturen vor der Antibiose?', a: 'Mindestens 2 Paare (aerob und anaerob) aus getrennten Punktionen.' },
    { q: 'Zeitziel für die Antibiose?', a: 'Innerhalb von 1 h nach Erkennen der Sepsis bzw. des Schocks.' },
    { q: 'Initiale Volumenmenge bei Sepsis mit Hypotonie?', a: 'Ca. 30 ml/kgKG balancierte Kristalloide in den ersten 3 h, dann nach Reagibilität.' },
    { q: 'Vasopressor der ersten Wahl?', a: 'Noradrenalin, Ziel-MAP ≥ 65 mmHg.' },
    { q: 'Wann Hydrocortison?', a: 'Bei steigendem Vasopressorbedarf im septischen Schock, 200 mg/d.' },
    { q: 'Blutzuckerziel bei Sepsis?', a: '144–180 mg/dl, Insulin ab > 180 mg/dl.' },
    { q: 'Kalkulierte Standardantibiose bei Sepsis unklaren Fokus?', a: 'Piperacillin/Tazobactam oder Meropenem, bei MRSA-Risiko plus Vancomycin/Linezolid.' }
  ],
  pruefung: [
    { q: 'Eine 75-jährige Patientin mit Harnwegsinfekt ist verwirrt, RR 85/50 mmHg, AF 26/min. Wie gehen Sie vor?', a: 'Die Patientin erfüllt alle drei qSOFA-Kriterien, ich gehe von einer Urosepsis mit drohendem septischem Schock aus. Ich lege zwei Zugänge, nehme zwei Blutkulturpaare, Laktat, Labor und Urinkultur ab und gebe innerhalb der ersten Stunde ein Breitspektrumantibiotikum wie Piperacillin/Tazobactam. Parallel infundiere ich balancierte Kristalloide, etwa 30 ml pro kg, und beurteile wiederholt die Reaktion. Bleibt der MAP unter 65 mmHg, starte ich Noradrenalin und verlege auf die Intensivstation. Mit der Sonographie suche ich einen Harnstau, der umgehend entlastet werden muss.' },
    { q: 'Was ist der Unterschied zwischen SIRS und Sepsis?', a: 'SIRS beschreibt eine unspezifische systemische Entzündungsreaktion mit Fieber, Tachykardie, Tachypnoe und Leukozytenveränderung, die auch nicht infektiös auftreten kann, etwa nach Trauma, Verbrennung oder Pankreatitis. Sepsis setzt seit der Sepsis-3-Definition eine vermutete oder gesicherte Infektion mit Organdysfunktion voraus, gemessen am SOFA-Anstieg um mindestens 2 Punkte. SIRS-Kriterien sind daher weder notwendig noch ausreichend für die Diagnose. Sie können aber im Screening noch einen Hinweis geben.' },
    { q: 'Wie überwachen und steuern Sie die Kreislauftherapie bei septischem Schock?', a: 'Ich lege eine arterielle Druckmessung und einen Blasenkatheter und strebe einen MAP von mindestens 65 mmHg an. Ich verfolge Laktat, Urinausscheidung, Rekapillarisierungszeit und Bewusstsein. Volumen gebe ich nur, solange der Patient volumenreagibel ist, geprüft zum Beispiel mit Passive Leg Raising oder Echokardiographie, um eine Überwässerung zu vermeiden. Noradrenalin ist der Vasopressor der ersten Wahl, bei hohem Bedarf ergänze ich Vasopressin und Hydrocortison, bei eingeschränkter Pumpfunktion Dobutamin.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Sepsis ist richtig?', options: ['Ein Erregernachweis ist für die Diagnose zwingend', 'Antibiose erst nach Eintreffen der Blutkulturergebnisse', 'Noradrenalin ist der Vasopressor der ersten Wahl', 'HES ist das Volumenmittel der Wahl'], answer: 2, explain: 'C richtig. A falsch: der Verdacht auf Infektion genügt. B falsch: Antibiose innerhalb 1 h nach Abnahme der Kulturen, nicht nach Ergebnis. D falsch: HES ist bei Sepsis kontraindiziert.' },
    { q: 'Welcher Wert gehört nicht zum qSOFA?', options: ['Atemfrequenz ≥ 22/min', 'Laktat > 2 mmol/l', 'RR sys ≤ 100 mmHg', 'Veränderter Bewusstseinszustand'], answer: 1, explain: 'B richtig: Laktat gehört zur Definition des septischen Schocks, nicht zum qSOFA. A, C und D sind die drei qSOFA-Kriterien.' }
  ]
});
