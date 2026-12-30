STUDY_CONTENT.add({
  units: ["tachykardie"],
  title: "Tachykarde Herzrhythmusstörungen",
  verified: "2026-12-30",
  tiefe: 'voll',
  guidelines: [
    "ESC-Leitlinie Supraventrikuläre Tachykardien (ESC 2019)",
    "ESC-Leitlinie Ventrikuläre Arrhythmien und Prävention des plötzlichen Herztodes (ESC 2022)",
    "ERC-Leitlinien Reanimation – Erweiterte lebensrettende Maßnahmen inkl. Periarrest-Arrhythmien (ERC 2025)",
    "ESC-Leitlinie Vorhofflimmern (ESC/EACTS 2024)"
  ],
  sources: [
    "Amboss-Zusammenfassung S. 89–100",
    "50 EKG-Fälle S. 56–60, 79–80, 111, 126, 130–131, 158–163, 174–175, 180–191, 206–217",
    "EKG-Kurs S. 22–23, 69–70, 99–104, 110–120, 128, 134–137",
    "Last Minute Pharmakologie S. 26, 62–65",
    "Lehrbuch KP Medizin S. 222 (Tachykardie bei Anämie)"
  ],
  lecture: [
    { h: "1. Einführung", html: `<p>Nachtdienst, 2:40 Uhr: „Zimmer 12, Herzfrequenz 180!“ Was tun Sie zuerst? Sie gehen zum Patienten und tasten den Puls.</p>
<p>Eine <b>Tachykardie</b> ist ein Herzschlag über 100/min. Das ist ein Befund, noch keine Diagnose:</p>
<ul><li><b>normal:</b> Sport, Aufregung</li>
<li><b>Antwort des Körpers:</b> Fieber, Blutung, Lungenembolie</li>
<li><b>krankhafter Rhythmus aus dem Herzen:</b> Tachyarrhythmie, das Thema hier</li></ul>
<p class="kt"><b>Merke:</b> Drei Fragen ordnen jede Tachykardie: Stabil oder instabil? QRS schmal oder breit? Regelmäßig oder unregelmäßig?</p>` },
    { h: "2. Grundlagen", html: `<ul><li><b>Normaler Weg:</b> Sinusknoten (60–100/min) → Vorhöfe (P-Welle) → AV-Knoten (PQ-Zeit 120–200 ms) → His-Bündel → Tawara-Schenkel → Kammern (QRS).</li>
<li><b>Schmaler QRS (&lt; 120 ms):</b> Der Impuls kommt von oben und nutzt das schnelle Leitungssystem. Beide Kammern werden fast gleichzeitig erregt.</li>
<li><b>Breiter QRS (≥ 120 ms):</b> Der Impuls entsteht im Kammermuskel und wandert langsam von Zelle zu Zelle.</li>
<li><b>AV-Knoten = Filter:</b> Er lässt nur einen Teil schneller Vorhofimpulse durch und schützt so die Kammern.</li></ul>
<p class="kt"><b>Merke:</b> Schmal = fast immer supraventrikulär. Breit = ventrikulär, bis das Gegenteil bewiesen ist.</p>
<p><b>Warum ist zu schnell schlecht?</b> Die Diastole wird kurz. Die Kammer füllt sich schlechter, das Herzzeitvolumen sinkt. Auch die Herzkranzgefäße werden vor allem in der Diastole durchblutet.</p>
<p class="kt"><b>Merke:</b> Kurze Diastole → weniger Füllung und Koronardurchblutung → Hypotonie, Angina pectoris, Lungenstauung.</p>` },
    { h: "3. Krankheitsverständnis", html: `<p><b>Drei Mechanismen:</b></p>
<ul><li><b>Reentry</b> (am häufigsten): Die Erregung kreist über zwei verschieden schnelle Wege. Ein Kreis lässt sich unterbrechen, deshalb helfen Adenosin, Kardioversion und Ablation.</li>
<li><b>Gesteigerte Automatie:</b> Zellen außerhalb des Sinusknotens feuern selbst, z. B. bei fokaler Vorhoftachykardie.</li>
<li><b>Getriggerte Aktivität:</b> Nachpotenziale lösen neue Schläge aus, z. B. bei langem QT oder Digitalisvergiftung.</li></ul>
<p><b>Die wichtigsten Rhythmen:</b></p>
<ul><li><b>Sinustachykardie:</b> eine Bedarfstachykardie. Der Körper braucht mehr Blutfluss, der schnelle Puls stützt den Kreislauf. Deshalb Ursache behandeln, nicht den Puls senken.</li>
<li><b>Extrasystolen:</b> einzelne vorzeitige Schläge. Aus dem Vorhof (SVES) schmal, aus der Kammer (VES) breit und ohne P-Welle. Beim Herzgesunden meist harmlos.</li>
<li><b>AV-Knoten-Reentrytachykardie (AVNRT):</b> Im AV-Knoten liegen eine langsame und eine schnelle Bahn. Eine Extrasystole startet den Kreis schlagartig. Typisch: junge, herzgesunde Frau.</li>
<li><b>WPW-Syndrom:</b> Das angeborene Kent-Bündel verbindet Vorhof und Kammer am AV-Knoten vorbei. Folge ist die Präexzitation: kurze PQ-Zeit und Delta-Welle.</li>
<li><b>AV-Reentrytachykardie (AVRT):</b> Kreis über AV-Knoten und Kent-Bündel. Meist orthodrom (schmaler QRS), selten antidrom (breiter QRS, sieht aus wie eine VT).</li>
<li><b>Vorhofflattern:</b> Großer Kreis im rechten Vorhof durch den cavotrikuspidalen Isthmus. Der Vorhof schlägt etwa 300/min, der AV-Knoten leitet jeden zweiten Impuls weiter: Kammer 150/min.</li>
<li><b>Ventrikuläre Tachykardie (VT):</b> Meist kreist die Erregung bei KHK um eine Infarktnarbe. Weitere Ursachen: Kardiomyopathie, Myokarditis, Ischämie, Kalium- oder Magnesiummangel. Ab 30 s heißt sie anhaltend.</li>
<li><b>Torsade de pointes:</b> polymorphe VT bei langem QT. Auslöser: Medikamente, Hypokaliämie, Hypomagnesiämie, Bradykardie.</li>
<li><b>Kammerflimmern (VF):</b> Muskelfasern zucken ungeordnet, das Herz wirft nichts aus.</li></ul>
<p class="kt"><b>Merke:</b> Sinustachykardie ist ein Symptom: Ursache suchen (Blutung, Fieber, Lungenembolie, Schmerz).</p>
<p class="kt"><b>Merke:</b> WPW + Vorhofflimmern ist lebensgefährlich: Das Kent-Bündel filtert nicht, es droht Kammerflimmern.</p>
<p class="kt"><b>Merke:</b> Jede anhaltende VT ist ein Notfall. Kammerflimmern ist ein Kreislaufstillstand.</p>` },
    { h: "4. Klinik", html: `<table><tr><th>Symptom</th><th>Warum?</th></tr>
<tr><td>Palpitationen („Herzrasen“, „Stolpern“)</td><td>schnelle, kräftige Schläge; Stolpern = Extrasystole mit Pause</td></tr>
<tr><td>Schwindel, Synkope</td><td>Herzzeitvolumen fällt, das Gehirn bekommt zu wenig Blut</td></tr>
<tr><td>Brustenge</td><td>mehr Sauerstoffbedarf bei kürzerer Diastole</td></tr>
<tr><td>Atemnot</td><td>Blut staut sich in die Lunge</td></tr>
<tr><td>Pulsieren am Hals, danach Harndrang</td><td>typisch AVNRT: Der Vorhof pumpt gegen geschlossene Klappen und schüttet natriuretisches Peptid aus</td></tr></table>
<p class="kt"><b>Merke:</b> Instabil heißt: Schock, Synkope, Myokardischämie oder schwere Herzinsuffizienz. Ein Zeichen reicht.</p>
<p class="kt"><b>Merke:</b> Ein stabiler Blutdruck schließt eine VT nicht aus.</p>` },
    { h: "5. Anamnese", html: `<p>Beim instabilen Patienten erst handeln, dann fragen. Sonst:</p>
<table><tr><th>So fragen Sie</th><th>Worauf es ankommt</th></tr>
<tr><td>„Kam das Herzrasen plötzlich, wie auf Knopfdruck, oder langsam?“</td><td>schlagartig → Reentry; langsam → Sinustachykardie</td></tr>
<tr><td>„Können Sie mir den Takt auf den Tisch klopfen?“</td><td>unregelmäßig → Vorhofflimmern, Extrasystolen</td></tr>
<tr><td>„Hatten Sie Brustschmerz, Atemnot, oder waren Sie bewusstlos?“</td><td>Warnzeichen; Synkope beim Herzkranken → VT</td></tr>
<tr><td>„Kennen Sie solche Anfälle? Können Sie sie durch Pressen stoppen?“</td><td>seit der Jugend → AVNRT, WPW</td></tr>
<tr><td>„Hatten Sie einen Herzinfarkt? Haben Sie einen Defibrillator?“</td><td>Infarktnarbe → VT; Gerät (ICD) auslesen</td></tr>
<tr><td>„Welche Medikamente nehmen Sie? Kaffee, Alkohol, Drogen?“</td><td>Diuretika → Hypokaliämie; Makrolide, Antidepressiva, Sotalol → langes QT; Kokain → SVT, VT</td></tr>
<tr><td>„Fieber? Schwarzer Stuhl? Gewicht verloren, Zittern?“</td><td>Infekt, Blutung, Hyperthyreose</td></tr>
<tr><td>„Ist in Ihrer Familie jemand jung plötzlich gestorben?“</td><td>Ionenkanalerkrankung, Kardiomyopathie</td></tr>
<tr><td>„Wann haben Sie zuletzt gegessen?“</td><td>Kurznarkose möglich?</td></tr></table>
<p class="kt"><b>Merke:</b> Plötzlich an und aus + jung und herzgesund → AVNRT. Alter Infarkt + Synkope → VT.</p>` },
    { h: "6. Körperliche Untersuchung", html: `<ul><li><b>Erster Blick und Vitalzeichen:</b> Blässe, Schweiß, Verwirrtheit, niedriger Blutdruck → Schock, sofort handeln.</li>
<li><b>Puls:</b> eine volle Minute tasten, dabei das Herz abhören. Pulsdefizit → Extrasystolen oder Vorhofflimmern.</li>
<li><b>Halsvenen (45°):</b> gestaut → Herzinsuffizienz. Kanonenwellen → Vorhof und Kammer schlagen getrennt (VT).</li>
<li><b>Herz und Lunge:</b> Geräusch → Klappenfehler. Feuchte Rasselgeräusche → Lungenstauung.</li>
<li><b>Ursache suchen:</b> blasse Schleimhäute (Blutung), Tremor (Hyperthyreose), einseitig dickes Bein (TVT → Lungenembolie).</li></ul>
<p class="kt"><b>Merke:</b> Die Untersuchung zeigt, wie stabil der Patient ist. Die Diagnose stellt das EKG.</p>` },
    { h: "7. Diagnostik", html: `<p><b>12-Kanal-EKG im Anfall</b>, beim stabilen Patienten vor jeder Therapie. Warum? Ist der Anfall vorbei, ist die Diagnose oft verloren. Danach im Sinusrhythmus wiederholen: Delta-Welle? QT?</p>
<p><b>Laut befunden:</b> Frequenz → QRS-Breite → Regelmäßigkeit → P-Wellen → Vergleich mit altem EKG.</p>
<p class="kt"><b>Merke:</b> Beim stabilen Patienten erst EKG, dann Medikament.</p>
<p><b>Breitkomplextachykardie: Was spricht für eine VT?</b></p>
<ul><li>Herzinfarkt oder Herzinsuffizienz in der Vorgeschichte</li>
<li><b>AV-Dissoziation:</b> P-Wellen laufen unabhängig durch (beweisend)</li>
<li>Capture- und Fusionsschläge: Ein Sinusimpuls erreicht die Kammer doch noch (beweisend)</li>
<li>Konkordanz: V1–V6 zeigen alle in dieselbe Richtung</li></ul>
<p class="kt"><b>Merke:</b> Jede Breitkomplextachykardie gilt als VT, bis das Gegenteil bewiesen ist.</p>
<p><b>Adenosin als Test</b> bei schmalem, regelmäßigem QRS: Es blockiert den AV-Knoten für Sekunden. AVNRT und AVRT enden. Vorhofflattern läuft weiter, aber die Flatterwellen werden sichtbar.</p>
<p><b>Weitere Untersuchungen:</b></p>
<ul><li><b>Labor:</b> Kalium, Magnesium (Auslöser), TSH (Hyperthyreose), Troponin (Ischämie), Blutbild (Anämie), Kreatinin, bei Fieber CRP.</li>
<li><b>Herzultraschall (TTE):</b> Pumpfunktion (LVEF), Narbe, Klappen. Das bestimmt Prognose und Medikamentenwahl.</li>
<li><b>Langzeit-EKG, Event- oder Loop-Recorder:</b> wenn der Anfall nie aufgezeichnet wurde.</li>
<li><b>Elektrophysiologische Untersuchung (EPU):</b> Katheter im Herzen finden den Kreis und veröden ihn meist sofort.</li>
<li><b>Nach VT:</b> Koronarangiographie (Ischämie), Kardio-MRT (Narbe, Myokarditis).</li></ul>
<p class="kt"><b>Merke:</b> Immer Kalium, Magnesium, TSH und Herzultraschall; Troponin bei Brustschmerz, VT oder Instabilität.</p>` },
    { h: "8. Differenzialdiagnosen – Nicht verwechseln", html: `<table class="mix"><tr><th>Rhythmus</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td>Sinustachykardie</td><td>normale P vor jedem QRS, Beginn allmählich, Frequenz schwankt</td></tr>
<tr><td>AVNRT</td><td>150–250/min, P im QRS versteckt (Pseudo-r′ in V1)</td></tr>
<tr><td>Orthodrome AVRT</td><td>P kurz nach dem QRS; in Ruhe oft Delta-Welle</td></tr>
<tr><td>Vorhofflattern 2:1</td><td>starr um 150/min, Sägezahnwellen in II, III, aVF</td></tr>
<tr><td>Fokale Vorhoftachykardie</td><td>andersförmige P vor dem QRS, flache Grundlinie</td></tr>
<tr><td>Vorhofflimmern</td><td>völlig unregelmäßig, keine P-Wellen (→ Thema Vorhofflimmern)</td></tr>
<tr><td>Multifokale Vorhoftachykardie</td><td>unregelmäßig, aber mindestens drei P-Formen; schwere Lungenkrankheit</td></tr>
<tr><td>VT</td><td>breit, regelmäßig, AV-Dissoziation</td></tr>
<tr><td>SVT mit Schenkelblock</td><td>breit, aber QRS wie im alten EKG</td></tr>
<tr><td>WPW + Vorhofflimmern</td><td>schnell, breit <b>und</b> unregelmäßig</td></tr>
<tr><td>Torsade de pointes</td><td>QRS-Spitzen drehen sich um die Grundlinie, QT lang</td></tr>
<tr><td>Hyperkaliämie</td><td>plumpe breite QRS, spitze T, flache P; Niereninsuffizienz, ACE-Hemmer → Calcium i.v.</td></tr>
<tr><td>Artefakt</td><td>Patient wach, Puls normal, z. B. beim Zähneputzen</td></tr></table>
<p class="kt"><b>Merke:</b> Starr 150/min → Vorhofflattern 2:1. Schnell, breit und unregelmäßig → WPW mit Vorhofflimmern.</p>` },
    { h: "9. Therapie", html: `<p><b>Reihenfolge (ERC 2025):</b></p>
<ol><li><b>Kein Puls</b> → Reanimation und Defibrillation.</li>
<li><b>Puls, aber instabil</b> → synchronisierte Kardioversion in Kurznarkose (Propofol), bis 3 Schocks. Dann Amiodaron 300 mg über 10–20 min und erneuter Schock.</li>
<li><b>Stabil</b> → EKG, Zugang, Elektrolyte ausgleichen, gezielt behandeln.</li></ol>
<p class="kt"><b>Merke:</b> Erst Puls, dann Stabilität, dann EKG-Diagnose. Instabil mit Puls = kardiovertieren, egal welche Tachykardie.</p>
<p><b>Schmal und regelmäßig (AVNRT, AVRT), stabil:</b></p>
<ol><li><b>Modifiziertes Valsalva-Manöver:</b> halb sitzend 15 s pressen, dann sofort flach legen und Beine 15 s anheben. Der Vagusreiz bremst den AV-Knoten und unterbricht den Kreis.</li>
<li><b>Adenosin</b> 6 mg, dann 12 mg, dann 18 mg. Schnell in die Ellenbeuge, sofort mit 20 ml NaCl nachspülen, denn es wirkt nur Sekunden.</li>
<li><b>Verapamil</b> oder <b>Metoprolol</b> i.v., nie beide zusammen (Asystolie).</li>
<li>Erfolglos: Kardioversion.</li></ol>
<p class="kt"><b>Merke:</b> Pressen → Adenosin 6–12–18 mg → Verapamil oder Betablocker → Kardioversion.</p>
<p><b>Breit oder besonders:</b></p>
<ul><li><b>Stabile VT:</b> Die ESC 2022 bevorzugt die Kardioversion, wenn die Narkose vertretbar ist. Medikament nach ERC: Amiodaron 300 mg über 10–20 min.</li>
<li><b>WPW + Vorhofflimmern:</b> Kardioversion oder Ajmalin. AV-Knoten-Blocker und Amiodaron i.v. sind verboten: Die Impulse laufen sonst ungebremst über das Kent-Bündel.</li>
<li><b>Torsade:</b> Magnesiumsulfat 2 g i.v. über 10 min, Kalium 4,5–5,0 mmol/l, QT-verlängernde Mittel absetzen. Kein Amiodaron, es verlängert das QT.</li></ul>
<p class="kt"><b>Merke:</b> Nie Verapamil bei breitem QRS: Bei einer VT droht der Kreislaufstillstand.</p>
<table><tr><th>Mittel i.v.</th><th>Nicht geben bei</th><th>Nebenwirkungen</th></tr>
<tr><td>Adenosin</td><td>schwerem Asthma, AV-Block II°/III°, WPW + Vorhofflimmern</td><td>Flush, Brustdruck, kurze Asystolie</td></tr>
<tr><td>Verapamil 5 mg langsam</td><td>breitem QRS, WPW, Hypotonie, Herzschwäche mit schlechter Pumpfunktion (HFrEF)</td><td>Hypotonie, AV-Block</td></tr>
<tr><td>Metoprolol 2,5–5 mg, max. 15 mg</td><td>dekompensierter Herzinsuffizienz, schwerem Asthma, AV-Block</td><td>Bradykardie, Hypotonie, Bronchospasmus</td></tr>
<tr><td>Amiodaron</td><td>langem QT, Hyperthyreose, Jodallergie</td><td>Hypotonie, Bradykardie, Venenreizung</td></tr>
<tr><td>Ajmalin 50 mg langsam</td><td>schwerer Herzinsuffizienz, frischem Infarkt</td><td>QRS-Verbreiterung, AV-Block</td></tr></table>
<p><b>Überwachung bei allen:</b> Monitor, Blutdruck, laufender EKG-Streifen, Defibrillator am Bett.</p>
<p><b>Langfristig:</b></p>
<ul><li><b>AVNRT, WPW, typisches Flattern:</b> Katheterablation, weil sie den Kreis dauerhaft unterbricht. Bei Flattern gelten dieselben Regeln wie bei Vorhofflimmern: Antikoagulation nach CHA₂DS₂-VA, TEE vor Kardioversion.</li>
<li><b>VT, überlebtes Kammerflimmern:</b> Ursache behandeln, Betablocker, ICD bei fehlender reversibler Ursache.</li></ul>` },
    { h: "10. Klinischer Ablauf in Deutschland", html: `<ol><li><b>Triage:</b> Die Pflege der Zentralen Notaufnahme (ZNA) stuft nach dem Manchester-Triage-System (MTS) ein und schreibt ein EKG. Sie befunden es sofort.</li>
<li><b>Nach ABCDE einschätzen, dann anordnen:</b> „Bitte Monitor, Defi-Elektroden, großer Zugang in die Ellenbeuge, Blutentnahme mit Kalium, Magnesium, TSH und Troponin.“</li>
<li><b>Aufklären vor Adenosin:</b> „Gleich spüren Sie für wenige Sekunden Druck in der Brust und Hitze. Das geht sofort vorbei.“</li>
<li><b>Oberarzt anrufen</b> (nachts den „Hintergrund“) nach SBAR: bei Instabilität, breitem QRS, vor Kardioversion oder Antiarrhythmikum und bei Unsicherheit.</li>
<li><b>Verbleib:</b> AVNRT beendet, herzgesund, Labor unauffällig → oft nach Hause. VT, Synkope oder WPW + Vorhofflimmern → Chest Pain Unit, Überwachungsstation (IMC) oder Intensivstation (ITS).</li>
<li><b>Dokumentieren:</b> EKG-Befund, Dosis, Uhrzeit, Ergebnis, Aufklärung, Rücksprache. Details regelt der Hausstandard (SOP).</li>
<li><b>Streifen aufheben:</b> Anfalls- und Terminierungsstreifen gehören in Akte und Arztbrief, die Rhythmologie braucht sie für die EPU.</li></ol>
<p class="kt"><b>Merke:</b> Instabil, breit, Kardioversion oder Unsicherheit = Oberarzt sofort informieren.</p>` },
    { h: "11. Komplikationen und Notfälle", html: `<table><tr><th>Situation</th><th>Was Sie tun</th></tr>
<tr><td>Kammerflimmern, pulslose VT</td><td>Hilfe rufen, 30:2, sofort defibrillieren (→ Thema Reanimation)</td></tr>
<tr><td>Kammerflimmern nach Kardioversion (Schock in die T-Welle)</td><td>sofort unsynchronisiert defibrillieren</td></tr>
<tr><td>Kollaps nach Verapamil</td><td>an VT denken: kardiovertieren, Calcium i.v., Volumen</td></tr>
<tr><td>Asystolie nach Adenosin</td><td>meist nach Sekunden vorbei; hält sie an: Thoraxkompression</td></tr>
<tr><td>Tachykardiomyopathie</td><td>Frequenz oder Rhythmus kontrollieren, die Pumpfunktion erholt sich oft</td></tr></table>
<p class="kt"><b>Merke:</b> Vor der Kardioversion „Sync“ drücken und die R-Zacken-Markierung prüfen. Defibrilliert wird ohne Sync.</p>` },
    { h: "12. Kenntnisprüfung", html: `<p><b>„Wie gehen Sie vor?“</b> So beginnen Sie: „Zuerst prüfe ich Puls und Stabilität, also Schock, Synkope, Ischämie und Herzinsuffizienz. Ist der Patient stabil, schreibe ich ein 12-Kanal-EKG und beurteile QRS-Breite, Regelmäßigkeit und P-Wellen.“</p>
<p><b>Beliebte Fragen:</b> VT oder SVT mit Schenkelblock? Kardioversion oder Defibrillation? Wie geben Sie Adenosin? Warum kein Verapamil bei WPW mit Vorhofflimmern?</p>
<p class="kt"><b>Merke:</b> Drei schwere Fehler: Verapamil bei breitem QRS, AV-Knoten-Blocker bei WPW + Vorhofflimmern, Betablocker gegen eine Sinustachykardie bei Blutung.</p>` },
    { h: "Abkürzungen", html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfall-Untersuchungsschema)</dd><dt>AV</dt><dd>atrioventrikulär</dd><dt>AVNRT</dt><dd>AV-Knoten-Reentrytachykardie</dd><dt>AVRT</dt><dd>atrioventrikuläre Reentrytachykardie (über Zusatzbahn)</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>EPU</dt><dd>elektrophysiologische Untersuchung</dd><dt>ERC</dt><dd>European Resuscitation Council</dd><dt>ESC</dt><dd>European Society of Cardiology</dd><dt>HFrEF</dt><dd>Herzinsuffizienz mit reduzierter Ejektionsfraktion</dd><dt>ICD</dt><dd>implantierbarer Kardioverter-Defibrillator</dd><dt>IMC</dt><dd>Intermediate Care (Überwachungsstation)</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>KHK</dt><dd>koronare Herzkrankheit</dd><dt>LVEF</dt><dd>linksventrikuläre Ejektionsfraktion</dd><dt>MTS</dt><dd>Manchester-Triage-System</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation</dd><dt>SOP</dt><dd>Standard Operating Procedure (Hausstandard)</dd><dt>SVES</dt><dd>supraventrikuläre Extrasystole</dd><dt>SVT</dt><dd>supraventrikuläre Tachykardie</dd><dt>TEE</dt><dd>transösophageale Echokardiographie</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd><dt>TTE</dt><dd>transthorakale Echokardiographie</dd><dt>VES</dt><dd>ventrikuläre Extrasystole</dd><dt>VF</dt><dd>Kammerflimmern (ventricular fibrillation)</dd><dt>VT</dt><dd>ventrikuläre Tachykardie</dd><dt>WPW</dt><dd>Wolff-Parkinson-White-Syndrom</dd><dt>ZNA</dt><dd>Zentrale Notaufnahme</dd></dl>` }
  ],
  summary: [
    {"h":"Definition & Einteilung","points":["Tachykardie = Herzfrequenz > 100/min; supraventrikulär (Ursprung oberhalb der His-Bündel-Bifurkation, meist schmaler QRS < 120 ms) vs. ventrikulär (breiter QRS ≥ 120 ms)","Regelmäßig: Sinustachykardie, AVNRT, AVRT, Vorhofflattern mit fester Überleitung, VT; unregelmäßig: Vorhofflimmern, Flattern mit wechselnder Überleitung, multifokale Vorhoftachykardie, polymorphe VT","Mechanismen: Reentry (häufigste), gesteigerte/abnorme Automatie, getriggerte Aktivität","Folge: verkürzte Diastole → weniger Füllung und Koronarperfusion → Angina pectoris, Dyspnoe, Schwindel, Synkope, Hypotonie bis Schock","Sinustachykardie ist keine Rhythmusstörung, sondern ein Symptom (Fieber, Blutung, Lungenembolie, Schmerz, Hyperthyreose) → Ursache behandeln"]},
    {"h":"Extrasystolen","points":["SVES: vorzeitige, deformierte P-Welle, schmaler QRS; junktional: retrograde (negative) P-Welle vor, im oder nach QRS; meist keine kompensatorische Pause (Sinusknoten wird zurückgesetzt); bei Herzgesunden keine Therapie","VES: vorzeitiger breiter QRS ohne vorausgehende P-Welle, meist kompensatorische Pause; Ursprung rechtsventrikulär → linksschenkelblockartig, linksventrikulär → rechtsschenkelblockartig; monomorph (monotop) oder polymorph (polytop → eher strukturelle Herzerkrankung)","Bigeminus = jede Normalaktion gefolgt von einer VES; Couplet = 2, Triplet = 3 VES in Folge; ≥ 3 VES mit > 100/min = nicht anhaltende VT","Ursachen: Hypokaliämie/-magnesiämie, Digitalis, KHK, Myokarditis, Kardiomyopathie; Therapie: Ursache beseitigen, bei Beschwerden Betablocker, bei hoher VES-Last ggf. Ablation"]},
    {"h":"Supraventrikuläre Tachykardien","points":["AVNRT: häufigste paroxysmale SVT, oft junge Frauen; plötzlicher Beginn/Ende, 150–250/min, schmaler QRS, P-Welle meist im QRS verborgen","AVRT/WPW: akzessorische Bahn (Kent-Bündel); im Sinusrhythmus kurze PQ-Zeit < 120 ms + Delta-Welle; orthodrom (über AV-Knoten antegrad) = schmaler QRS, antidrom = breiter QRS","Vorhofflattern (typisch: Reentry um die Trikuspidalklappe): Sägezahn-Flatterwellen in II, III, aVF, Vorhoffrequenz 250–350/min, oft 2:1-Überleitung → Kammer ~150/min","Flattern: Antikoagulation wie bei VHF; Therapie der Wahl zur Rhythmuskontrolle = Katheterablation des cavotrikuspidalen Isthmus","Fokale Vorhoftachykardie: andersförmige P vor jedem QRS, flache Grundlinie; multifokale (≥ 3 P-Formen, unregelmäßig) bei schwerer Lungenerkrankung – keine Kardioversion"]},
    {"h":"Akuttherapie SVT (schmale QRS-Tachykardie)","points":["Instabil (Schock, Synkope, Ischämie, akute Herzinsuffizienz): synchronisierte Kardioversion in Analgosedierung","Stabil: 12-Kanal-EKG, dann vagale Manöver (modifiziertes Valsalva-Manöver: Pressen, dann Flachlagerung mit Beinanheben; Karotissinusmassage nur ohne Strömungsgeräusch)","Adenosin 6 mg als schneller i.v.-Bolus mit Nachspülen, bei Bedarf 12 mg, dann 18 mg (Monitor, Defibrillator bereit; Patient vorwarnen: kurzes Druck-/Flush-Gefühl)","Alternativ Verapamil oder Betablocker i.v.; Langzeit: Katheterablation (AVNRT/AVRT, Erfolgsrate > 95 %)","Präexzitiertes Vorhofflimmern (WPW + VHF, unregelmäßige breite Komplexe): keine AV-Knoten-Blocker (Adenosin, Verapamil, Diltiazem, Digitalis, Betablocker) → Kardioversion bzw. Ajmalin"]},
    {"h":"Ventrikuläre Tachykardie","points":["VT: ≥ 3 konsekutive Kammerkomplexe mit > 100/min, QRS ≥ 120 ms; anhaltend ≥ 30 s (oder vorher beendet wegen Instabilität), nicht anhaltend < 30 s","Häufigste Ursache: KHK/Infarktnarbe (Reentry), außerdem Kardiomyopathien, Myokarditis, Elektrolytstörungen, Medikamente","Hinweise auf VT bei Breitkomplextachykardie: AV-Dissoziation, Fusions-/Capture-Schläge, Konkordanz in V1–V6; jede Breitkomplextachykardie bis zum Beweis des Gegenteils als VT behandeln","Instabil mit Puls: synchronisierte Kardioversion (bis 3 Versuche), danach Amiodaron 300 mg i.v. über 10–20 min; stabil: Kardioversion oder Amiodaron","Torsade de pointes: polymorphe VT mit um die Grundlinie drehender QRS-Achse bei langem QT; Magnesiumsulfat 2 g i.v., Kalium hochnormal, QT-verlängernde Medikamente absetzen","Pulslos = Reanimation und Defibrillation; Prophylaxe: Betablocker, Revaskularisation, ICD, Ablation"]},
    {"h":"Kammerflattern/-flimmern & Reanimation","points":["Kammerflattern ~250–320/min, haarnadelartige Sinuswellen; Kammerflimmern > 320/min, keine abgrenzbaren QRS → funktioneller Herzstillstand","ERC: 30:2, Defibrillation sofort (biphasisch ≥ 150 J), Pausen minimieren","Adrenalin 1 mg i.v./i.o. nach dem 3. Schock, dann alle 3–5 min; Amiodaron 300 mg nach dem 3. Schock, 150 mg nach dem 5. Schock","Reversible Ursachen (4 H, HITS) behandeln; nach überlebtem Kammerflimmern ohne reversible Ursache ICD (Sekundärprophylaxe)"]},
    {"h":"Prüfungsfalle","points":["Kardioversion immer R-Zacken-synchronisiert, Defibrillation unsynchronisiert (bei VF gibt es keine R-Zacke)","Verapamil bei Breitkomplextachykardie kann bei VT zum Kreislaufkollaps führen – nie „auf Verdacht SVT mit Schenkelblock“ geben","Verapamil/Diltiazem nicht mit i.v.-Betablocker kombinieren (AV-Block, Asystolie)","Adenosin ist bei schwerem Asthma bronchiale relativ kontraindiziert","Bei präexzitiertem Vorhofflimmern ist auch Amiodaron i.v. ungeeignet; bei Torsade kein Amiodaron (verlängert QT)"]}
  ],
  updates: [
    {"text":"Adenosin-Startdosis 6 mg (dann 12 mg, ggf. 18 mg) statt 3 mg; 3 mg nur über zentralen Zugang oder bei Herztransplantierten/Dipyridamol.","ref":"ESC 2019 SVT; ERC 2025"},
    {"text":"Definition der VT: Frequenz > 100/min (nicht > 120/min); Salve/nsVT = ≥ 3 konsekutive VES.","ref":"ESC 2022 Ventrikuläre Arrhythmien"},
    {"text":"Amiodaron bei VT mit Puls 300 mg über 10–20 min (nicht als Bolus) – der Bolus von 300 mg gilt nur für die Reanimation bei schockrefraktärem Kammerflimmern.","ref":"ERC 2025"},
    {"text":"Typisches Vorhofflattern: Katheterablation ist die Rhythmuskontrolle der ersten Wahl, Antiarrhythmika (Amiodaron, Sotalol) nachrangig.","ref":"ESC 2019 SVT"},
    {"text":"Stabile, gut vertragene VT: ESC empfiehlt zuerst die elektrische Kardioversion (wenn Narkose vertretbar); Amiodaron i.v. ist medikamentös nur noch nachrangig – ältere Quellen nennen Amiodaron als Standard.","ref":"ESC 2022 Ventrikuläre Arrhythmien"},
    {"text":"Präexzitiertes Vorhofflimmern: Amiodaron i.v. wird nicht mehr empfohlen (kann über die Zusatzbahn beschleunigen); Mittel sind Kardioversion bzw. Klasse-I-Antiarrhythmika (in Deutschland Ajmalin).","ref":"ESC 2019 SVT"},
    {"text":"VT-Definition: ab 3 aufeinanderfolgenden Kammerkomplexen (manche EKG-Lehrbücher nennen 6).","ref":"ESC 2022 Ventrikuläre Arrhythmien"}
  ],
  notes: {
    "His-Bündel-Bifurkation": "Aufteilungsstelle des His-Bündels in die Tawara-Schenkel; Rhythmen oberhalb davon gelten als supraventrikulär.",
    "Reentry": "Kreisende Erregung: ein Impuls läuft über zwei Bahnen mit unterschiedlicher Leitung im Kreis und erregt das Herz immer wieder.",
    "getriggerte Aktivität": "Nachpotenziale nach einer Erregung, die neue Schläge auslösen (z. B. bei Digitalisvergiftung oder langem QT).",
    "kompensatorische Pause": "Nach einer VES fällt der nächste Sinusschlag in die Refraktärzeit; die Pause dauert so lange, dass der Rhythmus danach im alten Takt weiterläuft.",
    "polytop": "VES mit unterschiedlicher Form, also aus verschiedenen Ursprungsorten; spricht eher für ein krankes Herz.",
    "Bigeminus": "Auf jeden normalen Schlag folgt eine Extrasystole; der Puls kann dadurch halbiert wirken.",
    "Couplet": "Zwei Extrasystolen direkt hintereinander.",
    "Kent-Bündel": "Zusätzliche Muskelbrücke zwischen Vorhof und Kammer beim WPW-Syndrom; leitet ohne Verzögerung des AV-Knotens.",
    "Delta-Welle": "Träger, schräger Anstieg am QRS-Beginn: ein Teil der Kammer wird vorzeitig über die zusätzliche Bahn erregt.",
    "orthodrom": "Kreiserregung geht über den AV-Knoten zur Kammer und über die Zusatzbahn zurück; QRS daher schmal.",
    "antidrom": "Kreiserregung läuft über die Zusatzbahn zur Kammer und über den AV-Knoten zurück; QRS breit.",
    "Sägezahn-Flatterwellen": "Regelmäßige Vorhofwellen ohne flache Grundlinie, die wie Sägezähne aussehen.",
    "cavotrikuspidalen Isthmus": "Gewebebrücke zwischen unterer Hohlvene und Trikuspidalklappe, durch die das typische Vorhofflattern kreist; dort verödet die Ablation die Kreisbahn.",
    "synchronisierte Kardioversion": "Elektroschock, der genau auf die R-Zacke abgegeben wird, damit er nicht in die verletzliche Phase der T-Welle fällt und Kammerflimmern auslöst.",
    "modifiziertes Valsalva-Manöver": "Pressen gegen Widerstand, dann sofort Flachlagern mit angehobenen Beinen; reizt den Vagus stärker und beendet viele AVNRT.",
    "Karotissinusmassage": "Druck auf die Gabel der Halsschlagader aktiviert den Vagus und bremst den AV-Knoten; nicht bei Strömungsgeräusch (Schlaganfallgefahr).",
    "Adenosin": "Blockiert den AV-Knoten für wenige Sekunden; unterbricht Kreiserregungen über den AV-Knoten und macht Flatterwellen sichtbar.",
    "Präexzitiertes Vorhofflimmern": "Vorhofflimmern bei WPW: die Zusatzbahn leitet ungebremst in die Kammer; es droht Kammerflimmern.",
    "Ajmalin": "Natriumkanalblocker, der die akzessorische Bahn hemmt; Mittel bei präexzitiertem Vorhofflimmern.",
    "Fusions-/Capture-Schläge": "Einzelne schmale Schläge in einer Breitkomplextachykardie, weil ein Sinusimpuls die Kammer doch noch (teil)erreicht; beweisen eine VT.",
    "Konkordanz": "Alle Brustwandableitungen V1–V6 zeigen in dieselbe Richtung (alle positiv oder alle negativ); Hinweis auf VT.",
    "Torsade de pointes": "Polymorphe VT, deren QRS-Spitzen sich um die Grundlinie drehen; entsteht bei verlängertem QT.",
    "Breitkomplextachykardie": "Tachykardie mit QRS ≥ 120 ms; meist VT, seltener SVT mit Schenkelblock.",
    "4 H": "Reversible Ursachen des Kreislaufstillstands: Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie und andere Elektrolytstörungen, Hypo-/Hyperthermie.",
    "HITS": "Weitere reversible Ursachen: Herzbeuteltamponade, Intoxikation, Thrombose (Lungenembolie/Koronar), Spannungspneumothorax.",
    "AVNRT": "AV-Knoten-Reentrytachykardie: Kreiserregung innerhalb des AV-Knotens über eine schnelle und eine langsame Bahn.",
    "AVRT": "Atrioventrikuläre Reentrytachykardie: Kreiserregung über AV-Knoten und eine zusätzliche Leitungsbahn (WPW).",
    "SVES": "Supraventrikuläre Extrasystole: vorzeitiger Schlag aus dem Vorhof oder AV-Knoten.",
    "VES": "Ventrikuläre Extrasystole: vorzeitiger Schlag aus der Kammer, mit breitem QRS.",
    "SVT": "Supraventrikuläre Tachykardie: schneller Rhythmus mit Ursprung oberhalb der Kammern, meist schmaler QRS.",
    "AV": "Atrioventrikulär = zwischen Vorhof und Kammer. Gemeint sind z. B. der AV-Knoten (Schaltstelle der Erregung) oder die AV-Klappen (Mitral- und Trikuspidalklappe).",
    "EKG": "Elektrokardiogramm: zeichnet die elektrische Erregung des Herzens auf.",
    "ERC": "European Resuscitation Council: europäischer Rat, der die Leitlinien zur Reanimation und Notfalltherapie von Rhythmusstörungen herausgibt.",
    "ICD": "Implantierbarer Kardioverter-Defibrillator: erkennt lebensgefährliche Kammerrhythmusstörungen und beendet sie durch Überstimulation oder Schock.",
    "KHK": "Koronare Herzkrankheit: Atherosklerose der Herzkranzgefäße mit Durchblutungsstörung des Herzmuskels.",
    "12-Kanal-EKG": "Standard-EKG mit 12 Ableitungen (6 Extremitäten-, 6 Brustwandableitungen); erst damit lassen sich Ischämien örtlich zuordnen und Rhythmusstörungen sicher beurteilen.",
    "PQ": "PQ-Zeit: Strecke vom Beginn der P-Welle bis zum QRS, entspricht der Überleitung vom Vorhof zur Kammer (normal 120–200 ms).",
    "QRS": "QRS-Komplex: Ausschlag im EKG, der die Erregung der Kammern zeigt. Normal schmal (< 120 ms); breit bei Schenkelblock oder Ursprung in der Kammer.",
    "QT": "QT-Zeit: vom Beginn von Q bis zum Ende von T, entspricht Erregung und Rückbildung der Kammern. Ist sie verlängert, drohen Torsade-de-pointes-Tachykardien.",
    "RR": "Blutdruck (nach Riva-Rocci, dem Erfinder der Manschettenmessung). Im EKG steht „RR-Abstand“ dagegen für den Abstand zweier R-Zacken.",
    "VF": "Ventricular Fibrillation = Kammerflimmern: völlig ungeordnete Kammererregung ohne Auswurf, funktionell ein Kreislaufstillstand.",
    "VHF": "Vorhofflimmern: ungeordnete Erregung der Vorhöfe mit unregelmäßigem Puls; Hauptgefahr sind Gerinnsel im Vorhofohr und Schlaganfälle.",
    "VT": "Ventrikuläre Tachykardie: schnelle Rhythmusstörung mit Ursprung in der Kammer, im EKG mit breiten QRS-Komplexen. Kann in Kammerflimmern übergehen.",
    "WPW": "Wolff-Parkinson-White-Syndrom: angeborene zusätzliche Leitungsbahn zwischen Vorhof und Kammer, die den AV-Knoten umgeht. Ermöglicht kreisende Erregungen und gefährlich schnelle Überleitung bei Vorhofflimmern.",
    "aVF": "Extremitätenableitung „augmented Voltage Foot“: blickt von unten auf die Hinterwand (inferior), zusammen mit II und III.",
    "Tachyarrhythmie": "Oberbegriff für zu schnelle Herzrhythmusstörungen, die vom Herzen selbst ausgehen.",
    "Sinusknoten": "Natürlicher Taktgeber im rechten Vorhof nahe der oberen Hohlvene; gibt normal 60–100 Impulse pro Minute.",
    "Tawara-Schenkel": "Rechter und linker Schenkel des Reizleitungssystems unterhalb des His-Bündels; ein Ausfall (Schenkelblock) macht den QRS breit.",
    "Herzzeitvolumen": "Blutmenge, die das Herz pro Minute auswirft: Schlagvolumen mal Herzfrequenz (normal etwa 5 l/min).",
    "Bedarfstachykardie": "Schneller Sinusrhythmus als Antwort des Körpers auf einen erhöhten Bedarf, z. B. bei Fieber, Blutung oder Schmerz.",
    "Slow-Fast-Typ": "Häufigste AVNRT-Form: Hin über die langsame, zurück über die schnelle AV-Knoten-Bahn.",
    "Präexzitation": "Vorzeitige Erregung eines Teils der Kammer über eine Zusatzbahn, sichtbar als kurze PQ-Zeit und Delta-Welle.",
    "multifokale Vorhoftachykardie": "Mehrere Herde im Vorhof feuern abwechselnd: wechselnde P-Wellen, unregelmäßiger Rhythmus; typisch bei schwerer Lungenerkrankung.",
    "Infarktnarbe": "Bindegewebe nach Herzinfarkt; leitet nicht und schafft mit dem langsam leitenden Rand die Kreisbahn für eine VT.",
    "Palpitationen": "Fachbegriff für unangenehm wahrgenommenen Herzschlag: Herzrasen, Herzklopfen oder Herzstolpern.",
    "Kanonenwellen": "Große Pulswellen in der Halsvene, wenn der Vorhof gegen die geschlossene Klappe pumpt; Zeichen der AV-Dissoziation.",
    "Pulsdefizit": "Am Herzen werden mehr Schläge gehört als am Handgelenk getastet: zu frühe Schläge werfen zu wenig Blut für eine tastbare Pulswelle aus.",
    "AV-Dissoziation": "Vorhöfe und Kammern schlagen unabhängig voneinander; bei einer Breitkomplextachykardie beweisend für eine VT.",
    "aberrante Leitung": "Ein supraventrikulärer Impuls trifft einen Tawara-Schenkel noch refraktär an und wird schenkelblockartig breit geleitet.",
    "Loop-Recorder": "Kleiner EKG-Speicher, der unter die Haut gesetzt wird und bis zu 3 Jahre den Rhythmus aufzeichnet.",
    "Ablation": "Gezieltes Veröden von Herzgewebe über einen Katheter (Hochfrequenzstrom oder Kälte), um eine Kreisbahn oder einen Herd zu unterbrechen.",
    "Isoprenalin": "Betamimetikum, das die Herzfrequenz anhebt; wird bei Torsade mit Bradykardie vorsichtig eingesetzt.",
    "Propofol": "Kurz wirksames Narkosemittel; für Kardioversionen ideal, senkt aber den Blutdruck.",
    "Esmolol": "Betablocker mit sehr kurzer Wirkdauer (Halbwertszeit etwa 9 min), über Perfusor gut steuerbar.",
    "Landiolol": "Sehr kurz wirksamer, hoch β1-selektiver Betablocker zur i.v.-Frequenzsenkung.",
    "Elektrischer Sturm": "Drei oder mehr Episoden von VT oder Kammerflimmern bzw. ICD-Auslösungen innerhalb von 24 Stunden.",
    "Tachykardiomyopathie": "Herzschwäche durch dauerhaft zu schnellen Puls; bildet sich nach Frequenz- oder Rhythmuskontrolle oft zurück.",
    "Hintergrund": "Im Klinikjargon der diensthabende Oberarzt, der nachts von zu Hause aus erreichbar ist.",
    "Chest Pain Unit": "Spezielle Überwachungseinheit für Patienten mit Brustschmerz oder Rhythmusstörungen, meist an die Kardiologie angeschlossen.",
    "Brugada-Kriterien": "Stufenschema zur Unterscheidung VT/SVT bei breitem QRS anhand der Brustwandableitungen (z. B. fehlender RS-Komplex, RS-Intervall > 100 ms, AV-Dissoziation).",
    "ABCDE": "Notfall-Untersuchungsschema: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (Neurologie), Exposure (Rest des Körpers).",
    "AED": "Automatischer externer Defibrillator: erkennt selbst, ob ein schockbarer Rhythmus vorliegt, und leitet auch Laien an.",
    "EPU": "Elektrophysiologische Untersuchung: Katheter im Herzen leiten Signale ab und lösen Rhythmusstörungen gezielt aus, um sie zu lokalisieren und meist gleich zu abladieren.",
    "ESC": "European Society of Cardiology: europäische Fachgesellschaft, deren Leitlinien in Deutschland meist übernommen werden.",
    "FBI": "Merkwort „fast, broad, irregular“ (schnell, breit, unregelmäßig) für Vorhofflimmern über eine Zusatzbahn beim WPW-Syndrom.",
    "HFrEF": "Herzinsuffizienz mit reduzierter Ejektionsfraktion (LVEF unter 50 %, ESC 2026; früher ≤ 40 %).",
    "IMC": "Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation.",
    "ITS": "Intensivstation.",
    "LVEF": "Linksventrikuläre Ejektionsfraktion: Anteil des Kammerblutes, der pro Schlag ausgeworfen wird (normal ≥ 50 %).",
    "MTS": "Manchester-Triage-System: fünfstufige Ersteinschätzung der Dringlichkeit in der Notaufnahme (rot bis blau).",
    "SBAR": "Gesprächsschema für Übergaben und Telefonate: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).",
    "SOP": "Standard Operating Procedure: schriftliche Arbeitsanweisung (Hausstandard) einer Klinik.",
    "TEE": "Transösophageale Echokardiographie: Ultraschall über die Speiseröhre, zeigt z. B. Thromben im Vorhofohr.",
    "TSH": "Thyreoidea-stimulierendes Hormon: Suchtest für Schilddrüsenfunktionsstörungen.",
    "TTE": "Transthorakale Echokardiographie: Herzultraschall von außen über den Brustkorb.",
    "ACE": "Angiotensin-Converting-Enzyme; ACE-Hemmer (z. B. Ramipril) senken den Blutdruck und erhöhen das Kalium.",
    "CHA₂DS₂-VA": "Score für das Schlaganfallrisiko bei Vorhofflimmern und -flattern (Herzinsuffizienz, Hypertonie, Alter, Diabetes, Schlaganfall, Gefäßerkrankung).",
    "COPD": "Chronisch obstruktive Lungenerkrankung, meist durch Rauchen.",
    "CRP": "C-reaktives Protein: Entzündungswert im Blut.",
    "HF": "Herzfrequenz (Schläge pro Minute).",
    "Long-QT": "Long-QT-Syndrom: angeborene oder erworbene Verlängerung der QT-Zeit mit Gefahr von Torsade de pointes.",
    "NaCl": "Natriumchlorid: Kochsalzlösung (0,9 %) zum Nachspülen und als Infusion.",
    "QTc": "Frequenzkorrigierte QT-Zeit; über etwa 500 ms besteht hohes Torsade-Risiko.",
    "RS": "RS-Komplex: QRS mit positivem (R) und folgendem negativem (S) Ausschlag; fehlt er in allen Brustwandableitungen, spricht das für eine VT.",
    "ST": "ST-Strecke: Abschnitt zwischen QRS und T-Welle; Hebungen oder Senkungen können eine Ischämie anzeigen.",
    "TIA": "Transitorische ischämische Attacke: vorübergehende Durchblutungsstörung des Gehirns ohne bleibenden Infarkt.",
    "TVT": "Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Bein- oder Beckenvene; Quelle der Lungenembolie.",
    "ZNA": "Zentrale Notaufnahme eines Krankenhauses.",
    "MAT": "Multifokale atriale Tachykardie: mehrere Vorhofherde, wechselnde P-Wellen, unregelmäßiger Rhythmus."
  },
  flashcards: [
    {"q":"Ab welcher QRS-Breite spricht man von einer Breitkomplextachykardie?","a":"≥ 120 ms (0,12 s)."},
    {"q":"Was ist die häufigste anfallsartige (paroxysmale) supraventrikuläre Tachykardie?","a":"AV-Knoten-Reentrytachykardie (AVNRT)."},
    {"q":"Welche EKG-Zeichen hat das WPW-Syndrom im Sinusrhythmus?","a":"PQ-Zeit < 120 ms und Delta-Welle (träger QRS-Anstieg) mit verbreitertem QRS."},
    {"q":"Wie dosieren Sie Adenosin bei einer stabilen supraventrikulären Tachykardie (SVT)?","a":"6 mg schneller i.v.-Bolus, bei Bedarf 12 mg, dann 18 mg."},
    {"q":"Welche Medikamente sind bei Vorhofflimmern mit WPW-Syndrom (präexzitiertes Vorhofflimmern) verboten?","a":"AV-Knoten-Blocker (Adenosin, Verapamil, Diltiazem, Digitalis, Betablocker) und Amiodaron i.v."},
    {"q":"Wie sieht Vorhofflattern im EKG typischerweise aus?","a":"Sägezahnartige Flatterwellen in II, III, aVF, meist 2:1-Überleitung mit Kammerfrequenz um 150/min."},
    {"q":"Wann nennt man eine ventrikuläre Tachykardie (VT) „anhaltend“?","a":"Dauer ≥ 30 s oder frühere Terminierung wegen hämodynamischer Instabilität."},
    {"q":"Wie behandeln Sie eine Torsade de pointes akut?","a":"Magnesiumsulfat 2 g i.v., Kalium ausgleichen, QT-verlängernde Medikamente absetzen; pulslos → Defibrillation."},
    {"q":"Wie behandeln Sie eine instabile Tachykardie mit tastbarem Puls?","a":"Synchronisierte Kardioversion in Analgosedierung (bis 3 Versuche), danach Amiodaron 300 mg über 10–20 min."},
    {"q":"Wann geben Sie bei der Reanimation wegen Kammerflimmern Adrenalin und Amiodaron, und in welcher Dosis?","a":"Beide nach dem 3. Schock (Adrenalin 1 mg, Amiodaron 300 mg); Adrenalin dann alle 3–5 min, Amiodaron 150 mg nach dem 5. Schock."},
    {"q":"Wie behandelt man eine symptomatische AV-Knoten-Reentrytachykardie (AVNRT) langfristig?","a":"Elektrophysiologische Untersuchung mit Katheterablation (Slow-Pathway-Modulation)."},
    {"q":"Welche vier Zeichen machen einen Patienten mit Tachykardie nach ERC „instabil“?","a":"Schock, Synkope, Myokardischämie und schwere Herzinsuffizienz (Lungenödem)."},
    {"q":"Warum senkt man eine Sinustachykardie meist nicht medikamentös?","a":"Sie ist eine Bedarfsreaktion (z. B. auf Blutung, Fieber, Lungenembolie) und stützt den Kreislauf – behandelt wird die Ursache."},
    {"q":"Wie führen Sie das modifizierte Valsalva-Manöver durch?","a":"Halb sitzend 15 s kräftig pressen, dann sofort flach hinlegen und die Beine 15 s anheben."},
    {"q":"Welche Kammerfrequenz ist typisch für Vorhofflattern mit 2:1-Überleitung?","a":"Etwa 150/min, frequenzstarr."},
    {"q":"Wie hilft Adenosin bei einer unklaren schmalen regelmäßigen Tachykardie diagnostisch?","a":"Es beendet AV-Knoten-abhängige Tachykardien (AVNRT/AVRT) und macht bei Flattern die Flatterwellen sichtbar; EKG muss mitlaufen."},
    {"q":"Welches EKG-Zeichen beweist bei einer Breitkomplextachykardie eine VT?","a":"AV-Dissoziation (unabhängig durchlaufende P-Wellen), sichtbar auch an Capture- und Fusionsschlägen."},
    {"q":"Warum ist Verapamil bei einer Breitkomplextachykardie gefährlich?","a":"Ist es eine VT, senkt Verapamil Blutdruck und Pumpkraft und kann einen Kreislaufstillstand auslösen."},
    {"q":"Was müssen Sie am Defibrillator vor einer Kardioversion einstellen?","a":"Den Sync-Modus – und prüfen, dass jede R-Zacke markiert ist."},
    {"q":"Wann ist ein ICD zur Sekundärprophylaxe indiziert?","a":"Nach überlebtem Kammerflimmern oder anhaltender VT ohne reversible Ursache."},
    {"q":"Warum pulsieren bei der AVNRT oft die Halsvenen („Froschzeichen“)?","a":"Vorhof und Kammer ziehen sich gleichzeitig zusammen; der Vorhof pumpt gegen die geschlossene Klappe, das Blut schlägt in die Halsvenen zurück."},
    {"q":"Was bedeutet Slow-Fast-Typ bei der AVNRT?","a":"Hin zur Kammer über die langsame, zurück zum Vorhof über die schnelle Bahn; etwa 90 % der Fälle."},
    {"q":"Wann dürfen Sie keine Karotissinusmassage machen?","a":"Bei Strömungsgeräusch über der Halsschlagader oder nach Schlaganfall/TIA. Sonst einseitig 5–10 s unter EKG."},
    {"q":"Wann reduzieren Sie Adenosin auf 3 mg?","a":"Bei zentralem Zugang, nach Herztransplantation, unter Dipyridamol oder Carbamazepin. Theophyllin und Koffein schwächen die Wirkung ab."},
    {"q":"Wann ist eine SVT im EKG breit?","a":"Bei vorbestehendem Schenkelblock, frequenzabhängigem Schenkelblock (aberrante Leitung), Leitung über eine Zusatzbahn, Hyperkaliämie oder Natriumkanalblocker-Vergiftung."},
    {"q":"Welche weiteren EKG-Zeichen sprechen bei breitem QRS für eine VT (Brugada-Kriterien und Achse)?","a":"Kein RS-Komplex in V1–V6 oder Beginn R bis Tiefpunkt S > 100 ms, sehr breiter QRS (> 160 ms), QRS in I und aVF negativ („Nordwest-Achse“)."},
    {"q":"Wofür steht FBI beim präexzitierten Vorhofflimmern?","a":"Fast, broad, irregular: schnell, breit, unregelmäßig."},
    {"q":"Welche Medikamente verlängern häufig das QT und können eine Torsade auslösen?","a":"Sotalol, Amiodaron, Makrolide, Chinolone, manche Antidepressiva und Neuroleptika, Methadon, Ondansetron."},
    {"q":"Torsade de pointes kommt bei Bradykardie immer wieder: Was hilft und warum?","a":"Frequenz anheben (Schrittmacherstimulation, vorsichtig Isoprenalin): Eine höhere Frequenz verkürzt das QT."},
    {"q":"Was ist ein Elektrischer Sturm, und was tun Sie?","a":"Elektrischer Sturm = ≥ 3 VT/VF-Episoden oder ICD-Schocks in 24 h. Intensivstation, Betablocker, Amiodaron, Elektrolyte, Sedierung, Ischämie suchen, ggf. Notfall-Ablation."},
    {"q":"Ein Patient mit ICD hat einen Schock gespürt. Wie dringend ist das?","a":"Ein Schock und danach beschwerdefrei: ICD innerhalb weniger Tage abfragen lassen. Mehrere Schocks, Brustschmerz oder Synkope: Notaufnahme mit Monitor."},
    {"q":"Wann bekommt ein Patient einen ICD zur Primärprophylaxe?","a":"Bei LVEF ≤ 35 % trotz mindestens 3 Monaten optimaler Herzinsuffizienztherapie."},
    {"q":"Ab welcher VES-Last erwägt man eine Ablation?","a":"Ab etwa 10–15 % aller Schläge im Langzeit-EKG oder wenn die Pumpfunktion abnimmt."},
    {"q":"Was sind typische Auslöser einer fokalen Vorhoftachykardie?","a":"Digitalisüberdosis (oft mit AV-Block), Theophyllin, Zustand nach Vorhofflimmer-Ablation."},
    {"q":"Warum behandelt man eine multifokale Vorhoftachykardie (MAT) nicht mit Kardioversion?","a":"Mehrere Herde feuern, es gibt keinen einzelnen Kreis. Man behandelt die Ursache, meist COPD."},
    {"q":"Beweist ein leicht erhöhtes Troponin nach langer Tachykardie einen Herzinfarkt?","a":"Nicht unbedingt: Der Anstieg ist häufig durch Sauerstoffmangel bei hoher Frequenz bedingt. Verlauf kontrollieren und EKG auf ST-Veränderungen prüfen."},
    {"q":"Welche Risikofaktoren für den plötzlichen Herztod kennen Sie?","a":"Früheres Kammerflimmern, große Infarktnarbe, LVEF ≤ 35 %, langes QTc, Ionenkanalerkrankung, hypertrophe Kardiomyopathie, familiäre Häufung."},
    {"q":"Wie behandelt man ein angeborenes Long-QT-Syndrom?","a":"QT-verlängernde Mittel meiden (Liste mitgeben), Betablocker (z. B. Propranolol, Nadolol), ICD bei hohem Risiko, Familie untersuchen."},
    {"q":"Welchen Vorteil haben die Betablocker Esmolol und Landiolol in der Akuttherapie?","a":"Sehr kurze Wirkdauer: Kommt es zu Hypotonie, ist die Wirkung nach dem Stoppen rasch vorbei."},
    {"q":"Warum hängen in Bahnhöfen und Einkaufszentren automatische Defibrillatoren (AED)?","a":"Bei Kammerflimmern zählt jede Minute: Laien können so vor dem Rettungsdienst defibrillieren, zusammen mit Herzdruckmassage."},
    {"q":"Welche Patienten mit WPW-Syndrom brauchen eine Ablation?","a":"Patienten mit Tachykardien, Synkope, Vorhofflimmern oder Risikoberuf. Ohne Beschwerden entscheidet eine Risikobewertung, ggf. mit EPU."}
  ],
  mcqs: [
    {"q":"Ein 60-jähriger Patient mit Z. n. Vorderwandinfarkt hat eine regelmäßige Breitkomplextachykardie mit 170/min, RR 85/50 mmHg, ist kaltschweißig und verwirrt. Was ist die nächste Maßnahme?","options":["Verapamil 5 mg i.v.","Adenosin 6 mg i.v.","Synchronisierte Kardioversion in Analgosedierung","Amiodaron 300 mg als schneller Bolus","Metoprolol 5 mg i.v."],"answer":2,"explain":"A falsch: Verapamil kann bei VT zum Kollaps führen. B falsch: Adenosin ist bei instabiler, wahrscheinlicher VT nicht indiziert. C richtig: instabile Tachykardie mit Puls → synchronisierte Kardioversion. D falsch: Amiodaron nach erfolgloser Kardioversion und über 10–20 min, der Bolus ist der Reanimation vorbehalten. E falsch: Betablocker verschlechtern die Hypotonie."},
    {"q":"Welcher EKG-Befund passt zum WPW-Syndrom im Sinusrhythmus?","options":["Verlängerte PQ-Zeit > 200 ms","Kurze PQ-Zeit und Delta-Welle","Sägezahnartige P-Wellen","Fehlende P-Wellen und absolute Arrhythmie"],"answer":1,"explain":"A falsch: das ist ein AV-Block I°. B richtig: Präexzitation über die akzessorische Bahn. C falsch: Vorhofflattern. D falsch: Vorhofflimmern."},
    {"q":"Eine 26-jährige Frau hat seit 40 min schlagartig einsetzendes Herzrasen, HF 186/min, schmale regelmäßige QRS, RR 118/76 mmHg. Das modifizierte Valsalva-Manöver war erfolglos. Was ist der nächste Schritt?","options":["Metoprolol 5 mg i.v. und Verapamil 5 mg i.v. zusammen","Adenosin 6 mg als schneller Bolus mit Nachspülen unter EKG-Aufzeichnung","Sofortige synchronisierte Kardioversion","Amiodaron 300 mg i.v. als Bolus","Digoxin 0,5 mg i.v."],"answer":1,"explain":"A falsch: Betablocker und Verapamil i.v. zusammen können einen AV-Block bis zur Asystolie auslösen – nie kombinieren. B richtig: stabile AVNRT nach erfolglosem Vagusmanöver → Adenosin 6 mg (dann 12/18 mg) schnell mit Nachspülen, EKG läuft mit. C falsch: Kardioversion ist für Instabilität oder Therapieversagen gedacht; die Patientin ist stabil. D falsch: Amiodaron ist kein Mittel der ersten Wahl bei AVNRT, und als Bolus nur bei Reanimation. E falsch: Digoxin wirkt zu langsam. Merkhilfe: „Pressen – Adenosin – erst dann der Rest“."},
    {"q":"Bei einem 31-jährigen Mann mit bekanntem WPW-Syndrom zeigt das EKG eine schnelle (ca. 240/min), unregelmäßige Tachykardie mit breiten, wechselnd geformten QRS-Komplexen; RR 105/70 mmHg. Welches Medikament ist richtig?","options":["Verapamil","Adenosin","Ajmalin","Digoxin","Amiodaron"],"answer":2,"explain":"Präexzitiertes Vorhofflimmern („fast, broad, irregular“). A, B und D falsch: Sie bremsen den AV-Knoten und lenken die Impulse ungebremst über das Kent-Bündel – Gefahr von Kammerflimmern. E falsch: Auch Amiodaron i.v. wird hier nicht mehr empfohlen. C richtig: Ajmalin hemmt die Zusatzbahn; bei Instabilität sofort Kardioversion. Merkhilfe: Bei WPW + VHF nie den AV-Knoten bremsen."},
    {"q":"Eine 72-jährige Patientin unter Sotalol und Clarithromycin wird nach einer Synkope gebracht. Am Monitor sieht man selbstlimitierende polymorphe Tachykardien mit sich drehenden QRS-Spitzen, QTc 590 ms. Was geben Sie zuerst?","options":["Amiodaron 300 mg i.v.","Magnesiumsulfat 2 g i.v.","Adenosin 6 mg i.v.","Verapamil 5 mg i.v.","Metoprolol 5 mg i.v."],"answer":1,"explain":"Torsade de pointes bei medikamentös verlängertem QT. B richtig: Magnesium 2 g i.v., Kalium hochnormal, Sotalol und Clarithromycin absetzen. A falsch: Amiodaron verlängert das QT weiter. C, D, E falsch: Sie behandeln keine Torsade; Betablocker und Verapamil verlangsamen zudem die Frequenz, was Torsaden begünstigt. Merkhilfe: Langes QT → Magnesium."},
    {"q":"Ein 67-jähriger Mann mit Z. n. Hinterwandinfarkt hat eine regelmäßige Breitkomplextachykardie 160/min. Er ist wach, RR 125/80 mmHg, kein Lungenödem. Welche Aussage ist richtig?","options":["Weil der Patient stabil ist, handelt es sich sicher um eine SVT mit Schenkelblock.","Verapamil ist das Mittel der Wahl.","Die Rhythmusstörung ist bis zum Beweis des Gegenteils eine VT; Kardioversion oder Amiodaron über 10–20 min sind möglich.","Ein Herzinfarkt in der Vorgeschichte spricht gegen eine VT.","Man wartet ab, weil eine stabile Tachykardie nicht behandelt werden muss."],"answer":2,"explain":"A falsch: Auch eine VT kann gut vertragen werden. B falsch: Verapamil kann bei VT einen Kollaps auslösen. C richtig: Breitkomplex + Infarktnarbe → VT; ESC empfiehlt die Kardioversion, ERC Amiodaron 300 mg über 10–20 min; Oberarzt informieren. D falsch: Ein früherer Infarkt macht eine VT sehr wahrscheinlich (Narben-Reentry). E falsch: Eine anhaltende VT kann jederzeit in Kammerflimmern übergehen. Merkhilfe: Herzkrank + breit = VT."},
    {"q":"Sie wollen einen Patienten mit instabilem Vorhofflattern kardiovertieren. Welcher Schritt verhindert, dass der Schock Kammerflimmern auslöst?","options":["Möglichst hohe Energie wählen","Die Synchronisation (Sync) aktivieren und die R-Zacken-Markierung prüfen","Vorher Adenosin geben","Die Paddles ohne Gel aufsetzen","Den Schock in die T-Welle legen"],"answer":1,"explain":"A falsch: Die Energie ändert nichts am Zeitpunkt. B richtig: Synchronisiert gibt das Gerät den Schock auf der R-Zacke ab, nicht in der verletzlichen Phase der T-Welle. C falsch: Adenosin beendet Flattern nicht. D falsch: Ohne Gel drohen Verbrennungen und schlechte Stromübertragung. E falsch: Ein Schock in der T-Welle löst gerade Kammerflimmern aus. Merkhilfe: Kardioversion = „Sync auf R“."},
    {"q":"Ein 58-jähriger Patient hat am 2. Tag nach einer Bauchoperation einen Puls von 128/min, RR 95/60 mmHg und ist blass. EKG: normale P-Welle vor jedem schmalen QRS. Was ist richtig?","options":["Metoprolol 5 mg i.v. zur Frequenzsenkung","Adenosin 6 mg i.v.","Synchronisierte Kardioversion","Ursache suchen: Hb-Kontrolle, Volumengabe, Blutung ausschließen, Oberarzt informieren","Amiodaron 300 mg i.v."],"answer":3,"explain":"Es ist eine Sinustachykardie, hier wahrscheinlich durch eine Nachblutung. A falsch: Der schnelle Puls hält den Kreislauf aufrecht; ein Betablocker kann den Schock verschlimmern. B falsch: Es gibt keinen Kreis über den AV-Knoten. C falsch: Der Sinusrhythmus ist bereits da, ein Schock ändert nichts. D richtig: Ursache suchen und behandeln. E falsch: Amiodaron senkt nur den Blutdruck weiter. Merkhilfe: P vor jedem QRS → Ursache behandeln, nicht den Puls."}
  ],
  pruefung: [
    {"q":"Eine 28-jährige Frau kommt mit plötzlichem Herzrasen, Frequenz 190/min, schmale QRS-Komplexe, RR 120/80 mmHg. Wie gehen Sie vor?","a":"Die Patientin ist hämodynamisch stabil, ich vermute eine AV-Knoten-Reentrytachykardie. Ich schließe sie an den Monitor an, lege einen Zugang und schreibe ein 12-Kanal-EKG während der Tachykardie. Zuerst versuche ich ein modifiziertes Valsalva-Manöver. Bleibt das erfolglos, gebe ich unter Defibrillatorbereitschaft Adenosin 6 mg als schnellen Bolus mit Nachspülen, bei Bedarf 12 mg, und dokumentiere die Terminierung im EKG. Langfristig empfehle ich bei rezidivierenden Episoden eine elektrophysiologische Untersuchung mit Ablation."},
    {"q":"Wie unterscheiden Sie bei einer Breitkomplextachykardie eine VT von einer SVT mit Schenkelblock?","a":"Für eine VT sprechen eine strukturelle Herzerkrankung, vor allem ein Z. n. Myokardinfarkt, sowie EKG-Zeichen wie AV-Dissoziation, Fusions- und Capture-Schläge und eine Konkordanz der Brustwandableitungen. Ein Vorbefund mit bekanntem Schenkelblock oder Präexzitation spricht eher für eine SVT. Im Zweifel behandle ich jede Breitkomplextachykardie als VT. Verapamil gebe ich auf keinen Fall, weil es bei einer VT einen Kreislaufkollaps auslösen kann. Bei Instabilität kardiovertiere ich synchronisiert, bei Stabilität kommen Amiodaron oder eine elektive Kardioversion infrage."},
    {"q":"Was ist der Unterschied zwischen Kardioversion und Defibrillation?","a":"Die Kardioversion wird R-Zacken-synchronisiert abgegeben, damit der Strom nicht in die vulnerable Phase der T-Welle fällt und Kammerflimmern auslöst. Sie wird bei Tachykardien mit Puls eingesetzt, also bei Vorhofflimmern, Vorhofflattern, SVT oder VT, und erfolgt in Analgosedierung. Die Defibrillation ist unsynchronisiert, weil bei Kammerflimmern und pulsloser VT keine verwertbare R-Zacke existiert. Sie erfolgt mit hoher Energie im Rahmen der Reanimation."},
    {"q":"Welche Ursachen ventrikulärer Rhythmusstörungen klären Sie ab?","a":"Am häufigsten liegt eine KHK mit Infarktnarbe oder akuter Ischämie zugrunde, daher brauche ich Troponin, EKG und gegebenenfalls eine Koronarangiographie. Außerdem prüfe ich Elektrolyte, vor allem Kalium und Magnesium, sowie Medikamente wie Digitalis, Antiarrhythmika, Antidepressiva und Makrolide mit QT-Verlängerung. Mit der Echokardiographie und gegebenenfalls einem Kardio-MRT suche ich nach Kardiomyopathie, Myokarditis oder Herzinsuffizienz. Bei jungen Patienten denke ich an Ionenkanalerkrankungen wie Long-QT- oder Brugada-Syndrom."},
    {"q":"Wie geben Sie Adenosin, und was erklären Sie dem Patienten vorher?","a":"Ich gebe Adenosin nur unter laufender EKG-Aufzeichnung, mit Defibrillator in Reichweite und über einen großlumigen Zugang in der Ellenbeuge. Weil die Halbwertszeit unter zehn Sekunden liegt, spritze ich 6 Milligramm sehr schnell und spüle sofort mit 20 Milliliter Kochsalz nach; ohne Erfolg folgen 12 und gegebenenfalls 18 Milligramm. Vorher sage ich dem Patienten: Gleich können für ein paar Sekunden Hitzegefühl, Druck in der Brust oder Atemnot auftreten, das geht sofort vorbei. Bei schwerem Asthma oder bekanntem präexzitiertem Vorhofflimmern gebe ich kein Adenosin. Den Streifen mit der Terminierung dokumentiere ich in der Akte."},
    {"q":"Warum dürfen Sie bei Vorhofflimmern mit WPW-Syndrom keine AV-Knoten-blockierenden Medikamente geben?","a":"Beim WPW-Syndrom gibt es neben dem AV-Knoten eine zusätzliche Leitungsbahn, das Kent-Bündel, das keine Filterfunktion hat. Bei Vorhofflimmern werden die Impulse normalerweise vom AV-Knoten gebremst. Blockiere ich den AV-Knoten mit Adenosin, Verapamil, Digitalis oder Betablockern, laufen noch mehr Impulse ungebremst über die Zusatzbahn in die Kammer. Die Kammerfrequenz kann dann über 250 pro Minute steigen und in Kammerflimmern übergehen. Ich kardiovertiere deshalb bei Instabilität sofort und gebe beim stabilen Patienten Ajmalin, langfristig wird die Bahn abladiert."},
    {"q":"Ein Patient auf Station hat am Monitor eine „VT“. Wie gehen Sie vor?","a":"Zuerst gehe ich sofort zum Patienten, spreche ihn an und taste den Puls, denn Monitoralarme sind häufig Artefakte, etwa durch Bewegung. Ist er bewusstlos ohne Puls, beginne ich mit der Reanimation, lasse das Team alarmieren und defibrilliere so schnell wie möglich. Hat er einen Puls, beurteile ich die Stabilität und lasse ein 12-Kanal-EKG schreiben, einen Zugang legen und Elektrolyte bestimmen. Bei Instabilität kardiovertiere ich synchronisiert, bei Stabilität informiere ich den Oberarzt und plane Kardioversion oder Amiodaron. Alles dokumentiere ich mit Uhrzeit."},
    {"q":"Wie führen Sie eine synchronisierte Kardioversion praktisch durch?","a":"Ich hole Oberarzt und Anästhesie dazu und kläre den Patienten auf, soweit das möglich ist: Kurznarkose, Stromstoß, Risiken wie Hautrötung, Rhythmusstörungen und bei Vorhofrhythmen Embolie. Bei geplantem Eingriff ist er nüchtern, meist sechs Stunden für feste Nahrung und zwei für klare Flüssigkeit. Monitor, Sauerstoff, Absaugung und Beatmungsbeutel stehen bereit, die Narkose erfolgt meist mit Propofol 0,5 bis 1,5 Milligramm pro Kilogramm. Ich klebe die Elektroden rechts unter das Schlüsselbein und links seitlich unter die Achsel, aktiviere Sync und prüfe die Markierung jeder R-Zacke. Die Energie richtet sich nach Gerät und Hausstandard, biphasisch bei VT zuerst 120 bis 150 Joule, bei Flattern 70 bis 120 Joule, bei Vorhofflimmern gleich die höchste Energie des Geräts. Alle treten zurück, ich löse aus, prüfe Puls und Rhythmus, schreibe ein 12-Kanal-EKG und überwache bis zum Aufwachen."},
    {"q":"Was ist eine Torsade de pointes, und wie behandeln Sie sie?","a":"Das ist eine polymorphe ventrikuläre Tachykardie bei verlängerter QT-Zeit, bei der sich die QRS-Spitzen um die Grundlinie drehen. Auslöser sind vor allem Medikamente wie Sotalol, Makrolide oder Antidepressiva sowie Kalium- und Magnesiummangel und Bradykardie. Ohne Puls defibrilliere ich sofort. Sonst gebe ich Magnesiumsulfat 2 Gramm intravenös über etwa zehn Minuten, auch bei normalem Magnesiumspiegel. Kalium hebe ich auf 4,5 bis 5,0 Millimol pro Liter an und setze alle QT-verlängernden Mittel ab. Amiodaron gebe ich nicht, weil es das QT weiter verlängert."},
    {"q":"Sie rufen nachts den Oberarzt wegen einer Breitkomplextachykardie an. Was sagen Sie?","a":"Ich berichte nach SBAR. Situation: Ich habe einen 64-jährigen Patienten mit Breitkomplextachykardie 170 pro Minute. Hintergrund: Vorderwandinfarkt vor drei Jahren, LVEF 35 Prozent. Einschätzung: Blutdruck 110 zu 70, wach, kein Lungenödem, Kalium 3,4; ich halte es für eine VT. Empfehlung: Ich gleiche Kalium und Magnesium aus und schlage eine Kardioversion in Kurznarkose vor, alternativ Amiodaron 300 Milligramm über 20 Minuten. Bitte kommen Sie dazu."}
  ],
  fall: {
      "titel": "Herzrasen nach dem Bücken bei einer 29-jährigen Patientin – Diagnose, Terminierung und Weiterbehandlung",
      "grund": "Frau K., 29 Jahre, kommt selbstständig in die Zentrale Notaufnahme, weil sie seit 50 Minuten starkes Herzrasen hat; die Triage-Pflege stuft sie wegen einer Herzfrequenz von 190/min orange ein und schreibt sofort ein 12-Kanal-EKG.",
      "anamnese": "Auf die Fragen „Wie hat das Herzrasen angefangen – plötzlich oder langsam?“ und „Ist der Herzschlag regelmäßig?“ berichtet sie: Beim Aufrichten nach dem Bücken habe es schlagartig angefangen, regelmäßig und sehr schnell, mit Pulsieren am Hals. Keine Brustschmerzen, leichte Atemnot, kein Schwindel, keine Bewusstlosigkeit („Ist Ihnen schwarz vor Augen geworden?“ – nein). Solche Anfälle kenne sie seit der Jugend etwa zweimal im Jahr; meist höre es nach einigen Minuten von selbst oder nach kaltem Wasser plötzlich auf, danach müsse sie oft Wasser lassen. Keine bekannte Herzerkrankung, keine Medikamente außer einem oralen Kontrazeptivum, keine Allergien, kein Asthma. Zwei Tassen Kaffee am Tag, keine Drogen. In der Familie kein plötzlicher Herztod. Letzte Mahlzeit vor 3 Stunden.",
      "befunde": "Wache, ängstliche, orientierte Patientin. RR 112/74 mmHg, HF 190/min regelmäßig, AF 18/min, SpO₂ 98 % unter Raumluft, Temperatur 36,8 °C. Haut warm, gut durchblutet. Herz: rhythmisch, tachykard, keine Geräusche. Lunge: vesikuläres Atemgeräusch, keine Rasselgeräusche. Halsvenen nicht gestaut, sichtbare Pulsationen. Keine Ödeme, Schilddrüse unauffällig, kein Tremor.",
      "diagnostik": "12-Kanal-EKG in der Tachykardie: regelmäßige Schmalkomplextachykardie 190/min, QRS 80 ms, keine sichtbaren P-Wellen vor dem QRS, kleines Pseudo-r′ am QRS-Ende in V1, keine ST-Hebungen. Labor: Kalium 4,1 mmol/l, Magnesium 0,85 mmol/l, TSH 1,6 mU/l, Hb 13,2 g/dl, Kreatinin 0,7 mg/dl, hs-Troponin T 9 ng/l. Nach Terminierung: Sinusrhythmus 76/min, PQ 160 ms, keine Delta-Welle, QTc 420 ms. Echokardiographie am Folgetag: normale Pumpfunktion, keine Klappenfehler.",
      "loesung": {
          "vorstellung": "Ich möchte Ihnen Frau K., 29 Jahre alt, vorstellen, die sich mit seit 50 Minuten bestehendem, schlagartig nach dem Bücken einsetzendem, regelmäßigem Herzrasen vorgestellt hat. Sie berichtet über ähnliche, selbstlimitierende Episoden seit der Jugend mit anschließendem Harndrang. Es bestehen keine Angina pectoris, keine Synkope und keine bekannte Herzerkrankung, sie nimmt lediglich ein orales Kontrazeptivum. Die Patientin war hämodynamisch stabil mit einem Blutdruck von 112/74 mmHg und einer regelmäßigen Herzfrequenz von 190 pro Minute, ohne Zeichen einer Herzinsuffizienz. Im 12-Kanal-EKG zeigte sich eine regelmäßige Schmalkomplextachykardie ohne sichtbare P-Wellen mit Pseudo-r′ in V1. Elektrolyte, TSH und Troponin waren unauffällig. Zusammenfassend handelt es sich am ehesten um eine AV-Knoten-Reentrytachykardie vom typischen Slow-Fast-Typ. Nach erfolglosem modifiziertem Valsalva-Manöver wurde sie mit Adenosin 12 mg in einen Sinusrhythmus ohne Präexzitation überführt. Ich empfehle eine elektrophysiologische Untersuchung mit Katheterablation.",
          "diagnose": "Paroxysmale supraventrikuläre Tachykardie, am ehesten typische AV-Knoten-Reentrytachykardie (Slow-Fast), hämodynamisch stabil, terminiert mit Adenosin 12 mg i.v.",
          "ddx": "Orthodrome AV-Reentrytachykardie bei verborgener oder offener Zusatzbahn (P mit Abstand nach dem QRS, Delta-Welle im Sinusrhythmus – hier nicht); Vorhofflattern mit 2:1-Überleitung (starr um 150/min, Sägezahn, Adenosin demaskiert nur); fokale Vorhoftachykardie (andersförmige P vor dem QRS); Sinustachykardie (allmählicher Beginn, sichtbare P, Ursache wie Fieber oder Hyperthyreose); Panikattacke (Sinusrhythmus im EKG).",
          "vorgehen": "Minute 0–5 (Assistenzärztin in der Notaufnahme): Triage-EKG sofort befundet, Stabilität geprüft (kein Schock, keine Synkope, keine Angina, kein Lungenödem). Anordnung an die Pflege: Monitor mit Defi-Klebeelektroden, Zugang 18 G in die rechte Ellenbeuge, Blutentnahme (Elektrolyte, Magnesium, TSH, Troponin, Blutbild, Kreatinin), 20-ml-NaCl-Spritzen und Adenosin richten, Defibrillator ans Bett. Minute 5–10: modifiziertes Valsalva-Manöver unter laufendem EKG-Streifen – ohne Erfolg; das WARUM: Vagusreiz bremst den AV-Knoten und kann den Kreis unterbrechen. Minute 10–15: Patientin aufgeklärt („Gleich kann für wenige Sekunden ein Druck in der Brust oder Hitzegefühl kommen“), Adenosin 6 mg schnell mit Nachspülen – kurze Verlangsamung, dann wieder 190/min; nach 2 Minuten 12 mg – Terminierung in Sinusrhythmus nach 3 Sekunden Pause, Streifen ausgedruckt. 12-Kanal-EKG im Sinusrhythmus (keine Delta-Welle, QTc normal). Oberärztin telefonisch informiert, stimmt zu. Dokumentation: Uhrzeiten, Dosen, Terminierung, Befunde, Aufklärung. Überwachung am Monitor 1–2 Stunden; Troponin normal.",
          "therapie": "Akut erfolgreich: modifiziertes Valsalva-Manöver (erfolglos), Adenosin 6 mg und 12 mg i.v. als schneller Bolus. Langfristig: Aufklärung über die gutartige Natur der Rhythmusstörung und über Vagusmanöver zur Selbsthilfe; bei wiederkehrenden, belastenden Episoden ist die elektrophysiologische Untersuchung mit Slow-Pathway-Ablation Therapie der Wahl (Erfolg über 95 %, Risiko eines AV-Blocks unter 1 %). Bis dahin bei Bedarf Betablocker oder Verapamil nach kardiologischer Rücksprache. Entlassung nach Oberarzt-Rücksprache am selben Tag möglich; Arztbrief mit Anfalls- und Sinusrhythmus-EKG, Empfehlung der Vorstellung in der Rhythmologie, sofortige Wiedervorstellung bei Synkope, Brustschmerz oder nicht endendem Anfall."
      }
  }
});
