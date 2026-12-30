STUDY_CONTENT.add({
  units: ['anaesthetika'],
  title: 'Anästhetika und Muskelrelaxanzien',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'ESAIC-Leitlinie Peri-operatives Management der neuromuskulären Blockade (ESAIC 2023)',
    'ESAIC-Leitlinien Präoperative Nüchternheit (Erwachsene und Kinder 2011, Kinder 2022)',
    'S1-Leitlinie Therapie der malignen Hyperthermie (DGAI, AWMF 001-008, 2018)',
    'EMHG-Leitlinie Maligne Hyperthermie: Erkennen und Behandeln der Krise (EMHG, Aktualisierung 2024)',
    'Verordnung (EU) 2024/573 über fluorierte Treibhausgase (Desfluran, gültig ab 2026)',
    'S3-Leitlinie Analgesie, Sedierung und Delirmanagement in der Intensivmedizin (DAS-Leitlinie, AWMF 001-012, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 540–542', 'Last Minute Pharmakologie S. 150–157'],
  lecture: [
    { h: '1. Einführung', html: `<p>Auf dem Tisch der Anästhesistin liegen vier Spritzen: weiß wie Milch, dreimal klar. Eine macht schlafen, eine nimmt Schmerz, eine lähmt, eine hebt die Lähmung auf. Verwechselt man sie, ist der Patient wach und gelähmt.</p>
<ul><li><b>Hypnotika</b> schalten das Bewusstsein aus: Propofol, Etomidat, Ketamin, Thiopental, Narkosegase.</li>
<li><b>Opioide</b> nehmen den Schmerz: Fentanyl, Sufentanil, Remifentanil.</li>
<li><b>Muskelrelaxanzien</b> lähmen die Skelettmuskeln: Rocuronium, Succinylcholin.</li>
<li><b>Lokalanästhetika</b> betäuben nur eine Stelle oder einen Nerv: Lidocain, Ropivacain.</li></ul>
<p>Hier geht es um die Mittel. Wie eine Narkose abläuft, steht im Thema „Allgemeinanästhesie“.</p>
<p class="kt"><b>Merke:</b> Ein Relaxans lähmt nur. Es macht weder Schlaf noch Schmerzfreiheit. Deshalb kommt das Hypnotikum immer vor dem Relaxans.</p>` },
    { h: '2. Grundlagen', html: `<p>Jedes Mittel greift an einem bestimmten „Schalter“ an. Kennen Sie den Schalter, können Sie Wirkung und Nebenwirkung ableiten.</p>
<table><tr><th>Schalter</th><th>Normale Aufgabe</th><th>Mittel</th></tr>
<tr><td><b>GABA-A-Rezeptor</b></td><td>Hemmt Nervenzellen durch Chlorideinstrom</td><td>Propofol, Etomidat, Thiopental, Benzodiazepine; auch Narkosegase</td></tr>
<tr><td><b>NMDA-Rezeptor</b></td><td>Erregt Nervenzellen, leitet Schmerz</td><td>Ketamin blockiert ihn</td></tr>
<tr><td><b>µ-Rezeptor</b></td><td>Körpereigene Schmerzbremse</td><td>Opioide aktivieren ihn</td></tr>
<tr><td><b>Nikotinischer Rezeptor am Muskel</b></td><td>Acetylcholin löst die Kontraktion aus</td><td>Muskelrelaxanzien</td></tr>
<tr><td><b>Natriumkanal im Nerv</b></td><td>Leitet das Signal weiter</td><td>Lokalanästhetika blockieren ihn von innen</td></tr></table>
<p><b>Benzodiazepin oder Barbiturat?</b> Benzodiazepine verstärken nur vorhandenes GABA, ihre Wirkung ist also begrenzt. Barbiturate öffnen den Kanal selbst. Darum sind sie gefährlicher und haben kein Gegenmittel.</p>
<p class="kt"><b>Merke:</b> Ketamin ist die Ausnahme: Es wirkt nicht über GABA, sondern blockiert NMDA. Deshalb nimmt es als einziges Hypnotikum auch stark den Schmerz.</p>` },
    { h: '3. Krankheitsverständnis: Wie Wirkung beginnt und endet', html: `<ul><li><b>Spritze in die Vene:</b> Das Gehirn ist stark durchblutet, der Patient schläft in Sekunden. Dann wandert das Mittel in Muskel und Fett (Umverteilung), und er wacht auf, obwohl es noch im Körper ist.</li>
<li><b>Folge:</b> Wer Thiopental nachspritzt, füllt die Speicher, das Aufwachen dauert lange. Propofol wird schnell abgebaut und eignet sich zur Dauerinfusion.</li>
<li><b>Narkosegas:</b> Löst es sich schlecht im Blut, steigt der Druck in Lunge und Gehirn rasch. Der Patient schläft schnell ein und wacht schnell auf.</li>
<li><b>MAC</b> misst die Stärke: Sevofluran etwa 2 %, Desfluran etwa 6 %. Kleine MAC bedeutet starkes Gas.</li></ul>
<p><b>Zwei Arten der Lähmung:</b></p>
<ul><li><b>Succinylcholin</b> öffnet den Rezeptor und bleibt sitzen: erst Muskelzucken, dann Lähmung. Pseudocholinesterase im Blut baut es in Minuten ab.</li>
<li><b>Rocuronium</b> besetzt den Rezeptor, ohne ihn zu öffnen. Mehr Acetylcholin oder Sugammadex beendet die Wirkung.</li></ul>
<p class="kt"><b>Merke:</b> Kurze Wirkung nach einer Spritze heißt Umverteilung, nicht Abbau. Schlechte Blutlöslichkeit eines Gases heißt schnell ein, schnell aus.</p>` },
    { h: '4. Klinik: Wirkungen am Patienten', html: `<table><tr><th>Mittel</th><th>Kreislauf</th><th>Atmung</th><th>Das sieht man außerdem</th></tr>
<tr><td><b>Propofol</b></td><td>Blutdruck fällt</td><td>Stillstand möglich</td><td>Brennen in der Vene; später wenig Übelkeit</td></tr>
<tr><td><b>Etomidat</b></td><td>Fast unverändert</td><td>Wenig gedämpft</td><td>Muskelzuckungen; Cortisolbildung gehemmt</td></tr>
<tr><td><b>Ketamin</b></td><td>Druck und Puls steigen</td><td>Meist erhalten</td><td>Offene Augen, Speichel, Albträume, weite Bronchien</td></tr>
<tr><td><b>Thiopental</b></td><td>Blutdruck fällt</td><td>Stillstand</td><td>Hirndruck sinkt; neben der Vene Gewebeschaden</td></tr>
<tr><td><b>Narkosegase</b></td><td>Gefäße weit</td><td>Flacher</td><td>Übelkeit, Zittern beim Aufwachen</td></tr>
<tr><td><b>Opioide</b></td><td>Puls langsamer</td><td>Langsam bis Stillstand</td><td>Enge Pupillen, Juckreiz, Übelkeit</td></tr></table>
<p>Lokalanästhetika betäuben dünne Fasern zuerst: Wärmegefühl, dann kein Schmerz, zuletzt keine Kraft. Druck kann der Patient noch spüren. Das vorher erklären, sonst bekommt er Angst.</p>
<p class="kt"><b>Merke:</b> Propofol senkt den Druck, Etomidat hält ihn, Ketamin hebt ihn. Daraus folgt die Wahl beim kranken Herzen und im Schock.</p>` },
    { h: '5. Anamnese', html: `<p>Diese Fragen entscheiden über das Medikament:</p>
<table><tr><th>Frage</th><th>Was folgt daraus?</th></tr>
<tr><td>„Gab es in Ihrer Familie schwere Zwischenfälle bei einer Narkose?“</td><td>Verdacht auf maligne Hyperthermie: weder Narkosegas noch Succinylcholin</td></tr>
<tr><td>„Mussten Sie oder Verwandte nach einer Operation länger beatmet werden?“</td><td>Hinweis auf fehlende Pseudocholinesterase: kein Succinylcholin, kein Mivacurium</td></tr>
<tr><td>„Haben Sie eine Muskelkrankheit, Lähmung oder schwere Verbrennung?“</td><td>Succinylcholin kann tödlich viel Kalium freisetzen</td></tr>
<tr><td>„Haben Sie Myasthenie, also Muskelschwäche, die bei Belastung zunimmt?“</td><td>Rocuronium wirkt viel stärker</td></tr>
<tr><td>„Haben Sie Asthma?“</td><td>Kein Desfluran; Sevofluran oder Ketamin weiten die Bronchien</td></tr>
<tr><td>„Haben Sie eine Porphyrie?“</td><td>Thiopental verboten</td></tr>
<tr><td>„Nehmen Sie die Pille?“</td><td>Nach Sugammadex 7 Tage zusätzlich verhüten</td></tr></table>
<p class="kt"><b>Merke:</b> Vor Succinylcholin vier Dinge ausschließen: maligne Hyperthermie in der Familie, Muskelkrankheit, Lähmung oder ältere Verbrennung, hohes Kalium.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Nach der Narkose sollen Sie Restwirkungen erkennen. Prüfen Sie der Reihe nach:</p>
<ol><li><b>Ansprechen:</b> „Öffnen Sie die Augen, drücken Sie meine Hand.“ Versteht er, ist aber schwach, denken Sie an das Relaxans.</li>
<li><b>Atmung:</b> eine Minute zählen, Brustkorb ansehen. Langsam und tief spricht für Opioid, schnell und flach für schwache Muskeln.</li>
<li><b>Pupillen:</b> stecknadelkopfeng heißt Opioid.</li>
<li><b>Kraft:</b> „Heben Sie den Kopf und halten Sie ihn fünf Sekunden.“ Gelingt das, kann trotzdem eine Restlähmung bestehen.</li>
<li><b>Kiefer, Muskeltonus, Temperatur:</b> Starre und Hitze sprechen für maligne Hyperthermie.</li></ol>
<p class="kt"><b>Merke:</b> Schläfrig, langsame Atmung, enge Pupillen: Opioid. Wach, ängstlich, schwach, flache schnelle Atmung: Restblockade.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Untersuchung</th><th>Wie und warum?</th><th>Was ändert sich?</th></tr>
<tr><td><b>Relaxometrie</b> (Train-of-Four)</td><td>Vier Reize am Ulnarisnerv, der Sensor misst den Daumen</td><td>Extubation erst bei einem Verhältnis über 0,9</td></tr>
<tr><td><b>Kapnographie</b></td><td>CO₂ der Ausatemluft</td><td>Anstieg trotz mehr Beatmung: maligne Hyperthermie</td></tr>
<tr><td><b>Kalium, Kreatinin</b> vorher</td><td>Bei Nierenkranken und langer Bettruhe</td><td>Hohes Kalium: kein Succinylcholin</td></tr>
<tr><td><b>Blutgasanalyse</b></td><td>Bei Schläfrigkeit oder Atemnot</td><td>CO₂ hoch und pH niedrig: Atmung reicht nicht</td></tr>
<tr><td><b>Laktat, CK, Triglyzeride</b></td><td>Bei Propofol über Tage auf der Intensivstation</td><td>Anstieg: Propofol stoppen</td></tr>
<tr><td><b>Pseudocholinesterase</b></td><td>Lähmung über 15 Minuten nach Succinylcholin</td><td>Niedrig: Familie testen, Ausweis</td></tr></table>
<p>Von vier Zuckungen wird die vierte mit der ersten verglichen. 0,9 bedeutet: Die vierte ist noch 90 % so stark.</p>
<p class="kt"><b>Merke:</b> Klinische Zeichen übersehen eine leichte Restlähmung. Nur die gemessene Train-of-Four-Ratio über 0,9 gibt Sicherheit.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>„Der Patient wird nach der Operation nicht richtig wach.“ Woran liegt es?</p>
<table class="mix"><tr><th>Ursache</th><th>Unterscheidendes Merkmal</th><th>Maßnahme</th></tr>
<tr><td><b>Restblockade</b></td><td>Wach, aber schwach; Train-of-Four unter 0,9</td><td>Sauerstoff, Sugammadex oder Neostigmin</td></tr>
<tr><td><b>Opioidüberhang</b></td><td>Enge Pupillen, Atmung unter 8–10/min</td><td>Zum Atmen auffordern, Maske, Naloxon in kleinen Schritten</td></tr>
<tr><td><b>Benzodiazepin</b></td><td>Schläfrig, Pupillen normal</td><td>Überwachen; selten Flumazenil</td></tr>
<tr><td><b>Fehlende Pseudocholinesterase</b></td><td>Lähmung nach Succinylcholin oder Mivacurium</td><td>Schlafend weiterbeatmen, abwarten</td></tr>
<tr><td><b>Unterzuckerung</b></td><td>Blutzucker niedrig</td><td>Glukose i.v.</td></tr>
<tr><td><b>Unterkühlung</b></td><td>Unter 35 °C, zittert</td><td>Wärmen</td></tr>
<tr><td><b>Schlaganfall, Hirnblutung</b></td><td>Halbseitenzeichen, ungleiche Pupillen</td><td>Sofort CT</td></tr></table>
<p class="kt"><b>Merke:</b> Wird jemand nach der Narkose nicht wach, zuerst Atmung sichern und Blutzucker messen. Dann Pupillen und Relaxometrie, dann Gehirn.</p>` },
    { h: '9. Therapie: Mittel, Dosis, Gefahren', html: `<table><tr><th>Mittel</th><th>Dosis (Erwachsene)</th><th>Gut bei</th><th>Vorsicht oder verboten</th></tr>
<tr><td><b>Propofol</b></td><td>1,5–2,5 mg/kg</td><td>Geplante Operation, Übelkeitsneigung</td><td>Schock; Dauersedierung höchstens 4 mg/kg/h</td></tr>
<tr><td><b>Etomidat</b></td><td>0,2–0,3 mg/kg</td><td>Schwere Herzkrankheit</td><td>Sepsis; nie als Dauerinfusion</td></tr>
<tr><td><b>Ketamin</b></td><td>1–2 mg/kg; Esketamin die Hälfte</td><td>Schock, Trauma, schweres Asthma</td><td>Herzinfarkt, entgleister Hochdruck</td></tr>
<tr><td><b>Thiopental</b></td><td>3–5 mg/kg</td><td>Hirndruck, Status epilepticus</td><td>Porphyrie, Schock, Asthma</td></tr>
<tr><td><b>Succinylcholin</b></td><td>1–1,5 mg/kg</td><td>Schnelleinleitung</td><td>Hohes Kalium, Verbrennung, maligne Hyperthermie</td></tr>
<tr><td><b>Rocuronium</b></td><td>0,6 mg/kg; schnell 0,9–1,2</td><td>Fast alles</td><td>Myasthenie: weniger geben</td></tr>
<tr><td><b>Cisatracurium</b></td><td>0,15 mg/kg</td><td>Leber- oder Nierenversagen</td><td>Zu langsam für den Notfall</td></tr></table>
<p><b>Gegenmittel:</b></p>
<ul><li><b>Sugammadex</b> 2 mg/kg bei mäßiger, 4 mg/kg bei tiefer Blockade; 16 mg/kg im Notfall direkt nach Rocuronium. Wirkt nur bei Rocuronium und Vecuronium.</li>
<li><b>Neostigmin</b> 0,03–0,05 mg/kg erst bei einer Ratio über 0,2. Es hebt Acetylcholin überall an, darum Atropin oder Glycopyrronium gegen langsamen Puls dazu.</li>
<li><b>Flumazenil</b> 0,2 mg i.v. gegen Benzodiazepine. Es wirkt kurz und kann Krämpfe auslösen.</li></ul>
<p><span class="tag new">NEU</span> <b>Desfluran</b> ist in der EU seit 2026 nur noch erlaubt, wenn es medizinisch keine Alternative gibt. Grund: Es ist ein sehr starkes Treibhausgas.</p>
<p><b>Lidocain:</b> höchstens etwa 300 mg, mit Adrenalin 500 mg. Adrenalin verengt Gefäße, das Mittel bleibt länger am Ort. In entzündetem Gewebe wirkt es schlecht, weil das saure Milieu den Weg in den Nerv blockiert.</p>
<p>Dann hilft eine Leitungsanästhesie: Man betäubt den Nerv weiter oben, im gesunden Gewebe.</p>
<p class="kt"><b>Merke:</b> Herzkrank: Etomidat. Schock oder Asthma: Ketamin. Übelkeit: Propofol. Leber und Niere kaputt: Cisatracurium.</p>
<p class="kt"><b>Merke:</b> Neostigmin wirkt nicht gegen den Depolarisationsblock von Succinylcholin. Da hilft nur beatmen und warten.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Vorbereiten:</b> Anästhesist oder Anästhesiepflege zieht auf. Jede Spritze bekommt sofort ein genormtes Farbetikett: gelb Hypnotikum, blau Opioid, rot Relaxans.</li>
<li><b>Prüfen:</b> Ampulle beim Aufziehen und vor der Gabe laut lesen, im Notfall mit Wiederholung: „1 mg/kg, also 80 mg Succinylcholin.“ – „80 mg Succinylcholin.“</li>
<li><b>Anpassen:</b> Bei Alten und Kranken weniger und langsamer geben, weil die Wirkung später eintritt und der Druck stärker fällt.</li>
<li><b>Dokumentieren:</b> Mittel, Dosis, Uhrzeit, letzter Relaxometriewert. Opioide zusätzlich im Betäubungsmittelbuch.</li>
<li><b>Übergabe im Aufwachraum:</b> „Letztes Rocuronium 14:10 Uhr, Ratio 0,95 vor Extubation, Piritramid 7,5 mg um 14:30 Uhr.“</li></ol>
<p><b>Für Sie auf Station:</b> Propofol und Ketamin zur Sedierung nur mit Monitor, Absaugung, Beatmungsbeutel und einer zweiten Person, die nur den Patienten überwacht.</p>
<p><b>Patientengerecht:</b> „Sie bekommen ein Schlafmittel in die Vene, das kurz brennen kann. Dann schlafen Sie und spüren die Operation nicht.“</p>
<p><b>Anästhesie-Oberarzt sofort rufen</b> bei Verdacht auf maligne Hyperthermie, unerwarteter Lähmung oder Sättigungsabfall.</p>
<p class="kt"><b>Merke:</b> Ein sediertes Gehirn braucht ein eigenes Augenpaar. Wer den Eingriff macht, überwacht nicht gleichzeitig die Atmung.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Querschnittgelähmter Patient, drei Wochen nach dem Unfall. Jemand gibt Succinylcholin. Das EKG zeigt breite Komplexe, dann eine Nulllinie. Warum?</p>
<p>Gelähmte Muskeln bilden überall neue Rezeptoren. Succinylcholin öffnet alle zugleich, Kalium strömt aus.</p>
<table><tr><th>Notfall</th><th>Handeln</th></tr>
<tr><td><b>Hyperkaliämie durch Succinylcholin</b></td><td>Reanimation bei Stillstand, Calcium i.v., Insulin mit Glukose</td></tr>
<tr><td><b>Maligne Hyperthermie</b></td><td>Auslöser stoppen, 100 % Sauerstoff, <b>Dantrolen 2,5 mg/kg</b> wiederholt, kühlen</td></tr>
<tr><td><b>Steifer Brustkorb</b> nach schnellem Opioid</td><td>Hypnotikum und Relaxans, dann beatmen</td></tr>
<tr><td><b>Propofol-Infusionssyndrom</b></td><td>Propofol sofort stoppen, anderes Sedativum, Kreislauf stützen, Dialyse erwägen</td></tr>
<tr><td><b>Methämoglobinämie</b> nach Prilocain</td><td>Sättigung um 85 %, graublaue Haut: Sauerstoff, Methylenblau 1–2 mg/kg</td></tr>
<tr><td><b>Schwerer Blutdruckabfall</b></td><td>Narkose flacher, Volumen, Noradrenalin; an Anaphylaxie denken</td></tr></table>
<p class="kt"><b>Merke:</b> Herzstillstand direkt nach Succinylcholin heißt Hyperkaliämie, bis das Gegenteil bewiesen ist: Calcium früh geben.</p>
<p class="kt"><b>Merke:</b> Maligne Hyperthermie: CO₂ steigt zuerst, Fieber kommt spät. Dantrolen ist das einzige ursächliche Mittel.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst für jedes Mittel:</b> Gruppe → Angriffspunkt → Kreislauf und Atmung → Einsatz → typische Gefahr → Gegenmittel.</p>
<ul><li>„Warum wirkt Propofol so kurz?“ – Es verteilt sich vom Gehirn in Muskel und Fett.</li>
<li>„Womit intubieren Sie im Schock?“ – Ketamin in reduzierter Dosis, weil es den Kreislauf stützt.</li>
<li>„Welche Mittel meiden Sie bei maligner Hyperthermie?“ – Alle „-flurane“ und Succinylcholin. Propofol, Opioide und Rocuronium sind sicher.</li>
<li>„Sugammadex oder Neostigmin?“ – Sugammadex umhüllt Rocuronium, auch bei tiefer Blockade. Neostigmin braucht schon begonnene Erholung.</li></ul>
<p><b>Häufige Fehler:</b> Relaxans mit Schlafmittel gleichsetzen, Lachgas als Auslöser der malignen Hyperthermie nennen, Etomidat für analgetisch halten.</p>
<p class="kt"><b>Merke:</b> Nennen Sie zu jedem Narkosemittel eine Stärke und eine Gefahr. Das zeigt dem Prüfer Verständnis statt Listen.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CK</dt><dd>Creatinkinase, Muskelenzym</dd><dt>CO₂</dt><dd>Kohlendioxid</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>EU</dt><dd>Europäische Union</dd><dt>GABA</dt><dd>γ-Aminobuttersäure, hemmender Botenstoff</dd><dt>i.v.</dt><dd>intravenös, in die Vene</dd><dt>MAC</dt><dd>minimale alveoläre Konzentration</dd><dt>NMDA</dt><dd>N-Methyl-D-Aspartat, Name eines Glutamatrezeptors</dd></dl>` }
  ],
  summary: [
    { h: 'Komponenten der Narkose', points: [
      'Hypnose (Propofol, Etomidat, Thiopental, volatile Anästhetika), Analgesie (Opioide: Fentanyl, Sufentanil, Remifentanil; Ketamin), Muskelrelaxation (nur für Intubation/OP-Bedingungen)',
      'Balancierte Anästhesie: i.v.-Einleitung + volatiles Anästhetikum + Opioid; TIVA: Propofol + Remifentanil (weniger PONV)',
      'Nicht nüchterner Patient → Rapid Sequence Induction (RSI) ohne Zwischenbeatmung, mit Succinylcholin oder hoch dosiertem Rocuronium',
      'Nüchternheit elektiv: feste Nahrung 6 h, klare Flüssigkeit bis 2 h vor Einleitung'
    ] },
    { h: 'Inhalationsanästhetika', points: [
      'Sevofluran, Desfluran, Isofluran; Maß der Potenz: MAC (minimale alveoläre Konzentration, bei der 50 % nicht auf den Hautschnitt reagieren) – je kleiner die MAC, desto potenter (N₂O: MAC > 100 % → allein keine Narkose, nur als Zusatz, senkt die MAC der anderen)',
      'Niedrige Blut/Gas-Löslichkeit → schnelles An- und Abfluten (Desfluran am geringsten); werden fast unverändert abgeatmet',
      'Sevofluran: nicht atemwegsreizend → Maskeneinleitung (Kinder); Desfluran: reizt Atemwege, Tachykardie bei schneller Konzentrationssteigerung',
      'NW: Vasodilatation/Hypotonie, Atemdepression, PONV, Shivering, Aufwachdelir; Trigger der malignen Hyperthermie',
      'Lachgas (N₂O): gut analgetisch, kaum hypnotisch; Diffusionshypoxie, Ausdehnung luftgefüllter Räume (Pneumothorax, Ileus, Mittelohr), Vitamin-B12-Inaktivierung – heute selten'
    ] },
    { h: 'Intravenöse Anästhetika', points: [
      'Propofol (1,5–2,5 mg/kg; GABA-A): Standard zur Einleitung und TIVA; angenehmes Erwachen, antiemetisch; NW Hypotonie, Atemdepression, Injektionsschmerz; Propofol-Infusionssyndrom bei > 4 mg/kg/h über > 48 h (Azidose, Rhabdomyolyse, Herzversagen)',
      'Etomidat (0,2–0,3 mg/kg): kreislaufneutral → kardiale Risikopatienten; NW Myoklonien, Injektionsschmerz, Hemmung der Cortisolsynthese (Vorsicht bei Sepsis)',
      'Ketamin (NMDA-Antagonist, 1–2 mg/kg i.v.; Esketamin halbe Dosis): einziges analgetisches i.v.-Hypnotikum, dissoziative Anästhesie, sympathomimetisch, bronchodilatierend, Schutzreflexe weitgehend erhalten → Schock, Polytrauma, Status asthmaticus; NW Halluzinationen (mit Benzodiazepin kombinieren), Hypertonie, Tachykardie, Hypersalivation',
      'Thiopental (Barbiturat): Hirndrucksenkung, antikonvulsiv; öffnet den Chloridkanal direkt (kein Antidot, Enzyminduktor); NW Kreislaufdepression, Laryngo-/Bronchospasmus, bei versehentlich intraarterieller Gabe Gefäßspasmus mit Gangrän; KI akute Porphyrie',
      'Kurze Wirkung nach Einzeldosis durch Umverteilung aus dem ZNS in Muskel und Fett – Nachinjektionen kumulieren; nur Propofol kumuliert kaum und eignet sich deshalb zur Aufrechterhaltung (TIVA)',
      'Midazolam: Prämedikation, Sedierung; Benzodiazepine verstärken nur die GABA-Wirkung (brauchen GABA), daher sicherer als Barbiturate; Antagonist Flumazenil (kürzere HWZ – Resedierung!)'
    ] },
    { h: 'Opioide in der Anästhesie', points: [
      'Fentanyl, Sufentanil (sehr potent), Remifentanil (Abbau durch unspezifische Esterasen, kontextsensitive HWZ wenige Minuten – postoperative Analgesie rechtzeitig planen)',
      'NW: Atemdepression, Bradykardie, Thoraxrigidität bei schneller Gabe, Übelkeit, Juckreiz, Miosis',
      'Antagonist Naloxon (titrieren, kürzere Wirkdauer als viele Opioide)'
    ] },
    { h: 'Muskelrelaxanzien', points: [
      'Depolarisierend: Succinylcholin (1–1,5 mg/kg; Anschlag < 1 min, Wirkdauer 5–10 min; Abbau durch Pseudocholinesterase) → RSI',
      'Succinylcholin-NW: Hyperkaliämie (bei Verbrennung, Immobilisation, Denervierung, Muskeldystrophie → Asystolie), Bradykardie, Faszikulationen/Muskelschmerz, Augeninnendruck ↑, Trigger der malignen Hyperthermie; verlängerte Apnoe bei Pseudocholinesterasemangel',
      'Nicht depolarisierend (kompetitiv am nikotinischen ACh-Rezeptor): Rocuronium (RSI mit 0,9–1,2 mg/kg), Vecuronium, Atracurium/Cisatracurium (Hofmann-Elimination, organunabhängig), Mivacurium (Pseudocholinesterase)',
      'Succinylcholin wirkt als Agonist (Dauerdepolarisation); hohe/wiederholte Dosen → Phase-II-Block wie bei nicht depolarisierenden Relaxanzien; Neostigmin hebt den Depolarisationsblock nicht auf',
      'Histaminfreisetzung (Hypotonie, Erythem, Bronchospasmus) v. a. bei Atracurium/Mivacurium, kaum bei Cisatracurium/Rocuronium; bei Myasthenia gravis wirken nicht depolarisierende Relaxanzien verstärkt',
      'Antagonisierung: Sugammadex (Cyclodextrin, umhüllt Rocuronium/Vecuronium, Wirkung in ca. 2 min, auch aus tiefer Blockade, ohne cholinerge NW) oder Neostigmin + Atropin/Glycopyrronium (Atropin gegen Bradykardie/Hypersalivation; nur bei beginnender Erholung)',
      'Relaxometrie (Train-of-Four) vor Extubation: TOF-Ratio > 0,9, sonst Restblockade mit Aspirationsgefahr'
    ] },
    { h: 'Lokalanästhetika (Pharmakologie)', points: [
      'Amide (Lidocain, Mepivacain, Prilocain, Bupivacain, Ropivacain; Abbau langsam in der Leber) vs. Ester (Procain, Tetracain; rascher Abbau durch Cholinesterase, häufiger allergisch)',
      'Blockieren spannungsabhängige Na⁺-Kanäle von innen: Membran passieren nur ungeladen, Kanal blockieren geladen → im sauren, entzündeten Gewebe schwächer wirksam',
      'Dünne, marklose Fasern zuerst: autonom (Vasodilatation) → Schmerz/Temperatur → Berührung/Druck → Motorik',
      'Adrenalinzusatz verlängert die Wirkung und senkt die systemische Belastung – klassisch nicht an Endarterien (Finger, Zehen, Penis); Wirkdauer lang: Bupivacain/Ropivacain, mittel: Lidocain/Mepivacain/Prilocain',
      'Prilocain → Methämoglobinämie; Komplikationen der Regionalanästhesie und Lokalanästhetika-Intoxikation → siehe Thema Allgemeinanästhesie'
    ] },
    { h: 'Maligne Hyperthermie', points: [
      'Autosomal-dominante Störung des Ryanodinrezeptors (RYR1) → ungebremste Ca²⁺-Freisetzung im Muskel nach Triggern (volatile Anästhetika, Succinylcholin)',
      'Frühzeichen: unerklärter Anstieg des endtidalen CO₂, Tachykardie, Masseterspasmus/Rigor; später Hyperthermie, Hyperkaliämie, Azidose, CK ↑, Myoglobinurie',
      'Therapie: Trigger stoppen, Hilfe holen, Hyperventilation mit 100 % O₂ und hohem Frischgasfluss, Dantrolen 2,5 mg/kg i.v. (wiederholen bis Besserung), Kühlung, Hyperkaliämie und Azidose behandeln, Intensivüberwachung',
      'Später: Abklärung (In-vitro-Kontrakturtest), Notfallausweis; künftig triggerfreie Narkose (TIVA)'
    ] }
  ],
  updates: [
    { text: 'Klare Flüssigkeiten sind bis 2 h vor Narkoseeinleitung erlaubt (Kinder bis 1 h); längeres Dursten bringt keinen Nutzen.', ref: 'ESAIC 2011 (Erwachsene), ESAIC 2022 (Kinder)' },
    { text: 'Ketamin gilt bei kontrollierter Beatmung nicht mehr als kontraindiziert bei Schädel-Hirn-Trauma bzw. erhöhtem Hirndruck.', ref: 'aktuelle anästhesiologische Lehrmeinung' },
    { text: 'Desfluran steht in den Quellen als gängiges Narkosegas. In der EU ist es seit dem 1. Januar 2026 nur noch erlaubt, wenn es medizinisch zwingend ist und kein anderes Mittel infrage kommt; die Klinik muss das begründen.', ref: 'Verordnung (EU) 2024/573' },
    { text: 'Relaxometrie: Vor der Extubation soll die gemessene Train-of-Four-Ratio über 0,9 liegen. Neostigmin erst ab einer Ratio über 0,2, Sugammadex auch bei tiefer Blockade.', ref: 'ESAIC 2023' },
    { text: 'Amboss nennt Narkosegase wegen des Brechreizes bei nicht nüchternen Patienten kontraindiziert. Genauer: Sie eignen sich dort nicht zur Einleitung. Nach gesicherter Intubation darf man sie zur Aufrechterhaltung verwenden.', ref: 'S1-Leitlinie Atemwegsmanagement (DGAI 2023)' }
  ],
  fall: {
    titel: 'Atemnot im Aufwachraum nach Gallenblasenoperation',
    grund: 'Frau L., 68 Jahre, 58 kg, ringt zehn Minuten nach der Ankunft im Aufwachraum nach Luft; die Pflegekraft ruft Sie sofort.',
    anamnese: 'Übergabe laut Narkoseprotokoll: laparoskopische Cholezystektomie, Dauer 45 Minuten. Propofol 120 mg, Sufentanil 15 µg, Rocuronium 35 mg, Nachgabe 15 mg um 10:35 Uhr, danach Sevofluran. Extubation 10:58 Uhr, weil sie auf Aufforderung die Augen öffnete. Ein Relaxometriewert ist nicht eingetragen, ein Gegenmittel auch nicht. „Frau L., was spüren Sie?“ – Leise: „Ich bekomme keine Luft, ich kann mich nicht bewegen.“ „Sehen Sie doppelt?“ – Nickt. „Haben Sie Schmerzen in der Brust?“ – Kopfschütteln. Vorerkrankungen: Bluthochdruck, sonst gesund. Keine Muskelkrankheit, frühere Narkosen unauffällig, keine Allergien.',
    befunde: 'Wach, ängstlich, folgt Aufforderungen. SpO₂ 86 % bei Raumluft, Atemfrequenz 30/min, sehr flach, Bauch und Brustkorb bewegen sich gegenläufig. RR 168/92 mmHg, Puls 112/min, Temperatur 36,1 °C. Pupillen mittelweit, gleich. Lider hängen, Händedruck schwach, Kopf kann sie nur zwei Sekunden heben. Lunge beidseits leise belüftet, kein Giemen, kein Stridor. Haut ohne Quaddeln. Bauch weich, Verbände trocken.',
    diagnostik: 'Relaxometrie am Handgelenk: vier Zuckungen sichtbar, Train-of-Four-Ratio 0,55. Arterielle Blutgasanalyse unter Sauerstoff: pH 7,27, pCO₂ 61 mmHg, pO₂ 78 mmHg, Laktat 1,2 mmol/l, Kalium 4,1 mmol/l, Glukose 118 mg/dl. EKG: Sinustachykardie. GFR vor der Operation 72 ml/min.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau L., 68 Jahre, vorstellen, die zehn Minuten nach Ankunft im Aufwachraum nach laparoskopischer Cholezystektomie akute Atemnot entwickelt hat. Sie ist wach, aber muskelschwach, mit hängenden Lidern, flacher Atmung von 30 pro Minute und einer Sättigung von 86 Prozent. Die Pupillen sind mittelweit. Die letzte Rocuroniumgabe lag nur 23 Minuten vor der Extubation, ein Relaxometriewert war nicht dokumentiert. Die Train-of-Four-Ratio beträgt 0,55, der pCO₂ 61 mmHg. Ich stelle die Diagnose einer neuromuskulären Restblockade mit Atempumpenversagen. Wir haben den Atemweg gesichert, sie mit der Maske unterstützt und Sugammadex gegeben. Danach erholte sie sich innerhalb von drei Minuten.',
      diagnose: 'Neuromuskuläre Restblockade durch Rocuronium mit hyperkapnischer Ateminsuffizienz im Aufwachraum',
      ddx: 'Opioidüberhang (dann schläfrig, enge Pupillen, langsame Atmung); Bronchospasmus oder Anaphylaxie (Giemen, Quaddeln, Blutdruckabfall fehlen); Pneumothorax nach Laparoskopie (einseitig fehlendes Atemgeräusch); Aspiration oder Lungenödem (Rasselgeräusche); Nachblutung (blass, Blutdruck niedrig); maligne Hyperthermie (Starre, Azidose mit Laktat, Hitze).',
      vorgehen: 'Schritt 1: Hilfe rufen, Oberkörper hoch, Sauerstoff mit hohem Fluss, Kiefer vorziehen. Weil die Muskeln zu schwach sind, unterstütze ich die Atmung mit Maske und Beutel. Schritt 2: Pupillen und Kraft prüfen; wach und schwach spricht gegen ein Opioid, darum kein Naloxon. Schritt 3: Relaxometrie anlegen, denn sie beweist die Diagnose in einer Minute. Schritt 4: Anästhesie-Oberarzt informieren, Intubationsmaterial bereitstellen. Schritt 5: Blutgasanalyse, um das CO₂ zu beurteilen. Schritt 6: Mit der Patientin sprechen: „Ihre Muskeln sind noch vom Narkosemittel schwach. Wir helfen Ihnen beim Atmen, gleich wird es besser.“ Sie hört alles und hat Todesangst.',
      therapie: 'Sugammadex 2 mg/kg, also etwa 120 mg i.v., weil bereits vier Zuckungen sichtbar sind und Rocuronium die Ursache ist. Nach drei Minuten Ratio 0,96, Kopfheben sicher, SpO₂ 97 % mit 2 l Sauerstoff, pCO₂ nach 30 Minuten 43 mmHg. Neostigmin wäre möglich, wirkt aber langsamer und braucht Atropin dazu. Überwachung mindestens eine weitere Stunde. Dokumentiert werden Uhrzeit, Werte, Dosis, Verlauf und Information des Oberarztes. Der Zwischenfall wird mit der Patientin offen besprochen und anonym im Fehlermeldesystem CIRS gemeldet. Lehre: Keine Extubation ohne gemessene Ratio über 0,9.'
    }
  },
  bilder: [
    {titel: "Zwei Arten der Muskellähmung", abschnitt: "3. Krankheitsverständnis: Wie Wirkung beginnt und endet", text: "Der Kanal am Muskel ist dreimal gezeichnet. Links öffnet Acetylcholin ihn kurz. In der Mitte öffnet Succinylcholin ihn und bleibt sitzen: erst Zucken, dann Lähmung. Rechts versperrt Rocuronium den Platz, ohne zu öffnen. Nur dafür gibt es ein Gegenmittel.", svg: "<svg viewBox=\"0 0 448 202\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"76\" y=\"18\" text-anchor=\"middle\" class=\"b\">Normal</text><rect class=\"fbad\" x=\"12\" y=\"92\" width=\"128\" height=\"46\"/><path class=\"bad\" d=\"M12 92 h128 v46 h-128 Z\"/><path class=\"ln\" d=\"M56 74 V92 M96 74 V92 M56 74 H68 M96 74 H84\" style=\"stroke-width:4\"/><circle class=\"fa\" cx=\"76\" cy=\"66\" r=\"9\"/><circle class=\"ac\" cx=\"76\" cy=\"66\" r=\"9\"/><path class=\"ln\" d=\"M76 80 L76 106 M80.2 99.2 L76 106 L71.8 99.2\" style=\"stroke-width:3\"/><text x=\"76\" y=\"122\" text-anchor=\"middle\" class=\"sm\">Muskel zieht an</text><text x=\"76\" y=\"158\" text-anchor=\"middle\" class=\"sm\">Acetylcholin öffnet</text><text x=\"76\" y=\"172\" text-anchor=\"middle\" class=\"sm\">und ist sofort weg</text><text x=\"76\" y=\"194\" text-anchor=\"middle\" class=\"sm b \"></text><text x=\"224\" y=\"18\" text-anchor=\"middle\" class=\"b\">Succinylcholin</text><rect class=\"fbad\" x=\"160\" y=\"92\" width=\"128\" height=\"46\"/><path class=\"bad\" d=\"M160 92 h128 v46 h-128 Z\"/><path class=\"ln\" d=\"M204 74 V92 M244 74 V92 M204 74 H216 M244 74 H232\" style=\"stroke-width:4\"/><circle class=\"fwarn\" cx=\"224\" cy=\"66\" r=\"9\"/><circle class=\"warn\" cx=\"224\" cy=\"66\" r=\"9\"/><path class=\"ln\" d=\"M224 80 L224 106 M228.2 99.2 L224 106 L219.8 99.2\" style=\"stroke-width:3\"/><text x=\"224\" y=\"122\" text-anchor=\"middle\" class=\"sm\">erst Zucken, dann schlaff</text><text x=\"224\" y=\"158\" text-anchor=\"middle\" class=\"sm\">öffnet und bleibt sitzen,</text><text x=\"224\" y=\"172\" text-anchor=\"middle\" class=\"sm\">Kanal hört nicht mehr</text><text x=\"224\" y=\"194\" text-anchor=\"middle\" class=\"sm b tbad\">kein Gegenmittel: beatmen</text><text x=\"372\" y=\"18\" text-anchor=\"middle\" class=\"b\">Rocuronium</text><rect class=\"fp\" x=\"308\" y=\"92\" width=\"128\" height=\"46\"/><path class=\"ln\" d=\"M308 92 h128 v46 h-128 Z\"/><path class=\"ln\" d=\"M352 74 V92 M392 74 V92 M352 74 H364 M392 74 H380\" style=\"stroke-width:4\"/><circle class=\"fok\" cx=\"372\" cy=\"66\" r=\"9\"/><circle class=\"ok\" cx=\"372\" cy=\"66\" r=\"9\"/><path class=\"ln\" d=\"M352 90 H392\" style=\"stroke-width:5\"/><text x=\"372\" y=\"122\" text-anchor=\"middle\" class=\"sm\">Muskel schlaff</text><text x=\"372\" y=\"158\" text-anchor=\"middle\" class=\"sm\">besetzt den Rezeptor,</text><text x=\"372\" y=\"172\" text-anchor=\"middle\" class=\"sm\">Kanal bleibt zu</text><text x=\"372\" y=\"194\" text-anchor=\"middle\" class=\"sm b tok\">Sugammadex, Neostigmin</text></svg>"},
    {titel: "Was macht der Blutdruck?", abschnitt: "4. Klinik: Wirkungen am Patienten", text: "Drei Schlafmittel, drei Richtungen. Propofol senkt den Druck, das ist im Schock gefährlich. Etomidat ändert ihn kaum. Ketamin hebt Druck und Puls. Unter jedem Kasten steht, für wen das Mittel deshalb passt. So können Sie Ihre Wahl in der Prüfung begründen.", svg: "<svg viewBox=\"0 0 448 186\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fbad\" x=\"12\" y=\"28\" width=\"128\" height=\"130\"/><path class=\"bad\" d=\"M12 28 h128 v130 h-128 Z\"/><text x=\"76\" y=\"20\" text-anchor=\"middle\" class=\"b\">Propofol</text><path class=\"ln\" d=\"M30 84 H62\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M62 84 L116 120 M112.6 112.7 L116 120 L108.0 119.7\" style=\"stroke-width:5\"/><text x=\"76\" y=\"140\" text-anchor=\"middle\" class=\"b tbad\">Druck fällt</text><text x=\"76\" y=\"176\" text-anchor=\"middle\" class=\"sm\">gut bei Übelkeit</text><rect class=\"fok\" x=\"160\" y=\"28\" width=\"128\" height=\"130\"/><path class=\"ok\" d=\"M160 28 h128 v130 h-128 Z\"/><text x=\"224\" y=\"20\" text-anchor=\"middle\" class=\"b\">Etomidat</text><path class=\"ln\" d=\"M178 84 H210\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M210 84 L264 84 M257.2 79.8 L264 84 L257.2 88.2\" style=\"stroke-width:5\"/><text x=\"224\" y=\"140\" text-anchor=\"middle\" class=\"b tok\">Druck bleibt</text><text x=\"224\" y=\"176\" text-anchor=\"middle\" class=\"sm\">gut bei krankem Herzen</text><rect class=\"fwarn\" x=\"308\" y=\"28\" width=\"128\" height=\"130\"/><path class=\"warn\" d=\"M308 28 h128 v130 h-128 Z\"/><text x=\"372\" y=\"20\" text-anchor=\"middle\" class=\"b\">Ketamin</text><path class=\"ln\" d=\"M326 84 H358\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M358 84 L412 48 M404.0 48.3 L412 48 L408.6 55.3\" style=\"stroke-width:5\"/><text x=\"372\" y=\"140\" text-anchor=\"middle\" class=\"b twarn\">Druck steigt</text><text x=\"372\" y=\"176\" text-anchor=\"middle\" class=\"sm\">gut im Schock, bei Asthma</text></svg>"}
  ],
  notes: {
    'Hypnose': 'Hier: künstlicher Schlaf durch Narkosemittel. Zur Narkose gehören außerdem Schmerzfreiheit (Analgesie) und bei Bedarf Muskelerschlaffung.',
    'volatile Anästhetika': 'Flüssige Narkosemittel, die verdampft und eingeatmet werden (Endung „-fluran“). Man steuert die Tiefe über die Konzentration in der Ausatemluft.',
    'Balancierte Anästhesie': 'Mehrere Mittel in kleiner Dosis statt eines Mittels in großer. So hat jedes weniger Nebenwirkungen.',
    'klare Flüssigkeit': 'Wasser, Tee oder schwarzer Kaffee ohne Milch. Milch zählt wie eine leichte Mahlzeit. Lange Durstphasen schaden, besonders alten Menschen.',
    'Blut/Gas-Löslichkeit': 'Wie gut sich das Gas im Blut löst. Löst es sich schlecht, geht es schnell ins Gehirn über und wird schnell wieder abgeatmet: Der Patient schläft schnell ein und wacht schnell auf.',
    'Shivering': 'Starkes Muskelzittern nach der Narkose, meist durch Auskühlung. Es erhöht den Sauerstoffverbrauch und belastet das Herz. Wärmen, evtl. Clonidin oder Pethidin.',
    'Diffusionshypoxie': 'Beim Abstellen strömt viel Lachgas aus dem Blut in die Lungenbläschen und verdrängt den Sauerstoff. Darum danach einige Minuten 100 % Sauerstoff geben.',
    'Propofol-Infusionssyndrom': 'Seltene, oft tödliche Stoffwechselentgleisung bei hoher Dosis über Tage: Die Zellen können keine Energie mehr aus Fett gewinnen. Auf Intensivstation auf Laktat, CK und Triglyceride achten.',
    'kreislaufneutral': 'Blutdruck und Puls ändern sich kaum. Wichtig, wenn das Herz krank ist und einen Blutdruckabfall nicht verträgt.',
    'Hemmung der Cortisolsynthese': 'Schon eine Dosis Etomidat blockiert für etwa einen Tag ein Enzym der Nebenniere. Bei Sepsis fehlt dann das wichtige Stresshormon Cortisol.',
    'dissoziative Anästhesie': 'Der Patient ist von der Umwelt abgekoppelt: Augen oft offen, keine Schmerzen, keine Erinnerung, aber er atmet meist selbst.',
    'Status asthmaticus': 'Schwerster Asthmaanfall, der auf die übliche Therapie nicht anspricht. Ketamin eignet sich zur Narkose, weil es die Bronchien weitet.',
    'Porphyrie': 'Vererbte Störung der Hämbildung. Barbiturate lösen lebensgefährliche Anfälle mit Bauchschmerz und Lähmungen aus.',
    'Umverteilung': 'Das Mittel geht zuerst ins gut durchblutete Gehirn und wandert dann in Muskel und Fett. Darum erwacht man, obwohl es noch im Körper ist. Bei Nachspritzen füllen sich die Speicher, und das Aufwachen dauert lange.',
    'Resedierung': 'Der Patient schläft wieder ein, weil das Gegenmittel schneller abgebaut wird als das Schlafmittel. Darum nach Flumazenil oder Naloxon weiter überwachen.',
    'kontextsensitive HWZ': 'Zeit, bis der Spiegel nach Ende einer Infusion halbiert ist, abhängig von der Infusionsdauer. Bei Fentanyl wird sie mit der Zeit immer länger, bei Remifentanil bleibt sie kurz.',
    'Thoraxrigidität': 'Der Brustkorb wird steif, und man kann den Patienten kaum beatmen. Entsteht, wenn starke Opioide zu schnell gespritzt werden. Hilfe: Muskelrelaxans.',
    'Pseudocholinesterase': 'Enzym im Blut, das Succinylcholin abbaut. Fehlt es angeboren, bleibt der Patient statt Minuten stundenlang gelähmt. Dann sediert weiterbeatmen und die Familie testen lassen.',
    'Hyperkaliämie (bei Verbrennung': 'Nach Verbrennung, Lähmung oder langem Liegen bildet der Muskel viele zusätzliche Rezeptoren. Succinylcholin öffnet sie alle, massenhaft Kalium strömt aus, das Herz kann stehen bleiben. Gefahr ab etwa 24–48 Stunden nach dem Ereignis.',
    'nikotinischen ACh-Rezeptor': 'Andockstelle für Acetylcholin am Skelettmuskel. Nicht depolarisierende Mittel besetzen sie, ohne sie zu öffnen; Succinylcholin öffnet sie und hält sie besetzt.',
    'Hofmann-Elimination': 'Das Mittel zerfällt von selbst bei normaler Körpertemperatur und normalem pH. Darum gut bei Leber- oder Nierenversagen; bei Unterkühlung wirkt es länger.',
    'Sugammadex': 'Ringförmiges Zuckermolekül, das Rocuronium wie ein Käfig einschließt. Hebt die Lähmung in Minuten auf. Frauen mit Pille warnen: Eine Woche zusätzlich verhüten.',
    'Restblockade': 'Die Muskeln sind noch leicht gelähmt, obwohl der Patient wach wirkt. Er kann nicht kräftig husten und schlucken, es drohen Aspiration und Atemnot im Aufwachraum.',
    'Endarterien': 'Arterien, die ein Gebiet allein versorgen. Verengt Adrenalin sie, könnte Gewebe absterben. Neuere Daten zeigen das am Finger kaum, in der Prüfung gilt aber weiter die klassische Regel.',
    'Methämoglobinämie': 'Hämoglobin mit dreiwertigem Eisen trägt keinen Sauerstoff. Die Haut wirkt graublau, das Pulsoxymeter zeigt etwa 85 %, das Blut ist schokoladenbraun. Gegenmittel: Methylenblau.',
    'endtidalen CO₂': 'CO₂ am Ende der Ausatmung, vom Narkosegerät ständig gemessen (Kapnographie), normal etwa 35–45 mmHg. Steigt es trotz guter Beatmung, arbeitet der Muskel übermäßig: an maligne Hyperthermie denken.',
    'Masseterspasmus': 'Krampf des Kaumuskels: Der Mund lässt sich nach Succinylcholin nicht öffnen. Frühes Warnzeichen der malignen Hyperthermie.',
    'Dantrolen': 'Blockiert die Calciumfreisetzung im Muskel und ist das einzige ursächliche Mittel. Jede Klinik mit Narkosen muss es vorrätig haben; das Auflösen dauert, also Helfer dazuholen.',
    'In-vitro-Kontrakturtest': 'Ein Stück Oberschenkelmuskel wird im Speziallabor mit Halothan und Koffein getestet. Zieht es sich stark zusammen, ist die Veranlagung bewiesen. Alternativ sucht man Genveränderungen.',
    'MAC': 'Minimale alveoläre Konzentration: Maß für die Stärke eines Narkosegases. Je kleiner der Wert, desto weniger Gas ist nötig. Bei Alten und Schwangeren sinkt sie, bei Kindern ist sie höher.',
    'Train-of-Four': 'Viererreizung eines Nervs am Handgelenk, man misst die Zuckungen des Daumens. Werden sie immer schwächer, wirkt das Relaxans noch.',
    'GABA-A': 'Rezeptor für den hemmenden Botenstoff GABA. Er lässt Chlorid in die Nervenzelle, sie wird schwerer erregbar. Hier wirken Propofol, Etomidat, Barbiturate und Benzodiazepine.',
    'ACh': 'Acetylcholin: Botenstoff zwischen Nerv und Muskel und im Parasympathikus. Muskelrelaxanzien stören seine Wirkung am Muskel.',
    'CK': 'Creatinkinase: Muskelenzym im Blut. Bei maligner Hyperthermie steigt sie stark, weil Muskelzellen zerfallen; das Maximum kommt erst nach Stunden bis zu einem Tag.',
    'CO₂': 'Kohlendioxid. Es entsteht im Stoffwechsel und wird abgeatmet. Atmet der Patient zu wenig, staut es sich: Das Blut wird sauer, die Hirngefäße weiten sich, und der Hirndruck steigt.',
    'GABA': 'γ-Aminobuttersäure: wichtigster hemmender Botenstoff im Gehirn. Mittel, die ihre Wirkung verstärken (Benzodiazepine, Propofol, Barbiturate), beruhigen, machen müde und stoppen Krampfanfälle.',
    'HWZ': 'Halbwertszeit: Zeit, in der die Konzentration im Blut auf die Hälfte sinkt. Sie bestimmt, wie oft man ein Mittel gibt und wie lange die Wirkung nach dem Absetzen anhält.',
    'KI': 'Kontraindikation = Gegenanzeige: ein Grund, das Mittel nicht zu geben. Absolut heißt niemals, relativ heißt nur nach genauer Abwägung.',
    'NMDA': 'N-Methyl-D-Aspartat: nach diesem Stoff ist ein Glutamatrezeptor benannt, der Nervenzellen erregt und an Schmerz und Lernen beteiligt ist. Ketamin und Amantadin blockieren ihn.',
    'NW': 'Nebenwirkung(en): unerwünschte Wirkungen eines Medikaments bei normaler Anwendung. Über häufige und über gefährliche muss der Arzt den Patienten aufklären.',
    'N₂O': 'Distickstoffmonoxid = Lachgas. Es lindert Schmerzen gut, macht allein aber keine Narkose.',
    'OP': 'Operation. In Deutschland meint „der OP“ auch den Operationssaal. Vor jeder geplanten OP klärt man, welche Medikamente weitergegeben und welche pausiert werden.',
    'PONV': 'Postoperative Übelkeit und Erbrechen (englisch Postoperative Nausea and Vomiting). Risikofaktoren: Frau, Nichtraucher, früheres PONV oder Reisekrankheit, Opioide nach der OP. Vorbeugen z. B. mit Dexamethason und Ondansetron.',
    'RSI': 'Rapid Sequence Induction = Blitzeinleitung: Schlafmittel und schnelles Muskelrelaxans direkt nacheinander, möglichst ohne Maskenbeatmung, dann sofort intubieren. Ziel: Der volle Magen soll nicht in die Lunge gelangen (Aspiration).',
    'RYR1': 'Ryanodinrezeptor Typ 1: Calciumkanal im Skelettmuskel. Ist er genetisch verändert, strömt nach Triggersubstanzen ungebremst Calcium aus, und der Muskel verbrennt sich in Dauerarbeit.',
    'TIVA': 'Totale intravenöse Anästhesie: Narkose nur mit Mitteln über die Vene, ohne Narkosegas. Weniger Übelkeit und sicher bei Neigung zu maligner Hyperthermie.',
    'TOF': 'Train-of-Four: Ein Nerv am Handgelenk wird viermal kurz gereizt. Man vergleicht die vierte mit der ersten Muskelantwort. Erst bei einem Verhältnis über 0,9 ist der Patient kräftig genug zum Extubieren.',
    'ZNS': 'Zentrales Nervensystem: Gehirn und Rückenmark. „ZNS-gängig“ heißt: Der Stoff überwindet die Blut-Hirn-Schranke und kann dort wirken, z. B. müde oder verwirrt machen.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder in wenigen Sekunden. Wird jemand nach der Narkose nicht wach und hat Halbseitenzeichen, sucht man damit eine Hirnblutung.',
    'EKG': 'Elektrokardiogramm: zeichnet den Herzstrom auf. Bei hohem Kalium sieht man spitze T-Wellen, dann breite Kammerkomplexe, zuletzt Stillstand.',
    'EU': 'Europäische Union. Ihre Verordnungen gelten in Deutschland direkt, z. B. die Regel zu Treibhausgasen, die Desfluran betrifft.',
    'Relaxometrie': 'Misst, wie stark ein Muskelrelaxans noch wirkt: Elektroden reizen den Ulnarisnerv am Handgelenk, ein Sensor misst die Bewegung des Daumens. Dauert unter einer Minute.',
    'Kapnographie': 'Kurve des CO₂ in der Ausatemluft. Sie zeigt sofort, ob der Tubus in der Luftröhre liegt, ob genug beatmet wird und ob der Kreislauf arbeitet.',
    'Myasthenie': 'Myasthenia gravis: Antikörper zerstören Acetylcholinrezeptoren am Muskel. Es gibt weniger freie Rezeptoren, darum lähmt schon wenig Rocuronium stark. Succinylcholin wirkt dagegen schwächer.',
    'Neostigmin': 'Hemmt das Enzym, das Acetylcholin abbaut. Mehr Acetylcholin verdrängt das Relaxans vom Muskel, bremst aber auch das Herz und steigert den Speichel. Darum immer Atropin oder Glycopyrronium dazu.',
    'Flumazenil': 'Verdrängt Benzodiazepine vom Rezeptor. Bei Dauereinnahme oder Mischvergiftung kann es Krampfanfälle auslösen, darum nur selten und in kleinen Schritten geben.',
    'Depolarisationsblock': 'Succinylcholin hält den Muskelrezeptor dauernd offen. Die Natriumkanäle daneben bleiben gesperrt, ein neues Signal ist unmöglich, der Muskel ist schlaff.',
    'Leitungsanästhesie': 'Das Betäubungsmittel wird nicht in die Wunde, sondern an den zuführenden Nerv gespritzt, z. B. an der Fingerbasis. Das ganze Versorgungsgebiet wird taub.',
    'Methylenblau': 'Gegenmittel bei Methämoglobinämie: Es hilft, das Eisen im Hämoglobin wieder in die Form zu bringen, die Sauerstoff trägt. Nicht bei Glukose-6-Phosphat-Dehydrogenase-Mangel, sonst zerfallen Erythrozyten.',
    'Aufwachraum': 'Überwachter Raum neben dem Operationssaal. Hier bleibt der Patient, bis Atmung, Kreislauf, Schmerz und Wachheit stabil sind.',
    'maligne Hyperthermie': 'Seltene, erbliche Reaktion auf Narkosegase und Succinylcholin: Der Muskel setzt unkontrolliert Calcium frei, verbraucht enorm Energie und wird heiß. Zuerst steigt das CO₂, dann kommen Starre, Azidose und Fieber. Gegenmittel: Dantrolen.',
    'Extubation': 'Entfernen des Beatmungsschlauchs aus der Luftröhre. Vorher muss der Patient wach sein, selbst atmen, husten können und wieder volle Muskelkraft haben. Sonst drohen Atemnot und Aspiration.',
    'Hypnotika': 'Schlafmittel der Narkose. Sie schalten das Bewusstsein aus, nehmen aber (außer Ketamin) kaum Schmerz und lähmen nicht. Deshalb kombiniert man sie mit Opioid und Relaxans.',
    'Betäubungsmittelbuch': 'Gesetzlich vorgeschriebener Nachweis über jeden Zu- und Abgang von Betäubungsmitteln auf Station: Datum, Patient, Menge, Bestand, Unterschrift. Reste verwirft man zu zweit und dokumentiert es.',
    'Status epilepticus': 'Epileptischer Anfall, der länger als fünf Minuten dauert, oder mehrere Anfälle ohne Erwachen dazwischen. Lebensbedrohlich. Hören Benzodiazepin und Antiepileptikum ihn nicht auf, folgt eine Narkose.',
    'Esketamin': 'Der stärker wirksame Teil von Ketamin (S-Form, eines von zwei Spiegelbildern des Moleküls). In Deutschland oft verwendet, etwa doppelt so stark, daher die halbe Dosis. Verwechslung der beiden Ampullen ist ein typischer Fehler.'
  },
  flashcards: [
    { q: 'Welches i.v.-Hypnotikum wirkt analgetisch?', a: 'Ketamin (NMDA-Antagonist).' },
    { q: 'Welches Hypnotikum wählt man bei schwer herzkranken Patienten?', a: 'Etomidat (kreislaufneutral).' },
    { q: 'Welche wichtige hormonelle Nebenwirkung hat Etomidat?', a: 'Hemmung der Cortisolsynthese (Nebennierenrinden-Suppression).' },
    { q: 'Was ist das Propofol-Infusionssyndrom?', a: 'Metabolische Azidose, Rhabdomyolyse, Hyperkaliämie, Herzversagen bei hoher, langer Propofolinfusion (> 4 mg/kg/h > 48 h).' },
    { q: 'Welches Inhalationsanästhetikum eignet sich zur Maskeneinleitung?', a: 'Sevofluran (nicht atemwegsreizend).' },
    { q: 'Was bedeutet bei Narkosegasen die Abkürzung MAC?', a: 'Minimale alveoläre Konzentration, bei der 50 % der Patienten nicht auf den Hautschnitt reagieren.' },
    { q: 'Welches Antidot gibt es für Rocuronium?', a: 'Sugammadex.' },
    { q: 'Was sind die gefährlichsten Nebenwirkungen von Succinylcholin?', a: 'Hyperkaliämie (bis Asystolie) und Auslösen einer malignen Hyperthermie.' },
    { q: 'Was ist das früheste Zeichen der malignen Hyperthermie?', a: 'Unerklärter Anstieg des endtidalen CO₂ (dazu Tachykardie, Rigor).' },
    { q: 'Wie behandelt man eine maligne Hyperthermie?', a: 'Dantrolen 2,5 mg/kg i.v., Trigger stoppen, 100 % O₂, Kühlung.' },
    { q: 'Welche Muskelrelaxanzien werden organunabhängig abgebaut?', a: 'Atracurium und Cisatracurium (Hofmann-Elimination).' },
    { q: 'Warum wirkt ein Lokalanästhetikum im entzündeten Gewebe schlechter?', a: 'Saurer pH → mehr Moleküle geladen → schlechtere Diffusion in die Nervenzelle.' },
    { q: 'Welches Lokalanästhetikum verursacht eine Methämoglobinämie?', a: 'Prilocain.' },
    { q: 'Warum ist die Wirkung von Propofol oder Thiopental nach einer Einzeldosis so kurz?', a: 'Umverteilung aus dem ZNS in Muskel und Fett; nicht durch Abbau.' },
    { q: 'Welcher Rezeptor ist der Angriffspunkt von Propofol, Etomidat und Barbituraten?', a: 'GABA-A-Rezeptor: mehr Chlorideinstrom, die Nervenzelle ist schwerer erregbar.' },
    { q: 'Warum sind Benzodiazepine sicherer als Barbiturate?', a: 'Sie verstärken nur vorhandenes GABA; Barbiturate öffnen den Kanal direkt. Außerdem gibt es Flumazenil als Gegenmittel.' },
    { q: 'Ab welcher Train-of-Four-Ratio darf extubiert werden?', a: 'Über 0,9 (gemessen, nicht geschätzt).' },
    { q: 'Wann darf Neostigmin zur Aufhebung der Relaxierung gegeben werden?', a: 'Erst bei beginnender Erholung (Ratio über 0,2), immer mit Atropin oder Glycopyrronium.' },
    { q: 'Wie dosieren Sie Sugammadex bei mäßiger Blockade, bei tiefer Blockade und im Notfall direkt nach Rocuronium?', a: '2 mg/kg, 4 mg/kg, 16 mg/kg.' },
    { q: 'Ein Patient ist nach der Narkose wach, aber schwach, die Pupillen sind normal. Woran denken Sie?', a: 'Restblockade durch ein Muskelrelaxans.' }
  ],
  pruefung: [
    { q: 'Wie leiten Sie bei einem nicht nüchternen Patienten mit Ileus eine Narkose ein?', a: 'Bei einem nicht nüchternen Patienten führe ich eine Rapid Sequence Induction durch, um eine Aspiration zu vermeiden. Vorher lege ich eine Magensonde und sauge ab, lagere den Oberkörper erhöht und präoxygeniere mit 100 Prozent Sauerstoff. Dann gebe ich zügig Opioid, Hypnotikum und ein schnell wirksames Relaxans, also Succinylcholin oder Rocuronium in hoher Dosis, ohne Zwischenbeatmung. Ich intubiere schnell, blocke den Cuff sofort und kontrolliere die Tubuslage mit Kapnografie; Sugammadex halte ich bei Rocuronium bereit.' },
    { q: 'Während einer Narkose mit Sevofluran steigt das endtidale CO₂ trotz höherer Beatmung, der Patient ist tachykard und rigide. Woran denken Sie und was tun Sie?', a: 'Ich denke an eine maligne Hyperthermie, ausgelöst durch das volatile Anästhetikum oder Succinylcholin. Ich stoppe sofort alle Trigger, rufe Hilfe, beatme mit 100 Prozent Sauerstoff und hohem Frischgasfluss und stelle auf eine intravenöse Narkose um. Das wichtigste Medikament ist Dantrolen 2,5 mg/kg i.v., das ich bis zur Besserung wiederhole. Zusätzlich kühle ich, behandle Hyperkaliämie, Azidose und Arrhythmien, kontrolliere Blutgase, Kalium und CK und überwache den Patienten auf der Intensivstation.' },
    { q: 'Welches Hypnotikum wählen Sie für einen polytraumatisierten Patienten im hämorrhagischen Schock?', a: 'Im Schock vermeide ich Propofol und Thiopental, weil sie den Blutdruck stark senken. Gut geeignet ist Ketamin bzw. Esketamin, da es sympathomimetisch wirkt, den Kreislauf stützt und zugleich analgetisch ist. Alternativ kommt Etomidat in Betracht, das kreislaufneutral ist. Die Dosis reduziere ich im Schock, und gegen Halluzinationen kann ich ein Benzodiazepin ergänzen.' },
    { q: 'Vergleichen Sie Succinylcholin und Rocuronium.', a: 'Beide lähmen am nikotinischen Rezeptor der motorischen Endplatte. Succinylcholin aktiviert den Rezeptor und hält ihn besetzt, es wirkt in unter einer Minute und nur etwa fünf bis zehn Minuten. Rocuronium blockiert den Rezeptor kompetitiv, in hoher Dosis wirkt es ähnlich schnell, aber deutlich länger. Succinylcholin kann eine lebensgefährliche Hyperkaliämie und eine maligne Hyperthermie auslösen und hat kein Gegenmittel. Rocuronium kann ich mit Sugammadex jederzeit aufheben, deshalb bevorzugen es viele Kliniken auch für die Schnelleinleitung.' },
    { q: 'Eine Patientin ist im Aufwachraum wach, bekommt aber schlecht Luft und kann den Kopf nicht heben. Wie gehen Sie vor?', a: 'Ich sichere zuerst die Atmung: Hilfe rufen, Oberkörper hoch, Sauerstoff und bei Bedarf Unterstützung mit Maske und Beutel. Weil sie wach, aber schwach ist und die Pupillen nicht eng sind, vermute ich eine Restblockade durch das Muskelrelaxans. Ich messe die Train-of-Four-Ratio und sehe im Protokoll nach, wann zuletzt relaxiert wurde. Liegt der Wert unter 0,9 und wurde Rocuronium gegeben, gebe ich Sugammadex 2 mg pro kg. Ich informiere den Anästhesie-Oberarzt, kontrolliere die Blutgase und überwache sie weiter, bis Kraft und Messwert normal sind.' },
    { q: 'Wie wirken Lokalanästhetika, und warum hilft die Betäubung bei einem Abszess schlecht?', a: 'Lokalanästhetika blockieren spannungsabhängige Natriumkanäle, dadurch entsteht im Nerv kein Aktionspotenzial. Sie müssen zuerst ungeladen durch die Zellmembran und wirken dann geladen von innen. Im Abszess ist das Gewebe sauer, deshalb ist mehr Wirkstoff geladen und gelangt nicht in den Nerv. Ich betäube deshalb im gesunden Gewebe um den Abszess herum oder wähle eine Leitungsanästhesie oder Kurznarkose. Vor der Injektion ziehe ich den Spritzenstempel kurz zurück (Aspiration), damit ich nicht in ein Gefäß spritze, und beachte die Höchstdosis.' }
  ],
  mcqs: [
    { q: 'Bei welchem Patienten ist Succinylcholin kontraindiziert?', options: ['Nicht nüchterner Patient mit Appendizitis', 'Patient mit großflächiger Verbrennung vor 10 Tagen', 'Gesunde Schwangere zur Sectio', 'Patient mit Ileus'], answer: 1, explain: 'A, C und D: nicht nüchtern, RSI mit Succinylcholin ist möglich. B richtig: nach Verbrennung (ab ca. 24–48 h) sind extrajunktionale Rezeptoren hochreguliert → lebensbedrohliche Hyperkaliämie.' },
    { q: 'Ein 72-Jähriger mit schwerer Herzinsuffizienz soll zügig in Narkose. Welches Hypnotikum verändert Blutdruck und Puls am wenigsten?', options: ['Propofol', 'Thiopental', 'Etomidat', 'Ketamin'], answer: 2, explain: 'C richtig: Etomidat ist kreislaufneutral. A und B falsch: Beide erweitern Gefäße und senken den Druck; ein schwaches Herz gleicht das nicht aus. D falsch: Ketamin steigert Puls und Druck und damit den Sauerstoffbedarf; es passt besser zum Volumenmangel. Merkhilfe: E wie Etomidat, E wie „erhält den Kreislauf“.' },
    { q: 'Zwei Minuten nach Beginn einer Narkose mit Succinylcholin tritt bei einem seit drei Wochen querschnittgelähmten Patienten ein Herzstillstand mit breiten Kammerkomplexen auf. Was ist die wahrscheinlichste Ursache?', options: ['Allergie gegen Propofol', 'Schwere Hyperkaliämie', 'Überdosis Fentanyl', 'Lungenembolie'], answer: 1, explain: 'B richtig: Gelähmte Muskeln tragen zusätzliche Rezeptoren, Succinylcholin setzt dort viel Kalium frei. Deshalb früh Calcium geben. A falsch: Anaphylaxie macht eher Quaddeln, Giemen und Druckabfall. C falsch: Fentanyl macht Atemstillstand und langsamen Puls. D falsch: möglich, aber der zeitliche Bezug und die breiten Komplexe sprechen für Kalium. Merkhilfe: gelähmt, verbrannt, muskelkrank – kein Succinylcholin.' },
    { q: 'Direkt nach 20 mg Rocuronium-Nachgabe ist die Operation beendet, die Relaxometrie zeigt keine Zuckung. Was hebt die Lähmung zuverlässig auf?', options: ['Neostigmin plus Atropin', 'Flumazenil', 'Naloxon', 'Sugammadex 4 mg/kg'], answer: 3, explain: 'D richtig: Sugammadex umhüllt Rocuronium, auch bei tiefer Blockade. A falsch: Neostigmin erhöht nur Acetylcholin; bei voller Blockade reicht das nicht, es braucht eine Ratio über 0,2. B falsch: Gegenmittel für Benzodiazepine. C falsch: Gegenmittel für Opioide. Merkhilfe: tief gelähmt mit Rocuronium – nur der „Zuckerkäfig“ hilft.' },
    { q: 'Ein Patient auf der Intensivstation bekommt seit drei Tagen hoch dosiert Propofol. Laktat und CK steigen, das EKG verändert sich. Was tun Sie zuerst?', options: ['Propofol sofort beenden und anders sedieren', 'Propofol-Dosis erhöhen', 'Dantrolen geben', 'Abwarten und morgen kontrollieren'], answer: 0, explain: 'A richtig: Verdacht auf Propofol-Infusionssyndrom, nur das Absetzen stoppt es. B falsch: verstärkt die Ursache. C falsch: Dantrolen hilft bei maligner Hyperthermie; Propofol löst diese nicht aus. D falsch: Die Sterblichkeit ist hoch, Stunden zählen. Merkhilfe: über 4 mg/kg/h, über 48 Stunden – an Laktat und CK denken.' },
    { q: 'Welche Kombination ist bei bekannter Veranlagung zur malignen Hyperthermie sicher?', options: ['Sevofluran + Rocuronium', 'Propofol + Succinylcholin', 'Propofol + Remifentanil + Rocuronium', 'Desfluran + Fentanyl'], answer: 2, explain: 'C richtig: Kein Bestandteil ist ein Auslöser. A und D falsch: Alle „-flurane“ lösen sie aus. B falsch: Succinylcholin ist ein Auslöser, obwohl Propofol sicher wäre. Merkhilfe: verboten sind Gas mit „-fluran“ und „Succi“, sonst fast nichts.' }
  ]
});
