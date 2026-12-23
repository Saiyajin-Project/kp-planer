STUDY_CONTENT.add({
  units: ['elektrolyte'],
  title: 'Elektrolytstörungen (Natrium, Kalium, Calcium) und Exsikkose',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'European Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia (ESE/ESICM/ERBP 2014)',
    'ERC-Leitlinien Kreislaufstillstand unter besonderen Umständen – Hyper-/Hypokaliämie (European Resuscitation Council 2021, neu gefasst 2025)',
    'Resuscitation Council UK: Special Circumstances Guidelines (Großbritannien 2025; ergänzend zu den Dosen bei Hyperkaliämie)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI/AWMF 2020; Gültigkeit 2025 abgelaufen)'
  ],
  sources: ['Amboss-Zusammenfassung S. 184–188', '444 S. 471–481', 'Innere Medizin in Frage und Antwort S. 58–59', 'Lehrbuch KP Medizin S. 197–198, 210–211, 239', 'Last Minute Pharmakologie S. 123', 'Medikamentenprofile S. 3–8, 16'],

  lecture: [
    { h: '1. Einführung', html: `<p>Das Labor ruft an: „Kalium 6,9 bei Ihrem Patienten.“ Er liest gerade Zeitung. Trotzdem kann sein Herz in Minuten stehen bleiben.</p>
<table><tr><th>Stoff</th><th>Normal (mmol/l)</th><th>Hauptgefahr</th></tr>
<tr><td>Natrium (Na⁺)</td><td>135–145</td><td>Gehirn: Verwirrtheit, Krampfanfall</td></tr>
<tr><td>Kalium (K⁺)</td><td>3,5–5,0</td><td>Herz: Rhythmusstörung</td></tr>
<tr><td>Calcium (Ca²⁺)</td><td>gesamt 2,2–2,65; ionisiert 1,15–1,35</td><td>Nerv und Muskel: Krampf oder Schwäche</td></tr></table>
<p><b>Exsikkose</b> bedeutet Austrocknung: Dem Körper fehlt Wasser, oft auch Salz.</p>
<p class="kt"><b>Merke:</b> Natrium = Gehirn, Kalium = Herz, Calcium = Nerv und Muskel. Symptome und EKG zählen mehr als die Zahl allein.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Natrium zeigt das Wasser.</b> Es sitzt außerhalb der Zellen und bestimmt dort die Teilchenmenge (Osmolalität). Wasser fließt immer zur höheren Konzentration.</li><li><b>Natrium niedrig</b> → Wasser strömt in die Hirnzellen, sie schwellen. <b>Natrium hoch</b> → Hirnzellen schrumpfen.</li><li><b>ADH</b> hält in der Niere Wasser zurück; <b>Aldosteron</b> hält Natrium zurück und scheidet Kalium aus.</li><li><b>Kalium</b> liegt zu etwa 98 % in den Zellen. Insulin, β2-Mimetika und Alkalose schieben es hinein; Azidose und Zellzerfall bringen es heraus.</li><li><b>Calcium</b> dämpft die Erregbarkeit der Nerven. Fehlt es, feuern sie von selbst.</li></ul>
<p><b>Rechnen:</b> Osmolalität ≈ 2 × Natrium + Glucose + Harnstoff (alles in mmol/l); normal etwa 280–295 mosmol/kg.</p>
<p class="kt"><b>Merke:</b> Eine Natriumstörung ist meist eine Wasserstörung. Eine Kaliumstörung entsteht durch Zufuhr, Ausscheidung oder Verschiebung zwischen Zelle und Blut.</p>` },
    { h: '3. Krankheitsverständnis', html: `<table><tr><th>Störung</th><th>Wie entsteht sie?</th><th>Häufige Ursachen</th></tr>
<tr><td><b>Hyponatriämie</b></td><td>zu viel Wasser im Verhältnis zum Salz</td><td>Thiazide, SIADH, Erbrechen, Herzinsuffizienz, Leberzirrhose</td></tr>
<tr><td><b>Hypernatriämie</b></td><td>Wasser fehlt</td><td>kein Durst oder kein Zugang zu Wasser im Alter, Fieber, Diabetes insipidus</td></tr>
<tr><td><b>Hypokaliämie</b></td><td>Verlust über Darm oder Niere, Verschiebung in die Zelle</td><td>Schleifendiuretika, Thiazide, Erbrechen, Diarrhö, Hyperaldosteronismus</td></tr>
<tr><td><b>Hyperkaliämie</b></td><td>Niere scheidet nicht aus, oder Zellen setzen frei</td><td>Nierenversagen, ACE-Hemmer mit Spironolacton, Azidose, Rhabdomyolyse</td></tr>
<tr><td><b>Hypokalzämie</b></td><td>Parathormon (PTH) oder Vitamin D fehlt</td><td>nach Schilddrüsenoperation, Niereninsuffizienz, Pankreatitis</td></tr>
<tr><td><b>Hyperkalzämie</b></td><td>Knochen gibt zu viel ab</td><td>primärer Hyperparathyreoidismus, Tumor</td></tr></table>
<p><b>Warum ist schnelle Korrektur gefährlich?</b> Das Gehirn passt sich in etwa 48 Stunden an und gibt Teilchen ab. Steigt Natrium danach zu schnell, verlieren die Zellen Wasser, und die Markscheiden im Hirnstamm gehen zugrunde.</p>
<table><tr><th>Exsikkose</th><th>Natrium</th><th>Beispiel</th></tr>
<tr><td>isoton</td><td>normal</td><td>Durchfall, Blutung: Salz und Wasser fehlen gleich</td></tr>
<tr><td>hypoton</td><td>↓</td><td>Durchfall, nur mit Tee ersetzt</td></tr>
<tr><td>hyperton</td><td>↑</td><td>Fieber, alter Mensch trinkt nicht</td></tr></table>
<p class="kt"><b>Merke:</b> Natrium zu schnell hoch → osmotische Demyelinisierung. Natrium zu schnell runter → Hirnödem.</p>
<p class="kt"><b>Merke:</b> Häufigste Auslöser auf Station sind Medikamente: Thiazid → Natrium und Kalium ↓; ACE-Hemmer mit Spironolacton → Kalium ↑.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Störung</th><th>Beschwerden</th><th>Warum?</th></tr>
<tr><td>Natrium ↓</td><td>Übelkeit, Kopfschmerz, Stürze; schwer: Erbrechen, Krampfanfall, Koma</td><td>Hirnzellen schwellen</td></tr>
<tr><td>Natrium ↑</td><td>Durst, Unruhe, Verwirrtheit, Koma</td><td>Hirnzellen schrumpfen</td></tr>
<tr><td>Kalium ↓</td><td>Muskelschwäche, Obstipation, Extrasystolen</td><td>Muskelzellen sind schwerer erregbar</td></tr>
<tr><td>Kalium ↑</td><td>Kribbeln, Schwäche, langsamer Puls; oft gar nichts</td><td>Zellen können sich nicht mehr richtig zurückstellen</td></tr>
<tr><td>Calcium ↓</td><td>Kribbeln um den Mund, Pfötchenstellung, Krampfanfall</td><td>Nerven feuern zu leicht</td></tr>
<tr><td>Calcium ↑</td><td>viel Urin, Durst, Obstipation, Knochenschmerz, Müdigkeit</td><td>Calcium bremst ADH-Wirkung, Darm und Nerven</td></tr>
<tr><td>Exsikkose</td><td>Durst, trockener Mund, wenig dunkler Urin, Schwindel</td><td>Wasser fehlt in Kreislauf und Gewebe</td></tr></table>
<p class="kt"><b>Merke:</b> Hyperkaliämie macht oft keine Beschwerden; das erste Zeichen kann der Herzstillstand sein. Deshalb sofort EKG.</p>
<p class="kt"><b>Merke:</b> Neue Verwirrtheit im Alter: immer Natrium, Calcium, Blutzucker und Hydratation prüfen.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann sind Sie verwirrt oder schwach? Kam es plötzlich?“ (auch Angehörige fragen)</td><td>akut oder chronisch entscheidet über das Tempo der Korrektur</td></tr>
<tr><td>„Haben Sie erbrochen, Durchfall oder Fieber?“</td><td>Verlust von Wasser, Natrium, Kalium</td></tr>
<tr><td>„Wie viel trinken Sie am Tag? Was essen Sie?“</td><td>zu wenig Wasser; oder viel Tee und kaum Salz</td></tr>
<tr><td>„Nehmen Sie Wassertabletten, Blutdruckmittel, Mittel gegen Depression, Abführmittel?“</td><td>Diuretika, ACE-Hemmer, SSRI, Laxanzien</td></tr>
<tr><td>„Nehmen Sie Digitalis?“</td><td>Hypokaliämie macht es giftiger</td></tr>
<tr><td>„Haben Sie Nierenprobleme? Wurden Sie am Hals operiert?“</td><td>Kalium ↑; Calcium ↓</td></tr>
<tr><td>„Haben Sie Gewicht verloren, Husten, Knochenschmerzen?“</td><td>Tumor: SIADH, Hyperkalzämie</td></tr></table>
<p class="kt"><b>Merke:</b> Drei Fragen klären die meisten Fälle: Welche Medikamente? Erbrechen oder Durchfall? Wie viel wird getrunken?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ul><li><b>Bewusstsein:</b> Ort, Zeit, Person fragen; Glasgow Coma Scale notieren.</li><li><b>Zu trocken?</b> Zunge und Achseln anfassen, Halsvenen ansehen, Blutdruck im Liegen und Stehen messen. Hautfalte bei Älteren am Brustbein prüfen, denn am Handrücken steht sie immer.</li><li><b>Zu nass?</b> Knöchelödeme, Rasselgeräusche, Aszites sprechen für die hypervolämische Hyponatriämie.</li><li><b>Kalium:</b> Kraft und Reflexe prüfen, Puls eine Minute tasten, Darmgeräusche hören.</li><li><b>Calcium niedrig:</b> Vor dem Ohr klopfen (Chvostek); Blutdruckmanschette 3 Minuten über den systolischen Druck aufpumpen (Trousseau).</li><li><b>Säugling:</b> Fontanelle, Tränen, Windeln, Gewicht.</li></ul>
<p class="kt"><b>Merke:</b> Bei Hyponatriämie immer den Volumenstatus bestimmen: trocken, normal oder überwässert. Davon hängt die Therapie ab.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Zuerst: Stimmt der Wert?</b> Kalium steigt falsch durch Hämolyse oder langes Stauen, Calcium schwankt mit dem Albumin. Eine Blutgasanalyse bestätigt in Minuten. Bei EKG-Veränderung wartet man nicht.</p>
<p><b>Hyponatriämie in vier Schritten:</b></p>
<ol><li><b>Serumosmolalität:</b> Niedrig = echte Hyponatriämie. Normal oder hoch = Pseudohyponatriämie oder hoher Blutzucker.</li><li><b>Urinosmolalität:</b> bis 100 mosmol/kg = zu viel Wasser getrunken. Darüber wirkt ADH.</li><li><b>Urin-Natrium:</b> bis 30 mmol/l = die Niere spart Salz (Durchfall, Herz, Leber). Darüber: Schritt 4.</li><li><b>Volumen und Medikamente:</b> Diuretikum? Nebenniere, Schilddrüse, Niere normal? Dann erst SIADH.</li></ol>
<table><tr><th>Störung</th><th>EKG</th><th>Weitere Tests</th></tr>
<tr><td>Kalium ↑</td><td>spitze T-Welle → PQ lang, P flach → QRS breit → Sinuswelle</td><td>Kreatinin, Blutgase, CK</td></tr>
<tr><td>Kalium ↓</td><td>T flach, ST-Senkung, U-Welle</td><td>Magnesium, Blutgase, Kalium im Urin; bei Hypertonie Aldosteron/Renin</td></tr>
<tr><td>Calcium ↓</td><td>QT lang</td><td>PTH, Phosphat, Magnesium, Vitamin D, Kreatinin</td></tr>
<tr><td>Calcium ↑</td><td>QT kurz</td><td>PTH: hoch → Nebenschilddrüse; niedrig → Tumorsuche</td></tr></table>
<p>Wichtig: Serum- und Urinproben <b>vor</b> der Infusion abnehmen, weil Kochsalz die Werte verändert. Bei Krampfanfall geht die Behandlung vor.</p>
<p class="kt"><b>Merke:</b> Hyponatriämie: Osmolalität im Serum → Osmolalität im Urin → Natrium im Urin → Volumen. SIADH ist eine Ausschlussdiagnose.</p>
<p class="kt"><b>Merke:</b> EKG: Kalium hoch = T spitz, QRS breit. Kalium niedrig = T flach, U-Welle. Calcium niedrig = QT lang, Calcium hoch = QT kurz.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td>SIADH</td><td>Volumen normal, Urin konzentriert, Urin-Natrium über 30 mmol/l</td></tr>
<tr><td>Salzverlust durch Durchfall</td><td>trocken, Urin-Natrium bis 30 mmol/l</td></tr>
<tr><td>Herzinsuffizienz, Leberzirrhose</td><td>Ödeme, Urin-Natrium bis 30 mmol/l</td></tr>
<tr><td>Polydipsie</td><td>Urin sehr dünn, bis 100 mosmol/kg</td></tr>
<tr><td>Morbus Addison</td><td>Natrium ↓ <b>und</b> Kalium ↑, Blutdruck niedrig, braune Haut</td></tr>
<tr><td>Hohe spitze T-Welle: Kalium oder Infarkt?</td><td>Kalium: schmal, in vielen Ableitungen. Früher Infarkt: breit, nur im Infarktgebiet, Brustschmerz</td></tr>
<tr><td>Pseudohyperkaliämie</td><td>Probe hämolytisch, EKG normal, Kontrolle ohne Stauen normal</td></tr>
<tr><td>Hyperventilationstetanie</td><td>Gesamt-Calcium normal, pH ↑, schnelle Atmung</td></tr>
<tr><td>Delir, Schlaganfall</td><td>Natrium und Blutzucker normal; Halbseitenzeichen → sofort CT</td></tr></table>
<p class="kt"><b>Merke:</b> Natrium niedrig plus Kalium hoch plus niedriger Blutdruck = an Nebenniere denken; sofort Cortisol abnehmen und Hydrocortison geben, nicht auf das Ergebnis warten.</p>` },
    { h: '9. Therapie', html: `<table><tr><th>Störung</th><th>Behandlung</th><th>Achten auf</th></tr>
<tr><td>Hyponatriämie, trocken</td><td>NaCl 0,9 % oder balancierte Lösung 0,5–1 ml/kg/h; Thiazid absetzen</td><td>Urin über 100 ml/h: Natrium steigt zu schnell</td></tr>
<tr><td>SIADH</td><td>weniger trinken (meist unter 1 l/Tag), Ursache behandeln; zweite Wahl Harnstoff 0,25–0,5 g/kg/Tag</td><td>von Tolvaptan rät die europäische Leitlinie ab</td></tr>
<tr><td>Hyponatriämie mit Ödemen</td><td>Trinkmenge begrenzen, Schleifendiuretikum, Grundkrankheit</td><td>kein NaCl: mehr Ödeme</td></tr>
<tr><td>Hypernatriämie</td><td>Wasser trinken oder Glucose 5 % i. v.; bei Schock zuerst Volumen</td><td>chronisch höchstens 10 mmol/l pro Tag senken</td></tr>
<tr><td>Hypokaliämie, leicht</td><td>Kaliumchlorid oral, z. B. 40 mmol/Tag</td><td>Übelkeit; Vorsicht bei Nierenschwäche</td></tr>
<tr><td>Hypokaliämie unter 2,5, oder unter 3,0 mit Beschwerden oder EKG-Veränderung</td><td>KCl i. v. 10 mmol/h, höchstens 20 mmol/h, <b>immer verdünnt</b> (Armvene bis 40 mmol/l)</td><td>Monitor; Bolus kann töten; Magnesium ersetzen</td></tr>
<tr><td>Hypokalzämie mit Krämpfen</td><td>Calciumgluconat 10 % 10–20 ml in Glucose 5 % über 10 Minuten i. v.</td><td>Monitor; Vorsicht bei Digitalis; Magnesium</td></tr>
<tr><td>Isotone Exsikkose</td><td>trinken, sonst balancierte Vollelektrolytlösung</td><td>Herzinsuffizienz: kleine Mengen, Lunge abhören</td></tr></table>
<ul><li><b>Grenze bei Hyponatriämie:</b> höchstens 10 mmol/l in den ersten 24 Stunden, danach 8 mmol/l pro Tag. Bei Alkohol, Mangelernährung, Leberkrankheit oder Kaliummangel besser höchstens 8.</li><li><b>Warum Magnesium?</b> Ohne Magnesium verliert die Niere weiter Kalium.</li><li><b>Kalium hebt auch Natrium.</b> Wer beides ersetzt, muss das einrechnen.</li></ul>
<p class="kt"><b>Merke:</b> Trocken → Kochsalz. SIADH → weniger trinken. Ödeme → weniger trinken und Diuretikum. Immer langsam und mit Natriumkontrollen.</p>
<p class="kt"><b>Merke:</b> Kalium i. v. nie als Bolus, nie unverdünnt; höchstens 20 mmol/h und nur am Monitor. Magnesium mitdenken.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Laboranruf:</b> Namen, Wert und Uhrzeit wiederholen und notieren. Dann sofort zum Patienten.</li><li><b>Am Bett:</b> Bewusstsein, Puls, Blutdruck; die Pflege schreibt ein EKG mit 12 Ableitungen. Sie nehmen eine Blutgasanalyse zur Kontrolle ab.</li><li><b>Medikamentenplan:</b> Auslöser sofort pausieren und den Grund dokumentieren.</li><li><b>Oberarzt sofort:</b> Kalium ab 6,5 oder unter 2,5; Natrium unter 120 oder über 160; Calcium über 3,5 mmol/l; jede EKG-Veränderung, Krampfanfall, Bewusstseinsstörung.</li><li><b>Ort:</b> Diese Patienten gehören auf eine Überwachungs- oder Intensivstation. Dort sind Kontrollen alle 1–4 Stunden möglich.</li><li><b>Anordnung genau schreiben:</b> Mittel, Menge, Lösung, Laufzeit, nächste Kontrolle. Kaliumkonzentrate lagern getrennt, weil Verwechslungen tödlich waren.</li><li><b>Übergabe:</b> „Natrium 116, vor vier Stunden 112. Grenze bis morgen 8 Uhr: 120 bis 122. Nächste Kontrolle 18 Uhr.“</li><li><b>Arztbrief:</b> Ursache, Werte im Verlauf, abgesetzte Mittel, Laborkontrolle beim Hausarzt nach etwa einer Woche.</li></ol>
<p class="kt"><b>Merke:</b> Kritischer Wert: Patient ansehen, EKG, Wert bestätigen, Auslöser stoppen, Oberarzt rufen. Alles mit Uhrzeit dokumentieren.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Hyperkaliämie ab 6,5 mmol/l oder mit EKG-Veränderung</b></p>
<ol><li><b>Herz schützen:</b> Calciumgluconat 10 % 30 ml über 10 Minuten <b>oder</b> Calciumchlorid 10 % 10 ml über 5 Minuten i. v. Bleibt das EKG verändert, wiederholen.</li><li><b>Kalium in die Zelle:</b> 10 IE Altinsulin mit 25 g Glucose i. v.; Salbutamol 10–20 mg vernebelt (bei koronarer Herzkrankheit 10 mg). Blutzucker mindestens 6 Stunden kontrollieren.</li><li><b>Kalium aus dem Körper:</b> Kaliumbinder, Furosemid bei erhaltener Diurese, sonst Dialyse.</li></ol>
<p><b>Hyponatriämie mit Krampfanfall, Erbrechen oder Koma</b></p>
<ol><li><b>150 ml NaCl 3 %</b> über 20 Minuten i. v., Natrium kontrollieren, wiederholen, bis es um 5 mmol/l steigt.</li><li>Dann stoppen und die 24-Stunden-Grenze einhalten.</li><li><b>Zu schnell gestiegen?</b> Oberarzt; Glucose 5 % 10 ml/kg über 1 Stunde, dazu Desmopressin 2 µg i. v.</li></ol>
<p><b>Hyperkalzämische Krise</b> (meist über 3,5 mmol/l): NaCl 0,9 % mehrere Liter pro Tag, dann Zoledronat 4 mg i. v. über mindestens 15 Minuten; Calcitonin überbrückt. Niere und Herz beachten.</p>
<p class="kt"><b>Merke:</b> Hyperkaliämie: schützen – verschieben – entfernen. Calcium senkt das Kalium nicht, es kauft nur Zeit.</p>
<p class="kt"><b>Merke:</b> Hyponatriämie mit Krampfanfall: 150 ml NaCl 3 % sofort. Schon 5 mmol/l mehr reichen meist, um das Hirnödem zu bessern.</p>` },
    { h: '12. Kenntnisprüfung', html: `<ol><li><b>Einordnen:</b> „Das Kalium ist mit 7,0 mmol/l lebensbedrohlich erhöht.“</li><li><b>Sicherheit:</b> Monitor, EKG, Pseudohyperkaliämie bedenken.</li><li><b>Notfalltherapie</b> in Reihenfolge und mit Dosis.</li><li><b>Ursache:</b> Medikamente, Niere, Zellzerfall.</li><li><b>Kontrolle:</b> Wann messen Sie wieder, wen informieren Sie?</li></ol>
<p><b>Prüfungsfallen:</b></p>
<ul><li>Insulin ohne Glucose oder ohne Blutzuckerkontrolle nennen.</li><li>Hyponatriämie schnell „normalisieren“ wollen.</li><li>Furosemid bei hyperkalzämischer Krise vor dem Volumen geben.</li><li>Calcium i. v. bei Hyperventilation geben.</li></ul>
<p class="kt"><b>Merke:</b> Bei jeder Elektrolytstörung vier Punkte nennen: Symptome, EKG, Ursache, Tempo der Korrektur.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ADH</dt><dd>antidiuretisches Hormon</dd><dt>CK</dt><dd>Kreatinkinase</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>IE</dt><dd>internationale Einheiten</dd><dt>KCl</dt><dd>Kaliumchlorid</dd><dt>NaCl</dt><dd>Natriumchlorid (Kochsalz)</dd><dt>PTH</dt><dd>Parathormon</dd><dt>SIADH</dt><dd>Syndrom der inadäquaten ADH-Sekretion</dd><dt>SSRI</dt><dd>selektive Serotonin-Wiederaufnahmehemmer</dd></dl>` }
  ],

  summary: [
    { h: 'Hyponatriämie (< 135 mmol/l)', points: [
      'Häufigste Elektrolytstörung; leicht 130–134, mittel 125–129, schwer < 125 mmol/l; akut (< 48 h) vs. chronisch – Symptomatik zählt mehr als der Wert',
      'Zuerst Serumosmolalität: normal/hoch → Pseudohyponatriämie (Lipide, Proteine) bzw. Hyperglykämie; niedrig → echte hypotone Hyponatriämie',
      'Dann Urinosmolalität (< 100 mosmol/kg → Polydipsie, „Tea and toast“) und Urin-Natrium (> 30 mmol/l → renaler Verlust/SIADH; < 30 mmol/l → extrarenaler Verlust oder Ödemerkrankung) plus Volumenstatus',
      'Hypovolämisch: Erbrechen, Diarrhö, Thiazide, NNR-Insuffizienz; euvolämisch: SIADH (Tumoren, Lunge/ZNS, SSRI, Carbamazepin), Hypothyreose, Glucocorticoidmangel; hypervolämisch: Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom, Niereninsuffizienz',
      'Schwere Symptome (Erbrechen, Krampfanfall, Somnolenz): 150 ml NaCl 3 % über 20 min, bis 2-mal wiederholen bis Na +5 mmol/l; Ziel: Anstieg max. 10 mmol/l in 24 h (bei Risiko max. 8)',
      'Ohne schwere Symptome: hypovolämisch NaCl 0,9 %; SIADH Trinkmengenbeschränkung (< 800–1000 ml/d), ggf. Harnstoff oral; Tolvaptan ist zugelassen, die europäische Leitlinie rät aber ab; hypervolämisch Flüssigkeitsrestriktion + Schleifendiuretikum, Grunderkrankung behandeln'
    ] },
    { h: 'Osmotische Demyelinisierung & Hypernatriämie', points: [
      'Zu schneller Natriumanstieg bei chronischer Hyponatriämie → osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse): nach Tagen Dysarthrie, Dysphagie, Tetraparese, Locked-in; Risiko: Alkohol, Mangelernährung, Hypokaliämie, Leberzirrhose',
      'Bei Überkorrektur: Glucose 5 % 10 ml/kg über 1 h und ggf. Desmopressin 2 µg i. v. (mit Oberarzt)',
      'Hypernatriämie (> 145 mmol/l): fast immer Wassermangel (fehlender Durst/Zugang bei Älteren, Diabetes insipidus, osmotische Diurese, Fieber, Diarrhö), selten Natriumzufuhr (NaHCO₃, hypertone Lösungen, Hyperaldosteronismus)',
      'Klinik beider Störungen: neurologisch – Verwirrtheit, Somnolenz, Krampfanfälle, Koma',
      'Therapie: freies Wasser (Glucose 5 % i. v. oder oral), bei Hypovolämie zuerst Volumen; chronische Form max. ca. 10 mmol/l pro 24 h (≈ 0,5 mmol/l/h) senken, sonst Hirnödem'
    ] },
    { h: 'Hypokaliämie (< 3,5 mmol/l)', points: [
      'Ursachen: Diuretika (Thiazide, Schleife), Erbrechen/Magensonde, Diarrhö, Laxanzien, Hyperaldosteronismus, Cushing, Insulin, β2-Mimetika, Alkalose, Hypomagnesiämie, renal-tubuläre Azidose, Mangelernährung',
      'Klinik: Muskelschwäche bis Paresen, Hyporeflexie, Obstipation bis paralytischer Ileus, Polyurie; Rhythmusstörungen (Extrasystolen, Torsade de pointes), erhöhte Digitalistoxizität',
      'EKG: T-Abflachung, ST-Senkung, U-Welle, QT(U)-Verlängerung',
      'Diagnostik: Kalium im Urin (> 20–30 mmol/l renal, darunter extrarenal), BGA, Magnesium, bei Hypertonie Aldosteron/Renin',
      'Therapie: Ursache, kaliumreiche Kost; oral KCl (bevorzugt, v. a. bei Alkalose); i. v. KCl unter Monitor, peripher verdünnt (≤ 40 mmol/l) und langsam (in der Regel 10, höchstens 20 mmol/h), höhere Konzentrationen nur über ZVK; nie als Bolus; Magnesium mit ausgleichen'
    ] },
    { h: 'Hyperkaliämie (> 5,0 mmol/l)', points: [
      'Zuerst Pseudohyperkaliämie ausschließen: Hämolyse, langes Stauen/Pumpen, Thrombozytose/Leukozytose',
      'Azidose verschiebt Kalium nach extrazellulär (Austausch gegen H⁺); umgekehrt fällt Kalium bei Korrektur mit Insulin/Bicarbonat (z. B. Ketoazidose) gefährlich ab → Kalium unter Azidosetherapie mehrfach kontrollieren',
      'Ursachen: ANV/CKD, Medikamente (ACE-Hemmer, ARB, MRA/Spironolacton, Amilorid, NSAR, Trimethoprim/Cotrimoxazol, Heparin, Ciclosporin, Digitalisintoxikation), NNR-Insuffizienz, Azidose, Insulinmangel, Zellzerfall (Rhabdomyolyse, Hämolyse, Tumorlyse)',
      'Klinik: Muskelschwäche, Parästhesien, Paresen; Bradykardie, AV-Block, Kammerflimmern, Asystolie',
      'EKG: hohe spitze T-Wellen → PQ-Verlängerung, P-Abflachung → QRS-Verbreiterung → Sinuswellenmuster',
      'Notfall (K⁺ ≥ 6,5 oder EKG-Veränderungen): 1. Membranstabilisierung mit Calciumgluconat 10 % 30 ml über 10 min (oder CaCl 10 % 10 ml über 5 min) i. v.; 2. Shift: 10 IE Altinsulin + 25 g Glucose i. v., Salbutamol 10–20 mg vernebelt, NaHCO₃ nur bei metabolischer Azidose; 3. Elimination: Schleifendiuretikum (wenn Diurese), Kaliumbinder (Natrium-Zirkonium-Cyclosilikat, Patiromer, Polystyrolsulfonat), Hämodialyse',
      'Unter Insulin-Glucose BZ engmaschig kontrollieren (Hypoglykämie)',
      'Hyperkaliämie-Risiko durch Kombination: ACE-Hemmer/ARB + Spironolacton/Eplerenon oder kaliumsparende Diuretika (Amilorid, Triamteren), besonders bei eingeschränkter Nierenfunktion; Diuretika im Vergleich: Schleife → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↓; Thiazid → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↑'
    ] },
    { h: 'Calciumstörungen', points: [
      'Normal Gesamt-Ca 2,2–2,65 mmol/l, ionisiert 1,15–1,35; Gesamt-Ca hängt vom Albumin ab: korrigiertes Ca = Ca + 0,02 × (40 − Albumin g/l)',
      'Hypokalzämie: Hypoparathyreoidismus (nach Schilddrüsen-OP), Vitamin-D-Mangel, CKD, Pankreatitis, Hypomagnesiämie, Rhabdomyolyse, Massivtransfusion (Citrat); Klinik: Parästhesien perioral, Karpopedalspasmen, Chvostek-/Trousseau-Zeichen (Pfötchenstellung nach Aufpumpen der Blutdruckmanschette), Laryngospasmus, Krampfanfälle, QT-Verlängerung',
      'Therapie Hypokalzämie: akut Calciumgluconat 10 % 10–20 ml langsam i. v. (Vorsicht unter Digitalis), dann Infusion; chronisch oral Calcium + Vitamin D bzw. Calcitriol; Magnesium ausgleichen',
      'Hyperventilationstetanie: Alkalose senkt das ionisierte Calcium bei normalem Gesamt-Calcium → beruhigen, Atmung verlangsamen lassen; Calcium i. v. nicht indiziert (Details: Blutgasanalyse)',
      'Hyperkalzämie: > 90 % primärer Hyperparathyreoidismus (PTH ↑) oder Malignom (PTH ↓: PTHrP, Osteolysen, Myelom); außerdem Vitamin-D-Intoxikation, Sarkoidose, Thiazide, Immobilisation',
      'Klinik: „Stein-, Bein-, Magenpein“ – Nephrolithiasis, Polyurie/Exsikkose, Knochenschmerzen, Übelkeit, Obstipation, Ulkus, Pankreatitis, Depression, Verwirrtheit; EKG: QT-Verkürzung; hyperkalzämische Krise (meist > 3,5 mmol/l) mit Exsikkose, Somnolenz bis Koma',
      'Therapie: NaCl 0,9 % reichlich (z. B. 3–4 l/d nach Herz-/Nierenfunktion), Furosemid nur nach Volumenausgleich bei Überwässerung, Bisphosphonat i. v. (Zoledronat, Dosis an Nierenfunktion anpassen) oder Denosumab, Calcitonin für raschen kurzfristigen Effekt, Glucocorticoide bei Vitamin-D-vermittelter Form (Sarkoidose, Lymphom), Dialyse bei Niereninsuffizienz'
    ] },
    { h: 'Exsikkose (Dehydratation)', points: [
      'Isoton (Na normal: Erbrechen, Diarrhö, Blutung), hypoton (Na ↓: Salzverlust, Ersatz nur mit Wasser), hyperton (Na ↑: Wassermangel, Fieber, Diabetes insipidus)',
      'Verlustwege: Magen-Darm (Erbrechen, Diarrhö, Fisteln), Niere (Diuretika, Morbus Addison, osmotische Diurese), dritter Raum (Ileus, Pankreatitis), Haut (Schwitzen, Verbrennung), zu geringe Zufuhr (Säuglinge, Ältere)',
      'Tägliche Wasserbilanz Erwachsener ca. 2,3 l: Einfuhr Trinken ca. 1,2 l + Nahrung ca. 0,8 l + Oxidationswasser ca. 0,3 l; Ausfuhr Urin ca. 1,4 l + Perspiratio insensibilis ca. 0,8 l (steigt bei Fieber) + Stuhl ca. 0,1 l',
      'Klinik: Durst, trockene Schleimhäute, stehende Hautfalten, Tachykardie, Hypotonie, Oligurie, Verwirrtheit; Kinder: eingesunkene Fontanelle, Weinen ohne Tränen',
      'Labor: Hämatokrit ↑, Harnstoff ↑ > Kreatinin, Natrium je nach Typ; Komplikationen: prärenales ANV, Thrombosen, Delir, Stürze',
      'Therapie: oral, sonst balancierte kristalloide Lösung i. v.; bei Herzinsuffizienz vorsichtig dosieren; Natrium bei hypo-/hypertoner Form langsam normalisieren'
    ] }
  ],

  updates: [
    { text: 'Hyponatriämie: Tolvaptan und Demeclocyclin werden beim SIADH nicht empfohlen (Risiko überwiegt); zweite Wahl nach Trinkmengenbeschränkung sind Harnstoff oder ein niedrig dosiertes Schleifendiuretikum mit Kochsalz oral.', ref: 'ESE/ESICM/ERBP 2014' },
    { text: 'Insulin-Glucose: Bei einem Ausgangsblutzucker unter 7 mmol/l (126 mg/dl) anschließend Glucose 10 % mit 50 ml/h über 5 Stunden, um eine Hypoglykämie zu verhindern.', ref: 'Resuscitation Council UK 2025' },
    { text: 'Hyperkaliämie: Salbutamol muss vernebelt in hoher Dosis (10–20 mg) gegeben werden; 2 Hübe Dosieraerosol (Quelle) sind unzureichend. Insulin-Glucose laut ERC 10 IE + 25 g Glucose.', ref: 'ERC 2021' },
    { text: 'Calciumgluconat 10 % laut ERC 30 ml i. v. (Quelle: 10 ml); Wirkung nach 1–3 min, nicht kaliumsenkend.', ref: 'ERC 2021' },
    { text: 'Hyponatriämie mit schweren Symptomen: Bolus 150 ml NaCl 3 % über 20 min (statt Dauerinfusion); Natriumanstieg ≤ 10 mmol/l in den ersten 24 h, danach ≤ 8 mmol/l pro 24 h.', ref: 'ESE/ESICM/ERBP 2014' },
    { text: 'Kationenaustauscher: neben Resonium heute Natrium-Zirkonium-Cyclosilikat und Patiromer (schnellerer Wirkeintritt bzw. bessere Verträglichkeit).', ref: 'ERC 2021' },
    { text: 'Hyperkalzämische Krise: Bisphosphonate oder Denosumab sind Standard; forcierte Diurese mit Furosemid nur nach Rehydratation und nicht routinemäßig.', ref: 'Gängige klinische Empfehlung (keine eigene europäische Leitlinie zur Hyperkalzämie)' }
  ],

  notes: {
    'Serumosmolalität': 'Konzentration aller gelösten Teilchen im Serum (normal ca. 280–295 mosmol/kg). Sie zeigt, ob eine Hyponatriämie wirklich ein Wasserüberschuss ist (dann niedrig) oder ein Messartefakt bzw. Zuckereffekt.',
    'Pseudohyponatriämie': 'Scheinbar niedriges Natrium: Sehr viele Fette oder Eiweiße im Blut verdrängen Wasser in der Probe, und bestimmte Messmethoden rechnen dann falsch. Die Osmolalität ist normal, behandeln muss man nichts.',
    'Urinosmolalität': 'Konzentration des Urins. Sehr niedrig (< 100) heißt: Die Niere verdünnt maximal, es fehlt nicht ADH, sondern es wird einfach zu viel Wasser bei zu wenig Salz zugeführt.',
    'SIADH': 'Syndrom der inadäquaten ADH-Sekretion: Es wird zu viel ADH ausgeschüttet, obwohl das Blut schon verdünnt ist. Die Niere hält Wasser zurück, Natrium wird verdünnt; der Patient ist äußerlich normal hydriert.',
    'NNR-Insuffizienz': 'Nebennierenrinden-Insuffizienz (z. B. Morbus Addison): Es fehlen Cortisol und Aldosteron, daher Salzverlust, Hyponatriämie, Hyperkaliämie und niedriger Blutdruck.',
    'ZNS': 'Zentrales Nervensystem (Gehirn und Rückenmark). Erkrankungen dort (Blutung, Entzündung, Trauma) können ein SIADH auslösen.',
    'SSRI': 'Selektive Serotonin-Wiederaufnahmehemmer (z. B. Citalopram, Sertralin): häufige Antidepressiva, die besonders bei Älteren ein SIADH mit Hyponatriämie auslösen.',
    'Tolvaptan': 'Vaptan: blockiert den ADH-Rezeptor in der Niere, sodass reines Wasser ausgeschieden wird. In Deutschland bei SIADH zugelassen, die europäische Leitlinie (2014) rät aber ab: Das Natrium kann zu schnell steigen, und die Leber kann Schaden nehmen.',
    'osmotisches Demyelinisierungssyndrom': 'Wird eine chronische Hyponatriämie zu schnell ausgeglichen, verlieren Hirnzellen (v. a. in der Brücke) Wasser und ihre Markscheiden gehen zugrunde. Die Folgen zeigen sich erst Tage später und bleiben oft dauerhaft.',
    'zentrale pontine Myelinolyse': 'Älterer Name für das osmotische Demyelinisierungssyndrom: Zerstörung der Markscheiden im Pons (Hirnstamm) nach zu schneller Natriumkorrektur.',
    'Locked-in': 'Locked-in-Syndrom: Der Patient ist wach und bei Bewusstsein, kann sich aber bis auf Augenbewegungen nicht bewegen oder sprechen – durch einen Schaden im Hirnstamm.',
    'Desmopressin': 'Künstliches ADH. Bei zu schnell steigendem Natrium bremst es die Wasserausscheidung, damit das Natrium wieder sinken kann.',
    'osmotische Diurese': 'Gelöste Teilchen im Urin (z. B. Zucker bei Hyperglykämie, Mannitol) ziehen Wasser mit sich – es geht mehr Wasser als Salz verloren.',
    'NaHCO₃': 'Natriumbicarbonat: Base zur Behandlung einer schweren metabolischen Azidose. Enthält viel Natrium und kann so selbst eine Hypernatriämie verursachen.',
    'NaCl': 'Natriumchlorid (Kochsalz). „NaCl 0,9 %“ ist isotone, „NaCl 3 %“ hypertone Kochsalzlösung für schwere symptomatische Hyponatriämie.',
    'freies Wasser': 'Wasser ohne Salz. Glucose-5-%-Lösung wirkt so, weil der Zucker schnell verstoffwechselt wird und nur Wasser übrig bleibt.',
    'Hirnödem': 'Schwellung des Gehirns. Sinkt das Natrium (bei chronischer Hypernatriämie) zu schnell, strömt Wasser in die angepassten Hirnzellen ein.',
    'β2-Mimetika': 'Mittel wie Salbutamol, die β2-Rezeptoren anregen. Sie treiben Kalium in die Zellen – das senkt das Serum-Kalium (bei Hyperkaliämie therapeutisch genutzt).',
    'renal-tubuläre Azidose': 'Die Tubuli können Säure nicht ausreichend ausscheiden oder Bicarbonat nicht zurückholen. Je nach Typ kommt es dabei auch zu Kaliumverlust.',
    'Torsade de pointes': 'Gefährliche Kammertachykardie, bei der sich die QRS-Komplexe im EKG wie um eine Achse „drehen“. Begünstigt durch langes QT, Hypokaliämie und Hypomagnesiämie.',
    'U-Welle': 'Kleine Welle nach der T-Welle im EKG. Deutlich sichtbar bei Hypokaliämie.',
    'EKG': 'Elektrokardiogramm. Kalium- und Calciumstörungen verändern typische Abschnitte (T-Welle, QT-Zeit, QRS), oft bevor Symptome auftreten.',
    'ST': 'ST-Strecke im EKG: Abschnitt zwischen Ende des QRS-Komplexes und der T-Welle. Eine Senkung kann bei Hypokaliämie auftreten.',
    'QT': 'QT-Zeit im EKG: Dauer von Erregung und Rückbildung der Kammern. Hypokaliämie und Hypokalzämie verlängern sie (Rhythmusgefahr), Hyperkalzämie verkürzt sie.',
    'KCl': 'Kaliumchlorid: Standardpräparat zum Kaliumersatz, oral oder als Infusion. Chlorid hilft zusätzlich, eine Alkalose auszugleichen.',
    'ZVK': 'Zentraler Venenkatheter: Katheter in einer großen Vene nahe dem Herzen. Konzentrierte Kaliumlösungen reizen kleine Venen stark und dürfen nur so schnell gegeben werden.',
    'Pseudohyperkaliämie': 'Kalium ist nur im Röhrchen erhöht, nicht im Körper – weil beim Abnehmen Zellen platzen und Kalium freisetzen (Stauen, Pumpen, zu viele Blutplättchen). Kontrolle ohne Stauung.',
    'ANV': 'Akutes Nierenversagen: Kalium kann nicht mehr ausgeschieden werden – eine der häufigsten Ursachen einer gefährlichen Hyperkaliämie.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit. Mit sinkender Nierenfunktion steigt das Risiko für Hyperkaliämie, besonders zusammen mit kaliumsparenden Medikamenten.',
    'ACE-Hemmer': 'Senken über weniger Angiotensin II auch das Aldosteron – die Niere scheidet weniger Kalium aus.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane): wirken wie ACE-Hemmer und erhöhen ebenfalls das Kalium.',
    'MRA': 'Mineralokortikoid-Rezeptor-Antagonisten (Spironolacton, Eplerenon, Finerenon) blockieren Aldosteron; dadurch wird Kalium im Körper gehalten.',
    'NSAR': 'Nichtsteroidale Antirheumatika: senken Renin und Aldosteron und die Nierendurchblutung – das Kalium steigt.',
    'AV-Block': 'Atrioventrikulärer Block: Die Erregung wird verzögert oder gar nicht von den Vorhöfen auf die Kammern übergeleitet – bei Hyperkaliämie möglich.',
    'PQ': 'PQ-Zeit im EKG: Überleitungszeit von den Vorhöfen auf die Kammern. Wird bei Hyperkaliämie länger.',
    'QRS': 'QRS-Komplex im EKG: Erregung der Herzkammern. Wird er bei Hyperkaliämie breit, droht Kammerflimmern oder Asystolie.',
    'Sinuswellenmuster': 'Endstadium der Hyperkaliämie im EKG: P, QRS und T verschmelzen zu einer sinusförmigen Welle – unmittelbar vor dem Herzstillstand.',
    'Membranstabilisierung': 'Calcium senkt das Kalium nicht, macht die Herzmuskelzellen aber für Minuten weniger erregbar und schützt so vor Rhythmusstörungen – Zeit gewinnen, bis die anderen Maßnahmen wirken.',
    'CaCl': 'Calciumchlorid: enthält etwa dreimal so viel Calcium wie Calciumgluconat, ist aber gewebereizend und wird bevorzugt über eine große Vene gegeben.',
    'Shift': 'Verschiebung von Kalium aus dem Blut in die Zellen. Insulin und Salbutamol tun das schnell, entfernen aber kein Kalium aus dem Körper – Wirkung nur für Stunden.',
    'IE': 'Internationale Einheiten – Dosierungseinheit, z. B. für Insulin.',
    'Altinsulin': 'Normalinsulin (kurz wirksames Humaninsulin). Wirkt i. v. sofort und treibt Kalium in die Zellen; mit Glucose geben, damit keine Unterzuckerung entsteht.',
    'Kaliumbinder': 'Medikamente, die im Darm Kalium gegen Natrium oder Calcium tauschen und mit dem Stuhl ausscheiden (z. B. Natrium-Zirkonium-Cyclosilikat, Patiromer).',
    'BZ': 'Blutzucker. Unter Insulin-Glucose-Gabe stündlich kontrollieren, weil eine verzögerte Hypoglykämie häufig ist.',
    'BGA': 'Blutgasanalyse: zeigt pH und Bicarbonat (Azidose? Alkalose?) und meist auch Kalium – nützlich zur Einordnung jeder Kaliumstörung.',
    'korrigiertes Ca': 'Rund die Hälfte des Calciums ist an Albumin gebunden. Bei wenig Albumin ist das Gesamt-Calcium niedrig, obwohl das wirksame freie Calcium normal ist – die Formel rechnet das heraus. Am genauesten ist das ionisierte Calcium.',
    'Karpopedalspasmen': 'Krämpfe der Hand- und Fußmuskeln bei Tetanie (Hypokalzämie oder Hyperventilation) – an der Hand entsteht die „Pfötchenstellung“.',
    'Chvostek': 'Chvostek-Zeichen: Beklopfen des Gesichtsnervs vor dem Ohr löst ein Zucken des Mundwinkels aus – Zeichen erhöhter Nervenerregbarkeit bei Hypokalzämie.',
    'Trousseau': 'Trousseau-Zeichen: Wird die Blutdruckmanschette einige Minuten über den systolischen Druck aufgepumpt, verkrampft sich die Hand zur Pfötchenstellung – Hinweis auf Hypokalzämie.',
    'Laryngospasmus': 'Krampf der Kehlkopfmuskulatur mit lebensbedrohlicher Atemnot – gefürchtete Folge einer schweren Hypokalzämie.',
    'Hyperventilationstetanie': 'Schnelles Atmen senkt das CO₂, das Blut wird alkalisch, und mehr Calcium bindet an Albumin. Das freie Calcium sinkt, Nerven werden übererregbar – Kribbeln und Pfötchenstellung, obwohl das Gesamt-Calcium normal ist.',
    'PTH': 'Parathormon aus den Nebenschilddrüsen: hebt das Calcium. Hoch bei Hyperkalzämie heißt primärer Hyperparathyreoidismus; supprimiert spricht für andere Ursachen wie Tumoren.',
    'PTHrP': 'Parathormon-verwandtes Peptid: von manchen Tumoren (z. B. Plattenepithelkarzinomen) gebildet. Es wirkt wie PTH und hebt das Calcium – häufige Ursache der Tumorhyperkalzämie.',
    '„Stein-, Bein-, Magenpein“': 'Merkspruch für die Hyperkalzämie-Symptome: Nierensteine, Knochenschmerzen und Magen-Darm-Beschwerden (Übelkeit, Ulkus, Pankreatitis).',
    'hyperkalzämische Krise': 'Lebensbedrohliche Entgleisung mit sehr hohem Calcium: Austrocknung durch Polyurie, Erbrechen, Verwirrtheit bis Koma und Rhythmusstörungen. Erste Maßnahme: viel Kochsalzlösung.',
    'Denosumab': 'Antikörper, der die knochenabbauenden Osteoklasten hemmt. Senkt Calcium auch bei eingeschränkter Nierenfunktion; Gefahr einer späteren Hypokalzämie.',
    'dritter Raum': 'Flüssigkeit, die im Körper „verschwindet“ – z. B. im gestauten Darm (Ileus) oder im entzündeten Bauchraum (Pankreatitis). Sie fehlt dem Kreislauf, obwohl sie nicht nach außen verloren geht.',
    'Oxidationswasser': 'Wasser, das beim Verbrennen von Nährstoffen in den Zellen entsteht (ca. 300 ml pro Tag).',
    'Perspiratio insensibilis': 'Unmerklicher Wasserverlust über Haut und Atemluft, ohne sichtbares Schwitzen – etwa 800 ml am Tag, bei Fieber mehr.',
    'Harnstoff ↑ > Kreatinin': 'Bei Volumenmangel holt der Tubulus vermehrt Harnstoff zurück, Kreatinin aber nicht. Darum steigt Harnstoff überproportional – Hinweis auf eine prärenale Ursache.',
    'ADH': 'Antidiuretisches Hormon (Vasopressin) aus der Hypophyse. Es lässt die Niere Wasser zurückholen: Der Urin wird konzentriert, das Blut verdünnt.',
    'CK': 'Kreatinkinase: Muskelenzym. Stark erhöht bei Muskelzerfall (Rhabdomyolyse), der viel Kalium freisetzt.',
    'CT': 'Computertomographie. Bei Verwirrtheit mit Halbseitenzeichen oder erstem Krampfanfall schließt sie eine Hirnblutung aus.',
    'TSH': 'Thyreoidea-stimulierendes Hormon: Suchtest für die Schilddrüse. Eine schwere Unterfunktion kann selten eine Hyponatriämie verursachen.',
    'Aldosteron': 'Hormon der Nebennierenrinde. Es hält in der Niere Natrium und Wasser zurück und scheidet Kalium aus. Zu viel → Kalium niedrig, zu wenig → Kalium hoch.',
    'Erstickungs-T': 'Hohe, breite T-Welle in den ersten Minuten eines Herzinfarkts. Sie liegt nur über dem betroffenen Herzgebiet; bei Hyperkaliämie ist die T-Welle schmal und spitz und fast überall zu sehen.',
    'Polydipsie': 'Krankhaft vermehrtes Trinken. Trinkt jemand mehr, als die Niere ausscheiden kann, wird das Natrium verdünnt.',
    'Morbus Addison': 'Unterfunktion der Nebennierenrinde: Aldosteron und Cortisol fehlen. Folgen: Natrium niedrig, Kalium hoch, Blutdruck niedrig, dunkle Haut. In der Krise lebensgefährlich.',
    'Glasgow Coma Scale': 'Skala von 3 bis 15 Punkten für das Bewusstsein (Augen öffnen, Sprache, Bewegung). Unter 9 Punkten ist der Atemweg gefährdet.'
  },
  flashcards: [
    { q: 'Maximaler Natriumanstieg bei chronischer Hyponatriämie?', a: '≤ 10 mmol/l in 24 h (Risikopatienten ≤ 8).' },
    { q: 'Folge einer zu schnellen Natriumkorrektur?', a: 'Osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse).' },
    { q: 'Therapie der Hyponatriämie mit Krampfanfall?', a: '150 ml NaCl 3 % über 20 min, bis zu 2-mal wiederholen (Ziel +5 mmol/l).' },
    { q: 'Labor beim SIADH?', a: 'Hypotone Hyponatriämie, Urinosmolalität > 100, Urin-Na > 30 mmol/l, Euvolämie.' },
    { q: 'Erster Schritt bei Hyperkaliämie mit EKG-Veränderungen?', a: 'Calciumgluconat 10 % i. v. (Membranstabilisierung).' },
    { q: 'Shift-Therapie der Hyperkaliämie?', a: '10 IE Altinsulin + 25 g Glucose i. v.; Salbutamol 10–20 mg vernebelt.' },
    { q: 'EKG bei Hypokaliämie?', a: 'T-Abflachung, ST-Senkung, U-Welle.' },
    { q: 'Warum Magnesium bei Hypokaliämie prüfen?', a: 'Hypomagnesiämie verhindert den Kaliumausgleich (renaler Verlust).' },
    { q: 'Häufigste Ursache der Hyperkalzämie ambulant?', a: 'Primärer Hyperparathyreoidismus (stationär: Malignom).' },
    { q: 'EKG bei Hypo- bzw. Hyperkalzämie?', a: 'Hypokalzämie QT-Verlängerung, Hyperkalzämie QT-Verkürzung.' },
    { q: 'Albuminkorrektur des Calciums?', a: 'Ca korr. = Ca + 0,02 × (40 − Albumin g/l) mmol/l.' },
    { q: 'Chvostek-Zeichen?', a: 'Beklopfen des N. facialis vor dem Ohr → Mundwinkelzucken (Hypokalzämie).' },
    { q: 'Was passiert mit dem Kalium bei Korrektur einer Azidose mit Insulin/Bicarbonat?', a: 'Es fällt (Shift nach intrazellulär) – Hypokaliämiegefahr.' },
    { q: 'Wie behandeln Sie eine Hyperventilationstetanie?', a: 'Beruhigen, Atmung verlangsamen; kein Calcium i. v.' },
    { q: 'Wie hoch ist die Perspiratio insensibilis?', a: 'Ca. 800 ml/d beim Erwachsenen (mehr bei Fieber).' },
    { q: 'Warum macht eine Hyponatriämie neurologische Symptome?', a: 'Wasser strömt in die Hirnzellen; sie schwellen, es droht ein Hirnödem.' },
    { q: 'Hyponatriämie, Urinosmolalität ≤ 100 mosmol/kg – was heißt das?', a: 'Die Niere verdünnt maximal: zu viel Wasser oder zu wenig gelöste Stoffe zugeführt (Polydipsie, „Tea and toast“).' },
    { q: 'Was tun, wenn das Natrium zu schnell gestiegen ist?', a: 'Aktive Therapie stoppen, Oberarzt; Glucose 5 % 10 ml/kg über 1 h, ggf. Desmopressin 2 µg i. v.' },
    { q: 'Maximale Geschwindigkeit und Konzentration von KCl über eine Armvene?', a: 'Üblich 10 mmol/h, höchstens 20 mmol/h unter Monitor; verdünnt auf höchstens 40 mmol/l.' },
    { q: 'Welche gefährliche Nebenwirkung hat Insulin-Glucose, und wie beugen Sie vor?', a: 'Hypoglykämie: Blutzucker mindestens 6 h kontrollieren; bei Ausgangswert < 126 mg/dl (7 mmol/l) Glucose 10 % 50 ml/h über 5 h.' },
    { q: 'Natrium niedrig, Kalium hoch, Hypotonie – Verdacht?', a: 'Nebennierenrindeninsuffizienz (Morbus Addison).' },
    { q: 'Wie schätzen Sie das Wasserdefizit bei Hypernatriämie?', a: 'Körperwasser (0,6 × kg, Frauen 0,5 × kg) × (Na/140 − 1).' },
    { q: 'Wie unterscheiden Sie die T-Welle bei Hyperkaliämie vom „Erstickungs-T“ des Infarkts?', a: 'Hyperkaliämie: spitz, schmal, viele Ableitungen; Infarkt: breit, nur im Infarktgebiet, mit Brustschmerz.' }
  ],

  pruefung: [
    { q: 'Eine 80-jährige Patientin unter HCT ist verwirrt, Natrium 118 mmol/l. Wie gehen Sie vor?', a: 'Ich beurteile zuerst die Schwere der Symptome: Bei Erbrechen, Krampfanfall oder Somnolenz gebe ich sofort 150 ml NaCl 3 % über 20 Minuten und kontrolliere das Natrium, bis es um etwa 5 mmol/l gestiegen ist. Bei mäßiger Verwirrtheit setze ich das Thiazid ab und schätze den Volumenstatus ein; bei Hypovolämie gebe ich vorsichtig isotone Kochsalzlösung. Parallel bestimme ich Serum- und Urinosmolalität, Urin-Natrium, TSH und Cortisol. Entscheidend ist die langsame Korrektur: höchstens 10 mmol/l in 24 Stunden, bei dieser älteren Patientin eher 8, mit Natriumkontrollen alle 2–4 Stunden, um eine osmotische Demyelinisierung zu vermeiden.' },
    { q: 'Sie sehen im EKG hohe spitze T-Wellen; das Kalium beträgt 7,0 mmol/l. Welche Maßnahmen ergreifen Sie in welcher Reihenfolge?', a: 'Zuerst schließe ich eine Pseudohyperkaliämie aus, beginne bei EKG-Veränderungen aber sofort mit der Therapie unter Monitorüberwachung. Erster Schritt ist Calciumgluconat 10 % i. v., das die Herzmembran stabilisiert, das Kalium aber nicht senkt. Zweitens verschiebe ich Kalium nach intrazellulär mit 10 IE Altinsulin und 25 g Glucose sowie vernebeltem Salbutamol, bei metabolischer Azidose zusätzlich Bicarbonat. Drittens entferne ich Kalium aus dem Körper mit Schleifendiuretikum, Kaliumbinder oder Dialyse bei Niereninsuffizienz. Kaliumsteigernde Medikamente wie ACE-Hemmer oder Spironolacton setze ich ab.' },
    { q: 'Ein Patient mit Bronchialkarzinom ist somnolent, exsikkiert und hat Calcium 3,8 mmol/l. Was tun Sie?', a: 'Es liegt eine hyperkalzämische Krise vor, am ehesten tumorbedingt über PTHrP oder Knochenmetastasen. Ich rehydriere zügig mit isotoner Kochsalzlösung, mehrere Liter am Tag unter Bilanz und Kontrolle von Herz- und Nierenfunktion. Zusätzlich gebe ich ein Bisphosphonat wie Zoledronat i. v., bei Niereninsuffizienz Denosumab, und für einen schnellen Effekt kann Calcitonin überbrücken. Schleifendiuretika setze ich nur bei Überwässerung nach Volumenausgleich ein; Calcium- und Vitamin-D-Zufuhr sowie Thiazide setze ich ab. Bei Nierenversagen ist eine Dialyse mit calciumarmem Dialysat möglich.' },
    { q: 'Wie behandeln Sie eine Hypokaliämie von 2,6 mmol/l?', a: 'Ich suche nach der Ursache, etwa Diuretika, Erbrechen oder Diarrhö, und lege bei diesem Wert ein EKG an, besonders wenn der Patient Digitalis nimmt. Bei 2,6 mmol/l substituiere ich intravenös mit Kaliumchlorid unter Monitorüberwachung, peripher langsam und nie als Bolus, und ergänze oral, sobald möglich. Gleichzeitig bestimme und ersetze ich Magnesium, weil sonst der Kaliumausgleich nicht gelingt. Kalium kontrolliere ich engmaschig, bei Hypertonie suche ich zusätzlich nach einem Hyperaldosteronismus.' },
    { q: 'Eine 84-jährige Pflegeheimbewohnerin ist somnolent, hat Fieber und ein Natrium von 162 mmol/l. Wie gehen Sie vor?', a: 'Ich vermute eine hypertone Exsikkose: Sie hat Wasser verloren und konnte nicht genug trinken. Zuerst sichere ich Atmung und Kreislauf; bei niedrigem Blutdruck gebe ich zunächst balancierte kristalloide Lösung. Danach ersetze ich freies Wasser mit Glucose 5 % oder über eine Sonde. Weil die Störung wahrscheinlich über Tage entstanden ist, senke ich das Natrium höchstens um etwa 10 mmol/l pro Tag, sonst droht ein Hirnödem. Ich kontrolliere Natrium anfangs alle 2 bis 4 Stunden, dazu Blutzucker und Kreatinin. Gleichzeitig suche ich die Infektion, informiere den Oberarzt und plane die Überwachungsstation.' },
    { q: 'Wie klären Sie eine Hyponatriämie von 126 mmol/l bei einem Patienten ohne schwere Symptome ab?', a: 'Ich habe Zeit für eine geordnete Diagnostik. Zuerst messe ich Blutzucker und Serumosmolalität, um eine echte hypotone Hyponatriämie zu bestätigen. Dann bestimme ich Osmolalität und Natrium im Urin, bevor ich etwas infundiere. Bis 100 mosmol/kg spricht für zu viel Wasser, ein Urin-Natrium bis 30 mmol/l für Volumenmangel oder eine Ödemerkrankung. Darüber denke ich an Diuretika, Nebennierenrindeninsuffizienz und SIADH. Ein SIADH diagnostiziere ich erst bei normalem Volumen und normaler Nebennieren-, Schilddrüsen- und Nierenfunktion und suche dann nach Medikamenten und Tumor, besonders in der Lunge.' }
  ],

  fall: {
    titel: 'Krampfanfall unter der neuen Blutdrucktablette',
    grund: 'Frau L., 74 Jahre, wird nach einem ersten Krampfanfall vom Notarzt in die Notaufnahme gebracht.',
    anamnese: '<p><b>Triage:</b> sofort, Schockraum. Der Anfall ist vorbei, sie ist schläfrig. Blutzucker im Rettungswagen 104 mg/dl. Sie fragen den Ehemann, weil Frau L. nicht sicher antwortet.</p><p>„Was genau haben Sie gesehen?“ – Arme und Beine hätten etwa zwei Minuten gezuckt. „Hatte sie schon Anfälle?“ – Nie. „Wie ging es ihr vorher?“ – Seit einer Woche müde und unsicher auf den Beinen, seit gestern Übelkeit, heute zweimal erbrochen. „Kopfverletzung, Fieber?“ – Nein. „Trinkt sie Alkohol?“ – Nein. „Was isst und trinkt sie?“ – Wenig Essen, aber drei Liter Tee, der Arzt habe viel Trinken empfohlen. „Welche Medikamente, was ist neu?“ – Sertralin seit Jahren, Hydrochlorothiazid seit drei Wochen.</p>',
    befunde: '<p>RR 142/80 mmHg, Puls 84/min, SpO₂ 95 %, Temperatur 36,6 °C, Gewicht 60 kg. Somnolent, auf Ansprache erweckbar, keine Lähmung, Pupillen gleich, Nacken frei. Zunge feucht, keine Ödeme, Lunge frei.</p><p><b>Bedeutung:</b> Ein erster Anfall mit Erbrechen und Schläfrigkeit kann ein Hirnödem bedeuten. Das Volumen wirkt normal. Ohne Halbseitenzeichen ist ein Schlaganfall weniger wahrscheinlich, aber nicht ausgeschlossen.</p>',
    diagnostik: '<p><b>Blutgasanalyse (3 Minuten):</b> Natrium 113 mmol/l, Kalium 2,9 mmol/l, Glucose normal. <b>EKG:</b> T-Wellen flach, sonst normal.</p><p><b>Labor:</b> Serumosmolalität 238 mosmol/kg, Kreatinin 0,7 mg/dl, Magnesium niedrig, TSH und Cortisol normal. <b>Urin vor der Infusion:</b> Osmolalität 390 mosmol/kg, Natrium 52 mmol/l.</p><p><b>CT Kopf:</b> keine Blutung. Die Infusion lief schon vorher, weil die Ursache feststand.</p><p><b>Deutung:</b> echte Hyponatriämie; ADH wirkt trotz verdünntem Blut. Ursache: Thiazid, verstärkt durch Sertralin und viel Tee bei wenig Essen. Ein SIADH darf man unter Thiazid noch nicht sicher nennen.</p>',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau L., 74 Jahre, vorstellen, die nach einem erstmaligen generalisierten Krampfanfall eingeliefert wurde. Seit einer Woche bestanden Müdigkeit und Gangunsicherheit, seit gestern Übelkeit mit Erbrechen. Vor drei Wochen wurde Hydrochlorothiazid begonnen; außerdem nimmt sie Sertralin und trinkt etwa drei Liter Tee am Tag. Sie ist somnolent ohne fokales Defizit und klinisch normovolämisch. Laborchemisch zeigen sich ein Natrium von 113 mmol/l, ein Kalium von 2,9 mmol/l und eine Serumosmolalität von 238 mosmol/kg; das CT ist unauffällig. Ich gehe von einer schweren symptomatischen Hyponatriämie unter Thiazid und Sertralin aus. Sie hat zweimal 150 ml NaCl 3 % erhalten und wird auf der Intensivstation überwacht.',
      diagnose: 'Schwere symptomatische hypotone Hyponatriämie mit Krampfanfall unter Hydrochlorothiazid, begünstigt durch Sertralin und hohe Teemenge, mit Hypokaliämie und Hypomagnesiämie.',
      ddx: '<ul><li><b>Epilepsie oder Hirntumor:</b> CT ohne Befund, klare Stoffwechselursache; bei erneutem Anfall trotz Korrektur MRT und EEG.</li><li><b>Schlaganfall, Hirnblutung:</b> keine Halbseitenzeichen, CT ohne Blutung.</li><li><b>Meningitis:</b> kein Fieber, Nacken frei.</li><li><b>Hypoglykämie:</b> Blutzucker normal.</li><li><b>SIADH durch Tumor:</b> erst nach Absetzen des Thiazids beurteilbar; Röntgen Thorax geplant.</li></ul>',
      vorgehen: '<ol><li><b>Atemweg, Sauerstoff, Zugang, Monitor;</b> Seitenlage wegen Erbrechen.</li><li><b>Oberarzt sofort:</b> „Erster Krampfanfall, Natrium 113, schläfrig. Ich gebe jetzt 150 ml NaCl 3 %.“</li><li><b>NaCl 3 % 150 ml über 20 Minuten:</b> Natrium danach 116, nach der zweiten Gabe 118. Sie wird wach, daher stoppen.</li><li><b>Grenze aufschreiben:</b> Start 113; wegen Hypokaliämie Ziel höchstens 121, keinesfalls über 123 in 24 Stunden.</li><li><b>Kalium und Magnesium</b> am Monitor langsam ersetzen; Kalium hebt auch das Natrium.</li><li><b>Hydrochlorothiazid absetzen;</b> Sertralin mit der Psychiatrie besprechen, nicht abrupt beenden.</li><li><b>Blasenkatheter:</b> Urin über 100 ml/h ist das Warnzeichen für einen zu schnellen Anstieg.</li></ol>',
      therapie: '<p><b>Nach 8 Stunden:</b> Urin 280 ml/h, Natrium 122. Die Pflege meldet sich wie vereinbart. Der Reiz für ADH ist weg, die Niere scheidet Wasser aus, und Natrium steigt von selbst.</p><p><b>Entscheidung mit dem Oberarzt:</b> Das Ziel (121) ist schon überschritten, die Grenze (123) nah. Darum gegensteuern: Glucose 5 % 600 ml über 1 Stunde (10 ml/kg) und Desmopressin 2 µg i. v. Danach Natrium alle 2 Stunden.</p><p><b>Verlauf:</b> nach 24 Stunden 121, nach 48 Stunden 127 mmol/l. Kein weiterer Anfall, keine Schluck- oder Sprachstörung an den Folgetagen.</p><p><b>Entlassung Tag 7:</b> Natrium 135 mmol/l; Amlodipin statt Thiazid.</p><p><b>Aufklärung:</b> „Die Entwässerungstablette hat Ihr Salz stark gesenkt. Bitte nehmen Sie sie nie wieder. Trinken Sie nach Durst, etwa 1,5 Liter.“</p><p><b>Arztbrief:</b> „Kein Thiazid wegen schwerer Hyponatriämie“, Natrium und Kalium nach einer Woche.</p>'
    }
  },

  mcqs: [
    { q: 'Hyperkaliämie 6,9 mmol/l mit QRS-Verbreiterung. Welches Medikament wirkt am schnellsten antiarrhythmisch, senkt Kalium aber nicht?', options: ['Natriumbicarbonat', 'Calciumgluconat', 'Furosemid', 'Natrium-Zirkonium-Cyclosilikat'], answer: 1, explain: 'A falsch: verschiebt Kalium nur bei Azidose, langsamer. B richtig: stabilisiert sofort die Membran, Kalium bleibt gleich. C falsch: eliminiert Kalium langsam, nur bei Diurese. D falsch: Kaliumbinder, Wirkung nach Stunden.' },
    { q: 'Welche Konstellation passt zum SIADH?', options: ['Na ↓, Urinosmolalität < 100 mosmol/kg', 'Na ↓, Urinosmolalität > 100, Urin-Na > 30 mmol/l, euvolämisch', 'Na ↓, Urin-Na < 20 mmol/l, Ödeme', 'Na ↑, Urinosmolalität niedrig'], answer: 1, explain: 'A falsch: maximal verdünnter Urin bei Polydipsie. B richtig: inadäquat konzentrierter Urin trotz Hypoosmolalität. C falsch: hypervolämische Hyponatriämie (Herzinsuffizienz, Zirrhose). D falsch: Diabetes insipidus.' },
    { q: 'Eine Patientin mit chronischer Hyponatriämie hat morgens Natrium 112 mmol/l, nach 10 Stunden 124 mmol/l. Sie ist wach. Was tun Sie?', options: ['Weiter NaCl 3 %, bis 135 erreicht ist', 'Hypertone Infusion stoppen, Oberarzt rufen, freies Wasser und ggf. Desmopressin', 'Furosemid geben', 'Nichts, sie ist ja wach'], answer: 1, explain: 'B richtig: Plus 12 mmol/l überschreitet die Grenze von 10 mmol/l in 24 Stunden; das Natrium wird vorsichtig wieder gesenkt. A falsch: vergrößert das Risiko der osmotischen Demyelinisierung. C falsch: Furosemid scheidet vor allem Wasser aus und kann Natrium weiter heben. D falsch: Lähmungen kommen erst nach Tagen. Merkhilfe: Wach heute heißt nicht gesund in fünf Tagen.' },
    { q: 'Kalium 2,4 mmol/l mit Extrasystolen. Trotz Kaliuminfusion steigt der Wert kaum. Welcher Wert fehlt?', options: ['Magnesium', 'Troponin', 'Harnsäure', 'Bilirubin', 'TSH'], answer: 0, explain: 'A richtig: Bei Magnesiummangel verliert die Niere weiter Kalium; erst Magnesium ausgleichen. B falsch: zeigt Herzmuskelschaden, erklärt den Kaliumverlust nicht. C falsch: gehört zu Gicht und Zellzerfall. D falsch: gehört zu Leber und Hämolyse. E falsch: Die Schilddrüse erklärt das Versagen der Therapie nicht. Merkhilfe: Kalium klebt am Magnesium.' },
    { q: 'Ein beschwerdefreier 40-Jähriger hat Kalium 6,3 mmol/l. Das Labor meldet „Probe hämolytisch“, das EKG ist normal, die Niere gesund. Was ist richtig?', options: ['Sofort Dialyse', 'Umgehend neu abnehmen ohne langes Stauen, z. B. als Blutgasanalyse', '10 IE Insulin ohne Glucose', 'Kontrolle in vier Wochen'], answer: 1, explain: 'B richtig: Zerfallene Erythrozyten geben Kalium im Röhrchen ab; die Kontrolle klärt das in Minuten. A falsch: Es gibt keinen Hinweis auf echte Gefahr. C falsch: Insulin ohne Glucose führt zu Hypoglykämie und wäre hier unnötig. D falsch: Wäre der Wert echt, wäre Warten gefährlich. Merkhilfe: Erst Röhrchen prüfen, dann Patienten behandeln – außer das EKG ist auffällig.' },
    { q: 'Welche Medikamentenkombination führt am ehesten zur Hyperkaliämie?', options: ['Hydrochlorothiazid und Salbutamol', 'Ramipril und Spironolacton', 'Furosemid und Prednisolon', 'Torasemid und Laxanzien'], answer: 1, explain: 'B richtig: Beide schwächen Aldosteron; die Niere scheidet weniger Kalium aus, besonders bei Niereninsuffizienz. A falsch: Thiazid scheidet Kalium aus, Salbutamol schiebt es in die Zelle. C falsch: Beide senken Kalium. D falsch: Verlust über Niere und Darm. Merkhilfe: Aldosteron wirft Kalium hinaus – wer es bremst, hebt Kalium.' },
    { q: 'Ein 82-Jähriger hat drei Tage Durchfall und nur Tee getrunken. Natrium 126 mmol/l, Zunge trocken, Blutdruck 95/60 mmHg, wach. Welche Therapie passt?', options: ['Trinkmenge auf 500 ml begrenzen', 'NaCl 0,9 % oder balancierte Lösung i. v. mit Natriumkontrollen', 'Glucose 5 % 2 Liter', 'Tolvaptan', 'Furosemid 40 mg i. v.'], answer: 1, explain: 'B richtig: hypotone Exsikkose; Salz und Wasser fehlen. Mit dem Volumen verschwindet der ADH-Reiz, deshalb kann Natrium schnell steigen und muss kontrolliert werden. A falsch: hilft beim SIADH, verschlimmert aber hier den Volumenmangel. C falsch: Freies Wasser senkt Natrium weiter. D falsch: bei Volumenmangel kontraindiziert. E falsch: entzieht noch mehr Volumen. Merkhilfe: Trocken braucht Salz und Wasser.' }
  ]
});
