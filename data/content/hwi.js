STUDY_CONTENT.add({
  units: ['hwi'],
  title: 'Harnwegsinfekt und Pyelonephritis',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'S3-Leitlinie Epidemiologie, Diagnostik, Therapie, Prävention und Management unkomplizierter, bakterieller, ambulant erworbener Harnwegsinfektionen bei Erwachsenen (DGU/AWMF 043-044, Aktualisierung 2024)',
    'EAU Guidelines on Urological Infections (European Association of Urology 2025)',
    'DEGAM-Anwenderversion Harnwegsinfektionen, Addendum zur S3-Leitlinie (DEGAM 2025)'
  ],
  sources: ['Lernkarten S. 175–177', '444 S. 678–684', 'Innere Medizin in Frage und Antwort S. 70–71', 'Lehrbuch KP Medizin S. 46, 200', 'Last Minute Pharmakologie S. 187'],

  lecture: [
    { h: '1. Einführung', html: `<p>Zwei Frauen kommen am selben Morgen. Die erste sagt: „Es brennt beim Wasserlassen.“ Die zweite zittert vor Schüttelfrost und hält sich die Flanke. Beide haben einen Harnwegsinfekt (HWI). Warum geht nur eine nach Hause?</p>
<ul><li><b>Unterer HWI:</b> Blasenentzündung (Zystitis). Lästig, aber selten gefährlich.</li>
<li><b>Oberer HWI:</b> Nierenbeckenentzündung (Pyelonephritis). Bakterien im Nierengewebe können ins Blut gelangen.</li>
<li><b>Urosepsis:</b> lebensbedrohliche Organstörung durch den HWI.</li></ul>
<p class="kt"><b>Merke:</b> Fieber, Flankenschmerz oder klopfschmerzhaftes Nierenlager = Pyelonephritis. Brennen ohne Fieber = Zystitis.</p>` },
    { h: '2. Grundlagen', html: `<p>Urin fließt von der Niere über Harnleiter und Blase nach außen. Dieser Fluss schützt, denn er spült Keime weg.</p>
<ul><li><b>Weg der Keime:</b> Darmbakterien wandern über den Damm in die Harnröhre und steigen auf. Der Weg über das Blut ist selten.</li>
<li><b>Warum Frauen?</b> Die Harnröhre ist kurz und liegt nahe am After. Nach der Menopause fehlt Östrogen und damit die schützende Scheidenflora.</li>
<li><b>Erreger:</b> E. coli in etwa 70–80 %, dazu Klebsiellen, Proteus, Enterokokken. Bei jungen Frauen auch Staphylococcus saprophyticus.</li>
<li><b>Katheter und Krankenhaus:</b> eher Pseudomonas und ESBL-Bildner, deshalb andere Antibiotika.</li></ul>
<p class="kt"><b>Merke:</b> Fast jeder HWI steigt von außen auf. Häufigster Erreger ist E. coli aus dem eigenen Darm.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li>E. coli haftet mit feinen Härchen (Fimbrien) an der Blasenschleimhaut. Entzündung reizt die Blase.</li>
<li>Steigen die Keime weiter, entzündet sich das Nierengewebe. Die Nierenkapsel spannt: Flankenschmerz.</li>
<li>Staut sich der Urin, etwa durch einen Stein, vermehren sich Keime wie in einem Teich. Unter Druck gelangen sie ins Blut: Urosepsis.</li></ol>
<p><b>Unkompliziert oder kompliziert?</b> Die Einteilung bestimmt Diagnostik und Therapie:</p>
<table><tr><th>Unkompliziert</th><th>Kompliziert</th></tr>
<tr><td>gesunde Harnwege, keine wichtige Begleitkrankheit</td><td>Stau, Stein, Reflux, neurogene Blase, Katheter, Nierenschwäche, Immunsuppression, entgleister Diabetes</td></tr></table>
<p><span class="tag new">NEU</span> Die europäische Urologie-Leitlinie teilt seit 2025 anders ein: <b>lokalisiert</b> (nur Blase) oder <b>systemisch</b> (Fieber, Pyelonephritis, Prostatitis). Die deutsche S3-Leitlinie nutzt weiter „unkompliziert“.</p>
<p class="kt"><b>Merke:</b> Bakterien plus Harnstau ist gefährlich: Das Antibiotikum erreicht den gestauten Urin kaum. Ohne Abfluss keine Heilung.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Zeichen</th><th>Zystitis</th><th>Pyelonephritis</th></tr>
<tr><td>Brennen (Dysurie, Algurie)</td><td>ja</td><td>oft, kann fehlen</td></tr>
<tr><td>häufig kleine Mengen (Pollakisurie), imperativer Harndrang</td><td>ja: gereizte Blase meldet früh „voll“</td><td>möglich</td></tr>
<tr><td>Schmerz</td><td>über dem Schambein</td><td>Flanke, meist einseitig</td></tr>
<tr><td>Fieber über 38 °C, Schüttelfrost</td><td>nein</td><td>ja: Entzündung im ganzen Körper</td></tr>
<tr><td>Übelkeit, Erbrechen</td><td>nein</td><td>häufig</td></tr>
<tr><td>Blut im Urin</td><td>möglich</td><td>möglich</td></tr></table>
<p><b>Alte Menschen</b> sind oft nur verwirrt, stürzen oder essen nicht. Aber: Verwirrtheit plus positiver Stix beweist keinen HWI. Suchen Sie auch andere Ursachen.</p>
<p class="kt"><b>Merke:</b> Eine reine Zystitis macht kein Fieber. Fieber heißt: Niere, Prostata oder Blut sind beteiligt.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Brennt es beim Wasserlassen? Müssen Sie ständig zur Toilette?“</td><td>Zystitis</td></tr>
<tr><td>„Hatten Sie Fieber, Schüttelfrost oder Schmerzen in der Seite?“</td><td>Pyelonephritis</td></tr>
<tr><td>„Haben Sie Ausfluss oder Juckreiz in der Scheide?“</td><td>eher Scheideninfektion oder Geschlechtskrankheit</td></tr>
<tr><td>„Könnten Sie schwanger sein?“</td><td>andere Medikamente, immer Urinkultur</td></tr>
<tr><td>„Wie oft hatten Sie das im letzten Jahr?“</td><td>rezidivierend ab 2 in 6 oder 3 in 12 Monaten</td></tr>
<tr><td>„Haben Sie Nierensteine, Diabetes oder einen Katheter?“</td><td>komplizierter HWI</td></tr>
<tr><td>„Welche Antibiotika hatten Sie zuletzt? Sind Sie allergisch?“</td><td>Resistenz, Penicillinallergie</td></tr>
<tr><td>Mann: „Ist der Strahl schwächer? Tut der Damm weh?“</td><td>Prostatavergrößerung, Prostatitis</td></tr></table>
<p>Fragen Sie nach Sexualität sachlich und unter vier Augen: „Traten die Beschwerden nach dem Geschlechtsverkehr auf? Ich frage das alle Patientinnen.“</p>
<p class="kt"><b>Merke:</b> Fünf Pflichtfragen: Fieber, Flanke, Ausfluss, Schwangerschaft, frühere Infekte und Antibiotika.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte:</b> Temperatur, Puls, Blutdruck, Atemfrequenz, Bewusstsein. Atmung ab 22, systolisch bis 100 oder Verwirrtheit: an Sepsis denken.</li>
<li><b>Nierenlager klopfen:</b> Patient sitzt. Eine Hand flach unter die 12. Rippe legen, mit der Faust <b>leicht</b> daraufklopfen. Gesunde Seite zuerst, vorher ankündigen.</li>
<li><b>Bauch:</b> Druckschmerz über dem Schambein passt zur Zystitis. Eine prall tastbare Blase bedeutet Harnverhalt. Abwehrspannung spricht für eine andere Ursache.</li>
<li><b>Mann mit Fieber:</b> Prostata vom Enddarm aus vorsichtig tasten. Sehr schmerzhaft und geschwollen: Prostatitis. Nicht massieren, sonst droht Keimeinschwemmung ins Blut.</li></ol>
<p class="kt"><b>Merke:</b> Nierenlager immer beidseits und sanft klopfen. Einseitiger Klopfschmerz plus Fieber ist bis zum Gegenbeweis eine Pyelonephritis.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Wer braucht was?</b></p>
<table><tr><th>Situation</th><th>Untersuchung</th></tr>
<tr><td>junge Frau, typische Zystitis, kein Risiko</td><td>Gespräch genügt; Stix möglich, <b>keine Kultur</b></td></tr>
<tr><td>Mann, Schwangere, Rezidiv, Therapieversagen</td><td>Stix <b>und Urinkultur</b> vor dem Antibiotikum</td></tr>
<tr><td>Pyelonephritis</td><td>Urinkultur, Blutbild, CRP, Kreatinin, <b>Ultraschall</b></td></tr>
<tr><td>Verdacht auf Sepsis</td><td>zusätzlich 2 Blutkulturpaare, Laktat, Gerinnung</td></tr>
<tr><td>kein Ansprechen nach 72 Stunden</td><td>erneuter Ultraschall, dann CT mit Kontrastmittel: Abszess? Stein?</td></tr></table>
<ul><li><b>Stix lesen:</b> Leukozyten zeigen Entzündung. Nitrit entsteht durch Darmbakterien; negativ schließt nichts aus, denn Enterokokken und Staphylokokken bilden keines.</li>
<li><b>Kultur lesen:</b> Mit Beschwerden zählen schon 10³–10⁴ KBE/ml einer typischen Keimart. Mehrere Keime sprechen für Verunreinigung.</li>
<li><b>Leukozytenzylinder</b> im Sediment beweisen: Die Entzündung sitzt in der Niere.</li>
<li><b>Ultraschall:</b> Ein weites Nierenbecken bedeutet Stau und ändert alles – dann Urologie sofort.</li></ul>
<p class="kt"><b>Merke:</b> Kultur zuerst, dann Antibiotikum. Bei Sepsis darf die Abnahme die Therapie aber nicht verzögern.</p>
<p class="kt"><b>Merke:</b> Jede Pyelonephritis bekommt einen Ultraschall. Die eine Frage lautet: Staut sich der Urin?</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Asymptomatische Bakteriurie</b></td><td>Keime im Urin, aber keine Beschwerden → nicht behandeln</td></tr>
<tr><td><b>Scheideninfektion (Kolpitis)</b></td><td>Ausfluss, Juckreiz, Brennen eher außen</td></tr>
<tr><td><b>Urethritis</b> (Chlamydien, Gonokokken)</td><td>Ausfluss aus der Harnröhre, neue Partner, Kultur steril → PCR</td></tr>
<tr><td><b>Harnleiterstein</b></td><td>wellenförmige Kolik, unruhig, kein Fieber; mit Fieber: Notfall</td></tr>
<tr><td><b>Prostatitis</b></td><td>Mann, Fieber, Dammschmerz, druckschmerzhafte Prostata</td></tr>
<tr><td><b>Appendizitis, Adnexitis, Eileiterschwangerschaft</b></td><td>Schmerz im Unterbauch, Abwehrspannung; Schwangerschaftstest!</td></tr>
<tr><td><b>Pneumonie unten, Cholezystitis</b></td><td>Husten und Rasselgeräusche; Schmerz unter dem rechten Rippenbogen</td></tr>
<tr><td><b>Blasenkarzinom</b></td><td>Blut im Urin ohne Schmerz, Raucher, „Infekt“ heilt nie aus</td></tr></table>
<p class="kt"><b>Merke:</b> Hämaturie nach Ausheilung kontrollieren. Bleibt sie, muss die Urologie einen Tumor ausschließen.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Unkomplizierte Zystitis der Frau</b> – ein Mittel wählen:</p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Beachten</th></tr>
<tr><td><b>Fosfomycin-Trometamol</b></td><td>3 g einmal, abends nach dem Wasserlassen</td><td>Durchfall; nicht bei GFR unter 30</td></tr>
<tr><td><b>Pivmecillinam</b></td><td>400 mg 2–3× täglich, 3 Tage</td><td>nicht bei Penicillinallergie</td></tr>
<tr><td><b>Nitrofurantoin retard</b></td><td>100 mg 2× täglich, 5 Tage</td><td>nicht bei GFR unter 45, nicht am Ende der Schwangerschaft; selten Lungen- und Nervenschaden</td></tr>
<tr><td><b>Nitroxolin</b></td><td>250 mg 3× täglich, 5 Tage</td><td>färbt den Urin gelb; nicht bei GFR unter 30</td></tr></table>
<p><b>Ohne Antibiotikum?</b> Bei leichten Beschwerden ist Ibuprofen 400 mg bis 3× täglich möglich. Klären Sie auf: Beschwerden dauern länger, eine Pyelonephritis ist etwas häufiger (etwa 1,4 statt 0,2 %).</p>
<p><b>B. Pyelonephritis</b> – das Mittel muss ins Gewebe und Blut. Fosfomycin oral, Nitrofurantoin und Pivmecillinam reichen dafür nicht.</p>
<table><tr><th>Verlauf</th><th>Mittel und Dosis</th></tr>
<tr><td><b>leicht bis mittel, oral</b></td><td>Cefpodoxim 200 mg 2× täglich, 10 Tage<br>oder Ciprofloxacin 500–750 mg 2× täglich, 7–10 Tage<br>oder Levofloxacin 750 mg 1× täglich, 5 Tage</td></tr>
<tr><td><b>schwer, i. v.</b> (Erbrechen, Kreislauf instabil)</td><td>Ceftriaxon 2 g 1× täglich<br>oder Cefotaxim 2 g 3× täglich<br>Reserve: Piperacillin/Tazobactam 4,5 g 3× täglich</td></tr>
<tr><td><b>Verdacht auf ESBL</b></td><td>Meropenem 1 g 3× täglich</td></tr></table>
<ul><li><b>Umstellen auf Tabletten:</b> wenn Fieber fällt, Patient trinkt und der Keim empfindlich ist. Gesamtdauer 1–2 Wochen.</li>
<li><b>Fluorchinolone:</b> nur bei lokaler Resistenz unter 10 %. Risiken: Sehnenriss, Aortenaneurysma, QT-Verlängerung, Krampfanfall. Nicht in der Schwangerschaft.</li>
<li><b>Ceftriaxon:</b> nicht bei schwerer Betalaktam-Allergie; nie mit Calcium in derselben Leitung.</li>
<li><b>Dazu:</b> Paracetamol oder Metamizol, Flüssigkeit. Ibuprofen bei Pyelonephritis meiden: Es belastet die Niere.</li></ul>
<p><b>C. Besondere Gruppen:</b></p>
<ul><li><b>Schwangere:</b> Penicillin, Cephalosporin oder Fosfomycin; danach Kontrollkultur. Pyelonephritis: Aufnahme erwägen, Ceftriaxon.</li>
<li><b>Mann:</b> Zystitis etwa 7 Tage Pivmecillinam oder Nitrofurantoin; Pyelonephritis etwa 2 Wochen. Prostatitis braucht prostatagängige Mittel und länger.</li>
<li><b>Katheter:</b> nur mit Beschwerden behandeln. Katheter wechseln, Kultur aus dem neuen.</li></ul>
<p class="kt"><b>Merke:</b> Zystitis: Fosfomycin 3 g einmal oder Pivmecillinam 3 Tage – keine Fluorchinolone.</p>
<p class="kt"><b>Merke:</b> Pyelonephritis: oral Cefpodoxim oder Ciprofloxacin, schwer Ceftriaxon 2 g i. v. „Blasenmittel“ versagen in der Niere.</p>
<p class="kt"><b>Merke:</b> Bakterien ohne Beschwerden nicht behandeln, auch nicht bei Katheter, Diabetes oder Alter. Ausnahme: vor Eingriffen mit Schleimhautverletzung.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p><b>Hausarztpraxis:</b> Die Zystitis wird hier behandelt. Sagen Sie: „Kommen Sie wieder, wenn Fieber oder Flankenschmerz auftritt oder es nach drei Tagen nicht besser ist.“</p>
<p><b>Notaufnahme bei Pyelonephritis:</b></p>
<ol><li><b>Triage:</b> Pflege misst Vitalwerte und nimmt Mittelstrahlurin ab. Bei Frauen Schwangerschaftstest.</li>
<li><b>Sie:</b> Anamnese, Nierenlager, Blut, Kulturen, Ultraschall am Bett.</li>
<li><b>Aufnehmen</b> bei Erbrechen, Kreislaufproblem, Stau, Schwangerschaft, Einzelniere, Immunsuppression oder fehlender Versorgung zu Hause.</li>
<li><b>Erste Dosis Antibiotikum</b> noch in der Notaufnahme, Uhrzeit dokumentieren.</li>
<li><b>Oberarzt und Urologie sofort:</b> Fieber plus Harnstau, Hypotonie, Laktat erhöht, Anurie.</li>
<li><b>Visite nach 48–72 Stunden:</b> Fieber weg? Kultur da? Gezielt und schmaler behandeln.</li>
<li><b>Arztbrief:</b> Keim, Resistenzen, Antibiotikum mit letztem Einnahmetag, Ultraschallbefund, Kontrolle.</li></ol>
<p class="kt"><b>Merke:</b> Antibiotikum immer mit Enddatum anordnen und nach 48–72 Stunden mit dem Antibiogramm neu prüfen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Ein 70-Jähriger mit Prostatavergrößerung: 39,5 °C, Blutdruck 85/50 mmHg, verwirrt. Was zuerst? <b>Sepsis behandeln, nicht auf das Labor warten.</b></p>
<ol><li>Hilfe und Oberarzt rufen, Monitor, Sauerstoff bei niedriger Sättigung, zwei große Zugänge.</li>
<li>Blutkulturen und Urinkultur, Laktat.</li>
<li>Antibiotikum innerhalb einer Stunde, zum Beispiel Piperacillin/Tazobactam 4,5 g i. v.</li>
<li>Balancierte Vollelektrolytlösung, 30 ml/kg in den ersten 3 Stunden, nach Wirkung. Bleibt der Mitteldruck unter 65 mmHg: Noradrenalin.</li>
<li>Sofort Ultraschall. Harnverhalt: Katheter. Gestaute Niere: Harnleiterschiene oder Nephrostomie noch am selben Tag.</li></ol>
<ul><li><b>Nierenabszess:</b> Fieber bleibt trotz richtigem Antibiotikum → CT, je nach Größe Drainage.</li>
<li><b>Emphysematöse Pyelonephritis:</b> Gas in der Niere, meist bei Diabetes → Intensivstation, Urologie.</li>
<li><b>Langzeit:</b> Narben und Schrumpfniere, vor allem bei Reflux; Struvitsteine durch Proteus.</li></ul>
<p class="kt"><b>Merke:</b> Fieber plus Harnstau = urologischer Notfall. Antibiotikum in einer Stunde <b>und</b> Urin ableiten; den Stein erst später entfernen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>So antworten Sie der Reihe nach:</p>
<ol><li>Oben oder unten? Fieber, Flanke</li><li>Unkompliziert oder kompliziert?</li><li>Erreger: E. coli</li><li>Diagnostik: Stix, Kultur, Labor, Ultraschall</li><li>Therapie mit Mittel, Dosis und Dauer</li><li>Gefahr nennen: Stau und Urosepsis</li><li>Vorbeugung</li></ol>
<p><b>Vorbeugung bei Rezidiven, in dieser Reihenfolge:</b> mindestens 1,5 Liter trinken, nach dem Verkehr Wasser lassen, keine Spermizide. Nach der Menopause Östriol 0,5 mg vaginal. E.-coli-Lysat über 3 Monate. Erst zuletzt Antibiotika.</p>
<p><b>Typische Fallen:</b></p>
<ul><li>„Dauerkatheter, trüber Urin, kein Fieber?“ → Nicht behandeln.</li>
<li>„Nitrit negativ, also kein HWI?“ → Falsch.</li>
<li>„Schwangere: Urin routinemäßig auf Bakterien testen?“ → <span class="tag new">NEU</span> Laut S3-Leitlinie 2024 kein systematisches Screening mehr; Beschwerden immer behandeln.</li></ul>
<p class="kt"><b>Merke:</b> Guter Schlusssatz: „Ich unterscheide Blase und Niere, schließe einen Harnstau aus und behandle kurz, gezielt und nach Kultur.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>E. coli</dt><dd>Escherichia coli</dd><dt>ESBL</dt><dd>Extended-Spectrum-Beta-Laktamasen</dd><dt>GFR</dt><dd>glomeruläre Filtrationsrate</dd><dt>HWI</dt><dd>Harnwegsinfekt</dd><dt>KBE</dt><dd>koloniebildende Einheiten</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>QT</dt><dd>Zeit im EKG von der Erregung bis zur Erholung der Kammern</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Einteilung', points: [
      'Unterer HWI: Zystitis/Urethritis; oberer HWI: Pyelonephritis (Fieber, Flankenschmerz)',
      'Unkompliziert: keine relevanten anatomischen/funktionellen Anomalien, keine relevante Nierenfunktionsstörung oder Begleiterkrankung (Schwangerschaft, Diabetes mit instabiler Stoffwechsellage, Immunsuppression, Katheter, Obstruktion) – sonst kompliziert',
      'Rezidivierend: ≥ 2 Infekte in 6 Monaten oder ≥ 3 in 12 Monaten',
      'Asymptomatische Bakteriurie: Keimnachweis ohne Beschwerden – in der Regel nicht behandeln (Ausnahme: vor urologischen Eingriffen mit Schleimhautverletzung); auch in der Schwangerschaft kein systematisches Screening mehr (S3-Leitlinie 2024)',
      'Erreger: E. coli (ca. 70–80 %), Proteus mirabilis, Klebsiellen, Staphylococcus saprophyticus (junge Frauen), Enterokokken; Katheter/nosokomial: Pseudomonas, ESBL-Bildner'
    ] },
    { h: 'Risikofaktoren & Klinik', points: [
      'Weibliches Geschlecht (kurze Urethra), Geschlechtsverkehr („Honeymoon-Zystitis“), Spermizide, Postmenopause (Östrogenmangel), Schwangerschaft, Diabetes, Obstruktion (BPH, Steine), Dauerkatheter (häufigste Ursache nosokomialer HWI), Reflux, neurogene Blase',
      'Zystitis: Dysurie/Algurie, Pollakisurie, imperativer Harndrang, suprapubischer Schmerz, ggf. Hämaturie; kein Fieber',
      'Pyelonephritis: Fieber, Schüttelfrost, Flankenschmerz, klopfschmerzhaftes Nierenlager, Übelkeit; Zystitissymptome können fehlen',
      'Ältere/Kinder: atypisch (Verwirrtheit, Sturz, Bauchschmerzen, Erbrechen)'
    ] },
    { h: 'Diagnostik', points: [
      'Junge Frau mit typischer Klinik und ohne Risikofaktoren: Diagnose klinisch, Urinuntersuchung nicht zwingend',
      'Urinstix: Leukozyten, Nitrit (negativ bei Enterokokken/Staphylokokken), Erythrozyten; Mikroskopie/Sediment: Leukozytenzylinder → Pyelonephritis',
      'Urinkultur mit Antibiogramm bei Pyelonephritis, kompliziertem HWI, Männern, Schwangeren, Rezidiv, Therapieversagen; signifikant bei Symptomen ab ca. 10³–10⁴ KBE/ml, im Punktionsurin jeder Keim',
      'Pyelonephritis: Blutbild, CRP, Kreatinin, Sonographie der Nieren (vergrößerte Niere mit echoarmem Parenchym; Harnstau? Abszess?); bei Sepsisverdacht 2 Blutkulturpaare; CT/MRT bei Verdacht auf Abszess oder fehlender Besserung',
      'Uringewinnung bei Frauen: sauberer Mittelstrahlurin; bei unklarem oder kontaminiertem Befund Einmalkatheterurin',
      'Rezidive/komplizierter HWI: urologische Abklärung (Restharn, Steine, Reflux, Tumor; ggf. CT, Zystoskopie, Miktionszystourethrographie bei Kindern)',
      'Zystitis beim Mann: an Prostatitis denken (rektale Untersuchung schonend, keine Prostatamassage)'
    ] },
    { h: 'Therapie Zystitis', points: [
      'Unkompliziert (Frau, prämenopausal): Fosfomycin-Trometamol 3 g einmalig, Nitrofurantoin retard 100 mg 2×/d für 5 Tage, Pivmecillinam 400 mg 2–3×/d für 3 Tage, Nitroxolin 250 mg 3×/d für 5 Tage; Trimethoprim nur bei lokaler Resistenz < 20 %',
      'Bei leichten Beschwerden ist eine rein symptomatische Therapie (Ibuprofen) nach Aufklärung eine Option',
      'Fluorchinolone und Cephalosporine nicht für die unkomplizierte Zystitis (Resistenzen, Kollateralschäden, schwere Nebenwirkungen der Fluorchinolone)',
      'Schwangerschaft: Fosfomycin, Pivmecillinam oder Cephalosporin (z. B. Cefpodoxim); Fluorchinolone und Cotrimoxazol kontraindiziert; Kontrollkultur nach Therapie',
      'Mann: etwa 7 Tage (z. B. Pivmecillinam, Nitrofurantoin; bei Prostatabeteiligung prostatagängig, z. B. nach Antibiogramm)'
    ] },
    { h: 'Therapie Pyelonephritis & Urosepsis', points: [
      'Leicht–mittelschwer, oral: Ciprofloxacin 500–750 mg 2×/d für 7–10 Tage oder Levofloxacin 500–750 mg 1×/d für 5 Tage (bei lokaler Resistenz < 10 %), alternativ Cefpodoxim 200 mg 2×/d für 10 Tage',
      'Schwer (systemische Symptome, Erbrechen): stationär i. v. – Ceftriaxon 1–2 g/d, Cefotaxim, Ciprofloxacin, Piperacillin/Tazobactam; bei ESBL-Risiko Carbapenem; nach Besserung oral nach Antibiogramm, insgesamt 1–2 Wochen; Männer etwa 2 Wochen',
      'Supportiv: Flüssigkeit, Analgesie/Antipyrese (Paracetamol, Metamizol)',
      'Urosepsis: Blutkulturen, Antibiose innerhalb 1 h, Volumen, Fokus sanieren – Harnstau sofort entlasten (Ureterschiene/Nephrostomie), Katheter wechseln',
      'Schwangere Pyelonephritis: stationär, Cephalosporin (z. B. Ceftriaxon) i. v.; in der Schwangerschaft erlaubt: Penicilline, Cephalosporine, Fosfomycin; meiden: Fluorchinolone, Tetrazykline, Aminoglykoside, Trimethoprim/Cotrimoxazol (v. a. 1. Trimenon bzw. vor der Geburt)',
      'Cotrimoxazol (Sulfamethoxazol + Trimethoprim): doppelte Hemmung der Folsäuresynthese; Nebenwirkungen Exanthem bis Stevens-Johnson-Syndrom, Hyperkaliämie, Myelosuppression, Kreuzallergie mit anderen Sulfonamid-Abkömmlingen; Kernikterus beim Neugeborenen',
      'Fluorchinolone: renal eliminiert (außer Moxifloxacin), Ciprofloxacin schwach gegen Pneumokokken; Nebenwirkungen Sehnenruptur, QT-Verlängerung, Senkung der Krampfschwelle, Psychosyndrom, Dysglykämie, Aortenaneurysma'
    ] },
    { h: 'Prävention & Komplikationen', points: [
      'Mindestens 1,5 l/Tag trinken, Miktion nach Geschlechtsverkehr, keine Spermizide; postmenopausal vaginales Östriol',
      'Bei Rezidiven zuerst nicht-antibiotisch: orale Immunprophylaxe (E.-coli-Lysat), D-Mannose, ggf. Cranberry; Methenamin war laut S3-Leitlinie 2024 in Deutschland nicht verfügbar; dann antibiotische Langzeit- oder postkoitale Prophylaxe',
      'Komplikationen: Urosepsis, Nierenabszess, paranephritischer Abszess, emphysematöse Pyelonephritis (Diabetiker), chronische Pyelonephritis (Narben und Mikroabszesse, meist bei Reflux oder rezidivierenden Steinen; Reflux nach Ausheilung per Miktionszystourethrographie nachweisen) mit Schrumpfniere und CKD, Infektsteine (Proteus: Struvit), Prostatitis, Epididymitis',
      'Prüfungsfalle: Katheter-Bakteriurie ohne Symptome nicht behandeln; Fieber + Harnstau = urologischer Notfall'
    ] }
  ],

  updates: [
    { text: 'Lernkarten: „Bei Männern immer kompliziert“ – laut S3-Leitlinie können HWI bei sonst gesunden jüngeren Männern als unkompliziert behandelt werden; trotzdem Urinkultur und an Prostatitis denken.', ref: 'S3-Leitlinie HWI (AWMF 043-044)' },
    { text: 'Lernkarten: „Komplizierte Zystitis → Ciprofloxacin 10 Tage“ – Fluorchinolone sind wegen Nebenwirkungen (Sehnen, Aorta, ZNS; Rote-Hand-Brief) und Resistenzen keine Mittel der Wahl für die Zystitis.', ref: 'S3-Leitlinie HWI; BfArM 2019' },
    { text: 'Pyelonephritis-Therapiedauer verkürzt: bei leichtem bis mittlerem Verlauf 5–10 Tage (Levofloxacin 5, Ciprofloxacin 7–10, Cefpodoxim 10 Tage) statt pauschal 14 Tage. Jüngere Männer: etwa 2 Wochen.', ref: 'S3-Leitlinie HWI (AWMF 043-044, 2024)' },
    { text: 'Notiz aus 444: asymptomatische Bakteriurie in der Schwangerschaft behandeln – laut S3-Leitlinie soll dort nicht mehr systematisch danach gesucht werden; Schäden für das Kind sind nicht belegt.', ref: 'S3-Leitlinie HWI (AWMF 043-044, 2024)' },
    { text: 'Neue europäische Einteilung: lokalisierter HWI (nur Blase, kein Fieber) oder systemischer HWI (Fieber, Pyelonephritis, Prostatitis) statt „unkompliziert/kompliziert“. Die deutsche S3-Leitlinie verwendet die alte Einteilung weiter.', ref: 'EAU 2025' },
    { text: 'Notiz aus 444: „Signifikante Bakteriurie ab 10⁵ KBE/ml“ – bei symptomatischen Patientinnen gelten niedrigere Keimzahlen als signifikant.', ref: 'S3-Leitlinie HWI' },
    { text: 'Innere in Frage und Antwort nennt für die Pyelonephritis Amoxicillin i. v., Ciprofloxacin 250 mg, 14 Tage Therapie und Bettruhe. Heute: Amoxicillin allein wegen hoher E.-coli-Resistenz nicht kalkuliert; Ciprofloxacin 500–750 mg 2×/d für 7–10 Tage oder Cephalosporin der 3. Generation; keine Bettruhe nötig.', ref: 'S3-Leitlinie HWI (AWMF 043-044, 2024)' },
    { text: 'Lehrbuch KP schreibt als häufigste Erreger „Enterokokken (E. coli, Klebsiella, Proteus)“ – gemeint sind Enterobakterien (gramnegative Darmbakterien). Enterokokken sind grampositiv und seltenere Erreger.', ref: 'S3-Leitlinie HWI (AWMF 043-044, 2024)' }
  ],

  bilder: [
    {titel: "Weg der Keime: von der Haut bis ins Blut", abschnitt: "2. Grundlagen", text: "Lesen Sie von unten nach oben, den Zahlen nach. 1: Darmkeime treten am Damm in die Harnröhre ein. 2: In der Blase machen sie eine Zystitis, das brennt, aber ohne Fieber. 3: Steigen sie zur Niere auf, kommen Fieber und Flankenschmerz dazu. 4: Von dort können sie ins Blut gelangen. Jede Stufe höher ist gefährlicher, darum fragen Sie immer nach Fieber und Flanke.", svg: "<svg viewBox=\"0 0 500 336\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fp\" d=\"M92 62 C72 14 30 22 30 74 C30 126 72 134 92 90 C82 82 82 70 92 62 Z\"/><path class=\"ln\" d=\"M92 62 C72 14 30 22 30 74 C30 126 72 134 92 90 C82 82 82 70 92 62 Z\"/><path class=\"fbad\" d=\"M170 62 C190 14 232 22 232 74 C232 126 190 134 170 90 C180 82 180 70 170 62 Z\"/><path class=\"ln\" d=\"M170 62 C190 14 232 22 232 74 C232 126 190 134 170 90 C180 82 180 70 170 62 Z\"/><path class=\"ln\" d=\"M92 76 C112 90 106 150 114 190\"/><path class=\"ln\" d=\"M170 76 C150 90 156 150 148 190\"/><ellipse class=\"fwarn\" cx=\"131\" cy=\"214\" rx=\"44\" ry=\"32\"/><ellipse class=\"ln\" cx=\"131\" cy=\"214\" rx=\"44\" ry=\"32\"/><path class=\"ln\" d=\"M124 246 V300 M138 246 V300\"/><path class=\"mut\" d=\"M96 312 H166\"/><text x=\"131\" y=\"330\" text-anchor=\"middle\" class=\"sm tmut\">Haut am Damm</text><path class=\"bad\" d=\"M131 304 L131 262\" stroke-width=\"3\"/><path class=\"bad\" d=\"M127.2 269.0 L131 262 L134.8 269.0\" stroke-width=\"3\"/><path class=\"bad\" d=\"M178 178 L184 112\" stroke-width=\"3\"/><path class=\"bad\" d=\"M179.5 118.6 L184 112 L187.2 119.3\" stroke-width=\"3\"/><path class=\"bad dash\" d=\"M222 52 L262 30\" stroke-width=\"2\"/><path class=\"bad\" d=\"M254.0 30.0 L262 30 L257.7 36.7\" stroke-width=\"2\"/><text x=\"12\" y=\"20\" text-anchor=\"start\" class=\"sm tmut\">Niere</text><text x=\"98\" y=\"152\" text-anchor=\"end\" class=\"sm tmut\">Harnleiter</text><text x=\"80\" y=\"226\" text-anchor=\"end\" class=\"sm tmut\">Blase</text><text x=\"114\" y=\"284\" text-anchor=\"end\" class=\"sm tmut\">Harnröhre</text><circle class=\"fbad\" cx=\"282\" cy=\"24\" r=\"11\"/><circle class=\"bad\" cx=\"282\" cy=\"24\" r=\"11\"/><text x=\"282\" y=\"28.5\" text-anchor=\"middle\" class=\"b tbad\">4</text><text x=\"302\" y=\"22\" text-anchor=\"start\" class=\"b tbad\">Blut: Urosepsis</text><text x=\"302\" y=\"38\" text-anchor=\"start\" class=\"sm\">lebensbedrohlich, Organe versagen</text><circle class=\"fbad\" cx=\"282\" cy=\"88\" r=\"11\"/><circle class=\"bad\" cx=\"282\" cy=\"88\" r=\"11\"/><text x=\"282\" y=\"92.5\" text-anchor=\"middle\" class=\"b tbad\">3</text><text x=\"302\" y=\"86\" text-anchor=\"start\" class=\"b tbad\">Niere: Pyelonephritis</text><text x=\"302\" y=\"102\" text-anchor=\"start\" class=\"sm\">Fieber, Schüttelfrost, Flankenschmerz</text><text x=\"302\" y=\"117\" text-anchor=\"start\" class=\"sm tmut\">= oberer Harnwegsinfekt</text><path class=\"mut thin\" d=\"M240 88 H268\"/><circle class=\"fwarn\" cx=\"282\" cy=\"206\" r=\"11\"/><circle class=\"warn\" cx=\"282\" cy=\"206\" r=\"11\"/><text x=\"282\" y=\"210.5\" text-anchor=\"middle\" class=\"b twarn\">2</text><text x=\"302\" y=\"204\" text-anchor=\"start\" class=\"b twarn\">Blase: Zystitis</text><text x=\"302\" y=\"220\" text-anchor=\"start\" class=\"sm\">Brennen, ständiger Drang, kein Fieber</text><text x=\"302\" y=\"235\" text-anchor=\"start\" class=\"sm tmut\">= unterer Harnwegsinfekt</text><path class=\"mut thin\" d=\"M178 210 H268\"/><circle class=\"fwarn\" cx=\"282\" cy=\"286\" r=\"11\"/><circle class=\"warn\" cx=\"282\" cy=\"286\" r=\"11\"/><text x=\"282\" y=\"290.5\" text-anchor=\"middle\" class=\"b twarn\">1</text><text x=\"302\" y=\"284\" text-anchor=\"start\" class=\"b twarn\">Eintritt: Darmkeime</text><text x=\"302\" y=\"300\" text-anchor=\"start\" class=\"sm\">meist E. coli; bei Frauen kurzer Weg</text><path class=\"mut thin\" d=\"M142 286 H268\"/></svg>"}
  ],
  notes: {
    'HWI': 'Harnwegsinfekt: bakterielle Infektion von Harnröhre und Blase (unterer HWI) oder Nierenbecken und Niere (oberer HWI).',
    'Unkompliziert': 'Ein HWI bei sonst gesunden Harnwegen und ohne relevante Begleiterkrankung. Er wird kurz und mit schonenden Mitteln behandelt; alles andere gilt als „kompliziert“.',
    'Asymptomatische Bakteriurie': 'Bakterien im Urin ohne Beschwerden. Eine Behandlung bringt meist nichts und fördert Resistenzen – deshalb in der Regel nicht therapieren.',
    'Staphylococcus saprophyticus': 'Hautkeim, nach E. coli der zweithäufigste Erreger der Zystitis bei jungen, sexuell aktiven Frauen. Bildet kein Nitrit.',
    'ESBL': 'Extended-Spectrum-Beta-Laktamasen: Enzyme, mit denen Darmbakterien fast alle Penicilline und Cephalosporine zerstören. Gegen ESBL-Bildner helfen oft nur noch Carbapeneme.',
    '„Honeymoon-Zystitis“': 'Blasenentzündung nach häufigem Geschlechtsverkehr: Dabei werden Darmkeime leichter in die kurze weibliche Harnröhre geschoben.',
    'Spermizide': 'Samenabtötende Verhütungsmittel. Sie stören die normale Scheidenflora und begünstigen so die Besiedlung mit E. coli.',
    'BPH': 'Benigne Prostatahyperplasie: gutartige Prostatavergrößerung beim älteren Mann. Sie behindert den Abfluss, es bleibt Restharn – Nährboden für Keime.',
    'neurogene Blase': 'Blasenfunktionsstörung durch Nervenschaden (z. B. Querschnitt, Diabetes, MS): Die Blase entleert sich nicht vollständig, Infekte sind häufig.',
    'imperativer Harndrang': 'Plötzlicher, sehr starker Harndrang, der kaum aufzuschieben ist.',
    'klopfschmerzhaftes Nierenlager': 'Leichtes Klopfen in der Flanke unter den Rippen schmerzt – Zeichen einer Entzündung oder Stauung der Niere (Pyelonephritis, Harnstau).',
    'Antibiogramm': 'Labortest, der zeigt, gegen welche Antibiotika der gefundene Keim empfindlich oder resistent ist.',
    'KBE': 'Koloniebildende Einheiten: Maß für die Zahl lebender Keime pro ml Urin.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Bei Zystitis meist normal, bei Pyelonephritis deutlich erhöht.',
    'Blutkulturpaare': 'Ein Paar = eine aerobe und eine anaerobe Flasche aus einer Punktion. Zwei Paare vor der ersten Antibiotikagabe erhöhen die Chance, den Erreger einer Sepsis zu finden.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Bei HWI vor allem zur Suche nach Abszess, Stein oder Stau, wenn der Ultraschall nicht reicht.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder ohne Strahlung. Alternative zum CT, z. B. in der Schwangerschaft oder bei Kontrastmittelallergie.',
    'Miktionszystourethrographie': 'Röntgenuntersuchung: Kontrastmittel wird in die Blase gefüllt und beim Wasserlassen beobachtet, ob es in die Harnleiter zurückfließt (vesikoureteraler Reflux).',
    'Prostatitis': 'Bakterielle Entzündung der Prostata: Fieber, Schmerzen im Damm, Probleme beim Wasserlassen. Behandlung länger und mit Antibiotika, die ins Prostatagewebe gelangen.',
    'Fosfomycin-Trometamol': 'Antibiotikum, das als Einmaldosis gegen die unkomplizierte Zystitis wirkt, weil es lange in hoher Konzentration im Urin bleibt. Kaum Resistenzen.',
    'Pivmecillinam': 'Penicillin-Abkömmling, der fast nur im Urin wirkt und die Darmflora schont. Auch in der Schwangerschaft möglich.',
    'Nitroxolin': 'Altes Harnwegsantiseptikum, das im Urin wirkt; Resistenzen sind selten.',
    'lokaler Resistenz': 'Anteil der Erreger in der eigenen Region, die gegen ein Antibiotikum unempfindlich sind. Liegt er über der Grenze (z. B. 20 % bei Trimethoprim), ist das Mittel als blinde Therapie ungeeignet.',
    'Kollateralschäden': 'Unerwünschte Folgen eines Antibiotikums außerhalb des Infekts: Resistenzentwicklung in der Darmflora, Clostridioides-difficile-Durchfall, Selektion von ESBL-Keimen.',
    'Fluorchinolone': 'Antibiotika wie Ciprofloxacin und Levofloxacin. Sehr wirksam im Harntrakt, aber mit schweren Nebenwirkungen an Sehnen, Nerven und Aorta – daher für die Pyelonephritis reserviert.',
    'Urosepsis': 'Sepsis, deren Ausgangsherd die Harnwege sind (oft gestaute, infizierte Niere). Lebensbedrohlich – Antibiotika sofort und den Stau entlasten.',
    'Carbapenem': 'Breitspektrum-Antibiotika (z. B. Meropenem), die auch gegen ESBL-Bildner wirken. Sparsam einsetzen, um Carbapenem-Resistenzen zu verhindern.',
    'Fokus sanieren': 'Den Ausgangsherd der Infektion beseitigen, z. B. einen gestauten Harnleiter entlasten oder einen infizierten Katheter wechseln. Antibiotika allein reichen dann nicht.',
    'Trimenon': 'Schwangerschaftsdrittel (je ca. 3 Monate). Im 1. Trimenon werden die Organe angelegt, deshalb sind manche Mittel dann besonders riskant.',
    'Stevens-Johnson-Syndrom': 'Schwere, seltene Arzneimittelreaktion: Haut und Schleimhäute bilden Blasen und lösen sich ab. Notfall.',
    'Myelosuppression': 'Unterdrückung der Blutbildung im Knochenmark: weniger weiße und rote Blutkörperchen und Blutplättchen.',
    'Kernikterus': 'Ablagerung von Bilirubin im Gehirn des Neugeborenen mit bleibenden Schäden. Sulfonamide verdrängen Bilirubin vom Albumin und erhöhen das Risiko kurz vor der Geburt.',
    'QT': 'QT-Zeit im EKG. Fluorchinolone verlängern sie – Gefahr gefährlicher Rhythmusstörungen, besonders mit anderen QT-verlängernden Mitteln.',
    'Dysglykämie': 'Entgleisung des Blutzuckers nach oben oder unten – bekannte Nebenwirkung der Fluorchinolone, vor allem bei Diabetikern.',
    'Östriol': 'Schwach wirksames Östrogen als Vaginalcreme. Es stellt nach den Wechseljahren die Schleimhaut und die schützende Milchsäureflora wieder her.',
    'Methenamin': 'Wird im sauren Urin zu Formaldehyd umgewandelt, das Bakterien abtötet. Keine Resistenzbildung – zur Vorbeugung bei wiederkehrenden HWI.',
    'E.-coli-Lysat': 'Abgetötete Bestandteile von E. coli als Kapsel: trainieren das Immunsystem und senken die Zahl der Rückfälle (orale Immunprophylaxe).',
    'emphysematöse Pyelonephritis': 'Schwere Niereninfektion mit gasbildenden Bakterien, vor allem bei schlecht eingestelltem Diabetes. Gas in der Niere im CT; oft operativer Notfall.',
    'Struvit': 'Magnesium-Ammonium-Phosphat-Steine. Ureasebildende Keime (v. a. Proteus) spalten Harnstoff zu Ammoniak, der Urin wird alkalisch und diese Steine fallen aus – oft als großer Ausgusstein.',
    'Urease': 'Bakterielles Enzym, das Harnstoff in Ammoniak spaltet und so den Urin alkalisch macht – Voraussetzung für Struvitsteine.',
    'vesikoureteraler Reflux': 'Urin fließt aus der Blase zurück in Harnleiter und Niere. Bakterien kommen so leicht ins Nierenbecken – wiederholte Pyelonephritiden und Nierennarben.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit – mögliche Spätfolge wiederholter Pyelonephritiden mit Narben und Schrumpfniere.',
    'GFR': 'Glomeruläre Filtrationsrate in ml/min: Maß für die Nierenleistung. Bei niedriger GFR gelangt zum Beispiel Nitrofurantoin nicht ausreichend in den Urin und wird giftiger.',
    'PCR': 'Polymerase-Kettenreaktion: weist Erbgut eines Erregers nach. Test der Wahl für Chlamydien und Gonokokken aus Abstrich oder erstem Urinstrahl.',
    'Dysurie': 'Erschwertes, unangenehmes Wasserlassen. Schmerz dabei heißt genau genommen Algurie; im Alltag werden beide Wörter oft gleich benutzt.',
    'Pollakisurie': 'Häufiges Wasserlassen in kleinen Mengen. Die Tagesmenge ist normal – anders als bei der Polyurie.',
    'Fimbrien': 'Feine Härchen auf Bakterien, mit denen sie sich an der Schleimhaut festhalten und nicht vom Urin weggespült werden.',
    'Nephrostomie': 'Dünner Schlauch, der unter Ultraschall durch die Haut direkt ins Nierenbecken gelegt wird. Der gestaute Urin fließt nach außen in einen Beutel.',
    'Harnleiterschiene': 'Dünnes Röhrchen im Harnleiter („Doppel-J-Katheter“), über die Blase eingelegt. Der Urin fließt am Hindernis vorbei in die Blase.',
    'Nitrit': 'Viele Darmbakterien wandeln Nitrat im Urin zu Nitrit um. Positiv spricht stark für Bakterien; negativ schließt sie nicht aus, etwa bei kurzer Verweilzeit in der Blase.',
    'Leukozytenzylinder': 'Im Nierenkanälchen zu Walzen geformte weiße Blutkörperchen. Sie beweisen, dass die Entzündung in der Niere sitzt und nicht nur in der Blase.',
    'Mittelstrahlurin': 'Der mittlere Teil des Harnstrahls. Der erste Teil spült Keime der Harnröhre weg und wird nicht aufgefangen.'
  },
  flashcards: [
    { q: 'Was ist der häufigste Erreger eines Harnwegsinfekts (HWI)?', a: 'E. coli (ca. 70–80 %).' },
    { q: 'Welche Antibiotika sind Mittel der 1. Wahl bei der unkomplizierten Zystitis der Frau?', a: 'Fosfomycin 3 g einmalig, Nitrofurantoin, Pivmecillinam, Nitroxolin.' },
    { q: 'Warum gibt man bei unkomplizierter Zystitis keine Fluorchinolone?', a: 'Resistenzförderung, Kollateralschäden und schwere Nebenwirkungen (Sehnen, Aorta, Nerven).' },
    { q: 'Wann behandelt man eine asymptomatische Bakteriurie?', a: 'Vor urologischen Eingriffen mit Schleimhautverletzung (sonst in der Regel nicht).' },
    { q: 'Bei welchen Erregern eines Harnwegsinfekts bleibt der Nitrit-Test negativ?', a: 'Enterokokken, Staphylokokken.' },
    { q: 'Was sind die Leitbefunde der Pyelonephritis?', a: 'Fieber, Flankenschmerz, Nierenlagerklopfschmerz, Leukozytenzylinder.' },
    { q: 'Welche Antibiotika gibt man bei unkomplizierter Pyelonephritis oral, und wie lange?', a: 'Ciprofloxacin 7–10 d oder Levofloxacin 5 d (Resistenz < 10 %), alternativ Cefpodoxim 10 d.' },
    { q: 'Welche Antibiotika sind bei einem Harnwegsinfekt in der Schwangerschaft kontraindiziert?', a: 'Fluorchinolone, Cotrimoxazol und Tetrazykline.' },
    { q: 'Ab wie vielen Infekten spricht man von einem rezidivierenden Harnwegsinfekt?', a: '≥ 2 Infekte in 6 Monaten oder ≥ 3 in 12 Monaten.' },
    { q: 'Was ist die wichtigste Maßnahme bei Urosepsis mit Harnstau?', a: 'Sofortige Entlastung (Ureterschiene/Nephrostomie) plus Antibiose innerhalb 1 h.' },
    { q: 'Welcher Erreger eines Harnwegsinfekts verursacht Struvitsteine?', a: 'Proteus mirabilis (Urease).' },
    { q: 'Wie wirkt Cotrimoxazol?', a: 'Sulfamethoxazol + Trimethoprim hemmen die Folsäuresynthese an zwei Stellen (synergistisch).' },
    { q: 'Mit welcher Untersuchung wird ein vesikoureteraler Reflux nachgewiesen, und wann?', a: 'Miktionszystourethrographie nach Ausheilung des Infekts.' },
    { q: 'Warum bekommen Frauen häufiger einen Harnwegsinfekt als Männer?', a: 'Kurze Harnröhre nahe am After; nach der Menopause fehlt zusätzlich die östrogenabhängige Schutzflora.' },
    { q: 'Wann braucht eine Zystitis eine Urinkultur?', a: 'Bei Männern, Schwangeren, Rezidiven, Therapieversagen und kompliziertem HWI. Nicht bei der typischen Zystitis der jungen gesunden Frau.' },
    { q: 'Warum helfen Nitrofurantoin und orales Fosfomycin bei Pyelonephritis nicht?', a: 'Sie wirken fast nur im Urin; in Nierengewebe und Blut sind die Spiegel zu niedrig.' },
    { q: 'Wie dosiert man Ceftriaxon bei schwerer Pyelonephritis?', a: '(1–)2 g i. v. einmal täglich; nach Besserung oral nach Antibiogramm.' },
    { q: 'Welche Frage muss der Ultraschall bei Pyelonephritis beantworten?', a: 'Gibt es einen Harnstau? Dann sofort Urologie und Entlastung.' },
    { q: 'Was tun Sie, wenn bei Pyelonephritis das Fieber nach 72 Stunden Antibiotikum bleibt?', a: 'Kultur und Resistenz prüfen, Ultraschall wiederholen, CT mit Kontrastmittel: Abszess, Stein oder Stau?' },
    { q: 'Wie nimmt man bei Dauerkatheter und Beschwerden die Urinkultur ab?', a: 'Katheter wechseln und den Urin aus dem neuen Katheter gewinnen, nicht aus dem Beutel.' }
  ],

  pruefung: [
    { q: 'Eine 25-jährige, nicht schwangere Frau hat seit gestern Brennen beim Wasserlassen und häufigen Harndrang, kein Fieber. Wie gehen Sie vor?', a: 'Das spricht für eine unkomplizierte Zystitis. Ich frage nach Fieber, Flankenschmerz, Schwangerschaft, vaginalem Ausfluss und früheren Infekten, um eine Pyelonephritis, einen komplizierten Infekt oder eine Kolpitis auszuschließen. Bei typischer Klinik reicht die klinische Diagnose, ein Urinstix ist optional, eine Kultur nicht nötig. Ich behandle mit Fosfomycin 3 g einmalig oder alternativ Pivmecillinam bzw. Nitrofurantoin; bei leichten Beschwerden kann nach Aufklärung auch eine symptomatische Therapie mit Ibuprofen versucht werden. Ich empfehle, viel zu trinken, und bei Fieber oder Flankenschmerz wiederzukommen.' },
    { q: 'Ein 70-jähriger Patient mit Prostatahyperplasie hat 39,5 °C Fieber, Flankenschmerzen rechts und einen Blutdruck von 85/50 mmHg. Was tun Sie?', a: 'Ich vermute eine Urosepsis bei Pyelonephritis, möglicherweise durch einen Harnstau. Ich nehme sofort zwei Blutkulturpaare und eine Urinkultur ab und beginne innerhalb einer Stunde eine kalkulierte i. v.-Antibiose, zum Beispiel Piperacillin/Tazobactam, sowie eine Volumentherapie mit balancierter Kristalloidlösung. Mit der Sonographie prüfe ich auf Harnstau und Restharn; ein Harnstau wird sofort durch Ureterschiene oder Nephrostomie entlastet, ein Harnverhalt durch einen Katheter. Ich überwache Laktat, Diurese und Nierenfunktion und verlege bei fehlender Stabilisierung auf die Intensivstation. Nach Erhalt des Antibiogramms deeskaliere ich.' },
    { q: 'Wie beraten Sie eine Frau mit häufig wiederkehrenden Blasenentzündungen?', a: 'Zuerst sichere ich die Diagnose mit Urinkulturen und schließe Ursachen wie Restharn, Steine oder Fehlbildungen urologisch aus. Allgemein empfehle ich ausreichende Trinkmenge, Miktion nach dem Geschlechtsverkehr und den Verzicht auf Spermizide. Nach den Wechseljahren kann eine lokale Östrogentherapie helfen. Vor einer antibiotischen Prophylaxe biete ich nicht-antibiotische Maßnahmen an, etwa eine orale Immunprophylaxe mit E.-coli-Lysat über drei Monate oder D-Mannose. Erst wenn das nicht reicht, kommt eine antibiotische Langzeit- oder postkoitale Einmalprophylaxe infrage.' },
    { q: 'Eine 29-jährige Frau hat seit zwei Tagen 39 °C Fieber, Schüttelfrost und Schmerzen in der rechten Flanke. Wie gehen Sie vor?', a: 'Ich vermute eine akute Pyelonephritis rechts. Ich frage nach Dysurie, Erbrechen, Steinen, Schwangerschaft, früheren Infekten und Allergien, messe die Vitalwerte und klopfe beide Nierenlager. Ich veranlasse Urinstix, Urinkultur, Blutbild, CRP, Kreatinin und einen Schwangerschaftstest, bei Schüttelfrost auch Blutkulturen. Mit dem Ultraschall schließe ich einen Harnstau aus, denn er wäre ein Notfall. Ist sie stabil und kann trinken, behandle ich oral, zum Beispiel mit Cefpodoxim 200 mg zweimal täglich für 10 Tage. Bei Erbrechen oder instabilem Kreislauf nehme ich sie auf und gebe Ceftriaxon 2 g i. v. täglich. Nach 48 bis 72 Stunden prüfe ich Verlauf und Antibiogramm.' },
    { q: 'Was ist bei Harnwegsinfekten in der Schwangerschaft anders?', a: 'In der Schwangerschaft weitet Progesteron die Harnleiter, und die Gebärmutter drückt darauf; deshalb steigen Keime leichter zur Niere auf. Jede symptomatische Zystitis bekommt eine Urinkultur, eine Behandlung und danach eine Kontrollkultur. Geeignet sind Penicilline, Cephalosporine und Fosfomycin; Fluorchinolone, Tetrazykline und Cotrimoxazol meide ich. Bei einer Pyelonephritis erwäge ich die stationäre Aufnahme und gebe ein Cephalosporin der Gruppe 3, etwa Ceftriaxon, gemeinsam mit der Geburtshilfe. Ein systematisches Screening auf Bakterien ohne Beschwerden empfiehlt die S3-Leitlinie 2024 nicht mehr.' },
    { q: 'Eine 84-jährige Pflegeheimbewohnerin mit Dauerkatheter hat trüben Urin und einen positiven Nitrit-Test, aber kein Fieber und keine Beschwerden. Die Pflege bittet um ein Antibiotikum. Was sagen Sie?', a: 'Ich sehe die Patientin an, messe Temperatur, Puls und Blutdruck und frage nach Veränderungen im Verhalten. Ohne Beschwerden ist das eine asymptomatische Bakteriurie, die bei Dauerkathetern fast immer auftritt. Ich gebe kein Antibiotikum, weil es nicht nützt, aber Resistenzen, Durchfall durch Clostridioides difficile und Nebenwirkungen fördert. Der Pflege erkläre ich das und nenne Warnzeichen: Fieber, Schüttelfrost, Flankenschmerz, neue Verwirrtheit oder Kreislaufprobleme. Außerdem prüfe ich, ob der Katheter noch nötig ist, denn der beste Schutz ist seine Entfernung.' },
    { q: 'Welche Komplikationen der Pyelonephritis kennen Sie und wie erkennen Sie sie?', a: 'Am gefährlichsten ist die Urosepsis mit Blutdruckabfall, schneller Atmung und Verwirrtheit; häufig steckt ein Harnstau dahinter. Einen Nierenabszess vermute ich, wenn das Fieber nach 72 Stunden trotz wirksamem Antibiotikum bleibt, und sichere ihn mit dem CT. Bei schlecht eingestelltem Diabetes denke ich an die emphysematöse Pyelonephritis mit Gas in der Niere. Langfristig drohen Narben, Schrumpfniere und Hypertonie, vor allem bei Reflux oder Steinen. Proteus kann außerdem Struvitsteine verursachen.' }
  ],

  mcqs: [
    { q: 'Welches Antibiotikum ist für die unkomplizierte Zystitis der Frau am wenigsten geeignet?', options: ['Fosfomycin-Trometamol', 'Pivmecillinam', 'Ciprofloxacin', 'Nitrofurantoin'], answer: 2, explain: 'Gesucht ist das ungeeignete Mittel. C richtig: Fluorchinolone wie Ciprofloxacin sollen wegen Resistenzentwicklung und schwerer Nebenwirkungen nicht bei unkomplizierter Zystitis eingesetzt werden. A, B und D falsch: Fosfomycin, Pivmecillinam und Nitrofurantoin sind gut geeignet, nämlich Mittel der ersten Wahl laut S3-Leitlinie.' },
    { q: 'Eine 72-jährige Frau hat 39,2 °C Fieber und Flankenschmerz links. Der Ultraschall zeigt ein gestautes Nierenbecken und einen Stein im Harnleiter. Was ist neben dem Antibiotikum entscheidend?', options: ['Sofortige Entlastung durch Harnleiterschiene oder Nephrostomie', 'Steinzertrümmerung noch am selben Tag', 'Viel trinken und nach 48 Stunden kontrollieren', 'Miktionszystourethrographie'], answer: 0, explain: 'A richtig: Unter Druck gelangen Keime ins Blut, und das Antibiotikum erreicht den gestauten Urin kaum. B falsch: Eine Steinbehandlung im infizierten System kann die Sepsis auslösen; erst entlasten, später Stein entfernen. C falsch: Mehr Urin erhöht den Druck, Abwarten ist lebensgefährlich. D falsch: Sie sucht einen Reflux und erfolgt erst nach Ausheilung. Merkhilfe: Eiter unter Druck braucht einen Abfluss.' },
    { q: 'Eine 30-jährige Frau mit unkomplizierter Pyelonephritis ist stabil und kann trinken. Welche Behandlung passt?', options: ['Fosfomycin 3 g einmalig oral', 'Nitrofurantoin retard 5 Tage', 'Cefpodoxim 200 mg zweimal täglich für 10 Tage', 'Nur Ibuprofen und Tee'], answer: 2, explain: 'C richtig: Cefpodoxim erreicht das Nierengewebe und ist in der S3-Leitlinie für leichte bis mittlere Verläufe genannt. A und B falsch: gute Mittel für die Blase, aber zu niedrige Spiegel in Niere und Blut. D falsch: Die symptomatische Behandlung ist nur bei leichter Zystitis erlaubt, bei Pyelonephritis droht eine Sepsis. Merkhilfe: Blasenmittel bleiben in der Blase.' },
    { q: 'Bei einer beschwerdefreien 65-jährigen Diabetikerin findet sich E. coli mit 10⁵ KBE/ml. Was tun Sie?', options: ['Ciprofloxacin 7 Tage', 'Pivmecillinam 3 Tage', 'Kultur wöchentlich wiederholen, bis sie negativ ist', 'Keine Behandlung und keine weiteren Kulturen ohne Beschwerden'], answer: 3, explain: 'D richtig: Asymptomatische Bakteriurie, auch bei Diabetes kein Behandlungsgrund. A und B falsch: Kein Nutzen, dafür Nebenwirkungen und Resistenzen; Ciprofloxacin wäre selbst bei Zystitis nicht erste Wahl. C falsch: Das Ergebnis hätte keine Folge, Kontrollen führen nur zu unnötigen Antibiotika. Merkhilfe: Behandle den Menschen, nicht den Urin.' },
    { q: 'Eine 24-jährige Frau hat Brennen beim Wasserlassen, vaginalen Ausfluss und einen neuen Partner. Stix: Leukozyten positiv, Nitrit negativ. Was ist der wichtigste nächste Schritt?', options: ['Fosfomycin geben und nach Hause schicken', 'Untersuchung und PCR auf Chlamydien und Gonokokken', 'CT des Abdomens', 'Ceftriaxon 2 g i. v. für 10 Tage'], answer: 1, explain: 'B richtig: Ausfluss macht eine Zystitis unwahrscheinlich; Urethritis und Zervizitis geben ebenfalls Leukozyten im Urin. A falsch: Chlamydien werden so nicht behandelt, es drohen Eileiterentzündung und Unfruchtbarkeit. C falsch: ohne Fieber und Abwehrspannung kein Grund für Strahlung. D falsch: weder Diagnose noch Dauer passen. Merkhilfe: Brennen plus Ausfluss = nicht nur an die Blase denken.' },
    { q: 'Eine Patientin mit Pyelonephritis bekommt seit drei Tagen das laut Antibiogramm wirksame Ceftriaxon, hat aber weiter 39 °C Fieber. Was ist der beste nächste Schritt?', options: ['Dosis verdoppeln und eine Woche warten', 'Antibiotikum absetzen, da es sicher ein Virus ist', 'Erneuter Ultraschall und CT mit Kontrastmittel', 'Entlassung mit Paracetamol'], answer: 2, explain: 'C richtig: Wirkt das passende Mittel nicht, sitzt der Herd meist dort, wo es nicht hinkommt: Abszess, Stein oder Stau. A falsch: Mehr Wirkstoff ersetzt keine Drainage. B falsch: Der Keim ist nachgewiesen. D falsch: Paracetamol verdeckt nur das Fieber. Merkhilfe: 72 Stunden Fieber trotz richtigem Mittel = Bildgebung.' }
  ],

  fall: {
    titel: 'Schüttelfrost und Flankenschmerz – warum sie nicht nach Hause darf',
    grund: 'Frau K., 29 Jahre, kommt abends in die Notaufnahme: seit gestern Fieber, Schüttelfrost und Schmerzen in der rechten Flanke, sie erbricht alles.',
    anamnese: 'Triage: Die Pflege misst 39,4 °C und lässt sie rasch ärztlich sehen. „Wie hat es angefangen?“ – vor drei Tagen mit Brennen beim Wasserlassen, seit gestern Fieber. „Wo genau tut es weh?“ – rechts hinten unter den Rippen, dauerhaft, nicht wellenförmig. „Behalten Sie Tabletten bei sich?“ – nein, sie habe viermal erbrochen. „Hatten Sie Nierensteine?“ – nein. „Wie oft hatten Sie Blasenentzündungen?“ – eine im letzten Jahr, mit Ciprofloxacin behandelt. „Könnten Sie schwanger sein?“ – sie glaube nicht. „Haben Sie Ausfluss?“ – nein. „Vertragen Sie Penicillin?“ – ja, keine Allergien. Keine Vorerkrankungen, keine Dauermedikamente.',
    befunde: 'Temperatur 39,4 °C, Puls 112/min, Blutdruck 108/66 mmHg, Atemfrequenz 18/min, SpO₂ 98 %, wach und orientiert. Trockene Zunge. Nierenlager rechts deutlich klopfschmerzhaft, links frei. Leichter Druckschmerz über dem Schambein, keine Abwehrspannung, kein Schmerz am McBurney-Punkt. Lunge frei.',
    diagnostik: 'Urinstix: Leukozyten +++, Nitrit positiv, Erythrozyten +. Schwangerschaftstest negativ. Leukozyten 17,8/nl, CRP 186 mg/l, Kreatinin 0,9 mg/dl, Laktat 1,4 mmol/l. Urinkultur und zwei Blutkulturpaare abgenommen. Ultraschall: rechte Niere etwas vergrößert, Nierenbecken beidseits schlank, kein Stein, kein Abszess. Tag 2: Urinkultur mit E. coli, resistent gegen Ciprofloxacin und Cotrimoxazol, empfindlich auf Cefpodoxim und Ceftriaxon. Blutkulturen negativ.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 29 Jahre, vorstellen, die sich mit seit gestern bestehendem Fieber bis 39,4 °C, Schüttelfrost, rechtsseitigen Flankenschmerzen und Erbrechen vorgestellt hat. Vorausgegangen war eine Dysurie seit drei Tagen. Vorerkrankungen und Allergien bestehen nicht, der Schwangerschaftstest ist negativ. In der Untersuchung fand sich ein klopfschmerzhaftes Nierenlager rechts bei weichem Bauch. Laborchemisch zeigen sich Leukozyten von 17,8/nl und ein CRP von 186 mg/l bei normalem Kreatinin und Laktat. Der Urin ist nitritpositiv, sonographisch besteht kein Harnstau. Meine Verdachtsdiagnose ist eine akute Pyelonephritis rechts. Wegen des Erbrechens schlage ich die stationäre Aufnahme und Ceftriaxon intravenös vor.',
      diagnose: 'Akute Pyelonephritis rechts durch E. coli, ohne Harnstau und ohne Sepsis, mit Erbrechen und leichtem Volumenmangel.',
      ddx: 'Harnleiterstein mit Infekt (kein Stau, Schmerz nicht kolikartig); Appendizitis (keine Abwehrspannung, Schmerz hinten); Adnexitis oder Eileiterschwangerschaft (kein Ausfluss, Schwangerschaftstest negativ); basale Pneumonie rechts (Lunge frei, kein Husten); Cholezystitis (kein Schmerz unter dem Rippenbogen).',
      vorgehen: 'Befund → Interpretation: Fieber plus einseitiger Klopfschmerz plus Nitrit ergeben eine Pyelonephritis. Die wichtigste Frage ist der Harnstau, deshalb schallen Sie sofort. Kein Stau: keine Urologie in der Nacht nötig. Sie nehmen Kulturen ab und geben die erste Dosis noch in der Notaufnahme. Stationär, weil Tabletten nicht im Körper bleiben. Ciprofloxacin wählen Sie nicht: Sie hatte es vor Kurzem, eine Resistenz ist wahrscheinlicher – die Kultur bestätigt das. Dem Oberarzt berichten Sie: „Pyelonephritis rechts, stabil, Laktat normal, kein Stau, Ceftriaxon läuft.“ Sofort anrufen soll die Pflege bei Blutdruck unter 100 systolisch, schneller Atmung, Verwirrtheit oder wenig Urin. Dokumentiert werden Uhrzeit der Kulturen, erste Dosis und Ultraschallbefund.',
      therapie: 'Ceftriaxon 2 g i. v. einmal täglich, balancierte Vollelektrolytlösung 1000 ml über zwei Stunden, dann nach Trinkmenge. Paracetamol 1 g bis zu viermal täglich (ab 50 kg), gegen das Erbrechen Ondansetron 4 mg i. v.; Enoxaparin 40 mg s. c. bei Bettlägerigkeit. Verlauf: An Tag 3 ist sie fieberfrei und isst. Umstellung nach Antibiogramm auf Cefpodoxim 200 mg zweimal täglich zu den Mahlzeiten, insgesamt 10 Tage. Entlassung an Tag 4 mit dem Hinweis: „Nehmen Sie die Tabletten bis zum Ende. Kommen Sie sofort wieder bei Fieber oder Schmerzen.“ Im Arztbrief: Keim und Resistenzen, letzter Einnahmetag, Kontrolle auf Blut im Urin beim Hausarzt. Eine Kontrollkultur ohne Beschwerden ist nicht nötig, weil sie nicht schwanger ist.'
    }
  }
});
