STUDY_CONTENT.add({
  units: ['analgetika'],
  title: 'Analgetika (Opioide, Nicht-Opioide, WHO-Stufenschema)',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Behandlung akuter perioperativer und posttraumatischer Schmerzen (AWMF 001-025, 2021)',
    'S3-Leitlinie Palliativmedizin für Patienten mit einer nicht-heilbaren Krebserkrankung (Leitlinienprogramm Onkologie, AWMF 128-001OL, Version 3.0, 2026)',
    'Rote-Hand-Brief Metamizol: Agranulozytose (BfArM/EMA, Dezember 2024)',
    'S3-Leitlinie Langzeitanwendung von Opioiden bei chronischen nicht-tumorbedingten Schmerzen – LONTS (AWMF 145-003, 2020)',
    'S3-Leitlinie Pankreatitis (DGVS, AWMF 021-003, 2021)',
    'S2k-Leitlinie Diagnose und nicht-interventionelle Therapie neuropathischer Schmerzen (DGN 2019)',
    'Betäubungsmittel-Verschreibungsverordnung (BtMVV, Neufassung 1998, aktuelle Fassung)'
  ],
  sources: ['Amboss-Zusammenfassung S. 543–544', 'Last Minute Pharmakologie S. 93, 100–101, 124–134, 138', 'Medikamentenprofile S. 32–34', 'Lehrbuch KP Medizin S. 110, 183, 195, 201, 323–324', 'Innere Medizin in Frage und Antwort S. 47, 71–72, 74', 'WHO-Stufenschema S. 1–2'],
  lecture: [
    { h: '1. Einführung', html: `<p>Nachtdienst, das Telefon klingelt: „Der Patient in Zimmer 12 hat Schmerzen, was darf ich geben?“ Diese Frage hören Sie ab dem ersten Tag am häufigsten. Eine gute Antwort braucht vier Angaben: welcher Schmerz, wie stark, welche Niere, welche Vormedikation.</p>
<ul><li><b>Analgetika</b> sind Schmerzmittel.</li>
<li><b>Nicht-Opioide:</b> Ibuprofen, Diclofenac, Paracetamol, Metamizol. Sie bremsen vor allem Prostaglandine.</li>
<li><b>Opioide:</b> Tramadol, Morphin, Fentanyl. Sie aktivieren die körpereigene Schmerzbremse.</li>
<li><b>Warum behandeln?</b> Wer Schmerzen hat, atmet flach und bewegt sich nicht. Das fördert Pneumonie, Thrombose und chronischen Schmerz.</li></ul>
<p class="kt"><b>Merke:</b> Kein Schmerzmittel ohne diese vier Fragen: Welcher Schmerz? Wie stark? Niere, Magen, Herz gesund? Welche Mittel nimmt er schon?</p>` },
    { h: '2. Grundlagen', html: `<p>Verletztes Gewebe bildet <b>Prostaglandine</b>. Sie machen Schmerzfühler empfindlich. Das Signal läuft über Nerv und Rückenmark zum Gehirn; dort und im Rückenmark sitzen <b>Opioidrezeptoren</b> als Bremse.</p>
<table><tr><th>Schmerztyp</th><th>So beschreibt ihn der Patient</th><th>Was hilft gut?</th></tr>
<tr><td><b>Somatisch</b> (Knochen, Gelenk, Wunde)</td><td>Stechend, genau zu zeigen, schlimmer bei Bewegung</td><td>Ibuprofen, Diclofenac</td></tr>
<tr><td><b>Viszeral</b> (Organe, Kolik)</td><td>Dumpf oder wellenförmig, schlecht zu orten</td><td>Metamizol, Butylscopolamin</td></tr>
<tr><td><b>Neuropathisch</b> (Nerv)</td><td>Brennend, einschießend, mit Taubheit</td><td>Pregabalin, Amitriptylin, Duloxetin</td></tr></table>
<p>Prostaglandine entstehen durch das Enzym <b>Cyclooxygenase (COX)</b>:</p>
<ul><li><b>COX-1</b> ist immer da: schützt den Magen, hilft den Blutplättchen.</li>
<li><b>COX-2</b> entsteht vor allem bei Entzündung, arbeitet aber auch in Niere und Gefäßen.</li></ul>
<p class="kt"><b>Merke:</b> Erst den Schmerztyp bestimmen, dann das Mittel wählen. Nervenschmerz spricht auf Ibuprofen und Paracetamol kaum an.</p>` },
    { h: '3. Krankheitsverständnis: Warum Schmerzmittel schaden können', html: `<ul><li><b>Magen:</b> Ohne Prostaglandine fehlt der Schleimschutz. Folge: Ulkus, Blutung.</li>
<li><b>Niere:</b> Prostaglandine halten das zuführende Gefäß weit. NSAR verengen es, die Filtration sinkt. Mit ACE-Hemmer und Diuretikum bricht sie leicht zusammen.</li>
<li><b>Herz:</b> NSAR halten Salz und Wasser zurück und fördern Thrombosen: Blutdruck, Herzinsuffizienz und Infarktrisiko steigen.</li>
<li><b>Bronchien:</b> Wird COX gehemmt, entstehen mehr Leukotriene. Bei empfindlichen Menschen folgt ein Asthmaanfall.</li>
<li><b>Atmung unter Opioid:</b> Das Atemzentrum reagiert kaum noch auf CO₂.</li>
<li><b>Darm unter Opioid:</b> Der Darm steht still. Daran gewöhnt sich der Körper nicht.</li></ul>
<p><b>Warum ist Morphin bei Nierenschwäche gefährlich?</b> Die Leber macht daraus ein starkes Abbauprodukt, das nur die Niere ausscheidet. Es sammelt sich an, der Patient wird schläfrig und atmet zu wenig.</p>
<p class="kt"><b>Merke:</b> NSAR sind gefährlich für Magen, Niere und Herz. Morphin wird bei Nierenschwäche gefährlich, weil wirksame Abbauprodukte liegen bleiben.</p>` },
    { h: '4. Klinik: Nebenwirkungen erkennen', html: `<table><tr><th>Was Sie sehen</th><th>Daran denken</th></tr>
<tr><td>Schwarzer Stuhl, Schwindel, blass</td><td>Ulkusblutung unter NSAR</td></tr>
<tr><td>Weniger Urin, Kalium hoch</td><td>Nierenversagen unter NSAR</td></tr>
<tr><td>Fieber, Halsschmerz, wunder Mund</td><td>Agranulozytose unter Metamizol</td></tr>
<tr><td>Blutdruckabfall während der Infusion</td><td>Metamizol zu schnell oder Anaphylaxie</td></tr>
<tr><td>Übelkeit am ersten Tag, Gelbsucht am dritten</td><td>Paracetamolvergiftung</td></tr>
<tr><td>Schläfrig, enge Pupillen, langsame Atmung</td><td>Opioidüberdosierung</td></tr>
<tr><td>Kein Stuhl seit Tagen, Übelkeit</td><td>Opioid ohne Abführmittel</td></tr>
<tr><td>Zittern, Schwitzen, Unruhe, Muskelzucken</td><td>Tramadol plus Antidepressivum: Serotonin-Syndrom</td></tr></table>
<p>Übelkeit und Müdigkeit durch Opioide lassen meist nach ein bis zwei Wochen nach. Enge Pupillen und Verstopfung bleiben.</p>
<p class="kt"><b>Merke:</b> Zunehmende Schläfrigkeit unter Opioid ist das Warnzeichen vor dem Atemstillstand. Atemfrequenz zählen, bevor man die nächste Dosis gibt.</p>` },
    { h: '5. Anamnese', html: `<p><b>Schmerz erfragen:</b> „Wo genau tut es weh? Seit wann? Wie fühlt es sich an? Strahlt es aus? Was macht es besser oder schlimmer?“</p>
<p><b>Stärke:</b> „Null ist kein Schmerz, zehn der stärkste vorstellbare. Wie stark ist er in Ruhe? Wie stark beim Husten oder Aufstehen?“</p>
<table><tr><th>Sicherheitsfrage</th><th>Warum?</th></tr>
<tr><td>„Hatten Sie ein Magengeschwür? Nehmen Sie Blutverdünner oder Cortison?“</td><td>Blutungsgefahr unter NSAR</td></tr>
<tr><td>„Haben Sie eine Nieren- oder Herzkrankheit? Nehmen Sie Wassertabletten?“</td><td>NSAR meiden, Opioid anpassen</td></tr>
<tr><td>„Bekamen Sie nach Aspirin oder Ibuprofen schon Atemnot?“</td><td>Analgetika-Asthma</td></tr>
<tr><td>„Hatten Sie nach Novalgin Fieber oder eine Bluterkrankung?“</td><td>Metamizol für immer verboten</td></tr>
<tr><td>„Was nehmen Sie ohne Rezept, wie viel pro Tag?“</td><td>Doppelte Einnahme, etwa Paracetamol im Grippemittel</td></tr>
<tr><td>„Könnten Sie schwanger sein?“</td><td>Paracetamol bevorzugen</td></tr></table>
<p class="kt"><b>Merke:</b> Immer nach frei verkäuflichen Mitteln fragen. Viele Patienten halten Ibuprofen nicht für ein „richtiges“ Medikament.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Schmerzort ansehen und abtasten:</b> Schmerz ist ein Symptom. Neuer, stärkerer Schmerz nach einer Operation kann eine Komplikation sein.</li>
<li><b>Atemfrequenz</b> eine Minute zählen, bevor Sie sprechen. Unter 10/min: kein weiteres Opioid.</li>
<li><b>Wachheit:</b> wach, schläfrig oder kaum weckbar?</li>
<li><b>Pupillen:</b> eng unter Opioid, weit im Entzug.</li>
<li><b>Bauch:</b> Darmgeräusche, Blase tastbar (Harnverhalt)?</li>
<li><b>Haut:</b> alte Opioidpflaster suchen, auch am Rücken.</li></ol>
<p>Kann jemand nicht sprechen, etwa bei Demenz, achten Sie auf Gesicht, Stöhnen, Abwehr und Unruhe.</p>
<p class="kt"><b>Merke:</b> Ein Schmerzmittel ersetzt keine Untersuchung. Aber auch umgekehrt: Beim akuten Bauch darf man Schmerz lindern, bevor die Diagnose feststeht.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Untersuchung</th><th>Wann?</th><th>Was ändert sich?</th></tr>
<tr><td><b>Kreatinin, GFR, Kalium</b></td><td>Vor NSAR bei Risiko und vor Dauertherapie</td><td>GFR unter 30: keine NSAR, kein Morphin</td></tr>
<tr><td><b>Leberwerte, INR</b></td><td>Leberkrankheit, Alkohol, Überdosis</td><td>Paracetamol senken oder meiden</td></tr>
<tr><td><b>Blutbild mit Differenzialblutbild</b></td><td>Bei Verdacht auf Agranulozytose sofort</td><td>Neutrophile unter 500/µl: Notfall</td></tr>
<tr><td><b>Hämoglobin</b></td><td>Schwarzer Stuhl, Schwindel</td><td>Abfall: Magenspiegelung</td></tr>
<tr><td><b>EKG</b></td><td>Vor Levomethadon, bei mehreren QT-Mitteln</td><td>QTc über 500 ms: nicht geben</td></tr>
<tr><td><b>Paracetamolspiegel</b></td><td>Ab vier Stunden nach Überdosis</td><td>Entscheidet über Acetylcystein</td></tr></table>
<p><span class="tag new">NEU</span> Routinemäßige Blutbildkontrollen unter Metamizol werden seit Ende 2024 nicht mehr empfohlen. Sie erkennen die plötzliche Agranulozytose nicht zuverlässig. Wichtiger ist die Aufklärung.</p>
<p class="kt"><b>Merke:</b> Vor NSAR an die Niere denken, bei Fieber unter Metamizol an das Blutbild. Metamizol pausieren, bevor das Ergebnis da ist.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Welches Nicht-Opioid für wen?</p>
<table class="mix"><tr><th>Mittel</th><th>Fieber</th><th>Entzündung</th><th>Krampflösend</th><th>Typische Gefahr</th></tr>
<tr><td><b>Ibuprofen, Diclofenac</b></td><td>Ja</td><td>Ja</td><td>Nein</td><td>Magen, Niere, Herz</td></tr>
<tr><td><b>Etoricoxib</b> (Coxib)</td><td>Ja</td><td>Ja</td><td>Nein</td><td>Infarkt; weniger Ulzera</td></tr>
<tr><td><b>Paracetamol</b></td><td>Ja</td><td>Kaum</td><td>Nein</td><td>Leber</td></tr>
<tr><td><b>Metamizol</b></td><td>Ja</td><td>Kaum</td><td><b>Ja</b></td><td>Agranulozytose, Blutdruckabfall</td></tr></table>
<p>Überdosis oder Entzug? Es ist genau das Gegenteil:</p>
<table class="mix"><tr><th></th><th>Opioidüberdosis</th><th>Opioidentzug</th></tr>
<tr><td><b>Pupillen</b></td><td>Eng</td><td>Weit</td></tr>
<tr><td><b>Bewusstsein</b></td><td>Schläfrig bis Koma</td><td>Unruhig, schlaflos</td></tr>
<tr><td><b>Atmung</b></td><td>Langsam</td><td>Normal bis schnell</td></tr>
<tr><td><b>Darm, Haut</b></td><td>Verstopft</td><td>Durchfall, Gänsehaut, Schwitzen</td></tr></table>
<p class="kt"><b>Merke:</b> Kolik: Metamizol. Entzündetes Gelenk: Ibuprofen. Schwanger: Paracetamol. Enge Pupillen: Überdosis, weite: Entzug.</p>` },
    { h: '9. Therapie', html: `<p><b>WHO-Stufenschema:</b> Stufe I Nicht-Opioid, Stufe II plus schwaches Opioid, Stufe III plus starkes Opioid. Bei starkem Schmerz sofort Stufe III.</p>
<table><tr><th>Mittel</th><th>Dosis (Erwachsene)</th><th>Nicht geben bei</th></tr>
<tr><td><b>Ibuprofen</b></td><td>400–600 mg bis 3×/Tag</td><td>Ulkus, GFR unter 30, schwerer Herzinsuffizienz, ab 28. Schwangerschaftswoche</td></tr>
<tr><td><b>Diclofenac</b></td><td>50 mg bis 3×/Tag</td><td>Zusätzlich: Koronarkrankheit, pAVK, Schlaganfall, jeder Herzinsuffizienz</td></tr>
<tr><td><b>Paracetamol</b></td><td>500–1000 mg bis 4×/Tag, höchstens 60 mg/kg/Tag</td><td>Schwerem Leberschaden</td></tr>
<tr><td><b>Metamizol</b></td><td>500–1000 mg bis 4×/Tag; i.v. in 15–30 Minuten</td><td>Früherer Agranulozytose, Knochenmarkkrankheit, niedrigem Blutdruck</td></tr>
<tr><td><b>Tramadol</b></td><td>50–100 mg, höchstens 400 mg/Tag</td><td>Epilepsie; Vorsicht mit Antidepressiva</td></tr>
<tr><td><b>Morphin retard</b></td><td>Beginn 10–20 mg 2×/Tag</td><td>Schwerer Nierenschwäche, Ileus</td></tr>
<tr><td><b>Fentanyl-Pflaster</b></td><td>Ab 12 µg/h, Wechsel alle 72 h</td><td>Akutem Schmerz, ohne Opioidgewöhnung</td></tr>
<tr><td><b>Piritramid</b></td><td>3,75–7,5 mg langsam i.v., nach Wirkung wiederholen</td><td>Fehlender Überwachung</td></tr></table>
<p><b>Zum Opioid gehören immer:</b></p>
<ul><li><b>Abführmittel</b> ab dem ersten Tag, z. B. Macrogol.</li>
<li><b>Bedarfsdosis:</b> schnelles Opioid, ein Sechstel der Tagesdosis. Bei 60 mg Morphin sind das 10 mg.</li>
<li><b>Mittel gegen Übelkeit</b> bei Bedarf, z. B. Metoclopramid, höchstens fünf Tage.</li></ul>
<p><b>Mittel wechseln:</b> Tagesdosis umrechnen, dann etwa ein Drittel bis die Hälfte weniger geben. 60 mg Morphin oral entsprechen rechnerisch 25 µg/h Fentanyl.</p>
<p><b>Magenschutz</b> mit Pantoprazol bei Alter über 65, früherem Ulkus, Cortison, ASS oder Gerinnungshemmern.</p>
<p class="kt"><b>Merke:</b> Morphin nie ohne Abführmittel und Bedarfsdosis. Schwaches und starkes Opioid nicht kombinieren, dasselbe Opioid in langsamer und schneller Form schon.</p>
<p class="kt"><b>Merke:</b> Bei GFR unter 30 kein Morphin: Fentanyl oder Buprenorphin in niedriger Dosis sind erste Wahl.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Messen:</b> Die Pflege fragt mindestens einmal je Schicht nach dem Schmerzwert und trägt ihn in die Kurve ein. Ab etwa 3 in Ruhe oder 5 bei Bewegung: handeln.</li>
<li><b>Vollständig anordnen:</b> Mittel, Dosis, Weg, Zeiten, Bedarf, Mindestabstand, Tageshöchstmenge.</li>
<li><b>Beispiel:</b> „Metamizol 1 g als Kurzinfusion 6–12–18–24 Uhr. Bei Schmerz über 4: Morphin 10 mg oral, Abstand 4 Stunden, höchstens 4×/Tag.“</li>
<li><b>Betäubungsmittel:</b> Die Pflege entnimmt aus dem verschlossenen Schrank und trägt Menge, Patient und Restbestand ein.</li>
<li><b>Wirkung prüfen:</b> i.v. nach 15, oral nach 60 Minuten.</li>
<li><b>Entlassung:</b> Dosis, Dauer und Ausschleichen in den Arztbrief.</li></ol>
<p><b>Aufklärung Metamizol:</b> „Bei Fieber, Halsweh oder wunden Stellen im Mund sofort absetzen und noch am selben Tag zum Arzt, auch kurz nach Ende der Behandlung.“ Gespräch dokumentieren.</p>
<p><b>Aufklärung Morphin:</b> „Richtig dosiert macht es Sie bei Tumorschmerz selten süchtig. Fahren Sie in der Einstellungsphase nicht Auto.“</p>
<p><b>Oberarzt oder Schmerzdienst rufen</b> bei Schmerz trotz zweier Dosen, plötzlicher Zunahme, Atemfrequenz unter 10 oder früherer Opioidabhängigkeit.</p>
<p class="kt"><b>Merke:</b> „Bei Bedarf“ ohne Dosis, Abstand und Höchstmenge ist keine Anordnung. Die Pflege darf sie so nicht ausführen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Zimmer 12, 3 Uhr: Atemfrequenz 6, Pupillen eng, kaum weckbar. Was zuerst?</p>
<ol><li><b>Atmung:</b> laut ansprechen, Kiefer vorziehen, Sauerstoff, mit Maske und Beutel beatmen. Hilfe rufen.</li>
<li><b>Opioid stoppen:</b> Pumpe aus, Pflaster ab.</li>
<li><b>Naloxon</b> 0,04–0,1 mg i.v. alle zwei bis drei Minuten, bis die Atemfrequenz über 10 liegt.</li>
<li><b>Überwachen:</b> Naloxon wirkt kürzer als Morphin. Oft ist eine Infusion nötig.</li>
<li><b>Ursache suchen:</b> Nierenversagen, Rechenfehler, Fieber unter Pflaster, zusätzliches Schlafmittel.</li></ol>
<table><tr><th>Notfall</th><th>Handeln</th></tr>
<tr><td><b>Agranulozytose</b></td><td>Metamizol stoppen, Einzelzimmer, Blutkulturen; bei Fieber sofort Breitspektrum-Antibiotikum</td></tr>
<tr><td><b>Anaphylaxie</b></td><td>Infusion stoppen, Adrenalin 0,5 mg i.m., Volumen</td></tr>
<tr><td><b>Ulkusblutung</b></td><td>NSAR stoppen, Kreuzblut, Pantoprazol i.v., Endoskopie</td></tr>
<tr><td><b>Paracetamolüberdosis</b></td><td>Giftnotruf, Spiegel, Acetylcystein früh, auch ohne Beschwerden</td></tr></table>
<p class="kt"><b>Merke:</b> Erst beatmen, dann Naloxon. Ziel ist ausreichende Atmung, nicht Hellwachheit, sonst kommen Schmerz und Entzug schlagartig.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Schmerz messen → Typ bestimmen → Risiken prüfen → Stufe wählen → Begleitmittel → Wirkung kontrollieren.</p>
<ul><li>„Womit behandeln Sie eine Nierenkolik?“ – Metamizol 1 g als Kurzinfusion, weil es auch krampflösend wirkt. Reicht es nicht, ein Opioid.</li>
<li>„Darf man bei Pankreatitis Opioide geben?“ – Ja. Der Krampf des Oddi-Schließmuskels ist klinisch nicht bedeutsam.</li>
<li>„Warum kein Ibuprofen bei Herzinsuffizienz?“ – Es hält Salz und Wasser zurück und schwächt Diuretikum und ACE-Hemmer.</li>
<li>„Morphin 30 mg oral, wie viel i.v.?“ – Etwa 10 mg, weil die Leber viel abfängt.</li></ul>
<p><b>Häufige Fehler:</b> Abführmittel vergessen, Metamizol ohne Aufklärung geben, Pflaster bei akutem Schmerz kleben, Paracetamol für entzündungshemmend halten.</p>
<p class="kt"><b>Merke:</b> Nennen Sie zu jedem Schmerzmittel sofort die eine gefährliche Nebenwirkung und wie Sie vorbeugen. Danach fragt jeder Prüfer.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>CO₂</dt><dd>Kohlendioxid</dd><dt>COX</dt><dd>Cyclooxygenase</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>GFR</dt><dd>glomeruläre Filtrationsrate, Maß der Nierenfunktion</dd><dt>i.m.</dt><dd>intramuskulär, in den Muskel</dd><dt>INR</dt><dd>International Normalized Ratio, Gerinnungswert</dd><dt>i.v.</dt><dd>intravenös, in die Vene</dd><dt>NSAR</dt><dd>nichtsteroidale Antirheumatika</dd><dt>pAVK</dt><dd>periphere arterielle Verschlusskrankheit</dd><dt>QT, QTc</dt><dd>Abschnitt im EKG, frequenzkorrigiert</dd><dt>WHO</dt><dd>Weltgesundheitsorganisation</dd></dl>` }
  ],
  summary: [
    { h: 'WHO-Stufenschema', points: ['Stufe I: Nicht-Opioid (± Koanalgetikum/Adjuvans)', 'Stufe II: Nicht-Opioid + niedrigpotentes Opioid (Tramadol, Tilidin/Naloxon, Codein/Dihydrocodein)', 'Stufe III: Nicht-Opioid + hochpotentes Opioid (Morphin, Oxycodon, Hydromorphon, Fentanyl, Buprenorphin)', 'Nie zwei Opioide kombinieren; Stufe II darf bei starken Schmerzen übersprungen werden (niedrig dosiertes Stufe-III-Opioid)', 'Prinzipien: „by the mouth, by the clock, by the ladder“ – oral, nach festem Zeitschema (Retardpräparat), Bedarfsmedikation zusätzlich', 'Durchbruchschmerz: schnell freisetzendes Opioid als Bedarf, Einzeldosis etwa 1/6 der Opioid-Tagesdosis', 'Opioidwechsel (Rotation): bisherige Tagesdosis inkl. Bedarfsgaben in Morphinäquivalente umrechnen, mit nur 50–70 % der errechneten Dosis des neuen Opioids beginnen (unvollständige Kreuztoleranz), dann titrieren'] },
    { h: 'Opioide – Wirkung & Nebenwirkungen', points: ['Agonisten an µ-, κ-, δ-Rezeptoren; µ: Analgesie, Atemdepression, Euphorie, Miosis, Obstipation, Abhängigkeit', 'NW: Atemdepression (CO₂↑ → Hirndruck↑), Sedierung, Übelkeit (v. a. initial), Obstipation (keine Toleranz!), Harnverhalt, Hypotonie, Pruritus', 'Obstipation immer prophylaktisch behandeln (Macrogol, Bisacodyl/Natriumpicosulfat); reicht das nicht: PAMORA (Methylnaltrexon s.c., Naloxegol p.o.) – nur im Darm wirkende µ-Antagonisten, Analgesie bleibt erhalten', 'Übelkeit: Toleranz nach etwa 1–2 Wochen, so lange Antiemetikum (MCP 1. Wahl, alternativ Haloperidol)', 'Toleranz entsteht für Analgesie, Atemdepression und Hustendämpfung – nicht für Miosis und Darmwirkung', 'Intoxikationstrias: Miosis, Atemdepression, Koma (dazu Bradykardie, Hypotonie, Hypothermie)', 'Antidot: Naloxon i.v. titrieren – kurze Halbwertszeit (etwa 1 h) → Gefahr der Renarkotisierung, überwachen; bei Abhängigen löst es einen akuten Entzug aus', 'Buprenorphin haftet sehr fest am Rezeptor → Naloxon wirkt nur in hoher Dosis, Atmung notfalls beatmen', 'Opioidentzug = Gegenteil der Opioidwirkung: Mydriasis, Tränen-/Nasenfluss, Gänsehaut, Schwitzen, Diarrhö, Unruhe, Schmerzen; Gipfel nach etwa 1–2 Tagen; Clonidin dämpft die Sympathikusaktivierung'] },
    { h: 'Opioide – Besonderheiten', points: ['Tramadol: serotonerg (Serotonin-Syndrom mit SSRI/MAO-Hemmern), senkt Krampfschwelle, viel Übelkeit; kein BtM', 'Tilidin nur mit Naloxon; nicht retardierte Tropfen sind BtM-pflichtig', 'Codein: CYP2D6-abhängig (Ultra-rapid-Metabolisierer → Intoxikation), Antitussivum', 'Fentanyl-Pflaster nur bei opioidgewohnten, stabil eingestellten Patienten; Wirkbeginn und -ende um viele Stunden verzögert, Fieber/Wärme erhöht Resorption', 'Pethidin wegen neurotoxischem Metaboliten (Krampfanfälle) zurückhaltend; Piritramid i.v. im Aufwachraum', 'Buprenorphin: partieller µ-Agonist mit Ceiling-Effekt, sublingual/transdermal; schwächt gleichzeitig gegebene reine Agonisten ab (ein Grund, Opioide nie zu kombinieren)', 'Fentanyl etwa 100-mal stärker als Morphin; rasche i.v.-Gabe kann eine Thoraxrigidität auslösen', 'Leberinsuffizienz: Hydromorphon günstig (Glucuronidierung, kein CYP-Abbau); CYP3A4-Hemmer (Makrolide, Azole, Grapefruit) verstärken Fentanyl/Oxycodon, Induktoren (Carbamazepin, Phenytoin, Johanniskraut) schwächen ab', 'Pankreatitis, Gallen- und Nierenkolik: Opioide erlaubt – der Oddi-Spasmus ist klinisch nicht relevant; Tramadol wegen starker Übelkeit ungünstig; bei Kolik zuerst Metamizol, ggf. plus Butylscopolamin i.v.', 'Loperamid: peripheres Opioid, nicht ZNS-gängig → Antidiarrhoikum'] },
    { h: 'Nicht-Opioid-Analgetika', points: ['NSAR (Ibuprofen, Diclofenac, Naproxen): saure Analgetika, reichern sich im entzündeten Gewebe an; reversible COX-1/2-Hemmung – analgetisch, antipyretisch, antiphlogistisch', 'Paracetamol und Metamizol sind nichtsauer → kaum antiphlogistisch', 'ASS hemmt COX irreversibel, Wirkung dosisabhängig: 75–100 mg/d Thrombozytenhemmung (hält die Thrombozytenlebensdauer an), 0,5–1 g analgetisch/antipyretisch, 3–5 g/d antiphlogistisch', 'Coxibe (Celecoxib, Etoricoxib, Parecoxib): COX-2-selektiv, weniger Ulzera, aber kardiovaskuläres Risiko', 'Paracetamol: analgetisch/antipyretisch, kaum antiphlogistisch; Einzeldosis max. 1 g, Höchstdosis etwa 60 mg/kg bzw. 4 g/d (≥ 50 kg), bei Leberrisiko weniger', 'Metamizol: stärkstes Nicht-Opioid, analgetisch, antipyretisch, spasmolytisch – gut bei viszeralen/kolikartigen Schmerzen; i.v. nur verdünnt als Kurzinfusion (Blutdruckabfall, Anaphylaxie); harmlose Rotfärbung des Urins'] },
    { h: 'Nicht-Opioide – Risiken & Kontraindikationen', points: ['NSAR: Ulkus/Blutung (PPI-Schutz bei Risiko/Dauertherapie, v. a. zusammen mit Glucocorticoiden oder Antikoagulanzien), Nierenschaden (v. a. mit ACE-Hemmer + Diuretikum = „triple whammy“), Hyperkaliämie, Hypertonie, Herzinsuffizienz-Dekompensation', 'Analgetika-Asthma; Samter-Trias (M. Widal): NSAR-Intoleranz + Polyposis nasi + Asthma', 'NSAR verzögern die Ausscheidung von Methotrexat → MTX-Toxizität', 'Analgetika-Nephropathie nach jahrelangem Mischanalgetika-Abusus: interstitielle Nephritis mit Papillennekrosen (Markischämie durch fehlende Prostaglandine), renale Anämie, Polyurie, Kolik durch abgehende Papille', 'ASS: Tinnitus/Hörverlust bei hoher Dosis, Harnsäureretention (Gichtanfall)', 'Diclofenac/Coxibe kontraindiziert bei KHK, pAVK, zerebrovaskulärer Erkrankung, Herzinsuffizienz NYHA II–IV', 'Ibuprofen vor ASS eingenommen hebt die Thrombozytenhemmung von ASS auf → ASS mindestens 30 min vor Ibuprofen', 'ASS bei Kindern/Jugendlichen mit Virusinfekt: Reye-Syndrom', 'Paracetamol-Überdosis: toxischer CYP-Metabolit wird normal durch Glutathion entgiftet; ist Glutathion erschöpft → Leberzellnekrosen, Leberversagen nach 2–3 Tagen Latenz; Antidot N-Acetylcystein (liefert SH-Gruppen, früh, nach Spiegel-Nomogramm)', 'Metamizol: Agranulozytose (dosisunabhängig, unvorhersehbar, jederzeit möglich, auch kurz nach Behandlungsende; Aufklärung: Fieber/Halsschmerzen/Mundulzera → absetzen, Differenzialblutbild; keine Routinekontrollen), Anaphylaxie, Leberschaden', 'Agranulozytose-Therapie: alle verdächtigen Medikamente absetzen, Umkehrisolation, bei Fieber Blutkulturen und sofort Breitspektrum-Antibiotikum, ggf. G-CSF; Fieber physikalisch, Schmerz mit Opioiden (keine Nicht-Opioide); Erholung meist in 1–2 Wochen'] },
    { h: 'Schwangerschaft & Koanalgetika', points: ['Schwangerschaft: Paracetamol Mittel der Wahl; NSAR ab 20. SSW nur nach strenger Abwägung, im 3. Trimenon kontraindiziert (Ductus-Verschluss, Oligohydramnion); Metamizol im 3. Trimenon kontraindiziert', 'Neuropathischer Schmerz: Gabapentin/Pregabalin, Amitriptylin, Duloxetin; Trigeminusneuralgie: Carbamazepin', 'Knochenmetastasen: Bisphosphonate/Denosumab, Bestrahlung; Nervenkompression/Hirndruck: Glucocorticoide', 'Zusätzlich: Regionalanästhesie, Physiotherapie, Psychotherapie (multimodal)'] },
    { h: 'Recht (BtM) & Prüfungsfallen', points: ['Stufe-III-Opioide (und nicht retardiertes Tilidin) auf dreiteiligem BtM-Rezept, einlösbar bis 7 Tage nach Ausstellung', 'Opioide sind keine „Sucht-Gefahr“ in der Tumorschmerztherapie, wenn indiziert – Unterdosierung ist der häufigere Fehler', 'Morphin p.o. : i.v. etwa 3 : 1; Niereninsuffizienz: Morphin-Metabolite kumulieren → bei GFR < 30 ml/min Fentanyl oder Buprenorphin 1. Wahl, Hydromorphon mit Vorsicht', 'Keine Fahrtüchtigkeit in der Einstellungsphase oder nach Dosisänderung'] }
  ],
  updates: [
    { text: 'Stufe II ist kein Pflichtschritt: bei starken (Tumor-)Schmerzen kann direkt mit niedrig dosiertem Stufe-III-Opioid begonnen werden.', ref: 'S3-Leitlinie Palliativmedizin (2026)' },
    { text: 'Quelle nennt Pethidin p.o. als Standardoption – in Deutschland wegen Norpethidin (Krampfanfälle) kaum noch empfohlen.', ref: 'S3-Leitlinie akute perioperative Schmerzen (AWMF 2021)' },
    { text: 'NSAR in der Schwangerschaft: nicht nur im 3. Trimenon kritisch, sondern ab der 20. SSW (fetale Nierenfunktion, Oligohydramnion) nur nach strenger Abwägung.', ref: 'Fachinformationen NSAR' },
    { text: 'Das Lehrbuch KP empfiehlt bei Pankreatitis bevorzugt Pethidin oder Buprenorphin (weniger spasmogen). Laut Leitlinie ist der Oddi-Spasmus klinisch nicht relevant; alle Opioide können eingesetzt werden, Pethidin ist wegen Norpethidin eher zu meiden.', ref: 'S3-Leitlinie Pankreatitis (DGVS 2021)' },
    { text: 'Die Pharmakologie-Quelle nennt Doxapram als Antidot bei Buprenorphin-Überdosis. Heute: Naloxon in hoher Dosis bzw. als Infusion und Beatmung; Doxapram wird dafür nicht empfohlen.', ref: 'ERC-Leitlinien Reanimation, besondere Umstände (ERC 2025); Fachinformation Buprenorphin' },
    { text: 'Metamizol: Die Pharmakologie-Quelle empfiehlt regelmäßige Blutbildkontrollen. Das wird nicht mehr empfohlen, weil sie die plötzliche Agranulozytose nicht früh erkennen. Stattdessen aufklären, bei Symptomen sofort absetzen und Differenzialblutbild bestimmen; nach bestätigter Agranulozytose nie wieder geben.', ref: 'Rote-Hand-Brief Metamizol (Dezember 2024)' },
    { text: 'Opioid bei schwerer Nierenschwäche (GFR unter 30 ml/min): erste Wahl sind Fentanyl oder Buprenorphin in niedriger Dosis. Hydromorphon ist mit Vorsicht möglich, Morphin möglichst vermeiden.', ref: 'S3-Leitlinie Palliativmedizin (2026)' },
    { text: 'Die Pharmakologie-Quelle nennt für das BtM-Rezept 8 Tage Gültigkeit und das Kennzeichen „A“. Heute: einlösbar bis 7 Tage nach Ausstellung, Höchstmengen und „A“ sind seit April 2023 abgeschafft.', ref: 'BtMVV (Änderung 2023)' }
  ],
  fall: {
    titel: 'Kaum weckbar unter Morphin',
    grund: 'Frau K., 74 Jahre, 62 kg, wird um 9 Uhr mit dem Rettungsdienst gebracht, weil ihr Sohn sie morgens kaum wecken konnte.',
    anamnese: 'Triage: Bewusstseinsstörung mit langsamer Atmung, sofort in den Schockraum. Der Sohn berichtet. „Welche Krankheiten hat Ihre Mutter?“ – Brustkrebs mit Knochenmetastasen, Bluthochdruck. „Welche Medikamente?“ – Morphin retard 60 mg morgens und abends seit drei Monaten, gut vertragen, Macrogol, Ramipril 5 mg, Hydrochlorothiazid 12,5 mg. „Hat sich etwas geändert?“ – Vor sechs Tagen stärkere Rückenschmerzen, seitdem selbst gekauftes Ibuprofen, dreimal täglich zwei Tabletten zu 400 mg. „Hat sie getrunken und Wasser gelassen?“ – Wenig, sie erbrach drei Tage lang. „Kann sie zu viele Tabletten genommen haben, war sie verzweifelt?“ – Die Wochendosette stimmt, kein Hinweis auf Selbsttötungsabsicht. Kein Schlafmittel, keine Allergien.',
    befunde: 'Öffnet die Augen nur auf Schmerzreiz. Atemfrequenz 6/min, SpO₂ 84 % bei Raumluft, RR 102/58 mmHg, Puls 58/min, Temperatur 36,0 °C, Blutzucker 112 mg/dl. Pupillen beidseits stecknadelkopfgroß. Einzelne Muskelzuckungen an den Armen. Keine Lähmung, keine Nackensteifigkeit, keine Kopfwunde. Zunge trocken, Hautfalten bleiben stehen. Lunge frei, Bauch weich, Blase nicht tastbar. Kein Opioidpflaster gefunden.',
    diagnostik: 'Arterielle Blutgase: pH 7,18, pCO₂ 74 mmHg, Bicarbonat 26 mmol/l, Laktat 1,4 mmol/l. Kreatinin 3,4 mg/dl (vor sechs Wochen 0,9), GFR 13 ml/min, Kalium 5,9 mmol/l, Calcium normal, Hämoglobin 11,2 g/dl. EKG: Sinusbradykardie, keine hohen T-Wellen. Sonographie: Nieren normal groß, kein Harnstau, untere Hohlvene schmal.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 74 Jahre, vorstellen, die heute kaum weckbar vom Rettungsdienst gebracht wurde. Sie nimmt wegen Knochenmetastasen bei Mammakarzinom seit drei Monaten 120 mg Morphin täglich. Seit sechs Tagen nahm sie zusätzlich 2400 mg Ibuprofen am Tag, dazu Ramipril und Hydrochlorothiazid, und trank wegen Erbrechens wenig. Sie atmet sechsmal pro Minute, die Pupillen sind stecknadelkopfgroß, der pCO₂ liegt bei 74 mmHg. Das Kreatinin ist von 0,9 auf 3,4 mg/dl gestiegen, ein Harnstau besteht nicht. Ich gehe von einer Opioidintoxikation durch angestaute Morphin-Abbauprodukte bei akutem Nierenversagen aus. Wir haben sie beatmet, Naloxon titriert und verlegen sie auf die Intensivstation.',
      diagnose: 'Opioidintoxikation durch Kumulation von Morphin-Metaboliten bei akutem prärenalem Nierenversagen (NSAR, ACE-Hemmer, Diuretikum und Volumenmangel)',
      ddx: 'Einnahme zu vieler Morphintabletten (Dosette stimmt); Hirnmetastase oder Hirnblutung (keine Herdzeichen; CT, falls sie nach Naloxon nicht aufklart); Hyperkalzämie bei Knochenmetastasen (Calcium normal); Unterzuckerung (Blutzucker normal); Sepsis (kein Fieber, Laktat normal, trotzdem Infektzeichen prüfen); CO₂-Narkose bei Lungenkrankheit (keine Vorerkrankung).',
      vorgehen: 'Schritt 1: ABCDE. Atemweg freimachen, mit Maske und Beutel und Sauerstoff beatmen, weil der CO₂-Stau sie akut gefährdet. Schritt 2: Monitor, Zugang, Blutzucker, Blutgase. Schritt 3: Enge Pupillen plus langsame Atmung heißt Opioid: Naloxon 0,04 mg i.v. alle zwei bis drei Minuten. Schritt 4: Ursache suchen. Eine stabile Dosis über Monate vergiftet nicht plötzlich, also Niere prüfen. Schritt 5: Sonographie zum Ausschluss eines Harnstaus. Schritt 6: Oberarzt und Intensivstation sofort informieren. Schritt 7: Patientenverfügung und Behandlungswunsch klären. Dokumentiert werden Zeiten, Atemfrequenz, jede Naloxondosis und die selbst gekauften Mittel.',
      therapie: 'Nach insgesamt 0,16 mg Naloxon Atemfrequenz 12/min, sie nennt ihren Namen, ohne starke Schmerzen. Weil Naloxon kürzer wirkt, folgt eine Naloxoninfusion auf der Intensivstation. Morphin, Ibuprofen, Ramipril und Hydrochlorothiazid stoppen. Balancierte Vollelektrolytlösung nach Kreislauf und Urinmenge; Kalium, Blutgase und EKG engmaschig. Nach 24 Stunden ist sie wach, Schmerz 6 von 10. Jetzt kein Morphin, sondern Fentanyl i.v. in kleinen Schritten, später Pflaster 25 µg/h: Rechnerisch wären es 50 µg/h, wegen Niere und Kreuztoleranz nur die Hälfte. Metamizol nach Aufklärung dazu. Rückenschmerz abklären: MRT der Wirbelsäule und Bestrahlung mit der Onkologie. An Tag 6 Kreatinin 1,2 mg/dl. Arztbrief: „Keine NSAR, auch nicht frei verkäuflich.“'
    }
  },
  notes: {
    'Stufe-III-Opioid': 'Hochpotentes Opioid der dritten WHO-Stufe, z. B. Morphin, Hydromorphon, Fentanyl. Es braucht ein BtM-Rezept und wirkt mit steigender Dosis immer stärker (Ausnahme Buprenorphin).',
    'Koanalgetikum': 'Mittel, das eigentlich gegen etwas anderes zugelassen ist, bei bestimmten Schmerzen aber hilft, z. B. Amitriptylin oder Gabapentin bei Nervenschmerz. Ein Adjuvans behandelt dagegen Nebenwirkungen, z. B. ein Abführmittel zum Opioid.',
    'niedrigpotentes Opioid': 'Schwächer wirksames Opioid mit Höchstdosis, z. B. Tramadol. Reicht es nicht, wechselt man auf ein hochpotentes und gibt nicht beide zusammen.',
    'Retardpräparat': 'Gibt den Wirkstoff langsam über 8–24 Stunden frei und hält den Spiegel gleichmäßig. Nie zerkauen oder mörsern, sonst kommt die ganze Dosis auf einmal.',
    'Durchbruchschmerz': 'Plötzliche Schmerzspitze trotz guter Dauertherapie. Dafür ordnet man eine schnell wirkende Bedarfsdosis an, mit Einzeldosis, Mindestabstand und Höchstmenge pro Tag, damit die Pflege selbstständig handeln kann.',
    'Morphinäquivalente': 'Umrechnung aller Opioide auf die Stärke von oralem Morphin. So kann man vergleichen und beim Wechsel die neue Dosis berechnen.',
    'unvollständige Kreuztoleranz': 'Der Körper ist an das alte Opioid gewöhnt, an das neue aber nur teilweise. Die volle umgerechnete Dosis könnte die Atmung lähmen, darum startet man niedriger.',
    'titrieren': 'In kleinen Schritten geben und nach jedem Schritt die Wirkung prüfen, bis das Ziel erreicht ist.',
    'µ-, κ-, δ-Rezeptoren': 'Drei Typen von Opioidrezeptoren (mü, kappa, delta). Der µ-Rezeptor ist der wichtigste: Er macht Schmerzfreiheit, aber auch Atemdepression und Sucht.',
    'Miosis': 'Enge, „stecknadelkopfgroße“ Pupillen. Zusammen mit flacher Atmung und Koma sehr typisch für eine Opioidvergiftung.',
    'Atemdepression': 'Das Atemzentrum reagiert kaum noch auf CO₂, der Patient atmet langsam und flach. Atemfrequenz zählen! Unter etwa 8–10/min ist Gefahr; Müdigkeit kommt vorher und ist das Warnzeichen.',
    'Renarkotisierung': 'Naloxon wirkt kürzer als viele Opioide. Lässt es nach, fällt der Patient wieder ins Koma. Darum am Monitor überwachen und nicht nach Hause lassen, auch wenn er wach ist.',
    'akuten Entzug': 'Naloxon verdrängt das Opioid schlagartig: Unruhe, Erbrechen, Herzrasen, Schmerzen. Darum in kleinen Schritten von 0,04–0,1 mg geben, bis der Patient wieder ausreichend atmet, nicht bis er hellwach ist.',
    'serotonerg': 'Verstärkt die Wirkung von Serotonin. Zusammen mit Antidepressiva kann zu viel Serotonin entstehen: Unruhe, Schwitzen, Zuckungen (Serotonin-Syndrom).',
    'senkt Krampfschwelle': 'Das Gehirn krampft leichter. Bei bekannter Epilepsie anderes Schmerzmittel wählen.',
    'Tilidin nur mit Naloxon': 'Der Zusatz soll Missbrauch verhindern: Geschluckt baut die Leber Naloxon ab, gespritzt blockiert es die Opioidwirkung und löst bei Abhängigen Entzug aus.',
    'opioidgewohnten': 'Der Patient nimmt schon länger regelmäßig Opioide. Bei einem ungewohnten („opioidnaiven“) Patienten kann ein Fentanyl-Pflaster tödlich sein. Altes Pflaster immer entfernen, bevor das neue klebt.',
    'Aufwachraum': 'Raum neben dem OP, in dem Patienten nach der Narkose überwacht werden, bis Atmung, Kreislauf und Schmerz stabil sind. Piritramid (Dipidolor®) ist dort in Deutschland das übliche Opioid.',
    'Ceiling-Effekt': 'Deckeneffekt: Ab einer gewissen Dosis wird die Wirkung nicht stärker, nur die Nebenwirkungen nehmen zu.',
    'Oddi-Spasmus': 'Krampf des Schließmuskels an der Mündung des Gallengangs. Früher vermied man deshalb Morphin bei Pankreatitis; das gilt heute als nicht belegt. Schmerzfreiheit geht vor.',
    'saure Analgetika': 'Schwache Säuren wie Ibuprofen sammeln sich im sauren, entzündeten Gewebe. Dort hemmen sie die Entzündung gut, aber auch im Magen und in der Niere reichern sie sich an.',
    'Kurzinfusion': 'Medikament in 50–100 ml Lösung über 15–30 Minuten. Metamizol zu schnell gespritzt kann den Blutdruck gefährlich senken.',
    'viszeralen/kolikartigen Schmerzen': 'Schmerz innerer Organe: dumpf, schlecht zu orten, bei Kolik wellenförmig mit Unruhe. Gegenteil ist der somatische Schmerz, der stechend und genau zu orten ist.',
    'Agranulozytose': 'Fast alle neutrophilen Granulozyten verschwinden (< 500/µl). Den Patienten vor Metamizol aufklären: „Bei Fieber, Halsschmerzen oder wunden Stellen im Mund sofort absetzen und zum Arzt.“ Dies dokumentieren.',
    'Umkehrisolation': 'Der Patient wird vor Keimen der anderen geschützt: Einzelzimmer, Besucher und Personal tragen Mundschutz und desinfizieren die Hände. Bei der normalen Isolation schützt man umgekehrt die anderen.',
    'Samter-Trias': 'Asthma, Nasenpolypen und Unverträglichkeit von ASS/NSAR (Morbus Widal). Vor jedem NSAR nach Asthma fragen.',
    'Papillennekrosen': 'Absterben der Nierenpapillen, weil die innere Niere schlecht durchblutet wird. Abgehende Stücke können wie ein Stein eine Kolik machen.',
    'Glutathion': 'Schutzstoff der Leber, der das giftige Abbauprodukt von Paracetamol abfängt. Bei Alkoholkranken und Mangelernährten ist weniger da, darum niedrigere Höchstdosis.',
    'Nomogramm': 'Diagramm (Rumack-Matthew): Paracetamolspiegel gegen Stunden seit der Einnahme, ab 4 Stunden verwertbar. Liegt der Wert über der Linie, gibt man N-Acetylcystein. Im Zweifel sofort beginnen und den Giftnotruf anrufen.',
    'Latenz': 'Beschwerdefreie Zeit. Tückisch: Am ersten Tag nur Übelkeit, der Patient wirkt gesund, die Leber versagt erst danach.',
    'Ductus-Verschluss': 'Der Ductus arteriosus leitet beim Fetus Blut an der Lunge vorbei. NSAR können ihn vor der Geburt verschließen, das Herz des Kindes wird überlastet.',
    'multimodal': 'Mehrere Behandlungswege gleichzeitig: Medikamente, Bewegung, Psychotherapie, Nervenblockade. Bei chronischem Schmerz wirksamer als Tabletten allein.',
    'Morphin p.o. : i.v.': 'Geschluckt kommt wegen des First-Pass-Effekts nur etwa ein Drittel an: 30 mg oral entsprechen etwa 10 mg i.v. Verwechslung ist ein klassischer, gefährlicher Fehler.',
    'Morphin-Metabolite': 'Abbauprodukte wie Morphin-6-Glucuronid wirken selbst stark und gehen über die Niere. Bei Nierenschwäche sammeln sie sich an: Müdigkeit, Zuckungen, Atemstillstand.',
    'triple whammy': '„Dreifachschlag“ gegen die Niere: ACE-Hemmer/Sartan + Diuretikum + NSAR lassen den Filterdruck zusammenbrechen.',
    'SH': 'Schwefel-Wasserstoff-Gruppe (Thiolgruppe). N-Acetylcystein liefert sie, die Leber baut daraus neues Glutathion.',
    'ARB': 'Angiotensin-Rezeptorblocker, in Deutschland meist „Sartan“ genannt, z. B. Candesartan. Zusammen mit NSAR und Diuretikum gefährlich für die Niere.',
    'ACE': 'Angiotensin-Converting-Enzym. Es macht aus Angiotensin I das stark gefäßverengende Angiotensin II und baut zugleich Bradykinin ab. ACE-Hemmer (Endung „-pril“, z. B. Ramipril) blockieren beides: Der Blutdruck sinkt, aber durch das Bradykinin kann Reizhusten entstehen.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (75–100 mg/d) hemmt sie dauerhaft die Blutplättchen und schützt so vor Infarkt und Schlaganfall. Höher dosiert wirkt sie gegen Schmerz und Fieber.',
    'BtM': 'Betäubungsmittel: Substanzen mit Suchtpotenzial, für die besondere gesetzliche Regeln gelten (z. B. Morphin, Fentanyl). Auf Station liegen sie in einem verschlossenen Schrank, und jede Entnahme wird im BtM-Buch dokumentiert.',
    'COX': 'Cyclooxygenase: Enzym, das aus Arachidonsäure Prostaglandine und Thromboxan bildet. Prostaglandine machen Schmerz, Fieber und Entzündung, schützen aber auch Magen und Niere. Daher kommen Wirkung und Nebenwirkung der NSAR.',
    'COX-1': 'Dauerhaft vorhandene Form der Cyclooxygenase: schützt die Magenschleimhaut und bildet in Blutplättchen das gerinnungsfördernde Thromboxan. Hemmung bedeutet Ulkusrisiko und schwächere Plättchen.',
    'CO₂': 'Kohlendioxid. Es entsteht im Stoffwechsel und wird abgeatmet. Atmet der Patient zu wenig, staut es sich: Das Blut wird sauer, die Hirngefäße weiten sich, und der Hirndruck steigt.',
    'CYP': 'Cytochrom P450: Enzymfamilie vor allem in der Leber, die viele Medikamente abbaut. Hemmt ein Mittel ein CYP-Enzym, steigt der Spiegel anderer Medikamente; regt es das Enzym an (Induktion), sinkt er.',
    'CYP3A4': 'Wichtigstes Abbauenzym für Medikamente in Leber und Darm. Hemmer (z. B. Clarithromycin, Azole, Grapefruit) lassen Spiegel steigen, Induktoren (z. B. Rifampicin, Johanniskraut) lassen sie sinken. Vor jedem neuen Mittel an Wechselwirkungen denken.',
    'G-CSF': 'Granulozyten-koloniestimulierender Faktor (z. B. Filgrastim, s.c.). Regt das Knochenmark an, schneller neutrophile Granulozyten zu bilden. Typische Nebenwirkung: Knochenschmerzen.',
    'KHK': 'Koronare Herzkrankheit: Atherosklerose verengt die Herzkranzarterien. Unter Belastung bekommt der Herzmuskel zu wenig Sauerstoff, das macht Angina pectoris; im schlimmsten Fall droht ein Infarkt.',
    'MAO': 'Monoaminooxidase: Enzym, das Serotonin, Noradrenalin und Dopamin abbaut (Typ A und B). Wird es gehemmt, steigen diese Botenstoffe. Zusammen mit serotonergen Mitteln droht ein Serotonin-Syndrom.',
    'MCP': 'Metoclopramid: Mittel gegen Übelkeit, das Dopaminrezeptoren blockiert und den Magen schneller entleert. Es kann Bewegungsstörungen auslösen, darum nur kurz und nie bei Parkinson.',
    'MTX': 'Methotrexat: Folsäure-Gegenspieler gegen Krebs (hohe Dosis) und Rheuma (niedrige Dosis, nur einmal pro Woche). Bei Rheuma aus Versehen täglich genommen, kann es tödlich sein.',
    'NSAR': 'Nichtsteroidale Antirheumatika, z. B. Ibuprofen, Diclofenac. Sie hemmen die Prostaglandinbildung und wirken gegen Schmerz, Fieber und Entzündung. Sie können Magen und Niere schädigen und eine Herzinsuffizienz verschlechtern.',
    'NW': 'Nebenwirkung(en): unerwünschte Wirkungen eines Medikaments bei normaler Anwendung. Über häufige und über gefährliche muss der Arzt den Patienten aufklären.',
    'NYHA': 'New York Heart Association: Einteilung der Herzinsuffizienz nach Beschwerden. I = keine, II = bei stärkerer, III = schon bei leichter Belastung, IV = in Ruhe.',
    'PAMORA': 'Peripher wirkende µ-Opioidrezeptor-Antagonisten. Sie heben die Opioidwirkung nur im Darm auf, weil sie nicht ins Gehirn gelangen. So löst sich die Verstopfung, und die Schmerzlinderung bleibt.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol): stoppen die Säurepumpe im Magen. Sie behandeln Ulkus und Reflux und schützen Risikopatienten unter NSAR oder Plättchenhemmern.',
    'SNRI': 'Serotonin-Noradrenalin-Wiederaufnahmehemmer, z. B. Venlafaxin und Duloxetin. Sie wirken gegen Depression, Duloxetin auch gegen Nervenschmerzen; der Blutdruck kann steigen.',
    'SSRI': 'Selektive Serotonin-Wiederaufnahmehemmer, z. B. Sertralin, Citalopram: häufigste Antidepressiva. Serotonin bleibt länger im synaptischen Spalt. Wechselwirkung: Mit weiteren serotonergen Mitteln droht ein Serotonin-Syndrom.',
    'SSW': 'Schwangerschaftswoche, gezählt ab dem ersten Tag der letzten Regelblutung. „24+0“ heißt: 24 vollendete Wochen und 0 Tage.',
    'pAVK': 'Periphere arterielle Verschlusskrankheit: verengte Beinarterien. Typisch sind Wadenschmerzen beim Gehen, die im Stehen verschwinden („Schaufensterkrankheit“).',
    'COX-2': 'Form der Cyclooxygenase, die vor allem bei Entzündung gebildet wird. Coxibe hemmen nur sie: weniger Ulzera, aber mehr Gefäßverschlüsse, weil das gefäßschützende Prostazyklin fehlt.',
    'EKG': 'Elektrokardiogramm: zeichnet den Herzstrom auf. Vor Levomethadon misst man die QT-Zeit, bei Nierenversagen sucht man Zeichen eines hohen Kaliums.',
    'GFR': 'Glomeruläre Filtrationsrate: wie viel Blutplasma die Nieren pro Minute filtern, normal über 90 ml/min. Das Labor schätzt sie aus Kreatinin, Alter und Geschlecht. Bei akutem Nierenversagen ist die Schätzung ungenau.',
    'INR': 'International Normalized Ratio: Gerinnungswert, normal etwa 1. Steigt er ohne Gerinnungshemmer, bildet die Leber zu wenig Gerinnungsfaktoren. Bei Paracetamolvergiftung ist er ein wichtiges Warnzeichen.',
    'QT': 'Abschnitt im EKG vom Beginn der Kammererregung bis zum Ende der Erholung. Ist er zu lang, droht eine gefährliche Kammertachykardie.',
    'QTc': 'QT-Zeit, auf die Herzfrequenz umgerechnet. Über 500 ms ist die Gefahr einer Torsade-de-pointes-Tachykardie hoch.',
    'WHO': 'Weltgesundheitsorganisation. Ihr Stufenschema von 1986 war für Tumorschmerzen gedacht und wird heute auch sonst als Orientierung genutzt.',
    'Prostaglandine': 'Gewebshormone aus Arachidonsäure. Sie steigern Schmerz, Fieber und Entzündung, schützen aber den Magen, durchbluten die Niere und halten beim Fetus den Ductus arteriosus offen.',
    'Leukotriene': 'Botenstoffe aus derselben Ausgangssubstanz wie Prostaglandine. Ist der COX-Weg blockiert, entstehen mehr davon. Sie verengen die Bronchien.',
    'Serotonin-Syndrom': 'Zu viel Serotonin durch eine Kombination von Mitteln: Unruhe, Schwitzen, Durchfall, Zittern, lebhafte Reflexe, Muskelzuckungen, Fieber. Alle serotonergen Mittel stoppen, überwachen, Benzodiazepin geben.',
    'Butylscopolamin': 'Krampflösendes Mittel (Buscopan®), das Acetylcholin an der glatten Muskulatur blockiert. Wirkt i.v. bei Koliken, geschluckt kaum. Vorsicht bei Engwinkelglaukom, Prostatavergrößerung und schnellem Puls.',
    'Levomethadon': 'Starkes Opioid mit sehr langer, schwer vorhersehbarer Halbwertszeit. Es sammelt sich über Tage an und verlängert die QT-Zeit, darum nur durch erfahrene Ärzte.',
    'Acetylcystein': 'Gegenmittel bei Paracetamolvergiftung: Es füllt den Glutathionspeicher der Leber wieder auf. Je früher, desto besser; innerhalb der ersten acht Stunden schützt es fast sicher.',
    'Piritramid': 'Starkes Opioid (Dipidolor®), etwas schwächer als Morphin, wirkt i.v. etwa 4–6 Stunden. In Deutschland das typische Mittel nach Operationen.',
    'Pantoprazol': 'Protonenpumpenhemmer: senkt die Säurebildung im Magen und schützt unter NSAR vor Ulkus und Blutung. Vor dem Frühstück einnehmen.',
    'Ausschleichen': 'Dosis in kleinen Schritten senken, statt plötzlich zu stoppen. Bei Opioiden nach längerer Einnahme nötig, sonst kommt es zu Entzug mit Unruhe, Schwitzen und Durchfall.',
    'Harnverhalt': 'Die Blase ist voll, der Patient kann aber nicht Wasser lassen. Opioide fördern das. Man tastet eine pralle Blase über dem Schambein, bestätigt mit Ultraschall und legt einen Katheter.',
    'Schmerzdienst': 'Team des Krankenhauses (meist Anästhesie und Pflege), das Patienten mit schwierigen Schmerzen oder Schmerzpumpen täglich besucht. Auf Station fordert man es per Konsil oder Anruf an.',
    'Breitspektrum-Antibiotikum': 'Antibiotikum gegen sehr viele Bakterienarten, z. B. Piperacillin/Tazobactam. Man gibt es, wenn der Erreger noch unbekannt ist und Warten gefährlich wäre. Nach der Kultur wählt man gezielter.',
    'Neuropathisch': 'Schmerz durch einen geschädigten Nerv, z. B. nach Gürtelrose oder bei Diabetes. Typisch sind Brennen, Einschießen und Taubheit. Normale Schmerzmittel helfen wenig, Pregabalin oder Amitriptylin besser.',
    'Bedarfsdosis': 'Zusätzliche, schnell wirkende Dosis bei Schmerzspitzen trotz Dauertherapie. Bei Opioiden etwa ein Sechstel der Tagesdosis. Wird sie oft gebraucht, erhöht man die Dauerdosis.'
  },
  flashcards: [
    { q: 'Antidot bei Opioid-Intoxikation?', a: 'Naloxon i.v. (titrierend), Cave kurze Halbwertszeit → Renarkotisierung.' },
    { q: 'Antidot bei Paracetamol-Überdosierung?', a: 'N-Acetylcystein (möglichst früh).' },
    { q: 'Gegen welche Opioid-Nebenwirkung entwickelt sich keine Toleranz?', a: 'Obstipation (und Miosis) – Laxans immer mitverordnen.' },
    { q: 'Gefährlichste Nebenwirkung von Metamizol?', a: 'Agranulozytose.' },
    { q: 'Welches Nicht-Opioid wirkt zusätzlich spasmolytisch?', a: 'Metamizol (gut bei Koliken/viszeralem Schmerz).' },
    { q: 'Welches Analgetikum ist in der Schwangerschaft Mittel der Wahl?', a: 'Paracetamol.' },
    { q: 'Was bedeutet „triple whammy“?', a: 'ACE-Hemmer/ARB + Diuretikum + NSAR → hohes Risiko für akutes Nierenversagen.' },
    { q: 'Warum ist Tilidin mit Naloxon kombiniert?', a: 'Missbrauchsschutz: Naloxon wird oral first-pass-metabolisiert, wirkt aber bei i.v.-Missbrauch antagonistisch.' },
    { q: 'Welches Opioid kann ein Serotonin-Syndrom auslösen?', a: 'Tramadol (v. a. mit SSRI, SNRI, MAO-Hemmern).' },
    { q: 'Was hebt die Thrombozytenhemmung von ASS auf?', a: 'Vorherige Einnahme von Ibuprofen (kompetitive Bindung an COX-1).' },
    { q: 'Was sind PAMORA?', a: 'Peripher wirkende µ-Opioidantagonisten (Methylnaltrexon, Naloxegol) gegen Opioid-Obstipation, ohne die Analgesie aufzuheben.' },
    { q: 'Klassische Trias der Opioidintoxikation?', a: 'Miosis, Atemdepression, Koma.' },
    { q: 'Wie hoch ist die Bedarfsdosis bei Durchbruchschmerz?', a: 'Etwa 1/6 der Opioid-Tagesdosis als schnell freisetzendes Opioid.' },
    { q: 'Was bedeutet der Ceiling-Effekt von Buprenorphin?', a: 'Ab einer bestimmten Dosis keine weitere Wirkungssteigerung (partieller Agonist).' },
    { q: 'Pupillen im Opioidentzug?', a: 'Mydriasis (dazu Gänsehaut, Rhinorrhö, Diarrhö, Unruhe).' },
    { q: 'Warum schaden NSAR der Niere?', a: 'Prostaglandine halten das zuführende Nierengefäß weit; fehlen sie, sinkt die Filtration.' },
    { q: 'Welche Opioide sind bei einer GFR unter 30 ml/min erste Wahl?', a: 'Fentanyl oder Buprenorphin, niedrig beginnen und vorsichtig steigern. Morphin meiden.' },
    { q: 'Werden unter Metamizol routinemäßige Blutbildkontrollen empfohlen?', a: 'Nein, seit Ende 2024 nicht mehr. Entscheidend: Aufklärung und sofortiges Differenzialblutbild bei Symptomen.' },
    { q: 'Was gehört zu jeder Bedarfsanordnung?', a: 'Mittel, Dosis, Weg, Anlass, Mindestabstand und Tageshöchstmenge.' },
    { q: 'Ziel der Naloxongabe bei Opioidüberdosis?', a: 'Ausreichende Atmung (über 10/min), nicht volle Wachheit; in Schritten von 0,04–0,1 mg i.v.' },
    { q: '60 mg Morphin oral pro Tag entsprechen welchem Fentanyl-Pflaster?', a: 'Rechnerisch 25 µg/h; beim Wechsel niedriger beginnen.' }
  ],
  pruefung: [
    { q: 'Erklären Sie das WHO-Stufenschema.', a: 'Das WHO-Stufenschema wurde ursprünglich für Tumorschmerzen entwickelt und gliedert die Therapie in drei Stufen. Stufe I sind Nicht-Opioide wie Metamizol, Paracetamol oder NSAR, Stufe II zusätzlich niedrigpotente Opioide wie Tramadol oder Tilidin/Naloxon, Stufe III zusätzlich hochpotente Opioide wie Morphin, Oxycodon, Hydromorphon oder Fentanyl. Auf jeder Stufe können Koanalgetika und Adjuvanzien ergänzt werden, etwa Antikonvulsiva bei neuropathischen Schmerzen, Laxanzien und Antiemetika. Man gibt die Medikamente möglichst oral, nach festem Zeitschema und mit zusätzlicher Bedarfsmedikation. Bei starken Schmerzen darf Stufe II übersprungen werden, und zwei Opioide werden nie kombiniert.' },
    { q: 'Ein Patient mit Tumorschmerzen ist nach Morphin-Gabe somnolent, Atemfrequenz 6/min, Pupillen stecknadelkopfgroß. Was tun Sie?', a: 'Das ist eine Opioid-Intoxikation mit Atemdepression. Ich sichere zuerst die Atmung nach ABCDE: Ansprache, Schmerzreiz, Atemwege freimachen, Sauerstoff und gegebenenfalls Maskenbeatmung. Dann gebe ich Naloxon i.v. in kleinen Schritten, bis die Atmung ausreichend ist, ohne die Analgesie vollständig aufzuheben, damit kein akuter Schmerz- oder Entzugszustand entsteht. Da Naloxon kürzer wirkt als die meisten Opioide, überwache ich den Patienten engmaschig am Monitor und wiederhole die Gabe oder gebe sie als Perfusor. Danach suche ich die Ursache, zum Beispiel Niereninsuffizienz mit Kumulation der Morphin-Metabolite, und passe Dosis oder Substanz an.' },
    { q: 'Welche Nebenwirkungen der NSAR kennen Sie und wie beugen Sie vor?', a: 'NSAR hemmen die Cyclooxygenase und damit die Prostaglandinsynthese, was zu Magen- und Duodenalulzera mit Blutungs- und Perforationsgefahr führt. Bei Risikopatienten, etwa Älteren, Ulkusanamnese oder Kombination mit Antikoagulanzien oder Glucocorticoiden, gebe ich einen Protonenpumpenhemmer dazu. Die Niere ist bei Volumenmangel und Herzinsuffizienz von Prostaglandinen abhängig, deshalb drohen ein akutes Nierenversagen, besonders zusammen mit ACE-Hemmern und Diuretika, sowie Natrium- und Wasserretention mit Blutdruckanstieg. Außerdem steigt das kardiovaskuläre Risiko, sodass Diclofenac und Coxibe bei KHK, pAVK und Herzinsuffizienz kontraindiziert sind. Ich verordne deshalb die niedrigste wirksame Dosis für die kürzeste Zeit.' },
    { q: 'Worauf klären Sie einen Patienten auf, der Metamizol erhält?', a: 'Metamizol ist ein gutes Analgetikum, besonders bei kolikartigen Schmerzen, und wirkt auch fiebersenkend. Die wichtigste seltene Nebenwirkung ist eine Agranulozytose, die jederzeit auftreten kann, auch nach längerer Einnahme. Ich sage dem Patienten daher, dass er bei Fieber, Halsschmerzen, Schleimhautentzündungen oder Abgeschlagenheit das Medikament absetzen und sofort ein Blutbild machen lassen muss. Bei Infusion kann der Blutdruck abfallen, deshalb gebe ich es langsam. Außerdem frage ich nach Allergien und nach früheren Reaktionen auf Pyrazolone.' },
    { q: 'Eine Patientin entwickelt drei Tage nach Beginn einer Metamizol-Therapie hohes Fieber, Halsschmerzen und Ulzera im Mund. Wie gehen Sie vor?', a: 'Ich denke an eine Agranulozytose durch Metamizol und bestimme sofort ein Blutbild mit Differenzialblutbild. Bestätigt sich das, setze ich Metamizol und alle anderen verdächtigen Medikamente der letzten Wochen ab. Die Patientin wird umkehrisoliert, ich nehme Blutkulturen und Abstriche ab und beginne sofort eine breit wirksame Antibiose wie bei febriler Neutropenie. Fieber senke ich physikalisch, Schmerzen behandle ich mit Opioiden, nicht mit anderen Nicht-Opioid-Analgetika. Bei sehr niedrigen Granulozyten kann G-CSF gegeben werden; meist erholt sich das Knochenmark innerhalb von ein bis zwei Wochen.' },
    { q: 'Ein Tumorpatient erhält Morphin retard und soll wegen Schluckstörungen auf ein Fentanyl-Pflaster umgestellt werden. Worauf achten Sie?', a: 'Zuerst ermittle ich die gesamte Morphin-Tagesdosis einschließlich aller Bedarfsgaben. Diese rechne ich mit einer Umrechnungstabelle in die Fentanyl-Dosis um und beginne wegen unvollständiger Kreuztoleranz mit nur etwa 50 bis 70 Prozent der errechneten Dosis. Da das Pflaster erst nach vielen Stunden wirkt, überlappe ich mit der letzten Morphin-Gabe und verordne ein schnell wirksames Opioid als Bedarf, etwa ein Sechstel der Tagesdosis. Ich kläre den Patienten auf, dass Fieber und Wärme die Aufnahme erhöhen. Laxans und anfangs ein Antiemetikum laufen weiter, und ich titriere die Dosis nach Schmerz und Nebenwirkungen.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zu Opioiden ist richtig?', options: ['Gegen Obstipation entwickelt sich rasch eine Toleranz', 'Fentanyl-Pflaster eignen sich zur Einstellung opioidnaiver Patienten mit akuten Schmerzen', 'Naloxon wirkt kürzer als Morphin, daher droht eine Renarkotisierung', 'Tramadol ist ein BtM-pflichtiges Stufe-III-Opioid'], answer: 2, explain: 'A falsch: gegen Obstipation keine Toleranz. B falsch: Pflaster nur bei stabil eingestellten, opioidgewohnten Patienten. C richtig: kurze HWZ von Naloxon. D falsch: Tramadol ist Stufe II und nicht BtM-pflichtig.' },
    { q: 'Eine 70-jährige Patientin mit KHK und Herzinsuffizienz NYHA III hat Arthroseschmerzen. Welches Analgetikum ist am ehesten kontraindiziert?', options: ['Paracetamol', 'Metamizol', 'Diclofenac', 'Tilidin/Naloxon'], answer: 2, explain: 'Diclofenac ist bei KHK und Herzinsuffizienz NYHA II–IV kontraindiziert. Paracetamol und Metamizol sind kardial neutraler (Metamizol: Agranulozytose beachten), Tilidin/Naloxon ist eine mögliche Stufe-II-Option.' },
    { q: 'Ein Patient unter Morphin hat eine Atemfrequenz von 5/min und ist kaum weckbar. Was tun Sie zuerst?', options: ['Naloxon 2 mg als Bolus', 'Atemweg freimachen und mit Maske beatmen', 'Schädel-CT anmelden', 'Nächste Morphindosis halbieren', 'Flumazenil geben'], answer: 1, explain: 'B richtig: Der Sauerstoffmangel tötet in Minuten; danach folgt Naloxon in kleinen Schritten. A falsch: Ein großer Bolus löst Schmerz, Erbrechen und Entzug aus. C falsch: erst, wenn er trotz Naloxon nicht wach wird. D falsch: Die Gefahr besteht jetzt. E falsch: Gegenmittel für Benzodiazepine. Merkhilfe: erst Beutel, dann Ampulle.' },
    { q: 'Ein 45-Jähriger hat eine Nierenkolik, Kreatinin 1,6 mg/dl, keine Allergien. Was geben Sie zuerst?', options: ['Paracetamol oral', 'Diclofenac i.m.', 'Fentanyl-Pflaster', 'Metamizol 1 g als Kurzinfusion'], answer: 3, explain: 'D richtig: Metamizol nimmt Schmerz und löst den Krampf. Langsam geben, weil der Blutdruck fallen kann. A falsch: zu schwach und nicht krampflösend. B falsch: NSAR verschlechtern bei Abflusshindernis und erhöhtem Kreatinin die Niere. C falsch: Ein Pflaster wirkt erst nach vielen Stunden. Merkhilfe: M wie Metamizol, M wie „Muskelkrampf“.' },
    { q: 'Ein 80-Jähriger mit Tumorschmerzen hat eine GFR von 22 ml/min und kann schlecht schlucken. Welches Opioid passt für die Dauertherapie am besten?', options: ['Buprenorphin-Pflaster, niedrig dosiert', 'Morphin retard', 'Tramadol-Tropfen 600 mg pro Tag', 'Pethidin'], answer: 0, explain: 'A richtig: Buprenorphin braucht keine gute Nierenfunktion und umgeht das Schlucken. B falsch: Wirksame Abbauprodukte stauen sich an. C falsch: über der Höchstdosis von 400 mg, Krampfgefahr. D falsch: Norpethidin staut sich an und löst Krämpfe aus. Merkhilfe: schlechte Niere – B wie Buprenorphin, F wie Fentanyl.' },
    { q: 'Sie verordnen Morphin retard 30 mg zweimal täglich. Was fehlt noch zwingend?', options: ['Ein Antibiotikum', 'Tramadol als Bedarf', 'Naloxon-Tabletten', 'Abführmittel und schnelles Morphin etwa 10 mg bei Bedarf'], answer: 3, explain: 'D richtig: Die Verstopfung bleibt dauerhaft, und Schmerzspitzen brauchen ein Sechstel der Tagesdosis, hier 60 : 6 = 10 mg. A falsch: keine Infektion. B falsch: schwaches und starkes Opioid nicht kombinieren. C falsch: Naloxon braucht man im Notfall, nicht vorbeugend. Merkhilfe: Morphin kommt zu dritt – Dauer, Bedarf, Abführmittel.' }
  ]
});
