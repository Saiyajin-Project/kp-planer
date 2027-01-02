STUDY_CONTENT.add({
  units: ['nuklearmedizin'],
  title: 'Szintigraphie, Radioiodtherapie und Strahlentherapie',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'Strahlenschutzgesetz (StrlSchG 2017) und Strahlenschutzverordnung (StrlSchV 2018)',
    'EANM-Leitlinie Radioiodtherapie benigner Schilddrüsenerkrankungen (EANM 2023)',
    'ETA-Leitlinie Management der Basedow-Hyperthyreose (European Thyroid Association 2018)',
    'S3-Leitlinie Mammakarzinom (AWMF 032-045OL, Version 5.1, 2026) – Hypofraktionierung',
    'S1-Leitlinie Radioiodtherapie bei benignen Schilddrüsenerkrankungen (DGN, AWMF 031-003, 2022)',
    'S1-Leitlinie Schilddrüsenszintigraphie (DGN, AWMF 031-011, 2022)',
    'S2k-Leitlinie Wirbelsäulenmetastasen (AWMF 187-003, 2024) – Rückenmarkkompression',
    'NICE-Leitlinie Spinal metastases and metastatic spinal cord compression (NG234, 2023) – Dexamethason-Dosis',
    'EANM-Leitlinie FDG-PET/CT bei Tumoren (Version 2.0, 2015)',
    'S3-Leitlinie Schilddrüsenkarzinom (AWMF 031-056OL, 2025) – Szintigraphie ab 1 cm'
  ],
  sources: ['Amboss-Zusammenfassung S. 586–588', '444 S. 794–795 (Prüfungsfragen Szintigraphie, Strahlenschutz)', 'Innere Medizin in Frage und Antwort S. 52–53 und 88', 'Lehrbuch KP Medizin S. 177 und 227 (PET/CT im Staging)', 'Radiologie und Strahlenschutz S. 70 (Prüfungsfragen)'],
  lecture: [
    { h: '1. Einführung', html: `<p>Frau K., 62, hat Herzrasen und einen Knoten am Hals. Der Ultraschall zeigt den Knoten. Aber ist er schuld? Erst die Szintigraphie zeigt: Er arbeitet zu viel. Danach heilt eine einzige Kapsel mit radioaktivem Jod.</p>
<table><tr><th>Bereich</th><th>Idee</th><th>Beispiel</th></tr>
<tr><td><b>Szintigraphie, PET</b></td><td>schwach strahlender Stoff zeigt die <b>Funktion</b></td><td>heißer Knoten, Knochenmetastasen</td></tr>
<tr><td><b>Radioiodtherapie</b></td><td>strahlendes Jod zerstört Schilddrüse <b>von innen</b></td><td>Autonomie, Basedow, Karzinom</td></tr>
<tr><td><b>Strahlentherapie</b></td><td>Strahlen <b>von außen</b> oder direkt am Tumor</td><td>Brustkrebs, Knochenschmerz</td></tr></table>
<p class="kt"><b>Merke:</b> Röntgen und CT zeigen, wie ein Organ aussieht. Die Nuklearmedizin zeigt, wie es arbeitet.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Tracer</b> = Transporter plus strahlendes Atom. Der Transporter bestimmt das Ziel, das Atom macht es sichtbar.</li>
<li><b>Gammastrahlen</b> verlassen den Körper. Eine Kamera kann sie messen: gut für Bilder.</li>
<li><b>Betastrahlen</b> kommen nur 1–2 mm weit und schädigen Zellen: gut für Therapie.</li></ul>
<table><tr><th>Stoff</th><th>Halbwertszeit</th><th>Wofür?</th></tr>
<tr><td><b>Technetium-99m</b></td><td>etwa 6 Stunden</td><td>Schilddrüse, Knochen, Lunge, Herz, Niere</td></tr>
<tr><td><b>Fluor-18</b> (als FDG)</td><td>etwa 110 Minuten</td><td>PET: Tumor, Entzündung</td></tr>
<tr><td><b>Iod-131</b></td><td>etwa 8 Tage</td><td>Therapie der Schilddrüse</td></tr></table>
<p><b>Drei Aufnahmearten:</b> planar ist ein flaches Bild. Bei der SPECT kreist die Gammakamera und liefert Schichten. Die PET misst zwei Strahlen, die gleichzeitig in Gegenrichtung fliegen, und ist genauer.</p>
<p class="kt"><b>Merke:</b> Gamma macht Bilder, Beta behandelt. Iod-131 kann beides.</p>
<p class="kt"><b>Merke:</b> SPECT und PET sind verschiedene Verfahren: Technetium für SPECT, Positronenstrahler wie Fluor-18 für PET.</p>` },
    { h: '3. So wirken Strahlen auf Zellen', html: `<p>Strahlung zerbricht die Erbsubstanz (DNA). Eine gesunde Zelle repariert den Schaden meist über Nacht, eine Tumorzelle schlechter. Teilt sie sich mit dem Schaden, stirbt sie.</p>
<p><b>Daraus folgt fast alles:</b></p>
<ul><li><b>Warum viele kleine Sitzungen?</b> In den Pausen erholt sich gesundes Gewebe (Fraktionierung).</li>
<li><b>Warum leiden Schleimhaut, Haut und Knochenmark zuerst?</b> Ihre Zellen teilen sich schnell.</li>
<li><b>Warum kommen Narben erst nach Jahren?</b> Bindegewebe und Gefäße erneuern sich langsam.</li>
<li><b>Warum mehrere Richtungen?</b> Im Tumor addiert sich die Dosis, die Haut bekommt je Richtung nur wenig.</li></ul>
<p><b>Einheiten:</b> Gray (Gy) misst die Energie im Gewebe, Becquerel (Bq) die Zerfälle pro Sekunde, Sievert (Sv) das Strahlenrisiko.</p>
<p class="kt"><b>Merke:</b> Konventionell sind 1,8–2 Gy am Tag, fünfmal pro Woche. Nach brusterhaltender Operation reichen heute etwa 40 Gy in 15–16 Sitzungen.</p>` },
    { h: '4. Klinik: Welche Frage, welches Verfahren?', html: `<table><tr><th>Frage</th><th>Verfahren</th><th>Typischer Befund</th></tr>
<tr><td>Knoten ab 1 cm, TSH niedrig</td><td>Schilddrüsenszintigraphie</td><td>heiß = arbeitet selbstständig</td></tr>
<tr><td>Knochenmetastasen?</td><td>Skelettszintigraphie</td><td>mehrere dunkle Herde</td></tr>
<tr><td>Lungenembolie, aber kein CT möglich</td><td>Ventilations-Perfusions-Szintigraphie</td><td>Luft kommt an, Blut nicht (Mismatch)</td></tr>
<tr><td>Luftnot Monate nach Embolie</td><td>dieselbe</td><td>alte Durchblutungslücken</td></tr>
<tr><td>Durchblutung des Herzens?</td><td>Myokard-SPECT</td><td>Lücke nur bei Belastung = Ischämie</td></tr>
<tr><td>Wie viel leistet jede Niere?</td><td>MAG3-Szintigraphie</td><td>zum Beispiel 80 zu 20 %</td></tr>
<tr><td>Lymphom, Lungenkrebs</td><td>FDG-PET/CT</td><td>Herde mit hohem Zuckerverbrauch</td></tr>
<tr><td>Prostatakarzinom</td><td>PSMA-PET/CT</td><td>auch kleine Metastasen</td></tr></table>
<p><b>Warum bleibt das Myelom in der Skelettszintigraphie oft stumm?</b> Der Tracer zeigt Knochenaufbau. Das Myelom baut nur ab.</p>
<p class="kt"><b>Merke:</b> Die Skelettszintigraphie findet viel, beweist aber wenig: Auch Arthrose, Bruch und Entzündung speichern. Herde klärt man mit CT oder MRT.</p>` },
    { h: '5. Anamnese vor Untersuchung und Therapie', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Könnten Sie schwanger sein? Stillen Sie?“</td><td>Radioiod ist dann verboten. Nach Technetium 12 Stunden Stillpause.</td></tr>
<tr><td>„Hatten Sie kürzlich ein CT mit Kontrastmittel?“</td><td>Jod sättigt die Schilddrüse: Szintigraphie erst nach 4–6 Wochen, Radioiod frühestens nach 2 Monaten.</td></tr>
<tr><td>„Nehmen Sie Amiodaron?“</td><td>Es enthält viel Jod und blockiert oft ein Jahr lang.</td></tr>
<tr><td>„Nehmen Sie Thiamazol oder L-Thyroxin?“</td><td>Beides verändert die Aufnahme; Pausen legt die Nuklearmedizin fest.</td></tr>
<tr><td>„Haben Sie Diabetes? Wann haben Sie gegessen?“</td><td>Zucker im Blut verdrängt den FDG-Zucker.</td></tr>
<tr><td>„Sehen Sie doppelt, tränen die Augen? Rauchen Sie?“</td><td>Eine Orbitopathie kann sich nach Radioiod verschlechtern.</td></tr>
<tr><td>„Wurden Sie schon einmal bestrahlt? Wo?“</td><td>Das Gewebe verträgt nur eine begrenzte Gesamtdosis.</td></tr>
<tr><td>„Haben Sie einen Herzschrittmacher?“</td><td>Bestrahlung kann ihn stören, vorher prüfen.</td></tr></table>
<p class="kt"><b>Merke:</b> Vor jeder Untersuchung oder Therapie der Schilddrüse mit Strahlung fragen: Schwangerschaft? Stillen? Kontrastmittel? Amiodaron?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ul><li><b>Vor Radioiod:</b> Schilddrüse tasten, auf Stridor und gestaute Halsvenen achten. Eine große Struma kann nach der Therapie kurz anschwellen.</li>
<li><b>Augen:</b> vorstehend, rot, Doppelbilder? Dann vorher zum Augenarzt.</li>
<li><b>Bei Bestrahlung:</b> jede Woche Haut und Schleimhaut im Feld ansehen, Gewicht messen. Wer Schmerzen beim Schlucken hat, isst zu wenig.</li>
<li><b>Bei Knochenmetastasen:</b> Wirbelsäule abklopfen, Kraft der Beine, Gefühl am Gesäß und Blase prüfen.</li></ul>
<p><b>Warum die Beine?</b> Rückenschmerz bei bekanntem Krebs kann der Beginn einer Rückenmarkkompression sein. Wer noch gehen kann, behält diese Fähigkeit viel häufiger.</p>
<p class="kt"><b>Merke:</b> Krebs plus neuer Rückenschmerz: immer Kraft, Gefühl und Blase prüfen und dokumentieren.</p>` },
    { h: '7. Diagnostik: Durchführen und befunden', html: `<p><b>Schilddrüsenszintigraphie:</b> Technetium in die Vene, Bild nach 5–25 Minuten. Nüchtern sein ist nicht nötig. Befund immer zusammen mit TSH und Ultraschall lesen.</p>
<table><tr><th>Bild</th><th>Bedeutung</th><th>Nächster Schritt</th></tr>
<tr><td>Knoten <b>heiß</b></td><td>Autonomie, fast nie Krebs</td><td>fT3 und fT4, bei Überfunktion behandeln</td></tr>
<tr><td>Knoten <b>kalt</b></td><td>Zyste, Narbe, gutartig oder selten Krebs</td><td>Ultraschall-Risikostufe, Feinnadelpunktion</td></tr>
<tr><td>ganze Drüse speichert viel</td><td>Basedow</td><td>TRAK</td></tr>
<tr><td>Drüse speichert kaum</td><td>Thyreoiditis, Jod oder Hormontabletten</td><td>nach Medikamenten und Kontrastmittel fragen</td></tr></table>
<p><b>Skelettszintigraphie:</b> Bild erst etwa 3 Stunden nach der Spritze. Der Patient trinkt viel und entleert die Blase, weil Tracer im Urin das Becken verdeckt.</p>
<p><b>FDG-PET/CT:</b></p>
<ul><li>mindestens 4 Stunden nüchtern, nur Wasser; kein Sport am Tag davor</li>
<li>Blutzucker messen; ab etwa 200 mg/dl meist verschieben</li>
<li>kein kurz wirkendes Insulin in den 4 Stunden davor, sonst wandert der Zucker in die Muskeln</li>
<li>nach der Spritze 60 Minuten ruhig liegen, dann Aufnahme</li></ul>
<p>Gehirn, Herz, Niere und Blase leuchten immer. Das ist normal.</p>
<p class="kt"><b>Merke:</b> Heiß = Hormonfabrik, fast nie Krebs. Kalt = Ultraschall und bei Verdacht Punktion, meist trotzdem gutartig.</p>
<p class="kt"><b>Merke:</b> PET-positiv heißt „verbraucht viel Zucker“, nicht „Krebs“. Entzündung und Sarkoidose leuchten auch.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Paar</th><th>Unterschied</th></tr>
<tr><td><b>Iod-123 / Iod-131</b></td><td>123: nur Gamma, Diagnostik. 131: Beta und Gamma, Therapie.</td></tr>
<tr><td><b>Radioiod- / Strahlentherapie</b></td><td>Radioiod wird geschluckt, der Patient strahlt einige Tage. Bei Bestrahlung von außen strahlt er nie.</td></tr>
<tr><td><b>Tele- / Brachytherapie</b></td><td>Quelle weit weg / Quelle im oder am Tumor.</td></tr>
<tr><td><b>Strahlenpneumonitis / Pneumonie</b></td><td>Pneumonitis: Wochen bis Monate nach Bestrahlung, Schatten nur im Bestrahlungsfeld, Antibiotika helfen nicht.</td></tr>
<tr><td><b>Strahlenthyreoiditis / Rückfall</b></td><td>Entzündung: erste Tage, Hals schmerzt, Hormone kurz hoch. Rückfall: nach Monaten noch Überfunktion.</td></tr>
<tr><td><b>Mismatch / Match</b></td><td>Nur Durchblutung fehlt: Embolie. Beides fehlt: eher Pneumonie oder COPD.</td></tr>
<tr><td><b>Neoadjuvant / adjuvant / palliativ</b></td><td>Vor der Operation / danach / gegen Beschwerden ohne Heilung.</td></tr></table>
<p class="kt"><b>Merke:</b> Husten und Luftnot drei Monate nach Brustkorbbestrahlung: an Strahlenpneumonitis denken, aber Infekt und Lungenembolie ausschließen.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Radioiodtherapie (RIT):</b> Schilddrüsenzellen nehmen Iod-131 auf und werden von innen zerstört. Die Wirkung beginnt nach etwa 2–3 Monaten.</p>
<table><tr><th>Punkt</th><th>Was gilt?</th></tr>
<tr><td><b>Gut bei</b></td><td>Autonomie, Basedow-Rückfall, Struma bei hohem Operationsrisiko, papilläres und follikuläres Karzinom nach Operation</td></tr>
<tr><td><b>Verboten</b></td><td>Schwangerschaft, Stillzeit; bei gutartiger Krankheit auch Krebsverdacht</td></tr>
<tr><td><b>Wirkungslos</b></td><td>medulläres und anaplastisches Karzinom: Sie speichern kein Jod</td></tr>
<tr><td><b>Thiamazol</b></td><td>2–3 Tage vorher pausieren (DGN), andere Leitlinien bis 7 Tage; danach oft überbrückend weiter</td></tr>
<tr><td><b>Verhütung</b></td><td>mindestens 4 Monate, Frauen und Männer</td></tr>
<tr><td><b>Stillen</b></td><td>etwa 3 Monate vorher beenden (DGN), mindestens 6 Wochen (EANM)</td></tr>
<tr><td><b>Orbitopathie</b></td><td>Prednison 0,4–0,5 mg/kg täglich ab dem Tag der Kapsel für 4–6 Wochen (DGN); EANM: bei hohem Risiko auch 0,2 mg/kg. Vorher Diabetes, Ulkus, Glaukom beachten. Aktive schwere Form: besser Operation</td></tr>
<tr><td><b>Folge</b></td><td>Unterfunktion: L-Thyroxin, lebenslang kontrollieren</td></tr></table>
<p><b>B. Strahlentherapie:</b> heilend, vor oder nach einer Operation oder lindernd. Bei schmerzhaften Knochenmetastasen reicht oft eine einzige Bestrahlung mit 8 Gy.</p>
<p><b>Nebenwirkungen behandeln:</b></p>
<ul><li><b>Haut:</b> mild waschen, nicht reiben, keine Sonne, lockere Kleidung.</li>
<li><b>Mund und Speiseröhre (Ösophagus):</b> weiche Kost, Spülung, Schmerzmittel, Gewicht kontrollieren.</li>
<li><b>Strahlenpneumonitis:</b> Prednisolon, oft 0,5–1 mg/kg täglich, über Wochen ausschleichen. Die Dosis ist schlecht untersucht.</li></ul>
<p class="kt"><b>Merke:</b> Radioiod nie bei Schwangerschaft oder Stillzeit. Danach mindestens 4 Monate verhüten, auch Männer.</p>
<p class="kt"><b>Merke:</b> Akute Nebenwirkungen heilen meist in Wochen. Späte (Narben, Engstellen, zweiter Krebs) bleiben oft: Deshalb gibt es jahrelange Nachsorge.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p><b>Radioiodtherapie:</b></p>
<ol><li><b>Vorbereitung:</b> TSH, fT3, fT4, Ultraschall, Szintigraphie, Schwangerschaftstest. Ein Radioiodtest misst, wie viel Jod die Drüse aufnimmt. Daraus wird die Menge berechnet.</li>
<li><b>Aufklärung</b> durch den Nuklearmediziner: Alternativen (Operation, Tabletten), Folgen, Verhütung, Einwilligung schriftlich.</li>
<li><b>Station:</b> Kapsel nüchtern schlucken. Kein Besuch. Die Station sammelt das Abwasser, weil Jod im Urin ist.</li>
<li><b>Entlassung</b> nach frühestens 48 Stunden, wenn in 2 m Abstand höchstens 3,5 µSv pro Stunde gemessen werden.</li>
<li><b>Zu Hause:</b> einige Tage Abstand zu Kindern und Schwangeren, gründliche Handhygiene.</li>
<li><b>Kontrolle:</b> Hormone alle 2–3 Wochen, solange Thiamazol nötig ist; Erfolg nach 3–6 Monaten, später jährlich.</li></ol>
<p><b>Strahlentherapie:</b> Tumorkonferenz entscheidet → Aufklärung → Planungs-CT, Markierung auf der Haut → Medizinphysik berechnet den Plan → tägliche Sitzung von wenigen Minuten, meist ambulant → wöchentliche ärztliche Kontrolle.</p>
<p><b>So erklären Sie es:</b> „Die Bestrahlung selbst spüren Sie nicht. Danach strahlen Sie nicht und dürfen Ihre Enkel umarmen. Bitte waschen Sie die Markierungen nicht ab.“</p>
<p class="kt"><b>Merke:</b> Radioiod gibt es in Deutschland nur stationär, zum Schutz von Familie und Umgebung.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Samstagabend: Ein Mann mit Prostatakrebs kann seit heute die Treppe nicht mehr steigen. Er hat seit drei Wochen Rückenschmerzen. Was tun Sie?</p>
<ol><li><b>Untersuchen:</b> Kraft, Gefühlsgrenze, Schließmuskel, Blase mit Ultraschall.</li>
<li><b>Oberarzt sofort anrufen.</b></li>
<li><b>Dexamethason</b> früh, nach Rücksprache, zum Beispiel 16 mg am Tag. Es verringert die Schwellung am Rückenmark. Magenschutz geben, Blutzucker messen.</li>
<li><b>MRT der ganzen Wirbelsäule</b> als Notfall, weil oft mehrere Höhen betroffen sind.</li>
<li><b>Wirbelsäulenchirurgie und Strahlentherapie</b> gleichzeitig anrufen: Behandlung innerhalb von 24 Stunden.</li></ol>
<p><b>Weitere Warnzeichen:</b></p>
<ul><li><b>Hals schwillt, Stridor nach Radioiod:</b> Atemweg sichern, Kortison, Oberarzt.</li>
<li><b>Fieber, Puls über 140, Verwirrtheit nach Radioiod:</b> thyreotoxische Krise, Intensivstation.</li>
<li><b>Fieber unter Radiochemotherapie:</b> Neutropenie ausschließen, sofort Blutkulturen und Antibiotikum.</li></ul>
<p class="kt"><b>Merke:</b> Rückenmarkkompression ist ein Notfall für denselben Tag: Dexamethason, MRT der ganzen Wirbelsäule, Chirurgie und Strahlentherapie.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst für jedes Verfahren:</b> Prinzip → Indikation → Kontraindikation → Ablauf → Aussage → Risiken.</p>
<p><b>Beispiel Szintigraphie:</b> „Ich gebe eine schwach radioaktive Substanz in die Vene. Sie reichert sich je nach Funktion an, die Gammakamera misst das. Ein heißer Knoten ist eine Autonomie, einen kalten kläre ich mit Ultraschall und Punktion.“</p>
<p><b>Typische Fallen:</b></p>
<ul><li>„Kalter Knoten gleich Krebs?“ → Nein, die meisten sind gutartig.</li>
<li>„CT mit Kontrastmittel vor der Szintigraphie?“ → Falsche Reihenfolge: Das Jod blockiert die Schilddrüse.</li>
<li>„Radioiod beim medullären Karzinom?“ → Nein, C-Zellen speichern kein Jod.</li>
<li>„Strahlt der Patient nach dem Linearbeschleuniger?“ → Nein.</li>
<li>„TSH normal, also keine Szintigraphie?“ → Doch, ab 1 cm auch dann. <span class="tag new">NEU</span></li></ul>
<p><b>Strahlenschutz</b> wird oft mitgefragt: rechtfertigende Indikation, Abstand, Aufenthaltszeit, Abschirmung. Einzelheiten stehen im Thema Strahlenschutz.</p>
<p class="kt"><b>Merke:</b> Nennen Sie bei jeder Strahlenanwendung ungefragt die Schwangerschaft. Das erwartet jeder Prüfer.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>Bq</dt><dd>Becquerel</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DGN</dt><dd>Deutsche Gesellschaft für Nuklearmedizin</dd><dt>DNA</dt><dd>Desoxyribonukleinsäure, Erbsubstanz</dd><dt>EANM</dt><dd>European Association of Nuclear Medicine</dd><dt>FDG</dt><dd>Fluordesoxyglukose</dd><dt>fT3, fT4</dt><dd>freies Trijodthyronin, freies Thyroxin</dd><dt>Gy</dt><dd>Gray</dd><dt>MAG3</dt><dd>Mercaptoacetyltriglycin</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>PET</dt><dd>Positronen-Emissions-Tomographie</dd><dt>PSMA</dt><dd>prostataspezifisches Membranantigen</dd><dt>RIT</dt><dd>Radioiodtherapie</dd><dt>SPECT</dt><dd>Einzelphotonen-Emissions-Tomographie</dd><dt>Sv</dt><dd>Sievert</dd><dt>TRAK</dt><dd>TSH-Rezeptor-Antikörper</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
  ],
  summary: [
    { h: 'Szintigraphie – Prinzip', points: [
      'Radioaktiv markierte Substanz (Radiopharmakon/Tracer) wird meist i.v. gegeben, reichert sich funktionsabhängig an; die Gammakamera misst die Gammastrahlung → Funktionsbild (nicht in erster Linie Anatomie)',
      'Häufigstes Nuklid: Technetium-99m (Gammastrahler, Halbwertszeit ca. 6 h); daneben Iod-123 (Diagnostik) und Iod-131 (Therapie)',
      'Planar = zweidimensional; SPECT = rotierende Gammakamera mit Schnittbildern (Einzelphotonen); SPECT/CT bzw. PET/CT verbinden Funktion mit Anatomie',
      'PET: Positronenstrahler (meist Fluor-18, Halbwertszeit ca. 110 min; Gallium-68) – Positron zerstrahlt mit einem Elektron zu zwei gegenläufigen 511-keV-Photonen; SPECT ist keine Variante der PET'
    ] },
    { h: 'Wichtige Untersuchungen', points: [
      'Schilddrüse (⁹⁹ᵐTc-Pertechnetat): heißer Knoten = autonom, fast nie maligne; kalter Knoten = funktionslos → Sonographie, ggf. Feinnadelpunktion (Karzinomrisiko gering, aber relevant); Uptake (TcTU) zur Planung der Radioiodtherapie; Sonographie zeigt die Form, Szintigraphie die Funktion – beide ergänzen sich',
      'Nach jodhaltigem Kontrastmittel ist die Schilddrüse für ca. 4–6 Wochen mit Iod gesättigt und nimmt kaum Tracer auf → Szintigraphie erst danach sinnvoll, Radioiodtherapie frühestens nach 2 Monaten (DGN); deshalb Szintigraphie vor einem geplanten Kontrastmittel-CT',
      'Skelett (⁹⁹ᵐTc-Phosphonate): Knochenmetastasen (Prostata, Mamma, Lunge, Niere), Osteomyelitis, okkulte Frakturen, Lockerung von Prothesen',
      'Lungenventilations-/Perfusionsszintigraphie: Lungenembolie bei Kontraindikation gegen CT-Kontrastmittel und in der Schwangerschaft; Mismatch (Perfusionsdefekt bei erhaltener Ventilation) spricht für Embolie; auch bei chronisch-thromboembolischer pulmonaler Hypertonie',
      'Myokardperfusions-SPECT (Belastung/Ruhe): Ischämienachweis bei KHK-Verdacht; Nierenfunktionsszintigraphie (MAG3): seitengetrennte Funktion, Abflussstörung',
      'FDG-PET/CT: erhöhter Glukosestoffwechsel – Staging (Lymphome, Bronchialkarzinom), Rezidivsuche, Fieber unklarer Ursache, Vitalitätsdiagnostik des Herzmuskels, Demenzdiagnostik; falsch positiv bei Entzündung; PSMA-PET beim Prostatakarzinom; beim Hodgkin-Lymphom ersetzt ein unauffälliges PET/CT die Knochenmarkbiopsie und steuert die Therapie, beim Ösophaguskarzinom gehört es zum Staging'
    ] },
    { h: 'Radioiodtherapie (RIT)', points: [
      'Iod-131 (oral als Natriumiodid) wird von Thyreozyten aufgenommen; Betastrahlung (Reichweite im Gewebe nur ca. 1–2 mm) zerstört gezielt Schilddrüsengewebe; Gammaanteil erlaubt Bildgebung; physikalische Halbwertszeit ca. 8 Tage',
      'Indikationen: funktionelle Autonomie (uni-/multifokal), Morbus Basedow (Rezidiv oder Versagen der Thyreostatika, als definitive Therapie), Strumaverkleinerung, differenziertes (papilläres/follikuläres) Schilddrüsenkarzinom nach Thyreoidektomie',
      'Nicht wirksam beim medullären (C-Zell) und anaplastischen Karzinom (speichern kein Iod)',
      'Kontraindikationen: Schwangerschaft und Stillzeit (vorher Schwangerschaft ausschließen, danach mindestens 4 Monate sicher verhüten, auch Männer); Iodkontamination (z. B. Kontrastmittel, Amiodaron) mindert die Wirkung',
      'In Deutschland nur stationär auf einer nuklearmedizinischen Therapiestation (Strahlenschutz, Entlassung erst unterhalb der Grenzwerte der Ortsdosisleistung)'
    ] },
    { h: 'RIT – Nebenwirkungen und Nachsorge', points: [
      'Hypothyreose: häufig, beim Morbus Basedow meist Therapieziel → lebenslang L-Thyroxin und TSH-Kontrollen',
      'Strahlenthyreoiditis (Schwellung, Schmerz, vorübergehende Hyperthyreose), Sialadenitis, Geschmacksstörung, Übelkeit/Gastritis',
      'Endokrine Orbitopathie kann sich beim Basedow nach RIT verschlechtern → Glukokortikoid-Prophylaxe bei Risiko (z. B. Raucher, aktive Orbitopathie), Rauchstopp',
      'Bei hohen kumulativen Aktivitäten (Karzinom) seltene Spätfolgen: Zweitmalignome, Knochenmarkschädigung, Lungenfibrose bei diffusen Lungenmetastasen; bei benignen Erkrankungen kein relevant erhöhtes Krebsrisiko'
    ] },
    { h: 'Strahlentherapie – Prinzip', points: [
      'Dritte Säule der Tumortherapie neben Operation und Systemtherapie; ionisierende Strahlung schädigt die DNA (direkt und über Radikale) → Zelltod v. a. teilungsaktiver Zellen; Dosis in Gray (Gy)',
      'Fraktionierung schont gesundes Gewebe (Reparatur zwischen den Sitzungen): konventionell 1,8–2,0 Gy pro Tag, 5 × pro Woche; Hypofraktionierung (weniger, höhere Einzeldosen) z. B. nach brusterhaltender Operation Standard',
      'Teletherapie (perkutan, Linearbeschleuniger, aus mehreren Richtungen; Stereotaxie/Radiochirurgie mit sehr hoher, präziser Dosis); Brachytherapie (Quelle im oder am Tumor: Afterloading, Seeds)',
      'Einsatz: kurativ (primär, z. B. Larynx-, Prostata-, Analkarzinom als Radiochemotherapie), neoadjuvant (Downstaging, z. B. Rektumkarzinom), adjuvant (z. B. nach brusterhaltender Mammakarzinom-OP), palliativ (Knochenschmerz, Rückenmarkkompression, Hirnmetastasen, Blutung)',
      'Gutartige Indikationen in niedriger Dosis: Arthrose- und Sehnenschmerz (z. B. Fersensporn), endokrine Orbitopathie, Prophylaxe heterotoper Ossifikationen, Keloid'
    ] },
    { h: 'Strahlentherapie – Nebenwirkungen', points: [
      'Akut (während und bis ca. 90 Tage danach): Müdigkeit, Übelkeit, Radiodermatitis, Mukositis (Stomatitis, Ösophagitis mit Dysphagie, Enteritis mit Diarrhö, Zystitis, Proktitis), Blutbildveränderungen bei Bestrahlung großer Knochenmarkareale',
      'Strahlenpneumonitis typisch wenige Wochen bis Monate nach Thoraxbestrahlung (Husten, Dyspnoe, Fieber) → Glukokortikoide',
      'Spät (Monate bis Jahre): Fibrose (Lunge, Haut, Darm), Strikturen, Lymphödem, KHK und Herzklappenschäden, Hypothyreose nach Halsbestrahlung, Infertilität, Leukenzephalopathie/kognitive Störungen nach Schädelbestrahlung',
      'Zweitmalignome (z. B. Mammakarzinom nach Mantelfeldbestrahlung beim Hodgkin-Lymphom, Sarkome im Feld, Schilddrüsenkarzinom)'
    ] }
  ],
  updates: [
    { text: 'Quelle: „SPECT ist eine Variante der PET“. Falsch – SPECT arbeitet mit Einzelphotonen-Strahlern (z. B. ⁹⁹ᵐTc) und rotierender Gammakamera, PET mit Positronenstrahlern und Koinzidenzmessung.', ref: 'Nuklearmedizinische Grundlagen' },
    { text: 'Quelle nennt ein Risiko für Sekundärmalignome/Leukämie von etwa 1 % nach Radioiodtherapie. Für die RIT gutartiger Schilddrüsenerkrankungen ist kein relevant erhöhtes Krebsrisiko belegt; ein geringer Anstieg betrifft hohe kumulative Aktivitäten beim Schilddrüsenkarzinom.', ref: 'EANM-Leitlinie Radioiodtherapie benigner Schilddrüsenerkrankungen (2023)' },
    { text: 'Nach brusterhaltender Operation ist die hypofraktionierte Bestrahlung (z. B. ca. 40 Gy in 15 Fraktionen) Standard statt konventioneller Fraktionierung. 26 Gy in 5 Fraktionen sind nach Aufklärung über fehlende Langzeitdaten möglich.', ref: 'S3-Leitlinie Mammakarzinom, Version 5.1 (2026)' },
    { text: 'Quelle: Nach jodhaltigem Kontrastmittel 4–6 Wochen warten. Das gilt für die Szintigraphie (Leitlinie: mindestens 4 Wochen). Vor einer Radioiodtherapie sollen es mindestens 2 Monate sein, nach Amiodaron etwa 12 Monate.', ref: 'S1-Leitlinien Schilddrüsenszintigraphie und Radioiodtherapie (DGN 2022)' },
    { text: 'Früher machte man die Schilddrüsenszintigraphie vor allem bei niedrigem TSH. Heute wird sie bei Knoten ab 1 cm auch bei normalem TSH empfohlen, weil autonome Knoten ein normales TSH haben können.', ref: 'S1-Leitlinie Schilddrüsenszintigraphie (DGN 2022), S3-Leitlinie Schilddrüsenkarzinom (2025)' }
  ],
  bilder: [
    {titel: "Gamma macht Bilder, Beta behandelt", abschnitt: "2. Grundlagen", text: "In beiden Bildern sitzt der Tracer im roten Kreis. Links fliegen Gammastrahlen aus dem Körper heraus, eine Kamera fängt sie auf. Rechts kommen Betastrahlen nur ein bis zwei Millimeter weit: Sie zerstören genau die Zellen, die den Stoff aufgenommen haben.", svg: "<svg viewBox=\"0 0 440 210\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"b\">Gammastrahlen</text><ellipse class=\"fp\" cx=\"84\" cy=\"104\" rx=\"62\" ry=\"50\"/><ellipse class=\"ln\" cx=\"84\" cy=\"104\" rx=\"62\" ry=\"50\"/><circle class=\"fbad\" cx=\"84\" cy=\"104\" r=\"16\"/><circle class=\"bad\" cx=\"84\" cy=\"104\" r=\"16\"/><text x=\"84\" y=\"146\" text-anchor=\"middle\" class=\"sm\">Körper</text><path class=\"warn\" d=\"M100 100 L176 84 M168.5 81.3 L176 84 L170.2 89.5\" style=\"stroke-width:3\"/><path class=\"warn\" d=\"M100 106 L176 106 M169.2 101.8 L176 106 L169.2 110.2\" style=\"stroke-width:3\"/><path class=\"warn\" d=\"M100 112 L176 128 M170.2 122.5 L176 128 L168.5 130.7\" style=\"stroke-width:3\"/><rect class=\"fa\" x=\"180\" y=\"70\" width=\"28\" height=\"72\"/><path class=\"ac\" d=\"M180 70 h28 v72 h-28 Z\"/><text x=\"194\" y=\"160\" text-anchor=\"middle\" class=\"sm\">Kamera</text><text x=\"110\" y=\"184\" text-anchor=\"middle\" class=\"sm b tac\">verlassen den Körper: Bild</text><text x=\"110\" y=\"200\" text-anchor=\"middle\" class=\"sm\">Technetium-99m, Fluor-18</text><text x=\"330\" y=\"18\" text-anchor=\"middle\" class=\"b\">Betastrahlen</text><ellipse class=\"fp\" cx=\"330\" cy=\"104\" rx=\"62\" ry=\"50\"/><ellipse class=\"ln\" cx=\"330\" cy=\"104\" rx=\"62\" ry=\"50\"/><circle class=\"fbad\" cx=\"330\" cy=\"104\" r=\"16\"/><circle class=\"bad\" cx=\"330\" cy=\"104\" r=\"16\"/><text x=\"330\" y=\"146\" text-anchor=\"middle\" class=\"sm\">Körper</text><path class=\"bad\" d=\"M348 104 L361 104 M354.2 99.8 L361 104 L354.2 108.2\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M343 117 L352 126 M350.1 118.2 L352 126 L344.2 124.1\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M330 122 L330 135 M334.2 128.2 L330 135 L325.8 128.2\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M317 117 L308 126 M315.8 124.1 L308 126 L309.9 118.2\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M312 104 L299 104 M305.8 108.2 L299 104 L305.8 99.8\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M317 91 L308 82 M309.9 89.8 L308 82 L315.8 83.9\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M330 86 L330 73 M325.8 79.8 L330 73 L334.2 79.8\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M343 91 L352 82 M344.2 83.9 L352 82 L350.1 89.8\" style=\"stroke-width:3\"/><text x=\"330\" y=\"184\" text-anchor=\"middle\" class=\"sm b tbad\">1–2 mm weit: zerstören Zellen</text><text x=\"330\" y=\"200\" text-anchor=\"middle\" class=\"sm\">Iod-131 in der Schilddrüse</text></svg>"},
    {titel: "Warum viele kleine Sitzungen?", abschnitt: "3. So wirken Strahlen auf Zellen", text: "Jeder Zacken ist eine Sitzung. Beide Gewebe verlieren Zellen. In der Pause bis zum nächsten Tag repariert gesundes Gewebe fast alles (grün), der Tumor schafft das schlechter (rot). Nach vielen Sitzungen ist der Unterschied groß. Die Zahlen sind ein vereinfachtes Beispiel.", svg: "<svg viewBox=\"0 0 450 212\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"8\" y=\"16\" text-anchor=\"start\" class=\"sm\">lebende Zellen in % (Beispiel)</text><path class=\"ln\" d=\"M56 26 V170 H440\"/><path class=\"ln\" d=\"M51 170 H56\"/><text x=\"47\" y=\"174\" text-anchor=\"end\" class=\"sm\">0</text><path class=\"ln\" d=\"M51 102 H56\"/><text x=\"47\" y=\"106\" text-anchor=\"end\" class=\"sm\">50</text><path class=\"ln\" d=\"M51 35 H56\"/><text x=\"47\" y=\"39\" text-anchor=\"end\" class=\"sm\">100</text><path class=\"ok\" d=\"M56 35 L65 69 C87 42 99 42 118 42 L127 74 C149 49 161 49 180 49 L189 80 C211 56 223 56 242 56 L251 85 C273 62 285 62 304 62 L313 89 C335 68 347 68 366 68 \" style=\"stroke-width:4\"/><path class=\"bad\" d=\"M56 35 L65 86 C87 76 99 76 118 76 L127 112 C149 105 161 105 180 105 L189 130 C211 125 223 125 242 125 L251 142 C273 139 285 139 304 139 L313 151 C335 148 347 148 366 148 \" style=\"stroke-width:4\"/><text x=\"436\" y=\"42\" text-anchor=\"end\" class=\"sm b tok\">gesundes Gewebe erholt sich</text><text x=\"330\" y=\"122\" text-anchor=\"start\" class=\"sm b tbad\">Tumor schrumpft</text><path class=\"ln\" d=\"M56 170 H440\"/><path class=\"ln\" d=\"M65 170 v6\"/><text x=\"65\" y=\"189\" text-anchor=\"middle\" class=\"sm\">1</text><path class=\"ln\" d=\"M127 170 v6\"/><text x=\"127\" y=\"189\" text-anchor=\"middle\" class=\"sm\">2</text><path class=\"ln\" d=\"M189 170 v6\"/><text x=\"189\" y=\"189\" text-anchor=\"middle\" class=\"sm\">3</text><path class=\"ln\" d=\"M251 170 v6\"/><text x=\"251\" y=\"189\" text-anchor=\"middle\" class=\"sm\">4</text><path class=\"ln\" d=\"M313 170 v6\"/><text x=\"313\" y=\"189\" text-anchor=\"middle\" class=\"sm\">5</text><text x=\"248\" y=\"205\" text-anchor=\"middle\" class=\"sm tmut\">Behandlungstag: jeder Zacken ist eine Sitzung</text></svg>"}
  ],
  notes: {
    'Szintigraphie': 'Der Patient bekommt eine kleine Menge eines radioaktiven Stoffs, eine Kamera misst, wo er sich sammelt. Man sieht, wie ein Organ arbeitet, nicht genau, wie es aussieht.',
    'Radiopharmakon/Tracer': 'Zwei Teile: ein Stoff, der in ein bestimmtes Gewebe geht, und ein radioaktives Atom, das ihn sichtbar macht. Die Menge ist so klein, dass sie im Körper sonst nichts bewirkt.',
    'Gammakamera': 'Gerät, das Gammastrahlen aus dem Körper auffängt. Anders als beim Röntgen strahlt der Patient, nicht das Gerät.',
    'Technetium-99m': 'Das übliche radioaktive Atom der Diagnostik. Es sendet Gammastrahlen, die gut messbar sind, und nach etwa 6 Stunden ist die Hälfte zerfallen. Darum ist die Belastung gering.',
    'Halbwertszeit': 'Zeit, bis die Hälfte der radioaktiven Atome zerfallen ist. Kurz ist gut für die Diagnostik (wenig Belastung), länger ist nötig für die Therapie.',
    'Iod-123': 'Radioaktives Jod für die Diagnostik: Es sendet Gammastrahlen, aber keine gewebezerstörende Betastrahlung. Nicht mit Iod-131 zur Therapie verwechseln.',
    'SPECT': 'Single Photon Emission Computed Tomography: Die Gammakamera dreht sich um den Patienten, der Computer rechnet Schnittbilder. So kann man die Tiefe eines Herdes bestimmen.',
    'CT': 'Computertomographie. Kombiniert mit PET oder SPECT zeigt das CT den genauen Ort und die Nuklearmedizin die Aktivität an diesem Ort.',
    'PET': 'Positronen-Emissions-Tomographie: Der Stoff sendet Positronen. Treffen sie auf Elektronen, entstehen zwei Strahlen in Gegenrichtung. So findet das Gerät den Ort sehr genau, genauer als SPECT.',
    '511-keV-Photonen': 'keV = Kiloelektronenvolt, Maß für die Energie. Beide Strahlen fliegen gleichzeitig in Gegenrichtung. Nur wenn zwei Detektoren gleichzeitig etwas messen, zählt das Gerät es.',
    'heißer Knoten': 'Dieser Knoten nimmt mehr Stoff auf als das übrige Schilddrüsengewebe, er bildet selbstständig Hormone. Eine Punktion ist meist nicht nötig, weil er fast nie Krebs ist.',
    'kalter Knoten': 'Dieser Knoten nimmt keinen Stoff auf. Er kann Zyste, Narbe, gutartiger Knoten oder selten Krebs sein. Darum schaut man ihn im Ultraschall genau an.',
    'TcTU': 'Technetium-Uptake: Anteil des Technetiums in Prozent, den die Schilddrüse aufnimmt. Er zeigt, wie aktiv sie ist. Hoch bei Basedow, niedrig bei Thyreoiditis oder nach Kontrastmittel.',
    'mit Iod gesättigt': 'Die Schilddrüse hat so viel Jod aus dem Kontrastmittel bekommen, dass sie kein weiteres aufnimmt. Auf Station heißt das: erst Szintigraphie, dann Kontrastmittel-CT planen, falls das CT warten kann.',
    '⁹⁹ᵐTc-Phosphonate': 'Technetium an einen Stoff gekoppelt, der sich in Knochen mit aktivem Umbau einlagert. Er zeigt Metastasen, Brüche und Entzündungen. Welche Ursache vorliegt, klärt meist erst Röntgen, CT oder MRT.',
    'okkulte Frakturen': 'Knochenbrüche, die man im Röntgenbild nicht sieht. Der Patient hat Schmerzen, das Bild ist normal. Heute klärt man das meist mit MRT oder CT.',
    'Mismatch': 'Belüftung und Durchblutung passen nicht zusammen: Luft kommt an, Blut nicht. Das spricht für ein Gerinnsel in der Lungenarterie. Bei einer Pneumonie fehlt meist beides.',
    'chronisch-thromboembolischer pulmonaler Hypertonie': 'Alte, nicht aufgelöste Lungenembolien erhöhen dauerhaft den Druck im Lungenkreislauf. Man denkt daran, wenn 3 Monate nach einer Embolie noch Luftnot besteht. Die Szintigraphie ist dann der wichtigste Suchtest.',
    'Myokardperfusions-SPECT': 'Zeigt die Durchblutung des Herzmuskels in Ruhe und unter Belastung. Fehlt sie nur unter Belastung, ist es eine Ischämie. Fehlt sie auch in Ruhe, ist es eher eine Narbe.',
    'KHK': 'Koronare Herzkrankheit: verengte Herzkranzgefäße. Unter Belastung bekommt der Herzmuskel zu wenig Blut, das macht die Szintigraphie sichtbar.',
    'MAG3': 'Mercaptoacetyltriglycin, an Technetium gekoppelt: Stoff, den die Niere rasch ausscheidet. Man sieht, wie viel Prozent jede Niere leistet. Wichtig, bevor man eine Niere entfernt.',
    'FDG-PET': 'PET mit radioaktivem Zucker. Viele Tumoren verbrauchen viel Zucker und leuchten. Der Patient muss nüchtern sein und einen normalen Blutzucker haben, sonst nehmen die Tumorzellen den Stoff schlechter auf.',
    'FDG': 'Fluordesoxyglukose: Traubenzucker mit radioaktivem Fluor-18. Die Zelle nimmt ihn auf, kann ihn aber nicht weiter abbauen. Er bleibt liegen und wird messbar.',
    'Rezidivsuche': 'Suche, ob ein behandelter Tumor zurückgekommen ist (Rezidiv = Rückfall).',
    'falsch positiv bei Entzündung': 'Auch Entzündungszellen verbrauchen viel Zucker und leuchten. Ein heller Lymphknoten kann also Tumor, Infekt oder Sarkoidose sein. Im Zweifel braucht man eine Biopsie.',
    'PSMA-PET': 'PSMA = prostataspezifisches Membranantigen, sitzt auf Prostatakrebszellen. Ein radioaktiver Stoff bindet daran und zeigt auch sehr kleine Metastasen. Nicht mit PSA verwechseln, dem Blutwert.',
    'RIT': 'Radioiodtherapie: Behandlung mit radioaktivem Jod (Iod-131). Die Schilddrüse sammelt es selbst ein und wird von innen bestrahlt.',
    'Thyreozyten': 'Schilddrüsenzellen, die Hormone bilden. Sie nehmen als fast einzige Körperzellen viel Jod auf, darum trifft die Behandlung gezielt sie.',
    'Betastrahlung': 'Schnelle Elektronen, die nur etwa 1–2 mm weit kommen. Sie zerstören die Zelle, in der das Jod liegt, und die Nachbarn. Das Gewebe weiter weg bleibt geschont.',
    'funktionelle Autonomie': 'Teile der Schilddrüse bilden Hormone, ohne auf das Steuerhormon TSH zu hören. Unifokal = ein Knoten, multifokal = mehrere.',
    'Thyreostatika': 'Medikamente, die die Hormonbildung hemmen, z. B. Thiamazol. Beim Basedow gibt man sie etwa 12–18 Monate. Kommt die Krankheit zurück, folgt Radioiod oder Operation.',
    'differenziertes': 'Die Krebszellen ähneln noch normalen Schilddrüsenzellen und nehmen Jod auf. Nur deshalb wirkt Radioiod auch gegen Metastasen.',
    'medullären (C-Zell)': 'Dieser Krebs entsteht aus den C-Zellen, die Calcitonin bilden, nicht aus Schilddrüsenhormon-Zellen. C-Zellen nehmen kein Jod auf, darum hilft hier vor allem die Operation.',
    'anaplastischen': 'Völlig entartete, sehr aggressive Krebszellen. Sie haben die Fähigkeit verloren, Jod aufzunehmen.',
    'Iodkontamination': 'Der Körper hat schon viel normales Jod bekommen, z. B. durch Kontrastmittel oder Amiodaron. Die Schilddrüse ist „satt“ und nimmt das radioaktive Jod nicht auf. Darum vor der Therapie gezielt danach fragen.',
    'Ortsdosisleistung': 'Strahlung, die man in einem festen Abstand vom Patienten pro Stunde misst. Erst wenn sie unter dem Grenzwert liegt, darf er nach Hause. So werden Familie und Umgebung geschützt.',
    'TSH': 'Steuerhormon der Hypophyse für die Schilddrüse. Hoch = Schilddrüse arbeitet zu wenig, niedrig = zu viel. Nach Radioiod kontrolliert man es regelmäßig, um die Unterfunktion früh zu behandeln.',
    'Strahlenthyreoiditis': 'Entzündung der Schilddrüse durch die Bestrahlung, meist in den ersten Tagen. Zerstörte Zellen geben gespeicherte Hormone ab, darum kurz Überfunktion. Kühlen und Entzündungshemmer helfen.',
    'Sialadenitis': 'Entzündung der Speicheldrüsen. Auch sie nehmen etwas Jod auf. Bei gutartigen Krankheiten sehr selten. Bei hohen Dosen gegen Krebs lässt man viel trinken und saure Bonbons lutschen.',
    'Endokrine Orbitopathie': 'Augenbeteiligung beim Morbus Basedow: Antikörper lassen das Gewebe hinter dem Auge anschwellen. Die Augen treten hervor, Doppelbilder sind möglich. Rauchen verschlechtert sie deutlich.',
    'kumulativen Aktivitäten': 'Summe aller radioaktiven Dosen über mehrere Behandlungen, gemessen in Becquerel. Je höher die Summe, desto größer das Risiko für Spätfolgen.',
    'Zweitmalignome': 'Neue, andere Krebserkrankungen, die durch die Behandlung entstehen, oft erst nach vielen Jahren. Darum ist die Nachsorge lang.',
    'DNA': 'Erbsubstanz der Zelle. Strahlung zerbricht sie. Gesunde Zellen reparieren den Schaden meist besser als Tumorzellen, darauf beruht die Strahlentherapie.',
    'Radikale': 'Sehr reaktive Teilchen, die entstehen, wenn Strahlung Wasser in der Zelle spaltet. Sie greifen die DNA an. Dafür braucht es Sauerstoff, schlecht durchblutete Tumoren sind darum weniger empfindlich.',
    'Gray (Gy)': 'Maß für die Energie, die das Gewebe pro Kilogramm aufnimmt. In der Strahlentherapie benutzt man Gray, im Strahlenschutz Sievert, weil dort das Risiko zählt.',
    'Fraktionierung': 'Die Gesamtdosis wird auf viele kleine Sitzungen verteilt. In den Pausen repariert sich gesundes Gewebe, der Tumor weniger. Darum kommen Patienten über Wochen fast täglich.',
    'Hypofraktionierung': 'Weniger Sitzungen mit höherer Einzeldosis. Bei Brustkrebs ist das genauso wirksam und für die Patientin bequemer: etwa 3 statt 5–6 Wochen.',
    'Teletherapie': 'Bestrahlung von außen durch die Haut (tele = fern). Der Patient spürt davon nichts und strahlt danach nicht.',
    'Linearbeschleuniger': 'Gerät, das Elektronen stark beschleunigt und damit sehr energiereiche Strahlen erzeugt. Es dreht sich um den Patienten. Im Tumor treffen sich die Strahlen, die Haut wird geschont.',
    'Stereotaxie/Radiochirurgie': 'Sehr genaue Bestrahlung eines kleinen Ziels mit hoher Dosis in einer oder wenigen Sitzungen, z. B. bei einer Hirnmetastase. Geschnitten wird dabei nicht.',
    'Afterloading': 'Zuerst legt man leere Röhrchen an den Tumor. Erst wenn das Personal den Raum verlassen hat, fährt die Strahlenquelle automatisch hinein. So wird das Personal geschützt.',
    'Seeds': 'Reiskorngroße radioaktive Stifte, die dauerhaft in den Tumor eingesetzt werden, z. B. beim frühen Prostatakrebs.',
    'kurativ': 'Mit dem Ziel zu heilen. Das Gegenteil ist palliativ: Beschwerden lindern, wenn Heilung nicht möglich ist. Dieses Ziel muss der Patient in der Aufklärung verstehen.',
    'neoadjuvant (Downstaging': 'Neoadjuvant = Behandlung vor der Operation. Downstaging = Der Tumor wird kleiner und lässt sich besser vollständig entfernen.',
    'adjuvant': 'Zusätzliche Behandlung nach der Operation. Sie soll einzelne verbliebene Krebszellen zerstören, die man nicht sieht, und so einen Rückfall verhindern.',
    'Rückenmarkkompression': 'Eine Metastase in der Wirbelsäule drückt auf das Rückenmark. Zeichen: Rückenschmerz, Schwäche der Beine, Blasenstörung. Notfall: sofort Kortison, MRT und noch am selben Tag Neurochirurgie und Strahlentherapie anrufen.',
    'heterotoper Ossifikationen': 'Knochen bildet sich an falscher Stelle in Muskeln, z. B. nach einer Hüftprothese. Das Gelenk wird steif. Eine einzelne niedrige Bestrahlung um die Operation kann das verhindern.',
    'Keloid': 'Wuchernde Narbe, die über die Wunde hinauswächst und nach dem Entfernen oft wiederkommt. Eine niedrige Bestrahlung direkt danach senkt das Risiko.',
    'Mukositis': 'Entzündung der Schleimhaut. Schleimhautzellen teilen sich schnell und sind darum sehr strahlenempfindlich. Welche Beschwerden entstehen, hängt vom bestrahlten Ort ab.',
    'Strahlenpneumonitis': 'Entzündung der bestrahlten Lunge ohne Bakterien, meist 1–6 Monate danach. Sie sieht aus wie eine Pneumonie. Die Frage nach früherer Bestrahlung führt zur Diagnose, behandelt wird mit Kortison.',
    'Strikturen': 'Narbige Engstellen, z. B. in Speiseröhre oder Darm. Sie entstehen Monate bis Jahre nach der Bestrahlung und machen Schluckstörung oder Darmverschluss.',
    'Leukenzephalopathie': 'Schädigung der weißen Hirnsubstanz. Folgen sind langsames Denken und Gedächtnisstörungen, oft erst Monate bis Jahre nach Bestrahlung des Kopfes.',
    'Mantelfeldbestrahlung': 'Frühere große Bestrahlung von Hals, Achseln und Brustkorb beim Hodgkin-Lymphom. Damals bestrahlte Frauen haben ein hohes Brustkrebsrisiko und brauchen eine intensivierte Früherkennung.',
    'Tracer': 'Kurzwort für den radioaktiv markierten Stoff. Er folgt dem normalen Stoffwechsel und verrät durch seine Strahlung, wohin er gegangen ist.',
    'Becquerel (Bq)': 'Zahl der Atome, die pro Sekunde zerfallen. Damit gibt man die Menge eines radioaktiven Stoffs an, meist in Megabecquerel. Über den Schaden im Körper sagt sie allein nichts.',
    'Sievert (Sv)': 'Maß für das Strahlenrisiko des Menschen. Es berücksichtigt Strahlenart und Empfindlichkeit der Organe. Im Alltag rechnet man in Tausendsteln, also Millisievert.',
    '3,5 µSv': 'Mikrosievert = Millionstel Sievert. Dieser Messwert in 2 m Abstand pro Stunde entspricht etwa 250 Megabecquerel Jod, die noch im Körper sind.',
    'Radioiodtest': 'Einige Tage vor der Behandlung schluckt man eine sehr kleine Menge radioaktives Jod. Man misst, wie viel die Schilddrüse aufnimmt und wie lange es bleibt. So lässt sich die Therapiedosis berechnen.',
    'DGN': 'Deutsche Gesellschaft für Nuklearmedizin. Sie schreibt die deutschen Handlungsempfehlungen für Szintigraphie und Radioiodtherapie.',
    'EANM': 'European Association of Nuclear Medicine, die europäische Fachgesellschaft für Nuklearmedizin.',
    'TRAK': 'TSH-Rezeptor-Antikörper. Sie schalten die Schilddrüse beim Morbus Basedow dauernd an. Der Nachweis im Blut sichert die Diagnose.',
    'fT3': 'Freies Trijodthyronin, das wirksame Schilddrüsenhormon. Zusammen mit fT4 zeigt es, ob wirklich eine Überfunktion besteht.',
    'fT4': 'Freies Thyroxin, das Vorratshormon der Schilddrüse. TSH niedrig und fT4 hoch bedeutet manifeste Überfunktion; fT4 normal bedeutet latente.',
    'COPD': 'Chronisch obstruktive Lungenerkrankung: dauerhaft verengte Atemwege, meist durch Rauchen. Schlecht belüftete Bereiche werden auch schlecht durchblutet, darum sieht man beides vermindert.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder mit Magnetfeld, ohne Röntgenstrahlen. Nur sie zeigt das Rückenmark gut.',
    'Planungs-CT': 'CT in genau der Lage, in der später bestrahlt wird. Darauf zeichnet der Strahlentherapeut Tumor und empfindliche Organe ein.',
    'Medizinphysik': 'Fachleute für Strahlen. Sie berechnen, aus welchen Richtungen und wie lange bestrahlt wird, damit der Tumor genug und das gesunde Gewebe wenig Dosis bekommt.',
    'Neutropenie': 'Zu wenige neutrophile Abwehrzellen, unter 500/µl besonders gefährlich. Fieber kann dann das einzige Zeichen einer Sepsis sein. Antibiotikum innerhalb einer Stunde.',
    'Stridor': 'Pfeifendes Geräusch beim Einatmen. Es zeigt eine Enge an Kehlkopf oder Luftröhre und ist ein Notfallzeichen.',
    'Myelom': 'Krebs der Plasmazellen im Knochenmark. Er löst Knochen auf. Zur Suche nimmt man ein Ganzkörper-CT mit niedriger Dosis, nicht die Szintigraphie.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Nach Bestrahlung kann er auch ohne Infekt leicht erhöht sein. Deshalb entscheidet nicht der Wert allein, sondern Verlauf, Bild und Erregersuche.',
    'Radioiodtherapie': 'Der Patient schluckt radioaktives Iod. Fast nur die Schilddrüse nimmt es auf, deshalb werden dort Zellen von innen bestrahlt und der übrige Körper geschont.',
    'Positronenstrahler': 'Stoffe, die beim Zerfall positiv geladene Teilchen abgeben. Trifft so ein Teilchen auf ein Elektron, entstehen zwei Strahlen in entgegengesetzter Richtung. Daraus berechnet das PET-Gerät den Ort.',
    'Brachytherapie': 'Bestrahlung aus nächster Nähe: Die Strahlenquelle liegt im Tumor oder direkt daneben. Vorteil: hohe Dosis am Tumor, wenig Strahlung für die Umgebung.',
    'Radiochemotherapie': 'Bestrahlung und Chemotherapie zur gleichen Zeit. Das Medikament macht Tumorzellen empfindlicher für Strahlen. Die Wirkung steigt, die Nebenwirkungen auch.',
    'Tumorkonferenz': 'Regelmäßiges Treffen von Ärzten mehrerer Fächer. Sie besprechen jeden Krebspatienten und geben eine gemeinsame Therapieempfehlung, die in die Akte kommt. Auf Station melden Sie Ihren Patienten dafür an.',
    'Amiodaron': 'Mittel gegen Herzrhythmusstörungen mit sehr viel Iod. Es sättigt die Schilddrüse für Monate. Radioaktives Iod wird dann kaum aufgenommen, und Untersuchung oder Therapie gelingt nicht.'
  },
  flashcards: [
    { q: 'Welches Nuklid wird für die Schilddrüsenszintigraphie meist verwendet?', a: '⁹⁹ᵐTc-Pertechnetat.' },
    { q: 'Was bedeutet ein heißer Schilddrüsenknoten in der Szintigraphie?', a: 'Funktionelle Autonomie; fast nie maligne.' },
    { q: 'Was ist bei einem kalten Schilddrüsenknoten in der Szintigraphie der nächste Schritt?', a: 'Sonographie (Risikostratifizierung) und ggf. Feinnadelpunktion.' },
    { q: 'Welcher Tracer wird bei der PET meist verwendet?', a: '¹⁸F-Fluordesoxyglukose (FDG).' },
    { q: 'Wie lang ist die Halbwertszeit von Iod-131 (Radioiodtherapie)?', a: 'Ca. 8 Tage.' },
    { q: 'Wie lange nach jodhaltigem Kontrastmittel ist eine Schilddrüsenszintigraphie nicht aussagekräftig?', a: 'Ca. 4–6 Wochen (Schilddrüse mit Iod gesättigt, kaum Traceraufnahme).' },
    { q: 'Was sind die wichtigsten Kontraindikationen der Radioiodtherapie?', a: 'Schwangerschaft und Stillzeit.' },
    { q: 'Welche Schilddrüsenkarzinome sprechen nicht auf Radioiod an?', a: 'Medulläres und anaplastisches Karzinom.' },
    { q: 'Was ist die häufigste Folge der Radioiodtherapie (RIT) beim Morbus Basedow?', a: 'Hypothyreose (lebenslang L-Thyroxin).' },
    { q: 'Welche Einzeldosis ist bei der konventionell fraktionierten Strahlentherapie üblich?', a: '1,8–2,0 Gy pro Tag, 5 × pro Woche.' },
    { q: 'Was ist Brachytherapie?', a: 'Bestrahlung mit der Quelle im oder direkt am Tumor (z. B. Afterloading, Seeds).' },
    { q: "Welche Strahlung nutzt die Nuklearmedizin für Bilder, welche, um Gewebe zu zerstören?", a: "Gammastrahlen verlassen den Körper und machen Bilder. Betastrahlen reichen nur 1–2 mm weit und zerstören Zellen." },
    { q: "Wie lange müssen Patienten nach einer Radioiodtherapie verhüten?", a: "Mindestens 4 Monate, Frauen und Männer." },
    { q: "Wann darf ein Patient nach Radioiod nach Hause?", a: "Frühestens nach 48 Stunden und wenn in 2 m Abstand höchstens 3,5 µSv pro Stunde gemessen werden." },
    { q: "Warum muss der Patient vor einer FDG-PET nüchtern sein?", a: "Blutzucker und Insulin lenken den radioaktiven Zucker in die Muskeln, der Tumor nimmt weniger auf. Mindestens 4 Stunden nüchtern." },
    { q: "Warum sieht man ein Myelom in der Skelettszintigraphie oft nicht?", a: "Der Tracer zeigt Knochenaufbau, das Myelom baut Knochen nur ab." },
    { q: "Was spricht in der Lungenszintigraphie für eine Embolie?", a: "Ein Mismatch: Der Bereich ist belüftet, aber nicht durchblutet." },
    { q: "Was sind die ersten Schritte bei Verdacht auf Rückenmarkkompression durch Metastasen?", a: "Oberarzt, Dexamethason, Notfall-MRT der ganzen Wirbelsäule, Wirbelsäulenchirurgie und Strahlentherapie. Behandlung innerhalb von 24 Stunden." },
    { q: "Woran erkennen Sie eine Strahlenpneumonitis?", a: "Husten, Luftnot und Fieber Wochen bis Monate nach Thoraxbestrahlung, Schatten im Bestrahlungsfeld, keine Besserung unter Antibiotika." }
  ],
  pruefung: [
    { q: 'Wann ist eine Schilddrüsenszintigraphie indiziert und was sagt sie aus?', a: 'Die Szintigraphie ist sinnvoll bei Schilddrüsenknoten über etwa 1 cm, besonders bei niedrigem TSH, nach heutiger Leitlinie aber auch bei normalem TSH, und bei Hyperthyreose zur Unterscheidung von Autonomie und Morbus Basedow. Sie zeigt die Funktion: Ein heißer Knoten speichert vermehrt und entspricht einer Autonomie, die fast nie bösartig ist. Ein kalter Knoten speichert nicht; hier beurteile ich ihn sonographisch und punktiere bei Malignitätskriterien. Vor der Untersuchung darf möglichst kein jodhaltiges Kontrastmittel gegeben worden sein, sonst ist die Aussage eingeschränkt.' },
    { q: 'Wie klären Sie eine Patientin über eine Radioiodtherapie bei Morbus Basedow auf?', a: 'Ich erkläre, dass sie radioaktives Iod als Kapsel einnimmt, das sich fast nur in der Schilddrüse anreichert und dort das überaktive Gewebe von innen bestrahlt. Die Behandlung erfolgt in Deutschland stationär für einige Tage, bis die Strahlung unter die Entlassungsgrenze gefallen ist. Eine Schwangerschaft muss vorher ausgeschlossen werden, sie darf nicht stillen und muss danach mindestens vier Monate sicher verhüten. Häufig entsteht eine Unterfunktion, die mit L-Thyroxin gut behandelbar ist; selten treten eine Entzündung der Schilddrüse oder der Speicheldrüsen auf. Bei Augenbeteiligung kann sich die Orbitopathie verschlechtern, daher bekommt sie ggf. Kortison und sollte nicht rauchen.' },
    { q: 'Welche Nebenwirkungen der Strahlentherapie kennen Sie?', a: 'Man unterscheidet akute und späte Nebenwirkungen. Akut, also während und bis etwa drei Monate nach der Therapie, treten Müdigkeit, Hautrötung bis Radiodermatitis und Schleimhautentzündungen auf – je nach Feld Stomatitis, Ösophagitis, Enteritis, Zystitis oder Proktitis. Nach Thoraxbestrahlung ist eine Strahlenpneumonitis nach Wochen bis Monaten typisch. Spätfolgen nach Monaten bis Jahren sind Fibrosen, Strikturen, Lymphödem, Herzschäden, Hypothyreose, Infertilität und Zweitmalignome. Die Fraktionierung und moderne, zielgenaue Techniken sollen diese Schäden am gesunden Gewebe gering halten.' },
    { q: "Ein Patient mit Prostatakarzinom hat seit drei Wochen Rückenschmerzen und seit heute schwache Beine. Wie gehen Sie vor?", a: "Ich vermute eine metastatische Rückenmarkkompression, das ist ein Notfall. Ich prüfe sofort Kraft, Gefühlsgrenze, Reflexe, Schließmuskel und mit dem Ultraschall die Blase und dokumentiere die Uhrzeit. Ich rufe den Oberarzt an, gebe nach Rücksprache früh Dexamethason mit Magenschutz und veranlasse eine Notfall-MRT der ganzen Wirbelsäule. Gleichzeitig informiere ich Wirbelsäulenchirurgie und Strahlentherapie, weil die Behandlung innerhalb von 24 Stunden erfolgen soll. Bei Instabilität oder Knochendruck auf das Rückenmark wird eher operiert, sonst bestrahlt. Entscheidend ist, wie gut der Patient vor der Behandlung noch gehen kann." },
    { q: "Was ist der Unterschied zwischen Szintigraphie, SPECT und PET?", a: "Alle drei messen Strahlung, die aus dem Körper des Patienten kommt, und zeigen Funktion. Die planare Szintigraphie liefert ein flaches Bild. Bei der SPECT dreht sich die Gammakamera um den Patienten, und es entstehen Schichtbilder, meist mit Technetium-99m. Die PET benutzt Positronenstrahler wie Fluor-18 und misst zwei Photonen, die gleichzeitig in Gegenrichtung fliegen. Dadurch ist sie genauer. Mit dem CT kombiniert sieht man Funktion und genauen Ort in einem Bild." }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Radioiodtherapie ist richtig?', options: ['Sie wird beim medullären Schilddrüsenkarzinom eingesetzt', 'Sie erfolgt in Deutschland ambulant', 'Jodhaltiges Kontrastmittel kurz vorher mindert die Wirksamkeit', 'Eine Hypothyreose ist eine seltene Folge'], answer: 2, explain: 'A falsch: C-Zellen speichern kein Iod. B falsch: in Deutschland stationär. C richtig: das stabile Iod blockiert die Aufnahme von Iod-131. D falsch: Hypothyreose ist häufig, beim Basedow sogar Ziel.' },
    { q: "Eine 58-Jährige hat einen 2 cm großen Schilddrüsenknoten, TSH 0,2 mU/l. Vor zwei Wochen bekam sie ein CT mit jodhaltigem Kontrastmittel. Die Szintigraphie zeigt kaum Aufnahme. Was bedeutet das?", options: ["Der Knoten ist bösartig", "Das Bild ist wegen des Jods nicht verwertbar", "Eine Autonomie ist ausgeschlossen", "Die Patientin hat sicher einen Morbus Basedow"], answer: 1, explain: "B richtig: Das Jod sättigt die Schilddrüse für etwa 4–6 Wochen, sie nimmt kaum Technetium auf. A falsch: Fehlende Aufnahme der ganzen Drüse sagt nichts über Krebs. C falsch: Niedriges TSH mit Knoten macht eine Autonomie sogar wahrscheinlich; Untersuchung später wiederholen, fT3 und fT4 jetzt kontrollieren. D falsch: Basedow würde stark speichern. Merkhilfe: Erst Szintigraphie, dann Jod." },
    { q: "Ein Mann mit bekanntem Lungenkrebs hat neue Rückenschmerzen, Schwäche beider Beine und kann seit heute kein Wasser lassen. Was tun Sie zuerst?", options: ["Skelettszintigraphie in der nächsten Woche", "Physiotherapie und Ibuprofen", "Dexamethason nach Rücksprache und Notfall-MRT der ganzen Wirbelsäule", "PET/CT zur Rezidivsuche", "Röntgen der Lendenwirbelsäule und Kontrolle morgen"], answer: 2, explain: "C richtig: Das spricht für eine Rückenmarkkompression, die innerhalb von 24 Stunden behandelt werden soll. A falsch: Sie zeigt Knochenherde, aber nicht das Rückenmark, und kommt zu spät. B falsch: Der Patient könnte gelähmt bleiben. D falsch: Es ist für den Notfall ungeeignet. E falsch: Ein normales Röntgenbild schließt nichts aus. Merkhilfe: Krebs, Rücken, Beine: MRT heute." },
    { q: "Eine Patientin hustet und hat Luftnot. Vor 10 Wochen endete die Bestrahlung wegen Lungenkrebs rechts. Im CT liegt eine Verschattung genau im Bestrahlungsfeld, CRP leicht erhöht, Antibiotika halfen nicht, keine Embolie. Wahrscheinlichste Diagnose?", options: ["Lungenödem", "Strahlenpneumonitis", "Pneumothorax", "Asthmaanfall"], answer: 1, explain: "B richtig: Zeitpunkt, Form der Verschattung und fehlendes Ansprechen auf Antibiotika passen. Behandelt wird mit Prednisolon, langsam ausgeschlichen. A falsch: Ein Ödem ist meist beidseitig und hält sich nicht an Feldgrenzen. C falsch: Er zeigt Luft, keine Verschattung. D falsch: Es gäbe Giemen und keinen Schatten. Merkhilfe: Schatten mit geraden Kanten = an Bestrahlung denken." },
    { q: "Ein Vater fragt, ob er nach der täglichen Bestrahlung am Linearbeschleuniger sein Kleinkind auf den Arm nehmen darf. Was sagen Sie?", options: ["Nein, er muss 48 Stunden Abstand halten", "Nur mit Bleischürze", "Ja, er strahlt danach nicht", "Erst wenn die Dosisleistung unter 3,5 µSv pro Stunde liegt"], answer: 2, explain: "C richtig: Die Strahlung kommt aus dem Gerät und endet beim Ausschalten. Im Körper bleibt keine Quelle. A falsch: Abstand braucht man nach Radioiod, weil dort Jod im Körper strahlt. B falsch: Es gibt nichts abzuschirmen. D falsch: Dieser Grenzwert gilt für die Entlassung nach Radioiod. Merkhilfe: Lampe aus, Licht weg." },
    { q: "Eine 34-Jährige mit Basedow-Rückfall möchte Radioiod. Sie hat seit zwei Monaten Doppelbilder und stark gerötete, vorstehende Augen und raucht. Was ist am besten?", options: ["Radioiod sofort, ohne weitere Maßnahmen", "Zuerst Augenarzt und Rauchstopp, eher Operation als Radioiod", "Radioiod, sobald sie schwanger ist", "Nur L-Thyroxin geben"], answer: 1, explain: "B richtig: Bei aktiver, schwerer Orbitopathie kann Radioiod die Augen verschlechtern; Rauchen ist der stärkste Risikofaktor. Bis zur Entscheidung bleibt die Überfunktion mit Thiamazol eingestellt. A falsch: Das riskiert das Sehvermögen. C falsch: Schwangerschaft ist eine absolute Gegenanzeige. D falsch: L-Thyroxin allein verstärkt die Überfunktion. Merkhilfe: Rote Augen und Rauch: Radioiod nein." }
  ],
  fall: {
    titel: "Seit heute schaffe ich die Treppe nicht mehr",
    grund: "Herr M., 68 Jahre, kommt am Samstagabend in die Notaufnahme, weil seine Beine seit dem Morgen schwach sind.",
    anamnese: "„Seit wann haben Sie Schmerzen im Rücken?“ – seit drei Wochen, zwischen den Schulterblättern. „Wann ist es am schlimmsten?“ – nachts im Liegen. „Was ist heute anders?“ – „Die Beine tragen mich nicht. Gestern ging ich noch einkaufen.“ „Spüren Sie Ihre Beine normal?“ – pelzig bis zum Bauch. „Können Sie Wasser lassen und den Stuhl halten?“ – Wasserlassen dauert länger, Stuhl normal. „Hatten Sie einmal Krebs?“ – Prostatakarzinom, vor drei Jahren bestrahlt; zu den Kontrollen ging er zuletzt nicht mehr. Er bekommt keine Hormontherapie. Diabetes mit Metformin, keine Blutverdünner, kein Herzschrittmacher.",
    befunde: "Blutdruck 145/85 mmHg, Puls 88/min, Temperatur 36,7 °C, SpO₂ 97 %. Klopfschmerz über der mittleren Brustwirbelsäule. Kraft beider Beine 4 von 5, er geht nur mit Hilfe. Gefühl ab Höhe des Bauchnabels vermindert, Reflexe der Beine lebhaft, Babinski beidseits positiv. Schließmuskel kräftig, Restharn im Ultraschall 180 ml.",
    diagnostik: "PSA 184 ng/ml, alkalische Phosphatase 412 U/l, Calcium normal, Hb 11,6 g/dl, Kreatinin 1,0 mg/dl, Blutzucker 162 mg/dl, Gerinnung normal. Notfall-MRT der ganzen Wirbelsäule: Metastasen in mehreren Wirbeln, auf Höhe Th8 Tumorgewebe im Wirbelkanal mit Druck auf das Rückenmark, keine Wirbelfraktur, keine Instabilität.",
    loesung: {
      vorstellung: "Ich möchte Ihnen Herrn M., 68 Jahre, vorstellen, der sich mit seit heute bestehender Schwäche beider Beine bei seit drei Wochen zunehmenden Rückenschmerzen vorgestellt hat. Vor drei Jahren wurde ein Prostatakarzinom bestrahlt, die Nachsorge brach er ab. Er geht nur mit Hilfe, hat eine Gefühlsgrenze am Bauchnabel und beidseits ein positives Babinski-Zeichen. Der Restharn beträgt 180 ml. Das PSA liegt bei 184. Im MRT drückt auf Höhe Th8 eine Metastase auf das Rückenmark, der Wirbel ist stabil. Dexamethason hat er erhalten. Ich schlage die Entscheidung mit Wirbelsäulenchirurgie und Strahlentherapie noch heute Nacht vor.",
      diagnose: "Metastatische Rückenmarkkompression Th8 mit unvollständiger Lähmung beider Beine bei metastasiertem Prostatakarzinom.",
      ddx: "Bandscheibenvorfall (an der Brustwirbelsäule selten, MRT zeigt Tumor); Spondylodiszitis (kein Fieber, PSA sehr hoch, MRT unterscheidet); osteoporotischer Wirbelbruch (keine Fraktur im MRT); Kaudasyndrom (schlaffe Lähmung und Reithosentaubheit, hier lebhafte Reflexe und Babinski, also Schaden höher am Rückenmark); Guillain-Barré-Syndrom (Reflexe erloschen, kein Tumor).",
      vorgehen: "Schritt 1: Neurologischer Status sofort und mit Uhrzeit, weil die Gehfähigkeit vor der Therapie die Prognose bestimmt. Schritt 2: Der diensthabende Oberarzt wird aus dem Untersuchungsraum angerufen. Schritt 3: Dexamethason 16 mg nach Rücksprache, dazu Pantoprazol; wegen des Diabetes Blutzucker alle 4–6 Stunden. Schritt 4: MRT der ganzen Wirbelsäule noch am Abend, weil häufig mehrere Höhen betroffen sind. Ein Röntgenbild oder eine Skelettszintigraphie würde nur Zeit kosten: Beide zeigen das Rückenmark nicht. Schritt 5: Wirbelsäulenchirurgie und Strahlentherapie sehen die Bilder gemeinsam an. Für eine Operation sprächen Instabilität, Knochen im Kanal oder ein unbekannter Tumor. Hier ist der Wirbel stabil, mehrere Höhen sind befallen, also Bestrahlung. Schritt 6: Aufklärung: „Eine Absiedlung drückt auf Ihr Rückenmark. Wir bestrahlen, damit Sie möglichst weiter gehen können. Versprechen kann ich das nicht.“",
      therapie: "Strahlentherapie noch in derselben Nacht: 10 × 3 Gy über zwei Wochen, weil seine Prognose mit Hormontherapie noch gut ist. Bei sehr schlechter Prognose hätte einmal 8 Gy genügt. Gleichzeitig Hormonentzug mit Degarelix 240 mg s. c. Ein GnRH-Agonist allein ließe das Testosteron anfangs steigen und könnte den Druck verstärken. Dexamethason wird nach Beginn der Bestrahlung über Tage ausgeschlichen. Schmerztherapie, Thromboseprophylaxe, Lagerung, Physiotherapie, Restharnkontrolle. Die Pflege prüft die Beinkraft mehrmals täglich; jede Verschlechterung geht sofort an den Arzt. Nach einer Woche geht er am Rollator. Vor der Entlassung: Tumorkonferenz, Sozialdienst und Rehabilitation. Im Arztbrief: neurologischer Verlauf, Bestrahlungsfeld und Dosis, Kortisonplan, nächste Hormonspritze, Warnzeichen."
    }
  }
});
