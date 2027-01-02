STUDY_CONTENT.add({
  units: ['calciumantagonisten'],
  title: 'Calciumantagonisten',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'ESC-Leitlinie Erhöhter Blutdruck und Hypertonie (ESC 2024)',
    'ESH-Leitlinie Arterielle Hypertonie (ESH 2023)',
    'ESC-Leitlinie Chronisches Koronarsyndrom (ESC 2024)',
    'ESC-Leitlinie Vorhofflimmern (ESC/EACTS 2024)',
    'ESC-Leitlinie Supraventrikuläre Tachykardien (ESC 2019)'
  ],
  sources: ['Amboss-Zusammenfassung S. 528', '444 S. 140 (Calciumantagonisten)', 'Last Minute Pharmakologie S. 78, 82', 'Medikamentenprofile S. 11, 15', 'Medikamente kurz S. 7'],
  summary: [
    { h: 'Wirkmechanismus & Typen', points: [
      'Blockade spannungsabhängiger L-Typ-Calciumkanäle → weniger Ca²⁺-Einstrom in glatte Gefäßmuskulatur bzw. Herzmuskel/Erregungsleitung',
      'Dihydropyridine (Nifedipin-Typ: Amlodipin, Lercanidipin, Nitrendipin, Nifedipin, Nimodipin): fast nur Gefäße → arterielle Vasodilatation, Nachlast ↓',
      'Verapamil-Typ (Phenylalkylamin): v. a. Herz → negativ chrono-, dromo-, inotrop (Klasse-IV-Antiarrhythmikum)',
      'Diltiazem-Typ (Benzothiazepin): Mittelstellung – Herz und Gefäße',
      'Amlodipin: sehr lange HWZ (ca. 35–50 h), langsamer Wirkeintritt → kaum Reflextachykardie, einmal täglich; kurzwirksames Nifedipin dagegen starke Gegenregulation'
    ] },
    { h: 'Indikationen', points: [
      'Arterielle Hypertonie (Dihydropyridine, v. a. Amlodipin, auch bei älteren und schwarzen Patienten sehr wirksam)',
      'Stabile Angina pectoris (mit Betablocker nur Dihydropyridine kombinieren); vasospastische (Prinzmetal-)Angina – hier Mittel der Wahl, Prophylaxe mit lang wirksamen Präparaten',
      'Verapamil/Diltiazem: Frequenzkontrolle bei Vorhofflimmern mit erhaltener EF, Akuttherapie AV-Knoten-Reentry nach Adenosin, Clusterkopfschmerz-Prophylaxe (Verapamil), HOCM (Verapamil)',
      'Nimodipin: Prophylaxe von Vasospasmen nach aneurysmatischer Subarachnoidalblutung (60 mg alle 4 h p.o. für 21 Tage)',
      'Nifedipin: Raynaud-Syndrom; Nifedipin retard in der Schwangerschaft (Hypertonie, Tokolyse off-label)'
    ] },
    { h: 'Nebenwirkungen', points: [
      'Dihydropyridine: Knöchelödeme (präkapillär, sprechen nicht auf Diuretika an), Flush, Kopfschmerz, Reflextachykardie (v. a. kurzwirksames Nifedipin), Gingivahyperplasie',
      'Verapamil/Diltiazem: Bradykardie, AV-Block, Verschlechterung einer Herzinsuffizienz, Obstipation (Verapamil)',
      'Interaktionen: Verapamil/Diltiazem hemmen CYP3A4 und P-Glykoprotein → Spiegel ↑ von Simvastatin, Digoxin, Ciclosporin, DOAK (Dabigatran); Grapefruitsaft erhöht Dihydropyridinspiegel'
    ] },
    { h: 'Kontraindikationen', points: [
      'Alle: Hypotonie, kardiogener Schock',
      'Kurzwirksames Nifedipin: akutes Koronarsyndrom/instabile Angina, frischer Infarkt (Reflextachykardie, Steal) – auch nicht mehr sublingual in der hypertensiven Krise',
      'Dihydropyridine: höhergradige Aortenstenose, HOCM (Nachlastsenkung verstärkt die Obstruktion)',
      'Verapamil/Diltiazem: HFrEF, AV-Block II°/III°, Sick-Sinus ohne Schrittmacher, Kombination mit Betablockern (v. a. i.v.)',
      'Verapamil i.v. bei präexzitiertem Vorhofflimmern (WPW) und bei Breitkomplextachykardie unklarer Genese → Kammerflimmern möglich'
    ] },
    { h: 'Intoxikation', points: [
      'Bradykardie, AV-Block, Schock, Hyperglykämie (Hemmung der Insulinfreisetzung), metabolische Azidose',
      'Therapie: Calcium i.v. (Calciumgluconat/-chlorid), Katecholamine, hoch dosiert Insulin mit Glukose, Atropin, Schrittmacher, ggf. ECMO; Aktivkohle bzw. Darmspülung bei Retardpräparaten'
    ] }
  ],
  updates: [
    { text: 'Die Quelle nennt Schwangerschaft als KI für alle Calciumantagonisten; Nifedipin (retardiert) gehört heute zu den Mitteln der Wahl bei Hypertonie in der Schwangerschaft.', ref: 'ESC 2024 / DGGG-Leitlinie Hypertensive Schwangerschaftserkrankungen' },
    { text: 'Amlodipin (und Felodipin) ist bei HFrEF prognostisch neutral und daher zur Blutdrucksenkung möglich; Verapamil/Diltiazem sind bei HFrEF kontraindiziert.', ref: 'ESC Herzinsuffizienz 2026' }
  ],
  lecture: [
    { h: '1. Einführung', html: `<p>Eine Patientin zeigt Ihnen ihre dicken Knöchel: „Seit der neuen Blutdrucktablette passt kein Schuh mehr.“ Entwässern, umstellen oder erst untersuchen? Dafür müssen Sie wissen, wo das Mittel angreift.</p>
<ul><li><b>Calciumantagonisten</b> (Calciumkanalblocker) bremsen den Einstrom von Calcium in Muskelzellen.</li>
<li><b>Am Gefäß</b> heißt das: Es wird weit, der Blutdruck sinkt.</li>
<li><b>Am Herzen</b> heißt das: Es schlägt langsamer und schwächer.</li>
<li><b>Warum wichtig?</b> Amlodipin gehört zu den häufigsten Blutdruckmitteln. Verapamil kann, falsch kombiniert, das Herz zum Stillstand bringen.</li></ul>
<p class="kt"><b>Merke:</b> Es gibt zwei Welten: „-dipine“ wirken am Gefäß, Verapamil und Diltiazem vor allem am Herzen. Diese Trennung beantwortet die meisten Prüfungsfragen.</p>` },
    { h: '2. Grundlagen', html: `<p>Muskelzellen brauchen Calcium, um sich zusammenzuziehen. Es strömt durch die L-Typ-Calciumkanäle ein. Je nach Ort bewirkt es etwas anderes:</p>
<table><tr><th>Ort</th><th>Aufgabe des Calciums</th><th>Folge der Blockade</th></tr>
<tr><td><b>Arteriole</b></td><td>Gefäß verengen</td><td>Gefäß weit, Nachlast sinkt</td></tr>
<tr><td><b>Sinusknoten</b></td><td>Takt geben</td><td>Puls langsamer (negativ chronotrop)</td></tr>
<tr><td><b>AV-Knoten</b></td><td>Erregung zur Kammer leiten</td><td>Leitung langsamer (negativ dromotrop)</td></tr>
<tr><td><b>Herzmuskel</b></td><td>Kraft erzeugen</td><td>Schlag schwächer (negativ inotrop)</td></tr></table>
<ul><li><b>Venen</b> reagieren kaum. Deshalb sinkt vor allem die Nachlast, nicht die Vorlast. Nitrate wirken umgekehrt vor allem an den Venen.</li>
<li><b>Skelettmuskeln</b> nutzen eigene Calciumspeicher. Darum macht Amlodipin keine Muskelschwäche.</li></ul>
<p class="kt"><b>Merke:</b> Weniger Calcium in der Zelle bedeutet am Gefäß Entspannung und am Herzen Bremse: langsamer, schlechter geleitet, schwächer.</p>` },
    { h: '3. Wirkmechanismus und Gruppen', html: `<table><tr><th></th><th>Dihydropyridine</th><th>Diltiazem</th><th>Verapamil</th></tr>
<tr><td><b>Beispiele</b></td><td>Amlodipin, Lercanidipin, Nitrendipin, Nifedipin, Nimodipin</td><td>Diltiazem</td><td>Verapamil</td></tr>
<tr><td><b>Wirkort</b></td><td>Fast nur Gefäß</td><td>Gefäß und Herz</td><td>Vor allem Herz</td></tr>
<tr><td><b>Puls</b></td><td>Gleich oder schneller</td><td>Langsamer</td><td>Langsamer</td></tr>
<tr><td><b>Mit Betablocker?</b></td><td>Ja</td><td>Nein</td><td>Nein</td></tr></table>
<p><b>Warum macht kurz wirksames Nifedipin Herzrasen?</b></p>
<ol><li>Der Blutdruck fällt schlagartig.</li><li>Die Druckfühler in der Halsschlagader (A. carotis) melden Gefahr.</li><li>Der Sympathikus treibt das Herz an: Reflextachykardie.</li><li>Das Herz verbraucht mehr Sauerstoff. Bei enger Herzkranzarterie droht ein Infarkt.</li></ol>
<p>Amlodipin flutet langsam an und wirkt über 24 Stunden. Der Körper bemerkt keinen plötzlichen Abfall und steuert kaum gegen.</p>
<p class="kt"><b>Merke:</b> Nicht der niedrige Druck ist das Problem, sondern der schnelle Abfall. Darum lang wirksame Mittel bevorzugen und Nifedipin nie als schnelle „Notfallkapsel“ gegen hohen Blutdruck geben.</p>` },
    { h: '4. Klinik: Nebenwirkungen verstehen', html: `<table><tr><th>Beschwerde</th><th>Mittel</th><th>Warum?</th></tr>
<tr><td><b>Knöchelödeme</b></td><td>Dihydropyridine</td><td>Arteriole weit, Vene nicht: Flüssigkeit wird ins Gewebe gedrückt</td></tr>
<tr><td><b>Flush, Kopfschmerz</b></td><td>Dihydropyridine</td><td>Weite Gefäße in Haut und Kopf</td></tr>
<tr><td><b>Gingivahyperplasie</b></td><td>Alle, meist Nifedipin</td><td>Zahnfleisch wuchert, vor allem bei Plaque</td></tr>
<tr><td><b>Verstopfung</b></td><td>Verapamil</td><td>Auch der Darmmuskel braucht Calcium</td></tr>
<tr><td><b>Schwindel, Ohnmacht</b></td><td>Verapamil, Diltiazem</td><td>Bradykardie oder AV-Block</td></tr>
<tr><td><b>Neue Atemnot</b></td><td>Verapamil, Diltiazem</td><td>Pumpkraft sinkt</td></tr></table>
<p class="kt"><b>Merke:</b> Knöchelödeme durch Amlodipin sind ein Verteilungsproblem, kein Wasserüberschuss. Deshalb helfen Diuretika kaum.</p>` },
    { h: '5. Anamnese', html: `<p>Diese Fragen stellen Sie vor der ersten Tablette und bei jeder Kontrolle:</p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Welche Tabletten nehmen Sie? Haben Sie den Medikationsplan dabei?“</td><td>Betablocker, Digoxin, Simvastatin, Blutverdünner</td></tr>
<tr><td>„Ist bei Ihnen eine Herzschwäche oder ein Klappenfehler bekannt?“</td><td>Verapamil verboten bei HFrEF, Amlodipin bei schwerer Aortenstenose</td></tr>
<tr><td>„Wird Ihnen schwindlig? Waren Sie schon einmal bewusstlos?“</td><td>Hinweis auf AV-Block oder kranken Sinusknoten</td></tr>
<tr><td>„Seit wann sind die Beine dick? Beide oder nur eines? Haben Sie Atemnot?“</td><td>Nebenwirkung, Thrombose oder Herzschwäche</td></tr>
<tr><td>„Trinken Sie Grapefruitsaft?“</td><td>Hemmt den Abbau im Darm, die Wirkung steigt</td></tr>
<tr><td>„Wie ist Ihr Stuhlgang?“</td><td>Verstopfung unter Verapamil wird selten von selbst erwähnt</td></tr></table>
<p class="kt"><b>Merke:</b> Vor Verapamil oder Diltiazem immer drei Dinge klären: Betablocker? Herzschwäche? AV-Block?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ul><li><b>Blutdruck</b> nach 5 Minuten Ruhe im Sitzen, bei Älteren auch 1 und 3 Minuten nach dem Aufstehen. Ein Abfall um mindestens 20 mmHg systolisch erklärt Schwindel.</li>
<li><b>Puls</b> 30 Sekunden tasten, bei unregelmäßigem Schlag eine Minute. Unter 50/min: EKG schreiben.</li>
<li><b>Ödem prüfen:</b> Daumen etwa 10 Sekunden auf das Schienbein (Tibia) drücken. Eine bleibende Delle spricht für Wassereinlagerung.</li>
<li><b>Seitenvergleich:</b> Ein Bein dick und schmerzhaft spricht für eine Thrombose, nicht für Amlodipin.</li>
<li><b>Halsvenen und Lunge:</b> Gestaute Venen und feuchte Rasselgeräusche sprechen für Herzschwäche.</li>
<li><b>Herz abhören:</b> Ein raues Systolikum mit Fortleitung in den Hals kann eine Aortenstenose sein.</li></ul>
<p class="kt"><b>Merke:</b> Beidseitige Knöchelödeme ohne Atemnot, ohne Halsvenenstauung und mit freier Lunge passen zur Nebenwirkung. Einseitig heißt: Thrombose ausschließen.</p>` },
    { h: '7. Diagnostik', html: `<p>Für Amlodipin brauchen Sie keine festen Laborkontrollen. Bei Verapamil und Diltiazem ist das EKG der wichtigste Test:</p>
<table><tr><th>Untersuchung</th><th>Wann?</th><th>Was ändert das Ergebnis?</th></tr>
<tr><td><b>EKG mit 12 Ableitungen</b></td><td>Vor Verapamil/Diltiazem, nach Dosissteigerung, bei Schwindel</td><td>AV-Block II° oder III°: nicht geben oder absetzen</td></tr>
<tr><td><b>Echokardiographie</b></td><td>Bei Verdacht auf Herzschwäche oder Klappenfehler</td><td>Reduzierte Pumpkraft: kein Verapamil, kein Diltiazem</td></tr>
<tr><td><b>Blutdruck zu Hause</b></td><td>Nach etwa 4 Wochen</td><td>Ziel verfehlt: Kombination statt Höchstdosis</td></tr>
<tr><td><b>NT-proBNP, Albumin, Kreatinin, Urinstatus</b></td><td>Bei Ödemen unklarer Ursache</td><td>Auffällig: Herz, Leber oder Niere suchen</td></tr></table>
<p>Amlodipin erreicht den vollen Effekt erst nach ein bis zwei Wochen. Wer nach zwei Tagen verdoppelt, macht Schwindel und Ödeme.</p>
<p class="kt"><b>Merke:</b> Kein Verapamil oder Diltiazem ohne vorheriges EKG. Eine lange PQ-Zeit ist eine Warnung, ein AV-Block II° oder III° ein Verbot.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Geschwollene Beine unter Amlodipin sind nicht automatisch eine Nebenwirkung:</p>
<table class="mix"><tr><th>Ursache</th><th>Unterscheidendes Merkmal</th><th>Test</th></tr>
<tr><td><b>Amlodipin-Ödem</b></td><td>Beidseitig, abends stärker, Beginn nach Start oder Steigerung</td><td>Bessert sich nach Reduktion</td></tr>
<tr><td><b>Herzinsuffizienz</b></td><td>Atemnot, Gewichtszunahme, gestaute Halsvenen</td><td>NT-proBNP, Echo</td></tr>
<tr><td><b>Tiefe Venenthrombose</b></td><td>Einseitig, Wadenschmerz, warm</td><td>Wells-Score, Kompressionssonographie</td></tr>
<tr><td><b>Nephrotisches Syndrom</b></td><td>Lidödeme morgens, schäumender Urin</td><td>Eiweiß im Urin, Albumin</td></tr>
<tr><td><b>Venenschwäche</b></td><td>Krampfadern, braune Haut am Knöchel</td><td>Duplexsonographie</td></tr></table>
<p><b>Auch die Mittel nicht verwechseln:</b> Bei HOCM hilft Verapamil, denn es entspannt den Muskel und verlangsamt den Puls. Amlodipin senkt die Nachlast und verstärkt die Enge.</p>
<p class="kt"><b>Merke:</b> Falle „Verschreibungskaskade“: Wer Amlodipin-Ödeme mit Furosemid behandelt, erzeugt Kaliummangel und Stürze, aber keine schlanken Beine.</p>` },
    { h: '9. Therapie', html: `<table><tr><th>Mittel</th><th>Übliche Dosis (Erwachsene)</th><th>Wofür?</th></tr>
<tr><td><b>Amlodipin</b></td><td>5 mg 1×/Tag, höchstens 10 mg; bei Gebrechlichen oder Leberschaden 2,5 mg</td><td>Hypertonie, Angina pectoris</td></tr>
<tr><td><b>Lercanidipin</b></td><td>10–20 mg 1×/Tag, vor dem Essen</td><td>Hypertonie, oft weniger Ödeme</td></tr>
<tr><td><b>Verapamil retard</b></td><td>120–480 mg/Tag</td><td>Frequenzkontrolle bei VHF, Angina, Clusterkopfschmerz</td></tr>
<tr><td><b>Diltiazem retard</b></td><td>180–360 mg/Tag</td><td>Angina, Frequenzkontrolle</td></tr>
<tr><td><b>Nimodipin</b></td><td>60 mg alle 4 Stunden für 21 Tage</td><td>Nach aneurysmatischer Subarachnoidalblutung</td></tr>
<tr><td><b>Nifedipin retard</b></td><td>20 mg 2×/Tag</td><td>Schwangerschaftshypertonie, Raynaud-Syndrom</td></tr></table>
<ul><li><b>Hypertonie:</b> meist gleich als Zweierkombination mit ACE-Hemmer oder Sartan. Diese weiten auch die Venenseite und mindern so die Ödeme.</li>
<li><b>Angina pectoris:</b> weniger Nachlast, weniger Sauerstoffbedarf. Neben einem Betablocker nur Dihydropyridine geben.</li></ul>
<p><b>Kontraindikationen:</b></p>
<ul><li><b>Alle:</b> kardiogener Schock, schwere Hypotonie.</li>
<li><b>Dihydropyridine:</b> hochgradige Aortenstenose, HOCM; kurz wirksames Nifedipin auch bei akutem Koronarsyndrom.</li>
<li><b>Verapamil, Diltiazem:</b> HFrEF, AV-Block II°/III°, Sick-Sinus-Syndrom ohne Schrittmacher, Betablocker, WPW mit Vorhofflimmern, Breitkomplextachykardie.</li></ul>
<p><b>Wechselwirkungen:</b> Verapamil und Diltiazem hemmen CYP3A4. Simvastatin dann höchstens 20 mg/Tag, gilt auch bei Amlodipin; sonst droht Muskelzerfall. Digoxinspiegel kontrollieren, Dabigatrandosis prüfen.</p>
<p class="kt"><b>Merke:</b> Betablocker plus Amlodipin: ja. Betablocker plus Verapamil oder Diltiazem: nein, weil sich beide Bremsen am AV-Knoten addieren.</p>
<p class="kt"><b>Merke:</b> Schwaches Herz (HFrEF): Verapamil und Diltiazem verboten. Amlodipin ist erlaubt, bessert aber die Prognose nicht.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p><b>Szene auf Station:</b> Herr B., 66, hat trotz Ramipril 160/95 mmHg. Der Stationsarzt möchte Amlodipin ergänzen.</p>
<ol><li><b>Prüfen:</b> Medikationsplan, Vorerkrankungen, Herzgeräusch, letztes EKG. So finden Sie Kontraindikationen, bevor sie schaden.</li>
<li><b>Aufklären:</b> „Die Tablette macht die Blutgefäße weiter. Die Knöchel können anschwellen. Das ist meist harmlos, aber sagen Sie uns bitte Bescheid und setzen Sie nichts allein ab.“</li>
<li><b>Anordnen:</b> schriftlich „Amlodipin 5 mg 1-0-0“. Die Pflege richtet das Mittel und misst den Blutdruck.</li>
<li><b>Visite:</b> Blutdruckwerte ansehen, nach Schwindel fragen, nicht täglich steigern.</li>
<li><b>Dokumentieren:</b> Indikation, Dosis, Aufklärung, Verträglichkeit.</li>
<li><b>Entlassen:</b> neuer bundeseinheitlicher Medikationsplan. Im Arztbrief: „Neu: Amlodipin 5 mg wegen unzureichender Blutdruckeinstellung. Wir bitten um Kontrolle in vier Wochen.“</li></ol>
<p><b>Oberarzt sofort informieren</b> bei Puls unter 40/min, neuem AV-Block II° oder III°, Ohnmacht, systolischem Druck unter 90 mmHg oder Verdacht auf Überdosis.</p>
<p class="kt"><b>Merke:</b> Jede Änderung braucht im Arztbrief einen Grund. Sonst verordnet der Hausarzt später vielleicht wieder die gefährliche Kombination.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Notfall Überdosis:</b> Ein Patient hat zwei Packungen Verapamil retard geschluckt. Er ist wach, Puls 58/min. Trotzdem ist er in Lebensgefahr, denn die Tabletten geben den Wirkstoff über Stunden frei.</p>
<p><b>Befund:</b> Bradykardie, Schock, dazu <b>hoher Blutzucker</b>, weil auch die Insulinfreisetzung Calcium braucht. Das unterscheidet sie oft von der Betablockervergiftung.</p>
<ol><li><b>ABCDE, Monitor, Hilfe:</b> Intensivteam, Oberarzt und Giftnotruf.</li>
<li><b>Aktivkohle</b> 50 g nur bei wachem Patienten; bei Retardtabletten Darmspülung mit dem Giftnotruf besprechen.</li>
<li><b>Calciumgluconat 10 %</b> 30–60 ml langsam i.v., wiederholbar: mehr Calcium drängt durch die freien Kanäle.</li>
<li><b>Noradrenalin oder Adrenalin</b> über Perfusor: hebt Druck und Puls.</li>
<li><b>Hochdosis-Insulin</b> 1 IE/kg als Bolus, dann 1 IE/kg/h und mehr, immer mit Glukose. Der geschwächte Herzmuskel kann Zucker so wieder als Brennstoff nutzen.</li>
<li><b>Atropin, Schrittmacher, ECMO</b>, wenn das nicht reicht.</li></ol>
<p>Unter Insulin Blutzucker und Kalium engmaschig messen, denn beide fallen.</p>
<p class="kt"><b>Merke:</b> Langsamer Puls + Schock + hoher Zucker = an Calciumantagonisten denken. Calcium, Katecholamine, Hochdosis-Insulin mit Glukose, Giftnotruf.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>So bauen Sie jede Antwort zu einem Medikament auf:</b> Gruppe → Wirkmechanismus → Indikation → Nebenwirkung → Kontraindikation → Wechselwirkung → Überwachung.</p>
<ul><li><b>Häufige Einstiegsfrage:</b> „Nennen Sie die Gruppen der Calciumantagonisten.“ Beginnen Sie mit dem Wirkort, nicht mit einer Namensliste.</li>
<li><b>Beliebte Nachfrage:</b> „Und wenn der Patient schon Bisoprolol nimmt?“ Antwort: Amlodipin ja, Verapamil nein, mit Begründung AV-Knoten.</li>
<li><b>Falle Schwangerschaft:</b> Ältere Skripte verbieten alle Calciumantagonisten. <span class="tag new">NEU</span> Nifedipin retard ist heute ein Standardmittel.</li>
<li><b>Falle vasospastische Angina:</b> Calciumantagonist ja; Betablocker können den Krampf verstärken.</li></ul>
<p class="kt"><b>Merke:</b> Satz für die Prüfung: „Dihydropyridine senken die Nachlast, Verapamil bremst Sinus- und AV-Knoten; deshalb nie mit Betablocker und nie bei HFrEF.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AV</dt><dd>atrioventrikulär, zwischen Vorhof und Kammer</dd><dt>CYP3A4</dt><dd>Cytochrom P450 3A4, Abbauenzym in Leber und Darm</dd><dt>ECMO</dt><dd>extrakorporale Membranoxygenierung</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>HFrEF</dt><dd>Herzinsuffizienz mit reduzierter Ejektionsfraktion</dd><dt>HOCM</dt><dd>hypertrophe obstruktive Kardiomyopathie</dd><dt>IE</dt><dd>Internationale Einheiten</dd><dt>NT-proBNP</dt><dd>Herzhormon-Vorstufe, erhöht bei Herzschwäche</dd><dt>VHF</dt><dd>Vorhofflimmern</dd><dt>WPW</dt><dd>Wolff-Parkinson-White-Syndrom</dd></dl>` }
  ],
  bilder: [
    {titel: "Gefäß oder Herz?", abschnitt: "3. Wirkmechanismus und Gruppen", text: "Die Linie zeigt, wo das Mittel vor allem wirkt. Links Amlodipin: fast nur am Gefäß. Rechts Verapamil: vor allem am Herzen, es bremst Puls und AV-Knoten. Diltiazem liegt dazwischen. Deshalb darf man nur Amlodipin mit einem Betablocker kombinieren.", svg: "<svg viewBox=\"0 0 446 170\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"100\" y=\"18\" text-anchor=\"middle\" class=\"b tac\">wirkt am Gefäß</text><text x=\"350\" y=\"18\" text-anchor=\"middle\" class=\"b tbad\">wirkt am Herzen</text><path class=\"mut\" d=\"M40 60 H410\" style=\"stroke-width:4\"/><circle class=\"fa\" cx=\"56\" cy=\"60\" r=\"14\"/><circle class=\"ac\" cx=\"56\" cy=\"60\" r=\"14\"/><circle class=\"fwarn\" cx=\"225\" cy=\"60\" r=\"14\"/><circle class=\"warn\" cx=\"225\" cy=\"60\" r=\"14\"/><circle class=\"fbad\" cx=\"384\" cy=\"60\" r=\"14\"/><circle class=\"bad\" cx=\"384\" cy=\"60\" r=\"14\"/><text x=\"62\" y=\"94\" text-anchor=\"middle\" class=\"b\">Amlodipin</text><text x=\"62\" y=\"112\" text-anchor=\"middle\" class=\"sm\">Puls gleich</text><text x=\"62\" y=\"128\" text-anchor=\"middle\" class=\"sm b tok\">Betablocker: ja</text><text x=\"225\" y=\"94\" text-anchor=\"middle\" class=\"b\">Diltiazem</text><text x=\"225\" y=\"112\" text-anchor=\"middle\" class=\"sm\">Puls langsamer</text><text x=\"225\" y=\"128\" text-anchor=\"middle\" class=\"sm b tbad\">Betablocker: nein</text><text x=\"384\" y=\"94\" text-anchor=\"middle\" class=\"b\">Verapamil</text><text x=\"384\" y=\"112\" text-anchor=\"middle\" class=\"sm\">Puls langsamer</text><text x=\"384\" y=\"128\" text-anchor=\"middle\" class=\"sm b tbad\">Betablocker: nein</text><text x=\"20\" y=\"160\" text-anchor=\"start\" class=\"sm\">Schwaches Herz (HFrEF): Diltiazem und Verapamil verboten</text></svg>"},
    {titel: "Warum die Knöchel schwellen", abschnitt: "4. Klinik: Nebenwirkungen verstehen", text: "Blut fließt von links durch die Kapillare in die Vene. Unter Amlodipin wird die Arteriole weit, die Vene aber nicht. Es strömt mehr hinein, als leicht abfließt: Der Druck presst Wasser ins Gewebe. Darum helfen Diuretika kaum, eine kleinere Dosis oder ein Partner wie Ramipril schon.", svg: "<svg viewBox=\"0 0 440 194\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"b\">Normal</text><path class=\"bad\" d=\"M14 70 H76\" style=\"stroke-width:8\"/><path class=\"ac\" d=\"M144 70 H206\" style=\"stroke-width:10\"/><rect class=\"fp\" x=\"76\" y=\"46\" width=\"68\" height=\"48\"/><path class=\"ln\" d=\"M76 46 h68 v48 h-68 Z\"/><text x=\"110\" y=\"74\" text-anchor=\"middle\" class=\"sm\">Kapillare</text><text x=\"44\" y=\"42\" text-anchor=\"middle\" class=\"sm tbad\">Arteriole</text><text x=\"176\" y=\"42\" text-anchor=\"middle\" class=\"sm tac\">Vene</text><path class=\"ac\" d=\"M110.0 98 L110.0 122 M114.2 115.2 L110.0 122 L105.8 115.2\" style=\"stroke-width:3\"/><text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"sm b tok\">wenig Wasser tritt aus</text><text x=\"330\" y=\"18\" text-anchor=\"middle\" class=\"b\">Unter Amlodipin</text><path class=\"bad\" d=\"M234 70 H296\" style=\"stroke-width:22\"/><path class=\"ac\" d=\"M364 70 H426\" style=\"stroke-width:10\"/><rect class=\"fp\" x=\"296\" y=\"46\" width=\"68\" height=\"48\"/><path class=\"ln\" d=\"M296 46 h68 v48 h-68 Z\"/><text x=\"330\" y=\"74\" text-anchor=\"middle\" class=\"sm\">Kapillare</text><text x=\"264\" y=\"42\" text-anchor=\"middle\" class=\"sm tbad\">Arteriole</text><text x=\"396\" y=\"42\" text-anchor=\"middle\" class=\"sm tac\">Vene</text><path class=\"ac\" d=\"M308.0 98 L308.0 136 M312.2 129.2 L308.0 136 L303.8 129.2\" style=\"stroke-width:5\"/><path class=\"ac\" d=\"M330.0 98 L330.0 136 M334.2 129.2 L330.0 136 L325.8 129.2\" style=\"stroke-width:5\"/><path class=\"ac\" d=\"M352.0 98 L352.0 136 M356.2 129.2 L352.0 136 L347.8 129.2\" style=\"stroke-width:5\"/><text x=\"330\" y=\"160\" text-anchor=\"middle\" class=\"sm b tbad\">viel Wasser im Gewebe: Ödem</text><text x=\"220\" y=\"184\" text-anchor=\"middle\" class=\"sm\">Das Blut strömt leichter hinein als hinaus. Zu viel Wasser im Körper ist es nicht.</text></svg>"}
  ],
  notes: {
    'L-Typ-Calciumkanäle': 'Kanäle, durch die Calcium in Muskelzellen von Gefäß und Herz strömt. Ohne Calcium kann sich der Muskel nicht zusammenziehen: Das Gefäß wird weit, das Herz schlägt schwächer.',
    'Dihydropyridine': 'Gruppe mit der Endung „-dipin“ (z. B. Amlodipin). Sie weiten fast nur Gefäße und sind die üblichen Blutdruckmittel dieser Klasse.',
    'Nachlast': 'Widerstand, gegen den die linke Kammer auswerfen muss, vor allem der Blutdruck in den Arterien. Sinkt er, braucht das Herz weniger Sauerstoff.',
    'Klasse-IV-Antiarrhythmikum': 'Gruppe IV nach Vaughan-Williams: Calciumkanalblocker, die den AV-Knoten bremsen (Verapamil, Diltiazem).',
    'Reflextachykardie': 'Fällt der Blutdruck plötzlich, steuert der Körper mit Sympathikus gegen, das Herz rast. Das kostet Sauerstoff und ist bei KHK gefährlich.',
    'AV-Knoten-Reentry': 'Die Erregung kreist im AV-Knoten: plötzliches, regelmäßiges Herzrasen mit etwa 150–220/min. Reihenfolge: Pressversuch (vagales Manöver), dann Adenosin, dann z. B. Verapamil.',
    'Clusterkopfschmerz': 'Heftigste einseitige Schmerzattacken um das Auge mit Tränen und laufender Nase, 15–180 Minuten, Patient läuft umher. Im Anfall 100 % Sauerstoff und Triptan; Verapamil beugt vor (EKG-Kontrollen).',
    'Vasospasmen': 'Krampfartige Verengung der Hirnarterien etwa ab Tag 3–4 nach der Blutung. Folge kann ein Hirninfarkt sein. Nimodipin verbessert das Ergebnis, der Blutdruck muss dabei überwacht werden.',
    'Tokolyse off-label': 'Wehenhemmung mit Nifedipin ist üblich und durch Leitlinien gestützt, aber dafür nicht zugelassen. Die Patientin muss darüber aufgeklärt werden, und das wird dokumentiert.',
    'präkapillär, sprechen nicht auf Diuretika an': 'Das Mittel weitet die Arteriole vor der Kapillare, aber nicht die Vene dahinter. Der Druck presst Flüssigkeit ins Gewebe. Es ist also kein Wasserüberschuss. Hilfe: Dosis senken, wechseln oder ACE-Hemmer/Sartan dazugeben.',
    'Flush': 'Plötzliche Rötung und Wärme im Gesicht durch weite Hautgefäße. Unangenehm, aber harmlos.',
    'Gingivahyperplasie': 'Wucherndes Zahnfleisch. Weitere Auslöser sind Phenytoin und Ciclosporin. Gute Mundhygiene hilft, sonst Mittel wechseln.',
    'P-Glykoprotein': 'Pumpe in Darm, Niere und Blut-Hirn-Schranke, die Medikamente aus der Zelle hinauswirft. Wird sie gehemmt, bleibt mehr im Körper, z. B. Digoxin.',
    'kardiogener Schock': 'Das Herz pumpt so schwach, dass die Organe zu wenig Blut bekommen, meist nach großem Infarkt. Gefäßerweiternde oder herzschwächende Mittel wären hier tödlich.',
    'Steal': '„Stehl-Effekt“: Gesunde Gefäße weiten sich und ziehen Blut ab. Die kranke, ohnehin maximal weite Region bekommt noch weniger.',
    'präexzitiertem Vorhofflimmern': 'Vorhofflimmern bei zusätzlicher Leitungsbahn (WPW). EKG: sehr schnell, unregelmäßig, breite QRS-Komplexe. Bremst man den AV-Knoten, rasen die Impulse über die Zusatzbahn in die Kammer.',
    'Breitkomplextachykardie unklarer Genese': 'Schnelles Herzrasen mit QRS ≥ 120 ms. Bis zum Beweis des Gegenteils ist es eine Kammertachykardie. Verapamil kann hier zum Kreislaufstillstand führen.',
    'akzessorische Bahn': 'Zusätzliche angeborene Leitung zwischen Vorhof und Kammer. Sie bremst Impulse nicht wie der AV-Knoten.',
    'Hyperglykämie (Hemmung der Insulinfreisetzung)': 'Auch die Betazelle braucht Calcium, um Insulin auszuschütten. Hoher Zucker spricht darum für eine Vergiftung mit Calciumantagonisten und eher gegen Betablocker, die oft Unterzucker machen.',
    'Retardpräparaten': 'Tabletten, die den Wirkstoff langsam freigeben. Bei Überdosis kommen die Symptome oft erst nach vielen Stunden, darum lange am Monitor überwachen. Nie zerkleinern oder mörsern.',
    'akutes Koronarsyndrom/instabile Angina': 'Der Herzmuskel leidet akut unter Sauerstoffmangel. Schnell wirkendes Nifedipin löst Herzrasen und Blutdruckabfall aus und vergrößert den Schaden.',
    'ACS': 'Akutes Koronarsyndrom: Sammelbegriff für instabile Angina pectoris, NSTEMI und STEMI. Meist reißt eine Plaque in einer Herzkranzarterie ein, und ein Gerinnsel verengt oder verschließt das Gefäß. Notfall: sofort EKG und Troponin.',
    'AV': 'Atrioventrikulär = zwischen Vorhof und Kammer. Der AV-Knoten leitet die Erregung verzögert zur Kammer weiter. Beim AV-Block ist diese Leitung verlangsamt (Grad I), teilweise (Grad II) oder ganz (Grad III) unterbrochen.',
    'CYP3A4': 'Wichtigstes Abbauenzym für Medikamente in Leber und Darm. Hemmer (z. B. Clarithromycin, Azole, Grapefruit) lassen Spiegel steigen, Induktoren (z. B. Rifampicin, Johanniskraut) lassen sie sinken. Vor jedem neuen Mittel an Wechselwirkungen denken.',
    'DOAK': 'Direkte orale Antikoagulanzien: Apixaban, Rivaroxaban, Edoxaban (hemmen Faktor Xa) und Dabigatran (hemmt Thrombin). Feste Dosis, schneller Wirkeintritt und keine INR-Kontrolle, aber die Nierenfunktion muss man beachten.',
    'ECMO': 'Extrakorporale Membranoxygenierung: Eine Maschine pumpt das Blut aus dem Körper, reichert es mit Sauerstoff an und gibt es zurück. Überbrückt schwerstes Kreislauf- oder Lungenversagen, bis das Organ sich erholt oder das Gift abgebaut ist.',
    'EF': 'Ejektionsfraktion: Anteil des Blutes, den die linke Kammer pro Schlag auswirft, gemessen im Herzecho. Normal sind etwa 55–70 %, unter 50 % gilt sie nach ESC 2026 als reduziert (früher erst bis 40 %).',
    'HFrEF': 'Herzinsuffizienz mit reduzierter Ejektionsfraktion (EF unter 50 %, ESC 2026; früher ≤ 40 %): Der Herzmuskel pumpt zu schwach. Für diese Form ist am besten belegt, dass Medikamente das Leben verlängern.',
    'HOCM': 'Hypertrophe obstruktive Kardiomyopathie: Das verdickte Septum verengt den Ausflusstrakt der linken Kammer. Alles, was das Herz kräftiger schlagen lässt oder den Gefäßwiderstand senkt, verstärkt die Enge.',
    'HWZ': 'Halbwertszeit: Zeit, in der die Konzentration im Blut auf die Hälfte sinkt. Sie bestimmt, wie oft man ein Mittel gibt und wie lange die Wirkung nach dem Absetzen anhält.',
    'NW': 'Nebenwirkung(en): unerwünschte Wirkungen eines Medikaments bei normaler Anwendung. Über häufige und über gefährliche muss der Arzt den Patienten aufklären.',
    'SAB': 'Subarachnoidalblutung: Blutung zwischen den Hirnhäuten, meist aus einem geplatzten Aneurysma. Leitsymptom ist der schlagartige Vernichtungskopfschmerz. Tage später können sich Hirngefäße verkrampfen (Vasospasmus).',
    'WPW': 'Wolff-Parkinson-White-Syndrom: Eine angeborene Zusatzleitung verbindet Vorhof und Kammer am AV-Knoten vorbei. Im EKG sieht man eine kurze PQ-Zeit und eine Deltawelle.',
    'Verschreibungskaskade': 'Eine Nebenwirkung wird für eine neue Krankheit gehalten und mit einem weiteren Medikament behandelt. Das macht wieder Nebenwirkungen. Darum bei jedem neuen Symptom fragen: Kann es von einer Tablette kommen?',
    'negativ inotrop': 'Inotrop = betrifft die Schlagkraft. Negativ inotrop heißt: Das Herz schlägt schwächer. Bei gesundem Herzen meist unwichtig, bei Herzschwäche gefährlich.',
    'negativ chronotrop': 'Chronotrop = betrifft den Takt (griechisch chronos, Zeit). Negativ chronotrop heißt: Der Puls wird langsamer.',
    'negativ dromotrop': 'Dromotrop = betrifft die Leitung (griechisch dromos, Lauf). Negativ dromotrop heißt: Der AV-Knoten leitet langsamer. Im EKG wird die PQ-Zeit länger.',
    'Sick-Sinus-Syndrom': 'Kranker Sinusknoten, meist im Alter: Der Puls ist zu langsam, macht Pausen oder wechselt mit Herzrasen. Bremsende Mittel dürfen dann nur mit Schrittmacher gegeben werden.',
    'Hochdosis-Insulin': 'Viel höhere Dosis als bei Diabetes, etwa 1 IE/kg pro Stunde und mehr. Nur auf der Intensivstation, immer mit Glukoseinfusion. Blutzucker anfangs alle 15–30 Minuten, Kalium stündlich messen.',
    'Giftnotruf': 'Telefonische Beratung rund um die Uhr, in Bayern z. B. der Giftnotruf München. Nennen Sie Mittel, Menge, Uhrzeit, Gewicht und Zustand. Den Rat mit Uhrzeit dokumentieren.',
    'bundeseinheitlicher Medikationsplan': 'Standardisierte Tabelle mit Wirkstoff, Stärke, Einnahmezeit (morgens-mittags-abends-nachts) und Grund. Gesetzlich Versicherte mit mindestens drei Dauermedikamenten haben darauf Anspruch.',
    'Raynaud-Syndrom': 'Anfallsartige Gefäßkrämpfe der Finger bei Kälte oder Stress: erst weiß, dann blau, dann rot. Nifedipin oder Amlodipin weitet die Gefäße.',
    'ABCDE': 'Reihenfolge der Notfalluntersuchung: Atemweg (A), Atmung (B), Kreislauf (C), Bewusstsein (D), entkleideter Körper und Umgebung (E). Man behandelt jedes Problem sofort, bevor man zum nächsten Buchstaben geht.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer (Endung „-pril“) senken den Blutdruck, weil weniger Angiotensin II entsteht. Sie ergänzen Amlodipin gut und mindern Knöchelödeme.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Aktivität des Herzens auf. Vor Verapamil achtet man auf Puls, PQ-Zeit, Blockbilder und die Breite der QRS-Komplexe.',
    'IE': 'Internationale Einheiten: Maß für die Wirkung, z. B. bei Insulin. Im Rezept ausschreiben, weil Kürzel zu gefährlichen Verwechslungen führen.',
    'NT-proBNP': 'Bruchstück eines Hormons, das der gedehnte Herzmuskel freisetzt. Ein normaler Wert macht Herzschwäche als Ursache von Ödemen unwahrscheinlich.',
    'PQ': 'PQ-Zeit: Weg der Erregung vom Vorhof bis zur Kammer. Normal 120–200 ms. Länger als 200 ms heißt AV-Block I°, der AV-Knoten leitet also schon langsam.',
    'VHF': 'Vorhofflimmern: Die Vorhöfe zucken ungeordnet, der Puls ist unregelmäßig und oft schnell. Verapamil lässt weniger Impulse durch den AV-Knoten, der Puls sinkt.',
    'Arteriole': 'Kleinste Arterie direkt vor den Haargefäßen. Ihre Muskeln bestimmen am stärksten den Gefäßwiderstand und damit den Blutdruck. Genau hier wirkt Amlodipin.',
    'Vorlast': 'Füllung des Herzens vor dem Schlag. Sie hängt davon ab, wie viel Blut aus den Venen zurückkommt. Nitrate und Diuretika senken sie; Amlodipin senkt vor allem die Nachlast, also den Widerstand beim Auswerfen.',
    'Wells-Score': 'Punktesystem, mit dem man vor weiteren Tests schätzt, wie wahrscheinlich eine Beinvenenthrombose ist. Bei niedriger Wahrscheinlichkeit folgt ein D-Dimer-Test, bei hoher gleich der Ultraschall.',
    'Aortenstenose': 'Die Aortenklappe öffnet nicht weit genug. Das Herz kann dann nicht mehr Blut auswerfen, wenn die Gefäße plötzlich weit werden: Der Blutdruck stürzt ab. Typisch ist ein raues Geräusch, das in den Hals fortgeleitet wird.',
    'Darmspülung': 'Große Mengen einer Macrogol-Lösung werden getrunken oder über eine Magensonde gegeben, bis klare Flüssigkeit kommt. So werden Retardtabletten ausgeschwemmt, bevor sie ihren Wirkstoff abgeben.',
    'Katecholamine': 'Kreislaufmittel wie Adrenalin, Noradrenalin und Dobutamin. Sie heben Blutdruck, Puls oder Herzkraft und werden auf der Intensivstation über eine Spritzenpumpe gegeben.'
  },
  flashcards: [
    { q: 'Wo wirken Dihydropyridine wie Amlodipin überwiegend?', a: 'An der glatten Gefäßmuskulatur (arterielle Vasodilatation).' },
    { q: 'Welche Nebenwirkungen (NW) sind für Amlodipin typisch?', a: 'Knöchelödeme, Flush, Kopfschmerz, Gingivahyperplasie.' },
    { q: 'Warum ist unretardiertes Nifedipin beim akuten Koronarsyndrom (ACS) kontraindiziert?', a: 'Reflextachykardie und Blutdruckabfall verschlechtern die Ischämie.' },
    { q: 'Welchen Calciumantagonisten gibt man nach einer Subarachnoidalblutung (SAB) gegen Vasospasmen?', a: 'Nimodipin (60 mg alle 4 h p.o. für 21 Tage).' },
    { q: 'Warum gibt man kein Verapamil bei Vorhofflimmern mit WPW-Syndrom (präexzitiertes Vorhofflimmern)?', a: 'AV-Knoten-Blockade begünstigt Leitung über die akzessorische Bahn → Kammerflimmern.' },
    { q: 'Welche Mittel sind bei vasospastischer Angina (Prinzmetal) erste Wahl?', a: 'Calciumantagonisten (plus Nitrate); keine Betablocker.' },
    { q: 'Welcher Calciumantagonist ist bei hypertropher obstruktiver Kardiomyopathie (HOCM) erlaubt?', a: 'Verapamil (Dihydropyridine sind kontraindiziert).' },
    { q: 'Wie behandelt man eine Vergiftung mit Calciumantagonisten?', a: 'Calcium i.v., Katecholamine, hoch dosiert Insulin + Glukose, ggf. Schrittmacher/ECMO.' },
    { q: 'Warum macht Amlodipin kaum Reflextachykardie?', a: 'Lange Halbwertszeit (ca. 35–50 h) und langsamer Wirkeintritt – keine abrupte Blutdrucksenkung.' },
    { q: 'Welche Interaktion hat Verapamil mit Digoxin?', a: 'P-Glykoprotein-Hemmung → Digoxinspiegel ↑.' },
    { q: 'Was bewirkt die Blockade der L-Typ-Calciumkanäle am Gefäß und am Herzen?', a: 'Gefäß wird weit, Nachlast sinkt. Herz schlägt langsamer, leitet langsamer und schlägt schwächer.' },
    { q: 'Warum helfen Diuretika nicht gegen Amlodipin-Ödeme?', a: 'Es ist kein Wasserüberschuss: Die Arteriole ist weit, die Vene nicht, und der Druck presst Flüssigkeit ins Gewebe.' },
    { q: 'Warum vermindert ein ACE-Hemmer die Knöchelödeme unter Amlodipin?', a: 'Er weitet auch die Venenseite. Dadurch sinkt der Druck in der Kapillare.' },
    { q: 'Welchen Calciumantagonisten dürfen Sie mit einem Betablocker kombinieren?', a: 'Nur Dihydropyridine wie Amlodipin. Mit Verapamil oder Diltiazem drohen AV-Block und Asystolie.' },
    { q: 'Wie hoch sind Start- und Höchstdosis von Amlodipin?', a: '5 mg einmal täglich, höchstens 10 mg. Bei Gebrechlichen oder Leberschaden mit 2,5 mg beginnen.' },
    { q: 'Welche Untersuchung machen Sie, bevor Sie Verapamil oder Diltiazem geben?', a: 'Ein EKG (AV-Block?); bei Verdacht auf Herzschwäche oder Klappenfehler auch ein Echo.' },
    { q: 'Wie hoch darf Simvastatin zusammen mit Amlodipin, Verapamil oder Diltiazem höchstens dosiert werden?', a: '20 mg pro Tag, sonst steigt das Risiko für Muskelzerfall.' },
    { q: 'Welcher Laborwert spricht bei Bradykardie und Schock eher für Calciumantagonisten als für Betablocker?', a: 'Hoher Blutzucker, weil die Insulinfreisetzung gehemmt ist.' },
    { q: 'Warum gibt man bei einer Vergiftung mit Calciumantagonisten Hochdosis-Insulin?', a: 'Der geschwächte Herzmuskel kann Glukose wieder als Brennstoff nutzen und schlägt kräftiger. Immer mit Glukose, Blutzucker und Kalium überwachen.' }
  ],
  pruefung: [
    { q: 'Welche Calciumantagonisten kennen Sie und worin unterscheiden sie sich?', a: 'Man unterscheidet drei Gruppen, die alle den L-Typ-Calciumkanal blockieren. Dihydropyridine wie Amlodipin wirken fast nur an den Gefäßen, senken den Blutdruck und werden bei Hypertonie und Angina eingesetzt. Verapamil wirkt überwiegend am Herzen, verlangsamt Frequenz und AV-Überleitung und dient der Frequenzkontrolle bei supraventrikulären Tachykardien. Diltiazem nimmt eine Mittelstellung ein; Verapamil und Diltiazem sind bei HFrEF, höhergradigem AV-Block und in Kombination mit Betablockern kontraindiziert.' },
    { q: 'Eine Patientin unter Amlodipin klagt über geschwollene Knöchel. Was tun Sie?', a: 'Knöchelödeme sind eine typische dosisabhängige Nebenwirkung der Dihydropyridine durch präkapilläre Vasodilatation. Ich schließe aber zunächst andere Ursachen wie Herzinsuffizienz, Nierenerkrankung, Hypalbuminämie oder eine Thrombose aus. Diuretika helfen bei diesem Ödem kaum. Sinnvoll sind eine Dosisreduktion, die Kombination mit einem ACE-Hemmer oder Sartan, das die Ödeme vermindert, oder der Wechsel auf ein lipophileres Dihydropyridin wie Lercanidipin oder auf eine andere Substanzklasse.' },
    { q: 'Ein Patient mit Breitkomplextachykardie ist stabil. Dürfen Sie Verapamil geben?', a: 'Nein, bei einer Breitkomplextachykardie unklarer Genese gehe ich bis zum Beweis des Gegenteils von einer ventrikulären Tachykardie aus. Verapamil kann hier zu schwerer Hypotonie und Kammerflimmern führen, ebenso bei präexzitiertem Vorhofflimmern. Beim stabilen Patienten schreibe ich ein 12-Kanal-EKG und gebe Amiodaron oder führe eine elektive elektrische Kardioversion in Sedierung durch. Bei Instabilität erfolgt sofort die synchronisierte Kardioversion.' },
    { q: 'Ein Patient mit KHK nimmt Bisoprolol und hat weiter Angina pectoris. Welchen Calciumantagonisten geben Sie dazu und warum?', a: 'Ich gebe ein Dihydropyridin, zum Beispiel Amlodipin 5 mg einmal täglich. Es senkt die Nachlast und damit den Sauerstoffbedarf des Herzens, ohne den AV-Knoten zu bremsen. Verapamil oder Diltiazem kombiniere ich nicht mit dem Betablocker, weil schwere Bradykardie, AV-Block und eine Verschlechterung der Pumpfunktion drohen. Vorher schließe ich eine hochgradige Aortenstenose und eine instabile Angina aus. Ich kläre über Knöchelödeme und Flush auf und kontrolliere Beschwerden und Blutdruck nach etwa vier Wochen.' },
    { q: 'Eine Patientin mit Herzinsuffizienz und EF 30 % braucht ein weiteres Blutdruckmittel. Welche Rolle spielen Calciumantagonisten?', a: 'Zuerst dosiere ich die Mittel aus, die bei HFrEF das Leben verlängern: ACE-Hemmer oder Sacubitril/Valsartan, Betablocker, Mineralokortikoid-Rezeptorantagonist und SGLT2-Hemmer. Verapamil und Diltiazem sind kontraindiziert, weil sie die Pumpkraft schwächen. Bleibt der Blutdruck danach zu hoch, ist Amlodipin möglich. Es verbessert die Prognose nicht, verschlechtert sie aber auch nicht. Neue Beinödeme muss ich dann sorgfältig von einer Dekompensation unterscheiden, also Gewicht, Halsvenen, Lunge und NT-proBNP prüfen.' },
    { q: 'Ein junger Mann hat vor einer Stunde 30 Tabletten Verapamil retard geschluckt und ist beschwerdefrei. Wie gehen Sie vor?', a: 'Die Beschwerdefreiheit beruhigt mich nicht, denn Retardtabletten wirken verzögert. Ich beginne mit ABCDE, Monitor, 12-Kanal-EKG, Blutzucker, Blutgasanalyse und zwei Zugängen, rufe den Giftnotruf an und informiere Oberarzt und Intensivstation. Solange er wach ist, gebe ich Aktivkohle und bespreche eine Darmspülung. Bei Bradykardie oder Hypotonie gebe ich Calcium, Katecholamine und früh Hochdosis-Insulin mit Glukose; Schrittmacher und ECMO sind Reserven. Er bleibt mindestens 24 Stunden überwacht. Ich frage offen nach Suizidgedanken, lasse ihn nicht allein und melde das psychiatrische Konsil an.' }
  ],
  fall: {
    titel: 'Zwei Bremsen am AV-Knoten: Schwindel nach einem neuen Rezept',
    grund: 'Frau M., 72 Jahre, wird vom Rettungsdienst in die Notaufnahme gebracht, weil sie beim Aufstehen kurz bewusstlos geworden ist.',
    anamnese: 'Die Pflege stuft Frau M. bei der Triage wegen Puls 34/min als sehr dringend ein und schließt sofort den Monitor an. „Was ist genau passiert?“ – Beim Aufstehen sei ihr schwarz vor Augen geworden, sie sei auf das Sofa gesunken, nur Sekunden bewusstlos. „Hatten Sie Schmerzen in der Brust oder Atemnot?“ – Nein, nur große Schwäche seit zwei Tagen. „Hat sich an Ihren Tabletten etwas geändert?“ – Ja, in einer Vertretungspraxis habe sie vor drei Tagen etwas Neues gegen die Brustenge bekommen. „Haben Sie die Packungen dabei?“ – Die Tochter zeigt Metoprololsuccinat 95 mg 1-0-0 (seit Jahren) und neu Verapamil retard 240 mg 1-0-0, dazu Ramipril 5 mg, ASS 100 mg, Atorvastatin 40 mg. „Haben Sie versehentlich mehr Tabletten genommen?“ – Nein. Vorerkrankungen: Hypertonie, stabile koronare Herzkrankheit. Keine Allergien.',
    befunde: 'Wach, blass, kaltschweißig. Blutdruck 84/50 mmHg, Puls 34/min regelmäßig, Atemfrequenz 18/min, SpO₂ 95 % ohne Sauerstoff, Temperatur 36,4 °C. Lunge frei, Halsvenen nicht gestaut, keine Beinödeme. Kein Herzgeräusch. Neurologisch unauffällig, keine Sturzverletzung.',
    diagnostik: '12-Kanal-EKG nach 3 Minuten: P-Wellen 78/min und QRS-Komplexe 34/min ohne festen Bezug, QRS schmal (90 ms), keine ST-Hebung. Blutgasanalyse: Kalium 4,4 mmol/l, Laktat 2,8 mmol/l, Glukose 148 mg/dl. Labor: Troponin zweimal unauffällig, Kreatinin 0,9 mg/dl, TSH normal. Bettseitiges Echo: Pumpfunktion normal, kein Klappenfehler, kein Perikarderguss.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau M., 72 Jahre, vorstellen, die sich nach einer kurzen Synkope mit einer Herzfrequenz von 34 pro Minute und einem Blutdruck von 84 zu 50 vorgestellt hat. Seit drei Tagen nimmt sie zusätzlich zu ihrem Betablocker Metoprolol auch Verapamil ein. Im EKG zeigt sich ein AV-Block dritten Grades mit schmalem Ersatzrhythmus. Kalium und Troponin sind normal. Ich gehe von einem medikamentös ausgelösten totalen AV-Block durch die Kombination beider Mittel aus. Wir haben beide Medikamente abgesetzt, Atropin, Calcium und Adrenalin gegeben, die Patientin auf die Intensivstation verlegt und halten einen Schrittmacher bereit.',
      diagnose: 'Symptomatischer AV-Block III. Grades durch Metoprolol plus Verapamil (Wechselwirkung, keine Überdosis)',
      ddx: 'Hinterwandinfarkt mit AV-Block (keine ST-Hebung, Troponin unauffällig); Hyperkaliämie (Kalium 4,4 mmol/l); altersbedingte Erkrankung des Leitungssystems (möglich, zeigt sich erst, wenn der Block nach dem Abklingen der Mittel bleibt); absichtliche Überdosis (Packungen vollständig, gezielt nachgefragt); Hypothyreose (TSH normal).',
      vorgehen: 'Schritt 1: Hilfe rufen, ABCDE, Monitor, zwei Zugänge und Schrittmacher-Elektroden aufkleben, weil der langsame Ersatzrhythmus jederzeit ausfallen kann. Schritt 2: EKG sofort, denn es trennt Sinusbradykardie, AV-Block und Infarkt. Schritt 3: Blutgasanalyse, weil Kalium in zwei Minuten vorliegt. Schritt 4: Medikationsplan lesen; hier liegt die Diagnose. Schritt 5: Oberarzt sofort dazuholen, da Synkope, Schock und AV-Block III° vorliegen. Schritt 6: Verlegung auf die Intensivstation; Verapamil retard wirkt noch Stunden nach. Dokumentiert werden Uhrzeiten, EKG-Ausdrucke, Dosen und Wirkung.',
      therapie: 'Metoprolol und Verapamil absetzen. Atropin 0,5 mg i.v., alle 3–5 Minuten bis höchstens 3 mg; bei schmalem QRS ist ein Versuch sinnvoll. Hier stieg der Puls nach 1,5 mg nur auf 38/min. Calciumgluconat 10 % 30 ml langsam i.v., weil ein Calciumantagonist beteiligt ist. Adrenalin 2–10 µg/min über Perfusor: Puls 56/min, Blutdruck 108/62 mmHg. Transkutanes Pacing mit Schmerzmittel und Sedierung, falls das nicht gereicht hätte. Nach 36 Stunden Sinusrhythmus 72/min mit normaler PQ-Zeit. Danach Metoprolol in niedriger Dosis und Amlodipin 5 mg gegen die Angina. Bliebe der Block bestehen, wäre ein dauerhafter Schrittmacher nötig. Aufklärung: „Die beiden Tabletten haben zusammen Ihr Herz zu stark gebremst. Bitte nehmen Sie Verapamil nie wieder zusammen mit Metoprolol.“ Im Arztbrief steht die Wechselwirkung an erster Stelle, die Nebenwirkung wird der Arzneimittelkommission gemeldet.'
    }
  },
  mcqs: [
    { q: 'Welcher Calciumantagonist ist bei HFrEF am ehesten vertretbar?', options: ['Verapamil', 'Diltiazem', 'Amlodipin', 'Nifedipin unretardiert'], answer: 2, explain: 'C richtig: Amlodipin ist prognostisch neutral, es schadet nicht und verlängert das Leben nicht. A und B falsch: Sie schwächen die Pumpkraft und sind bei HFrEF kontraindiziert. D falsch: schneller Druckabfall, Reflextachykardie, ungünstige Prognose. Merkhilfe: schwaches Herz, höchstens Amlodipin.' },
    { q: 'Eine 70-jährige Patientin nimmt Metoprolol. Welches zusätzliche Mittel birgt die größte Gefahr eines AV-Blocks?', options: ['Amlodipin', 'Ramipril', 'Verapamil', 'Indapamid', 'Lercanidipin'], answer: 2, explain: 'C richtig: Betablocker und Verapamil bremsen beide den AV-Knoten. A und E falsch: Dihydropyridine wirken fast nur am Gefäß. B falsch: ACE-Hemmer beeinflussen die Überleitung nicht direkt. D falsch: Das Diuretikum kann über Kaliummangel Rhythmusstörungen machen, blockiert den AV-Knoten aber nicht. Merkhilfe: „Zwei Bremsen, ein Knoten.“' },
    { q: 'Unter Amlodipin 10 mg treten beidseitige Knöchelödeme auf. Keine Atemnot, NT-proBNP und Urin normal. Der Blutdruck ist gut. Was ist am sinnvollsten?', options: ['Furosemid ergänzen', 'Trinkmenge auf 1 Liter begrenzen', 'Amlodipin auf 5 mg senken und einen ACE-Hemmer oder ein Sartan ergänzen', 'Auf Verapamil plus Betablocker umstellen'], answer: 2, explain: 'C richtig: Das Ödem ist dosisabhängig, und RAAS-Hemmer weiten auch die Venenseite. A falsch: kein Wasserüberschuss, das Diuretikum macht nur neue Nebenwirkungen. B falsch: Die Trinkmenge ist nicht die Ursache. D falsch: gefährliche Kombination am AV-Knoten. Merkhilfe: Umverteilung statt Überschuss.' },
    { q: 'Warum löst Amlodipin seltener eine Reflextachykardie aus als unretardiertes Nifedipin?', options: ['Es blockiert zusätzlich Betarezeptoren', 'Es flutet langsam an und wirkt lange', 'Es wirkt nur an Venen', 'Es bremst den Sinusknoten stark'], answer: 1, explain: 'B richtig: Ohne plötzlichen Druckabfall gibt es kaum Gegenregulation durch den Sympathikus. A falsch: Calciumantagonisten blockieren keine Betarezeptoren. C falsch: Dihydropyridine wirken vor allem an Arteriolen. D falsch: Das gilt für Verapamil. Merkhilfe: Das Tempo macht das Herzrasen.' },
    { q: 'Bewusstseinsgetrübter Patient, Puls 38/min, Blutdruck 75/40 mmHg, Blutzucker 290 mg/dl, kein Diabetes bekannt. Welche Vergiftung passt am besten?', options: ['Betablocker', 'Calciumantagonist', 'Opioid', 'Trizyklisches Antidepressivum'], answer: 1, explain: 'B richtig: Bradykardie, Schock und hoher Zucker, weil die Insulinfreisetzung Calcium braucht. A falsch: ähnlicher Kreislauf, der Zucker ist aber eher normal oder niedrig. C falsch: Leitzeichen wären enge Pupillen und schwache Atmung. D falsch: typisch sind Tachykardie und breiter QRS-Komplex. Merkhilfe: Calcium blockiert, Insulin blockiert, Zucker hoch.' },
    { q: 'Welcher Patient profitiert von Verapamil?', options: ['Patient mit HOCM und Belastungsatemnot, erhaltener Pumpfunktion', 'Patient mit EF 25 % und Vorhofflimmern', 'Patient mit WPW und Vorhofflimmern', 'Patient mit stabiler Breitkomplextachykardie'], answer: 0, explain: 'A richtig: Der Muskel entspannt sich, der Puls wird langsamer, und die Kammer füllt sich besser (Alternative zum Betablocker). B falsch: Verapamil schwächt die Pumpkraft. C falsch: Die Zusatzbahn leitet dann ungebremst, Kammerflimmern droht. D falsch: bis zum Beweis des Gegenteils eine Kammertachykardie. Merkhilfe: Verapamil braucht ein kräftiges Herz und schmale QRS-Komplexe.' }
  ]
});
