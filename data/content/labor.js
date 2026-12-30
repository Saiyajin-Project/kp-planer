STUDY_CONTENT.add({
  units: ['labor'],
  title: 'Laboratoriumsmedizin',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'Richtlinie der Bundesärztekammer zur Qualitätssicherung laboratoriumsmedizinischer Untersuchungen (RiliBÄK 2026)',
    'S3-Leitlinie Pankreatitis (DGVS, AWMF 021-003, 2021)',
    'KDIGO-Leitlinie Evaluation und Management der chronischen Nierenkrankheit (KDIGO 2024)',
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC 2023)',
    'S2k-Leitlinie Venenthrombose und Lungenembolie (AWMF 065-002, 2023)',
    'Querschnitts-Leitlinien zur Therapie mit Blutkomponenten und Plasmaderivaten (Bundesärztekammer 2020)',
    'Gendiagnostikgesetz (GenDG 2009)'
  ],
  sources: ['Amboss-Zusammenfassung S. 569–570', '444 S. 766 und 783 (Bilirubin, De-Ritis-Quotient)', '444 S. 794 (Prüfungsfragen Labor)', 'Lehrbuch KP Medizin S. 113–114 und 329–333', 'Laborwerte-Tabelle S. 1–4'],
  lecture: [
    { h: '1. Einführung', html: `<p>Das Telefon klingelt: „Labor hier. Kalium 6,4 bei Frau K.“ Ist sie in Lebensgefahr, oder ist nur das Röhrchen schlecht? Diese Frage müssen Sie als Stationsarzt in Minuten beantworten.</p>
<ul><li><b>Was leistet das Labor?</b> Es bestätigt oder widerlegt einen Verdacht, zeigt die Schwere und kontrolliert die Therapie.</li>
<li><b>Was leistet es nicht?</b> Es ersetzt weder Anamnese noch Untersuchung.</li>
<li><b>Warum wichtig?</b> Die meisten Fehler entstehen vor der Messung, also am Bett und nicht im Gerät.</li></ul>
<p class="kt"><b>Merke:</b> Bei jedem auffälligen Wert drei Fragen: Geht es dem Patienten schlecht? Kann der Wert stimmen? Wie war er vorher?</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Referenzbereich:</b> Dort liegen etwa 95 % der Gesunden. Von 20 Werten eines Gesunden ist im Schnitt einer „auffällig“. Darum nie wahllos alles anordnen.</li>
<li><b>Verlauf:</b> Kreatinin 1,1 mg/dl wirkt normal. War es gestern 0,6, ist die Niere akut geschädigt.</li>
<li><b>Ausschließen oder beweisen:</b> Ein normales D-Dimer schließt bei niedrigem Risiko eine Thrombose aus. Ein hohes beweist nichts.</li></ul>
<table><tr><th>Röhrchen</th><th>Wofür?</th><th>Warum dieser Zusatz?</th></tr>
<tr><td><b>EDTA</b></td><td>Blutbild, HbA1c</td><td>hält die Zellen ungeronnen und intakt</td></tr>
<tr><td><b>Citrat</b></td><td>Quick/INR, aPTT, D-Dimer</td><td>bindet Calcium; nur bei genauer Füllung richtig</td></tr>
<tr><td><b>Serum</b></td><td>Elektrolyte, Leber, Niere, CRP, Hormone</td><td>Blut gerinnt, der flüssige Teil wird gemessen</td></tr>
<tr><td><b>Fluorid</b></td><td>Glukose, Laktat</td><td>stoppt den Zuckerverbrauch der Blutzellen</td></tr></table>
<p>Die Kappenfarben hängen vom Hersteller ab. Lernen Sie den Zusatz, nicht die Farbe.</p>
<p class="kt"><b>Merke:</b> EDTA = Blutbild. Citrat = Gerinnung, exakt füllen. Serum = klinische Chemie. Fluorid = Glukose und Laktat.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Fast jeder veränderte Wert lässt sich mit fünf Mechanismen erklären:</p>
<table><tr><th>Mechanismus</th><th>Beispiel</th></tr>
<tr><td><b>Zellen gehen kaputt</b>, Inhalt tritt aus</td><td>ALT und AST bei Hepatitis, Troponin beim Infarkt, Creatinkinase beim Muskelschaden</td></tr>
<tr><td><b>Abfluss gestört</b></td><td>AP, γ-GT und direktes Bilirubin beim Gallenstein</td></tr>
<tr><td><b>Ausscheidung gestört</b></td><td>Kreatinin, Kalium und Phosphat bei Nierenversagen</td></tr>
<tr><td><b>Herstellung gestört</b></td><td>Quick und Albumin niedrig bei Zirrhose, Hb niedrig bei Eisenmangel</td></tr>
<tr><td><b>Körper reagiert</b></td><td>CRP und Leukozyten bei Entzündung</td></tr></table>
<p><b>Warum steigt Kreatinin so spät?</b> Gesunde Nephrone springen ein. Erst wenn etwa die Hälfte der Filterleistung fehlt, reicht das nicht mehr.</p>
<p class="kt"><b>Merke:</b> Hohe Transaminasen zeigen den Schaden, Quick und Albumin die Leistung der Leber. Fallende Transaminasen bei fallendem Quick sind kein gutes Zeichen: Es gibt kaum noch Leberzellen.</p>` },
    { h: '4. Klinik', html: `<p>Das Symptom bestimmt die Anforderung:</p>
<table><tr><th>Patient hat …</th><th>Sie fordern an</th><th>Warum?</th></tr>
<tr><td>Brustschmerz</td><td>hs-Troponin sofort und nach 1–2 Stunden</td><td>die Änderung beweist den akuten Schaden</td></tr>
<tr><td>Oberbauchschmerz</td><td>Lipase, Leberwerte, Troponin</td><td>Pankreatitis, Gallenstein, Hinterwandinfarkt</td></tr>
<tr><td>Fieber, krank</td><td>Blutbild, CRP, Laktat, Kreatinin, Blutkulturen</td><td>Sepsis erkennen</td></tr>
<tr><td>Verwirrtheit</td><td>Blutzucker sofort, Natrium, Calcium, Kreatinin, Blutgase</td><td>schnell behandelbare Ursachen</td></tr>
<tr><td>Blässe, Schwäche</td><td>Blutbild mit MCV, Ferritin, Retikulozyten</td><td>Art der Anämie</td></tr>
<tr><td>Unterbauchschmerz, Frau im gebärfähigen Alter</td><td>β-hCG</td><td>Eileiterschwangerschaft nicht übersehen</td></tr>
<tr><td>langes Liegen nach Sturz</td><td>Creatinkinase, Kalium, Kreatinin</td><td>Muskelzerfall</td></tr></table>
<p class="kt"><b>Merke:</b> Erst die Verdachtsdiagnose, dann das Labor. Bei Verwirrtheit immer zuerst den Blutzucker messen – das dauert Sekunden.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Haben Sie heute schon etwas gegessen oder getrunken?“</td><td>Glukose und Triglyzeride steigen nach dem Essen</td></tr>
<tr><td>„Welche Medikamente nehmen Sie, auch Vitamine?“</td><td>ACE-Hemmer: Kalium; Diuretika: Natrium, Kalium; Biotin stört manche Tests, auch Troponin</td></tr>
<tr><td>„Nehmen Sie Blutverdünner?“</td><td>erklärt Gerinnungswerte; länger auf die Einstichstelle drücken</td></tr>
<tr><td>„Wie viel Alkohol trinken Sie in einer Woche?“</td><td>γ-GT, AST, MCV steigen</td></tr>
<tr><td>„Haben Sie in den letzten Tagen schwer trainiert oder eine Spritze in den Muskel bekommen?“</td><td>Creatinkinase und AST steigen</td></tr>
<tr><td>„Ist Ihnen beim Blutabnehmen schon einmal schlecht geworden?“</td><td>dann im Liegen abnehmen</td></tr>
<tr><td>„An welchem Arm wurde operiert? Haben Sie einen Dialyse-Shunt?“</td><td>diesen Arm nicht benutzen</td></tr></table>
<p class="kt"><b>Merke:</b> Vor der Deutung die Medikamentenliste lesen. Sie erklärt viele „unklare“ Werte.</p>` },
    { h: '6. Körperliche Untersuchung und Blutentnahme', html: `<p>Der Patient zeigt, ob der Wert passt: Blässe (Hb), gelbe Skleren (Bilirubin), Punktblutungen (Thrombozyten), Ödeme (Albumin), stehende Hautfalten (Harnstoff, Hämatokrit).</p>
<p><b>Blutentnahme Schritt für Schritt:</b></p>
<ol><li>Vorstellen, aufklären, Einverständnis einholen. Ohne Zustimmung ist der Stich eine Körperverletzung.</li>
<li>Patienten <b>selbst</b> Namen und Geburtsdatum sagen lassen, mit den Etiketten vergleichen.</li>
<li>Hände desinfizieren, Handschuhe anziehen, Stauschlauch handbreit über der Ellenbeuge. Der Puls bleibt tastbar.</li>
<li>Vene tasten, Haut desinfizieren, Einwirkzeit abwarten, nicht mehr tasten.</li>
<li>Flach einstechen (etwa 30°). Stauung lösen, sobald Blut fließt, spätestens nach 1 Minute.</li>
<li>Röhrchen füllen, mehrmals sanft schwenken, nicht schütteln.</li>
<li>Tupfer auflegen, Nadel ziehen, drücken lassen. Nadel sofort in den Abwurfbehälter, nie zurück in die Kappe.</li></ol>
<p><b>Reihenfolge:</b> Blutkultur → Serum oder Citrat → Heparin → EDTA → Fluorid. Reste von Kalium-EDTA im Serumröhrchen würden Kalium falsch erhöhen und Calcium senken.</p>
<p class="kt"><b>Merke:</b> Patient sagt seinen Namen selbst, Röhrchen am Bett beschriften. Eine Verwechslung bei der Blutgruppe kann töten.</p>
<p class="kt"><b>Merke:</b> Kurz stauen, keine Faust pumpen, nicht aus dem Arm mit laufender Infusion abnehmen.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Leber – in drei Gruppen lesen:</b></p>
<table><tr><th>Gruppe</th><th>Werte</th><th>Bedeutung</th></tr>
<tr><td>Zellschaden</td><td>ALT, AST, GLDH</td><td>AST/ALT unter 1: leichter Schaden, z. B. Virus; über 1: Alkohol, Zirrhose, schwere Nekrose</td></tr>
<tr><td>Gallestau</td><td>AP, γ-GT, direktes Bilirubin</td><td>nächster Schritt Ultraschall; nur AP hoch: Knochen?</td></tr>
<tr><td>Leistung</td><td>Quick/INR, Albumin</td><td>Quick fällt in Tagen, Albumin in Wochen</td></tr></table>
<p><b>Weitere Wegweiser:</b></p>
<ul><li><b>Niere:</b> Kreatinin mit eGFR. Harnstoff steigt auch durch Flüssigkeitsmangel und obere Magen-Darm-Blutung.</li>
<li><b>Entzündung:</b> CRP steigt nach 6–12 Stunden. Zu Beginn kann es normal sein. PCT spricht eher für Bakterien.</li>
<li><b>Pankreas:</b> Lipase über das Dreifache plus typischer Schmerz. Die Höhe zeigt nicht die Schwere.</li>
<li><b>Gerinnung:</b> Quick/INR prüft Leber, Vitamin K und Phenprocoumon; aPTT unfraktioniertes Heparin und Hämophilie.</li>
<li><b>Herz:</b> Troponin ist auch bei Lungenembolie, Myokarditis, Sepsis und Nierenschwäche erhöht.</li>
<li><b>Blutbild:</b> Hb → MCV → Retikulozyten. Alle drei Zellreihen niedrig: an das Knochenmark denken.</li></ul>
<p>Blutgase, Elektrolyte, Ikterus und Urin haben eigene Themen.</p>
<p class="kt"><b>Merke:</b> Leberwerte nie einzeln lesen, sondern als Muster: Zellschaden, Gallestau oder Leistungsverlust.</p>
<p class="kt"><b>Merke:</b> D-Dimer nur bei niedriger oder mittlerer Wahrscheinlichkeit bestimmen. Bei hoher Wahrscheinlichkeit sofort Bildgebung.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Viele Werte sehen gleich aus. Das Begleitmuster trennt echt von falsch:</p>
<table class="mix"><tr><th>Befund</th><th>Möglichkeit A</th><th>Möglichkeit B</th><th>So trennen Sie</th></tr>
<tr><td>Kalium hoch</td><td>echte Hyperkaliämie</td><td>Hämolyse im Röhrchen</td><td>EKG sofort, Kontrolle in der Blutgasanalyse, Hämolyse-Hinweis des Labors</td></tr>
<tr><td>Thrombozyten niedrig</td><td>echter Mangel</td><td>Verklumpung durch EDTA</td><td>Punktblutungen? Kontrolle im Citratblut, Ausstrich</td></tr>
<tr><td>AST hoch</td><td>Leber</td><td>Muskel</td><td>ALT und GLDH hoch: Leber; Creatinkinase hoch: Muskel</td></tr>
<tr><td>AP hoch</td><td>Gallenwege</td><td>Knochen</td><td>γ-GT hoch: Gallenwege; γ-GT normal: Knochen</td></tr>
<tr><td>Kreatinin hoch</td><td>akut</td><td>chronisch</td><td>Vorwert; kleine Nieren im Ultraschall: chronisch</td></tr>
<tr><td>CRP hoch</td><td>Bakterien</td><td>Operation, Rheuma, Tumor</td><td>Klinik, PCT, Verlauf</td></tr>
<tr><td>Hämatokrit hoch</td><td>zu viele Erythrozyten</td><td>zu wenig Plasma (Exsikkose)</td><td>nach Flüssigkeit wieder normal: Exsikkose</td></tr>
<tr><td>Glukose niedrig</td><td>echte Hypoglykämie</td><td>Röhrchen stand zu lange</td><td>Symptome, sofort Schnelltest am Finger</td></tr></table>
<p class="kt"><b>Merke:</b> Einen Messfehler darf man erst annehmen, wenn der Patient gesehen und die Gefahr ausgeschlossen ist – nie umgekehrt.</p>` },
    { h: '9. Therapie', html: `<p>Man behandelt nicht die Zahl, sondern den Patienten. Diese Werte dulden aber keinen Aufschub:</p>
<table><tr><th>Befund</th><th>Erste Maßnahme</th><th>Achten auf</th></tr>
<tr><td>Kalium ab 6,5 mmol/l oder EKG verändert</td><td>Monitor; Calciumgluconat 10 % 30 ml über 10 Minuten i. v., dann Insulin mit Glukose</td><td>Vorsicht unter Digitalis; Blutzucker</td></tr>
<tr><td>Glukose unter 70 mg/dl</td><td>wach: 20 g Traubenzucker; bewusstlos: 50 ml Glukose 40 % i. v.</td><td>Zugang muss sicher liegen; Kontrolle nach i. v.-Gabe nach 5, nach Traubenzucker nach 15 Minuten</td></tr>
<tr><td>Natrium niedrig mit Krampfanfall</td><td>150 ml NaCl 3 % über 20 Minuten i. v.</td><td>höchstens 10 mmol/l Anstieg in 24 Stunden</td></tr>
<tr><td>Hb unter 7 g/dl</td><td>Blutung suchen, in der Regel transfundieren</td><td>Aufklärung, Bedside-Test, Überwachung</td></tr>
<tr><td>INR hoch und Blutung</td><td>Prothrombinkomplex (PPSB) plus Vitamin K i. v.</td><td>Thrombosegefahr; Oberarzt vorher</td></tr>
<tr><td>Laktat über 2 mmol/l und Infekt</td><td>Blutkulturen, Antibiotikum, Volumen</td><td>Laktat kontrollieren</td></tr></table>
<p>Die vollständigen Schemata stehen in den Themen Elektrolyte, Diabetes, Transfusion, Antikoagulation und Sepsis.</p>
<p class="kt"><b>Merke:</b> Kalium ab 6,5 mmol/l oder EKG-Veränderung: zuerst das Herz mit Calcium schützen. Die Kontrollprobe läuft parallel, sie verzögert nichts.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anordnen:</b> Sie fordern im Krankenhausinformationssystem (KIS) an: Routine, eilig oder Notfall. Das System druckt die Etiketten.</li>
<li><b>Abnehmen:</b> oft morgens vor der Visite durch Pflege, Medizinische Fachangestellte oder Studierende. Der Arzt darf das delegieren, bleibt aber für die Anordnung verantwortlich.</li>
<li><b>Transport:</b> rasch und ohne Kühlung, wenn nichts anderes gilt. Kälte lässt Kalium aus den Zellen treten.</li>
<li><b>Ansehen:</b> am selben Tag jeden angeforderten Wert, mit Vorwert. Abends übergeben Sie offene Befunde an den Dienst.</li>
<li><b>Anruf aus dem Labor:</b> Name, Wert und Uhrzeit wiederholen, notieren, sofort zum Patienten.</li>
<li><b>Dokumentieren:</b> „14:10 Uhr telefonisch Kalium 6,4 mmol/l, Probe hämolytisch. EKG unauffällig. Kontrolle Blutgasanalyse 4,3.“</li>
<li><b>Arztbrief:</b> nur wichtige Werte mit Verlauf und klare Bitte: „Kontrolle von Kreatinin und Kalium in einer Woche.“</li></ol>
<p><b>Besondere Zustimmung:</b> Ein HIV-Test braucht das Einverständnis des Patienten. Für Gentests verlangt das Gendiagnostikgesetz Aufklärung und schriftliche Einwilligung.</p>
<p><b>Patientengerecht:</b> „Ihre Leberwerte sind erhöht. Das heißt, die Leber ist gereizt. Warum, klären wir jetzt mit einem Ultraschall.“</p>
<p class="kt"><b>Merke:</b> Wer einen Wert anfordert, muss ihn ansehen und handeln. Ein übersehener Befund ist ein Behandlungsfehler.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Patient wird bei der Abnahme blass und schwitzt:</b> Nadel raus, flach hinlegen, Beine hoch, Puls und Blutdruck messen. Meist ist es eine harmlose vasovagale Synkope.</li>
<li><b>Hellrotes, pulsierendes Blut:</b> Arterie getroffen. Nadel entfernen, mindestens 5 Minuten fest drücken, unter Blutverdünnern länger.</li>
<li><b>Blitzartiger Schmerz bis in die Finger:</b> Nerv berührt. Sofort beenden, dokumentieren, kontrollieren.</li>
<li><b>Sie stechen sich selbst:</b> bluten lassen, desinfizieren, sofort zum Durchgangsarzt. Er entscheidet über HIV-Prophylaxe, am besten innerhalb von 2 Stunden.</li></ul>
<p class="kt"><b>Merke:</b> Oberarzt sofort informieren bei Kalium ab 6,5, Hb-Abfall mit Kreislaufproblemen, neuen Blasten oder Fragmentozyten im Ausstrich und steigendem Laktat.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Der Prüfer legt einen Laborzettel hin. So antworten Sie:</p>
<ol><li>„Auffällig sind …“ – nur Abweichungen nennen, die gefährlichste zuerst.</li>
<li>Muster bilden: „Das passt zu einer Cholestase.“</li>
<li>Verdacht und zwei Differenzialdiagnosen.</li>
<li>Fehlende Werte und nächste Untersuchung.</li>
<li>Sofortmaßnahme, falls nötig.</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Kreatinin normal, also Niere gesund?“ → Nein. Alter, Muskelmasse und eGFR beachten.</li>
<li>„CRP normal, also keine Sepsis?“ → Nein, es hinkt hinterher.</li>
<li>„Lipase 3000, also schwere Pankreatitis?“ → Nein, die Höhe sagt nichts über die Schwere.</li>
<li>„Großes Blutbild?“ → Kleines Blutbild plus Differenzialblutbild.</li></ul>
<p class="kt"><b>Merke:</b> Der Satz, den Prüfer hören wollen: „Ich beurteile den Wert zusammen mit Klinik und Vorwert und kontrolliere ihn, wenn er nicht passt.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ALT / AST</dt><dd>Alanin- / Aspartat-Aminotransferase (GPT / GOT)</dd><dt>AP</dt><dd>alkalische Phosphatase</dd><dt>aPTT</dt><dd>aktivierte partielle Thromboplastinzeit</dd><dt>β-hCG</dt><dd>humanes Choriongonadotropin</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>EDTA</dt><dd>Ethylendiamintetraessigsäure</dd><dt>eGFR</dt><dd>geschätzte glomeruläre Filtrationsrate</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>γ-GT</dt><dd>Gamma-Glutamyl-Transferase</dd><dt>GLDH</dt><dd>Glutamat-Dehydrogenase</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>INR</dt><dd>International Normalized Ratio</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>MCV</dt><dd>mittleres Erythrozytenvolumen</dd><dt>PCT</dt><dd>Procalcitonin</dd><dt>PPSB</dt><dd>Prothrombinkomplex-Konzentrat</dd></dl>` }
  ],
  summary: [
    { h: 'Grundlagen und Präanalytik', points: [
      'Referenzbereiche sind methoden- und laborabhängig: immer den Referenzbereich auf dem Befund lesen; Werte unten sind Richtwerte für Erwachsene',
      'Häufigste Fehlerquelle ist die Präanalytik: Stauung höchstens ca. 1 Minute, kein „Pumpen“ mit der Faust, Röhrchen richtig füllen (Citrat exakt 1 : 9 für die Gerinnung)',
      'Hämolyse erhöht falsch Kalium, LDH, AST und freies Hämoglobin; zu lange Lagerung von Vollblut erhöht Kalium und senkt Glukose',
      'Röhrchen nach Zweck: EDTA (Blutbild, HbA1c), Citrat (Quick/INR, aPTT, D-Dimer), Serum (klinische Chemie), Fluorid/Glykolyse-Hemmer (Glukose, Laktat), Blutkulturen zuerst abnehmen',
      'Blutkultur-Technik: Haut desinfizieren, Einwirkzeit abwarten, danach nicht mehr tasten; Gummiseptum der Flaschen desinfizieren; je ca. 10 ml in aerobe und anaerobe Flasche (mit Butterfly zuerst aerob, damit keine Luft in die anaerobe gelangt); nicht über liegende Katheter – außer bei Verdacht auf Katheterinfektion (dann zusätzlich peripher); Anzahl der Paare und Zeitpunkt siehe Sepsis',
      'Qualitätssicherung nach RiliBÄK: interne Kontrollen (auch bei patientennahen Geräten wie BGA- oder Blutzuckergerät) und externe Ringversuche'
    ] },
    { h: 'Leberwerte', points: [
      'Leberzellschaden: ALT (GPT, leberspezifischer, zytoplasmatisch) und AST (GOT, auch Herz- und Skelettmuskel, z. T. mitochondrial); Richtwerte ca. < 35 (Frauen) bzw. < 50 U/l (Männer)',
      'De-Ritis-Quotient AST/ALT: < 1 bei leichter Schädigung (z. B. Virushepatitis), > 1 bei schwerer/nekrotischer Schädigung, alkoholischer Leberkrankheit, Zirrhose; isolierte AST-Erhöhung → an Muskel/Herz/Hämolyse denken',
      'GLDH (rein mitochondrial): schwere Zellnekrose, z. B. Schockleber, Knollenblätterpilz (α-Amanitin), Paracetamol',
      'Cholestase: AP (auch Knochen – Wachstum, Metastasen, M. Paget), γ-GT (empfindlich, auch Alkohol und Enzyminduktion), konjugiertes (direktes) Bilirubin',
      'Synthese: Quick/INR (reagiert innerhalb von Tagen, bester Akutparameter), Albumin (Halbwertszeit ca. 3 Wochen, auch erniedrigt bei Entzündung, Eiweißverlust, Mangelernährung), Cholinesterase'
    ] },
    { h: 'Bilirubin', points: [
      'Unkonjugiertes (indirektes) Bilirubin: wasserunlöslich, an Albumin gebunden; in der Leber durch Glukuronidierung konjugiert → wasserlöslich, Ausscheidung über die Galle',
      'Prähepatisch (indirektes ↑): Hämolyse, große Hämatome, ineffektive Erythropoese; Konjugationsstörung: Morbus Gilbert-Meulengracht (harmlos, Anstieg bei Fasten/Infekt), Crigler-Najjar',
      'Intrahepatisch: Hepatitis, Zirrhose, Medikamente – meist beide Fraktionen erhöht',
      'Posthepatisch (direktes ↑ mit AP, γ-GT): Choledocholithiasis, Pankreaskopf- oder Gallengangskarzinom; dazu heller Stuhl, dunkler Urin, Juckreiz',
      'Gesamtbilirubin Richtwert < ca. 1,1 mg/dl; sichtbarer Ikterus der Skleren ab ca. 2 mg/dl'
    ] },
    { h: 'Niere und Harnsäure', points: [
      'Kreatinin hängt von Muskelmasse ab und steigt erst, wenn die GFR um etwa die Hälfte gefallen ist („kreatininblinder Bereich“); 1 mg/dl ≈ 88,4 µmol/l',
      'eGFR aus Kreatinin (CKD-EPI-Formel) für Stadieneinteilung (G1–G5) und Medikamentendosierung; Cystatin C ist muskelmasseunabhängig (sinnvoll bei Kachexie, Amputation, Sarkopenie), wird aber durch Glukokortikoide und Schilddrüsenfunktion beeinflusst',
      'Harnstoff steigt auch bei Exsikkose, Katabolie, GI-Blutung und hoher Eiweißzufuhr – allein kein guter Nierenfunktionsparameter',
      'Harnsäure (Purinabbau) ↑: Niereninsuffizienz, Zellzerfall (Tumorlyse), Diuretika, Gicht; ↓ unter Allopurinol/Febuxostat bzw. Rasburicase',
      'Albuminurie (Albumin-Kreatinin-Quotient im Urin) gehört nach KDIGO zur Einteilung der chronischen Nierenkrankheit (A1–A3)',
      'Grenzen der eGFR: beim akuten Nierenversagen ungültig (Kreatinin hinkt hinterher, kein Gleichgewicht), bei sehr wenig oder sehr viel Muskelmasse falsch; dann Kreatinin-Clearance im 24-h-Sammelurin oder Cystatin C. Urinstatus, Sediment und Zylinder siehe Urindiagnostik'
    ] },
    { h: 'Pankreas, Entzündung, Herz', points: [
      'Lipase ist spezifischer als Amylase; Diagnose der akuten Pankreatitis (S3): typischer Schmerz + Lipase > 3-fach der Norm (oder Bildgebung); die Höhe sagt nichts über den Schweregrad',
      'Amylase ↑ auch bei Parotitis, Niereninsuffizienz, Makroamylasämie; beide Enzyme ↑ bei Niereninsuffizienz',
      'CRP: Akute-Phase-Protein der Leber (IL-6-vermittelt), Anstieg nach ca. 6–12 h, Maximum nach ca. 48 h; PCT spricht eher für bakterielle Infektion und hilft, Antibiotika zu beenden; BSG langsam und unspezifisch',
      'Hochsensitives Troponin: Herzmuskelschaden; beim Verdacht auf NSTEMI 0/1-h- oder 0/2-h-Algorithmus nach ESC; Erhöhung auch bei Lungenembolie, Myokarditis, Sepsis, Niereninsuffizienz',
      'D-Dimer: hoher negativer Vorhersagewert bei niedriger/mittlerer klinischer Wahrscheinlichkeit (TVT, Lungenembolie); ab 50 Jahren altersadjustierter Grenzwert (Alter × 10 µg/l)'
    ] },
    { h: 'Elektrolyte und Blutgasanalyse', points: [
      'Chlorid (ca. 98–106 mmol/l): Hypochlorämie bei Erbrechen/Magensaftverlust und Diuretika (mit metabolischer Alkalose); Hyperchlorämie bei Kochsalzinfusion, renal-tubulärer Azidose und Durchfall (Azidose mit normaler Anionenlücke)',
      'Anionenlücke = Na⁺ − (Cl⁻ + HCO₃⁻), normal ca. 8–12 mmol/l; erhöht bei Laktat-, Ketoazidose, Urämie, Intoxikationen (Methanol, Ethylenglykol, Salicylate)',
      'Magnesium (ca. 0,7–1,05 mmol/l bzw. 1,8–2,6 mg/dl): Mangel → Tetanie, Rhythmusstörungen, QT-Verlängerung, Torsade de pointes, therapierefraktäre Hypokaliämie; Überschuss (Niereninsuffizienz) → Hyporeflexie, Muskelschwäche, Bradykardie, AV-Block',
      'Phosphat ↑ bei Niereninsuffizienz, Hypoparathyreoidismus, Tumorlyse; ↓ bei Refeeding-Syndrom, Alkoholismus, Malabsorption, Vitamin-D-Mangel, Hyperparathyreoidismus',
      'BGA arteriell (Normwerte): pH 7,35–7,45; pCO₂ 35–45 mmHg; HCO₃⁻ 22–26 mmol/l; Base Excess ± 2 mmol/l; pO₂ ca. 75–100 mmHg (altersabhängig); SaO₂ > ca. 95 %'
    ] },
    { h: 'Blutbild und Prüfungsfallen', points: [
      'Kleines Blutbild: Hb, Hämatokrit, Erythrozyten, MCV, MCH, MCHC, Leukozyten, Thrombozyten; Differenzialblutbild: Neutrophile, Lymphozyten, Monozyten, Eosinophile, Basophile (Linksverschiebung = vermehrt Stabkernige); großes Blutbild = kleines + Differenzialblutbild',
      'Maschinelle Differenzierung reicht meist; manueller Blutausstrich bei Auffälligkeiten: Blasten (Leukämie), Fragmentozyten (thrombotische Mikroangiopathie), Megaloblasten, Malaria-Plasmodien',
      'Coombs-Test: direkt = Antikörper bereits auf den Erythrozyten (Autoimmunhämolyse, Transfusionsreaktion, Morbus haemolyticus neonatorum); indirekt = freie Antikörper im Serum (Antikörpersuchtest vor Transfusion, Schwangerschaft); positiv = Agglutination',
      'Prüfungsrelevante Referenzwerte (Erwachsene, IMPP-Tabelle): Natrium 135–145, Kalium 3,5–5,0 (IMPP-Tabelle 3,6–5,2), Kalzium gesamt 2,2–2,65 mmol/l; Glukose nüchtern < 100 mg/dl; HbA1c 4–6 %; Leukozyten 4000–10 000/µl; Thrombozyten 150–400/nl; Quick 70–130 %; aPTT ca. 26–36 s; D-Dimer < 0,5 mg/l; hs-Troponin T < 14 ng/l; Laktat < 2 mmol/l (je nach Labor < 1,7)',
      'Hämatokrit ↑ bei Exsikkose (relativ) und Polyglobulie/Polycythaemia vera; ↓ bei Anämie und Überwässerung',
      'Anämie über MCV einordnen: mikrozytär (Eisenmangel, Thalassämie), normozytär (Blutung, Hämolyse, renal, Entzündung), makrozytär (Vitamin B12/Folsäure, Alkohol, MDS)',
      'Ein einzelner Laborwert ist nie eine Diagnose: immer mit Klinik, Verlauf und Vorwert interpretieren; unplausible Werte (z. B. Kalium 7 ohne EKG-Veränderung bei hämolytischer Probe) kontrollieren',
      'β-hCG vor Röntgen, CT, bestimmten Medikamenten und Operationen bei Frauen im gebärfähigen Alter; bei Unterbauchschmerz immer an Extrauteringravidität denken'
    ] }
  ],
  updates: [
    { text: 'Die Quelle nennt bei „Chlorid erniedrigt“ die metabolische Azidose als Ursache. Richtig ist: Hypochlorämie geht typischerweise mit metabolischer Alkalose (Erbrechen, Diuretika) einher; Azidosen mit normaler Anionenlücke sind hyperchlorämisch.', ref: 'Physiologie des Säure-Basen-Haushalts' },
    { text: 'Das Lehrbuch KP nennt für die CKD-EPI-Formel noch den Faktor Hauttyp/Ethnie. Die aktuelle CKD-EPI-Gleichung von 2021 kommt ohne diesen Faktor aus (nur Kreatinin, Alter, Geschlecht; ggf. mit Cystatin C) und wird von KDIGO empfohlen.', ref: 'KDIGO-Leitlinie CKD 2024' },
    { text: 'Im Lehrbuch KP steht beim indirekten Coombs-Test, ein positiver Test zeige eine „Antikoagulation“ – gemeint ist eine Agglutination (Verklumpung) der Erythrozyten.', ref: 'Druckfehler der Quelle' },
    { text: 'Für die Diagnose der akuten Pankreatitis gilt die Lipase (> 3-fach der Norm) als Labormarker der Wahl; die Amylase ist entbehrlich.', ref: 'S3-Leitlinie Pankreatitis (DGVS 2021)' },
    { text: 'Das Lehrbuch KP nennt Procalcitonin den sensitivsten Wert bei bakteriellen Infektionen. PCT ist kein Suchtest: Ein normaler Wert schließt eine bakterielle Infektion nicht aus. Sein Hauptnutzen ist, eine Antibiotikatherapie früher zu beenden.', ref: 'S3-Leitlinie Sepsis (DSG 2025)' }
  ],
  bilder: [
    {titel: "Welches Röhrchen wofür?", abschnitt: "2. Grundlagen", text: "Jedes Röhrchen enthält einen anderen Zusatz. EDTA hält die Blutzellen heil. Citrat stoppt die Gerinnung, darum muss es genau bis zur roten Marke gefüllt sein. Im Serumröhrchen gerinnt das Blut zuerst. Fluorid verhindert, dass die Zellen den Zucker verbrauchen.", svg: "<svg viewBox=\"0 0 452 212\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fp\" x=\"38\" y=\"24\" width=\"40\" height=\"16\"/><path class=\"ln\" d=\"M38 24 h40 v16 h-40 Z\"/><path class=\"fa\" d=\"M43 62 V112 Q58 134 73 112 V62 Z\"/><path class=\"ac\" d=\"M43 40 V112 Q58 134 73 112 V40\" style=\"stroke-width:3\"/><text x=\"58\" y=\"16\" text-anchor=\"middle\" class=\"b tac\">EDTA</text><text x=\"58\" y=\"148\" text-anchor=\"middle\" class=\"sm b\">Blutbild, HbA1c</text><text x=\"58\" y=\"164\" text-anchor=\"middle\" class=\"sm\">Zellen bleiben</text><text x=\"58\" y=\"178\" text-anchor=\"middle\" class=\"sm\">heil</text><rect class=\"fp\" x=\"150\" y=\"24\" width=\"40\" height=\"16\"/><path class=\"ln\" d=\"M150 24 h40 v16 h-40 Z\"/><path class=\"fok\" d=\"M155 62 V112 Q170 134 185 112 V62 Z\"/><path class=\"ok\" d=\"M155 40 V112 Q170 134 185 112 V40\" style=\"stroke-width:3\"/><path class=\"bad dash\" d=\"M146 62 H194\" style=\"stroke-width:3\"/><text x=\"170\" y=\"16\" text-anchor=\"middle\" class=\"b tok\">Citrat</text><text x=\"170\" y=\"148\" text-anchor=\"middle\" class=\"sm b\">INR, aPTT, D-Dimer</text><text x=\"170\" y=\"164\" text-anchor=\"middle\" class=\"sm\">genau bis zur</text><text x=\"170\" y=\"178\" text-anchor=\"middle\" class=\"sm\">Marke füllen</text><rect class=\"fp\" x=\"262\" y=\"24\" width=\"40\" height=\"16\"/><path class=\"ln\" d=\"M262 24 h40 v16 h-40 Z\"/><path class=\"fbad\" d=\"M267 62 V112 Q282 134 297 112 V62 Z\"/><path class=\"bad\" d=\"M267 40 V112 Q282 134 297 112 V40\" style=\"stroke-width:3\"/><text x=\"282\" y=\"16\" text-anchor=\"middle\" class=\"b tbad\">Serum</text><text x=\"282\" y=\"148\" text-anchor=\"middle\" class=\"sm b\">Niere, Leber, CRP,</text><text x=\"282\" y=\"164\" text-anchor=\"middle\" class=\"sm\">Elektrolyte; Blut</text><text x=\"282\" y=\"178\" text-anchor=\"middle\" class=\"sm\">gerinnt zuerst</text><rect class=\"fp\" x=\"374\" y=\"24\" width=\"40\" height=\"16\"/><path class=\"ln\" d=\"M374 24 h40 v16 h-40 Z\"/><path class=\"fwarn\" d=\"M379 62 V112 Q394 134 409 112 V62 Z\"/><path class=\"warn\" d=\"M379 40 V112 Q394 134 409 112 V40\" style=\"stroke-width:3\"/><text x=\"394\" y=\"16\" text-anchor=\"middle\" class=\"b twarn\">Fluorid</text><text x=\"394\" y=\"148\" text-anchor=\"middle\" class=\"sm b\">Glukose, Laktat</text><text x=\"394\" y=\"164\" text-anchor=\"middle\" class=\"sm\">Zellen verbrauchen</text><text x=\"394\" y=\"178\" text-anchor=\"middle\" class=\"sm\">keinen Zucker</text><text x=\"226\" y=\"202\" text-anchor=\"middle\" class=\"sm tmut\">Die Kappenfarbe hängt vom Hersteller ab. Merken Sie sich den Zusatz.</text></svg>"},
    {titel: "Warum Kreatinin spät steigt", abschnitt: "3. Krankheitsverständnis", text: "Nach rechts wird die Niere schlechter. Die rote Kurve bleibt lange flach im grünen Bereich: Gesunde Nephrone springen ein. Erst wenn etwa die Hälfte der Leistung fehlt, steigt sie deutlich. Ein normaler Wert beweist also keine gesunde Niere. Die Kurve ist ein vereinfachtes Beispiel.", svg: "<svg viewBox=\"0 0 440 222\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"6\" y=\"18\" text-anchor=\"start\" class=\"sm\">Kreatinin (mg/dl)</text><rect class=\"fok\" x=\"50\" y=\"158\" width=\"350\" height=\"22\"/><path class=\"ln\" d=\"M50 26 V180 H410\"/><path class=\"ln\" d=\"M45 180 H50\"/><text x=\"41\" y=\"184\" text-anchor=\"end\" class=\"sm\">0</text><path class=\"ln\" d=\"M45 144 H50\"/><text x=\"41\" y=\"148\" text-anchor=\"end\" class=\"sm\">2</text><path class=\"ln\" d=\"M45 108 H50\"/><text x=\"41\" y=\"112\" text-anchor=\"end\" class=\"sm\">4</text><path class=\"ln\" d=\"M45 72 H50\"/><text x=\"41\" y=\"76\" text-anchor=\"end\" class=\"sm\">6</text><path class=\"ln\" d=\"M45 36 H50\"/><text x=\"41\" y=\"40\" text-anchor=\"end\" class=\"sm\">8</text><path class=\"bad\" d=\"M50 167 L56 167 L62 167 L69 167 L75 166 L81 166 L87 166 L93 166 L100 165 L106 165 L112 165 L118 165 L124 164 L131 164 L137 164 L143 163 L149 163 L155 162 L162 162 L168 162 L174 161 L180 161 L186 160 L193 160 L199 159 L205 158 L211 158 L217 157 L224 156 L230 156 L236 155 L242 154 L248 153 L255 152 L261 151 L267 150 L273 148 L279 147 L286 146 L292 144 L298 142 L304 140 L310 138 L317 136 L323 133 L329 130 L335 126 L341 122 L348 117 L354 111 L360 104 L366 96 L372 86 L379 72 L385 54 L391 36\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M50 180 H410\"/><path class=\"ln\" d=\"M50 180 v6\"/><text x=\"50\" y=\"199\" text-anchor=\"middle\" class=\"sm\">120</text><path class=\"ln\" d=\"M143 180 v6\"/><text x=\"143\" y=\"199\" text-anchor=\"middle\" class=\"sm\">90</text><path class=\"ln\" d=\"M236 180 v6\"/><text x=\"236\" y=\"199\" text-anchor=\"middle\" class=\"sm\">60</text><path class=\"ln\" d=\"M329 180 v6\"/><text x=\"329\" y=\"199\" text-anchor=\"middle\" class=\"sm\">30</text><path class=\"ln\" d=\"M376 180 v6\"/><text x=\"376\" y=\"199\" text-anchor=\"middle\" class=\"sm\">15</text><text x=\"230\" y=\"215\" text-anchor=\"middle\" class=\"sm tmut\">Filterleistung (ml/min), nach rechts schlechter</text><path class=\"mut dash\" d=\"M236 60 V180\"/><text x=\"236\" y=\"52\" text-anchor=\"middle\" class=\"sm b\">Hälfte verloren</text><text x=\"62\" y=\"152\" text-anchor=\"start\" class=\"sm b tok\">Wert noch normal</text><text x=\"341\" y=\"76\" text-anchor=\"end\" class=\"sm b tbad\">steigt steil</text></svg>"}
  ],
  notes: {
    'Referenzbereiche': 'Bereich, in dem etwa 95 % der gesunden Menschen liegen. 5 % der Gesunden liegen also außerhalb. Ein leicht abweichender Wert ist darum nicht automatisch krank.',
    'Präanalytik': 'Alles, was vor der Messung passiert: Vorbereitung des Patienten, Blutabnahme, Röhrchen, Beschriftung, Transport. Hier entstehen die meisten Fehler, und hier bist du als Stationsarzt selbst verantwortlich.',
    'Stauung': 'Der Stauschlauch am Arm lässt das Blut in den Venen stehen. Dauert das zu lange, tritt Wasser aus und Zellen geben Stoffe ab. Kalium und Eiweiße werden falsch hoch gemessen.',
    'Hämolyse': 'Zerfall roter Blutkörperchen, im Körper als Krankheit oder erst im Röhrchen durch schlechte Abnahme. Im Röhrchen treten Kalium, LDH und AST aus den Zellen aus. Das Labor meldet dann „Probe hämolytisch“.',
    'EDTA': 'Ethylendiamintetraessigsäure: Zusatz im Blutbild-Röhrchen. Er bindet Kalzium, darum gerinnt das Blut nicht und die Zellen bleiben erhalten. Kalzium und Kalium darf man daraus nicht bestimmen.',
    'Citrat': 'Zusatz im Gerinnungsröhrchen. Er bindet Kalzium und stoppt die Gerinnung, bis das Labor wieder Kalzium zugibt. Das klappt nur, wenn das Röhrchen genau bis zur Marke gefüllt ist.',
    'Serum': 'Flüssiger Teil des Blutes nach der Gerinnung, ohne Zellen und Fibrinogen. Daraus misst man die klinische Chemie wie Kreatinin, Leberwerte und Elektrolyte.',
    'HbA1c': 'Anteil des Hämoglobins, an den Zucker gebunden ist. Er zeigt den mittleren Blutzucker der letzten 8–12 Wochen, weil Erythrozyten rund 120 Tage leben. Bei Hämolyse oder nach Transfusion ist er unzuverlässig.',
    'Quick': 'Gerinnungstest in Prozent der Norm (Thromboplastinzeit). Er zeigt die Vitamin-K-abhängigen Faktoren aus der Leber. Niedriger Quick = langsame Gerinnung. Bei Gesunden liegt er über 70 %.',
    'INR': 'International Normalized Ratio: weltweit vergleichbare Form des Quick-Werts, normal um 1. Je höher, desto langsamer gerinnt das Blut. Unter Phenprocoumon (Marcumar) ist das Ziel meist 2–3.',
    'aPTT': 'Aktivierte partielle Thromboplastinzeit: prüft den intrinsischen Teil der Gerinnung. Verlängert bei Hämophilie und unter unfraktioniertem Heparin, dessen Dosis man damit steuert.',
    'Butterfly': 'Dünne Nadel mit zwei „Flügeln“ und Schlauch, gut für schwierige Venen. Im Schlauch ist Luft, sie kommt zuerst in die Flasche. Darum zuerst die aerobe Flasche füllen.',
    'aerobe und anaerobe Flasche': 'Aerob = mit Sauerstoff, anaerob = ohne Sauerstoff. Verschiedene Bakterien wachsen nur in einer der beiden Umgebungen. Beide zusammen sind ein „Paar“.',
    'RiliBÄK': 'Richtlinie der Bundesärztekammer zur Qualitätssicherung im Labor. Sie gilt auch auf Station: Das Blutzucker- und das BGA-Gerät brauchen regelmäßige Kontrollmessungen.',
    'Ringversuche': 'Eine zentrale Stelle schickt vielen Laboren dieselbe Probe. Jedes Labor misst sie, die Ergebnisse werden verglichen. So fallen systematische Messfehler auf.',
    'BGA': 'Blutgasanalyse: misst in wenigen Minuten pH, pCO₂, pO₂, Bikarbonat und meist auch Laktat, Kalium, Hb und Glukose. Das Gerät steht oft in Notaufnahme und Intensivstation.',
    'ALT': 'Alanin-Aminotransferase, in Deutschland oft GPT genannt. Das Enzym kommt vor allem aus Leberzellen. Ist es erhöht, sind Leberzellen geschädigt.',
    'GPT': 'Glutamat-Pyruvat-Transaminase: älterer, in deutschen Kliniken noch üblicher Name für ALT.',
    'AST': 'Aspartat-Aminotransferase, in Deutschland oft GOT genannt. Sie kommt aus Leber, Herz, Muskel und Erythrozyten. Allein erhöht beweist sie darum keinen Leberschaden.',
    'GOT': 'Glutamat-Oxalacetat-Transaminase: älterer, noch üblicher Name für AST.',
    'De-Ritis-Quotient': 'AST geteilt durch ALT. AST sitzt zum Teil tief in den Mitochondrien. Bei schwerer Schädigung tritt auch dieser Teil aus, der Quotient steigt über 1.',
    'GLDH': 'Glutamat-Dehydrogenase: sitzt nur in den Mitochondrien der Leberzellen. Ein starker Anstieg heißt, dass Zellen ganz zugrunde gehen und nicht nur gereizt sind.',
    'Schockleber': 'Die Leber bekommt im Schock zu wenig Blut und Sauerstoff, viele Zellen sterben. Transaminasen, GLDH und LDH steigen in 1–2 Tagen stark an. Behandelt wird die Ursache des Schocks.',
    'α-Amanitin': 'Gift des Knollenblätterpilzes. Es hemmt die RNA-Polymerase II, die Leberzelle kann keine Eiweiße mehr herstellen. Tückisch: erst Durchfall, dann scheinbare Besserung, dann Leberversagen.',
    'Cholestase': 'Stau der Galle, entweder schon in der Leber oder durch ein Hindernis im Gallengang. Zeichen: Gelbsucht, Juckreiz, dunkler Urin, heller Stuhl. Nächster Schritt ist der Ultraschall.',
    'AP': 'Alkalische Phosphatase: Enzym aus Gallengängen und Knochen. Hilfe zur Unterscheidung: Ist auch die γ-GT erhöht, kommt sie eher aus der Leber, bei normaler γ-GT eher aus dem Knochen.',
    'γ-GT': 'Gamma-Glutamyl-Transferase: sehr empfindlicher Wert für Gallestau und Leber. Sie steigt auch durch Alkohol und manche Medikamente. Allein erhöht ist sie wenig aussagekräftig.',
    'Enzyminduktion': 'Medikamente wie Phenytoin, Carbamazepin oder Rifampicin regen die Leber an, mehr Enzyme zu bilden. Die γ-GT steigt dann, ohne dass die Leber krank sein muss.',
    'Cholinesterase': 'Enzym, das die Leber herstellt. Ein niedriger Wert zeigt schlechte Leberleistung. Er fällt auch bei Vergiftung mit Organophosphaten (Pflanzenschutzmittel).',
    'Glukuronidierung': 'Die Leber hängt Glukuronsäure an das Bilirubin. Dadurch wird es wasserlöslich und kann in die Galle. Dieses Bilirubin heißt konjugiert oder „direkt“.',
    'Morbus Gilbert-Meulengracht': 'Häufige, harmlose Erbvariante: Das Enzym für die Konjugation arbeitet langsamer. Bei Fasten, Stress oder Infekt werden die Augen leicht gelb. Wichtig ist, den Patienten zu beruhigen.',
    'Crigler-Najjar': 'Sehr seltene, schwere Erbkrankheit: Das Enzym für die Konjugation fehlt fast oder ganz. Bilirubin kann schon beim Neugeborenen das Gehirn schädigen.',
    'ineffektive Erythropoese': 'Das Knochenmark bildet Vorstufen roter Zellen, die aber schon dort zerfallen, z. B. bei B12-Mangel oder Thalassämie. Dabei entsteht Bilirubin wie bei einer Hämolyse.',
    'Posthepatisch': 'Das Problem liegt hinter der Leber: Die Galle kann nicht abfließen, z. B. durch Stein oder Tumor. Bilirubin geht in den Urin (dunkel) und fehlt im Darm (heller Stuhl).',
    'DHC': 'Ductus hepatocholedochus: großer Gallengang von der Leber zum Darm. Ist er im Ultraschall erweitert, gibt es weiter unten ein Hindernis.',
    'kreatininblinder Bereich': 'Phase, in der die Niere schon viel Leistung verloren hat, das Kreatinin aber noch normal ist. Ein normales Kreatinin beweist also keine gesunde Niere, besonders bei alten Menschen mit wenig Muskeln.',
    'GFR': 'Glomeruläre Filtrationsrate: wie viel Milliliter die Nieren pro Minute filtern. Bei jungen Gesunden etwa 90–120. Das wichtigste Maß der Nierenfunktion.',
    'eGFR': 'Geschätzte (estimated) GFR, berechnet aus Kreatinin, Alter und Geschlecht. Auf Station schaut man sie vor jeder Dosierung und vor Kontrastmittel an. Sie gilt nur, wenn das Kreatinin stabil ist.',
    'CKD-EPI': 'Name der heute empfohlenen Formel für die eGFR (Chronic Kidney Disease Epidemiology Collaboration). Das Labor rechnet sie meist automatisch aus.',
    'Cystatin C': 'Kleines Eiweiß, das fast alle Körperzellen gleichmäßig bilden und die Niere filtert. Es hängt kaum von Muskeln ab. Darum hilft es bei sehr dünnen oder muskulösen Patienten.',
    'KDIGO': 'Kidney Disease: Improving Global Outcomes, internationale Leitliniengruppe für Nierenkrankheiten. Von ihr stammen die Stadien G1–G5 (Filtration) und A1–A3 (Albumin im Urin).',
    'Katabolie': 'Der Körper baut eigenes Eiweiß ab, z. B. bei schwerer Krankheit oder Hunger. Dabei entsteht mehr Harnstoff.',
    'GI-Blutung': 'Gastrointestinale Blutung, also Blutung im Magen-Darm-Trakt. Bei einer oberen Blutung wird das Blut im Darm wie Eiweiß verdaut, der Harnstoff steigt. Das ist ein nützlicher Hinweis.',
    'Tumorlyse': 'Viele Tumorzellen zerfallen gleichzeitig, meist nach Beginn der Chemotherapie. Kalium, Phosphat und Harnsäure steigen, Kalzium fällt. Es drohen Nierenversagen und Rhythmusstörungen.',
    'Rasburicase': 'Enzym als Infusion, das Harnsäure direkt abbaut. Man gibt es bei hohem Risiko für eine Tumorlyse. Nicht bei G6PD-Mangel, sonst droht eine Hämolyse.',
    'Kreatinin-Clearance': 'Misst die Nierenleistung aus Urin und Blut statt mit einer Formel. Der Patient sammelt 24 Stunden lang allen Urin. Vergessene Portionen verfälschen das Ergebnis.',
    'Makroamylasämie': 'Amylase ist an große Eiweiße gebunden und passt nicht durch den Nierenfilter. Der Wert ist dauerhaft hoch, der Patient aber gesund.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er hinkt der Krankheit um Stunden hinterher. Ein normales CRP ganz am Anfang schließt eine Infektion nicht aus.',
    'Akute-Phase-Protein': 'Eiweiß, das die Leber bei jeder Entzündung vermehrt bildet, egal ob durch Bakterien, Operation, Tumor oder Rheuma.',
    'PCT': 'Procalcitonin: steigt vor allem bei bakterieller Infektion und Sepsis, wenig bei Viren. Fällt es unter Therapie deutlich, kann man Antibiotika früher beenden.',
    'BSG': 'Blutsenkungsgeschwindigkeit: wie weit rote Zellen im Röhrchen in einer Stunde absinken. Sie reagiert träge. Nützlich z. B. bei Riesenzellarteriitis und Polymyalgia rheumatica.',
    'NSTEMI': 'Herzinfarkt ohne ST-Hebung im EKG. Man erkennt ihn erst am Troponin: Der Wert ist erhöht und ändert sich bei der zweiten Messung.',
    '0/1-h- oder 0/2-h-Algorithmus': 'Troponin wird sofort und nach 1 oder 2 Stunden gemessen. Entscheidend sind die Höhe und die Änderung. So kann man einen Infarkt schnell ausschließen oder bestätigen.',
    'ESC': 'European Society of Cardiology. Ihre Leitlinien gelten auch in deutschen Kliniken als Standard für Herzkrankheiten.',
    'D-Dimer': 'Abbauprodukt von Blutgerinnseln. Normal und bei geringer Wahrscheinlichkeit: keine Thrombose. Erhöht beweist es nichts, denn es steigt auch bei Infektion, Tumor, Operation und Schwangerschaft.',
    'negativer Vorhersagewert': 'Wahrscheinlichkeit, dass jemand mit negativem Test wirklich gesund ist. Ist sie hoch, eignet sich der Test zum Ausschließen einer Krankheit.',
    'TVT': 'Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Vene, meist im Bein. Es kann sich lösen und eine Lungenembolie verursachen.',
    'altersadjustierter Grenzwert': 'D-Dimere steigen mit dem Alter auch bei Gesunden. Mit 78 Jahren gilt darum 78 × 10 = 780 µg/l als Grenze statt 500. So braucht man weniger unnötige CTs.',
    'Anionenlücke': 'Rechnerische Lücke zwischen gemessenen positiven und negativen Teilchen im Blut. Ist sie größer, sind zusätzliche Säuren im Blut, z. B. Laktat oder Ketone. So findet man die Ursache einer Azidose.',
    'HCO₃⁻': 'Bikarbonat, der wichtigste Puffer im Blut. Die Niere regelt ihn. Niedrig = metabolische Azidose oder Ausgleich einer respiratorischen Alkalose, hoch = umgekehrt.',
    'Hyperchlorämie': 'Zu viel Chlorid im Blut. Geht Bikarbonat verloren (z. B. bei Durchfall), hält die Niere Chlorid zurück. Darum bleibt die Anionenlücke dabei normal.',
    'therapierefraktäre Hypokaliämie': 'Das Kalium bleibt trotz Gabe niedrig. Ohne Magnesium verliert die Niere ständig Kalium. Darum Magnesium messen und mitbehandeln.',
    'QT-Verlängerung': 'Die Kammern brauchen im EKG zu lange, um sich elektrisch zu erholen (QT = Zeit vom Beginn des QRS bis zum Ende der T-Welle). Dann droht eine Torsade de pointes.',
    'Torsade de pointes': 'Gefährliche Kammertachykardie, deren Ausschläge sich im EKG um die Nulllinie drehen. Behandlung: Magnesium i.v., auch bei normalem Magnesiumwert. Bei Kreislaufstillstand Defibrillation.',
    'AV-Block': 'Die Überleitung der Erregung vom Vorhof zur Kammer ist verzögert oder unterbrochen. Der Puls kann gefährlich langsam werden.',
    'Refeeding-Syndrom': 'Bekommt ein lange unterernährter Patient plötzlich viel Nahrung, schiebt Insulin Phosphat, Kalium und Magnesium in die Zellen. Im Blut fallen sie gefährlich ab. Darum langsam steigern und täglich kontrollieren.',
    'pCO₂': 'Kohlendioxid-Druck im Blut. Er zeigt, ob der Patient genug abatmet. Hoch = zu wenig Atmung (respiratorische Azidose), niedrig = zu viel Atmung.',
    'Base Excess': 'Basenüberschuss: zeigt den Anteil des Stoffwechsels am Säure-Basen-Haushalt, unabhängig von der Atmung. Stark negativ = metabolische Azidose.',
    'SaO₂': 'Arterielle Sauerstoffsättigung: Prozent des Hämoglobins, das Sauerstoff trägt, gemessen im arteriellen Blut. Der Fingerclip misst dagegen die SpO₂ durch die Haut.',
    'MCV': 'Mittleres Volumen eines Erythrozyten, normal etwa 80–100 fl. Damit beginnt die Suche nach der Ursache jeder Anämie: klein, normal oder groß.',
    'MCH': 'Mittlere Menge Hämoglobin pro Erythrozyt. Niedrig (hypochrom) heißt: blasse Zellen, typisch bei Eisenmangel.',
    'MCHC': 'Mittlere Hämoglobin-Konzentration in den Erythrozyten. Sie ändert sich selten, erhöht ist sie typischerweise bei der Kugelzellanämie.',
    'Linksverschiebung': 'Im Blut sind mehr unreife Neutrophile (Stabkernige) als normal. Das Knochenmark schickt bei großem Bedarf junge Zellen los, typisch bei bakterieller Infektion.',
    'Fragmentozyten': 'Zerrissene rote Blutkörperchen. Sie werden an kleinen Gerinnseln in engen Gefäßen zerschnitten. Zusammen mit wenig Thrombozyten ist das ein Notfall: an TTP und HUS denken, sofort Hämatologie oder Nephrologie anrufen.',
    'Coombs-Test': 'Test auf Antikörper gegen rote Blutkörperchen. Zugegebenes Anti-Human-Globulin verbindet die beladenen Zellen, sie verklumpen sichtbar. Dann ist der Test positiv.',
    'Antikörpersuchtest': 'Teil der Vorbereitung einer Transfusion: Man sucht im Patientenserum nach Antikörpern gegen fremde Blutgruppenmerkmale. Er gehört zusammen mit Blutgruppe und Kreuzprobe.',
    'IMPP': 'Institut für medizinische und pharmazeutische Prüfungsfragen in Mainz. Es schreibt die deutschen Staatsexamen. Seine Tabelle mit Normwerten ist ein guter Lernstandard.',
    'Polyglobulie': 'Zu viele rote Blutkörperchen, z. B. weil der Körper bei Lungenkrankheit oder beim Rauchen Sauerstoffmangel ausgleicht. Das Blut wird dickflüssig, das Thromboserisiko steigt.',
    'MDS': 'Myelodysplastisches Syndrom: Kranke Stammzellen im Knochenmark bilden fehlerhafte Blutzellen. Folge sind Anämie, Infekte und Blutungen, der Übergang in eine akute Leukämie ist möglich.',
    'β-hCG': 'Humanes Choriongonadotropin, das Schwangerschaftshormon. In Deutschland bei Frauen im gebärfähigen Alter vor Röntgen, OP und bei Bauchschmerz Standard, um eine Schwangerschaft nicht zu übersehen.',
    'Extrauteringravidität': 'Schwangerschaft außerhalb der Gebärmutter, meist im Eileiter. Reißt er, verblutet die Patientin schnell nach innen. Darum bei Unterbauchschmerz immer β-hCG und Ultraschall.',
    'LDH': 'Laktatdehydrogenase: Enzym aus fast allen Zellen. Hoch heißt nur: Irgendwo gehen Zellen kaputt, z. B. bei Hämolyse, Infarkt, Leberschaden oder Tumor.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Wegen der Strahlung schließt man bei Frauen im gebärfähigen Alter vorher eine Schwangerschaft aus.',
    'EKG': 'Elektrokardiogramm. Bei unerwartet hohem Kalium schreibt man es sofort: Veränderungen beweisen, dass der Wert echt und gefährlich ist. Ein normales EKG schließt die Gefahr nicht sicher aus.',
    'KIS': 'Krankenhausinformationssystem: das Computerprogramm der Klinik. Darin fordern Sie Labor und Röntgen an, lesen Befunde und schreiben Verlauf und Arztbrief.',
    'PPSB': 'Prothrombinkomplex-Konzentrat: enthält die Gerinnungsfaktoren II, VII, IX und X. Es wirkt in Minuten, Vitamin K erst nach Stunden. Darum gibt man bei schwerer Blutung unter Phenprocoumon beides.',
    'ACE-Hemmer': 'Blutdruckmittel wie Ramipril. Sie senken Aldosteron, die Niere scheidet weniger Kalium aus. Darum kontrolliert man Kalium und Kreatinin nach Beginn und Dosiserhöhung.',
    'ERCP': 'Endoskopisch retrograde Cholangiopankreatikographie: Über ein Endoskop stellt man Gallen- und Pankreasgang dar und entfernt Steine. Eingriff mit Risiko einer Pankreatitis, darum nur bei klarem Grund.',
    'HIV': 'Humanes Immundefizienz-Virus. Der Test darf in Deutschland nur mit Einverständnis des Patienten erfolgen. Das Gespräch und die Zustimmung werden dokumentiert.',
    'Kalium-EDTA': 'Der Zusatz im Blutbild-Röhrchen ist ein Kaliumsalz. Schon kleine Reste verfälschen die Elektrolyte. Darum kommt EDTA nach dem Serumröhrchen.',
    'NaCl 3 %': 'Konzentrierte Kochsalzlösung für den Notfall bei sehr niedrigem Natrium mit Krampf oder Bewusstseinsstörung. Sie zieht Wasser aus den Hirnzellen. Zu schneller Anstieg schädigt den Hirnstamm.',
    'Biotin': 'Vitamin B7, oft hoch dosiert in Präparaten für Haare und Nägel. Es stört manche Labortests: Troponin kann falsch niedrig, Schilddrüsenwerte können falsch sein. Bei Verdacht das Labor anrufen.',
    'Creatinkinase': 'Enzym aus Muskelzellen (CK). Sie steigt nach Sport, Sturz, Krampfanfall oder Spritzen in den Muskel. Sehr hohe Werte bedeuten Muskelzerfall mit Gefahr für die Niere.',
    'Retikulozyten': 'Junge rote Blutkörperchen. Hoch heißt: Das Knochenmark arbeitet, z. B. nach Blutung oder Hämolyse. Niedrig heißt: Es wird zu wenig gebildet.',
    'vasovagale Synkope': 'Kurze Ohnmacht durch einen Reflex, z. B. beim Anblick von Blut. Puls und Blutdruck fallen, das Gehirn bekommt kurz zu wenig Blut. Im Liegen erholt sich der Patient schnell.',
    'Durchgangsarzt': 'Unfallchirurg oder Orthopäde mit Zulassung der gesetzlichen Unfallversicherung (D-Arzt). Nach jedem Arbeitsunfall, auch nach einem Nadelstich, muss man zu ihm.',
    'Bedside-Test': 'Blutgruppentest direkt am Bett unmittelbar vor der Transfusion. Der transfundierende Arzt ist dafür verantwortlich. Er schützt vor einer Verwechslung.',
    'Gendiagnostikgesetz': 'Deutsches Gesetz (GenDG) zu genetischen Untersuchungen. Es verlangt Aufklärung durch einen Arzt, Bedenkzeit und schriftliche Einwilligung, denn das Ergebnis betrifft auch Verwandte.',
    'Pseudothrombozytopenie': 'Die Plättchen verkleben nur im EDTA-Röhrchen, das Gerät zählt zu wenige. Der Patient ist gesund. Beweis: normaler Wert im Citratblut und Plättchenhaufen im Ausstrich.',
    'Transaminasen': 'Sammelname für ALT und AST. Sie liegen in den Zellen und treten bei Schaden ins Blut aus. Sie zeigen, dass Zellen leiden, nicht wie gut die Leber noch arbeitet.',
    'Referenzbereich': 'Werte, zwischen denen etwa 95 % der Gesunden liegen. Jedes Labor hat eigene Grenzen, sie stehen auf dem Befund.',
    'Laktat': 'Entsteht, wenn Gewebe zu wenig Sauerstoff bekommt. Steigt es bei einem kranken Patienten, denken Sie an Schock, Sepsis oder Darmischämie. Fällt es unter Therapie, ist das ein gutes Zeichen.',
    'Dialyse-Shunt': 'Operative Verbindung von Arterie und Vene am Arm für die Dialyse. Stauen, stechen oder Blutdruck messen kann ihn verschließen. Der Arm ist dafür tabu.',
    'Ferritin': 'Speichereiweiß für Eisen. Ein niedriger Wert beweist Eisenmangel. Bei Entzündung steigt es unabhängig vom Eisen, darum kann ein normaler Wert dann täuschen: CRP und Transferrinsättigung mit ansehen.',
    'Ausstrich': 'Ein Tropfen Blut wird dünn auf Glas verteilt, gefärbt und unter dem Mikroskop angesehen. So erkennt man Zellformen, Blasten, Fragmentozyten und verklumpte Thrombozyten, die das Gerät falsch zählt.',
    'Phenprocoumon': 'Tablette zur Gerinnungshemmung, in Deutschland als Marcumar bekannt. Es blockiert Vitamin K, das die Leber für Gerinnungsfaktoren braucht. Kontrolliert wird mit der INR. Die Wirkung hält nach dem Absetzen noch Tage an.',
    'Exsikkose': 'Austrocknung des Körpers: trockene Zunge, stehende Hautfalten, wenig dunkler Urin. Weil Wasser fehlt, wirken Hämatokrit, Harnstoff und Eiweiß zu hoch. Nach Flüssigkeit sinken die Werte wieder.',
    'Blasten': 'Unreife Vorstufen der Blutzellen, die normalerweise nur im Knochenmark vorkommen. Im Blut sprechen sie vor allem für eine akute Leukämie. Noch am selben Tag die Hämatologie anrufen.',
    'Medizinische Fachangestellte': 'Ausgebildeter Beruf in Praxen und Kliniken, abgekürzt MFA. Sie nehmen auf ärztliche Anordnung Blut ab, schreiben EKGs und organisieren Termine. Die Diagnose und die Aufklärung bleiben Aufgabe des Arztes.'
  },
  flashcards: [
    { q: 'Welcher Leberwert ist leberspezifischer: AST oder ALT?', a: 'ALT (GPT).' },
    { q: 'Was bedeutet ein De-Ritis-Quotient (AST/ALT) > 1?', a: 'Schwere/nekrotische Leberschädigung, typisch alkoholisch oder Zirrhose.' },
    { q: 'Welcher Parameter zeigt eine akute Störung der Lebersynthese am schnellsten?', a: 'Quick/INR (Gerinnungsfaktoren mit kurzer Halbwertszeit).' },
    { q: 'Welche Bilirubinfraktion ist beim Morbus Gilbert-Meulengracht erhöht?', a: 'Das unkonjugierte (indirekte) Bilirubin.' },
    { q: 'Ab welchem GFR-Verlust steigt das Kreatinin an?', a: 'Etwa ab Halbierung der GFR (kreatininblinder Bereich).' },
    { q: 'Welcher Laborwert sichert die akute Pankreatitis?', a: 'Lipase > 3-fach der oberen Norm (zusammen mit typischem Schmerz).' },
    { q: 'Wie berechnet man die Anionenlücke?', a: 'Na⁺ − (Cl⁻ + HCO₃⁻); normal ca. 8–12 mmol/l.' },
    { q: 'Welche Elektrolytstörung verursacht Torsade de pointes und muss bei Hypokaliämie mitbehandelt werden?', a: 'Hypomagnesiämie.' },
    { q: 'Wie hoch ist der normale arterielle pCO₂?', a: '35–45 mmHg.' },
    { q: 'Welche Laborwerte sind in einer hämolytischen Blutprobe falsch hoch?', a: 'Kalium, LDH, AST (falsch hoch).' },
    { q: 'Welches Blutröhrchen braucht man für Quick und aPTT, und worauf achtet man beim Füllen?', a: 'Citrat, exakt gefüllt (Mischung 1 : 9).' },
    { q: 'Was ist der Unterschied zwischen direktem und indirektem Coombs-Test?', a: 'Direkt: Antikörper auf den Erythrozyten (Autoimmunhämolyse); indirekt: freie Antikörper im Serum (Antikörpersuchtest).' },
    { q: 'Woraus besteht das große Blutbild?', a: 'Kleines Blutbild plus Differenzialblutbild.' },
    { q: 'Wann ist die eGFR nicht verwertbar?', a: 'Beim akuten Nierenversagen und bei extremer Muskelmasse; dann 24-h-Kreatinin-Clearance oder Cystatin C.' },
    { q: 'Warum darf EDTA-Blut nicht in das Serumröhrchen gelangen?', a: 'Es enthält Kalium und bindet Calcium: Kalium wird falsch hoch, Calcium falsch niedrig gemessen.' },
    { q: 'Thrombozyten 30/nl ohne jede Blutung – was prüfen Sie zuerst?', a: 'Pseudothrombozytopenie: Kontrolle im Citratblut (Wert × 1,1) und Ausstrich auf Plättchenhaufen.' },
    { q: 'AP erhöht, γ-GT normal – woher kommt die AP eher?', a: 'Aus dem Knochen, z. B. Wachstum, Fraktur, Metastasen oder Morbus Paget.' },
    { q: 'Warum kann das CRP bei beginnender Sepsis normal sein?', a: 'Die Leber braucht 6–12 Stunden, um es zu bilden; es hinkt der Krankheit hinterher.' },
    { q: 'AST erhöht, ALT normal, Patient war gestern im Fitnessstudio. Welcher Wert klärt das?', a: 'Die Creatinkinase: Ist sie hoch, stammt die AST aus dem Muskel.' },
    { q: 'Warum ist ein Kreatinin von 1,0 mg/dl bei einer sehr dünnen 85-Jährigen verdächtig?', a: 'Sie hat wenig Muskeln und bildet wenig Kreatinin. Die eGFR kann trotzdem deutlich vermindert sein.' }
  ],
  pruefung: [
    { q: 'Sie sehen erhöhte Leberwerte. Wie ordnen Sie diese ein?', a: 'Ich unterscheide zuerst das Muster: Erhöhte Transaminasen (ALT, AST) sprechen für einen Leberzellschaden, erhöhte AP, γ-GT und direktes Bilirubin für eine Cholestase, und Quick, Albumin sowie Cholinesterase zeigen die Syntheseleistung. Ein De-Ritis-Quotient über 1 spricht für eine schwere oder alkoholische Schädigung, unter 1 eher für eine leichte, z. B. virale Hepatitis. Eine erhöhte GLDH weist auf eine schwere Nekrose, etwa eine Schockleber oder Intoxikation, hin. Bei Cholestase würde ich sonographisch nach erweiterten Gallengängen suchen, um intra- von posthepatisch zu trennen. Dazu kommen Anamnese mit Alkohol, Medikamenten und Reisen sowie Hepatitisserologie.' },
    { q: 'Was sagen CRP und PCT aus?', a: 'Das CRP ist ein Akute-Phase-Protein, das die Leber unter Einfluss von Interleukin-6 bildet; es steigt nach etwa 6 bis 12 Stunden an und erreicht nach etwa zwei Tagen sein Maximum. Es ist unspezifisch und auch bei Trauma, nach Operationen, bei Tumoren und Autoimmunerkrankungen erhöht. Das Procalcitonin steigt vor allem bei bakteriellen Infektionen und Sepsis und weniger bei viralen Infekten. Ich nutze PCT vor allem im Verlauf, um eine Antibiotikatherapie zu steuern und früher beenden zu können. Beide Werte ersetzen aber nie die klinische Beurteilung.' },
    { q: 'Ein Kaliumwert von 6,8 mmol/l wird Ihnen telefonisch mitgeteilt. Wie gehen Sie vor?', a: 'Zuerst gehe ich zum Patienten, prüfe die Vitalzeichen und schreibe sofort ein EKG, denn bei Hyperkaliämie drohen Rhythmusstörungen. Gleichzeitig frage ich nach Hinweisen auf eine Fehlbestimmung: Hämolyse, lange Stauung, lange Transportzeit oder Abnahme aus dem Infusionsarm. Bei EKG-Veränderungen oder plausiblem Wert behandle ich sofort, ansonsten kontrolliere ich den Wert umgehend, am besten per BGA. Außerdem prüfe ich Nierenfunktion und Medikamente wie ACE-Hemmer, Sartane, Spironolacton oder Kaliumpräparate.' },
    { q: 'Wie nehmen Sie Blutkulturen ab?', a: 'Ich nehme die Blutkulturen möglichst vor der ersten Antibiotikagabe ab, aber ohne die Antibiose dadurch zu verzögern. Ich desinfiziere die Punktionsstelle großflächig, lasse das Mittel einwirken und taste danach nicht mehr. Auch die Gummisepten der Flaschen desinfiziere ich. Dann punktiere ich eine periphere Vene und fülle je etwa 10 ml in eine aerobe und eine anaerobe Flasche, beim Butterfly zuerst die aerobe. Mindestens zwei Paare aus getrennten Punktionen schicke ich beschriftet mit Begleitschein sofort ins Labor; aus liegenden Kathetern nehme ich nur ab, wenn ich eine Katheterinfektion vermute, und dann zusätzlich peripher.' },
    { q: 'Wie interpretieren Sie eine Blutgasanalyse?', a: 'Ich gehe schrittweise vor: Zuerst beurteile ich den pH-Wert – unter 7,35 liegt eine Azidose, über 7,45 eine Alkalose vor. Dann schaue ich, ob die Ursache respiratorisch (pCO₂) oder metabolisch (Bikarbonat, Base Excess) ist und ob eine Kompensation stattfindet. Bei metabolischer Azidose berechne ich die Anionenlücke, um z. B. Laktat- oder Ketoazidose von einer hyperchlorämischen Azidose zu unterscheiden. Zuletzt beurteile ich die Oxygenierung mit pO₂ und Sättigung sowie Laktat, Elektrolyte und Glukose.' },
    { q: 'Erklären Sie Schritt für Schritt, wie Sie einem Patienten Blut abnehmen.', a: 'Ich stelle mich vor, erkläre den Zweck und hole das Einverständnis ein. Dann lasse ich den Patienten Namen und Geburtsdatum selbst nennen und vergleiche sie mit den Etiketten. Ich desinfiziere die Hände, ziehe Handschuhe an, staue handbreit über der Ellenbeuge, taste die Vene und desinfiziere die Haut. Nach der Einwirkzeit punktiere ich flach und löse die Stauung, sobald Blut fließt. Die Röhrchen fülle ich in der vorgegebenen Reihenfolge und schwenke sie. Danach drücke ich die Einstichstelle ab, werfe die Nadel sofort in den Abwurfbehälter und dokumentiere.' },
    { q: 'Das Labor meldet Thrombozyten von 28/nl bei einem beschwerdefreien Patienten vor einer Operation. Wie gehen Sie vor?', a: 'Ich gehe zuerst zum Patienten und suche nach Petechien, Schleimhautblutungen und Hämatomen. Dann vergleiche ich mit dem Vorwert und frage nach Heparin und neuen Medikamenten. Ohne Blutungszeichen denke ich an eine Pseudothrombozytopenie durch EDTA und lasse die Thrombozyten im Citratblut und im Ausstrich kontrollieren. Im Ausstrich lasse ich auch nach Fragmentozyten und Blasten suchen, denn beides wäre ein Notfall. Bis zur Klärung wird nicht operiert, und ich informiere Oberarzt und Anästhesie. Bestätigt sich die Pseudothrombozytopenie, ist keine Behandlung nötig; ich vermerke sie im Arztbrief.' }
  ],
  mcqs: [
    { q: 'Welcher Befund spricht am ehesten für eine posthepatische Cholestase?', options: ['Isoliert erhöhtes indirektes Bilirubin', 'AP, γ-GT und direktes Bilirubin erhöht, erweiterter Gallengang (DHC) im Ultraschall', 'ALT 1200 U/l bei normaler AP', 'Erniedrigte Cholinesterase und Albumin', 'Erhöhte GLDH nach Schock'], answer: 1, explain: 'A falsch: spricht für Hämolyse oder Gilbert. B richtig: Cholestasemuster plus erweiterter Gallengang = Abflusshindernis. C falsch: hepatozellulärer Schaden. D falsch: Synthesestörung, z. B. Zirrhose. E falsch: Nekrose (Schockleber).' },
    { q: 'Welche Aussage zur Präanalytik ist richtig?', options: ['Hämolyse senkt das Kalium', 'Für die Gerinnung reicht ein halb gefülltes Citratröhrchen', 'Lange Stauung und Faustschluss können Kalium falsch erhöhen', 'Blutkulturen werden nach allen anderen Röhrchen abgenommen'], answer: 2, explain: 'A falsch: Hämolyse erhöht Kalium. B falsch: Citrat muss exakt 1 : 9 gefüllt sein, sonst falsche Gerinnungswerte. C richtig. D falsch: Blutkulturen werden zuerst abgenommen, um Kontamination zu vermeiden.' },
    { q: 'Eine beschwerdefreie Patientin hat Kalium 6,6 mmol/l, das Labor vermerkt „hämolytisch“. Was tun Sie als Erstes?', options: ['Wert ignorieren, Kontrolle am nächsten Morgen', 'Zur Patientin gehen, EKG schreiben und Kalium sofort in der Blutgasanalyse kontrollieren', 'Sofort dialysieren', 'Kaliumtabletten absetzen und abwarten', 'Kontrolle anordnen und auf den Laborwert in zwei Stunden warten'], answer: 1, explain: 'A falsch: Eine Hämolyse macht den Fehler wahrscheinlich, beweist ihn aber nicht. B richtig: Das EKG zeigt die Gefahr, das Blutgasgerät liefert in Minuten den echten Wert. C falsch: Dialyse ist die letzte Stufe bei echter, therapieresistenter Hyperkaliämie. D falsch: Absetzen ist sinnvoll, ersetzt aber keine Abklärung. E falsch: zwei Stunden ohne EKG sind gefährlich. Merkhilfe: erst Patient, dann EKG, dann Probe.' },
    { q: 'Ein 45-Jähriger hat ALT 38 U/l, AST 190 U/l, γ-GT normal, Bilirubin normal. Gestern lief er einen Marathon. Welche Untersuchung hilft am meisten?', options: ['Leberbiopsie', 'Hepatitisserologie', 'Creatinkinase', 'ERCP', 'Cholinesterase'], answer: 2, explain: 'A falsch: Ein invasiver Eingriff ohne Hinweis auf eine Leberkrankheit. B falsch: Bei Virushepatitis wäre vor allem die ALT hoch. C richtig: Isoliert erhöhte AST nach Sport stammt aus dem Muskel, die Creatinkinase beweist es. D falsch: Es gibt keine Cholestase. E falsch: Sie zeigt die Leberleistung und erklärt die AST nicht. Merkhilfe: ALT = Leber, AST = auch Muskel und Herz.' },
    { q: 'Eine 50-Jährige kommt nach zwei Tagen mit Schwellung des ganzen Beins, aktivem Tumorleiden und hoher klinischer Wahrscheinlichkeit für eine Venenthrombose. Was ist richtig?', options: ['D-Dimer bestimmen; ist es normal, kann sie nach Hause', 'Direkt Kompressionssonographie der Beinvenen', 'CRP bestimmen, um die Thrombose zu beweisen', 'Troponin abwarten', 'D-Dimer beweist die Thrombose, wenn es erhöht ist'], answer: 1, explain: 'A falsch: Bei hoher Wahrscheinlichkeit schließt ein normales D-Dimer die Thrombose nicht sicher aus. B richtig: Hohe Wahrscheinlichkeit führt direkt zur Bildgebung. C falsch: CRP ist unspezifisch. D falsch: Troponin gehört zur Risikoeinschätzung der Lungenembolie. E falsch: D-Dimer steigt auch durch Tumor, Infekt und Operation. Merkhilfe: D-Dimer schließt aus, es beweist nicht.' },
    { q: 'Ein Patient mit akuter Hepatitis hat gestern ALT 3200 U/l und INR 1,4, heute ALT 900 U/l und INR 2,9. Er ist schläfrig. Wie deuten Sie das?', options: ['Besserung, weil die ALT fällt', 'Drohendes Leberversagen, weil die Syntheseleistung zusammenbricht', 'Messfehler der ALT', 'Reine Cholestase', 'Normale Schwankung'], answer: 1, explain: 'A falsch: Die ALT fällt hier, weil kaum noch Leberzellen übrig sind. B richtig: Steigende INR und Bewusstseinsstörung bedeuten akutes Leberversagen; Intensivstation und Kontakt zu einem Transplantationszentrum. C falsch: Beide Werte und die Klinik passen zusammen. D falsch: Dafür bräuchte man hohe AP und γ-GT. E falsch: Die INR hat sich verdoppelt. Merkhilfe: Transaminasen zeigen den Schaden, die INR zeigt die Leistung.' }
  ],
  fall: {
    titel: 'Zwei Alarmwerte am Abend vor der Operation',
    grund: 'Frau K., 58 Jahre, ist für eine geplante Entfernung der Gallenblase aufgenommen. Um 17 Uhr ruft das Labor wegen zweier kritischer Werte an.',
    anamnese: 'Sie wiederholen am Telefon Name, Werte und Uhrzeit und gehen sofort zur Patientin. „Wie fühlen Sie sich gerade? Haben Sie Herzstolpern, Muskelschwäche oder Brustschmerzen?“ – nein. „Bluten Sie leicht, zum Beispiel aus der Nase oder dem Zahnfleisch? Haben Sie neue blaue Flecken?“ – nein. „Welche Medikamente nehmen Sie?“ – Ramipril 5 mg, seit Jahren. Kein Heparin, kein neues Medikament. „War die Blutabnahme schwierig?“ – „Ja, dreimal gestochen, der Schlauch war lange fest und ich sollte pumpen.“ Seit Monaten Koliken nach fettem Essen, sonst gesund.',
    befunde: 'Blutdruck 134/82 mmHg, Puls 74/min regelmäßig, Temperatur 36,6 °C, SpO₂ 98 %. Keine Petechien an Beinen und Mundschleimhaut, keine Hämatome außer an der Einstichstelle, Milz nicht tastbar, keine Muskelschwäche, Bauch weich.',
    diagnostik: 'Labor 16:40 Uhr: Kalium 6,4 mmol/l, Thrombozyten 34/nl, LDH 410 U/l, AST 62 U/l, ALT 24 U/l, Kreatinin 0,8 mg/dl, Hb 13,4 g/dl, Leukozyten 6,8/nl. Vermerke: „Probe hämolytisch“, „Thrombozytenaggregate möglich“. Vorwerte vom Hausarzt vor drei Wochen: Kalium 4,2 mmol/l, Thrombozyten 241/nl. EKG: Sinusrhythmus, normale T-Wellen, schmaler QRS-Komplex. Neue Abnahme mit kurzer Stauung: Kalium in der Blutgasanalyse 4,3 mmol/l; Thrombozyten im EDTA-Blut 41/nl, im Citratblut 218/nl (× 1,1 wegen der Verdünnung = 240/nl); Ausstrich: Plättchenhaufen, keine Fragmentozyten, keine Blasten.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 58 Jahre, vorstellen, die zur geplanten Cholezystektomie aufgenommen wurde und bei der das Labor ein Kalium von 6,4 mmol/l und Thrombozyten von 34/nl gemeldet hat. Die Patientin ist beschwerdefrei und kreislaufstabil, es gibt keine Blutungszeichen, das EKG ist unauffällig. Die Abnahme war schwierig, mit langer Stauung, und die Probe war hämolytisch. In der Kontrolle beträgt das Kalium 4,3 mmol/l. Die Thrombozyten sind im EDTA-Blut verklumpt, im Citratblut liegen sie korrigiert bei 240/nl. Ich gehe daher von einer Pseudohyperkaliämie und einer EDTA-bedingten Pseudothrombozytopenie aus. Die Operation kann aus meiner Sicht wie geplant stattfinden; ich habe Oberarzt und Anästhesie informiert.',
      diagnose: 'Pseudohyperkaliämie durch Hämolyse bei der Abnahme und EDTA-induzierte Pseudothrombozytopenie; keine Erkrankung der Patientin.',
      ddx: 'Echte Hyperkaliämie durch Ramipril (Kreatinin, EKG und Kontrolle normal); Hämolyse im Körper (Hb normal, Kontrolle unauffällig, kein Ikterus); Immunthrombozytopenie (Citratwert wäre ebenfalls niedrig); heparininduzierte Thrombozytopenie (kein Heparin); thrombotische Mikroangiopathie oder Leukämie (keine Fragmentozyten, keine Blasten, übriges Blutbild normal).',
      vorgehen: 'Schritt 1: zur Patientin, Vitalwerte und EKG, denn ein echtes Kalium von 6,4 könnte tödlich sein. Schritt 2: nach Blutungszeichen suchen; ohne sie bleibt Zeit für die Kontrolle. Schritt 3: neu abnehmen, kurz stauen, ohne Faustpumpen; Kalium sofort im Blutgasgerät, weil das Ergebnis in Minuten vorliegt. Schritt 4: Blutbild gleichzeitig in EDTA und Citrat, dazu ein Ausstrich. Schritt 5: Oberarzt und Anästhesie informieren, weil beide Werte die Operation betreffen. Dokumentation: „17:05 Uhr telefonisch kritische Werte erhalten, Patientin gesehen, EKG unauffällig, Kontrolle veranlasst.“ Wäre das EKG verändert gewesen, hätten Sie sofort Calciumgluconat gegeben und nicht auf die Kontrolle gewartet.',
      therapie: 'Keine Behandlung nötig: kein Calcium, kein Insulin, kein Thrombozytenkonzentrat. Insulin hätte bei normalem Kalium eine gefährliche Hypokaliämie und Hypoglykämie auslösen können. Die Operation findet statt. In Akte und Arztbrief steht: „EDTA-Pseudothrombozytopenie – Thrombozyten bitte immer im Citratblut bestimmen.“ Sie erklären: „Ihr Blut ist in Ordnung. Die Blutplättchen kleben nur in einem bestimmten Röhrchen zusammen. Bitte zeigen Sie diesen Hinweis bei jeder Blutabnahme.“ Mit der Pflege besprechen Sie die Abnahmetechnik ohne Vorwurf.'
    }
  }
});
