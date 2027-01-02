STUDY_CONTENT.add({
  units: ['beatmung'],
  title: 'Maschinelle Beatmung',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Invasive Beatmung und Einsatz extrakorporaler Verfahren bei akuter respiratorischer Insuffizienz (DGAI, AWMF 001-021, Version 2.0, 2025)',
    'S2k-Leitlinie Nichtinvasive Beatmung als Therapie der akuten respiratorischen Insuffizienz (DGP, AWMF 020-004, 2023)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (DGP, AWMF 020-021, 2021)',
    'ESICM-Leitlinien zum akuten Lungenversagen (ARDS) (ESICM 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 304–309'],
  lecture: [
    { h: '1. Einführung', html: `<p>Nachtdienst, Notaufnahme. Ein Mann sitzt nach vorn gebeugt, schwitzt und bringt nur einzelne Wörter heraus. Nach zehn Minuten wird er ruhig und schläfrig. Besserung? Nein: Ihm geht die Kraft aus.</p>
<p><b>Maschinelle Beatmung</b> übernimmt oder unterstützt die Atemarbeit mit Überdruck. Es gibt zwei Wege:</p>
<ul><li><b>Nicht-invasive Beatmung (NIV):</b> über eine dichte Maske. Der Patient ist wach und atmet selbst mit.</li>
<li><b>Invasive Beatmung:</b> über einen Tubus (Schlauch in der Luftröhre) oder eine Trachealkanüle, meist zunächst in Narkose.</li></ul>
<p class="kt"><b>Merke:</b> Beatmung heilt nicht. Sie gewinnt Zeit, bis die Ursache behandelt ist. Wird ein Patient mit Atemnot plötzlich schläfrig, ist das ein Alarmzeichen.</p>` },
    { h: '2. Grundlagen', html: `<p>Normal atmen wir mit <b>Unterdruck</b>: Das Zwerchfell (Diaphragma) zieht, Luft strömt ein. Das Gerät drückt Luft mit <b>Überdruck</b> hinein. Die Ausatmung bleibt passiv, weil die gedehnte Lunge sich zusammenzieht.</p>
<p>Überdruck im Brustkorb presst die Hohlvenen zusammen. Weniger Blut erreicht das Herz, der Blutdruck kann fallen. Das trifft besonders Patienten mit Volumenmangel.</p>
<p>Zwei Aufgaben müssen Sie trennen:</p>
<table><tr><th>Aufgabe</th><th>Gemessen an</th><th>Stellschrauben</th></tr>
<tr><td><b>Oxygenierung</b> (Sauerstoff ins Blut)</td><td>PaO₂, SpO₂</td><td>FiO₂ und PEEP</td></tr>
<tr><td><b>Ventilation</b> (CO₂ hinaus)</td><td>PaCO₂, pH</td><td>Atemfrequenz und Tidalvolumen</td></tr></table>
<ul><li><b>FiO₂:</b> Sauerstoffanteil der Luft, 0,21 bis 1,0.</li>
<li><b>PEEP:</b> Restdruck am Ende der Ausatmung. Er hält die Alveolen offen wie ein Ballon, der nie ganz leer wird.</li>
<li><b>Tidalvolumen (VT):</b> Luftmenge pro Atemzug.</li>
<li><b>Atemminutenvolumen (AMV)</b> = VT × Atemfrequenz, etwa 6–8 l/min.</li></ul>
<p class="kt"><b>Merke:</b> Sauerstoff zu niedrig: FiO₂ oder PEEP erhöhen. CO₂ zu hoch: Atemfrequenz oder Tidalvolumen erhöhen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Warum versagt die Atmung? Entweder ist die <b>Lunge</b> krank oder die <b>Atempumpe</b> (Atemzentrum, Nerven, Muskeln, Brustkorb).</p>
<table><tr><th></th><th>Hypoxämisches Versagen</th><th>Hyperkapnisches Versagen</th></tr>
<tr><td><b>Problem</b></td><td>Lunge: Gasaustausch gestört</td><td>Pumpe: zu wenig Luft bewegt</td></tr>
<tr><td><b>BGA</b></td><td>PaO₂ ↓, PaCO₂ normal oder ↓</td><td>PaCO₂ ↑, pH ↓, PaO₂ oft ↓</td></tr>
<tr><td><b>Beispiele</b></td><td>Pneumonie, Lungenödem, ARDS</td><td>COPD-Exazerbation, Opioide, Guillain-Barré-Syndrom</td></tr></table>
<p>Warum ist CO₂ bei kranker Lunge zuerst niedrig? Der Patient atmet schneller, und CO₂ entweicht leicht. <b>Steigt</b> es später auf „normal“ an, ermüden die Muskeln.</p>
<p>Auch das Gerät kann schaden: Zu große Hübe überdehnen, zu hoher Druck zerreißt, ständiges Auf und Zu reibt Alveolen wund. Darum kleine Atemzüge und etwas PEEP.</p>
<p class="kt"><b>Merke:</b> Hypoxämisch heißt Lunge krank, hyperkapnisch heißt Pumpe schwach. Ein „normales“ PaCO₂ bei schwerer Atemnot ist verdächtig: Der Patient erschöpft sich.</p>` },
    { h: '4. Klinik', html: `<p>So kündigt sich das Atemversagen an:</p>
<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td>Atemfrequenz &gt; 30/min</td><td>Der Körper gleicht aus; das hält er nicht lange durch</td></tr>
<tr><td>Spricht nur einzelne Wörter</td><td>Keine Luft übrig für Sprache</td></tr>
<tr><td>Atemhilfsmuskulatur, Einziehungen</td><td>Das Zwerchfell (Diaphragma) allein reicht nicht</td></tr>
<tr><td>Paradoxe Atmung (Bauch geht beim Einatmen nach innen)</td><td>Das Zwerchfell ist erschöpft</td></tr>
<tr><td>Zyanose, Unruhe</td><td>Sauerstoffmangel</td></tr>
<tr><td>Schläfrig, warme Haut, flatternde Hände</td><td>CO₂ staut sich und wirkt wie ein Narkosemittel</td></tr></table>
<p class="kt"><b>Merke:</b> Atemfrequenz über 30, paradoxe Atmung oder Eintrübung: Oberarzt und Intensivteam sofort rufen, nicht auf das Röntgenbild warten.</p>` },
    { h: '5. Anamnese', html: `<p>Fragen Sie kurz und so, dass Nicken genügt. Vieles wissen Angehörige oder Pflegeheim.</p>
<ul><li>„Seit wann bekommen Sie schlecht Luft? Kam es plötzlich?“ Plötzlich: Lungenembolie, Pneumothorax, Lungenödem.</li>
<li>„Haben Sie eine Lungen- oder Herzkrankheit? Nutzen Sie zu Hause Sauerstoff oder ein Atemgerät?“ Dann droht CO₂-Anstieg.</li>
<li>„Welche Medikamente nehmen Sie? Schlaf- oder Schmerzmittel?“ Opioide bremsen das Atemzentrum.</li>
<li>„Wann haben Sie zuletzt gegessen?“ Voller Magen: Aspiration bei der Intubation.</li>
<li>„Gab es Probleme bei einer Narkose? Haben Sie Allergien, lockere Zähne?“ Warnung vor schwieriger Intubation.</li>
<li>„Gibt es eine Patientenverfügung? Möchten Sie notfalls künstlich beatmet werden?“ Fragen Sie, solange der Patient antworten kann.</li></ul>
<p class="kt"><b>Merke:</b> Vor jeder Beatmung klären: Ursache, Nüchternheit, Allergien und der Wille des Patienten.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Vor der Beatmung:</b> Atemfrequenz eine halbe Minute selbst zählen. Hautfarbe, Bewusstsein (GCS) und Hustenstoß prüfen, beide Lungen abhören.</p>
<p><b>Nach der Intubation</b> kontrollieren Sie in dieser Reihenfolge:</p>
<ol><li><b>CO₂-Kurve (Kapnographie):</b> Eine anhaltende Kurve beweist, dass der Tubus in den Atemwegen liegt. Aus dem Magen kommt kein CO₂.</li>
<li><b>Brustkorb:</b> Heben sich beide Seiten gleich?</li>
<li><b>Abhören:</b> zuerst Magen, dann beide Lungen. Nur rechts Atemgeräusch: Der Tubus steckt im rechten Hauptbronchus, der steiler verläuft.</li>
<li><b>Tubustiefe:</b> etwa 21 cm bei Frauen, 23 cm bei Männern an der Zahnreihe.</li></ol>
<p>Danach bei jeder Visite: Schwitzen, Tränen, hoher Puls oder Pressen gegen das Gerät bedeuten Schmerz, zu flache Sedierung oder falsche Einstellung.</p>
<p class="kt"><b>Merke:</b> Die Kapnographie beweist die Lage in den Atemwegen, das Abhören beider Seiten die richtige Tiefe. Sie brauchen beides.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Untersuchung</th><th>Wann?</th><th>Was folgt daraus?</th></tr>
<tr><td><b>Arterielle BGA</b></td><td>Sofort; nach 1–2 h NIV; etwa 30 min nach Intubation und jeder Änderung</td><td>Entscheidet über Maske, Tubus und Einstellung</td></tr>
<tr><td><b>Monitor</b></td><td>Dauernd: SpO₂, EKG, Blutdruck, etCO₂</td><td>Alarm zeigt Tubusproblem oder Kreislaufabfall</td></tr>
<tr><td><b>Röntgen-Thorax</b></td><td>Nach der Intubation</td><td>Tubusspitze 3–5 cm über der Carina; Pneumothorax? Infiltrat?</td></tr>
<tr><td><b>Ultraschall</b></td><td>Am Bett, sofort</td><td>Lungenödem, Erguss, Pneumothorax, Pumpfunktion</td></tr></table>
<p><b>Wann Maske, wann Tubus?</b></p>
<ul><li><b>NIV:</b> pH &lt; 7,35 mit PaCO₂ &gt; 45 mmHg, vor allem bei COPD.</li>
<li><b>CPAP (oder NIV):</b> kardiogenes Lungenödem, schon im Rettungswagen.</li>
<li><b>High-Flow-Sauerstoff, CPAP oder NIV:</b> leichte bis mittlere Hypoxämie (PaO₂/FiO₂ 100–300 mmHg), eng überwacht.</li>
<li><b>Intubation:</b> Atemstillstand, fehlende Schutzreflexe (oft GCS ≤ 8), Erschöpfung, schwere Hypoxämie trotz Therapie, NIV-Versagen.</li></ul>
<p>Behandeln Sie nie nur eine Zahl: Richtung, Klinik und Patientenwille zählen mit.</p>
<p class="kt"><b>Merke:</b> pH unter 7,35 mit hohem PaCO₂ heißt NIV. Keine Besserung nach 1–2 Stunden heißt Intubation, wenn der Patient sie will.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Die Namen der Beatmungsformen verwirren alle. Fragen Sie nur: <b>Wer startet den Atemzug, und was ist fest eingestellt?</b></p>
<table class="mix"><tr><th>Form</th><th>Wer arbeitet?</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>VCV</b> (volumenkontrolliert)</td><td>Gerät</td><td>Volumen fest, <b>Druck</b> schwankt: Druck überwachen</td></tr>
<tr><td><b>PCV</b> (druckkontrolliert)</td><td>Gerät</td><td>Druck fest, <b>Volumen</b> schwankt: Volumen überwachen</td></tr>
<tr><td><b>BIPAP</b></td><td>Beide</td><td>Zwei Druckniveaus, Mitatmen jederzeit möglich</td></tr>
<tr><td><b>SIMV</b></td><td>Beide</td><td>Feste Pflichthübe, dazwischen eigene Atemzüge</td></tr>
<tr><td><b>ASB</b> (Pressure Support)</td><td>Patient startet</td><td>Druckhilfe bei jedem eigenen Atemzug</td></tr>
<tr><td><b>CPAP</b></td><td>Patient allein</td><td>Nur Dauerdruck, <b>keine</b> Hilfe beim Einatmen</td></tr>
<tr><td><b>High-Flow</b></td><td>Patient allein</td><td>Warmer, schneller Sauerstoffstrom über die Nase</td></tr></table>
<p>Daraus folgt: CPAP hilft beim Lungenödem (Sauerstoffproblem). Ein erschöpfter COPD-Patient mit hohem CO₂ braucht Druckhilfe, also NIV.</p>
<p>Zweite Falle: Ein steigender <b>Spitzendruck</b> bei normalem <b>Plateaudruck</b> weist auf enge Wege (Sekret, Knick, Bronchospasmus). Steigen beide, ist die Lunge steif oder eingeengt (Ödem, Pneumothorax).</p>
<p class="kt"><b>Merke:</b> CPAP hält offen, NIV mit Druckhilfe atmet mit. VCV: Druck beobachten. PCV: Volumen beobachten.</p>` },
    { h: '9. Therapie', html: `<p><b>A) NIV beginnen</b></p>
<ul><li>Oberkörper hoch, Maske zuerst mit der Hand halten, dann festschnallen. „Atmen Sie ruhig mit dem Gerät. Ich bleibe bei Ihnen.“</li>
<li>Start: PEEP etwa 5 cmH₂O, Druckhilfe 5–10 cmH₂O. Druckhilfe schrittweise steigern, bis die Atemfrequenz sinkt.</li>
<li>Sauerstoff nach Ziel: meist 92–96 %, bei COPD 88–92 %.</li>
<li><b>Nicht bei:</b> fehlender Spontanatmung, verlegtem Atemweg, Magen-Darm-Blutung oder Ileus, Koma ohne CO₂-Ursache.</li>
<li><b>Nur im Einzelfall:</b> CO₂-Koma, starke Unruhe, viel Sekret, pH &lt; 7,1, instabiler Kreislauf.</li></ul>
<p><b>B) Intubieren</b> (Rapid Sequence Induction, durch Erfahrene): Sauerstoff 100 % vorab, Absaugung und Noradrenalin bereit. Narkosemittel, Muskelrelaxans, Tubus, Cuff blocken, CO₂-Kurve prüfen.</p>
<p><b>C) Gerät einstellen</b> (Lunge ohne ARDS)</p>
<table><tr><th>Wert</th><th>Start</th><th>Warum?</th></tr>
<tr><td><b>Tidalvolumen</b></td><td>6–8 ml/kg <b>Idealgewicht</b>; ARDS um 6</td><td>Lungengröße folgt der Körpergröße, nicht dem Fett</td></tr>
<tr><td><b>Atemfrequenz</b></td><td>12–16/min, bei Lungenversagen etwa 20</td><td>Regelt CO₂</td></tr>
<tr><td><b>PEEP</b></td><td>5 cmH₂O, bei ARDS höher</td><td>Hält Alveolen offen</td></tr>
<tr><td><b>FiO₂</b></td><td>1,0, dann rasch senken</td><td>Zu viel Sauerstoff schadet</td></tr>
<tr><td><b>I:E</b></td><td>1:2; COPD und Asthma länger ausatmen</td><td>Luft muss wieder heraus</td></tr>
<tr><td><b>Plateaudruck</b></td><td>≤ 30 cmH₂O</td><td>Schutz vor Überdehnung</td></tr></table>
<p><b>Rechenbeispiel:</b> Mann, 170 cm: Idealgewicht 50 + 0,91 × (170 − 152,4) = 66 kg. Tidalvolumen also etwa 400–530 ml, auch wenn er 120 kg wiegt. Bei Frauen beginnt die Formel mit 45,5.</p>
<p><b>D) Begleiten:</b> Zuerst Schmerzen behandeln (Opioid, z. B. Sufentanil), dann nur so viel Propofol, dass der Patient ruhig, aber weckbar ist. Nebenwirkung: Blutdruckabfall. Früh selbst mitatmen lassen.</p>
<p><b>E) Lungenentzündung verhindern</b> <span class="tag new">NEU</span>: Oberkörper möglichst ≥ 40° hoch, Mundpflege, Cuffdruck 20–30 cmH₂O, Hände desinfizieren, täglich fragen: „Braucht er den Tubus noch?“</p>
<p class="kt"><b>Merke:</b> 6–8 ml/kg Idealgewicht, Plateaudruck ≤ 30, PEEP mindestens 5, SpO₂ 92–96 %. Bei COPD 88–92 % und lange Ausatmung.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Rufen:</b> Assistenzarzt am Bett, Oberarzt und Intensivstation (ITS) am Telefon. NIV läuft auf ITS, Intermediate Care oder in der Notaufnahme, nie unbeobachtet auf Normalstation.</li>
<li><b>Anruf:</b> „Herr M., 71, COPD, pH 7,24, CO₂ 78, wach, aber erschöpft. NIV läuft seit einer Stunde ohne Besserung. Ich bitte um Intubationsbereitschaft.“</li>
<li><b>Aufklären, patientengerecht:</b> „Ihre Atemmuskeln sind erschöpft. Wir geben Ihnen eine Narkose, und ein Gerät atmet für Sie, bis Sie sich erholt haben. Sind Sie einverstanden?“</li>
<li><b>Nicht ansprechbar:</b> Patientenverfügung, Bevollmächtigte oder Betreuer fragen. Ist das nicht rechtzeitig möglich, gilt der mutmaßliche Wille (§ 630d BGB).</li>
<li><b>Dokumentieren:</b> Uhrzeit, Grund, Medikamente, Tubusgröße und -tiefe, CO₂-Nachweis, Geräteeinstellung, BGA vorher und nachher.</li>
<li><b>Tägliche Visite:</b> Ursache besser? Sedierung pausieren? Bereit zur Entwöhnung?</li></ol>
<p><b>Entwöhnung (Weaning)</b> nach Stationsprotokoll:</p>
<ul><li><b>Bereit?</b> Wach, hustet, Kreislauf stabil, FiO₂ ≤ 0,4, PEEP ≤ 8 cmH₂O.</li>
<li><b>Test:</b> 30 Minuten (bis 120) fast allein atmen, mit kleiner Druckhilfe oder T-Stück.</li>
<li><b>Abbruch:</b> Atemfrequenz &gt; 35/min, SpO₂ &lt; 90 %, starker Puls- oder Blutdruckanstieg, Schwitzen, Angst. Dann ausruhen lassen und Ursache suchen.</li>
<li><b>Bestanden:</b> absaugen, Cuff entblocken, Tubus ziehen, Sauerstoff geben, auf Stridor hören. Bei CO₂-Risiko direkt NIV anschließen.</li></ul>
<p class="kt"><b>Merke:</b> Jeden Tag prüfen: wach, stabil, wenig Sauerstoffbedarf? Dann Spontanatmungsversuch. Jeder unnötige Beatmungstag erhöht das Risiko für Pneumonie und Muskelschwäche.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Der Alarm schrillt, die Sättigung fällt auf 82 %.</b> FiO₂ auf 1,0, Hilfe rufen, vom Gerät trennen und mit dem Beutel beatmen. Wird es besser, war das Gerät schuld. Sonst <b>DOPES</b>:</p>
<table><tr><th>Ursache</th><th>Hinweis</th><th>Handeln</th></tr>
<tr><td><b>Dislokation</b></td><td>CO₂-Kurve weg oder nur rechts Atemgeräusch</td><td>Neu intubieren oder Tubus zurückziehen</td></tr>
<tr><td><b>Obstruktion</b></td><td>Katheter geht nicht durch, Spitzendruck hoch</td><td>Absaugen, Knick lösen, sonst Tubus wechseln</td></tr>
<tr><td><b>Pneumothorax</b></td><td>Einseitig still, Blutdruck fällt</td><td>Im Schock sofort entlasten, ohne Röntgen</td></tr>
<tr><td><b>Equipment</b></td><td>Beutelbeatmung geht gut</td><td>Schlauch, Sauerstoff prüfen; Gerät tauschen</td></tr>
<tr><td><b>Stacking</b></td><td>COPD, Asthma: atmet noch aus, wenn der nächste Hub kommt</td><td>Kurz abkoppeln, Frequenz senken, länger ausatmen lassen</td></tr></table>
<ul><li><b>Blutdruckabfall nach Intubation:</b> meist Narkosemittel plus Überdruck bei leerem Kreislauf. Volumen, Noradrenalin; an Pneumothorax denken.</li>
<li><b>VAP</b> (Pneumonie ab 48 Stunden nach Intubation): Fieber, eitriges Sekret, neues Infiltrat. Material gewinnen, dann Antibiotikum.</li>
<li><b>Später:</b> Delir, Muskelschwäche, Druckstellen; bei langer Beatmung Tracheotomie erwägen.</li></ul>
<p class="kt"><b>Merke:</b> Sättigungsabfall unter Beatmung: 100 % Sauerstoff, Beutel, dann DOPES. Ein Spannungspneumothorax wird klinisch erkannt und sofort entlastet.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Klinik und BGA → hypoxämisch oder hyperkapnisch → Patientenwille → NIV oder Intubation → Grundeinstellung → Kontrolle nach 30 Minuten → Ursache behandeln → täglich entwöhnen.</p>
<p><b>Gern gefragt:</b></p>
<ul><li>„Wann beatmen Sie nicht-invasiv, und wann auf keinen Fall?“</li>
<li>„Wie stellen Sie das Gerät ein?“ Nennen Sie das Wort <b>Idealgewicht</b>.</li>
<li>„Das CO₂ ist zu hoch, was ändern Sie?“ Atemminutenvolumen, nicht Sauerstoff.</li>
<li>„Woran erkennen Sie die richtige Tubuslage?“ Kapnographie zuerst.</li></ul>
<p><b>Häufige Fehler:</b> NIV bei Ileus, erfolglose NIV stundenlang weiterführen, Tidalvolumen nach dem gewogenen Gewicht, Patientenwillen vergessen.</p>
<p class="kt"><b>Merke:</b> Beginnen Sie mit: „Ich beurteile zuerst, ob ein Sauerstoff- oder ein CO₂-Problem vorliegt.“ Daraus folgt der Rest der Antwort.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AMV</dt><dd>Atemminutenvolumen</dd><dt>ARDS</dt><dd>akutes Lungenversagen (Acute Respiratory Distress Syndrome)</dd><dt>ASB</dt><dd>Assisted Spontaneous Breathing, Druckunterstützung</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BGB</dt><dd>Bürgerliches Gesetzbuch</dd><dt>BIPAP</dt><dd>Biphasic Positive Airway Pressure</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CPAP</dt><dd>Continuous Positive Airway Pressure</dd><dt>DOPES</dt><dd>Dislokation, Obstruktion, Pneumothorax, Equipment, Stacking</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>etCO₂</dt><dd>endtidales Kohlendioxid</dd><dt>FiO₂</dt><dd>inspiratorische Sauerstofffraktion</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>I:E</dt><dd>Verhältnis von Einatem- zu Ausatemzeit</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>NIV</dt><dd>nicht-invasive Beatmung (Ventilation)</dd><dt>PaCO₂</dt><dd>arterieller Kohlendioxidpartialdruck</dd><dt>PaO₂</dt><dd>arterieller Sauerstoffpartialdruck</dd><dt>PCV</dt><dd>druckkontrollierte Beatmung</dd><dt>PEEP</dt><dd>positiver endexspiratorischer Druck</dd><dt>SIMV</dt><dd>synchronisierte intermittierende mandatorische Beatmung</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd><dt>VAP</dt><dd>beatmungsassoziierte Pneumonie</dd><dt>VCV</dt><dd>volumenkontrollierte Beatmung</dd><dt>VT</dt><dd>Tidalvolumen</dd></dl>` }
  ],
  summary: [
    { h: 'Indikationen', points: [
      'Hypoxämisches Versagen (Oxygenierungsstörung, „Lungenversagen“): PaO₂ < 60 mmHg trotz O₂ – z. B. Pneumonie, ARDS, Lungenödem',
      'Hyperkapnisches Versagen (Ventilationsversagen, „Atempumpenversagen“): PaCO₂ > 45–50 mmHg mit respiratorischer Azidose (pH < 7,35) – z. B. COPD-Exazerbation, neuromuskuläre Erkrankung, Sedativa',
      'Klinische Warnzeichen: Atemfrequenz > 30/min, Einsatz der Atemhilfsmuskulatur, paradoxe Atmung, Erschöpfung, Vigilanzminderung',
      'Weitere Indikationen: fehlende Schutzreflexe bzw. Koma (GCS ≤ 8), Reanimation, Allgemeinanästhesie, Schock mit hoher Atemarbeit'
    ] },
    { h: 'Parameter & Grundeinstellung', points: [
      'Tidalvolumen (VT) 6–8 ml/kg Standard- bzw. Idealgewicht (nach Größe und Geschlecht, nicht nach tatsächlichem Gewicht), bei ARDS um 6 ml/kg (4–8)',
      'Plateaudruck ≤ 30 cmH₂O, Driving Pressure (Plateau − PEEP) bei ARDS möglichst ≤ 14 cmH₂O; 1 mbar ≈ 1 cmH₂O',
      'PEEP ≥ 5 cmH₂O (verhindert Alveolarkollaps, verbessert Oxygenierung); bei ARDS höher nach FiO₂/PEEP-Tabelle; Nachteil: venöser Rückstrom und HZV ↓',
      'Atemfrequenz 12–16/min (bei Lungenversagen höher, z. B. 20/min); I:E normal 1:2; FiO₂ so niedrig wie möglich',
      'Atemminutenvolumen = VT × AF (ca. 6–8 l/min) bestimmt die CO₂-Elimination; Oxygenierung wird über FiO₂ und PEEP (mittleren Atemwegsdruck) gesteuert'
    ] },
    { h: 'Beatmungsformen', points: [
      'Kontrolliert (Gerät übernimmt alles): volumenkontrolliert (VCV: VT fest, Druck resultiert → Druckbegrenzung einstellen, Barotraumagefahr bei schlechter Compliance) oder druckkontrolliert (PCV: Druck fest, VT resultiert → Volumen überwachen)',
      'Assistiert/augmentiert: SIMV (mandatorische Hübe plus Spontanatmung), BIPAP (Spontanatmung auf zwei Druckniveaus jederzeit möglich), APRV',
      'Spontanatmung mit Unterstützung: CPAP (nur PEEP), CPAP/ASB bzw. Pressure Support (Druckunterstützung, vom Patienten getriggert, z. B. Flowtrigger 2–3 l/min)',
      'Ziel ist so früh wie möglich ein spontanatmungsnaher Modus (erhält Zwerchfellfunktion, weniger Sedierung)'
    ] },
    { h: 'Nicht-invasive Beatmung (NIV)', points: [
      'Über dicht sitzende Mund-Nasen- oder Gesichtsmaske bzw. Helm; Voraussetzung: Spontanatmung, möglichst wacher, kooperativer Patient mit erhaltenen Schutzreflexen',
      'Beste Indikationen: hyperkapnische COPD-Exazerbation (pH < 7,35, PaCO₂ > 45 mmHg) und kardiogenes Lungenödem (CPAP) – senken Intubationsrate und Sterblichkeit',
      'Weitere: Entwöhnung nach Extubation bei Hyperkapnie, postoperativ, immunsupprimierte Patienten',
      'Absolute Kontraindikationen: fehlende Spontanatmung oder Schnappatmung, Atemwegsverlegung, Ileus oder GI-Blutung, Koma ohne CO₂-Ursache; relative: CO₂-Koma, schwere Agitation, massiver Sekretverhalt, pH < 7,1, instabiler Kreislauf; Erfolgskontrolle nach 1–2 h (BGA), bei Versagen nicht verzögert intubieren',
      'Bei hypoxämischem Versagen ohne Hyperkapnie ist High-Flow-Sauerstoff über Nasenbrille (HFNC) eine Alternative'
    ] },
    { h: 'Überwachung, ARDS & Weaning', points: [
      'Monitoring: SpO₂, Kapnographie (etCO₂ ca. 35–45 mmHg), Spitzen- und Plateaudruck, VT/AMV, Kurven, BGA (PaO₂, PaCO₂, pH); Klinik: seitengleiche Belüftung, Thoraxexkursion, Schwitzen, Unruhe',
      'SpO₂-Ziel meist 92–96 %, bei Hyperkapnierisiko (COPD, Adipositas-Hypoventilation) 88–92 %',
      'ARDS (Berlin-Definition, Horovitz-Quotient PaO₂/FiO₂ ≤ 300 mmHg unter PEEP ≥ 5): lungenprotektive Beatmung, bei PaO₂/FiO₂ < 150 mmHg Bauchlage für mind. 16 h/d; ECMO als Rettungstherapie',
      'Weaning: tägliche Sedierungspause und Spontanatmungsversuch (30–120 min mit niedriger Druckunterstützung bzw. T-Stück); Extubation bei wachem Patienten mit Schutzreflexen, ausreichender Oxygenierung (FiO₂ ≤ 0,4) und stabilem Kreislauf'
    ] },
    { h: 'Komplikationen & Prüfungsfallen', points: [
      'Beatmungsinduzierter Lungenschaden: Volutrauma, Barotrauma (Pneumothorax), Atelektrauma, Sauerstofftoxizität',
      'Ventilatorassoziierte Pneumonie (VAP): Prävention durch Oberkörperhochlagerung möglichst ≥ 40°, Cuffdruckkontrolle, Mundpflege, Sedierungspause, frühe Extubation',
      'Hämodynamik: Überdruckbeatmung und PEEP senken den venösen Rückstrom → Hypotonie, besonders bei Hypovolämie',
      'Plötzliche Verschlechterung des Beatmeten → DOPES: Dislokation des Tubus, Obstruktion (Sekret, Abknicken), Pneumothorax, Equipment-Fehler, Stacking (Air-Trapping bei COPD)',
      'Falle: Tidalvolumen nach Idealgewicht, nicht nach Körpergewicht berechnen',
      'Falle: Hohe PaCO₂ korrigiert man über das Atemminutenvolumen, nicht über die FiO₂'
    ] }
  ],
  updates: [
    { text: 'Quelle gibt als Ziel-SpO₂ 95–99 % an; heute wird Hyperoxie vermieden: Ziel meist 92–96 %, bei Hyperkapnierisiko 88–92 %.', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 020-021, 2021); S3-Leitlinie Invasive Beatmung (AWMF 001-021, 2025)' },
    { text: 'Bei ARDS zusätzlich Bauchlagerung für mindestens 16 h/d bei PaO₂/FiO₂ < 150 mmHg.', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 001-021, 2025); ESICM 2023' },
    { text: 'Oberkörperhochlagerung bei Intubierten jetzt möglichst ≥ 40° (vorher ≥ 30°), wenn Kreislauf und Haut es zulassen; dazu ein ganzes Maßnahmenbündel gegen VAP.', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 001-021, 2025)' },
    { text: 'Driving Pressure bei ARDS: Ziel jetzt ≤ 14 cmH₂O (Fassung 2017: ≤ 15 cmH₂O).', ref: 'S3-Leitlinie Invasive Beatmung (AWMF 001-021, 2025)' },
    { text: 'Quelle nennt als Beatmungsindikation eine Sättigung < 60 % und PaO₂ < 50 mmHg. So lange wartet man nicht: Hypoxämisches Versagen beginnt bei PaO₂ < 60 mmHg (SpO₂ etwa < 90 %), und NIV ist bei Hyperkapnie schon ab pH < 7,35 angezeigt.', ref: 'S2k-Leitlinie Nichtinvasive Beatmung (AWMF 020-004, 2023)' },
    { text: 'Koma ist keine pauschale Kontraindikation für NIV mehr: Beim CO₂-bedingten Koma ist ein kurzer Versuch unter Intubationsbereitschaft möglich. Bessert sich der Patient nicht rasch, wird intubiert.', ref: 'S2k-Leitlinie Nichtinvasive Beatmung (AWMF 020-004, 2023)' }
  ],
  fall: {
    titel: 'Vom Lungenödem zur Beatmung und zurück',
    grund: 'Herr M., 63 Jahre, wird nachts mit schwerster Atemnot vom Rettungsdienst in die Notaufnahme gebracht.',
    anamnese: 'Triage „rot“, Sie rufen sofort den Oberarzt dazu. Kurze Fragen, der Patient nickt oder antwortet mit einem Wort: „Kam es plötzlich?“ – ja, vor zwei Stunden im Liegen. „Haben Sie Schmerzen in der Brust?“ – nein. „Haben Sie eine Herzkrankheit?“ – ja, Herzschwäche und Bluthochdruck. „Haben Sie Ihre Tabletten genommen?“ – seit einer Woche nicht. „Haben Sie eine Patientenverfügung?“ – nein. „Dürfen wir Sie notfalls künstlich beatmen?“ – ja. Keine Allergien, letzte Mahlzeit vor fünf Stunden. Größe 178 cm, Gewicht 102 kg.',
    befunde: 'Sitzt aufrecht, schweißig, zyanotisch, spricht einzelne Wörter. RR 195/110 mmHg, HF 124/min, AF 36/min, SpO₂ 82 % ohne Sauerstoff, Temperatur 36,8 °C, GCS 15. Feuchte Rasselgeräusche bis zur Mitte beider Lungen, Halsvenen gestaut, Unterschenkelödeme.',
    diagnostik: 'BGA unter 15 l/min Sauerstoff: pH 7,31, PaCO₂ 49 mmHg, PaO₂ 56 mmHg, Laktat 2,9 mmol/l. EKG: Sinustachykardie, Linkshypertrophie, keine ST-Hebung. Ultraschall: viele B-Linien beidseits, eingeschränkte linke Kammer, kein Perikarderguss. Labor abgenommen: Troponin, NT-proBNP, Kreatinin, Elektrolyte, Blutbild. Eine Stunde später unter CPAP: Patient schläfrig (GCS 9), AF 14/min, pH 7,18, PaCO₂ 72 mmHg.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 63 Jahre, vorstellen, der sich mit plötzlicher schwerster Atemnot bei bekannter Herzinsuffizienz vorgestellt hat. Er hatte seine Medikamente eine Woche nicht genommen. Klinisch, sonographisch und in der BGA zeigte sich ein kardiogenes Lungenödem mit hypoxämischem Versagen bei Blutdruckentgleisung. Unter CPAP, Nitrat und Furosemid trübte er ein, das PaCO₂ stieg auf 72 mmHg. Ich werte das als Erschöpfung der Atempumpe und damit als Versagen der nicht-invasiven Therapie. Mit seinem vorher geäußerten Einverständnis wurde er intubiert und auf die Intensivstation übernommen.',
      diagnose: 'Akutes kardiogenes Lungenödem mit zunächst hypoxämischem, dann zusätzlich hyperkapnischem Atemversagen; Versagen der nicht-invasiven Beatmung. Auslöser: abgesetzte Medikamente mit Blutdruckentgleisung.',
      ddx: 'Pneumonie oder ARDS: Fieber, Infekt, Echo ohne Pumpschwäche. COPD-Exazerbation: Giemen und lange Ausatmung statt feuchter Rasselgeräusche. Lungenembolie: Lunge meist frei, rechtes Herz groß. Akuter Infarkt als Auslöser: EKG und Troponin wiederholen, denn er ändert das Vorgehen.',
      vorgehen: '1. Oberkörper hoch, Beine tief, Monitor, zwei Zugänge. 2. CPAP sofort, weil der Druck die Alveolen öffnet und das linke Herz entlastet. 3. BGA nach spätestens einer Stunde. 4. Befund: schläfrig, AF nur noch 14, CO₂ hoch. Die langsamere Atmung ist keine Besserung, sondern Erschöpfung. 5. Oberarzt entscheidet: Intubation durch das erfahrene Anästhesieteam, Noradrenalin bereit. 6. Kontrolle: CO₂-Kurve vorhanden, aber links leises Atemgeräusch, Tubus bei 27 cm. Tubus auf 23 cm zurückgezogen, danach beidseits belüftet, Röntgen bestätigt die Lage. 7. Dokumentiert werden Uhrzeit, Einverständnis, Tubustiefe, Einstellung und BGA; die Ehefrau wird angerufen.',
      therapie: 'Lungenödem: Furosemid 40 mg i. v., Nitrat bei hohem Blutdruck (nicht unter 90 mmHg systolisch). Beatmung: Idealgewicht 50 + 0,91 × (178 − 152,4) = rund 73 kg, also Tidalvolumen etwa 440–580 ml, gewählt 480 ml; Atemfrequenz 18/min wegen des hohen CO₂, PEEP 8 cmH₂O, FiO₂ 1,0, dann nach SpO₂ 92–96 % gesenkt. Plateaudruck 22 cmH₂O. BGA nach 30 Minuten: pH 7,33, PaCO₂ 48 mmHg. Am zweiten Tag wach, FiO₂ 0,35, Spontanatmungsversuch über 30 Minuten bestanden, Extubation und vorbeugend NIV für einige Stunden. Vor der Entlassung: Herzinsuffizienz-Medikamente neu einstellen, erklären, warum er sie nicht absetzen darf, Kontrolltermin im Arztbrief nennen.'
    }
  },
  bilder: [
    {titel: "Unterdruck oder Überdruck?", abschnitt: "2. Grundlagen", text: "Die hinterlegte Fläche ist die Einatmung. Blaugrün: Wer selbst atmet, zieht die Luft mit leichtem Unterdruck ein. Rot: Das Gerät drückt sie mit Überdruck hinein. Am Ende der Ausatmung fällt die rote Kurve nicht auf null, sondern bleibt auf dem PEEP. So bleiben die Alveolen offen.", svg: "<svg viewBox=\"0 0 444 240\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"8\" y=\"16\" text-anchor=\"start\" class=\"sm\">Druck in den Atemwegen (cmH₂O)</text><rect class=\"fp\" x=\"50\" y=\"30\" width=\"129\" height=\"164\"/><path class=\"mut thin\" d=\"M50 30 h129 v164 h-129 Z\"/><path class=\"ln\" d=\"M50 26 V196 M50 170 H430\"/><path class=\"ln\" d=\"M45 170 H50\"/><text x=\"41\" y=\"174\" text-anchor=\"end\" class=\"sm\">0</text><path class=\"ln\" d=\"M45 140 H50\"/><text x=\"41\" y=\"144\" text-anchor=\"end\" class=\"sm\">5</text><path class=\"ln\" d=\"M45 110 H50\"/><text x=\"41\" y=\"114\" text-anchor=\"end\" class=\"sm\">10</text><path class=\"ln\" d=\"M45 80 H50\"/><text x=\"41\" y=\"84\" text-anchor=\"end\" class=\"sm\">15</text><path class=\"ln\" d=\"M45 50 H50\"/><text x=\"41\" y=\"54\" text-anchor=\"end\" class=\"sm\">20</text><path class=\"mut dash\" d=\"M50 140 H430\"/><text x=\"426\" y=\"135\" text-anchor=\"end\" class=\"sm tmut\">PEEP 5</text><path class=\"bad\" d=\"M50 140 L96.0 50 Q100.6 68 114.39999999999999 68 H178.79999999999998 C192.6 122 215.6 140 261.6 140 H418\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M50 170 C86.80000000000001 194 142 194 178.79999999999998 170 C215.6 146 261.6 152 326 170 H418\" style=\"stroke-width:3\"/><text x=\"114.39999999999999\" y=\"42\" text-anchor=\"middle\" class=\"sm\">Einatmung</text><text x=\"289.20000000000005\" y=\"42\" text-anchor=\"middle\" class=\"sm\">Ausatmung</text><text x=\"211.0\" y=\"84\" text-anchor=\"start\" class=\"b tbad\">Gerät: Überdruck</text><text x=\"211.0\" y=\"188\" text-anchor=\"start\" class=\"b tac\">selbst geatmet: Unterdruck</text><path class=\"ln\" d=\"M50 196 v6\"/><text x=\"50\" y=\"216\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln\" d=\"M142 196 v6\"/><text x=\"142\" y=\"216\" text-anchor=\"middle\" class=\"sm\">1</text><path class=\"ln\" d=\"M234 196 v6\"/><text x=\"234\" y=\"216\" text-anchor=\"middle\" class=\"sm\">2</text><path class=\"ln\" d=\"M326 196 v6\"/><text x=\"326\" y=\"216\" text-anchor=\"middle\" class=\"sm\">3</text><path class=\"ln\" d=\"M418 196 v6\"/><text x=\"418\" y=\"216\" text-anchor=\"middle\" class=\"sm\">4</text><path class=\"ln\" d=\"M50 196 H430\"/><text x=\"240\" y=\"232\" text-anchor=\"middle\" class=\"sm tmut\">Zeit in Sekunden</text></svg>"}
  ],
  notes: {
    'Hypoxämisches Versagen': 'Die Lunge bringt nicht genug Sauerstoff ins Blut (Gasaustausch gestört), CO₂ ist oft normal oder sogar niedrig. Typisch bei Pneumonie oder Lungenödem.',
    'Hyperkapnisches Versagen': 'Die „Atempumpe“ (Atemzentrum, Nerven, Muskeln, Brustkorb) schafft es nicht, genug Luft zu bewegen. CO₂ staut sich, das Blut wird sauer.',
    'respiratorischer Azidose': 'Übersäuerung des Blutes durch angestautes CO₂ (CO₂ bildet mit Wasser Kohlensäure). pH unter 7,35 zeigt, dass die Niere es nicht mehr ausgleichen konnte.',
    'neuromuskuläre Erkrankung': 'Erkrankung von Nerven oder Muskeln (z. B. Guillain-Barré, Myasthenie, ALS), die auch die Atemmuskulatur schwächt.',
    'Atemhilfsmuskulatur': 'Hals- und Schultermuskeln, die nur bei großer Atemnot mitarbeiten. Ihr Einsatz zeigt, dass der Patient am Limit atmet.',
    'paradoxe Atmung': 'Beim Einatmen zieht sich der Bauch ein statt sich vorzuwölben, weil das erschöpfte Zwerchfell nach oben gesogen wird. Warnzeichen für drohendes Atemversagen.',
    'Vigilanzminderung': 'Verminderte Wachheit. Kann Folge von CO₂-Anstieg oder Hypoxie sein und gefährdet den Schutz der Atemwege.',
    'Schutzreflexe': 'Husten- und Schluckreflex, die die Atemwege vor Aspiration schützen. Fehlen sie, muss der Atemweg gesichert werden.',
    'Tidalvolumen': 'Atemzugvolumen: Luftmenge pro Atemzug. Zu große Volumina überdehnen die Lunge und schädigen sie.',
    'Idealgewicht': 'Aus Körpergröße und Geschlecht berechnetes Gewicht. Die Lungengröße hängt von der Größe ab, nicht vom Körperfett – ein schwerer Patient hat keine größere Lunge.',
    'Plateaudruck': 'Druck in den Alveolen am Ende der Einatmung, gemessen während einer kurzen Pause ohne Luftstrom. Über 30 cmH₂O steigt das Risiko für Lungenschäden.',
    'Driving Pressure': 'Plateaudruck minus PEEP: der Druck, der die Lunge bei jedem Atemzug tatsächlich dehnt. Je höher, desto mehr mechanischer Stress für das Lungengewebe.',
    'Alveolarkollaps': 'Zusammenfallen der Lungenbläschen am Ende der Ausatmung. Kollabierte Alveolen nehmen nicht am Gasaustausch teil; wiederholtes Öffnen und Schließen schädigt sie.',
    'FiO₂/PEEP-Tabelle': 'Tabelle, die für jede Sauerstoffkonzentration einen passenden PEEP vorgibt. Bei ARDS steigert man beide gemeinsam, um die Lunge offen zu halten.',
    'venöser Rückstrom': 'Blut fließt aus den Venen zum rechten Herzen zurück. Überdruck im Brustkorb behindert diesen Rückfluss und senkt so das Herzzeitvolumen.',
    'I:E': 'Verhältnis von Einatem- zu Ausatemzeit. Normal 1:2; bei COPD verlängert man die Ausatmung, damit die Luft vollständig hinauskommt.',
    'Atemminutenvolumen': 'Luftmenge pro Minute (Atemzugvolumen × Atemfrequenz). Bestimmt, wie viel CO₂ abgeatmet wird.',
    'mittleren Atemwegsdruck': 'Durchschnittlicher Druck in den Atemwegen über den ganzen Atemzyklus. Je höher, desto mehr Alveolen bleiben offen und desto besser die Oxygenierung.',
    'volumenkontrolliert': 'Das Gerät gibt ein festes Atemzugvolumen ab; der Druck ergibt sich aus Lungensteifigkeit und Widerstand. Bei steifer Lunge kann er gefährlich hoch werden.',
    'Druckbegrenzung': 'Obergrenze, bei der das Gerät den Atemhub abbricht, um die Lunge vor zu hohem Druck zu schützen.',
    'Barotraumagefahr': 'Gefahr, dass hoher Beatmungsdruck Alveolen zerreißt – Luft tritt aus, z. B. als Pneumothorax.',
    'Compliance': 'Dehnbarkeit der Lunge: wie viel Volumen pro Druckanstieg hineinpasst. Niedrig bei ARDS, Fibrose oder Lungenödem (steife Lunge).',
    'druckkontrolliert': 'Das Gerät hält einen festen Druck; das Volumen ergibt sich daraus. Wird die Lunge steifer, sinkt das Volumen – deshalb Volumen überwachen.',
    'mandatorische Hübe': 'Pflichtatemzüge, die das Gerät garantiert abgibt, unabhängig davon, ob der Patient selbst atmet.',
    'Pressure Support': 'Druckunterstützung: Der Patient startet jeden Atemzug selbst, das Gerät hilft mit einem eingestellten Druck. Patient bestimmt Frequenz und Rhythmus.',
    'getriggert': 'Ausgelöst: Das Gerät erkennt den Einatemversuch des Patienten (Fluss- oder Druckänderung) und startet dann die Unterstützung.',
    'Flowtrigger': 'Das Gerät erkennt den Atemversuch an einem kleinen Luftstrom zum Patienten hin. Ein zu empfindlicher Trigger löst Fehlhübe aus, ein zu unempfindlicher erschöpft den Patienten.',
    'spontanatmungsnaher Modus': 'Beatmungsform, bei der der Patient selbst mitatmet. Das trainiert das Zwerchfell, das sonst nach wenigen Tagen Beatmung schwächer wird.',
    'Helm': 'Durchsichtige Haube über dem ganzen Kopf für NIV oder CPAP. Wird oft besser toleriert als eine dicht sitzende Maske.',
    'kardiogenes Lungenödem': 'Wasser in der Lunge durch Herzschwäche (Rückstau). CPAP drückt Flüssigkeit zurück, entlastet das linke Herz und verbessert die Oxygenierung.',
    'Entwöhnung': 'Schrittweises Abtrainieren der Beatmung (Weaning), bis der Patient wieder selbst ausreichend atmet.',
    'immunsupprimierte': 'Patienten mit geschwächter Abwehr. Eine Intubation erhöht bei ihnen das Risiko schwerer Infektionen, deshalb wird NIV bevorzugt versucht.',
    'Agitation': 'Starke Unruhe. Ein agitierter Patient toleriert die Maske nicht, die NIV scheitert.',
    'High-Flow-Sauerstoff': 'Erwärmter, befeuchteter Sauerstoff mit sehr hohem Fluss (bis 60 l/min) über Nasenbrille. Gibt eine genaue FiO₂, spült CO₂ aus dem Rachen und erzeugt einen kleinen PEEP.',
    'Spitzen- und Plateaudruck': 'Spitzendruck = höchster Druck während des Atemhubs (hängt auch vom Widerstand von Tubus und Bronchien ab). Plateaudruck = Druck in den Alveolen ohne Luftfluss.',
    'seitengleiche Belüftung': 'Beide Lungenhälften werden gleich belüftet. Einseitig fehlendes Atemgeräusch spricht z. B. für einen zu tief liegenden Tubus oder einen Pneumothorax.',
    'Hyperkapnierisiko': 'Gefahr, dass CO₂ ansteigt, z. B. bei COPD. Zu viel Sauerstoff kann es bei diesen Patienten weiter erhöhen.',
    'Adipositas-Hypoventilation': 'Bei starkem Übergewicht drückt die Masse auf Brustkorb und Zwerchfell, der Patient atmet zu flach und CO₂ steigt.',
    'Berlin-Definition': 'Internationale ARDS-Definition: Beginn innerhalb 1 Woche, beidseitige Verschattungen im Röntgen, nicht allein durch Herzversagen erklärbar, Schweregrad nach PaO₂/FiO₂ unter PEEP.',
    'Horovitz-Quotient': 'PaO₂ geteilt durch FiO₂ (als Dezimalzahl). Zeigt, wie gut die Lunge Sauerstoff aufnimmt, unabhängig von der eingestellten Konzentration; normal über 400 mmHg.',
    'lungenprotektive Beatmung': 'Beatmung, die die Lunge schont: kleines Atemzugvolumen (6 ml/kg Idealgewicht), Plateaudruck ≤ 30 cmH₂O, ausreichender PEEP.',
    'Bauchlage': 'In Bauchlage werden die hinteren, schweren Lungenabschnitte besser belüftet. Belüftung und Durchblutung passen besser zusammen, die Oxygenierung steigt und die Sterblichkeit sinkt.',
    'Rettungstherapie': 'Letzte Behandlungsoption, wenn alle anderen Maßnahmen versagen.',
    'Sedierungspause': 'Tägliches Absetzen der Beruhigungsmittel, um zu prüfen, ob der Patient wach wird und selbst atmen kann. Verkürzt die Beatmungsdauer.',
    'Spontanatmungsversuch': 'Test, ob der Patient mit wenig oder keiner Unterstützung allein atmen kann, bevor man extubiert.',
    'T-Stück': 'T-förmiger Aufsatz am Tubus, über den der Patient ohne Maschinenunterstützung mit Sauerstoff atmet.',
    'Volutrauma': 'Lungenschaden durch Überdehnung bei zu großem Atemzugvolumen.',
    'Atelektrauma': 'Lungenschaden durch wiederholtes Kollabieren und Wiederöffnen von Alveolen bei zu niedrigem PEEP.',
    'Sauerstofftoxizität': 'Hohe Sauerstoffkonzentrationen über längere Zeit bilden Sauerstoffradikale, die Lungengewebe schädigen.',
    'Oberkörperhochlagerung': 'Erhöhter Oberkörper verringert den Rückfluss von Magensaft in die Atemwege und damit Aspiration und Pneumonie.',
    'Cuffdruckkontrolle': 'Der Cuff (Blockmanschette am Tubus) dichtet die Luftröhre ab. Zu wenig Druck lässt Sekret vorbeilaufen, zu viel schädigt die Schleimhaut; Ziel ca. 20–30 cmH₂O.',
    'Dislokation': 'Verrutschen des Tubus, z. B. in die Speiseröhre oder zu tief in einen Hauptbronchus.',
    'Stacking': '„Aufstapeln“ von Luft: Der Patient kann vor dem nächsten Atemzug nicht vollständig ausatmen. Druck in der Lunge steigt, Kreislauf und Belüftung verschlechtern sich.',
    'Air-Trapping': 'Gefangene Luft in der Lunge durch zu kurze Ausatemzeit, typisch bei COPD oder Asthma.',
    'Equipment-Fehler': 'Defekt an Beatmungsgerät, Schläuchen oder Sauerstoffversorgung. Im Zweifel Patient vom Gerät nehmen und mit dem Beutel beatmen.',
    'AF': 'Atemfrequenz: Atemzüge pro Minute.',
    'AMV': 'Atemminutenvolumen: Luftmenge pro Minute = Tidalvolumen × Atemfrequenz.',
    'APRV': 'Airway Pressure Release Ventilation: lange Phase mit hohem Druck und kurzen Druckentlastungen; der Patient kann jederzeit spontan atmen. Hält die Lunge offen.',
    'ARDS': 'Acute Respiratory Distress Syndrome: akutes Lungenversagen mit undichten Lungenkapillaren und beidseitigem Lungenödem, ausgelöst z. B. durch Pneumonie, Sepsis oder Trauma.',
    'ASB': 'Assisted Spontaneous Breathing: Druckunterstützung jedes spontanen Atemzugs, entspricht Pressure Support.',
    'BGA': 'Blutgasanalyse: misst PaO₂, PaCO₂, pH und Base Excess. Zeigt, ob die Beatmung genug Sauerstoff bringt und CO₂ entfernt.',
    'BIPAP': 'Biphasic Positive Airway Pressure: Beatmung mit Wechsel zwischen zwei Druckniveaus; der Patient kann auf beiden Niveaus spontan atmen.',
    'COPD': 'Chronic Obstructive Pulmonary Disease: chronisch verengte Atemwege, meist durch Rauchen. Ausatmung erschwert, Neigung zu CO₂-Anstieg.',
    'CO₂-Elimination': 'Abatmung von Kohlendioxid. Hängt vom Atemminutenvolumen ab, nicht von der Sauerstoffkonzentration.',
    'CPAP': 'Continuous Positive Airway Pressure: ständiger positiver Druck in den Atemwegen bei Spontanatmung. Hält Alveolen offen, gibt aber keine zusätzliche Atemhilfe.',
    'DOPES': 'Merkhilfe bei plötzlicher Verschlechterung unter Beatmung: Dislokation, Obstruktion, Pneumothorax, Equipment, Stacking.',
    'ECMO': 'Extrakorporale Membranoxygenierung: Blut wird außerhalb des Körpers mit Sauerstoff angereichert und von CO₂ befreit. Überbrückt schwerstes Lungenversagen.',
    'FiO₂': 'Inspiratorische Sauerstofffraktion: Sauerstoffanteil der eingeatmeten Luft, 0,21 (Raumluft) bis 1,0 (100 %).',
    'GCS': 'Glasgow Coma Scale: Bewusstseinsskala von 3 bis 15 Punkten. Bei ≤ 8 sind die Schutzreflexe unsicher.',
    'GI-Blutung': 'Blutung im Verdauungstrakt (gastrointestinal). Gegen NIV, weil Blut und Erbrochenes über die Maske aspiriert werden können.',
    'HFNC': 'High-Flow Nasal Cannula: High-Flow-Sauerstoff über Nasenbrille.',
    'HZV': 'Herzzeitvolumen: Blutmenge, die das Herz pro Minute pumpt.',
    'NIV': 'Nicht-invasive Ventilation: Beatmung über Maske oder Helm ohne Tubus. Vermeidet Komplikationen der Intubation wie Pneumonie.',
    'PCV': 'Pressure Controlled Ventilation: druckkontrollierte Beatmung.',
    'PEEP': 'Positive End-Expiratory Pressure: Überdruck, der am Ende der Ausatmung in der Lunge bleibt. Hält Alveolen offen und verbessert die Oxygenierung.',
    'PaCO₂': 'Arterieller CO₂-Partialdruck, normal 35–45 mmHg. Zeigt, wie gut die Ventilation CO₂ abatmet.',
    'PaO₂': 'Arterieller Sauerstoffpartialdruck, normal etwa 80–100 mmHg. Zeigt, wie gut die Lunge Sauerstoff ins Blut bringt.',
    'SIMV': 'Synchronisierte intermittierende mandatorische Ventilation: Das Gerät gibt eine Mindestzahl Pflichthübe, abgestimmt auf die Atmung des Patienten, der dazwischen spontan atmen kann.',
    'SpO₂': 'Pulsoxymetrisch gemessene Sauerstoffsättigung des Blutes.',
    'VAP': 'Ventilator-Associated Pneumonia: Lungenentzündung, die frühestens 48 h nach Intubation unter Beatmung entsteht.',
    'VCV': 'Volume Controlled Ventilation: volumenkontrollierte Beatmung.',
    'VT': 'Tidalvolumen (Atemzugvolumen).',
    'cmH₂O': 'Zentimeter Wassersäule: Einheit für Beatmungsdrücke, praktisch gleich 1 mbar.',
    'etCO₂': 'Endtidales CO₂: CO₂-Gehalt am Ende der Ausatmung, gemessen per Kapnographie. Nähert sich dem arteriellen CO₂ an.',
    'BGB': 'Bürgerliches Gesetzbuch. § 630d regelt die Einwilligung: Kann ein Patient im Notfall nicht gefragt werden, darf nach seinem mutmaßlichen Willen behandelt werden.',
    'EKG': 'Elektrokardiogramm: zeigt Herzfrequenz und Rhythmus; läuft bei jeder Beatmung dauernd mit.',
    'ITS': 'Intensivstation: Station mit dauernder Überwachung, Beatmungsgeräten und hohem Personalschlüssel.',
    'RR': 'Blutdruck (nach Riva-Rocci), angegeben in mmHg.',
    'Trachealkanüle': 'Kurzer Schlauch, der durch einen Schnitt am Hals direkt in der Luftröhre liegt. Angenehmer als ein Tubus, wenn die Beatmung lange dauert.',
    'Tracheotomie': 'Schnitt am Hals mit Öffnung der Luftröhre, um eine Kanüle einzulegen. Weniger Sedierung nötig, Mundpflege und Entwöhnung werden leichter.',
    'Rapid Sequence Induction': 'Notfallnarkose bei vollem Magen: Narkosemittel und Muskelrelaxans schnell nacheinander, möglichst ohne Maskenbeatmung dazwischen, damit kein Mageninhalt in die Lunge gelangt.',
    'Kapnographie': 'Kurve des CO₂ in der Ausatemluft. Bleibt sie über mehrere Atemzüge bestehen, liegt der Tubus in den Atemwegen.',
    'Carina': 'Stelle, an der sich die Luftröhre in den rechten und linken Hauptbronchus teilt. Die Tubusspitze soll einige Zentimeter darüber liegen.',
    'Spitzendruck': 'Höchster Druck während der Einatmung. Er steigt auch, wenn nur Tubus oder Bronchien verengt sind.',
    'Bronchospasmus': 'Krampf der Bronchialmuskeln. Die Atemwege werden eng, das Ausatmen dauert länger, man hört Giemen.',
    'Intermediate Care': 'Überwachungsstation zwischen Normal- und Intensivstation (IMC), z. B. für NIV.',
    'Stridor': 'Pfeifendes Geräusch beim Einatmen durch eine Enge im Kehlkopf. Nach Extubation Zeichen einer Schwellung.',
    'Muskelrelaxans': 'Medikament, das die Muskeln vorübergehend lähmt, damit der Tubus sicher gelegt werden kann. Es macht nicht bewusstlos, deshalb immer mit Narkosemittel.',
    'mutmaßliche Wille': 'Das, was der Patient vermutlich entscheiden würde, wenn er könnte. Hinweise geben frühere Äußerungen und Angehörige.',
    'Oxygenierung': 'Aufnahme von Sauerstoff ins Blut. Man verbessert sie am Gerät vor allem mit mehr Sauerstoffanteil (FiO₂) und mehr PEEP. Kohlendioxid beeinflusst man dagegen über Frequenz und Atemzugvolumen.',
    'Hypoxämie': 'Zu wenig Sauerstoff im arteriellen Blut. Man erkennt sie an der niedrigen SpO₂ oder am niedrigen PaO₂ in der Blutgasanalyse. Zuerst Sauerstoff geben, dann die Ursache suchen.',
    'Einziehungen': 'Die Haut zwischen den Rippen oder über dem Schlüsselbein wird beim Einatmen nach innen gezogen. Das zeigt schwere Atemarbeit: Der Patient kann sich bald erschöpfen.'
  },
  flashcards: [
    { q: 'Welches Tidalvolumen stellt man bei lungenprotektiver Beatmung ein?', a: '6 ml/kg Idealgewicht (Standardeinstellung 6–8 ml/kg).' },
    { q: 'Wie hoch darf der Plateaudruck bei maschineller Beatmung höchstens sein?', a: '≤ 30 cmH₂O.' },
    { q: 'Womit steuert man am Beatmungsgerät, wie viel CO₂ abgeatmet wird?', a: 'Mit dem Atemminutenvolumen (Atemfrequenz × Tidalvolumen).' },
    { q: 'Womit steuert man am Beatmungsgerät die Oxygenierung?', a: 'Mit FiO₂ und PEEP.' },
    { q: 'Was unterscheidet volumenkontrollierte (VCV) und druckkontrollierte Beatmung (PCV)?', a: 'VCV: Volumen fest eingestellt, der Druck ergibt sich. PCV: Druck fest eingestellt, das Volumen ergibt sich.' },
    { q: 'Bei welchen zwei Krankheitsbildern ist die nicht-invasive Beatmung (NIV) klassisch angezeigt?', a: 'Hyperkapnische COPD-Exazerbation mit pH < 7,35 und kardiogenes Lungenödem.' },
    { q: 'Wann ist eine nicht-invasive Beatmung (NIV) absolut kontraindiziert?', a: 'Atem-/Kreislaufstillstand (fehlende Spontanatmung), Atemwegsverlegung, hohe Aspirationsgefahr bei GI-Blutung oder Ileus, Koma ohne CO₂-Ursache. Ein CO₂-Koma ist nur eine relative Kontraindikation.' },
    { q: 'Wofür steht DOPES beim beatmeten Patienten?', a: 'Dislokation, Obstruktion, Pneumothorax, Equipment, Stacking – Ursachen akuter Verschlechterung unter Beatmung.' },
    { q: 'Ab welchem Horovitz-Quotienten lagert man Patienten mit ARDS auf den Bauch?', a: 'PaO₂/FiO₂ < 150 mmHg.' },
    { q: 'Welches Verhältnis von Einatem- zu Ausatemzeit (I:E) ist bei Beatmung normal?', a: '1:2.' },
    { q: 'Woran erkennen Sie sicher, dass der Tubus in den Atemwegen liegt?', a: 'An der anhaltenden CO₂-Kurve (Kapnographie). Das Abhören beider Lungen prüft zusätzlich die Tiefe.' },
    { q: 'Warum kann der Blutdruck nach der Intubation fallen?', a: 'Überdruck senkt den venösen Rückstrom, Narkosemittel weiten die Gefäße. Bei Volumenmangel ist der Abfall stärker.' },
    { q: 'Warum ist ein „normales“ PaCO₂ bei schwerer Atemnot ein Warnzeichen?', a: 'Bei schneller Atmung müsste es niedrig sein. Steigt es auf normal, ermüdet die Atemmuskulatur.' },
    { q: 'Welches Idealgewicht und Tidalvolumen hat eine 165 cm große Frau bei Beatmung?', a: '45,5 + 0,91 × (165 − 152,4) ≈ 57 kg. Tidalvolumen 6–8 ml/kg also etwa 340–455 ml.' },
    { q: 'Beatmeter Patient: Spitzendruck hoch, Plateaudruck normal. Woran liegt es?', a: 'Am Widerstand der Atemwege: Sekret, abgeknickter Tubus oder Bronchospasmus.' },
    { q: 'Was hilft bei einer hyperkapnischen COPD-Exazerbation besser: CPAP oder nichtinvasive Beatmung (NIV) mit Druckhilfe?', a: 'NIV mit Druckhilfe. CPAP hält nur offen und nimmt den erschöpften Muskeln kaum Einatemarbeit ab.' },
    { q: 'Wie läuft ein Spontanatmungsversuch bei der Entwöhnung vom Beatmungsgerät ab?', a: '30 (bis 120) Minuten mit kleiner Druckhilfe oder T-Stück. Abbruch z. B. bei Atemfrequenz > 35/min, SpO₂ < 90 %, Schwitzen oder Angst.' },
    { q: 'Bei einem beatmeten Asthmatiker fällt der Blutdruck. Er atmet noch aus, wenn der nächste Hub kommt. Was tun Sie zuerst?', a: 'Vom Gerät abkoppeln und ausatmen lassen (Stacking). Danach Frequenz senken und Ausatemzeit verlängern. Pneumothorax ausschließen.' }
  ],
  pruefung: [
    { q: 'Wie stellen Sie das Beatmungsgerät nach der Intubation ein?', a: 'Ich wähle zum Beispiel eine druckkontrollierte Beatmung und stelle den Inspirationsdruck so ein, dass ein Tidalvolumen von 6–8 ml pro kg Idealgewicht resultiert. Den PEEP setze ich auf mindestens 5 cmH₂O, die Atemfrequenz auf etwa 12–16 pro Minute und das I:E auf 1:2. Die FiO₂ beginne ich hoch und reduziere sie nach Sättigung und BGA. Der Plateaudruck soll 30 cmH₂O nicht überschreiten. Danach kontrolliere ich Kapnographie, Auskultation und nach etwa 30 Minuten eine BGA.' },
    { q: 'Ein COPD-Patient kommt mit pH 7,28 und PaCO₂ 70 mmHg. Wie behandeln Sie die Atmung?', a: 'Es liegt eine akute hyperkapnische respiratorische Insuffizienz bei COPD-Exazerbation vor. Neben Bronchodilatatoren, Kortison und gegebenenfalls Antibiotikum beginne ich eine nicht-invasive Beatmung über eine Mund-Nasen-Maske, wenn der Patient wach und kooperativ ist. Den Sauerstoff titriere ich vorsichtig auf eine Sättigung von 88–92 %. Nach 1–2 Stunden kontrolliere ich die BGA; bessern sich pH und PaCO₂ nicht oder trübt der Patient ein, intubiere ich ohne Verzögerung.' },
    { q: 'Die Sättigung eines beatmeten Patienten fällt plötzlich ab. Was tun Sie?', a: 'Ich erhöhe sofort die FiO₂ auf 100 % und gehe nach dem DOPES-Schema vor. Ich prüfe Tubuslage und Kapnographie, sauge ab, um eine Obstruktion auszuschließen, und auskultiere seitengleich, um einen Pneumothorax zu erkennen. Im Zweifel trenne ich den Patienten vom Gerät und beatme mit dem Beutel, um einen Gerätefehler auszuschließen. Bei COPD denke ich an Air-Trapping und gebe Zeit zur Ausatmung.' },
    { q: 'Welche Formen des Atemversagens kennen Sie, und was folgt daraus für die Therapie?', a: 'Ich unterscheide das hypoxämische und das hyperkapnische Versagen. Beim hypoxämischen ist die Lunge krank, zum Beispiel durch Pneumonie oder Lungenödem, und der PaO₂ ist niedrig. Hier helfen Sauerstoff, High-Flow oder CPAP, also mehr FiO₂ und PEEP. Beim hyperkapnischen Versagen ist die Atempumpe erschöpft, das PaCO₂ steigt und der pH fällt. Dann braucht der Patient Unterstützung bei der Einatmung, zuerst meist über NIV. Bei Atemstillstand, fehlenden Schutzreflexen oder Versagen der Maske intubiere ich, sofern der Patient es wünscht.' },
    { q: 'Wann und wie entwöhnen Sie einen Patienten vom Beatmungsgerät?', a: 'Ich prüfe täglich, ob die Ursache gebessert und der Patient bereit ist: wach, kreislaufstabil, mit Hustenstoß, FiO₂ höchstens 0,4 und niedrigem PEEP. Dann folgt ein Spontanatmungsversuch über mindestens 30 Minuten mit kleiner Druckhilfe oder am T-Stück. Ich beobachte Atemfrequenz, Sättigung, Puls, Blutdruck und Anstrengung. Besteht er den Versuch und kann er Sekret abhusten, wird extubiert. Danach überwache ich ihn eng, achte auf Stridor und setze bei Risiko für CO₂-Anstieg direkt NIV ein. Scheitert der Versuch, lasse ich ihn ausruhen, suche die Ursache und wiederhole am nächsten Tag.' },
    { q: 'Wie erklären Sie einem wachen Patienten, dass er intubiert werden muss?', a: 'Ich setze mich zu ihm und spreche in kurzen, einfachen Sätzen: „Ihre Atemmuskeln sind sehr erschöpft, die Maske reicht nicht mehr aus.“ Ich erkläre: „Sie bekommen eine Narkose und spüren den Schlauch in der Luftröhre beim Einlegen nicht. Das Gerät atmet für Sie, während wir die Ursache behandeln.“ Ich nenne wichtige Risiken wie Blutdruckabfall, Lungenentzündung und Zahnschäden und sage, dass er vorübergehend nicht sprechen kann. Dann frage ich, ob er einverstanden ist, ob es eine Patientenverfügung gibt und wen ich informieren soll. Das Gespräch dokumentiere ich mit Uhrzeit.' }
  ],
  mcqs: [
    { q: 'Wie senken Sie bei einem beatmeten Patienten einen erhöhten PaCO₂?', options: ['FiO₂ erhöhen', 'PEEP erhöhen', 'Atemfrequenz oder Tidalvolumen erhöhen', 'I:E auf 1:4 verlängern'], answer: 2, explain: 'C richtig: CO₂-Elimination hängt vom Atemminutenvolumen ab. A falsch: FiO₂ beeinflusst die Oxygenierung. B falsch: PEEP verbessert vor allem die Oxygenierung. D falsch: ändert das AMV nicht direkt (hilft nur bei Air-Trapping).' },
    { q: '72-jährige Patientin, COPD, wach und kooperativ: pH 7,29, PaCO₂ 66 mmHg, SpO₂ 89 % unter 1 l/min Sauerstoff. Was ist nach der medikamentösen Therapie der nächste Schritt?', options: ['Sofort intubieren', 'NIV mit Druckunterstützung', 'Sauerstoff auf 10 l/min erhöhen', 'CPAP ohne Druckhilfe', 'Abwarten, BGA am nächsten Morgen'], answer: 1, explain: 'B richtig: pH < 7,35 mit hohem PaCO₂ bei wacher Patientin ist die klassische NIV-Indikation. A falsch: Intubation erst bei NIV-Versagen oder Kontraindikation, weil sie mehr Risiken hat. C falsch: 89 % liegt im Ziel 88–92 %; viel Sauerstoff kann das CO₂ steigern. D falsch: CPAP hält offen, entlastet die Pumpe aber kaum. E falsch: Kontrolle nach 1–2 Stunden, sonst übersehen Sie die Erschöpfung. Merkhilfe: CO₂-Problem = Druckhilfe.' },
    { q: 'Direkt nach der Intubation: CO₂-Kurve normal, rechts Atemgeräusch, links keines, Tubus bei 27 cm. Was tun Sie zuerst?', options: ['Tubus sofort ganz entfernen', 'Links eine Thoraxdrainage legen', 'Tubus zurückziehen und erneut abhören', 'PEEP auf 15 cmH₂O erhöhen'], answer: 2, explain: 'C richtig: Der Tubus liegt zu tief im rechten Hauptbronchus. Zurückziehen (Männer etwa 23 cm, Frauen 21 cm), dann erneut abhören. A falsch: Die CO₂-Kurve beweist die Lage in den Atemwegen. B falsch: Bei dieser Tiefe ist die Fehllage wahrscheinlicher; an einen Pneumothorax denken Sie, wenn es nach der Korrektur still bleibt oder der Kreislauf einbricht. D falsch: löst die Fehllage nicht. Merkhilfe: rechts ist steiler, dorthin rutscht der Tubus.' },
    { q: 'Mann, 170 cm groß, 120 kg schwer, keine ARDS-Zeichen. Welches Tidalvolumen stellen Sie ein?', options: ['etwa 250 ml', 'etwa 460 ml', 'etwa 720 ml', 'etwa 960 ml'], answer: 1, explain: 'B richtig: Idealgewicht rund 66 kg, mal 7 ml/kg = etwa 460 ml. A falsch: unter 4 ml/kg, das CO₂ würde steigen. C falsch: 6 ml/kg, aber mit dem echten Gewicht gerechnet. D falsch: 8 ml/kg des echten Gewichts, das überdehnt die Lunge stark. Merkhilfe: Die Lunge wächst mit der Größe, nicht mit dem Bauch.' },
    { q: 'Beatmeter Patient nach Anlage eines zentralen Venenkatheters: plötzlich SpO₂ 80 %, RR 70/40 mmHg, links kein Atemgeräusch, Halsvenen gestaut. Was tun Sie?', options: ['Röntgen-Thorax abwarten', 'Sedierung vertiefen', 'PEEP erhöhen', 'Sofortige Entlastung des Pleuraraums', 'Bronchoskopie anmelden'], answer: 3, explain: 'D richtig: Spannungspneumothorax, unter Überdruck lebensgefährlich, deshalb klinische Diagnose und sofort entlasten. A falsch: Das Bild kostet die Zeit, in der das Herz stillstehen kann. B falsch: senkt den Blutdruck weiter. C falsch: presst noch mehr Luft in den Pleuraspalt. E falsch: hilft bei Sekretpfropf, der keinen Schock mit gestauten Halsvenen erklärt. Merkhilfe: still, gestaut, Schock = entlasten.' },
    { q: 'Bei welchem Patienten ist NIV absolut kontraindiziert?', options: ['Kardiogenes Lungenödem, wach', 'COPD mit pH 7,30', 'Schläfriger COPD-Patient mit PaCO₂ 95 mmHg', 'Mechanischer Ileus mit Erbrechen und Atemnot', 'Zustand nach großer Bauchoperation mit leichter Hypoxämie'], answer: 3, explain: 'D richtig: Bei Ileus droht Erbrechen unter der Maske mit Aspiration, hier wird der Atemweg mit Tubus gesichert. A falsch: CPAP oder NIV ist hier empfohlen. B falsch: klassische Indikation. C falsch: Das CO₂-Koma ist nur relativ kontraindiziert, ein kurzer Versuch mit Intubationsbereitschaft ist möglich. E falsch: NIV-Versuch wird empfohlen, wenn sonst nichts dagegenspricht. Merkhilfe: voller Magen und Maske passen nicht zusammen.' }
  ]
});
