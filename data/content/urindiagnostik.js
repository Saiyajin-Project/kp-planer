STUDY_CONTENT.add({
  units: ['urindiagnostik'],
  title: 'Urindiagnostik und Nierengrundlagen',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'KDIGO Clinical Practice Guideline for the Evaluation and Management of CKD (KDIGO 2024)',
    'S3-Leitlinie Unkomplizierte Harnwegsinfektionen bei Erwachsenen (DGU/AWMF 043-044, Aktualisierung 2024)',
    'S3-Leitlinie Harnblasenkarzinom (Leitlinienprogramm Onkologie, AWMF 032-038OL, Version 3.0, 2025)',
    'S3-Leitlinie Chronische, nicht-nierenersatztherapiepflichtige Nierenkrankheit in der Hausarztpraxis (DEGAM/AWMF 053-048, Version 2.0, 2024)',
    'S3-Leitlinie Nierenzellkarzinom (Leitlinienprogramm Onkologie, AWMF 043-017OL, 2024)'
  ],
  sources: ['Amboss-Zusammenfassung S. 176, 178–179', '444 S. 464–465', 'Innere Medizin in Frage und Antwort S. 61–62, 76', 'Lehrbuch KP Medizin S. 199, 202–205'],

  lecture: [
    { h: '1. Einführung', html: `<p>„Herr Doktor, mein Urin war heute rot – aber weh getan hat nichts.“ Klingt harmlos? Genau dieser Satz kann das erste Zeichen von Blasenkrebs sein. Eine Urinprobe kostet fast nichts und gibt oft den entscheidenden Hinweis.</p>
<ul><li><b>Was zeigt der Urin?</b> Krankheiten der Niere, der ableitenden Harnwege und des Stoffwechsels, zum Beispiel Diabetes.</li>
<li><b>Warum wichtig?</b> Nierenkrankheiten tun lange nicht weh. Blut oder Eiweiß im Urin sind oft das einzige frühe Zeichen.</li>
<li><b>Vier Stufen:</b> ansehen, Teststreifen (Stix), Mikroskop (Sediment), Urinkultur.</li></ul>
<p class="kt"><b>Merke:</b> Zu jeder Nierendiagnostik gehören drei Dinge: Kreatinin mit eGFR (geschätzte Filterleistung), Albumin im Urin und Urinstatus.</p>` },
    { h: '2. Grundlagen', html: `<p>Jede Niere hat etwa 1 Million Nephrone. Jedes besteht aus einem Filter (Glomerulus) und einem Röhrchen (Tubulus).</p>
<table><tr><th>Abschnitt</th><th>Aufgabe</th><th>Wenn er krank ist</th></tr>
<tr><td><b>Glomerulus</b></td><td>filtert etwa 180 l pro Tag; hält Zellen und Eiweiß zurück</td><td>Blut und Albumin im Urin</td></tr>
<tr><td><b>Proximaler Tubulus</b></td><td>holt Glucose, Aminosäuren, Bicarbonat und zwei Drittel von Salz und Wasser zurück</td><td>Glucose im Urin trotz normalem Blutzucker</td></tr>
<tr><td><b>Henle-Schleife</b></td><td>baut das Salzgefälle für die Konzentrierung auf</td><td>Urin bleibt dünn</td></tr>
<tr><td><b>Distaler Tubulus, Sammelrohr</b></td><td>Feineinstellung: Aldosteron (Natrium, Kalium), ADH (Wasser)</td><td>große Urinmengen, Kaliumstörung</td></tr></table>
<p>Die Niere bildet außerdem Renin (Blutdruck), Erythropoetin (Blutbildung) und Calcitriol (Calcium).</p>
<p><b>Filterleistung (GFR):</b> normal etwa 90–120 ml/min/1,73 m². Das Labor schätzt sie aus Kreatinin, Alter und Geschlecht. Kreatinin stammt aus dem Muskel: Wenig Muskeln bedeuten einen niedrigen Wert, auch wenn die Niere krank ist.</p>
<p class="kt"><b>Merke:</b> Kreatinin steigt erst, wenn etwa die Hälfte der Filterleistung verloren ist. Ein normales Kreatinin schließt eine Nierenkrankheit nicht aus.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Fragen Sie bei jedem Befund: <b>Woher kommt der Stoff?</b> Aus dem Blut (vor der Niere), aus der Niere oder aus den Harnwegen dahinter?</p>
<ul><li><b>Blut aus dem Glomerulus:</b> Erythrozyten zwängen sich durch den kranken Filter und verformen sich (Akanthozyten). Im Tubulus backen sie zu Zylindern zusammen.</li>
<li><b>Blut aus Blase, Harnleiter (Ureter) oder Nierenbecken:</b> Die Zellen behalten ihre normale Form (eumorph). Blutgerinnsel sprechen fast immer für diese Herkunft.</li></ul>
<table><tr><th>Proteinurie</th><th>Mechanismus</th><th>Beispiel</th></tr>
<tr><td>prärenal (Überlauf)</td><td>zu viel kleines Eiweiß im Blut</td><td>Leichtketten beim Myelom, Myoglobin</td></tr>
<tr><td>glomerulär selektiv</td><td>Filter verliert nur Albumin</td><td>Minimal Change, frühe diabetische Nephropathie</td></tr>
<tr><td>glomerulär unselektiv</td><td>grobes Leck: Albumin und IgG</td><td>fortgeschrittene Glomerulonephritis</td></tr>
<tr><td>tubulär</td><td>kleines Eiweiß wird nicht zurückgeholt (α1-Mikroglobulin)</td><td>interstitielle Nephritis</td></tr>
<tr><td>postrenal</td><td>Blut oder Entzündung mischt Eiweiß bei</td><td>Zystitis, Stein, Tumor</td></tr></table>
<p class="kt"><b>Merke:</b> Verformte Erythrozyten oder Erythrozytenzylinder = Blut aus der Niere (Glomerulus). Normal geformte Erythrozyten = Blut aus den Harnwegen: Tumor, Stein, Infekt.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Was der Patient bemerkt</th><th>Fachwort</th><th>Woran denken?</th></tr>
<tr><td>sehr viel Urin (über 3 l/Tag)</td><td>Polyurie</td><td>Diabetes mellitus, Diabetes insipidus, Diuretika</td></tr>
<tr><td>wenig Urin (unter 500 ml/Tag)</td><td>Oligurie</td><td>Flüssigkeitsmangel, akutes Nierenversagen</td></tr>
<tr><td>fast kein Urin (unter 100 ml/Tag)</td><td>Anurie</td><td>Harnverhalt, schweres Nierenversagen</td></tr>
<tr><td>oft kleine Mengen</td><td>Pollakisurie</td><td>Zystitis</td></tr>
<tr><td>Brennen, erschwertes Wasserlassen</td><td>Algurie, Dysurie</td><td>Zystitis, Prostata</td></tr>
<tr><td>roter Urin</td><td>Makrohämaturie</td><td>Tumor, Stein, Infekt, Glomerulonephritis</td></tr>
<tr><td>Schaum</td><td>Proteinurie</td><td>Glomerulus-Schaden</td></tr></table>
<p><b>Rot ist nicht immer Blut:</b> Rote Bete und Rifampicin färben ebenfalls. Cola-braun passt zu Glomerulonephritis oder Myoglobin, bierbraun mit gelbem Schaum zu Bilirubin.</p>
<p class="kt"><b>Merke:</b> Schmerzlose Makrohämaturie ist ein Tumorzeichen, bis das Gegenteil bewiesen ist – auch wenn sie nur einmal auftrat.</p>
<p class="kt"><b>Merke:</b> Oligurie unter 500 ml, Anurie unter 100 ml pro Tag. Zuerst immer prüfen, ob die Blase voll ist.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Seit wann ist der Urin rot? Nur am Anfang oder die ganze Zeit?“</td><td>am Anfang: Harnröhre (Urethra); durchgehend: Blase oder höher</td></tr>
<tr><td>„Haben Sie Gerinnsel gesehen?“</td><td>Blutung aus den Harnwegen, Gefahr der Verstopfung</td></tr>
<tr><td>„Brennt es? Haben Sie Fieber oder Flankenschmerzen?“</td><td>Infekt; kolikartig: Stein</td></tr>
<tr><td>„Rauchen Sie? Haben Sie mit Farben oder Chemikalien gearbeitet?“</td><td>Risiko für Blasenkrebs, mögliche Berufskrankheit</td></tr>
<tr><td>„Waren Sie gerade oder vor ein paar Wochen erkältet?“</td><td>gleichzeitig: IgA-Nephropathie; 1–3 Wochen später: postinfektiöse Form</td></tr>
<tr><td>„Schäumt der Urin? Sind die Beine oder morgens die Augenlider geschwollen?“</td><td>große Proteinurie</td></tr>
<tr><td>„Welche Medikamente nehmen Sie, auch ohne Rezept?“</td><td>Schmerzmittel, Blutverdünner, Rifampicin</td></tr>
<tr><td>„Haben Sie gerade Ihre Periode? Könnten Sie schwanger sein?“</td><td>Verunreinigung; Präeklampsie</td></tr></table>
<p class="kt"><b>Merke:</b> Blutverdünner erklären eine Hämaturie nicht ausreichend. Sie machen eine vorhandene Blutungsquelle nur früher sichtbar – immer abklären.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte:</b> Hoher Blutdruck mit Hämaturie spricht für Glomerulonephritis. Fieber spricht für eine Infektion.</li>
<li><b>Ödeme:</b> Schienbein (Tibia) etwa 5 Sekunden drücken. Bleibt eine Delle? Dazu Augenlider ansehen und wiegen.</li>
<li><b>Nierenlager:</b> Patient sitzt, Sie klopfen vorsichtig mit der Faust unter die 12. Rippe. Schmerz: Pyelonephritis oder Harnstau.</li>
<li><b>Blase:</b> über der Symphyse tasten und klopfen. Dumpfer, praller Widerstand: Harnverhalt.</li>
<li><b>Haut und Gelenke:</b> Punktblutungen oder Gelenkschmerz lassen an eine Vaskulitis denken.</li>
<li><b>Mann:</b> Prostata rektal tasten, vorher erklären und Einverständnis einholen.</li></ol>
<p class="kt"><b>Merke:</b> Hämaturie + Hypertonie + Ödeme = nephritisches Syndrom. Dann denken Sie an die Niere, nicht zuerst an die Blase.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Schritt 1 – Urin richtig gewinnen.</b> So erklären Sie es: „Bitte waschen Sie sich die Hände und den Intimbereich mit Wasser. Der erste Strahl geht in die Toilette, dann füllen Sie den Becher, der Rest wieder in die Toilette.“</p>
<ul><li>Frauen spreizen dabei die Schamlippen, Männer ziehen die Vorhaut zurück. So gelangen weniger Hautkeime hinein.</li>
<li>Die Kultur in 2–4 Stunden verarbeiten, sonst bei 2–8 °C kühlen. Bei Zimmertemperatur vermehren sich Keime.</li></ul>
<p><b>Schritt 2 – Teststreifen:</b></p>
<table><tr><th>Feld</th><th>Bedeutung</th><th>Falle</th></tr>
<tr><td>Leukozyten</td><td>Entzündung</td><td>ohne Keim: „sterile Leukozyturie“</td></tr>
<tr><td>Nitrit</td><td>gramnegative Bakterien</td><td>negativ bei Enterokokken oder kurzer Zeit in der Blase</td></tr>
<tr><td>Blut</td><td>Erythrozyten, Hämoglobin oder Myoglobin</td><td>nur das Sediment beweist Erythrozyten</td></tr>
<tr><td>Protein</td><td>vor allem Albumin</td><td>Leichtketten fehlen; konzentrierter Urin gibt Spuren</td></tr>
<tr><td>Glucose</td><td>Blutzucker über 160–180 mg/dl</td><td>unter SGLT2-Hemmern immer positiv</td></tr>
<tr><td>Ketone</td><td>Ketoazidose, Fasten</td><td>zeigt den Hauptketonkörper β-Hydroxybutyrat nicht</td></tr></table>
<p><b>Schritt 3 – Sediment</b> (frischer Urin, zentrifugiert, Phasenkontrast):</p>
<table><tr><th>Befund</th><th>Deutung</th></tr>
<tr><td>Akanthozyten, Erythrozytenzylinder</td><td>Glomerulonephritis</td></tr>
<tr><td>Leukozytenzylinder</td><td>Pyelonephritis, interstitielle Nephritis</td></tr>
<tr><td>schmutzig-braune granulierte Zylinder</td><td>akute Tubulusnekrose</td></tr>
<tr><td>Fettkörperchen</td><td>nephrotisches Syndrom</td></tr>
<tr><td>hyaline Zylinder</td><td>unspezifisch, auch bei Gesunden</td></tr></table>
<p><b>Schritt 4 – Eiweiß messen:</b> Albumin-Kreatinin-Quotient (ACR), am besten im ersten Morgenurin. A1 unter 30, A2 30–300, A3 über 300 mg/g. Fieber, Sport oder Harnwegsinfekt erhöhen ihn vorübergehend: wiederholen.</p>
<p><b>Schritt 5 – Kultur:</b> bei Symptomen und nur einer typischen Keimart können schon 10³–10⁴ KBE/ml zählen, im Blasenpunktat jede Zahl. Viele Keimarten bedeuten meist Verunreinigung.</p>
<p class="kt"><b>Merke:</b> Stix „Blut positiv“, aber keine Erythrozyten im Sediment = Hämoglobin (Hämolyse) oder Myoglobin (Rhabdomyolyse). Sofort Creatinkinase, LDH, Haptoglobin und Kalium bestimmen.</p>
<p class="kt"><b>Merke:</b> Albuminurie: A1 unter 30, A2 30–300, A3 über 300 mg/g. Über 3,5 g Eiweiß pro Tag heißt nephrotisch.</p>
<p class="kt"><b>Merke:</b> Kultur immer <b>vor</b> dem ersten Antibiotikum abnehmen, sonst wächst der Erreger oft nicht mehr.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Roter Urin oder „Blut positiv“ – was unterscheidet die Ursachen?</p>
<table class="mix"><tr><th>Krankheit</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Blasenkarzinom</b></td><td>schmerzlos, Raucher, eumorphe Erythrozyten; Diagnose durch Blasenspiegelung</td></tr>
<tr><td><b>Nierenzellkarzinom</b></td><td>oft Zufallsbefund; Raumforderung im Ultraschall</td></tr>
<tr><td><b>Harnstein</b></td><td>Kolik mit Unruhe, Stein im Ultraschall oder CT ohne Kontrastmittel</td></tr>
<tr><td><b>Zystitis</b></td><td>Brennen, Pollakisurie, Leukozyten, Nitrit</td></tr>
<tr><td><b>IgA-Nephropathie</b></td><td>rot <b>während</b> des Atemwegsinfekts, Akanthozyten</td></tr>
<tr><td><b>Postinfektiöse Glomerulonephritis</b></td><td>1–3 Wochen <b>nach</b> dem Infekt, Komplement C3 erniedrigt</td></tr>
<tr><td><b>Rhabdomyolyse</b></td><td>braun, keine Erythrozyten, Creatinkinase stark erhöht, Muskelschmerz</td></tr>
<tr><td><b>Hämolyse</b></td><td>keine Erythrozyten im Urin, LDH hoch, Haptoglobin niedrig</td></tr>
<tr><td><b>Periode, rote Bete, Rifampicin</b></td><td>Zyklus und Einnahme erfragen; bei Farbstoffen Stix negativ</td></tr></table>
<p class="kt"><b>Merke:</b> Erst Sediment, dann Richtung: verformte Zellen oder Proteinurie → Nephrologie. Normale Zellen → Urologie. Keine Zellen → Hämolyse oder Rhabdomyolyse.</p>` },
    { h: '9. Therapie', html: `<p>Der Urinbefund selbst wird nicht behandelt, sondern seine Ursache. Das folgt aus dem Ergebnis:</p>
<table><tr><th>Ursache</th><th>Erste Behandlung</th></tr>
<tr><td>Unkomplizierte Zystitis der Frau</td><td>Fosfomycin 3 g einmalig, abends nach dem Entleeren der Blase; Dosen und Alternativen im Thema Harnwegsinfekt</td></tr>
<tr><td>Bakterien ohne Beschwerden</td><td>meist <b>kein</b> Antibiotikum: kein Nutzen, mehr Resistenzen. Ausnahme: vor Eingriffen mit Schleimhautverletzung</td></tr>
<tr><td>Albuminurie bei Diabetes oder Hypertonie</td><td>ACE-Hemmer oder Sartan, weil sie den Filterdruck senken; Kalium und Kreatinin nach 2–4 Wochen</td></tr>
<tr><td>Blasentumor</td><td>Abtragung durch die Harnröhre (TUR-B); sie liefert auch die Histologie</td></tr>
<tr><td>Nierentumor</td><td>Operation, möglichst mit Erhalt der Niere</td></tr>
<tr><td>Glomerulonephritis</td><td>Nephrologie, oft Nierenbiopsie, dann gezielte Therapie</td></tr></table>
<p class="kt"><b>Merke:</b> Bakterien im Urin ohne Beschwerden behandelt man in der Regel nicht. Man behandelt Patienten, keine Teststreifen.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anordnen:</b> Der Arzt ordnet Urinstatus und bei Bedarf Kultur und ACR an. Die Pflege gibt den Becher aus und macht meist den Stix.</li>
<li><b>Beschriften:</b> Name, Uhrzeit, Art der Gewinnung (Mittelstrahl, Katheter) und Antibiotika angeben. Ohne diese Angaben deutet das Labor die Keimzahl falsch.</li>
<li><b>Deuten:</b> Stix, Sediment, Kreatinin und Blutdruck zusammen ansehen. Einen positiven Blutbefund ohne Beschwerden mit einem zweiten Stix bestätigen.</li>
<li><b>Ultraschall</b> von Niere und Blase: Harnstau, Stein, Tumor, Restharn?</li>
<li><b>Konsil:</b> Urologie bei eumorpher oder sichtbarer Blutung (Blasenspiegelung, Zytologie, CT-Urographie). Nephrologie bei Akanthozyten, Albuminurie oder steigendem Kreatinin.</li>
<li><b>Vor Kontrastmittel:</b> eGFR, Schilddrüse, Allergie und Metformin prüfen, Aufklärung und Einwilligung dokumentieren.</li>
<li><b>Arztbrief:</b> offene Befunde und Termine nennen: „Wir bitten um Kontrolle von Urinstatus und ACR in 4 Wochen.“</li></ol>
<p><b>24-Stunden-Urin:</b> Ersten Morgenurin verwerfen, Uhrzeit notieren, dann alles sammeln, auch den Urin am nächsten Morgen zur selben Zeit. Eine vergessene Portion verfälscht das Ergebnis.</p>
<p class="kt"><b>Merke:</b> Nach einem Infekt mit Hämaturie den Urin nach der Behandlung kontrollieren. Bleibt Blut, folgt die Tumorsuche.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Blasentamponade:</b> Gerinnsel verstopfen die Blase, der Patient kann nicht mehr urinieren und hat starke Schmerzen. Urologie sofort: dicker Spülkatheter, Gerinnsel ausspülen, Blutbild, Blutgruppe.</li>
<li><b>Fieber und Harnstau:</b> droht Urosepsis. Blut- und Urinkultur, Antibiotikum sofort, Harnableitung noch in derselben Schicht.</li>
<li><b>Akanthozyten und Kreatinin steigt über Tage bis Wochen:</b> rasch fortschreitende Glomerulonephritis (RPGN). Noch am selben Tag Nephrologie, denn jeder Tag kostet Filter.</li>
<li><b>Brauner Urin nach Sturz und langem Liegen:</b> Rhabdomyolyse. EKG und Kalium sofort, reichlich balancierte Infusion, Urinmenge messen.</li>
<li><b>Schwanger, Blutdruck ab 140/90 mmHg, neue Proteinurie:</b> Präeklampsie. Sofort in die Geburtshilfe.</li></ul>
<p class="kt"><b>Merke:</b> Oberarzt sofort bei: Harnverhalt mit Gerinnseln, Fieber mit Harnstau, Anurie, Akanthozyten mit steigendem Kreatinin, Präeklampsie-Verdacht.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Der Prüfer legt einen Urinbefund hin. Antworten Sie in dieser Reihenfolge:</p>
<ol><li>Auffällige Felder nennen und deuten</li><li>Probe prüfen: Gewinnung, Periode, Infekt; Befund bestätigen</li><li>Sediment: glomerulär oder nicht?</li><li>Kreatinin, eGFR, ACR, Blutdruck, Ultraschall</li><li>Urologie oder Nephrologie – mit Begründung</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Nitrit negativ, also kein Infekt?“ → Nein. Enterokokken bilden kein Nitrit.</li><li>„Protein-Stix negativ, also kein Myelom?“ → Nein. Leichtketten im Serum und Immunfixation bestimmen.</li><li>„Hämaturie unter Marcumar – erklärt?“ → Nein, trotzdem abklären.</li><li>„Glucose im Urin unter Dapagliflozin?“ → Erwartete Medikamentenwirkung.</li></ul>
<p class="kt"><b>Merke:</b> Der Satz, den Prüfer hören wollen: „Eine schmerzlose Hämaturie kläre ich mit Zystoskopie und Bildgebung ab, bis ein Tumor ausgeschlossen ist.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACR</dt><dd>Albumin-Kreatinin-Quotient (albumin-to-creatinine ratio)</dd><dt>ADH</dt><dd>antidiuretisches Hormon</dd><dt>CT</dt><dd>Computertomographie</dd><dt>eGFR / GFR</dt><dd>(geschätzte) glomeruläre Filtrationsrate</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>IgA / IgG</dt><dd>Immunglobulin A / G</dd><dt>KBE</dt><dd>koloniebildende Einheiten</dd><dt>LDH</dt><dd>Laktatdehydrogenase</dd><dt>RPGN</dt><dd>rapid-progressive Glomerulonephritis</dd><dt>SGLT2</dt><dd>Natrium-Glucose-Cotransporter 2</dd><dt>TUR-B</dt><dd>transurethrale Resektion der Blase</dd></dl>` }
  ],

  summary: [
    { h: 'Nierengrundlagen', points: [
      'Je Niere ca. 1 Mio. Nephrone: Glomerulus (Filtration, ca. 180 l Primärharn/d) → proximaler Tubulus (Rückresorption von ca. 2/3 von Na⁺/Wasser, Glucose, Aminosäuren, Bicarbonat) → Henle-Schleife (Gegenstromprinzip, Konzentrierung) → distaler Tubulus → Sammelrohr (ADH-abhängige Wasserresorption, Aldosteron: Na⁺-Resorption, K⁺-/H⁺-Sekretion)',
      'Endokrine Funktionen: Renin (juxtaglomerulärer Apparat), Erythropoetin, Calcitriol (1α-Hydroxylierung); Gluconeogenese',
      'GFR normal ca. 90–120 ml/min/1,73 m², Abnahme ab ca. 40 Jahren um ca. 1 ml/min pro Jahr',
      'Kreatinin steigt erst bei GFR-Verlust um ca. 50 % („kreatininblinder Bereich“); abhängig von Muskelmasse → eGFR nach CKD-EPI, bei Grenzfällen zusätzlich Cystatin C'
    ] },
    { h: 'Urinmenge & Begriffe', points: [
      'Polyurie > 3 l/d, Oligurie < 500 ml/d, Anurie < 100 ml/d',
      'Pollakisurie = häufige Miktion kleiner Mengen; Dysurie = erschwerte/schmerzhafte Miktion; Algurie = Schmerz; Nykturie = nächtliche Miktion',
      'Spezifisches Gewicht: Hypersthenurie > 1,030 (Exsikkose, Herzinsuffizienz, Kontrastmittel, Glukosurie), Hyposthenurie < 1,010 (Diabetes insipidus, Polydipsie, tubuläre Schädigung), Isosthenurie ca. 1,010 (fortgeschrittene Niereninsuffizienz)'
    ] },
    { h: 'Urinfarbe & Teststreifen', points: [
      'Rot: Erythrozyten (schon ca. 1 ml Blut pro Liter färbt sichtbar – Blutverlust wird meist überschätzt), Hämoglobin, Myoglobin, rote Bete, Medikamente (Rifampicin, Phenytoin, Metronidazol); braun-schwarz: Methämoglobin, Melanin, Alkaptonurie, L-Dopa; dunkelbraun/bierbraun: Bilirubin; trüb: Leukozyten, Bakterien, Phosphate',
      'Leukozyten (Esterase) und Nitrit (gramnegative Bakterien reduzieren Nitrat): Hinweis auf HWI; Nitrit negativ bei Enterokokken, Staphylokokken, kurzer Blasenverweildauer',
      'Blut positiv, aber keine Erythrozyten im Sediment → Hämoglobinurie (Hämolyse) oder Myoglobinurie (Rhabdomyolyse)',
      'Protein-Stix erfasst v. a. Albumin, nicht Leichtketten (Bence-Jones) → Quantifizierung mit Albumin-/Protein-Kreatinin-Quotient; Spuren auch bei konzentriertem Urin oder vaginalem Fluor möglich, Art der Proteinurie nicht bestimmbar',
      'Glukosurie: Blutzucker über Nierenschwelle (ca. 160–180 mg/dl), Schwangerschaft, tubuläre Störung (Fanconi), SGLT2-Hemmer; Ketone: Ketoazidose, Fasten',
      'Fehlende Glukosurie trotz hohem Blutzucker: bei fortgeschrittener diabetischer Nephropathie wird weniger Glucose filtriert – täuscht gute Einstellung vor'
    ] },
    { h: 'Sediment & Proteinurie', points: [
      'Dysmorphe Erythrozyten/Akanthozyten und Erythrozytenzylinder → glomeruläre Blutung (Glomerulonephritis); eumorphe Erythrozyten → Blutung aus den ableitenden Harnwegen (Stein, Tumor, Infekt)',
      'Leukozytenzylinder → Pyelonephritis oder interstitielle Nephritis; Fettkörperchen/„Malteserkreuze“ → nephrotisches Syndrom; granulierte („schmutzig-braune“) Zylinder → akute Tubulusnekrose; hyaline Zylinder → unspezifisch',
      'Sterile Leukozyturie: Urogenital-TBC, Chlamydien/Gonokokken, interstitielle Nephritis, anbehandelter HWI, Analgetikanephropathie',
      'Albuminurie-Kategorien (Albumin-Kreatinin-Quotient): A1 < 30, A2 30–300, A3 > 300 mg/g',
      'Proteinurie = > 150 mg/d in zwei Proben (klinisch: schaumiger Urin); > 3,5 g/d = nephrotisch',
      'Einteilung: prärenal/Überlauf (Leichtketten bei Myelom, Hämoglobin, Myoglobin) – glomerulär selektiv (nur Albumin: Minimal Change, frühe diabetische/hypertensive Nephropathie) oder unselektiv (Albumin + IgG: fortgeschrittene Glomerulopathie) – tubulär (α1-Mikroglobulin: interstitielle Nephritis, Pyelonephritis, toxisch) – postrenal (Blutbeimengung bei Zystitis, Stein, Tumor)',
      'Sediment zusätzlich: Erythrozytenzylinder auch bei Niereninfarkt; Tubulusepithelien bei interstitieller Entzündung oder Transplantatabstoßung'
    ] },
    { h: 'Urinkultur', points: [
      'Gewinnung: Mittelstrahlurin, Einmalkatheter oder suprapubische Punktion; in 2–4 Stunden verarbeiten, sonst bei 2–8 °C kühlen',
      'Klassische Kass-Zahl ≥ 10⁵ KBE/ml; bei typischen Symptomen können schon 10³–10⁴ KBE/ml einer einzigen typischen Keimart relevant sein; im Punktionsurin ist jeder Keimnachweis relevant',
      'Mehrere Keimarten in hoher Zahl → Kontamination wahrscheinlich',
      'Erreger meist aus der Darmflora (E. coli ca. 70–80 %, Proteus, Klebsiellen, Enterokokken)'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Hämaturie bei älteren Patienten ohne Infekt → Urothelkarzinom ausschließen (Zystoskopie, Bildgebung); jede schmerzlose Makrohämaturie gilt als tumorverdächtig, bis das Gegenteil bewiesen ist',
      'Zeitpunkt in der Miktion: initiale Hämaturie → Harnröhre (Urethra); totale Hämaturie → Blase oder oberer Harntrakt (Niere, Harnleiter); Dreigläserprobe heute kaum noch üblich',
      'Therapie-Grundzüge: Harnblasenkarzinom nicht muskelinvasiv → transurethrale Resektion der Blase (TUR-B) + Instillation in die Blase (Mitomycin früh postoperativ, bei hohem Risiko Bacillus Calmette-Guérin (BCG)); muskelinvasiv → radikale Zystektomie mit Lymphadenektomie nach neoadjuvanter cisplatinhaltiger Chemotherapie. Nierenzellkarzinom → möglichst nierenerhaltende Teilresektion; metastasiert → Immuncheckpoint-Hemmer-Kombinationen (konventionelle Chemotherapie wirkungslos)',
      'Makrohämaturie mit Infekt der oberen Atemwege: IgA-Nephropathie (synpharyngitisch) vs. postinfektiöse GN (1–3 Wochen später)',
      'Normales Kreatinin schließt eine eingeschränkte Nierenfunktion bei Älteren mit wenig Muskelmasse nicht aus'
    ] }
  ],

  updates: [
    { text: 'Signifikante Bakteriurie: bei symptomatischen Patientinnen können schon 10³–10⁴ KBE/ml relevant sein, wenn nur eine typische Keimart wächst; die Kass-Zahl 10⁵ gilt v. a. für asymptomatische Bakteriurie.', ref: 'S3-Leitlinie HWI (AWMF 043-044, 2024)' },
    { text: 'Nierenfunktion wird nach KDIGO mit eGFR (CKD-EPI) und Albuminurie (A1–A3) beschrieben; die Cockcroft-Gault-Formel spielt nur noch für einzelne Medikamentendosierungen eine Rolle.', ref: 'KDIGO 2024' },
    { text: 'Lehrbuch KP nennt beim Harnblasenkarzinom eine „adjuvante Chemotherapie mit Mitomycin“: Mitomycin wird als Instillation in die Blase gegeben (nicht systemisch); beim muskelinvasiven Tumor wird eine cisplatinhaltige Chemotherapie vor der Zystektomie (neoadjuvant) empfohlen.', ref: 'S3-Leitlinie Harnblasenkarzinom (AWMF 032-038OL, 2025)' },
    { text: 'Lehrbuch KP nennt beim nicht resektablen Nierenzellkarzinom Sorafenib, Sunitinib und Bevacizumab: Erstlinie sind heute Kombinationen mit Immuncheckpoint-Hemmern (z. B. Pembrolizumab + Axitinib, Nivolumab + Ipilimumab); Tyrosinkinasehemmer allein nur noch in Einzelfällen.', ref: 'S3-Leitlinie Nierenzellkarzinom (AWMF 043-017OL, 2024)' }
  ],

  bilder: [
    {titel: "Das Nephron: Weg vom Blut zum Urin", abschnitt: "2. Grundlagen", text: "Folgen Sie dem Rohr von links nach rechts. Im Glomerulus (1) wird Blut gefiltert. Der proximale Tubulus (2) holt das meiste zurück. Die Henle-Schleife (3) reicht ins Nierenmark und macht konzentrierten Urin möglich. Am Ende (4) stellen Aldosteron und ADH Salz und Wasser fein ein. Für die Klinik: Eiweiß oder verformte Erythrozyten im Urin weisen auf Stelle 1, Glucose trotz normalem Blutzucker auf Stelle 2.", svg: "<svg viewBox=\"0 0 500 356\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"mut dash thin\" d=\"M8 168 H472\"/><text x=\"12\" y=\"162\" text-anchor=\"start\" class=\"sm tmut\">Rinde (außen)</text><text x=\"12\" y=\"184\" text-anchor=\"start\" class=\"sm tmut\">Mark (innen)</text><path class=\"bad\" d=\"M20 96 L62 96\" stroke-width=\"4\"/><path class=\"bad\" d=\"M55.9 92.6 L62 96 L55.9 99.4\" stroke-width=\"4\"/><text x=\"12\" y=\"84\" text-anchor=\"start\" class=\"sm b tbad\">Blut</text><circle class=\"fbad\" cx=\"94\" cy=\"96\" r=\"30\"/><circle class=\"ln\" cx=\"94\" cy=\"96\" r=\"30\"/><path class=\"bad\" d=\"M66 96 q8 -20 16 0 q8 20 16 0 q8 -20 16 0\"/><path class=\"ac\" d=\"M124 96 H146 q8 -16 16 0 t16 0 t16 0 V262\" stroke-width=\"8\"/><path class=\"warn\" d=\"M194 262 q0 26 20 26 q20 0 20 -26 V120\" stroke-width=\"8\"/><path class=\"ok\" d=\"M234 120 V104 q0 -8 8 -8 q8 -16 16 0 t16 0 t16 0 H346\" stroke-width=\"8\"/><path class=\"ok\" d=\"M352 60 V316\" stroke-width=\"12\"/><path class=\"ln\" d=\"M352 324 L352 346\" stroke-width=\"3\"/><path class=\"ln\" d=\"M355.4 339.9 L352 346 L348.6 339.9\" stroke-width=\"3\"/><text x=\"94\" y=\"38\" text-anchor=\"middle\" class=\"b\">1 Glomerulus</text><text x=\"94\" y=\"54\" text-anchor=\"middle\" class=\"sm\">filtert ca. 180 l am Tag</text><text x=\"208\" y=\"18\" text-anchor=\"start\" class=\"b tac\">2 Proximaler Tubulus</text><text x=\"208\" y=\"34\" text-anchor=\"start\" class=\"sm\">holt 2/3 von Salz</text><text x=\"208\" y=\"48\" text-anchor=\"start\" class=\"sm\">und Wasser zurück,</text><text x=\"208\" y=\"62\" text-anchor=\"start\" class=\"sm\">dazu Glucose</text><text x=\"182\" y=\"228\" text-anchor=\"end\" class=\"b twarn\">3 Henle-Schleife</text><text x=\"182\" y=\"244\" text-anchor=\"end\" class=\"sm\">baut Salzgefälle auf,</text><text x=\"182\" y=\"258\" text-anchor=\"end\" class=\"sm\">damit der Urin</text><text x=\"182\" y=\"272\" text-anchor=\"end\" class=\"sm\">konzentriert wird</text><text x=\"368\" y=\"104\" text-anchor=\"start\" class=\"b tok\">4 Distaler Tubulus,</text><text x=\"368\" y=\"120\" text-anchor=\"start\" class=\"b tok\">Sammelrohr</text><text x=\"368\" y=\"140\" text-anchor=\"start\" class=\"sm b\">Aldosteron:</text><text x=\"368\" y=\"154\" text-anchor=\"start\" class=\"sm\">Natrium, Kalium</text><text x=\"368\" y=\"200\" text-anchor=\"start\" class=\"sm\">ADH: Wasser</text><text x=\"368\" y=\"214\" text-anchor=\"start\" class=\"sm\">zurückholen</text><text x=\"368\" y=\"342\" text-anchor=\"start\" class=\"sm b\">Urin, ca. 1,5 l am Tag</text></svg>"}
  ],
  notes: {
    'Nephrone': 'Das Nephron ist die kleinste Arbeitseinheit der Niere: ein Nierenkörperchen (Glomerulus, filtert) plus das anschließende Röhrchensystem (Tubulus), das aus dem Filtrat den Urin macht.',
    'Primärharn': 'Das Filtrat, das die Glomeruli aus dem Blut abpressen – etwa 180 l pro Tag. Über 99 % davon holen die Tubuli zurück, sodass am Ende nur ca. 1,5 l Urin übrig bleiben.',
    'Gegenstromprinzip': 'In der Henle-Schleife fließt der Harn hin und zurück, dabei wird im Nierenmark eine hohe Salzkonzentration aufgebaut. Dieses Gefälle braucht das Sammelrohr, um Wasser zurückzuholen und den Urin zu konzentrieren.',
    'ADH-abhängige Wasserresorption': 'ADH (antidiuretisches Hormon, Vasopressin) baut Wasserkanäle in das Sammelrohr ein. Viel ADH = konzentrierter, wenig Urin; fehlt ADH (Diabetes insipidus), entstehen große Mengen verdünnter Urin.',
    'juxtaglomerulärer Apparat': 'Zellgruppe am Gefäßpol des Glomerulus, die Blutdruck und Salzgehalt im Tubulus misst. Ist beides niedrig, schüttet sie Renin aus und startet so das RAAS (Blutdruck hoch).',
    '1α-Hydroxylierung': 'Letzter Schritt der Vitamin-D-Aktivierung in der Niere: aus 25-OH-Vitamin D wird das wirksame Calcitriol. Bei Niereninsuffizienz fehlt er – daher Calciummangel und Knochenprobleme.',
    'kreatininblinder Bereich': 'Das Kreatinin steigt im Blut erst deutlich an, wenn schon etwa die Hälfte der Filterleistung verloren ist. Ein normales Kreatinin schließt eine beginnende Niereninsuffizienz deshalb nicht aus.',
    'Cystatin C': 'Ein kleines Eiweiß, das alle Körperzellen gleichmäßig bilden und die Niere frei filtert. Anders als Kreatinin hängt es kaum von der Muskelmasse ab – nützlich bei sehr muskulösen oder kachektischen Patienten.',
    'Pollakisurie': 'Häufiger Harndrang mit jeweils nur kleinen Urinmengen – typisch für eine gereizte Blase, z. B. bei Zystitis.',
    'Algurie': 'Schmerzen beim Wasserlassen (oft brennend). Wird im Alltag meist mit Dysurie zusammen genannt.',
    'Hypersthenurie': 'Urin mit hohem spezifischem Gewicht, also stark konzentriert (z. B. bei Flüssigkeitsmangel) oder durch gelöste Stoffe wie Zucker oder Kontrastmittel beschwert.',
    'Isosthenurie': 'Urin hat immer etwa das spezifische Gewicht des Plasmafiltrats (ca. 1,010), egal wie viel getrunken wird: Die kranke Niere kann weder konzentrieren noch verdünnen.',
    'Alkaptonurie': 'Seltene angeborene Stoffwechselstörung (Abbau von Tyrosin gestört). Der Urin dunkelt an der Luft schwarz nach; später Knorpelverfärbung und Arthrose.',
    'Nitrit': 'Viele gramnegative Darmbakterien (v. a. E. coli) wandeln Nitrat aus der Nahrung im Urin in Nitrit um. Dafür brauchen sie Zeit in der Blase (ca. 4 h) – darum ist der Test oft falsch negativ.',
    'Leichtketten (Bence-Jones)': 'Freie Teile von Antikörpern, die bei Plasmazellerkrankungen (Multiples Myelom) im Übermaß gebildet werden. Der normale Teststreifen sieht sie nicht, man braucht Immunfixation oder freie Leichtketten im Serum.',
    'Nierenschwelle': 'Blutzuckerwert, ab dem die Tubuli nicht mehr den ganzen gefilterten Zucker zurückholen können – dann erscheint Glucose im Urin.',
    'Fanconi': 'Fanconi-Syndrom: Der proximale Tubulus ist allgemein geschädigt und holt Glucose, Aminosäuren, Phosphat und Bicarbonat nicht mehr zurück – Glukosurie trotz normalem Blutzucker.',
    'Akanthozyten': 'Rote Blutkörperchen mit typischen bläschenartigen Ausstülpungen („Mickymaus-Ohren“). Sie entstehen beim Durchtritt durch einen kranken Glomerulus und beweisen so eine glomeruläre Blutung.',
    'Erythrozytenzylinder': 'Ausgüsse der Tubuli aus Eiweiß mit eingebackenen roten Blutkörperchen. Da sie in der Niere entstehen, zeigen sie, dass das Blut aus dem Glomerulus kommt (Glomerulonephritis).',
    '„Malteserkreuze“': 'Fetttröpfchen (Cholesterinester) im Urin, die im polarisierten Licht wie ein helles Kreuz aussehen – Zeichen der Lipidurie beim nephrotischen Syndrom.',
    'Sterile Leukozyturie': 'Viele weiße Blutkörperchen im Urin, aber die normale Kultur bleibt ohne Wachstum. Dann an Erreger denken, die dort nicht wachsen (Tuberkulose, Chlamydien), oder an nicht-infektiöse Entzündungen.',
    'Albumin-Kreatinin-Quotient': 'Albumin im Spontanurin geteilt durch Kreatinin im selben Urin. So spielt die Verdünnung des Urins keine Rolle, und man spart das 24-h-Sammeln.',
    'α1-Mikroglobulin': 'Kleines Eiweiß, das der Glomerulus durchlässt und der gesunde Tubulus wieder aufnimmt. Taucht es im Urin auf, funktioniert der Tubulus nicht – Zeichen der tubulären Proteinurie.',
    'Kass-Zahl': 'Grenzwert für eine signifikante Bakteriurie: ab 100 000 Keimen pro ml Mittelstrahlurin gilt ein Harnwegsinfekt als wahrscheinlich. Bei typischen Beschwerden reichen schon niedrigere Keimzahlen.',
    'Dreigläserprobe': 'Der Patient lässt den Urin nacheinander in drei Gefäße (Anfang, Mitte, Ende). Ist nur das erste blutig, liegt die Quelle in der Harnröhre; sind alle blutig, höher oben.',
    'Urothelkarzinom': 'Krebs der Schleimhaut der ableitenden Harnwege (meist Harnblase). Hauptrisiko ist Rauchen; Leitsymptom ist eine schmerzlose Blutung im Urin.',
    'synpharyngitisch': 'Gleichzeitig mit der Rachenentzündung. Typisch für die IgA-Nephropathie – im Gegensatz zur Poststreptokokken-GN, die erst 1–3 Wochen später kommt.',
    'GFR': 'Glomeruläre Filtrationsrate: wie viel Plasma beide Nieren pro Minute filtern. Sie ist das Hauptmaß der Nierenfunktion; normal ca. 90–120 ml/min/1,73 m².',
    'eGFR': 'Geschätzte (estimated) GFR: aus Kreatinin (± Cystatin C), Alter und Geschlecht mit einer Formel berechnet – ohne Urinsammeln.',
    'CKD-EPI': 'CKD Epidemiology Collaboration: Name der heute empfohlenen Formel, mit der das Labor aus dem Kreatinin die eGFR berechnet. Sie ist im Normalbereich genauer als die ältere MDRD-Formel.',
    'HWI': 'Harnwegsinfekt: bakterielle Entzündung der Harnwege, von der Blase (Zystitis) bis zum Nierenbecken (Pyelonephritis).',
    'SGLT2': 'Natrium-Glucose-Cotransporter 2 im proximalen Tubulus, der den Großteil der gefilterten Glucose zurückholt. SGLT2-Hemmer blockieren ihn – deshalb ist eine Glukosurie unter diesen Mitteln normal und gewollt.',
    'IgG': 'Immunglobulin G, der häufigste Antikörper im Blut. Es ist größer als Albumin; erscheint es im Urin, ist die Filterbarriere grob geschädigt (unselektive Proteinurie).',
    'KBE': 'Koloniebildende Einheiten: Zahl der lebenden Keime, die auf der Kulturplatte je eine Kolonie bilden – so wird die Keimzahl im Urin angegeben.',
    'TUR-B': 'Transurethrale Resektion der Blase: Der Tumor wird über die Harnröhre mit einer Schlinge abgetragen. Das ist zugleich Diagnose (Tiefe des Tumors) und Therapie beim oberflächlichen Blasenkrebs.',
    'BCG': 'Bacillus Calmette-Guérin: abgeschwächter Tuberkulose-Impfstamm. In die Blase gegeben reizt er die Immunabwehr, die dann Tumorzellen bekämpft – senkt Rückfälle beim Hochrisiko-Blasenkarzinom.',
    'IgA-Nephropathie': 'Häufigste primäre Glomerulonephritis: Ablagerungen von Immunglobulin A im Glomerulus. Typisch ist sichtbares Blut im Urin gleichzeitig mit einem Atemwegsinfekt.',
    'GN': 'Glomerulonephritis: Entzündung der Nierenkörperchen (Glomeruli), meist immunologisch. Leitbefund ist Blut im Urin aus dem Glomerulus (Akanthozyten, Erythrozytenzylinder).',
    'ACE-Hemmer': 'Blutdruckmittel (z. B. Ramipril), die das Angiotensin-Converting-Enzym (ACE) hemmen. Sie senken auch den Druck im Nierenfilter, dadurch geht weniger Eiweiß verloren.',
    'ACR': 'Albumin-Kreatinin-Quotient (englisch albumin-to-creatinine ratio): Albumin geteilt durch Kreatinin in derselben Urinprobe. So stört es nicht, ob der Urin dünn oder konzentriert ist.',
    'CT': 'Computertomographie: Schichtbilder mit Röntgenstrahlen. Steine sieht man ohne Kontrastmittel, Tumoren besser mit.',
    'CT-Urographie': 'CT mit Kontrastmittel, bei dem man wartet, bis das Mittel in Nierenbecken, Harnleiter und Blase ausgeschieden wird. So sieht man Tumoren im oberen Harntrakt als Aussparung.',
    'EKG': 'Elektrokardiogramm: zeichnet die Herzströme auf. Bei hohem Kalium zeigt es spitze T-Wellen und breite QRS-Komplexe.',
    'LDH': 'Laktatdehydrogenase: Enzym in fast allen Zellen. Zerfallen Zellen, zum Beispiel Erythrozyten bei der Hämolyse, steigt es im Blut.',
    'RPGN': 'Rapid-progressive Glomerulonephritis: schwere Entzündung der Nierenfilter, die in Tagen bis Wochen zum Nierenversagen führt. Früh behandelt kann man Nierenfunktion retten.',
    'Haptoglobin': 'Bluteiweiß, das freies Hämoglobin einfängt. Bei einer Hämolyse wird es verbraucht und ist deshalb niedrig.',
    'Creatinkinase': 'Enzym aus Muskelzellen (CK). Bei der Rhabdomyolyse steigt es auf ein Vielfaches des Normalwerts.',
    'Rhabdomyolyse': 'Zerfall von Muskelzellen, z. B. nach langem Liegen, Krampfanfall oder Drogen. Myoglobin schädigt die Niere, freigesetztes Kalium das Herz.',
    'Phasenkontrast': 'Besondere Mikroskoptechnik, die durchsichtige Zellen ohne Färbung deutlich zeigt. So erkennt man verformte Erythrozyten.',
    'Blasentamponade': 'Blutgerinnsel füllen und verstopfen die Harnblase. Der Patient kann nicht mehr urinieren und hat starke Schmerzen – ein urologischer Notfall.',
    'Präeklampsie': 'Schwangerschaftskrankheit nach der 20. Woche: hoher Blutdruck mit Proteinurie oder anderer Organstörung. Gefahr von Krampfanfall, HELLP-Syndrom und Tod.',
    'Mittelstrahlurin': 'Der mittlere Teil des Harnstrahls. Der erste Teil spült Keime aus der Harnröhre und wird nicht aufgefangen.',
    'Restharn': 'Urin, der nach dem Wasserlassen in der Blase bleibt; Messung mit Ultraschall. Viel Restharn spricht für ein Hindernis oder eine schwache Blase.',
    'β-Hydroxybutyrat': 'Wichtigster Ketonkörper bei der Ketoazidose. Der Urinstix misst nur Acetoacetat; bei Verdacht deshalb Ketone im Blut messen.',
    'eumorph': 'Normal geformt. Eumorphe Erythrozyten im Urin stammen meist nicht aus dem Nierenfilter, sondern aus Nierenbecken, Harnleiter, Blase oder Harnröhre.',
    'nephritisches Syndrom': 'Entzündeter Nierenfilter mit Blut im Urin, hohem Blutdruck, Ödemen und mäßiger Proteinurie. Beim nephrotischen Syndrom steht dagegen der große Eiweißverlust im Vordergrund.',
    'Minimal Change': 'Minimal-Change-Glomerulopathie: Im Lichtmikroskop sieht der Filter fast normal aus, er verliert aber viel Albumin. Häufigste Ursache des nephrotischen Syndroms bei Kindern.',
    'Immunfixation': 'Labortest, der ein einzelnes, von einem Zellklon gebildetes Antikörper-Eiweiß nachweist, z. B. beim Multiplen Myelom.'
  },
  flashcards: [
    { q: 'Ab welchen Urinmengen pro Tag spricht man von Oligurie und von Anurie?', a: 'Oligurie < 500 ml/d, Anurie < 100 ml/d.' },
    { q: 'Der Urinstix zeigt Blut, im Sediment sind keine Erythrozyten. Was sind die Ursachen?', a: 'Hämoglobinurie (Hämolyse) oder Myoglobinurie (Rhabdomyolyse).' },
    { q: 'Bei welchen Erregern eines Harnwegsinfekts bleibt das Nitrit im Stix negativ?', a: 'Enterokokken, Staphylokokken (auch Pseudomonas oft negativ).' },
    { q: 'Was zeigen Akanthozyten und Erythrozytenzylinder im Urinsediment?', a: 'Glomeruläre Hämaturie (Glomerulonephritis).' },
    { q: 'Was zeigen Leukozytenzylinder im Urinsediment?', a: 'Pyelonephritis oder interstitielle Nephritis.' },
    { q: 'Was sind Ursachen einer sterilen Leukozyturie (Leukozyten im Urin, aber kein Keim in der Kultur)?', a: 'Urogenitaltuberkulose, Chlamydien, interstitielle Nephritis, anbehandelter HWI.' },
    { q: 'Ab welchem Blutzucker erscheint Glucose im Urin (Nierenschwelle)?', a: 'Ca. 160–180 mg/dl Blutzucker.' },
    { q: 'Welcher Albumin-Kreatinin-Quotient im Urin entspricht der Albuminurie-Kategorie A3?', a: 'Albumin-Kreatinin-Quotient > 300 mg/g.' },
    { q: 'Was bedeutet „kreatininblinder Bereich“?', a: 'Kreatinin steigt erst nach Verlust von ca. 50 % der GFR.' },
    { q: 'Welche Eiweiße erfasst der Protein-Stix im Urin nicht?', a: 'Leichtketten (Bence-Jones-Proteine).' },
    { q: 'Ab welcher Menge spricht man von Proteinurie?', a: 'Über 150 mg Eiweiß pro Tag (in zwei Proben bestätigt).' },
    { q: 'Welches Protein zeigt eine tubuläre Proteinurie an?', a: 'α1-Mikroglobulin.' },
    { q: 'Hämaturie nur zu Beginn der Miktion – wo liegt die Blutungsquelle?', a: 'In der Harnröhre (z. B. Urethritis).' },
    { q: 'Warum kann ein Diabetiker mit hohem Blutzucker keine Glukosurie haben?', a: 'Fortgeschrittene diabetische Nephropathie: weniger Glucose wird filtriert.' },
    { q: 'Was sind die drei Basiswerte jeder Nierendiagnostik?', a: 'Kreatinin mit eGFR, Albumin-Kreatinin-Quotient (ACR) und Urinstatus.' },
    { q: 'Warum muss Urin für die Kultur schnell verarbeitet oder gekühlt werden?', a: 'Bei Zimmertemperatur vermehren sich Keime, die Keimzahl wird falsch hoch. Verarbeitung in 2–4 Stunden, sonst 2–8 °C.' },
    { q: 'Warum schließt ein negativer Protein-Stix ein Myelom nicht aus?', a: 'Er erkennt vor allem Albumin. Freie Leichtketten brauchen einen eigenen Test (Serum-Leichtketten, Immunfixation).' },
    { q: 'Muss man eine Hämaturie unter Marcumar oder Apixaban abklären?', a: 'Ja. Der Blutverdünner macht eine Blutungsquelle nur sichtbar; Tumor ausschließen.' },
    { q: 'Wie sammelt man einen 24-Stunden-Urin?', a: 'Ersten Morgenurin verwerfen, Uhrzeit notieren, danach alles sammeln bis einschließlich zum Urin am nächsten Morgen zur selben Zeit.' },
    { q: 'Ein Patient mit Hämaturie und Gerinnseln kann plötzlich keinen Urin mehr lassen. Woran denken Sie, und was tun Sie zuerst?', a: 'Blasentamponade: sofort Urologie, Spülkatheter und Gerinnsel ausspülen.' },
    { q: 'Im Urin sind Akanthozyten, das Kreatinin hat sich in zwei Wochen verdoppelt. Was droht, und was tun Sie?', a: 'Rapid-progressive Glomerulonephritis (RPGN): noch am selben Tag Nephrologie, Biopsie und Immunsuppression.' }
  ],

  pruefung: [
    { q: 'Im Urinstix eines 65-jährigen Rauchers findet sich Blut, sonst ist er unauffällig. Wie gehen Sie vor?', a: 'Zuerst bestätige ich die Hämaturie mit einem Urinsediment, weil der Stix auch auf Hämoglobin und Myoglobin reagiert. Im Phasenkontrastmikroskop beurteile ich, ob die Erythrozyten dysmorph sind, also glomerulär, oder eumorph, also aus den ableitenden Harnwegen. Bei eumorphen Erythrozyten und Rauchen muss ich ein Urothelkarzinom ausschließen, mit Sonographie, Urinzytologie, Zystoskopie und CT-Urographie. Außerdem schließe ich Infekt und Steine aus. Bei Akanthozyten, Proteinurie oder Kreatininanstieg denke ich an eine Glomerulonephritis und überweise zum Nephrologen.' },
    { q: 'Wie quantifizieren Sie eine Proteinurie und was bedeutet sie?', a: 'Im Alltag nutze ich den Albumin-Kreatinin-Quotienten im Spontanurin, alternativ den Protein-Kreatinin-Quotienten oder den 24-h-Sammelurin. Nach KDIGO teile ich die Albuminurie in A1 unter 30, A2 von 30 bis 300 und A3 über 300 mg/g ein. Eine Albuminurie ist ein Marker für Nierenschaden und kardiovaskuläres Risiko, typisch bei diabetischer und hypertensiver Nephropathie. Über 3,5 g Protein am Tag spricht man von einer großen, nephrotischen Proteinurie. Zur Unterscheidung glomerulär, tubulär oder Überlauf hilft eine Urin-Elektrophorese.' },
    { q: 'Wie interpretieren Sie eine Urinkultur mit 10⁴ KBE/ml E. coli bei einer Patientin mit Dysurie?', a: 'Bei typischen Beschwerden werte ich bereits 10³ bis 10⁴ koloniebildende Einheiten pro Milliliter eines typischen Erregers wie E. coli als signifikant. Die klassische Kass-Zahl von 10⁵ stammt aus Untersuchungen an asymptomatischen Patientinnen und ist bei Symptomen zu streng. Wichtig sind die richtige Gewinnung als Mittelstrahlurin und die rasche Verarbeitung. Wachsen mehrere Keimarten, spricht das eher für eine Kontamination. Ich behandle also gemäß Antibiogramm.' },
    { q: 'Ein Patient bemerkt schaumigen Urin. Woran denken Sie und wie teilen Sie eine Proteinurie ein?', a: 'Schaumiger Urin spricht für eine Proteinurie, definiert als mehr als 150 mg Eiweiß pro Tag in wiederholten Proben. Ich unterscheide eine Überlaufproteinurie, etwa durch Leichtketten beim Myelom, von einer renalen und einer postrenalen Form. Renal kann sie glomerulär sein – selektiv mit nur Albumin bei Minimal-Change-Glomerulopathie oder früher diabetischer Nephropathie, unselektiv mit Albumin und IgG bei fortgeschrittenem Glomerulusschaden – oder tubulär mit α1-Mikroglobulin bei interstitieller Nephritis. Postrenal entsteht sie durch Blutbeimengung, etwa bei Zystitis, Stein oder Tumor. Ich quantifiziere mit dem Albumin- bzw. Protein-Kreatinin-Quotienten und ergänze Sediment und Nierenfunktion.' },
    { q: 'Erklären Sie einer Patientin, wie sie einen Mittelstrahlurin abgibt, und begründen Sie die Schritte.', a: 'Ich sage: „Bitte waschen Sie sich zuerst die Hände. Spreizen Sie dann die Schamlippen und reinigen Sie die Harnröhrenöffnung mit Wasser.“ „Den ersten Strahl lassen Sie in die Toilette laufen, danach halten Sie den Becher in den Strahl, den Rest geben Sie wieder in die Toilette.“ Der erste Strahl spült Keime aus der Harnröhre weg, die sonst einen Infekt vortäuschen. Den Becher schließt sie, ohne den Innenrand zu berühren. Die Probe wird mit Name, Uhrzeit und Gewinnungsart beschriftet und in 2 bis 4 Stunden verarbeitet, sonst gekühlt. Ein Antibiotikum gebe ich erst nach der Abnahme.' },
    { q: 'Ein 80-Jähriger lag nach einem Sturz 14 Stunden auf dem Boden. Der Urin ist braun, der Stix zeigt Blut dreifach positiv, im Sediment sind keine Erythrozyten. Was tun Sie?', a: 'Meine Verdachtsdiagnose ist eine Rhabdomyolyse mit Myoglobinurie, denn der Stix reagiert auch auf Myoglobin. Gefährlich sind die Hyperkaliämie mit Herzrhythmusstörungen und das akute Nierenversagen. Deshalb schreibe ich sofort ein EKG und bestimme Kalium, Blutgase, Creatinkinase, Kreatinin und Calcium. Ich beginne früh mit einer balancierten Infusion und steuere sie nach Urinmenge und Herzfunktion. Eine Hämolyse grenze ich mit LDH, Haptoglobin und Bilirubin ab. Ich informiere den Oberarzt, überwache am Monitor und suche die Ursache des Sturzes sowie Druckstellen und ein Kompartmentsyndrom.' }
  ],

  mcqs: [
    { q: 'Welcher Sedimentbefund spricht am stärksten für eine Glomerulonephritis?', options: ['Leukozytenzylinder', 'Erythrozytenzylinder', 'Hyaline Zylinder', 'Eumorphe Erythrozyten'], answer: 1, explain: 'A falsch: typisch für Pyelonephritis/interstitielle Nephritis. B richtig: Erythrozyten werden im Tubulus zu Zylindern geformt – glomeruläre Blutung. C falsch: unspezifisch, auch bei Gesunden. D falsch: sprechen für eine Blutung aus den ableitenden Harnwegen.' },
    { q: 'Ein 63-jähriger Raucher hatte vor einer Woche einmal roten Urin, ohne Schmerzen. Heute ist der Stix negativ. Was ist richtig?', options: ['Keine Abklärung, da der Stix jetzt negativ ist', 'Antibiotikum für 7 Tage und Kontrolle', 'Urologische Abklärung mit Zystoskopie und Bildgebung', 'Kontrolle in 12 Monaten', 'Nierenbiopsie'], answer: 2, explain: 'C richtig: Eine einzige schmerzlose Makrohämaturie genügt für die Tumorsuche. A falsch: Tumoren bluten mit Pausen; ein negativer Stix beweist nichts. B falsch: Ohne Zeichen eines Infekts verzögert ein Antibiotikum nur die Diagnose. D falsch: Ein Jahr Verzögerung kann die Heilung kosten. E falsch: Eine Biopsie braucht man bei glomerulären Zeichen wie Akanthozyten. Merkhilfe: Einmal rot, einmal spiegeln.' },
    { q: 'Eine 28-Jährige hat Brennen beim Wasserlassen. Stix: Leukozyten positiv, Nitrit negativ. Was folgt daraus?', options: ['Ein Harnwegsinfekt ist ausgeschlossen', 'Ein Harnwegsinfekt ist weiter wahrscheinlich, denn Nitrit ist oft falsch negativ', 'Es muss eine Tuberkulose sein', 'Es liegt eine Glomerulonephritis vor'], answer: 1, explain: 'B richtig: Typische Beschwerden und Leukozyten genügen als starker Hinweis. Nitrit fehlt bei Enterokokken oder wenn der Urin nur kurz in der Blase war. A falsch: Nitrit schließt nur zusammen mit fehlenden Leukozyten und wenig Verdacht einen Infekt aus. C falsch: An Tuberkulose denkt man bei anhaltender steriler Leukozyturie. D falsch: Dafür bräuchte man Akanthozyten oder Proteinurie. Merkhilfe: Nitrit positiv hilft, Nitrit negativ beruhigt nicht.' },
    { q: 'Eine 82-jährige Heimbewohnerin mit Dauerkatheter ist beschwerdefrei und fieberfrei. In der Urinkultur wachsen 10⁵ KBE/ml E. coli. Was tun Sie?', options: ['Ciprofloxacin für 7 Tage', 'Fosfomycin einmalig', 'Keine antibiotische Therapie', 'Stationäre Aufnahme zur i.-v.-Therapie'], answer: 2, explain: 'C richtig: Das ist eine asymptomatische Bakteriurie; sie ist bei Dauerkatheter fast immer vorhanden. A falsch: kein Nutzen, dafür Resistenzen und Nebenwirkungen wie Sehnenriss. B falsch: Auch ein kurzes Antibiotikum hat hier kein Ziel. D falsch: Ohne Fieber oder Beschwerden gibt es keinen Grund. Merkhilfe: Behandle den Patienten, nicht die Kultur.' },
    { q: 'Ein 24-Jähriger hat seit gestern Halsschmerzen und heute colafarbenen Urin. Im Sediment sind Akanthozyten. Wahrscheinlichste Diagnose?', options: ['Postinfektiöse Glomerulonephritis', 'IgA-Nephropathie', 'Blasenkarzinom', 'Harnstein', 'Zystitis'], answer: 1, explain: 'B richtig: Blut gleichzeitig mit dem Atemwegsinfekt und glomeruläre Zeichen passen zur IgA-Nephropathie. A falsch: Sie folgt erst 1–3 Wochen nach dem Infekt. C falsch: seltene Diagnose in diesem Alter, Zellen wären eumorph. D falsch: Es fehlen Kolik und eumorphe Erythrozyten. E falsch: Es fehlen Brennen und Leukozyten. Merkhilfe: IgA = „ist gleich anwesend“, postinfektiös = „danach“.' },
    { q: 'Ein Patient mit Herzinsuffizienz nimmt Dapagliflozin. Der Stix zeigt Glucose vierfach positiv, der Blutzucker beträgt 98 mg/dl. Was bedeutet das?', options: ['Neu aufgetretener Diabetes mellitus', 'Erwartete Wirkung des SGLT2-Hemmers', 'Laborfehler, Blutzucker sofort wiederholen', 'Fanconi-Syndrom, Nierenbiopsie nötig'], answer: 1, explain: 'B richtig: SGLT2-Hemmer blockieren die Rückholung der Glucose im Tubulus. A falsch: Der Blutzucker ist normal. C falsch: Beide Werte passen zusammen, wenn man das Medikament kennt. D falsch: Möglich wäre es nur ohne SGLT2-Hemmer und mit weiteren Verlusten wie Phosphat und Bicarbonat. Merkhilfe: Vor dem Deuten die Medikamentenliste lesen.' }
  ],
  fall: {
    titel: 'Einmal roter Urin – „bestimmt nur vom Blutverdünner“',
    grund: 'Herr M., 67 Jahre, kommt in die Notaufnahme, weil sein Urin seit gestern Abend rot ist. Schmerzen hat er nicht.',
    anamnese: 'Die Pflege misst in der Triage die Vitalwerte und lässt ihn einen Mittelstrahlurin abgeben. „Seit wann ist der Urin rot?“ – seit gestern, vor sechs Wochen sei es schon einmal für einen Tag so gewesen. „Nur am Anfang oder die ganze Zeit?“ – durchgehend. „Haben Sie Gerinnsel gesehen?“ – ein kleines. „Brennt es, haben Sie Fieber oder Flankenschmerzen?“ – nein. „Können Sie die Blase entleeren?“ – ja. „Rauchen Sie?“ – seit 45 Jahren eine Packung am Tag. „Was haben Sie beruflich gemacht?“ – Lackierer. Vorhofflimmern (Apixaban 2 × 5 mg), Bluthochdruck (Ramipril 5 mg), Typ-2-Diabetes (Metformin 2 × 500 mg). Keine Allergien. „Das kommt doch vom Blutverdünner, oder?“',
    befunde: 'Blutdruck 142/84 mmHg, Puls 78/min, Temperatur 36,7 °C, Atemfrequenz 14/min, SpO₂ 97 %. Guter Allgemeinzustand, keine Blässe. Nierenlager beidseits nicht klopfschmerzhaft, Blase nicht tastbar, Bauch weich. Keine Ödeme, keine Hautblutungen. Prostata rektal glatt, mäßig vergrößert, nicht druckschmerzhaft.',
    diagnostik: 'Urinstix: Blut dreifach positiv, Protein einfach positiv, Leukozyten und Nitrit negativ. Sediment: massenhaft eumorphe Erythrozyten, keine Zylinder. Hb 13,6 g/dl, Thrombozyten 240/nl, Kreatinin 1,0 mg/dl, eGFR 78 ml/min/1,73 m², Kalium 4,3 mmol/l, TSH normal. Sonographie: Nieren ohne Stau und ohne Raumforderung, in der gefüllten Blase eine 2 cm große, breitbasige Vorwölbung an der Seitenwand, Restharn 20 ml. Urinkultur später ohne Wachstum.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 67 Jahre, vorstellen, der sich mit seit gestern bestehender schmerzloser Makrohämaturie vorgestellt hat. Vor sechs Wochen trat bereits eine gleichartige Episode auf. Als Risikofaktoren bestehen 45 Packungsjahre und eine Tätigkeit als Lackierer. An Vorerkrankungen sind Vorhofflimmern unter Apixaban, arterielle Hypertonie und Typ-2-Diabetes bekannt. Der Patient ist kreislaufstabil und kann die Blase entleeren. Im Sediment finden sich eumorphe Erythrozyten ohne Zylinder, Hinweise auf einen Infekt fehlen. Sonographisch sieht man eine 2 cm große Raumforderung der Blasenwand, die Nieren sind nicht gestaut. Meine Verdachtsdiagnose ist ein Harnblasenkarzinom. Ich schlage ein urologisches Konsil mit Zystoskopie und Zytologie, eine CT-Urographie und anschließend eine transurethrale Resektion vor.',
      diagnose: 'Dringender Verdacht auf Harnblasenkarzinom bei schmerzloser Makrohämaturie; Apixaban macht die Blutung sichtbar, ist aber nicht die Ursache.',
      ddx: 'Blutung allein durch Apixaban (erklärt die Raumforderung nicht); Zystitis (kein Brennen, keine Leukozyten, Kultur negativ); Harnstein (keine Kolik, kein Stau); Glomerulonephritis (keine Akanthozyten, keine Zylinder, Kreatinin normal; das wenige Protein stammt aus dem Blut); Nierenzell- oder Nierenbeckenkarzinom (Ultraschall unauffällig, CT-Urographie prüft den oberen Harntrakt); Blutgerinnsel in der Blase (würde sich beim Umlagern bewegen).',
      vorgehen: 'Befund → Interpretation: durchgehend rot, schmerzlos, eumorphe Zellen: Die Quelle liegt in den Harnwegen. Zuerst klären Sie die Gefahr: stabiler Kreislauf, Hb normal, keine Blasentamponade. Sie rufen die Urologie an: „67-jähriger Raucher, schmerzlose Makrohämaturie, 2 cm großer Blasentumor im Ultraschall, stabil, unter Apixaban.“ Ob Apixaban pausiert wird, entscheiden Sie mit dem Oberarzt: Schlaganfallrisiko gegen Blutung; vor der Operation ist eine geplante Pause nötig. Vor dem Kontrastmittel prüfen Sie eGFR, TSH und Allergien; bei eGFR 78 läuft Metformin weiter. Sie erklären: „In Ihrer Blase sehen wir eine Gewebevermehrung. Ob sie gutartig oder bösartig ist, zeigt erst die Gewebeprobe.“ Gespräch, Befunde und Entscheidung zu Apixaban dokumentieren Sie.',
      therapie: 'Zystoskopie: papillärer Tumor. Die Urologie trägt ihn durch die Harnröhre ab (TUR-B), einschließlich Muskelschicht, weil die Eindringtiefe die Therapie bestimmt. Danach kann einmalig Mitomycin in die Blase gegeben werden, um Rückfälle zu senken; nicht bei Verletzung der Blasenwand oder starker Blutung. Überwachung: Farbe der Spülflüssigkeit, Urinmenge, Hb, Schmerzen, Fieber. Histologie: nicht muskelinvasiv. Die Tumorkonferenz legt weitere Instillationen und regelmäßige Zystoskopien fest. Wäre der Muskel befallen, ginge es um Chemotherapie vor der Operation und Entfernung der Blase. Im Arztbrief stehen Histologie, Termin der nächsten Zystoskopie, Neustart von Apixaban und Hilfe beim Rauchstopp. Wegen der Arbeit als Lackierer wird ärztlich eine Berufskrankheit angezeigt.'
    }
  }
});
