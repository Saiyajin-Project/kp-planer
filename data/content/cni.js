STUDY_CONTENT.add({
  units: ['cni'],
  title: 'Chronische Niereninsuffizienz',
  verified: '2026-12-31',
  tiefe: 'voll',

  guidelines: [
    'ESC-Leitlinie Kardiovaskuläre Erkrankungen und chronische Nierenkrankheit (ESC mit ERA, 2026)',
    'KDIGO Clinical Practice Guideline for the Evaluation and Management of CKD (KDIGO 2024)',
    'KDIGO Clinical Practice Guideline for Diabetes Management in CKD (KDIGO 2022)',
    'KDIGO Clinical Practice Guideline for the Management of Blood Pressure in CKD (KDIGO 2021)',
    'KDIGO Clinical Practice Guideline Update for CKD-Mineral and Bone Disorder (KDIGO 2017)',
    'KDIGO Clinical Practice Guideline for Anemia in CKD (KDIGO 2026)',
    'S3-Leitlinie Chronische, nicht-nierenersatztherapiepflichtige Nierenkrankheit in der Hausarztpraxis (DEGAM/AWMF 053-048, Version 2.0, 2024)',
    'ESH-Leitlinie Arterielle Hypertonie (European Society of Hypertension, 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 180–181', 'Lernkarten S. 180–181', '444 S. 469–472', 'Innere Medizin in Frage und Antwort S. 64–66, 98', 'Lehrbuch KP Medizin S. 202–204'],

  lecture: [
    { h: '1. Einführung', html: `<p>Ein 58-Jähriger kommt nur zum Check-up, es geht ihm gut. Das Labor meldet eine Filterleistung von 38. Er fragt: „Aber ich habe doch gar nichts gemerkt?“ Genau das ist das Problem.</p>
<ul><li><b>Definition:</b> Chronische Nierenkrankheit (CKD) heißt: Die Niere ist länger als <b>3 Monate</b> geschädigt oder filtert zu wenig (eGFR unter 60 ml/min/1,73 m²).</li>
<li><b>Häufigste Ursachen:</b> Diabetes, dann Bluthochdruck, dann Glomerulonephritis. Bei Jüngeren auch an Zystennieren (ADPKD) denken.</li>
<li><b>Warum wichtig?</b> Die meisten Betroffenen sterben nicht an der Niere, sondern an Herzinfarkt, Schlaganfall oder Herzschwäche.</li></ul>
<p class="kt"><b>Merke:</b> CKD = eGFR unter 60 <b>oder</b> Nierenschaden (zum Beispiel Albumin im Urin ab 30 mg/g) über mehr als 3 Monate.</p>` },
    { h: '2. Grundlagen', html: `<p>Was die Niere kann, erklärt, was beim Ausfall passiert:</p>
<table><tr><th>Aufgabe</th><th>Folge beim Ausfall</th></tr>
<tr><td>Wasser und Salz ausscheiden</td><td>Ödeme, Bluthochdruck, Lungenödem</td></tr>
<tr><td>Kalium ausscheiden</td><td>Hyperkaliämie, Herzrhythmusstörung</td></tr>
<tr><td>Säure ausscheiden</td><td>metabolische Azidose</td></tr>
<tr><td>Abfallstoffe ausscheiden</td><td>Urämie („Harnvergiftung“)</td></tr>
<tr><td>Erythropoetin (EPO) bilden</td><td>renale Anämie</td></tr>
<tr><td>Vitamin D zu Calcitriol aktivieren</td><td>Calcium niedrig, Knochenschaden</td></tr>
<tr><td>Medikamente ausscheiden</td><td>Überdosierung bei normaler Dosis</td></tr></table>
<p><b>Stadien nach KDIGO</b> – immer beide Werte nennen, zum Beispiel „G3b A3“:</p>
<table><tr><th>G</th><th>eGFR</th><th>A</th><th>Albumin im Urin (mg/g)</th></tr>
<tr><td>G1</td><td>ab 90 (nur mit Nierenschaden)</td><td>A1</td><td>unter 30</td></tr>
<tr><td>G2</td><td>60–89 (nur mit Nierenschaden)</td><td>A2</td><td>30–300</td></tr>
<tr><td>G3a / G3b</td><td>45–59 / 30–44</td><td>A3</td><td>über 300</td></tr>
<tr><td>G4</td><td>15–29</td><td></td><td></td></tr>
<tr><td>G5</td><td>unter 15</td><td></td><td></td></tr></table>
<p class="kt"><b>Merke:</b> G-Grenzen: 90 – 60 – 45 – 30 – 15. A-Grenzen: 30 und 300 mg/g. Je niedriger G und je höher A, desto größer das Risiko.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Der Teufelskreis:</b> Sterben Nephrone, müssen die übrigen mehr filtern. Der Druck in ihren Filtern steigt, sie vernarben und gehen auch verloren. Darum schreitet eine CKD oft fort, selbst wenn die erste Ursache weg ist.</p>
<ul><li><b>Angriffspunkt der Therapie:</b> ACE-Hemmer und SGLT2-Hemmer senken diesen Filterdruck. Die eGFR fällt anfangs etwas, bleibt dafür länger erhalten.</li>
<li><b>Knochen (CKD-MBD):</b> Phosphat steigt, Calcitriol sinkt → Calcium fällt → Parathormon steigt und holt Calcium aus dem Knochen. Das heißt sekundärer Hyperparathyreoidismus.</li>
<li><b>Gefäße:</b> Calcium und Phosphat lagern sich in der Gefäßwand ab. Das erklärt das hohe Herzrisiko.</li>
<li><b>Anämie:</b> EPO fehlt, dazu oft Eisenmangel und kürzere Lebensdauer der Erythrozyten.</li></ul>
<p class="kt"><b>Merke:</b> Phosphat ↑ und Calcitriol ↓ → Calcium ↓ → Parathormon ↑ → Knochenabbau.</p>
<p class="kt"><b>Merke:</b> Beschleuniger sind Hypertonie, schlecht eingestellter Diabetes, Albuminurie, Rauchen, Schmerzmittel (NSAR) und Harnstau.</p>` },
    { h: '4. Klinik', html: `<p>Bis Stadium G3 spüren die meisten nichts. Beschwerden kommen spät und wirken unspezifisch.</p>
<table><tr><th>Beschwerde oder Zeichen</th><th>Warum?</th></tr>
<tr><td>Müdigkeit, Blässe, Luftnot bei Belastung</td><td>Anämie, Überwässerung</td></tr>
<tr><td>Ödeme, hoher Blutdruck</td><td>Salz und Wasser bleiben im Körper</td></tr>
<tr><td>Juckreiz (Pruritus)</td><td>Urämiestoffe, Phosphat</td></tr>
<tr><td>Übelkeit, Appetitverlust, Mundgeruch nach Urin</td><td>Harnstoff wird zu Ammoniak abgebaut</td></tr>
<tr><td>graubraune, fahle Haut</td><td>Anämie und abgelagerte Farbstoffe</td></tr>
<tr><td>Kribbeln, unruhige Beine, Verwirrtheit</td><td>Nerven- und Gehirnschaden durch Urämie</td></tr>
<tr><td>blaue Flecken, Nasenbluten</td><td>Thrombozyten arbeiten schlecht, auch bei normaler Zahl</td></tr>
<tr><td>Brustschmerz, im Liegen stärker</td><td>urämische Perikarditis</td></tr></table>
<p class="kt"><b>Merke:</b> CKD ist lange stumm. Urämiezeichen (Übelkeit, Juckreiz, Verwirrtheit, Perikardreiben) treten meist erst unter einer GFR von 10–20 ml/min auf.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Hat schon einmal jemand Ihre Nierenwerte bestimmt? Haben Sie alte Laborzettel?“</td><td>beweist chronisch oder akut – die wichtigste Frage</td></tr>
<tr><td>„Seit wann haben Sie Diabetes oder Bluthochdruck?“</td><td>häufigste Ursachen</td></tr>
<tr><td>„Nehmen Sie Schmerzmittel wie Ibuprofen, auch ohne Rezept? Wie oft?“</td><td>vermeidbarer Schaden</td></tr>
<tr><td>„Wie viel Urin lassen Sie? Schäumt er, war er rot?“</td><td>Proteinurie, Glomerulonephritis, Harnstau</td></tr>
<tr><td>„Hat jemand in der Familie Zystennieren oder eine Dialyse?“</td><td>erbliche Form</td></tr>
<tr><td>„Sind die Beine dick? Bekommen Sie im Liegen Luft?“</td><td>Überwässerung</td></tr>
<tr><td>„Juckt die Haut? Ist Ihnen morgens übel?“</td><td>Urämie</td></tr></table>
<p>Für den Patienten: „Ihre Nieren arbeiten schwächer.“ In der Akte: „CKD G3b A2“. „Niereninsuffizienz“ verstehen viele als „bald Dialyse“ – das ist meist falsch.</p>
<p class="kt"><b>Merke:</b> Drei Fragen nie vergessen: alte Kreatininwerte, rezeptfreie Schmerzmittel, Nierenkrankheiten in der Familie.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Volumen:</b> Gewicht, Blutdruck, Halsvenen bei 45° Oberkörperlage, Schienbein (Tibia) eindrücken. Zu viel oder zu wenig Wasser? Davon hängt die Therapie ab.</li>
<li><b>Lunge:</b> feuchte Rasselgeräusche sprechen für ein Lungenödem, gedämpfter Klopfschall unten für einen Pleuraerguss.</li>
<li><b>Herz:</b> Patient beugt sich vor, Membran an den linken Sternalrand. Ein ledernes Reiben bedeutet Perikarditis.</li>
<li><b>Bauch:</b> große, höckerige Nieren tastbar: Zystennieren. Volle Blase: Harnstau. Gefäßgeräusch neben dem Nabel: Nierenarterienstenose.</li>
<li><b>Haut:</b> Kratzspuren, Blässe, blaue Flecken.</li>
<li><b>Nerven:</b> Wachheit, Vibration am Fuß. Arme vorstrecken: Grobes „Flattern“ der Hände spricht für eine urämische Enzephalopathie.</li></ol>
<p class="kt"><b>Merke:</b> Perikardreiben, Flattertremor oder Lungenödem bei CKD sind Alarmzeichen: sofort Oberarzt und Nephrologie, Dialyse prüfen.</p>` },
    { h: '7. Diagnostik', html: `<ol><li><b>Kreatinin mit eGFR</b> und <b>Albumin-Kreatinin-Quotient</b> im Morgenurin. Nach 3 Monaten wiederholen, denn erst die Dauer beweist die Chronizität.</li>
<li><b>Urinstatus:</b> Akanthozyten oder Erythrozytenzylinder weisen auf Glomerulonephritis.</li>
<li><b>Ultraschall</b> der Nieren: Größe, Rinde, Stau, Zysten.</li>
<li><b>Ursache:</b> HbA1c, Blutdruck. Bei Verdacht Autoantikörper, Leichtketten, Hepatitis- und HIV-Test.</li>
<li><b>Komplikationen suchen, vor allem ab G3b:</b> siehe Tabelle.</li></ol>
<table><tr><th>Wert</th><th>Erwartet bei fortgeschrittener CKD</th></tr>
<tr><td>Kalium, Phosphat, Harnstoff</td><td>↑</td></tr>
<tr><td>Calcium, 25-OH-Vitamin D</td><td>↓</td></tr>
<tr><td>Parathormon</td><td>↑</td></tr>
<tr><td>Bicarbonat (Blutgasanalyse)</td><td>↓: metabolische Azidose</td></tr>
<tr><td>Hb</td><td>↓, MCV normal; Ferritin und Transferrinsättigung mitbestimmen</td></tr></table>
<p><b>Akut oder chronisch?</b> Für chronisch sprechen alte erhöhte Werte, kleine Nieren mit dünner Rinde, hohes Parathormon. Normal große Nieren schließen CKD nicht aus: Diabetes, Amyloidose, Zystennieren.</p>
<p><b>Nierenbiopsie:</b> nur wenn das Ergebnis die Therapie ändert, etwa bei Verdacht auf Glomerulonephritis. Vorher Gerinnung und Blutdruck prüfen, Blutungsrisiko aufklären.</p>
<p class="kt"><b>Merke:</b> Kreatinin allein reicht nicht. Immer eGFR <b>und</b> Albumin im Urin bestimmen, dazu einmal Ultraschall.</p>
<p class="kt"><b>Merke:</b> Die eGFR täuscht bei viel oder wenig Muskeln. Dann Cystatin C bestimmen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheit</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Akutes Nierenversagen</b></td><td>Anstieg in Stunden bis Tagen, alte Werte normal, Nieren normal groß, oft umkehrbar</td></tr>
<tr><td><b>Akut auf chronisch</b></td><td>alte Werte schon erhöht, jetzt plötzlich schlechter; Auslöser suchen: NSAR, Durchfall, Infekt, Harnstau</td></tr>
<tr><td><b>Diabetische Nephropathie</b></td><td>langer Diabetes, Albuminurie, meist Netzhautschaden, Nieren normal bis groß</td></tr>
<tr><td><b>Hypertensive Nephropathie</b></td><td>langer Hochdruck, wenig Albumin, kleine Nieren</td></tr>
<tr><td><b>Glomerulonephritis</b></td><td>Akanthozyten, Proteinurie, jüngere Patienten</td></tr>
<tr><td><b>Zystennieren (ADPKD)</b></td><td>Familie, viele Zysten, große Nieren, Hirnaneurysma möglich</td></tr>
<tr><td><b>Nierenarterienstenose</b></td><td>Kreatinin steigt über 30 % nach ACE-Hemmer, schwer einstellbarer Blutdruck</td></tr>
<tr><td><b>Harnstau</b></td><td>erweitertes Nierenbecken, Restharn</td></tr>
<tr><td><b>Viel Muskelmasse</b></td><td>Kreatinin leicht erhöht, Cystatin C und Urin normal</td></tr></table>
<p class="kt"><b>Merke:</b> Hohes Kreatinin ohne Vorwerte behandeln Sie wie ein akutes Nierenversagen, bis das Gegenteil gezeigt ist. Denn das akute ist oft heilbar.</p>` },
    { h: '9. Therapie', html: `<p><b>Ziel 1 – die Niere länger erhalten:</b></p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Beachten</th></tr>
<tr><td><b>Ramipril</b> (ACE-Hemmer)</td><td>Start 1,25–2,5 mg/Tag; bei GFR 10–60 höchstens 5 mg</td><td>Kalium, Kreatinin nach 2–4 Wochen; nicht in der Schwangerschaft, nicht nach Angioödem</td></tr>
<tr><td>oder <b>Candesartan</b></td><td>Start 4 mg, bis 32 mg/Tag</td><td>bei Reizhusten; <b>nie</b> mit ACE-Hemmer kombinieren</td></tr>
<tr><td><b>Dapagliflozin</b> oder Empagliflozin</td><td>10 mg einmal täglich</td><td>Beginn ab eGFR 20; Genitalpilz, Ketoazidose; pausieren bei Fasten, Operation, schwerer Krankheit</td></tr>
<tr><td><b>Finerenon</b></td><td>10 mg (eGFR 25–59), sonst 20 mg</td><td><b>Seit 15.12.2026 in Deutschland nicht mehr im Handel.</b> Nur Typ-2-Diabetes mit Albuminurie; Kalium höchstens 4,8 beim Start, Pause über 5,5 mmol/l</td></tr>
<tr><td><b>Atorvastatin</b></td><td>20 mg</td><td>senkt Herzinfarkte; bei CKD meist ab 50 Jahren</td></tr></table>
<ul><li><b>Blutdruck:</b> Für die Prüfung unter 130/80 mmHg. Leitlinien weichen ab: ESC 2026 systolisch 120–129 (ab eGFR 30), KDIGO unter 120, deutsche Hausarzt-Leitlinie unter 140/90. Gebrechliche und Schwindelige weniger streng.</li>
<li><b>Lebensstil:</b> Rauchstopp, Salz unter 5 g, Eiweiß etwa 0,8 g/kg am Tag, Bewegung. Trinkmenge nach Durst und Ödemen, nicht „viel hilft viel“.</li>
<li><b>Dosen anpassen:</b> Metformin unter eGFR 30 absetzen, bei 30–44 höchstens 1000 mg/Tag. NSAR unter 30 verboten. Schmerzen: Paracetamol oder Metamizol.</li></ul>
<p><b>Ziel 2 – Komplikationen behandeln:</b></p>
<table><tr><th>Problem</th><th>Behandlung</th></tr>
<tr><td>Überwässerung</td><td>Torasemid 10–20 mg morgens, nach Gewicht steigern; Thiazide allein wirken spät oft zu schwach</td></tr>
<tr><td>Anämie</td><td>erst Eisen, dann ESA (zum Beispiel Darbepoetin unter die Haut) bei Hb etwa 8,5–10 g/dl; Ziel 10–11,5 g/dl</td></tr>
<tr><td>Phosphat hoch</td><td>weniger Fertigprodukte und Cola; Sevelamer 800 mg <b>zu</b> jeder Mahlzeit</td></tr>
<tr><td>Azidose</td><td>Natriumbicarbonat oral bei Bicarbonat unter 18 mmol/l; Natriumlast beachten</td></tr>
<tr><td>Kalium erhöht</td><td>Auslöser streichen, Diät, Kaliumbinder; so kann der ACE-Hemmer oft bleiben</td></tr></table>
<p><b>Ziel 3 – Nierenersatz rechtzeitig planen:</b> Ab einer eGFR von 15–20 über Transplantation, Hämodialyse und Bauchfelldialyse sprechen. Der Shunt braucht Wochen zum Reifen.</p>
<p class="kt"><b>Merke:</b> Basis bei Albuminurie: ACE-Hemmer <b>oder</b> Sartan plus SGLT2-Hemmer plus Statin. Bei Typ-2-Diabetes zusätzlich GLP-1-Rezeptoragonist erwägen.</p>
<p class="kt"><b>Merke:</b> Kreatinin steigt nach ACE-Hemmer um bis zu 30 %: weitergeben. Mehr als 30 %: Volumenmangel, NSAR und Nierenarterienstenose suchen.</p>
<p class="kt"><b>Merke:</b> Dialyse nach Beschwerden, nicht nach Kreatinin – meist bei einer eGFR zwischen 5 und 10. Beste Behandlung ist die Transplantation.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Der Hausarzt betreut stabile Patienten und überweist zur Nephrologie bei eGFR unter 30. Bei 30–60 überweist er bei Albuminurie, ungeklärter Hämaturie, Blutdruck trotz drei Medikamenten oder auffälligem Ultraschall.</p>
<p><b>Auf Station (CKD ist oft Nebendiagnose):</b></p>
<ol><li><b>Aufnahme:</b> Vorwerte beim Hausarzt anfordern. Medikamentenplan Zeile für Zeile an die eGFR anpassen.</li>
<li><b>Anordnen:</b> täglich wiegen, Ein- und Ausfuhr, Kalium und Kreatinin je nach Lage täglich.</li>
<li><b>Venen schützen:</b> Blut am Handrücken abnehmen. Ein Shuntarm bekommt keine Blutdruckmanschette, keine Nadel, keine Infusion.</li>
<li><b>Vor Kontrastmittel:</b> Nutzen prüfen; bei eGFR unter 30 Flüssigkeit geben und NSAR absetzen. Ein lebenswichtiges CT wartet nicht.</li>
<li><b>Schulung:</b> „Bei Durchfall oder Erbrechen rufen Sie an. Einige Tabletten müssen dann kurz pausieren.“ Gemeint sind ACE-Hemmer, Diuretika, Metformin, SGLT2-Hemmer.</li>
<li><b>Impfungen</b> nach STIKO: Hepatitis B vor der Dialyse, Influenza, Pneumokokken, Herpes zoster.</li>
<li><b>Arztbrief:</b> Stadium G und A, Ursache, pausierte Mittel mit Neustart, nächste Kontrolle.</li></ol>
<p class="kt"><b>Merke:</b> Pausierte Medikamente brauchen im Arztbrief ein Datum für den Neustart. Sonst fehlt der Nierenschutz dauerhaft.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Ein Dialysepatient hat zwei Termine verpasst. Er ist schwach, der Puls beträgt 38. Was zuerst? <b>EKG und Kalium</b> – und behandeln, bevor das Labor anruft.</p>
<ol><li><b>Hyperkaliämie mit EKG-Veränderung</b> (spitze T-Wellen, breiter QRS): Calciumgluconat 10 % 30 ml langsam i. v. schützt das Herz.</li>
<li><b>Kalium in die Zellen:</b> 10 IE Normalinsulin mit 25 g Glucose i. v.; Blutzucker stündlich messen. Salbutamol 10–20 mg inhalieren.</li>
<li><b>Kalium aus dem Körper:</b> Dialyse, Kaliumbinder, bei Restausscheidung Schleifendiuretikum.</li></ol>
<ul><li><b>Lungenödem:</b> aufsetzen, Sauerstoff, Furosemid i. v., bei hohem Blutdruck Nitrat. Kommt kein Urin: Dialyse.</li>
<li><b>Perikarditis:</b> Echokardiographie wegen Tamponade; Dialyse, möglichst ohne Heparin.</li>
<li><b>Fieber bei Dialysekatheter:</b> Sepsis, bis das Gegenteil bewiesen ist. Blutkulturen aus Katheter und Vene, Antibiotikum sofort.</li></ul>
<p class="kt"><b>Merke:</b> Dialyse-Notfälle: Azidose, Elektrolyte (Kalium), Intoxikation, Overload (Lungenödem), Urämie (Perikarditis, Enzephalopathie) – „AEIOU“, wenn Medikamente nicht reichen.</p>
<p class="kt"><b>Merke:</b> Schwäche oder langsamer Puls bei CKD: an Kalium denken, sofort EKG, Calcium geben, Oberarzt und Dialyse rufen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>So antworten Sie der Reihe nach:</p>
<ol><li>Definition mit 3 Monaten, Stadium als G und A</li><li>Ursache: Diabetes, Hypertonie, Glomerulonephritis, Zystennieren</li><li>Akutes ausschließen: Vorwerte, Ultraschall, Kalium</li><li>Niere schützen: Blutdruck, ACE-Hemmer oder Sartan, SGLT2-Hemmer, keine NSAR</li><li>Komplikationen: Kalium, Azidose, Anämie, Knochen, Wasser</li><li>Nierenersatz planen</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Kreatinin steigt nach Ramipril um 20 %. Absetzen?“ → Nein.</li><li>„Hb 9: sofort EPO?“ → Erst Eisenstatus und Blutungsquelle klären.</li><li>„ACE-Hemmer und Sartan zusammen?“ → Nein: Hyperkaliämie, Nierenversagen.</li><li>„Diabetiker braucht plötzlich weniger Insulin – geheilt?“ → Nein, die Niere baut Insulin langsamer ab.</li></ul>
<p class="kt"><b>Merke:</b> Starker Schlusssatz: „Ich bremse das Fortschreiten, behandle Komplikationen und bereite den Nierenersatz rechtzeitig mit dem Patienten vor.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>ADPKD</dt><dd>autosomal-dominante polyzystische Nierenerkrankung</dd><dt>CKD</dt><dd>chronische Nierenkrankheit (chronic kidney disease)</dd><dt>CKD-MBD</dt><dd>Störung von Mineralhaushalt und Knochen bei CKD</dd><dt>CT</dt><dd>Computertomographie</dd><dt>eGFR / GFR</dt><dd>(geschätzte) glomeruläre Filtrationsrate</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>EPO</dt><dd>Erythropoetin</dd><dt>ESA</dt><dd>Erythropoese-stimulierende Agenzien</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>IE</dt><dd>internationale Einheiten</dd><dt>i. v.</dt><dd>in die Vene</dd><dt>KDIGO</dt><dd>internationale Leitliniengruppe für Nierenkrankheiten</dd><dt>MCV</dt><dd>mittleres Zellvolumen der Erythrozyten</dd><dt>NSAR</dt><dd>nichtsteroidale Antirheumatika</dd><dt>SGLT2</dt><dd>Natrium-Glucose-Cotransporter 2</dd><dt>STIKO</dt><dd>Ständige Impfkommission</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Chronische Nierenkrankheit (CKD) = Auffälligkeit von Struktur oder Funktion der Niere > 3 Monate: eGFR < 60 ml/min/1,73 m² und/oder Nierenschaden (Albuminurie ≥ 30 mg/g, Sedimentbefund, Bildgebung, Histologie)',
      'Ursachen: diabetische Nephropathie (häufigste, ca. 30–40 %), hypertensive/vaskuläre Nephropathie (ca. 20 %), Glomerulonephritiden (häufigste bei jungen Erwachsenen), ADPKD (Zystennieren), tubulointerstitielle Erkrankungen (Analgetika, Reflux, rezidivierende Pyelonephritis)',
      'Verlust exkretorischer (Wasser, Elektrolyte, Säuren, harnpflichtige Substanzen, Medikamente) und endokriner Funktionen (EPO, Calcitriol, Renin)',
      'Progressionsfaktoren: Hypertonie, schlecht eingestellter Diabetes, Albuminurie, Rauchen, Harnstau, rezidivierende Harnwegsinfekte, Nephrotoxine, eiweißreiche Überernährung'
    ] },
    { h: 'Stadien (KDIGO: G + A)', points: [
      'G1 ≥ 90 (mit Nierenschaden), G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 < 15 ml/min/1,73 m² (terminal)',
      'Albuminurie: A1 < 30, A2 30–300, A3 > 300 mg/g Kreatinin',
      'Risiko für Progression und kardiovaskuläre Ereignisse steigt mit sinkender eGFR und steigender Albuminurie („Heatmap“)',
      'Ältere Stadien „kompensierte/dekompensierte Retention“ sind durch KDIGO ersetzt; Urämiesymptome meist erst ab GFR < 10–20 ml/min',
      'Nephrologische Mitbetreuung u. a. bei eGFR < 30, Albuminurie A3, rascher Verschlechterung, Erythrozytenzylindern, therapieresistenter Hypertonie'
    ] },
    { h: 'Klinik & Komplikationen', points: [
      'Lange symptomarm; später Überwässerung (Hypertonie, Ödeme, Lungenödem), Urämie (Müdigkeit, Übelkeit, Pruritus, Foetor uraemicus, Café-au-lait-Hautkolorit, Perikarditis, Enzephalopathie, Polyneuropathie, Blutungsneigung)',
      'Hyperkaliämie, metabolische Azidose',
      'Renale Anämie: normochrom, normozytär, Retikulozyten ↓ (EPO-Mangel, Eisenmangel auch durch Blutentnahmen und Dialyse, verkürzte Erythrozytenlebensdauer)',
      'Weitere Urämiefolgen: Pleuritis/Pleuraerguss, Schlafstörung, Krampfanfälle bis Koma, Durchfall, gestörte Thrombozytenfunktion, Infektneigung',
      'CKD-MBD (renale Osteopathie): Phosphat ↑, Calcitriol ↓ → Calcium ↓ → sekundärer Hyperparathyreoidismus, Gefäßverkalkung',
      'Kardiovaskuläre Erkrankungen sind die häufigste Todesursache'
    ] },
    { h: 'Diagnostik', points: [
      'eGFR (CKD-EPI aus Kreatinin, ggf. Cystatin C), Albumin-Kreatinin-Quotient im Urin, Urinsediment',
      'Elektrolyte, BGA (Bicarbonat), Blutbild, Eisenstatus (Ferritin, Transferrinsättigung), Calcium, Phosphat, PTH, 25-OH-Vitamin D',
      'Sonographie: kleine Nieren mit verschmälertem Parenchym (Ausnahmen mit normal großen/großen Nieren: Diabetes, Amyloidose, Zystennieren)',
      'Ggf. Nierenbiopsie (sonographisch gesteuert), wenn Anamnese, Labor und Bildgebung die Ursache nicht klären',
      'Kreatinin hängt von der Muskelmasse ab: Bodybuilder/nach Training leicht erhöht ohne Krankheitswert; bei kachektischen Älteren trotz Niereninsuffizienz normal'
    ] },
    { h: 'Therapie: Progression bremsen', points: [
      'Blutdruck: Ziel < 130/80 mmHg (ESH 2023), ESC 2026: systolisch 120–129 mmHg ab eGFR 30, darunter individuell; KDIGO: systolisch < 120 mmHg bei standardisierter Messung, wenn vertragen; DEGAM 2024: < 140/90 mmHg',
      'ACE-Hemmer oder ARB (nicht kombinieren) bei Albuminurie, bis zur maximal verträglichen Dosis; Kreatininanstieg bis 30 % tolerieren',
      'SGLT2-Hemmer (Dapagliflozin, Empagliflozin) für die meisten Patienten mit CKD ab eGFR ≥ 20, unabhängig vom Diabetes',
      'Typ-2-Diabetes mit Albuminurie: zusätzlich GLP-1-Rezeptoragonist bei Bedarf; Finerenon (nichtsteroidaler MRA) ist in Deutschland seit 15.12.2026 nicht mehr im Handel; Metformin unter eGFR 30 absetzen',
      'Statin (KDIGO: ab 50 Jahren; ESC 2026: bei eGFR < 60 in jedem Alter, ohne Dialyse), Nikotinverzicht, Proteinzufuhr ca. 0,8 g/kg/d (keine eiweißreiche Kost), Kochsalz < 5 g/d',
      'Nephrotoxine meiden (NSAR, Kontrastmittel, Aminoglykoside), alle Medikamente an die eGFR anpassen'
    ] },
    { h: 'Therapie der Komplikationen & Nierenersatz', points: [
      'Renale Anämie: zuerst Eisen (oral oder i. v.), dann ESA (Erythropoetin, Darbepoetin) bei Hb ca. 8,5–10 g/dl; HIF-PH-Hemmer nur als zweite Wahl; Ziel-Hb ca. 10–11,5 g/dl, nicht darüber (Hypertonie; ab 13 g/dl mehr Schlaganfälle und Shuntverschlüsse)',
      'CKD-MBD: Phosphatrestriktion (Fertigprodukte, Schmelzkäse, Cola), Phosphatbinder (calciumfrei bevorzugt: Sevelamer, Lanthan), Vitamin-D-Ausgleich, Calcitriol/Calcimimetika (Cinacalcet), ggf. Parathyreoidektomie',
      'Azidose: Natriumbicarbonat bei Serumbicarbonat < 18 mmol/l; Hyperkaliämie: Diät, Diuretika, Kaliumbinder (Patiromer, Natrium-Zirkonium-Cyclosilikat)',
      'Nierenersatz bei therapierefraktären Komplikationen oder Urämiesymptomen, meist bei eGFR < 10: Hämodialyse (Shunt am Unterarm, Cimino-Fistel rechtzeitig anlegen), Peritonealdialyse (zu Hause, Restfunktion bleibt länger erhalten), Nierentransplantation (beste Prognose, präemptiv möglich)',
      'Transplantation: Voraussetzungen ABO-Kompatibilität, möglichst gute HLA-Übereinstimmung, negatives Crossmatch (keine Antikörper gegen Spenderlymphozyten), kein aktives Malignom/keine aktive Infektion; danach lebenslang Dreifach-Immunsuppression (Calcineurinhemmer wie Tacrolimus + Mycophenolat + Glukokortikoid) mit Risiko opportunistischer Infektionen (Zytomegalievirus, Pneumocystis) und Tumoren; Abstoßung vs. Infekt oft nur durch Biopsie zu trennen; Zuteilung über Eurotransplant (Recht: siehe Organspende)'
    ] }
  ],

  updates: [
    { text: 'ESC 2026: Bei jedem Patienten mit Herz-Kreislauf-Krankheit eGFR und Albumin im Urin bestimmen, nicht nur bei Diabetes oder Hypertonie. Blutdruckziel systolisch 120–129 mmHg ab eGFR 30, wenn vertragen; darunter individuell.', ref: 'ESC-Leitlinie Herz und Niere (2026)' },
    { text: 'SGLT2-Hemmer sind heute Basistherapie der CKD (auch ohne Diabetes) zusätzlich zu ACE-Hemmer/ARB; die deutsche Leitlinie nennt vor allem Albuminurie ≥ 300 mg/g oder eGFR < 45, Beginn nicht unter eGFR 20; bei Typ-2-Diabetes mit Albuminurie zusätzlich Finerenon. In Deutschland seit 15.12.2026 nicht mehr im Handel (Streit um den Preis).', ref: 'KDIGO 2024; KDIGO 2022; DEGAM 2024; Fachmeldungen 12/2026' },
    { text: 'EPO nicht mehr ab „Hämatokrit < 30 %“, sondern nach Eisenausgleich: ohne Dialyse meist bei Hb 8,5–10 g/dl, mit Dialyse bei 9–10 g/dl; Ziel-Hb höchstens 11,5 g/dl. ESA vor HIF-PH-Hemmern; diese nicht bei aktivem Tumor oder kürzlichem Gefäßereignis.', ref: 'KDIGO Anämie-Leitlinie 2026' },
    { text: 'Kaliumbinder: neben Polystyrolsulfonat (Resonium) heute Patiromer und Natrium-Zirkonium-Cyclosilikat (besser verträglich).', ref: 'KDIGO 2024' },
    { text: 'Phosphatbinder bevorzugt calciumfrei, um Gefäßverkalkung zu vermeiden (Quellen nennen nur Calciumacetat/-carbonat).', ref: 'KDIGO CKD-MBD 2017' },
    { text: 'Innere in Frage und Antwort: Stadien „volle Kompensation – kompensierte Retention – dekompensierte Retention – terminal“, Eiweiß 1 g/kg/d und „reichlich Flüssigkeit > 2 l/d“. Heute Einteilung nach KDIGO (G1–G5, A1–A3), Eiweiß ca. 0,8 g/kg/d und Trinkmenge nach Volumenstatus (bei Ödemen eher begrenzen).', ref: 'KDIGO 2024' },
    { text: 'Lehrbuch KP nennt als Dialysebeginn eine GFR < 7 ml/min. Entscheidend sind Symptome und nicht beherrschbare Komplikationen (Überwässerung, Hyperkaliämie, Azidose, Urämie), meist bei eGFR < 10; ein früherer „prophylaktischer“ Beginn bringt keinen Vorteil.', ref: 'KDIGO 2024' },
    { text: 'Innere in Frage und Antwort nennt nach Nierentransplantation Ciclosporin A, Azathioprin und Steroide sowie OKT3 bei Abstoßung. Standard heute: Tacrolimus + Mycophenolat + Steroid (Induktion z. B. mit Basiliximab); OKT3 ist nicht mehr im Handel.', ref: 'KDIGO Transplant Recipient Guideline 2009' }
  ],

  bilder: [
    {titel: "Risiko nach Filterleistung und Albumin", abschnitt: "2. Grundlagen", text: "So lesen Sie die Karte: Links suchen Sie die Filterleistung (G), oben das Albumin im Urin (A). Das Feld, in dem sich beide treffen, zeigt das Risiko für Dialyse und Herztod. Beispiel: G3a mit A1 ist mäßig, G3a mit A3 schon sehr hoch, obwohl die Niere gleich gut filtert. Darum braucht jeder Patient beide Werte, nicht nur das Kreatinin.", svg: "<svg viewBox=\"0 0 470 340\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"295\" y=\"16\" text-anchor=\"middle\" class=\"b\">Albumin im Urin (mg/g) → mehr Eiweißverlust</text><text x=\"182\" y=\"36\" text-anchor=\"middle\" class=\"b\">A1</text><text x=\"182\" y=\"50\" text-anchor=\"middle\" class=\"sm tmut\">unter 30</text><text x=\"295\" y=\"36\" text-anchor=\"middle\" class=\"b\">A2</text><text x=\"295\" y=\"50\" text-anchor=\"middle\" class=\"sm tmut\">30–300</text><text x=\"408\" y=\"36\" text-anchor=\"middle\" class=\"b\">A3</text><text x=\"408\" y=\"50\" text-anchor=\"middle\" class=\"sm tmut\">über 300</text><text x=\"8\" y=\"36\" text-anchor=\"start\" class=\"b\">Filterleistung</text><text x=\"8\" y=\"50\" text-anchor=\"start\" class=\"sm tmut\">eGFR (ml/min/1,73 m²)</text><text x=\"20\" y=\"81\" text-anchor=\"start\" class=\"b\">G1</text><text x=\"54\" y=\"81\" text-anchor=\"start\" class=\"sm\">ab 90</text><rect class=\"fok\" x=\"128\" y=\"58\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"182.5\" y=\"81\" text-anchor=\"middle\" class=\"tok\">niedrig</text><rect class=\"fwarn\" x=\"241\" y=\"58\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"295.5\" y=\"81\" text-anchor=\"middle\" class=\"twarn\">mäßig</text><rect class=\"fbad\" x=\"354\" y=\"58\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"408.5\" y=\"81\" text-anchor=\"middle\" class=\"tbad\">hoch</text><text x=\"20\" y=\"121\" text-anchor=\"start\" class=\"b\">G2</text><text x=\"54\" y=\"121\" text-anchor=\"start\" class=\"sm\">60–89</text><rect class=\"fok\" x=\"128\" y=\"98\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"182.5\" y=\"121\" text-anchor=\"middle\" class=\"tok\">niedrig</text><rect class=\"fwarn\" x=\"241\" y=\"98\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"295.5\" y=\"121\" text-anchor=\"middle\" class=\"twarn\">mäßig</text><rect class=\"fbad\" x=\"354\" y=\"98\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"408.5\" y=\"121\" text-anchor=\"middle\" class=\"tbad\">hoch</text><text x=\"20\" y=\"161\" text-anchor=\"start\" class=\"b\">G3a</text><text x=\"54\" y=\"161\" text-anchor=\"start\" class=\"sm\">45–59</text><rect class=\"fwarn\" x=\"128\" y=\"138\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"182.5\" y=\"161\" text-anchor=\"middle\" class=\"twarn\">mäßig</text><rect class=\"fbad\" x=\"241\" y=\"138\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"295.5\" y=\"161\" text-anchor=\"middle\" class=\"tbad\">hoch</text><rect class=\"fbad\" x=\"354\" y=\"138\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"355\" y=\"139\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"408.5\" y=\"161\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><text x=\"20\" y=\"201\" text-anchor=\"start\" class=\"b\">G3b</text><text x=\"54\" y=\"201\" text-anchor=\"start\" class=\"sm\">30–44</text><rect class=\"fbad\" x=\"128\" y=\"178\" width=\"109\" height=\"36\" rx=\"4\"/><text x=\"182.5\" y=\"201\" text-anchor=\"middle\" class=\"tbad\">hoch</text><rect class=\"fbad\" x=\"241\" y=\"178\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"242\" y=\"179\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"295.5\" y=\"201\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><rect class=\"fbad\" x=\"354\" y=\"178\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"355\" y=\"179\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"408.5\" y=\"201\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><text x=\"20\" y=\"241\" text-anchor=\"start\" class=\"b\">G4</text><text x=\"54\" y=\"241\" text-anchor=\"start\" class=\"sm\">15–29</text><rect class=\"fbad\" x=\"128\" y=\"218\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"129\" y=\"219\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"182.5\" y=\"241\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><rect class=\"fbad\" x=\"241\" y=\"218\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"242\" y=\"219\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"295.5\" y=\"241\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><rect class=\"fbad\" x=\"354\" y=\"218\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"355\" y=\"219\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"408.5\" y=\"241\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><text x=\"20\" y=\"281\" text-anchor=\"start\" class=\"b\">G5</text><text x=\"54\" y=\"281\" text-anchor=\"start\" class=\"sm\">unter 15</text><rect class=\"fbad\" x=\"128\" y=\"258\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"129\" y=\"259\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"182.5\" y=\"281\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><rect class=\"fbad\" x=\"241\" y=\"258\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"242\" y=\"259\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"295.5\" y=\"281\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><rect class=\"fbad\" x=\"354\" y=\"258\" width=\"109\" height=\"36\" rx=\"4\"/><rect class=\"bad\" x=\"355\" y=\"259\" width=\"107\" height=\"34\" rx=\"4\"/><text x=\"408.5\" y=\"281\" text-anchor=\"middle\" class=\"tbad b\">sehr hoch</text><path class=\"mut\" d=\"M8 70 L8 288\"/><path class=\"mut\" d=\"M11.4 281.9 L8 288 L4.6 281.9\"/><text x=\"8\" y=\"316\" text-anchor=\"start\" class=\"sm tmut\">Pfeil links: Die Niere filtert von oben nach unten immer weniger.</text><text x=\"8\" y=\"332\" text-anchor=\"start\" class=\"sm tmut\">G1 und G2 mit A1: nur krank, wenn ein anderer Nierenschaden vorliegt.</text></svg>"},
    {titel: "Warum die kranke Niere den Knochen schädigt", abschnitt: "3. Krankheitsverständnis", text: "Lesen Sie von oben nach unten. Die kranke Niere behält Phosphat und bildet zu wenig Calcitriol. Beides senkt das Calcium im Blut. Die Nebenschilddrüse reagiert mit viel Parathormon und holt Calcium aus dem Knochen: sekundärer Hyperparathyreoidismus. Die gestrichelte Linie zeigt die zweite Gefahr: Phosphat und Calcium lagern sich in den Gefäßen ab. Deshalb senkt man Phosphat früh.", svg: "<svg viewBox=\"0 0 530 366\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fp\" x=\"150\" y=\"6\" width=\"180\" height=\"42\" rx=\"6\"/><text x=\"240.0\" y=\"24.0\" text-anchor=\"middle\" class=\"b\">Kranke Niere</text><text x=\"240.0\" y=\"39.0\" text-anchor=\"middle\" class=\"sm\">weniger Nephrone</text><path class=\"ln\" d=\"M200 52 L120 76\"/><path class=\"ln\" d=\"M126.8 77.4 L120 76 L124.9 71.0\"/><path class=\"ln\" d=\"M280 52 L360 76\"/><path class=\"ln\" d=\"M355.1 71.0 L360 76 L353.2 77.4\"/><rect class=\"fbad\" x=\"20\" y=\"80\" width=\"190\" height=\"46\" rx=\"6\"/><text x=\"115.0\" y=\"100.0\" text-anchor=\"middle\" class=\"b tbad\">Phosphat ↑</text><text x=\"115.0\" y=\"115.0\" text-anchor=\"middle\" class=\"sm\">wird nicht ausgeschieden</text><rect class=\"fwarn\" x=\"270\" y=\"80\" width=\"190\" height=\"46\" rx=\"6\"/><text x=\"365.0\" y=\"100.0\" text-anchor=\"middle\" class=\"b twarn\">Calcitriol ↓</text><text x=\"365.0\" y=\"115.0\" text-anchor=\"middle\" class=\"sm\">aktives Vitamin D fehlt</text><path class=\"ln\" d=\"M120 130 L190 158\"/><path class=\"ln\" d=\"M185.5 152.6 L190 158 L183.0 158.8\"/><path class=\"ln\" d=\"M360 130 L290 158\"/><path class=\"ln\" d=\"M297.0 158.8 L290 158 L294.5 152.6\"/><text x=\"140\" y=\"154\" text-anchor=\"end\" class=\"sm tmut\">bindet Calcium</text><text x=\"340\" y=\"154\" text-anchor=\"start\" class=\"sm tmut\">Darm nimmt weniger Calcium auf</text><rect class=\"fwarn\" x=\"150\" y=\"162\" width=\"180\" height=\"42\" rx=\"6\"/><text x=\"240.0\" y=\"180.0\" text-anchor=\"middle\" class=\"b twarn\">Calcium ↓</text><text x=\"240.0\" y=\"195.0\" text-anchor=\"middle\" class=\"sm\">im Blut</text><path class=\"ln\" d=\"M240 208 L240 232\"/><path class=\"ln\" d=\"M243.4 225.9 L240 232 L236.6 225.9\"/><rect class=\"fbad\" x=\"135\" y=\"236\" width=\"210\" height=\"46\" rx=\"6\"/><text x=\"240.0\" y=\"256.0\" text-anchor=\"middle\" class=\"b tbad\">Parathormon ↑</text><text x=\"240.0\" y=\"271.0\" text-anchor=\"middle\" class=\"sm\">Nebenschilddrüse schlägt Alarm</text><path class=\"ln\" d=\"M240 286 L240 310\"/><path class=\"ln\" d=\"M243.4 303.9 L240 310 L236.6 303.9\"/><rect class=\"fbad\" x=\"135\" y=\"314\" width=\"210\" height=\"46\" rx=\"6\"/><text x=\"240.0\" y=\"334.0\" text-anchor=\"middle\" class=\"b tbad\">Knochen wird abgebaut</text><text x=\"240.0\" y=\"349.0\" text-anchor=\"middle\" class=\"sm\">gibt Calcium und Phosphat ab</text><path class=\"bad dash\" d=\"M20 104 H8 V337 H27\"/><rect class=\"fbad\" x=\"28\" y=\"314\" width=\"92\" height=\"46\" rx=\"6\"/><text x=\"74.0\" y=\"334.0\" text-anchor=\"middle\" class=\"b tbad\">Gefäße</text><text x=\"74.0\" y=\"349.0\" text-anchor=\"middle\" class=\"sm\">verkalken</text><path class=\"bad dash\" d=\"M131 337 H124\"/></svg>"}
  ],
  notes: {
    'ESC': 'European Society of Cardiology: europäische Fachgesellschaft für Herzkrankheiten, gibt Leitlinien heraus.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit: Nierenschaden oder eGFR < 60 länger als 3 Monate. Der englische Begriff hat die alte Bezeichnung „chronische Niereninsuffizienz“ weitgehend ersetzt.',
    'eGFR': 'Geschätzte (estimated) glomeruläre Filtrationsrate, aus Kreatinin (± Cystatin C), Alter und Geschlecht berechnet. Grundlage für die Stadien G1–G5 und für Dosisanpassungen.',
    'GFR': 'Glomeruläre Filtrationsrate: Plasmamenge, die die Nieren pro Minute filtern – das Hauptmaß der Nierenfunktion.',
    'KDIGO': 'Kidney Disease: Improving Global Outcomes – internationale Leitliniengruppe der Nephrologie. Von ihr stammen die Stadien nach GFR (G) und Albuminurie (A).',
    'ADPKD': 'Autosomal-dominante polyzystische Nierenerkrankung (Zystennieren): erblich, beide Nieren werden durch wachsende Zysten groß und verlieren langsam ihre Funktion.',
    'harnpflichtige Substanzen': 'Stoffe, die praktisch nur über die Niere ausgeschieden werden können (z. B. Harnstoff, Kreatinin, Harnsäure). Versagt die Niere, stauen sie sich im Blut an – Urämie.',
    'EPO': 'Erythropoetin: Hormon aus der Niere, das im Knochenmark die Bildung roter Blutkörperchen anregt. Fehlt es bei CKD, entsteht die renale Anämie.',
    '„Heatmap“': 'Farbige KDIGO-Tabelle aus GFR-Stadium und Albuminurie-Stufe: grün = niedriges, rot = sehr hohes Risiko. Sie zeigt, dass beide Werte zusammen über Prognose und Kontrollabstand entscheiden.',
    'Retention': 'Rückhalt harnpflichtiger Stoffe im Blut, weil die Niere sie nicht mehr ausscheidet. „Retentionswerte“ sind vor allem Kreatinin und Harnstoff.',
    'Urämie': '„Harnvergiftung“: Vergiftung des Körpers durch nicht ausgeschiedene Stoffwechselprodukte bei schwerem Nierenversagen. Sie betrifft fast alle Organe (Gehirn, Herzbeutel, Haut, Blutgerinnung).',
    'Foetor uraemicus': 'Urin- bzw. ammoniakartiger Mundgeruch bei Urämie, weil Harnstoff im Speichel zu Ammoniak abgebaut wird.',
    'Café-au-lait-Hautkolorit': 'Gelblich-graubraune Hautfarbe bei Urämie – aus Blässe (Anämie) und eingelagerten Stoffwechselprodukten (Urochrome).',
    'normochrom, normozytär': 'Die roten Blutkörperchen haben normale Größe (MCV) und normalen Farbstoffgehalt (MCH) – es sind nur zu wenige. Typisch für eine Bildungsstörung wie bei EPO-Mangel.',
    'CKD-MBD': 'Chronic Kidney Disease – Mineral and Bone Disorder: Störung von Calcium, Phosphat, PTH und Vitamin D bei CKD, mit Knochenschaden und Gefäßverkalkung. Früherer Name: renale Osteopathie.',
    'sekundärer Hyperparathyreoidismus': 'Die Nebenschilddrüsen sind selbst gesund, arbeiten aber übermäßig, weil das Calcium im Blut zu niedrig und das Phosphat zu hoch ist. Folge: Knochen wird abgebaut.',
    'BGA': 'Blutgasanalyse: misst pH, pCO₂, pO₂ und Bicarbonat. Bei CKD vor allem wichtig, um die metabolische Azidose zu erkennen.',
    'PTH': 'Parathormon aus den Nebenschilddrüsen. Es hebt das Calcium im Blut (holt es aus dem Knochen) und fördert die Phosphatausscheidung – bei CKD dauerhaft erhöht.',
    '25-OH-Vitamin D': 'Speicherform des Vitamin D aus der Leber. Sie zeigt, ob genug Vitamin D vorhanden ist; die Niere macht daraus erst die aktive Form Calcitriol.',
    'ESH': 'European Society of Hypertension: europäische Fachgesellschaft, deren Leitlinie 2023 die Blutdruckziele vorgibt.',
    'ACE-Hemmer': 'Hemmen das Angiotensin-Converting-Enzym (ACE) und damit die Bildung von Angiotensin II. Sie senken den Druck im Glomerulus und so die Eiweißausscheidung – Schutz der Niere.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane): blockieren direkt den Angiotensin-II-Rezeptor. Gleiche Nierenschutzwirkung wie ACE-Hemmer, ohne Reizhusten; nicht mit ihnen kombinieren.',
    'Kreatininanstieg bis 30 % tolerieren': 'ACE-Hemmer/ARB senken den Filterdruck – das Kreatinin steigt anfangs etwas an. Das ist ein erwünschter Effekt (Entlastung der Glomeruli), kein Schaden; erst ein stärkerer Anstieg spricht für ein Problem (z. B. Nierenarterienstenose).',
    'SGLT2-Hemmer': 'Gliflozine (z. B. Dapagliflozin): hemmen die Zuckerrückresorption im Tubulus. Sie senken den Druck im Glomerulus und bremsen den Nierenfunktionsverlust – auch ohne Diabetes.',
    'SGLT2': 'Natrium-Glucose-Cotransporter 2 im proximalen Tubulus; holt den meisten gefilterten Zucker ins Blut zurück. Angriffsort der Gliflozine.',
    'MRA': 'Mineralokortikoid-Rezeptor-Antagonist: blockiert die Wirkung von Aldosteron. Finerenon ist eine nichtsteroidale Form, die Niere und Herz bei Typ-2-Diabetes schützt; Nebenwirkung Hyperkaliämie.',
    'GLP-1': 'Glucagon-like Peptide 1: Darmhormon, das Insulin freisetzt und satt macht. GLP-1-Rezeptoragonisten (z. B. Semaglutid) senken Zucker, Gewicht und kardiovaskuläres Risiko.',
    'NSAR': 'Nichtsteroidale Antirheumatika (z. B. Ibuprofen, Diclofenac): drosseln über Prostaglandinhemmung die Nierendurchblutung und sind daher für kranke Nieren gefährlich.',
    'Nephrotoxine': 'Stoffe, die die Niere schädigen – z. B. NSAR, jodhaltiges Kontrastmittel, Aminoglykoside. Bei CKD möglichst meiden.',
    'ESA': 'Erythropoese-stimulierende Agenzien: künstliches Erythropoetin oder Abwandlungen (z. B. Darbepoetin), die die Blutbildung anregen. Ersatz für das fehlende Nieren-EPO.',
    'HIF-PH-Hemmer': 'Hypoxie-induzierbarer-Faktor-Prolylhydroxylase-Hemmer (z. B. Roxadustat), Tabletten: Sie täuschen dem Körper Sauerstoffmangel vor, sodass er selbst mehr EPO bildet.',
    'Phosphatbinder': 'Mittel, die zu den Mahlzeiten genommen werden und das Phosphat der Nahrung im Darm binden, damit es nicht ins Blut kommt.',
    'Calcimimetika': 'Medikamente (Cinacalcet), die den Calcium-Sensor der Nebenschilddrüse empfindlicher machen. Die Drüse „glaubt“, es sei genug Calcium da, und bildet weniger PTH.',
    'Cimino-Fistel': 'Operative Verbindung zwischen einer Arterie und einer Vene am Unterarm. Die Vene wird dadurch dick und kräftig, sodass sie bei der Dialyse oft punktiert werden kann. Sie braucht Wochen zur Reifung – darum früh anlegen.',
    'präemptiv': '„Vorbeugend, zuvorkommend“: Transplantation, bevor überhaupt eine Dialyse nötig wurde – mit dem besten Langzeitergebnis.',
    'ABO': 'Das AB0-Blutgruppensystem. Spender und Empfänger müssen zueinander passen, sonst wird die Niere durch vorhandene Antikörper sofort abgestoßen (Ausnahme: spezielle Vorbehandlung bei Lebendspende).',
    'HLA': 'Humane Leukozyten-Antigene: Gewebemerkmale auf den Zellen, die das Immunsystem als „eigen“ oder „fremd“ erkennt. Je besser sie übereinstimmen, desto seltener die Abstoßung.',
    'Crossmatch': 'Kreuzprobe vor der Transplantation: Serum des Empfängers wird mit Lymphozyten des Spenders gemischt. Reagiert es, hat der Empfänger schon Antikörper gegen den Spender – dann keine Transplantation.',
    'Calcineurinhemmer': 'Immunsuppressiva wie Tacrolimus oder Ciclosporin: Sie blockieren ein Enzym, das T-Zellen zum Angriff brauchen. Wirkspiegel kontrollieren – sie sind selbst nephrotoxisch.',
    'Eurotransplant': 'Gemeinnützige Stiftung, die Spenderorgane für Deutschland und mehrere Nachbarländer nach festen Regeln (Dringlichkeit, Wartezeit, Gewebeübereinstimmung) zuteilt.',
    'CKD-EPI': 'CKD Epidemiology Collaboration: Name der heute empfohlenen Formel, mit der das Labor aus dem Kreatinin (± Cystatin C) die eGFR berechnet.',
    'AEIOU': 'Merkwort für die Notfall-Dialyse: Azidose, Elektrolyte (Kalium), Intoxikation, Overload (Überwässerung), Urämie – jeweils wenn Medikamente nicht ausreichen.',
    'CT': 'Computertomographie: Schichtbilder mit Röntgenstrahlen, oft mit jodhaltigem Kontrastmittel. Bei schlechter Nierenfunktion wägt man den Nutzen ab.',
    'DEGAM': 'Deutsche Gesellschaft für Allgemeinmedizin und Familienmedizin: gibt Leitlinien für die Hausarztpraxis heraus, auch die deutsche S3-Leitlinie zur chronischen Nierenkrankheit.',
    'EKG': 'Elektrokardiogramm: zeichnet die Herzströme auf. Bei hohem Kalium sieht man spitze T-Wellen, später breite QRS-Komplexe.',
    'HIV': 'Humanes Immundefizienz-Virus. Es kann den Nierenfilter direkt schädigen, deshalb gehört der Test bei unklarer Nierenkrankheit dazu (mit Einwilligung).',
    'HbA1c': 'Zuckerbeladenes Hämoglobin: zeigt den mittleren Blutzucker der letzten 8–12 Wochen. Bei CKD mit Anämie oder EPO-Therapie kann der Wert falsch niedrig sein.',
    'IE': 'Internationale Einheiten: Maß für die Wirkung, z. B. bei Insulin. Im Klartext „Einheiten“ schreiben, damit niemand IE falsch liest.',
    'MCV': 'Mittleres Zellvolumen der Erythrozyten. Normal bei renaler Anämie, niedrig bei ausgeprägtem Eisenmangel.',
    'QRS': 'Teil des EKGs, der die Erregung der Herzkammern zeigt. Verbreitert er sich bei hohem Kalium, droht ein Herzstillstand.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen für Deutschland heraus.',
    'Cystatin C': 'Kleines Eiweiß, das alle Körperzellen bilden und die Niere filtert. Es hängt kaum von der Muskelmasse ab und ergänzt das Kreatinin bei sehr viel oder wenig Muskeln.',
    'Transferrinsättigung': 'Anteil des Transport-Eiweißes Transferrin, der mit Eisen beladen ist. Unter 20 % fehlt dem Knochenmark verfügbares Eisen.',
    'Flattertremor': 'Bei ausgestreckten Armen und überstreckten Händen fallen die Hände immer wieder kurz ab (Asterixis). Zeichen einer Hirnstörung durch Giftstoffe, z. B. bei Urämie oder Leberversagen.',
    'urämische Perikarditis': 'Entzündung des Herzbeutels durch Urämiegifte. Zeichen: Schmerz im Liegen, Reibegeräusch. Es droht ein Erguss mit Tamponade – Grund für eine rasche Dialyse.',
    'Nierenarterienstenose': 'Verengte Nierenarterie. Der Filterdruck hängt dann von Angiotensin II ab; blockiert man es mit einem ACE-Hemmer, fällt die Filterleistung stark.',
    'Finerenon': 'Nichtsteroidaler Gegenspieler des Aldosteron-Rezeptors. Bremst bei Typ-2-Diabetes mit Albuminurie Entzündung und Vernarbung der Niere; Hauptrisiko ist hohes Kalium. In Deutschland seit 15.12.2026 nicht mehr im Handel (Streit um den Preis).',
    'Angioödem': 'Plötzliche Schwellung von Lippen, Zunge oder Kehlkopf, bei ACE-Hemmern durch Bradykinin. Lebensgefährlich; danach nie wieder ACE-Hemmer.',
    'Sevelamer': 'Calciumfreier Phosphatbinder. Er hält Phosphat aus dem Essen im Darm fest und wirkt deshalb nur, wenn man ihn zur Mahlzeit nimmt.',
    'Darbepoetin': 'Länger wirkendes, künstlich hergestelltes Erythropoetin. Nebenwirkungen: Blutdruckanstieg und Thrombosen, besonders bei zu hohem Hb.',
    'Shuntarm': 'Arm mit der operativen Verbindung von Arterie und Vene für die Hämodialyse. Druck oder Stiche können den Shunt verschließen.'
  },
  flashcards: [
    { q: 'Wann liegt nach KDIGO eine chronische Nierenkrankheit (CKD) vor?', a: 'Strukturelle/funktionelle Nierenauffälligkeit > 3 Monate, z. B. eGFR < 60 oder Albuminurie ≥ 30 mg/g.' },
    { q: 'Was ist die häufigste Ursache der terminalen Niereninsuffizienz?', a: 'Diabetische Nephropathie.' },
    { q: 'Welche GFR entspricht dem Stadium G3b der chronischen Nierenkrankheit?', a: '30–44 ml/min/1,73 m².' },
    { q: 'Ab welcher eGFR darf man bei chronischer Nierenkrankheit einen SGLT2-Hemmer beginnen?', a: 'eGFR ≥ 20 ml/min/1,73 m².' },
    { q: 'Welchen Kreatininanstieg toleriert man nach Beginn eines ACE-Hemmers oder Sartans?', a: 'Bis ca. 30 %.' },
    { q: 'Welchen Hb-Zielwert hat die Therapie mit Erythropoese-stimulierenden Agenzien (ESA) bei renaler Anämie?', a: 'Ca. 10–11,5 g/dl, nicht darüber (ab 13 g/dl mehr Schlaganfälle).' },
    { q: 'Wie entsteht der sekundäre Hyperparathyreoidismus bei chronischer Nierenkrankheit?', a: 'Phosphat ↑ und Calcitriol ↓ → Calcium ↓ → PTH ↑.' },
    { q: 'Welche Form der Anämie ist typisch für die chronische Nierenkrankheit, und warum?', a: 'Normochrome, normozytäre Anämie, weil Erythropoetin (EPO) fehlt.' },
    { q: 'Welche Nierenersatztherapie hat die beste Prognose?', a: 'Nierentransplantation.' },
    { q: 'Ab welcher eGFR muss man Metformin absetzen?', a: 'Bei eGFR < 30 ml/min/1,73 m².' },
    { q: 'Ein gesunder Bodybuilder hat ein Kreatinin von 1,6 mg/dl. Was bedeutet das?', a: 'Meist ohne Krankheitswert (hohe Muskelmasse); ggf. Cystatin C bestimmen.' },
    { q: 'Welche drei Medikamente gehören zur Standard-Immunsuppression nach Nierentransplantation?', a: 'Calcineurinhemmer (Tacrolimus) + Mycophenolat + Glukokortikoid.' },
    { q: 'Warum schreitet eine chronische Nierenkrankheit oft fort, obwohl die erste Ursache behandelt ist?', a: 'Die übrigen Nephrone müssen mehr filtern, der Druck in ihnen steigt, sie vernarben ebenfalls.' },
    { q: 'Was spricht für chronisches statt akutes Nierenversagen?', a: 'Alte erhöhte Kreatininwerte, kleine Nieren mit dünner Rinde, hohes Parathormon.' },
    { q: 'Bei welchen Ursachen sind die Nieren trotz CKD normal groß oder groß?', a: 'Diabetes, Amyloidose, Zystennieren.' },
    { q: 'Wann überweist der Hausarzt einen Patienten mit chronischer Nierenkrankheit zur Nephrologie?', a: 'eGFR < 30; bei 30–60 zusätzlich Albuminurie ab A2, ungeklärte Hämaturie, Hypertonie trotz 3 Mitteln oder auffällige Sonographie.' },
    { q: 'Welcher Schritt kommt bei renaler Anämie, bevor man Erythropoese-stimulierende Agenzien (ESA) gibt?', a: 'Eisenstatus (Ferritin, Transferrinsättigung) prüfen, Eisen auffüllen, Blutungsquelle suchen.' },
    { q: 'Welche Medikamente pausiert ein Patient mit chronischer Nierenkrankheit bei starkem Durchfall?', a: 'ACE-Hemmer/Sartan, Diuretika, Metformin, SGLT2-Hemmer – bis er wieder normal isst und trinkt.' },
    { q: 'Warum sinkt bei fortgeschrittener chronischer Nierenkrankheit der Insulinbedarf?', a: 'Die Niere baut Insulin langsamer ab, es wirkt länger: Gefahr der Unterzuckerung.' },
    { q: 'Was ist am Shuntarm eines Dialysepatienten verboten?', a: 'Blutdruckmessung, Blutabnahme, Infusion, einschnürende Verbände.' }
  ],

  pruefung: [
    { q: 'Bei einem 62-jährigen Typ-2-Diabetiker fällt eine eGFR von 42 und ein Albumin-Kreatinin-Quotient von 450 mg/g auf. Wie gehen Sie vor?', a: 'Ich bestätige zunächst, dass der Befund seit mehr als drei Monaten besteht, dann liegt eine chronische Nierenkrankheit G3b A3 vor, am ehesten eine diabetische Nephropathie. Ich untersuche Urinsediment und Nierensonographie und prüfe Elektrolyte, BGA, Blutbild, Calcium, Phosphat und PTH. Therapeutisch setze ich einen ACE-Hemmer oder ARB bis zur Maximaldosis ein, dazu einen SGLT2-Hemmer und bei Typ-2-Diabetes gegebenenfalls einen GLP-1-Rezeptoragonisten. Finerenon ist in Deutschland seit Dezember 2026 nicht mehr im Handel. Blutdruckziel ist unter 130/80 mmHg, dazu ein Statin, Rauchstopp und Anpassung aller Medikamente an die Nierenfunktion. Wegen der Albuminurie A3 binde ich einen Nephrologen ein.' },
    { q: 'Welche Laborveränderungen erwarten Sie bei fortgeschrittener Niereninsuffizienz?', a: 'Kreatinin und Harnstoff sind erhöht, die eGFR erniedrigt. Typisch sind Hyperkaliämie, Hyperphosphatämie, Hypokalzämie und ein erhöhtes Parathormon im Sinne eines sekundären Hyperparathyreoidismus. In der Blutgasanalyse zeigt sich eine metabolische Azidose mit niedrigem Bicarbonat. Im Blutbild findet sich eine normochrome, normozytäre Anämie durch Erythropoetinmangel. Häufig ist auch die Harnsäure erhöht.' },
    { q: 'Wann besteht bei chronischer Niereninsuffizienz die Indikation zur Dialyse?', a: 'Die Indikation stelle ich nicht allein nach einem GFR-Wert, sondern nach Symptomen und Komplikationen. Dazu gehören therapieresistente Überwässerung mit Lungenödem, therapieresistente Hyperkaliämie oder schwere metabolische Azidose sowie urämische Symptome wie Perikarditis, Enzephalopathie, Übelkeit und Gewichtsverlust. Meist ist das bei einer eGFR zwischen 5 und 10 ml/min der Fall. Rechtzeitig, also bereits im Stadium G4 und spätestens bei einer eGFR von 15 bis 20, sollte der Patient über Hämodialyse, Peritonealdialyse und Transplantation aufgeklärt und ein Shunt angelegt werden.' },
    { q: 'Ein 74-jähriger Typ-2-Diabetiker hat Kreatinin 4,1 mg/dl, Harnstoff 180 mg/dl, Hb 9 g/dl, Kalium 5,5 mmol/l, Pruritus, Foetor und Belastungsdyspnoe. Was liegt vor und wie behandeln Sie?', a: 'Es handelt sich am ehesten um eine fortgeschrittene diabetische Nephropathie mit Urämiezeichen, also CKD Stadium G4 bis G5, mit renaler Anämie, Hyperkaliämie und Überwässerung. Ich prüfe sofort, ob eine dringliche Dialyseindikation besteht, etwa Lungenödem, therapieresistente Hyperkaliämie, schwere Azidose oder Perikarditis. Konservativ senke ich den Blutdruck unter 130/80 mmHg, gebe Schleifendiuretika gegen die Überwässerung, behandle Kalium und Azidose, gleiche Eisen aus und setze bei Bedarf Erythropoetin ein. Metformin setze ich ab und passe alle Medikamente an. Parallel kläre ich den Patienten über Dialyseverfahren und Transplantation auf und lasse rechtzeitig einen Shunt anlegen.' },
    { q: 'Sie beginnen Ramipril bei CKD mit Albuminurie. Nach zwei Wochen ist das Kreatinin von 1,8 auf 2,2 mg/dl gestiegen, Kalium 4,9 mmol/l. Was tun Sie und warum?', a: 'Der Anstieg beträgt etwa 22 Prozent und liegt damit unter der Grenze von 30 Prozent. Ich setze Ramipril deshalb nicht ab. Der ACE-Hemmer erweitert das abführende Gefäß des Glomerulus, der Filterdruck sinkt, und genau das schützt die Niere auf Dauer. Ich prüfe trotzdem Blutdruck, Volumenstatus und ob der Patient NSAR einnimmt. Kreatinin und Kalium kontrolliere ich in ein bis zwei Wochen erneut. Bei mehr als 30 Prozent Anstieg oder nicht beherrschbarer Hyperkaliämie reduziere oder pausiere ich das Mittel und suche nach Volumenmangel und Nierenarterienstenose.' },
    { q: 'Klären Sie einen Patienten mit CKD G4 über die Möglichkeiten des Nierenersatzes auf.', a: 'Ich sage: „Ihre Nieren arbeiten noch mit etwa einem Fünftel der Kraft. Heute brauchen Sie keine Dialyse, aber wir möchten in Ruhe planen.“ „Am besten ist für viele Menschen eine Transplantation, auch von einem lebenden Spender und manchmal schon vor der Dialyse.“ „Bei der Blutwäsche, der Hämodialyse, kommen Sie meist dreimal pro Woche für vier bis fünf Stunden ins Zentrum; dafür legen wir vorher am Arm einen Shunt an.“ „Bei der Bauchfelldialyse wechseln Sie die Flüssigkeit im Bauch selbst zu Hause.“ Ich erwähne auch, dass eine Behandlung ohne Dialyse mit guter Linderung möglich ist. Dann frage ich nach Alltag, Beruf und Ängsten, lasse ihn das Wichtigste wiederholen und dokumentiere das Gespräch.' }
  ],

  mcqs: [
    { q: 'Welche Maßnahme bremst eine chronische Nierenkrankheit (CKD) mit Albuminurie ohne Diabetes nachweislich zusätzlich zum ACE-Hemmer?', options: ['Eiweißreiche Kost', 'SGLT2-Hemmer', 'Kombination ACE-Hemmer + ARB', 'Calciumcarbonat'], answer: 1, explain: 'A falsch: eher schädlich, empfohlen sind ca. 0,8 g/kg/d. B richtig: Dapagliflozin/Empagliflozin senken Progression und Mortalität. C falsch: Doppelblockade erhöht Hyperkaliämie und ANV ohne Nutzen. D falsch: Phosphatbinder, kein Progressionsschutz.' },
    { q: 'Eine 70-Jährige hat Kreatinin 3,2 mg/dl. Alte Werte sind nicht bekannt. Was ist der wichtigste erste Schritt?', options: ['Shunt-Anlage planen', 'Kalium, EKG und Sonographie, dazu Vorwerte anfordern; bis dahin wie akutes Nierenversagen behandeln', 'Kontrolle in 3 Monaten', 'Erythropoetin beginnen', 'Sofortige Nierenbiopsie'], answer: 1, explain: 'B richtig: Ein akutes, oft heilbares Nierenversagen und eine gefährliche Hyperkaliämie dürfen nicht übersehen werden. A falsch: Chronisch und fortgeschritten ist noch nicht bewiesen. C falsch: Die 3-Monats-Regel gilt für stabile, leichte Befunde, nicht für diesen Wert. D falsch: Es gibt keine Angabe zu Hb und Eisen. E falsch: Erst Harnstau ausschließen und Basisdaten sammeln. Merkhilfe: Unbekannt heißt akut, bis alte Werte vorliegen.' },
    { q: 'Ein Patient mit chronischer Nierenkrankheit (CKD) G4 hat Hb 8,9 g/dl, MCV 82 fl, Ferritin 38 µg/l und Transferrinsättigung 12 %. Was tun Sie zuerst?', options: ['Darbepoetin allein', 'Eisen geben und nach einer Blutungsquelle suchen', 'Bluttransfusion', 'HIF-PH-Hemmer', 'Abwarten'], answer: 1, explain: 'B richtig: Es besteht ein klarer Eisenmangel; ohne Eisen wirken ESA schlecht, und die Ursache kann eine Magen-Darm-Blutung sein. A falsch: ESA erst nach dem Auffüllen der Speicher. C falsch: ohne Kreislaufprobleme nicht nötig; Transfusionen fördern Antikörper, die eine Transplantation erschweren. D falsch: Zweite Wahl und ebenfalls erst nach Eisen. E falsch: Die Ursache kann ein Tumor sein. Merkhilfe: Erst Baumaterial (Eisen), dann Bauauftrag (EPO).' },
    { q: 'Ein 59-Jähriger mit CKD G3b A3 ohne Diabetes nimmt Ramipril in höchster verträglicher Dosis. Blutdruck 126/76 mmHg. Welche Ergänzung ist am besten belegt?', options: ['Candesartan', 'Dapagliflozin 10 mg', 'Ibuprofen gegen Entzündung', 'Eiweißreiche Diät', 'Digitoxin'], answer: 1, explain: 'B richtig: SGLT2-Hemmer bremsen den Verlust der Nierenfunktion auch ohne Diabetes; Beginn ab eGFR 20. A falsch: Doppelte RAAS-Blockade führt zu Hyperkaliämie und Nierenversagen. C falsch: NSAR schaden der Niere. D falsch: Viel Eiweiß belastet den Filter; empfohlen sind etwa 0,8 g/kg am Tag. E falsch: kein Nierenschutz. Merkhilfe: „Flozin für den Filter“.' },
    { q: 'Ein Dialysepatient ist schwach, Puls 40/min. Das EKG zeigt breite QRS-Komplexe und spitze T-Wellen. Was ist die erste Maßnahme?', options: ['Laborwert abwarten', 'Kaliumbinder oral', 'Calciumgluconat i. v.', 'Betablocker', 'Dialyse ohne vorherige Medikamente'], answer: 2, explain: 'C richtig: Calcium schützt den Herzmuskel in Minuten. Danach folgen Insulin mit Glucose und Dialyse. A falsch: Das EKG genügt, Warten kann zum Herzstillstand führen. B falsch: wirkt erst nach Stunden. D falsch: bremst das Herz weiter und kann Kalium erhöhen. E falsch: Die Dialyse entfernt das Kalium, ist aber nicht in Minuten bereit. Merkhilfe: Calcium schützt, Insulin schiebt, Dialyse schafft raus.' },
    { q: 'Welche Konstellation passt zum sekundären Hyperparathyreoidismus bei CKD?', options: ['Calcium ↑, Phosphat ↓, Parathormon ↑', 'Calcium ↓, Phosphat ↑, Parathormon ↑', 'Calcium ↑, Phosphat ↑, Parathormon ↓', 'Calcium ↓, Phosphat ↑, Parathormon ↓'], answer: 1, explain: 'B richtig: Phosphat bleibt im Körper, Calcitriol fehlt, Calcium sinkt, die Nebenschilddrüse antwortet mit mehr Parathormon. A falsch: So sieht der primäre Hyperparathyreoidismus aus (Adenom). C falsch: spricht für Vitamin-D-Überdosierung. D falsch: passt zum Hypoparathyreoidismus, zum Beispiel nach Schilddrüsenoperation. Merkhilfe: Sekundär = die Drüse reagiert nur auf zu wenig Calcium.' }
  ],
  fall: {
    titel: 'Knieschmerzen, Ibuprofen und ein Kalium von 5,8',
    grund: 'Herr M., 66 Jahre, wird vom Hausarzt in die Notaufnahme geschickt: Kreatinin 2,6 mg/dl, Kalium 5,8 mmol/l, zunehmende Beinödeme.',
    anamnese: 'In der Triage meldet die Pflege „Kalium erhöht“ und schreibt sofort ein EKG. „Was hat sich in den letzten Wochen verändert?“ – die Beine seien dick, beim Treppensteigen werde die Luft knapp. „Haben Sie alte Laborwerte?“ – der Hausarzt faxt: Kreatinin 1,7 vor 14 Monaten, 1,9 vor 8 Monaten. „Nehmen Sie Schmerzmittel?“ – seit drei Wochen Ibuprofen 3 × 600 mg wegen Knieschmerzen, rezeptfrei gekauft. „War der Stuhl schwarz?“ – nein. „Wie viel Urin lassen Sie?“ – wie sonst, er schäume. „Juckt die Haut, ist Ihnen übel?“ – nein. Typ-2-Diabetes seit 18 Jahren, Hypertonie. Ramipril 5 mg, Metformin 2 × 1000 mg, Amlodipin 5 mg. Keine Nierenkrankheit in der Familie.',
    befunde: 'Blutdruck 168/94 mmHg, Puls 82/min regelmäßig, Temperatur 36,6 °C, Atemfrequenz 18/min, SpO₂ 95 %. Gewicht 94 kg, vier Kilogramm mehr als vor einem Monat. Eindrückbare Ödeme bis zum Knie, feine Rasselgeräusche unten beidseits. Kein Perikardreiben, wach, kein Flattertremor. Vibrationsempfinden an den Füßen vermindert. Blase nicht tastbar.',
    diagnostik: 'EKG: Sinusrhythmus, keine spitzen T-Wellen, QRS schmal. Kontrolle ohne Hämolyse: Kalium 5,7 mmol/l, Kreatinin 2,6 mg/dl, eGFR 25 ml/min/1,73 m², Harnstoff 118 mg/dl, Bicarbonat 19 mmol/l, pH 7,33. Hb 10,2 g/dl, MCV 84 fl, Ferritin 62 µg/l, Transferrinsättigung 14 %. Phosphat 1,6 mmol/l, Calcium 2,15 mmol/l, Parathormon erhöht, HbA1c 8,1 %. Albumin-Kreatinin-Quotient 620 mg/g; Sediment ohne Akanthozyten. Sonographie: Nieren je 11 cm, Rinde echoreich, kein Harnstau. Röntgen-Thorax: leichte Stauung.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 66 Jahre, vorstellen, der mit zunehmenden Beinödemen, Belastungsdyspnoe und einer Hyperkaliämie von 5,8 mmol/l zugewiesen wurde. Seit drei Wochen nimmt er hoch dosiert Ibuprofen. An Vorerkrankungen bestehen ein Typ-2-Diabetes seit 18 Jahren und eine arterielle Hypertonie. Das Kreatinin lag schon vor 14 Monaten bei 1,7 mg/dl und beträgt jetzt 2,6 mg/dl. In der Untersuchung finden sich 168/94 mmHg, Unterschenkelödeme und basale Rasselgeräusche. Das EKG ist unauffällig, sonographisch besteht kein Harnstau, die Albuminurie liegt bei 620 mg/g. Meine Verdachtsdiagnose ist eine akute Verschlechterung einer chronischen Nierenkrankheit durch Ibuprofen bei diabetischer Nephropathie. Ich habe Ibuprofen abgesetzt und schlage Überwachung, ein Schleifendiuretikum und ein nephrologisches Konsil vor.',
      diagnose: 'Akute Verschlechterung einer chronischen Nierenkrankheit durch NSAR bei wahrscheinlich diabetischer Nephropathie (zuvor G3b, Albuminurie A3), mit Überwässerung, Hyperkaliämie, milder Azidose und Anämie mit Eisenmangel.',
      ddx: 'Reines akutes Nierenversagen (Vorwerte schon erhöht); Harnstau (Sonographie unauffällig); Glomerulonephritis (keine Akanthozyten; bei weiterem Anstieg Biopsie prüfen); Nierenarterienstenose (Kreatinin unter Ramipril lange stabil; Duplex bei schwer einstellbarem Blutdruck); Herzinsuffizienz als Ursache der Ödeme (BNP und Echokardiographie ergänzen).',
      vorgehen: 'Befund → Interpretation: Kalium 5,7 ist gefährlich, aber das EKG ist normal. Deshalb kein Calcium, sondern Monitor, Auslöser stoppen und Kontrolle nach 4 Stunden. Sie rufen den Oberarzt an: „Akut auf chronisch durch Ibuprofen, Kalium 5,7 ohne EKG-Zeichen, überwässert, Urin läuft, keine Dialyseindikation.“ Ibuprofen wird dauerhaft gestrichen, Metformin und Ramipril werden pausiert. Eine Infusion wäre falsch, denn er hat zu viel Wasser. Auf Station: täglich wiegen, Ein- und Ausfuhr, täglich Kalium und Kreatinin. Konsile: Nephrologie, Augenarzt (Netzhautschaden stützt die diabetische Ursache). Wegen Eisenmangel und Ibuprofen planen Sie eine Magen- und Darmspiegelung. Das Gespräch über rezeptfreie Schmerzmittel dokumentieren Sie.',
      therapie: 'Furosemid 40 mg i. v., danach Torasemid 20 mg morgens; Ziel 0,5–1 kg Gewichtsverlust pro Tag. Natrium-Zirkonium-Cyclosilikat 3 × 10 g für höchstens 72 Stunden, kaliumarme Kost. Blutzucker vorübergehend mit Insulin in vorsichtiger Dosis, weil es bei CKD länger wirkt. Eisen i. v. gegen den Eisenmangel. Knie: Paracetamol und Physiotherapie. Verlauf: nach 6 Tagen Kreatinin 2,1 mg/dl, eGFR 32, Kalium 4,6 mmol/l, 5 kg leichter. Ramipril wird mit 2,5 mg neu begonnen, Kontrolle in 1–2 Wochen. Danach folgen Dapagliflozin 10 mg und Atorvastatin 20 mg, Metformin höchstens 2 × 500 mg, wenn die eGFR stabil über 30 bleibt. Finerenon wäre bei Albuminurie eine Option, ist aber in Deutschland seit Dezember 2026 nicht mehr im Handel; über einen GLP-1-Rezeptoragonisten entscheidet die Nephrologie. Im Arztbrief: „CKD G3b A3, keine NSAR, Kalium und Kreatinin in einer Woche, Nephrologie in 4 Wochen.“'
    }
  }
});
