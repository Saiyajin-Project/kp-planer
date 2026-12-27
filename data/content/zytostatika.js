STUDY_CONTENT.add({
  units: ['zytostatika'],
  title: 'Zytostatika',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Supportive Therapie bei onkologischen PatientInnen, Version 2.0 (Leitlinienprogramm Onkologie, AWMF 032-054OL, 2025)',
    'AGIHO/DGHO-Behandlungsstandard Febrile Neutropenie (Version 06/2025)',
    'ESMO/EONS-Leitlinie Extravasation (2012); DGHO-Stellungnahme Hyaluronidase (2026)',
    'Rote-Hand-Brief 5-Fluorouracil/Capecitabin: DPD-Testung vor Therapiebeginn (BfArM 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 561–562', 'Last Minute Pharmakologie S. 140–141, 145, 148–149', 'Innere Medizin in Frage und Antwort S. 53, 123', 'Lehrbuch KP Medizin S. 19, 60, 238'],
  lecture: [
    { h: '1. Einführung', html: `<p>Ein Patient ruft an: „Meine Chemo war vor neun Tagen. Ich habe 38,5 Fieber, sonst geht es mir ganz gut.“ Darf er bis morgen warten?</p>
<ul><li><b>Zytostatika</b> sind Medikamente, die Zellen an der Teilung hindern oder töten. Umgangssprachlich: Chemotherapie.</li>
<li><b>Warum wichtig?</b> Die Onkologie verordnet sie. Die Nebenwirkungen sehen aber Sie: nachts in der Notaufnahme und auf jeder Station.</li>
<li><b>Hier geht es um die Medikamente.</b> Die einzelnen Tumoren stehen in ihren eigenen Themen.</li></ul>
<p class="kt"><b>Merke:</b> Fieber nach Chemotherapie ist ein Notfall, auch wenn der Patient gesund aussieht. Er muss sofort kommen, nicht morgen.</p>` },
    { h: '2. Grundlagen', html: `<p>Eine Zelle verdoppelt zuerst ihre DNA (S-Phase) und teilt sich dann (M-Phase, Mitose). Genau hier greifen Zytostatika an.</p>
<ul><li><b>Warum trifft es den Tumor?</b> Seine Zellen teilen sich oft und reparieren Schäden schlecht.</li>
<li><b>Warum trifft es auch Gesundes?</b> Knochenmark, Schleimhaut, Haarwurzeln und Keimzellen teilen sich ebenfalls schnell.</li>
<li><b>Warum in Zyklen?</b> In der Pause erholt sich das Knochenmark, der Tumor meist weniger.</li>
<li><b>Warum mehrere Mittel?</b> Verschiedene Angriffspunkte wirken zusammen, und die Nebenwirkungen verteilen sich auf verschiedene Organe.</li></ul>
<table><tr><th>Ziel</th><th>Bedeutung</th></tr>
<tr><td><b>Kurativ</b></td><td>Heilung, z. B. Hodentumor, viele Lymphome</td></tr>
<tr><td><b>Neoadjuvant</b></td><td>Vor der Operation: Tumor verkleinern</td></tr>
<tr><td><b>Adjuvant</b></td><td>Nach der Operation: unsichtbare Reste töten, Rückfall verhindern</td></tr>
<tr><td><b>Palliativ</b></td><td>Beschwerden lindern, Leben verlängern, keine Heilung</td></tr></table>
<p class="kt"><b>Merke:</b> Neoadjuvant = vor der Operation, adjuvant = danach. Zytostatika treffen alles, was sich schnell teilt.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Bei einem Medikamententhema heißt das: Wie wirkt welche Gruppe?</p>
<table><tr><th>Gruppe</th><th>Was passiert in der Zelle?</th><th>Beispiele</th></tr>
<tr><td><b>Alkylanzien</b></td><td>Vernetzen die DNA-Stränge, in jeder Phase</td><td>Cyclophosphamid, Ifosfamid, Temozolomid</td></tr>
<tr><td><b>Platin</b></td><td>Vernetzt die DNA ähnlich</td><td>Cisplatin, Carboplatin, Oxaliplatin</td></tr>
<tr><td><b>Antimetabolite</b></td><td>Falsche Bausteine oder Baustoffmangel, S-Phase</td><td>Methotrexat, 5-FU, Capecitabin, Gemcitabin</td></tr>
<tr><td><b>Topoisomerasehemmer</b></td><td>DNA wird geschnitten, aber nicht wieder verklebt</td><td>Irinotecan (I), Etoposid (II), Anthracycline (II)</td></tr>
<tr><td><b>Mitosehemmer</b></td><td>Spindelfäden gestört, M-Phase</td><td>Vincristin, Paclitaxel, Docetaxel</td></tr></table>
<ul><li><b>Vinca-Alkaloide</b> verhindern den Aufbau der Spindelfäden, <b>Taxane</b> ihren Abbau. Beides stoppt die Teilung.</li>
<li><b>Nicht jede Tumortherapie ist ein Zytostatikum:</b> Tyrosinkinasehemmer, Antikörper, Hormontherapie und Immuntherapie wirken anders und haben andere Nebenwirkungen.</li></ul>
<p class="kt"><b>Merke:</b> Alkylanzien und Platin vernetzen die DNA, Antimetabolite stören ihren Bau, Vinca-Alkaloide und Taxane blockieren die Mitose.</p>` },
    { h: '4. Klinik', html: `<p>Fragen Sie immer nach dem Tag des letzten Zyklus. Der Zeitpunkt verrät die Ursache:</p>
<table><tr><th>Wann?</th><th>Was?</th><th>Warum?</th></tr>
<tr><td><b>Während der Infusion</b></td><td>Atemnot, Flush; Schmerz am Zugang</td><td>Allergie (Taxane, Platin); Extravasation</td></tr>
<tr><td><b>Tag 1</b></td><td>Akutes Erbrechen</td><td>Serotonin aus dem Darm reizt den Brechreflex</td></tr>
<tr><td><b>Tag 2–5</b></td><td>Verzögertes Erbrechen</td><td>Substanz P im Gehirn</td></tr>
<tr><td><b>Tag 5–14</b></td><td>Mukositis, Durchfall, <b>Fieber</b></td><td>Schleimhaut wund, Neutrophile am Tiefpunkt (Nadir)</td></tr>
<tr><td><b>Woche 2–4</b></td><td>Haarausfall, Müdigkeit</td><td>Haarwurzel geschädigt, Anämie</td></tr>
<tr><td><b>Monate bis Jahre</b></td><td>Herzschwäche, Taubheitsgefühl, Unfruchtbarkeit, Zweittumor</td><td>Bleibender Zellschaden</td></tr></table>
<p class="kt"><b>Merke:</b> Nadir meist Tag 7–14: Neutrophile fehlen → Infektion, Thrombozyten fehlen → Blutung, Erythrozyten fehlen → Müdigkeit.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wann war Ihre letzte Chemotherapie, und welche Mittel waren es? Haben Sie einen Therapiepass?“</td><td>Nadir und typische Organschäden</td></tr>
<tr><td>„Hatten Sie Fieber oder Schüttelfrost, auch nur kurz?“</td><td>Fieber zu Hause zählt, auch wenn es jetzt weg ist</td></tr>
<tr><td>„Können Sie essen und trinken? Ist der Mund wund?“</td><td>Mukositis, Austrocknung</td></tr>
<tr><td>„Wie oft am Tag haben Sie Durchfall? Auch nachts, mit Blut?“</td><td>Schweregrad, infektiöse Ursache</td></tr>
<tr><td>„Kribbeln die Finger? Können Sie Knöpfe schließen?“</td><td>Neuropathie: Dosis senken, bevor sie bleibt</td></tr>
<tr><td>„Bekommen Sie schlechter Luft, oder sind die Beine dick?“</td><td>Herz (Anthracycline), Lunge (Bleomycin)</td></tr>
<tr><td>„Welche Tabletten nehmen Sie sonst?“</td><td>Allopurinol, Cotrimoxazol, Ibuprofen erhöhen je nach Mittel die Giftigkeit</td></tr>
<tr><td>„Wünschen Sie sich noch Kinder? Wie verhüten Sie?“</td><td>Vor dem ersten Zyklus klären</td></tr></table>
<p class="kt"><b>Merke:</b> Drei Pflichtfragen: Wann war die letzte Gabe? Welches Mittel? Fieber oder Schüttelfrost?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Temperatur, Puls, Blutdruck, Atemfrequenz, SpO₂:</b> zuerst, weil eine Sepsis ohne andere Zeichen beginnen kann.</li>
<li><b>Mund</b> mit Lampe: rote, wunde Stellen? Weiße abwischbare Beläge sprechen für Soor.</li>
<li><b>Port und Zugänge:</b> Rötung, Schwellung, Druckschmerz über der Kammer.</li>
<li><b>Haut:</b> Petechien (kleine Einblutungen) zeigen fehlende Thrombozyten. Handflächen und Fußsohlen ansehen.</li>
<li><b>Lunge, Herz, Beine:</b> Rasseln, dritter Herzton, Ödeme.</li>
<li><b>Bauch:</b> Druckschmerz rechts unten bei Neutropenie kann eine Darmentzündung (neutropenische Enterokolitis) sein.</li>
<li><b>Nerven:</b> Reflexe und Vibrationsgefühl am Knöchel prüfen.</li></ol>
<p><b>Anus nur ansehen.</b> Kein Finger, kein Thermometer, kein Zäpfchen bei Neutropenie: Kleine Risse lassen Darmkeime ins Blut.</p>
<p class="kt"><b>Merke:</b> Ohne Neutrophile gibt es keinen Eiter und oft kein Infiltrat. Ein unauffälliger Befund schließt eine Infektion nicht aus.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Untersuchung</th><th>Wann und warum?</th></tr>
<tr><td><b>Differentialblutbild</b></td><td>Vor jedem Zyklus. Oft gefordert: Neutrophile ≥ 1.500/µl, Thrombozyten ≥ 100.000/µl. Sonst Zyklus verschieben</td></tr>
<tr><td><b>Kreatinin, Elektrolyte</b></td><td>Vor Cisplatin, Methotrexat, Capecitabin: Sie belasten die Niere oder werden über sie ausgeschieden</td></tr>
<tr><td><b>Leberwerte, Bilirubin</b></td><td>Vor Irinotecan, Taxanen, Anthracyclinen, Vincristin: Abbau in der Leber</td></tr>
<tr><td><b>DPD-Test</b></td><td>Vor dem ersten 5-FU oder Capecitabin</td></tr>
<tr><td><b>Echokardiographie, EKG</b></td><td>Vor und während Anthracyclinen oder Trastuzumab</td></tr>
<tr><td><b>Hörtest</b></td><td>Vor und unter Cisplatin</td></tr>
<tr><td><b>Lungenfunktion</b></td><td>Vor und unter Bleomycin</td></tr>
<tr><td><b>Schwangerschaftstest, Hepatitis B</b></td><td>Vor Beginn: Fruchtschäden; Virus kann wieder aktiv werden</td></tr></table>
<p><b>DPD-Test verstehen:</b> Bei teilweisem Mangel beginnt man mit stark verringerter Dosis, bei vollständigem Mangel sind 5-FU und Capecitabin verboten.</p>
<p class="kt"><b>Merke:</b> Kein Zyklus ohne aktuelles Blutbild und Kreatinin. Kein 5-FU oder Capecitabin ohne DPD-Test.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Welches Mittel schädigt welches Organ? Das ist die häufigste Prüfungsfrage.</p>
<table class="mix"><tr><th>Mittel</th><th>Typischer Schaden</th><th>Schutz</th></tr>
<tr><td><b>Doxorubicin, Epirubicin</b></td><td>Herzschwäche, abhängig von der Gesamtdosis</td><td>Höchstdosis, Echo, Dexrazoxan</td></tr>
<tr><td><b>Cisplatin</b></td><td>Niere, Ohr, Nerven, starkes Erbrechen</td><td>Infusionen, Magnesium</td></tr>
<tr><td><b>Carboplatin</b></td><td>Vor allem Knochenmark</td><td>Dosis nach Nierenfunktion</td></tr>
<tr><td><b>Oxaliplatin</b></td><td>Kribbeln durch Kälte</td><td>Nichts Kaltes trinken oder anfassen</td></tr>
<tr><td><b>Cyclophosphamid, Ifosfamid</b></td><td>Blutige Blasenentzündung</td><td>Mesna, viel trinken</td></tr>
<tr><td><b>Vincristin</b></td><td>Nerven, Verstopfung bis Ileus</td><td>Nur i.v., Abführmittel</td></tr>
<tr><td><b>Bleomycin</b></td><td>Lungenfibrose</td><td>Gesamtdosis begrenzen, unnötigen Sauerstoff meiden</td></tr>
<tr><td><b>Methotrexat</b></td><td>Schleimhaut, Knochenmark, Leber, Niere</td><td>Folinsäure, Urin alkalisch halten</td></tr>
<tr><td><b>Irinotecan</b></td><td>Durchfall</td><td>Früh Atropin, spät Loperamid</td></tr></table>
<ul><li><b>Folinsäure hat zwei Gesichter:</b> Bei Methotrexat rettet sie gesunde Zellen. Bei 5-FU verstärkt sie die Wirkung, darum steht sie im FOLFOX-Schema.</li>
<li><b>Durchfall unter Immuntherapie</b> (z. B. Pembrolizumab) ist oft eine Autoimmun-Colitis. Dort hilft Kortison, nicht Abwarten mit Loperamid.</li></ul>
<p class="kt"><b>Merke:</b> Doxo–Herz, Cis–Niere und Ohr, Cyclo–Blase, Vincristin–Nerv, Bleo–Lunge.</p>` },
    { h: '9. Therapie', html: `<p>Das Schema legt die Onkologie fest. Sie müssen die <b>Begleittherapie</b> beherrschen.</p>
<p><b>Übelkeit vorbeugen</b>, beginnend vor der Infusion:</p>
<table><tr><th>Risiko</th><th>Vorbeugung</th></tr>
<tr><td><b>Hoch</b> (Cisplatin, Anthracyclin + Cyclophosphamid)</td><td>Ondansetron 8 mg i.v. + Aprepitant 125 mg + Dexamethason 12 mg, eventuell Olanzapin 5 mg abends. Danach Aprepitant 80 mg und Dexamethason 8 mg für einige Tage</td></tr>
<tr><td><b>Mittel</b> (z. B. Irinotecan)</td><td>Ondansetron + Dexamethason</td></tr>
<tr><td><b>Gering</b> (z. B. Paclitaxel)</td><td>Ein Mittel, z. B. Dexamethason</td></tr></table>
<ul><li><b>Achtung Ondansetron:</b> QT-Verlängerung und Verstopfung. Kalium und EKG prüfen.</li>
<li><b>G-CSF</b> (Filgrastim, Pegfilgrastim) 1–3 Tage nach der Chemotherapie, wenn das Risiko für neutropenisches Fieber ≥ 20 % ist.</li>
<li><b>Irinotecan-Durchfall:</b> In den ersten 24 Stunden Atropin 0,25 mg s.c. Später Loperamid 4 mg, dann 2 mg alle 2 Stunden, höchstens 48 Stunden.</li>
<li><b>Mund:</b> weiche Zahnbürste, häufig spülen, Schmerzmittel.</li>
<li><b>Impfen:</b> Grippe und Pneumokokken ja, Lebendimpfstoffe nein.</li></ul>
<p><b>Wann nicht geben?</b> Bei schwerer Infektion, zu wenig Blutzellen, Schwangerschaft (nur nach Einzelfallentscheidung), sehr schlechtem Allgemeinzustand. Dazu je Mittel: Herzschwäche (Anthracycline), schlechte Niere oder Hörverlust (Cisplatin), DPD-Mangel (5-FU).</p>
<p><b>Gefährliche Kombinationen:</b> Azathioprin oder 6-Mercaptopurin mit Allopurinol; Methotrexat mit Cotrimoxazol oder Ibuprofen.</p>
<p class="kt"><b>Merke:</b> Stark emetogen = drei Mittel vor der Infusion: Setron, NK1-Antagonist, Dexamethason, eventuell Olanzapin.</p>
<p class="kt"><b>Merke:</b> Methotrexat bei Rheuma nimmt man einmal pro Woche. Wochentag auf Rezept und Packung schreiben, tägliche Einnahme kann töten.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Tumorkonferenz:</b> Onkologie, Chirurgie, Strahlentherapie, Radiologie und Pathologie empfehlen gemeinsam das Vorgehen.</li>
<li><b>Aufklärung</b> durch eine Ärztin oder einen Arzt, rechtzeitig vor Beginn: Ziel, Nutzen, Risiken, Alternativen, auch reine Palliativversorgung. Unterschrift und Gespräch dokumentieren.</li>
<li><b>Fruchtbarkeit</b> ansprechen und an ein Zentrum überweisen, bevor der erste Zyklus läuft.</li>
<li><b>Port anlegen:</b> Kammer unter der Haut mit Katheter in eine große Vene. Er schont die Armvenen und senkt das Risiko einer Extravasation.</li>
<li><b>Vor jedem Zyklus:</b> Größe, Gewicht, Körperoberfläche, Blutwerte, Nebenwirkungen seit dem letzten Mal. Erst dann ärztliche Freigabe.</li>
<li><b>Apotheke</b> stellt die Infusion her, nie die Station. Zu zweit prüfen: Name, Mittel, Dosis, Zyklustag, Weg.</li>
<li><b>Entlassung:</b> Therapiepass, Notfallnummer, Blutbildtermin im Nadir. Der Arztbrief nennt Schema, Zyklus, Dosisänderung und Nebenwirkungen.</li></ol>
<p><b>Patientengerecht:</b> „Messen Sie bei Unwohlsein sofort Fieber. Ab 38 Grad rufen Sie uns an, auch nachts. Nehmen Sie vorher kein Paracetamol, sonst übersehen wir das Fieber.“</p>
<p><b>Schutz des Teams:</b> geeignete Handschuhe und Kittel, auch beim Umgang mit Urin und Erbrochenem. Schwangere arbeiten nicht damit.</p>
<p class="kt"><b>Merke:</b> Freigabe erst nach Blutbild, Kreatinin und Gespräch. Der Patient geht nie ohne Fieberregel und Notfallnummer nach Hause.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Febrile Neutropenie</b> (Neutrophile &lt; 500/µl, Fieber ≥ 38,3 °C oder anhaltend ≥ 38,0 °C):</p>
<ol><li><b>Vitalwerte und Sepsiszeichen,</b> Oberarzt informieren.</li>
<li><b>Blutkulturen</b> aus Port und Armvene, Laktat, Blutbild, Kreatinin.</li>
<li><b>Piperacillin/Tazobactam 4,5 g i.v.</b> drei- bis viermal täglich, erste Dosis binnen einer Stunde. Es wirkt gegen Pseudomonas.</li>
<li><b>Instabil mit ESBL-Keimen oder Herd im Bauch:</b> Meropenem 1 g i.v. dreimal täglich.</li>
<li><b>Nach 72–96 Stunden weiter Fieber:</b> CT der Lunge, denn jetzt sind Pilze wahrscheinlicher.</li></ol>
<p><b>Ambulant</b> geht nur bei niedrigem Risiko: MASCC-Score ≥ 21, kurze Neutropenie, nicht allein, Klinik in 30 Minuten erreichbar.</p>
<table><tr><th>Notfall</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>Extravasation</b></td><td>Brennen, Schwellung am Zugang</td><td>Stopp, Kanüle liegen lassen, aspirieren, hochlagern. Anthracyclin: kühlen, Dexrazoxan binnen 6 Stunden. Vinca-Alkaloid: trockene Wärme</td></tr>
<tr><td><b>Tumorlysesyndrom</b></td><td>K⁺, Phosphat, Harnsäure ↑, Ca²⁺ ↓</td><td>EKG, viel Flüssigkeit, Rasburicase, Nephrologie früh rufen</td></tr>
<tr><td><b>Anaphylaxie</b></td><td>Atemnot, Blutdruckabfall, meist in den ersten Minuten</td><td>Stopp, Adrenalin 0,5 mg i.m.</td></tr>
<tr><td><b>Thrombozyten &lt; 10.000/µl</b></td><td>Petechien, Nasenbluten</td><td>Thrombozytenkonzentrat, kein ASS, nichts i.m.</td></tr></table>
<p class="kt"><b>Merke:</b> Febrile Neutropenie: Blutkulturen, dann Piperacillin/Tazobactam innerhalb einer Stunde. Nicht auf Röntgen oder Erreger warten.</p>
<p class="kt"><b>Merke:</b> Extravasation: Infusion stoppen, Kanüle nicht ziehen, zuerst aspirieren. Anthracyclin kühlen, Vinca-Alkaloid wärmen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Prinzip (schnell teilende Zellen) → fünf Gruppen mit je einem Beispiel → allgemeine Nebenwirkungen → Organschaden mit Schutz → febrile Neutropenie.</p>
<ul><li>„Warum ist Cisplatin keine Routine bei schlechter Niere?“ – Es schädigt die Tubuluszellen; Carboplatin ist eine mögliche Alternative.</li>
<li>„Warum kein Allopurinol zu Azathioprin?“ – Allopurinol hemmt den Abbau, das Knochenmark versagt.</li>
<li>„Was ist ein Port?“ – Ein dauerhafter Zugang unter der Haut zu einer großen Vene.</li>
<li>„R-CHOP?“ – Rituximab, Cyclophosphamid, Doxorubicin, Vincristin, Prednison, bei aggressivem B-Zell-Lymphom.</li></ul>
<p><b>Häufige Fehler:</b> Folsäure statt Folinsäure sagen, bei Fieber erst das Röntgenbild abwarten, Antikörper als Zytostatika bezeichnen.</p>
<p class="kt"><b>Merke:</b> Genaue Dosen der Schemata verlangt kaum jemand. Sicher sitzen müssen Organschäden, Schutzmaßnahmen und das Vorgehen bei Fieber.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>5-FU</dt><dd>5-Fluorouracil</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DNA</dt><dd>Desoxyribonukleinsäure, Erbsubstanz</dd><dt>DPD</dt><dd>Dihydropyrimidin-Dehydrogenase</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ESBL</dt><dd>Extended-Spectrum-Betalaktamase, Resistenz gegen viele Antibiotika</dd><dt>FOLFOX</dt><dd>Folinsäure, 5-Fluorouracil, Oxaliplatin</dd><dt>G-CSF</dt><dd>Granulozyten-koloniestimulierender Faktor</dd><dt>i.m.</dt><dd>intramuskulär, in den Muskel</dd><dt>i.v.</dt><dd>intravenös, in die Vene</dd><dt>MASCC</dt><dd>Risikopunktwert bei febriler Neutropenie</dd><dt>NK1</dt><dd>Neurokinin-1-Rezeptor</dd><dt>R-CHOP</dt><dd>Rituximab, Cyclophosphamid, Doxorubicin, Vincristin, Prednison</dd><dt>s.c.</dt><dd>subkutan, unter die Haut</dd></dl>` }
  ],
  summary: [
    { h: 'Grundlagen & Einsatz', points: ['Wirken auf sich schnell teilende Zellen → Tumor, aber auch Knochenmark, Schleimhäute, Haarfollikel, Gonaden', 'Neoadjuvant (präoperativ, Tumorverkleinerung), adjuvant (postoperativ, Rezidivrisiko↓), palliativ, kurativ (z. B. Lymphome, Hodentumoren, Leukämien)', 'Kombinationstherapie (unterschiedliche Mechanismen/Toxizitäten), Dosis nach Körperoberfläche', 'Heute oft kombiniert mit zielgerichteter Therapie (z. B. Tyrosinkinasehemmer) und Immuntherapie'] },
    { h: 'Substanzklassen', points: ['Alkylanzien (vernetzen DNA, phasenunabhängig): Cyclophosphamid/Ifosfamid (Prodrug; hämorrhagische Zystitis → Mesna; später Urothelkarzinom), Chlorambucil, Melphalan (Myelom), Dacarbazin (hoch emetogen), Temozolomid/Carmustin (lipophil, ZNS-gängig → Hirntumoren; Carmustin: später, langer Nadir), Busulfan (Lungenfibrose, venookklusive Lebererkrankung)', 'Platinverbindungen: Cisplatin (stark emetogen, nephro-, oto-, neurotoxisch → Hydrierung), Carboplatin (myelotoxisch), Oxaliplatin (kälteinduzierte Neuropathie)', 'Antimetabolite: Methotrexat (Folsäureantagonist; Folinsäure-Rescue), 5-FU/Capecitabin (DPD-Mangel → schwere Toxizität; Hand-Fuß-Syndrom), Gemcitabin, Cytarabin; Purinanaloga 6-Mercaptopurin/Azathioprin', 'Topoisomerasehemmer: Anthracycline Doxorubicin/Epirubicin/Daunorubicin (kumulative Kardiotoxizität), Irinotecan (Topo I: Früh-Diarrhö als akutes cholinerges Syndrom → Atropin, später verzögerte Diarrhö → Loperamid), Etoposid (Topo II)', 'Mitosehemmer (wirken in der M-Phase): Vinca-Alkaloide (Vincristin: Neuropathie, Obstipation/Ileus; intrathekal tödlich), Taxane Paclitaxel/Docetaxel (Neuropathie, Überempfindlichkeit → Prämedikation, Docetaxel: Flüssigkeitsretention)', 'Weitere: Bleomycin (Lungenfibrose), Hydroxyurea (myeloproliferative Neoplasien)'] },
    { h: 'Allgemeine Toxizität', points: ['Myelosuppression: Nadir meist nach 7–14 Tagen → Neutropenie (Infektionen), Thrombopenie (Blutung), Anämie', 'Übelkeit/Erbrechen (akut und verzögert), Mukositis, Diarrhö, Alopezie; hoch emetogen v. a. Cisplatin, Dacarbazin, Carmustin, hoch dosiertes Cyclophosphamid sowie Anthracyclin + Cyclophosphamid', 'Organtoxizität zum Merken: Herz – Anthracycline (verstärkt mit Trastuzumab); Nerven – Vinca-Alkaloide, Taxane, Cis-/Oxaliplatin; Niere – Cisplatin, Methotrexat; Ohr – Platin; Lunge – Bleomycin, Busulfan; Blase – Cyclophosphamid/Ifosfamid', 'Gonadentoxizität/Infertilität (vorher Fertilitätsprotektion besprechen), Teratogenität, Zweitmalignome (Alkylanzien, Topo-II-Hemmer)', 'Extravasation: Anthracycline/Vinca-Alkaloide gewebsnekrotisch → Infusion stoppen, Kanüle liegen lassen, aspirieren; Anthracyclin: kühlen, Dexrazoxan binnen 6 h; Vinca-Alkaloid: trockene Wärme', 'Tumorlysesyndrom: K⁺↑, Phosphat↑, Harnsäure↑, Ca²⁺↓ → ANV; Prophylaxe Hydrierung, Allopurinol bzw. Rasburicase bei hohem Risiko'] },
    { h: 'Antidota & Schutzmaßnahmen', points: ['Methotrexat → Calciumfolinat (Folinsäure), bei Nierenversagen Glucarpidase', 'Cyclophosphamid/Ifosfamid → Mesna (bindet Acrolein in der Blase)', 'Anthracycline → kumulative Höchstdosis, Echokardiographie; Dexrazoxan', 'Cisplatin → forcierte Hydrierung, Magnesium; Audiometrie', '5-FU/Capecitabin → vor Beginn DPD-Phänotyp/-Genotyp testen'] },
    { h: 'Supportivtherapie', points: ['Antiemese nach Emetogenität: hoch emetogen (z. B. Cisplatin) → 5-HT3-Antagonist + NK1-Antagonist + Dexamethason (+ Olanzapin), verzögert NK1-Antagonist/Dexamethason weiter; moderat → 5-HT3-Antagonist + Dexamethason; gering → eine Substanz; minimal → keine Routineprophylaxe', 'Febrile Neutropenie (Fieber ≥ 38,3 °C einmalig oder ≥ 38,0 °C über 1 h, Neutrophile < 500/µl): Notfall → Blutkulturen, binnen 1 h Breitspektrum-β-Laktam mit Pseudomonas-Wirkung (z. B. Piperacillin/Tazobactam)', 'G-CSF primär bei Regimen mit hohem Risiko für febrile Neutropenie', 'Infektprophylaxe je nach Risiko (z. B. Fluorchinolon, Antimykotikum, Cotrimoxazol gegen Pneumocystis); inaktivierte Impfungen, keine Lebendimpfungen', 'Mukositis: Mundpflege; Diarrhö: Loperamid (Irinotecan-Spätdiarrhö)'] },
    { h: 'Interaktionen & Fallen', points: ['Azathioprin/6-Mercaptopurin + Allopurinol/Febuxostat → Xanthinoxidase gehemmt → schwere Myelotoxizität (Dosis stark reduzieren oder meiden); vorher TPMT bestimmen', 'Methotrexat + Cotrimoxazol, NSAR, PPI (hochdosiert) → Toxizität↑; niedrig dosiertes MTX (Rheuma) nur 1× wöchentlich – Verwechslungsgefahr täglich/wöchentlich', 'Vincristin nur i.v. – intrathekale Fehlgabe tödlich', 'Umgang: Zytostatika sind CMR-Stoffe → Zubereitung in der Apotheke, Schutzhandschuhe, Entsorgung als Sondermüll'] }
  ],
  updates: [
    { text: 'Quelle nennt Chlorambucil bei CML. Heute ist die CML eine Domäne der Tyrosinkinasehemmer (z. B. Imatinib); Chlorambucil spielt praktisch nur noch bei der CLL älterer Patienten eine Rolle.', ref: 'Onkopedia CML/CLL' },
    { text: 'Quelle schreibt Lungenfibrose den Taxanen zu; klassisch lungentoxisch sind Bleomycin (sowie Busulfan, Methotrexat). Docetaxel: v. a. Neutropenie, Neuropathie, Flüssigkeitsretention.', ref: 'Fachinformationen' },
    { text: 'Vor 5-FU/Capecitabin ist eine DPD-Testung verpflichtend empfohlen (in der Quelle nicht erwähnt).', ref: 'Rote-Hand-Brief 2020' },
    { text: 'Die Pharmakologie-Quelle nennt Fludarabin + Cyclophosphamid + Rituximab als Erstlinie der CLL. Heute zielgerichtet (BTK-Hemmer oder Venetoclax-Kombinationen); Details s. CLL.', ref: 'Onkopedia CLL (2024)' },
    { text: 'Quelle beugt dem Tumorlysesyndrom mit Harnalkalisierung vor. Sie wird nicht mehr routinemäßig empfohlen, weil dabei Calciumphosphat in der Niere ausfallen kann. Heute: viel Flüssigkeit, Allopurinol oder Rasburicase. Bei hoch dosiertem Methotrexat bleibt alkalischer Urin wichtig.', ref: 'S3-Leitlinie Supportive Therapie; Fachinformation Methotrexat' },
    { text: 'Quelle zählt Antikörper, Hormontherapie und Checkpoint-Hemmer zur Chemotherapie. Genauer sind das eigene Gruppen der Tumortherapie mit anderen Nebenwirkungen: Checkpoint-Hemmer machen vor allem Autoimmunentzündungen, die man mit Kortison behandelt.', ref: 'S3-Leitlinie Supportive Therapie 2025' },
    { text: 'Hyaluronidase wird bei Extravasation von Vinca-Alkaloiden empfohlen, ist in Deutschland aber wegen eines Lieferengpasses oft nicht verfügbar. Der Verzicht ist dann vertretbar; trockene Wärme bleibt.', ref: 'DGHO-Stellungnahme 2026' },
    { text: 'Das TAC-Schema bei Brustkrebs enthält Docetaxel, nicht Paclitaxel wie in der Quelle.', ref: 'Fachinformation Docetaxel' }
  ],
  fall: {
    titel: 'Fieber und Durchfall neun Tage nach der Chemotherapie',
    grund: 'Herr M., 61 Jahre, kommt um 21 Uhr mit seiner Frau in die Notaufnahme, weil er seit dem Nachmittag Fieber und seit drei Tagen starken Durchfall hat.',
    anamnese: 'Bei der Triage zeigt die Ehefrau den Therapiepass. Dadurch kommt er sofort in ein Einzelzimmer. „Wann war die letzte Chemotherapie, und welche Mittel waren es?“ – Vor neun Tagen der erste Zyklus FOLFIRI (Folinsäure, 5-FU, Irinotecan) wegen eines Kolonkarzinoms mit Lebermetastasen. „Wie hoch war das Fieber?“ – 38,8 Grad, mit Schüttelfrost. „Haben Sie etwas dagegen genommen?“ – Nein. „Wie oft hatten Sie heute Durchfall? War Blut dabei?“ – Achtmal, wässrig, kein Blut. „Konnten Sie trinken?“ – „Kaum, der Mund tut weh.“ „Waren Sie in letzter Zeit im Krankenhaus, oder hatten Sie Antibiotika?“ – Nur zur Portanlage vor vier Wochen. „Husten, Brennen beim Wasserlassen?“ – Nein. „Sind Sie gegen Penicillin allergisch?“ – Nein. Der DPD-Test vor Beginn war unauffällig. Vorbekannt ist ein Bluthochdruck, Ramipril nahm er heute noch.',
    befunde: 'Temperatur 38,7 °C (Ohr), Puls 112/min, RR 98/60 mmHg, Atemfrequenz 20/min, SpO₂ 96 %. Wach, orientiert, erschöpft. Trockene Zunge, stehende Hautfalte, zwei kleine Geschwüre an der Wangenschleimhaut. Portstelle rechts reizlos. Lunge frei. Bauch weich, leichter diffuser Druckschmerz, keine Abwehrspannung, lebhafte Darmgeräusche. Anus nur angesehen: gerötet, kein Abszess. Bewusst keine rektale Untersuchung.',
    diagnostik: 'Labor: Leukozyten 0,9/nl, Neutrophile 210/µl, Hämoglobin 10,8 g/dl, Thrombozyten 92/nl, CRP 164 mg/l, Kreatinin 1,9 mg/dl (vor der Therapie 0,9), Kalium 3,0 mmol/l, Laktat 2,4 mmol/l. Blutkulturen aus Port und Armvene. Stuhl auf Clostridioides difficile und Darmkeime: später negativ. Ultraschall des Bauchs: flüssigkeitsgefüllte Schlingen, Darmwand nicht verdickt, kein Aufstau der Nieren. EKG: Sinustachykardie. MASCC-Score 19.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 61 Jahre, vorstellen, der sich mit Fieber bis 38,8 Grad und seit drei Tagen bestehendem Durchfall vorgestellt hat, neun Tage nach dem ersten Zyklus FOLFIRI bei metastasiertem Kolonkarzinom. Er ist tachykard, der Blutdruck liegt bei 98/60 mmHg, und er ist deutlich ausgetrocknet. Die Neutrophilen liegen bei 210 pro Mikroliter, das Kreatinin ist von 0,9 auf 1,9 gestiegen. Ich gehe von einer febrilen Neutropenie mit hohem Risiko aus, dazu Durchfall durch Irinotecan und ein Nierenversagen durch Flüssigkeitsmangel; eine beginnende Sepsis ist möglich. Blutkulturen sind entnommen, Piperacillin/Tazobactam und Volumen laufen. Ich bitte um Aufnahme mit engmaschiger Überwachung.',
      diagnose: 'Febrile Neutropenie mit hohem Risiko (MASCC 19) nach FOLFIRI; Mukositis und verzögerter Durchfall durch Irinotecan; prärenales akutes Nierenversagen und Hypokaliämie',
      ddx: 'Clostridioides-difficile-Colitis (kurz zuvor Krankenhauskontakt; Stuhltest negativ); neutropenische Enterokolitis (Schmerz rechts unten, verdickte Darmwand im Ultraschall, hier nicht vorhanden); Portinfektion (Stelle reizlos, aber erst die Kulturen entscheiden); schwere 5-FU-Vergiftung bei DPD-Mangel (ähnliches Bild, aber Test unauffällig); Tumorlysesyndrom (Kalium wäre hoch, hier niedrig).',
      vorgehen: 'Schritt 1: Einzelzimmer und Vitalwerte, weil er ohne Neutrophile in Stunden in den Schock geraten kann. Schritt 2: Blutkulturen aus Port und Arm, damit man eine Portinfektion erkennt. Schritt 3: Antibiotikum nach 35 Minuten, noch bevor das Differentialblutbild da ist; der Zeitpunkt nach der Chemotherapie genügt als Verdacht. Schritt 4: Oberarzt sofort anrufen: „Tag 9 nach FOLFIRI, 38,7 Grad, Blutdruck 98 zu 60, Laktat 2,4.“ Schritt 5: Risiko berechnen. Unter 21 Punkten kommt eine ambulante Tablettentherapie nicht infrage. Schritt 6: Stuhlprobe vor Loperamid, denn bei infektiöser Ursache kann es schaden. Dokumentiert werden Tag und Schema der Chemotherapie, Uhrzeit von Kultur und Antibiotikum, Blutdruckverlauf und Urinmenge.',
      therapie: 'Piperacillin/Tazobactam 4,5 g i.v., erste Dosis voll, danach an die Nierenfunktion angepasst. Balancierte Vollelektrolytlösung 1.000 ml rasch, dann nach Blutdruck, Laktat und Urinmenge; Kalium unter Monitor ersetzen. Ramipril pausieren, weil es bei Austrocknung die Niere zusätzlich belastet. Kein Ibuprofen. Nach negativem Stuhltest Loperamid, dazu Mundspülungen und Schmerzmittel. G-CSF wird mit der Onkologie besprochen; bei hohem Risiko ist es eine Einzelfallentscheidung. Vitalwerte anfangs stündlich: Systolischer Druck unter 90, Verwirrtheit oder steigendes Laktat bedeuten Intensivstation. Verlauf: nach zwei Tagen fieberfrei, Kreatinin 1,1 mg/dl, Neutrophile am sechsten Tag 1.800/µl, Blutkulturen steril. Vor dem nächsten Zyklus senkt die Onkologie die Dosis und lässt den Irinotecan-Abbau genetisch prüfen (UGT1A1). Bei der Entlassung hört er: „Es war richtig, dass Sie sofort gekommen sind. Ab 38 Grad kommen Sie bitte immer, auch nachts.“'
    }
  },
  notes: {
    'Neoadjuvant': 'Behandlung vor der Operation, damit der Tumor schrumpft. Man sieht zugleich, ob das Mittel wirkt.',
    'adjuvant': 'Nach vollständiger Entfernung des Tumors, um unsichtbare Tumorzellen zu töten. Ziel ist Heilung, obwohl man nichts mehr sieht.',
    'palliativ': 'Heilung ist nicht mehr möglich; Ziele sind weniger Beschwerden, gute Lebensqualität und oft auch längeres Leben. Kurativ heißt dagegen: mit dem Ziel der Heilung.',
    'Körperoberfläche': 'Aus Größe und Gewicht berechnet, im Mittel etwa 1,8 m². Die Dosis steht in mg/m². Vor jedem Zyklus neu wiegen.',
    'Tyrosinkinasehemmer': 'Tabletten (Endung „-tinib“), die Wachstumssignale in der Tumorzelle blockieren. Gezielter als klassische Chemotherapie, aber mit eigenen Nebenwirkungen wie Ausschlag und Durchfall.',
    'Alkylanzien': 'Verkleben die beiden DNA-Stränge miteinander, die Zelle kann sich nicht mehr teilen. Weil sie die Erbsubstanz schädigen, können sie Jahre später selbst Krebs auslösen.',
    'hämorrhagische Zystitis': 'Blutige Blasenentzündung ohne Bakterien. Das Abbauprodukt Acrolein verätzt die Blase. Mesna fängt es ab, dazu viel trinken.',
    'venookklusive Lebererkrankung': 'Kleine Lebervenen verstopfen: schmerzhafte Lebervergrößerung, Gelbsucht, Wassereinlagerung. Vor allem nach Hochdosistherapie vor Stammzelltransplantation.',
    'Nadir': 'Tiefpunkt der Blutzellen nach der Chemotherapie. In dieser Zeit ist die Infektionsgefahr am höchsten. Dem Patienten das Datum nennen und zum Fiebermessen raten.',
    'stark emetogen': 'Löst bei über 90 % der Patienten Erbrechen aus, wenn man nicht vorbeugt. Darum schon vor der Infusion mehrere Mittel gegen Übelkeit.',
    'Hydrierung': 'Viel Flüssigkeit i.v. vor und nach dem Mittel, damit die Niere es verdünnt ausscheidet. Urinmenge und Gewicht kontrollieren.',
    'Folinsäure-Rescue': '„Rettung“ gesunder Zellen: Nach hoch dosiertem Methotrexat gibt man aktive Folsäure nach festem Zeitplan, bis der Spiegel niedrig genug ist. Einfache Folsäure hilft hier nicht.',
    'Hand-Fuß-Syndrom': 'Schmerzhafte Rötung, Schwellung und Blasen an Handflächen und Fußsohlen. Früh melden lassen, Dosis pausieren, cremen, Druck und Hitze meiden.',
    'kumulative Kardiotoxizität': 'Der Herzschaden wächst mit jeder Gabe und bleibt. Darum notiert man die Gesamtdosis über das ganze Leben und macht regelmäßig ein Herzecho.',
    'Mitosehemmer': 'Stören die Fäden (Mikrotubuli), die bei der Zellteilung die Chromosomen auseinanderziehen. Nerven brauchen diese Fäden auch, darum entsteht Neuropathie.',
    'intrathekal': 'In den Nervenwasserraum, per Lumbalpunktion. Vincristin dort zerstört Rückenmark und Gehirn. Schutz: Vincristin nur als kleine Infusion und nie zeitgleich mit intrathekalen Spritzen bereitstellen.',
    'Myelosuppression': 'Das Knochenmark bildet zu wenig Blutzellen. Folgen: Infektionen (Leukozyten), Blutungen (Thrombozyten), Müdigkeit (Erythrozyten).',
    'Mukositis': 'Entzündete, wunde Schleimhaut in Mund und Darm. Der Patient kann vor Schmerz nicht essen, und Keime dringen leichter ein.',
    'Fertilitätsprotektion': 'Schutz der Fruchtbarkeit vor der Therapie: Spermien, Eizellen oder Eierstockgewebe einfrieren. Das Gespräch muss vor dem ersten Zyklus stattfinden; für gesetzlich Versicherte zahlt oft die Kasse.',
    'Extravasation': 'Das Mittel läuft neben die Vene ins Gewebe. Infusion stoppen, Nadel liegen lassen und absaugen, dann erst ziehen, Arm hochlagern, Arzt rufen. Auf jeder Onkologie gibt es dafür ein Notfallset.',
    'Tumorlysesyndrom': 'Viele Tumorzellen sterben auf einmal und geben Kalium, Phosphat und Harnsäure frei. Gefahr für Niere und Herz, vor allem bei Leukämie und schnell wachsendem Lymphom.',
    'Rasburicase': 'Enzym, das Harnsäure in einen gut löslichen Stoff abbaut. Vorher einen G6PD-Mangel ausschließen, sonst droht Hämolyse.',
    'Glucarpidase': 'Enzym, das Methotrexat im Blut spaltet. Teures Notfallmittel, wenn die Niere es nicht mehr ausscheidet.',
    'Audiometrie': 'Hörtest. Cisplatin schädigt zuerst hohe Töne, oft unbemerkt; darum vor und während der Therapie messen.',
    '5-HT3-Antagonist': 'Die „Setrone“, z. B. Ondansetron. Blockieren Serotonin am Brechreflex, gut gegen akutes Erbrechen. Nebenwirkungen: Verstopfung, QT-Verlängerung.',
    'Febrile Neutropenie': 'Fieber bei fast fehlenden Abwehrzellen. Es gibt oft keinen Eiter und keinen Befund im Röntgenbild. Nicht abwarten: Antibiotikum innerhalb 1 Stunde, sonst droht Sepsis.',
    'Xanthinoxidase': 'Enzym, das Harnsäure bildet und auch Azathioprin abbaut. Hemmt Allopurinol es, steigt der Spiegel, und das Knochenmark versagt.',
    'CMR-Stoffe': 'Krebserzeugende, erbgutverändernde, fortpflanzungsschädliche Stoffe. Nie selbst auf Station auflösen; geeignete Handschuhe tragen, Verschüttetes nur mit Spill-Kit entfernen.',
    'Purinanaloga': 'Falsche DNA-Bausteine. Sie werden eingebaut, und die Zellteilung stockt, vor allem bei Lymphozyten.',
    'akutes cholinerges Syndrom': 'Irinotecan hemmt die Cholinesterase: Schwitzen, Speichelfluss, Bauchkrämpfe, Durchfall schon in den ersten 24 Stunden. Atropin hilft. Der späte Durchfall hat eine andere Ursache.',
    '5-FU': '5-Fluorouracil: falscher DNA-Baustein, häufig bei Darmkrebs. Wird vom Enzym DPD abgebaut; fehlt es, ist schon die normale Dosis lebensgefährlich.',
    'Topo-II-Hemmer': 'Hemmen die Topoisomerase II, die DNA zum Entdrehen durchschneidet und wieder verklebt. Das Verkleben fehlt dann, die DNA bleibt gebrochen. Spätfolge kann eine Leukämie sein.',
    'Topo I': 'Topoisomerase I: Enzym, das einen DNA-Strang schneidet, um ihn zu entdrehen. Irinotecan blockiert es, die DNA bricht.',
    'ANV': 'Akutes Nierenversagen (akute Nierenschädigung): Die Nierenfunktion bricht in Stunden bis Tagen ein, Kreatinin steigt und/oder die Urinmenge sinkt. Gefährlich sind vor allem Hyperkaliämie, Azidose und Überwässerung.',
    'CMR': 'Cancerogen, mutagen, reproduktionstoxisch: krebserzeugend, erbgutverändernd, schädlich für Fruchtbarkeit oder Kind. Für solche Stoffe gelten strenge Schutzregeln; schwangere Mitarbeiterinnen dürfen nicht damit umgehen.',
    'DNA': 'Desoxyribonukleinsäure (deutsch auch DNS): Träger der Erbinformation. Wird sie geschädigt oder nicht mehr kopiert, kann sich die Zelle oder das Bakterium nicht teilen.',
    'DPD': 'Dihydropyrimidin-Dehydrogenase: Enzym, das 5-Fluorouracil abbaut. Fehlt es, sammelt sich das Mittel an und kann tödliche Schäden an Knochenmark und Schleimhaut machen. Darum wird vor der ersten Gabe getestet.',
    'G-CSF': 'Granulozyten-koloniestimulierender Faktor (z. B. Filgrastim, s.c.). Regt das Knochenmark an, schneller neutrophile Granulozyten zu bilden. Typische Nebenwirkung: Knochenschmerzen.',
    'MTX': 'Methotrexat: Folsäure-Gegenspieler gegen Krebs (hohe Dosis) und Rheuma (niedrige Dosis, nur einmal pro Woche). Bei Rheuma aus Versehen täglich genommen, kann es tödlich sein.',
    'NK1': 'Neurokinin-1-Rezeptor im Brechzentrum, an dem Substanz P Erbrechen auslöst. Antagonisten wie Aprepitant helfen besonders gegen das verzögerte Erbrechen nach der Chemotherapie.',
    'NSAR': 'Nichtsteroidale Antirheumatika, z. B. Ibuprofen, Diclofenac. Sie hemmen die Prostaglandinbildung und wirken gegen Schmerz, Fieber und Entzündung. Sie können Magen und Niere schädigen und eine Herzinsuffizienz verschlechtern.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol): stoppen die Säurepumpe im Magen. Sie behandeln Ulkus und Reflux und schützen Risikopatienten unter NSAR oder Plättchenhemmern.',
    'TPMT': 'Thiopurin-Methyltransferase: Enzym, das Azathioprin und 6-Mercaptopurin abbaut. Fehlt es genetisch, wird das Knochenmark schwer geschädigt. Darum vor Beginn testen.',
    'ASS': 'Acetylsalicylsäure: hemmt die Blutplättchen. Bei sehr wenigen Thrombozyten steigt damit die Blutungsgefahr, darum meist pausieren.',
    'CT': 'Computertomographie: Schichtbilder mit Röntgenstrahlen. Bei anhaltendem Fieber zeigt das CT der Lunge Pilzherde, die im Röntgenbild unsichtbar sind.',
    'DMSO': 'Dimethylsulfoxid: Flüssigkeit zum Auftragen auf die Haut, eine Möglichkeit nach Extravasation. Sie darf nicht zusammen mit Dexrazoxan verwendet werden.',
    'EKG': 'Elektrokardiogramm: Aufzeichnung der Herzströme. In der Onkologie wichtig bei Kaliumstörungen und vor QT-verlängernden Mitteln wie Ondansetron.',
    'ESBL': 'Extended-Spectrum-Betalaktamase: Enzym von Darmbakterien, das viele Penicilline und Cephalosporine zerstört. Trägt der Patient solche Keime, wählt man bei schwerer Infektion Meropenem.',
    'FOLFOX': 'Schema bei Darmkrebs: Folinsäure, 5-Fluorouracil (5-FU) und Oxaliplatin. Bei FOLFIRI steht Irinotecan statt Oxaliplatin.',
    'G6PD': 'Glucose-6-phosphat-Dehydrogenase: Enzym, das rote Blutkörperchen schützt. Fehlt es, kann Rasburicase eine schwere Hämolyse auslösen. Häufiger bei Menschen aus dem Mittelmeerraum, Afrika und Asien.',
    'MASCC': 'Punktwert bei febriler Neutropenie (Multinational Association for Supportive Care in Cancer), höchstens 26. Pluspunkte gibt es z. B. für wenig Beschwerden, normalen Blutdruck, Alter unter 60. Ab 21 Punkten ist das Risiko niedrig.',
    'QT': 'Zeit im EKG vom Beginn der Kammererregung bis zum Ende ihrer Rückbildung. Ist sie zu lang, droht eine gefährliche Kammertachykardie (Torsade de pointes).',
    'R-CHOP': 'Schema bei aggressivem B-Zell-Lymphom: Rituximab, Cyclophosphamid, Doxorubicin (Hydroxydaunorubicin), Vincristin (Oncovin), Prednison. Rituximab ist ein Antikörper, Prednison ein Kortison.',
    'SpO₂': 'Sauerstoffsättigung, mit dem Clip am Finger gemessen. Normal etwa 95–99 %.',
    'Therapiepass': 'Heft oder Karte des Patienten mit Schema, Datum der Zyklen, Dosen und Telefonnummer der Klinik. In der Notaufnahme immer zuerst danach fragen.',
    'Tumorkonferenz': 'Regelmäßige Besprechung aller beteiligten Fachgebiete, auch Tumorboard genannt. Die Empfehlung wird schriftlich dokumentiert; entscheiden muss am Ende der Patient.',
    'Soor': 'Pilzbefall der Schleimhaut durch Candida: weiße Beläge, die sich abwischen lassen. Behandlung z. B. mit Nystatin oder Fluconazol.',
    'neutropenische Enterokolitis': 'Schwere Entzündung der Darmwand bei fehlenden Neutrophilen, oft am Blinddarm (Typhlitis). Fieber und Schmerz rechts unten. Ultraschall oder CT zeigt eine dicke Wand; Chirurgie früh dazuholen.',
    'Substanz P': 'Botenstoff im Gehirn, der am NK1-Rezeptor Erbrechen auslöst. Aprepitant blockiert ihn; so beugt man dem späten Erbrechen vor.',
    'Dexrazoxan': 'Schützt Gewebe vor Anthracyclinen, weil es Eisen bindet und die Topoisomerase II abschirmt. Bei Extravasation drei Tage lang i.v. in den anderen Arm. Es kann selbst das Blutbild senken.',
    'Autoimmun-Colitis': 'Die gelöste Bremse des Immunsystems greift den Darm an. Durchfall mit Blut oder Schmerz unter Checkpoint-Hemmern gehört deshalb am selben Tag in die Onkologie.',
    'DPD-Test': 'Bluttest vor 5-FU und Capecitabin. Das Enzym DPD baut diese Mittel ab. Fehlt es, sammeln sie sich an und können das Knochenmark und die Schleimhaut lebensgefährlich schädigen.',
    'Neuropathie': 'Schaden an den Nerven, hier durch Vincristin, Platin oder Taxane. Er beginnt meist an Zehen und Fingern mit Kribbeln und Taubheit. Früh melden lassen, denn später bleibt der Schaden oft bestehen.',
    'Mesna': 'Schutzmittel für die Blase bei Ifosfamid und hoch dosiertem Cyclophosphamid. Es bindet im Urin das giftige Abbauprodukt Acrolein, das sonst eine blutige Blasenentzündung auslöst.',
    'Loperamid': 'Mittel gegen Durchfall, das die Darmbewegung bremst. Bei Fieber, Blut im Stuhl oder Verdacht auf Clostridioides difficile nicht einfach geben, weil Erreger und Gifte sonst länger im Darm bleiben.',
    'Petechien': 'Punktförmige Einblutungen in die Haut, oft zuerst an den Unterschenkeln. Sie lassen sich mit einem Glas nicht wegdrücken. Nach Chemotherapie sprechen sie für zu wenig Thrombozyten: sofort Blutbild.',
    'Pembrolizumab': 'Antikörper der Immuntherapie: Er löst eine Bremse (PD-1) der T-Zellen, damit sie den Tumor angreifen. Dieselben Zellen können gesunde Organe angreifen, etwa Darm, Lunge, Leber und Hormondrüsen.'
  },
  flashcards: [
    { q: 'Antidot bei Methotrexat-Toxizität?', a: 'Calciumfolinat (Folinsäure), ggf. Glucarpidase.' },
    { q: 'Wogegen schützt Mesna?', a: 'Hämorrhagische Zystitis durch Cyclophosphamid/Ifosfamid (Acrolein).' },
    { q: 'Typische Toxizität der Anthracycline?', a: 'Kumulative Kardiotoxizität (Kardiomyopathie).' },
    { q: 'Typische Toxizität von Vincristin?', a: 'Periphere/autonome Neuropathie (Obstipation, paralytischer Ileus).' },
    { q: 'Typische Toxizität von Bleomycin?', a: 'Lungenfibrose.' },
    { q: 'Was vor 5-FU/Capecitabin testen?', a: 'DPD-Mangel (Dihydropyrimidin-Dehydrogenase).' },
    { q: 'Gefährliche Interaktion von Azathioprin?', a: 'Allopurinol → schwere Myelosuppression.' },
    { q: 'Definition febrile Neutropenie?', a: 'Neutrophile < 500/µl und Fieber ≥ 38,3 °C einmalig oder ≥ 38,0 °C über 1 h.' },
    { q: 'Laborkonstellation Tumorlysesyndrom?', a: 'Hyperkaliämie, Hyperphosphatämie, Hyperurikämie, Hypokalzämie.' },
    { q: 'Antiemese bei hoch emetogener Chemotherapie?', a: '5-HT3-Antagonist + NK1-Antagonist + Dexamethason (± Olanzapin).' },
    { q: 'Welche Zytostatika sind hoch emetogen?', a: 'Cisplatin, Dacarbazin, Carmustin, hoch dosiertes Cyclophosphamid, Anthracyclin + Cyclophosphamid.' },
    { q: 'Was hilft bei Früh-Diarrhö mit Schwitzen und Bauchkrämpfen unter Irinotecan?', a: 'Atropin (akutes cholinerges Syndrom).' },
    { q: 'Warum trifft Chemotherapie Knochenmark, Schleimhaut und Haare?', a: 'Diese Zellen teilen sich schnell, genau wie Tumorzellen.' },
    { q: 'Unterschied zwischen neoadjuvant und adjuvant?', a: 'Neoadjuvant: vor der Operation, Tumor verkleinern. Adjuvant: danach, Rückfall verhindern.' },
    { q: 'Welche Zytostatika wirken in der M-Phase?', a: 'Vinca-Alkaloide (hemmen den Aufbau der Spindel) und Taxane (hemmen ihren Abbau).' },
    { q: 'Wann ist der Nadir nach den meisten Chemotherapien?', a: 'Etwa Tag 7–14; bei Carmustin deutlich später.' },
    { q: 'Folinsäure bei Methotrexat und bei 5-FU: Was ist der Unterschied?', a: 'Bei Methotrexat rettet sie gesunde Zellen, bei 5-FU verstärkt sie die Wirkung.' },
    { q: 'Extravasation: erste drei Handgriffe?', a: 'Infusion stoppen, Kanüle liegen lassen, Mittel aspirieren.' },
    { q: 'Kälte oder Wärme bei Extravasation?', a: 'Anthracyclin: kühlen. Vinca-Alkaloid: trockene Wärme.' },
    { q: 'Bis wann muss Dexrazoxan nach Extravasation eines Anthracyclins beginnen?', a: 'Innerhalb von 6 Stunden, in den anderen Arm. Nicht mit DMSO kombinieren.' },
    { q: 'Ab welchem MASCC-Score gilt das Risiko bei febriler Neutropenie als niedrig?', a: 'Ab 21 Punkten.' },
    { q: 'Übliche kumulative Höchstdosis von Doxorubicin?', a: 'Etwa 450–550 mg/m², bei Risikofaktoren (z. B. Bestrahlung des Brustkorbs) weniger.' },
    { q: 'Warum bei Neutropenie nicht rektal messen oder untersuchen?', a: 'Kleine Schleimhautrisse lassen Darmkeime ins Blut.' },
    { q: 'Wofür steht R-CHOP?', a: 'Rituximab, Cyclophosphamid, Doxorubicin (Hydroxydaunorubicin), Vincristin (Oncovin), Prednison.' }
  ],
  pruefung: [
    { q: 'Ein Patient 10 Tage nach Chemotherapie hat 38,6 °C Fieber. Wie gehen Sie vor?', a: 'Ich muss an eine febrile Neutropenie denken, einen onkologischen Notfall. Ich erhebe Vitalparameter und screene auf Sepsis, untersuche gezielt nach Infektfokus einschließlich Port, Mundschleimhaut und Perianalregion, ohne rektale Manipulation. Ich nehme Blutbild mit Differenzialblutbild, CRP, Laktat, Nieren- und Leberwerte sowie mindestens zwei Blutkulturpärchen ab, auch aus dem Port. Innerhalb einer Stunde beginne ich eine Breitspektrum-Antibiose mit Pseudomonas-Wirksamkeit, zum Beispiel Piperacillin/Tazobactam, und passe sie bei Schock oder Resistenzrisiko an. Je nach Risiko behandle ich stationär, isoliere den Patienten und prüfe G-CSF.' },
    { q: 'Was ist ein Tumorlysesyndrom und wie beugen Sie vor?', a: 'Beim Tumorlysesyndrom zerfallen nach Therapiebeginn rasch große Tumormassen, typischerweise bei hochproliferativen Lymphomen und akuten Leukämien. Dabei werden Kalium, Phosphat und Nukleinsäuren frei, sodass Hyperkaliämie, Hyperphosphatämie, Hyperurikämie und sekundär Hypokalzämie entstehen. Es drohen akutes Nierenversagen durch Harnsäure- und Calciumphosphat-Ablagerungen sowie Herzrhythmusstörungen. Zur Prophylaxe sorge ich für reichliche Hydrierung, gebe Allopurinol bzw. bei hohem Risiko Rasburicase und kontrolliere Elektrolyte, Harnsäure und Nierenwerte engmaschig. Eine Harnalkalisierung wird heute nicht mehr routinemäßig empfohlen.' },
    { q: 'Nennen Sie typische organspezifische Toxizitäten von Zytostatika.', a: 'Anthracycline wie Doxorubicin sind kumulativ kardiotoxisch, deshalb kontrolliere ich die Pumpfunktion echokardiographisch. Cisplatin ist nephro-, oto- und neurotoxisch und stark emetogen. Cyclophosphamid und Ifosfamid verursachen eine hämorrhagische Zystitis, der Mesna vorbeugt. Vincristin verursacht Neuropathie und Obstipation, Bleomycin eine Lungenfibrose und Methotrexat Mukositis, Myelo- und Hepatotoxizität. Fast allen gemeinsam sind Myelosuppression, Übelkeit, Alopezie und Gonadentoxizität.' },
    { q: 'Während einer Epirubicin-Infusion über eine Armvene klagt die Patientin über Brennen, der Unterarm schwillt an. Was tun Sie?', a: 'Ich gehe von einer Extravasation aus, also einem Austritt des Mittels ins Gewebe. Ich stoppe sofort die Infusion, lasse die Kanüle aber liegen und aspiriere darüber so viel wie möglich; erst dann ziehe ich sie. Epirubicin ist ein Anthracyclin und kann das Gewebe zerstören, deshalb kühle ich trocken, lagere den Arm hoch und hole das Paravasat-Set. Ich informiere sofort den Oberarzt, denn Dexrazoxan muss innerhalb von sechs Stunden über den anderen Arm beginnen; vorher beende ich die Kühlung. Die Chirurgie sieht die Stelle früh mit an. Ich markiere und fotografiere den Bereich, dokumentiere Mittel, Menge und Uhrzeit und kontrolliere ihn täglich.' },
    { q: 'Ein Patient mit metastasiertem Pankreaskarzinom verlangt eine weitere Chemotherapie, obwohl der Tumor darunter wächst. Wie gehen Sie vor?', a: 'Ich frage zuerst, was er verstanden hat und was er sich von der Behandlung erhofft; oft steht Angst dahinter, aufgegeben zu werden. Dann erkläre ich ehrlich, dass eine weitere Chemotherapie voraussichtlich schadet und nicht nützt. Selbstbestimmung heißt, dass er jede Behandlung ablehnen darf; sie verpflichtet mich nicht zu einer medizinisch nicht angezeigten Therapie. Ich biete an, was wirkt: Schmerztherapie, Ernährung, psychoonkologische Hilfe und früh das Palliativteam. Eine Zweitmeinung unterstütze ich, und bei bleibendem Konflikt schlage ich eine Ethikberatung vor. Das Gespräch dokumentiere ich, den Oberarzt beziehe ich ein.' },
    { q: 'Worüber klären Sie eine 32-jährige Patientin vor einer Chemotherapie auf?', a: 'Ich erkläre zuerst das Ziel, zum Beispiel: „Die Behandlung soll unsichtbare Tumorzellen zerstören, damit der Krebs nicht zurückkommt.“ Dann nenne ich häufige Nebenwirkungen wie Übelkeit, Haarausfall, Müdigkeit und Infektionen sowie seltene schwere, etwa Herz- oder Nervenschäden, je nach Mittel. Besonders wichtig ist die Fruchtbarkeit: Vor dem ersten Zyklus biete ich eine Beratung zum Einfrieren von Eizellen an, und sie muss während der Therapie und Monate danach sicher verhüten. Ich gebe die Fieberregel mit: ab 38 Grad sofort melden, auch nachts. Außerdem spreche ich über Alternativen, lasse Zeit für Fragen und dokumentiere alles mit ihrer Einwilligung.' }
  ],
  mcqs: [
    { q: 'Welche Zuordnung von Zytostatikum und Schutzmaßnahme ist falsch?', options: ['Methotrexat – Folinsäure', 'Ifosfamid – Mesna', 'Doxorubicin – Dexrazoxan', 'Cisplatin – Allopurinol als Nephroprotektion'], answer: 3, explain: 'D falsch: Cisplatin-Nephrotoxizität wird durch forcierte Hydrierung (und Magnesium) verhindert, Allopurinol dient der Prophylaxe der Hyperurikämie. A, B und C sind korrekte Zuordnungen.' },
    { q: 'Eine 55-Jährige hat zehn Tage nach Chemotherapie 38,6 °C, fühlt sich wohl, Lunge und Urin sind unauffällig, Neutrophile 300/µl. Was ist richtig?', options: ['Paracetamol geben und morgen wieder einbestellen', 'Blutkulturen und innerhalb einer Stunde Piperacillin/Tazobactam', 'Erst ein CT, Antibiotikum nur bei Infiltrat', 'Nur G-CSF geben', 'Rektal nachmessen, um das Fieber zu bestätigen'], answer: 1, explain: 'B richtig: Ohne Neutrophile kann in Stunden eine Sepsis entstehen. A falsch: Paracetamol verdeckt das Warnzeichen, die Infektion läuft weiter. C falsch: Ein Infiltrat fehlt oft, weil die Abwehrzellen fehlen; das CT kommt später. D falsch: G-CSF tötet keine Bakterien und wirkt erst nach Tagen. E falsch: Rektales Messen verletzt die Schleimhaut, besser im Ohr. Merkhilfe: Fieber plus Nadir = eine Stunde.' },
    { q: 'Ein Rheumapatient kommt mit wundem Mund, Leukozyten 1,2/nl und Thrombozyten 40/nl. Er nimmt Methotrexat seit zehn Tagen „jeden Morgen“. Was ist der wichtigste erste Schritt?', options: ['Methotrexat stoppen und sofort Folinsäure i.v. geben', 'Folsäure-Tabletten einmal pro Woche geben', 'Cotrimoxazol zur Vorbeugung geben und Methotrexat fortsetzen', 'Mesna geben'], answer: 0, explain: 'A richtig: Methotrexat blockiert das Enzym, das Folsäure aktiviert. Folinsäure ist schon aktiv und umgeht den Block; dazu Flüssigkeit, Nierenwerte und Spiegel. B falsch: Einfache Folsäure muss erst durch das blockierte Enzym. C falsch: Cotrimoxazol hemmt denselben Stoffwechsel und verschlimmert den Schaden. D falsch: Mesna schützt die Blase vor Cyclophosphamid. Merkhilfe: Foli-n-säure für den N-otfall, Methotrexat nur einmal pro Woche.' },
    { q: 'Eine 48-Jährige bekam vor Jahren Epirubicin wegen Brustkrebs. Jetzt hat sie Atemnot bei Belastung, Beinödeme und eine Auswurffraktion von 32 %. Wahrscheinlichste Ursache?', options: ['Lungenfibrose durch Epirubicin', 'Nebenwirkung von Ondansetron', 'Herzschwäche als Spätfolge des Anthracyclins', 'Normale Müdigkeit nach Krebs'], answer: 2, explain: 'C richtig: Anthracycline schädigen Herzmuskelzellen dauerhaft, die Schwäche kann erst Jahre später auffallen. Sie wird wie jede Herzinsuffizienz behandelt. A falsch: Lungenfibrose passt zu Bleomycin und erklärt die niedrige Auswurffraktion nicht. B falsch: Ondansetron verlängert die QT-Zeit, macht aber keine Pumpschwäche. D falsch: Ödeme und Echo beweisen eine Herzkrankheit. Merkhilfe: „Rubicin“ ist rot wie das Herz.' },
    { q: 'Vier Tage nach Irinotecan hat ein Patient sechsmal täglich wässrigen Durchfall. Kein Fieber, Neutrophile normal, Stuhltest negativ, Kreislauf stabil. Was geben Sie?', options: ['Atropin s.c.', 'Prednisolon hoch dosiert', 'Nichts, Durchfall ist harmlos', 'Loperamid und Flüssigkeit mit Elektrolyten'], answer: 3, explain: 'D richtig: Der späte Durchfall kommt von der geschädigten Darmschleimhaut; Loperamid bremst den Darm, Trinklösung schützt die Niere. A falsch: Atropin hilft nur beim frühen cholinergen Durchfall in den ersten 24 Stunden. B falsch: Kortison braucht man bei der Colitis durch Immuntherapie. C falsch: Austrocknung und Nierenversagen drohen. Merkhilfe: A-tropin am A-nfang, L-operamid l-ater.' },
    { q: 'Ein Patient mit hoch malignem Lymphom und großer Tumormasse soll morgen Chemotherapie bekommen. Harnsäure 11 mg/dl, G6PD normal. Welche Vorbeugung ist am besten?', options: ['Trinkmenge begrenzen', 'Reichlich Infusionen und Rasburicase', 'Allopurinol und Azathioprin', 'Kaliuminfusion', 'Calcium vorbeugend i.v.'], answer: 1, explain: 'B richtig: Bei hohem Risiko für ein Tumorlysesyndrom baut Rasburicase vorhandene Harnsäure ab, Flüssigkeit spült sie aus. A falsch: Wenig Flüssigkeit lässt Harnsäure in der Niere auskristallisieren. C falsch: Allopurinol stoppt nur die Neubildung, und mit Azathioprin wird es für das Knochenmark gefährlich. D falsch: Kalium steigt beim Zellzerfall ohnehin. E falsch: Calcium fällt mit dem hohen Phosphat aus; man gibt es nur bei Beschwerden. Merkhilfe: viel Tumor, viel Wasser.' }
  ]
});
