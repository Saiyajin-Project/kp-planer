STUDY_CONTENT.add({
  units: ['ards'],
  title: 'ARDS',
  verified: '2026-12-18',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Invasive Beatmung und Einsatz extrakorporaler Verfahren bei akuter respiratorischer Insuffizienz (AWMF 001-021, DGAI, Version 2.0, 2025)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, DGP, 2021)',
    'ESICM-Leitlinie Acute Respiratory Distress Syndrome (2023)',
    'Globale ARDS-Definition (internationale Konsensusdefinition, 2024)',
    'S3-Leitlinie Lagerungstherapie und Mobilisation von kritisch Erkrankten auf Intensivstationen (AWMF 001-015, DGAI, Version 3.1, 2024)',
    'S3-Leitlinie Analgesie, Sedierung und Delirmanagement in der Intensivmedizin (DAS-Leitlinie, AWMF 001-012, 2020)',
    'ERC-Leitlinien Reanimation 2025 (Sonderfälle: Reanimation in Bauchlage)'
  ],
  sources: ['Amboss-Zusammenfassung S. 53–54'],
  lecture: [
    { h: '1. Einführung', html: `<p>Beim <b>ARDS</b> (akutes Lungenversagen) werden plötzlich <b>beide</b> Lungen schwer geschädigt. Die Wände der Alveolen werden undicht und eiweißreiche Flüssigkeit läuft hinein. Trotz viel Sauerstoff kommt zu wenig ins Blut.</p>
<p>ARDS ist keine eigene Krankheit, sondern die Reaktion der Lunge auf einen schweren Auslöser, z. B. Pneumonie oder Sepsis. Je nach Schweregrad stirbt etwa jeder vierte bis fast jeder zweite Patient.</p>
<p>Behandelt wird auf der <b>Intensivstation (ITS)</b>. Bemerkt wird es oft auf Ihrer Normalstation.</p>
<p class="kt"><b>Merke:</b> Steigenden Sauerstoffbedarf ernst nehmen, ARDS früh vermuten, Oberarzt und Intensivstation früh rufen.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Alveolokapilläre Membran:</b> dünne Wand zwischen Luft und Blut. Hier findet der Gasaustausch statt.</li>
<li><b>Surfactant:</b> Film aus den Typ-II-Pneumozyten. Er hält die Alveolen offen.</li>
<li><b>Shunt:</b> Alveolen sind durchblutet, aber nicht belüftet. Sauerstoff allein hilft kaum, weil er das Blut dort nicht erreicht.</li>
<li><b>PEEP:</b> positiver Druck am Ende der Ausatmung. Er hält Alveolen offen.</li>
<li><b>Compliance:</b> Dehnbarkeit der Lunge. Die nasse Lunge ist steif, das Atmen kostet viel Kraft.</li>
<li><b>Schwerkraft:</b> In Rückenlage drücken Herz, Bauch und nasse Lunge auf die hinteren (dorsalen) Abschnitte. Sie kollabieren, obwohl dort am meisten Blut fließt.</li></ul>
<p class="kt"><b>Merke:</b> Beim Shunt muss man Alveolen öffnen und offen halten, nicht nur Sauerstoff geben.</p>` },
    { h: '3. Krankheitsverständnis', html: `<table><tr><th>Direkte Auslöser (Lunge)</th><th>Indirekte Auslöser (über das Blut)</th></tr>
<tr><td><b>Pneumonie</b>, auch Influenza, COVID-19</td><td><b>Sepsis</b>, z. B. Urosepsis, Peritonitis</td></tr>
<tr><td>Aspiration, Beinahe-Ertrinken</td><td>Akute Pankreatitis</td></tr>
<tr><td>Rauch, Reizgase</td><td>Schock, Polytrauma, große Verbrennung</td></tr>
<tr><td>Lungenkontusion</td><td>Massentransfusion, TRALI, Medikamente, Drogen</td></tr></table>
<ol><li><b>Entzündung:</b> Makrophagen setzen Zytokine frei (TNF-α, Interleukine). Neutrophile Granulozyten schädigen die Membran.</li>
<li><b>Permeabilitätsödem:</b> Die Wand ist undicht. Der Gefäßdruck ist nicht erhöht, anders als beim kardialen Lungenödem.</li>
<li><b>Kollaps:</b> Surfactant geht verloren, Alveolen fallen zusammen. Der Shunt führt zur Hypoxämie.</li>
<li><b>Ablagerung:</b> Eiweiß und Fibrin bilden hyaline Membranen.</li></ol>
<p><b>Phasen:</b> exsudativ (etwa Woche 1), proliferativ (etwa Woche 2–3), bei manchen fibrotisch mit bleibend steifer Lunge.</p>
<p><b>„Babylunge“:</b> Oft ist nur noch ein kleiner Teil der Lunge belüftet. Er nimmt jeden Atemzug allein auf. So kann Beatmung schaden:</p>
<table><tr><th>Schaden</th><th>Ursache</th><th>Schutz</th></tr>
<tr><td><b>Volutrauma</b></td><td>Zu viel Volumen</td><td>Kleine Atemzüge</td></tr>
<tr><td><b>Barotrauma</b></td><td>Zu hoher Druck, bis zum Pneumothorax</td><td>Druckgrenzen</td></tr>
<tr><td><b>Atelektrauma</b></td><td>Alveolen kollabieren und öffnen sich bei jedem Atemzug</td><td>PEEP</td></tr>
<tr><td><b>Biotrauma</b></td><td>Gereizte Lunge setzt Zytokine frei, andere Organe leiden</td><td>Insgesamt schonend beatmen</td></tr></table>
<p class="kt"><b>Merke:</b> Entzündung → undichte Membran → Ödem und Kollaps → Shunt → Hypoxämie.</p>` },
    { h: '4. Klinik', html: `<p>Beginn über Stunden bis wenige Tage, spätestens eine Woche nach dem Auslöser.</p>
<table><tr><th>Phase</th><th>Was Sie sehen</th><th>Warum?</th></tr>
<tr><td>Früh (12–24 Stunden)</td><td>Luftnot, Tachypnoe, Unruhe, Herzrasen; Lunge klingt oft fast normal</td><td>Hypoxie reizt das Atemzentrum, Flüssigkeit noch im Interstitium</td></tr>
<tr><td>Ausgeprägt (erste Tage)</td><td>Schwere Atemnot, Zyanose, Rasselgeräusche beidseits, Verwirrtheit</td><td>Alveolen voll Flüssigkeit, hohe Atemarbeit</td></tr>
<tr><td>Spät (nach etwa einer Woche)</td><td>Meist beatmet, CO₂ und Beatmungsdruck steigen</td><td>Umbau, Fibrose, mehr Totraum</td></tr></table>
<p><b>CO₂ richtig deuten:</b> Anfangs ist es normal oder niedrig, weil der Patient schnell atmet. Steigt es, ist er erschöpft: Ein Atemstillstand kann bald folgen.</p>
<p class="kt"><b>Merke:</b> Atemfrequenz über 30/min, steigender Sauerstoffbedarf, Unruhe oder Verwirrtheit: jetzt den Oberarzt rufen.</p>` },
    { h: '5. Anamnese', html: `<p>Kurze Ja-Nein-Fragen stellen, früh Angehörige und Pflege fragen.</p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann haben Sie Luftnot? Plötzlich oder über Stunden?“</td><td>Beginn innerhalb von 7 Tagen nach Auslöser gehört zur Definition</td></tr>
<tr><td>„Fieber, Husten, Auswurf? Schmerzen beim Wasserlassen?“</td><td>Pneumonie, Urosepsis</td></tr>
<tr><td>„Haben Sie erbrochen, sich verschluckt? Waren Sie bewusstlos?“</td><td>Aspiration</td></tr>
<tr><td>„Bauchschmerzen, die in den Rücken ziehen? Wie viel Alkohol trinken Sie?“</td><td>Pankreatitis</td></tr>
<tr><td>„Unfall? Rauch eingeatmet?“</td><td>Lungenkontusion, Inhalationstrauma</td></tr>
<tr><td>An die Pflege: „Gab es in den letzten Stunden Blut, Plasma oder Thrombozyten?“</td><td>TRALI (innerhalb von 6 Stunden), TACO</td></tr>
<tr><td>„Herzkrankheit? Brustschmerzen? Dicke Beine? Schlafen Sie mit mehreren Kissen?“</td><td>Kardiales Lungenödem</td></tr>
<tr><td>„Welche Medikamente? Etwas, das das Immunsystem bremst? Drogen?“</td><td>Seltene Erreger, Lungenschaden</td></tr>
<tr><td>„Haben Sie eine Patientenverfügung? Wer soll für Sie entscheiden, wenn Sie es nicht können?“</td><td>Willen zur Beatmung klären</td></tr></table>
<p class="kt"><b>Merke:</b> Auslöser suchen, Herz abfragen, Patientenwillen klären, solange der Patient noch sprechen kann.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>ABCDE:</b> Atemfrequenz selbst eine halbe Minute zählen, Sättigung, Blutdruck, Puls und Temperatur messen.</li>
<li><b>Atemarbeit:</b> Atemhilfsmuskeln, Einziehungen. „Können Sie einen ganzen Satz sagen?“</li>
<li><b>Bewusstsein, Haut:</b> Zyanose, Unruhe oder Schläfrigkeit zeigen Hypoxie oder CO₂-Anstieg.</li>
<li><b>Lunge:</b> feuchte Rasselgeräusche beidseits. Einseitig abgeschwächt: Erguss oder Pneumothorax.</li>
<li><b>Herz:</b> gestaute Halsvenen, Ödeme, Galopprhythmus oder Geräusch sprechen eher für das Herz.</li>
<li><b>Auslöser:</b> Bauch, Nierenlager, Haut, Wunden, Katheter.</li>
<li><b>Schock:</b> Rekapillarisierungszeit, Haut, Urinmenge.</li></ol>
<p><b>Beatmeter Patient, täglich:</b> Tubustiefe an der Zahnreihe, seitengleiche Belüftung, Hautemphysem (Knistern: Pneumothorax?), Sekret, Haut, Zugänge. Sedierung nach <b>RASS</b>: 0 wach und ruhig, −5 nicht erweckbar, positiv unruhig.</p>
<p class="kt"><b>Merke:</b> Eine Sättigung ohne Angabe der Sauerstoffmenge ist wertlos.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Berlin-Definition (2012):</b> Alle vier Kriterien müssen erfüllt sein.</p>
<table><tr><th>Kriterium</th><th>Bedingung</th></tr>
<tr><td>Zeit</td><td>Innerhalb 1 Woche nach Auslöser oder neuen Atembeschwerden</td></tr>
<tr><td>Bild</td><td>Beidseitige Verschattungen, nicht ganz durch Erguss, Atelektase oder Rundherde erklärt</td></tr>
<tr><td>Ödem</td><td>Nicht allein durch Herz oder Überwässerung erklärt; ohne Auslöser Echo</td></tr>
<tr><td>Oxygenierung</td><td>Horovitz-Quotient ≤ 300 mmHg bei PEEP oder CPAP ≥ 5 cmH₂O</td></tr></table>
<p><b>Horovitz = paO₂ / FiO₂.</b> Gesund an Raumluft (21 % Sauerstoff): 95 / 0,21 ≈ 450 mmHg. ARDS unter 60 % Sauerstoff: 120 / 0,6 = 200 mmHg. Normal: 350–500 mmHg.</p>
<table><tr><th>Schweregrad</th><th>Horovitz (PEEP ≥ 5 cmH₂O)</th></tr>
<tr><td>Mild</td><td>201–300 mmHg</td></tr>
<tr><td>Moderat</td><td>101–200 mmHg</td></tr>
<tr><td>Schwer</td><td>≤ 100 mmHg</td></tr></table>
<p><span class="tag new">NEU</span> <b>Globale Definition (2024):</b> gilt auch ohne Intubation unter HFNC (≥ 30 l/min) oder NIV/CPAP. Erlaubt sind SpO₂/FiO₂ ≤ 315 (nur bei SpO₂ ≤ 97 %) und Lungensonographie durch Geübte.</p>
<table><tr><th>Untersuchung</th><th>Befund und Zweck</th></tr>
<tr><td><b>Arterielle BGA</b></td><td>Früh paO₂ ↓, paCO₂ ↓; spät paCO₂ ↑, pH ↓</td></tr>
<tr><td><b>Röntgen-Thorax</b></td><td>Beidseits fleckig bis „weiße Lunge“, Herz meist normal groß; Tubus und Katheter kontrollieren</td></tr>
<tr><td><b>CT</b></td><td>Bei unklarem Röntgen oder Ursachensuche; hinten verdichtet</td></tr>
<tr><td><b>Lungensonographie</b></td><td>Viele B-Linien beidseits, schnell am Bett</td></tr>
<tr><td><b>Echo</b></td><td>Schließt das Herz als Ursache aus, zeigt Rechtsherzbelastung</td></tr>
<tr><td><b>Labor</b></td><td>Blutbild, CRP, Procalcitonin, Laktat, Kreatinin, Leberwerte, Lipase, Gerinnung, NT-proBNP, Troponin</td></tr>
<tr><td><b>Erreger</b></td><td>Zwei Blutkulturpärchen, Trachealsekret oder BAL, Urin-Antigene (Legionellen, Pneumokokken), PCR auf Influenza und SARS-CoV-2</td></tr></table>
<p>Die Messung des Wedge-Drucks (Rechtsherzkatheter) ist für die Diagnose nicht mehr nötig.</p>
<p class="kt"><b>Merke:</b> Horovitz unter 300 plus beidseitige Verschattungen: sofort Oberarzt. FiO₂ immer als Dezimalzahl einsetzen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Kernfrage: <b>hoher Druck</b> (Herz, Überwässerung) oder <b>undichte Wand</b> (ARDS)?</p>
<table class="mix"><tr><th>Erkrankung</th><th>Unterschied zum ARDS</th></tr>
<tr><td><b>Kardiales Lungenödem</b></td><td>Herzanamnese, Echo krankhaft, NT-proBNP stark erhöht, großes Herz, Kerley-B-Linien; rasch besser auf Diuretika und Nitrate</td></tr>
<tr><td><b>Überwässerung</b></td><td>Niereninsuffizienz, positive Bilanz; besser durch Entwässerung oder Dialyse</td></tr>
<tr><td><b>TACO</b> (Überladung nach Transfusion)</td><td>Blutdruck hoch, Halsvenen gestaut; besser auf Diuretika</td></tr>
<tr><td><b>TRALI</b> (nach Transfusion)</td><td>Selbst eine ARDS-Form: innerhalb von 6 Stunden, oft Fieber, Blutdruckabfall. Transfusion stoppen, Blutbank melden</td></tr>
<tr><td><b>Beidseitige Pneumonie</b></td><td>Horovitz über 300 oder Hypoxie durch Infiltrat erklärt; kann ARDS auslösen</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Meist keine beidseitigen Verschattungen; CT-Angiographie</td></tr>
<tr><td><b>Alveoläre Blutung</b></td><td>Bluthusten, Hämoglobinabfall, blutige BAL; Vaskulitis (ANCA)</td></tr>
<tr><td><b>Eosinophile Pneumonie, Lungenfibrose</b></td><td>Eosinophile in BAL oder Blut; Honigwaben im CT</td></tr></table>
<p class="kt"><b>Merke:</b> Ein kardiales Ödem bessert sich schnell auf Diuretika, ein ARDS nicht.</p>` },
    { h: '9. Therapie', html: `<p>Kein Medikament heilt das ARDS. <b>Zuerst den Auslöser behandeln:</b> bei Sepsis oder Pneumonie Antibiotikum innerhalb einer Stunde, Abszess drainieren.</p>
<ol><li><b>Sauerstoff</b> über Nasenbrille oder Maske, Intensivstation.</li>
<li><b>HFNC</b> 40–60 l/min, FiO₂ bis 1,0. Sie senkt laut ESICM (2023) die Intubationsrate.</li>
<li><b>NIV/CPAP</b> nur als Versuch bei leichter Hypoxämie auf der ITS. Nach 1–2 Stunden prüfen: keine Besserung → Intubation, denn Verzögerung erhöht die Sterblichkeit.</li>
<li><b>Intubation</b> durch den Erfahrensten. Noradrenalin bereithalten, weil Narkose und Überdruck den Blutdruck senken.</li></ol>
<p><b>Intubieren bei:</b> Atemfrequenz anhaltend über 30–35/min, SpO₂ unter 88–90 % trotz FiO₂ 0,6–1,0, steigendem paCO₂ mit fallendem pH, Erschöpfung, Bewusstseinstrübung, instabilem Kreislauf, fehlenden Schutzreflexen.</p>
<table><tr><th>Lungenprotektive Beatmung</th><th>Ziel</th><th>Warum?</th></tr>
<tr><td><b>Tidalvolumen</b></td><td>6 ml/kg <b>Standardkörpergewicht</b> (4–8)</td><td>Gegen Überdehnung</td></tr>
<tr><td><b>Plateaudruck</b></td><td>≤ 30 cmH₂O</td><td>Druck in den Alveolen</td></tr>
<tr><td><b>Driving Pressure</b> (Plateau minus PEEP)</td><td>Möglichst ≤ 15 cmH₂O</td><td>Je höher, desto höher die Sterblichkeit</td></tr>
<tr><td><b>PEEP</b></td><td>Nach FiO₂/PEEP-Tabelle; moderat/schwer oft 10–16 cmH₂O</td><td>Hält Alveolen offen; zu viel senkt den Blutdruck</td></tr>
<tr><td><b>Atemfrequenz</b></td><td>Bis etwa 30–35/min</td><td>Gleicht kleine Atemzüge aus</td></tr>
<tr><td><b>Sauerstoff</b></td><td>SpO₂ 92–96 %, paO₂ 70–90 mmHg</td><td>Hohe FiO₂ schädigt die Lunge</td></tr>
<tr><td><b>CO₂</b></td><td>Höher erlaubt, solange pH ≥ 7,20 (permissive Hyperkapnie)</td><td>Nicht bei Hirndruck, Rechtsherzversagen, pulmonaler Hypertonie; Schwangerschaft: Oberarzt</td></tr></table>
<p><b>Standardkörpergewicht:</b> Männer 50, Frauen 45,5, jeweils + 0,91 × (Größe in cm − 152,4). Mann, 180 cm: etwa 75 kg → etwa 450 ml. Nie das gewogene Gewicht nehmen, denn die Lungengröße hängt von der Körpergröße ab.</p>
<p><b>Plateaudruck</b> in einer Pause am Ende der Einatmung messen. Steigt nur der Spitzendruck, liegt es am Atemweg. Steigen beide, ist die Lunge steifer.</p>
<p><b>Bauchlage</b> senkt die Sterblichkeit. Sie entlastet die dorsale Lunge: Alveolen öffnen sich dort, wo viel Blut fließt, und der Shunt nimmt ab.</p>
<ul><li><b>Wann:</b> Horovitz &lt; 150 mmHg bei FiO₂ ≥ 0,6 und PEEP ≥ 5 cmH₂O trotz optimierter Beatmung. Früh beginnen, <b>Ziel: mindestens 16 Stunden am Stück</b> (deutsche Leitlinie: nie unter 12).</li>
<li><b>Vorher:</b> Magen entleeren, absaugen, Tubus sichern, Augen schützen, Leitungen ordnen, EKG-Elektroden umkleben, FiO₂ 1,0.</li>
<li><b>Drehen:</b> meist 4–6 Personen. Eine Person am Kopf hält den Tubus und gibt das Kommando.</li>
<li><b>Danach:</b> Tubuslage (Kapnographie), Kreislauf und Drücke prüfen. Schwimmerposition der Arme, Bauch frei, leichte Anti-Trendelenburg-Lage (Kopf höher).</li>
<li><b>Alle 2–4 Stunden</b> Kopf und Arme umlagern, sonst entstehen Druckstellen.</li>
<li><b>Kontraindikationen</b> (meist relativ): instabile Wirbelsäule oder Becken, Hirndruck, schwere Kreislaufinstabilität oder Rhythmusstörung, frische Sternotomie oder Bauchoperation, offenes Abdomen, schwere Gesichts- oder Augenverletzung, massiver Bluthusten, fortgeschrittene Schwangerschaft.</li></ul>
<p><b>Reicht das nicht: veno-venöse ECMO</b> (künstliche Lunge außerhalb des Körpers). ECMO-Zentrum früh anrufen, z. B. bei:</p>
<ul><li>Horovitz &lt; 80 mmHg über mehr als 6 Stunden,</li>
<li>Horovitz &lt; 50 mmHg über mehr als 3 Stunden,</li>
<li>pH &lt; 7,25 mit paCO₂ ≥ 60 mmHg über mehr als 6 Stunden.</li></ul>
<table><tr><th>Begleittherapie</th><th>Dosis und Regel</th></tr>
<tr><td><b>Kreislauf</b></td><td>Schock: Volumen, Noradrenalin, mittlerer Druck ≥ 65 mmHg. Danach restriktiv, ggf. Furosemid 20–40 mg i.v.</td></tr>
<tr><td><b>Sedierung</b></td><td>Erst Sufentanil, dann wenig Propofol (höchstens 4 mg/kg/h, möglichst ≤ 7 Tage). Ziel meist RASS 0 bis −1, schweres ARDS anfangs tiefer</td></tr>
<tr><td><b>Muskelrelaxanzien</b></td><td>Nicht routinemäßig; kurz bei Kampf gegen das Gerät</td></tr>
<tr><td><b>Kortison</b></td><td>COVID-19 mit Sauerstoffbedarf: Dexamethason 6 mg 1×/d für 10 Tage. Sonst keine Routine, Oberarzt entscheidet</td></tr>
<tr><td><b>Vorbeugung</b></td><td>Oberkörper 30–45° hoch, Mundpflege, Enoxaparin 40 mg s.c. 1×/d (Niere beachten), Pantoprazol 40 mg i.v. bei Blutungsrisiko, frühe Sondenkost, Mobilisation</td></tr></table>
<p class="kt"><b>Merke:</b> 6 ml/kg, Plateau ≤ 30, Driving Pressure ≤ 15, pH ≥ 7,20, Bauchlage bei Horovitz &lt; 150 für ≥ 16 Stunden.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anruf der Pflege:</b> sofort hingehen, ABCDE, Maske mit Reservoir, arterielle BGA. Sauerstoffmenge auf dem Befund notieren.</li>
<li><b>Oberarzt anrufen (SBAR):</b> „Frau K., 58 Jahre, schwere Pankreatitis. 15 Liter Sauerstoff, Sättigung 89 %, Atemfrequenz 34. Ich vermute ein ARDS. Bitte auf die Intensivstation.“</li>
<li><b>Notfallteam</b> rufen, z. B. bei Atemfrequenz über 30/min oder Sättigung unter 90 % trotz Sauerstoff.</li>
<li><b>Verlegen</b> mit Monitor, Sauerstoff und Notfallrucksack. Patientenwillen mit übergeben.</li>
<li><b>Aufklären:</b> „Ihre Lunge ist erschöpft. Ein Gerät muss die Atmung unterstützen. Sie bekommen eine Narkose und einen Schlauch in die Luftröhre. Sind Sie einverstanden?“</li>
<li><b>Nicht einwilligungsfähig:</b> Patientenverfügung, sonst Bevollmächtigter oder Betreuer (§§ 1827 ff. BGB). Im Notfall gilt der mutmaßliche Wille. Dokumentieren.</li>
<li><b>Auf der ITS:</b> nach Organsystemen vorstellen. Jede Änderung mit Uhrzeit und Grund im PDMS dokumentieren. Einzelheiten regelt die SOP.</li>
<li><b>Entwöhnen</b> (Weaning): Sedierung senken, täglicher Spontanatmungsversuch. Bei langer Beatmung Tracheotomie.</li>
<li><b>Arztbrief:</b> Auslöser, schlechtester Horovitz, Beatmungstage, Bauchlagen, Reha, Lungenfunktion nach etwa 3–6 Monaten.</li></ol>
<p class="kt"><b>Merke:</b> Oberarzt sofort bei SpO₂ &lt; 88 %, Horovitz &lt; 150, Plateau &gt; 30, pH &lt; 7,20, steigendem Noradrenalin oder plötzlichem Druckanstieg.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Plötzlich schlechter unter Beatmung:</b> Patient vom Gerät nehmen, mit Beutel und 100 % Sauerstoff beatmen. Wird es besser, liegt es am Gerät. Sonst <b>DOPE</b> prüfen:</p>
<table><tr><th>DOPE</th><th>Prüfen und handeln</th></tr>
<tr><td><b>D</b>islokation</td><td>Kapnographie, Tubustiefe, beide Seiten belüftet? Ggf. neu intubieren</td></tr>
<tr><td><b>O</b>bstruktion</td><td>Absaugen, Knick lösen, Beißschutz</td></tr>
<tr><td><b>P</b>neumothorax</td><td>Einseitig leise, Hautemphysem, Blutdruckabfall; Sonographie. Spannungspneumothorax sofort entlasten</td></tr>
<tr><td><b>E</b>quipment</td><td>Gerät, Schläuche, Sauerstoff; Gerät tauschen</td></tr></table>
<ul><li><b>Blutdruckabfall:</b> an Sepsis, Narkosemittel, hohen PEEP und akutes Rechtsherzversagen denken. Echo hilft.</li>
<li><b>Tubus rutscht in Bauchlage heraus:</b> sofort zurückdrehen.</li>
<li><b>Herzstillstand in Bauchlage</b> (ERC 2025): Beim intubierten Patienten sofort in Bauchlage beginnen, zwischen den Schulterblättern drücken. Dann zurückdrehen.</li>
<li><b>VAP:</b> Fieber, eitriges Sekret, neues Infiltrat nach ≥ 48 h Beatmung.</li>
<li><b>Weitere:</b> Nierenversagen, Delir, Muskelschwäche, Thrombose, Lungenfibrose.</li>
<li><b>Post-Intensive-Care-Syndrom:</b> Angst, Depression, Gedächtnisprobleme; Reha planen.</li></ul>
<p class="kt"><b>Merke:</b> Erst an den Beutel, dann DOPE: Dislokation, Obstruktion, Pneumothorax, Equipment.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Typische Frage:</b> „Ihr Pneumonie-Patient braucht immer mehr Sauerstoff – was tun Sie?“</p>
<p><b>Antwortgerüst:</b> Definition (akut, beidseitig, nicht kardial, Horovitz ≤ 300 unter PEEP ≥ 5) → Schweregrad → Ursache → BGA, Röntgen, Echo → Auslöser behandeln → Beatmung mit Zahlen → Bauchlage → ECMO → Komplikationen.</p>
<p><b>Häufige Fehler:</b> gewogenes Gewicht nehmen, FiO₂ 60 statt 0,6 einsetzen, NIV oder Kortison als Standard nennen, Bauchlage zu spät.</p>
<p class="kt"><b>Merke:</b> Shunt heißt: Mehr Sauerstoff allein löst das Problem nicht.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfall-Untersuchungsschema)</dd><dt>ANCA</dt><dd>anti-neutrophile zytoplasmatische Antikörper</dd><dt>ARDS</dt><dd>acute respiratory distress syndrome (akutes Lungenversagen)</dd><dt>BAL</dt><dd>bronchoalveoläre Lavage</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BGB</dt><dd>Bürgerliches Gesetzbuch</dd><dt>CO₂</dt><dd>Kohlendioxid</dd><dt>COVID-19</dt><dd>Coronavirus-Krankheit 2019</dd><dt>CPAP</dt><dd>continuous positive airway pressure (kontinuierlicher positiver Atemwegsdruck)</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DOPE</dt><dd>Dislokation, Obstruktion, Pneumothorax, Equipment</dd><dt>ECMO</dt><dd>extrakorporale Membranoxygenierung</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ERC</dt><dd>European Resuscitation Council (Europäischer Reanimationsrat)</dd><dt>ESICM</dt><dd>European Society of Intensive Care Medicine</dd><dt>FiO₂</dt><dd>inspiratorische Sauerstofffraktion</dd><dt>HFNC</dt><dd>High-Flow-Sauerstoff über Nasenkanüle</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>NT-proBNP</dt><dd>N-terminales pro-B-Typ natriuretisches Peptid</dd><dt>paCO₂</dt><dd>arterieller Kohlendioxidpartialdruck</dd><dt>paO₂</dt><dd>arterieller Sauerstoffpartialdruck</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>PDMS</dt><dd>Patientendatenmanagementsystem</dd><dt>PEEP</dt><dd>positiver endexspiratorischer Druck</dd><dt>RASS</dt><dd>Richmond Agitation-Sedation Scale</dd><dt>SARS-CoV-2</dt><dd>Coronavirus, Erreger von COVID-19</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation</dd><dt>SOP</dt><dd>standard operating procedure (Arbeitsanweisung)</dd><dt>SpO₂</dt><dd>pulsoxymetrische Sauerstoffsättigung</dd><dt>TACO</dt><dd>transfusionsassoziierte Kreislaufüberladung</dd><dt>TRALI</dt><dd>transfusionsassoziierte akute Lungeninsuffizienz</dd><dt>VAP</dt><dd>beatmungsassoziierte Pneumonie</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Akutes Lungenversagen durch Schädigung der alveolokapillären Membran → Permeabilitätsödem, Surfactantverlust, intrapulmonaler Rechts-links-Shunt',
      'Berlin-Definition: Beginn ≤ 1 Woche nach Auslöser, beidseitige Verschattungen (nicht durch Erguss, Atelektase, Rundherd erklärt), Ödem nicht allein kardial/hypervoläm, Horovitz-Quotient ≤ 300 mmHg bei PEEP ≥ 5 cmH₂O',
      'Direkt (pulmonal): Pneumonie (häufigste Ursache), Aspiration, Inhalationstrauma, Lungenkontusion, Beinahe-Ertrinken',
      'Indirekt (systemisch): Sepsis, Polytrauma, Schock, akute Pankreatitis, Verbrennung, Massentransfusion (TRALI)'
    ] },
    { h: 'Schweregrad & Pathophysiologie', points: [
      'Horovitz-Quotient = paO₂ / FiO₂ (normal 350–500 mmHg); gesund an Raumluft: 95 / 0,21 ≈ 450; beatmet mit 60 % Sauerstoff: 120 / 0,6 = 200 → moderates ARDS',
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
      'Tidalvolumen ≤ 6 ml/kg Standardkörpergewicht (aus Größe und Geschlecht berechnet, nicht aus Ist-Gewicht; Mann 180 cm ≈ 75 kg → ca. 450 ml)',
      'Plateaudruck ≤ 30 cmH₂O, Driving Pressure möglichst ≤ 15 cmH₂O',
      'PEEP nach FiO₂/PEEP-Tabelle, bei moderatem/schwerem ARDS höherer PEEP',
      'Zielwerte: SpO₂ 92–96 % bzw. paO₂ 70–90 mmHg (S3-Leitlinie 2025); permissive Hyperkapnie toleriert (pH ≥ 7,2)',
      'Bauchlagerung früh bei paO₂/FiO₂ < 150 mmHg, mindestens 16 h am Stück – senkt die Sterblichkeit',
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
    { text: 'Bauchlagerung (≥ 16 h/Tag bei paO₂/FiO₂ < 150 mmHg) ist eine der wenigen Maßnahmen mit Letalitätssenkung und fehlt in der Quelle.', ref: 'S3-Leitlinie Lagerungstherapie (AWMF 2024)' },
    { text: 'Sauerstoffziel am Beatmungsgerät: 92–96 % SpO₂ oder 70–90 mmHg paO₂. Die Fassung von 2017 nannte noch 90–94 % und 60–80 mmHg. Kortison gibt die Leitlinie beim ARDS nicht routinemäßig.', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 001-021, 2025)' },
    { text: 'High-Flow-Sauerstoff über die Nase wird beim nicht intubierten Patienten mit akuter hypoxämischer Insuffizienz gegenüber normalem Sauerstoff empfohlen; Muskelrelaxanzien nicht routinemäßig als Dauerinfusion; für höheren oder niedrigeren PEEP keine generelle Empfehlung (die deutsche S3-Leitlinie 2025 empfiehlt bei moderatem/schwerem ARDS höheren PEEP).', ref: 'ESICM-Leitlinie ARDS (2023)' },
    { text: 'Glukokortikoide beim ARDS ohne COVID-19: Leitlinien uneinheitlich (ESICM 2023 ohne Empfehlung dafür oder dagegen, eine amerikanische Leitlinie 2024 schlägt sie vor, die deutsche S3-Leitlinie 2025 rät von der Routinegabe ab). Bei COVID-19 mit Sauerstoffbedarf Dexamethason 6 mg für 10 Tage.', ref: 'ESICM-Leitlinie ARDS (2023)' },
    { text: 'Die Quelle nennt den Pulmonalarteriendruck und einen normalen Wedge-Druck als Befund; ein Rechtsherzkatheter ist für die Diagnose seit der Berlin-Definition nicht mehr nötig, das Echo reicht zum Ausschluss des kardialen Ödems.', ref: 'Berlin-Definition (2012); Globale Definition (2024)' }
  ],
  bilder: [
    {titel: "Horovitz-Quotient: Schweregrade", abschnitt: "7. Diagnostik", text: "Der Quotient setzt den Sauerstoff im arteriellen Blut (paO₂) ins Verhältnis zum eingeatmeten Sauerstoffanteil (FiO₂ als Dezimalzahl). Lungengesunde liegen bei Raumluft um 450. Je weiter der Wert nach links rutscht, desto mehr Blut fließt ungenutzt an kranken Alveolen vorbei (Shunt): ≤ 300 mild, ≤ 200 moderat, ≤ 100 schwer – immer unter einem PEEP von mindestens 5 cmH₂O gemessen.", svg: "<svg viewBox=\"0 0 420 212\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"210\" y=\"16\" text-anchor=\"middle\" class=\"b\">Horovitz-Quotient paO₂/FiO₂ – je kleiner, desto schwerer</text><rect class=\"fbad\" x=\"40.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"75.0\" y=\"58\" text-anchor=\"middle\" class=\"b tbad\">schwer</text><text x=\"75.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">≤ 100</text><rect class=\"fwarn\" x=\"110.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"145.0\" y=\"58\" text-anchor=\"middle\" class=\"b twarn\">moderat</text><text x=\"145.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">101–200</text><rect class=\"fa\" x=\"180.0\" y=\"40\" width=\"70.0\" height=\"44\"/><text x=\"215.0\" y=\"58\" text-anchor=\"middle\" class=\"b tac\">mild</text><text x=\"215.0\" y=\"74\" text-anchor=\"middle\" class=\"sm\">201–300</text><rect class=\"fp\" x=\"250.0\" y=\"40\" width=\"35.0\" height=\"44\"/><rect class=\"fok\" x=\"285.0\" y=\"40\" width=\"105.0\" height=\"44\"/><text x=\"316.5\" y=\"58\" text-anchor=\"middle\" class=\"b tok\">normal</text><text x=\"316.5\" y=\"74\" text-anchor=\"middle\" class=\"sm\">350–500</text><path class=\"ln\" d=\"M40 84 H398.0\"/><path class=\"ln\" d=\"M390.0 84 L404.0 84\" stroke-width=\"1.5\"/><path class=\"ln\" d=\"M397.7 87.0 L404.0 84 L397.7 81.0\" stroke-width=\"1.5\"/><path class=\"ln thin\" d=\"M40.0 84 v5\"/><text x=\"40.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln thin\" d=\"M110.0 84 v5\"/><text x=\"110.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">100</text><path class=\"ln thin\" d=\"M180.0 84 v5\"/><text x=\"180.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">200</text><path class=\"ln thin\" d=\"M250.0 84 v5\"/><text x=\"250.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">300</text><path class=\"ln thin\" d=\"M320.0 84 v5\"/><text x=\"320.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">400</text><path class=\"ln thin\" d=\"M390.0 84 v5\"/><text x=\"390.0\" y=\"100\" text-anchor=\"middle\" class=\"sm\">500</text><text x=\"210\" y=\"118\" text-anchor=\"middle\" class=\"sm\">paO₂ / FiO₂ in mmHg (gemessen bei PEEP ≥ 5 cmH₂O)</text><path class=\"bad\" d=\"M180.0 84 V36\" stroke-width=\"2\"/><circle class=\"tbad\" cx=\"180.0\" cy=\"36\" r=\"4\"/><text x=\"40\" y=\"146\" text-anchor=\"start\" class=\"sm b tbad\">ARDS-Beispiel: paO₂ 120 mmHg ÷ FiO₂ 0,6 = 200 → moderat</text><path class=\"ok\" d=\"M356.4 84 V36\" stroke-width=\"2\"/><circle class=\"tok\" cx=\"356.4\" cy=\"36\" r=\"4\"/><text x=\"40\" y=\"164\" text-anchor=\"start\" class=\"sm b tok\">Lungengesund: paO₂ 95 mmHg ÷ FiO₂ 0,21 ≈ 450 → normal</text><text x=\"40\" y=\"186\" text-anchor=\"start\" class=\"sm tmut\">FiO₂ als Dezimalzahl: Raumluft 0,21 · reiner Sauerstoff 1,0</text><text x=\"40\" y=\"202\" text-anchor=\"start\" class=\"sm tmut\">Letalität steigt mit dem Schweregrad (schwer ca. 40–50 %)</text></svg>"},
    {titel: "Röntgen-Thorax bei ARDS", abschnitt: "7. Diagnostik", text: "Intubierter Patient (Tubus in der Trachea, EKG-Elektroden): beidseits fleckige bis flächige Verschattungen, die weder durch Erguss noch durch Atelektase erklärt sind. Das Herz ist nicht wesentlich vergrößert – ein Hinweis gegen ein kardiales Lungenödem, das per Echo ausgeschlossen wird. Im Verlauf kann die Lunge ganz weiß werden.", quelle: "Wikimedia Commons", lizenz: "Public domain", link: "https://commons.wikimedia.org/wiki/File:Chest_Xray_40_yr_old_male_acute_respiratory_distress_syndrome_as_a_complication_of_murine_typhus._13-1421-F1.jpg", privat: false, src: "data:image/webp;base64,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"}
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
    'cmH₂O': 'Zentimeter Wassersäule: Druckeinheit in der Beatmung (1 cmH₂O ≈ 0,74 mmHg).',
    'ABCDE': 'Notfallschema: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (Neurologie), Exposure (Ganzkörperuntersuchung). Probleme werden in dieser Reihenfolge erkannt und sofort behandelt.',
    'ANCA': 'Anti-Neutrophile zytoplasmatische Antikörper: Hinweis auf eine Kleingefäß-Vaskulitis, die eine Lungenblutung auslösen kann.',
    'BGB': 'Bürgerliches Gesetzbuch: regelt u. a. Patientenverfügung, Vorsorgevollmacht, Betreuung und das Notvertretungsrecht unter Ehegatten.',
    'CPAP': 'Continuous Positive Airway Pressure: Der Patient atmet selbst, das Gerät hält über eine Maske ständig einen positiven Druck in den Atemwegen.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber, steigt bei bakteriellen Infektionen und anderen Entzündungen.',
    'DOPE': 'Merkwort für die Ursachen einer plötzlichen Verschlechterung unter Beatmung: Dislokation des Tubus, Obstruktion, Pneumothorax, Equipment (Gerät).',
    'EKG': 'Elektrokardiogramm: Ableitung der elektrischen Herzaktivität.',
    'ERC': 'European Resuscitation Council (Europäischer Reanimationsrat): gibt die in Deutschland gültigen Reanimationsleitlinien heraus.',
    'ESICM': 'European Society of Intensive Care Medicine: europäische Fachgesellschaft für Intensivmedizin; hat 2023 eine ARDS-Leitlinie veröffentlicht.',
    'ITS': 'Intensivstation: Station mit lückenloser Überwachung, Beatmung und Organersatz; eine Pflegekraft betreut meist zwei Patienten.',
    'PCR': 'Polymerase-Kettenreaktion: vervielfältigt Erbgut von Erregern und weist sie so sehr empfindlich nach (z. B. Influenza, SARS-CoV-2).',
    'PDMS': 'Patientendatenmanagementsystem: elektronische Kurve der Intensivstation, in der Vitalwerte, Beatmung, Medikamente und Anordnungen dokumentiert werden.',
    'RASS': 'Richmond Agitation-Sedation Scale: Skala von +4 (sehr unruhig) über 0 (wach und ruhig) bis −5 (nicht erweckbar) für die Sedierungstiefe.',
    'SARS-CoV-2': 'Das Coronavirus, das COVID-19 auslöst.',
    'SBAR': 'Schema für Übergaben und Anrufe: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).',
    'SOP': 'Standard Operating Procedure: schriftliche Arbeitsanweisung eines Krankenhauses für einen bestimmten Ablauf.',
    'TNF-α': 'Tumornekrosefaktor alpha: wichtiger Entzündungsbotenstoff, der u. a. die Gefäße durchlässig macht.',
    'Typ-II-Pneumozyten': 'Zellen der Alveolarwand, die Surfactant bilden und nach einer Schädigung die Alveolenwand erneuern.',
    'paCO₂': 'Arterieller Kohlendioxidpartialdruck: zeigt, wie gut die Lunge CO₂ abatmet (normal 35–45 mmHg). Steigt er, ist die Atmung zu schwach.',
    'Babylunge': 'Beim schweren ARDS ist nur ein kleiner Teil der Lunge belüftet, etwa so groß wie die Lunge eines Kindes. Große Atemzüge überdehnen diesen Rest.',
    'Volutrauma': 'Lungenschaden durch Überdehnung der Alveolen mit zu großem Atemzugvolumen.',
    'Atelektrauma': 'Lungenschaden, weil Alveolen bei jeder Ausatmung kollabieren und bei der Einatmung wieder aufgerissen werden. PEEP verhindert das.',
    'Biotrauma': 'Die mechanische Belastung der Lunge setzt Entzündungsstoffe frei, die auch andere Organe schädigen.',
    'Compliance': 'Dehnbarkeit der Lunge: Volumenänderung pro Druckänderung. Eine steife ARDS-Lunge hat eine niedrige Compliance.',
    'hyaline Membranen': 'Glasig aussehende Schichten aus Eiweiß und Fibrin an den Alveolarwänden, typisch für den diffusen Alveolarschaden beim ARDS.',
    'Wedge-Drucks': 'Druck, der mit einem Rechtsherzkatheter in einem kleinen Lungengefäß gemessen wird; spiegelt den Druck im linken Vorhof wider. Heute für die ARDS-Diagnose nicht mehr nötig.',
    'Spontanatmungsversuch': 'Test, ob der Patient ohne das Beatmungsgerät auskommt: Er atmet 30–120 Minuten mit wenig oder ohne Unterstützung; danach entscheidet man über die Extubation.',
    'Post-Intensive-Care-Syndrom': 'Bleibende körperliche, geistige und seelische Folgen nach einer Intensivbehandlung (Muskelschwäche, Gedächtnisprobleme, Angst, Depression).',
    'Schwimmerposition': 'Armlage in Bauchlage: ein Arm neben dem Kopf nach oben, der andere am Körper; wird mit der Kopfdrehung alle 2–4 Stunden gewechselt.',
    'Anti-Trendelenburg-Lage': 'Das ganze Bett wird so gekippt, dass der Kopf höher liegt als die Füße. Weniger Gesichtsödem und Reflux.'
  },
  flashcards: [
    { q: 'Wie berechnet man den Horovitz-Quotienten?', a: 'paO₂ (mmHg) geteilt durch FiO₂ (als Dezimalzahl). Gesund an Raumluft: 95 / 0,21 ≈ 450.' },
    { q: 'Wie teilt die Berlin-Definition den Schweregrad des ARDS ein?', a: 'Mild 201–300, moderat 101–200, schwer ≤ 100 mmHg, jeweils bei PEEP ≥ 5 cmH₂O.' },
    { q: 'Was sind die häufigsten Ursachen eines ARDS?', a: 'Pneumonie und Sepsis.' },
    { q: 'In welchem Zeitraum muss ein ARDS nach der Berlin-Definition beginnen?', a: 'Beginn bzw. Verschlechterung innerhalb einer Woche nach bekanntem Auslöser.' },
    { q: 'Welches Tidalvolumen wählt man bei ARDS (lungenprotektive Beatmung)?', a: '≤ 6 ml/kg Standardkörpergewicht.' },
    { q: 'Wie hoch darf der Plateaudruck bei der Beatmung eines ARDS-Patienten höchstens sein?', a: '≤ 30 cmH₂O.' },
    { q: 'Ab welchem Horovitz-Quotienten ist bei ARDS die Bauchlage indiziert, und wie lange?', a: '< 150 mmHg, für mindestens 16 Stunden am Stück.' },
    { q: 'Welche Untersuchung grenzt das ARDS vom kardialen Lungenödem ab?', a: 'Echokardiographie (LV-Funktion, Füllungsdrücke), ergänzt durch NT-proBNP.' },
    { q: 'Was ist permissive Hyperkapnie bei der Beatmung eines ARDS-Patienten?', a: 'Tolerierter CO₂-Anstieg bei kleinen Tidalvolumina, solange der pH ≥ ca. 7,2 bleibt.' },
    { q: 'Was ist die letzte Eskalationsstufe, wenn beim schweren ARDS keine andere Therapie hilft?', a: 'Venovenöse ECMO in einem ECMO-Zentrum.' },
    { q: 'Warum steigt die Sättigung beim ARDS trotz viel Sauerstoff kaum?', a: 'Weil ein Shunt vorliegt: Blut fließt an nicht belüfteten Alveolen vorbei und kommt nie mit Sauerstoff in Kontakt.' },
    { q: 'Wie berechnen Sie bei ARDS das Standardkörpergewicht eines 180 cm großen Mannes und sein Tidalvolumen?', a: '50 + 0,91 × (180 − 152,4) ≈ 75 kg → 6 ml/kg ≈ 450 ml.' },
    { q: 'Was ist bei der Beatmung der Driving Pressure, und welcher Zielwert gilt bei ARDS?', a: 'Plateaudruck minus PEEP; möglichst ≤ 15 cmH₂O.' },
    { q: 'Wie misst man bei der Beatmung den Plateaudruck?', a: 'Mit einer kurzen Pause am Ende der Einatmung (inspiratorischer Halt), in der keine Luft fließt.' },
    { q: 'Warum verbessert die Bauchlage beim ARDS den Gasaustausch?', a: 'Die dorsalen, stark durchbluteten Lungenabschnitte werden entlastet und wieder belüftet; der Shunt sinkt, die Beatmung verteilt sich gleichmäßiger.' },
    { q: 'Wann beendet man beim ARDS die tägliche Bauchlage?', a: 'Wenn der Horovitz-Quotient 4 h nach dem Zurückdrehen ≥ 150 mmHg bleibt (PEEP ≤ 10, FiO₂ ≤ 0,6).' },
    { q: 'Was sind die wichtigsten Kontraindikationen der Bauchlage bei beatmeten Patienten?', a: 'Instabile Wirbelsäule, erhöhter Hirndruck, schwere Kreislaufinstabilität (außerdem frische Sternotomie, offenes Abdomen, Gesichtsverletzung).' },
    { q: 'Wofür steht DOPE beim beatmeten Patienten?', a: 'Dislokation, Obstruktion, Pneumothorax, Equipment – Ursachen einer plötzlichen Verschlechterung.' },
    { q: 'Wann ist permissive Hyperkapnie bei der Beatmung gefährlich?', a: 'Bei erhöhtem Hirndruck, Rechtsherzversagen bzw. pulmonaler Hypertonie (und in der Schwangerschaft).' }
  ],
  pruefung: [
    { q: 'Was verstehen Sie unter einem ARDS und wie wird es definiert?', a: 'Das ARDS ist ein akutes Lungenversagen durch eine diffuse Schädigung der alveolokapillären Membran mit nicht-kardialem Permeabilitätsödem. Nach der Berlin-Definition beginnt es innerhalb einer Woche nach einem Auslöser, zeigt beidseitige Verschattungen in der Bildgebung, die nicht durch Erguss, Atelektase oder Rundherde erklärt sind, und ist nicht allein durch Herzinsuffizienz oder Überwässerung bedingt. Der Schweregrad richtet sich nach dem Horovitz-Quotienten unter einem PEEP von mindestens 5 cmH₂O: mild 201 bis 300, moderat 101 bis 200 und schwer bis 100 mmHg. Häufigste Ursachen sind Pneumonie und Sepsis.' },
    { q: 'Wie beatmen Sie einen Patienten mit schwerem ARDS?', a: 'Ich beatme lungenprotektiv mit einem Tidalvolumen von höchstens 6 ml pro kg Standardkörpergewicht und halte den Plateaudruck unter 30 cmH₂O, den Driving Pressure möglichst unter 15 cmH₂O. Den PEEP wähle ich eher hoch nach einer FiO₂/PEEP-Tabelle. Eine Hyperkapnie toleriere ich, solange der pH nicht unter etwa 7,2 fällt. Liegt der Horovitz-Quotient unter 150 mmHg, lagere ich den Patienten für mindestens 16 Stunden auf den Bauch. Bei therapierefraktärer Hypoxämie nehme ich früh Kontakt mit einem ECMO-Zentrum auf.' },
    { q: 'Wie unterscheiden Sie ein ARDS von einem kardialen Lungenödem?', a: 'Anamnestisch spricht eine bekannte Herzerkrankung, ein Infarkt oder eine Überwässerung für ein kardiales Ödem, ein Auslöser wie Sepsis oder Pneumonie für ein ARDS. Die wichtigste Untersuchung ist die Echokardiographie: Beim kardialen Lungenödem finden sich eine eingeschränkte linksventrikuläre Funktion, ein relevantes Vitium oder erhöhte Füllungsdrücke. Ein deutlich erhöhtes NT-proBNP und ein rasches Ansprechen auf Diuretika und Nitrate sprechen ebenfalls für eine kardiale Ursache. Radiologisch ist das kardiale Ödem eher zentral betont mit Kerley-B-Linien und Ergüssen, das ARDS eher fleckig-diffus und dorsal betont.' },
    { q: 'Ihr Patient mit Pneumonie braucht auf der Normalstation immer mehr Sauerstoff. Wie gehen Sie vor?', a: 'Ich sehe mir den Patienten sofort selbst an und untersuche nach dem ABCDE-Schema mit Atemfrequenz, Sättigung unter der aktuellen Sauerstoffmenge, Blutdruck und Bewusstsein. Ich erhöhe den Sauerstoff, nehme eine arterielle Blutgasanalyse ab und berechne den Horovitz-Quotienten. Ich informiere den Oberarzt nach dem SBAR-Schema bzw. rufe das Notfallteam und veranlasse die Verlegung auf die Intensivstation. Dort folgen Röntgen-Thorax, Echokardiographie zum Ausschluss eines kardialen Lungenödems und die Suche nach Komplikationen wie Empyem. Ich kläre früh den Patientenwillen zur Intubation.' },
    { q: 'Erklären Sie, wie und warum ein ARDS-Patient auf den Bauch gelagert wird.', a: 'Die Bauchlage ist indiziert bei einem Horovitz-Quotienten unter 150 mmHg trotz optimierter Beatmung und senkt die Sterblichkeit. Sie entlastet die dorsalen, gut durchbluteten Lungenabschnitte, verringert den Shunt und verteilt die Beatmung gleichmäßiger. Vorher werden die Sondenkost pausiert, der Magen entleert, Tubus und Katheter gesichert, die Augen geschützt und die FiO₂ auf 1,0 erhöht. Gedreht wird im Team auf Kommando der Person am Kopf, danach prüfe ich Tubuslage, Drücke und Sättigung und lagere Kopf und Arme alle zwei bis vier Stunden um. Der Patient bleibt mindestens 16 Stunden auf dem Bauch; die Lagerung wird täglich wiederholt, bis er stabil ist.' },
    { q: 'Wie berechnen Sie das Tidalvolumen für eine 165 cm große, 110 kg schwere Patientin mit ARDS?', a: 'Ich verwende nicht das tatsächliche Gewicht, sondern das Standardkörpergewicht, weil die Lungengröße von Größe und Geschlecht abhängt. Für Frauen gilt 45,5 plus 0,91 mal Größe in Zentimetern minus 152,4, also etwa 57 kg. Bei 6 ml pro kg ergibt das ein Tidalvolumen von etwa 340 ml. Nach dem tatsächlichen Gewicht wären es 660 ml, was die Lunge massiv überdehnen würde. Anschließend kontrolliere ich, dass der Plateaudruck unter 30 und der Driving Pressure möglichst unter 15 cmH₂O liegt.' },
    { q: 'Ein beatmeter ARDS-Patient desaturiert plötzlich, der Beatmungsdruck steigt stark an. Was tun Sie?', a: 'Ich nehme den Patienten vom Gerät und beatme ihn mit dem Beutel und 100 Prozent Sauerstoff von Hand, informiere sofort den Oberarzt und gehe das DOPE-Schema durch. Ich prüfe die Tubuslage über Kapnographie, Tubustiefe und seitengleiche Belüftung, sauge zum Ausschluss einer Verlegung ab und suche nach einem Pneumothorax mit Auskultation, Tasten auf Hautemphysem und Sonographie. Bei einem Spannungspneumothorax mit Kreislaufabfall wird sofort entlastet und eine Thoraxdrainage gelegt. Bessert sich die Lage unter Handbeatmung, liegt das Problem am Gerät.' }
  ],
  mcqs: [
    { q: 'Ein beatmeter Patient hat bei FiO₂ 0,5 und PEEP 8 cmH₂O einen paO₂ von 60 mmHg. Wie ist das ARDS einzustufen?', options: ['Kein ARDS', 'Mild', 'Moderat', 'Schwer'], answer: 2, explain: '60 / 0,5 = 120 mmHg → moderat (101–200). Mild wäre 201–300, schwer ≤ 100; „kein ARDS“ ist falsch, da der Quotient unter 300 liegt.' },
    { q: 'Welche Maßnahme senkt beim schweren ARDS nachweislich die Letalität?', options: ['Hohe Tidalvolumina von 10 ml/kg', 'Bauchlagerung für ≥ 16 h', 'Routinemäßige hochdosierte Glukokortikoide', 'Großzügige Volumentherapie'], answer: 1, explain: 'Bauchlagerung (und kleine Tidalvolumina) senken die Letalität. Hohe Tidalvolumina schädigen die Lunge, Glukokortikoide sind nicht routinemäßig empfohlen, eine positive Flüssigkeitsbilanz verschlechtert den Gasaustausch.' },
    { q: 'Ein 1,80 m großer Mann mit 120 kg wird wegen ARDS beatmet. Welches Tidalvolumen ist richtig?', options: ['etwa 720 ml (6 ml/kg tatsächliches Gewicht)', 'etwa 450 ml (6 ml/kg Standardkörpergewicht)', 'etwa 900 ml (10 ml/kg Standardkörpergewicht)', 'etwa 300 ml (4 ml/kg tatsächliches Gewicht)'], answer: 1, explain: 'B richtig: Standardkörpergewicht ≈ 75 kg → 6 ml/kg ≈ 450 ml. A falsch: Das tatsächliche Gewicht überschätzt die Lungengröße, die Lunge würde überdehnt. C falsch: 10 ml/kg ist zu groß und schädigt die Babylunge (Volutrauma). D falsch: Die Rechnung nutzt wieder das falsche Gewicht; zufällig klein, aber nicht die Regel. Merkhilfe: Die Lunge wächst mit der Größe, nicht mit dem Bauch.' },
    { q: 'Bei einem beatmeten ARDS-Patienten betragen der Plateaudruck 30 cmH₂O, der PEEP 10 cmH₂O und das Tidalvolumen 6 ml/kg. Was ist der nächste sinnvolle Schritt?', options: ['Tidalvolumen auf 8 ml/kg erhöhen, um das CO₂ zu senken', 'PEEP auf 0 senken', 'Tidalvolumen schrittweise auf 5–4 ml/kg senken und Atemfrequenz erhöhen', 'Nichts ändern, alle Werte liegen im Ziel'], answer: 2, explain: 'C richtig: Der Driving Pressure beträgt 20 cmH₂O (Ziel ≤ 15) und der Plateaudruck ist an der Grenze; man senkt das Tidalvolumen und gleicht mit der Frequenz aus. A falsch: Mehr Volumen erhöht die Überdehnung. B falsch: Ohne PEEP kollabieren die Alveolen (Atelektrauma, mehr Shunt). D falsch: Der Driving Pressure ist zu hoch. Merkhilfe: Driving Pressure = Plateau − PEEP, Ziel ≤ 15.' },
    { q: 'Bei welchem beatmeten Patienten ist eine Bauchlagerung am klarsten indiziert?', options: ['Mildes ARDS, Horovitz 260 mmHg', 'Moderates ARDS, Horovitz 120 mmHg bei FiO₂ 0,7 und PEEP 12 nach optimierter Beatmung', 'Kardiales Lungenödem mit Horovitz 140 mmHg', 'Schweres ARDS mit instabiler Fraktur der Brustwirbelsäule'], answer: 1, explain: 'B richtig: Horovitz < 150 mmHg trotz optimierter Beatmung → Bauchlage für ≥ 16 h. A falsch: Bei mildem ARDS ist kein Nutzen belegt. C falsch: Das kardiale Ödem wird mit Diuretika, Nitraten und Behandlung der Herzursache therapiert. D falsch: Eine instabile Wirbelsäule ist eine Kontraindikation. Merkhilfe: unter 150 → auf den Bauch.' },
    { q: 'Was ist die wichtigste Maßnahme, bevor man einen beatmeten ARDS-Patienten auf den Bauch dreht?', options: ['Sondenkost weiterlaufen lassen, damit der Patient nicht unterzuckert', 'Tubus sichern, Tubustiefe notieren, Magen entleeren und FiO₂ auf 1,0', 'Alle Katheter entfernen', 'Sedierung beenden, damit der Patient mithelfen kann'], answer: 1, explain: 'B richtig: Tubusverlust und Aspiration sind die gefährlichsten Probleme beim Drehen; 100 % Sauerstoff schafft Reserve. A falsch: Mit vollem Magen droht Erbrechen und Aspiration. C falsch: Katheter werden gesichert und geordnet, nicht entfernt – der Patient braucht sie. D falsch: Ein unruhiger Patient gefährdet Tubus und Leitungen; meist wird die Sedierung vertieft. Merkhilfe: Tubus sicher, Magen leer, Sauerstoff voll.' },
    { q: 'Eine Patientin entwickelt 2 Stunden nach einer Transfusion von Erythrozytenkonzentrat Atemnot, Fieber und Blutdruckabfall; Echo normal, Bilanz ausgeglichen. Wahrscheinlichste Diagnose?', options: ['TACO', 'TRALI', 'Kardiales Lungenödem', 'Anaphylaxie ohne Lungenbeteiligung'], answer: 1, explain: 'B richtig: TRALI tritt innerhalb von 6 h auf, oft mit Fieber und Hypotonie, ohne Überwässerung – eine Form des ARDS. A falsch: TACO zeigt Volumenüberladung, Hypertonie und gestaute Halsvenen. C falsch: Das Echo ist normal. D falsch: Anaphylaxie macht Urtikaria, Bronchospasmus, Schock, aber kein beidseitiges Permeabilitätsödem nach diesem Muster. Merkhilfe: TRALI = Lunge undicht, TACO = zu viel Volumen.' }
  ],
  fall: {
    titel: 'Zunehmende Atemnot am 2. Tag einer schweren Pankreatitis – von der Normalstation bis zur Bauchlage auf der Intensivstation',
    grund: 'Frau K., 58 Jahre, liegt seit 2 Tagen mit einer akuten biliären Pankreatitis auf der gastroenterologischen Station; die Nachtpflege ruft Sie um 4 Uhr, weil sie trotz 8 l/min Sauerstoff eine Sättigung von 87 % hat und 34-mal pro Minute atmet.',
    anamnese: 'Die Patientin kann nur in kurzen Sätzen sprechen. Auf die Fragen „Seit wann ist die Luftnot schlimmer?“, „Haben Sie erbrochen oder sich verschluckt?“ und „Haben Sie Schmerzen in der Brust?“ antwortet sie: seit dem Abend zunehmende Luftnot, kein Erbrechen, kein Brustschmerz, weiter gürtelförmige Oberbauchschmerzen. Akte: Aufnahme mit Lipase 4.800 U/l, sonographisch Gallensteine; bisher 6 Liter Infusion in 36 Stunden, keine Transfusion. Vorerkrankungen: Adipositas (165 cm, 98 kg), arterielle Hypertonie. Keine Herzerkrankung bekannt. Medikation: Amlodipin 5 mg. Keine Allergien. Nichtraucherin, kaum Alkohol. Auf die Frage „Falls sich Ihre Atmung weiter verschlechtert, dürfen wir dann ein Beatmungsgerät einsetzen?“ stimmt sie zu; keine Patientenverfügung, ihr Ehemann soll informiert werden.',
    befunde: 'Wach, unruhig, Sprechdyspnoe, Einsatz der Atemhilfsmuskulatur, Lippen leicht zyanotisch. AF 34/min, SpO₂ 87 % unter 8 l/min über Maske, HF 118/min, RR 102/64 mmHg, Temperatur 38,4 °C. Lunge: beidseits feinblasige Rasselgeräusche, basal abgeschwächtes Atemgeräusch. Herz rhythmisch, keine Geräusche, Halsvenen nicht gestaut, keine Beinödeme. Abdomen gebläht, druckschmerzhaft im Oberbauch, spärliche Darmgeräusche. Urin in den letzten 6 Stunden 150 ml.',
    diagnostik: 'BGA unter 15 l/min über Reservoirmaske (FiO₂ etwa 0,8): pH 7,47, paO₂ 54 mmHg, paCO₂ 31 mmHg, Laktat 2,6 mmol/l → Horovitz etwa 68 mmHg (Näherung ohne PEEP). Röntgen-Thorax im Bett: beidseits fleckige, teils konfluierende Verschattungen, kleine Ergüsse beidseits, Herz normal groß. Echokardiographie (Konsil): normale linksventrikuläre Funktion, keine Klappenerkrankung, rechter Ventrikel normal. Labor: Leukozyten 18.400/µl, CRP 280 mg/l, Kreatinin 1,6 mg/dl, Calcium 1,9 mmol/l, NT-proBNP 310 pg/ml. Nach Intubation auf der ITS unter PEEP 12 cmH₂O und FiO₂ 0,8: paO₂ 88 mmHg → Horovitz 110 mmHg; 6 Stunden später unter PEEP 14 und FiO₂ 0,7: paO₂ 84 mmHg → Horovitz 120 mmHg.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 58 Jahre, vorstellen, die seit zwei Tagen wegen einer akuten biliären Pankreatitis bei uns liegt und seit dem Abend eine zunehmende Ruhedyspnoe entwickelt hat. Erbrechen, Aspiration, Brustschmerz und eine Transfusion verneint sie; eine Herzerkrankung ist nicht bekannt, sie hat in 36 Stunden etwa sechs Liter Infusion erhalten. Bei der Untersuchung war sie tachypnoisch mit 34 pro Minute, tachykard mit 118 pro Minute, der Blutdruck lag bei 102/64 mmHg, die Sättigung bei 87 Prozent unter acht Litern Sauerstoff; auskultatorisch fanden sich beidseitige Rasselgeräusche ohne Zeichen einer kardialen Stauung. In der BGA zeigte sich eine schwere hypoxämische Insuffizienz mit einem paO₂ von 54 mmHg unter hoher Sauerstoffgabe bei erniedrigtem paCO₂. Das Röntgenbild zeigt beidseitige Verschattungen bei normal großem Herz, die Echokardiographie eine normale Pumpfunktion. Nach der Intubation liegt der Horovitz-Quotient unter einem PEEP von 12 bei 110 mmHg. Zusammenfassend handelt es sich um ein moderates ARDS mit indirekter Ursache bei schwerer akuter Pankreatitis. Ich würde lungenprotektiv mit 6 ml pro kg Standardkörpergewicht beatmen, den PEEP nach Tabelle anpassen und bei einem Horovitz-Quotienten unter 150 mmHg die Bauchlage beginnen.',
      diagnose: 'Moderates ARDS (Horovitz 110–120 mmHg unter PEEP 12–14 cmH₂O) bei schwerer akuter biliärer Pankreatitis (indirekte Ursache), mit beginnender Sepsis bzw. SIRS und akuter Nierenschädigung.',
      ddx: 'Kardiales Lungenödem bzw. Volumenüberladung nach großzügiger Infusion (dagegen: normale LV-Funktion, NT-proBNP kaum erhöht, keine Halsvenenstauung – trotzdem Bilanz beachten); Aspirationspneumonie (kein Erbrechen, aber bei Ileus möglich – Trachealsekret); nosokomiale Pneumonie (Fieber, CRP; Kulturen); Lungenembolie (immobil, Tachykardie – Echo ohne Rechtsherzbelastung, ggf. CT-Angiographie); beidseitige Pleuraergüsse allein (erklären die Verschattungen nicht ganz).',
      vorgehen: '4:00 Uhr (Assistenzarzt der Normalstation): ABCDE, Sauerstoff auf Reservoirmaske 15 l/min, Oberkörper hoch, arterielle BGA, Monitor. 4:10 Uhr: Oberarzt nach SBAR informiert und Intensivkonsil angefordert („Verdacht auf ARDS bei schwerer Pankreatitis, Horovitz deutlich unter 100, Verlegung erbeten“). 4:30 Uhr: Übernahme auf die ITS mit Begleitung durch den Arzt; Übergabe mit Diagnose, Infusionsmenge, Bilanz, Medikamenten, Patientenwillen. Auf der ITS: arterieller Katheter, HFNC 60 l/min mit FiO₂ 0,8; Röntgen und Echo am Bett. 5:30 Uhr: trotz HFNC AF 36/min, SpO₂ 86 %, Erschöpfung → Entscheidung des Oberarztes zur Intubation; vorher kurze Aufklärung der wachen Patientin, Präoxygenierung, Noradrenalin vorbereitet, Intubation durch den Oberarzt. Danach Beatmungseinstellung: Standardkörpergewicht 57 kg → Tidalvolumen 340 ml, PEEP 12, FiO₂ 0,8, AF 26/min; Plateaudruck 27, Driving Pressure 15 cmH₂O. Zentraler Venenkatheter, Blasenkatheter, Magensonde. Ehemann telefonisch informiert. Visite 8 Uhr: Horovitz 110–120 trotz PEEP 14 → Bauchlage beschlossen; Angehörige vorab informiert; Bauchlage um 11 Uhr im Team mit 5 Personen, Oberarzt am Kopf; nach 1 Stunde paO₂ 112 mmHg bei FiO₂ 0,6 (Horovitz 187). Dokumentation im PDMS: Beatmungsparameter, BGA, Lagerungszeiten, Hautkontrollen. Nach 17 Stunden Bauchlage auf den Rücken gedreht: Horovitz 160, aber noch PEEP 12 bei FiO₂ 0,6 → Bauchlage am Folgetag wiederholt. Tag 4: Horovitz stabil über 150 in Rückenlage → keine weitere Bauchlage. Tag 7: Spontanatmungsversuch erfolgreich, Extubation auf HFNC. Tag 10: Verlegung auf die Normalstation; Arztbrief mit Schweregrad, 6 Beatmungstagen, 2 Bauchlagen, Nachsorge.',
      therapie: 'Kausal: Behandlung der Pankreatitis (Analgesie, angepasste Flüssigkeit, frühe enterale Ernährung über Sonde, ERCP bei Cholangitis oder Gallengangsverschluss; Antibiotika nur bei nachgewiesener Infektion, z. B. infizierten Nekrosen). Lungenprotektive Beatmung: 6 ml/kg Standardkörpergewicht (≈ 340 ml), Plateaudruck ≤ 30, Driving Pressure ≤ 15 cmH₂O, PEEP nach FiO₂/PEEP-Tabelle, Ziel SpO₂ 92–96 %, pH ≥ 7,20. Bauchlage bei Horovitz < 150 für mindestens 16 Stunden täglich, bis stabil. Kreislauf: Noradrenalin bei MAP < 65 mmHg; nach Stabilisierung restriktive Bilanz, ggf. Furosemid. Analgosedierung mit Sufentanil und Propofol (≤ 4 mg/kg/h), Ziel RASS 0 bis −1, sobald die Oxygenierung es erlaubt. Prophylaxen: Oberkörperhochlagerung, Mundpflege, Enoxaparin 40 mg s.c. 1×/Tag (Kreatinin beachten), Pantoprazol 40 mg i.v. bei Stressulkusrisiko, Frühmobilisation. Keine Routine-Glukokortikoide. ECMO-Zentrum kontaktieren, falls Horovitz trotz Bauchlage dauerhaft unter 80 mmHg fällt. Nachsorge: Lungenfunktion mit Diffusionskapazität nach 3–6 Monaten, Reha, Screening auf psychische Folgen.'
    }
  }
});
