STUDY_CONTENT.add({
  units: ['darmchirurgie'],
  title: 'Darmchirurgie (Grundlagen)',
  verified: '2026-12-24',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Perioperatives Management bei gastrointestinalen Tumoren (POMGAT, AWMF 088-010OL, 2023)',
    'ERAS-Society-Leitlinie Perioperative Versorgung bei elektiver kolorektaler Chirurgie (2025)',
    'S3-Leitlinie Prophylaxe der venösen Thromboembolie (AWMF 003-001, 2026)',
    'ESPEN-Leitlinie Klinische Ernährung in der Chirurgie (Update 2025)',
    'KRINKO-Empfehlung Prävention postoperativer Wundinfektionen (RKI 2018)'
  ],
  sources: ['Amboss-Zusammenfassung S. 333–340', 'Lehrbuch KP Medizin S. 258, 261'],
  lecture: [
    { h: '1. Einführung', html: `<p>Visite, fünfter Tag nach einer Darmoperation. „Mir geht es heute irgendwie schlechter“, sagt der Patient. Puls 112. Diesen Satz dürfen Sie nie überhören.</p>
<p>In der Darmchirurgie wird ein kranker Darmabschnitt entfernt. Danach gibt es zwei Wege:</p>
<ul><li><b>Verbinden:</b> Die Enden werden zusammengenäht. Das heißt <b>Anastomose.</b></li><li><b>Ausleiten:</b> Der Darm endet in der Bauchhaut. Das heißt <b>Stoma</b> (künstlicher Darmausgang).</li></ul>
<p>Sie operieren als Berufsanfänger nicht allein. Aber Sie nehmen Patienten auf, bereiten sie vor, untersuchen sie täglich und erkennen Komplikationen als Erste.</p>
<p class="kt"><b>Merke:</b> Drei Fragen erklären jede Darmoperation: Was wird entfernt? Wird verbunden oder ausgeleitet? Heilt die Naht?</p>` },
    { h: '2. Grundlagen', html: `<p>Der Darm lebt von seinen Arterien. Deshalb richtet sich jede Resektion nach den Gefäßen.</p>
<table><tr><th>Arterie</th><th>Versorgt</th></tr>
<tr><td>A. mesenterica superior mit A. ileocolica, A. colica dextra, A. colica media</td><td>Dünndarm, Zäkum, Colon ascendens und transversum</td></tr>
<tr><td>A. mesenterica inferior mit A. colica sinistra, Aa. sigmoideae, A. rectalis superior</td><td>Colon descendens, Sigma, oberes Rektum</td></tr>
<tr><td>Äste der A. iliaca interna</td><td>mittleres und unteres Rektum</td></tr></table>
<p><b>Schwache Stelle:</b> An der linken Flexur treffen beide Gebiete aufeinander. Bei niedrigem Blutdruck droht hier zuerst eine Minderdurchblutung.</p>
<p><b>Mesenterium:</b> Aufhängung des Darms mit Gefäßen und Lymphknoten. Bei Krebs muss es mit heraus, bei gutartiger Krankheit nicht.</p>
<p><b>Anastomoseformen:</b> Ende an Ende bei gleicher Weite, Ende an Seite bei ungleicher Weite, Seite an Seite für eine weite Öffnung.</p>
<p class="kt"><b>Merke:</b> Krebs: Gefäß an der Wurzel absetzen und mindestens 12 Lymphknoten untersuchen. Gutartig: nur das kranke Stück entfernen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Wann heilt eine Darmnaht?</b> Sie braucht gute Durchblutung, keine Spannung, saubere Ränder und genug Eiweiß.</p>
<ol><li>In den ersten Tagen halten nur Faden oder Klammern. Das Gewebe wird sogar weicher, weil altes Kollagen abgebaut wird.</li><li>Etwa ab Tag 5 bildet der Körper neues, festes Kollagen.</li><li>In dieser Lücke entstehen die meisten Lecks: <b>Tag 3 bis 10.</b></li></ol>
<p><b>Warum im Schock nicht verbinden?</b> Bei Sepsis fließt das Blut zu Herz und Gehirn, nicht zum Darm. Die Naht würde aufgehen. Ein Stoma ist dann sicherer.</p>
<p><b>Risiken für ein Leck:</b> tiefe Rektumnaht, Mann mit engem Becken, Rauchen, Steroide, Mangelernährung, Notfall, Spannung.</p>
<p class="kt"><b>Merke:</b> Naht heilt bei Blut, Ruhe und Eiweiß. Fehlt eines davon, denkt der Chirurg an ein Stoma.</p>` },
    { h: '4. Klinik', html: `<p>Nach der Operation müssen Sie Normales von Gefährlichem trennen.</p>
<table><tr><th></th><th>Normal</th><th>Alarm</th></tr>
<tr><td>Schmerz</td><td>wird täglich weniger</td><td>nimmt wieder zu, neuer Schulterschmerz</td></tr>
<tr><td>Temperatur</td><td>leicht erhöht an Tag 1–2</td><td>Fieber ab Tag 3</td></tr>
<tr><td>Puls</td><td>unter 100</td><td>schnell ohne Erklärung</td></tr>
<tr><td>Bauch</td><td>weich, mild gebläht</td><td>hart, Abwehrspannung</td></tr>
<tr><td>Darm</td><td>Winde nach 1–3 Tagen</td><td>Erbrechen, kein Wind, praller Bauch</td></tr>
<tr><td>CRP</td><td>Gipfel an Tag 2–3, dann Abfall</td><td>fällt nicht oder steigt wieder</td></tr>
<tr><td>Kopf</td><td>klar</td><td>neu verwirrt</td></tr></table>
<p>Ein schneller Puls oder Verwirrtheit kommt oft vor dem Fieber. Bei alten Menschen oder unter Steroiden kann der Bauch trotz Leck weich bleiben.</p>
<p class="kt"><b>Merke:</b> Geht es dem Patienten ab Tag 3 schlechter statt besser, liegt ein Leck vor, bis das Gegenteil bewiesen ist.</p>` },
    { h: '5. Anamnese', html: `<p>Bei der Aufnahme suchen Sie Risiken, die man noch ändern kann.</p>
<table><tr><th>Ihre Frage</th><th>Warum wichtig</th></tr>
<tr><td>„Welche Operationen am Bauch hatten Sie schon?“</td><td>Verwachsungen, eher offene OP</td></tr>
<tr><td>„Nehmen Sie Blutverdünner, Kortison oder Diabetes-Tabletten?“</td><td>Blutung, schlechte Heilung, Pausen planen</td></tr>
<tr><td>„Haben Sie ungewollt abgenommen? Wie viel in welcher Zeit?“</td><td>Mangelernährung, Ernährungsteam</td></tr>
<tr><td>„Rauchen Sie? Wie viel Alkohol trinken Sie am Tag?“</td><td>Heilung, Lunge, Entzugsdelir</td></tr>
<tr><td>„Vertragen Sie Penicillin? Hatten Sie Probleme bei einer Narkose?“</td><td>Antibiotikum, Anästhesie</td></tr>
<tr><td>„Hatten Sie schon eine Thrombose oder Lungenembolie?“</td><td>Prophylaxe planen</td></tr>
<tr><td>„Wie leben Sie? Wer kann Ihnen mit einem Stoma helfen?“</td><td>Entlassung früh organisieren</td></tr></table>
<p><b>Täglich nach der OP:</b> „Wie stark ist der Schmerz von 0 bis 10? Ist er besser als gestern? Sind schon Winde abgegangen? Ist Ihnen übel?“</p>
<p class="kt"><b>Merke:</b> Rauchen, Blutarmut, Mangelernährung und Zucker verschlechtern die Heilung. Das behandelt man vor der OP, nicht danach.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Die tägliche Bauchvisite – immer gleiche Reihenfolge:</b></p>
<ol><li><b>Gesamteindruck:</b> Puls, Atmung, Blutdruck, Bewusstsein. Das zählt mehr als der Verband.</li><li><b>Ansehen:</b> Bauch flach oder gebläht? Wunde trocken, rot, nässend?</li><li><b>Abhören:</b> Stille ist am ersten Tag normal, später nicht. Metallische Geräusche sprechen für mechanischen Ileus.</li><li><b>Tasten:</b> weit weg von der Wunde beginnen. Weich oder Abwehrspannung?</li><li><b>Drainage,</b> falls vorhanden: hellrot gleich Blutung, trüb oder kotig gleich Leck.</li><li><b>Beine:</b> einseitig dick? Thrombose.</li></ol>
<p><b>Stoma ansehen:</b></p>
<ul><li>rosa und feucht wie Mundschleimhaut: gut</li><li>blau oder schwarz: zu wenig Blut, sofort Oberarzt</li><li>eingezogen oder Haut wund: Stomatherapie rufen</li><li>Menge im Beutel: beim Ileostoma über 1,5 Liter am Tag ist zu viel</li></ul>
<p class="kt"><b>Merke:</b> Nässt die Wunde plötzlich stark und hellrosa, ist die Faszie offen: Platzbauch. Steril abdecken, Oberarzt rufen, OP.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Wann</th><th>Was</th><th>Warum</th></tr>
<tr><td><b>Vor der OP</b></td><td>Blutbild, Elektrolyte, Kreatinin, Gerinnung, Blutzucker, Blutgruppe; EKG nach Risiko</td><td>Blutarmut, Niere, Blutungsrisiko</td></tr>
<tr><td></td><td>Koloskopie mit Histologie, CT; bei Rektumtumor MRT</td><td>bestimmt, was entfernt wird</td></tr>
<tr><td></td><td>Ernährungsscreening NRS 2002</td><td>ab 3 Punkten Ernährungstherapie</td></tr>
<tr><td><b>Nach der OP</b></td><td>Blutbild, Elektrolyte, Kreatinin, CRP im Verlauf</td><td>Trend erkennen</td></tr>
<tr><td><b>Verdacht auf Leck</b></td><td>CRP, Laktat, Blutkulturen, <b>CT mit Kontrastmittel</b> i. v. und bei linksseitiger Naht rektal</td><td>zeigt Luft, Abszess, Austritt</td></tr></table>
<p><b>Vor dem CT prüfen:</b> Kreatinin, Kontrastmittelallergie, TSH bei Schilddrüsenkrankheit. Beim septischen Patienten darf das die Bildgebung nicht verzögern.</p>
<p><b>Falle freie Luft:</b> Nach einer OP bleibt oft einige Tage harmlose Luft im Bauch. Entscheidend sind Zustand, Verlauf und Kontrastmittelaustritt.</p>
<p><b>Falle normales CT:</b> Es schließt ein Leck nicht sicher aus. Geht es dem Patienten schlecht, entscheidet der Oberarzt über Endoskopie oder erneute OP.</p>
<p class="kt"><b>Merke:</b> CRP nach Tag 3 nicht gefallen: untersuchen, Oberarzt informieren, CT veranlassen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p><b>Fieber oder Verschlechterung nach Darmoperation:</b> Der Tag gibt einen Hinweis, aber keinen Beweis.</p>
<table class="mix"><tr><th>Ursache</th><th>Typisch ab</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td>Nachblutung</td><td>Tag 0–1</td><td>Puls hoch, Blutdruck und Hb fallen, kein Fieber</td></tr>
<tr><td>Pneumonie</td><td>Tag 2–5</td><td>Husten, Sättigung niedrig, Infiltrat</td></tr>
<tr><td>Harnwegsinfekt</td><td>Tag 3–5</td><td>Katheter, Brennen, Urinbefund</td></tr>
<tr><td><b>Anastomoseninsuffizienz</b></td><td>Tag 3–10</td><td>Bauchschmerz, CRP steigt, CT mit Austritt</td></tr>
<tr><td>Wundinfekt</td><td>Tag 5–10</td><td>Wunde rot, warm, Eiter</td></tr>
<tr><td>Thrombose, Lungenembolie</td><td>oft Tag 5–14</td><td>Bein dick oder plötzliche Atemnot</td></tr></table>
<p><b>Begriffe, die Prüfer gern vertauschen:</b></p>
<table class="mix"><tr><th>Begriff</th><th>Merkmal</th></tr>
<tr><td><b>Hartmann-Operation</b></td><td>endständiges Kolostoma, Rektum blind verschlossen</td></tr>
<tr><td>Anteriore Rektumresektion</td><td>Schließmuskel bleibt, Naht im Becken, oft Schutzstoma</td></tr>
<tr><td>Abdominoperineale Rektumexstirpation</td><td>After entfernt, Kolostoma für immer</td></tr>
<tr><td>Ileostoma</td><td>meist rechts, prominent, dünner Stuhl, Haut in Gefahr</td></tr>
<tr><td>Kolostoma</td><td>meist links, flach, geformter Stuhl</td></tr>
<tr><td>Doppelläufig</td><td>zwei Öffnungen, meist vorübergehend</td></tr>
<tr><td>Endständig</td><td>eine Öffnung, oft länger oder dauerhaft</td></tr></table>
<p class="kt"><b>Merke:</b> Hartmann heißt: eine Öffnung, Kolostoma, Stumpf zu. Schutzstoma heißt: meist doppelläufiges Ileostoma vor der frischen Naht.</p>` },
    { h: '9. Therapie', html: `<p><b>Welche Operation wofür?</b></p>
<table><tr><th>Krankheit</th><th>Operation</th></tr>
<tr><td>Tumor in Zäkum oder Colon ascendens</td><td>Hemikolektomie rechts, Dünndarm an Querkolon</td></tr>
<tr><td>Tumor im Colon descendens</td><td>Hemikolektomie links</td></tr>
<tr><td>Sigmadivertikulitis</td><td>Sigmaresektion</td></tr>
<tr><td>Perforation, Patient stabil</td><td>Resektion, Naht und Schutzstoma</td></tr>
<tr><td><b>Perforation, Patient instabil</b></td><td>Hartmann-Operation</td></tr>
<tr><td>Rektumtumor</td><td>anteriore Resektion; Schließmuskel befallen: Exstirpation</td></tr>
<tr><td>Colitis ulcerosa, FAP</td><td>Kolon und Rektum entfernen, J-Pouch</td></tr></table>
<p><b>Rund um die OP</b> (ERAS: schnelle Erholung):</p>
<table><tr><th>Maßnahme</th><th>Warum</th></tr>
<tr><td>Feste Kost bis 6 h, klare Flüssigkeit bis 2 h vor Narkose</td><td>langes Fasten schwächt</td></tr>
<tr><td>Cefuroxim 1,5 g + Metronidazol 500 mg i. v., 30–60 min vor Schnitt</td><td>Wirkstoff muss beim Schnitt im Gewebe sein</td></tr>
<tr><td>Magensonde am OP-Ende ziehen, Katheter meist binnen 24 h</td><td>weniger Lungen- und Harnwegsinfekte</td></tr>
<tr><td>Trinken nach wenigen Stunden, Essen ab Tag 1</td><td>Darm kommt früher in Gang</td></tr>
<tr><td>Am OP-Tag aufstehen</td><td>gegen Thrombose und Pneumonie</td></tr></table>
<ul><li><b>Antibiotikum:</b> Dosis bei langer OP oder großem Blutverlust wiederholen. Bei schwerer Penicillinallergie Alternative nach Hausliste wählen.</li><li><b>Enoxaparin 40 mg s. c.</b> täglich, nach großer Tumor-OP 4–6 Wochen. Nicht bei Blutung oder früherer HIT; bei schwerer Nierenschwäche Dosis senken. Thrombozyten kontrollieren.</li><li><b>Metamizol 1 g</b> bis 4 × täglich, als Infusion langsam: Blutdruck kann fallen. Fieber und Halsschmerz heißt Blutbild (Agranulozytose).</li><li><b>Periduralkatheter</b> vor allem bei offener OP.</li></ul>
<p><b>Darmvorbereitung:</b> <span class="tag new">NEU</span> ERAS (2025) verzichtet am Kolon darauf und erwägt sie am Rektum mit Schutzstoma. Wird abgeführt, dann zusammen mit oralem Antibiotikum. Klistiere allein sind Hausregel.</p>
<p class="kt"><b>Merke:</b> Stabil: verbinden, bei Risiko mit Schutzstoma. Instabil oder septisch: Hartmann.</p>
<p class="kt"><b>Merke:</b> Wenige Schläuche, wenig Opioide, früh trinken, früh aufstehen.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Sprechstunde:</b> Indikation, Termin; bei Krebs Tumorkonferenz. Risiken behandeln.</li><li><b>Prämedikation:</b> Die Anästhesie klärt getrennt auf und sagt, welche Tabletten pausieren.</li><li><b>Aufklärung spätestens am Vortag:</b> Zugang, möglicher Wechsel zum offenen Schnitt, Stoma, Leck, Blutung, Verletzung von Harnleiter (Ureter) oder Nerven, Thrombose.</li><li><b>Stomatherapie</b> zeichnet die Stelle im Stehen und Sitzen an.</li><li><b>OP-Tag:</b> Seite und Name prüfen, Sicherheitscheckliste, Antibiotikum.</li><li><b>Station:</b> Visite täglich, Kostaufbau, Mobilisation mit Physiotherapie.</li><li><b>Entlassung:</b> isst, Schmerz mit Tabletten beherrscht, Verdauung läuft, Stoma selbst versorgt.</li></ol>
<p><b>Patientengerecht:</b> „Wir entfernen das kranke Stück und verbinden die Enden. Zum Schutz der Naht leiten wir den Stuhl vielleicht einige Wochen in einen Beutel am Bauch.“</p>
<p><b>Übergabe bei Verdacht:</b> „Herr T., Tag 5 nach Rektumresektion, Puls 112, 38,4 °C, CRP von 90 auf 210, Unterbauch gespannt. Verdacht auf Leck. Ich bitte Sie, jetzt zu kommen; das CT ist angemeldet.“</p>
<p><b>Dokumentieren:</b> Bauchbefund, Vitalzeichen, Stoma, Ausfuhr, Uhrzeit des Anrufs.</p>
<p><b>Arztbrief:</b> Eingriff, Histologie, Stoma und geplante Rückverlagerung, Heparin bis wann, Fadenzug Tag 10–14, Nachsorge. Der Sozialdienst organisiert Anschlussheilbehandlung und Hilfsmittel.</p>
<p class="kt"><b>Merke:</b> Das mögliche Stoma gehört immer in die Aufklärung und wird vorher angezeichnet.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Anastomoseninsuffizienz – was tun Sie?</b></p>
<ol><li>ABCDE, Monitor, Zugänge, Sauerstoff. Oberarzt rufen.</li><li>Laktat und Blutkulturen, dann sofort Breitbandantibiotikum, z. B. Piperacillin/Tazobactam 4/0,5 g i. v., und Volumen.</li><li>Nüchtern lassen, CT.</li><li><b>Klein, abgekapselt, stabil:</b> Antibiotikum, Drainage unter CT; am Rektum Vakuumschwamm.</li><li><b>Peritonitis oder Sepsis:</b> sofort OP, spülen, neu nähen mit Schutzstoma oder Naht auflösen und ausleiten.</li></ol>
<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td>Nachblutung</td><td>Puls hoch, Hb fällt</td><td>Volumen, Kreuzblut, Oberarzt, oft OP</td></tr>
<tr><td>Platzbauch</td><td>hellrosa Flüssigkeit, Tag 5–8</td><td>feucht-steril abdecken, OP</td></tr>
<tr><td>Postoperativer Ileus</td><td>gebläht, Erbrechen, keine Winde</td><td>Magensonde, Elektrolyte; Leck ausschließen</td></tr>
<tr><td>High-Output-Ileostoma</td><td>über 1,5–2 l/Tag, Durst, wenig Urin</td><td>Elektrolytlösung, Loperamid, Niere kontrollieren</td></tr>
<tr><td>Stomanekrose</td><td>schwarz, trocken</td><td>Oberarzt, oft Neuanlage</td></tr></table>
<p><b>Warum schadet viel Wasser beim Ileostoma?</b> Reines Wasser zieht Natrium in den Darm, der Verlust steigt. Besser ist eine Zucker-Salz-Lösung.</p>
<p class="kt"><b>Merke:</b> Leck mit Peritonitis oder Sepsis gehört sofort in den OP. Antibiotikum allein reicht nicht.</p>
<p class="kt"><b>Merke:</b> Hinter jedem Ileus nach Tag 3 kann ein Leck stecken.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst für jede OP:</b> Indikation → was wird entfernt, welche Arterie → verbinden oder Stoma → Vorbereitung → Nachsorge → Komplikationen mit Tag.</p>
<ul><li>„Warum nicht immer Hartmann?“ – Es braucht eine zweite große OP, und viele Patienten behalten das Stoma für immer.</li><li>„Verhindert ein Schutzstoma das Leck?“ – Nicht sicher. Es macht vor allem die Folgen milder.</li><li>„Warum kein Pouch bei Crohn?“ – Die Entzündung kann im Pouch wiederkommen und Fisteln bilden.</li><li>„Laparoskopisch oder offen?“ – Laparoskopisch bei planbarer OP; offen bei Instabilität, starker Blähung oder Unübersichtlichkeit.</li></ul>
<p><b>Typische Fehler:</b> Stoma in der Aufklärung vergessen, Fieber an Tag 5 auf die Wunde schieben, Antibiotikum nach der OP grundlos weitergeben.</p>
<p class="kt"><b>Merke:</b> In einem Satz: Gut vorbereiten, gut durchblutet nähen, ab Tag 3 aktiv nach dem Leck suchen.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Atemweg, Beatmung, Kreislauf, Bewusstsein, Entkleiden</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ERAS</dt><dd>Enhanced Recovery After Surgery</dd><dt>FAP</dt><dd>familiäre adenomatöse Polyposis</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>HIT</dt><dd>heparininduzierte Thrombozytopenie</dd><dt>i. v. / s. c.</dt><dd>intravenös / subkutan</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>NRS 2002</dt><dd>Nutritional Risk Screening</dd><dt>OP</dt><dd>Operation, Operationssaal</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
  ],
  summary: [
    { h: 'Grundprinzipien & Resektionsarten', points: [
      'Elektiv: optimale Voraussetzungen schaffen, entzündliche Erkrankungen im entzündungsarmen Intervall operieren, möglichst Resektion mit primärer Anastomose ohne Stoma',
      'Kontinuitätsresektion = Resektion + primäre Anastomose; Diskontinuitätsresektion = Resektion + Stoma + Blindverschluss (z. B. Hartmann)',
      'Hartmann-Operation: Resektion, endständiges Kolostoma, Blindverschluss des Rektums; Wiederanschluss nach ca. 3–6 Monaten – v. a. bei Peritonitis, Sepsis, instabilem Patienten',
      'Alternative im Notfall bei stabilem Patienten: Resektion + primäre Anastomose + protektives doppelläufiges Ileostoma (Rückverlagerung meist nach 6–12 Wochen)',
      'Anastomosenformen: End-zu-End (gleiche Kaliber, z. B. kolokolisch), End-zu-Seit (Kaliberunterschied, z. B. ileokolisch), Seit-zu-Seit (beide Enden blind verschlossen, seitlich verbunden, oft mit Stapler)',
      'Tubulär (nur Darmsegment, benigne Indikation) vs. radikulär/onkologisch (mit Mesenterium, zentraler Gefäßligatur und Lymphabflussgebiet; ≥ 12 Lymphknoten, CME/TME)'
    ] },
    { h: 'Typische Eingriffe', points: [
      'Hemikolektomie rechts (A. ileocolica, A. colica dextra): Zäkum/Colon ascendens → Ileotransversostomie; erweitert (+ A. colica media) bei rechter Flexur/Transversum',
      'Hemikolektomie links (A. mesenterica inferior bzw. A. colica sinistra): Colon descendens/Sigma → Descendo- bzw. Transversorektostomie; Sigmaresektion bei Divertikulitis',
      '(Tiefe) anteriore Rektumresektion mit partieller bzw. totaler mesorektaler Exzision (PME/TME), meist mit protektivem Ileostoma; abdominoperineale Rektumexstirpation → endständiges Kolostoma',
      'Restaurative Proktokolektomie mit ileoanalem J-Pouch: Colitis ulcerosa, familiäre adenomatöse Polyposis (FAP) – nicht beim Morbus Crohn',
      'Dünndarm: Segmentresektion so sparsam wie möglich; Ileozäkalresektion (z. B. Morbus Crohn); Adhäsiolyse beim Bridenileus'
    ] },
    { h: 'Präoperatives Management', points: [
      'Aufklärung: Ausmaß, Zugang (laparoskopisch/offen, Konversion), Stoma, Risiken (Blutung, Infektion, Anastomoseninsuffizienz, Ileus, Thrombose/Embolie, Organ-/Ureterverletzung, Platzbauch, Narbenhernie)',
      'Prähabilitation: Nikotin- und Alkoholkarenz ≥ 4 Wochen, Anämie ausgleichen, Diabetes/Hypertonie einstellen; Ernährungsscreening (z. B. NRS 2002), bei schwerer Mangelernährung Ernährungstherapie vor der OP',
      'Stomaanzeichnung präoperativ im Stehen und Sitzen',
      'Kein langes Nüchternsein: feste Kost bis 6 h, klare Flüssigkeit bis 2 h vor Narkose; Kohlenhydratdrink möglich',
      'Single-Shot-Antibiotikaprophylaxe 30–60 min vor Hautschnitt, z. B. Cefuroxim 1,5 g + Metronidazol 500 mg i.v.; Wiederholung bei langer OP',
      'Haare nur kürzen (Clipper), nicht rasieren; Thromboseprophylaxe mit niedermolekularem Heparin (NMH)'
    ] },
    { h: 'Zugang', points: [
      'Laparoskopie: weniger Schmerz, frühere Mobilisation, weniger Wundinfekte und Narbenhernien; Nachteile: längere OP-Dauer, fehlender Tastsinn, Kosten',
      'Erstzugang: offen (Minilaparotomie am Nabel) oder geschlossen mit Veres-Nadel (Aspirations- und Injektionstest; Gefahr der Darm-/Gefäßverletzung); Konversion = ungeplanter Wechsel zur offenen OP (unübersichtlicher Situs, Blutung, unerwartetes Karzinom) – in der Aufklärung nennen',
      'Kapnoperitoneum (CO₂): Zwerchfellhochstand, Hyperkapnie, verminderter venöser Rückstrom, erhöhtes Aspirationsrisiko',
      'Laparotomie (meist median): Notfall, Peritonitis, ausgedehnte Befunde, Voroperationen'
    ] },
    { h: 'Postoperatives Management (Fast-Track/ERAS)', points: [
      'Trinken ab OP-Tag, Kostaufbau ab Tag 1 nach Verträglichkeit; Frühmobilisation am OP-Tag; Atemtherapie',
      'Magensonde nicht routinemäßig belassen, Blasenkatheter möglichst ≤ 24 h, Drainagen nicht routinemäßig',
      'Multimodale, opioidsparende Analgesie (Metamizol, ggf. Periduralkatheter bei Laparotomie); Laxans (z. B. Macrogol) bei Bedarf',
      'Thromboseprophylaxe mit NMH; nach großer Tumoroperation im Bauchraum verlängert über 4–6 Wochen',
      'Täglich Bauch untersuchen, Drainagesekret beurteilen (serös-blutig normal, blutig → Nachblutung, trüb/kotig → Insuffizienz), Labor mit CRP, Wundkontrolle; Fadenzug um Tag 10–14',
      'Stomaversorgung und -schulung, Entlassplanung mit Sozialdienst/Anschlussheilbehandlung'
    ] },
    { h: 'Komplikationen', points: [
      'Anastomoseninsuffizienz: meist 3.–10. Tag; Fieber, Bauchschmerz/Peritonitis, Ileus, Tachykardie, CRP-Anstieg bzw. fehlender Abfall, kotiges Drainagesekret; Diagnostik CT mit i.v. und rektalem Kontrastmittel',
      'Therapie Insuffizienz: kleiner gedeckter Defekt → Antibiose, (CT-)Drainage, bei Rektumanastomose endoskopische Vakuumtherapie; Peritonitis → Relaparotomie (Übernähung + protektives Stoma oder Diskontinuitätsresektion)',
      'Risikofaktoren: tiefe Rektumanastomose, männliches Geschlecht, Rauchen, Steroide, Mangelernährung, Notfall, Spannung/Minderdurchblutung',
      'Platzbauch (Fasziendehiszenz, oft 5.–8. Tag, Warnzeichen: seröse „fleischwasserfarbene“ Sekretion) → sofortige operative Revision',
      'Stoma: Frühkomplikationen Nekrose, Retraktion, Hautmazeration; Spätkomplikationen parastomale Hernie (häufigste), Prolaps, Stenose; High-Output-Ileostoma → Dehydratation, akutes Nierenversagen',
      'Weitere: postoperativer Ileus, Wundinfektion, Abszess, Gallensäureverlustsyndrom nach Ileumresektion (Colestyramin), Kurzdarmsyndrom, Pouchitis'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Hartmann = endständiges Kolostoma + Blindverschluss, nicht doppelläufig',
      'Pouch-Operation nicht beim Morbus Crohn (Rezidiv-/Fistelrisiko)',
      'Steigt das CRP nach dem 3. postoperativen Tag wieder an, zuerst an Anastomoseninsuffizienz denken'
    ] }
  ],
  updates: [
    { text: 'Fast-Track/ERAS: Magensonde und Blasenkatheter früh entfernen, Kostaufbau ab Tag 1 statt starrem Stufenschema über 5 Tage; Nüchternheit für klare Flüssigkeit nur 2 h. Nach geplanter kolorektaler Resektion keine routinemäßige Bauchdrainage.', ref: 'POMGAT 2023; ERAS Society 2025' },
    { text: 'Darmvorbereitung: Die Klistiere am Vorabend und am OP-Morgen aus den Quellen sind Hausstandard. Nach ERAS 2025 wird am Kolon nicht routinemäßig abgeführt, am Rektum mit Schutzstoma kann man es erwägen. Wird abgeführt, dann kombiniert mit oralem Antibiotikum.', ref: 'POMGAT 2023; ERAS Society 2025 (Empfehlungen nicht ganz einheitlich, Hausstandard beachten)' },
    { text: 'Haarentfernung nur mit Clipper, keine Rasur (erhöht Wundinfektionen).', ref: 'KRINKO 2018' }
  ],
  bilder: [
    {titel: "Hartmann-Operation oder Schutzstoma?", abschnitt: "8. Differenzialdiagnosen – Nicht verwechseln", text: "Sie sehen den Bauch von vorn, die linke Seite des Patienten ist rechts im Bild. Hartmann: Das kranke Sigma ist weg, der Dickdarm endet links in der Haut, der Rest am After ist zugenäht. Es gibt keine Darmnaht, die aufgehen kann. Schutzstoma: Der Darm ist wieder verbunden, aber der Stuhl geht vorher rechts über den Dünndarm in den Beutel. So sind die Folgen eines Lecks milder.", svg: "<svg viewBox=\"0 0 420 398\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"104\" y=\"18\" text-anchor=\"middle\" class=\"b\">Hartmann-Operation</text><text x=\"104\" y=\"33\" text-anchor=\"middle\" class=\"sm tmut\">Notfall, Patient instabil</text><path class=\"mut\" d=\"M16 44 C26 120 24 170 10 300 M194 44 C184 120 186 170 200 300\" stroke-width=\"1.4\"/><path class=\"ln\" d=\"M52 200 V92 Q52 78 66 80 L144 74 Q158 74 158 92 V178\" stroke-width=\"15\" stroke-opacity=\".3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"ac\" cx=\"158\" cy=\"196\" r=\"13\" stroke-width=\"3\"/><circle class=\"ac\" cx=\"158\" cy=\"196\" r=\"5\" stroke-width=\"2\"/><path class=\"bad dash\" d=\"M150 216 C146 240 122 222 106 238\" stroke-width=\"2\"/><text x=\"96\" y=\"214\" text-anchor=\"middle\" class=\"sm b tbad\">entfernt</text><path class=\"ln\" d=\"M104 256 V290\" stroke-width=\"15\" stroke-opacity=\".3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"bad\" d=\"M92 245 H116\" stroke-width=\"3.5\"/><path class=\"ln\" d=\"M52 188 C74 192 76 180 88 176\" stroke-width=\"15\" stroke-opacity=\".18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"ln\" d=\"M94 300 H114\" stroke-width=\"2\"/><text x=\"104\" y=\"315\" text-anchor=\"middle\" class=\"sm\">After</text><text x=\"104\" y=\"338\" text-anchor=\"middle\" class=\"sm b tac\">① Dickdarm endet in der Haut:</text><text x=\"104\" y=\"354\" text-anchor=\"middle\" class=\"sm b tac\">eine Öffnung (Kolostoma)</text><text x=\"104\" y=\"370\" text-anchor=\"middle\" class=\"sm b tbad\">② Rektumstumpf zugenäht</text><text x=\"104\" y=\"386\" text-anchor=\"middle\" class=\"sm b \">Rückverlagerung = 2. große OP</text><text x=\"180\" y=\"200\" text-anchor=\"middle\" class=\"b tac\">①</text><text x=\"126\" y=\"250\" text-anchor=\"start\" class=\"b tbad\">②</text><path class=\"mut dash thin\" d=\"M210 8 V390\" stroke-width=\"1\"/><text x=\"316\" y=\"18\" text-anchor=\"middle\" class=\"b\">Naht mit Schutzstoma</text><text x=\"316\" y=\"33\" text-anchor=\"middle\" class=\"sm tmut\">Patient stabil, Naht gefährdet</text><path class=\"mut\" d=\"M228 44 C238 120 236 170 222 300 M406 44 C396 120 398 170 412 300\" stroke-width=\"1.4\"/><path class=\"ln\" d=\"M264 200 V92 Q264 78 278 80 L356 74 Q370 74 370 92 V190 C370 226 320 206 316 240 V290\" stroke-width=\"15\" stroke-opacity=\".3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"warn\" d=\"M304 248 H328\" stroke-width=\"3.5\"/><path class=\"ln\" d=\"M264 186 C280 192 278 204 272 216\" stroke-width=\"15\" stroke-opacity=\".18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"ln\" d=\"M256 226 C266 262 296 236 300 214 C302 196 316 186 328 170\" stroke-width=\"15\" stroke-opacity=\".18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"ac\" cx=\"260\" cy=\"222\" r=\"14\" stroke-width=\"3\"/><circle class=\"ac\" cx=\"255\" cy=\"222\" r=\"4\" stroke-width=\"2\"/><circle class=\"ac\" cx=\"266\" cy=\"222\" r=\"4\" stroke-width=\"2\"/><path class=\"ln\" d=\"M306 300 H326\" stroke-width=\"2\"/><text x=\"316\" y=\"315\" text-anchor=\"middle\" class=\"sm\">After</text><text x=\"316\" y=\"338\" text-anchor=\"middle\" class=\"sm b tac\">① Dünndarmschlinge in der Haut:</text><text x=\"316\" y=\"354\" text-anchor=\"middle\" class=\"sm b tac\">zwei Öffnungen (Ileostoma)</text><text x=\"316\" y=\"370\" text-anchor=\"middle\" class=\"sm b twarn\">② Naht (Anastomose) kann heilen</text><text x=\"316\" y=\"386\" text-anchor=\"middle\" class=\"sm b \">Rückverlagerung = kleinere OP</text><text x=\"236\" y=\"226\" text-anchor=\"middle\" class=\"b tac\">①</text><text x=\"338\" y=\"250\" text-anchor=\"start\" class=\"b twarn\">②</text></svg>"}
  ],
  notes: {
    'Kontinuitätsresektion': 'Ein Darmstück wird entfernt, die Enden werden sofort wieder verbunden. Der Stuhl läuft den normalen Weg, der Patient braucht keinen dauerhaften künstlichen Ausgang.',
    'Diskontinuitätsresektion': 'Ein Darmstück wird entfernt, die Enden werden nicht verbunden. Der Stuhl läuft über ein Stoma. Man macht das bei Sepsis oder Instabilität, weil eine neue Darmnaht dann oft nicht heilt.',
    'Anastomose': 'Operative Verbindung zweier Darmenden, genäht oder geklammert. Sie heilt nur bei guter Durchblutung und ohne Spannung.',
    'protektives doppelläufiges Ileostoma': 'Eine Dünndarmschlinge wird mit zwei Öffnungen in die Bauchhaut eingenäht. Der Stuhl läuft vor der frischen Naht ab. Es verhindert ein Leck nicht sicher, macht dessen Folgen aber milder.',
    'Stapler': 'Klammernahtgerät: setzt Reihen kleiner Titanklammern und schneidet oft gleichzeitig. Es wird viel bei tiefen Rektumanastomosen benutzt, wo Nähen von Hand schwierig ist.',
    'radikulär/onkologisch': 'Das Gefäß wird an seiner Wurzel abgesetzt und der ganze Lymphabfluss mit entfernt. Bei Krebs nötig, weil Tumorzellen entlang der Gefäße in die Lymphknoten wandern.',
    'abdominoperineale Rektumexstirpation': 'Rektum, After und Schließmuskel werden von Bauch und Damm aus entfernt. Nötig, wenn der Tumor den Schließmuskel befällt. Der Patient hat danach dauerhaft ein Kolostoma.',
    'J-Pouch': 'Aus Dünndarm wird ein J-förmiges Reservoir geformt und an den After angeschlossen. Es ersetzt das entfernte Rektum. Bei Morbus Crohn meidet man es, weil sich Entzündung und Fisteln dort neu bilden können.',
    'Adhäsiolyse': 'Lösen von Verwachsungen im Bauch. Es ist nur bei Beschwerden sinnvoll, denn jede neue Operation kann neue Verwachsungen machen.',
    'Konversion': 'Wechsel von der Bauchspiegelung zum offenen Schnitt während der OP. Das ist keine Panne, sondern eine Entscheidung für die Sicherheit. Der Patient muss vorher darüber aufgeklärt sein und zustimmen.',
    'Prähabilitation': 'Fitmachen vor der OP: Atemtraining, Bewegung, gute Ernährung, Rauchstopp, Anämie behandeln. So sinkt das Risiko für Lungenentzündung und schlechte Heilung.',
    'Stomaanzeichnung': 'Vor der OP markiert die Stomatherapie die beste Stelle auf dem Bauch. Der Patient muss sie selbst sehen und erreichen, und sie darf nicht in einer Falte oder am Gürtel liegen, sonst hält der Beutel nicht.',
    'Single-Shot-Antibiotikaprophylaxe': 'Eine einzige Dosis kurz vor dem Schnitt, damit genug Wirkstoff im Gewebe ist. Mehr Dosen nach der OP bringen keinen Vorteil, fördern aber Resistenzen.',
    'Veres-Nadel': 'Dünne Nadel mit Federschutz, durch die man den Bauch mit CO₂ füllt. Man sticht blind; darum prüft man durch Ansaugen und Spülen, ob die Spitze frei und nicht in Darm oder Gefäß liegt.',
    'Fast-Track-Konzept': 'Auch ERAS genannt. ERAS heißt Enhanced Recovery After Surgery: festes Programm für schnelle Erholung nach der OP. Früh trinken, essen und aufstehen, wenige Schläuche, wenig Opioide. Das senkt Komplikationen und verkürzt den Aufenthalt.',
    'Anastomoseninsuffizienz': 'Die Darmnaht ist undicht, Stuhl läuft in den Bauch. Verdacht bei Fieber, schnellem Puls, neuem Bauchschmerz oder steigendem CRP nach dem dritten Tag. Sofort Oberarzt rufen und CT veranlassen.',
    'endoskopische Vakuumtherapie': 'Ein Schwamm wird über das Endoskop in die undichte Stelle gelegt und abgesaugt. Der Sog reinigt die Höhle und lässt sie langsam zuwachsen. Der Schwamm wird alle paar Tage gewechselt.',
    'fleischwasserfarbene': 'Hellrosa, wässrige Flüssigkeit wie Wasser, in dem Fleisch lag. Tritt sie plötzlich reichlich aus der Bauchwunde, sind oft die tiefen Schichten aufgegangen: Platzbauch.',
    'parastomale Hernie': 'Bruch neben dem Stoma: Darm schiebt sich durch die Lücke in der Bauchwand unter die Haut. Sichtbar als Vorwölbung, die beim Husten größer wird.',
    'Gallensäureverlustsyndrom': 'Ohne letztes Ileum gelangen Gallensäuren in den Dickdarm und lösen wässrigen Durchfall aus. Colestyramin bindet sie. Bei sehr langer Resektion verschlechtert es dagegen die Fettverdauung.',
    'Pouchitis': 'Entzündung des Pouches mit häufigem Stuhl, Krämpfen und Blut. Meist helfen Antibiotika wie Ciprofloxacin oder Metronidazol.',
    'NRS': 'Nutritional Risk Screening, NRS 2002: Fragebogen für das Risiko einer Mangelernährung bei der Aufnahme. Ab 3 Punkten besteht ein Risiko, dann Ernährungsteam einschalten. (Nicht verwechseln: NRS ist auch die Schmerzskala von 0 bis 10.)',
    'CME': 'Komplette mesokolische Exzision: Der Dickdarmabschnitt wird mit unverletztem Mesenterium und den Lymphknoten bis zum Gefäßabgang entfernt, damit kein Tumorgewebe zurückbleibt.',
    'CO₂': 'Kohlendioxid: Gas, mit dem der Bauch bei der Laparoskopie aufgeblasen wird. Es brennt nicht, löst sich gut im Blut und wird abgeatmet; deshalb überwacht die Anästhesie den CO₂-Wert genau.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 12–24 Stunden deutlich an. Ein normaler Wert ganz am Anfang schließt eine Entzündung darum nicht aus.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder des Körpers, in wenigen Minuten fertig. Mit Kontrastmittel sieht man Gefäße, Entzündung und Tumoren besser. Vorher nach Allergie, Nierenfunktion, Schilddrüse und Schwangerschaft fragen.',
    'FAP': 'Familiäre adenomatöse Polyposis: Erbkrankheit mit Hunderten Adenomen im Dickdarm. Ohne Operation entsteht fast immer Krebs, deshalb entfernt man den Dickdarm vorbeugend.',
    'NMH': 'Niedermolekulares Heparin, z. B. Enoxaparin: Spritze unter die Haut gegen Thrombosen. Bei schwerer Nierenschwäche sammelt es sich an, dann Dosis anpassen oder ein anderes Mittel wählen.',
    'OP': 'Operation, auch der Operationssaal. „Der Patient ist im OP“ heißt: Er wird gerade operiert oder dafür vorbereitet.',
    'PME': 'Partielle mesorektale Exzision: Das Fettgewebe um das Rektum wird nur bis 5 cm unterhalb des Tumors entfernt. Das reicht bei Tumoren im oberen Drittel.',
    'TME': 'Totale mesorektale Exzision: Das Rektum wird mit seinem gesamten umgebenden Fettgewebe samt Lymphknoten in der intakten Hülle entfernt. Das senkt die Rate an Lokalrezidiven deutlich.',
    'Stoma': 'Künstlicher Darmausgang: Der Darm wird durch die Bauchdecke nach außen geleitet, der Stuhl läuft in einen Beutel. Ileostoma heißt aus Dünndarm, Kolostoma aus Dickdarm.',
    'Mesenterium': 'Fettreiche Aufhängung des Darms. Darin laufen Arterien, Venen, Nerven und Lymphbahnen. Bei Krebs wird es mit entfernt, weil dort die Lymphknoten liegen.',
    'Hartmann-Operation': 'Das kranke Darmstück, meist das Sigma, wird entfernt. Das obere Ende wird zum Kolostoma, der Rektumstumpf bleibt verschlossen im Bauch. Später kann man wieder verbinden.',
    'Schutzstoma': 'Auch protektives Stoma: leitet den Stuhl vor einer frischen Naht ab. Meist ist es ein doppelläufiges Ileostoma und wird nach einigen Wochen zurückverlagert.',
    'Hemikolektomie rechts': 'Entfernt werden letztes Ileum, Zäkum, Colon ascendens und rechte Flexur. Danach wird Dünndarm mit Querkolon verbunden (Ileotransversostomie).',
    'Abwehrspannung': 'Die Bauchmuskeln spannen sich beim Tasten unwillkürlich an, weil das Bauchfell gereizt ist. Zeichen einer Peritonitis und damit ein Notfall.',
    'Platzbauch': 'Alle Schichten der Bauchwand oder nur die tiefen gehen nach der OP auf. Darm kann heraustreten. Feucht-steril abdecken, nichts zurückdrücken, OP.',
    'High-Output-Ileostoma': 'Das Stoma fördert mehr als etwa 1,5–2 Liter am Tag. Der Körper verliert Wasser, Natrium und Magnesium. Ausfuhr, Gewicht und Nierenwerte kontrollieren.',
    'Tumorkonferenz': 'Wöchentliche Besprechung von Chirurgie, Onkologie, Strahlentherapie, Radiologie und Pathologie. Sie legt für jeden Krebspatienten gemeinsam die Therapie fest.',
    'Anschlussheilbehandlung': 'Rehabilitation direkt nach dem Krankenhaus, meist etwa drei Wochen. Der Sozialdienst stellt den Antrag schon während des Aufenthalts.',
    'Piperacillin/Tazobactam': 'Breitbandantibiotikum gegen Darmkeime einschließlich Anaerobier. Es ist ein Penicillin: vorher nach Allergie fragen; bei Nierenschwäche Dosis anpassen.',
    'Loperamid': 'Bremst die Darmbewegung und verringert so die Stomamenge. Nicht geben bei Verdacht auf Ileus oder bei Fieber mit blutigem Durchfall.',
    'Agranulozytose': 'Die Granulozyten im Blut fehlen fast ganz. Warnzeichen: Fieber, Halsschmerz, wunde Mundschleimhaut. Metamizol sofort absetzen und Blutbild machen.',
    'Periduralkatheter': 'Dünner Schlauch im Rücken nahe am Rückenmark für Schmerzmittel. Vor Anlage und vor dem Ziehen Abstand zu Heparin einhalten, sonst droht ein Bluterguss mit Lähmung.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (Bewusstsein), Exposure (Entkleiden, Temperatur).',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Aktivität des Herzens auf. Vor Operationen je nach Alter, Beschwerden und Herzkrankheit.',
    'HIT': 'Heparininduzierte Thrombozytopenie: Antikörper gegen Heparin lassen die Thrombozyten fallen und machen trotzdem Thrombosen. Meist Tag 5–14. Heparin sofort stoppen und anderes Mittel geben.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder ohne Röntgenstrahlen. Beim Rektumtumor zeigt sie, wie nah er an der Hülle des Mesorektums liegt.',
    'TSH': 'Thyreoidea-stimulierendes Hormon aus der Hypophyse. Ist es niedrig, kann jodhaltiges Kontrastmittel eine Überfunktion auslösen.',
    'ERAS': 'Enhanced Recovery After Surgery, auf Deutsch auch Fast-Track: ein Programm aus vielen kleinen Schritten vor, während und nach der OP, damit der Patient schneller gesund wird.'
  },
  flashcards: [
    { q: 'Was macht der Chirurg bei einer Hartmann-Operation (Diskontinuitätsresektion)?', a: 'Resektion (meist Sigma), endständiges Kolostoma und Blindverschluss des Rektumstumpfs; Wiederanschluss nach ca. 3–6 Monaten.' },
    { q: 'Wann legt man nach einer Darmresektion ein protektives (schützendes) Ileostoma an?', a: 'Zum Schutz einer gefährdeten Anastomose, v. a. nach tiefer anteriorer Rektumresektion oder Notfallanastomose.' },
    { q: 'Wie viele Lymphknoten müssen bei der Resektion eines Kolonkarzinoms mindestens untersucht werden?', a: 'Mindestens 12.' },
    { q: 'Welche Antibiotikaprophylaxe gibt man vor einer Kolonoperation, und wann?', a: 'Single-Shot Cefuroxim 1,5 g + Metronidazol 500 mg i.v. 30–60 min vor Schnitt.' },
    { q: 'Welche Arterien setzt man bei der Hemikolektomie rechts ab?', a: 'A. ileocolica und A. colica dextra (bei erweiterter Resektion zusätzlich A. colica media).' },
    { q: 'Wann nach einer Darmoperation tritt eine Anastomoseninsuffizienz (undichte Darmnaht) typischerweise auf?', a: 'Etwa am 3.–10. postoperativen Tag.' },
    { q: 'Was ist die häufigste Spätkomplikation eines Stomas (künstlicher Darmausgang)?', a: 'Parastomale Hernie.' },
    { q: 'Wann wählt man bei der Darmnaht eine End-zu-Seit-Anastomose?', a: 'Bei unterschiedlichem Darmkaliber, z. B. ileokolisch nach Hemikolektomie rechts.' },
    { q: 'Wie lange gibt man nach einer großen Tumoroperation im Bauch eine Thromboseprophylaxe?', a: 'Verlängert über 4–6 Wochen (S3-Leitlinie 2026).' },
    { q: 'Woran erkennt man nach einer Bauchoperation einen drohenden Platzbauch (offene Faszie), und wann tritt er meist auf?', a: 'Seröse, fleischwasserfarbene Sekretion aus der Wunde, meist um den 5.–8. Tag.' },
    { q: 'Bei welchen Krankheiten entfernt man Kolon und Rektum und legt einen J-Pouch aus Dünndarm an?', a: 'Colitis ulcerosa und FAP – nicht bei Morbus Crohn.' },
    { q: 'Warum ist eine Darmnaht am 3.–5. Tag nach der Operation besonders schwach?', a: 'Altes Kollagen wird abgebaut, neues ist noch nicht fest. Es halten fast nur Faden oder Klammern.' },
    { q: 'Warum verbindet man den Darm im septischen Schock nicht?', a: 'Der Darm ist schlecht durchblutet, die Naht würde oft undicht. Deshalb Stoma, z. B. Hartmann.' },
    { q: 'Wie sieht ein gesundes Stoma aus?', a: 'Rosa bis rot, feucht. Blau oder schwarz heißt Minderdurchblutung: Oberarzt rufen.' },
    { q: 'Woran erkennen Sie von außen ein Ileostoma?', a: 'Meist rechts, steht vor, dünner aggressiver Stuhl. Ein Kolostoma liegt meist links und flach.' },
    { q: 'Ab welcher Menge am Tag spricht man von einem High-Output-Ileostoma, und was droht?', a: 'Ab etwa 1,5–2 Litern pro Tag. Gefahr: Austrocknung und akutes Nierenversagen.' },
    { q: 'Was soll ein Patient mit High-Output-Ileostoma (zu viel Ausfuhr) trinken, und warum?', a: 'Zucker-Salz-Lösung statt viel reinem Wasser, denn Wasser zieht zusätzlich Natrium in den Darm.' },
    { q: 'Wie verläuft das CRP normal nach einer Darmoperation?', a: 'Gipfel am 2.–3. Tag, danach stetiger Abfall. Kein Abfall oder Wiederanstieg: Leck suchen.' },
    { q: 'Legt man nach einer geplanten Kolonresektion routinemäßig eine Bauchdrainage?', a: 'Nein. Die S3-Leitlinie von 2023 rät klar ab, denn sie verhindert kein Leck.' },
    { q: 'Welche einfachen Mittel helfen gegen Darmträgheit nach einer Kolonoperation?', a: 'Kaugummi kauen 3–4 × täglich, Kaffee, früh trinken und aufstehen, Laxans.' }
  ],
  pruefung: [
    { q: 'Wie bereiten Sie einen Patienten auf eine elektive Sigmaresektion vor?', a: 'Ich kläre den Patienten rechtzeitig, spätestens am Vortag, über Eingriff, Zugang, mögliches Stoma und Risiken wie Anastomoseninsuffizienz, Blutung, Infektion und Thrombose auf. Präoperativ optimiere ich Begleiterkrankungen, gleiche eine Anämie aus, prüfe den Ernährungsstatus und empfehle Nikotin- und Alkoholkarenz. Labor mit Blutbild, Gerinnung, Elektrolyten und Nierenwerten sowie Blutgruppe gehören dazu, ein Stoma wird präoperativ angezeichnet. Die Darmvorbereitung erfolgt nach Hausstandard. Am OP-Tag gebe ich 30–60 Minuten vor Schnitt Cefuroxim 1,5 g plus Metronidazol 500 mg i.v. und beginne die Thromboseprophylaxe mit niedermolekularem Heparin.' },
    { q: 'Ein Patient hat am 5. Tag nach anteriorer Rektumresektion Fieber und Bauchschmerzen. Woran denken Sie und wie gehen Sie vor?', a: 'Ich denke zuerst an eine Anastomoseninsuffizienz. Ich untersuche den Bauch auf Peritonismus, prüfe Vitalzeichen und Drainagesekret und bestimme Blutbild, CRP, Laktat und Nierenwerte. Zur Sicherung veranlasse ich ein CT mit intravenösem und rektalem Kontrastmittel. Bei kleinem, gedecktem Leck behandle ich mit Antibiose, Drainage und ggf. endoskopischer Vakuumtherapie; bei Peritonitis oder Sepsis ist die Relaparotomie mit Spülung und Anlage eines Stomas bzw. Auflösung der Anastomose nötig.' },
    { q: 'Welche Komplikationen eines Stomas kennen Sie?', a: 'Frühkomplikationen sind Stomanekrose durch Minderdurchblutung, Retraktion, Ödem und Hautmazeration durch aggressiven Stuhl. Spätkomplikationen sind vor allem die parastomale Hernie, der Prolaps und die Stenose. Beim Ileostoma droht bei hohem Output eine Dehydratation mit akutem Nierenversagen und Elektrolytverlust, deshalb wird die Ausfuhr bilanziert. Vorbeugend helfen eine gute präoperative Platzierung und eine Stomaschulung.' },
    { q: 'Was sind die Prinzipien der Fast-Track-Chirurgie?', a: 'Ziel ist eine raschere Erholung bei weniger Komplikationen. Dazu gehören kurze Nüchternzeiten mit Kohlenhydratdrink, minimal-invasive Technik, opioidsparende Analgesie und restriktive, bilanzierte Flüssigkeitsgabe. Postoperativ werden Magensonde, Blasenkatheter und Drainagen früh entfernt oder gar nicht gelegt. Der Patient trinkt am OP-Tag, isst ab dem ersten Tag und wird noch am OP-Tag mobilisiert.' },
    { q: 'Ein Patient hat eine perforierte Sigmadivertikulitis mit Peritonitis. Wann wählen Sie die Hartmann-Operation, wann eine primäre Anastomose?', a: 'Das entscheidet vor allem der Zustand des Patienten. Ist er instabil, braucht er Katecholamine oder ist der Darm schlecht durchblutet, spricht das für die Hartmann-Operation: Sigma entfernen, Rektum blind verschließen und ein endständiges Kolostoma anlegen. Eine Naht würde unter diesen Bedingungen schlecht heilen. Ist der Patient stabil, kann man die Enden verbinden und mit einem Ileostoma schützen, denn der Stuhlweg wird danach häufiger wiederhergestellt. Vor der OP gebe ich Volumen und ein Breitbandantibiotikum. Die Entscheidung trifft der erfahrene Operateur, oft erst während des Eingriffs.' },
    { q: 'Wie erklären Sie einer Patientin, dass sie vielleicht ein Stoma bekommt?', a: 'Ich setze mich zu ihr und frage zuerst, was sie darüber weiß und wovor sie Angst hat. Dann sage ich in einfachen Worten: „Wir verbinden die Darmenden. Damit die Naht in Ruhe heilt, leiten wir den Stuhl vielleicht für einige Wochen in einen Beutel am Bauch.“ Ich erkläre, dass die Rückverlagerung eine zweite, kleinere Operation ist und in seltenen Fällen nicht gelingt. Die Stomatherapeutin zeigt das Material und zeichnet die Stelle an. Ich spreche auch Kleidung, Arbeit und Sexualität an. Zum Schluss lasse ich sie das Gesagte wiederholen und dokumentiere das Gespräch.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Hartmann-Operation trifft zu?', options: ['Es wird ein doppelläufiges Ileostoma angelegt', 'Das Rektum wird blind verschlossen und ein endständiges Kolostoma angelegt', 'Sie ist ein typischer Elektiveingriff bei unkomplizierter Divertikulitis', 'Die Darmkontinuität bleibt erhalten', 'Sie ist Standard beim Rektumkarzinom im unteren Drittel'], answer: 1, explain: 'A falsch: endständiges Kolostoma, kein Ileostoma. B richtig. C falsch: Notfalleingriff bei Peritonitis/Sepsis. D falsch: es ist eine Diskontinuitätsresektion. E falsch: tiefes Rektumkarzinom → tiefe anteriore Resektion oder Rektumexstirpation.' },
    { q: 'Welche Maßnahme entspricht dem Fast-Track-Konzept?', options: ['Magensonde für 3 Tage', 'Nüchtern ab Mitternacht auch für Wasser', 'Kostaufbau ab dem 1. postoperativen Tag', 'Blasenkatheter bis zur Entlassung', 'Bettruhe bis zum 2. Tag'], answer: 2, explain: 'C richtig. A, B, D und E widersprechen ERAS: Magensonde und Katheter früh entfernen, klare Flüssigkeit bis 2 h vor Narkose, Mobilisation am OP-Tag.' },
    { q: 'Am 6. Tag nach Sigmaresektion hat ein 70-Jähriger Puls 115, ist neu verwirrt, der Bauch ist nur leicht gebläht. CRP 180 mg/l nach 95 mg/l am Vortag. Was ist richtig?', options: ['Beruhigungsmittel geben und am nächsten Tag kontrollieren', 'Oberarzt informieren und ein CT mit Kontrastmittel veranlassen', 'Nur einen Urinstatus abnehmen', 'Abwarten, da der Bauch weich ist', 'Orale Antibiotika geben und entlassen'], answer: 1, explain: 'A falsch: Verwirrtheit kann das erste Zeichen einer Sepsis sein, ein Beruhigungsmittel verdeckt sie. B richtig: Tag 6, schneller Puls und steigendes CRP bedeuten Verdacht auf Anastomoseninsuffizienz. C falsch: Der Urin gehört dazu, ersetzt aber die Suche nach dem Leck nicht. D falsch: Bei alten Menschen kann der Bauch trotz Leck weich bleiben. E falsch: Ein septischer Patient wird nicht entlassen. Merkhilfe: ab Tag 3 schlechter – Leck suchen.' },
    { q: 'Aus der Laparotomiewunde läuft am 6. Tag plötzlich viel hellrosa Flüssigkeit. Was tun Sie?', options: ['Pflaster wechseln und am nächsten Tag kontrollieren', 'Fäden auf Station ziehen und die Wunde austasten', 'Antibiotikasalbe auftragen', 'Bauchgurt anlegen und mobilisieren', 'Feucht-steril abdecken, Oberarzt rufen und die OP vorbereiten'], answer: 4, explain: 'A falsch: Der Darm kann jederzeit vorfallen. B falsch: Dabei könnte Darm austreten; das geschieht im OP. C falsch: Das Problem ist die offene Faszie, keine oberflächliche Infektion. D falsch: Bewegung erhöht den Druck im Bauch. E richtig: Das ist ein Platzbauch, der chirurgisch verschlossen wird. Merkhilfe: Fleischwasser heißt Faszie.' },
    { q: 'Eine Patientin mit Ileostoma hat 2,5 Liter Ausfuhr pro Tag, Schwindel und steigendes Kreatinin. Was ist der wichtigste erste Schritt?', options: ['Flüssigkeit und Elektrolyte ersetzen', 'Furosemid geben', 'Viel reines Wasser trinken lassen', 'Sofortige Hartmann-Operation', 'Kontrastmittel-CT ohne weitere Maßnahmen'], answer: 0, explain: 'A richtig: Das Kreatinin steigt durch Volumenmangel; Infusion mit Vollelektrolytlösung, danach Loperamid und Ursachensuche. B falsch: Ein Diuretikum verstärkt den Mangel. C falsch: Reines Wasser zieht Natrium in den Darm und erhöht den Verlust. D falsch: Sie behandelt eine linksseitige Darmkrankheit, nicht den Flüssigkeitsverlust. E falsch: Kontrastmittel kann der trockenen Niere zusätzlich schaden. Merkhilfe: Ileostoma läuft – Niere leidet.' },
    { q: 'Ein stabiler Patient hat einen Tumor im Colon ascendens. Welche Operation ist richtig?', options: ['Sigmaresektion', 'Abdominoperineale Rektumexstirpation', 'Proktokolektomie mit J-Pouch', 'Hemikolektomie rechts mit Lymphknoten', 'Tubuläre Resektion von 5 cm Darm'], answer: 3, explain: 'A falsch: Das Sigma liegt links und wird von der A. mesenterica inferior versorgt. B falsch: Sie ist für tiefe Rektumtumoren mit Befall des Schließmuskels. C falsch: Sie passt zu Colitis ulcerosa oder FAP. D richtig: Der Abschnitt wird mit Gefäßwurzel und mindestens 12 Lymphknoten entfernt, danach Ileotransversostomie. E falsch: Tubulär reicht nur bei gutartiger Krankheit, weil die Lymphknoten bleiben. Merkhilfe: Krebs folgt den Gefäßen, der Chirurg auch.' }
  ],

  fall: {
    titel: 'Tag 5 nach Rektumresektion – „irgendwie schlechter“',
    grund: 'Herr T., 66 Jahre, liegt auf der chirurgischen Normalstation. Am fünften Tag nach geplanter Rektumresektion fühlt er sich schlechter als am Vortag.',
    anamnese: 'Bei der Visite fragen Sie: „Wie geht es Ihnen im Vergleich zu gestern?“ – schlechter, er habe gefroren. „Wo tut es weh?“ – im Unterbauch, stärker als gestern. „Haben Sie gegessen, ist Ihnen übel?“ – kein Appetit, leichte Übelkeit. „Gehen Winde ab?“ – seit gestern nicht mehr. „Haben Sie Husten, Atemnot, Brennen beim Wasserlassen oder Beinschmerzen?“ – nein. Vorgeschichte: Karzinom im mittleren Rektum, laparoskopische anteriore Resektion mit totaler mesorektaler Exzision. Ein Schutzstoma wurde besprochen, wegen einfacher Naht aber nicht angelegt. Raucher (30 Packungsjahre), Diabetes mellitus Typ 2. Keine Allergien, Enoxaparin 40 mg täglich.',
    befunde: 'Temperatur 38,6 °C, Puls 114/min, Blutdruck 108/64 mmHg, Atemfrequenz 23/min, SpO₂ 95 %. Wach, orientiert, blass und schwitzig. Bauch gebläht, Druckschmerz und örtliche Abwehrspannung im Unterbauch, wenige Darmgeräusche. Wunden reizlos. Lunge frei, Beine schlank. Keine Drainage, kein Blasenkatheter.',
    diagnostik: 'Leukozyten 17,8/nl, CRP 238 mg/l (Tag 3: 120), Laktat 2,9 mmol/l, Kreatinin 1,3 mg/dl (vorher 0,9), Hb 11,4 g/dl unverändert, Gerinnung normal, Urinstatus unauffällig. Zwei Paar Blutkulturen abgenommen. CT mit Kontrastmittel intravenös und rektal: Austritt an der Anastomose, freie Flüssigkeit und Luft im Unterbauch, nicht abgekapselt. Lungenbasen frei.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn T., 66 Jahre, vorstellen, der sich am fünften Tag nach laparoskopischer anteriorer Rektumresektion wegen eines Karzinoms deutlich verschlechtert hat. Er klagt über zunehmende Unterbauchschmerzen, Schüttelfrost und Übelkeit, Winde gehen nicht mehr ab. Risikofaktoren sind Rauchen und ein Diabetes mellitus Typ 2. Er ist fiebrig mit 38,6 °C, tachykard mit 114 pro Minute und tachypnoisch, im Unterbauch besteht Abwehrspannung. Das CRP ist auf 238 gestiegen, das Laktat beträgt 2,9. Das CT zeigt einen freien Kontrastmittelaustritt an der Anastomose. Meine Diagnose ist eine nicht gedeckte Anastomoseninsuffizienz mit Peritonitis und Verdacht auf Sepsis. Ich habe Blutkulturen abgenommen, Antibiotikum und Volumen gegeben und den Oberarzt gerufen. Wir bereiten die sofortige Relaparotomie vor.',
      diagnose: 'Anastomoseninsuffizienz am fünften Tag nach anteriorer Rektumresektion mit Peritonitis und beginnender Sepsis.',
      ddx: 'Pneumonie (kein Husten, Lungenbasen im CT frei); Harnwegsinfekt (Urin unauffällig); Nachblutung (Hb stabil, Fieber); postoperativer Ileus ohne Leck (erklärt Fieber, CRP und Kontrastmittelaustritt nicht); Lungenembolie (schneller Puls und Atmung passen, aber Bauchbefund und CT erklären das Bild).',
      vorgehen: 'Befund → Interpretation: Schlechter ab Tag 3, Fieber und steigendes CRP bedeuten Verdacht auf ein Leck, nicht „Wundschmerz“. Noch am Bett messen Sie alle Vitalzeichen und rufen den Oberarzt an: „Tag 5 nach Rektumresektion, 38,6, Puls 114, Abwehrspannung. Ich gehe von einer Insuffizienz aus.“ Die Pflege legt mit Ihnen zwei Zugänge an und schließt den Monitor an. Zuerst Blutkulturen und Laktat, sofort danach Antibiotikum und Volumen, weil in der Sepsis jede Stunde zählt. Der Patient bleibt nüchtern. Sie begleiten ihn ins CT, das wegen der Dringlichkeit nicht auf weitere Werte wartet. Das Ergebnis ändert den Plan: kein abgekapselter Abszess, also keine alleinige Drainage, sondern OP. Der Oberarzt klärt über Relaparotomie und Stoma auf, die Anästhesie wird informiert, ein Intensivbett reserviert. Sie dokumentieren Befund, Uhrzeiten, Anruf und Aufklärung.',
      therapie: 'Piperacillin/Tazobactam 4/0,5 g i. v. (keine Penicillinallergie) und balancierte Vollelektrolytlösung nach Blutdruck, Laktat und Urinmenge; bei anhaltend niedrigem Blutdruck Noradrenalin auf der Intensivstation. Relaparotomie: Spülung und Abstriche. Die Naht ist zu einem Drittel offen und das Gewebe entzündet, deshalb wird sie aufgelöst, das Rektum verschlossen und ein endständiges Kolostoma angelegt. Danach Intensivstation: Blutdruck, Urin, Laktat, Blutzucker und Stomafarbe überwachen. Antibiotikum nach Keimbefund anpassen und nach wenigen Tagen beenden, wenn der Herd saniert ist. Enoxaparin in Absprache mit dem Operateur weiter, insgesamt etwa 4 Wochen. Verlauf: Normalstation am vierten Tag, Stomaschulung, Gespräch mit Patient und Familie über das Geschehene. Im Arztbrief: Verlauf, Stoma, Histologie, Tumorkonferenz, frühester Termin für die Wiederverbindung nach einigen Monaten, Rauchstopp.'
    }
  }
});
