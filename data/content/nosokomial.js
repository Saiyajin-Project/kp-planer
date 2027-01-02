STUDY_CONTENT.add({
  units: ['nosokomial'],
  title: 'Nosokomiale Infektionen und Hygiene',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'KRINKO-Empfehlung Prävention und Kontrolle von MRSA in medizinischen und pflegerischen Einrichtungen (RKI 2014)',
    'KRINKO-Empfehlung Hygienemaßnahmen bei Infektionen oder Besiedlung mit multiresistenten gramnegativen Stäbchen (RKI 2012, Ergänzung zur Resistenzbestimmung 2026)',
    'KRINKO-Empfehlung Hygienemaßnahmen zur Prävention der Infektion durch Enterokokken mit speziellen Antibiotikaresistenzen (RKI 2018)',
    'KRINKO-Empfehlung Prävention und Kontrolle Katheter-assoziierter Harnwegsinfektionen (RKI 2015)',
    'KRINKO-Empfehlung Prävention postoperativer Wundinfektionen (RKI 2018)',
    'Infektionsschutzgesetz §§ 6, 7, 23 (IfSG, Stand Dezember 2026)',
    'S3-Leitlinie Epidemiologie, Diagnostik und Therapie erwachsener Patienten mit nosokomialer Pneumonie (AWMF 020-013, 2024)',
    'S3-Leitlinie Sepsis – Prävention, Diagnose, Therapie und Nachsorge (DSG, AWMF 079-001, Update 2025)',
    'Nationale Punkt-Prävalenzerhebung zu nosokomialen Infektionen und Antibiotika-Anwendung (NRZ/RKI 2022)',
    'KRINKO-Empfehlung Händehygiene in Einrichtungen des Gesundheitswesens (RKI 2016, angepasst 2026)',
    'LAGA-Mitteilung 18 – Vollzugshilfe zur Entsorgung von Abfällen aus Einrichtungen des Gesundheitsdienstes (2021)'
  ],
  sources: ['Amboss-Zusammenfassung S. 510–513', '444 S. 550–551', 'Lehrbuch KP Medizin S. 106, 316–317', 'Last Minute Pharmakologie S. 185, 188, 190'],
  lecture: [
    { h: '1. Einführung', html: `<p>Herr M. kam wegen seines Darms ins Krankenhaus. Am achten Tag bekommt er Schüttelfrost. Den Keim hat er nicht mitgebracht, sondern <b>hier</b> bekommen: eine <b>nosokomiale Infektion</b> (Krankenhausinfektion).</p>
<ul><li><b>Definition:</b> Die Infektion steht in zeitlichem Zusammenhang mit einer medizinischen Maßnahme. Bei Aufnahme war sie weder vorhanden noch in der Inkubationszeit.</li>
<li><b>Faustregel:</b> Beginn ab 48 Stunden nach Aufnahme, also ab dem dritten Tag.</li>
<li><b>Häufigkeit:</b> In der deutschen Erhebung 2022 war etwa jeder zwanzigste Krankenhauspatient betroffen (4,9 %).</li></ul>
<table><tr><th>Rang (2022)</th><th>Infektion</th><th>Anteil</th></tr>
<tr><td>1</td><td>Postoperative Wundinfektion</td><td>ca. 24 %</td></tr>
<tr><td>2</td><td>Untere Atemwege, vor allem Pneumonie</td><td>ca. 22 %</td></tr>
<tr><td>3</td><td>Harnwegsinfektion (HWI)</td><td>ca. 19 %</td></tr></table>
<p class="kt"><b>Merke:</b> Nosokomial heißt: bei Aufnahme nicht vorhanden und nicht in Inkubation, meist ab 48 Stunden. Am häufigsten sind Wunde, Lunge und Harnwege.</p>` },
    { h: '2. Grundlagen', html: `<p>Drei Dinge müssen zusammenkommen: <b>Keim</b>, <b>Weg</b> und <b>Eintrittspforte</b>. Hygiene unterbricht den Weg, das Entfernen von Kathetern schließt die Pforte.</p>
<table><tr><th>Begriff</th><th>Bedeutung</th><th>Folge</th></tr>
<tr><td><b>Kolonisation</b> (Besiedlung)</td><td>Keim ist da, macht aber nicht krank</td><td>Hygiene, <b>kein</b> systemisches Antibiotikum</td></tr>
<tr><td><b>Infektion</b></td><td>Keim dringt ein, der Körper reagiert mit Entzündung</td><td>Behandeln</td></tr>
<tr><td><b>Desinfektion</b></td><td>Keimzahl so weit senken, dass nichts mehr ansteckt</td><td>Hände, Haut, Flächen; Sporen bleiben teils übrig</td></tr>
<tr><td><b>Sterilisation</b></td><td>Alle Keime und Sporen abtöten</td><td>Operationsbesteck, z. B. im Autoklav</td></tr></table>
<p>Die wichtigsten <b>multiresistenten Erreger (MRE)</b>:</p>
<table><tr><th>Keim</th><th>Warum resistent?</th><th>Wo sitzt er?</th></tr>
<tr><td><b>MRSA</b> (Methicillin-resistenter Staphylococcus aureus)</td><td>Verändertes Bindeeiweiß PBP2a: fast alle Betalaktame haften nicht</td><td>Nase, Rachen, Haut, Wunden</td></tr>
<tr><td><b>MRGN</b> (multiresistente gramnegative Stäbchen)</td><td>Enzyme zerstören Antibiotika, z. B. Carbapenemasen</td><td>Darm</td></tr>
<tr><td><b>VRE</b> (Vancomycin-resistente Enterokokken)</td><td>Veränderte Zellwand: Vancomycin haftet nicht</td><td>Darm</td></tr></table>
<p><b>3MRGN oder 4MRGN?</b> Man zählt, gegen wie viele von vier Gruppen der Keim resistent ist: Piperacillin, Cephalosporine der 3./4. Generation, Fluorchinolone, Carbapeneme.</p>
<p class="kt"><b>Merke:</b> Besiedlung ist keine Infektion. Wer nur Träger ist, braucht Hygiene, aber kein systemisches Antibiotikum.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li>Schon nach wenigen Tagen im Krankenhaus ändert sich die Flora: Resistente Keime ersetzen die eigenen.</li>
<li>Antibiotika beschleunigen das, weil nur die resistenten Keime überleben (Selektion).</li>
<li>Hände des Personals tragen Keime von Patient zu Patient.</li>
<li>Ein Fremdkörper oder Schnitt umgeht die Hautbarriere.</li>
<li>Auf Kunststoff bilden Bakterien einen <b>Biofilm</b>. Darin erreichen sie Abwehr und Antibiotika kaum.</li></ol>
<table><tr><th>Pforte</th><th>Infektion</th><th>Typische Keime</th></tr>
<tr><td>Operationswunde</td><td>Wundinfektion</td><td>S. aureus; nach Bauchoperation Darmkeime</td></tr>
<tr><td>Blasenkatheter</td><td>HWI</td><td>E. coli, Enterokokken, Pseudomonas</td></tr>
<tr><td>Tubus, Aspiration</td><td>Pneumonie</td><td>S. aureus, Enterobakterien, Pseudomonas</td></tr>
<tr><td>Venenkatheter</td><td>Blutstrominfektion</td><td>Koagulasenegative Staphylokokken, S. aureus, Candida</td></tr></table>
<p><b>Besonders gefährdet:</b> Alter, Diabetes, Immunsuppression, Intensivstation, lange Liegezeit, Dialyse.</p>
<p class="kt"><b>Merke:</b> Der Biofilm erklärt, warum ein infizierter Katheter meist heraus muss: Antibiotika allein erreichen die Keime darin schlecht.</p>` },
    { h: '4. Klinik', html: `<p>Neues Fieber im Krankenhaus? Gehen Sie vom Kopf bis zum Fuß alle <b>Eintrittspforten</b> durch:</p>
<table><tr><th>Herd</th><th>Zeichen</th></tr>
<tr><td><b>Lunge</b></td><td>Husten, eitriges Sekret, mehr Sauerstoffbedarf</td></tr>
<tr><td><b>Harnwege</b></td><td>Flankenschmerz, Schmerz über der Blase. Brennen fehlt oft bei liegendem Katheter</td></tr>
<tr><td><b>Wunde</b></td><td>Rötung, Schwellung, Eiter, Nahtlücke, oft Tag 5–10</td></tr>
<tr><td><b>Gefäßkatheter</b></td><td>Rötung oder Eiter am Einstich; oft nur Fieber, Schüttelfrost nach dem Anspülen</td></tr>
<tr><td><b>Darm</b></td><td>Durchfall unter Antibiotika: C. difficile (eigenes Thema)</td></tr></table>
<p>Ältere Patienten haben manchmal kein Fieber. Neue <b>Verwirrtheit</b>, schnelle Atmung oder niedriger Blutdruck können das erste Zeichen sein.</p>
<p class="kt"><b>Merke:</b> Fieber im Krankenhaus: Lunge, Harn, Wunde, Katheter, Darm prüfen. Eine reizlose Einstichstelle schließt eine Katheterinfektion nicht aus.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann haben Sie Fieber? Hatten Sie Schüttelfrost? Kam er nach einer Infusion?“</td><td>Hinweis auf Bakterien im Blut, Katheter als Quelle</td></tr>
<tr><td>„Husten Sie? Tut die Wunde mehr weh als gestern? Haben Sie Durchfall?“</td><td>Herdsuche</td></tr>
<tr><td>„Waren Sie in den letzten zwölf Monaten im Krankenhaus, auch im Ausland?“</td><td>Risiko für MRSA und MRGN</td></tr>
<tr><td>„Hat man Ihnen schon einmal gesagt, dass Sie einen Krankenhauskeim haben?“</td><td>Isolieren und testen</td></tr>
<tr><td>„Welche Antibiotika haben Sie zuletzt bekommen?“</td><td>Selektion resistenter Keime</td></tr>
<tr><td>„Arbeiten Sie mit Schweinen, Rindern oder Geflügel?“</td><td>MRSA aus der Tierhaltung</td></tr>
<tr><td>„Bekommen Sie Dialyse? Haben Sie offene Wunden?“</td><td>MRSA-Risiko, Eintrittspforte</td></tr>
<tr><td>„Haben Sie Allergien, vor allem gegen Penicillin?“</td><td>Wahl des Antibiotikums</td></tr></table>
<p>In der <b>Kurve</b> nachsehen: Aufnahmetag, Operationstag, Antibiotika, Liegetage jedes Katheters, alte Befunde der Mikrobiologie.</p>
<p class="kt"><b>Merke:</b> Bei jeder Aufnahme nach früherem Krankenhausaufenthalt, Ausland, bekanntem Keim und Antibiotika fragen.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Hände desinfizieren,</b> bei Isolierung Schutzkleidung anziehen.</li>
<li><b>Vitalwerte:</b> Atemfrequenz, Blutdruck, Puls, Temperatur, Sauerstoffsättigung, Bewusstsein. Auffällig: an Sepsis denken.</li>
<li><b>Lunge abhören:</b> einseitige Rasselgeräusche sprechen für eine Pneumonie.</li>
<li><b>Verband öffnen:</b> Wunde ansehen, Umgebung abtasten. Eiter auf Druck heißt: Eiter liegt darunter.</li>
<li><b>Alle Einstichstellen ansehen,</b> auch alte Venenkanülen. Ein harter, schmerzhafter Venenstrang ist eine Thrombophlebitis.</li>
<li><b>Bauch und Nierenlager</b> untersuchen, Urinbeutel ansehen.</li>
<li><b>Herz abhören:</b> Ein neues Geräusch kann eine Endokarditis sein.</li>
<li><b>Rücken und Fersen:</b> Druckgeschwür?</li></ol>
<p><b>Fünf Momente der Händedesinfektion</b> (Weltgesundheitsorganisation, WHO):</p>
<table><tr><th>Vorher</th><th>Nachher</th></tr>
<tr><td>1. Vor Patientenkontakt</td><td>3. Nach Kontakt mit infektiösem Material</td></tr>
<tr><td>2. Vor aseptischer Tätigkeit</td><td>4. Nach Patientenkontakt</td></tr>
<tr><td></td><td>5. Nach Kontakt mit der Patientenumgebung</td></tr></table>
<p><b>So geht es:</b> mindestens 3 ml auf <b>trockene</b> Hände, 30 Sekunden feucht halten, Daumen, Fingerkuppen und Zwischenräume nicht vergessen. Kein Schmuck, keine künstlichen Nägel.</p>
<p class="kt"><b>Merke:</b> Zweimal vorher, dreimal nachher desinfizieren. Handschuhe ersetzen das nicht, weil sie undicht sein können und beim Ausziehen Keime auf die Hände kommen.</p>` },
    { h: '7. Diagnostik', html: `<p>Regel: <b>erst Proben, dann Antibiotikum</b>, weil nach der ersten Dosis Kulturen oft negativ bleiben. Bei septischem Schock darf das die Gabe aber nicht verzögern.</p>
<table><tr><th>Verdacht</th><th>Untersuchung</th><th>So deuten Sie es</th></tr>
<tr><td>Jeder</td><td>Blutbild, CRP, Kreatinin, Laktat bei Sepsisverdacht; mindestens 2 Blutkulturpaare</td><td>S. aureus im Blut ist <b>nie</b> als Verunreinigung abzutun</td></tr>
<tr><td>Pneumonie</td><td>Röntgen-Thorax, Atemwegssekret</td><td>Neues Infiltrat <b>plus</b> 2 von 3: Fieber &gt; 38,3 °C, Leukozyten &gt; 10 000 oder &lt; 4 000/µl, eitriges Sekret</td></tr>
<tr><td>HWI</td><td>Urinkultur aus <b>neu gelegtem</b> Katheter</td><td>Im alten Katheter wächst nur der Biofilm. Ohne Beschwerden nicht testen</td></tr>
<tr><td>Wundinfektion</td><td>Abstrich nach Reinigung aus der Tiefe; Sonographie, CT bei tiefem Verdacht</td><td>Oberflächliche Keime sind oft nur Besiedlung</td></tr>
<tr><td>Katheterinfektion</td><td>Blutkulturen gleichzeitig aus Katheter <b>und</b> Armvene</td><td>Katheterprobe mindestens 2 Stunden früher positiv: Katheter ist die Quelle</td></tr></table>
<p><b>Screening bei Aufnahme</b> sucht Träger, nicht Kranke:</p>
<ul><li><b>MRSA:</b> Abstrich beider Nasenvorhöfe, dazu Rachen und Wunden.</li>
<li><b>Wer?</b> Bekannter MRSA, Dialyse, mehr als 3 Tage Krankenhaus in den letzten 12 Monaten, Kontakt zu Nutztieren oder Trägern, chronische Wunden, Pflegebedürftige mit Katheter oder Antibiotika in den letzten 6 Monaten.</li>
<li><b>MRGN:</b> Rektalabstrich, dazu Wunden und Urin. Vor allem nach Krankenhaus in Ländern mit vielen resistenten Keimen.</li></ul>
<p class="kt"><b>Merke:</b> Bei Fieber zwei Blutkulturpaare vor dem Antibiotikum. Bei Verdacht auf Katheterinfektion eine Probe aus dem Katheter, eine aus der Armvene.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Nicht jedes Fieber im Krankenhaus ist eine Infektion:</p>
<table class="mix"><tr><th>Ursache</th><th>Unterscheidendes Merkmal</th><th>Nächster Schritt</th></tr>
<tr><td><b>Nosokomiale Infektion</b></td><td>Ab 48 h, Herd oder Fremdkörper, CRP steigt erneut</td><td>Kulturen, Herd suchen</td></tr>
<tr><td><b>Postaggressionsfieber</b></td><td>Tag 1–2 nach Operation, unter 38,5 °C, Patient wirkt gesund</td><td>Untersuchen, beobachten</td></tr>
<tr><td><b>Mitgebrachte Infektion</b></td><td>Beginn in den ersten 48 h</td><td>Andere Keime, schmaleres Antibiotikum</td></tr>
<tr><td><b>Thrombose, Lungenembolie</b></td><td>Beinschwellung, plötzliche Atemnot, kein Eiter</td><td>Sonographie, CT-Angiographie</td></tr>
<tr><td><b>Arzneimittelfieber</b></td><td>Neues Medikament, oft Ausschlag, erstaunlich guter Zustand</td><td>Absetzen</td></tr>
<tr><td><b>Transfusionsreaktion</b></td><td>Während oder kurz nach der Konserve</td><td>Transfusion sofort stoppen</td></tr>
<tr><td><b>Kolonisation</b></td><td>Keim im Abstrich, keine Entzündungszeichen</td><td>Hygiene statt Antibiotikum</td></tr></table>
<p class="kt"><b>Merke:</b> Fieber am ersten Tag nach der Operation ist meist Gewebereaktion. Fieber ab Tag 3–5 ist eine Infektion, bis das Gegenteil gezeigt ist.</p>` },
    { h: '9. Therapie', html: `<p><b>Reihenfolge:</b> Kreislauf sichern → Proben → <b>Herd sanieren</b> (Katheter ziehen, Eiter ablassen) → breites Antibiotikum → nach 48–72 Stunden anhand der Befunde verschmälern oder beenden.</p>
<table><tr><th>Infektion</th><th>Therapie</th><th>Warum?</th></tr>
<tr><td><b>Wundinfektion</b></td><td>Fäden öffnen, spülen, totes Gewebe entfernen. Antibiotikum nur bei Ausbreitung, Fieber, Abwehrschwäche</td><td>Eiter muss abfließen</td></tr>
<tr><td><b>Pneumonie</b> ohne MRE-Risiko</td><td>Ampicillin/Sulbactam 3–4 × 3 g i. v. <b>oder</b> Ceftriaxon 1 × 2 g i. v.</td><td>Reicht für die üblichen Keime</td></tr>
<tr><td><b>Pneumonie</b> mit MRE-Risiko</td><td>Piperacillin/Tazobactam 4 × 4,5 g, Cefepim 2–3 × 2 g <b>oder</b> Meropenem 3 × 1–2 g i. v.</td><td>Pseudomonas miterfassen. Dauer meist 7–8 Tage</td></tr>
<tr><td><b>Katheter-HWI</b></td><td>Katheter ziehen oder wechseln, dann Kultur, dann Antibiotikum</td><td>Biofilm entfernen</td></tr>
<tr><td><b>Blutstrominfektion</b></td><td>Katheter entfernen. Bei S. aureus mindestens 14 Tage i. v. und Herzecho</td><td>S. aureus befällt gern Herzklappen</td></tr></table>
<p><b>MRE-Risiko bei Pneumonie:</b> Antibiotika in den letzten 30 Tagen, mindestens 5 Tage Krankenhaus, bekannte Besiedlung, septischer Schock, Dialyse, Behandlung im Hochrisikoland. Bei Schock plus weiterem Risiko kombiniert man zwei Mittel.</p>
<table><tr><th>Keim</th><th>Mittel</th><th>Achtung</th></tr>
<tr><td><b>MRSA</b></td><td><b>Vancomycin</b> 15–20 mg/kg i. v. alle 12 h, dann nach Blutspiegel</td><td>Niere, Gehör. Zu schnelle Infusion: Hautrötung, Blutdruckabfall. Kreatinin kontrollieren</td></tr>
<tr><td><b>MRSA, VRE</b></td><td><b>Linezolid</b> 600 mg 2 × täglich i. v./oral</td><td>Thrombozyten sinken: wöchentlich Blutbild. Nicht mit MAO-Hemmern; Vorsicht mit SSRI (Serotoninsyndrom)</td></tr>
<tr><td><b>MRSA, VRE</b> (Blut, Haut)</td><td><b>Daptomycin</b></td><td><b>Nicht bei Pneumonie.</b> CK wöchentlich</td></tr>
<tr><td><b>3MRGN</b></td><td><b>Meropenem</b> 3 × 1 g i. v.</td><td>Krampfanfälle; senkt Valproat-Spiegel</td></tr>
<tr><td><b>4MRGN</b></td><td>Reservemittel nach Testung, z. B. Ceftazidim/Avibactam</td><td>Immer mit Infektiologie</td></tr></table>
<p><b>MRSA-Besiedlung:</b> Mupirocin-Nasensalbe 3 × täglich für 5 Tage, antiseptisch gurgeln, Ganzkörperwaschung. Wäsche, Kamm und Zahnbürste mitbehandeln, sonst steckt sich der Patient wieder an.</p>
<p class="kt"><b>Merke:</b> Herd sanieren kommt vor dem perfekten Antibiotikum. MRSA: Vancomycin oder Linezolid, nie Daptomycin in der Lunge.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Das Labor ruft an: „MRSA im Nasenabstrich.“ Der Patient liegt im Dreibettzimmer. Was tun Sie?</p>
<ol><li><b>Isolieren:</b> Einzelzimmer mit Bad, Schild an die Tür, Pflege informieren.</li>
<li><b>Hygienefachkraft anrufen.</b> Sie kennt den Hygieneplan des Hauses und hilft bei Kontaktpersonen.</li>
<li><b>Mitpatienten abstreichen.</b></li>
<li><b>Aufklären:</b> „Auf Ihrer Haut lebt ein Bakterium, gegen das viele Antibiotika nicht wirken. Sie sind davon nicht krank. Wir schützen damit die anderen Patienten.“</li>
<li><b>Sanierung anordnen,</b> Befund in Akte und Kurve markieren.</li>
<li><b>Isolierung aufheben,</b> wenn drei Abstrichserien an verschiedenen Tagen negativ sind. Beginn frühestens am Tag nach der Sanierung; viele Häuser warten 2–3 Tage.</li>
<li><b>Vor Verlegung oder Untersuchung</b> die andere Abteilung anrufen. <b>Arztbrief:</b> Keim, Sanierung, offene Kontrollen.</li></ol>
<table><tr><th>Isolierung</th><th>Beispiele</th><th>Schutz</th></tr>
<tr><td><b>Kontakt</b></td><td>MRSA, 4MRGN, C. difficile, Norovirus</td><td>Einzelzimmer, Kittel, Handschuhe; bei MRSA auch Mund-Nasen-Schutz</td></tr>
<tr><td><b>Tröpfchen</b></td><td>Influenza, Keuchhusten, Meningokokken (erste 24 h Therapie)</td><td>Zusätzlich Mund-Nasen-Schutz</td></tr>
<tr><td><b>Aerogen</b> (Luft)</td><td>Offene Tuberkulose, Masern, Windpocken</td><td>FFP2-Maske, Tür zu, möglichst Unterdruck</td></tr></table>
<p><b>3MRGN:</b> meist nur in Risikobereichen wie der Intensivstation isolieren.</p>
<table><tr><th>Meldung</th><th>Wer?</th><th>Was?</th></tr>
<tr><td>§ 6 Abs. 3 Infektionsschutzgesetz (IfSG)</td><td>Arzt</td><td>Mindestens 2 nosokomiale Infektionen mit vermutetem Zusammenhang, <b>namentlich</b> <span class="tag new">NEU</span></td></tr>
<tr><td>§ 7 IfSG</td><td>Labor</td><td>MRSA in Blut oder Liquor; Enterobakterien und Acinetobacter mit Carbapenemase oder Meropenem-Resistenz, auch bei Besiedlung</td></tr></table>
<p><b>Oberarzt anrufen</b> bei Sepsiszeichen, S. aureus im Blut, 4MRGN, tiefer Wundinfektion und jedem zweiten Fall mit demselben Keim.</p>
<p class="kt"><b>Merke:</b> MRSA-Träger: isolieren, Hygiene informieren, sanieren, drei negative Abstrichserien. Meldepflichtig ist MRSA nur in Blut oder Liquor.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Schüttelfrost nach dem Anspülen des zentralen Venenkatheters (ZVK), Blutdruck 85/50.</b> Reihenfolge:</p>
<ol><li><b>Infusion über den ZVK stoppen,</b> Hilfe rufen, Vitalwerte, Sauerstoff bei Bedarf.</li>
<li>Neuer Zugang am Arm, Blutkulturen aus ZVK und Armvene, Laktat.</li>
<li>30 ml/kg Kristalloide in den ersten 3 Stunden, bei Herzschwäche in kleinen Portionen. Bleibt der Mitteldruck unter 65 mmHg: Noradrenalin.</li>
<li>Breites Antibiotikum <b>innerhalb einer Stunde</b>, bei MRSA-Risiko mit Vancomycin.</li>
<li><b>ZVK entfernen,</b> Oberarzt und Intensivstation informieren.</li></ol>
<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>Endokarditis</b></td><td>S. aureus im Blut, neues Herzgeräusch</td><td>Herzecho durch die Speiseröhre (Ösophagus)</td></tr>
<tr><td><b>Streuherde</b></td><td>Rückenschmerz, Gelenkschwellung</td><td>MRT, Punktion</td></tr>
<tr><td><b>Platzbauch</b> (offene Faszie)</td><td>Plötzlich viel rosa Flüssigkeit aus der Bauchwunde</td><td>Steril feucht abdecken, sofort Operation</td></tr>
<tr><td><b>Nekrotisierende Fasziitis</b></td><td>Schmerz viel stärker als der Befund</td><td>Sofort Chirurgie</td></tr>
<tr><td><b>Ausbruch</b></td><td>Zwei Fälle mit demselben Keim</td><td>Hygieneteam, Meldung, Quelle suchen</td></tr></table>
<p><b>Vorbeugen</b> beginnt bei der Visite: „Braucht der Patient den Katheter heute noch?“ Dazu Mobilisation, Atemtraining, Mundpflege und Oberkörper hoch gegen Pneumonie.</p>
<p class="kt"><b>Merke:</b> S. aureus im Blut heißt: Quelle entfernen, Herzecho, Kontrollkulturen, mindestens 14 Tage i. v. behandeln.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Definition ab 48 Stunden → Risikofaktoren und Fremdkörper → Herdsuche → Proben → Herd sanieren und Antibiotikum → Isolierung → Meldung → Vorbeugung.</p>
<ul><li>„Wichtigste Einzelmaßnahme?“ – Händedesinfektion.</li>
<li>„MRSA in der Nase: Vancomycin?“ – Nein, isolieren und sanieren.</li>
<li>„Reicht Desinfektion bei C. difficile?“ – Nein, danach zusätzlich waschen, weil Alkohol Sporen nicht tötet.</li>
<li>„Desinfektion oder Sterilisation?“ – Nur die Sterilisation tötet auch Sporen.</li>
<li>„Wie verhindern Sie eine Katheter-HWI?“ – Nicht legen, sonst früh ziehen.</li></ul>
<p class="kt"><b>Merke:</b> Hände, Herd, Hygiene: Hände desinfizieren, Herd sanieren, Hygieneteam informieren.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CK</dt><dd>Kreatinkinase (Muskelenzym)</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>FFP2</dt><dd>partikelfiltrierende Maske, Schutzstufe 2</dd><dt>HWI</dt><dd>Harnwegsinfektion</dd><dt>IfSG</dt><dd>Infektionsschutzgesetz</dd><dt>MAO</dt><dd>Monoaminoxidase</dd><dt>MRE</dt><dd>multiresistente Erreger</dd><dt>MRGN</dt><dd>multiresistente gramnegative Stäbchen</dd><dt>MRSA</dt><dd>Methicillin-resistenter Staphylococcus aureus</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>PBP2a</dt><dd>verändertes Penicillin-Bindeprotein</dd><dt>SSRI</dt><dd>selektive Serotonin-Wiederaufnahmehemmer</dd><dt>VRE</dt><dd>Vancomycin-resistente Enterokokken</dd><dt>WHO</dt><dd>Weltgesundheitsorganisation</dd><dt>ZVK</dt><dd>zentraler Venenkatheter</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Epidemiologie', points: [
      'Nosokomiale Infektion: Infektion im zeitlichen Zusammenhang mit einer stationären oder ambulanten medizinischen Maßnahme, die bei Aufnahme weder vorlag noch in Inkubation war – in der Regel ab dem 3. Behandlungstag (≥ 48 h nach Aufnahme)',
      'Häufigste: postoperative Wundinfektionen, Harnwegsinfektionen (meist katheterassoziiert), untere Atemwegsinfektionen/Pneumonie, Clostridioides-difficile-Infektion, Sepsis/katheterassoziierte Blutstrominfektion',
      'Risikofaktoren: hohes Alter, Immunsuppression, Diabetes, lange Liegedauer, Intensivstation, Fremdkörper (Blasenkatheter, ZVK, Tubus, Drainagen), Operationen, Antibiotikavortherapie',
      'Hauptübertragungsweg: Kontakt über die Hände des Personals → hygienische Händedesinfektion ist die wichtigste Einzelmaßnahme'
    ] },
    { h: 'Basishygiene', points: [
      'Händedesinfektion nach den 5 Indikationen (WHO): vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit potenziell infektiösem Material, nach Patientenkontakt, nach Kontakt mit der unmittelbaren Patientenumgebung; Einwirkzeit meist 30 s, Hände bis zur Trocknung benetzt halten; mindestens etwa 3 ml alkoholisches Präparat auf trockene Hände, alle Flächen einschließlich Daumen, Fingerkuppen, Zwischenräume; Waschen mit Seife nur bei sichtbarer Verschmutzung (oder Sporenbildnern), da es die Haut schädigt',
      'Keine Ringe, Uhren, künstlichen Nägel, kein Nagellack; Handschuhe ersetzen nicht die Händedesinfektion',
      'Übertragungswege: direkt (Kontakt, Tröpfchen), indirekt (Hände des Personals, Instrumente, Flächen, Wasser, Blutprodukte, Luft) und vertikal (Mutter → Kind)',
      'Standardhygiene für alle Patienten: Händehygiene, PSA bei möglichem Kontakt zu Körperflüssigkeiten, Flächendesinfektion, Aufbereitung von Medizinprodukten (siehe Thema Instrumente), Husten-Etikette, sicherer Umgang mit spitzen Gegenständen, Personalimpfung, Schulung',
      'Desinfektion = Keimreduktion, sodass keine Infektion mehr ausgeht (Sporen nicht sicher erfasst); Sterilisation = Abtötung aller Mikroorganismen einschließlich Sporen (z. B. Dampf im Autoklav)',
      'Chirurgische Händedesinfektion vor Operationen (Einwirkzeit nach Herstellerangabe, meist 1,5–3 min), Hautantiseptik mit alkoholischem Präparat, Wechsel und Pflege von Gefäßkathetern nach KRINKO',
      'Rechtsgrundlage: § 23 IfSG (Hygienepläne, Surveillance nosokomialer Infektionen und Resistenzen, Antibiotikaverbrauch – z. B. über KISS = Krankenhaus-Infektions-Surveillance-System)'
    ] },
    { h: 'Isolierung & Abfall', points: [
      'Kontaktisolierung (MRSA, 4MRGN, C. difficile, Norovirus): Einzelzimmer/Kohorte, Schutzkittel, Handschuhe',
      'Tröpfchenisolierung (Influenza, Pertussis, Mumps, Meningokokken in den ersten 24 h Therapie): Einzelzimmer, Mund-Nasen-Schutz',
      'Aerogene Isolierung (offene Lungentuberkulose, Masern, Varizellen): Einzelzimmer mit Schleuse bzw. Unterdruck, FFP2-Maske für Personal, Patient trägt beim Verlassen Mund-Nasen-Schutz',
      'Medizinische Abfälle am Entstehungsort trennen: spitze/scharfe Gegenstände in durchstichsichere Behälter (nie Recapping), infektiöse Abfälle (z. B. bei meldepflichtigen Erregern) gesondert und gekennzeichnet, Zytostatika und Chemikalien getrennt, übriger Praxis-/Stationsabfall wie Hausmüll'
    ] },
    { h: 'MRSA', points: [
      'S. aureus mit verändertem Penicillin-bindendem Protein (PBP2a, mecA) → resistent gegen fast alle Betalaktame; Kolonisation (Nase, Rachen, Haut, Wunden) häufiger als Infektion',
      'Aufnahmescreening bei Risikopatienten (bekannte MRSA-Anamnese, > 3 Tage Krankenhaus in den letzten 12 Monaten, Einrichtung/Region mit hoher Prävalenz, Dialyse, chronische Wunden, Kontakt zu MRSA-Trägern oder Nutztieren, Pflegebedürftigkeit plus Katheter oder Antibiotika in den letzten 6 Monaten): Abstrich beider Nasenvorhöfe, dazu Rachen und Wunden',
      'Hygienemaßnahmen: Einzelzimmer (ggf. Kohortierung), Schutzkittel, Handschuhe, Mund-Nasen-Schutz bei engem Kontakt, patientenbezogene Utensilien, Schlussdesinfektion',
      'Dekolonisation: Mupirocin-Nasensalbe 3 × tgl. für 5 Tage, antiseptische Rachenspülung (z. B. Octenidin, Chlorhexidin) und Ganzkörperwaschung; Erfolgskontrolle: 3 negative Abstrichserien an verschiedenen Tagen, laut KRINKO ab dem Folgetag nach Ende der Sanierung (viele Häuser warten 2–3 Tage)',
      'Therapie der Infektion: Vancomycin i.v. (Spiegel-gesteuert, z. B. 15 mg/kg 2 × tgl.), Linezolid 600 mg 2 × tgl. i.v./p.o., Alternativen Daptomycin (nicht bei Pneumonie), Ceftarolin, Tigecyclin',
      'Meldepflicht: MRSA-Nachweis in Blut oder Liquor ist labormeldepflichtig (§ 7 IfSG); Kolonisation nicht meldepflichtig'
    ] },
    { h: 'MRGN & VRE', points: [
      'MRGN = gramnegative Stäbchen (E. coli, Klebsiella, Enterobacter, Pseudomonas, Acinetobacter) mit Resistenz gegen 3 (3MRGN) oder alle 4 (4MRGN) Leitsubstanzgruppen: Acylureidopenicilline (Piperacillin), Cephalosporine der 3./4. Generation, Fluorchinolone, Carbapeneme',
      'Screening: Rektalabstrich (Darm = Hauptreservoir), ggf. Urin, Wunden, Trachealsekret; Dekolonisation nicht etabliert',
      'Isolierung: 4MRGN immer; 3MRGN in Risikobereichen (Intensivstation, Hämatoonkologie, Neonatologie) – in Normalbereichen meist Basishygiene ausreichend (bei 3MRGN Pseudomonas/Acinetobacter je nach Hausplan)',
      'Therapie nach Antibiogramm: 3MRGN meist Carbapenem (z. B. Meropenem); 4MRGN Reserveantibiotika wie Ceftazidim/Avibactam, Cefiderocol, Colistin – immer infektiologisch beraten',
      'Meldepflicht: Nachweis von Enterobacterales und Acinetobacter mit Carbapenemase oder Resistenz gegen Meropenem, auch bei bloßer Besiedlung (§ 7 IfSG)',
      'VRE (meist Enterococcus faecium): Risikofaktoren Antibiotika (Cephalosporine, Vancomycin), lange Liegedauer, Intensiv/Hämatoonkologie; Therapie Linezolid oder Daptomycin (Tigecyclin als Alternative)'
    ] },
    { h: 'Wichtige nosokomiale Infektionen', points: [
      'Postoperative Wundinfektion (bis 30 Tage, mit Implantat bis 90 Tage): A1 oberflächlich (Haut/Subkutis), A2 tief (Faszie/Muskel), A3 Organ/Körperhöhle; Erreger v. a. S. aureus, koagulasenegative Staphylokokken, nach Bauch-OP Darmflora; Therapie: Wunde eröffnen, spülen, Débridement, Antibiotika bei Ausbreitung/systemischen Zeichen',
      'Katheterassoziierte HWI: wichtigste Prävention ist die strenge Indikation und frühe Entfernung; geschlossenes Ableitungssystem, Beutel unter Blasenniveau, keine routinemäßigen Katheterwechselintervalle; bei Infektion Katheter wechseln/entfernen vor Probenentnahme und Therapiebeginn; asymptomatische Bakteriurie nicht behandeln',
      'Nosokomiale Pneumonie (≥ 48 h nach Aufnahme): ohne MRE-Risiko Aminopenicillin/BLI oder Cephalosporin der Gruppe 3a; mit MRE-Risiko/septischem Schock pseudomonaswirksam (Piperacillin/Tazobactam, Cefepim, Meropenem), im Schock ggf. Kombination; MRSA-Verdacht + Vancomycin/Linezolid',
      'Katheterassoziierte Blutstrominfektion: Blutkulturen (peripher + über Katheter), Katheter entfernen; bei S. aureus immer Entfernung, Echokardiographie und mindestens 14 Tage i.v.-Therapie',
      'C.-difficile-Infektion: Kontaktisolierung, Händewaschen mit Seife (Sporen – Alkohol unwirksam) zusätzlich zur Desinfektion, sporozide Flächendesinfektion'
    ] },
    { h: 'Meldepflicht & Prüfungsfalle', points: [
      'Gehäuftes Auftreten nosokomialer Infektionen mit wahrscheinlichem epidemiologischem Zusammenhang (≥ 2 Fälle) → <span class="tag new">NEU</span> namentliche Meldung an das Gesundheitsamt (§ 6 Abs. 3 IfSG); in älteren Büchern steht noch nichtnamentliche Meldung',
      'Kolonisation ≠ Infektion: MRSA- oder MRGN-Besiedlung ohne Infektzeichen wird nicht antibiotisch behandelt',
      'Handschuhe ersetzen keine Händedesinfektion – vor und nach dem Anziehen desinfizieren',
      'Bei C. difficile reicht alkoholische Händedesinfektion allein nicht aus'
    ] }
  ],
  updates: [
    { text: 'Amboss: „keine bundesweite Meldepflicht für MRSA“ – der Nachweis von MRSA aus Blut oder Liquor ist nach § 7 IfSG labormeldepflichtig; nur die Kolonisation ist nicht meldepflichtig.', ref: 'IfSG § 7' },
    { text: 'Amboss: „4MRGN meldepflichtig“ – meldepflichtig ist genau genommen der Nachweis von Enterobacterales/Acinetobacter mit Carbapenemase oder Resistenz gegen Meropenem (praktisch die meisten 4MRGN), auch bei Besiedlung.', ref: 'IfSG § 7' },
    { text: 'Ältere Lehrtexte: Ausbrüche nosokomialer Infektionen werden „nichtnamentlich“ gemeldet – nach dem aktuellen Wortlaut des § 6 Abs. 3 IfSG ist die Meldung namentlich.', ref: 'IfSG § 6 Abs. 3 (Stand Dezember 2026)' },
    { text: 'Amboss: suprapubischer Katheter ab > 5 Tagen – dies ist eine Option bei voraussichtlich längerer Katheterisierung, keine starre Regel; entscheidend sind strenge Indikation und frühestmögliche Entfernung.', ref: 'KRINKO 2015' }
  ],
  bilder: [
    {titel: "Fünf Momente der Händedesinfektion", abschnitt: "6. Körperliche Untersuchung", text: "In der Mitte liegt der Patient, der gestrichelte Rahmen ist seine Umgebung. Grüne Pfeile führen hin: Zweimal desinfizieren Sie vorher, zum Schutz des Patienten. Rote Pfeile führen weg: Dreimal danach, zum Schutz von Ihnen und den anderen Patienten. Handschuhe ersetzen das nicht.", svg: "<svg viewBox=\"0 0 400 286\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"mut dash\" d=\"M96 40 h150 v150 h-150 Z\"/><text x=\"171\" y=\"56\" text-anchor=\"middle\" class=\"sm tmut\">Umgebung: Bett, Nachttisch</text><ellipse class=\"fa\" cx=\"171\" cy=\"122\" rx=\"44\" ry=\"50\"/><ellipse class=\"ac\" cx=\"171\" cy=\"122\" rx=\"44\" ry=\"50\"/><text x=\"171\" y=\"112\" text-anchor=\"middle\" class=\"b\">Patient</text><circle class=\"fwarn\" cx=\"206\" cy=\"150\" r=\"11\"/><circle class=\"warn\" cx=\"206\" cy=\"150\" r=\"11\"/><path class=\"ok\" d=\"M20 100 L120 100 M113.2 95.8 L120 100 L113.2 104.2\" style=\"stroke-width:4\"/><text x=\"56\" y=\"92\" text-anchor=\"middle\" class=\"sm b tok\">1 vorher</text><path class=\"bad\" d=\"M222 92 L310 92 M303.2 87.8 L310 92 L303.2 96.2\" style=\"stroke-width:4\"/><text x=\"282\" y=\"84\" text-anchor=\"middle\" class=\"sm b tbad\">4 nachher</text><path class=\"bad\" d=\"M120 176 L40 176 M46.8 180.2 L40 176 L46.8 171.8\" style=\"stroke-width:4\"/><text x=\"54\" y=\"168\" text-anchor=\"middle\" class=\"sm b tbad\">5 nachher</text><path class=\"ok\" d=\"M268 132 L220 144 M227.6 146.4 L220 144 L225.6 138.3\" style=\"stroke-width:4\"/><text x=\"272\" y=\"134\" text-anchor=\"start\" class=\"sm b tok\">2 vorher</text><path class=\"bad\" d=\"M212 164 L262 176 M256.3 170.3 L262 176 L254.4 178.5\" style=\"stroke-width:4\"/><text x=\"268\" y=\"180\" text-anchor=\"start\" class=\"sm b tbad\">3 nachher</text><text x=\"40\" y=\"214\" text-anchor=\"start\" class=\"sm tok\">1 vor dem Patientenkontakt</text><text x=\"40\" y=\"230\" text-anchor=\"start\" class=\"sm tok\">2 vor einer aseptischen Tätigkeit, z. B. Katheter (gelb)</text><text x=\"40\" y=\"246\" text-anchor=\"start\" class=\"sm tbad\">3 nach Kontakt mit infektiösem Material</text><text x=\"40\" y=\"262\" text-anchor=\"start\" class=\"sm tbad\">4 nach dem Patientenkontakt</text><text x=\"40\" y=\"278\" text-anchor=\"start\" class=\"sm tbad\">5 nach Kontakt mit der Umgebung</text></svg>"}
  ],
  notes: {
    'Nosokomiale Infektion': 'Im Krankenhaus erworbene Infektion. Die Abgrenzung ist wichtig, weil Krankenhauskeime häufiger resistent sind und man anders behandelt als bei einer Infektion von zu Hause.',
    'in Inkubation': 'Der Patient war bei Aufnahme schon angesteckt, hatte aber noch keine Symptome. Eine solche Infektion zählt nicht als nosokomial.',
    'katheterassoziierte Blutstrominfektion': 'Bakterien gelangen über einen Gefäßkatheter ins Blut. Verdacht bei Fieber oder Schüttelfrost ohne anderen Herd, besonders wenn die Beschwerden beim Anspülen des Katheters beginnen.',
    'hygienische Händedesinfektion': 'Einreiben der trockenen Hände mit alkoholischem Mittel, meist 30 Sekunden. Sie entfernt die Keime, die man gerade aufgenommen hat, und schont die Haut mehr als häufiges Waschen.',
    'aseptischen Tätigkeiten': 'Handlungen, bei denen keine Keime eindringen dürfen: Blutabnahme, Infusion anschließen, Verbandswechsel, Katheter legen. Direkt davor die Hände desinfizieren, auch wenn man Handschuhe trägt.',
    'unmittelbaren Patientenumgebung': 'Bett, Nachttisch, Infusionspumpe, Klingel. Dort sitzen die Keime des Patienten. Darum desinfiziert man die Hände auch dann, wenn man nur das Bett berührt hat.',
    'Sporenbildnern': 'Bakterien, die widerstandsfähige Dauerformen bilden, z. B. Clostridioides difficile. Alkohol tötet Sporen nicht, man muss sie mit Wasser und Seife mechanisch abwaschen.',
    'Chirurgische Händedesinfektion': 'Längere Desinfektion von Händen und Unterarmen vor einer Operation. Sie senkt auch die Keime, die dauerhaft auf der Haut leben, weil Handschuhe während der OP unbemerkt reißen können.',
    'Surveillance': 'Systematisches Zählen und Auswerten von Infektionen. So erkennt eine Klinik früh, ob sie mehr Infektionen hat als andere und wo sie etwas ändern muss.',
    'Kohorte': 'Patienten mit demselben Erreger liegen gemeinsam in einem Zimmer, wenn es nicht genug Einzelzimmer gibt.',
    'Tröpfchenisolierung': 'Für Erreger in größeren Tröpfchen, die beim Husten und Sprechen etwa 1–2 m weit fliegen. Ein Mund-Nasen-Schutz in der Nähe des Patienten genügt in der Regel.',
    'Aerogene Isolierung': 'Für Erreger, die in winzigen Teilchen lange in der Luft schweben. Eine einfache Maske filtert sie nicht sicher, darum FFP2 und Zimmer mit geschlossener Tür, möglichst mit Unterdruck.',
    'nie Recapping': 'Die Schutzkappe nie wieder auf die benutzte Nadel stecken: Dabei passieren viele Nadelstichverletzungen. Die Nadel kommt sofort in den durchstichsicheren Abwurfbehälter.',
    'mecA': 'Gen, das MRSA resistent macht. Es liefert den Bauplan für ein verändertes Eiweiß, an das Penicilline und die meisten Cephalosporine nicht mehr binden können.',
    'Aufnahmescreening': 'Abstriche bei Aufnahme, um Träger resistenter Keime zu finden. Bis das Ergebnis da ist, wird der Patient je nach Hausregel vorsorglich isoliert, damit er niemanden ansteckt.',
    'Dekolonisation': 'Beseitigung der Keime von Haut und Schleimhaut, auch „Sanierung“ genannt. Bei MRSA möglich, bei Darmkeimen wie MRGN kaum, weil man sie aus dem Darm nicht sicher entfernen kann.',
    'Daptomycin (nicht bei Pneumonie)': 'Das Antibiotikum wird vom Surfactant, dem Oberflächenfilm der Lungenbläschen, unwirksam gemacht. In der Lunge hilft es darum nicht. Wöchentlich die CK kontrollieren (Muskelschaden).',
    'Spiegel-gesteuert': 'Man misst die Vancomycin-Konzentration im Blut und passt die Dosis an. Zu wenig wirkt nicht und fördert Resistenzen, zu viel schädigt Nieren und Gehör.',
    'labormeldepflichtig': 'Das Labor, das den Erreger nachweist, meldet ihn an das Gesundheitsamt. Bei anderen Krankheiten muss dagegen der behandelnde Arzt melden, teils schon bei Verdacht.',
    'Leitsubstanzgruppen': 'Vier wichtige Antibiotikagruppen gegen schwere gramnegative Infektionen. Man zählt, gegen wie viele der Keim resistent ist, und nennt ihn 3MRGN oder 4MRGN.',
    'Carbapenemase': 'Bakterielles Enzym, das Carbapeneme zerstört, also unsere wichtigsten Reserveantibiotika. Das Gen kann auf andere Bakterien übergehen, darum strenge Isolierung und Meldung.',
    'Reserveantibiotika': 'Antibiotika, die man für schwere Infektionen mit resistenten Keimen aufhebt. Einsatz nur nach Rücksprache mit Mikrobiologie oder Infektiologie, damit sie wirksam bleiben.',
    'A1 oberflächlich': 'Offizielle Einteilung der Wundinfektion: A1 Haut und Unterhaut, A2 Faszie und Muskel, A3 Organe oder Körperhöhle. Je tiefer, desto eher sind Bildgebung, Operation und Antibiotika nötig.',
    'koagulasenegative Staphylokokken': 'Hautkeime wie S. epidermidis. Sie bilden auf Kunststoff einen Schleimfilm (Biofilm) und sind typisch bei Kathetern und Prothesen. In nur einer Blutkulturflasche sind sie oft Verunreinigung.',
    'geschlossenes Ableitungssystem': 'Katheter und Urinbeutel bleiben fest verbunden und werden nicht getrennt. So können keine Keime eindringen. Der Beutel hängt tiefer als die Blase, damit kein Urin zurückläuft.',
    'asymptomatische Bakteriurie': 'Bakterien im Urin ohne Beschwerden. Bei liegendem Katheter nach einiger Zeit fast normal. Antibiotika nützen nicht und fördern Resistenzen. Ausnahmen: Schwangerschaft und bestimmte urologische Eingriffe.',
    'pseudomonaswirksam': 'Das Antibiotikum wirkt auch gegen Pseudomonas aeruginosa, einen Krankenhauskeim, gegen den viele übliche Mittel wie Ceftriaxon nicht helfen.',
    'sporozide Flächendesinfektion': 'Wischdesinfektion mit einem Mittel, das auch Sporen tötet, z. B. auf Sauerstoffbasis. Normale Flächenmittel lassen C.-difficile-Sporen übrig, die monatelang ansteckend bleiben.',
    'nichtnamentliche Meldung': 'Frühere Regel: Angaben zum Ausbruch ohne Patientennamen. Heute verlangt § 6 Abs. 3 IfSG die namentliche Meldung, damit das Gesundheitsamt Kontakte und Quelle schneller findet.',
    'BLI': 'Betalaktamase-Inhibitor (z. B. Clavulansäure, Sulbactam, Tazobactam): blockiert das Enzym, mit dem Bakterien Penicilline zerstören. Dadurch wirkt das Penicillin wieder.',
    'FFP2': 'Filtering Face Piece, Schutzstufe 2: dicht sitzende Maske, die mindestens 94 % der feinen Teilchen filtert. Sie schützt den Träger, ein einfacher Mund-Nasen-Schutz vor allem die anderen.',
    'HWI': 'Harnwegsinfektion. Im Krankenhaus meist durch einen Blasenkatheter. Jeden Tag bei der Visite fragen, ob der Patient ihn noch braucht.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland, welche Krankheiten und Erreger gemeldet werden (§§ 6 und 7) und welche Hygienepflichten Kliniken haben (§ 23).',
    'KISS': 'Krankenhaus-Infektions-Surveillance-System: bundesweites Projekt, in dem Kliniken ihre Infektionsraten nach gleichen Regeln erfassen und mit anderen vergleichen.',
    'KRINKO': 'Kommission für Infektionsprävention in medizinischen Einrichtungen und in Einrichtungen und Unternehmen der Pflege und Eingliederungshilfe am Robert Koch-Institut. Ihre Empfehlungen sind der Hygienestandard in deutschen Kliniken.',
    'MRE': 'Multiresistente Erreger: Sammelbegriff für Bakterien wie MRSA, VRE und MRGN, gegen die viele Antibiotika nicht mehr wirken.',
    'MRGN': 'Multiresistente gramnegative Stäbchen. Die Zahl davor (3 oder 4) nennt, gegen wie viele der vier wichtigen Antibiotikagruppen der Keim resistent ist.',
    '3MRGN': 'Gramnegatives Stäbchen, resistent gegen drei der vier Gruppen. Meist wirken Carbapeneme noch.',
    '4MRGN': 'Gramnegatives Stäbchen, resistent gegen alle vier Gruppen, auch Carbapeneme. Es bleiben nur wenige Reservemittel, darum wird der Patient immer isoliert.',
    'MRSA': 'Methicillin-resistenter Staphylococcus aureus. Übliche Mittel wie Flucloxacillin und Cefazolin wirken nicht, man braucht z. B. Vancomycin oder Linezolid.',
    'PBP2a': 'Verändertes Penicillin-bindendes Protein. Penicilline blockieren normalerweise das Enzym für den Zellwandbau. PBP2a lässt sich nicht blockieren, das Bakterium baut seine Wand weiter.',
    'PSA': 'Hier: persönliche Schutzausrüstung, also Handschuhe, Kittel, Maske, Schutzbrille. Nicht mit dem Prostata-spezifischen Antigen verwechseln, das gleich abgekürzt wird.',
    'VRE': 'Vancomycin-resistente Enterokokken: Darmbakterien, gegen die Vancomycin nicht wirkt. Gefährlich vor allem für stark immungeschwächte Patienten.',
    'WHO': 'World Health Organization, Weltgesundheitsorganisation. Von ihr stammt das Modell der 5 Momente der Händedesinfektion.',
    'ZVK': 'Zentraler Venenkatheter, Spitze in der oberen Hohlvene. Eine direkte Eintrittspforte ins Blut: täglich Einstichstelle ansehen und entfernen, sobald er nicht mehr nötig ist.',
    'CK': 'Kreatinkinase, ein Enzym aus dem Muskel. Steigt sie unter Daptomycin deutlich an oder hat der Patient Muskelschmerzen, wird das Mittel abgesetzt.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 6–12 Stunden. Nach einer Operation ist er immer erhöht, ein zweiter Anstieg ist verdächtig.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Sie zeigt tiefe Eiteransammlungen, zum Beispiel nach einer Bauchoperation.',
    'MAO': 'Monoaminoxidase: Enzym, das Botenstoffe wie Serotonin abbaut. Linezolid hemmt es leicht. Zusammen mit anderen Hemmern kann sich zu viel Serotonin ansammeln.',
    'SSRI': 'Selektive Serotonin-Wiederaufnahmehemmer, häufige Mittel gegen Depression, z. B. Citalopram. Mit Linezolid droht ein Serotoninsyndrom.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder ohne Röntgenstrahlen. Sie zeigt Streuherde in der Wirbelsäule am besten.',
    'Biofilm': 'Schleimschicht, in der Bakterien auf Kunststoff leben. Sie schützt vor Abwehrzellen und Antibiotika. Darum reicht das Medikament allein oft nicht, der Fremdkörper muss heraus.',
    'Selektion': 'Auswahl durch Antibiotika: Empfindliche Keime sterben, resistente überleben und vermehren sich. Jede unnötige Gabe fördert das.',
    'Postaggressionsfieber': 'Leichtes Fieber in den ersten zwei Tagen nach einer Operation. Es entsteht durch Botenstoffe aus dem verletzten Gewebe, nicht durch Bakterien.',
    'Serotoninsyndrom': 'Zu viel Serotonin im Nervensystem: Unruhe, Zittern, Schwitzen, Fieber, gesteigerte Reflexe. Auslösende Mittel sofort absetzen.',
    'Platzbauch': 'Die Bauchnaht geht in der Tiefe auf, Darm kann austreten. Warnzeichen ist plötzlich viel rosa Flüssigkeit im Verband. Feucht steril abdecken und sofort operieren.',
    'Hygienefachkraft': 'Pflegekraft mit Weiterbildung in Krankenhaushygiene. Sie berät Stationen, überwacht Infektionen und hilft bei Ausbrüchen. Ihre Nummer steht im Hygieneplan.'
  },
  flashcards: [
    { q: 'Ab wann gilt eine Infektion als nosokomial?', a: 'Wenn sie bei Aufnahme weder vorhanden noch in Inkubation war – in der Regel ab dem 3. Tag (≥ 48 h) nach Aufnahme.' },
    { q: 'Was ist die wichtigste Einzelmaßnahme gegen nosokomiale Infektionen (Krankenhausinfektionen)?', a: 'Hygienische Händedesinfektion.' },
    { q: 'Wie wird eine MRSA-Nasenbesiedlung saniert?', a: 'Mupirocin-Nasensalbe 3 × täglich für 5 Tage plus Rachenantiseptik und Ganzkörperwaschung.' },
    { q: 'Was bedeutet 4MRGN bei einem Krankenhauskeim?', a: 'Gramnegatives Stäbchen mit Resistenz gegen Piperacillin, 3./4.-Generations-Cephalosporine, Fluorchinolone und Carbapeneme.' },
    { q: 'Wo nimmt man den Abstrich zur Suche nach multiresistenten gramnegativen Stäbchen (MRGN) ab?', a: 'Vor allem Rektalabstrich (Darm als Reservoir).' },
    { q: 'Welches Antibiotikum ist erste Wahl bei einer Infektion mit Vancomycin-resistenten Enterokokken (VRE)?', a: 'Linezolid (Alternative Daptomycin).' },
    { q: 'Welche MRSA-Nachweise sind meldepflichtig?', a: 'Nachweise aus Blut oder Liquor (§ 7 IfSG).' },
    { q: 'Warum genügt bei C. difficile keine alkoholische Händedesinfektion?', a: 'Alkohol wirkt nicht gegen Sporen – zusätzlich Hände mit Seife waschen.' },
    { q: 'Was muss bei einem nosokomialen Ausbruch gemeldet werden?', a: '≥ 2 nosokomiale Infektionen mit wahrscheinlichem oder vermutetem Zusammenhang – namentlich an das Gesundheitsamt (§ 6 Abs. 3 IfSG).' },
    { q: 'Welche Isolierung braucht ein Patient mit offener Lungentuberkulose?', a: 'Aerogene Isolierung: Einzelzimmer (Schleuse/Unterdruck), FFP2 für Personal.' },
    { q: 'Was unterscheidet Desinfektion und Sterilisation?', a: 'Desinfektion reduziert Keime (Sporen nicht sicher); Sterilisation tötet alle Mikroorganismen inkl. Sporen.' },
    { q: 'Wie verhindert man am besten eine katheterassoziierte Harnwegsinfektion (HWI)?', a: 'Strenge Indikation und frühestmögliche Entfernung des Blasenkatheters.' },
    { q: 'Was unterscheidet Kolonisation und Infektion?', a: 'Kolonisation: Keim vorhanden, keine Entzündung, kein systemisches Antibiotikum. Infektion: Keim dringt ein und macht krank, Behandlung nötig.' },
    { q: 'Warum muss ein infizierter Gefäßkatheter meist entfernt werden?', a: 'Auf dem Kunststoff liegt ein Biofilm. Darin erreichen Antibiotika und Abwehr die Bakterien kaum.' },
    { q: 'Verdacht auf Infektion durch einen Venenkatheter: Welcher Zeitunterschied der Blutkulturen spricht dafür?', a: 'Die Kultur aus dem Katheter wird mindestens 2 Stunden früher positiv als die aus der Armvene.' },
    { q: 'Welche Kriterien sprechen für eine nosokomiale Pneumonie?', a: 'Neues Infiltrat plus 2 von 3: Fieber über 38,3 °C, Leukozyten über 10 000 oder unter 4 000/µl, eitriges Sekret.' },
    { q: 'Wann darf die Isolierung eines MRSA-Trägers enden?', a: 'Nach drei negativen Abstrichserien an verschiedenen Tagen, begonnen frühestens am Tag nach der Sanierung.' },
    { q: 'Was gehört bei S. aureus in der Blutkultur immer dazu?', a: 'Quelle suchen und entfernen, Kontrollkulturen, Herzecho, mindestens 14 Tage Therapie i. v.' }
  ],
  mcqs: [
    { q: 'Welche dieser Situationen ist eine nosokomiale Infektion?', options: ['Husten und Fieber bei Aufnahme, Infiltrat im ersten Röntgenbild', 'MRSA im Nasenabstrich ohne Beschwerden', 'Pneumonie am 5. Tag nach einer Hüftoperation, bei Aufnahme Lunge unauffällig', 'Windpocken 24 Stunden nach Aufnahme, Kontakt vor zwei Wochen'], answer: 2, explain: 'C richtig: Die Pneumonie beginnt nach mehr als 48 Stunden und war bei Aufnahme nicht da. A falsch: von zu Hause mitgebracht. B falsch: nur Besiedlung, keine Entzündung. D falsch: Der Patient war schon bei Aufnahme in der Inkubationszeit. Merkhilfe: nicht da, nicht unterwegs, mindestens 48 Stunden.' },
    { q: 'Bei einem beschwerdefreien Patienten wächst MRSA im Nasenabstrich. Was ist richtig?', options: ['Vancomycin i. v. für 14 Tage', 'Isolieren, Mupirocin-Nasensalbe und antiseptische Waschungen, später Kontrollabstriche', 'Nichts tun, weil er gesund ist', 'Namentliche Meldung durch den Stationsarzt', 'Sofort nach Hause entlassen'], answer: 1, explain: 'B richtig: Ein Träger wird isoliert und saniert. A falsch: Systemische Antibiotika behandeln eine Infektion, keine Besiedlung. C falsch: Er kann andere anstecken und selbst später erkranken. D falsch: Meldepflichtig ist MRSA nur in Blut oder Liquor, und zwar durch das Labor. E falsch: Die Besiedlung ist kein Entlassungsgrund und darf die Behandlung nicht verschlechtern. Merkhilfe: Träger waschen, Kranke behandeln.' },
    { q: 'Fieber bei liegendem Blasenkatheter, Flankenschmerz rechts. Wie gewinnen Sie die Urinkultur?', options: ['Aus dem Urinbeutel', 'Aus dem alten Katheter nach der ersten Antibiotikagabe', 'Gar nicht, eine Kultur ist unnötig', 'Aus dem neu gelegten Katheter vor dem Antibiotikum'], answer: 3, explain: 'D richtig: Der neue Katheter trägt noch keinen Biofilm, und vor dem Antibiotikum wachsen die Keime noch. A falsch: Im Beutel vermehren sich Keime. B falsch: Man misst den Biofilm, und das Antibiotikum hemmt das Wachstum. C falsch: Resistente Keime sind häufig, das Antibiogramm wird gebraucht. Merkhilfe: neuer Katheter, dann Kultur, dann Antibiotikum.' },
    { q: 'Ein Patient hat eine MRSA-Pneumonie. Welches Antibiotikum ist ungeeignet?', options: ['Daptomycin', 'Linezolid', 'Vancomycin mit Spiegelkontrolle'], answer: 0, explain: 'A ist ungeeignet: Surfactant in den Lungenbläschen macht Daptomycin unwirksam. B ist geeignet: Linezolid reichert sich in der Lunge gut an. C ist geeignet: Mittel der Wahl neben Linezolid, Niere und Spiegel kontrollieren. Merkhilfe: Daptomycin für Blut und Haut, nicht für die Lunge.' },
    { q: 'Schüttelfrost direkt nach dem Anspülen des ZVK, Einstichstelle reizlos, Blutdruck 85/50 mmHg. Was ist der beste nächste Schritt?', options: ['ZVK belassen, weil die Einstichstelle reizlos ist', 'Fieber senken und bis zur Visite warten', 'Blutkulturen aus ZVK und Armvene, Volumen, sofort Antibiotikum, ZVK entfernen', 'ZVK über einen Draht am selben Ort wechseln und nichts weiter tun', 'Erst CT, dann Antibiotikum'], answer: 2, explain: 'C richtig: Der zeitliche Zusammenhang spricht für den Katheter als Quelle, der Blutdruck für eine Sepsis. A falsch: Die Haut ist bei Katheterinfektion oft unauffällig. B falsch: Bei Sepsis zählt jede Stunde. D falsch: Der neue Katheter liegt im selben infizierten Kanal, die Behandlung fehlt. E falsch: Bildgebung verzögert die Therapie. Merkhilfe: anspülen, zittern, ziehen.' },
    { q: 'Welche Schutzmaßnahme gehört zu welcher Erkrankung?', options: ['Offene Lungentuberkulose: nur Handschuhe', 'Influenza: Einzelzimmer und Mund-Nasen-Schutz', 'Masern: keine Isolierung nötig', 'C. difficile: nur alkoholische Händedesinfektion', 'MRSA: Zimmer mit Unterdruck'], answer: 1, explain: 'B richtig: Influenza wird vor allem durch Tröpfchen übertragen. A falsch: Tuberkulose schwebt in der Luft, nötig sind FFP2 und ein eigenes Zimmer mit geschlossener Tür. C falsch: Masern sind extrem ansteckend über die Luft. D falsch: Sporen überleben Alkohol, also zusätzlich waschen, dazu Kittel und Handschuhe. E falsch: MRSA wird durch Kontakt übertragen, ein normales Einzelzimmer genügt. Merkhilfe: Kontakt = Kittel, Tröpfchen = Maske, Luft = FFP2.' }
  ],
  fall: {
    titel: 'Schüttelfrost am achten Tag nach der Darmoperation',
    grund: 'Herr M., 68 Jahre, liegt nach einer Darmresektion auf der chirurgischen Normalstation; die Pflege meldet Schüttelfrost und 39,2 °C kurz nach dem Start einer Infusion über den ZVK.',
    anamnese: 'Sie desinfizieren die Hände und gehen sofort zu ihm. „Seit wann geht es Ihnen schlecht?“ – „Seit einer halben Stunde, es kam ganz plötzlich.“ „War das nach der Infusion?“ – „Ja, gleich danach.“ „Husten Sie oder brennt es beim Wasserlassen?“ – „Nein.“ „Tut der Bauch mehr weh als gestern?“ – „Nein, eher weniger.“ „Haben Sie Durchfall?“ – „Nein.“ „Waren Sie im letzten Jahr schon einmal im Krankenhaus?“ – „Ja, im Frühjahr zwei Wochen.“ In der Kurve: ZVK seit acht Tagen, seit drei Tagen isst Herr M. wieder, niemand hat den ZVK hinterfragt. Blasenkatheter am zweiten Tag entfernt. Typ-2-Diabetes, Metformin pausiert. Keine Allergien. Ein Aufnahmescreening auf MRSA fehlt.',
    befunde: 'Blutdruck 98/56 mmHg, Puls 118/min, Atemfrequenz 24/min, Temperatur 39,2 °C, SpO₂ 95 % ohne Sauerstoff, wach und orientiert. Lunge frei. Bauch weich, Wunde trocken und reizlos. ZVK am Hals: Einstich leicht gerötet, kein Eiter. Kein Herzgeräusch, Nierenlager und Beine unauffällig.',
    diagnostik: 'Leukozyten 17,8 G/l, CRP 164 mg/l (vor zwei Tagen 40), Kreatinin 1,2 mg/dl, Laktat 2,6 mmol/l. Urin unauffällig, Röntgen-Thorax ohne Infiltrat, Sonographie des Bauchs ohne Flüssigkeit. Blutkulturen: nach 9 Stunden aus dem ZVK und nach 13 Stunden aus der Armvene positiv, grampositive Haufenkokken, am nächsten Tag MRSA.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 68 Jahre, vorstellen, der am achten Tag nach einer Darmresektion plötzlich Schüttelfrost und Fieber bis 39,2 °C entwickelt hat, unmittelbar nach dem Start einer Infusion über den ZVK. An Vorerkrankungen besteht ein Typ-2-Diabetes. Bei der Untersuchung war er tachykard, tachypnoeisch und leicht hypoton. Lunge, Bauch und Wunde waren unauffällig, die Einstichstelle des ZVK war leicht gerötet. Leukozyten, CRP und Laktat sind erhöht. Die Blutkultur aus dem ZVK wurde vier Stunden früher positiv als die periphere und zeigt MRSA. Ich gehe von einer nosokomialen, vom ZVK ausgehenden Blutstrominfektion mit MRSA aus. Der ZVK ist entfernt, der Patient ist isoliert und erhält Vancomycin nach Spiegel. Als Nächstes sind Kontrollkulturen und ein Herzecho geplant.',
      diagnose: 'ZVK-assoziierte Blutstrominfektion durch MRSA mit Verdacht auf Sepsis, nosokomial erworben.',
      ddx: 'Anastomoseninsuffizienz (Bauch weich, keine Flüssigkeit; bei fehlender Besserung CT); Wundinfektion (Wunde reizlos); Pneumonie (kein Husten, kein Infiltrat); Harnwegsinfektion (Urin unauffällig); Lungenembolie (Fieber und Schüttelfrost untypisch, bei Atemnot CT-Angiographie).',
      vorgehen: 'Befund → Interpretation: Schüttelfrost direkt nach der Infusion spricht für Bakterien aus dem Katheter. Der Stationsarzt stoppt die Infusion, legt einen Zugang am Arm und nimmt Blutkulturen gleichzeitig aus ZVK und Armvene ab, weil der Zeitunterschied die Quelle zeigt. Danach sofort Volumen und Antibiotikum, weil Blutdruck, Atmung und Laktat für eine Sepsis sprechen. Der ZVK wird gezogen: Er ist die Quelle und wird nicht mehr gebraucht. Der Oberarzt wird gleich angerufen (Sepsis nach Operation), die Intensivstation informiert. Bei MRSA-Nachweis: Einzelzimmer, Hygienefachkraft, Abstriche von Nase, Rachen und Wunde, Mitpatienten abstreichen. Das Labor meldet MRSA aus dem Blut nach § 7 IfSG. Dokumentiert werden Beginn, Liegedauer und Entfernung des ZVK, Zeitpunkt von Kulturen und erster Antibiotikagabe.',
      therapie: 'Zu Beginn Piperacillin/Tazobactam plus Vancomycin i. v., weil nach einer Darmoperation auch Darmkeime möglich sind und ein MRSA-Risiko besteht. Nach dem MRSA-Befund nur noch Vancomycin 15–20 mg/kg alle 12 Stunden, Dosis nach Spiegel und Nierenfunktion. Kristalloide unter Kontrolle von Blutdruck und Atmung. Blutkulturen alle 48 Stunden, bis sie negativ sind; ab der ersten negativen Kultur mindestens 14 Tage i. v. Herzecho durch die Speiseröhre zum Ausschluss einer Endokarditis; bei Endokarditis oder Streuherden dauert die Therapie deutlich länger. Sanierung mit Mupirocin und Waschungen. Kreatinin zunächst täglich. Arztbrief: Keim, Therapieende, Echobefund, Stand der Sanierung. Lehre für die Station: bei jeder Visite fragen, ob der ZVK noch nötig ist.'
    }
  },
  pruefung: [
    { q: 'Bei einem Patienten wird bei Aufnahme MRSA im Nasenabstrich nachgewiesen. Was veranlassen Sie?', a: 'Es handelt sich zunächst um eine Kolonisation, die nicht systemisch antibiotisch behandelt wird. Ich isoliere den Patienten im Einzelzimmer und ordne Schutzkittel, Handschuhe und bei engem Kontakt Mund-Nasen-Schutz an; Utensilien wie Stethoskop bleiben im Zimmer. Ich informiere Hygienefachpersonal und Patient. Dann beginne ich eine Dekolonisation mit Mupirocin-Nasensalbe dreimal täglich für fünf Tage, antiseptischer Mundspülung und Ganzkörperwaschungen. Nach Ende der Sanierung, frühestens ab dem Folgetag und je nach Hausregel nach zwei bis drei Tagen, kontrolliere ich mit drei Abstrichserien an verschiedenen Tagen; erst wenn alle negativ sind, wird die Isolierung aufgehoben.' },
    { q: 'Am 5. postoperativen Tag ist die Laparotomiewunde gerötet und sezerniert eitrig. Wie gehen Sie vor?', a: 'Ich gehe von einer postoperativen Wundinfektion aus und prüfe, ob sie oberflächlich ist oder tiefer reicht, etwa mit Fasziendehiszenz oder intraabdominellem Abszess. Ich eröffne die Wunde durch Entfernen einiger Klammern oder Fäden, entnehme einen Abstrich, spüle und débridiere. Die Wunde wird offen weiterbehandelt, gegebenenfalls mit einer Vakuumtherapie. Antibiotika gebe ich zusätzlich bei Ausbreitung, systemischen Infektzeichen oder Immunsuppression. Bei Verdacht auf eine tiefe Infektion veranlasse ich eine CT des Abdomens.' },
    { q: 'Wie verhindern Sie katheterassoziierte Harnwegsinfektionen?', a: 'Am wichtigsten ist, einen Blasenkatheter nur bei klarer Indikation zu legen und ihn so früh wie möglich zu entfernen; die Indikation prüfe ich täglich. Die Anlage erfolgt aseptisch mit Händedesinfektion, sterilen Handschuhen und Schleimhautantiseptik. Ich verwende ein geschlossenes Ableitungssystem, der Beutel hängt unterhalb des Blasenniveaus ohne Bodenkontakt. Bei längerer Katheterisierung kommt ein suprapubischer Katheter infrage. Eine asymptomatische Bakteriurie behandle ich nicht.' },
    { q: 'Eine Patientin hat am 6. Tag nach der Operation 39 °C Fieber. Wie gehen Sie vor?', a: 'Ab Tag drei bis fünf nach der Operation denke ich zuerst an eine nosokomiale Infektion. Ich messe die Vitalwerte und prüfe, ob Sepsiszeichen bestehen. Dann suche ich den Herd: Lunge, Harnwege, Operationswunde, alle Gefäßkatheter, Darm und Beine. Ich nehme mindestens zwei Blutkulturpaare ab, dazu Blutbild, CRP, Kreatinin und bei Sepsisverdacht Laktat, und ergänze je nach Befund Urinkultur, Röntgen-Thorax oder CT. Unnötige Katheter entferne ich. Bei Sepsiszeichen beginne ich sofort mit einem breiten Antibiotikum und informiere den Oberarzt, sonst behandle ich gezielt nach dem Herd.' },
    { q: 'Auf Ihrer Station haben zwei Patienten innerhalb einer Woche eine Infektion mit demselben 4MRGN-Keim. Was tun Sie?', a: 'Ich vermute einen Ausbruch und informiere sofort den Oberarzt und das Hygieneteam. Beide Patienten werden isoliert, mit Einzelzimmer, Kittel und Handschuhen, und bekommen möglichst eigenes Personal. Mitpatienten und Kontaktpersonen werden mit Rektalabstrichen untersucht. Zwei nosokomiale Infektionen mit vermutetem Zusammenhang sind nach § 6 Abs. 3 IfSG namentlich an das Gesundheitsamt zu melden, das Labor meldet zusätzlich den Keim nach § 7. Gemeinsam suchen wir die Quelle, zum Beispiel Waschbecken, Geräte oder Lücken bei der Händedesinfektion. Die Behandlung bespreche ich mit der Infektiologie.' },
    { q: 'Erklären Sie einem besorgten Patienten, warum er wegen MRSA isoliert wird.', a: 'Ich setze mich zu ihm und sage: „Auf Ihrer Haut haben wir ein Bakterium gefunden, gegen das viele Antibiotika nicht wirken. Sie sind davon im Moment nicht krank.“ Dann erkläre ich den Grund: „Für Menschen mit frischen Wunden kann der Keim gefährlich werden, darum tragen wir Kittel, Handschuhe und Maske.“ Ich beschreibe die Behandlung mit Nasensalbe, Mundspülung und Waschungen und dass danach Abstriche folgen. Besuch ist erlaubt, wenn sich alle beim Verlassen die Hände desinfizieren. Zum Schluss frage ich, was er verstanden hat und was ihm Sorgen macht.' }
  ]
});
