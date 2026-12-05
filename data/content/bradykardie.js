STUDY_CONTENT.add({
  units: ['bradykardie'],
  title: 'Bradykarde Herzrhythmusstörungen und AV-Block',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'ESC-Leitlinie Herzschrittmacher- und kardiale Resynchronisationstherapie (ESC, 2021)',
    'ERC-Leitlinien Erweiterte lebensrettende Maßnahmen – Bradykardie-Algorithmus (ERC, 2021)'
  ],
  sources: ['Amboss-Zusammenfassung S. 85–88', '444 S. 78–80 (S. 81–82 betreffen Vorhofflimmern)'],
  summary: [
    { h: 'Definition & Ursachen', points: [
      'Bradykardie: Herzfrequenz < 60/min (bei Sportlern und im Schlaf oft physiologisch)',
      'Formen: Sinusknotendysfunktion (Sick-Sinus-Syndrom), SA-Block, AV-Block, bradykardes Vorhofflimmern, Ersatzrhythmen',
      'Kardial: idiopathische Degeneration des Leitungssystems (häufigste Ursache), KHK/Hinterwandinfarkt, Myokarditis, Kardiomyopathie, Amyloidose, nach Herz-OP/TAVI/Ablation',
      'Reversibel: Medikamente (Betablocker, Verapamil/Diltiazem, Digitalis, Amiodaron, Ivabradin), Hyperkaliämie, Hypothyreose, Hypothermie, Hirndruck (Cushing-Reflex), Lyme-Karditis, Vagotonie, Schlafapnoe'
    ] },
    { h: 'Sinusknotendysfunktion', points: [
      'Sick-Sinus-Syndrom: Sinusbradykardie, Sinusarrest, SA-Block, chronotrope Inkompetenz (fehlender Frequenzanstieg unter Belastung)',
      'Bradykardie-Tachykardie-Syndrom: Wechsel von Vorhofflimmern/-flattern und Pausen (typisch Pause nach Ende der Tachykardie)',
      'SA-Block I° im EKG nicht sichtbar · II° Typ Wenckebach (PP-Intervalle verkürzen sich bis zur Pause) / Typ Mobitz (Pause = doppeltes PP-Intervall) · III° kompletter Ausfall → Ersatzrhythmus',
      'Therapie: auslösende Medikamente absetzen; bei Symptomen Schrittmacher (bevorzugt DDD, bei Brady-Tachy-Syndrom erlaubt der Schrittmacher frequenzsenkende Medikamente)'
    ] },
    { h: 'AV-Block', points: [
      'I°: PQ-Zeit > 200 ms, jede P-Welle wird übergeleitet – meist harmlos',
      'II° Typ Wenckebach (Mobitz I): PQ verlängert sich zunehmend bis zum Ausfall eines QRS; meist im AV-Knoten, oft vagal, gute Prognose',
      'II° Typ Mobitz II: plötzlicher QRS-Ausfall bei konstanter PQ-Zeit; infranodal, Gefahr des Übergangs in III° → Schrittmacherindikation',
      '2:1- und höhergradiger AV-Block: jede 2. (oder mehr) P-Welle blockiert',
      'III°: komplette AV-Dissoziation, P und QRS unabhängig; junktionaler Ersatzrhythmus 40–60/min (schmal) bzw. ventrikulärer 20–40/min (breit, prognostisch schlechter)',
      'Klinik: Schwindel, Leistungsknick, Herzinsuffizienz, Synkope; Adams-Stokes-Anfall = rhythmogene Synkope durch Asystolie (Bewusstlosigkeit nach ca. 5–15 s, ggf. Krampf)'
    ] },
    { h: 'Diagnostik', points: [
      '12-Kanal-EKG, Langzeit-EKG, bei seltenen Synkopen Event-Rekorder bzw. implantierbarer Loop-Rekorder',
      'Belastungs-EKG: chronotrope Kompetenz, belastungsinduzierter AV-Block',
      'Labor: Kalium, TSH, Troponin, ggf. Digitalisspiegel, Borrelien-Serologie bei jüngeren Patienten',
      'Echokardiographie (strukturelle Herzerkrankung), ggf. Kardio-MRT; EPU nur in Einzelfällen',
      'Medikamentenanamnese immer zuerst!'
    ] },
    { h: 'Akuttherapie & Schrittmacher', points: [
      'ERC: Instabilitätszeichen = Schock, Synkope, myokardiale Ischämie, schwere Herzinsuffizienz',
      'Instabil: Atropin 0,5 mg i.v., wiederholbar bis max. 3 mg; dann Adrenalin 2–10 µg/min i.v. (alternativ Isoprenalin) oder transkutanes Pacing, danach transvenöser Schrittmacher',
      'Atropin wirkt kaum bei infranodalem Block (Mobitz II, AV-Block III° mit breitem Ersatzrhythmus) und nach Herztransplantation → frühzeitig Pacing',
      'Reversible Ursachen behandeln (Hyperkaliämie: Kalziumglukonat, Insulin-Glukose; Betablocker-Intoxikation: Glukagon; Digitalis: Antikörper)',
      'Schrittmacherindikation (dauerhaft): AV-Block III° und Mobitz II/2:1-infranodal/höhergradig – auch ohne Symptome; symptomatischer Sinusknotendysfunktion oder Mobitz I; alternierender Schenkelblock',
      'Schrittmachercode: 1. Stimulationsort, 2. Wahrnehmungsort, 3. Betriebsart (A/V/D, I = inhibiert); VVI bei permanentem Vorhofflimmern, DDD bei AV-Block mit Sinusrhythmus'
    ] },
    { h: 'Schenkelblöcke & Prüfungsfalle', points: [
      'Kompletter Schenkelblock: QRS ≥ 120 ms; inkomplett 110–119 ms',
      'RSB: rSR‘ (M-Form) in V1/V2, breites S in I und V6; oft harmlos, neu auch bei Lungenembolie',
      'LSB: breites, plumpes R mit Kerbung in I, aVL, V5/V6, tiefes S in V1; meist strukturelle Herzerkrankung; neuer LSB mit Ischämiezeichen → wie STEMI behandeln',
      'Bifaszikulärer Block (RSB + linksanteriorer Hemiblock) + Synkope → an intermittierenden AV-Block III° denken',
      'Falle: AV-Block beim Hinterwandinfarkt meist nodal und oft reversibel; beim Vorderwandinfarkt infranodal und prognostisch ungünstig'
    ] }
  ],
  updates: [
    { text: 'Atropin 0,5 mg i.v. alle 3–5 min bis 3 mg (Quelle: 0,5–1,0 mg); bei Versagen Adrenalin-Infusion oder Pacing.', ref: 'ERC-Leitlinien ALS (2021)' },
    { text: 'Der Atropin-Test zur Diagnose des Sick-Sinus-Syndroms hat heute kaum noch Bedeutung; Diagnose über Langzeit-EKG, Belastungstest und Symptom-Rhythmus-Korrelation.', ref: 'ESC Schrittmacher (2021)' }
  ],
  flashcards: [
    { q: 'EKG-Kriterium des AV-Blocks I°?', a: 'PQ-Zeit > 200 ms, jede P-Welle übergeleitet.' },
    { q: 'Kennzeichen des AV-Blocks II° Typ Wenckebach?', a: 'Zunehmende PQ-Verlängerung bis zum Ausfall eines QRS-Komplexes.' },
    { q: 'Kennzeichen des AV-Blocks II° Typ Mobitz?', a: 'Plötzlicher QRS-Ausfall bei konstanter PQ-Zeit.' },
    { q: 'Warum ist Mobitz II gefährlich?', a: 'Infranodaler Block mit Gefahr des Übergangs in einen AV-Block III° (Asystolie).' },
    { q: 'Frequenz eines ventrikulären Ersatzrhythmus?', a: 'Etwa 20–40/min mit breiten QRS-Komplexen.' },
    { q: 'Was ist ein Adams-Stokes-Anfall?', a: 'Synkope durch rhythmogenen Kreislaufstillstand (z. B. AV-Block III°, Asystolie).' },
    { q: 'Atropin-Dosierung bei instabiler Bradykardie?', a: '0,5 mg i.v., wiederholbar bis maximal 3 mg.' },
    { q: 'Was tun, wenn Atropin nicht wirkt?', a: 'Adrenalin 2–10 µg/min i.v. oder transkutanes Pacing, dann transvenöser Schrittmacher.' },
    { q: 'Welche AV-Blöcke sind auch ohne Symptome eine Schrittmacherindikation?', a: 'AV-Block III° und II° Typ Mobitz (bzw. 2:1 infranodal, höhergradig), sofern nicht reversibel.' },
    { q: 'Schrittmachermodus bei permanentem Vorhofflimmern mit Bradykardie?', a: 'VVI(R).' },
    { q: 'Ab welcher QRS-Breite spricht man von komplettem Schenkelblock?', a: '≥ 120 ms.' }
  ],
  pruefung: [
    { q: 'Ein 80-jähriger Patient wird nach einer Synkope gebracht, Herzfrequenz 32/min, RR 85/50 mmHg. Wie gehen Sie vor?', a: 'Der Patient ist bradykard und instabil, daher handle ich nach dem ERC-Algorithmus. Ich lege ihn an den Monitor mit Defibrillator und Pacing-Funktion, lege einen Zugang, gebe bei Bedarf Sauerstoff und schreibe ein 12-Kanal-EKG, um zum Beispiel einen AV-Block III° zu erkennen. Zuerst gebe ich Atropin 0,5 mg intravenös, wiederholbar bis 3 mg; bei fehlender Wirkung beginne ich eine Adrenalin-Infusion oder ein transkutanes Pacing unter Analgosedierung. Parallel suche ich reversible Ursachen wie Hyperkaliämie, Medikamente wie Betablocker oder Digitalis und einen Infarkt. Anschließend erhält er einen passageren transvenösen und bei fortbestehender Indikation einen permanenten Schrittmacher.' },
    { q: 'Wie unterscheiden Sie die AV-Blockierungen im EKG?', a: 'Beim AV-Block I. Grades ist die PQ-Zeit über 200 ms verlängert, aber jede P-Welle wird übergeleitet. Beim AV-Block II. Grades Typ Wenckebach verlängert sich die PQ-Zeit von Schlag zu Schlag, bis ein QRS-Komplex ausfällt; beim Typ Mobitz bleibt die PQ-Zeit konstant und QRS-Komplexe fallen plötzlich aus. Beim AV-Block III. Grades schlagen Vorhöfe und Kammern unabhängig voneinander; P-Wellen laufen durch, und ein langsamer Ersatzrhythmus übernimmt. Therapeutisch ist der I. Grad und meist auch Wenckebach harmlos, während Mobitz II und der III. Grad einen Schrittmacher erfordern.' },
    { q: 'Ein 75-jähriger Patient mit Hypertonie nimmt Bisoprolol und Verapamil und hat eine Frequenz von 40/min. Woran denken Sie?', a: 'Ich denke an eine medikamentös bedingte Bradykardie, denn die Kombination von Betablocker und Verapamil hemmt den Sinus- und AV-Knoten additiv und ist deshalb ungünstig. Ich prüfe Kreislaufstabilität und Symptome, schreibe ein EKG und bestimme Kalium, Nierenwerte und TSH. Ist der Patient stabil, setze ich zunächst Verapamil ab, reduziere gegebenenfalls den Betablocker und überwache ihn am Monitor. Erst wenn die Bradykardie nach Absetzen fortbesteht, ist eine Schrittmacherindikation zu prüfen.' }
  ]
});
