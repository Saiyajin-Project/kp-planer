STUDY_CONTENT.add({
  units: ['ekg'],
  title: 'EKG',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC 2023)',
    'Fünfte universelle Definition des Myokardinfarkts (ESC/ACC/AHA/WHF 2026)',
    'ESC-Leitlinie Vorhofflimmern (ESC 2024)',
    'ESC-Leitlinie Kardiale Schrittmacher- und Resynchronisationstherapie (ESC 2021)',
    'ESC-Leitlinie Ventrikuläre Arrhythmien und Prävention des plötzlichen Herztods (ESC 2022)',
    'ERC-Leitlinien Reanimation – Erweiterte lebensrettende Maßnahmen und besondere Umstände (ERC 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 565–568', '444 S. 115–117', 'EKG-Zusammenfassung S. 1–3', 'EKG-Kurs S. 16–18, 131–142 (Ableitung, Befundung, Technik, Artefakte); Lagetyp, Schrittmacher-EKG', '50 EKG-Fälle (u. a. S. 123: Ruhe-EKG bei KHK)', 'Lehrbuch KP Medizin S. 21, 144–146, 151, 170 (ACS, Belastungs-EKG, Vorhofflimmern, Lungenembolie)', 'Innere Medizin in Frage und Antwort S. 131 (Befundbeschreibung)'],
  lecture: [
    { h: '1. Einführung', html: `<p>Notaufnahme, 22 Uhr. Die Pflege legt Ihnen ein EKG hin: „Herr M., Brustdruck. Bitte sofort anschauen und unterschreiben.“ Wo fangen Sie an?</p>
<ul><li>Das <b>EKG</b> (Elektrokardiogramm) misst von der Haut aus den Strom des Herzens.</li>
<li>Es zeigt Rhythmus, Leitung, Durchblutungsnot und Elektrolytstörungen. Es zeigt nicht, wie kräftig das Herz pumpt; das zeigt der Ultraschall.</li>
<li><b>Warum wichtig?</b> Es dauert fünf Minuten, tut nicht weh und entscheidet oft über Leben und Tod.</li></ul>
<p class="kt"><b>Merke:</b> Bei Brustschmerz muss ein Arzt das 12-Kanal-EKG innerhalb von 10 Minuten gesehen haben.</p>` },
    { h: '2. Grundlagen', html: `<p>Der Strom läuft immer denselben Weg: Sinusknoten → Vorhöfe → AV-Knoten → His-Bündel → Schenkel → Kammermuskel. Jeder Teil hat seine Welle:</p>
<table><tr><th>Abschnitt</th><th>Bedeutung</th><th>Normal</th></tr>
<tr><td><b>P</b></td><td>Vorhöfe werden erregt</td><td>bis 0,10 s, bis 0,25 mV</td></tr>
<tr><td><b>PQ</b></td><td>Weg bis zur Kammer; der AV-Knoten bremst</td><td>0,12–0,20 s</td></tr>
<tr><td><b>QRS</b></td><td>Kammern werden erregt</td><td>bis 0,10 s</td></tr>
<tr><td><b>ST</b></td><td>Kammern sind ganz erregt</td><td>auf der Nulllinie</td></tr>
<tr><td><b>T</b></td><td>Kammern erholen sich</td><td>meist gleiche Richtung wie QRS</td></tr>
<tr><td><b>QTc</b></td><td>Erregung und Erholung der Kammer</td><td>Männer bis 0,45 s, Frauen bis 0,46 s</td></tr></table>
<p><b>Papier:</b> In Deutschland läuft es meist mit 50 mm/s, dann ist 1 mm 0,02 s. Bei 25 mm/s ist 1 mm 0,04 s. Die Höhe ist gleich: 10 mm sind 1 mV.</p>
<p><b>Zwölf Ableitungen</b> sind zwölf Kameras. Jede Gruppe sieht eine Wand:</p>
<table><tr><th>Ableitungen</th><th>Wand</th><th>Gefäß, meist</th></tr>
<tr><td>V1–V4</td><td>Vorderwand, Septum</td><td>RIVA</td></tr>
<tr><td>I, aVL, V5, V6</td><td>Seitenwand</td><td>RCX</td></tr>
<tr><td>II, III, aVF</td><td>Unterwand (inferior)</td><td>RCA</td></tr>
<tr><td>V7–V9</td><td>Rückwand (posterior)</td><td>RCX oder RCA</td></tr>
<tr><td>V3R, V4R</td><td>Rechte Kammer</td><td>RCA</td></tr></table>
<p class="kt"><b>Merke:</b> Erst Papiergeschwindigkeit und Eichzacke ablesen. Sonst sind Frequenz und Zeiten um den Faktor 2 falsch.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Mit fünf Regeln verstehen Sie fast jedes EKG, ohne Bilder auswendig zu lernen:</p>
<ol><li><b>Richtung:</b> Läuft der Strom auf die Elektrode zu, geht der Ausschlag nach oben. Läuft er weg, nach unten.</li>
<li><b>Breite:</b> Über die Schenkel geht es schnell, der QRS ist schmal. Von Muskelzelle zu Muskelzelle geht es langsam, der QRS wird breit.</li>
<li><b>Höhe:</b> Viel Muskel macht große Ausschläge. Flüssigkeit, Luft oder Fett dämpft sie.</li>
<li><b>Durchblutungsnot:</b> Zellen ohne Sauerstoff werden elektrisch anders. Die ganze Wand betroffen: ST-Hebung. Nur die Innenschicht: ST-Senkung.</li>
<li><b>Narbe:</b> Totes Gewebe macht keinen Strom. Die Elektrode schaut wie durch ein Fenster: tiefes Q.</li></ol>
<p><b>Kalium:</b> Zu viel macht das T spitz und später den QRS breit. Zu wenig macht das T flach, eine U-Welle erscheint.</p>
<p class="kt"><b>Merke:</b> Schmaler QRS heißt: Der Reiz kommt von oben über den normalen Weg. Breiter QRS heißt: Schenkelblock, Ursprung in der Kammer, Schrittmacher oder Hyperkaliämie.</p>` },
    { h: '4. Klinik', html: `<p>Wann ordnen Sie ein EKG an, und was suchen Sie darin?</p>
<table><tr><th>Beschwerde oder Anlass</th><th>Gezielt suchen</th></tr>
<tr><td>Brustschmerz, Oberbauchschmerz, plötzliche Atemnot</td><td>ST-Strecke, T, neues Vorhofflimmern</td></tr>
<tr><td>Ohnmacht</td><td>AV-Block, Pausen, QTc, Delta-Welle, Brugada-Muster</td></tr>
<tr><td>Herzrasen</td><td>QRS schmal oder breit, regelmäßig oder nicht</td></tr>
<tr><td>Nierenschwäche, Muskelschwäche</td><td>Kaliumzeichen</td></tr>
<tr><td>Schlaganfall</td><td>Vorhofflimmern als Quelle</td></tr>
<tr><td>Neues Mittel, z. B. Amiodaron, Haloperidol</td><td>QTc vorher und nachher</td></tr>
<tr><td>Vor größerer Operation</td><td>Ausgangsbefund, alter Infarkt</td></tr></table>
<p>Ältere, Frauen und Diabetiker haben beim Infarkt oft keinen typischen Schmerz. Schreiben Sie hier großzügig ein EKG.</p>
<p class="kt"><b>Merke:</b> Ein normales EKG schließt weder Infarkt noch koronare Herzkrankheit aus. Bei anhaltendem Schmerz nach 15–30 Minuten wiederholen und Troponin messen.</p>` },
    { h: '5. Anamnese', html: `<p>Ohne Patient ist ein EKG nur Papier. Fragen Sie, während die Pflege klebt:</p>
<table><tr><th>Frage</th><th>Warum?</th></tr>
<tr><td>„Haben Sie jetzt gerade Schmerzen oder Atemnot?“</td><td>EKG mit Beschwerden ist viel aussagekräftiger; auf dem Blatt notieren</td></tr>
<tr><td>„Seit wann genau?“</td><td>Zeitfenster für den Herzkatheter</td></tr>
<tr><td>„Gibt es ein früheres EKG?“</td><td>Neu oder alt entscheidet</td></tr>
<tr><td>„Tragen Sie einen Schrittmacher oder Defibrillator?“</td><td>Erklärt breiten QRS mit Spikes</td></tr>
<tr><td>„Welche Medikamente, auch Antibiotika und Psychopharmaka?“</td><td>QT-Zeit, langsamer Puls, Kalium</td></tr>
<tr><td>„Ist jemand in der Familie jung plötzlich gestorben?“</td><td>Long-QT, Brugada, Kardiomyopathie</td></tr></table>
<p class="kt"><b>Merke:</b> Das wichtigste Hilfsmittel ist das alte EKG. Ein neuer Linksschenkelblock mit Brustschmerz ist ein Notfall, ein seit Jahren bekannter oft nicht.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Meist schreibt die Pflege das EKG. Nachts oder in der Prüfung müssen Sie es selbst können.</p>
<ol><li><b>Vorbereiten:</b> erklären, Sichtschutz, flach und entspannt lagern, Haut trocken, starke Haare kürzen.</li>
<li><b>Arme und Beine, „Ampel“:</b> rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz.</li>
<li><b>V1 und V2:</b> 4. Zwischenrippenraum, rechts und links neben dem Brustbein (Sternum).</li>
<li><b>V4:</b> 5. Zwischenrippenraum, Mitte des Schlüsselbeins (Clavicula). <b>V3</b> liegt zwischen V2 und V4.</li>
<li><b>V5 und V6:</b> auf Höhe von V4, vordere und mittlere Achsellinie.</li>
<li><b>Schreiben:</b> nicht sprechen, nicht bewegen. Name, Datum, Uhrzeit und Beschwerden müssen auf dem Blatt stehen.</li></ol>
<p><b>So finden Sie den 4. Zwischenrippenraum:</b> Knick am Brustbein tasten, seitlich davon liegt die 2. Rippe, darunter der 2. Raum. Zwei Räume tiefer liegt der vierte.</p>
<p><b>Patientengerecht:</b> „Wir zeichnen den Strom Ihres Herzens auf. Es fließt kein Strom in Sie hinein. Bitte liegen Sie kurz ganz ruhig.“</p>
<p class="kt"><b>Merke:</b> Ist I plötzlich negativ und aVR positiv, denken Sie zuerst an vertauschte Armkabel. Neu kleben, neu schreiben.</p>` },
    { h: '7. Diagnostik', html: `<p>Befunden Sie jedes EKG in derselben Reihenfolge. Wer nach der ersten Auffälligkeit aufhört, übersieht die zweite.</p>
<ol><li><b>Rahmen:</b> Name, Uhrzeit, Beschwerden, 25 oder 50 mm/s, Eichung.</li>
<li><b>Rhythmus:</b> Vor jedem QRS ein P, nach jedem P ein QRS, P in II positiv: Sinusrhythmus. Kein P und unregelmäßig: Vorhofflimmern.</li>
<li><b>Frequenz:</b> 50 mm/s: 300 durch RR-Abstand in cm. 25 mm/s: 150 durch RR-Abstand in cm. Unregelmäßig: QRS in 10 Sekunden mal 6.</li>
<li><b>Lagetyp</b> aus I, II, III (Tabelle).</li>
<li><b>Zeiten:</b> PQ, QRS, QTc. Schnelltest: Das T endet normal vor der Mitte zwischen zwei R-Zacken.</li>
<li><b>Q und R:</b> krankhaftes Q ab 0,04 s oder ab ¼ der R-Höhe, in zwei Nachbarableitungen. R wächst von V1 bis V5.</li>
<li><b>ST und T:</b> am J-Punkt messen, jede Wand einzeln, Gegenseite ansehen.</li>
<li><b>Fazit:</b> ein Satz, Vergleich mit dem alten EKG, Konsequenz.</li></ol>
<table><tr><th>Lagetyp</th><th>I</th><th>II</th><th>III</th><th>Bedeutung</th></tr>
<tr><td>Überdrehter Linkstyp</td><td>+</td><td>−</td><td>−</td><td>meist linksanteriorer Hemiblock</td></tr>
<tr><td>Linkstyp</td><td>+</td><td>+</td><td>−</td><td>normal im Alter, Hypertonie</td></tr>
<tr><td>Indifferenztyp, Steiltyp</td><td>+</td><td>+</td><td>+</td><td>normal; Steiltyp: III größer als I</td></tr>
<tr><td>Rechtstyp</td><td>−</td><td>+</td><td>+</td><td>bei Erwachsenen: rechtes Herz belastet?</td></tr>
<tr><td>Überdrehter Rechtstyp</td><td>−</td><td>−</td><td>+</td><td>immer krankhaft</td></tr></table>
<p><b>ST-Hebung ist bedeutsam</b> in zwei Nachbarableitungen ab 1 mm. In V2 und V3 gelten höhere Grenzen: Männer unter 40 Jahren 2,5 mm, ab 40 Jahren 2 mm, Frauen 1,5 mm.</p>
<p class="kt"><b>Merke:</b> Rhythmus – Frequenz – Lagetyp – Zeiten – Q und R – ST und T – Fazit. Immer diese Reihenfolge, auch wenn die Diagnose ins Auge springt.</p>
<p class="kt"><b>Merke:</b> Der Computerbefund ist nur ein Vorschlag. Verantwortlich ist der Arzt, der unterschreibt.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Paar</th><th>Erstes</th><th>Zweites</th></tr>
<tr><td><b>Infarkt / Perikarditis</b></td><td>ST-Hebung in einem Gefäßgebiet, Gegenseite gesenkt</td><td>Hebung fast überall, keine Gegensenkung, PQ gesenkt</td></tr>
<tr><td><b>Wenckebach / Mobitz II</b></td><td>PQ wird länger, dann Ausfall: meist harmlos</td><td>PQ bleibt gleich, plötzlicher Ausfall: Schrittmacher</td></tr>
<tr><td><b>Rechts- / Linksschenkelblock</b></td><td>V1 mit zweiter R-Zacke nach oben</td><td>V1 tief negativ, V6 breit und gekerbt</td></tr>
<tr><td><b>Hohes T: Kalium / Infarkt</b></td><td>Schmal, spitz, in vielen Ableitungen</td><td>Breit, plump, in einem Gebiet, mit Schmerz</td></tr>
<tr><td><b>Vorhofflimmern / Vorhofflattern</b></td><td>Völlig unregelmäßig, keine P</td><td>Sägezahn in II, III, aVF; oft genau 150/min</td></tr>
<tr><td><b>Kammerflimmern / Artefakt</b></td><td>Bewusstlos, kein Puls</td><td>Patient spricht; QRS laufen im Zittern weiter</td></tr></table>
<p>Bei einem <b>Linksschenkelblock</b> stehen ST und T normal gegen den QRS. Zeigt die ST-Hebung ab 1 mm in dieselbe Richtung wie der QRS, spricht das für einen Infarkt (Sgarbossa-Kriterien).</p>
<p class="kt"><b>Merke:</b> Infarkt hält sich an ein Gefäßgebiet und hat ein Spiegelbild. Perikarditis hält sich an kein Gebiet.</p>` },
    { h: '9. Therapie', html: `<p>Ein Befund ist erst fertig, wenn Sie sagen, was folgt:</p>
<table><tr><th>EKG</th><th>Sofort tun</th><th>Achtung</th></tr>
<tr><td><b>ST-Hebung mit Schmerz</b></td><td>Herzkatheterlabor alarmieren, ASS 150–300 mg, Heparin</td><td>Nicht auf Troponin warten; inferior: V4R schreiben, vorher kein Nitrat</td></tr>
<tr><td><b>ST-Senkung V1–V3</b></td><td>V7–V9 schreiben</td><td>Kann ein Rückwandinfarkt sein</td></tr>
<tr><td><b>Spitzes T, breiter QRS, Nierenschwäche</b></td><td>Calciumgluconat 10 % 30 ml i.v. über 10 min, dann Insulin mit Glukose</td><td>Nicht auf das Labor warten</td></tr>
<tr><td><b>QTc über 500 ms</b></td><td>Auslöser absetzen, Monitor, Kalium und Magnesium anheben</td><td>Kein Amiodaron, kein Haloperidol</td></tr>
<tr><td><b>AV-Block III. Grades, Mobitz II</b></td><td>Monitor, Schrittmacher organisieren</td><td>Atropin hilft bei breitem QRS nicht</td></tr>
<tr><td><b>Breite, schnelle Komplexe</b></td><td>Wie Kammertachykardie; instabil: Kardioversion</td><td>Kein Verapamil</td></tr>
<tr><td><b>Neues Vorhofflimmern</b></td><td>Stabilität, Frequenz, Embolieschutz klären</td><td>Auslöser suchen: TSH, Kalium</td></tr></table>
<p class="kt"><b>Merke:</b> Drei EKG-Befunde dulden kein Warten auf das Labor: ST-Hebung mit Schmerz, Kaliumzeichen mit breitem QRS, breite Tachykardie.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anordnen:</b> „Bitte 12-Kanal-EKG bei Herrn M., jetzt, wegen Brustschmerz. Legen Sie es mir direkt vor.“</li>
<li><b>Ansehen und abzeichnen:</b> Uhrzeit, Kurzbefund, Unterschrift. Damit ist belegt, wann ein Arzt es gesehen hat.</li>
<li><b>Vergleichen:</b> altes EKG aus dem Archiv, Arztbrief oder vom Hausarzt anfordern.</li>
<li><b>Monitor oder EKG?</b> Der Monitor zeigt nur den Rhythmus. Für ST-Strecke und QTc brauchen Sie das 12-Kanal-EKG.</li>
<li><b>Weiter:</b> Langzeit-EKG bei seltenem Herzrasen; Echokardiographie bei neuem Block, Q-Zacken oder Hypertrophie.</li></ol>
<p><b>Befundtext:</b> „Sinusrhythmus, 72/min, Linkstyp. PQ 160 ms, QRS 90 ms, QTc 420 ms. Regelrechte R-Progression. Keine signifikanten ST-Veränderungen, keine Erregungsrückbildungsstörungen. Zum Vor-EKG von 2024 unverändert.“</p>
<p><b>Oberarzt oder Kardiologie sofort anrufen</b> bei ST-Hebung, neuem Schenkelblock mit Schmerz, höhergradigem AV-Block, breiter Tachykardie, QTc über 500 ms. Auch bei Unsicherheit: „Können Sie bitte mit mir auf ein EKG schauen?“</p>
<p class="kt"><b>Merke:</b> Ein EKG ohne Uhrzeit, Beschwerden und Unterschrift ist im Streitfall fast wertlos.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Der Monitor alarmiert: „Kammerflimmern“. Sie laufen ins Zimmer, der Patient putzt sich die Zähne. Was war das? Ein Bewegungsartefakt. Darum immer zuerst den Patienten ansehen.</p>
<table><tr><th>Bild am Monitor, Patient bewusstlos ohne Puls</th><th>Handeln</th></tr>
<tr><td>Kammerflimmern: chaotische Wellen</td><td>Reanimation, Defibrillation</td></tr>
<tr><td>Breite, schnelle, gleichförmige Komplexe</td><td>Reanimation, Defibrillation</td></tr>
<tr><td>Nulllinie (Asystolie)</td><td>Kabel prüfen, drücken, Adrenalin; kein Schock</td></tr>
<tr><td>Geordnete Komplexe ohne Puls (PEA)</td><td>Drücken, Adrenalin, Ursache suchen; kein Schock</td></tr></table>
<p><b>Torsade de pointes:</b> Die Ausschläge schrauben sich um die Nulllinie. Magnesium 2 g i.v. über 10 Minuten, Kalium auf 4,5–5,0 mmol/l. Ohne Puls: defibrillieren.</p>
<p><b>Fallen:</b> Zittern und lose Elektroden täuschen Flimmern vor. Vertauschte Kabel täuschen einen Infarkt vor. Nach Herzstillstand kann das EKG einige Minuten falsche ST-Hebungen zeigen.</p>
<p class="kt"><b>Merke:</b> Behandelt wird der Patient, nicht der Monitor. Erst Ansprache und Puls, dann die Kurve.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Oft liegt ein EKG auf dem Tisch. Sprechen Sie laut mit, auch wenn Sie die Diagnose noch nicht kennen:</p>
<p>„Ich sehe ein 12-Kanal-EKG mit 50 Millimetern pro Sekunde. Es besteht ein Sinusrhythmus, Frequenz etwa 60. Auffällig sind ST-Hebungen in II, III und aVF mit Senkung in I und aVL. Das passt zu einem inferioren Infarkt.“</p>
<ul><li>„Wohin kleben Sie V4?“ – 5. Zwischenrippenraum, Mitte des Schlüsselbeins (Clavicula) links.</li>
<li>„Kein ST-Zeichen, aber Schmerz?“ – Wiederholen, V7–V9, Troponin, Kardiologie.</li>
<li>„Typisch für Lungenembolie?“ – Am häufigsten Sinustachykardie; SI-QIII ist seltener und kein Beweis.</li>
<li>„Muldenförmige ST-Senkung?“ – Digitaliswirkung, noch keine Vergiftung.</li></ul>
<p><b>Häufige Fehler:</b> sofort die Diagnose raten, Papiergeschwindigkeit übersehen, QTc nicht messen, das alte EKG nicht verlangen.</p>
<p class="kt"><b>Merke:</b> Prüfer bewerten den Weg. Wer systematisch beschreibt, besteht auch mit einem schwierigen EKG.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>AV</dt><dd>atrioventrikulär</dd><dt>aVR, aVL, aVF</dt><dd>verstärkte Ableitungen zu rechtem Arm, linkem Arm, Fuß</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>i.v.</dt><dd>intravenös, in die Vene</dd><dt>PEA</dt><dd>pulslose elektrische Aktivität</dd><dt>PQ, QRS, ST, QT</dt><dd>Abschnitte der EKG-Kurve</dd><dt>QTc</dt><dd>frequenzkorrigierte QT-Zeit</dd><dt>RCA</dt><dd>rechte Herzkranzarterie</dd><dt>RCX</dt><dd>Ramus circumflexus, Seitenast der linken Kranzarterie</dd><dt>RIVA</dt><dd>vorderer absteigender Ast der linken Kranzarterie</dd><dt>RR</dt><dd>Abstand zweier R-Zacken (sonst: Blutdruck)</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
  ],
  summary: [
    { h: 'Technik & Befundschema', points: ['12 Ableitungen: Extremitäten I, II, III, aVR, aVL, aVF + Brustwand V1–V6; bei Hinterwand-V. a. V7–V9, bei Rechtsherzinfarkt V3R/V4R', 'Elektroden: V1 4. ICR rechts parasternal, V2 4. ICR links parasternal, V4 5. ICR MCL, V3 dazwischen, V5 vordere, V6 mittlere Axillarlinie auf Höhe V4', 'Papiervorschub in Deutschland meist 50 mm/s (1 mm = 0,02 s), Rhythmusstreifen 25 mm/s (1 mm = 0,04 s); 10 mm = 1 mV', 'Reihenfolge: Rhythmus → Frequenz → Lagetyp → Zeiten (P, PQ, QRS, QT) → Morphologie (P, Q, R-Progression, ST, T, U)', 'Normalbefund: „Sinusrhythmus, Frequenz X/min, Linkstyp, PQ und QRS normal, keine ST-Veränderungen, keine Erregungsrückbildungsstörungen“', 'Unerwarteter Befund (plötzlich überdrehter Rechtstyp, I und aVL negativ, aVR positiv, „seltsame“ R-Progression) → zuerst an vertauschte Elektroden denken und das EKG korrekt wiederholen; seltene Erklärung bei I negativ: Situs inversus'] },
    { h: 'Normwerte & Frequenz', points: ['Sinusrhythmus: jede P-Welle (positiv in I, II, negativ in aVR) gefolgt von QRS, konstante PP-Abstände; Frequenz 60–100/min', 'P ≤ 0,10 s, ≤ 0,25 mV | PQ 0,12–0,20 s | QRS < 0,10 s (0,10–0,12 inkomplett, ≥ 0,12 kompletter Block)', 'QTc (Bazett: QT/√RR): Männer ≤ 0,44–0,45 s, Frauen ≤ 0,46 s; > 0,50 s hohes Torsade-Risiko', 'Frequenz: 50 mm/s → 300 / RR-Abstand in cm; 25 mm/s → 150 / RR in cm (bzw. 300 / Anzahl großer 5-mm-Kästchen)', 'Unregelmäßiger Rhythmus: QRS-Komplexe in 10 s zählen × 6 (oder in 6 s × 10)', 'Brustwand: R wird von V1 nach V6 größer, S kleiner; R/S-Umschlag normal in V2/V3–V4; verzögerte R-Progression bzw. Umschlag erst V5/V6 bei Vorderwandinfarkt, LSB, Rechtsherzbelastung (z. B. Lungenembolie); kleines physiologisches Q (< 0,03 s) in I, aVL, V5/V6'] },
    { h: 'Lagetyp', points: ['Bestimmung aus I, II, III (bzw. I und aVF); Normalbereich −30° bis +90° (Links-, Indifferenz-, Steiltyp)', 'Linkstyp: I+, II+, III− (Erwachsene, Adipositas, LV-Belastung); überdrehter Linkstyp: I+, II−, III− (linksanteriorer Hemiblock, Hinterwandinfarkt)', 'Indifferenztyp: I, II, III positiv, II am größten; Steiltyp: II, III positiv, I klein (Jüngere, Schlanke)', 'Rechtstyp: I−, III+ (Kinder/Jugendliche, Rechtsherzbelastung, LAE); überdrehter Rechtstyp: I−, II−, III+ – immer pathologisch', 'SI-QIII-Typ: Hinweis auf akute Rechtsherzbelastung (Lungenembolie)', 'Alle Extremitätenableitungen negativ („Nordwest-Achse“, −90° bis 180°): physiologisch nicht möglich → an ventrikulären Ursprung (Kammertachykardie) oder Elektrodenfehler denken'] },
    { h: 'Rhythmusstörungen & Blöcke', points: ['Vorhofflimmern: absolute Arrhythmie, keine P-Wellen, Flimmerwellen; Vorhofflattern: Sägezahn in II, III, aVF, oft 2 : 1 mit ~150/min', 'AV-Block I: PQ > 0,20 s konstant; II Wenckebach (Mobitz I): PQ wird länger bis zum Ausfall; II Mobitz II: PQ konstant, plötzlicher Ausfall (Schrittmacher-Indikation); III: P und QRS ohne Beziehung, Ersatzrhythmus', 'RSB: QRS ≥ 0,12 s, rSR′ („M“) in V1/V2, breites S in I, V6', 'LSB: QRS ≥ 0,12 s, breites, gekerbtes R in I, aVL, V5/V6, tiefes S in V1, diskordante ST-T; ST-Beurteilung eingeschränkt', 'Linksanteriorer Hemiblock: überdrehter Linkstyp; bifaszikulär: RSB + LAH', 'WPW: kurze PQ < 0,12 s, Delta-Welle, verbreiterter QRS; Kammertachykardie: Breitkomplextachykardie, AV-Dissoziation', 'Schrittmacher-EKG: scharfer Spike vor dem Komplex; bei rechtsventrikulärer Stimulation breiter QRS mit LSB-Bild (Einzelheiten der Rhythmusstörungen siehe Brady- und Tachykardie)'] },
    { h: 'Ischämie & Infarkt', points: ['STEMI (ESC): neue ST-Hebung am J-Punkt in ≥ 2 benachbarten Ableitungen: ≥ 1 mm, in V2–V3 ≥ 2 mm (Männer ≥ 40 J.), ≥ 2,5 mm (Männer < 40 J.), ≥ 1,5 mm (Frauen)', 'STEMI-Äquivalente: neuer/vermuteter LSB oder RSB mit Ischämiesymptomen, posteriorer Infarkt (ST-Senkung V1–V3, ST-Hebung V7–V9 ≥ 0,5 mm), ST-Hebung aVR mit diffusen Senkungen (Hauptstamm/Mehrgefäß)', 'Lokalisation: Vorderwand V1–V4 (RIVA), lateral I, aVL, V5–V6 (RCX/Diagonalast), inferior II, III, aVF (meist RCA), Rechtsherz V3R/V4R', 'Verlauf: Erstickungs-T (hyperakut) → ST-Hebung → R-Verlust, pathologisches Q (≥ 0,04 s bzw. > ¼ R), T-Negativierung → persistierendes Q', 'NSTE-ACS: ST-Senkung, T-Negativierung oder normales EKG – Diagnose über Troponin; EKG innerhalb von 10 min nach Erstkontakt', 'Stabile Angina pectoris: Ruhe-EKG oft völlig normal (Ischämie erst unter Belastung) → normales Ruhe-EKG schließt eine KHK nicht aus; Ischämienachweis mit Stresstest', 'Belastungs-EKG (Fahrradergometrie) – Kontraindikationen: ACS/instabile Angina, akute Herzinsuffizienz, schwere symptomatische Aortenstenose, akute Lungenembolie, Myo-/Perikarditis, Aortendissektion. Abbruch: ST-Hebung ≥ 0,1 mV, ST-Senkung ≥ 0,3 mV, Angina, Dyspnoe, Erschöpfung, RR systolisch > 230 mmHg oder Blutdruckabfall, Rhythmusstörungen. Stellenwert heute geringer (Bildgebung bevorzugt, siehe KHK)'] },
    { h: 'Weitere typische Befunde', points: ['Hyperkaliämie: spitze, zeltförmige T → P-Abflachung, PQ↑ → QRS-Verbreiterung → Sinuswelle → Kammerflimmern/Asystolie', 'Hypokaliämie: T-Abflachung, ST-Senkung, U-Welle, QT(U)-Verlängerung; Hypokalzämie QT↑, Hyperkalzämie QT↓', 'Perikarditis: konkave ST-Hebung in vielen Ableitungen ohne Spiegelbild, PQ-Senkung', 'Lungenembolie: Sinustachykardie (häufigster Befund), SI-QIII, Rechtsschenkelblock, T-Negativierung V1–V3', 'Digitalis: muldenförmige ST-Senkung, QT↓; Brugada: coved ST-Hebung V1–V2', 'Linksherzhypertrophie: Sokolow-Lyon SV1 + RV5/6 > 3,5 mV; Rechtsherzhypertrophie: RV1 + SV5/6 > 1,05 mV; P pulmonale (≥ 0,25 mV in II), P mitrale (≥ 0,11 s, doppelgipflig)', 'Niedervoltage: Perikarderguss, Emphysem, Adipositas, Hypothyreose', 'QT-Verlängerung durch Medikamente: Antiarrhythmika (Amiodaron, Sotalol), Makrolide, Fluorchinolone, Antipsychotika, Antidepressiva'] }
  ],
  updates: [
    { text: 'Notiz aus 444/Quelle: bei unregelmäßigem Rhythmus „QRS in 10 großen Kästchen × 10“ – das stimmt so nicht (10 große Kästchen = 2 s bei 25 mm/s bzw. 1 s bei 50 mm/s). Sicher: QRS-Komplexe in einem 10-s-Streifen zählen × 6.', ref: 'EKG-Grundregel' },
    { text: 'Neuer Rechtsschenkelblock mit Ischämiesymptomen wird wie ein neuer LSB als STEMI-Äquivalent behandelt (sofortige Koronarangiographie).', ref: 'ESC-Leitlinie ACS 2023' },
    { text: 'Das Lehrbuch KP nennt als Abbruchkriterium beim Belastungs-EKG einen systolischen Blutdruck > 200 mmHg. Die kardiologischen Empfehlungen nennen als Abbruchgrenze > 230 mmHg systolisch bzw. > 115 mmHg diastolisch; entscheidend sind außerdem Blutdruckabfall, Angina, relevante ST-Veränderungen und Rhythmusstörungen.', ref: 'DGK-Positionspapier Ergometrie / ESC CCS 2024' },
    { text: 'Geschlechts- und altersabhängige STEMI-Grenzwerte in V2–V3 (Quelle nennt keine Grenzwerte). Die fünfte universelle Infarktdefinition (2026) übernimmt sie unverändert und führt zusätzlich das De-Winter-Zeichen und das Wellens-Syndrom auf.', ref: 'Fünfte universelle Infarktdefinition (ESC/ACC/AHA/WHF 2026)' },
    { text: 'Notiz aus der EKG-Zusammenfassung: muldenförmige ST-Senkung = „Digitalis-Toxizität“. Richtig: Sie zeigt nur die Digitaliswirkung. Für eine Vergiftung sprechen AV-Block, Extrasystolen und Kammertachykardie.', ref: 'EKG-Kurs; Thema Herzglykoside' }
  ],
  fall: {
    titel: 'Ohnmacht beim Fernsehen: die Lösung steht in der QT-Zeit',
    grund: 'Frau L., 74 Jahre, wird nach einer kurzen Ohnmacht im Sitzen vom Rettungsdienst in die Notaufnahme gebracht.',
    anamnese: '„Was haben Sie gemacht, als es passierte?“ – Ferngesehen, im Sessel. „Haben Sie etwas gespürt?“ – Kurz Herzrasen, dann war alles schwarz. Der Ehemann sagt: etwa 20 Sekunden bewusstlos, blass, danach sofort klar. „Hat sie gezuckt oder sich auf die Zunge gebissen?“ – Nein. „Waren Sie in letzter Zeit krank?“ – Seit vier Tagen Bronchitis, seit gestern Durchfall. „Welche Medikamente nehmen Sie?“ – Citalopram 40 mg seit Jahren, Hydrochlorothiazid 25 mg, seit vier Tagen Clarithromycin. „Gab es plötzliche Todesfälle in der Familie?“ – Nein. „Kennen Sie ein früheres EKG?“ – Ja, vor einem Jahr beim Hausarzt.',
    befunde: 'Wach, orientiert. Puls 75/min, regelmäßig. RR 128/74 mmHg im Liegen, 122/70 mmHg im Stehen. SpO₂ 96 %, Temperatur 37,2 °C. Herztöne rein, kein Geräusch über der Aorta. Lunge mit einzelnem Brummen. Keine Lähmung, keine Verletzung, keine Ödeme.',
    diagnostik: 'EKG (50 mm/s): Sinusrhythmus 75/min, Linkstyp, PQ 170 ms, QRS 90 ms, QT 500 ms, flache T-Wellen, keine ST-Hebung. RR-Abstand 0,8 s, Wurzel daraus 0,89. QTc nach Bazett: 500 ÷ 0,89 = etwa 560 ms. Vor-EKG des Hausarztes: QTc 445 ms. Labor: Kalium 2,9 mmol/l, Magnesium 0,58 mmol/l, Calcium normal, Kreatinin 0,9 mg/dl, Troponin zweimal normal, TSH normal. Am Monitor eine selbst endende breite Tachykardie von 9 Schlägen mit wechselnder Achse.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau L., 74 Jahre, vorstellen, die sich nach einer Synkope im Sitzen mit vorausgehendem Herzrasen vorgestellt hat. Sie nimmt Citalopram und Hydrochlorothiazid, seit vier Tagen zusätzlich Clarithromycin, und hat Durchfall. Die Untersuchung ist unauffällig. Im EKG sehe ich einen Sinusrhythmus mit 75 pro Minute, Linkstyp, normaler PQ-Zeit und schmalem QRS. Auffällig ist die QTc mit 560 Millisekunden, vor einem Jahr waren es 445. Kalium und Magnesium sind niedrig. Am Monitor trat eine kurze polymorphe Kammertachykardie auf. Ich gehe von einer erworbenen QT-Verlängerung mit Torsade de pointes als Ursache der Synkope aus. Die auslösenden Mittel sind abgesetzt, Magnesium läuft, die Kardiologie ist informiert.',
      diagnose: 'Synkope durch Torsade de pointes bei erworbener QT-Verlängerung (Citalopram, Clarithromycin, Hypokaliämie, Hypomagnesiämie)',
      ddx: 'Reflexsynkope (meist im Stehen, mit Übelkeit und Schwitzen); orthostatische Synkope (Druck im Stehen stabil); AV-Block (PQ normal, kein Ausfall); Infarkt (kein Schmerz, Troponin normal, keine ST-Veränderung); Epilepsie (kurz, sofort klar, kein Zungenbiss); angeborenes Long-QT-Syndrom (Vor-EKG normal).',
      vorgehen: 'Schritt 1: Die Triage stuft dringlich ein, denn eine Ohnmacht im Sitzen mit Herzrasen spricht für das Herz. 12-Kanal-EKG in 10 Minuten. Schritt 2: EKG systematisch befunden. Der Computer schreibt nur „unspezifische T-Veränderung“; erst die eigene Messung zeigt die lange QTc. Schritt 3: Vor-EKG anfordern: Die Verlängerung ist neu. Schritt 4: Monitor mit Defibrillator, Zugang, Kalium und Magnesium. Schritt 5: Oberarzt sofort informieren, Verlegung auf die Überwachungsstation. Dokumentiert werden QT, Frequenz, QTc, Uhrzeit, der Streifen mit der Tachykardie und die abgesetzten Mittel.',
      therapie: 'Clarithromycin und Hydrochlorothiazid stoppen. Citalopram pausieren und mit der Psychiatrie besprechen: Ab 65 Jahren sind höchstens 20 mg erlaubt, plötzliches Absetzen macht Beschwerden. Magnesium 2 g i.v. über 10 Minuten, danach Infusion. Kaliumchlorid 10 mmol/h verdünnt am Monitor, Ziel 4,5–5,0 mmol/l. Kein Amiodaron, denn es verlängert QT zusätzlich. Gegen Übelkeit kein Ondansetron. Bei Pulslosigkeit sofort defibrillieren. Das Antibiotikum war bei einfacher Bronchitis ohnehin nicht nötig. Tägliches EKG: Nach drei Tagen QTc 450 ms. Entlassung mit Liste der QT-verlängernden Mittel, EKG- und Kaliumkontrolle beim Hausarzt nach einer Woche. Patientengerecht: „Mehrere Medikamente zusammen haben Ihr Herz aus dem Takt gebracht. Zeigen Sie diese Liste bitte bei jedem neuen Rezept.“'
    }
  },
  bilder: [
    {titel: "Ein Herzschlag, Welle für Welle", abschnitt: "2. Grundlagen", text: "P: Die Vorhöfe werden erregt. QRS: Die Kammern werden erregt. T: Sie erholen sich. Die Balken darunter zeigen, von wo bis wo man misst. Ist PQ zu lang, bremst der AV-Knoten zu stark. Ist QRS zu breit, läuft der Strom nicht über die normalen Schenkel.", svg: "<svg viewBox=\"0 0 450 210\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"mut thin\" d=\"M50.0 30 V160\"/><path class=\"mut thin\" d=\"M106.0 30 V160\"/><path class=\"mut thin\" d=\"M162.0 30 V160\"/><path class=\"mut thin\" d=\"M218.0 30 V160\"/><path class=\"mut thin\" d=\"M274.0 30 V160\"/><path class=\"mut thin\" d=\"M330.0 30 V160\"/><path class=\"mut thin\" d=\"M386.0 30 V160\"/><path class=\"mut thin\" d=\"M442.0 30 V160\"/><path class=\"mut thin\" d=\"M50 155 H442\"/><path class=\"mut thin\" d=\"M50 120 H442\"/><path class=\"mut thin\" d=\"M50 85 H442\"/><path class=\"mut thin\" d=\"M50 50 H442\"/><path class=\"ln\" d=\"M50 120 H78 Q106 100 134 120 H168 L176 127 L190 46 L204 138 L215 120 H268 C308 119 313 99 336 100 C358 103 358 120 380 120 H442\" style=\"stroke-width:4\"/><text x=\"106\" y=\"92\" text-anchor=\"middle\" class=\"b tac\">P</text><text x=\"190\" y=\"40\" text-anchor=\"middle\" class=\"b tbad\">QRS</text><text x=\"336\" y=\"92\" text-anchor=\"middle\" class=\"b tok\">T</text><text x=\"240\" y=\"112\" text-anchor=\"middle\" class=\"b twarn\">ST</text><path class=\"ac\" d=\"M78 176 H168 M78 171 v10 M168 171 v10\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M168 176 H215 M168 171 v10 M215 171 v10\" style=\"stroke-width:3\"/><path class=\"ok\" d=\"M168 196 H380 M168 191 v10 M380 191 v10\" style=\"stroke-width:3\"/><text x=\"123\" y=\"194\" text-anchor=\"middle\" class=\"sm b tac\">PQ: 0,12–0,20 s</text><text x=\"218\" y=\"180\" text-anchor=\"start\" class=\"sm b tbad\">QRS: bis 0,10 s</text><text x=\"386\" y=\"200\" text-anchor=\"start\" class=\"sm b tok\">QT-Zeit</text><text x=\"50\" y=\"20\" text-anchor=\"start\" class=\"sm tmut\">1 Kästchen quer = 0,1 Sekunde, 1 Kästchen hoch = 0,5 mV</text></svg>"}
  ],
  notes: {
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Aktivität des Herzens von der Haut aus auf. Es zeigt Rhythmus, Leitung und Durchblutungsstörungen, aber nicht, wie kräftig das Herz pumpt. Dafür braucht man die Echokardiographie.',
    'aVR': 'Verstärkte Ableitung zum rechten Arm (R = rechts). Sie schaut von rechts oben auf das Herz, der Strom läuft normalerweise von ihr weg. Darum sind P und QRS dort normal negativ. Ein positives aVR lässt an vertauschte Elektroden denken.',
    'aVL': 'Verstärkte Ableitung zum linken Arm (L = links). Sie schaut von links oben auf die Seitenwand des linken Ventrikels und gehört deshalb zu I, V5 und V6.',
    'aVF': 'Verstärkte Ableitung zum Fuß (F = Fuß). Sie schaut von unten auf das Herz und zeigt mit II und III die inferiore Wand (Hinterwand).',
    'Hinterwand-V. a. V7–V9': 'V. a. = Verdacht auf. Die normalen Brustwandelektroden sehen die Rückseite des Herzens nicht direkt. Darum klebt man bei Verdacht drei Elektroden weiter nach links hinten bis neben die Wirbelsäule.',
    'V3R': 'Wie V3, aber spiegelbildlich auf der rechten Brustseite (R = rechts). Zeigt den rechten Ventrikel, den das normale EKG kaum abbildet.',
    'V4R': 'Wie V4, aber auf der rechten Brustseite. Eine ST-Hebung hier spricht für einen Infarkt des rechten Ventrikels. Das ist wichtig, weil Nitrate den Blutdruck dann gefährlich senken können.',
    'ICR': 'Interkostalraum = Zwischenrippenraum. Zum Zählen tastet man den Angulus sterni (Knick am Brustbein): Dort setzt die 2. Rippe an, direkt darunter liegt der 2. ICR.',
    'parasternal': 'Direkt neben dem Brustbein (Sternum). V1 liegt rechts, V2 links davon.',
    'MCL': 'Medioklavikularlinie: gedachte senkrechte Linie durch die Mitte des Schlüsselbeins. Sie dient als feste Orientierung, damit jeder die Elektrode V4 an dieselbe Stelle klebt.',
    'Axillarlinie': 'Gedachte senkrechte Linie an der Achsel: Die vordere verläuft durch die vordere Achselfalte, die mittlere durch die Mitte der Achselhöhle.',
    'Papiervorschub': 'Geschwindigkeit, mit der das EKG-Papier läuft. In Deutschland meist 50 mm/s, in vielen anderen Ländern 25 mm/s. Immer zuerst ablesen, sonst berechnet man Frequenz und Zeiten um den Faktor 2 falsch.',
    'PQ': 'PQ-Zeit: vom Beginn der P-Welle bis zum Beginn des QRS. So lange braucht die Erregung vom Vorhof über den AV-Knoten bis zur Kammer. Zu lang = AV-Block, zu kurz = zusätzliche Leitungsbahn (z. B. WPW).',
    'QRS': 'QRS-Komplex: Erregung der Herzkammern. Schmal = normale, schnelle Ausbreitung über das Leitungssystem. Breit = Schenkelblock, Erregung aus der Kammer selbst, Schrittmacher oder z. B. Hyperkaliämie.',
    'QT': 'QT-Zeit: vom Beginn des QRS bis zum Ende der T-Welle, also Erregung und Rückbildung der Kammern. Ist sie zu lang, drohen gefährliche Kammerrhythmusstörungen.',
    'QTc': 'Frequenzkorrigierte QT-Zeit (c = corrected). Bei schnellem Puls wird die QT-Zeit von allein kürzer. Erst nach Umrechnung kann man sie mit einem Normwert vergleichen.',
    'Bazett': 'Name der gebräuchlichsten Formel für die QTc: QT geteilt durch die Wurzel aus dem RR-Abstand (beides in Sekunden). Bei sehr schnellem oder sehr langsamem Puls ist sie ungenau.',
    'Torsade-Risiko': 'Torsade de pointes = schnelle Kammertachykardie, deren Ausschläge sich um die Nulllinie zu drehen scheinen. Sie entsteht bei langer QT-Zeit und kann in Kammerflimmern übergehen. Darum prüft man vor QT-verlängernden Medikamenten das EKG.',
    'R-Progression': 'Normal wird die R-Zacke von V1 bis V5/V6 Schritt für Schritt größer, weil die Elektroden dem kräftigen linken Ventrikel näher kommen. Bleibt R klein, kann dort Muskel fehlen, z. B. nach Vorderwandinfarkt.',
    'R/S-Umschlag': 'Die Stelle in den Brustwandableitungen, ab der die R-Zacke größer ist als die S-Zacke. Normal bei V2/V3 bis V4. Liegt sie erst bei V5/V6, ist das ein Hinweis auf Vorderwandinfarkt, LSB oder Rechtsherzbelastung.',
    'Erregungsrückbildungsstörungen': 'Veränderungen von ST-Strecke und T-Welle, also der Phase, in der sich die Kammern elektrisch erholen. Im deutschen EKG-Befund und Arztbrief steht dieser Begriff fast immer. Ursachen: Ischämie, Elektrolyte, Medikamente, Hypertrophie.',
    'Situs inversus': 'Angeborene spiegelbildliche Lage der Organe, das Herz liegt rechts. Die Ableitung I ist dann negativ wie bei vertauschten Armelektroden. Vertauschung ist aber viel häufiger, darum erst wiederholen.',
    'PP-Abstände': 'Abstand zwischen zwei P-Wellen, also zwischen zwei Vorhoferregungen. Gleich lange Abstände zeigen, dass der Sinusknoten regelmäßig arbeitet.',
    'RR': 'Zwei Bedeutungen: Im EKG ist es der Abstand von einer R-Zacke zur nächsten. In der Kurve und im Arztbrief steht RR für den Blutdruck (nach Riva-Rocci), z. B. „RR 140/80 mmHg“.',
    'Lagetyp': 'Hauptrichtung, in die sich die Erregung in den Kammern ausbreitet (elektrische Herzachse). Man liest sie aus den Extremitätenableitungen ab. Eine neue Änderung gegenüber dem Vor-EKG ist wichtiger als der Typ allein.',
    'Indifferenztyp': 'Normaler Lagetyp bei Erwachsenen: Die Achse zeigt nach links unten, etwa Richtung Ableitung II. Darum ist II am größten.',
    'Steiltyp': 'Die Achse zeigt fast senkrecht nach unten. Normal bei jungen, schlanken Menschen, deren Herz steil im Brustkorb steht.',
    'überdrehter Linkstyp': 'Die Achse zeigt stark nach links oben, darum ist auch II negativ. Fast immer krankhaft, am häufigsten durch einen linksanterioren Hemiblock.',
    'Nordwest-Achse': 'Die Achse zeigt nach rechts oben, auf der Landkarte wäre das Nordwesten. Eine normale Erregung läuft nie so. Bei einer Breitkomplextachykardie spricht das stark für eine Kammertachykardie.',
    'LV': 'Linker Ventrikel (linke Herzkammer). LV-Belastung entsteht z. B. durch langjährigen Bluthochdruck oder eine Aortenklappenstenose.',
    'LAE': 'Lungenarterienembolie: Ein Blutgerinnsel verstopft Lungenarterien. Der rechte Ventrikel muss plötzlich gegen hohen Druck pumpen, das verändert das EKG.',
    'SI-QIII': 'Tiefe S-Zacke in Ableitung I und Q-Zacke in III. Entsteht, wenn der rechte Ventrikel akut überlastet ist und sich die Herzachse dreht. Das Zeichen fehlt oft, ein EKG ohne SI-QIII schließt eine Lungenembolie nicht aus.',
    'absolute Arrhythmie': 'Die Kammern schlagen völlig unregelmäßig, kein RR-Abstand gleicht dem nächsten. Beim Vorhofflimmern erreichen ungeordnete Impulse den AV-Knoten, nur zufällig werden einige weitergeleitet.',
    'Sägezahn': 'Regelmäßige Flatterwellen ohne Pause dazwischen, sie sehen aus wie ein Sägeblatt. Der Vorhof schlägt etwa 300-mal pro Minute. Bei 2 : 1 erreicht nur jede zweite Erregung die Kammer, daher der Puls um 150.',
    'AV-Block': 'Störung der Überleitung vom Vorhof (Atrium) zur Kammer (Ventrikel). Grad I: verzögert, Grad II: teilweise unterbrochen, Grad III: ganz unterbrochen.',
    'Wenckebach': 'AV-Block II. Grades, Typ Mobitz I: Der AV-Knoten „ermüdet“, die PQ-Zeit wird mit jedem Schlag länger, bis ein QRS ausfällt. Meist harmlos, oft bei Sportlern oder unter Betablockern.',
    'Mobitz II': 'Ein QRS fällt plötzlich aus, ohne dass die PQ-Zeit vorher länger wird. Der Schaden liegt meist unterhalb des AV-Knotens und kann jederzeit in einen kompletten Block übergehen. Darum Schrittmacher, auch ohne Beschwerden.',
    'Ersatzrhythmus': 'Kommt aus dem Vorhof nichts mehr an, springt ein tieferes Zentrum ein. Aus dem AV-Bereich schlägt es etwa 40–60-mal, aus der Kammer nur etwa 20–40-mal pro Minute. Dann drohen Synkope und Asystolie.',
    'RSB': 'Rechtsschenkelblock: Der rechte Tawara-Schenkel leitet nicht, die rechte Kammer wird verspätet erregt. Er kommt auch bei Gesunden vor. Neu aufgetreten denkt man an Lungenembolie oder Infarkt.',
    'rSR′': 'Form des QRS bei Rechtsschenkelblock: kleine R-Zacke, S-Zacke, dann eine zweite, größere R-Zacke (R′, gesprochen „R Strich“). Die zweite Zacke ist die verspätet erregte rechte Kammer.',
    'LSB': 'Linksschenkelblock: Der linke Tawara-Schenkel leitet nicht, die linke Kammer wird verspätet über die rechte erregt. Er weist meist auf eine Herzkrankheit hin und verdeckt Infarktzeichen.',
    'diskordante ST-T': 'ST-Strecke und T-Welle zeigen in die Gegenrichtung zum QRS. Beim Linksschenkelblock ist das normal und noch kein Infarktzeichen. Zeigen sie in dieselbe Richtung (konkordant), ist das verdächtig.',
    'Linksanteriorer Hemiblock': 'Der linke Schenkel teilt sich in einen vorderen und einen hinteren Ast. Hier ist nur der vordere blockiert. Der QRS bleibt fast schmal, aber die Achse dreht nach links oben.',
    'LAH': 'Linksanteriorer Hemiblock: Block des vorderen Astes des linken Tawara-Schenkels. Zeichen: überdrehter Linkstyp.',
    'bifaszikulär': 'Zwei der drei Leitungsbahnen (rechter Schenkel, linker vorderer Ast, linker hinterer Ast) sind blockiert. Es bleibt nur eine übrig. Bei Synkope muss man an einen zeitweisen kompletten AV-Block denken.',
    'WPW': 'Wolff-Parkinson-White-Syndrom: Eine angeborene zusätzliche Leitungsbahn umgeht den AV-Knoten. Folge sind Anfälle von Herzrasen. Gefährlich mit Vorhofflimmern, weil die Bahn sehr schnell auf die Kammer überleiten kann.',
    'Delta-Welle': 'Langsamer, schräger Anstieg am Beginn des QRS, wie ein kleiner Hügel. Über die Zusatzbahn wird ein Teil der Kammer zu früh erregt.',
    'AV-Dissoziation': 'Vorhöfe und Kammern schlagen unabhängig voneinander, P-Wellen und QRS haben keine Beziehung. Bei einer Breitkomplextachykardie beweist das praktisch die Kammertachykardie.',
    'Breitkomplextachykardie': 'Puls über 100/min mit QRS ab 0,12 s. Bis zum Beweis des Gegenteils behandelt man sie als Kammertachykardie, weil das die gefährlichste Ursache ist.',
    'Spike': 'Sehr schmaler, senkrechter Strich im EKG: der elektrische Impuls des Schrittmachers. Folgt direkt danach ein QRS, hat der Schrittmacher die Kammer erfolgreich erregt.',
    'ST': 'ST-Strecke: Abschnitt zwischen QRS und T-Welle, normal auf der Nulllinie. Hebung spricht für einen Schaden der ganzen Wanddicke (STEMI) oder eine Perikarditis, Senkung oft für eine Ischämie der Innenschicht.',
    'STEMI': 'ST-Hebungsinfarkt (ST-elevation myocardial infarction): Meist ist ein Herzkranzgefäß ganz verschlossen. Jede Minute stirbt Muskel ab. Deshalb sofort ins Herzkatheterlabor, ohne auf Troponin zu warten.',
    'J-Punkt': 'Punkt, an dem der QRS endet und die ST-Strecke beginnt (J = junction, Übergang). Hier misst man die ST-Hebung.',
    'STEMI-Äquivalente': 'EKG-Bilder ohne klassische ST-Hebung, hinter denen trotzdem ein akuter Gefäßverschluss stecken kann. Man behandelt sie bei passenden Beschwerden wie einen STEMI.',
    'posteriorer Infarkt': 'Infarkt der Rückwand des Herzens. Die vorderen Ableitungen sehen ihn spiegelverkehrt: ST-Senkung in V1–V3 statt Hebung. Erst V7–V9 am Rücken zeigen die Hebung direkt.',
    'RIVA': 'Ramus interventricularis anterior: vorderer Ast der linken Herzkranzarterie (englisch LAD). Er versorgt Vorderwand und einen großen Teil der Scheidewand, ein Verschluss ist darum besonders gefährlich.',
    'RCX': 'Ramus circumflexus: Ast der linken Herzkranzarterie, der nach hinten um das Herz läuft. Er versorgt die Seitenwand.',
    'RCA': 'Right coronary artery = rechte Herzkranzarterie. Sie versorgt meist die Hinterwand, den rechten Ventrikel und den AV-Knoten. Darum drohen beim Verschluss langsamer Puls und AV-Block.',
    'Diagonalast': 'Seitenast des RIVA, der zur vorderen Seitenwand zieht. Sein Verschluss zeigt sich vor allem in I und aVL.',
    'Erstickungs-T': 'Hohe, breite T-Welle in den ersten Minuten eines Infarkts. Der Muskel ohne Sauerstoff gibt Kalium ab. Das Zeichen ist kurz, oft kommt der Patient erst danach in die Klinik.',
    'pathologisches Q': 'Zu breite oder zu tiefe Q-Zacke. Abgestorbener Muskel erzeugt keinen Strom, die Elektrode „schaut“ wie durch ein Loch. Q-Zacken bleiben oft lebenslang und zeigen einen alten Infarkt.',
    'ACS': 'Akutes Koronarsyndrom: Sammelbegriff für instabile Angina pectoris, NSTEMI und STEMI. Man benutzt ihn, solange EKG und Troponin noch nicht geklärt haben, welche Form vorliegt.',
    'NSTE-ACS': 'Akutes Koronarsyndrom ohne anhaltende ST-Hebung. Ist Troponin erhöht, heißt es NSTEMI, sonst instabile Angina pectoris. Das Risiko bestimmt, wie schnell der Herzkatheter erfolgt.',
    'KHK': 'Koronare Herzkrankheit: Atherosklerose verengt die Herzkranzgefäße. In Ruhe reicht das Blut oft noch, bei Belastung nicht. Darum ist das Ruhe-EKG häufig normal.',
    'Ruhe-EKG': 'EKG im Liegen ohne Anstrengung. Es zeigt eine Durchblutungsstörung nur, wenn sie gerade besteht oder schon Muskel geschädigt hat.',
    'Stresstest': 'Untersuchung unter Belastung durch Radfahren oder Medikamente. Gesucht wird eine Durchblutungsstörung, die in Ruhe fehlt. Heute bevorzugt mit Bildgebung: Stressecho, Stress-MRT oder Szintigraphie.',
    'Fahrradergometrie': 'Belastungs-EKG auf dem Fahrrad. Die Leistung in Watt steigt stufenweise, dabei laufen EKG und Blutdruck mit. Ein Arzt und ein Defibrillator müssen erreichbar sein, weil Rhythmusstörungen auftreten können.',
    'PCI': 'Perkutane Koronarintervention: Aufdehnen eines verengten Herzkranzgefäßes mit Ballon über einen Katheter, meist mit Stent. „Primäre PCI“ = sofortiger Eingriff beim STEMI.',
    'ESC': 'European Society of Cardiology. Ihre Leitlinien gelten auch in deutschen Kliniken als Standard für Herzkrankheiten.',
    'zeltförmige T': 'Hohe, spitze, schmale T-Welle wie ein Zelt. Frühes Warnzeichen der Hyperkaliämie, weil die Kammern sich zu schnell elektrisch erholen.',
    'Sinuswelle': 'Endstadium der Hyperkaliämie: Breiter QRS und T-Welle verschmelzen zu einer Wellenlinie. Kammerflimmern oder Stillstand stehen kurz bevor, darum sofort Calcium i.v.',
    'U-Welle': 'Kleine zusätzliche Welle nach der T-Welle. Typisch bei zu wenig Kalium.',
    'ohne Spiegelbild': 'Beim Infarkt sieht man gegenüber der ST-Hebung oft eine ST-Senkung (Spiegelbild). Bei der Perikarditis ist die ganze Herzoberfläche entzündet, darum fehlt diese Senkung.',
    'muldenförmige ST-Senkung': 'Die ST-Strecke hängt durch wie eine Hängematte. Das ist die normale Wirkung von Digitalis und beweist noch keine Vergiftung.',
    'coved ST-Hebung': 'Gewölbte ST-Hebung, die schräg in ein negatives T abfällt. Zeichen des Brugada-Syndroms, einer erblichen Störung der Natriumkanäle mit Gefahr des plötzlichen Herztods.',
    'Sokolow-Lyon': 'Index für verdickten Herzmuskel. Mehr Muskel macht größere Ausschläge, darum addiert man S und R in Millivolt. Er übersieht viele Fälle, sicherer ist die Echokardiographie.',
    'LVH': 'Linksventrikuläre Hypertrophie: verdickter Muskel der linken Kammer, meist durch Bluthochdruck oder Aortenstenose.',
    'SV1': 'Höhe der S-Zacke in Ableitung V1, gemessen in mV (10 mm = 1 mV).',
    'RV5': 'Höhe der R-Zacke in Ableitung V5. „RV“ heißt hier nicht rechter Ventrikel.',
    'RV6': 'Höhe der R-Zacke in Ableitung V6. Man nimmt für den Index den größeren Wert von RV5 und RV6.',
    'RV1': 'Höhe der R-Zacke in Ableitung V1. Sie ist normal klein. Eine große R-Zacke spricht für viel Muskel im rechten Ventrikel.',
    'SV5': 'Tiefe der S-Zacke in Ableitung V5. Zusammen mit RV1 ergibt sie den Index für die Rechtsherzhypertrophie.',
    'P pulmonale': 'Hohe, spitze P-Welle durch einen vergrößerten rechten Vorhof, z. B. bei Lungenkrankheit mit hohem Druck im Lungenkreislauf.',
    'P mitrale': 'Breite P-Welle mit zwei Gipfeln durch einen vergrößerten linken Vorhof, z. B. bei Mitralklappenfehler. Der zweite Gipfel ist der verspätet erregte linke Vorhof.',
    'Niedervoltage': 'Auffällig kleine Ausschläge. Flüssigkeit, Luft oder Fett zwischen Herz und Elektrode dämpft den Strom. Bei Luftnot und niedrigem Blutdruck an eine Perikardtamponade denken.',
    'PEA': 'Pulslose elektrische Aktivität: Das EKG zeigt geordnete Komplexe, aber es ist kein Puls tastbar. Das Herz pumpt nicht, also reanimieren. Ein Elektroschock hilft nicht.',
    'ASS': 'Acetylsalicylsäure: hemmt das Verkleben der Blutplättchen. Beim Infarkt sofort, damit das Gerinnsel im Herzkranzgefäß nicht weiter wächst.',
    'TSH': 'Thyreoidea-stimulierendes Hormon: Suchtest für die Schilddrüse. Eine Überfunktion ist eine häufige, behandelbare Ursache von Vorhofflimmern.',
    'His-Bündel': 'Einzige normale elektrische Verbindung zwischen Vorhöfen und Kammern, direkt unter dem AV-Knoten. Danach teilt sie sich in den rechten und linken Schenkel.',
    'Eichzacke': 'Rechteck am Rand des Ausdrucks. Es zeigt, wie hoch 1 mV geschrieben wird, normal 10 mm. Steht die Eichung auf 5 mm, sehen alle Ausschläge nur halb so groß aus.',
    'Sgarbossa-Kriterien': 'Regeln, um einen Infarkt trotz Linksschenkelblock oder Schrittmacher zu erkennen: ST-Hebung ab 1 mm in Richtung des QRS, ST-Senkung ab 1 mm in V1–V3, oder ST-Hebung ab 5 mm gegen die Richtung des QRS (schwächstes Zeichen). Fehlen sie, ist ein Infarkt nicht ausgeschlossen.',
    'Brugada-Muster': 'Gewölbte ST-Hebung in V1 und V2 mit negativem T. Zeichen einer erblichen Störung, bei der plötzlich Kammerflimmern auftreten kann. Mit Ohnmacht ist es ein Notfall für die Kardiologie.',
    'Long-QT': 'Zu lange QT-Zeit, angeboren oder durch Medikamente und Elektrolytmangel. Gefahr: Torsade de pointes mit Ohnmacht oder plötzlichem Herztod.',
    'Artefakt': 'Störsignal, das nicht vom Herzen kommt: Bewegung, Zittern, lose Elektrode oder Wechselstrom. Hinweis: Die echten QRS-Komplexe laufen im gleichen Abstand weiter.',
    'Kardioversion': 'Elektroschock, der genau auf die R-Zacke abgestimmt ist (synchronisiert). Für Patienten mit Puls. Ohne Puls wird nicht synchronisiert, dann heißt es Defibrillation.',
    'Langzeit-EKG': 'Tragbares Gerät, das 24 Stunden bis mehrere Tage aufzeichnet. Der Patient schreibt Beschwerden mit Uhrzeit auf, so kann man sie mit dem Rhythmus vergleichen.',
    'Asystolie': 'Keine elektrische Aktivität der Kammern, im EKG eine Linie. Zuerst Kabel und Ableitung prüfen, dann reanimieren. Defibrillieren hilft nicht.',
    'De-Winter-Zeichen': 'EKG-Muster eines Verschlusses des RIVA ohne typische ST-Hebung. Es wird leicht übersehen, darum bei Schmerz sofort die Kardiologie anrufen.',
    '12-Kanal-EKG': 'Vollständiges EKG: zehn Elektroden ergeben zwölf Ableitungen, also zwölf Blickrichtungen auf das Herz. Der Monitor zeigt meist nur ein bis drei davon.',
    'Vor-EKG': 'Ein früheres EKG desselben Patienten. Nur im Vergleich erkennt man, ob eine Veränderung neu und damit gefährlich ist.',
    'Herzkatheterlabor': 'Raum, in dem die Kardiologie über Handgelenk oder Leiste die Herzkranzgefäße darstellt und eine verschlossene Stelle mit Ballon und Stent öffnet. Bei ST-Hebung wird das Team sofort alarmiert, auch nachts.',
    'Troponin': 'Eiweiß aus dem Herzmuskel, das bei Zellschaden ins Blut gelangt. Anfangs kann es noch normal sein, darum misst man nach 1–2 Stunden erneut. Bei klarer ST-Hebung wartet man nicht auf das Ergebnis.',
    'Schrittmacher': 'Gerät, das den Herzmuskel mit kleinen Stromstößen anregt, wenn der eigene Takt zu langsam ist oder ausfällt. Im Notfall geht das vorübergehend über Klebeelektroden oder eine Sonde. Das Kleben auf der Haut ist schmerzhaft: Schmerzmittel geben.',
    'Perikarditis': 'Entzündung des Herzbeutels. Der Schmerz wird beim Einatmen und Liegen stärker und beim Vorbeugen besser. Beim Abhören kann ein Reiben zu hören sein.',
    'Nulllinie': 'Die waagerechte Grundlinie, wenn gerade kein Strom gemessen wird. Man vergleicht damit, ob die ST-Strecke gehoben oder gesenkt ist. Als Bezug dient meist das Stück direkt vor dem QRS.',
    'Echokardiographie': 'Ultraschall des Herzens, kurz „Echo“. Sie zeigt Pumpkraft, Klappen, Wandbewegung und Flüssigkeit im Herzbeutel. Das EKG zeigt den Strom, das Echo die Mechanik: Beide ergänzen sich.'
  },
  flashcards: [
    { q: 'Wie lang ist die normale PQ-Zeit im EKG?', a: '0,12–0,20 s.' },
    { q: 'Ab welcher QRS-Breite spricht man vom kompletten Schenkelblock?', a: '≥ 0,12 s.' },
    { q: 'Wie berechnet man die Herzfrequenz aus dem EKG bei 50 mm/s?', a: '300 / RR-Abstand in cm.' },
    { q: 'Welchen Lagetyp zeigt das EKG beim linksanterioren Hemiblock?', a: 'Überdrehter Linkstyp.' },
    { q: 'Welcher Lagetyp im EKG ist immer pathologisch?', a: 'Überdrehter Rechtstyp.' },
    { q: 'Welches frühe EKG-Zeichen macht eine Hyperkaliämie?', a: 'Hohe, spitze, zeltförmige T-Wellen.' },
    { q: 'In welchen Ableitungen sieht man einen inferioren Infarkt (Hinterwandinfarkt)?', a: 'II, III, aVF (meist RCA).' },
    { q: 'Wie sieht ein AV-Block II Typ Mobitz II im EKG aus, und was folgt daraus?', a: 'Konstante PQ, plötzlich ausfallender QRS; Schrittmacherindikation.' },
    { q: 'Welcher Sokolow-Lyon-Index spricht für eine Linksherzhypertrophie (LVH)?', a: 'SV1 + RV5 oder RV6 > 3,5 mV.' },
    { q: 'Welche EKG-Veränderungen sind für eine akute Perikarditis typisch?', a: 'Konkave ST-Hebungen in vielen Ableitungen ohne Spiegelbild, PQ-Senkung.' },
    { q: 'Welcher EKG-Befund ist bei einer Lungenembolie am häufigsten?', a: 'Sinustachykardie.' },
    { q: 'Wann gilt ein Schenkelblock als STEMI-Äquivalent?', a: 'Neuer/vermuteter LSB oder RSB mit ischämischen Symptomen.' },
    { q: 'In welchen Brustwandableitungen liegt normalerweise der R/S-Umschlag?', a: 'V2/V3 bis V4.' },
    { q: 'Im EKG sind I und aVL plötzlich negativ, aVR ist positiv. Woran denken Sie zuerst?', a: 'Vertauschte Armelektroden – EKG korrekt wiederholen.' },
    { q: 'Schließt ein normales Ruhe-EKG eine KHK aus?', a: 'Nein – bei stabiler Angina ist es oft normal; Ischämienachweis unter Belastung.' },
    { q: 'Wie sieht das EKG bei rechtsventrikulärer Schrittmacherstimulation aus?', a: 'Spike, danach breiter QRS mit Linksschenkelblock-Bild.' },
    { q: 'Welche Farbe gehört beim EKG an welchen Arm und welches Bein („Ampel“)?', a: 'Rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz.' },
    { q: 'Wohin kleben Sie die EKG-Elektroden V1, V2 und V4?', a: 'V1 und V2 im 4. Zwischenrippenraum rechts und links neben dem Brustbein (Sternum), V4 im 5. Zwischenrippenraum in der Mitte des Schlüsselbeins (Clavicula).' },
    { q: 'Warum ist der QRS-Komplex bei einem Schenkelblock breit?', a: 'Eine Kammer wird nicht über den schnellen Schenkel, sondern langsam von Muskelzelle zu Muskelzelle erregt.' },
    { q: 'QT 480 ms, RR-Abstand 0,64 s: Wie groß ist die QTc nach Bazett?', a: '480 ÷ √0,64 = 480 ÷ 0,8 = 600 ms. Das ist gefährlich lang.' },
    { q: 'Mit welchem Schnelltest erkennt man im EKG eine zu lange QT-Zeit?', a: 'Das Ende der T-Welle liegt hinter der Mitte zwischen zwei R-Zacken. Dann genau messen; der Test gilt nur bei normaler Frequenz.' },
    { q: 'ST-Senkung in V1–V3 bei Brustschmerz: Welches EKG schreiben Sie zusätzlich?', a: 'V7–V9 am Rücken. Eine Hebung ab 0,5 mm spricht für einen posterioren Infarkt.' },
    { q: 'Wann ist eine ST-Hebung bei Linksschenkelblock verdächtig auf einen Infarkt?', a: 'Wenn sie ab 1 mm in dieselbe Richtung zeigt wie der QRS (konkordant). Ebenso ST-Senkung ab 1 mm in V1–V3.' },
    { q: 'Was ist das De-Winter-Zeichen im EKG, und worauf weist es hin?', a: 'Aufsteigende ST-Senkung mit hohen, symmetrischen T-Wellen in den Brustwandableitungen. Es spricht für einen Verschluss des RIVA, ohne klassische ST-Hebung.' },
    { q: 'Was sieht man beim Wellens-Syndrom im EKG, und wovor warnt es?', a: 'Biphasische oder tief negative T-Wellen in V2 und V3, oft im schmerzfreien Zustand. Es warnt vor einer hochgradigen Enge des RIVA. Kein Belastungstest.' },
    { q: 'Monitor zeigt Flimmern, der Patient spricht mit Ihnen. Was ist das?', a: 'Ein Artefakt durch Bewegung, Zittern oder lose Elektrode. Puls tasten, Elektroden prüfen, 12-Kanal-EKG schreiben.' }
  ],
  pruefung: [
    { q: 'Wie befunden Sie ein EKG?', a: 'Ich gehe immer systematisch vor und prüfe zuerst Patientendaten, Papiervorschub und Eichung. Dann bestimme ich den Rhythmus, also ob ein Sinusrhythmus vorliegt, und die Herzfrequenz. Danach folgen der Lagetyp aus den Extremitätenableitungen und die Zeiten: P-Welle, PQ-Zeit, QRS-Breite und frequenzkorrigierte QT-Zeit. Anschließend beurteile ich die Morphologie, insbesondere pathologische Q-Zacken, die R-Progression, ST-Strecken, T-Wellen und U-Wellen. Zum Schluss fasse ich zusammen, zum Beispiel: Sinusrhythmus, Frequenz 72 pro Minute, Linkstyp, normale Zeiten, keine Erregungsrückbildungsstörungen, und vergleiche wenn möglich mit einem Vor-EKG.' },
    { q: 'Ein Patient mit Brustschmerz hat ST-Hebungen in II, III und aVF. Was tun Sie?', a: 'Das entspricht einem inferioren ST-Hebungsinfarkt, meist durch einen Verschluss der rechten Koronararterie. Ich leite zusätzlich die rechtspräkordialen Ableitungen V3R und V4R ab, um einen rechtsventrikulären Infarkt zu erkennen, da dann Nitrate und Volumenentzug gefährlich sind, und schaue nach posteriorer Beteiligung. Ich alarmiere sofort das Herzkatheterlabor für eine primäre PCI, gebe ASS und Heparin und behandle Schmerzen und Hypoxie. Wegen der Gefahr von Bradykardien und AV-Blockierungen überwache ich am Monitor mit Defibrillationsbereitschaft. Troponin nehme ich ab, warte aber nicht auf das Ergebnis.' },
    { q: 'Welche EKG-Veränderungen sehen Sie bei Hyperkaliämie und wie reagieren Sie?', a: 'Früh zeigen sich hohe, spitze, schmalbasige T-Wellen. Mit steigendem Kalium flacht die P-Welle ab, die PQ-Zeit verlängert sich, der QRS-Komplex wird breiter und geht schließlich in ein sinusartiges Muster über, das in Kammerflimmern oder Asystolie münden kann. Bei EKG-Veränderungen gebe ich sofort Calciumgluconat intravenös zur Membranstabilisierung. Dann verschiebe ich Kalium nach intrazellulär mit Insulin und Glukose sowie inhalativem Salbutamol und entferne es aus dem Körper, etwa über Diuretika, Kaliumbinder oder Dialyse. Gleichzeitig suche ich die Ursache, zum Beispiel Niereninsuffizienz oder Medikamente wie ACE-Hemmer und Spironolacton.' },
    { q: 'Bitte legen Sie bei diesem Patienten ein EKG an. Wie gehen Sie vor?', a: 'Ich stelle mich vor, erkläre die schmerzfreie Untersuchung und sorge für Sichtschutz. Der Patient liegt flach, entspannt und ruhig. Die Extremitätenkabel klebe ich nach der Ampelregel: rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz. Dann taste ich den Knick am Brustbein (Sternum) und zähle zum vierten Zwischenrippenraum: V1 rechts, V2 links neben dem Brustbein. V4 kommt in den fünften Raum in die Medioklavikularlinie, V3 dazwischen, V5 und V6 auf gleicher Höhe in die vordere und mittlere Axillarlinie. Zum Schluss prüfe ich Name, Uhrzeit, Papiergeschwindigkeit und Eichung und befunde das EKG sofort.' },
    { q: 'Die Notaufnahme zeigt Ihnen ein EKG mit Linksschenkelblock bei Brustschmerz. Was überlegen Sie?', a: 'Ein Linksschenkelblock verdeckt die üblichen Infarktzeichen. Zuerst frage ich nach einem alten EKG und beurteile den Patienten: Schmerz, Blutdruck, Lungenstauung. Dann suche ich eine ST-Hebung oder Senkung, die in dieselbe Richtung wie der QRS zeigt, denn sie spricht für einen Infarkt. Bei typischen anhaltenden Beschwerden behandle ich wie bei einem ST-Hebungsinfarkt und rufe sofort die Kardiologie. Fehlen diese Zeichen, schließt das einen Infarkt nicht aus; Troponin und Echokardiographie laufen parallel, ohne den Katheter zu verzögern.' },
    { q: 'Wie messen Sie die QTc, und wann werden Sie unruhig?', a: 'Ich messe vom Beginn des QRS bis zum Ende der T-Welle, am besten in II oder V5, und rechne nicht die U-Welle mit. Dann teile ich die QT-Zeit durch die Wurzel aus dem RR-Abstand in Sekunden. Normal sind bei Männern bis etwa 450 und bei Frauen bis etwa 460 Millisekunden. Über 500 Millisekunden droht eine Torsade de pointes. Dann setze ich auslösende Mittel ab, überwache am Monitor, hebe Kalium und Magnesium an und informiere den Oberarzt.' }
  ],
  mcqs: [
    { q: 'Welche Situation ist eine Kontraindikation für ein Belastungs-EKG?', options: ['Stabile Angina pectoris', 'Schwere symptomatische Aortenklappenstenose', 'Arterielle Hypertonie, gut eingestellt', 'Zustand nach PCI vor 1 Jahr', 'Belastungsdyspnoe unklarer Ursache'], answer: 1, explain: 'A falsch: klassische Fragestellung. B richtig: Gefahr von Synkope und plötzlichem Herztod. C falsch: kein Hindernis. D falsch: Belastungstest möglich. E falsch: typische Indikation zur Abklärung.' },
    { q: 'EKG: PQ-Zeit nimmt von Schlag zu Schlag zu, bis eine P-Welle nicht übergeleitet wird. Welche Diagnose stellen Sie?', options: ['AV-Block I°', 'AV-Block II° Typ Wenckebach', 'AV-Block II° Typ Mobitz II', 'AV-Block III°'], answer: 1, explain: 'Progressive PQ-Verlängerung bis zum Ausfall = Wenckebach (Mobitz I). AV-Block I: nur konstant verlängerte PQ ohne Ausfall. Mobitz II: konstante PQ mit plötzlichem Ausfall. III°: vollständige Dissoziation von P und QRS.' },
    { q: 'Im EKG ist Ableitung I negativ, II negativ und III positiv. Welcher Lagetyp ist das?', options: ['Linkstyp', 'Steiltyp', 'Rechtstyp', 'Überdrehter Rechtstyp'], answer: 3, explain: 'I und II negativ, III positiv = überdrehter Rechtstyp (immer pathologisch). Linkstyp: I, II positiv, III negativ; Steiltyp: II, III positiv, I positiv/klein; Rechtstyp: I negativ, II und III positiv.' },
    { q: 'Ein 45-jähriger Dialysepatient ist schwach. Das EKG zeigt fehlende P-Wellen, einen QRS von 0,16 s und spitze T-Wellen. Das Labor braucht 40 Minuten. Was tun Sie zuerst?', options: ['Auf den Kaliumwert warten', 'Amiodaron 300 mg i.v.', 'Calciumgluconat 10 % i.v.', 'Herzkatheterlabor alarmieren'], answer: 2, explain: 'C richtig: Das Bild ist typisch für eine schwere Hyperkaliämie. Calcium schützt die Herzzellen in Minuten; danach verschiebt man Kalium mit Insulin und Glukose und organisiert die Dialyse. A falsch: Kammerflimmern kann vorher eintreten; eine Blutgasanalyse läuft parallel. B falsch: Amiodaron bremst die Leitung weiter. D falsch: kein Gefäßgebiet, kein Schmerz. Merkhilfe: spitzes T plus breiter QRS gleich Calcium.' },
    { q: 'Eine 30-jährige Frau hat seit gestern stechenden Brustschmerz, im Liegen stärker. EKG: ST-Hebungen in I, II, III, aVF und V2–V6, PQ-Senkung, keine ST-Senkung außer in aVR und V1. Was ist am wahrscheinlichsten?', options: ['Akuter Vorderwandinfarkt', 'Akute Perikarditis', 'Hyperkaliämie', 'Linksschenkelblock', 'Lungenembolie'], answer: 1, explain: 'B richtig: Hebungen über mehrere Gefäßgebiete, PQ-Senkung, kein Spiegelbild und lageabhängiger Schmerz. A falsch: Ein Infarkt bleibt meist in einem Gebiet und senkt die Gegenseite. C falsch: Dort sind die T-Wellen spitz, nicht die ST-Strecken breit gehoben. D falsch: Der QRS wäre ab 0,12 s breit. E falsch: Zu erwarten wären Sinustachykardie und Zeichen der Rechtsherzbelastung. Merkhilfe: Perikarditis ist überall, Infarkt hat eine Adresse. Troponin trotzdem bestimmen.' },
    { q: 'Sie schreiben ein Kontroll-EKG bei einem beschwerdefreien Patienten. Ableitung I ist plötzlich komplett negativ, aVR positiv, V1 bis V6 sehen aus wie gestern. Was tun Sie zuerst?', options: ['Thorax-CT wegen Lungenembolie', 'Herzkatheter anmelden', 'Armelektroden prüfen und EKG wiederholen', 'Situs inversus diagnostizieren'], answer: 2, explain: 'C richtig: Vertauschte Armkabel kehren Ableitung I um, die Brustwand bleibt gleich. A falsch: Ohne Beschwerden und ohne Veränderung in V1–V4 unwahrscheinlich. B falsch: kein Infarktzeichen. D falsch: Dann wäre auch die R-Entwicklung in der Brustwand gestört. Merkhilfe: Ist I auf dem Kopf, zuerst die Kabel ansehen.' }
  ]
});
