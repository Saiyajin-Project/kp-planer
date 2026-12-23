STUDY_CONTENT.add({
  units: ['anv'],
  title: 'Akutes Nierenversagen',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'KDIGO Clinical Practice Guideline for Acute Kidney Injury (KDIGO 2012; Neufassung AKI/AKD als Entwurf vom März 2026, noch nicht endgültig)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI/AWMF 2020; Gültigkeit 2025 abgelaufen)',
    'ESUR Guidelines on Contrast Agents, Version 10 (European Society of Urogenital Radiology 2018)'
  ],
  sources: ['Amboss-Zusammenfassung S. 182–183', 'Lernkarten S. 177–179', '444 S. 465–468', 'Innere Medizin in Frage und Antwort S. 62–64', 'Lehrbuch KP Medizin S. 199'],

  lecture: [
    { h: '1. Einführung', html: `<p>Visite, Bett 3: Das Kreatinin war gestern 1,0, heute ist es 2,1 mg/dl. Der Patient fühlt sich gut. Ist das schlimm? Ja.</p>
<ul><li><b>Akutes Nierenversagen (ANV)</b>: Die Nierenfunktion fällt in Stunden bis Tagen ab. Heute sagt man meist <b>akute Nierenschädigung (AKI)</b>.</li><li>Oft gibt es keine Beschwerden; nur Labor und Urinmenge verraten es.</li><li>Rechtzeitig erkannt, erholt sich die Niere häufig. Übersehen drohen Herzstillstand durch Kalium, Lungenödem oder eine bleibende Nierenkrankheit.</li></ul>
<p class="kt"><b>Merke:</b> Ein ANV ist zuerst ein Laborbefund: Kreatinin steigt oder Urin wird weniger. Auch ein kleiner Anstieg zählt, weil er die Sterblichkeit erhöht.</p>` },
    { h: '2. Grundlagen', html: `<p>Die Niere filtert nur, wenn genug Druck im Nierenkörperchen (Glomerulus) herrscht. Zwei kleine Gefäße regeln ihn:</p>
<table><tr><th>Gefäß</th><th>Schutz bei wenig Blut</th><th>Was stört den Schutz?</th></tr>
<tr><td>zuführend (Vas afferens)</td><td>Prostaglandine halten es weit</td><td><b>NSAR</b> (z. B. Ibuprofen)</td></tr>
<tr><td>abführend (Vas efferens)</td><td>Angiotensin II macht es eng, der Druck bleibt oben</td><td><b>ACE-Hemmer, Sartane</b></td></tr></table>
<ul><li>Danach holen die Nierenkanälchen (Tubuli) Wasser und Natrium zurück. Sie arbeiten viel und leiden zuerst unter Sauerstoffmangel.</li><li>Kreatinin stammt aus dem Muskel. Es steigt erst Stunden bis Tage nach dem Schaden und bleibt bei wenig Muskelmasse trügerisch niedrig.</li></ul>
<p class="kt"><b>Merke:</b> ACE-Hemmer + Diuretikum + NSAR („triple whammy“) nehmen der Niere bei Durchfall oder Hitze jeden Schutz.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Fragen Sie immer: Kommt zu wenig Blut an, ist die Niere selbst krank, oder läuft der Urin nicht ab?</p>
<table><tr><th>Form</th><th>Was passiert?</th><th>Typische Ursachen</th></tr>
<tr><td><b>Prärenal</b> (ca. 60 %)</td><td>Druck fehlt, die Niere ist noch gesund</td><td>Durchfall, Blutung, Sepsis, Herzinsuffizienz, Leberzirrhose</td></tr>
<tr><td><b>Intrarenal</b> (ca. 35 %)</td><td>Gewebe ist geschädigt</td><td>akute Tubulusnekrose, interstitielle Nephritis, Glomerulonephritis, Gefäße</td></tr>
<tr><td><b>Postrenal</b> (ca. 5 %)</td><td>Urin staut sich zurück</td><td>Prostata, Tumor, Steine; beide Seiten oder Einzelniere</td></tr></table>
<ul><li><b>Der Übergang ist gefährlich:</b> Bleibt die Durchblutung lange schlecht, sterben Tubuluszellen. Aus prärenal wird eine Tubulusnekrose; Volumen allein hilft dann nicht mehr.</li><li><b>Klassischer Verlauf:</b> Schädigung → wenig Urin → viel Urin → Erholung.</li><li><b>Warum plötzlich viel Urin?</b> Der Filter erholt sich vor den Tubuli. Wasser, Natrium und Kalium gehen verloren.</li></ul>
<p class="kt"><b>Merke:</b> Prärenal = zu wenig Blut, intrarenal = kranke Niere, postrenal = Abfluss zu. Lange prärenal wird intrarenal.</p>
<p class="kt"><b>Merke:</b> Phase mit wenig Urin: Kalium hoch, Überwässerung. Phase mit viel Urin: Kalium niedrig, Austrocknung.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td>Oligurie (unter 500 ml/Tag), Anurie (unter 100 ml/Tag)</td><td>zu wenig Filtration oder verstopfter Abfluss</td></tr>
<tr><td>Ödeme, Luftnot, hoher Blutdruck</td><td>Wasser bleibt im Körper</td></tr>
<tr><td>Muskelschwäche, langsamer Puls</td><td>Kalium staut sich an</td></tr>
<tr><td>tiefe, schnelle Atmung</td><td>Die Lunge atmet die Säure ab</td></tr>
<tr><td>Übelkeit, Verwirrtheit, Perikardreiben</td><td>Urämie: Harngifte reizen Magen, Gehirn und Herzbeutel</td></tr>
<tr><td>Fieber, Ausschlag, Gelenkschmerz</td><td>Hinweis auf interstitielle Nephritis oder Vaskulitis</td></tr></table>
<p>Die Urinmenge kann auch normal oder hoch sein. Eine normale Menge schließt ein ANV also nicht aus.</p>
<p class="kt"><b>Merke:</b> Leitsymptom ist die Oligurie, sie ist aber nicht zwingend. Gefährlich sind Kalium, Wasser, Säure und Urämie.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Hatten Sie Durchfall, Erbrechen, Fieber? Wie viel haben Sie getrunken?“</td><td>prärenal</td></tr>
<tr><td>„Wie viel Wasser lassen Sie? Ist der Strahl schwach, tröpfelt es nach?“</td><td>postrenal, Harnverhalt</td></tr>
<tr><td>„Welche Tabletten nehmen Sie, auch ohne Rezept? Schmerzmittel? Neue Antibiotika, Magenschutz?“</td><td>NSAR verschweigen viele, weil sie frei verkäuflich sind</td></tr>
<tr><td>„Bekamen Sie kürzlich Kontrastmittel, eine Operation oder einen Herzkatheter?“</td><td>toxisch, Blutdruckabfall, Cholesterinembolie</td></tr>
<tr><td>„Ist der Urin rot, braun oder schaumig?“</td><td>Glomerulonephritis, Muskelzerfall</td></tr>
<tr><td>„Sind Sie gestürzt und lange gelegen?“</td><td>Rhabdomyolyse</td></tr>
<tr><td>„Kennen Sie ältere Nierenwerte?“</td><td>akut oder chronisch? Hausarzt anrufen</td></tr></table>
<p class="kt"><b>Merke:</b> Drei Pflichtfragen: Flüssigkeitsverlust? Medikamente (auch frei gekaufte)? Probleme beim Wasserlassen? Dazu immer den alten Kreatininwert besorgen.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Ziel: Ist der Patient zu trocken, zu nass oder gestaut?</p>
<table><tr><th>Zu trocken</th><th>Zu nass</th></tr>
<tr><td>trockene Zunge und Achseln, leere Halsvenen</td><td>gestaute Halsvenen bei 45° Oberkörperhochlage</td></tr>
<tr><td>Puls schnell, Blutdruck fällt im Stehen</td><td>feuchte Rasselgeräusche, Ödeme an Schienbein und Kreuzbein</td></tr>
<tr><td>Nagelbett füllt sich nach Druck erst nach über 2 Sekunden</td><td>Gewicht steigt</td></tr></table>
<ul><li><b>Blase:</b> Unterbauch tasten und klopfen. Eine pralle, dumpf klingende Vorwölbung bedeutet Harnverhalt.</li><li><b>Nierenlager:</b> Klopfschmerz spricht für Stau oder Infektion.</li><li><b>Haut:</b> Purpura → Vaskulitis; Livedo nach Katheter → Cholesterinembolie.</li><li><b>Herz:</b> Perikardreiben → Dialyse besprechen.</li></ul>
<p class="kt"><b>Merke:</b> Der Volumenstatus entscheidet über die Therapie: Trockene brauchen Flüssigkeit, Nasse nicht. Und immer die Blase tasten.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Diagnose:</b> Ein Kriterium reicht: Kreatinin plus 0,3 mg/dl in 48 Stunden, mindestens 1,5-fach in 7 Tagen oder Urin unter 0,5 ml/kg/h über 6 Stunden.</p>
<table><tr><th>Stadium</th><th>Kreatinin</th><th>Urin</th></tr>
<tr><td>1</td><td>1,5–1,9-fach oder +0,3 mg/dl</td><td>unter 0,5 ml/kg/h für 6–12 h</td></tr>
<tr><td>2</td><td>2,0–2,9-fach</td><td>unter 0,5 ml/kg/h ab 12 h</td></tr>
<tr><td>3</td><td>ab 3-fach, ab 4 mg/dl oder Dialyse</td><td>unter 0,3 ml/kg/h ab 24 h oder Anurie ab 12 h</td></tr></table>
<ol><li><b>Sofort: Blutgasanalyse und EKG.</b> Kalium und pH liegen in Minuten vor; sie können töten.</li><li><b>Bladder-Scan, dann Sonographie.</b> Erweitertes Nierenbecken → postrenal. Kleine Nieren → chronisch.</li><li><b>Urin vor der ersten Infusion abnehmen:</b> Status, Sediment, Natrium, Kreatinin. Infusion und Diuretika verfälschen die Werte.</li><li><b>Blut:</b> Kreatinin, Harnstoff, Elektrolyte, Blutbild, CK, LDH, CRP.</li><li><b>Biopsie:</b> bei Verdacht auf rapid-progressive Glomerulonephritis.</li></ol>
<table><tr><th>Urinbefund</th><th>Spricht für</th></tr>
<tr><td>fraktionelle Natriumexkretion (FENa) unter 1 %, Sediment leer</td><td>prärenal: Gesunde Tubuli sparen Natrium</td></tr>
<tr><td>FENa über 2 %, braune granulierte Zylinder</td><td>Tubulusnekrose</td></tr>
<tr><td>Erythrozytenzylinder, Akanthozyten, Eiweiß</td><td>Glomerulonephritis</td></tr>
<tr><td>Leukozyten ohne Bakterien</td><td>interstitielle Nephritis</td></tr>
<tr><td>Stix „Blut“ positiv, keine Erythrozyten</td><td>Myoglobin → Rhabdomyolyse</td></tr></table>
<p class="kt"><b>Merke:</b> Reihenfolge: Kalium und EKG, Blase und Sonographie, Urin, dann Spezielles. So findet man zuerst, was tötet, und dann, was sofort heilbar ist.</p>
<p class="kt"><b>Merke:</b> FENa unter 1 % = prärenal, über 2 % = Tubulusschaden. Unter Diuretika ist sie unzuverlässig.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td>Prärenales ANV</td><td>trocken oder Schock; Kreatinin fällt nach Volumen in 1–3 Tagen</td></tr>
<tr><td>Akute Tubulusnekrose</td><td>nach Schock oder Gift; granulierte Zylinder; Volumen hilft nicht</td></tr>
<tr><td>Interstitielle Nephritis</td><td>neues Medikament, manchmal Fieber und Ausschlag</td></tr>
<tr><td>Rapid-progressive Glomerulonephritis</td><td>Erythrozytenzylinder, Eiweiß; ANCA, Anti-GBM-Antikörper</td></tr>
<tr><td>HUS, TTP</td><td>Thrombozyten ↓, Hämolyse, Fragmentozyten</td></tr>
<tr><td>Postrenales ANV</td><td>gestautes Nierenbecken oder volle Blase</td></tr>
<tr><td>Chronische Nierenkrankheit (CKD)</td><td>alte Werte schon hoch, kleine Nieren, Anämie, Phosphat ↑; Dauer über 3 Monate</td></tr>
<tr><td>Harnverhalt</td><td>Drang und Schmerz, volle Blase; Anurie dagegen: Blase <b>leer</b></td></tr></table>
<p>Auch eine chronisch kranke Niere kann akut schlechter werden („akut auf chronisch“). Nur alte Werte zeigen das.</p>
<p class="kt"><b>Merke:</b> Kein Urin und volle Blase = Harnverhalt. Kein Urin und leere Blase = Anurie. Akut oder chronisch klären alte Werte und Nierengröße.</p>` },
    { h: '9. Therapie', html: `<p>Es gibt kein Medikament, das die Niere heilt. Sie beseitigen die Ursache und schützen den Patienten, bis sie sich erholt.</p>
<table><tr><th>Form</th><th>Maßnahme</th></tr>
<tr><td>Prärenal, trocken</td><td>balancierte Vollelektrolytlösung, z. B. 500 ml zügig, dann neu untersuchen; Zielwert: mittlerer Blutdruck (MAP) ab 65 mmHg</td></tr>
<tr><td>Prärenal, Herzinsuffizienz</td><td><b>kein</b> Volumen, sondern entstauen</td></tr>
<tr><td>Intrarenal</td><td>Auslöser absetzen; Glomerulonephritis → Nephrologie, Immunsuppression</td></tr>
<tr><td>Postrenal</td><td>Blasenkatheter; bei hohem Hindernis Harnleiterschiene oder Nephrostomie durch die Urologie</td></tr></table>
<ul><li><b>Absetzen:</b> NSAR, Aminoglykoside. <b>Pausieren:</b> ACE-Hemmer, Sartane, Spironolacton, SGLT2-Hemmer und Metformin (Gefahr der Laktatazidose).</li><li><b>Anpassen:</b> Antibiotika, niedermolekulares Heparin, orale Antikoagulanzien. Sie stauen sich an; Blutungen drohen.</li><li><b>Furosemid</b> nur bei Überwässerung, z. B. 40 mg i. v.; nicht bei Volumenmangel. Nebenwirkungen: Hypokaliämie, Hörschaden bei hoher Dosis.</li><li><b>Kein Dopamin</b>, keine „Nierenspülung“, keine Hydroxyethylstärke (HES).</li><li><b>Überwachen:</b> Ein- und Ausfuhr, tägliches Gewicht, Kreatinin, Kalium und Blutgase; bei schwerem Verlauf mehrmals täglich.</li></ul>
<p class="kt"><b>Merke:</b> Ursache weg, Nierengifte weg, Volumen passend, Dosen anpassen, Bilanz führen. Mehr Urin durch Furosemid bedeutet nicht bessere Nierenfunktion.</p>
<p class="kt"><b>Merke:</b> Dialyse nicht vorsorglich, sondern bei AEIOU: Azidose, Elektrolyte (Kalium), Intoxikation, Overload, Urämie – wenn Medikamente nicht reichen.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Notaufnahme:</b> Die Pflege misst Vitalwerte und schreibt ein EKG. Sie nehmen Blut und Blutgase ab und legen einen Zugang.</li><li><b>Alte Werte holen:</b> Hausarztpraxis anrufen, frühere Arztbriefe öffnen.</li><li><b>Schallen Sie selbst</b> Blase und Nieren oder bitten Sie den Diensthabenden darum. Über 300–400 ml und kein Wasserlassen → Katheter.</li><li><b>Medikamentenplan ändern:</b> jede Pause mit Grund und Datum eintragen, sonst wird sie weitergegeben.</li><li><b>Anordnung an die Pflege:</b> „Bitte Ein- und Ausfuhr bilanzieren, täglich wiegen, Meldung bei weniger als 30 ml Urin pro Stunde.“</li><li><b>Oberarzt sofort:</b> Kalium ab 6,5 mmol/l oder EKG-Veränderung, pH unter 7,2, Lungenödem, Anurie, Stadium 3, Verdacht auf Glomerulonephritis.</li><li><b>Nephrologisches Konsil:</b> bei unklarer Ursache, aktivem Sediment oder möglicher Dialyse. Schreiben Sie Kreatininverlauf, Urinmenge und Ihre Frage hinein.</li><li><b>Aufklärung:</b> „Ihre Nieren arbeiten im Moment zu wenig. Meist erholen sie sich. Bitte nehmen Sie keine Schmerzmittel wie Ibuprofen ein.“</li><li><b>Arztbrief:</b> Stadium, Ursache, höchstes und letztes Kreatinin, pausierte Medikamente mit Termin zum Wiederbeginn.</li></ol>
<p class="kt"><b>Merke:</b> Nach Entlassung kontrolliert der Hausarzt Kreatinin und Kalium nach etwa 1–2 Wochen; nach 3 Monaten Kreatinin und Eiweiß im Urin, um eine CKD zu erkennen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Hyperkaliämie:</b> Monitor, Calcium i. v., dann Insulin mit Glucose, Dialyse vorbereiten. Dosen stehen im Thema Elektrolytstörungen.</li><li><b>Lungenödem:</b> aufsetzen, Sauerstoff, Furosemid. Kommt kein Urin, ist die Dialyse der Ausweg.</li><li><b>Infizierte Harnstauung:</b> Fieber und gestautes Nierenbecken → Urologie sofort. Antibiotika allein erreichen den Eiter nicht; der Urin muss abfließen.</li><li><b>Entlastungspolyurie:</b> Nach dem Katheter läuft literweise Urin. Stündlich bilanzieren, Elektrolyte kontrollieren, Verluste teilweise ersetzen.</li><li><b>Rhabdomyolyse:</b> früh viel kristalloide Lösung; Kalium und CK verfolgen; harte, schmerzhafte Muskeln → Kompartmentsyndrom, Chirurgie rufen.</li><li><b>Infektion</b> ist eine häufige Todesursache: Katheter und Zugänge täglich prüfen und früh entfernen.</li></ul>
<p class="kt"><b>Merke:</b> Drei Notfälle beim ANV: Kalium mit EKG-Veränderung, Lungenödem ohne Urin, Fieber mit Harnstau. Alle drei: sofort handeln und Oberarzt rufen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>So bauen Sie Ihre Antwort auf:</p>
<ol><li><b>Definition</b> mit den drei Kriterien.</li><li><b>Einteilung</b> prärenal, intrarenal, postrenal mit je zwei Beispielen.</li><li><b>Diagnostik</b> nach Gefahr: Kalium/EKG → Sonographie → Urin.</li><li><b>Therapie</b> nach Ursache, dann Dialyse-Indikationen.</li></ol>
<p><b>Prüfungsfallen:</b></p>
<ul><li>„Oligurie, also Furosemid?“ – Nein, erst Volumen und Blase prüfen.</li><li>„Dialyse ab welchem Kreatinin?“ – Es gibt keinen festen Wert.</li><li>„Kontrastmittel nötig?“ – Bei Lebensgefahr nicht verzögern; Risiko und Nutzen abwägen.</li></ul>
<p class="kt"><b>Merke:</b> Satz für die Prüfung: „Zuerst schließe ich eine bedrohliche Hyperkaliämie und einen Harnstau aus, dann kläre ich, ob die Ursache prärenal oder intrarenal ist.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AEIOU</dt><dd>Azidose, Elektrolyte, Intoxikation, Overload, Urämie</dd><dt>AKI</dt><dd>acute kidney injury, akute Nierenschädigung</dd><dt>ANCA</dt><dd>antineutrophile zytoplasmatische Antikörper</dd><dt>ANV</dt><dd>akutes Nierenversagen</dd><dt>CK</dt><dd>Kreatinkinase</dd><dt>CKD</dt><dd>chronische Nierenkrankheit</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>FENa</dt><dd>fraktionelle Natriumexkretion</dd><dt>GBM</dt><dd>glomeruläre Basalmembran</dd><dt>HES</dt><dd>Hydroxyethylstärke</dd><dt>HUS</dt><dd>hämolytisch-urämisches Syndrom</dd><dt>LDH</dt><dd>Laktatdehydrogenase</dd><dt>MAP</dt><dd>mittlerer arterieller Druck</dd><dt>NSAR</dt><dd>nichtsteroidale Antirheumatika</dd><dt>SGLT2</dt><dd>Natrium-Glucose-Cotransporter 2</dd><dt>TTP</dt><dd>thrombotisch-thrombozytopenische Purpura</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Stadien (KDIGO)', points: [
      'Akute Nierenschädigung (AKI), mindestens 1 Kriterium: Kreatininanstieg ≥ 0,3 mg/dl in 48 h, oder auf ≥ 1,5-Fache des Ausgangswerts in 7 Tagen, oder Urin < 0,5 ml/kg/h über 6 h',
      'Stadium 1: Kreatinin 1,5–1,9-fach oder +0,3 mg/dl; Urin < 0,5 ml/kg/h für 6–12 h',
      'Stadium 2: 2,0–2,9-fach; Urin < 0,5 ml/kg/h ≥ 12 h',
      'Stadium 3: ≥ 3-fach oder Kreatinin ≥ 4 mg/dl oder Nierenersatztherapie; Urin < 0,3 ml/kg/h ≥ 24 h oder Anurie ≥ 12 h',
      'Bei Diskrepanz zählt das höhere Stadium; potenziell reversibel, erhöht aber Mortalität und CKD-Risiko',
      'Klassischer Verlauf: Schädigung → oligurische Phase (Tage bis Wochen; Gefahr Hyperkaliämie und Überwässerung) → polyurische Phase (Gefahr Exsikkose, Kalium-/Natriumverlust; Retentionswerte können noch steigen) → Erholung über 1–3 Monate; nach Wegfall der Noxe meist Restitutio ad integrum'
    ] },
    { h: 'Ätiologie', points: [
      'Prärenal (ca. 60 %): Hypovolämie (Blutung, Erbrechen, Diarrhö, Diuretika, Pankreatitis, Verbrennung), Hypotonie/Schock, Sepsis, Herzinsuffizienz (kardiorenal), Leberzirrhose (hepatorenal), Medikamente (ACE-Hemmer/ARB, NSAR)',
      'Intrarenal (ca. 35 %): akute Tubulusnekrose (häufigste; ischämisch nach langer prärenaler Phase oder toxisch: Aminoglykoside, Vancomycin, Cisplatin, Kontrastmittel, Myoglobin bei Rhabdomyolyse, Hämoglobin), akute interstitielle Nephritis (Medikamente: Antibiotika, PPI, NSAR), rapid-progressive Glomerulonephritis, Gefäße (Cholesterinembolie, HUS/TTP, Nierenarterienverschluss)',
      'Postrenal (ca. 5 %): Abflusshindernis beider Seiten bzw. Einzelniere – Prostatahyperplasie, Harnverhalt, Steine, Tumoren, retroperitoneale Fibrose; nach Entlastung eines Harnverhalts Entlastungspolyurie mit Volumen- und Elektrolytverlust → bilanzieren',
      'Kinder: häufigste Ursache eines ANV ist das hämolytisch-urämische Syndrom nach EHEC-Enteritis (Details: Thrombozytopenie)'
    ] },
    { h: 'Klinik & Diagnostik', points: [
      'Oft asymptomatisch (Laborbefund); Oligo-/Anurie (nicht obligat), Überwässerung (Ödeme, Lungenödem), urämische Zeichen; polyurische Erholungsphase mit Kalium- und Volumenverlust',
      'Anamnese: Volumenverlust, Medikamente (NSAR, ACE-Hemmer, Diuretika, Antibiotika), Kontrastmittel, Trauma/Immobilisation',
      'Untersuchung: Volumenstatus (Hautturgor, Halsvenen, Ödeme, Lunge), Blase tasten/Bladder-Scan, Haut (Livedo, Purpura)',
      'Labor: Kreatinin, Harnstoff, Kalium, BGA, Blutbild (Thrombopenie, Fragmentozyten), CK, LDH, Urinstatus und -sediment, Natrium und Kreatinin im Urin',
      'Fraktionelle Natriumexkretion: < 1 % prärenal (Tubulus funktioniert), > 2 % renal; unter Diuretika fraktionelle Harnstoffexkretion (< 35 % prärenal)',
      'Kreatinin und Harnstoff steigen verzögert und zeigen nur die Funktion; Tubulusschadensmarker im Urin (z. B. NGAL, KIM-1) sind früher positiv, aber keine Routine',
      'Sonographie: schnellster Test für Harnstau (postrenal), Nierengröße (klein → vorbestehende CKD), V. cava (Volumenstatus); Biopsie bei Verdacht auf RPGN'
    ] },
    { h: 'Therapie', points: [
      'Ursache behandeln: prärenal → balancierte kristalloide Lösung (Vollelektrolytlösung) nach Volumenstatus, Kreislauf stabilisieren (MAP ≥ 65 mmHg); postrenal → Dauerkatheter, Ureterschiene oder Nephrostomie; RPGN → Immunsuppression',
      'Nephrotoxische Medikamente absetzen (NSAR, Aminoglykoside), ACE-Hemmer/ARB, Diuretika und Metformin pausieren; alle Dosierungen anpassen',
      'Bilanzierung (Ein-/Ausfuhr, tägliches Wiegen – einfachster Schutz vor Überwässerung; wegen Katabolie ist ein leichter Gewichtsverlust von ca. 200–400 g/d zu erwarten, gleichbleibendes Gewicht deutet auf Wassereinlagerung), Elektrolyte und BGA engmaschig',
      'Schleifendiuretika nur bei Überwässerung, nicht zur Prävention oder „Nierenspülung“; kein Dopamin',
      'In der Polyurie-Phase Kalium und Volumen ersetzen',
      'Nachsorge: Medikamente mit Termin wieder beginnen, Kreatinin und Albumin im Urin nach 3 Monaten (CKD erkennen)'
    ] },
    { h: 'Akutdialyse – „AEIOU“', points: [
      'A – Azidose: therapierefraktär, pH < 7,15–7,2',
      'E – Elektrolyte: therapierefraktäre Hyperkaliämie (K⁺ > 6,5 mmol/l oder EKG-Veränderungen)',
      'I – Intoxikation mit dialysierbaren Stoffen (Lithium, Methanol, Ethylenglykol, Salicylate)',
      'O – Overload: diuretikarefraktäre Überwässerung mit Lungenödem',
      'U – Urämie: Perikarditis, Enzephalopathie, Blutungen (hohe Harnstoffwerte allein sind keine feste Indikation)',
      'Ein routinemäßig früher Dialysebeginn ohne diese Indikationen bringt keinen Vorteil'
    ] },
    { h: 'Kontrastmittel & Prüfungsfalle', points: [
      'Kontrastmittelassoziiertes ANV: Risiko v. a. bei eGFR < 30 (i. v.) bzw. < 45 (intraarteriell); Prophylaxe: geringe Menge, iso-/niedrigosmolares KM, Hydratation mit NaCl 0,9 % oder Bicarbonat bei Risikopatienten, NSAR pausieren; kein Acetylcystein',
      'Metformin bei eGFR < 30 oder AKI vor KM pausieren',
      'Harnverhalt immer zuerst ausschließen (Bladder-Scan) – einfachste reversible Ursache',
      'Rhabdomyolyse: CK stark ↑, Stix „Blut“ positiv ohne Erythrozyten → großzügige Volumengabe'
    ] }
  ],

  updates: [
    { text: 'KDIGO überarbeitet die AKI-Leitlinie. Der öffentliche Entwurf vom März 2026 (nicht endgültig) empfiehlt balancierte Kristalloide statt NaCl 0,9 %, Dialyse bei Komplikationen statt vorsorglich früh, Nachkontrolle nach 3 Monaten und nimmt Biomarker in die Definition auf. Bis zur Endfassung gelten die Kriterien von 2012.', ref: 'KDIGO AKI/AKD, Entwurf März 2026' },
    { text: 'Schleifendiuretika werden nicht zur Behandlung oder Prävention des ANV gegeben, nur bei Volumenüberladung; „Nierenspülung“ mit Diuretika und Flüssigkeit ist obsolet.', ref: 'KDIGO AKI 2012' },
    { text: 'Volumentherapie mit balancierten kristalloiden Lösungen statt NaCl 0,9 % in großen Mengen; HES ist bei Nierenschädigung kontraindiziert.', ref: 'S3-Leitlinie Volumentherapie 2020' },
    { text: 'Notiz aus 444/Lernkarten: Dialyse bei „Harnstoff > 200 mg/dl“ – heute keine feste Laborgrenze; entscheidend sind Symptome und therapierefraktäre Komplikationen (Studien zu frühem vs. abwartendem Beginn ohne Vorteil des frühen Starts).', ref: 'KDIGO 2012; AKIKI-/STARRT-AKI-Studien' },
    { text: 'Lernkarten: „Glomerulonephritis → Immunglobuline“ ist falsch; RPGN wird mit Glucocorticoiden plus Cyclophosphamid oder Rituximab, ggf. Plasmapherese behandelt.', ref: 'KDIGO Glomerular Diseases 2021' },
    { text: 'Innere in Frage und Antwort nennt „strikte Bettruhe“ und eine Antibiotikaprophylaxe gegen Harnwegsinfekte als Grundmaßnahmen beim ANV sowie ca. 80 % prärenale Fälle. Beides ist nicht mehr empfohlen (keine Prophylaxe, Mobilisation nach Zustand); Blasenkatheter nur bei Bedarf. Der Anteil prärenaler Ursachen wird heute mit ca. 60 % angegeben.', ref: 'KDIGO AKI 2012' }
  ],

  notes: {
    'ANV': 'Akutes Nierenversagen: Die Nierenfunktion fällt innerhalb von Stunden bis Tagen ab. Heute meist „akute Nierenschädigung“ (AKI) genannt, weil auch leichte Formen die Prognose verschlechtern.',
    'AKI': 'Acute kidney injury, akute Nierenschädigung – der international übliche Begriff für das ANV, definiert über Kreatininanstieg oder Urinmenge nach KDIGO.',
    'KDIGO': 'Kidney Disease: Improving Global Outcomes – internationale Leitliniengruppe. Ihre AKI-Kriterien und Stadien 1–3 sind heute Standard.',
    'Retentionswerte': 'Blutwerte, die steigen, wenn die Niere Stoffe nicht mehr ausscheidet – vor allem Kreatinin und Harnstoff.',
    'Restitutio ad integrum': 'Vollständige Heilung ohne bleibenden Schaden.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit. Ein ANV erhöht das Risiko, später eine dauerhafte Nierenschwäche zu entwickeln.',
    'Prärenal': 'Die Ursache liegt „vor“ der Niere: zu wenig Blut kommt an (Volumenmangel, Schock, Herzschwäche). Die Niere selbst ist zunächst gesund und erholt sich schnell, wenn der Kreislauf wieder stimmt.',
    'kardiorenal': 'Herz und Niere ziehen sich gegenseitig herunter: Bei Herzinsuffizienz wird die Niere schlecht durchblutet und gestaut, die Niere hält Wasser zurück und belastet das Herz weiter.',
    'hepatorenal': 'Nierenversagen bei schwerer Lebererkrankung (Zirrhose) durch starke Verengung der Nierengefäße – obwohl die Niere selbst strukturell gesund ist.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane). Wie ACE-Hemmer senken sie den Filterdruck – bei Volumenmangel kann das die GFR stark drücken, daher im ANV pausieren.',
    'ACE-Hemmer': 'Hemmen die Bildung von Angiotensin II, das normalerweise die abführende Arteriole des Glomerulus eng stellt. Ohne diese Gegenregulation fällt bei Volumenmangel der Filterdruck – ANV-Risiko.',
    'NSAR': 'Nichtsteroidale Antirheumatika (z. B. Ibuprofen): hemmen Prostaglandine, die die zuführende Nierenarterie weit halten. Bei Volumenmangel kann so die Nierendurchblutung zusammenbrechen.',
    'Intrarenal': 'Die Niere selbst ist geschädigt – an Tubuli, Interstitium, Glomeruli oder Gefäßen.',
    'akute Tubulusnekrose': 'Absterben der Tubuluszellen durch Sauerstoffmangel (langer Schock) oder Gifte. Abgestorbene Zellen verstopfen die Tubuli; Erholung dauert Tage bis Wochen.',
    'Rhabdomyolyse': 'Zerfall von Skelettmuskulatur (Trauma, langes Liegen, Krampfanfall, Medikamente). Das freigesetzte Myoglobin verstopft und schädigt die Tubuli.',
    'interstitielle Nephritis': 'Entzündung des Bindegewebes zwischen den Tubuli, meist eine allergische Reaktion auf Medikamente. Hinweise: Fieber, Ausschlag, Eosinophile, sterile Leukozyturie.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol): Magensäureblocker, die selten eine allergische interstitielle Nephritis auslösen.',
    'rapid-progressive Glomerulonephritis': 'Glomerulonephritis, bei der die Nierenfunktion in Tagen bis Wochen verloren geht. Notfall: schnelle Biopsie und Immunsuppression, sonst droht die Dialysepflicht.',
    'RPGN': 'Rapid-progressive Glomerulonephritis: rasch fortschreitende Entzündung der Glomeruli mit Halbmonden in der Biopsie. Ohne schnelle Behandlung droht dauerhafte Dialyse.',
    'Cholesterinembolie': 'Nach Kathetereingriffen an der Aorta lösen sich Cholesterinkristalle aus Plaques und verstopfen kleine Nierengefäße. Hinweise: Livedo an den Beinen, Eosinophilie.',
    'HUS': 'Hämolytisch-urämisches Syndrom: Gerinnsel in kleinen Gefäßen zerstören rote Blutkörperchen (Hämolyse), verbrauchen Blutplättchen und schädigen die Niere. Bei Kindern meist nach EHEC-Durchfall.',
    'TTP': 'Thrombotisch-thrombozytopenische Purpura: verwandt mit dem HUS, aber durch Mangel des Enzyms ADAMTS13; neurologische Störungen stehen im Vordergrund. Notfall – Plasmaaustausch.',
    'Postrenal': 'Die Ursache liegt „nach“ der Niere: Der Urin kann nicht abfließen (Harnverhalt, Steine, Tumor). Es muss beide Seiten betreffen (oder eine Einzelniere), damit die Gesamtfunktion fällt.',
    'retroperitoneale Fibrose': 'Bindegewebige Verhärtung hinter dem Bauchfell (Morbus Ormond), die die Harnleiter von außen einschnüren kann – Harnstau beidseits.',
    'Entlastungspolyurie': 'Nach Beseitigung eines länger bestehenden Abflusshindernisses scheidet die Niere große Mengen Urin aus, weil sich die Tubuli erst erholen müssen. Gefahr von Volumen- und Elektrolytverlust – Ein- und Ausfuhr bilanzieren.',
    'EHEC': 'Enterohämorrhagische Escherichia coli: Darmbakterien, die Shigatoxin bilden. Nach blutigem Durchfall kann das Toxin ein HUS auslösen.',
    'Bladder-Scan': 'Kleines Ultraschallgerät, das am Bett die Urinmenge in der Blase misst – schneller Ausschluss eines Harnverhalts ohne Katheter.',
    'Livedo': 'Netzförmige, bläulich-violette Hautzeichnung durch gestörte Durchblutung kleiner Hautgefäße – Hinweis z. B. auf Cholesterinembolie oder Vaskulitis.',
    'Fragmentozyten': 'Zerstückelte rote Blutkörperchen im Blutausstrich. Sie entstehen, wenn Erythrozyten an Gerinnseln in kleinen Gefäßen zerschnitten werden – Leitbefund bei HUS/TTP.',
    'CK': 'Kreatinkinase: Enzym aus der Muskulatur. Stark erhöht (oft > 5000 U/l) spricht sie für eine Rhabdomyolyse.',
    'LDH': 'Laktatdehydrogenase: Enzym, das bei Zellzerfall frei wird. Erhöht bei Hämolyse (z. B. HUS) oder Gewebsuntergang.',
    'BGA': 'Blutgasanalyse: zeigt pH, Bicarbonat und Kalium schnell an – wichtig, um Azidose und Hyperkaliämie beim ANV zu erkennen.',
    'Fraktionelle Natriumexkretion': 'Anteil des gefilterten Natriums, der im Urin landet. Ist die Niere nur schlecht durchblutet, hält ein gesunder Tubulus Natrium gierig zurück (< 1 %); ist der Tubulus kaputt, verliert er es (> 2 %).',
    'FENa': 'Fraktionelle Natriumexkretion (Natrium im Urin geteilt durch Natrium im Serum, im Verhältnis zum Kreatinin). Hilft, prärenales von renalem ANV zu trennen.',
    'fraktionelle Harnstoffexkretion': 'Wie FENa, aber mit Harnstoff. Diuretika verfälschen die Natriumausscheidung, den Harnstoff aber kaum – darum nimmt man ihn unter Diuretika.',
    'NGAL': 'Neutrophil Gelatinase-Associated Lipocalin: Eiweiß, das geschädigte Tubuluszellen schnell freisetzen. Steigt Stunden vor dem Kreatinin, ist aber noch keine Routine.',
    'KIM-1': 'Kidney Injury Molecule 1: Marker im Urin für geschädigte proximale Tubuluszellen – früh positiv, bisher vor allem in Studien genutzt.',
    'V. cava': 'Vena cava inferior (untere Hohlvene). Im Ultraschall zeigen ihre Weite und ihr Atemkollaps grob, ob der Patient eher zu wenig oder zu viel Volumen hat.',
    'balancierte kristalloide Lösung': 'Infusion, deren Salzzusammensetzung dem Blutplasma ähnelt (z. B. Ringer-Acetat). Sie belastet weniger mit Chlorid als reine Kochsalzlösung und schützt so die Niere.',
    'MAP': 'Mittlerer arterieller Druck: der durchschnittliche Blutdruck über einen Herzschlag. Unter etwa 65 mmHg reicht die Durchblutung der Organe, auch der Niere, oft nicht mehr.',
    'Nephrostomie': 'Ein Katheter wird durch die Haut direkt ins Nierenbecken gelegt, damit gestauter Urin nach außen abfließen kann.',
    'Katabolie': 'Abbaustoffwechsel: Der kranke Körper baut Muskel- und Fettgewebe ab. Deshalb ist ein leichter täglicher Gewichtsverlust normal – bleibt das Gewicht gleich, wird Wasser eingelagert.',
    'AEIOU': 'Merkwort für die Notfall-Dialyse-Indikationen: Azidose, Elektrolyte (Kalium), Intoxikation, Overload (Überwässerung), Urämie.',
    'EKG': 'Elektrokardiogramm. Bei Hyperkaliämie zeigt es gefährliche Veränderungen (hohe T-Wellen, breiter QRS) – dann ist rasches Handeln nötig.',
    'KM': 'Kontrastmittel, hier jodhaltiges Röntgen-/CT-Kontrastmittel. Es kann vor allem bei vorgeschädigter Niere die Funktion vorübergehend verschlechtern.',
    'NaCl': 'Natriumchlorid, Kochsalz. „NaCl 0,9 %“ ist isotone Kochsalzlösung, die zur Vorwässerung vor Kontrastmittel genutzt wird.',
    'ACC': 'Acetylcystein: Schleimlöser und Antidot bei Paracetamolvergiftung. Zur Vorbeugung des Kontrastmittel-ANV wirkt es nicht und wird nicht mehr empfohlen.',
    'eGFR': 'Geschätzte glomeruläre Filtrationsrate aus dem Kreatinin. Sie entscheidet, wie hoch das Risiko eines Kontrastmittel-ANV ist und wie Medikamente dosiert werden.',
    'ANCA': 'Antineutrophile zytoplasmatische Antikörper: Autoantikörper gegen weiße Blutkörperchen. Sie weisen auf eine Gefäßentzündung (Vaskulitis) hin, die die Nierenkörperchen rasch zerstören kann.',
    'Anti-GBM': 'Antikörper gegen die glomeruläre Basalmembran, die Filterhaut der Niere. Sie verursachen eine rasch fortschreitende Glomerulonephritis, oft mit Lungenblutung (Goodpasture-Syndrom).',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Hoch vor allem bei bakterieller Infektion, z. B. Sepsis als Ursache des ANV.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Das oft nötige Kontrastmittel kann eine kranke Niere belasten, darum zuerst Ultraschall.',
    'ESUR': 'European Society of Urogenital Radiology: europäische Fachgesellschaft, deren Leitlinie den sicheren Einsatz von Kontrastmitteln regelt.',
    'HES': 'Hydroxyethylstärke: künstliche Infusionslösung zum Auffüllen des Kreislaufs. Sie kann die Niere schädigen und ist bei Nierenversagen und Sepsis kontraindiziert.',
    'SGLT2': 'Natrium-Glucose-Cotransporter 2 im Nierenkanälchen. SGLT2-Hemmer (z. B. Dapagliflozin) schwemmen Zucker und Wasser aus; bei akuter Krankheit mit Volumenmangel pausieren (Austrocknung, Ketoazidose).',
    'Oligurie': 'Zu wenig Urin: unter 500 ml am Tag. Pro Stunde gilt beim ANV weniger als 0,5 ml je kg Körpergewicht.',
    'Urämie': 'Vergiftung durch Stoffe, die die Niere sonst ausscheidet. Zeichen: Übelkeit, Juckreiz, Verwirrtheit, Blutungen, Entzündung des Herzbeutels.',
    'Akanthozyten': 'Verformte rote Blutkörperchen mit Ausstülpungen („Mickymaus-Ohren“) im Urin. Sie wurden durch den kranken Filter gepresst und sprechen für eine Glomerulonephritis.',
    'Erythrozytenzylinder': 'Rote Blutkörperchen, im Nierenkanälchen zu einem Ausguss verklebt. Die Blutung kommt also aus der Niere, nicht aus der Blase – typisch für Glomerulonephritis.',
    'triple whammy': 'Englisch „dreifacher Schlag“: ACE-Hemmer (oder Sartan), Diuretikum und NSAR zusammen. Jedes Mittel senkt auf anderem Weg den Filterdruck der Niere.',
    'Kompartmentsyndrom': 'Druckanstieg in einer Muskelloge durch Schwellung. Der Muskel bekommt kein Blut mehr. Zeichen: harter Muskel, starker Schmerz beim Dehnen, Taubheit. Notfall-Operation (Faszienspaltung).'
  },
  flashcards: [
    { q: 'KDIGO-Kriterien des ANV?', a: 'Kreatinin +0,3 mg/dl in 48 h, oder ≥ 1,5-fach in 7 Tagen, oder Urin < 0,5 ml/kg/h über 6 h.' },
    { q: 'Häufigste Form des ANV?', a: 'Prärenal (ca. 60 %).' },
    { q: 'Häufigste intrarenale Ursache?', a: 'Akute Tubulusnekrose (ischämisch oder toxisch).' },
    { q: 'FENa bei prärenalem ANV?', a: '< 1 %.' },
    { q: 'Was bei FENa unter Diuretika?', a: 'Fraktionelle Harnstoffexkretion (< 35 % = prärenal).' },
    { q: 'Erste Bildgebung beim ANV?', a: 'Sonographie (Harnstau, Nierengröße).' },
    { q: 'Akutdialyse-Indikationen?', a: 'AEIOU: Azidose, Elektrolyte (K⁺), Intoxikation, Overload, Urämie.' },
    { q: 'Rolle von Furosemid beim ANV?', a: 'Nur bei Überwässerung; keine Prävention, keine Verbesserung der Nierenfunktion.' },
    { q: 'Kontrastmittelprophylaxe bei Risikopatienten?', a: 'Hydratation mit NaCl 0,9 %, wenig KM, Nephrotoxine pausieren; kein ACC.' },
    { q: 'Gefahr in der polyurischen Phase?', a: 'Hypokaliämie und Volumenmangel.' },
    { q: 'Einfachste tägliche Bilanzkontrolle beim ANV?', a: 'Tägliches Wiegen.' },
    { q: 'Häufigste Ursache eines ANV im Kindesalter?', a: 'Hämolytisch-urämisches Syndrom (meist nach EHEC-Enteritis).' },
    { q: 'Warum schadet Ibuprofen der Niere bei Volumenmangel?', a: 'Es hemmt Prostaglandine, die das zuführende Gefäß weit halten; die Durchblutung des Glomerulus fällt.' },
    { q: 'Warum erhöhen ACE-Hemmer bei Volumenmangel das ANV-Risiko?', a: 'Angiotensin II fehlt, das abführende Gefäß wird weit, der Filterdruck sinkt.' },
    { q: 'Wie unterscheiden Sie Anurie und Harnverhalt am Bett?', a: 'Bladder-Scan: Blase leer = Anurie, Blase voll = Harnverhalt.' },
    { q: 'Worauf deuten kleine Nieren in der Sonographie hin?', a: 'Auf eine chronische Nierenkrankheit, kein rein akutes Geschehen.' },
    { q: 'Urinstix „Blut“ positiv, im Sediment keine Erythrozyten – woran denken Sie?', a: 'Myoglobin bei Rhabdomyolyse (CK bestimmen); auch Hämoglobin bei Hämolyse.' },
    { q: 'Fieber und Harnstau: Was ist zuerst nötig?', a: 'Notfall-Entlastung durch die Urologie (Schiene oder Nephrostomie) plus Antibiotika i. v.' },
    { q: 'Welche Kontrolle ist 3 Monate nach einem ANV nötig?', a: 'Kreatinin/eGFR und Albumin im Urin, um eine chronische Nierenkrankheit zu erkennen.' },
    { q: 'Hydratation vor Kontrastmittel i. v. bei eGFR unter 30?', a: 'NaCl 0,9 % 1 ml/kg/h, 3–4 h vorher bis 4–6 h nachher (ESUR 2018); nicht bei Überwässerung.' }
  ],

  pruefung: [
    { q: 'Ein 78-jähriger Patient mit Diarrhö seit drei Tagen hat ein Kreatinin von 2,8 mg/dl (Ausgangswert 1,0) und nimmt Ramipril, HCT und Ibuprofen. Wie gehen Sie vor?', a: 'Es handelt sich um ein akutes Nierenversagen KDIGO Stadium 2, am ehesten prärenal durch Volumenmangel, verstärkt durch die „triple whammy“-Kombination aus ACE-Hemmer, Diuretikum und NSAR. Ich pausiere alle drei Medikamente und beginne eine Volumentherapie mit balancierter Vollelektrolytlösung unter Bilanzierung. Ich kontrolliere Kalium, BGA, Urinstatus und Natrium im Urin und mache eine Sonographie, um einen Harnstau auszuschließen. Kreatinin und Diurese verfolge ich täglich. Bei therapierefraktärer Hyperkaliämie, Azidose oder Überwässerung wäre eine Dialyse nötig.' },
    { q: 'Wie unterscheiden Sie prärenales, intrarenales und postrenales Nierenversagen?', a: 'Anamnese und Volumenstatus geben den ersten Hinweis: Volumenverlust oder Hypotonie sprechen für prärenal, nephrotoxische Medikamente oder Kontrastmittel für renal. Die Sonographie zeigt bei postrenaler Ursache einen Harnstau, und mit dem Bladder-Scan schließe ich einen Harnverhalt aus. Im Urin spricht eine fraktionelle Natriumexkretion unter 1 % für prärenal, darüber eher für eine Tubulusschädigung. Das Sediment hilft weiter: granulierte Zylinder bei Tubulusnekrose, Erythrozytenzylinder und Akanthozyten bei Glomerulonephritis, Leukozyten und Eosinophile bei interstitieller Nephritis.' },
    { q: 'Ein Patient mit ANV hat Kalium 7,1 mmol/l und breite QRS-Komplexe. Was tun Sie?', a: 'Das ist ein lebensbedrohlicher Notfall. Ich lege den Patienten an den Monitor und gebe sofort Calciumgluconat 10 % i. v. zum Membranschutz. Dann verschiebe ich Kalium nach intrazellulär mit Altinsulin und Glucose und vernebeltem Salbutamol, bei Azidose zusätzlich Bicarbonat. Gleichzeitig organisiere ich die Elimination: Diuretikum, falls der Patient noch Urin ausscheidet, Kaliumbinder und, da das ANV die Ursache ist, eine notfallmäßige Hämodialyse. Kaliumhaltige Infusionen und Medikamente setze ich ab.' },
    { q: 'Ein 76-jähriger Mann hat Unterbauchschmerzen und seit gestern kaum Urin gelassen. Kreatinin 4,2 mg/dl. Wie gehen Sie vor?', a: 'Ich denke zuerst an ein postrenales Nierenversagen durch Harnverhalt, zum Beispiel bei Prostatahyperplasie. Ich taste und klopfe den Unterbauch, mache einen Bladder-Scan und bestimme gleichzeitig Kalium in der Blutgasanalyse und ein EKG. Bei voller Blase lege ich steril einen Dauerkatheter; gelingt das nicht, rufe ich die Urologie für einen suprapubischen Katheter. Die Sonographie zeigt, ob das Nierenbecken gestaut ist. Danach bilanziere ich stündlich, weil eine Entlastungspolyurie mit Volumen- und Elektrolytverlust droht. Fällt das Kreatinin nicht, suche ich eine weitere Ursache.' },
    { q: 'Wann dialysieren Sie einen Patienten mit akutem Nierenversagen, und warum nicht einfach früh?', a: 'Ich richte mich nach Komplikationen, die auf Medikamente nicht ansprechen: Azidose, Hyperkaliämie, Vergiftung mit dialysierbaren Stoffen, Überwässerung mit Lungenödem und Urämie mit Perikarditis oder Enzephalopathie. Einen festen Kreatinin- oder Harnstoffwert gibt es nicht. Große Studien fanden keinen Überlebensvorteil durch einen vorsorglich frühen Beginn. Manche Patienten erholen sich ohne Dialyse, und ihnen bleiben Katheterinfektion, Blutung und Blutdruckabfall erspart. Die Entscheidung treffe ich mit Oberarzt und Nephrologie.' },
    { q: 'Erklären Sie einem Patienten nach einem akuten Nierenversagen, worauf er zu Hause achten soll.', a: 'Ich sage: „Ihre Nieren waren vorübergehend überlastet und haben sich weitgehend erholt. Bitte nehmen Sie kein Ibuprofen oder Diclofenac, auch nicht ohne Rezept aus der Apotheke. Bei Durchfall, Erbrechen oder Fieber rufen Sie früh Ihren Hausarzt an, denn einige Tabletten müssen dann vielleicht pausieren. Setzen Sie bitte nichts allein ab. In ein bis zwei Wochen kontrolliert der Hausarzt Ihre Blutwerte und nach drei Monaten auch den Urin.“ Danach lasse ich den Patienten die wichtigsten Punkte wiederholen und dokumentiere das Gespräch.' }
  ],

  fall: {
    titel: 'Nach dem Sturz lange gelegen',
    grund: 'Herr M., 71 Jahre, wird vom Rettungsdienst gebracht, nachdem ihn die Nachbarin am Boden seiner Wohnung gefunden hat.',
    anamnese: '<p><b>Triage:</b> dringlich, denn er ist schwach und tachykard. Die Pflege schließt den Monitor an, schreibt ein EKG und legt mit Ihnen einen Zugang.</p><p>„Was ist passiert?“ – Er sei gestern Nachmittag über den Teppich gestolpert und nicht mehr hochgekommen. „Wie lange lagen Sie?“ – Etwa 18 Stunden. „Waren Sie bewusstlos? Haben Sie den Kopf angeschlagen?“ – Nein. „Konnten Sie trinken?“ – Nein. „Wann haben Sie zuletzt Wasser gelassen, und wie sah es aus?“ – Heute früh wenig, braun wie Cola. „Wo tut es weh?“ – Rechter Oberschenkel und Gesäß. „Welche Medikamente nehmen Sie?“ – Ramipril, Atorvastatin; seit einer Woche Ibuprofen gegen Knieschmerzen.</p>',
    befunde: '<p>RR 98/60 mmHg, Puls 112/min, Atemfrequenz 22/min, Temperatur 36,1 °C, SpO₂ 96 %. Wach, orientiert. Zunge trocken, Halsvenen leer, Lunge frei. Blase nicht tastbar. Rechter Oberschenkel gerötet und druckschmerzhaft, aber weich; Fußpulse, Gefühl und Zehenbewegung normal.</p><p><b>Bedeutung:</b> Er ist ausgetrocknet. Der gedrückte Muskel kann zerfallen sein. Weiche Loge und normales Gefühl sprechen im Moment gegen ein Kompartmentsyndrom; das muss man wiederholt prüfen.</p>',
    diagnostik: '<p><b>Blutgasanalyse (nach 5 Minuten):</b> pH 7,27, Bicarbonat 16 mmol/l, Kalium 6,6 mmol/l. <b>EKG:</b> hohe, spitze T-Wellen, QRS normal.</p><p><b>Labor:</b> Kreatinin 3,3 mg/dl (Hausarzt vor drei Monaten: 1,0), Harnstoff 118 mg/dl, CK 42.000 U/l, Calcium 1,95 mmol/l, Phosphat ↑.</p><p><b>Urin:</b> Stix Blut dreifach positiv, im Sediment keine Erythrozyten, braune granulierte Zylinder.</p><p><b>Sonographie:</b> normal große Nieren, kein Stau, Blase 60 ml. <b>Röntgen</b> Becken und Hüfte: keine Fraktur.</p><p><b>Deutung:</b> Kreatinin 3,3-fach = Stadium 3. Zwei Ursachen: Volumenmangel und Myoglobin. Kein Harnstau.</p>',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 71 Jahre, vorstellen, der nach einem Sturz etwa 18 Stunden am Boden lag. Er klagt über Schmerzen im rechten Oberschenkel und berichtet über wenig, dunkelbraunen Urin. Vorbekannt ist eine arterielle Hypertonie; er nimmt Ramipril, Atorvastatin und seit einer Woche Ibuprofen. Er ist hypoton, tachykard und exsikkiert. Laborchemisch zeigen sich ein Kreatinin von 3,3 mg/dl bei einem Ausgangswert von 1,0, eine CK von 42.000 U/l und ein Kalium von 6,6 mmol/l mit spitzen T-Wellen im EKG. Sonographisch besteht kein Harnstau. Ich gehe von einem akuten Nierenversagen KDIGO Stadium 3 bei Rhabdomyolyse und Volumenmangel mit bedrohlicher Hyperkaliämie aus. Wir haben Calciumgluconat, Insulin mit Glucose und Volumen gegeben und den Patienten auf die Intensivstation aufgenommen.',
      diagnose: 'Akutes Nierenversagen KDIGO Stadium 3 bei Rhabdomyolyse und Volumenmangel, begünstigt durch Ibuprofen und Ramipril, mit Hyperkaliämie und metabolischer Azidose.',
      ddx: '<ul><li><b>Rein prärenales ANV:</b> erklärt weder CK noch granulierte Zylinder.</li><li><b>Postrenales ANV:</b> Blase leer, Nierenbecken nicht gestaut.</li><li><b>Glomerulonephritis:</b> brauner Urin möglich, aber es fehlen Erythrozyten und Erythrozytenzylinder.</li><li><b>Chronische Nierenkrankheit:</b> Kreatinin war vor drei Monaten normal, Nieren normal groß.</li><li><b>Hämolyse:</b> Stix ebenfalls positiv, aber die CK wäre nicht so hoch.</li></ul>',
      vorgehen: '<ol><li><b>Monitor und Calciumgluconat 10 % 30 ml i. v. über 10 Minuten</b>, weil das EKG verändert ist. Es schützt das Herz, senkt das Kalium aber nicht.</li><li><b>Oberarzt sofort anrufen:</b> „Kalium 6,6 mit spitzen T-Wellen, Kreatinin 3,3, CK 42.000 nach langem Liegen. Calcium läuft. Ich brauche einen Intensivplatz und die Nephrologie.“</li><li><b>10 IE Altinsulin mit 25 g Glucose i. v.</b>, dazu Salbutamol vernebelt; Blutzucker stündlich.</li><li><b>Urin abnehmen und schallen</b>, um einen Stau auszuschließen.</li><li><b>Blasenkatheter</b> zur stündlichen Messung: Hier steuert die Urinmenge die Infusion.</li><li><b>Ibuprofen, Ramipril und Atorvastatin stoppen</b> und mit Grund dokumentieren.</li><li><b>Oberschenkel alle paar Stunden prüfen:</b> hart, starker Dehnungsschmerz, Taubheit → sofort Chirurgie.</li></ol>',
      therapie: '<p><b>Volumen:</b> kristalloide Lösung, zuerst 1 Liter in der ersten Stunde, danach nach Urinmenge (Ziel etwa 200–300 ml/h), Lunge und Gewicht. Alkalisierung des Urins ist nicht nötig.</p><p><b>Calcium:</b> Der niedrige Wert bleibt sonst unbehandelt, solange keine Krämpfe auftreten; später steigt er oft von selbst über die Norm.</p><p><b>Verlauf:</b> Kalium nach 2 Stunden 5,6, nach 12 Stunden 4,9 mmol/l; Urin 180–250 ml/h. Eine Dialyse ist nicht nötig, weil Kalium, Säure und Wasser beherrschbar sind. CK fällt täglich, Kreatinin steigt bis 3,9 und sinkt ab Tag 4.</p><p><b>Viel-Urin-Phase:</b> 4 Liter am Tag; Kalium 3,3 mmol/l wird ersetzt.</p><p><b>Entlassung Tag 12:</b> Kreatinin 1,4 mg/dl. Sturzursache klären, Hausnotruf und Pflegebedarf mit dem Sozialdienst besprechen.</p><p><b>Arztbrief:</b> kein Ibuprofen; Ramipril nach Laborkontrolle in 1–2 Wochen erneut prüfen; Statin erst bei normaler CK neu entscheiden; Kreatinin und Albumin im Urin nach 3 Monaten.</p>'
    }
  },

  mcqs: [
    { q: 'Welche Maßnahme ist beim oligurischen ANV ohne Überwässerung nicht empfohlen?', options: ['Pausieren von NSAR', 'Furosemid zur Steigerung der Diurese', 'Sonographie der Nieren', 'Anpassung der Medikamentendosen'], answer: 1, explain: 'A falsch: Nephrotoxine absetzen ist richtig. B richtig: Diuretika verbessern die Nierenfunktion nicht und sind nur bei Überwässerung indiziert. C falsch: Sonographie ist Standard. D falsch: Dosisanpassung ist Pflicht.' },
    { q: 'Eine 80-jährige Frau hat seit drei Tagen Durchfall. Kreatinin 2,4 (früher 0,9) mg/dl, Zunge trocken, Halsvenen leer. FENa 0,4 %. Welche Aussage stimmt?', options: ['Akute Tubulusnekrose, Dialyse vorbereiten', 'Prärenales ANV, balancierte Vollelektrolytlösung geben', 'Postrenales ANV, Nephrostomie', 'Glomerulonephritis, sofort Cortison', 'Chronische Nierenkrankheit, keine Therapie'], answer: 1, explain: 'B richtig: Sie ist trocken, und gesunde Tubuli sparen Natrium (FENa unter 1 %). A falsch: Bei Tubulusnekrose läge die FENa meist über 2 %. C falsch: Dafür bräuchte es einen Harnstau in der Sonographie. D falsch: Es fehlen Erythrozytenzylinder und Eiweiß. E falsch: Der frühere Wert war normal. Merkhilfe: Durstige Niere spart Salz.' },
    { q: 'Ein Patient mit ANV hat seit 8 Stunden keinen Urin im Katheterbeutel. Was prüfen Sie zuerst?', options: ['Nierenbiopsie', 'Ob der Katheter verstopft oder abgeknickt ist, dazu Bladder-Scan', 'Furosemid-Dauerinfusion', 'CT mit Kontrastmittel', 'ANCA-Titer'], answer: 1, explain: 'B richtig: Ein verstopfter Katheter ist häufig und sofort zu beheben; der Scan zeigt, ob die Blase voll ist. A falsch: Die Biopsie kommt erst nach Ausschluss einfacher Ursachen. C falsch: Bei verstopftem Abfluss oder Volumenmangel schadet Furosemid. D falsch: Kontrastmittel ist hier unnötig; Sonographie genügt. E falsch: Antikörper sucht man bei aktivem Sediment. Merkhilfe: erst der Schlauch, dann die Niere.' },
    { q: 'Welcher Befund ist eine Indikation zur Akutdialyse?', options: ['Kreatinin 5 mg/dl ohne Beschwerden', 'Harnstoff 180 mg/dl ohne Beschwerden', 'Lungenödem mit Anurie trotz Furosemid', 'Kalium 5,4 mmol/l bei normalem EKG', 'Oligurie seit 6 Stunden bei Exsikkose'], answer: 2, explain: 'C richtig: Overload, der auf Medikamente nicht anspricht; das Wasser muss heraus. A und B falsch: Laborwerte allein reichen nicht, entscheidend sind Komplikationen. D falsch: leichte Hyperkaliämie, zuerst Medikamente und Ernährung prüfen. E falsch: Hier fehlt Volumen, keine Dialyse. Merkhilfe: AEIOU und „trotz Therapie“.' },
    { q: 'Zehn Tage nach Beginn einer Behandlung mit Pantoprazol und Amoxicillin steigt das Kreatinin. Der Patient hat Fieber und Ausschlag, im Urin Leukozyten ohne Bakterien. Was ist am wahrscheinlichsten?', options: ['Interstitielle Nephritis', 'Harnverhalt', 'Hepatorenales Syndrom', 'Nierenarterienembolie'], answer: 0, explain: 'A richtig: allergische Reaktion im Nierengewebe; Auslöser absetzen, Nephrologie fragen, eventuell Glucocorticoide. B falsch: Die Blase wäre voll, Ausschlag passt nicht. C falsch: braucht eine schwere Leberkrankheit. D falsch: macht plötzlichen Flankenschmerz und hohe LDH. Merkhilfe: neues Medikament + Ausschlag + Kreatinin = Interstitium.' },
    { q: 'Bei welcher Kombination droht bei einer Magen-Darm-Grippe am ehesten ein ANV?', options: ['Paracetamol und Pantoprazol', 'Ramipril, Hydrochlorothiazid und Ibuprofen', 'Metoprolol und Simvastatin', 'Levothyroxin und Vitamin D'], answer: 1, explain: 'B richtig: „triple whammy“ – Diuretikum entzieht Volumen, NSAR verengt den Zufluss, ACE-Hemmer weitet den Abfluss; der Filterdruck bricht zusammen. A falsch: Paracetamol ist in üblicher Dosis für die Niere günstiger als NSAR. C falsch: beide greifen nicht in den Filterdruck ein. D falsch: kein akuter Einfluss auf die Durchblutung der Niere. Merkhilfe: wenig Wasser, Zufluss zu, Abfluss auf.' }
  ]
});
