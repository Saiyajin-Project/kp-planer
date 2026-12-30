STUDY_CONTENT.add({
  units: ['pharma-grundlagen'],
  title: 'Pharmakologische Grundlagen',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'Arzneimittelgesetz – AMG (Neufassung 2005, laufend geändert)',
    'PRISCUS-2.0-Liste potenziell inadäquater Medikation für ältere Menschen (2023)',
    'Rote-Hand-Brief Fluoropyrimidine: DPD-Testung vor Therapiebeginn (BfArM 2020)',
    'ESC-Leitlinie Herzinsuffizienz (2021, Update 2023) – Digoxin-Zielspiegel',
    'S3-Leitlinie Langzeitanwendung von Opioiden – LONTS (AWMF 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 519', 'Lehrbuch KP Medizin S. 107, 318', 'Last Minute Pharmakologie S. 14–17'],
  lecture: [
    { h: '1. Einführung', html: `<p>Frau K. ist 82, wiegt 50 kg und bekommt eine „ganz normale“ Tablettendosis. Zwei Tage später ist sie verwirrt und stürzt. War die Dosis falsch? Nein. Sie war falsch <b>für diese Patientin</b>.</p>
<p>Genau dafür brauchen Sie allgemeine Pharmakologie. Zwei Fragen genügen:</p>
<ul><li><b>Pharmakokinetik:</b> Was macht der <b>Körper</b> mit dem Medikament? Aufnehmen, verteilen, umbauen, ausscheiden.</li>
<li><b>Pharmakodynamik:</b> Was macht das <b>Medikament</b> mit dem Körper? An welcher Stelle wirkt es und wie stark?</li></ul>
<p class="kt"><b>Merke:</b> Pharmakokinetik = Körper wirkt auf das Medikament. Pharmakodynamik = Medikament wirkt auf den Körper. Dosis immer an Alter, Gewicht, Niere, Leber und Begleitmedikation anpassen.</p>` },
    { h: '2. Grundlagen', html: `<p>Der Weg einer Tablette heißt <b>LADME</b>. Jeder Schritt hat eine praktische Folge:</p>
<table><tr><th>Schritt</th><th>Was passiert?</th><th>Folge am Patienten</th></tr>
<tr><td><b>Liberation</b></td><td>Tablette gibt den Wirkstoff frei</td><td>Retardtablette nie zerkleinern: Die ganze Dosis käme auf einmal</td></tr>
<tr><td><b>Absorption</b></td><td>Aufnahme ins Blut</td><td>Bei Erbrechen oder Schock unsicher, darum i. v.</td></tr>
<tr><td><b>Distribution</b></td><td>Verteilung in Gewebe</td><td>Mittel im Fettgewebe wirken bei Älteren länger</td></tr>
<tr><td><b>Metabolisierung</b></td><td>Umbau, vor allem in der Leber</td><td>Hier entstehen viele Wechselwirkungen</td></tr>
<tr><td><b>Exkretion</b></td><td>Ausscheidung über Niere, Galle oder Lunge</td><td>Schwache Niere: Dosis senken</td></tr></table>
<p><b>First-Pass-Effekt:</b> Blut aus dem Darm fließt zuerst durch die Leber. Baut sie viel ab, erreicht wenig den Kreislauf: Die <b>Bioverfügbarkeit</b> ist niedrig. Darum gibt man Glyceroltrinitrat unter die Zunge.</p>
<p><b>Drei Zahlen, die Sie erklären können müssen:</b></p>
<ul><li><b>Halbwertszeit (HWZ):</b> Zeit, bis der Blutspiegel halbiert ist. Nach 4–5 HWZ ist der <b>Steady State</b> erreicht, nach dem Absetzen ist das Mittel nach derselben Zeit fast weg.</li>
<li><b>Verteilungsvolumen:</b> Ist es groß, sitzt das Mittel im Gewebe. Es bestimmt die <b>erste</b> Dosis (Sättigungsdosis).</li>
<li><b>Clearance:</b> Wie viel Blutplasma pro Minute gereinigt wird. Sie bestimmt die <b>Erhaltungsdosis</b>.</li></ul>
<p><b>Am Rezeptor:</b> Ein Agonist löst eine Wirkung aus, ein Antagonist blockiert. Ein partieller Agonist wie Buprenorphin schafft nur einen Teil.</p>
<p class="kt"><b>Merke:</b> Steady State nach 4–5 Halbwertszeiten. Verteilungsvolumen bestimmt die Sättigungsdosis, Clearance die Erhaltungsdosis.</p>
<p class="kt"><b>Merke:</b> First-Pass-Effekt = Abbau in Darmwand und Leber vor dem Kreislauf. Umgehen: sublingual, über die Haut oder i. v.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Warum schadet ein Medikament, das gestern noch half? Meist ist der Spiegel gestiegen. Es gibt vier typische Wege:</p>
<ol><li><b>Die Ausscheidung sinkt.</b> Fieber und Durchfall trocknen aus, die Niere filtert weniger, Digoxin oder Lithium sammelt sich an.</li>
<li><b>Der Abbau wird gehemmt.</b> Clarithromycin blockiert CYP3A4, das Simvastatin abbaut. Der Spiegel steigt, Muskeln zerfallen (Rhabdomyolyse).</li>
<li><b>Es ist mehr Wirkstoff frei.</b> Bei wenig Albumin ist ein kleinerer Teil gebunden. Nur der freie Teil wirkt.</li>
<li><b>Das Enzym ist voll.</b> Bei Kinetik 0. Ordnung wird pro Stunde nur eine feste Menge abgebaut. Etwas mehr Phenytoin lässt den Spiegel stark steigen.</li></ol>
<p>Der umgekehrte Weg ist die <b>Induktion</b>: Rifampicin oder Johanniskraut lässt die Leber mehr Enzym bilden. Folge: Die Pille oder Apixaban wirkt nicht mehr sicher.</p>
<p><b>Zeitlicher Unterschied:</b> Hemmung beginnt nach Stunden bis Tagen, weil das vorhandene Enzym blockiert wird. Induktion braucht ein bis zwei Wochen, denn neues Enzym muss erst gebildet werden.</p>
<p class="kt"><b>Merke:</b> CYP-Hemmer (Clarithromycin, Azole, Grapefruit) = Spiegel steigt = Nebenwirkung. CYP-Induktor (Rifampicin, Carbamazepin, Johanniskraut) = Spiegel sinkt = Wirkverlust.</p>` },
    { h: '4. Klinik', html: `<p>Nebenwirkungen tragen kein Schild. Sie sehen aus wie eine neue Krankheit. Fragen Sie bei jedem neuen Symptom: Könnte es ein Medikament sein?</p>
<table><tr><th>Neues Symptom</th><th>Denken Sie an</th></tr>
<tr><td>Verwirrtheit, Sturz</td><td>Benzodiazepine, Opioide, Anticholinergika, zu niedriges Natrium durch Diuretika oder SSRI</td></tr>
<tr><td>Übelkeit, langsamer Puls, Gelbsehen</td><td>Zu viel Digoxin oder Digitoxin</td></tr>
<tr><td>Grobes Zittern, Durchfall, Schläfrigkeit</td><td>Zu viel Lithium</td></tr>
<tr><td>Muskelschmerz, dunkler Urin</td><td>Statin plus CYP3A4-Hemmer</td></tr>
<tr><td>Fieber und Halsschmerzen</td><td>Agranulozytose, z. B. durch Metamizol oder Thiamazol</td></tr>
<tr><td>Trockener Husten</td><td>ACE-Hemmer</td></tr></table>
<p>Zwei Arten von <b>unerwünschten Arzneimittelwirkungen (UAW)</b>:</p>
<ul><li><b>Typ A (häufig):</b> folgt aus der bekannten Wirkung und hängt von der Dosis ab. Beispiel: Unterzucker durch Insulin. Lösung: Dosis senken.</li>
<li><b>Typ B (selten):</b> unerwartet, kaum dosisabhängig, oft allergisch. Beispiel: Anaphylaxie durch Penicillin. Lösung: absetzen, nicht wieder geben.</li></ul>
<p class="kt"><b>Merke:</b> Neues Symptom beim älteren Patienten = zuerst Medikamentenliste prüfen. Typ A: Dosis senken. Typ B: absetzen und nie wieder geben.</p>` },
    { h: '5. Anamnese', html: `<p>Lassen Sie sich Medikationsplan oder Schachteln zeigen. Der Plan sagt nur, was verordnet wurde, nicht, was wirklich genommen wird.</p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Welche Medikamente nehmen Sie, in welcher Dosis und wann?“</td><td>Grundlage jeder Verordnung</td></tr>
<tr><td>„Was nehmen Sie ohne Rezept? Schmerzmittel, Johanniskraut, Tropfen?“</td><td>Wird selten von allein erwähnt</td></tr>
<tr><td>„Hat sich in den letzten Wochen etwas geändert?“</td><td>Neues Mittel oder neue Dosis als Auslöser</td></tr>
<tr><td>„Lassen Sie manchmal Tabletten weg? Das ist menschlich.“</td><td>Schlechte Einnahmetreue sieht aus wie fehlende Wirkung</td></tr>
<tr><td>„Haben Sie ein Mittel nicht vertragen? Was genau ist passiert?“</td><td>Übelkeit ist keine Allergie, Atemnot mit Quaddeln schon</td></tr>
<tr><td>„Haben Sie eine Nieren- oder Leberkrankheit?“</td><td>Dosis anpassen</td></tr>
<tr><td>„Rauchen Sie? Trinken Sie Alkohol?“</td><td>Rauch induziert CYP1A2, Alkohol verstärkt Sedierung</td></tr>
<tr><td>„Könnten Sie schwanger sein? Stillen Sie?“</td><td>Mittelwahl, Beratung über Embryotox</td></tr></table>
<p class="kt"><b>Merke:</b> Immer fragen: verordnet, selbst gekauft, kürzlich geändert, weggelassen, nicht vertragen. Bei „Allergie“ stets die genaue Reaktion notieren.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Sie suchen zwei Dinge: Risiken vor der Verordnung und Zeichen einer Nebenwirkung danach.</p>
<ul><li><b>Gewicht und Größe</b> messen, nicht schätzen: Viele Dosen gelten pro Kilogramm.</li>
<li><b>Zunge, Halsvenen, Ödeme:</b> Austrocknung und Stauung verändern Nierenfunktion und Verteilung.</li>
<li><b>Puls und Blutdruck,</b> auch nach drei Minuten Stehen: Abfall durch Blutdruckmittel?</li>
<li><b>Bewusstsein, Atemfrequenz, Pupillen:</b> Müde, langsame Atmung und enge Pupillen sprechen für Opioidüberdosis.</li>
<li><b>Haut und Schleimhaut:</b> Ausschlag, Blasen, blaue Flecken?</li>
<li><b>Leberzeichen:</b> Gelbsucht, Aszites, Spider naevi.</li></ul>
<p class="kt"><b>Merke:</b> Vor der Dosis: Gewicht, Flüssigkeitsstatus, Leberzeichen. Nach der Dosis: Bewusstsein, Atmung, Kreislauf, Haut.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Niere zuerst.</b> Frau K. (82 Jahre, 50 kg) hat Kreatinin 1,1 mg/dl. Sieht fast normal aus. Rechnen Sie nach Cockcroft-Gault:</p>
<p>(140 − 82) × 50 ÷ (72 × 1,1) × 0,85 (Frau) ≈ <b>31 ml/min</b>. Weniger als ein Drittel einer jungen Niere. Der Grund: Wenig Muskel bildet wenig Kreatinin.</p>
<p><b>Spiegelkontrolle (Drug Monitoring)</b> braucht man bei enger therapeutischer Breite:</p>
<table><tr><th>Mittel</th><th>Wann abnehmen?</th><th>Typisches Ziel</th></tr>
<tr><td>Digoxin</td><td>Vor der nächsten Gabe, frühestens 6 Stunden nach der letzten</td><td>0,5–0,9 ng/ml bei Herzschwäche</td></tr>
<tr><td>Lithium</td><td>12 Stunden nach der letzten Einnahme</td><td>Meist 0,6–0,8 mmol/l</td></tr>
<tr><td>Phenytoin</td><td>Vor der nächsten Gabe</td><td>10–20 mg/l; bei wenig Albumin freien Spiegel messen</td></tr></table>
<p>Außer im Notfall misst man erst im Steady State. Auf den Laborschein gehören letzte Einnahme und Dosis, sonst ist der Wert nicht deutbar.</p>
<p><b>Weitere Tests nach Mittel:</b></p>
<ul><li><b>EKG</b> bei QT-verlängernden Mitteln.</li>
<li><b>DPD-Test</b> vor 5-FU oder Capecitabin: Ohne das Abbauenzym droht eine tödliche Vergiftung.</li>
<li><b>TPMT</b> vor Azathioprin, <b>HLA-B*57:01</b> vor Abacavir.</li></ul>
<p class="kt"><b>Merke:</b> Normales Kreatinin schließt bei alten, dünnen Menschen eine schwache Niere nicht aus. Vor renal ausgeschiedenen Mitteln immer eGFR oder Kreatinin-Clearance berechnen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Diese Begriffspaare fragen Prüfer gern, weil sie ähnlich klingen:</p>
<table class="mix"><tr><th>Begriff A</th><th>Begriff B</th><th>Unterschied</th></tr>
<tr><td>Potenz</td><td>Wirksamkeit</td><td>Potenz: wie wenig Substanz genügt. Wirksamkeit: wie stark die Wirkung maximal wird</td></tr>
<tr><td>Affinität</td><td>Intrinsische Aktivität</td><td>Affinität: wie fest es bindet. Intrinsische Aktivität: was es danach auslöst</td></tr>
<tr><td>Kompetitiver Antagonist</td><td>Irreversibler Antagonist</td><td>Kompetitiv: mehr Agonist verdrängt ihn (Naloxon). Irreversibel: hält, bis neues Ziel entsteht (ASS am Plättchen)</td></tr>
<tr><td>Kinetik 1. Ordnung</td><td>Kinetik 0. Ordnung</td><td>1.: gleicher Anteil pro Stunde. 0.: gleiche Menge pro Stunde (Alkohol)</td></tr>
<tr><td>Nebenwirkung</td><td>Wechselwirkung</td><td>Nebenwirkung: ein Mittel genügt. Wechselwirkung: zwei Mittel oder Mittel plus Nahrung</td></tr>
<tr><td>Allergie</td><td>Unverträglichkeit</td><td>Allergie: Immunreaktion mit Quaddeln, Atemnot. Unverträglichkeit: z. B. Übelkeit</td></tr>
<tr><td>Toleranz</td><td>Abhängigkeit</td><td>Toleranz: mehr Dosis für gleiche Wirkung. Körperliche Abhängigkeit: Entzug beim Absetzen</td></tr></table>
<p class="kt"><b>Merke:</b> Fentanyl ist potenter als Morphin, weil Mikrogramm genügen. Das bedeutet nicht, dass es maximal stärker gegen Schmerz wirkt.</p>` },
    { h: '9. Therapie', html: `<p><b>Sechs Fragen vor jeder Verordnung:</b></p>
<ol><li>Gibt es eine klare Indikation und ein Ziel?</li>
<li>Kontraindikation oder Allergie?</li>
<li>Passt die Dosis zu Alter, Gewicht, Niere und Leber?</li>
<li>Wechselwirkungen mit der übrigen Liste?</li>
<li>Was kontrolliere ich und wann?</li>
<li>Wann endet die Therapie?</li></ol>
<p><b>Sättigungsdosis, ja oder nein?</b> Amiodaron hat eine HWZ von Wochen. Ohne Aufsättigung wirkt es erst nach Monaten voll. Bei kurzer HWZ genügt die Erhaltungsdosis.</p>
<table><tr><th>Patient</th><th>Was ist anders?</th><th>Was tun?</th></tr>
<tr><td><b>Alt</b></td><td>Weniger Wasser und Muskeln, schwächere Niere, empfindliches Gehirn</td><td>Niedrig beginnen, langsam steigern; PRISCUS-2.0-Liste prüfen</td></tr>
<tr><td><b>Niere schwach</b></td><td>Digoxin, Metformin, NMH, Dabigatran sammeln sich an</td><td>Dosis senken, Abstand verlängern oder anderes Mittel</td></tr>
<tr><td><b>Leber schwach</b></td><td>Weniger First-Pass, weniger Albumin</td><td>Kleine Dosis, Sedativa vermeiden</td></tr>
<tr><td><b>Schwanger</b></td><td>Wirkstoff erreicht das Kind</td><td>Embryotox nutzen; nichts Nötiges eigenmächtig absetzen</td></tr>
<tr><td><b>Kind</b></td><td>Unreife Enzyme</td><td>Nach Gewicht dosieren; kein Codein unter 12 Jahren</td></tr></table>
<p>Bei Niereninsuffizienz bleibt die <b>erste</b> Dosis oft gleich, denn sie füllt nur das Verteilungsvolumen. Angepasst wird die <b>Erhaltungsdosis</b>. So bekommt ein septischer Patient sein Antibiotikum sofort voll dosiert.</p>
<p><b>Off-Label-Use</b> ist erlaubt, wenn eine gute Alternative fehlt. Der Patient muss die fehlende Zulassung kennen und zustimmen. Beides dokumentieren Sie.</p>
<p class="kt"><b>Merke:</b> Indikation, Kontraindikation, Dosis, Wechselwirkung, Kontrolle, Ende: sechs Fragen vor jeder Verordnung.</p>
<p class="kt"><b>Merke:</b> Im Alter: niedrig beginnen, langsam steigern. Bei schwacher Niere bleibt die Startdosis oft gleich, die Erhaltungsdosis sinkt.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Aufnahme:</b> Sie erheben die Medikamentenanamnese. Fehlt der Plan, rufen Sie Hausarztpraxis, Angehörige oder Apotheke an.</li>
<li><b>Abgleich:</b> Jedes Mittel bekommt eine Entscheidung: weiter, pausieren, ändern oder absetzen, jeweils mit Grund.</li>
<li><b>Anordnung in der Kurve:</b> Wirkstoff, Stärke, Form, Dosis, Uhrzeiten, Weg, Beginn und Ende. Bei Bedarfsmedikation zusätzlich Grund, Abstand und Tageshöchstdosis.</li>
<li><b>Pflege</b> stellt und verabreicht die Mittel und meldet Auffälligkeiten.</li>
<li><b>Visite:</b> täglich fragen: Wirkt es? Schadet es? Brauchen wir es noch?</li>
<li><b>Entlassung:</b> Neuen Plan erklären und im Arztbrief jede Änderung begründen. Sonst nimmt der Patient alte und neue Tabletten zusammen.</li></ol>
<p>In vielen Kliniken schreibt man „1–0–1“: morgens eine, mittags keine, abends eine Tablette. Bei Fragen hilft die Klinikapotheke.</p>
<p><b>Oberarzt anrufen,</b> bevor Sie ein Mittel mit enger Breite neu ansetzen, Blutverdünner pausieren oder off-label behandeln.</p>
<p><b>Dem Patienten sagen:</b> „Das ist dieselbe Tablette von einer anderen Firma. Name und Farbe sind anders, der Wirkstoff ist gleich. Bitte nehmen Sie nur eine davon.“</p>
<p><b>UAW melden:</b> an die Arzneimittelkommission der deutschen Ärzteschaft oder das BfArM. Schon der Verdacht genügt.</p>
<p class="kt"><b>Merke:</b> Bei Aufnahme, Verlegung und Entlassung jedes Medikament einzeln prüfen. Jede Änderung mit Grund in Kurve und Arztbrief schreiben.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Der Patient ist schläfrig, atmet sechsmal pro Minute, die Pupillen sind eng. Was tun Sie zuerst?</p>
<ol><li><b>Hilfe rufen, ABCDE:</b> Atemweg frei, Sauerstoff, notfalls Beutelbeatmung.</li>
<li><b>Zufuhr stoppen:</b> Infusion aus, Opioidpflaster ab.</li>
<li><b>Monitor, Zugang, Blutzucker, EKG, Labor,</b> gezielt Spiegel.</li>
<li><b>Antidot,</b> wenn passend. Giftnotruf und Oberarzt anrufen.</li>
<li><b>Lange überwachen:</b> Das Gift kann länger wirken als das Antidot.</li></ol>
<table><tr><th>Überdosis</th><th>Antidot</th></tr>
<tr><td>Opioid</td><td>Naloxon 0,1 mg i. v., alle 2–3 Minuten bis zur ausreichenden Atmung</td></tr>
<tr><td>Paracetamol</td><td>Acetylcystein i. v., so früh wie möglich</td></tr>
<tr><td>Digoxin, Digitoxin</td><td>Digitalis-Antikörper bei lebensbedrohlicher Rhythmusstörung</td></tr>
<tr><td>Phenprocoumon</td><td>Vitamin K; bei schwerer Blutung zusätzlich PPSB</td></tr></table>
<p>Warum so wenig Naloxon? Zu viel löst schlagartig Schmerz und Entzug aus. Ziel ist Atmen, nicht Wachsein.</p>
<p class="kt"><b>Merke:</b> Bei Überdosis zuerst Atemweg, Atmung und Kreislauf sichern, dann Zufuhr stoppen und Antidot geben. Naloxon wirkt kürzer als viele Opioide: weiter überwachen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>So stellen Sie jedes Medikament vor:</b> Wirkstoffgruppe → Wirkmechanismus → Indikation → Dosis → Kontraindikationen → Nebenwirkungen → Wechselwirkungen → Kontrolle. Nennen Sie auch einen gängigen Handelsnamen.</p>
<p><b>Häufige Fragen, kurze Antwort:</b></p>
<ul><li><b>Rolle von Albumin?</b> Es bindet Wirkstoffe. Nur der freie Anteil wirkt.</li>
<li><b>Ceiling-Effekt?</b> Mehr Dosis bringt nicht mehr Wirkung, nur mehr Nebenwirkungen. Beispiel Ibuprofen, nicht Morphin.</li>
<li><b>Phasen der klinischen Prüfung?</b> I Gesunde, II Dosisfindung, III Wirksamkeit an vielen, IV nach Zulassung.</li>
<li><b>NNT?</b> 1 geteilt durch absolute Risikoreduktion. Von 8 auf 5 %: rund 33 Patienten behandeln, um einen zu retten.</li></ul>
<p><b>Prüfungsfalle:</b> „Kreatinin ist normal, also volle Dosis.“ Nennen Sie sofort Alter, Gewicht und Clearance.</p>
<p class="kt"><b>Merke:</b> Feste Reihenfolge: Gruppe, Mechanismus, Indikation, Dosis, Kontraindikation, Nebenwirkung, Wechselwirkung, Kontrolle. So vergessen Sie unter Stress nichts.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure</dd><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>BfArM</dt><dd>Bundesinstitut für Arzneimittel und Medizinprodukte</dd><dt>CYP</dt><dd>Cytochrom P450</dd><dt>DPD</dt><dd>Dihydropyrimidin-Dehydrogenase</dd><dt>eGFR</dt><dd>geschätzte glomeruläre Filtrationsrate</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>5-FU</dt><dd>5-Fluorouracil</dd><dt>HLA</dt><dd>Humane Leukozyten-Antigene</dd><dt>HWZ</dt><dd>Halbwertszeit</dd><dt>LADME</dt><dd>Liberation, Absorption, Distribution, Metabolisierung, Exkretion</dd><dt>NMH</dt><dd>niedermolekulares Heparin</dd><dt>NNT</dt><dd>Number needed to treat</dd><dt>PPSB</dt><dd>Prothrombinkomplex-Konzentrat (Faktoren II, VII, IX, X)</dd><dt>QT</dt><dd>QT-Zeit im EKG</dd><dt>SSRI</dt><dd>selektive Serotonin-Wiederaufnahmehemmer</dd><dt>TPMT</dt><dd>Thiopurin-Methyltransferase</dd><dt>UAW</dt><dd>unerwünschte Arzneimittelwirkung</dd></dl>` }
  ],
  summary: [
    { h: 'Pharmakokinetik (LADME)', points: [
      'Liberation (Freisetzung aus der Darreichungsform) → Absorption → Distribution → Metabolisierung → Exkretion',
      'Bioverfügbarkeit = Anteil der Dosis, der unverändert den systemischen Kreislauf erreicht (i.v. = 100 %); gesenkt durch unvollständige Resorption und First-Pass-Effekt der Leber',
      'Bioäquivalenz: gleiche Bioverfügbarkeit (Ausmaß und Geschwindigkeit) bei gleicher Dosis – Grundlage für Generika',
      'Hoher First-Pass-Effekt (z. B. Glyceroltrinitrat) → sublingual, transdermal oder i.v. geben; erwünscht bei Budesonid (ca. 90 % First Pass): wirkt lokal im Darm, kaum systemische Steroid-NW'
    ] },
    { h: 'Verteilung & Elimination', points: [
      'Verteilungsvolumen (Vd): großes Vd = Anreicherung im Gewebe (z. B. Amiodaron, Digoxin) → kaum dialysierbar',
      'Plasmaproteinbindung (v. a. Albumin): nur der freie Anteil wirkt; Verdrängung (z. B. Phenprocoumon) oder Hypoalbuminämie (Leberzirrhose, nephrotisches Syndrom, Alter) → mehr freier Wirkstoff, mehr NW',
      'Halbwertszeit (HWZ): Zeit bis zur Halbierung der Plasmakonzentration; Steady State nach ca. 4–5 HWZ; Aufsättigung (Loading Dose) bei langer HWZ; Sättigungsdosis richtet sich nach dem Vd, Erhaltungsdosis nach der Clearance',
      'Clearance = eliminiertes Plasmavolumen pro Zeit; renal eliminierte Mittel nach eGFR dosieren (Kreatinin-Clearance nach Cockcroft-Gault bzw. eGFR); Ausscheidung überwiegend renal (Metformin, NMH, Dabigatran), hepatisch/biliär (Opioide, die meisten Betablocker) oder pulmonal (Inhalationsanästhetika)',
      'Kinetik 1. Ordnung (konstanter Anteil pro Zeit, Regelfall) vs. 0. Ordnung (konstante Menge pro Zeit: Ethanol, Phenytoin und ASS in hoher Dosis)'
    ] },
    { h: 'Biotransformation & Interaktionen', points: [
      'Phase I (Oxidation, Reduktion, Hydrolyse; v. a. Cytochrom-P450-Enzyme) → Phase II (Konjugation: Glucuronidierung, Sulfatierung, Acetylierung) → wasserlöslich, ausscheidbar',
      'CYP3A4-Hemmer (Spiegel ↑): Clarithromycin/Erythromycin, Azol-Antimykotika, Ritonavir, Verapamil/Diltiazem, Grapefruitsaft',
      'CYP-Induktoren (Spiegel ↓): Rifampicin, Carbamazepin, Phenytoin, Phenobarbital, Johanniskraut, Rauchen (CYP1A2)',
      'Prodrugs werden erst aktiviert: Clopidogrel (CYP2C19), Codein → Morphin (CYP2D6), Enalapril, Valaciclovir'
    ] },
    { h: 'Pharmakodynamik', points: [
      'Angriffspunkte: Rezeptoren (membranständig, intrazellulär), Enzyme, Ionenkanäle, Transporter, DNA; physikalisch-chemisch (osmotische Diuretika, Antazida)',
      'Affinität = Bindungsstärke; intrinsische Aktivität = Wirkstärke nach Bindung (voller Agonist, partieller Agonist z. B. Buprenorphin, Antagonist ohne Eigenwirkung)',
      'Kompetitiver Antagonist (durch mehr Agonist verdrängbar, z. B. Naloxon) vs. nicht kompetitiv/irreversibel (z. B. ASS an COX-1, Phenoxybenzamin)',
      'Potenz (EC50, nötige Dosis) ≠ Wirksamkeit (Emax, maximal erreichbare Wirkung)',
      'Therapeutische Breite: Abstand zwischen wirksamer und toxischer Dosis; Toleranz/Tachyphylaxie z. B. bei Nitraten',
      'Ceiling-Effekt: ab einer bestimmten Dosis keine Wirkzunahme mehr, nur mehr NW – z. B. Nichtopioid-Analgetika, partielle Agonisten wie Buprenorphin (reine µ-Agonisten wie Morphin haben keinen)'
    ] },
    { h: 'Enge therapeutische Breite & besondere Gruppen', points: [
      'Spiegelkontrolle (Drug Monitoring) z. B. bei Digoxin/Digitoxin, Lithium, Theophyllin, Phenytoin, Aminoglykosiden, Vancomycin, Ciclosporin/Tacrolimus',
      'Ältere: weniger Muskelmasse (Kreatinin täuscht), mehr Fett, weniger Wasser; PRISCUS-2.0-Liste (z. B. lang wirksame Benzodiazepine, stark anticholinerge Mittel meiden)',
      'Schwangerschaft/Stillzeit: Beratung über Embryotox (Pharmakovigilanzzentrum Berlin)',
      'Niereninsuffizienz: Dosis oder Intervall anpassen; Leberinsuffizienz: Mittel mit hoher hepatischer Extraktion vorsichtig'
    ] },
    { h: 'Pharmakogenetik', points: [
      'CYP2D6-Schnellmetabolisierer: aus Codein entsteht zu viel Morphin → Atemdepression (Codein bei Kindern < 12 J. kontraindiziert)',
      'DPD-Mangel: lebensbedrohliche Toxizität von 5-Fluorouracil/Capecitabin → DPD-Testung vor Therapiebeginn',
      'TPMT-Mangel: Myelotoxizität durch Azathioprin/6-Mercaptopurin',
      'HLA-B*57:01: Hypersensitivität auf Abacavir → vorher testen'
    ] },
    { h: 'Arzneimittelrecht & Arzneimittelsicherheit', points: [
      'Zulassung nach AMG durch BfArM (bzw. Paul-Ehrlich-Institut für Impfstoffe, Blutprodukte) oder zentral über die EMA',
      'Klinische Prüfung Phase I (Gesunde, Verträglichkeit; Zytostatika nur an Patienten) – II (Dosisfindung) – III (Wirksamkeit an vielen Patienten, multizentrisch) – IV (nach Zulassung, seltene NW)',
      'Number needed to treat (NNT) = 1/absolute Risikoreduktion: Sterblichkeit 8 % → 5 % = ARR 3 % → NNT ≈ 33',
      'Unerwünschte Arzneimittelwirkungen (UAW) melden (Berufspflicht) an die Arzneimittelkommission der deutschen Ärzteschaft oder das BfArM',
      'Rote-Hand-Brief = Sicherheitsinformation des Herstellers in Abstimmung mit der Behörde; schwarzes Dreieck ▼ = zusätzliche Überwachung',
      'Off-Label-Use: Einsatz außerhalb der Zulassung – erlaubt, aber besondere Aufklärung und Dokumentation, Haftung beim Arzt'
    ] }
  ],
  updates: [
    { text: 'Das Lehrbuch nennt den Ceiling-Effekt „typisch bei Opioiden“. Das gilt nur für partielle Agonisten (Buprenorphin) und Mischagonisten; reine µ-Agonisten wie Morphin oder Fentanyl wirken dosisabhängig ohne Obergrenze (limitierend sind die NW). Typisch ist der Ceiling-Effekt bei Nichtopioid-Analgetika.', ref: 'Fachinformationen; S3-Leitlinie LONTS (AWMF 2020)' }
  ],
  bilder: [
    {titel: "Fünf Halbwertszeiten", abschnitt: "2. Grundlagen", text: "Die Kurve zeigt den Blutspiegel bei gleichmäßiger Gabe. Nach einer Halbwertszeit ist die Hälfte des Endwerts erreicht, nach vier bis fünf fast alles: Steady State. Ab der roten Linie wird abgesetzt: Nach weiteren fünf Halbwertszeiten ist das Mittel fast verschwunden.", svg: "<svg viewBox=\"0 0 446 228\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"8\" y=\"18\" text-anchor=\"start\" class=\"sm\">Blutspiegel in % des Endwerts</text><path class=\"ln\" d=\"M54 28 V186 H436\"/><path class=\"ln\" d=\"M49 186.0 H54\"/><text x=\"45\" y=\"190.0\" text-anchor=\"end\" class=\"sm\">0</text><path class=\"ln\" d=\"M49 151.0 H54\"/><text x=\"45\" y=\"155.0\" text-anchor=\"end\" class=\"sm\">25</text><path class=\"ln\" d=\"M49 116.0 H54\"/><text x=\"45\" y=\"120.0\" text-anchor=\"end\" class=\"sm\">50</text><path class=\"ln\" d=\"M49 81.0 H54\"/><text x=\"45\" y=\"85.0\" text-anchor=\"end\" class=\"sm\">75</text><path class=\"ln\" d=\"M49 46.0 H54\"/><text x=\"45\" y=\"50.0\" text-anchor=\"end\" class=\"sm\">100</text><path class=\"mut dash\" d=\"M54 46.0 H436\"/><path class=\"ac\" d=\"M54 186 L63 164 L72 145 L82 129 L91 116 L100 105 L110 95 L119 88 L128 81 L137 75 L146 71 L156 67 L165 64 L174 61 L184 58 L193 56 L202 55 L211 53 L220 52 L230 51 L239 50 L248 72 L258 90 L267 105 L276 118 L285 129 L294 138 L304 146 L313 152 L322 157 L332 162 L341 166 L350 169 L359 172 L368 174 L378 176 L387 178 L396 179 L406 180 L415 181 L424 182\" style=\"stroke-width:4\"/><path class=\"bad dash\" d=\"M239 34 V186\" style=\"stroke-width:3\"/><text x=\"245\" y=\"40\" text-anchor=\"start\" class=\"sm b tbad\">abgesetzt</text><circle class=\"fwarn\" cx=\"91\" cy=\"116\" r=\"4\"/><circle class=\"warn\" cx=\"91\" cy=\"116\" r=\"4\"/><text x=\"98\" y=\"130\" text-anchor=\"start\" class=\"sm twarn\">50</text><circle class=\"fwarn\" cx=\"128\" cy=\"81\" r=\"4\"/><circle class=\"warn\" cx=\"128\" cy=\"81\" r=\"4\"/><text x=\"135\" y=\"95\" text-anchor=\"start\" class=\"sm twarn\">75</text><circle class=\"fwarn\" cx=\"165\" cy=\"63\" r=\"4\"/><circle class=\"warn\" cx=\"165\" cy=\"63\" r=\"4\"/><text x=\"172\" y=\"77\" text-anchor=\"start\" class=\"sm twarn\">88</text><circle class=\"fwarn\" cx=\"202\" cy=\"54\" r=\"4\"/><circle class=\"warn\" cx=\"202\" cy=\"54\" r=\"4\"/><text x=\"209\" y=\"68\" text-anchor=\"start\" class=\"sm twarn\">94</text><path class=\"ln\" d=\"M54 186 v6\"/><text x=\"54\" y=\"205\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln\" d=\"M91 186 v6\"/><text x=\"91\" y=\"205\" text-anchor=\"middle\" class=\"sm\">1</text><path class=\"ln\" d=\"M128 186 v6\"/><text x=\"128\" y=\"205\" text-anchor=\"middle\" class=\"sm\">2</text><path class=\"ln\" d=\"M165 186 v6\"/><text x=\"165\" y=\"205\" text-anchor=\"middle\" class=\"sm\">3</text><path class=\"ln\" d=\"M202 186 v6\"/><text x=\"202\" y=\"205\" text-anchor=\"middle\" class=\"sm\">4</text><path class=\"ln\" d=\"M239 186 v6\"/><text x=\"239\" y=\"205\" text-anchor=\"middle\" class=\"sm\">5</text><path class=\"ln\" d=\"M276 186 v6\"/><text x=\"276\" y=\"205\" text-anchor=\"middle\" class=\"sm\">+1</text><path class=\"ln\" d=\"M313 186 v6\"/><text x=\"313\" y=\"205\" text-anchor=\"middle\" class=\"sm\">+2</text><path class=\"ln\" d=\"M350 186 v6\"/><text x=\"350\" y=\"205\" text-anchor=\"middle\" class=\"sm\">+3</text><path class=\"ln\" d=\"M387 186 v6\"/><text x=\"387\" y=\"205\" text-anchor=\"middle\" class=\"sm\">+4</text><path class=\"ln\" d=\"M424 186 v6\"/><text x=\"424\" y=\"205\" text-anchor=\"middle\" class=\"sm\">+5</text><text x=\"239\" y=\"221\" text-anchor=\"middle\" class=\"sm tmut\">Halbwertszeiten</text></svg>"},
    {titel: "First-Pass-Effekt", abschnitt: "2. Grundlagen", text: "Oben die Tablette: Vom Darm muss alles zuerst durch die Leber. Sie baut einen großen Teil ab, nur wenig erreicht den Kreislauf. Unten der Weg unter der Zunge: Der Wirkstoff geht direkt ins Blut. Darum wirkt Glyceroltrinitrat dort in Minuten.", svg: "<svg viewBox=\"0 0 446 214\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"8\" y=\"56\" text-anchor=\"start\" class=\"b\">Tablette</text><text x=\"8\" y=\"140\" text-anchor=\"start\" class=\"b\">unter die</text><text x=\"8\" y=\"156\" text-anchor=\"start\" class=\"b\">Zunge</text><path class=\"ac\" d=\"M76 52 L110 52 M103.2 47.8 L110 52 L103.2 56.2\" style=\"stroke-width:3\"/><rect class=\"fp\" x=\"114\" y=\"28\" width=\"70\" height=\"48\"/><path class=\"ln\" d=\"M114 28 h70 v48 h-70 Z\"/><text x=\"149\" y=\"56\" text-anchor=\"middle\" class=\"b\">Darm</text><path class=\"ac\" d=\"M186 52 H222\" style=\"stroke-width:16\"/><rect class=\"fbad\" x=\"226\" y=\"28\" width=\"80\" height=\"48\"/><path class=\"bad\" d=\"M226 28 h80 v48 h-80 Z\"/><text x=\"266\" y=\"50\" text-anchor=\"middle\" class=\"b\">Leber</text><text x=\"266\" y=\"65\" text-anchor=\"middle\" class=\"sm tbad\">baut ab</text><path class=\"ac\" d=\"M308 52 H338\" style=\"stroke-width:5\"/><rect class=\"fok\" x=\"342\" y=\"28\" width=\"96\" height=\"142\"/><path class=\"ok\" d=\"M342 28 h96 v142 h-96 Z\"/><text x=\"390\" y=\"94\" text-anchor=\"middle\" class=\"b\">Kreislauf</text><text x=\"390\" y=\"110\" text-anchor=\"middle\" class=\"sm\">hier zählt es</text><path class=\"ac\" d=\"M76 148 H330\" style=\"stroke-width:16\"/><path class=\"ac\" d=\"M326 148 L340 148 M333.2 143.8 L340 148 L333.2 152.2\" style=\"stroke-width:3\"/><text x=\"204\" y=\"34\" text-anchor=\"middle\" class=\"sm\">viel</text><text x=\"323\" y=\"40\" text-anchor=\"middle\" class=\"sm tbad\">wenig</text><text x=\"205\" y=\"180\" text-anchor=\"middle\" class=\"sm tok\">geht direkt ins Blut, an der Leber vorbei</text><text x=\"8\" y=\"206\" text-anchor=\"start\" class=\"sm tmut\">Dicke der Linie = Menge des Wirkstoffs</text></svg>"}
  ],
  notes: {
    'Distribution': 'Verteilung des Wirkstoffs vom Blut in die Gewebe. Alle fünf LADME-Schritte zusammen heißen Pharmakokinetik: was der Körper mit dem Medikament macht. Pharmakodynamik ist umgekehrt, was das Medikament mit dem Körper macht.',
    'Bioverfügbarkeit': 'Wie viel vom Wirkstoff wirklich im Blut ankommt. Darum ist die Tablettendosis oft höher als die i.v.-Dosis: Morphin wirkt geschluckt nur etwa ein Drittel so stark wie gespritzt.',
    'First-Pass-Effekt': 'Alles, was der Darm aufnimmt, fließt zuerst durch die Leber. Baut sie viel davon ab, kommt wenig im Körper an. Unter der Zunge, über die Haut oder i.v. umgeht man diesen Weg.',
    'Generika': 'Nachahmerpräparate mit gleichem Wirkstoff nach Ablauf des Patents, meist billiger. Sie müssen zeigen, dass gleich viel Wirkstoff gleich schnell ins Blut kommt.',
    'Verteilungsvolumen': 'Gedachtes Volumen, auf das sich der Wirkstoff verteilt. Ist es groß, sitzt das Mittel im Gewebe und kaum im Blut. Eine Dialyse reinigt nur das Blut und hilft dann nicht.',
    'Plasmaproteinbindung': 'Ein Teil des Wirkstoffs klebt an Albumin und ist dort unwirksam. Fehlt Albumin, ist mehr frei: Schon die normale Dosis kann zu stark wirken, auch wenn der Gesamtspiegel normal aussieht.',
    'Steady State': 'Gleichgewicht: Pro Tag wird so viel ausgeschieden wie eingenommen, der Spiegel bleibt gleich. Erst dann ist eine Spiegelmessung sinnvoll, also nicht schon am Tag nach einer Dosisänderung.',
    'Loading Dose': 'Hohe Anfangsdosis, die die Speicher schnell füllt. Ohne sie dauert es bei langer Halbwertszeit Wochen bis zur vollen Wirkung. Danach folgt die kleinere Erhaltungsdosis.',
    'Clearance': 'Blutplasmamenge, die pro Minute vollständig von einem Stoff gereinigt wird. Sinkt sie, z. B. bei Nierenschwäche, muss die Erhaltungsdosis kleiner werden.',
    'Kinetik 1. Ordnung': 'Pro Stunde verschwindet immer derselbe Anteil, z. B. die Hälfte. Doppelte Dosis gibt doppelten Spiegel, das ist gut berechenbar.',
    '0. Ordnung': 'Das Abbauenzym ist voll ausgelastet, pro Stunde verschwindet nur eine feste Menge. Eine kleine Dosiserhöhung lässt den Spiegel dann stark steigen (typisch Phenytoin). Bei Alkohol sind es etwa 0,1–0,2 Promille pro Stunde.',
    'Glucuronidierung': 'Die Leber hängt eine Zuckersäure an den Wirkstoff. Er wird dadurch wasserlöslich und kann über Urin oder Galle ausgeschieden werden. Dieser Schritt funktioniert auch bei Älteren und Leberkranken meist noch gut.',
    'CYP-Induktoren': 'Stoffe, die die Leber mehr Abbauenzym bilden lassen. Andere Medikamente werden schneller abgebaut und wirken schwächer; so versagt z. B. die Pille. Das beginnt nach Tagen und hält nach dem Absetzen noch etwa 2 Wochen an.',
    'Prodrugs': 'Vorstufen, die erst im Körper zum Wirkstoff werden, meist in der Leber. Fehlt das Enzym, wirkt das Mittel nicht; arbeitet es zu schnell, wirkt es zu stark.',
    'partieller Agonist': 'Setzt sich an den Rezeptor, löst aber nur einen Teil der Wirkung aus. Kommt er zu einem vollen Agonisten dazu, verdrängt er ihn und schwächt dessen Wirkung ab.',
    'Kompetitiver Antagonist': 'Kämpft mit dem Wirkstoff um denselben Platz am Rezeptor. Gibt man genug Agonist, wird er verdrängt. Darum ist die Blockade überwindbar.',
    'Potenz (EC50, nötige Dosis)': 'Potent heißt nur: Es genügt wenig Substanz. Fentanyl ist potenter als Morphin (Mikrogramm statt Milligramm), die maximale Schmerzlinderung ist aber ähnlich.',
    'Therapeutische Breite': 'Sicherheitsabstand zwischen wirksamer und giftiger Dosis. Ist er klein, wie bei Digoxin oder Lithium, muss man Blutspiegel messen.',
    'Tachyphylaxie': 'Schneller Wirkungsverlust innerhalb von Stunden bis Tagen. Bei Nitraten lässt man darum täglich eine Pause von etwa 8–12 Stunden, meist nachts.',
    'Kreatinin täuscht': 'Kreatinin kommt aus dem Muskel. Eine alte Patientin mit wenig Muskeln hat einen „normalen“ Wert, obwohl die Niere schlecht arbeitet. Darum immer die eGFR berechnen.',
    'PRISCUS-2.0-Liste': 'Deutsche Liste (Version 2.0) mit Medikamenten, die für Ältere ungünstig sind, z. B. weil sie Stürze oder Verwirrtheit fördern. Bei der Aufnahme lohnt der Abgleich mit dem Medikationsplan.',
    'Embryotox': 'Unabhängige Beratungsstelle an der Charité in Berlin. Ärzte und Patientinnen finden online zu jedem Mittel, wie sicher es in Schwangerschaft und Stillzeit ist.',
    'hoher hepatischer Extraktion': 'Mittel, die die Leber beim ersten Durchfluss stark abbaut. Bei Leberzirrhose fehlt dieser Abbau, es kommt viel mehr im Blut an.',
    'Rote-Hand-Brief': 'Warnbrief an Ärzte und Apotheker mit dem Symbol einer roten Hand. Er meldet neue wichtige Risiken, z. B. Hautkrebs unter Hydrochlorothiazid.',
    'Off-Label-Use': 'Nutzung für eine Krankheit, Altersgruppe oder Dosis, für die das Mittel nicht zugelassen ist. Der Patient muss das wissen und zustimmen; das Gespräch wird dokumentiert, und die Kasse zahlt oft nur nach Antrag.',
    '5-FU': '5-Fluorouracil: Zytostatikum, z. B. bei Darmkrebs. Es ahmt einen DNA-Baustein nach und stoppt so die Zellteilung. Capecitabin ist die Tablettenform, die im Körper zu 5-FU wird.',
    'HLA-B*57:01': 'Genetisches Gewebemerkmal. Träger bekommen unter dem HIV-Mittel Abacavir oft eine lebensgefährliche Überempfindlichkeit. Ist der Test positiv, darf man das Mittel nie geben.',
    'LADME': 'Merkwort für den Weg eines Medikaments: Freisetzen (Liberation), Aufnehmen (Absorption), Verteilen (Distribution), Umbauen (Metabolisierung), Ausscheiden (Exkretion).',
    'AMG': 'Arzneimittelgesetz: das deutsche Gesetz, das Herstellung, Prüfung, Zulassung und Überwachung von Arzneimitteln regelt.',
    'ARR': 'Absolute Risikoreduktion: Risiko ohne Behandlung minus Risiko mit Behandlung. Sie zeigt den echten Nutzen ehrlicher als die relative Reduktion, die bei seltenen Ereignissen sehr groß aussehen kann.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (75–100 mg/d) hemmt sie dauerhaft die Blutplättchen und schützt so vor Infarkt und Schlaganfall. Höher dosiert wirkt sie gegen Schmerz und Fieber.',
    'AkdÄ': 'Arzneimittelkommission der deutschen Ärzteschaft. Ärzte melden ihr Nebenwirkungen; sie wertet diese aus und warnt die Kollegen. Schon der Verdacht genügt für eine Meldung.',
    'BfArM': 'Bundesinstitut für Arzneimittel und Medizinprodukte in Bonn. Es lässt Arzneimittel zu, sammelt Meldungen zu Nebenwirkungen und überwacht mit der Bundesopiumstelle die Betäubungsmittel.',
    'COX-1': 'Dauerhaft vorhandene Form der Cyclooxygenase: schützt die Magenschleimhaut und bildet in Blutplättchen das gerinnungsfördernde Thromboxan. Hemmung bedeutet Ulkusrisiko und schwächere Plättchen.',
    'CYP': 'Cytochrom P450: Enzymfamilie vor allem in der Leber, die viele Medikamente abbaut. Hemmt ein Mittel ein CYP-Enzym, steigt der Spiegel anderer Medikamente; regt es das Enzym an (Induktion), sinkt er.',
    'CYP1A2': 'Leberenzym, das z. B. Clozapin und Theophyllin abbaut. Zigarettenrauch regt es an. Hört ein Patient im Krankenhaus auf zu rauchen, kann der Medikamentenspiegel darum gefährlich steigen.',
    'CYP2C19': 'Leberenzym, das Clopidogrel in seine wirksame Form umwandelt. Omeprazol und Esomeprazol hemmen es, und manche Menschen haben es genetisch kaum. Dann schützt Clopidogrel schlechter.',
    'CYP2D6': 'Leberenzym mit großen genetischen Unterschieden. Es aktiviert Codein zu Morphin und baut Metoprolol und viele Psychopharmaka ab. Je nach Veranlagung wirkt dieselbe Dosis zu stark oder zu schwach.',
    'CYP3A4': 'Wichtigstes Abbauenzym für Medikamente in Leber und Darm. Hemmer (z. B. Clarithromycin, Azole, Grapefruit) lassen Spiegel steigen, Induktoren (z. B. Rifampicin, Johanniskraut) lassen sie sinken. Vor jedem neuen Mittel an Wechselwirkungen denken.',
    'DNA': 'Desoxyribonukleinsäure (deutsch auch DNS): Träger der Erbinformation. Wird sie geschädigt oder nicht mehr kopiert, kann sich die Zelle oder das Bakterium nicht teilen.',
    'DPD': 'Dihydropyrimidin-Dehydrogenase: Enzym, das 5-Fluorouracil abbaut. Fehlt es, sammelt sich das Mittel an und kann tödliche Schäden an Knochenmark und Schleimhaut machen. Darum wird vor der ersten Gabe getestet.',
    'EC50': 'Konzentration, bei der die halbe Maximalwirkung erreicht wird. Kleiner Wert = hohe Potenz: Es genügt wenig Substanz.',
    'EMA': 'Europäische Arzneimittel-Agentur (Amsterdam). Sie prüft Anträge für eine Zulassung, die dann in der ganzen EU gilt, z. B. bei Krebsmitteln und biotechnologischen Mitteln.',
    'HLA': 'Humane Leukozyten-Antigene: genetisch festgelegte Gewebemerkmale. Bestimmte Typen erhöhen das Risiko für schwere allergische Reaktionen auf einzelne Medikamente, darum testet man sie vorher.',
    'HWZ': 'Halbwertszeit: Zeit, in der die Konzentration im Blut auf die Hälfte sinkt. Sie bestimmt, wie oft man ein Mittel gibt und wie lange die Wirkung nach dem Absetzen anhält.',
    'NMH': 'Niedermolekulares Heparin, z. B. Enoxaparin. Man spritzt es unter die Haut, meist ohne Laborkontrolle der Wirkung. Es wird über die Niere ausgeschieden, darum bei Niereninsuffizienz Vorsicht.',
    'NNT': 'Number needed to treat: So viele Patienten muss man behandeln, damit einer davon profitiert. Je kleiner die Zahl, desto größer der Nutzen.',
    'NW': 'Nebenwirkung(en): unerwünschte Wirkungen eines Medikaments bei normaler Anwendung. Über häufige und über gefährliche muss der Arzt den Patienten aufklären.',
    'TPMT': 'Thiopurin-Methyltransferase: Enzym, das Azathioprin und 6-Mercaptopurin abbaut. Fehlt es genetisch, wird das Knochenmark schwer geschädigt. Darum vor Beginn testen.',
    'UAW': 'Unerwünschte Arzneimittelwirkung = Nebenwirkung. Schon der begründete Verdacht wird gemeldet, denn seltene Schäden fallen erst nach der Zulassung bei vielen Patienten auf.',
    'eGFR': 'Geschätzte glomeruläre Filtrationsrate in ml/min/1,73 m²: zeigt, wie gut die Niere filtert, berechnet aus Kreatinin, Alter und Geschlecht. Normal > 90, unter 60 deutlich eingeschränkt. Danach werden viele Medikamente dosiert.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Atmung, Kreislauf, Bewusstsein, Entkleiden und Untersuchen. Man behandelt zuerst, was am schnellsten tötet.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer wie Ramipril senken den Blutdruck. Sie bremsen auch den Abbau von Bradykinin, daher der trockene Reizhusten.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Aktivität des Herzens auf. Es zeigt Rhythmusstörungen und Medikamentenwirkungen, z. B. eine verlängerte QT-Zeit.',
    'PPSB': 'Konzentrat der Gerinnungsfaktoren II, VII, IX und X. Es hebt die Wirkung von Phenprocoumon in Minuten auf, während Vitamin K i. v. mehrere Stunden braucht.',
    'SSRI': 'Selektive Serotonin-Wiederaufnahmehemmer, z. B. Citalopram, gegen Depression. Bei Älteren können sie das Natrium senken und so Verwirrtheit und Stürze auslösen.',
    'QT-verlängernden': 'Die QT-Zeit zeigt im EKG, wie lange die Herzkammern zum Erregen und Erholen brauchen. Manche Mittel verlängern sie (z. B. Clarithromycin, Citalopram, Haloperidol). Dann drohen gefährliche Rhythmusstörungen.',
    'Rhabdomyolyse': 'Zerfall von Muskelzellen. Muskelfarbstoff gelangt ins Blut, färbt den Urin dunkel und schädigt die Niere. Im Labor ist die Creatinkinase stark erhöht.',
    'Agranulozytose': 'Fast völliges Fehlen der Granulozyten, der wichtigsten Abwehrzellen gegen Bakterien. Fieber und Halsschmerzen unter Metamizol bedeuten: Mittel sofort absetzen und Blutbild noch am selben Tag.',
    'Anticholinergika': 'Mittel, die Acetylcholin blockieren, z. B. manche Blasenmittel und Amitriptylin. Folgen: trockener Mund, Verstopfung, Harnverhalt und bei Älteren Verwirrtheit.',
    'Cockcroft-Gault': 'Formel für die Kreatinin-Clearance aus Alter, Gewicht, Geschlecht und Kreatinin. Viele Fachinformationen, z. B. für Blutverdünner, geben ihre Dosisgrenzen danach an.',
    'Antidot': 'Gegenmittel, das die Wirkung eines Gifts oder Medikaments aufhebt, z. B. Naloxon bei Opioiden.',
    'Digitalis-Antikörper': 'Antikörperstücke, die Digoxin im Blut binden und unwirksam machen. Sie sind teuer und nicht in jeder Klinik vorrätig; der Giftnotruf nennt das nächste Depot.',
    'Bedarfsmedikation': 'Mittel, das die Pflege nur bei einem bestimmten Beschwerdebild gibt, z. B. bei Schmerz ab Stärke 4. Der Arzt legt vorher Grund, Einzeldosis, Abstand und Tageshöchstdosis fest.',
    'Retardtablette': 'Tablette, die den Wirkstoff langsam über viele Stunden freigibt. Zerkleinert man sie, kommt die ganze Menge auf einmal ins Blut: Es droht eine Überdosis. Das ist wichtig bei Schluckstörung oder Magensonde.',
    'Johanniskraut': 'Pflanzliches Mittel gegen leichte Depression, ohne Rezept erhältlich. Es regt Leberenzyme an, sodass andere Mittel schneller abgebaut werden, etwa Pille oder Blutverdünner. Patienten erwähnen es selten, deshalb gezielt fragen.',
    'Drug Monitoring': 'Messen des Medikamentenspiegels im Blut, um die Dosis anzupassen. Sinnvoll bei Mitteln, bei denen zwischen zu wenig und giftig nur ein kleiner Abstand liegt, zum Beispiel Lithium oder Digoxin.',
    'Affinität': 'Wie fest ein Stoff an seinen Rezeptor bindet. Hohe Affinität heißt nicht automatisch starke Wirkung: Ein Antagonist kann sehr fest binden und trotzdem nichts auslösen.',
    'Intrinsische Aktivität': 'Was ein Stoff nach dem Binden am Rezeptor auslöst: volle Wirkung (Agonist), einen Teil (partieller Agonist) oder nichts (Antagonist).',
    'Ceiling-Effekt': 'Englisch „Zimmerdecke“: Ab einer bestimmten Dosis steigt die Wirkung nicht mehr, nur die Nebenwirkungen nehmen zu. Deshalb hat es keinen Sinn, Ibuprofen immer weiter zu steigern.',
    'Klinikapotheke': 'Die Apotheke des Krankenhauses. Sie beliefert die Stationen, stellt manche Infusionen her und berät Ärzte zu Dosis, Wechselwirkungen und Ersatzpräparaten.'
  },
  flashcards: [
    { q: 'Wofür steht in der Pharmakokinetik die Abkürzung LADME?', a: 'Liberation, Absorption, Distribution, Metabolisierung, Exkretion.' },
    { q: 'Was bedeutet die Bioverfügbarkeit eines Medikaments?', a: 'Anteil einer Dosis, der unverändert den systemischen Kreislauf erreicht (i.v. = 100 %).' },
    { q: 'Nach wie vielen Halbwertszeiten ist der Steady State erreicht?', a: 'Nach etwa 4–5 Halbwertszeiten.' },
    { q: 'Was ist der First-Pass-Effekt?', a: 'Abbau eines oral aufgenommenen Wirkstoffs in Darmwand und Leber, bevor er den Kreislauf erreicht.' },
    { q: 'Welche drei Mittel sind starke CYP3A4-Induktoren?', a: 'Rifampicin, Carbamazepin, Johanniskraut (auch Phenytoin).' },
    { q: 'Nennen Sie drei CYP3A4-Hemmer.', a: 'Clarithromycin, Azol-Antimykotika (z. B. Itraconazol), Ritonavir; auch Grapefruitsaft, Verapamil.' },
    { q: 'Wie unterscheiden sich Potenz und Wirksamkeit eines Medikaments?', a: 'Potenz = benötigte Dosis für halbmaximale Wirkung (EC50); Wirksamkeit = maximal erreichbarer Effekt (Emax).' },
    { q: 'Was ist ein partieller Agonist? Nennen Sie ein Beispiel.', a: 'Bindet am Rezeptor, erreicht aber nicht die volle Wirkung; z. B. Buprenorphin am µ-Opioidrezeptor.' },
    { q: 'Welche Untersuchung ist vor 5-Fluorouracil (5-FU) oder Capecitabin Pflicht?', a: 'Testung auf Dihydropyrimidin-Dehydrogenase-(DPD-)Mangel.' },
    { q: 'Was ist der Ceiling-Effekt eines Medikaments?', a: 'Ab einer bestimmten Dosis keine Wirkzunahme mehr, aber mehr Nebenwirkungen (z. B. Nichtopioid-Analgetika, Buprenorphin).' },
    { q: 'Wie berechnet man die Number needed to treat (NNT)?', a: 'NNT = 1 / absolute Risikoreduktion (z. B. ARR 3 % → NNT ≈ 33).' },
    { q: 'Wohin melden Ärzte unerwünschte Arzneimittelwirkungen (UAW)?', a: 'An die Arzneimittelkommission der deutschen Ärzteschaft (AkdÄ) oder direkt an das BfArM.' },
    { q: 'Wie unterscheiden sich Pharmakokinetik und Pharmakodynamik?', a: 'Kinetik: was der Körper mit dem Medikament macht. Dynamik: was das Medikament mit dem Körper macht.' },
    { q: 'Welche Größe bestimmt die Sättigungsdosis eines Medikaments, welche die Erhaltungsdosis?', a: 'Sättigungsdosis: Verteilungsvolumen. Erhaltungsdosis: Clearance.' },
    { q: 'Warum darf man eine Retardtablette nicht zerkleinern?', a: 'Die ganze Dosis würde auf einmal frei: Gefahr der Überdosierung, danach fehlt die Wirkung.' },
    { q: 'Warum wirkt eine CYP-Hemmung schneller als eine Induktion?', a: 'Hemmung blockiert vorhandenes Enzym sofort; Induktion braucht neues Enzym und damit ein bis zwei Wochen.' },
    { q: 'Wie unterscheiden sich unerwünschte Arzneimittelwirkungen (UAW) vom Typ A und Typ B?', a: 'A: häufig, dosisabhängig, vorhersehbar (Dosis senken). B: selten, unerwartet, oft allergisch (absetzen).' },
    { q: 'Wann nimmt man den Lithiumspiegel ab?', a: '12 Stunden nach der letzten Einnahme, im Steady State.' },
    { q: 'Eine 82-Jährige mit 50 kg hat ein Kreatinin von 1,1 mg/dl. Warum sind Sie bei der Dosierung trotzdem vorsichtig?', a: 'Wenig Muskelmasse bildet wenig Kreatinin; die Clearance beträgt nach Cockcroft-Gault nur etwa 31 ml/min.' }
  ],
  pruefung: [
    { q: 'Erklären Sie den Begriff Halbwertszeit und seine klinische Bedeutung.', a: 'Die Halbwertszeit ist die Zeit, in der die Plasmakonzentration eines Wirkstoffs auf die Hälfte abfällt. Sie bestimmt das Dosierungsintervall und die Zeit bis zum Steady State, der nach etwa vier bis fünf Halbwertszeiten erreicht ist. Bei sehr langer Halbwertszeit, etwa bei Amiodaron oder Digitoxin, gibt man deshalb eine Aufsättigungsdosis. Umgekehrt dauert es ebenso lange, bis ein Medikament nach dem Absetzen ausgewaschen ist, was zum Beispiel bei Phenprocoumon vor Operationen wichtig ist.' },
    { q: 'Ein Patient unter einem Medikament mit enger therapeutischer Breite erhält zusätzlich Clarithromycin. Worauf achten Sie?', a: 'Clarithromycin ist ein starker Hemmer von CYP3A4 und P-Glykoprotein und erhöht dadurch den Spiegel vieler Begleitmedikamente. Besonders gefährlich ist das bei Ciclosporin, Tacrolimus, Digoxin, Simvastatin und bei direkten oralen Antikoagulanzien, außerdem verlängert es die QT-Zeit. Ich prüfe deshalb vor der Verordnung die Interaktionen, wähle wenn möglich ein Antibiotikum aus einer anderen Gruppe (auch Azithromycin kann den Digoxinspiegel erhöhen und die QT-Zeit verlängern) oder passe die Dosis an und kontrolliere Spiegel, EKG und Nierenfunktion.' },
    { q: 'Was verstehen Sie unter Pharmakogenetik? Nennen Sie Beispiele.', a: 'Die Pharmakogenetik untersucht, wie genetische Unterschiede in Enzymen, Transportern oder Rezeptoren die Wirkung und Verträglichkeit von Arzneimitteln verändern. Ein klassisches Beispiel ist CYP2D6: Schnellmetabolisierer bilden aus Codein zu viel Morphin, deshalb ist Codein bei Kindern unter zwölf Jahren kontraindiziert. Vor einer Therapie mit 5-Fluorouracil oder Capecitabin muss ein DPD-Mangel ausgeschlossen werden, sonst drohen lebensbedrohliche Toxizitäten. Weitere Beispiele sind TPMT vor Azathioprin und HLA-B*57:01 vor Abacavir.' },
    { q: 'Was tun Sie, wenn Sie bei einem Patienten eine unerwartete Nebenwirkung beobachten?', a: 'Zuerst behandle ich den Patienten und entscheide, ob das Medikament abgesetzt oder reduziert werden muss. Dann dokumentiere ich die Nebenwirkung genau mit zeitlichem Zusammenhang, Dosis und Begleitmedikation. Als Arzt bin ich berufsrechtlich verpflichtet, unerwünschte Arzneimittelwirkungen an die Arzneimittelkommission der deutschen Ärzteschaft oder an das BfArM zu melden. Außerdem informiere ich den Patienten und vermerke eine relevante Unverträglichkeit im Allergiepass oder Arztbrief.' },
    { q: 'Was ist der First-Pass-Effekt und welche klinische Bedeutung hat er?', a: 'Der First-Pass-Effekt ist der Abbau eines oral aufgenommenen Wirkstoffs in Darmwand und Leber, bevor er den großen Kreislauf erreicht; er senkt die Bioverfügbarkeit. Bei Glyceroltrinitrat ist er so hoch, dass man es sublingual, transdermal oder intravenös gibt. Er kann aber auch erwünscht sein: Budesonid wird bei leichten Schüben chronisch-entzündlicher Darmerkrankungen oral oder rektal gegeben, wirkt lokal in der Schleimhaut und wird nach der Resorption zu etwa 90 % in der Leber abgebaut, sodass kaum systemische Steroidnebenwirkungen entstehen. Bei Leberzirrhose fällt der First-Pass-Effekt geringer aus, deshalb steigen dort die Spiegel solcher Mittel.' },
    { q: 'Eine 82-jährige Patientin mit 50 kg soll ein renal ausgeschiedenes Medikament bekommen, das Kreatinin ist fast normal. Wie gehen Sie vor?', a: 'Ich verlasse mich nicht auf das Kreatinin allein, weil es aus dem Muskel stammt und bei wenig Muskelmasse falsch niedrig ist. Ich berechne die eGFR und für die Dosierung die Kreatinin-Clearance nach Cockcroft-Gault. Dann sehe ich in der Fachinformation nach, ob ich die Erhaltungsdosis senken, den Abstand verlängern oder ein anderes Mittel wählen muss. Die erste Dosis bleibt oft unverändert, denn sie hängt vom Verteilungsvolumen ab. Danach kontrolliere ich Kreatinin, Wirkung und Nebenwirkungen, bei enger therapeutischer Breite auch den Spiegel.' },
    { q: 'Wie gehen Sie bei der Aufnahme mit der Hausmedikation eines Patienten um?', a: 'Ich frage nach allen verordneten und selbst gekauften Mitteln und lasse mir den Medikationsplan oder die Packungen zeigen. Bei Unklarheit rufe ich die Hausarztpraxis, Angehörige oder die Apotheke an. Dann entscheide ich für jedes Mittel, ob es weitergegeben, pausiert, geändert oder abgesetzt wird, und prüfe Nierenfunktion und Wechselwirkungen. Bei Blutverdünnern und Mitteln mit enger therapeutischer Breite spreche ich mit dem Oberarzt. Jede Änderung begründe ich in der Kurve und später im Arztbrief, damit der Patient zu Hause nichts doppelt nimmt.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Kinetik 0. Ordnung trifft zu?', options: ['Pro Zeiteinheit wird ein konstanter Anteil eliminiert', 'Pro Zeiteinheit wird eine konstante Menge eliminiert, z. B. Ethanol', 'Sie gilt für die meisten Arzneimittel', 'Die Halbwertszeit ist dosisunabhängig'], answer: 1, explain: 'A beschreibt die Kinetik 1. Ordnung. B richtig: bei Sättigung der Enzyme (Ethanol, hoch dosiertes Phenytoin/ASS) wird eine konstante Menge pro Zeit abgebaut. C falsch, die meisten Mittel folgen der 1. Ordnung. D falsch, bei 0. Ordnung steigt die scheinbare Halbwertszeit mit der Dosis.' },
    { q: 'Welches Medikament ist ein Prodrug, das über CYP2C19 aktiviert wird?', options: ['Ticagrelor', 'Clopidogrel', 'Apixaban', 'Metoprolol'], answer: 1, explain: 'A falsch, Ticagrelor wirkt direkt. B richtig, Clopidogrel braucht CYP2C19 (schwächere Wirkung bei Langsam-Metabolisierern und unter Omeprazol). C falsch, Apixaban wirkt direkt. D falsch, Metoprolol wird über CYP2D6 abgebaut, nicht aktiviert.' },
    { q: 'Eine Patientin nimmt Simvastatin und bekommt Clarithromycin. Nach fünf Tagen hat sie starke Muskelschmerzen und dunklen Urin. Was ist passiert?', options: ['Clarithromycin hat den Abbau von Simvastatin beschleunigt', 'Clarithromycin hat CYP3A4 gehemmt, der Simvastatinspiegel ist gestiegen', 'Eine allergische Reaktion auf Simvastatin', 'Simvastatin hat die Wirkung des Antibiotikums aufgehoben'], answer: 1, explain: 'A falsch: Beschleunigter Abbau (Induktion) würde den Spiegel senken, das macht z. B. Rifampicin. B richtig: Gehemmter Abbau, hoher Spiegel, Muskelzerfall; Statin pausieren, CK und Niere prüfen. C falsch: Eine Allergie zeigt eher Quaddeln oder Atemnot. D falsch: Es erklärt die Muskelschmerzen nicht. Merkhilfe: Hemmer = hoch, Induktor = runter.' },
    { q: 'Ein septischer Patient hat eine schwere Niereninsuffizienz. Wie dosieren Sie ein renal ausgeschiedenes Betalaktam-Antibiotikum zu Beginn?', options: ['Erste Dosis voll, Erhaltungsdosis an die Nierenfunktion anpassen', 'Schon die erste Dosis halbieren', 'Erst den Steady State abwarten, dann beginnen', 'Wegen der Niere kein Antibiotikum geben'], answer: 0, explain: 'A richtig: Die erste Dosis füllt das Verteilungsvolumen, die Niere bestimmt erst die Folgedosen. B falsch: Der Spiegel bliebe gerade in den ersten Stunden zu niedrig. C falsch: Ein Steady State entsteht erst durch die Gabe. D falsch: Unbehandelte Sepsis tötet; man passt an, statt wegzulassen. Merkhilfe: Volumen für den Start, Clearance für die Erhaltung.' },
    { q: 'Ein Patient hat gestern eine höhere Digoxindosis begonnen (Halbwertszeit etwa 40 Stunden, keine Beschwerden). Wann ist eine Spiegelkontrolle sinnvoll?', options: ['Sofort nach der nächsten Tablette', 'Nach etwa einer Woche, vor der nächsten Gabe', 'Eine Stunde nach der Einnahme', 'Gar nicht, Digoxin hat eine große therapeutische Breite'], answer: 1, explain: 'A und C falsch: Kurz nach der Einnahme ist das Mittel noch nicht im Gewebe verteilt, der Wert ist falsch hoch. B richtig: 4–5 Halbwertszeiten sind etwa sieben bis acht Tage; abgenommen wird vor der nächsten Gabe. D falsch: Die Breite ist eng. Merkhilfe: Erst Gleichgewicht, dann Talspiegel. Bei Vergiftungszeichen misst man dagegen sofort.' }
  ],
  fall: {
    titel: 'Übelkeit, langsamer Puls und gelbe Lichter – ein Wechselwirkungsfall',
    grund: 'Herr M., 78 Jahre, 62 kg, kommt mit Übelkeit, Schwäche und Schwindel in die Notaufnahme.',
    anamnese: '„Seit wann geht es Ihnen schlecht?“ – seit drei Tagen. „Hat sich bei den Medikamenten etwas geändert?“ – ja, wegen einer Bronchitis nimmt er seit sechs Tagen Clarithromycin aus der Vertretungspraxis. „Welche Mittel nehmen Sie sonst?“ – Digoxin 0,125 mg und Bisoprolol 2,5 mg täglich, Apixaban 5 mg zweimal täglich wegen Vorhofflimmern. „Essen und trinken Sie genug?“ – kaum, ihm ist übel. „Sehen Sie anders als sonst?“ – Lampen haben einen gelben Rand. Den Medikationsplan hatte in der Vertretungspraxis niemand gesehen. Keine Allergien.',
    befunde: 'RR 104/60 mmHg, Puls 38/min, unregelmäßig, Atemfrequenz 16/min, SpO₂ 96 %, Temperatur 36,9 °C. Wach und orientiert. Zunge trocken, Halsvenen leer, Lunge frei, keine Ödeme.',
    diagnostik: 'Kreatinin 2,0 mg/dl (vor drei Monaten 1,2), Kalium 4,9 mmol/l, Magnesium normal, Troponin unauffällig. Kreatinin-Clearance nach Cockcroft-Gault etwa 27 ml/min. Digoxinspiegel neun Stunden nach der letzten Einnahme 3,1 ng/ml (Ziel bei Herzschwäche 0,5–0,9). EKG: Vorhofflimmern, Kammerfrequenz 38/min, einzelne ventrikuläre Extrasystolen.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 78 Jahre, vorstellen, der sich mit Übelkeit, Schwindel und Gelbsehen seit drei Tagen vorgestellt hat. Er nimmt wegen Vorhofflimmern Digoxin, Bisoprolol und Apixaban, seit sechs Tagen zusätzlich Clarithromycin. Er ist bradykard mit 38 pro Minute und wirkt ausgetrocknet. Das Kreatinin ist auf 2,0 gestiegen, der Digoxinspiegel liegt bei 3,1 Nanogramm pro Milliliter. Ich gehe von einer Digoxinvergiftung durch Wechselwirkung und akute Nierenfunktionsstörung aus. Ich schlage vor, Digoxin, Bisoprolol und Clarithromycin zu stoppen und den Patienten am Monitor zu überwachen.',
      diagnose: 'Digoxinintoxikation durch Hemmung des Transporters P-Glykoprotein (Clarithromycin) und prärenale Nierenfunktionsverschlechterung.',
      ddx: 'Myokardinfarkt (Troponin und EKG ohne Ischämiezeichen, Kontrolle nötig); reine Betablocker-Überdosis (erklärt das Gelbsehen und den hohen Digoxinspiegel nicht); Hyperkaliämie als Ursache der Bradykardie (Kalium 4,9 mmol/l, zu niedrig dafür); Gastroenteritis (kein Durchfall, erklärt den langsamen Puls nicht).',
      vorgehen: 'Triage dringend, sofort Monitor, 12-Kanal-EKG, Zugang und Labor, weil Bradykardie mit Extrasystolen gefährlich werden kann. Der Aufnahmearzt vergleicht alle Mittel und erkennt den zeitlichen Zusammenhang. Der Oberarzt wird gleich angerufen, dazu Giftnotruf und Kardiologie. Das Kalium wird engmaschig kontrolliert, denn ein steigender Wert zeigt eine schwere Vergiftung an. In die Kurve kommen Uhrzeit der letzten Einnahme, Spiegel, EKG und abgesetzte Mittel.',
      therapie: 'Digoxin, Bisoprolol und Clarithromycin absetzen. Vorsichtig Ringer-Acetat, damit die Niere wieder filtert. Bei Kreislaufschwäche Atropin 0,5 mg i. v., wiederholbar bis 3 mg. Digitalis-Antikörper liegen bereit: Man gibt sie bei lebensbedrohlicher Rhythmusstörung, Schock oder steigendem Kalium. Die Apixabandosis wird bei einer Clearance von 15–29 ml/min auf zweimal 2,5 mg gesenkt und nach Erholung neu geprüft. Nach drei Tagen ist der Puls 68/min, das Kreatinin 1,3 mg/dl. Der Verdacht wird als Nebenwirkung gemeldet. Im Arztbrief stehen Ursache, abgesetzte Mittel und der Hinweis: kein Clarithromycin zusammen mit Digoxin.'
    }
  }
});
