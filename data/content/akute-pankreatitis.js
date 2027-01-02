STUDY_CONTENT.add({
  units: ['akute-pankreatitis'],
  title: 'Akute Pankreatitis',
  verified: '2026-12-31',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Pankreatitis (DGVS, AWMF 021-003, 2021)',
    'Internationale Leitlinie Akute Pankreatitis (IAP/APA/EPC/IPC/JPS, 2025)',
    'Revidierte Atlanta-Klassifikation der akuten Pankreatitis (2012)'
  ],
  sources: ['Amboss-Zusammenfassung S. 414–415', 'Lernkarten S. 316–319', '444 S. 303–309 (Atlanta, Ranson-Score, kalkulierte Antibiose)', 'Innere Medizin in Frage und Antwort S. 39–40', 'Lehrbuch KP Medizin S. 38, 182–183', 'Medikamentenprofile S. 24', 'WATERFALL-Studie (2022), Abstract', 'Arzneimittelbrief 2023 (Volumentherapie bei akuter Pankreatitis)'],
  lecture: [
    { h: '1. Einführung', html: `<p>Notaufnahme, Sonntagabend. Eine Frau sitzt vornübergebeugt und hält sich den Bauch: „Als würde mir jemand einen Gürtel zuziehen.“ Sie hat fünfmal erbrochen. Der Bauch ist prall, aber nicht bretthart. Woran denken Sie?</p>
<p><b>Akute Pankreatitis</b> heißt: Die Bauchspeicheldrüse (Pankreas) entzündet sich plötzlich, weil sie sich selbst verdaut. Am Anfang sind keine Bakterien beteiligt.</p>
<p>Bei den meisten Patienten heilt sie in etwa einer Woche. Bei einem kleineren Teil versagen Organe. Am ersten Tag weiß niemand sicher, wer dazugehört.</p>
<p class="kt"><b>Merke:</b> Die akute Pankreatitis ist eine zunächst keimfreie Selbstverdauung des Pankreas. Gefährlich wird sie durch Volumenmangel und Organversagen, deshalb wird jeder Patient stationär überwacht.</p>` },
    { h: '2. Grundlagen', html: `<p>Drei Tatsachen erklären fast das ganze Krankheitsbild:</p>
<ul><li><b>Lage:</b> Das Pankreas liegt hinter dem Bauchfell (retroperitoneal). Deshalb zieht der Schmerz in den Rücken, und die Bauchdecke bleibt meist elastisch.</li><li><b>Enzyme:</b> Es bildet Lipase, Amylase und Trypsinogen. Trypsinogen ist eine inaktive Vorstufe und wird normalerweise erst im Zwölffingerdarm (Duodenum) zu Trypsin.</li><li><b>Mündung:</b> Gallengang und Pankreasgang enden meist gemeinsam an der Papille. Ein kleiner Gallenstein kann dort beide verschließen.</li></ul>
<p class="kt"><b>Merke:</b> Gallengang und Pankreasgang haben meist eine gemeinsame Mündung. Darum kann ein Gallenstein eine Pankreatitis auslösen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Die Kette:</b> Gangverschluss oder Zellschaden → Trypsin wird schon in der Drüse aktiv → Autodigestion → Botenstoffe → undichte Gefäße → Flüssigkeit verlässt den Kreislauf → Schock, Nierenversagen, Lungenversagen.</p>
<p><b>Zwei gefährliche Phasen:</b> In der ersten Woche schadet die Entzündung des ganzen Körpers (SIRS). Ab etwa der zweiten Woche können Darmbakterien totes Gewebe besiedeln: infizierte Nekrose.</p>
<table><tr><th>Ursache</th><th>Hinweis</th></tr>
<tr><td><b>Gallenstein</b> (etwa 40–50 %)</td><td>ALT über dem 3-Fachen, Steine, weiter Gallengang</td></tr>
<tr><td><b>Alkohol</b> (etwa 30–40 %)</td><td>Anamnese, hohe γ-GT, hohes MCV</td></tr>
<tr><td>Triglyzeride über 1000 mg/dl</td><td>milchiges Serum, Diabetes</td></tr>
<tr><td>Hohes Kalzium</td><td>Hyperparathyreoidismus, Tumor</td></tr>
<tr><td>Nach ERCP</td><td>Schmerz in den Stunden nach dem Eingriff</td></tr>
<tr><td>Medikamente</td><td>z. B. Azathioprin, Valproat, Gliptine</td></tr>
<tr><td><b>Tumor</b></td><td>über 50 Jahre, keine andere Ursache</td></tr></table>
<p class="kt"><b>Merke:</b> Gallensteine und Alkohol verursachen die meisten Fälle. Findet sich bei über 50-Jährigen keine Ursache, müssen Sie ein Pankreaskarzinom ausschließen.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Beschwerde</th><th>Warum?</th></tr>
<tr><td><b>Plötzlicher, starker Oberbauchschmerz,</b> oft gürtelförmig in den Rücken</td><td>Nervengeflechte hinter dem Bauchfell (Peritoneum) sind gereizt</td></tr>
<tr><td>Übelkeit, Erbrechen</td><td>Magen und Darm sind mitgelähmt</td></tr>
<tr><td>Geblähter Bauch, kaum Darmgeräusche</td><td>paralytischer Ileus durch die Entzündung daneben</td></tr>
<tr><td>Fieber am ersten Tag</td><td>Botenstoffe, nicht unbedingt Bakterien</td></tr>
<tr><td>Ikterus</td><td>Stein oder Schwellung verschließt den Gallengang</td></tr>
<tr><td>Atemnot</td><td>Pleuraerguss, Schonatmung, ARDS</td></tr>
<tr><td>Wenig Urin, schneller Puls</td><td>Volumenmangel</td></tr></table>
<p class="kt"><b>Merke:</b> Leitsymptom ist der plötzliche gürtelförmige Oberbauchschmerz mit Erbrechen. Atemnot, Verwirrtheit, niedriger Blutdruck oder wenig Urin zeigen einen schweren Verlauf an.</p>` },
    { h: '5. Anamnese', html: `<p>Ihre Fragen haben drei Ziele: Diagnose, Ursache, Risiko.</p>
<table><tr><th>Ihre Frage</th><th>Wozu?</th></tr>
<tr><td>„Wann hat der Schmerz angefangen? Zieht er in den Rücken? Wird es besser, wenn Sie sich nach vorn beugen?“</td><td>typischer Schmerz; der Beginn bestimmt den CT-Zeitpunkt</td></tr>
<tr><td>„Sind bei Ihnen Gallensteine bekannt? Hatten Sie Krämpfe nach fettem Essen?“</td><td>biliäre Ursache</td></tr>
<tr><td>„War Ihr Urin dunkel, der Stuhl hell? Hatten Sie Schüttelfrost?“</td><td>Stau, Cholangitis</td></tr>
<tr><td>„Wie viel Alkohol trinken Sie am Tag? Wann zuletzt?“</td><td>Ursache; droht ein Entzug?</td></tr>
<tr><td>„Welche Medikamente nehmen Sie, was ist neu?“</td><td>Auslöser, Blutverdünner</td></tr>
<tr><td>„Hatten Sie so etwas schon einmal? Wurde kürzlich eine Spiegelung der Gallenwege gemacht?“</td><td>Rückfall, nach ERCP</td></tr>
<tr><td>„Haben Sie ungewollt abgenommen?“</td><td>Tumor</td></tr>
<tr><td>„Haben Sie eine Herz- oder Nierenkrankheit?“</td><td>Vorsicht mit Infusionen</td></tr></table>
<p><b>Alkohol ohne Vorwurf ansprechen:</b> „Das frage ich jeden Patienten mit dieser Erkrankung, weil es die Behandlung ändert.“</p>
<p class="kt"><b>Merke:</b> Immer fragen nach Gallensteinen, Alkohol (Menge und letzter Konsum), Medikamenten, kürzlicher ERCP und Gewichtsverlust.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte zuerst:</b> Puls, Blutdruck, Atemfrequenz, Sättigung, Temperatur, Bewusstsein. Sie zeigen Organversagen früher als der Bauch.</li><li><b>Volumenstatus:</b> trockene Zunge, stehende Hautfalte, Druck auf das Nagelbett. Über 2 Sekunden bis zur Rötung = schlechte Durchblutung.</li><li><b>Ansehen:</b> gelbe Skleren? Blaue Flecken am Nabel (Cullen-Zeichen) oder an der Flanke (Grey-Turner-Zeichen)?</li><li><b>Abhören:</b> spärliche Darmgeräusche; über der Lunge links unten oft leise (Pleuraerguss).</li><li><b>Tasten:</b> Knie anwinkeln, weit weg vom Schmerz beginnen. Typisch sind Druckschmerz im Epigastrium und „Gummibauch“.</li></ol>
<p><b>Bretthart?</b> Dann passt der Befund eher zur Perforation. Sofort Chirurgie rufen und Bildgebung veranlassen.</p>
<p class="kt"><b>Merke:</b> Der „Gummibauch“ ist prall-elastisch, weil das Pankreas hinter dem Bauchfell (Peritoneum) liegt. Ein brettharter Bauch spricht für eine Perforation.</p>` },
    { h: '7. Diagnostik', html: `<p class="kt"><b>Merke:</b> Diagnose bei 2 von 3 Kriterien: typischer Schmerz, Lipase über dem 3-Fachen der Norm, typische Bildgebung. Bei Schmerz plus hoher Lipase brauchen Sie kein CT.</p>
<table><tr><th>Untersuchung</th><th>Warum?</th></tr>
<tr><td><b>Lipase</b></td><td>Diagnose; nicht täglich wiederholen, die Höhe zeigt nicht die Schwere</td></tr>
<tr><td><b>EKG, Troponin</b></td><td>Hinterwandinfarkt ausschließen</td></tr>
<tr><td>ALT, AP, γ-GT, Bilirubin</td><td>Stein im Gallengang?</td></tr>
<tr><td>Triglyzeride, Kalzium</td><td>Ursache; niedriges Kalzium = schwerer Verlauf</td></tr>
<tr><td>Hämatokrit, Harnstoff, Kreatinin</td><td>Volumenmangel; Kontrolle nach 6–12 h, dann täglich</td></tr>
<tr><td>Blutbild, CRP, Glukose, Gerinnung</td><td>Verlauf; CRP über 150 mg/l nach 48 h ist ungünstig</td></tr>
<tr><td>BGA mit Laktat</td><td>Lunge und Durchblutung</td></tr></table>
<p><b>Sonographie bei Aufnahme, bei jedem Patienten.</b> Sie suchen Gallensteine und einen weiten Gallengang. Das Pankreas selbst ist oft von Darmgas verdeckt.</p>
<p><b>CT mit Kontrastmittel</b> nur bei unklarer Diagnose oder Verschlechterung. Nekrosen sind erst nach 72–96 h sicher abgrenzbar. Vorher Allergie, Niere, Schilddrüse und Schwangerschaft klären.</p>
<p><b>MRCP oder Endosonographie,</b> wenn ein Gangstein vermutet wird, der Ultraschall ihn aber nicht zeigt.</p>
<p><b>Schwere nach Atlanta 2012:</b></p>
<table><tr><th>Grad</th><th>Organversagen</th><th>Lokale Komplikation</th></tr>
<tr><td>Mild</td><td>nein</td><td>nein</td></tr>
<tr><td>Mittelschwer</td><td>unter 48 h</td><td>und/oder ja</td></tr>
<tr><td>Schwer</td><td><b>über 48 h</b></td><td>möglich</td></tr></table>
<p class="kt"><b>Merke:</b> Nicht die Lipase, sondern Organversagen über 48 Stunden macht die Pankreatitis schwer. Geprüft werden Kreislauf, Lunge und Niere.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheit</th><th>Was ist anders?</th><th>Test</th></tr>
<tr><td><b>Hinterwandinfarkt</b></td><td>Druck, Schweiß, Risikofaktoren; Bauch weich</td><td>EKG, Troponin</td></tr>
<tr><td><b>Ulkusperforation</b></td><td>Sekundenbeginn, bretthart, liegt still</td><td>CT: freie Luft</td></tr>
<tr><td><b>Aortenaneurysma, rupturiert</b></td><td>Kollaps, älterer Raucher</td><td>Sono, CT-Angiographie</td></tr>
<tr><td><b>Mesenterialischämie</b></td><td>stärkster Schmerz, weicher Bauch, Vorhofflimmern</td><td>CT-Angiographie</td></tr>
<tr><td>Gallenkolik</td><td>rechts, klingt nach Stunden ab</td><td>Lipase normal, Steine</td></tr>
<tr><td>Cholezystitis</td><td>Murphy-Zeichen, Fieber</td><td>dicke Gallenblasenwand</td></tr>
<tr><td>Chronische Pankreatitis im Schub</td><td>frühere Schübe, Fettstuhl</td><td>Kalk im Pankreas</td></tr></table>
<p><b>Falle:</b> Auch Niereninsuffizienz, Perforation und Darmischämie erhöhen die Lipase, meist nur mäßig.</p>
<p class="kt"><b>Merke:</b> Bei akutem Oberbauchschmerz zuerst EKG. Eine leicht erhöhte Lipase beweist keine Pankreatitis.</p>` },
    { h: '9. Therapie', html: `<p>Ein Gegenmittel gegen die Selbstverdauung gibt es nicht. Sie schützen die Organe, bis die Entzündung abklingt, und beseitigen die Ursache.</p>
<p><b>1. Volumen.</b> Ringer-Laktat, früh und kontrolliert. Beispiel mit 70 kg: bei Volumenmangel 10 ml/kg (700 ml) in 2 Stunden, danach etwa 1,5 ml/kg/h (rund 105 ml/h).</p>
<p><span class="tag new">NEU</span> Die S3-Leitlinie (2021) nennt anfangs 200–250 ml/h, solange man nicht gezielt steuern kann. In der WATERFALL-Studie (2022) führte viel Volumen häufiger zur Überwässerung, ohne Vorteil.</p>
<p><b>Ziele:</b> Puls unter 120/min, mittlerer Blutdruck (MAP) ab 65 mmHg, Urin ab 0,5 ml/kg/h, Hämatokrit und Harnstoff fallen. Bei Atemnot, Rasselgeräuschen oder Ödemen Infusion drosseln.</p>
<p><b>2. Medikamente:</b></p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Achtung</th></tr>
<tr><td><b>Metamizol</b></td><td>1 g als Kurzinfusion, bis 4× täglich</td><td>nicht bei Schock; Agranulozytose: Fieber, Halsschmerz</td></tr>
<tr><td><b>Piritramid</b></td><td>3,75 mg langsam i. v., nach Wirkung wiederholen</td><td>Atmung und Wachheit überwachen</td></tr>
<tr><td><b>Ondansetron</b></td><td>4 mg langsam i. v.</td><td>nicht bei langer QT-Zeit; Verstopfung</td></tr>
<tr><td><b>Enoxaparin</b></td><td>40 mg s. c. täglich zur Vorbeugung</td><td>nicht bei Blutung; Dosis bei Nierenschwäche senken</td></tr></table>
<p><b>3. Essen.</b> Wer will und nicht erbricht, darf innerhalb von 24 Stunden leichte Kost essen. Das erhält die Darmbarriere. Gelingt es über Tage nicht: Ernährungssonde statt Ernährung über die Vene.</p>
<p><b>4. Antibiotikum</b> nur bei Infektion: Cholangitis oder infizierte Nekrose. Dann zum Beispiel Meropenem 1 g alle 8 Stunden, an die Niere angepasst.</p>
<p><b>5. Ursache:</b></p>
<ul><li>Stein + Cholangitis: ERCP innerhalb von 24 Stunden</li><li>Stein + anhaltender Stau ohne Cholangitis: ERCP zeitnah, etwa innerhalb von 72 Stunden</li><li>Milde biliäre Form: Gallenblase im selben Aufenthalt entfernen, sonst droht der Rückfall</li><li>Alkohol: Entzug behandeln, Suchtberatung; auslösende Medikamente absetzen</li></ul>
<p class="kt"><b>Merke:</b> Drei Säulen: kontrolliertes Volumen, Schmerzmittel (auch Opioide), frühes Essen. Keine Antibiotika zur Vorbeugung, auch nicht bei sterilen Nekrosen.</p>
<p class="kt"><b>Merke:</b> ERCP nur bei Cholangitis (24 Stunden) oder anhaltendem Gallenstau, nicht bei jeder biliären Pankreatitis.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Notaufnahme:</b> Die Pflege misst Vitalwerte und schreibt das EKG. Sie legen zwei Zugänge, nehmen Blut ab, geben Schmerzmittel und Ringer-Laktat.</li><li><b>Sono am Bett:</b> Steine? Weiter Gallengang? Bei beidem plus Fieber rufen Sie sofort die Gastroenterologie an.</li><li><b>Wohin?</b> Stabil: Normalstation. Grenzwertig: Überwachungsstation (IMC). Organversagen: Intensivstation.</li><li><b>Erste 24 Stunden:</b> Vitalwerte und Urinmenge engmaschig. Nach 6–12 Stunden sehen Sie den Patienten wieder und passen die Infusion an.</li><li><b>Visite:</b> Schmerz? Gegessen? Einfuhr und Ausfuhr? Atmung? Ursache geklärt?</li><li><b>Entlassung:</b> wenn er isst, Tabletten gegen Schmerzen genügen und die Werte fallen. OP-Termin oder Suchtberatung stehen im Arztbrief.</li></ol>
<p><b>Ihr Anruf beim Oberarzt:</b> „Frau K., 58, biliäre Pankreatitis, jetzt 39,2 Grad, Bilirubin 6,8, Gallengang 11 Millimeter. Ich vermute eine Cholangitis. Kulturen sind abgenommen, das Antibiotikum läuft. Wir brauchen heute eine ERCP.“</p>
<p><b>Zur Patientin:</b> „Ihre Bauchspeicheldrüse ist entzündet, wahrscheinlich durch einen Gallenstein. Sie bekommen Flüssigkeit und Schmerzmittel. Essen dürfen Sie, sobald es Ihnen möglich ist.“</p>
<p><b>Dokumentieren:</b> Schmerzbeginn, Diagnosekriterien, Ursache, Vitalwerte, Bilanz, Zeitpunkt der Kontrollen.</p>
<p class="kt"><b>Merke:</b> Oberarzt sofort anrufen bei MAP unter 65 trotz Volumen, Sättigung unter 90 %, wenig Urin, Verwirrtheit, Fieber mit Ikterus oder Hb-Abfall.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>Schock, Nierenversagen</b></td><td>Puls hoch, Druck niedrig, kaum Urin</td><td>Volumen, Noradrenalin, Intensivstation</td></tr>
<tr><td><b>ARDS</b></td><td>Atemnot, Sättigung fällt</td><td>Sauerstoff, BGA, Intensivstation</td></tr>
<tr><td><b>Kompartmentsyndrom</b></td><td>praller Bauch, Blasendruck über 20 mmHg, neues Organversagen</td><td>Magen entlasten, Volumen bremsen, Chirurgie</td></tr>
<tr><td><b>Infizierte Nekrose</b></td><td>erneut Fieber ab Woche 2, Gas im CT</td><td>Antibiotikum, dann Step-up</td></tr>
<tr><td><b>Pseudoaneurysma</b></td><td>plötzlicher Schmerz, Hb-Abfall</td><td>CT-Angiographie, Embolisation</td></tr>
<tr><td><b>Pseudozyste</b></td><td>nach 4 Wochen Druck, Völlegefühl</td><td>ohne Beschwerden abwarten</td></tr></table>
<p><b>Step-up</b> heißt vom Kleinen zum Großen: Antibiotikum → Drainage, möglichst erst ab Woche 4 → Ausräumen über das Endoskop → offene Operation nur im Notfall.</p>
<p><b>Kribbeln um den Mund, Krämpfe?</b> Denken Sie an niedriges Kalzium. Ionisiertes Kalzium messen, EKG schreiben, bei Beschwerden Kalziumglukonat langsam i. v. unter Monitor.</p>
<p class="kt"><b>Merke:</b> Neues Fieber ab der zweiten Woche = Verdacht auf infizierte Nekrose. Erst Antibiotikum, dann möglichst spät und schonend ableiten.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Verdacht nennen → EKG und Lipase → 2 von 3 Kriterien → Ursache mit Sono und Labor → Schwere nach Organfunktion → Volumen, Schmerz, Essen → Ursache behandeln.</p>
<table><tr><th>Prüfungsfalle</th><th>Richtig ist</th></tr>
<tr><td>„Lipase 5000, also schwer.“</td><td>Die Höhe sagt nichts über die Schwere.</td></tr>
<tr><td>„Sofort CT bei jedem.“</td><td>Nur bei Unklarheit oder Verschlechterung.</td></tr>
<tr><td>„Nüchtern bis schmerzfrei.“</td><td>Früh essen lassen.</td></tr>
<tr><td>„Kein Morphin wegen des Schließmuskels.“</td><td>Alle Opioide sind möglich.</td></tr>
<tr><td>„Nekrose = Antibiotikum.“</td><td>Nur infizierte Nekrose.</td></tr></table>
<p class="kt"><b>Merke:</b> In einem Satz: 2 von 3 Kriterien sichern die Diagnose, Organversagen bestimmt die Schwere, Gallensteine und Alkohol sind die ersten Ursachen.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ALT</dt><dd>Alanin-Aminotransferase (GPT)</dd><dt>AP</dt><dd>alkalische Phosphatase</dd><dt>ARDS</dt><dd>akutes Lungenversagen</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DHC</dt><dd>Ductus hepatocholedochus, großer Gallengang</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ERCP</dt><dd>endoskopische retrograde Cholangiopankreatikographie</dd><dt>γ-GT</dt><dd>Gamma-Glutamyltransferase</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>IMC</dt><dd>Intermediate Care, Überwachungsstation</dd><dt>i. v.</dt><dd>intravenös</dd><dt>MAP</dt><dd>mittlerer arterieller Druck</dd><dt>MCV</dt><dd>mittleres Volumen der roten Blutkörperchen</dd><dt>MRCP</dt><dd>Magnetresonanz-Cholangiopankreatikographie</dd><dt>s. c.</dt><dd>subkutan, unter die Haut</dd><dt>SIRS</dt><dd>Entzündungsreaktion des ganzen Körpers</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Akute, primär nicht infektiöse Entzündung des Pankreas durch vorzeitige intrapankreatische Aktivierung von Verdauungsenzymen (Autodigestion) → Ödem, Fettgewebsnekrosen, Kapillarleck mit Volumenverlust in den „dritten Raum“',
      'Häufigste Ursachen: biliär (Gallensteine, etwa 40–50 %) und Alkohol (etwa 30–40 %); idiopathisch ca. 10–15 %',
      'Seltener: Post-ERCP, Hypertriglyzeridämie (meist > 1000 mg/dl), Hyperkalzämie (Hyperparathyreoidismus), Medikamente (Azathioprin, Valproat, Asparaginase, Thiazide, Östrogene, Gliptine/GLP-1-Agonisten, Sulfasalazin/Mesalazin), Trauma, Pankreas divisum, Tumor (Pankreaskarzinom, IPMN!), Infektionen (Mumps), Autoimmunpankreatitis, hereditär',
      'Merkhilfe: „I GET SMASHED“ (idiopathisch, Gallensteine, Ethanol, Trauma, Steroide, Mumps, Autoimmun, Skorpiongift, Hyperkalzämie/-lipidämie, ERCP, Drugs)'
    ] },
    { h: 'Klinik', points: [
      'Plötzlicher, heftiger, oft gürtelförmiger Oberbauchschmerz mit Ausstrahlung in den Rücken; Übelkeit, Erbrechen, Fieber',
      'Prall-elastischer „Gummibauch“ (retroperitoneale Entzündung → keine echte Abwehrspannung wie bei Peritonitis), Meteorismus, paralytischer Ileus (spärliche Darmgeräusche); Ikterus bei biliärer Genese',
      'Zeichen des schweren Verlaufs: Tachykardie, Hypotonie, Oligurie, Dyspnoe (Pleuraerguss, ARDS), Bewusstseinsstörung',
      'Spät und selten: Hautverfärbungen periumbilikal (Cullen-Zeichen), an den Flanken (Grey-Turner-Zeichen) oder in der Leiste (Fox-Zeichen) – Hinweis auf hämorrhagisch-nekrotisierenden Verlauf'
    ] },
    { h: 'Diagnostik', points: [
      'Diagnose bei 2 von 3 Kriterien: typischer Schmerz, Lipase > 3-Fache der Norm, typischer Befund in der Bildgebung; die Höhe der Lipase sagt nichts über den Schweregrad',
      'Ursachensuche: Sonographie bei Aufnahme (Pankreas vergrößert, echoarm, unscharf begrenzt; Gallensteine, erweiterter DHC), ALT ↑ spricht für biliäre Genese; Triglyzeride, Kalzium, Alkoholanamnese, Medikamente; bei unklarer Ursache Endosonographie/MRCP',
      'Risikoeinschätzung: klinische Organfunktion (Kreislauf, Niere, Lunge), Hämatokrit, Harnstoff/Kreatinin (steigend = ungünstig), CRP > 150 mg/l nach 48 h; Scores z. B. BISAP, Ranson, APACHE II; persistierendes SIRS',
      'Kontrastmittel-CT nicht routinemäßig bei Aufnahme, sondern bei diagnostischer Unsicherheit oder bei schwerem/verschlechtertem Verlauf; zur Suche nach Nekrosen frühestens nach 72–96 h (erst dann abgrenzbar)',
      'Labor sonst: Blutbild, Elektrolyte, Kalzium (< 2 mmol/l ungünstig: Kalkseifen in Fettgewebsnekrosen, ggf. Tetanie), Glukose, LDH, Gerinnung, BGA mit Laktat'
    ] },
    { h: 'Klassifikation (Atlanta 2012)', points: [
      'Mild: keine Organinsuffizienz, keine lokalen Komplikationen – häufigste Form, Letalität sehr gering',
      'Mittelschwer: transiente Organinsuffizienz (< 48 h) und/oder lokale/systemische Komplikationen',
      'Schwer: persistierende Organinsuffizienz > 48 h (eines oder mehrerer Organe) – hohe Letalität',
      'Morphologie: interstitiell-ödematös vs. nekrotisierend; Flüssigkeitskollektionen < 4 Wochen (akute peripankreatische Flüssigkeit, akute nekrotische Kollektion), ≥ 4 Wochen abgekapselt: Pseudozyste bzw. „walled-off necrosis“ (WON)'
    ] },
    { h: 'Therapie', points: [
      'Stationäre Überwachung, bei Organversagen Intensivstation; frühe, zielgerichtete Volumentherapie mit balancierter Vollelektrolytlösung (bevorzugt Ringer-Laktat) – an Herzfrequenz, MAP ≥ 65 mmHg, Diurese ≥ 0,5 ml/kg/h, Hämatokrit und Harnstoff steuern; Überwässerung vermeiden',
      'Analgesie konsequent: Metamizol, Paracetamol, bei Bedarf Opioide (z. B. Piritramid); Thromboseprophylaxe',
      'Ernährung: oral beginnen, sobald toleriert, möglichst innerhalb von 24 h (ohne strenge Nahrungskarenz); wenn nicht möglich, enteral per Sonde (nasogastral oder nasojejunal); parenteral nur ergänzend; Magensonde nur bei Erbrechen/Subileus',
      'Keine prophylaktische Antibiose (auch nicht bei sterilen Nekrosen); Antibiotika nur bei Cholangitis, infizierten Nekrosen oder anderen Infektionen – nekrosegängig z. B. Carbapenem (Meropenem), Piperacillin/Tazobactam oder Chinolon + Metronidazol',
      'Biliäre Pankreatitis: ERCP mit Papillotomie dringlich (innerhalb von 24 h) bei begleitender Cholangitis, zeitnah (etwa innerhalb von 72 h) bei persistierender Gallengangsobstruktion; ohne beides keine frühe ERCP',
      'Cholezystektomie bei milder biliärer Pankreatitis noch im selben stationären Aufenthalt; bei nekrotisierendem Verlauf nach Abklingen der Entzündung (nach etwa 6 Wochen)'
    ] },
    { h: 'Komplikationen', points: [
      'Systemisch: SIRS, hypovolämischer Schock, akutes Nierenversagen, ARDS, Verbrauchskoagulopathie, Hypokalzämie, Hyperglykämie, abdominelles Kompartmentsyndrom (Blasendruck messen)',
      'Infizierte Nekrose (Fieber, Gasblasen im CT, ggf. Feinnadelpunktion): „Step-up“ – Antibiose, Intervention möglichst erst nach Demarkierung (≥ 4 Wochen), bevorzugt endoskopisch transluminale Drainage/Nekrosektomie oder perkutane Drainage; offene Nekrosektomie nur als letzte Stufe',
      'Pseudozyste: oft spontane Rückbildung; Drainage (bevorzugt endoskopisch) nur bei Symptomen oder Komplikationen (Infektion, Kompression, Blutung)',
      'Gefäßkomplikationen: Pseudoaneurysma mit Arrosionsblutung (→ Angioembolisation), Milz-/Pfortaderthrombose; Fisteln, Duodenalstenose; später exo- und endokrine Insuffizienz'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Lipasehöhe korreliert nicht mit dem Schweregrad; Amylase ist unspezifisch',
      'Frühes CT bei Aufnahme unterschätzt Nekrosen und ändert die Therapie meist nicht',
      'Sterile Nekrosen werden nicht operiert und nicht antibiotisch behandelt',
      'DD: Hinterwandinfarkt (EKG, Troponin), Ulkusperforation (freie Luft), Mesenterialischämie (Laktat, CT-Angiographie), Gallenkolik/Cholezystitis, rupturiertes Aortenaneurysma'
    ] }
  ],
  updates: [
    { text: 'Amboss und Lernkarten empfehlen pauschal mindestens 3–4 l Flüssigkeit pro Tag. Die S3-Leitlinie (2021) verlangt eine frühe, zielgerichtete Volumentherapie nach Kreislauf, Diurese, Hämatokrit und Harnstoff; 200–250 ml/h nennt sie (wie das Lehrbuch KP) nur für den Anfang, solange noch nicht gezielt gesteuert werden kann. Die danach erschienene WATERFALL-Studie (2022) zeigte bei aggressiver Gabe mehr Überwässerung (20,5 % gegenüber 6,3 %) ohne Vorteil; eine moderate Gabe (Bolus 10 ml/kg nur bei Hypovolämie, dann ca. 1,5 ml/kg/h, Reevaluation) ist sicherer.', ref: 'S3-Leitlinie Pankreatitis (DGVS 2021); WATERFALL-Studie 2022' },
    { text: 'Innere Medizin in Frage und Antwort: Nahrungskarenz, routinemäßig PPI und Magensonde, Antibiose (Imipenem oder Ciprofloxacin + Metronidazol) schon bei nekrotisierendem Verlauf, „ERCP während akuter Pankreatitis kontraindiziert“ und „kein Morphin“. Heute: frühe orale/enterale Ernährung, keine prophylaktische Antibiose, ERCP bei biliärer Pankreatitis mit Cholangitis dringlich; alle Opioide einschließlich Morphin sind zur Analgesie möglich (der befürchtete Oddi-Spasmus ist klinisch nicht relevant belegt).', ref: 'S3-Leitlinie Pankreatitis (DGVS 2021)' },
    { text: 'Lernkarten nennen eine Antibiose bei Nekrosenachweis und Nahrungskarenz bis zur Schmerzfreiheit. Laut S3-Leitlinie keine prophylaktische Antibiose bei sterilen Nekrosen und frühzeitiger oraler bzw. enteraler Kostaufbau ohne Abwarten der Schmerzfreiheit.', ref: 'S3-Leitlinie Pankreatitis (DGVS 2021)' },
    { text: 'Amboss nennt die alte Atlanta-Einteilung (ödematös – partiell nekrotisierend – nekrotisierend). Gültig ist die revidierte Atlanta-Klassifikation 2012 (mild – mittelschwer – schwer nach Dauer des Organversagens).', ref: 'Revidierte Atlanta-Klassifikation (2012)' }
  ],
  bilder: [
    {titel: "Stein an der Papille", abschnitt: "2. Grundlagen", text: "Schema: Gallengang (von oben) und Pankreasgang (von rechts) enden gemeinsam im Zwölffingerdarm. Der rote Stein steckt genau an dieser Mündung. Die roten Pfeile zeigen den Rückstau in beide Gänge. Darum können Gelbsucht und Pankreatitis zusammen auftreten, und darum sucht man bei jeder Pankreatitis mit Ultraschall nach Gallensteinen.", svg: "<svg viewBox=\"0 0 420 258\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fp\" x=\"104\" y=\"122\" width=\"290\" height=\"100\" rx=\"44\"/><rect class=\"mut thin\" x=\"104\" y=\"122\" width=\"290\" height=\"100\" rx=\"44\"/><rect class=\"fwarn\" x=\"44\" y=\"50\" width=\"60\" height=\"180\" rx=\"8\"/><rect class=\"ln\" x=\"44\" y=\"50\" width=\"60\" height=\"180\" rx=\"8\"/><text x=\"74\" y=\"40\" text-anchor=\"middle\" class=\"sm\">Zwölffingerdarm</text><text x=\"350\" y=\"214\" text-anchor=\"middle\" class=\"sm tmut\">Pankreas</text><path class=\"fa\" d=\"M190 34 H216 V120 Q216 158 150 172 L112 174 V164 Q190 152 190 120 Z\"/><path class=\"fa\" d=\"M385 178 H190 Q140 178 112 182 V192 H385 Z\"/><path class=\"ac\" d=\"M190 34 H216 V120 Q216 158 150 172 L112 174 V164 Q190 152 190 120 Z\"/><path class=\"ac\" d=\"M385 178 H190 Q140 178 112 182 V192 H385 Z\"/><circle class=\"fbad\" cx=\"110\" cy=\"178\" r=\"11\"/><circle class=\"bad\" cx=\"110\" cy=\"178\" r=\"11\"/><path class=\"bad\" d=\"M203 118 V84 M198 91 L203 82 L208 91\"/><path class=\"bad\" d=\"M232 185 H284 M277 180 L286 185 L277 190\"/><text x=\"226\" y=\"60\" text-anchor=\"start\" class=\"b tac\">Gallengang</text><text x=\"226\" y=\"102\" text-anchor=\"start\" class=\"sm tbad\">Galle staut sich</text><text x=\"296\" y=\"170\" text-anchor=\"middle\" class=\"b tac\">Pankreasgang</text><text x=\"212\" y=\"206\" text-anchor=\"start\" class=\"sm tbad\">Enzyme stauen sich</text><path class=\"bad\" d=\"M114 190 L130 236\"/><text x=\"136\" y=\"250\" text-anchor=\"start\" class=\"b tbad\">Stein an der Papille</text></svg>"}
  ],
  notes: {
    'Autodigestion': 'Selbstverdauung: Die Verdauungsenzyme werden schon im Pankreas aktiv und greifen das eigene Gewebe an. Normal geschieht das erst im Darm.',
    'Kapillarleck': 'Kleine Gefäße werden durch die Entzündung undicht, Flüssigkeit läuft ins Gewebe. Der Patient braucht darum in den ersten Stunden viel Volumen.',
    'dritten Raum': 'Flüssigkeit liegt im Gewebe und in der Bauchhöhle und fehlt dem Kreislauf. Es droht ein Schock, obwohl der Patient äußerlich nichts verloren hat.',
    'Hypertriglyzeridämie': 'Sehr hohe Blutfette. Das Serum kann milchig aussehen. Fettsäuren schädigen das Pankreas direkt. Bei jeder Pankreatitis Triglyzeride früh messen, weil sie beim Fasten schnell fallen.',
    'Pankreas divisum': 'Angeborene Variante: Die beiden Pankreasgänge sind nicht verschmolzen. Das meiste Sekret muss durch eine kleine Öffnung, dadurch kann es sich stauen.',
    'Gummibauch': 'Bauch, der sich prall-elastisch wie ein Ball anfühlt, aber nicht bretthart ist. Typisch für Pankreatitis, weil das Organ hinter dem Bauchfell liegt.',
    'Oligurie': 'Zu wenig Urin, unter etwa 500 ml am Tag. Zeigt, dass die Niere zu wenig Blut bekommt. Darum bei schwerer Pankreatitis einen Blasenkatheter legen und stündlich messen.',
    'Cullen-Zeichen': 'Bläuliche Verfärbung um den Nabel durch Blut unter der Haut. Selten und spät, spricht für einen schweren Verlauf.',
    'Grey-Turner-Zeichen': 'Bläuliche Verfärbung an der Flanke. Blut ist hinter dem Bauchfell nach außen gelaufen. Beim Untersuchen den Patienten auch von der Seite ansehen.',
    'Hämatokrit': 'Anteil der Blutzellen am Blut. Steigt er, ist das Blut eingedickt und es fehlt Volumen. Sinkt er unter Infusion, wirkt die Therapie.',
    'Ranson': 'Älterer Score für die Schwere der Pankreatitis. Er braucht Werte bei Aufnahme und nach 48 Stunden, darum hilft er am Anfang wenig.',
    'Kalkseifen': 'Fettsäuren aus zerstörtem Fett verbinden sich mit Kalzium. Dadurch sinkt das Kalzium im Blut. Je niedriger es ist, desto mehr Gewebe ist meist abgestorben.',
    'Atlanta 2012': 'Internationale Einteilung der akuten Pankreatitis nach Schwere und nach Bildbefund. Entscheidend ist, ob Organe versagen und ob das länger als 48 Stunden dauert.',
    'interstitiell-ödematös': 'Das Pankreas ist geschwollen, aber noch durchblutet. Häufige, mildere Form, die meist in etwa einer Woche abheilt.',
    'Pseudozyste': 'Abgekapselte Flüssigkeit mit einer Wand aus Bindegewebe statt Epithel. Entsteht nach etwa 4 Wochen. Ohne Beschwerden wartet man ab.',
    'zielgerichtete Volumentherapie': 'Man gibt nicht einfach möglichst viel, sondern prüft regelmäßig Puls, Blutdruck, Urin und Hämatokrit und passt an. Zu viel Flüssigkeit schadet Lunge und Bauch.',
    'nasojejunal': 'Ernährungssonde durch die Nase bis in den oberen Dünndarm. Man nutzt sie, wenn der Patient über den Magen nicht verträgt.',
    'Piritramid': 'Starkes Opioid, in deutschen Kliniken sehr üblich gegen akute Schmerzen (Handelsname Dipidolor). Atmung und Bewusstsein überwachen.',
    'nekrosegängig': 'Das Antibiotikum erreicht auch schlecht durchblutetes, totes Gewebe in wirksamer Menge.',
    'Papillotomie': 'Aufschneiden der Gallengangsmündung über das Endoskop, damit der Stein und infizierte Galle abfließen.',
    'abdominelles Kompartmentsyndrom': 'Der Druck im Bauch steigt so stark, dass Niere, Darm und Lunge versagen. Man misst ihn über den Blasenkatheter. Über 20 mmHg mit neuem Organversagen ist es ein Notfall.',
    'Step-up': 'Stufenweises Vorgehen: erst Antibiotika, dann Eiter ableiten, erst zuletzt totes Gewebe ausräumen. So überleben mehr Patienten ohne große Operation.',
    'Demarkierung': 'Totes Gewebe grenzt sich vom gesunden ab und bekommt eine Kapsel. Danach kann man es sicherer entfernen, vorher blutet es stark.',
    'Pseudoaneurysma': 'Verdauungsenzyme schädigen eine Arterienwand, es bildet sich eine Aussackung. Platzt sie, blutet der Patient lebensgefährlich. Behandlung: Verschluss über Katheter.',
    'ALT': 'Alanin-Aminotransferase (GPT): Leberenzym. Steigt es zu Beginn auf mehr als das Dreifache, spricht das stark für einen Gallenstein als Ursache.',
    'APACHE II': 'Score auf der Intensivstation aus Vitalwerten, Labor, Alter und Vorerkrankungen. Er schätzt das Sterberisiko.',
    'BISAP': 'Einfacher Score aus Harnstoff, Bewusstsein, SIRS, Alter über 60 und Pleuraerguss. Ab 3 Punkten steigt das Sterberisiko deutlich.',
    'GLP-1': 'Glucagon-like Peptide 1: Darmhormon. Medikamente wie Semaglutid ahmen es bei Diabetes und Übergewicht nach. Bei Verdacht auf Pankreatitis sofort absetzen.',
    'GET': 'Teil des Merkspruchs „I GET SMASHED“: Gallensteine, Ethanol (Alkohol), Trauma.',
    'SMASHED': 'Teil des Merkspruchs: Steroide, Mumps, Autoimmun, Skorpiongift, Hyperkalzämie/Hyperlipidämie, ERCP, Drugs (Medikamente).',
    'Post-ERCP': 'Nach einer ERCP. Die Pankreatitis ist deren häufigste Komplikation. Zur Vorbeugung gibt man ein Diclofenac- oder Indometacin-Zäpfchen, wenn nichts dagegen spricht.',
    'SIRS': 'Systemic Inflammatory Response Syndrome: Entzündungsreaktion des ganzen Körpers mit Fieber, schnellem Puls, schneller Atmung und veränderten Leukozyten, auch ohne Infektion. Hält sie über 48 Stunden an, droht Organversagen.',
    'WON': 'Walled-off Necrosis: abgekapseltes totes Gewebe, meist erst nach 4 Wochen. Enthält anders als die Pseudozyste feste Teile, darum reicht ein dünner Schlauch oft nicht.',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Durch die Entzündung werden die Lungengefäße undicht, Flüssigkeit füllt die Lungenbläschen. Der Patient braucht viel Sauerstoff, oft Beatmung.',
    'BGA': 'Blutgasanalyse: misst in wenigen Minuten Sauerstoff, Kohlendioxid, pH und meist auch Laktat und Elektrolyte. So erkennt man früh Schock, Azidose und Atemversagen.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 12–24 Stunden deutlich an. Ein normaler Wert ganz am Anfang schließt eine Entzündung darum nicht aus.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder des Körpers, in wenigen Minuten fertig. Mit Kontrastmittel sieht man Gefäße, Entzündung und Tumoren besser. Vorher nach Allergie, Nierenfunktion, Schilddrüse und Schwangerschaft fragen.',
    'DD': 'Differenzialdiagnose: andere Krankheiten, die ähnliche Beschwerden machen. In der Prüfung nennt man die gefährlichen zuerst und sagt, wie man sie ausschließt.',
    'DHC': 'Ductus hepatocholedochus: der große Gallengang von der Leber bis zum Zwölffingerdarm. Ist er im Ultraschall weit, staut sich meist die Galle hinter einem Stein oder Tumor.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Herztätigkeit auf. Ein Hinterwandinfarkt kann sich nur als Oberbauchschmerz zeigen; Vorhofflimmern ist eine häufige Quelle für Embolien.',
    'ERCP': 'Endoskopisch-retrograde Cholangiopankreatikographie: Über ein Endoskop im Zwölffingerdarm stellt man die Gallenwege dar, entfernt Steine oder legt Stents. Weil sie eine Pankreatitis auslösen kann, macht man sie heute zur Behandlung und nicht nur zum Nachsehen.',
    'IPMN': 'Intraduktale papillär-muzinöse Neoplasie: schleimbildende Veränderung in den Pankreasgängen, oft als Zyste entdeckt. Sie kann bösartig werden und durch Schleim den Gang verstopfen.',
    'KM-CT': 'Computertomographie mit Kontrastmittel. Durchblutetes Gewebe und Gefäße leuchten hell, schlecht durchblutetes Gewebe bleibt dunkel, austretendes Kontrastmittel zeigt eine Blutung.',
    'LDH': 'Laktatdehydrogenase: Enzym aus fast allen Zellen. Ein hoher Wert zeigt, dass Zellen zerfallen, sagt aber nicht, wo.',
    'MAP': 'Mittlerer arterieller Druck: der durchschnittliche Blutdruck, der die Organe durchblutet. Zielwert im Schock ist meist mindestens 65 mmHg.',
    'MRCP': 'Magnetresonanz-Cholangiopankreatikographie: Gallen- und Pankreasgänge im MRT, ohne Eingriff und ohne Strahlen. Sie zeigt Steine und Engstellen, kann sie aber nicht behandeln.',
    'Trypsinogen': 'Inaktive Vorstufe von Trypsin. Im Zwölffingerdarm wird sie aktiviert. Trypsin schaltet danach die anderen Verdauungsenzyme ein. Geschieht das schon im Pankreas, beginnt die Selbstverdauung.',
    'retroperitoneal': 'Hinter dem Bauchfell, also im hinteren Bauchraum vor der Wirbelsäule. Dort liegen auch Nieren und Aorta. Entzündungen dort machen eher Rückenschmerz als einen brettharten Bauch.',
    'Papille': 'Kleine Öffnung im Zwölffingerdarm, durch die Galle und Pankreassaft in den Darm fließen. Bei der ERCP geht man durch diese Öffnung in die Gänge.',
    'infizierte Nekrose': 'Totes Pankreasgewebe, das von Bakterien (meist aus dem Darm) besiedelt ist. Zeichen: neues Fieber, steigendes CRP, Gasblasen im CT.',
    'paralytischer Ileus': 'Der Darm steht still, obwohl nichts ihn verstopft. Man hört kaum Darmgeräusche. Hier lähmt ihn die Entzündung in der Nachbarschaft.',
    'Darmbarriere': 'Die Darmwand hält Bakterien vom Blut fern. Ohne Nahrung wird sie dünner und durchlässiger. Darum lässt man Patienten früh essen.',
    'Embolisation': 'Die Radiologie schiebt einen Katheter bis zur blutenden Arterie und verschließt sie von innen, z. B. mit kleinen Metallspiralen.',
    'Cholangitis': 'Bakterielle Entzündung der gestauten Gallenwege. Typisch sind Fieber, Ikterus und Schmerz rechts oben. Es droht rasch eine Sepsis, die Galle muss abfließen.',
    'WATERFALL-Studie': 'Studie von 2022 mit 249 Patienten: viel gegen mäßig viel Ringer-Laktat. Sie wurde vorzeitig beendet, weil die Gruppe mit viel Volumen häufiger überwässert war.',
    'Ondansetron': 'Mittel gegen Übelkeit. Es blockiert Serotonin-Rezeptoren (5-HT3). Es kann die QT-Zeit im EKG verlängern und verstopfen.',
    'Noradrenalin': 'Kreislaufmittel, das die Gefäße eng stellt und den Blutdruck hebt. Es läuft über eine Pumpe, wenn Volumen allein nicht reicht, unter ständiger Überwachung.',
    'AP': 'Hier alkalische Phosphatase: Enzym aus Gallenwegen und Knochen. Zusammen mit γ-GT erhöht spricht sie für einen Gallenstau. Im Kardiologie-Kontext kann AP Angina pectoris heißen.',
    'γ-GT': 'Gamma-Glutamyltransferase: Enzym aus Leber und Gallenwegen. Steigt bei Gallenstau und bei regelmäßigem Alkoholkonsum.',
    'MCV': 'Mittleres Volumen der roten Blutkörperchen. Bei langem hohem Alkoholkonsum sind sie oft vergrößert, das MCV ist dann hoch.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation. Dort werden Puls, Blutdruck und Sättigung ständig gemessen.',
    'QT-Zeit': 'Abschnitt im EKG vom Beginn der Q-Zacke bis zum Ende der T-Welle. Ist er zu lang, drohen gefährliche Herzrhythmusstörungen.',
    'Hb': 'Hämoglobin, der rote Blutfarbstoff. Fällt er bei einer Pankreatitis plötzlich, denkt man an eine Blutung aus einer angedauten Arterie.',
    'OP-Termin': 'OP bedeutet Operation, auch Operationssaal. Hier ist der Termin zur Entfernung der Gallenblase gemeint.'
  },
  flashcards: [
    { q: 'Was sind die zwei häufigsten Ursachen der akuten Pankreatitis?', a: 'Gallensteine (biliär) und Alkohol.' },
    { q: 'Nach welchen Kriterien stellt man die Diagnose akute Pankreatitis?', a: '2 von 3: typischer Schmerz, Lipase > 3-Fache der Norm, typische Bildgebung.' },
    { q: 'Was definiert eine schwere Pankreatitis nach Atlanta 2012?', a: 'Persistierendes Organversagen > 48 h.' },
    { q: 'Welcher Laborwert spricht bei akuter Pankreatitis für Gallensteine als Ursache?', a: 'ALT-Erhöhung (plus Cholestaseparameter).' },
    { q: 'Was ist die wichtigste Akuttherapie der akuten Pankreatitis?', a: 'Frühe zielgerichtete Volumentherapie mit Ringer-Laktat plus Analgesie.' },
    { q: 'Wann ist bei biliärer Pankreatitis eine ERCP nötig?', a: 'Dringlich (< 24 h) bei Cholangitis; zeitnah bei persistierender Gallengangsobstruktion.' },
    { q: 'Gibt man bei Pankreasnekrosen vorbeugend ein Antibiotikum?', a: 'Nein – nur bei nachgewiesener/vermuteter Infektion.' },
    { q: 'Wann ist bei akuter Pankreatitis ein CT mit Kontrastmittel (KM-CT) sinnvoll?', a: 'Bei unklarer Diagnose sofort. Bei schwerem oder schlechterem Verlauf zur Suche nach Nekrosen, am besten frühestens nach 72–96 h.' },
    { q: 'Ab welchem Serum-Kalzium gilt die Hypokalzämie bei akuter Pankreatitis als prognostisch ungünstig?', a: 'Unter 2 mmol/l (Kalkseifen in Fettgewebsnekrosen).' },
    { q: 'Warum findet sich bei akuter Pankreatitis ein „Gummibauch“ statt einer brettharten Bauchdecke?', a: 'Das Pankreas liegt retroperitoneal; die Entzündung reizt das Peritoneum parietale anfangs nicht.' },
    { q: 'Was sind das Cullen- und das Grey-Turner-Zeichen, und worauf weisen sie hin?', a: 'Periumbilikale bzw. Flanken-Einblutung bei hämorrhagisch-nekrotisierender Pankreatitis.' },
    { q: 'Wann entfernt man bei milder biliärer Pankreatitis die Gallenblase?', a: 'Im selben stationären Aufenthalt.' },
    { q: 'Was ist das Step-up-Prinzip bei infizierter Pankreasnekrose?', a: 'Infizierte Nekrose: erst Antibiose, dann Drainage (endoskopisch/perkutan), dann Nekrosektomie – möglichst nach Demarkierung ≥ 4 Wochen.' },
    { q: 'Warum schmerzt die akute Pankreatitis im Rücken?', a: 'Das Pankreas liegt retroperitoneal vor der Wirbelsäule; die Entzündung reizt dort die Nervengeflechte.' },
    { q: 'Warum kann ein kleiner Gallenstein eine Pankreatitis auslösen?', a: 'Gallengang und Pankreasgang münden meist gemeinsam in der Papille; ein Stein dort staut auch den Pankreassaft.' },
    { q: 'Wann darf ein Patient mit milder akuter Pankreatitis essen?', a: 'Sobald er es verträgt, möglichst innerhalb von 24 h. Schmerzfreiheit und normale Lipase muss man nicht abwarten.' },
    { q: 'Was bedeuten hohes und was niedriges Kalzium bei akuter Pankreatitis?', a: 'Hohes Kalzium kann die Ursache sein (z. B. Hyperparathyreoidismus), niedriges ist die Folge (Kalkseifen) und ungünstig.' },
    { q: 'Was zeigte die WATERFALL-Studie (2022) zur Infusionsmenge bei akuter Pankreatitis?', a: 'Viel Volumen führte häufiger zur Überwässerung (etwa 20 % gegenüber 6 %), ohne schwere Verläufe zu verhindern.' },
    { q: 'Was unterscheidet eine Pankreaspseudozyste von einer „walled-off necrosis“ (WON)?', a: 'Pseudozyste: abgekapselte Flüssigkeit ohne feste Anteile. WON: abgekapselte Nekrose mit festen Anteilen. Beide entstehen meist erst nach 4 Wochen.' },
    { q: 'Erste Pankreatitis ohne erkennbare Ursache bei einem Patienten über 50: Woran denken Sie?', a: 'An ein Pankreaskarzinom oder eine IPMN: weitere Bildgebung (Endosonographie, CT oder MRCP).' }
  ],
  pruefung: [
    { q: 'Ein 52-jähriger Patient mit Alkoholanamnese kommt mit gürtelförmigen Oberbauchschmerzen und Erbrechen. Wie gehen Sie vor?', a: 'Ich denke an eine akute Pankreatitis. Ich erhebe Vitalparameter, untersuche das Abdomen und bestimme Lipase, Blutbild, CRP, Leber- und Cholestasewerte, Nierenwerte, Elektrolyte mit Kalzium, Glukose, Triglyzeride und eine BGA mit Laktat; außerdem schreibe ich ein EKG. Mit der Sonographie suche ich nach Gallensteinen und einem erweiterten Gallengang. Die Diagnose stelle ich bei zwei von drei Kriterien, also typischem Schmerz und Lipase über dem Dreifachen der Norm. Dann schätze ich den Schweregrad anhand der Organfunktion, Hämatokrit und Harnstoff ab und entscheide über Normal- oder Intensivstation.' },
    { q: 'Wie behandeln Sie die akute Pankreatitis?', a: 'Die Basis ist eine frühe, zielgerichtete Volumentherapie mit Ringer-Laktat, gesteuert nach Herzfrequenz, Blutdruck, Urinausscheidung und Laborwerten, ohne den Patienten zu überwässern. Dazu kommen eine ausreichende Analgesie, gegebenenfalls mit Opioiden, und eine Thromboseprophylaxe. Der Patient darf essen, sobald er es verträgt; sonst ernähre ich enteral über eine Sonde. Antibiotika gebe ich nicht prophylaktisch, sondern nur bei Cholangitis oder infizierten Nekrosen. Bei biliärer Genese mit Cholangitis erfolgt innerhalb von 24 Stunden eine ERCP, und nach milder biliärer Pankreatitis wird die Gallenblase noch im selben Aufenthalt entfernt.' },
    { q: 'Nach drei Wochen bekommt ein Patient mit nekrotisierender Pankreatitis erneut Fieber. Was vermuten Sie und was tun Sie?', a: 'Ich vermute eine Infektion der Nekrosen. Ich mache ein kontrastverstärktes CT, in dem Gaseinschlüsse in der Nekrose die Infektion nahelegen, nehme Blutkulturen ab und schließe andere Fokusse wie Katheterinfektion, Pneumonie oder Harnwegsinfekt aus. Ich beginne eine nekrosegängige Antibiose, zum Beispiel mit Meropenem. Weitere Maßnahmen folgen nach dem Step-up-Prinzip: möglichst erst nach Demarkierung nach etwa vier Wochen eine endoskopisch transluminale oder perkutane Drainage, bei Versagen eine endoskopische Nekrosektomie. Eine offene Operation ist die letzte Option.' },
    { q: 'Welche Differenzialdiagnosen haben Sie bei akutem Oberbauchschmerz mit leicht erhöhter Lipase?', a: 'Eine leicht erhöhte Lipase beweist noch keine Pankreatitis, gefordert ist mehr als das Dreifache der Norm. Zuerst schließe ich das Lebensgefährliche aus: den Hinterwandinfarkt mit EKG und Troponin, die Ulkusperforation, die Mesenterialischämie und das rupturierte Aortenaneurysma mit Sonographie und CT. Danach denke ich an Gallenkolik, Cholezystitis und Ulkuskrankheit. Auch eine Niereninsuffizienz kann die Lipase erhöhen, deshalb prüfe ich das Kreatinin. Bleibt die Diagnose unklar, hilft das Kontrastmittel-CT.' },
    { q: 'Woran erkennen Sie auf Station, dass eine Pankreatitis schwer wird, und was tun Sie?', a: 'Ich achte auf die Organfunktion, nicht auf die Lipase. Warnzeichen sind schneller Puls, ein mittlerer Blutdruck unter 65 mmHg, steigende Atemfrequenz, sinkende Sättigung, weniger als 0,5 ml Urin pro Kilogramm und Stunde sowie Verwirrtheit. Im Labor sind steigender Hämatokrit, Harnstoff und Kreatinin ungünstig. Dann gehe ich sofort ans Bett, mache eine BGA mit Laktat, passe Sauerstoff und Volumen an und rufe den Oberarzt. Der Patient wird auf die Intensivstation verlegt. Dauert das Organversagen länger als 48 Stunden, ist die Pankreatitis nach Atlanta schwer.' },
    { q: 'Erklären Sie einer Patientin mit milder biliärer Pankreatitis, warum die Gallenblase entfernt werden soll.', a: 'Ich würde sagen: „Frau K., ein kleiner Stein aus Ihrer Gallenblase hat den Ausgang der Bauchspeicheldrüse verstopft und die Entzündung ausgelöst. In der Gallenblase liegen noch weitere Steine, deshalb kann das jederzeit wieder passieren. Wir empfehlen, die Gallenblase noch in diesem Aufenthalt über kleine Schnitte zu entfernen.“ Ich erkläre, dass man ohne Gallenblase gut leben kann, weil die Leber die Galle weiter bildet. Die Risiken wie Blutung, Infektion und Verletzung des Gallengangs bespricht der Operateur im Aufklärungsgespräch. Zum Schluss frage ich, was sie verstanden hat und welche Fragen offen sind.' }
  ],
  fall: {
    titel: 'Gürtelförmige Oberbauchschmerzen und gelbe Augen',
    grund: 'Frau K., 58 Jahre, kommt mit dem Rettungsdienst wegen seit zehn Stunden anhaltender starker Oberbauchschmerzen und Erbrechen in die Notaufnahme.',
    anamnese: 'Bei der Triage gibt sie 8 von 10 auf der Schmerzskala an. „Wann hat es angefangen?“ – „Heute Morgen, eine Stunde nach dem Frühstück, ganz plötzlich.“ „Zieht der Schmerz irgendwohin?“ – „Wie ein Gürtel in den Rücken. Nach vorn gebeugt ist es etwas besser.“ „Haben Sie erbrochen?“ – fünfmal, kein Blut. „Sind Gallensteine bekannt?“ – ja, seit zwei Jahren, gelegentlich Krämpfe nach fettem Essen. „War der Urin dunkel?“ – seit heute wie Cola. „Trinken Sie Alkohol?“ – ein Glas Wein im Monat. Medikamente: Ramipril 5 mg. Keine neuen Mittel, keine ERCP, kein Gewichtsverlust, keine Herz- oder Nierenkrankheit, keine Allergien.',
    befunde: 'Blutdruck 108/66 mmHg, Puls 112/min, Atemfrequenz 20/min, Temperatur 37,8 °C, SpO₂ 95 % ohne Sauerstoff, wach und orientiert. 72 kg, 165 cm. Zunge trocken, Skleren gelblich. Bauch prall-elastisch, Druckschmerz im Epigastrium, keine Abwehrspannung, Murphy-Zeichen negativ, spärliche Darmgeräusche, keine Hautverfärbungen. Lunge links basal leiser.',
    diagnostik: 'EKG: Sinustachykardie, keine Ischämiezeichen; Troponin normal. Lipase 3.900 U/l (Norm bis 60), ALT 312 U/l, AP 240 U/l, γ-GT 410 U/l, Bilirubin 4,1 mg/dl. Leukozyten 14,2/nl, CRP 38 mg/l, Hämatokrit 47 %, Harnstoff 48 mg/dl, Kreatinin 1,1 mg/dl, Kalzium 2,2 mmol/l, Triglyzeride 140 mg/dl, Glukose 158 mg/dl, Laktat 2,1 mmol/l. Sonographie: mehrere Gallenblasensteine, Wand zart, DHC 11 mm, Pankreas teilweise von Darmgas verdeckt, soweit sichtbar echoarm und geschwollen, wenig Pleuraerguss links. Nach 14 Stunden: 39,2 °C mit Schüttelfrost, Bilirubin 6,8 mg/dl, CRP 164 mg/l.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 58 Jahre, vorstellen, die sich mit seit zehn Stunden bestehenden gürtelförmigen Oberbauchschmerzen und mehrfachem Erbrechen vorgestellt hat. Bekannt sind Gallensteine und ein Bluthochdruck, Alkohol trinkt sie kaum. Sie war bei Aufnahme tachykard, exsikkiert und leicht ikterisch, der Bauch war prall-elastisch ohne Abwehrspannung. Die Lipase ist auf 3.900 U/l erhöht, ALT und Cholestasewerte sind deutlich erhöht. Sonographisch zeigen sich Gallenblasensteine und ein auf 11 mm erweiterter Gallengang; EKG und Troponin sind unauffällig. Damit sind zwei von drei Kriterien erfüllt, und ich gehe von einer akuten biliären Pankreatitis aus. Nach 14 Stunden kamen Fieber mit Schüttelfrost und ein Bilirubinanstieg hinzu, passend zu einer akuten Cholangitis. Ich habe Blutkulturen abgenommen, eine Antibiose begonnen und den Oberarzt für eine ERCP innerhalb von 24 Stunden informiert. Danach plane ich die Cholezystektomie im selben Aufenthalt, sofern der Verlauf mild bleibt.',
      diagnose: 'Akute biliäre Pankreatitis bei Choledocholithiasis mit akuter Cholangitis; bisher ohne Organversagen. Der endgültige Schweregrad nach Atlanta lässt sich erst im Verlauf festlegen.',
      ddx: 'Hinterwandinfarkt (EKG und Troponin unauffällig); Ulkusperforation (kein brettharter Bauch, Lipase stark erhöht); akute Cholezystitis (Murphy negativ, Wand zart); Mesenterialischämie (kein Vorhofflimmern, andere Erklärung gesichert); Pankreaskopfkarzinom als Ursache des Staus (plötzlicher Beginn und Steine sprechen dagegen, bei fehlendem Steinnachweis abklären).',
      vorgehen: 'Schritt 1: Vitalwerte, EKG und zwei Zugänge, weil Infarkt und Schock zuerst ausgeschlossen werden müssen. Schritt 2: Schmerzmittel sofort, der Bauchbefund wird vorher kurz dokumentiert. Schritt 3: Befund → Interpretation: Gürtelschmerz + Lipase = Pankreatitis; hohe ALT + Steine + weiter Gang = biliär. Ein CT ist jetzt unnötig, weil die Diagnose steht und Nekrosen noch nicht abgrenzbar wären. Schritt 4: Puls 112, trockene Zunge und Hämatokrit 47 % = Volumenmangel, deshalb Bolus und Bilanz; Aufnahme auf die Überwachungsstation. Schritt 5: Kontrolle nach 8 Stunden: Puls 92, Urin 55 ml/h, Hämatokrit 42 %, Infusion wirkt. Schritt 6: Fieber + Ikterus + Schmerz = Cholangitis. Damit ändert sich der Plan: Kulturen, Antibiotikum, Anruf beim Oberarzt und bei der Endoskopie. Schritt 7: Vor der ERCP Gerinnung prüfen, Aufklärung durch den Untersucher über Blutung, Perforation und Verschlechterung der Pankreatitis, sechs Stunden keine Nahrung. Dokumentation: Schmerzbeginn, Kriterien, Bilanz, Uhrzeit von Fieber, Antibiotikum und Anruf, Aufklärung.',
      therapie: 'Ringer-Laktat 720 ml (10 ml/kg) in zwei Stunden, danach etwa 110 ml/h und Anpassung nach Puls, Urin und Hämatokrit. Piritramid 3,75 mg langsam i. v., nach Wirkung wiederholt; Metamizol 1 g erst nach Ausgleich des Volumenmangels. Ondansetron 4 mg bei Übelkeit. Enoxaparin 40 mg s. c. täglich, zeitlich mit der ERCP abgestimmt. Ramipril pausieren, solange Volumenmangel besteht. Antibiotikum bei Cholangitis: Piperacillin/Tazobactam 4/0,5 g alle 8 Stunden, dann nach Kultur. ERCP mit Papillotomie und Steinentfernung innerhalb von 24 Stunden. Am Folgetag leichte Kost, sobald sie es verträgt. Bei mildem Verlauf laparoskopische Cholezystektomie vor der Entlassung; bei Nekrosen erst nach Abklingen der Entzündung.'
    }
  },
  mcqs: [
    { q: 'Welche Maßnahme ist bei milder akuter biliärer Pankreatitis ohne Cholangitis und ohne Gallengangsobstruktion indiziert?', options: ['Notfall-ERCP innerhalb von 24 h', 'Prophylaktische Gabe von Meropenem', 'Cholezystektomie im selben stationären Aufenthalt', 'Nahrungskarenz für mindestens 7 Tage'], answer: 2, explain: 'A falsch: ERCP nur bei Cholangitis bzw. persistierender Obstruktion. B falsch: keine prophylaktische Antibiose. C richtig: verhindert Rezidive. D falsch: frühe orale Ernährung, sobald toleriert.' },
    { q: 'Welcher Befund spricht bei akuter Pankreatitis am meisten für einen schweren Verlauf?', options: ['Lipase 30-Fache der Norm', 'Persistierendes Nierenversagen über 72 h', 'Amylase im Urin erhöht', 'Gallenblasensteine in der Sonographie'], answer: 1, explain: 'A falsch: Lipasehöhe korreliert nicht mit Schwere. B richtig: persistierendes Organversagen > 48 h definiert die schwere Pankreatitis. C unspezifisch. D Hinweis auf Ursache, nicht Schweregrad.' },
    { q: 'Ein 70-jähriger Diabetiker hat seit einer Stunde Druck im Oberbauch, Übelkeit und Schweißausbruch. Puls 48/min, Blutdruck 95/60 mmHg, der Bauch ist weich. Was tun Sie zuerst?', options: ['Lipase abwarten', 'EKG mit 12 Ableitungen schreiben', 'CT des Abdomens mit Kontrastmittel', 'Gastroskopie anmelden', 'Ringer-Laktat 250 ml/h und Beobachtung'], answer: 1, explain: 'B richtig: Oberbauchschmerz, Schweiß und langsamer Puls passen zum Hinterwandinfarkt, das EKG klärt das in Minuten. A falsch: Das Labor dauert zu lange, der Infarkt wartet nicht. C falsch: Der Bauch ist weich, und das CT verzögert die Behandlung des Herzens. D falsch: Eine Spiegelung belastet den Infarktpatienten und ist nicht vorrangig. E falsch: Behandeln ohne Diagnose übersieht den Infarkt. Merkhilfe: Oberbauch = immer auch Herz.' },
    { q: 'Eine 64-jährige Patientin mit biliärer Pankreatitis hat 39,2 °C, Schüttelfrost, Bilirubin 6,8 mg/dl und einen 11 mm weiten Gallengang. Welches Vorgehen ist richtig?', options: ['Schmerzmittel und Kontrolle in 48 Stunden', 'Sofortige offene Nekrosektomie', 'Cholezystektomie in sechs Wochen, bis dahin keine Maßnahme', 'Antibiotikum und ERCP innerhalb von 24 Stunden', 'Nur MRCP, da ERCP bei Pankreatitis verboten ist'], answer: 3, explain: 'D richtig: Fieber, Ikterus und gestauter Gang bedeuten Cholangitis; die infizierte Galle muss abfließen. A falsch: In 48 Stunden droht eine Sepsis. B falsch: Es geht um den Gallengang, Nekrosen sind nicht nachgewiesen. C falsch: Die Gallenblase kommt später heraus, der Stau muss jetzt behandelt werden. E falsch: Eine MRCP zeigt den Stein, entfernt ihn aber nicht; bei Cholangitis ist die ERCP gerade angezeigt. Merkhilfe: Fieber + gelb = Galle ableiten.' },
    { q: 'Ein 70 kg schwerer Patient mit milder Pankreatitis ist nicht ausgetrocknet: Puls 84/min, 128/76 mmHg, gute Urinmenge. Welche Infusion passt am besten?', options: ['Etwa 105 ml/h Ringer-Laktat, nach einigen Stunden neu beurteilen', '1,4 l als Bolus, dann 210 ml/h', '6 l in 24 Stunden ohne weitere Kontrolle', 'Glukose 5 % mit 250 ml/h', 'Kein Volumen, solange der Blutdruck normal ist'], answer: 0, explain: 'A richtig: Ohne Volumenmangel genügen etwa 1,5 ml/kg/h, danach steuert man nach Puls, Urin und Hämatokrit. B falsch: Das ist das aggressive Schema der WATERFALL-Studie mit mehr Überwässerung. C falsch: Eine feste große Menge ohne Kontrolle gefährdet Lunge und Bauch. D falsch: Glukoselösung bleibt nicht in den Gefäßen und erhöht den Zucker. E falsch: Die Flüssigkeit verschwindet erst in den nächsten Stunden, ein normaler Druck beruhigt nur kurz. Merkhilfe: früh, moderat, nachschauen.' },
    { q: 'Warum sinkt bei schwerer akuter Pankreatitis häufig das Kalzium im Blut?', options: ['Weil Lipase Kalzium im Urin ausscheidet', 'Weil die Schilddrüse zu wenig Calcitonin bildet', 'Weil Ringer-Laktat Kalzium bindet', 'Weil Gallensteine das Kalzium aufnehmen', 'Weil Fettsäuren aus zerstörtem Fettgewebe Kalzium binden'], answer: 4, explain: 'E richtig: Lipase zerlegt Fettgewebe, die freien Fettsäuren bilden mit Kalzium Kalkseifen. A falsch: Lipase transportiert kein Kalzium in den Urin. B falsch: Calcitonin senkt Kalzium, ein Mangel würde es nicht erniedrigen. C falsch: Ringer-Laktat enthält selbst etwas Kalzium. D falsch: Gallensteine entstehen über Jahre und erklären keinen raschen Abfall. Merkhilfe: viel totes Fett = wenig Kalzium = schlechtes Zeichen.' }
  ]
});
