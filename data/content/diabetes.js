STUDY_CONTENT.add({
  units: ['diabetes'],
  title: 'Diabetes mellitus (inkl. Hypoglykämie)',
  verified: '2026-12-22',
  tiefe: 'voll',
  guidelines: [
    'Nationale VersorgungsLeitlinie Typ-2-Diabetes (BÄK/KBV/AWMF, Version 3, 2023)',
    'S3-Leitlinie Therapie des Typ-1-Diabetes (DDG, AWMF 057-013, Version 5.1, 2023)',
    'DDG-Praxisempfehlungen (2025): Definition und Diagnostik, Therapie des Typ-2-Diabetes, Diabetes im Krankenhaus, Diabetische Neuropathie, Diabetisches Fußsyndrom',
    'DDG-Praxisempfehlungen Nephropathie bei Diabetes sowie Diabetische Retinopathie und Makulopathie (DDG, 2024)',
    'Konsensusbericht Hyperglykämische Krisen bei Erwachsenen (ADA/EASD, 2024)',
    'S3-Leitlinie Gestationsdiabetes mellitus (DDG/DGGG, AWMF 057-008, Version 4.0, 2026)',
    'ESC-Leitlinie Management kardiovaskulärer Erkrankungen bei Diabetes (ESC, 2023)',
    'KDIGO-Leitlinie Diabetes-Management bei chronischer Nierenerkrankung (KDIGO, 2022)'
  ],
  sources: ['Amboss-Zusammenfassung S. 153–161', 'Lernkarten S. 89–97', '444 S. 431–442', 'Innere Medizin in Frage und Antwort S. 76, 99–102', 'Lehrbuch KP Medizin S. 51–52, 214–219, 322', 'Last Minute Pharmakologie S. 104–111', 'Medikamentenprofile S. 12, 24–25', 'Medikamente kurz S. 6'],
  lecture: [
    { h: '1. Einführung', html: `<p class="kt"><b>Merke:</b> Diabetes mellitus heißt: Der Blutzucker ist dauerhaft zu hoch, weil Insulin fehlt (Typ 1) oder schlecht wirkt und später nicht mehr reicht (Typ 2).</p>
<p>In deutschen Kliniken hat etwa jeder fünfte Patient Diabetes, oft nur als „Nebendiagnose“. Sie treffen ihn also auf jeder Station.</p>
<p>Gefährlich ist er auf zwei Wegen: <b>akut</b> durch Entgleisung oder Unterzuckerung, <b>langsam</b> durch Schäden an Gefäßen, Nerven, Augen und Nieren.</p>` },
    { h: '2. Grundlagen', html: `<p>Insulin ist der Schlüssel, der Zucker in Muskel- und Fettzellen lässt. Es baut Speicher auf und bremst in der Leber die Zuckerneubildung (Glukoneogenese) und den Fettabbau.</p>
<table><tr><th>Insulin fehlt</th><th>Folge</th></tr>
<tr><td>Zucker bleibt im Blut</td><td>Hyperglykämie</td></tr>
<tr><td>Über etwa 180 mg/dl schafft die Niere die Rückgewinnung nicht (Nierenschwelle)</td><td>Zucker im Urin zieht Wasser mit → viel Urin, Durst, Austrocknung</td></tr>
<tr><td>Fett wird ungebremst abgebaut</td><td>Ketonkörper (Säuren) → Ketoazidose</td></tr>
<tr><td>Kalium bleibt außerhalb der Zellen</td><td>Kalium im Blut normal oder hoch, im Körper zu wenig</td></tr></table>
<p class="kt"><b>Merke:</b> Insulin ist das einzige Hormon, das den Blutzucker senkt. Es schiebt auch Kalium in die Zellen – das ist bei der Ketoazidose lebenswichtig.</p>` },
    { h: '3. Krankheitsverständnis', html: `<table><tr><th></th><th>Typ 1</th><th>Typ 2</th></tr>
<tr><td>Häufigkeit</td><td>5–10 %</td><td>etwa 90 %</td></tr>
<tr><td>Ursache</td><td>Immunsystem zerstört die β-Zellen → <b>absoluter</b> Insulinmangel</td><td>Insulinresistenz, dann erschöpfte β-Zellen → <b>relativer</b> Mangel</td></tr>
<tr><td>Patient</td><td>oft jung und schlank</td><td>meist älter, übergewichtig, Hypertonie</td></tr>
<tr><td>Beginn</td><td>Tage bis Wochen, oft Ketoazidose</td><td>schleichend, Zufallsbefund</td></tr>
<tr><td>Labor</td><td>Autoantikörper (GAD65, IA-2, ZnT8), C-Peptid niedrig</td><td>keine Antikörper, C-Peptid anfangs hoch</td></tr>
<tr><td>Therapie</td><td>immer Insulin</td><td>Lebensstil, Tabletten, später evtl. Insulin</td></tr></table>
<p><b>Andere Formen:</b> Typ 3 mit bekannter Ursache, z. B. pankreopriv (3c), durch Kortison oder genetisch (MODY); Gestationsdiabetes in der Schwangerschaft.</p>
<p class="kt"><b>Merke:</b> Schlanker Erwachsener mit „Typ 2“, dem Tabletten bald nicht reichen → an LADA (später Autoimmundiabetes) denken und Antikörper bestimmen.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Beschwerde</th><th>Warum</th></tr>
<tr><td>viel Urin (Polyurie), Durst (Polydipsie)</td><td>Zucker zieht Wasser in den Urin</td></tr>
<tr><td>Gewichtsverlust trotz Essen</td><td>ohne Insulin werden Fett und Muskeln abgebaut, vor allem bei Typ 1</td></tr>
<tr><td>Müdigkeit</td><td>der Zucker kommt nicht in die Zellen</td></tr>
<tr><td>verschwommenes Sehen</td><td>die Augenlinse quillt</td></tr>
<tr><td>Pilz im Genitalbereich, Harnwegsinfekt, schlechte Wundheilung</td><td>Zucker nährt Keime, die Abwehr ist schwächer</td></tr>
<tr><td>Kribbeln, taube Füße</td><td>Nervenschaden, manchmal erstes Zeichen des Typ 2</td></tr></table>
<p class="kt"><b>Merke:</b> Durst + viel Urin + Gewichtsverlust → sofort Blutzucker messen. Kommen Erbrechen, Bauchschmerz oder tiefe Atmung dazu → Ketoazidose, Notfall.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Worauf es ankommt</th></tr>
<tr><td>„Haben Sie mehr Durst als sonst? Müssen Sie nachts Wasser lassen? Seit wann?“</td><td>Tage → Typ 1, Monate → Typ 2</td></tr>
<tr><td>„Haben Sie abgenommen, ohne es zu wollen?“</td><td>Insulinmangel, Tumor</td></tr>
<tr><td>„Hat jemand in der Familie Zucker?“</td><td>Typ 2, MODY</td></tr>
<tr><td>„Welche Medikamente nehmen Sie, auch Kortison?“</td><td>Auslöser</td></tr>
<tr><td>Bekannter Diabetes: „Was spritzen oder nehmen Sie, und wann zuletzt? Was haben Sie heute gegessen?“</td><td>Fehler, Unterzuckerung</td></tr>
<tr><td>„Hatten Sie Unterzuckerungen? Merken Sie das rechtzeitig?“</td><td>Wahrnehmungsstörung</td></tr>
<tr><td>„Spüren Sie Ihre Füße? Haben Sie Wunden?“</td><td>Neuropathie, Fußsyndrom</td></tr></table>
<p class="kt"><b>Merke:</b> Bei bekanntem Diabetes immer fragen: Typ, seit wann, Medikamente mit Dosis, letzter HbA1c, Unterzuckerungen, Augen, Nieren, Füße, Herz.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Lassen Sie Schuhe <b>und Strümpfe</b> ausziehen. Der Patient spürt seine Wunde oft nicht und erzählt nichts davon.</p>
<table><tr><th>Was und wie</th><th>Befund → Bedeutung</th></tr>
<tr><td>Bewusstsein, Atmung, Hautfalte, Blutdruck</td><td>tiefe Kussmaul-Atmung, Azetongeruch → Ketoazidose; stehende Falte → Austrocknung</td></tr>
<tr><td>Gewicht, BMI, Bauchumfang</td><td>metabolisches Syndrom</td></tr>
<tr><td>Spritzstellen tasten</td><td>Verdickung (Lipohypertrophie) → Insulin wirkt unzuverlässig</td></tr>
<tr><td>Stimmgabel nach Rydel-Seiffer an der Großzehe (Hallux), 10-g-Monofilament an der Sohle, Achillessehnenreflex</td><td>vermindert → Neuropathie</td></tr>
<tr><td>Fußpulse, Hautfarbe, Wunden zwischen den Zehen</td><td>Pulse fehlen → pAVK</td></tr></table>
<table><tr><th></th><th>Neuropathischer Fuß</th><th>Ischämischer Fuß</th></tr>
<tr><td>Haut</td><td>warm, trocken, rosig</td><td>kühl, blass</td></tr>
<tr><td>Pulse</td><td>tastbar</td><td>fehlen</td></tr>
<tr><td>Wunde</td><td>schmerzlos unter Druckstellen (Malum perforans)</td><td>schmerzhaft an Zehen und Rand</td></tr></table>
<p class="kt"><b>Merke:</b> Das früheste Zeichen der Polyneuropathie ist das verminderte Vibrationsempfinden. Jeder Diabetiker bekommt Füße, Pulse und Stimmgabel geprüft.</p>` },
    { h: '7. Diagnostik', html: `<p class="kt"><b>Merke:</b> Diabetes: HbA1c ab 6,5 %, Nüchternglukose ab 126 mg/dl, oGTT nach 2 Stunden ab 200 mg/dl. Es müssen <b>zwei</b> Werte krankhaft sein; mit typischen Symptomen genügt Gelegenheitsglukose ab 200 mg/dl.</p>
<p><b>Warum zwei Werte?</b> Messfehler sind möglich. Der HbA1c ist falsch niedrig bei Blutverlust, Hämolyse oder Schwangerschaft und falsch hoch bei Eisenmangel.</p>
<p><b>oGTT:</b> morgens nüchtern, 75 g Glukose in 5 Minuten trinken, Blut vor dem Trinken und nach 2 Stunden. Der Patient bleibt sitzen und raucht nicht.</p>
<table><tr><th>Nach der Diagnose</th><th>Warum</th></tr>
<tr><td>Kreatinin mit eGFR, Albumin-Kreatinin-Quotient im Urin (ab 30 mg/g krankhaft), jährlich</td><td>Nierenschaden früh finden, Dosis anpassen</td></tr>
<tr><td>Lipide, Blutdruck, EKG</td><td>Herz-Kreislauf-Risiko</td></tr>
<tr><td>Augenarzt: jährlich, ohne Schaden und Risikofaktoren alle 2 Jahre</td><td>Retinopathie macht lange keine Beschwerden</td></tr>
<tr><td>Antikörper und C-Peptid, wenn der Typ unklar ist</td><td>Typ 1 braucht sofort Insulin</td></tr></table>
<p class="kt"><b>Merke:</b> Blutzucker über 250 mg/dl oder Erbrechen bei Diabetes → Ketone und Blutgasanalyse (BGA). Unter SGLT-2-Hemmern auch bei normalem Zucker.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th></th><th>Ketoazidose (DKA)</th><th>Hyperosmolares Syndrom (HHS)</th><th>Hypoglykämie</th></tr>
<tr><td>Wer</td><td>meist Typ 1</td><td>älterer Typ 2</td><td>Insulin, Sulfonylharnstoff</td></tr>
<tr><td>Beginn</td><td>Stunden bis 1 Tag</td><td>Tage</td><td><b>Minuten</b></td></tr>
<tr><td>Blutzucker</td><td>meist über 250</td><td>über 600</td><td>unter 70 mg/dl</td></tr>
<tr><td>Azidose, Ketone</td><td><b>ja</b>, pH unter 7,3</td><td>kaum (Rest-Insulin bremst)</td><td>nein</td></tr>
<tr><td>Haut, Atmung</td><td>trocken, tiefe Atmung</td><td>sehr trocken, normal</td><td><b>schweißnass</b>, normal</td></tr></table>
<p>Bei Durst und viel Urin mit <b>normalem</b> Zucker: Diabetes insipidus, Hyperkalzämie. Bei Gewichtsverlust zusätzlich: Hyperthyreose, Tumor, Tuberkulose.</p>
<p class="kt"><b>Merke:</b> Bei jeder Bewusstseinsstörung zuerst den Blutzucker messen – auch beim scheinbaren Schlaganfall oder Betrunkenen.</p>` },
    { h: '9. Therapie', html: `<p><b>Basis für alle:</b> Schulung, ausgewogenes Essen ohne spezielle „Diabetesdiät“, Bewegung, Rauchstopp. Beim Typ 2 verbessert Abnehmen die Insulinwirkung.</p>
<p class="kt"><b>Merke:</b> Das HbA1c-Ziel wird gemeinsam festgelegt: Typ 1 bis 7,5 %; Typ 2 meist 6,5–7,5 %, bei Alten und Kranken bis 8,5 %, weil Unterzuckerung sie mehr gefährdet.</p>
<table><tr><th>Typ 2: Mittel</th><th>Dosis</th><th>Achtung</th></tr>
<tr><td><b>Metformin</b> (erste Wahl)</td><td>500 mg abends, wöchentlich steigern bis 2× 1000 mg</td><td>Durchfall; Laktatazidose. Nicht bei eGFR unter 30; bei 30–44 höchstens 1000 mg/Tag. Pause bei Schock, schwerem Infekt, Austrocknung</td></tr>
<tr><td><b>SGLT-2-Hemmer</b> (Empagliflozin, Dapagliflozin)</td><td>10 mg morgens</td><td>Genitalpilz, Ketoazidose; Pause bei Krankheit und 3–4 Tage vor Operation</td></tr>
<tr><td><b>GLP-1-Agonist</b> (Semaglutid)</td><td>0,25 mg s. c. pro Woche, nach 4 Wochen 0,5 mg</td><td>Übelkeit, Gallensteine; Gewicht sinkt</td></tr>
<tr><td><b>DPP-4-Hemmer</b> (Sitagliptin)</td><td>100 mg, bei Nierenschwäche weniger</td><td>selten Pankreatitis; nicht mit GLP-1-Agonist</td></tr>
<tr><td><b>Sulfonylharnstoff</b> (Glimepirid)</td><td>1 mg morgens beginnen</td><td><b>Hypoglykämie</b>, Gewicht steigt; Nierenschwäche</td></tr></table>
<p class="kt"><b>Merke:</b> Typ 2 mit Herzkrankheit, Herzinsuffizienz oder Nierenkrankheit → Metformin <b>plus</b> SGLT-2-Hemmer oder GLP-1-Agonist früh, weil sie Herz und Niere schützen – unabhängig vom HbA1c.</p>
<p><b>Insulin bei Typ 1:</b> lebenslang als ICT (Basis-Bolus) oder Pumpe. Langwirksames Insulin deckt den Grundbedarf, schnelles kommt zu jeder Mahlzeit. Tagesbedarf etwa 0,5–1 IE/kg.</p>
<p>Ein Sensor unter der Haut (CGM) misst laufend und warnt. AID-Systeme verbinden Sensor und Pumpe und passen das Insulin selbst an.</p>
<p><b>Faustregel:</b> 1 IE senkt den Zucker um etwa 30–40 mg/dl; 1 KE (10–12 g Kohlenhydrate) hebt ihn ebenso stark.</p>
<p><b>Insulin bei Typ 2:</b> wenn das Ziel verfehlt wird oder der Körper abbaut (Gewichtsverlust, Ketone). Einstieg: einmal täglich Basalinsulin, Tabletten bleiben (BOT).</p>
<p class="kt"><b>Merke:</b> Typ 1 nie ohne Basalinsulin lassen, auch nicht nüchtern oder vor einer Operation – sonst droht innerhalb von Stunden eine Ketoazidose.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<table><tr><th>Wo</th><th>Was Sie tun</th><th>Warum</th></tr>
<tr><td>Notaufnahme</td><td>Zucker sofort am Bett; über 250 mg/dl: BGA, Ketone, Kalium; Infekt und Infarkt suchen</td><td>Entgleisung hat fast immer einen Auslöser</td></tr>
<tr><td>Aufnahme</td><td>Heimtherapie genau aufschreiben, HbA1c, Füße ansehen</td><td>Insulinfehler vermeiden</td></tr>
<tr><td>Station</td><td>Zucker vor den Mahlzeiten und zur Nacht; Ziel 140–180 mg/dl; Korrekturschema schriftlich</td><td>Pflege handelt danach</td></tr>
<tr><td>Vor Untersuchung oder Operation</td><td>früh auf den Plan; Metformin und SGLT-2-Hemmer regeln, Basalinsulin geben</td><td>kurze Nüchternzeit</td></tr>
<tr><td>Konsil</td><td>Diabetesteam, Augenarzt, Wundteam</td><td>Schulung, Folgeschäden</td></tr>
<tr><td>Entlassung</td><td>Medikamentenplan, Messgerät, Notfallzucker, Arztbrief; Hausarzt schreibt ins DMP ein</td><td>Kontrolle alle 3–6 Monate</td></tr></table>
<p>So erklären Sie es: „Ihr Blutzucker ist zu hoch. Sie spüren das kaum, aber er schadet Augen, Nieren und Füßen. Mit Bewegung, Ernährung und Tabletten können wir das bremsen.“</p>
<p class="kt"><b>Merke:</b> Oberarzt anrufen bei Ketoazidose, HHS, Unterzuckerung mit Bewusstseinsstörung, Kalium unter 3,5 mmol/l oder infizierter Fußwunde.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Die Pflege ruft: „Der Patient in Zimmer 4 ist verwirrt und schwitzt.“ Was zuerst? Zucker messen – und bei Verdacht nicht auf das Labor warten.</p>
<p><b>Ursachen:</b> zu viel Insulin oder Sulfonylharnstoff, ausgelassene Mahlzeit, Sport, Alkohol (die Leber bildet keinen Zucker nach), Nierenschwäche.</p>
<table><tr><th>Hypoglykämie</th><th>Handeln</th></tr>
<tr><td>wach, kann schlucken</td><td>20 g Traubenzucker oder 200 ml Saft; nach 15 Minuten messen, dann etwas essen</td></tr>
<tr><td>bewusstlos, Zugang liegt</td><td>50 ml Glukose 40 % i. v., nach 5 Minuten wiederholen, wenn keine Besserung</td></tr>
<tr><td>bewusstlos, kein Zugang</td><td>Glukagon 1 mg i. m. oder 3 mg in die Nase; nichts in den Mund</td></tr></table>
<p class="kt"><b>Merke:</b> Nach Sulfonylharnstoffen kommt die Unterzuckerung wieder → 24 bis 72 Stunden stationär überwachen, Glukose-Dauerinfusion.</p>
<p><b>Ketoazidose, Reihenfolge auf der Intensivstation:</b></p>
<ol><li><b>Volumen:</b> 1 Liter balancierte Vollelektrolytlösung (oder NaCl 0,9 %) in der ersten Stunde, denn mehrere Liter fehlen.</li>
<li><b>Kalium</b> messen: unter 3,5 mmol/l erst ersetzen, dann Insulin.</li>
<li><b>Normalinsulin</b> 0,05–0,1 IE/kg/h i. v.; Zucker um 50 (höchstens 100) mg/dl pro Stunde senken.</li>
<li>Bei 250 mg/dl <b>Glukose dazu</b>, Insulin weiter, bis die Azidose weg ist.</li>
<li><b>Auslöser</b> behandeln; Bikarbonat nur bei pH unter 7,0.</li></ol>
<p class="kt"><b>Merke:</b> Ketoazidose: Volumen → Kalium → Insulin → langsam senken. Insulin schiebt Kalium in die Zellen (Rhythmusstörung), zu schnelles Senken macht ein Hirnödem.</p>
<p><b>HHS:</b> vor allem langsam Volumen; Insulin (0,05 IE/kg/h) erst, wenn der Zucker durch Flüssigkeit nicht mehr fällt. Thromboseprophylaxe nicht vergessen.</p>
<table><tr><th>Folgeschaden</th><th>Handeln</th></tr>
<tr><td>Herz, Gehirn, Beine (häufigste Todesursache; Infarkt oft ohne Schmerz)</td><td>Blutdruck bis 130/80 mmHg, Statin, Rauchstopp</td></tr>
<tr><td>Niere</td><td>ACE-Hemmer oder AT1-Blocker, SGLT-2-Hemmer, evtl. GLP-1-Rezeptoragonist</td></tr>
<tr><td>Auge</td><td>Laser, anti-VEGF ins Auge</td></tr>
<tr><td>Nerven</td><td>Duloxetin, Pregabalin oder Amitriptylin; keine NSAR</td></tr>
<tr><td>Fuß</td><td><b>Druck entlasten</b>, Wunde säubern, Infektion behandeln; fehlen Pulse, zuerst Gefäße öffnen</td></tr></table>` },
    { h: '12. Kenntnisprüfung', html: `<p>Beliebt sind: „Ab wann ist es Diabetes?“, „Typ 1 oder Typ 2?“, „Wie behandeln Sie eine Ketoazidose?“, „Was tun Sie bei Unterzuckerung?“</p>
<table><tr><th>Prüfungsfalle</th><th>Richtig ist</th></tr>
<tr><td>„Kalium ist normal, also kein Problem.“</td><td>Unter Insulin fällt es schnell.</td></tr>
<tr><td>„Zucker 180, also keine Ketoazidose.“</td><td>Unter SGLT-2-Hemmern möglich.</td></tr>
<tr><td>„Zucker gut, Insulin stoppen.“</td><td>Glukose dazu, Insulin weiter bis zum Ende der Azidose.</td></tr>
<tr><td>„Morgens hoch, also abends mehr Insulin.“</td><td>Erst nachts um 3 Uhr messen (Dawn-Phänomen oder Somogyi-Effekt).</td></tr></table>
<p><b>Schwangerschaft:</b> Test in der 24.–28. Woche; im 75-g-oGTT genügt ein Wert ab 92 (nüchtern), 180 (1 h) oder 153 mg/dl (2 h).</p>
<p>Behandelt wird mit Ernährung und Bewegung, sonst mit Insulin. <span class="tag new">NEU</span> Metformin kann als Alternative angeboten werden (S3 2026). Ohne Therapie wird das Kind zu groß (Makrosomie).</p>
<p class="kt"><b>Merke:</b> Nennen Sie im Notfall immer zuerst die Lebensrettung (ABCDE, Zucker messen, Volumen), dann Kalium und Insulin, zuletzt Auslöser und Schulung.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Notfallschema: Atemweg, Beatmung, Kreislauf, Bewusstsein, Entkleiden</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BOT</dt><dd>basalunterstützte orale Therapie</dd><dt>DKA</dt><dd>diabetische Ketoazidose</dd><dt>DMP</dt><dd>Disease-Management-Programm</dd><dt>eGFR</dt><dd>geschätzte Filtrationsrate der Niere</dd><dt>HbA1c</dt><dd>Langzeitzucker</dd><dt>HHS</dt><dd>hyperosmolares hyperglykämisches Syndrom</dd><dt>ICT</dt><dd>intensivierte konventionelle Insulintherapie</dd><dt>IE</dt><dd>Internationale Einheit</dd><dt>KE</dt><dd>Kohlenhydrateinheit</dd><dt>LADA</dt><dd>später Autoimmundiabetes des Erwachsenen</dd><dt>oGTT</dt><dd>oraler Glukosetoleranztest</dd><dt>pAVK</dt><dd>periphere arterielle Verschlusskrankheit</dd></dl>` }
  ],
  summary: [
    { h: 'Einteilung & Pathophysiologie', points: [
      'Typ 1 (ca. 5–10 %): autoimmune Zerstörung der β-Zellen → absoluter Insulinmangel; meist jung und schlank, rasche Manifestation, oft mit Ketoazidose; Assoziation mit Hashimoto, Zöliakie, Typ-A-Gastritis, M. Addison; Sonderform LADA (spät beginnender Autoimmundiabetes: Manifestation meist > 30 J., Autoantikörper positiv, anfangs ohne metabolisches Syndrom, Monate ohne Insulin führbar – oft zunächst als Typ 2 verkannt)',
      'Typ 2 (ca. 90 %): Insulinresistenz + fortschreitendes Sekretionsdefizit, meist mit Adipositas/metabolischem Syndrom, schleichend, oft Zufallsbefund',
      'Andere spezifische Typen (Typ 3a–h: genetische β-Zell-Defekte/MODY, Defekte der Insulinwirkung, Pankreaserkrankung, Endokrinopathien, Medikamente, Infektionen, seltene Immunformen, genetische Syndrome): pankreopriv (Typ 3c nach Pankreatitis/Pankreatektomie), Endokrinopathien (Cushing, Akromegalie), medikamentös (Glukokortikoide), genetisch (MODY) · Gestationsdiabetes',
      'Insulin ist das einzige blutzuckersenkende Hormon: fördert Glukoseaufnahme, Glykogen-, Fett- und Proteinsynthese, hemmt Lipolyse und Glukoneogenese und verschiebt Kalium nach intrazellulär'
    ] },
    { h: 'Klinik & Diagnose', points: [
      'Symptome: Polyurie, Polydipsie, Müdigkeit, Gewichtsverlust (v. a. Typ 1), Pruritus, Infektneigung (Harnwege, Genitalmykosen), Sehstörungen, Wadenkrämpfe',
      'Diabetes: HbA1c ≥ 6,5 % (48 mmol/mol) oder Nüchternglukose ≥ 126 mg/dl (7,0 mmol/l) oder 2-h-Wert im 75-g-oGTT ≥ 200 mg/dl (11,1 mmol/l) oder Gelegenheitsglukose ≥ 200 mg/dl mit Symptomen',
      'Prädiabetes: HbA1c 5,7–6,4 %, gestörte Nüchternglukose 100–125 mg/dl, gestörte Glukosetoleranz (2-h-Wert 140–199 mg/dl); bei HbA1c im Graubereich Glukosemessung/oGTT ergänzen',
      'HbA1c spiegelt die letzten etwa 8–12 Wochen wider; falsch niedrig bei Hämolyse, Blutverlust, Schwangerschaft, falsch hoch bei verlangsamtem Erythrozytenumsatz (Eisen-, Vitamin-B12-, Folsäuremangel)',
      'Diagnose mit zwei pathologischen Werten (z. B. Nüchternglukose + HbA1c); bei typischen Symptomen genügt eine Gelegenheitsglukose ≥ 200 mg/dl · oGTT morgens nach ≥ 8 h Nüchternheit: 75 g Glukose in 250–300 ml Wasser binnen 5 min, venös 0 und 120 min',
      'Nierenschwelle für Glukose ca. 180 mg/dl → Glukosurie, osmotische Diurese, Exsikkose; bei fortgeschrittener Nephropathie kann die Glukosurie trotz Hyperglykämie fehlen (Urinzucker taugt nicht zur Kontrolle)',
      'Differenzialdiagnosen bei Polyurie/Polydipsie und Gewichtsverlust: Diabetes insipidus, Hyperkalzämie, Hyperthyreose, konsumierende Erkrankung (Tumor, Lymphom, Tuberkulose)',
      'Typ 1 vs. Typ 2 bei Unklarheit: Autoantikörper (GAD65, IA-2, Insulin-AK, ZnT8) und C-Peptid (Typ 1 niedrig bzw. fehlend)'
    ] },
    { h: 'Therapie Typ 2 (NVL 2023)', points: [
      'Individuelles HbA1c-Ziel im Korridor 6,5–8,5 % (NVL 2023; DDG 2025: meist 6,5–7,5 %; strenger bei jungen Gesunden, lockerer bei Älteren, Multimorbidität, Hypoglykämieneigung); dazu Blutdruck, Lipide, Rauchstopp',
      'Basis immer: Schulung, Ernährung (keine spezielle „Diabetesdiät“: ballaststoffreich, wenig zuckerhaltige Getränke, Kohlenhydrate in KE schätzen), Bewegung, Gewichtsreduktion, Tabakentwöhnung',
      'Erste medikamentöse Stufe: Metformin; bei klinisch relevanter kardiovaskulärer Erkrankung, Herzinsuffizienz oder chronischer Nierenkrankheit früh Kombination mit SGLT-2-Inhibitor (Empagliflozin, Dapagliflozin) bzw. GLP-1-Rezeptoragonist (Semaglutid, Dulaglutid, Liraglutid) – organprotektiv unabhängig von der Blutzuckersenkung',
      'Weitere Optionen: DPP-4-Inhibitoren (gewichtsneutral, keine Hypoglykämien), Sulfonylharnstoffe/Glinide (Hypoglykämie, Gewichtszunahme), Pioglitazon (Ödeme, Herzinsuffizienz, Frakturen), dualer GIP/GLP-1-Agonist Tirzepatid; Insulin (z. B. basal unterstützte orale Therapie, BOT), wenn Ziel nicht erreicht oder bei katabolem Zustand',
      'Metformin: kontraindiziert bei eGFR < 30 ml/min, bei 30–44 höchstens 1000 mg/Tag; Laktatazidoserisiko bei Hypoxie, Schock, dekompensierter Herzinsuffizienz, Alkoholabusus; vor großen OPs und bei akutem Nierenversagen pausieren',
      'SGLT-2-Inhibitoren: Genitalmykosen, Volumenmangel, euglykämische Ketoazidose → 3–4 Tage vor größeren OPs und bei akuter Erkrankung pausieren („Sick-day-Regel“)'
    ] },
    { h: 'Insulintherapie (Typ 1 immer)', points: [
      'Typ 1: lebenslang Insulin, Standard intensivierte konventionelle Insulintherapie (ICT, Basis-Bolus) oder Insulinpumpe, zunehmend mit kontinuierlicher Glukosemessung (CGM) und AID-Systemen („Closed Loop“); Ziel-HbA1c in der Regel ≤ 7,5 % ohne Hypoglykämien, Time in Range > 70 %',
      'Tagesbedarf etwa 0,5–1 IE/kg KG; Basal etwa 40–50 %, Rest als Mahlzeiten- und Korrekturinsulin; Faustregel: 1 IE senkt BZ um etwa 30–40 mg/dl, 1 KE (10–12 g Kohlenhydrate) hebt BZ um etwa 30–40 mg/dl',
      'Insuline: schnell wirksame Analoga (Lispro, Aspart, Glulisin; kein Spritz-Ess-Abstand), Normalinsulin (Spritz-Ess-Abstand 15–30 min, als einziges i. v.), NPH-Verzögerungsinsulin, langwirksame Analoga (Glargin, Degludec, Detemir), Mischinsuline für die konventionelle Therapie (CT: ⅔ morgens, ⅓ abends, feste Mahlzeiten)',
      'Morgendliche Hyperglykämie: Dawn-Phänomen (Wachstumshormon/Cortisol in der 2. Nachthälfte → Basalinsulin später oder anders verteilen) vs. Somogyi-Effekt (nächtliche Hypoglykämie mit reaktiver Hyperglykämie → abends weniger) – Unterscheidung durch BZ-Messung um 2–3 Uhr oder CGM',
      'NW: Hypoglykämie, Gewichtszunahme, Lipohypertrophie (Spritzstellen wechseln); Bedarf ↑ bei Infekt/Steroiden, ↓ bei Sport und Alkohol'
    ] },
    { h: 'Hypoglykämie', points: [
      'Einteilung: Level 1 < 70 mg/dl (3,9 mmol/l) · Level 2 < 54 mg/dl (3,0 mmol/l) · Level 3 = schwer, Fremdhilfe nötig; Whipple-Trias: Symptome + niedriger BZ + Besserung nach Glukose',
      'Autonome Symptome (Schwitzen, Zittern, Tachykardie, Heißhunger, Unruhe) und neuroglukopenische Symptome (Verwirrtheit, Verhaltensänderung, Krampfanfall, fokale Defizite, Koma); Wahrnehmungsstörung bei langer Diabetesdauer, Neuropathie, β-Blockern',
      'Ursachen: Insulin/Sulfonylharnstoff-Überdosis, ausgelassene Mahlzeit, Sport, Alkohol (hemmt Glukoneogenese), Niereninsuffizienz; bei Nicht-Diabetikern Insulinom, NNR-Insuffizienz, Leberversagen, Sepsis, Hypoglycaemia factitia (heimlich Insulin: C-Peptid ↓; Sulfonylharnstoff: C-Peptid ↑ → Spiegel im Blut)',
      'Wach: 20 g schnelle Kohlenhydrate (Traubenzucker, Saft; bei Fremdhilfe 30 g; DDG 2025), nach 15 min BZ kontrollieren, dann komplexe Kohlenhydrate',
      'Bewusstlos: Glukose 40 % 20–60 ml i. v. (DDG 2025: 50 ml; von Glukose 20 % die doppelte Menge) in laufende Infusion, dann Glukose 5–10 % als Dauerinfusion; ohne Zugang Glukagon 1 mg i. m./s. c. oder 3 mg nasal (wirkt schlecht bei Alkohol/leeren Glykogenspeichern)',
      'Sulfonylharnstoff-Hypoglykämie: protrahiert und rezidivierend → stationäre Überwachung über mindestens 24 bis 72 h; bei jeder Bewusstseinsstörung sofort BZ messen'
    ] },
    { h: 'Hyperglykämische Entgleisung', points: [
      'Diabetische Ketoazidose (DKA, v. a. Typ 1, Auslöser Erstmanifestation, Insulinfehler, Infekt, Herzinfarkt, SGLT-2-Inhibitor): BZ meist > 250 mg/dl (unter SGLT-2-Inhibitor auch normal), pH < 7,3, Bikarbonat < 18 mmol/l (S3 2023: < 15), Ketone positiv, Anionenlücke ↑; Kussmaul-Atmung, Azetongeruch, Pseudoperitonitis, Erbrechen, Exsikkose',
      'Hyperosmolares hyperglykämisches Syndrom (HHS, v. a. ältere Typ-2-Patienten): BZ meist > 600 mg/dl, Osmolalität > 320 mosm/kg, keine relevante Azidose/Ketose, ausgeprägte Exsikkose und Bewusstseinsstörung, höhere Letalität',
      'Therapie (Intensivstation): zuerst Volumen – balancierte Vollelektrolytlösung (oder NaCl 0,9 %) etwa 1 l in der ersten Stunde, dann nach Kreislauf, Natrium und Ausscheidung; Defizit oft 5–10 l',
      'Kalium vor Insulin prüfen: bei K⁺ < 3,5 mmol/l erst substituieren, sonst Kalium begleitend ersetzen (Insulin und Azidosekorrektur senken das Serumkalium trotz initial normal-hohem Wert)',
      'Normalinsulin i. v. niedrig dosiert (0,05–0,1 IE/kg KG/h; beim HHS ca. 0,05 IE/kg KG/h und erst, wenn der BZ unter Volumen allein nicht mehr ausreichend fällt), BZ langsam senken (etwa 50–70 mg/dl pro Stunde, anfangs nicht unter 250 mg/dl), dann Glukose zugeben und Insulin weiterführen, bis die Ketoazidose behoben ist – Hirnödemgefahr bei zu schneller Osmolalitätssenkung',
      'Bikarbonat nur bei schwerster Azidose (pH < 7,0); Auslöser suchen und behandeln (Infekt, Infarkt, Pankreatitis), Phosphat und Magnesium kontrollieren'
    ] },
    { h: 'Folgeerkrankungen & Kontrollen', points: [
      'Makroangiopathie: KHK (oft stumme Ischämie), Schlaganfall, pAVK – häufigste Todesursache; Mikroangiopathie: Nephropathie, Retinopathie, Neuropathie',
      'Pathogenese: Glykierung von Proteinen (AGE), Sorbitanreicherung, Kapillarwandschäden; Nephropathie histologisch noduläre Glomerulosklerose (Kimmelstiel-Wilson)',
      'Nephropathie: jährlich eGFR + Albumin-Kreatinin-Quotient im Urin (≥ 30 mg/g = Albuminurie); Therapie Blutdruck < 130/80 mmHg, ACE-Hemmer/AT1-Blocker bei Albuminurie, SGLT-2-Inhibitor, ggf. GLP-1-RA; Finerenon ist in Deutschland seit 15.12.2026 nicht mehr im Handel',
      'Retinopathie (nicht-proliferativ: Mikroaneurysmen, Blutungen, harte Exsudate; proliferativ: Neovaskularisationen, Glaskörperblutung, Traktionsamotio; Makulaödem): augenärztliches Screening alle 1–2 Jahre; Therapie anti-VEGF intravitreal (Makulaödem), panretinale Laserkoagulation, Vitrektomie',
      'Neuropathie: distal-symmetrische sensomotorische PNP (frühestes Zeichen vermindertes Vibrationsempfinden – Stimmgabel nach Rydel-Seiffer, 10-g-Monofilament, Achillessehnenreflex fehlt), Mononeuropathien (z. B. Augenmuskelparese), autonome Neuropathie (Ruhetachykardie, Orthostase, Gastroparese, Blasenstörung, erektile Dysfunktion); Schmerztherapie Pregabalin/Gabapentin, Duloxetin, Amitriptylin – keine Dauer-NSAR',
      'Diabetisches Fußsyndrom: neuropathisch (warm, trocken, Pulse tastbar, schmerzloses Malum perforans, Charcot-Fuß) vs. ischämisch (kühl, blass, Pulse fehlen, schmerzhaft); Einteilung nach Wagner-Armstrong; Druckentlastung, Wundbehandlung, Infektbehandlung, Revaskularisation vor Débridement bei Ischämie; ABI wegen Mediasklerose oft falsch hoch',
      'Jahreskontrolle: HbA1c (alle 3–6 Monate), Blutdruck, Lipide, Nierenwerte + Urin-Albumin, Fußinspektion, Augenhintergrund, Spritzstellen, Hypoglykämien'
    ] },
    { h: 'Gestationsdiabetes & Prüfungsfalle', points: [
      'Screening 24+0 bis 27+6 SSW (50-g-Suchtest, bei Auffälligkeit 75-g-oGTT bzw. direkt 75-g-oGTT); Diagnose bei einem Wert ≥ 92 (nüchtern) / ≥ 180 (1 h) / ≥ 153 mg/dl (2 h)',
      'Therapie: Ernährung, Bewegung, bei Zielverfehlung Insulin, als Alternative Metformin (S3 2026); Komplikationen Makrosomie, Schulterdystokie, Präeklampsie, neonatale Hypoglykämie; postpartal oGTT 6–12 Wochen nach Geburt, hohes späteres Typ-2-Risiko → danach alle 1–3 Jahre Kontrolle',
      'Falle: Bei jeder Bewusstseinsstörung zuerst Blutzucker messen',
      'Falle: Bei DKA ist das Serumkalium oft normal oder hoch, das Gesamtkörperkalium aber stark erniedrigt',
      'Falle: SGLT-2-Inhibitoren können eine Ketoazidose mit fast normalem Blutzucker verursachen'
    ] }
  ],
  updates: [
    { text: 'Innere Medizin in Frage und Antwort verbietet in der „Diabetesdiät“ Honig, Schokolade und Fruchtsäfte grundsätzlich. Heute gibt es keine spezielle Diabetesdiät: ausgewogene, ballaststoffreiche Kost; kleine Zuckermengen im Rahmen der Mahlzeit sind erlaubt, zuckerhaltige Getränke werden gemieden (außer zur Hypoglykämie-Behandlung).', ref: 'NVL Typ-2-Diabetes (2023); DDG-Praxisempfehlungen (2025)' },
    { text: 'Die Quellen definieren Hypoglykämie als BZ < 50 mg/dl. Heute gilt < 70 mg/dl als Warnschwelle (Level 1) und < 54 mg/dl als klinisch relevante Hypoglykämie (Level 2); Level 3 = Fremdhilfe nötig.', ref: 'S3-Leitlinie Therapie des Typ-1-Diabetes (DDG 2023)' },
    { text: 'Amboss nennt GLP-1-Analoga „nicht empfohlen“ und SGLT-2-Inhibitoren kontraindiziert ab eGFR < 60 ml/min (Last Minute Pharmakologie: < 45 ml/min). Aktuell werden beide bei kardiovaskulärer Erkrankung, Herzinsuffizienz bzw. chronischer Nierenerkrankung früh empfohlen; SGLT-2-Inhibitoren können zur Organprotektion bis zu einer eGFR von etwa 20 ml/min begonnen werden (blutzuckersenkende Wirkung dann gering).', ref: 'NVL Typ-2-Diabetes (2023); ESC (2023); KDIGO (2022)' },
    { text: 'Ziel-HbA1c bei Typ 2 laut Quellen 6,5–7,5 %. Die NVL 2023 nennt einen individuell zu vereinbarenden Zielkorridor von 6,5–8,5 %; die DDG (2025) empfiehlt meist 6,5–7,5 %, bei multimorbiden älteren Menschen unter 8,0 %, selten unter 8,5 %. Hausärztliche Fachgesellschaften nennen in der NVL 7,0–8,0 % unter Medikamenten.', ref: 'NVL Typ-2-Diabetes (2023); DDG-Praxisempfehlung Typ-2-Diabetes (2025)' },
    { text: 'Metformin „48 h vor jeder Kontrastmittelgabe absetzen“ ist überholt: Bei i. v. Kontrastmittel und eGFR ab 45 ml/min läuft Metformin weiter. Bei eGFR 30–44 gehen die Empfehlungen auseinander: ESUR sieht bei i. v. Gabe keine Pause vor, die DDG (2025) pausiert 48 h vorher und bis zur Kontrolle der Niere. Bei akutem Nierenversagen und am Tag größerer Operationen wird immer pausiert.', ref: 'ESUR-Leitlinie Kontrastmittel (2018); DDG-Praxisempfehlung Diabetes im Krankenhaus (2025)' },
    { text: 'Amboss nennt NSAR und Morphin zur Therapie der schmerzhaften Neuropathie. Leitliniengerecht sind Pregabalin/Gabapentin, Duloxetin und Amitriptylin; Opioide nur als Reserve, NSAR nicht (Niere).', ref: 'NVL Typ-2-Diabetes (2023)' },
    { text: 'Die Grenzwerte der Ketoazidose wurden geändert. S3 (2023): Blutzucker über 250 mg/dl, venöser pH unter 7,3, Bikarbonat unter 15 mmol/l. DDG (2025) und ADA/EASD (2024): Blutzucker ab 200 mg/dl oder bekannter Diabetes, pH unter 7,3 und/oder Bikarbonat unter 18 mmol/l, β-Hydroxybutyrat ab 3 mmol/l. In der Prüfung sind beide Angaben vertretbar, wenn Sie Zucker, Ketone und Azidose nennen.', ref: 'S3-Leitlinie Typ-1-Diabetes (2023); DDG-Praxisempfehlung Diabetes im Krankenhaus (2025); ADA/EASD (2024)' },
    { text: 'Die Quellen nennen NaCl 0,9 % als Infusion bei der Ketoazidose. S3 (2023) und DDG (2025) bevorzugen eine balancierte Vollelektrolytlösung, weil viel Kochsalz selbst eine Azidose machen kann. Amboss schreibt außerdem „keine Kaliumsubstitution, wenn Kalium < 5,2“ – gemeint ist über 5,2; ersetzt wird bei normalem und niedrigem Kalium.', ref: 'S3-Leitlinie Typ-1-Diabetes (2023); DDG-Praxisempfehlung Diabetes im Krankenhaus (2025)' },
    { text: 'Die Quellen verbieten beim Gestationsdiabetes alle Tabletten. Die neue S3-Leitlinie (Version 4.0, 2026) nimmt Metformin als Alternative zu Insulin auf, wenn Ernährung und Bewegung nicht reichen. Es ist dafür nicht ausdrücklich zugelassen (off-label), daher aufklären.', ref: 'S3-Leitlinie Gestationsdiabetes (2026)' }
  ],
  bilder: [
    {titel: "Grenzwerte für die Diabetes-Diagnose", abschnitt: "7. Diagnostik", text: "Jede Zeile ist ein Test, von links nach rechts steigt der Zucker. Grün ist normal, Gelb die Vorstufe, Rot Diabetes. Gemessen wird im venösen Plasma im Labor, nicht mit dem Fingerstick-Gerät. Ein einzelner roter Wert ohne Beschwerden reicht nicht, weil Messfehler vorkommen; man bestätigt ihn mit einem zweiten. Liegt der HbA1c im gelben Bereich, misst man zusätzlich Nüchternglukose oder macht den oGTT.", svg: "<svg viewBox=\"0 0 480 296\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"209\" y=\"16\" text-anchor=\"middle\" class=\"b tok\">kein Diabetes</text><text x=\"309\" y=\"16\" text-anchor=\"middle\" class=\"b twarn\">Prädiabetes</text><text x=\"415\" y=\"16\" text-anchor=\"middle\" class=\"b tbad\">Diabetes</text><text x=\"4\" y=\"48\" text-anchor=\"start\" class=\"b\">HbA1c</text><text x=\"4\" y=\"64\" text-anchor=\"start\" class=\"sm tmut\">Mittel der letzten 8–12 Wochen</text><rect class=\"fok\" x=\"164\" y=\"28\" width=\"90\" height=\"44\"/><rect class=\"fwarn\" x=\"256\" y=\"28\" width=\"104\" height=\"44\"/><text x=\"209\" y=\"55\" text-anchor=\"middle\">&lt; 5,7 %</text><text x=\"308\" y=\"55\" text-anchor=\"middle\">5,7–6,4 %</text><rect class=\"fbad\" x=\"362\" y=\"28\" width=\"114\" height=\"44\"/><text x=\"419\" y=\"48\" text-anchor=\"middle\" class=\"b\">≥ 6,5 %</text><text x=\"419\" y=\"63\" text-anchor=\"middle\" class=\"sm\">(≥ 48 mmol/mol)</text><text x=\"4\" y=\"104\" text-anchor=\"start\" class=\"b\">Nüchternglukose</text><text x=\"4\" y=\"120\" text-anchor=\"start\" class=\"sm tmut\">nach ≥ 8 h ohne Essen</text><rect class=\"fok\" x=\"164\" y=\"84\" width=\"90\" height=\"44\"/><rect class=\"fwarn\" x=\"256\" y=\"84\" width=\"104\" height=\"44\"/><text x=\"209\" y=\"111\" text-anchor=\"middle\">&lt; 100</text><text x=\"308\" y=\"111\" text-anchor=\"middle\">100–125</text><rect class=\"fbad\" x=\"362\" y=\"84\" width=\"114\" height=\"44\"/><text x=\"419\" y=\"104\" text-anchor=\"middle\" class=\"b\">≥ 126 mg/dl</text><text x=\"419\" y=\"119\" text-anchor=\"middle\" class=\"sm\">(≥ 7,0 mmol/l)</text><text x=\"4\" y=\"160\" text-anchor=\"start\" class=\"b\">oGTT, 2-Stunden-Wert</text><text x=\"4\" y=\"176\" text-anchor=\"start\" class=\"sm tmut\">nach 75 g Glukose</text><rect class=\"fok\" x=\"164\" y=\"140\" width=\"90\" height=\"44\"/><rect class=\"fwarn\" x=\"256\" y=\"140\" width=\"104\" height=\"44\"/><text x=\"209\" y=\"167\" text-anchor=\"middle\">&lt; 140</text><text x=\"308\" y=\"167\" text-anchor=\"middle\">140–199</text><rect class=\"fbad\" x=\"362\" y=\"140\" width=\"114\" height=\"44\"/><text x=\"419\" y=\"160\" text-anchor=\"middle\" class=\"b\">≥ 200 mg/dl</text><text x=\"419\" y=\"175\" text-anchor=\"middle\" class=\"sm\">(≥ 11,1 mmol/l)</text><text x=\"4\" y=\"216\" text-anchor=\"start\" class=\"b\">Gelegenheitsglukose</text><text x=\"4\" y=\"232\" text-anchor=\"start\" class=\"sm tmut\">irgendwann am Tag</text><rect class=\"fp\" x=\"164\" y=\"196\" width=\"196\" height=\"44\"/><text x=\"262\" y=\"216\" text-anchor=\"middle\" class=\"sm tmut\">allein nicht verwertbar:</text><text x=\"262\" y=\"230\" text-anchor=\"middle\" class=\"sm tmut\">nüchtern nachmessen</text><rect class=\"fbad\" x=\"362\" y=\"196\" width=\"114\" height=\"44\"/><text x=\"419\" y=\"216\" text-anchor=\"middle\" class=\"b\">≥ 200 mg/dl</text><text x=\"419\" y=\"231\" text-anchor=\"middle\" class=\"sm\">+ typische Symptome</text><text x=\"240\" y=\"270\" text-anchor=\"middle\" class=\"b\">Diagnose: zwei Werte im roten Bereich</text><text x=\"240\" y=\"287\" text-anchor=\"middle\" class=\"sm\">oder Gelegenheitsglukose ≥ 200 mg/dl mit typischen Symptomen</text></svg>"}
  ],
  notes: {
    'LADA': 'Latent Autoimmune Diabetes in Adults: ein Typ-1-Diabetes, der erst im Erwachsenenalter langsam beginnt. Weil die Patienten älter sind und anfangs ohne Insulin auskommen, wird er oft für Typ 2 gehalten – Hinweis geben Autoantikörper und ein sinkendes C-Peptid.',
    'MODY': 'Maturity Onset Diabetes of the Young: erblicher Diabetes durch einen einzelnen Gendefekt der β-Zellen, autosomal-dominant. Typisch: junge, schlanke Patienten ohne Autoantikörper und mit Diabetes in mehreren Generationen.',
    'pankreopriv': 'Diabetes, weil die Bauchspeicheldrüse selbst zerstört oder entfernt ist (Typ 3c). Es fehlen dann nicht nur Insulin, sondern auch Glukagon – daher besonders schwankende Werte und Hypoglykämieneigung.',
    'Insulinresistenz': 'Die Zellen sprechen schlechter auf Insulin an. Die Bauchspeicheldrüse muss mehr Insulin bilden; erst wenn sie das nicht mehr schafft, steigt der Blutzucker. Hauptursache ist viszerales Fett.',
    'HbA1c': 'Glykiertes Hämoglobin: Anteil des Hämoglobins, an dem Zucker hängt. Weil Erythrozyten etwa 120 Tage leben, zeigt der Wert den mittleren Blutzucker der letzten 2–3 Monate.',
    'oGTT': 'Oraler Glukosetoleranztest: nüchtern 75 g Zucker trinken, nach 2 Stunden Blutzucker messen. Zeigt, ob der Körper eine Zuckerlast normal verarbeitet.',
    '75-g-oGTT': 'Oraler Glukosetoleranztest mit 75 g Glukose: Standard bei Erwachsenen und in der Schwangerschaft. Gemessen wird nüchtern und nach 2 Stunden (in der Schwangerschaft zusätzlich nach 1 Stunde).',
    'Gelegenheitsglukose': 'Blutzucker, irgendwann am Tag gemessen, egal wann zuletzt gegessen wurde. Nur zusammen mit typischen Symptomen beweisend.',
    'Nierenschwelle': 'Bis etwa 180 mg/dl holt die Niere den gesamten gefilterten Zucker zurück. Darüber ist sie überfordert, Zucker erscheint im Urin und zieht Wasser mit – daher Polyurie und Durst.',
    'osmotische Diurese': 'Zucker im Urin hält Wasser im Harn fest, die Niere kann es nicht zurückholen. Folge: viel Urin, Wasser- und Salzverlust, Austrocknung.',
    'C-Peptid': 'Entsteht in gleicher Menge wie körpereigenes Insulin, wenn es aus seiner Vorstufe gespalten wird. Niedrig heißt: die β-Zellen bilden kaum Insulin (Typ 1). Gespritztes Insulin enthält kein C-Peptid.',
    'GAD65': 'Glutamat-Decarboxylase-65-Antikörper: häufigster Autoantikörper beim Typ-1-Diabetes und LADA. Beweist den autoimmunen Ursprung.',
    'IA-2': 'Antikörper gegen die Tyrosinphosphatase IA-2 der β-Zellen: weiterer Autoantikörper des Typ-1-Diabetes.',
    'ZnT8': 'Antikörper gegen den Zinktransporter 8 der β-Zellen: dritter Autoantikörper des Typ-1-Diabetes; mehrere positive Antikörper machen die Diagnose sicherer.',
    'KE': 'Kohlenhydrateinheit: etwa 10–12 g Kohlenhydrate. Patienten mit Insulin schätzen damit, wie viel Mahlzeiteninsulin sie brauchen.',
    'SGLT-2-Inhibitor': 'Hemmer des Natrium-Glukose-Kotransporters 2 im proximalen Tubulus (z. B. Empagliflozin): Die Niere scheidet mehr Zucker aus. Schützt Herz und Niere unabhängig vom Blutzucker.',
    'SGLT-2': 'Sodium-Glucose-Linked Transporter 2: Zuckertransporter in der Niere, der gefilterten Zucker zurückholt. Seine Hemmung senkt den Blutzucker über den Urin.',
    'GLP-1-Rezeptoragonist': 'Ahmt das Darmhormon GLP-1 nach: mehr Insulin nur bei hohem Zucker, weniger Glukagon, langsamere Magenentleerung, weniger Hunger. Senkt Gewicht und kardiovaskuläre Ereignisse.',
    'GLP-1-RA': 'GLP-1-Rezeptoragonist (z. B. Semaglutid): ahmt das Darmhormon GLP-1 nach, senkt Zucker und Gewicht und schützt Herz und Gefäße.',
    'GLP-1': 'Glucagon-like Peptide 1: Darmhormon nach dem Essen, das die Insulinausschüttung verstärkt und satt macht.',
    'GIP': 'Glukoseabhängiges insulinotropes Polypeptid: zweites Darmhormon, das nach dem Essen die Insulinausschüttung fördert. Tirzepatid wirkt an GIP- und GLP-1-Rezeptoren.',
    'DPP-4': 'Dipeptidylpeptidase 4: Enzym, das GLP-1 schnell abbaut. DPP-4-Hemmer (Gliptine) verlängern so die Wirkung des körpereigenen GLP-1.',
    'organprotektiv': 'Schützt Organe (Herz, Niere) vor Schäden – hier unabhängig davon, wie stark der Blutzucker sinkt. Deshalb werden diese Mittel bei Herz- oder Nierenkrankheit früh gegeben.',
    'BOT': 'Basalunterstützte orale Therapie: Tabletten weiter, dazu einmal täglich ein lang wirkendes Insulin. Einfacher Einstieg in die Insulintherapie beim Typ-2-Diabetes.',
    'katabolem Zustand': 'Der Körper baut Fett und Muskeln ab, weil Insulin fehlt (Gewichtsverlust, Ketone). Dann muss Insulin gegeben werden.',
    'eGFR': 'Geschätzte glomeruläre Filtrationsrate: aus Kreatinin, Alter und Geschlecht berechnet. Sagt, wie gut die Nieren filtern; viele Medikamente werden danach dosiert.',
    'Laktatazidoserisiko': 'Metformin hemmt die Laktatverwertung in der Leber. Kommt Sauerstoffmangel oder Nierenversagen hinzu, staut sich Milchsäure – selten, aber lebensgefährlich.',
    'OPs': 'Operationen. Vor großen Eingriffen werden Metformin und SGLT-2-Hemmer pausiert (Laktat- bzw. Ketoazidosegefahr).',
    'euglykämische Ketoazidose': 'Ketoazidose mit fast normalem Blutzucker, typisch unter SGLT-2-Hemmern, weil Zucker über die Niere verloren geht. Gefährlich, weil der normale Zucker in die Irre führt.',
    'Sick-day-Regel': 'Regel für Krankheitstage (Erbrechen, Fieber, wenig Essen/Trinken): bestimmte Mittel wie SGLT-2-Hemmer und Metformin vorübergehend pausieren, um Ketoazidose und Nierenversagen zu vermeiden.',
    'ICT': 'Intensivierte konventionelle Insulintherapie (Basis-Bolus): ein Basalinsulin für den Grundbedarf plus Mahlzeiteninsulin je nach Essen und Blutzucker. Standard beim Typ-1-Diabetes.',
    'CGM': 'Continuous Glucose Monitoring: Sensor im Unterhautfett misst laufend den Zucker. Zeigt Verläufe und warnt vor Unterzuckerungen.',
    'AID': 'Automated Insulin Delivery: Pumpe und Sensor arbeiten zusammen, ein Algorithmus passt die Insulinabgabe automatisch an („Closed Loop“).',
    'IE': 'Internationale Einheit: Maß für die Insulinmenge.',
    'KG': 'Körpergewicht. Insulin- und viele Medikamentendosen werden pro Kilogramm berechnet.',
    'BZ': 'Blutzucker.',
    'Spritz-Ess-Abstand': 'Wartezeit zwischen Spritze und Essen. Normalinsulin wirkt langsam an, daher 15–30 min warten; schnelle Analoga brauchen keinen Abstand.',
    'NPH': 'Neutrales Protamin Hagedorn: Insulin mit Protamin-Zusatz, das langsamer freigesetzt wird. Mittellang wirkendes Basalinsulin, trüb, vor Gebrauch schwenken.',
    'Dawn-Phänomen': 'In den frühen Morgenstunden steigen Wachstumshormon und Cortisol und damit der Zucker. Lösung: Basalinsulin anders verteilen.',
    'Somogyi-Effekt': 'Zu viel Insulin am Abend führt nachts zur Unterzuckerung; der Körper reagiert mit Gegenhormonen, morgens ist der Zucker hoch. Lösung: abends weniger Insulin.',
    'NW': 'Nebenwirkungen.',
    'Lipohypertrophie': 'Verdickung des Unterhautfetts, wenn immer an dieselbe Stelle gespritzt wird. Insulin wird dort unzuverlässig aufgenommen – Stellen wechseln.',
    'Whipple-Trias': 'Drei Kriterien für eine echte Hypoglykämie: typische Symptome, gemessen niedriger Zucker, Besserung nach Zuckergabe.',
    'neuroglukopenische': 'Symptome durch Zuckermangel im Gehirn (Verwirrtheit, Krampfanfall, Koma) – im Gegensatz zu den Warnsymptomen durch Adrenalin.',
    'Wahrnehmungsstörung': 'Der Patient spürt Unterzuckerungen nicht mehr, weil die Warnsymptome fehlen (lange Diabetesdauer, Neuropathie, Betablocker). Gefahr schwerer Hypoglykämien.',
    'Insulinom': 'Insulin bildender Tumor der Bauchspeicheldrüse. Führt zu Unterzuckerungen v. a. nüchtern; Insulin und C-Peptid sind dabei unpassend hoch.',
    'NNR': 'Nebennierenrinde. Bildet Cortisol, Aldosteron und Androgene; Cortisolmangel kann Hypoglykämien verursachen.',
    'Hypoglycaemia factitia': 'Selbst herbeigeführte Unterzuckerung durch heimliche Insulin- oder Tablettengabe. C-Peptid und Medikamentenspiegel decken die Ursache auf.',
    'protrahiert': 'Lang anhaltend. Sulfonylharnstoffe wirken lange nach, daher kann die Unterzuckerung trotz Zuckergabe wiederkommen.',
    'DKA': 'Diabetische Ketoazidose: Insulinmangel → Fett wird abgebaut, Ketonsäuren übersäuern das Blut. Meist beim Typ-1-Diabetes, lebensbedrohlich.',
    'Anionenlücke': 'Natrium minus (Chlorid + Bikarbonat). Erhöht, wenn zusätzliche Säuren (Ketone, Laktat) im Blut sind.',
    'Kussmaul-Atmung': 'Tiefe, regelmäßige Atmung, mit der der Körper CO₂ abatmet, um die Übersäuerung auszugleichen.',
    'Pseudoperitonitis': 'Starke Bauchschmerzen mit Abwehrspannung bei Stoffwechselentgleisung, ohne dass eine Bauchfellentzündung vorliegt. Bessert sich mit der Behandlung der Ketoazidose.',
    'HHS': 'Hyperosmolares hyperglykämisches Syndrom: sehr hoher Zucker mit starker Austrocknung, aber ohne relevante Ketoazidose, weil noch etwas Insulin vorhanden ist. Typisch bei älteren Typ-2-Patienten.',
    'Osmolalität': 'Konzentration gelöster Teilchen im Blut. Sehr hoher Zucker erhöht sie, Wasser verlässt die Zellen – Gehirnzellen schrumpfen, es kommt zu Bewusstseinsstörungen.',
    'NaCl': 'Natriumchlorid, Kochsalz. NaCl 0,9 % ist die isotone Kochsalzlösung für den Volumenersatz.',
    'Hirnödemgefahr': 'Sinkt der Zucker zu schnell, fällt die Osmolalität im Blut rasch; Wasser strömt in die Gehirnzellen, das Gehirn schwillt an.',
    'Makroangiopathie': 'Arteriosklerose der großen Gefäße (Herz, Gehirn, Beine). Häufigste Todesursache bei Diabetes.',
    'Mikroangiopathie': 'Schädigung der kleinen Gefäße – betrifft Niere, Netzhaut und Nerven.',
    'KHK': 'Koronare Herzkrankheit: Verengung der Herzkranzgefäße durch Arteriosklerose. Bei Diabetikern oft ohne Brustschmerz („stumm“).',
    'pAVK': 'Periphere arterielle Verschlusskrankheit: Arteriosklerose der Beinarterien mit Schmerzen beim Gehen bis Gewebeuntergang.',
    'AGE': 'Advanced Glycation End Products: dauerhaft verzuckerte Eiweiße, die Gefäßwände steif und durchlässig machen.',
    'Kimmelstiel-Wilson': 'Knotige Vernarbung der Nierenkörperchen – typischer feingeweblicher Befund der diabetischen Nephropathie.',
    'Albumin-Kreatinin-Quotient': 'Albumin im Urin geteilt durch Kreatinin. Frühester Marker einer Nierenschädigung; die Division gleicht die schwankende Urinkonzentration aus.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer senken den Blutdruck und den Druck im Nierenkörperchen und schützen so die Niere.',
    'AT1': 'Angiotensin-II-Rezeptor Typ 1. AT1-Blocker (Sartane) wirken wie ACE-Hemmer, ohne Reizhusten.',
    'Finerenon': 'Nicht-steroidaler Mineralokortikoid-Rezeptor-Antagonist. Bremst Entzündung und Vernarbung in der Niere bei diabetischer Nierenkrankheit. In Deutschland seit 15.12.2026 nicht mehr im Handel (Streit um den Preis).',
    'anti-VEGF': 'Hemmstoffe des Gefäßwachstumsfaktors VEGF, ins Auge gespritzt. Lassen Makulaödem und neue, brüchige Gefäße zurückgehen.',
    'panretinale Laserkoagulation': 'Viele Laserherde in der Netzhautperipherie. Der Sauerstoffbedarf sinkt, das krankhafte Gefäßwachstum wird gebremst.',
    'PNP': 'Polyneuropathie: Schädigung vieler peripherer Nerven, beim Diabetes strumpfförmig an den Füßen beginnend.',
    'Rydel-Seiffer': 'Stimmgabel mit Skala. Man liest ab, wann der Patient die Vibration nicht mehr spürt – so wird das Vibrationsempfinden messbar.',
    'Dauer-NSAR': 'Langfristige Einnahme nichtsteroidaler Antirheumatika. Bei Diabetikern ungeeignet, weil sie die Niere schädigen und bei Nervenschmerzen kaum helfen.',
    'Malum perforans': 'Schmerzloses, tiefes Druckgeschwür an der Fußsohle bei Neuropathie, meist unter den Mittelfußköpfchen.',
    'Charcot-Fuß': 'Diabetisch-neuropathische Osteoarthropathie: Knochen und Gelenke des Fußes brechen ohne Schmerz zusammen, der Fuß verformt sich. Akut warm und geschwollen.',
    'Wagner-Armstrong': 'Einteilung diabetischer Fußwunden: Wagner = Tiefe (0–5), Armstrong = zusätzlich Infektion und/oder Ischämie (A–D).',
    'Débridement': 'Entfernung von abgestorbenem Gewebe aus einer Wunde. Bei Durchblutungsstörung erst die Durchblutung verbessern, sonst heilt die Wunde nicht.',
    'ABI': 'Ankle-Brachial-Index: Knöchel- geteilt durch Armblutdruck. Unter 0,9 spricht für pAVK; bei verkalkten Gefäßen falsch hoch.',
    'Mediasklerose': 'Verkalkung der mittleren Gefäßwandschicht. Die Arterie lässt sich mit der Manschette kaum zusammendrücken, deshalb sind die Messwerte falsch hoch.',
    'SSW': 'Schwangerschaftswoche.',
    'Makrosomie': 'Übergroßes Kind. Der Zucker der Mutter geht über die Plazenta, das Kind bildet viel Insulin und wächst stark.',
    'Schulterdystokie': 'Bei der Geburt bleibt die Schulter des Kindes hinter dem Schambein hängen – Notfall, häufiger bei großen Kindern.',
    'CKD': 'Chronic Kidney Disease: chronische Nierenkrankheit, eingeteilt nach eGFR und Albuminurie.',
    'Glimepirid': 'Sulfonylharnstoff: setzt Insulin frei, unabhängig vom Blutzucker – daher Unterzuckerungsgefahr.',
    'CT': 'Konventionelle Insulintherapie: feste Dosen Mischinsulin morgens und abends; der Patient muss sich an feste Mahlzeiten halten. Für Menschen, die eine flexible Therapie nicht leisten können.',
    'DDG': 'Deutsche Diabetes Gesellschaft: Fachgesellschaft, die Leitlinien und jährliche Praxisempfehlungen herausgibt.',
    'NVL': 'Nationale VersorgungsLeitlinie: gemeinsame Leitlinie der deutschen Ärzteschaft und Fachgesellschaften für häufige Krankheiten.',
    'GAD': 'Glutamat-Decarboxylase: Enzym der β-Zellen. Antikörper dagegen zeigen den autoimmunen Diabetes an (Typ 1, LADA).',
    'MRT': 'Magnetresonanztomographie: zeigt am Fuß früh, ob Knochen entzündet oder geschädigt ist, wenn das Röntgenbild noch normal ist.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Beatmung, Kreislauf, Bewusstsein, Entkleiden/Umgebung.',
    'BGA': 'Blutgasanalyse: zeigt in Minuten pH, Bikarbonat, Kalium, Zucker und oft Laktat. Bei Verdacht auf Ketoazidose die wichtigste Untersuchung.',
    'DMP': 'Disease-Management-Programm: Programm der Krankenkassen für chronisch Kranke. Der Hausarzt kontrolliert in festen Abständen HbA1c, Augen, Nieren und Füße.',
    'BMI': 'Body-Mass-Index: Gewicht in kg geteilt durch Größe in m im Quadrat. Ab 30 kg/m² ist es Adipositas.',
    'EKG': 'Elektrokardiogramm. Bei Diabetes wichtig, weil ein Herzinfarkt ohne Schmerz ablaufen kann; bei Ketoazidose zeigt es Kaliumstörungen.',
    'NSAR': 'Nichtsteroidale Antirheumatika, z. B. Ibuprofen. Helfen bei Nervenschmerz kaum und schaden der Niere.',
    'AT1-Blocker': 'Blutdruckmittel (Sartane), die wie ACE-Hemmer die Niere schützen, aber keinen Reizhusten machen.',
    'Insulin schiebt Kalium in die Zellen': 'Insulin treibt die Natrium-Kalium-Pumpe an. Fällt Kalium im Blut stark, drohen Herzrhythmusstörungen und Muskelschwäche.',
    'Korrekturschema': 'Schriftliche Anordnung: bei welchem Blutzucker wie viele Einheiten schnelles Insulin zusätzlich gespritzt werden. Beispiel: 200–250 mg/dl → 2 IE. Der Bedarf ist bei jedem Patienten anders.',
    'balancierte Vollelektrolytlösung': 'Infusion mit ähnlicher Salzzusammensetzung wie Blutplasma. Enthält weniger Chlorid als Kochsalz und verstärkt die Azidose daher weniger.',
    'Basalinsulin': 'Lang wirkendes Insulin für den Grundbedarf, auch ohne Essen nötig.',
    'Monofilament': 'Nylonfaden, der sich bei 10 g Druck biegt. Spürt der Patient ihn an der Fußsohle nicht, fehlt das Schutzgefühl.',
    'Glukagon': 'Gegenspieler des Insulins: holt Zucker aus der Leber. Wirkt schlecht, wenn die Leberspeicher leer sind (Alkohol, Hunger); danach kann der Patient erbrechen.'
  },
  flashcards: [
    { q: 'Ab welchem HbA1c liegt ein Diabetes mellitus vor?', a: '≥ 6,5 % (48 mmol/mol).' },
    { q: 'Ab welcher Nüchternglukose liegt ein Diabetes vor?', a: '≥ 126 mg/dl (7,0 mmol/l).' },
    { q: 'Welcher 2-Stunden-Wert im oralen Glukosetoleranztest (oGTT) bedeutet Diabetes?', a: '≥ 200 mg/dl (11,1 mmol/l).' },
    { q: 'Welches Medikament ist bei Typ-2-Diabetes die erste Wahl, und wann kombiniert man früh?', a: 'Metformin; bei kardiovaskulärer Erkrankung/CKD/Herzinsuffizienz früh plus SGLT-2-Inhibitor oder GLP-1-RA.' },
    { q: 'Ab welcher eGFR ist Metformin kontraindiziert?', a: '< 30 ml/min.' },
    { q: 'Welche gefährliche Nebenwirkung haben SGLT-2-Inhibitoren?', a: 'Euglykämische Ketoazidose (außerdem Genitalmykosen, Volumenmangel).' },
    { q: 'Wie behandelt man eine Hypoglykämie beim bewusstlosen Patienten?', a: 'Glukose 40 % 20–60 ml i. v., dann Glukose-Dauerinfusion; ohne Zugang Glukagon 1 mg i. m./s. c.' },
    { q: 'Was muss vor der Insulingabe bei Ketoazidose kontrolliert werden?', a: 'Das Serumkalium – bei < 3,5 mmol/l erst Kalium substituieren.' },
    { q: 'Wie schnell darf man den Blutzucker bei einer Ketoazidose senken?', a: 'Langsam, etwa 50–70 mg/dl pro Stunde, anfangs nicht unter 250 mg/dl (Hirnödem).' },
    { q: 'Ab welchem Blutzucker tritt eine Glukosurie auf?', a: 'Ab etwa 180 mg/dl (Nierenschwelle); bei fortgeschrittener Nephropathie evtl. nicht.' },
    { q: 'Wie erkennt man im Labor eine Hypoglykämie durch heimlich gespritztes Insulin?', a: 'Insulin hoch, C-Peptid niedrig (bei Sulfonylharnstoffen C-Peptid hoch).' },
    { q: 'Was ist das früheste klinische Zeichen der diabetischen Polyneuropathie?', a: 'Vermindertes Vibrationsempfinden (Stimmgabel), dazu fehlender Achillessehnenreflex.' },
    { q: 'Wie unterscheiden sich der neuropathische und der ischämische diabetische Fuß?', a: 'Neuropathisch warm, trocken, Pulse tastbar, schmerzlos; ischämisch kühl, blass, Pulse fehlen, schmerzhaft.' },
    { q: 'Wie screent man auf diabetische Nephropathie?', a: 'Jährlich eGFR und Albumin-Kreatinin-Quotient im Urin.' },
    { q: 'Ab welchen Werten im 75-g-Glukosetoleranztest liegt ein Gestationsdiabetes vor?', a: '≥ 92 / 180 / 153 mg/dl (nüchtern / 1 h / 2 h); ein Wert genügt.' },
    { q: 'Warum ist bei der Ketoazidose das Kalium im Blut oft normal, obwohl der Körper zu wenig hat?', a: 'Ohne Insulin und durch die Azidose tritt Kalium aus den Zellen ins Blut, zugleich geht viel mit dem Urin verloren. Unter Insulin wandert es zurück in die Zellen, der Blutwert stürzt ab.' },
    { q: 'Wie viel Kalium kommt bei der Ketoazidose in die Infusion?', a: 'Unter 3,5 mmol/l: erst Kalium, noch kein Insulin. 3,5–4,5 mmol/l: 40 mmol pro Liter. Über 4,5 mmol/l: zunächst keines (DDG 2025; S3 2023 ersetzt bis 5,5 mmol/l).' },
    { q: 'Warum entsteht beim hyperosmolaren hyperglykämischen Syndrom (HHS) kaum eine Ketose?', a: 'Das restliche Insulin reicht, um den Fettabbau zu bremsen, aber nicht, um den Blutzucker zu senken.' },
    { q: 'Was macht man, wenn der Zucker bei der Ketoazidose 250 mg/dl erreicht, die Azidose aber noch besteht?', a: 'Glukose 5–10 % dazugeben und Insulin weiterlaufen lassen, bis die Ketose beendet ist. Vor dem Abstellen Basalinsulin s. c. mit 1–2 Stunden Überlappung geben.' },
    { q: 'Welche Merkmale hat ein LADA?', a: 'Autoimmundiabetes im Erwachsenenalter, oft schlank, GAD-Antikörper positiv, anfangs ohne Insulin führbar; Tabletten versagen bald.' },
    { q: 'Diabetes in drei Generationen, junge schlanke Patienten, keine Antikörper: Woran denken Sie?', a: 'MODY, ein autosomal-dominant vererbter Defekt der β-Zelle; genetische Diagnostik nach Aufklärung.' },
    { q: 'Morgens hoher Blutzucker: Wie unterscheidet man Dawn-Phänomen und Somogyi-Effekt?', a: 'Zucker um 2–3 Uhr messen oder Sensor auswerten: normal oder hoch → Dawn (Basalinsulin später oder mehr); niedrig → Somogyi (abends weniger).' },
    { q: 'Wie beginnt man Metformin, und wovor warnt man?', a: '500 mg abends zum Essen, wöchentlich um 500 mg steigern bis 2× 1000 mg. Durchfall ist anfangs häufig. Bei Erbrechen, Fieber, Austrocknung pausieren (Laktatazidose); Vitamin B12 im Blick behalten.' },
    { q: 'Welcher Blutzucker wird im Krankenhaus angestrebt?', a: '140–180 mg/dl, ohne Hypoglykämien (DDG 2025).' },
    { q: 'Was gilt vor einer Operation für Metformin, SGLT-2-Hemmer und Basalinsulin?', a: 'Metformin spätestens am Operationstag absetzen, SGLT-2-Hemmer 3–4 Tage vorher. Basalinsulin bei Typ 1 nie ganz weglassen, Dosis nach Plan anpassen.' },
    { q: 'Wie oft muss ein Diabetiker zum Augenarzt?', a: 'Jährlich; ohne Retinopathie und ohne Risikofaktoren genügt alle 2 Jahre. Besteht ein Schaden, bestimmt der Augenarzt das Intervall.' },
    { q: 'Was bedeuten beim diabetischen Fuß die Wagner-Grade 0 bis 5?', a: '0 Risikofuß ohne Wunde, 1 oberflächlich, 2 bis Sehne oder Kapsel, 3 mit Abszess oder Knocheninfektion, 4 Nekrose eines Teils, 5 Nekrose des ganzen Fußes. Armstrong ergänzt: A nichts, B Infektion, C Ischämie, D beides.' },
    { q: 'Ein Diabetiker mit Neuropathie hat einen warmen, geschwollenen, kaum schmerzhaften Fuß ohne Wunde. Woran denken Sie?', a: 'Akuter Charcot-Fuß: Der Fuß ist meist über 2 °C wärmer als die Gegenseite. Sofort entlasten und ruhigstellen, Röntgen und MRT.' },
    { q: 'Mit welcher Dosis beginnt man Basalinsulin beim Typ-2-Diabetes?', a: 'Üblich sind etwa 10 IE einmal täglich (oder 0,1–0,2 IE/kg), dann nach dem Nüchternzucker langsam steigern. Die NVL 2023 legt keine feste Startdosis fest.' },
    { q: 'Was sagt man einem Patienten nach einer schweren Hypoglykämie zum Autofahren?', a: 'Vorerst nicht fahren, bis Ursache und Einstellung ärztlich geklärt sind. Danach vor jeder Fahrt Zucker messen und Traubenzucker griffbereit haben. Aufklärung dokumentieren.' }
  ],
  pruefung: [
    { q: 'Ein 19-jähriger Patient wird somnolent mit tiefer Atmung, Erbrechen und Bauchschmerzen gebracht, BZ 480 mg/dl. Wie gehen Sie vor?', a: 'Ich vermute eine diabetische Ketoazidose, am ehesten als Erstmanifestation eines Typ-1-Diabetes. Ich sichere die Vitalfunktionen, lege zwei Zugänge und bestimme Blutgasanalyse mit pH, Bikarbonat und Anionenlücke, Ketone, Elektrolyte inklusive Kalium und Phosphat, Nierenwerte, Blutbild, CRP, Lipase und ein EKG. Die Therapie erfolgt auf der Intensivstation: zuerst Volumen mit etwa einem Liter balancierter Vollelektrolytlösung oder NaCl 0,9 % in der ersten Stunde, dann nach Kreislauf und Bilanz. Erst wenn das Kalium mindestens 3,5 mmol/l beträgt, starte ich Normalinsulin i. v. mit etwa 0,1 IE pro kg und Stunde, senke den Blutzucker langsam und substituiere Kalium begleitend. Unter 250 mg/dl gebe ich Glukose dazu und führe das Insulin weiter, bis die Azidose behoben ist, und suche nach dem Auslöser.' },
    { q: 'Wie behandeln Sie einen neu diagnostizierten 60-jährigen Typ-2-Diabetiker mit HbA1c 7,8 % und Zustand nach Herzinfarkt?', a: 'Zuerst vereinbare ich mit dem Patienten ein individuelles HbA1c-Ziel, bei ihm etwa um 7 %, und beginne Schulung, Ernährungsumstellung, Bewegung und Gewichtsreduktion sowie Rauchstopp. Medikamentös beginne ich Metformin und kombiniere wegen der kardiovaskulären Erkrankung von Anfang an einen SGLT-2-Inhibitor oder einen GLP-1-Rezeptoragonisten, weil beide nachweislich kardiovaskuläre Ereignisse senken. Gleichzeitig behandle ich Blutdruck und LDL-Cholesterin nach Zielwerten, der LDL-Zielwert liegt bei sehr hohem Risiko unter 55 mg/dl. Ich kontrolliere HbA1c alle drei bis sechs Monate und veranlasse die jährlichen Untersuchungen von Augen, Füßen und Nieren.' },
    { q: 'Eine Pflegekraft ruft Sie: Ein insulinpflichtiger Patient ist verwirrt und schwitzt. Was tun Sie?', a: 'Ich denke sofort an eine Hypoglykämie und lasse unverzüglich den Blutzucker messen. Ist der Patient wach und schluckfähig, gebe ich 15 bis 20 Gramm schnell wirksame Kohlenhydrate, etwa Traubenzucker oder Saft, und kontrolliere nach 15 Minuten. Ist er bewusstseinsgetrübt, gebe ich Glukose 40 Prozent intravenös und schließe eine Glukoseinfusion an; ohne venösen Zugang Glukagon intramuskulär. Danach kläre ich die Ursache, etwa ausgelassene Mahlzeit, Insulinfehler, Niereninsuffizienz oder Sulfonylharnstoffe, passe die Therapie an und schule den Patienten.' },
    { q: 'Wie unterscheiden Sie Typ-1- und Typ-2-Diabetes?', a: 'Beim Typ 1 zerstört das Immunsystem die β-Zellen, es entsteht ein absoluter Insulinmangel. Die Patienten sind oft jung und schlank, erkranken innerhalb von Tagen bis Wochen und kommen nicht selten mit einer Ketoazidose. Beim Typ 2 stehen Insulinresistenz und eine nachlassende Sekretion im Vordergrund; meist bestehen Übergewicht und Hypertonie, und der Beginn ist schleichend. Ist der Typ unklar, bestimme ich GAD65-, IA-2- und ZnT8-Antikörper sowie C-Peptid. Das ist wichtig, weil der Typ 1 sofort und lebenslang Insulin braucht.' },
    { q: 'Erklären Sie einem Patienten die Diagnose Typ-2-Diabetes und die nächsten Schritte.', a: 'Ihr Blutzucker ist dauerhaft zu hoch, weil Ihr Körper auf das Hormon Insulin nicht mehr gut reagiert. Im Moment spüren Sie davon wenig, auf Dauer kann es aber Herz, Augen, Nieren und Nerven schädigen. Das Gute ist: Mit Bewegung, etwas Gewichtsabnahme und angepasstem Essen können Sie selbst viel erreichen. Dazu bekommen Sie eine Schulung und eine Tablette, Metformin, die wir langsam steigern, damit der Darm sich gewöhnt. Wir kontrollieren alle drei Monate den Langzeitzucker und einmal im Jahr Augen, Nieren und Füße. Haben Sie dazu Fragen, oder können Sie mir kurz mit eigenen Worten sagen, was Sie mitnehmen?' },
    { q: 'Ein Diabetiker hat ein Geschwür an der Fußsohle. Wie gehen Sie vor?', a: 'Ich sehe mir beide Füße ohne Strümpfe an, prüfe Pulse, Vibration und Berührung und beurteile Tiefe und Infektion der Wunde. Warme Haut, tastbare Pulse und fehlender Schmerz sprechen für eine neuropathische, kühle Haut ohne Pulse für eine ischämische Ursache; oft liegt beides vor. Ich bestimme CRP, Blutbild und HbA1c, lasse röntgen und den Knöchel-Arm-Index messen, der bei Mediasklerose falsch hoch sein kann. Die wichtigste Maßnahme ist die Druckentlastung, dazu Wundreinigung und bei Infektionszeichen ein Antibiotikum nach Abstrich aus der Tiefe. Fehlen die Pulse, wird zuerst die Durchblutung verbessert. Ich stelle den Patienten im Fußteam vor und informiere bei Phlegmone oder Sepsis sofort den Oberarzt.' },
    { q: 'Wie unterscheiden und behandeln Sie ein hyperosmolares Syndrom im Vergleich zur Ketoazidose?', a: 'Das hyperosmolare Syndrom betrifft meist ältere Typ-2-Patienten und entwickelt sich über Tage, der Zucker liegt über 600 mg/dl, eine relevante Azidose fehlt. Das restliche Insulin verhindert die Ketonbildung, dafür ist die Austrocknung extrem und das Bewusstsein gestört. Zuerst gebe ich Volumen und kontrolliere Natrium, Kalium und Osmolalität engmaschig. Der Zucker soll höchstens um 90 mg/dl pro Stunde fallen, das Natrium höchstens um 10 mmol/l in 24 Stunden. Insulin mit 0,05 IE/kg pro Stunde gebe ich erst, wenn der Zucker unter Volumen nicht weiter sinkt oder Ketone vorliegen. Wegen der hohen Thrombosegefahr denke ich an Heparin und suche den Auslöser, häufig eine Infektion.' }
  ],
  mcqs: [
    { q: 'Welches Antidiabetikum verursacht als Monotherapie am ehesten Hypoglykämien?', options: ['Metformin', 'Sitagliptin', 'Glimepirid', 'Empagliflozin'], answer: 2, explain: 'A, B und D wirken glukoseabhängig bzw. insulinunabhängig und verursachen allein kaum Hypoglykämien. C richtig: Sulfonylharnstoffe steigern die Insulinsekretion unabhängig vom Blutzucker und können schwere, protrahierte Hypoglykämien auslösen.' },
    { q: 'Ein Patient mit diabetischer Ketoazidose (DKA) hat ein Kalium von 3,1 mmol/l. Was ist der richtige nächste Schritt nach Volumengabe?', options: ['Sofort Insulin-Bolus 10 IE i. v.', 'Kaliumsubstitution vor Beginn der Insulininfusion', 'Natriumbikarbonat i. v.', 'Glukose 40 % i. v.'], answer: 1, explain: 'A falsch: Insulin würde das Kalium weiter senken – Gefahr von Arrhythmien. B richtig: Bei K⁺ < 3,5 mmol/l erst Kalium ersetzen. C nur bei schwerster Azidose und würde Kalium zusätzlich senken. D ist bei Hyperglykämie nicht indiziert.' },
    { q: 'Bei einer beschwerdefreien 50-jährigen Frau wird zufällig ein HbA1c von 6,7 % gemessen. Was ist der nächste Schritt?', options: ['Diagnose Diabetes, sofort Metformin', 'Zweiten Messwert bestimmen, z. B. Nüchternglukose', 'Kontrolle in drei Jahren', 'C-Peptid bestimmen', 'Urinzucker messen'], answer: 1, explain: 'B richtig: Ohne typische Symptome braucht die Diagnose zwei krankhafte Werte. A falsch: Ein einzelner Wert kann ein Messfehler sein. C falsch: Der Wert liegt im Diabetesbereich, abwarten wäre gefährlich. D falsch: C-Peptid hilft bei der Frage nach dem Typ, nicht bei der Diagnose. E falsch: Zucker erscheint erst ab etwa 180 mg/dl im Urin. Merkhilfe: Diabetes hat zwei Zeugen.' },
    { q: 'Ein 68-Jähriger nimmt Empagliflozin und hat seit zwei Tagen eine Gastroenteritis. Er atmet tief, der Blutzucker beträgt 190 mg/dl. Welche Untersuchung ist jetzt entscheidend?', options: ['HbA1c', 'Blutgasanalyse und Ketone', 'Oraler Glukosetoleranztest', 'Urinzucker', 'GAD65-Antikörper'], answer: 1, explain: 'B richtig: Unter SGLT-2-Hemmern gibt es eine Ketoazidose bei fast normalem Zucker; tiefe Atmung ist das Warnzeichen. A falsch: Der HbA1c zeigt nur die letzten Monate. C falsch: Ein Belastungstest ist bei akut Kranken sinnlos. D falsch: Unter dem Mittel ist Zucker im Urin immer vorhanden. E falsch: Antikörper ändern jetzt nichts. Merkhilfe: SGLT-2 und krank – Ketone messen, Mittel pausieren.' },
    { q: 'Eine 82-Jährige mit Glimepirid und Nierenschwäche war bewusstlos bei 32 mg/dl. Nach Glukose i. v. ist sie wach, Zucker 140 mg/dl. Was tun Sie?', options: ['Nach Hause entlassen', 'Glukagon s. c. und entlassen', 'Mindestens 24 Stunden stationär überwachen, Glukoseinfusion', 'Glimepirid verdoppeln', 'Nur HbA1c bestimmen'], answer: 2, explain: 'C richtig: Glimepirid wirkt lange, bei Nierenschwäche noch länger; die Unterzuckerung kommt wieder. A falsch: Zu Hause droht das nächste Koma. B falsch: Glukagon wirkt kurz und ändert nichts am Medikament. D falsch: Das Mittel ist die Ursache und wird abgesetzt. E falsch: Der HbA1c ist nützlich, schützt sie heute aber nicht. Merkhilfe: Sulfonylharnstoff = lange Schatten.' },
    { q: 'Welcher Befund spricht für ein neuropathisches und gegen ein ischämisches Fußgeschwür?', options: ['Kühler, blasser Fuß', 'Fehlende Fußpulse', 'Schmerzhafte Wunde am Zehenrand', 'Warmer Fuß, tastbare Pulse, schmerzlose Wunde unter dem Vorfuß', 'Schmerzen beim Gehen, die im Stehen nachlassen'], answer: 3, explain: 'D richtig: Ohne Schutzgefühl entsteht das Geschwür dort, wo der Druck am größten ist; die Durchblutung ist erhalten. A, B und C falsch: Sie gehören zum ischämischen Fuß. E falsch: Das ist die Claudicatio der pAVK. Merkhilfe: Nerv kaputt – warm und stumm; Gefäß zu – kalt und schmerzhaft.' },
    { q: 'Ein 59-Jähriger mit Typ-2-Diabetes und Herzinsuffizienz nimmt Metformin, eGFR 62 ml/min, HbA1c 6,9 %. Welche Ergänzung ist am besten begründet?', options: ['Keine, der HbA1c ist gut', 'Pioglitazon', 'Glimepirid', 'SGLT-2-Hemmer', 'Mischinsulin'], answer: 3, explain: 'D richtig: SGLT-2-Hemmer senken Klinikaufnahmen wegen Herzinsuffizienz, auch wenn der HbA1c schon gut ist. A falsch: Es geht um den Schutz von Herz und Niere, nicht nur um den Zucker. B falsch: Pioglitazon lagert Wasser ein und ist bei Herzinsuffizienz kontraindiziert. C falsch: Es bringt Hypoglykämien, aber keinen Herzschutz. E falsch: Insulin ist hier nicht nötig und führt zu Gewichtszunahme. Merkhilfe: schwaches Herz + Zucker = Gliflozin.' }
  ],
  fall: {
    titel: 'Fußwunde und neu entdeckter Diabetes',
    grund: 'Herr K., 61 Jahre, wird vom Hausarzt wegen einer geröteten Wunde an der rechten Fußsohle und eines Blutzuckers von 342 mg/dl in die Notaufnahme eingewiesen.',
    anamnese: 'Triage (Ersteinschätzung der Dringlichkeit) durch die Pflege: wach, stabil. „Seit wann haben Sie die Wunde?“ – „Meine Frau hat sie vor einer Woche gesehen, weh tut sie nicht.“ „Spüren Sie Ihre Füße normal?“ – „Seit Monaten kribbelt es, wie auf Watte.“ „Haben Sie viel Durst?“ – seit etwa einem halben Jahr, nachts drei- bis viermal Wasserlassen. „Haben Sie abgenommen?“ – 4 kg. „Erbrechen, Bauchschmerzen, Brustschmerz, Fieber?“ – nein, nur leichtes Frösteln. Bluthochdruck, Amlodipin 5 mg. Mutter mit Typ-2-Diabetes. Raucht 15 Zigaretten täglich seit 40 Jahren. Keine Allergien. Letzter Arztbesuch vor vier Jahren.',
    befunde: 'Blutdruck 156/92 mmHg, Puls 94/min, Atemfrequenz 16/min, Temperatur 37,9 °C, SpO₂ 97 %. 176 cm, 96 kg, BMI 31 kg/m². Unter dem Vorfuß rechts ein 2 cm großes, schmerzloses Geschwür mit Hornhautrand, bis zur Sehne reichend, Rötung 3 cm, etwas Eiter; Knochen mit der Sonde nicht tastbar. Beide Füße warm und trocken, Fußpulse tastbar. Vibration an der Großzehe 3/8, Monofilament nicht gespürt, Achillessehnenreflex fehlt beidseits.',
    diagnostik: 'Glukose 338 mg/dl, HbA1c 10,8 %, Ketone negativ, BGA: pH 7,41, Bikarbonat 24 mmol/l. CRP 86 mg/l, Leukozyten 13.200/µl, Laktat normal. Natrium 134 mmol/l, Kalium 4,3 mmol/l, eGFR 68 ml/min, Albumin-Kreatinin-Quotient 85 mg/g. LDL-Cholesterin 164 mg/dl. EKG unauffällig. Röntgen des Fußes ohne Knochenzerstörung. Knöchel-Arm-Index 1,1, Dopplersignale normal. Wundabstrich aus der Tiefe: Staphylococcus aureus, Methicillin-empfindlich.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn K., 61 Jahre, vorstellen, der sich mit einer schmerzlosen, infizierten Wunde an der rechten Fußsohle und einem Blutzucker von 342 mg/dl vorgestellt hat. Seit einem halben Jahr bestehen Durst, nächtliches Wasserlassen und Kribbeln in den Füßen. An Vorerkrankungen ist eine Hypertonie bekannt, er raucht, die Mutter hat Diabetes. In der Untersuchung war er kreislaufstabil bei 37,9 °C. Das Geschwür reicht bis zur Sehne, die Füße sind warm, die Pulse tastbar, die Vibration ist stark vermindert. Der HbA1c beträgt 10,8 %, Ketone und Azidose fehlen, das CRP ist auf 86 mg/l erhöht. Ich gehe von einem neu entdeckten Typ-2-Diabetes mit infiziertem neuropathischem Fußulkus aus. Ich habe Insulin, ein Antibiotikum und die Druckentlastung begonnen und das Fußteam hinzugezogen.',
      diagnose: 'Typ-2-Diabetes mellitus, Erstdiagnose, mit diabetischem Fußsyndrom rechts (neuropathisch, infiziert, Wagner-Armstrong 2B), distal-symmetrischer Polyneuropathie und Verdacht auf diabetische Nephropathie; arterielle Hypertonie, Adipositas, Nikotinabhängigkeit.',
      ddx: 'Ischämisches Ulkus bei pAVK (Pulse und Dopplersignale normal); Osteomyelitis (Sonde trifft keinen Knochen, Röntgen unauffällig – früh aber nicht sicher ausgeschlossen, bei schlechter Heilung MRT); akuter Charcot-Fuß (Fuß wäre stark geschwollen und verformt); LADA oder Typ 1 (Übergewicht, langer Verlauf und fehlende Ketone sprechen dagegen, bei Zweifel GAD-Antikörper); Polyneuropathie durch Alkohol oder Vitamin-B12-Mangel (Anamnese, B12-Spiegel).',
      vorgehen: 'Schritt 1, Notaufnahme: Gefährliches zuerst – BGA und Ketone (Ketoazidose?), Kreislauf und Laktat (Sepsis?). Beides unauffällig, daher Normalstation. Schritt 2: Strümpfe ausziehen, Tiefe, Pulse und Gefühl prüfen; warm mit Pulsen = neuropathisch, darum steht die Druckentlastung an erster Stelle. Schritt 3: Diagnose sichern: Gelegenheitsglukose über 200 mg/dl mit Symptomen und HbA1c 10,8 % genügen. Schritt 4: Wunde reinigen, erst danach Abstrich aus der Tiefe, dann Antibiotikum – so findet man den echten Erreger statt Hautkeimen. Schritt 5: Der Oberarzt wird am Aufnahmetag über die infizierte tiefe Wunde informiert; bei Fieber, Eiter in der Tiefe oder fortschreitender Rötung sofort Chirurgie. Schritt 6: Konsile: Diabetesteam, Wundteam, Augenarzt. Dokumentation: Wundgröße mit Foto (Einwilligung), Pulse, Zuckerprofil, Schulung, Aufklärung.',
      therapie: 'Druckentlastung sofort: Bettruhe mit Fersenschutz und Gehhilfen, nach Abklingen der Infektion nicht abnehmbare Unterschenkel-Orthese. Antibiotikum zuerst breit, z. B. Ampicillin/Sulbactam 3 g i. v. dreimal täglich, nach dem Ergebnis gezielt schmaler. Insulin als Basal- und Mahlzeiteninsulin, Ziel 140–180 mg/dl, weil die akute Infektion den Bedarf erhöht. Metformin nach Abklingen der Infektion einschleichen, dann wegen der Albuminurie einen SGLT-2-Hemmer erwägen – erst wenn die Fußwunde abgeheilt ist. Insulin meist wieder reduzieren. ACE-Hemmer (Ramipril, Beginn 2,5 mg, Kalium und Kreatinin nach 1–2 Wochen), Statin, Rauchstopp. Albuminurie nach der Infektion wiederholen, bevor die Nephropathie feststeht. Bei Entlassung: Schulung, orthopädische Schuhe, tägliche Fußkontrolle, Fußambulanz, Einschreibung ins DMP, HbA1c nach drei Monaten.'
    }
  }
});
