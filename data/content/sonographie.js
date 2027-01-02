STUDY_CONTENT.add({
  units: ['sonographie'],
  title: 'Sonographie',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung (DGU, AWMF 187-023, Version 4.0, 2022) – eFAST im Schockraum; Version 5.0 wurde im Mai 2026 veröffentlicht, hier noch nicht eingearbeitet',
    'WFUMB/EFSUMB-Leitlinie Kontrastmittelsonographie der Leber (2020)',
    'EU-TIRADS – Risikostratifizierung von Schilddrüsenknoten (European Thyroid Association 2017)',
    'S3-Leitlinie Gallensteine (DGVS/DGAV, AWMF 021-008, 2018; Gültigkeit abgelaufen, wird überarbeitet)',
    'Fachinformation SonoVue (Stand Juni 2021) – Gegenanzeigen des Ultraschall-Kontrastmittels'
  ],
  sources: ['Amboss-Zusammenfassung S. 580–583', 'Lehrbuch KP Medizin S. 98, 268 und 300–303', 'Innere Medizin in Frage und Antwort S. 88 (Schilddrüse: Sonographie und Szintigraphie)', '444 S. 736, 741–742, 751–754 (Sonobilder: Milzlazeration, Ileus, Invagination, Leberherde, Divertikulitis)', '444 S. 796 (Prüfungsfragen FAST)'],
  lecture: [
    { h: '1. Einführung', html: `<p>Schockraum, 2 Uhr: Ein Motorradfahrer ist blass, sein Blutdruck fällt. Ins CT kann er nicht. Sie setzen einen Schallkopf auf seinen Bauch und sehen nach 30 Sekunden einen schwarzen Saum: Blut.</p>
<p><b>Sonographie (Ultraschall)</b> macht mit Schallwellen Bilder aus dem Körper. Sie ist oft die erste Untersuchung und eine der wenigen, die Sie selbst durchführen.</p>
<ul><li><b>Stark:</b> keine Strahlung, am Bett möglich, beliebig wiederholbar, zeigt Bewegung.</li>
<li><b>Schwach:</b> Luft und Knochen halten den Schall auf. Das Ergebnis hängt vom Untersucher ab.</li></ul>
<p class="kt"><b>Merke:</b> Ultraschall beantwortet am besten eine klare Frage: „Ist freie Flüssigkeit da?“, „Ist die Niere gestaut?“, „Ist ein Stein in der Gallenblase?“</p>` },
    { h: '2. Grundlagen', html: `<p>Stellen Sie sich einen Ruf in den Bergen vor. Je später das Echo kommt, desto weiter ist die Wand. Genauso berechnet das Gerät die Tiefe.</p>
<ol><li><b>Senden:</b> Kristalle im Schallkopf verformen sich durch Strom und erzeugen Ultraschall (piezoelektrischer Effekt).</li>
<li><b>Zurückwerfen:</b> An Grenzen zwischen verschiedenen Geweben entsteht ein Echo.</li>
<li><b>Empfangen:</b> Das Echo verformt die Kristalle, es entsteht wieder Strom und daraus ein Bildpunkt.</li></ol>
<table><tr><th>Wort im Befund</th><th>Im Bild</th><th>Beispiele</th></tr>
<tr><td><b>echoreich</b></td><td>hell</td><td>Stein, Knochen, Luft, Fett, Bindegewebe</td></tr>
<tr><td><b>echoarm</b></td><td>dunkelgrau</td><td>Muskel, Lymphknoten, viele Tumoren</td></tr>
<tr><td><b>echofrei</b></td><td>schwarz</td><td>Urin, Galle, Aszites, frisches Blut, Zyste</td></tr>
<tr><td><b>echogleich</b></td><td>wie die Umgebung</td><td>manche Leberherde, darum leicht zu übersehen</td></tr></table>
<p><b>Warum Gel?</b> Zwischen Schallkopf und Haut liegt Luft. Sie würde fast den ganzen Schall zurückwerfen. Gel verdrängt sie.</p>
<p class="kt"><b>Merke:</b> Flüssigkeit ist schwarz, Stein und Knochen sind hell. Man sagt „echoreich“ und „echoarm“, nie „dicht“ oder „Verschattung“.</p>
<p class="kt"><b>Merke:</b> Hohe Frequenz = scharf, aber nur oberflächlich. Niedrige Frequenz = tief, aber gröber.</p>` },
    { h: '3. So entsteht das Bild', html: `<table><tr><th>Schallkopf</th><th>Frequenz</th><th>Wofür?</th></tr>
<tr><td><b>Linear</b> (gerade)</td><td>etwa 5–15 MHz</td><td>Schilddrüse, Gefäße, Gelenke, Lungenfell</td></tr>
<tr><td><b>Konvex</b> (gebogen)</td><td>etwa 2–6 MHz</td><td>Bauch, Becken, Schwangerschaft</td></tr>
<tr><td><b>Sektor</b> (klein)</td><td>etwa 1–5 MHz</td><td>Herz, weil er zwischen die Rippen passt</td></tr></table>
<table><tr><th>Betriebsart</th><th>Was sieht man?</th></tr>
<tr><td><b>B-Mode</b></td><td>das normale Graubild</td></tr>
<tr><td><b>M-Mode</b></td><td>Bewegung einer Linie über die Zeit: Herzklappe, Lungengleiten</td></tr>
<tr><td><b>Farbdoppler</b></td><td>Richtung des Blutflusses</td></tr>
<tr><td><b>Duplex</b></td><td>Graubild plus Fluss: Venenthrombose, Karotisstenose</td></tr>
<tr><td><b>Kontrastmittel (CEUS)</b></td><td>wie ein Leberherd sich mit Gasbläschen füllt und wieder leert</td></tr></table>
<p><b>Artefakte sind Bildfehler, die helfen:</b></p>
<ul><li><b>Schallschatten:</b> Der Stein wirft allen Schall zurück, dahinter bleibt es schwarz.</li>
<li><b>Schallverstärkung:</b> Flüssigkeit schwächt den Schall kaum, dahinter ist es heller.</li>
<li><b>Spiegelbild:</b> Das Zwerchfell (Diaphragma) spiegelt die Leber, sie scheint in der Lunge zu liegen.</li></ul>
<p class="kt"><b>Merke:</b> Rot heißt „zum Schallkopf hin“, blau heißt „vom Schallkopf weg“. Mit Arterie oder Vene hat die Farbe nichts zu tun.</p>
<p class="kt"><b>Merke:</b> Hell mit schwarzem Schatten = Stein. Schwarz mit hellem Streifen dahinter = Zyste.</p>` },
    { h: '4. Klinik: Wann Ultraschall?', html: `<table><tr><th>Situation</th><th>Was suchen Sie?</th><th>Was folgt daraus?</th></tr>
<tr><td>Trauma, Schock</td><td>freie Flüssigkeit, Perikarderguss, Pneumothorax</td><td>Operation, Entlastung oder CT</td></tr>
<tr><td>Oberbauchschmerz rechts</td><td>Steine, dicke Gallenblasenwand, weiter Gang</td><td>Chirurgie oder Endoskopie</td></tr>
<tr><td>Kreatinin steigt</td><td>Harnstau, volle Blase</td><td>Katheter oder Schiene</td></tr>
<tr><td>dickes Bein</td><td>Vene lässt sich nicht zusammendrücken</td><td>Antikoagulation</td></tr>
<tr><td>Atemnot</td><td>Erguss, B-Linien, schwaches Herz</td><td>Punktion oder Diuretikum</td></tr>
<tr><td>Unterbauchschmerz, Schwangerschaft möglich</td><td>Fruchthöhle in der Gebärmutter (Uterus), freie Flüssigkeit</td><td>Gynäkologie sofort</td></tr>
<tr><td>Knoten am Hals</td><td>Form, Rand, Kalk</td><td>Szintigraphie, Punktion</td></tr></table>
<p><b>Früherkennung in Deutschland:</b> Hüfte aller Neugeborenen spätestens bei der U3; Bauchaorta einmalig bei gesetzlich versicherten Männern ab 65 Jahren.</p>
<p class="kt"><b>Merke:</b> Bei Kindern, Schwangeren, Galle, Niere und Schilddrüse kommt Ultraschall zuerst.</p>` },
    { h: '5. Anamnese vor der Untersuchung', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wo genau tut es weh? Zeigen Sie mit einem Finger.“</td><td>Dort schauen Sie besonders genau.</td></tr>
<tr><td>„Wann haben Sie zuletzt gegessen?“</td><td>Nach dem Essen ist die Gallenblase klein, ihre Wand wirkt dick, und Luft stört.</td></tr>
<tr><td>„Wurden Sie am Bauch operiert?“</td><td>Ohne Gallenblase darf der Gallengang weiter sein.</td></tr>
<tr><td>„Müssen Sie gerade Wasser lassen?“</td><td>Eine gefüllte Blase ist das Fenster zum Becken.</td></tr>
<tr><td>„Wann war Ihre letzte Regel? Könnten Sie schwanger sein?“</td><td>Freie Flüssigkeit kann eine geplatzte Eileiterschwangerschaft sein.</td></tr>
<tr><td>„Nehmen Sie Blutverdünner?“</td><td>wichtig vor jeder Punktion</td></tr>
<tr><td>„Gibt es alte Ultraschallbilder?“</td><td>Der Vergleich zeigt, ob ein Herd neu ist.</td></tr></table>
<p class="kt"><b>Merke:</b> Für den Bauch möglichst 6 Stunden nüchtern, für das Becken volle Blase. Im Notfall schallen Sie sofort.</p>` },
    { h: '6. Untersuchung Schritt für Schritt', html: `<ol><li><b>Vorstellen und erklären:</b> „Ich untersuche Ihren Bauch mit Ultraschall. Das tut nicht weh. Das Gel ist kurz kalt.“</li>
<li><b>Vorbereiten:</b> Name eingeben, Raum abdunkeln, Patient liegt auf dem Rücken, Arme hinter den Kopf. So werden die Rippenzwischenräume weiter.</li>
<li><b>Einstellen:</b> Schallkopf, Tiefe, Helligkeit (Gain), Fokus auf Höhe des Organs.</li>
<li><b>Atmen lassen:</b> „Tief einatmen und Luft anhalten.“ Leber und Niere rutschen unter den Rippen hervor.</li>
<li><b>Zwei Ebenen:</b> jedes Organ längs und quer langsam durchfächern, sonst übersehen Sie Randherde.</li>
<li><b>Umlagern:</b> Ein Stein rollt, ein Polyp bleibt.</li>
<li><b>Freeze, messen, speichern.</b> Danach Gel abwischen und Schallkopf desinfizieren.</li></ol>
<p><b>Feste Reihenfolge im Bauch:</b> Aorta und Hohlvene, Pankreas, Leber, Gallenblase und Gang, rechte Niere, Milz, linke Niere, Blase und Becken, freie Flüssigkeit.</p>
<p class="kt"><b>Merke:</b> Längsschnitt: Kopf ist links im Bild. Querschnitt: Blick von den Füßen, die rechte Patientenseite ist links im Bild.</p>
<p class="kt"><b>Merke:</b> Immer dieselbe Reihenfolge und immer zwei Ebenen. Wer nur die schmerzhafte Stelle ansieht, übersieht das Aneurysma.</p>` },
    { h: '7. Diagnostik: Befunde erkennen', html: `<table><tr><th>Organ</th><th>Normal (etwa)</th><th>Krankhaft</th></tr>
<tr><td><b>Gallenblase</b></td><td>Wand bis 3 mm</td><td>Stein; Wand dicker und dreischichtig, Flüssigkeit außen, Druckschmerz: Cholezystitis</td></tr>
<tr><td><b>Gallengang (DHC)</b></td><td>bis 6 mm</td><td>über 7 mm: Stau durch Stein oder Tumor</td></tr>
<tr><td><b>Niere</b></td><td>10–12 cm lang</td><td>schwarzes, weites Becken: Harnstau; klein und hell: chronisch krank</td></tr>
<tr><td><b>Bauchaorta</b></td><td>unter 2,5 cm</td><td>ab 3 cm: Aneurysma</td></tr>
<tr><td><b>Milz</b></td><td>4 × 7 × 11 cm</td><td>größer: Infekt, Blutkrankheit, Pfortaderhochdruck</td></tr>
<tr><td><b>Appendix</b></td><td>bis 6 mm, zusammendrückbar</td><td>dicker und starr: Appendizitis</td></tr></table>
<p><b>Notfallsonographie (eFAST)</b> sucht in wenigen Minuten Blut und Luft:</p>
<ol><li>rechts zwischen Leber und Niere (Morison-Pouch)</li>
<li>links um die Milz (Koller-Pouch)</li>
<li>im Becken hinter der Blase (Douglas-Raum)</li>
<li>am Herzbeutel (Perikard), Blick von unterhalb des Brustbeins (Sternum)</li>
<li>beide Brusthöhlen: Luft und Blut</li></ol>
<p><b>Pneumothorax:</b> Das Lungengleiten fehlt. Beweisend ist nur der Lungenpunkt. Gleitet die Lunge oder sehen Sie B-Linien, liegt an dieser Stelle kein Pneumothorax vor.</p>
<p class="kt"><b>Merke:</b> Instabil und freie Flüssigkeit im Bauch: Notfall-Laparotomie. Stabil: CT. Eine negative eFAST schließt eine Organverletzung nicht aus.</p>
<p class="kt"><b>Merke:</b> Gallenblasenwand über 3 mm, Gallengang über 7 mm, Aorta ab 3 cm, Appendix über 6 mm sind auffällig.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Vieles sieht zuerst gleich aus. Ein einfacher Trick trennt es:</p>
<table class="mix"><tr><th>Bild</th><th>Möglich ist</th><th>So unterscheiden Sie</th></tr>
<tr><td><b>Schwarz und rund</b></td><td>Zyste oder Gefäß</td><td>Farbdoppler: Fluss nur im Gefäß</td></tr>
<tr><td><b>Schwarz im Nierenbecken</b></td><td>Harnstau oder Zysten</td><td>Beim Stau hängen Kelche und Becken zusammen, Zysten liegen getrennt</td></tr>
<tr><td><b>Freie Flüssigkeit</b></td><td>Blut, Aszites, Urin, Eiter</td><td>Bild allein reicht nicht: Situation, Hb, Punktion</td></tr>
<tr><td><b>Hell in der Gallenblase</b></td><td>Stein oder Polyp</td><td>Stein rollt und wirft Schatten, Polyp nicht</td></tr>
<tr><td><b>Dicke Gallenblasenwand</b></td><td>Cholezystitis oder Aszites, Herzschwäche, Essen</td><td>Bei Entzündung Schmerz genau unter dem Schallkopf, Fieber, CRP</td></tr>
<tr><td><b>Heller Leberherd</b></td><td>Hämangiom oder Metastase</td><td>Metastase hat oft einen dunklen Saum; Klärung mit CEUS oder MRT</td></tr>
<tr><td><b>Fehlendes Lungengleiten</b></td><td>Pneumothorax oder Verklebung, falscher Tubus</td><td>Lungenpunkt suchen, Tubuslage prüfen</td></tr></table>
<p class="kt"><b>Merke:</b> Ein Ultraschallbild ist keine Diagnose. Erst zusammen mit Beschwerden, Untersuchung und Labor wird es eine.</p>` },
    { h: '9. Therapie: Eingriffe unter Ultraschall', html: `<p>Der Schallkopf zeigt die Nadel, das Ziel und die Gefäße daneben. Darum gibt es weniger Fehlpunktionen.</p>
<ul><li><b>Typische Eingriffe:</b> Aszites- und Pleurapunktion, zentraler Venenkatheter, Abszessdrainage, Biopsie, Entlastung einer Perikardtamponade.</li>
<li><b>Vorher:</b> Indikation, Aufklärung mit Einwilligung, Blutverdünner und Gerinnung prüfen.</li>
<li><b>Grenzwerte</b> legt das Haus fest, oft Thrombozyten über 50/nl und INR unter 1,5. Bei Leberzirrhose wird vor einer Aszitespunktion die Gerinnung nicht routinemäßig korrigiert.</li>
<li><b>Steril:</b> Hautdesinfektion, steriler Überzug, steriles Gel. Normales Gel kann Keime enthalten.</li>
<li><b>Nachher:</b> Vitalwerte, Einstichstelle, Schmerz; Material beschriften und ins Labor schicken.</li></ul>
<p><b>Kontrastmittel (CEUS):</b> kein Jod, keine Belastung der Niere. Nicht intravenös bei bekanntem Rechts-Links-Shunt, schwerem Lungenhochdruck, unkontrolliertem Bluthochdruck, akutem Lungenversagen oder Überempfindlichkeit. Sehr selten kommt es zur Anaphylaxie.</p>
<p class="kt"><b>Merke:</b> Pleura immer am Oberrand der Rippe punktieren. Am Unterrand laufen Nerv und Gefäße.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anfordern:</b> Sie schreiben Organ, Dringlichkeit und Frage. Eine rechtfertigende Indikation wie beim Röntgen ist nicht nötig, weil keine ionisierende Strahlung entsteht.</li>
<li><b>Wer schallt?</b> Oft der Internist in der Funktionsabteilung, nachts der Dienstarzt. Am Anfang schallen Sie unter Aufsicht.</li>
<li><b>Befund schreiben:</b> Frage, Beurteilbarkeit, Organe mit Maßen, Beurteilung, Empfehlung. Bilder speichern.</li>
<li><b>Grenzen nennen:</b> „Pankreasschwanz durch Darmgas nicht einsehbar.“ So weiß jeder, was offen ist.</li>
<li><b>Weiterleiten:</b> Akute Befunde rufen Sie an, der Text im Computer reicht nicht.</li></ol>
<p><b>Befundbeispiel:</b> „Gallenblase mit mehreren echoreichen, lageabhängigen Reflexen mit Schallschatten. Wand 6 mm, dreischichtig. DHC 5 mm. Beurteilung: Cholezystolithiasis mit Zeichen der akuten Cholezystitis.“</p>
<p><b>Dem Patienten sagen Sie:</b> „In Ihrer Gallenblase sind Steine, und die Wand ist entzündet. Ich bespreche das jetzt mit der Chirurgie.“</p>
<p class="kt"><b>Merke:</b> Zeigen Sie unklare Bilder sofort dem Oberarzt und schreiben Sie nie „unauffällig“, wenn Sie ein Organ nicht gesehen haben.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Der Ultraschall selbst schadet praktisch nie. Gefährlich sind übersehene Befunde und verlorene Zeit.</p>
<table><tr><th>Sie sehen</th><th>Sie tun</th></tr>
<tr><td>freie Flüssigkeit im Schock</td><td>Chirurgie und Oberarzt rufen, Blutprodukte, Operationssaal; kein CT</td></tr>
<tr><td>Aorta 6 cm und Bauchschmerz</td><td>wie eine Ruptur behandeln: Gefäßchirurgie sofort</td></tr>
<tr><td>Perikarderguss mit niedrigem Blutdruck</td><td>Tamponade: sofort entlasten</td></tr>
<tr><td>Harnstau mit Fieber</td><td>Urologie, noch heute ableiten, Antibiotikum</td></tr>
<tr><td>positiver Schwangerschaftstest, leere Gebärmutter (Uterus), freie Flüssigkeit</td><td>Gynäkologie sofort: Verdacht auf Eileiterschwangerschaft</td></tr></table>
<p><b>Schluckecho (TEE):</b> mögliche Folgen sind Verletzung der Speiseröhre (Ösophagus), Aspiration und Atemprobleme durch die Sedierung. Darum nüchtern, aufgeklärt, mit Monitor; danach nicht selbst Auto fahren.</p>
<p class="kt"><b>Merke:</b> Bei einem instabilen Patienten läuft die Behandlung weiter, während geschallt wird. Ultraschall darf nichts verzögern.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Häufig bekommen Sie ein Bild oder den Schallkopf in die Hand: „Was sehen Sie?“</p>
<ol><li>Organ und Schnitt nennen: „Längsschnitt der Gallenblase.“</li>
<li>Beschreiben: Echo, Größe, Rand, Schatten oder Verstärkung.</li>
<li>Deuten und Differenzialdiagnosen nennen.</li>
<li>Nächsten Schritt nennen.</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Rot ist die Arterie?“ → Nein, rot ist die Richtung zum Schallkopf.</li>
<li>„FAST negativ, also nach Hause?“ → Nein. Verletzungen ohne freies Blut sieht man nicht; überwachen, wiederholen, bei Verdacht CT.</li>
<li>„Kein Stein im Gallengang sichtbar, also keiner da?“ → Nein, etwa die Hälfte wird übersehen.</li>
<li>„Ultraschall gegen Lungenembolie?“ → Er kann eine Beinvenenthrombose oder ein überlastetes rechtes Herz zeigen, ersetzt aber beim stabilen Patienten nicht das CT.</li></ul>
<p class="kt"><b>Merke:</b> Erst beschreiben, dann deuten. Die fünf Orte der eFAST müssen Sie ohne Nachdenken aufzählen können.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CEUS</dt><dd>Kontrastmittelsonographie</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DHC</dt><dd>Ductus hepatocholedochus, großer Gallengang</dd><dt>eFAST</dt><dd>erweiterte Notfallsonographie bei Trauma</dd><dt>EUS</dt><dd>Endosonographie</dd><dt>FAST</dt><dd>fokussierte Sonographie bei Trauma</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>INR</dt><dd>International Normalized Ratio, Gerinnungswert</dd><dt>MHz</dt><dd>Megahertz</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>TEE</dt><dd>transösophageale Echokardiographie, „Schluckecho“</dd><dt>TTE</dt><dd>transthorakale Echokardiographie</dd></dl>` }
  ],
  summary: [
    { h: 'Physik und Begriffe', points: [
      'Ultraschall = Schall oberhalb der Hörgrenze (> 20 kHz). Der Schallkopf erzeugt über den piezoelektrischen Effekt Ultraschall (in der Diagnostik ca. 2–15 MHz) und empfängt die Echos wieder (Impuls-Echo-Prinzip); Echos entstehen an Grenzflächen unterschiedlicher Impedanz',
      'Gel verdrängt die Luft zwischen Schallkopf und Haut – sonst würde der Schall schon dort fast vollständig reflektiert',
      'Echoreich/hyperechogen = hell (Knochen, Steine, Fett, Bindegewebe); echoarm = dunkel; echofrei = schwarz (homogene Flüssigkeit: Blut, Urin, Galle, Aszites, Erguss, Zyste)',
      'Höhere Frequenz = bessere Auflösung, aber geringere Eindringtiefe; niedrigere Frequenz = tiefer, aber gröber',
      'Vorteile: keine Strahlung, bettseitig, billig, wiederholbar, dynamisch, Punktionssteuerung; Nachteile: Luft und Knochen stoppen den Schall, Adipositas, stark untersucherabhängig'
    ] },
    { h: 'Schallköpfe und Bedienung', points: [
      'Linearschallkopf (ca. 5–15 MHz, rechteckiges Bild): oberflächlich – Schilddrüse, Lymphknoten, Gefäße, Gelenke, Haut, Pleura, Gefäßpunktion',
      'Konvexschallkopf (ca. 2–6 MHz, gebogenes Bild): Abdomen, Becken, Geburtshilfe',
      'Sektorschallkopf/Phased Array (ca. 1–5 MHz, fächerförmig, kleine Auflagefläche): Echokardiographie durch das Interkostalfenster',
      'Gain = Gesamtverstärkung (Bild heller/dunkler), Tiefenausgleich (TGC), Eindringtiefe, Fokus auf Höhe der Zielstruktur; Freeze und Caliper zum Messen und Dokumentieren',
      'Orientierung (Konvention): Längsschnitt – kranial links im Bild; Querschnitt – Blick von kaudal, rechte Patientenseite links im Bild'
    ] },
    { h: 'Betriebsarten', points: [
      'B-Mode (Brightness): normales zweidimensionales Graustufenbild',
      'M-Mode (Motion): Bewegung entlang einer Linie über die Zeit – Herzklappen, Kammerdurchmesser; Pneumothorax: fehlendes Pleuragleiten, „Strichcode-Zeichen“ statt „Meeresstrand-Zeichen“',
      'Farbdoppler: Fluss auf den Schallkopf zu meist rot, vom Schallkopf weg meist blau (Farbe sagt Richtung, nicht arteriell/venös); unterscheidet Gefäß von Zyste, zeigt Durchblutung',
      'PW-/CW-Doppler: Flussgeschwindigkeit und Spektrum (Stenosen, Klappen); Duplex = B-Bild plus Doppler (z. B. TVT-Diagnostik mit Kompressionssonographie); im Farbduplex zeigt die Helligkeit die Geschwindigkeit, ein buntes Mosaik (grün/gelb) Turbulenzen hinter einer Stenose (z. B. Karotisstenose)',
      'Kontrastmittelsonographie (CEUS) mit Mikrobläschen: Leberherde charakterisieren, nicht nephrotoxisch, kein Jod – auch bei Niereninsuffizienz und Hyperthyreose möglich'
    ] },
    { h: 'Weitere Verfahren und Einsatzgebiete', points: [
      'Endosonographie (EUS, Schallkopf am Endoskop): T- und N-Staging von Ösophagus-, Magen-, Rektum- und Pankreastumoren, Feinnadelpunktion, Drainage von Pankreaspseudozysten; transrektal (TRUS) Prostata, transvaginal inneres Genitale und Douglas-Raum',
      'Echokardiographie: transthorakal (TTE) als Basis; transösophageal (TEE) bei Endokarditis, Vorhofohrthrombus vor Kardioversion, Vorhofseptumdefekt, Aortendissektion; Stressecho zur Ischämiesuche bei KHK; Kontrastecho mit Mikrobläschen zum Shuntnachweis (offenes Foramen ovale)',
      'Elastographie: misst die Gewebesteifigkeit farbkodiert bzw. als Zahl – Leberfibrose/-zirrhose (nicht-invasiv statt Biopsie), auch Brust und Prostata',
      'Weitere Felder: Schilddrüse und Lymphknoten (Morphologie; Funktion zeigt die Szintigraphie), Halsgefäße, Pleura- und Perikarderguss, Muskeln, Sehnen, Gelenkerguss, Nerven (Karpaltunnel), ultraschallgesteuerte Punktionen und Biopsien',
      'Screening: Hüftsonographie aller Neugeborenen (Hüftdysplasie, bei der U3); einmaliges Ultraschall-Screening auf Bauchaortenaneurysma für gesetzlich versicherte Männer ab 65 Jahren'
    ] },
    { h: 'Artefakte, die man nennen muss', points: [
      'Dorsaler Schallschatten hinter stark reflektierenden Strukturen: Gallen- und Nierensteine, Knochen, Verkalkungen',
      'Dorsale Schallverstärkung hinter Flüssigkeit: Zysten, Gallenblase, Harnblase',
      'Reverberationen (Wiederholungsechos) und Kometenschweifartefakte; B-Linien der Lunge bei interstitiellem Ödem',
      'Spiegelartefakt (z. B. Leber „über“ dem Zwerchfell gespiegelt) und Luftartefakte bei Meteorismus'
    ] },
    { h: 'Notfallsonographie (eFAST)', points: [
      'Teil der Schockraumversorgung bei Polytrauma (S3-Leitlinie), ersetzt bei stabilen Patienten nicht das Ganzkörper-CT',
      'Freie Flüssigkeit an den tiefsten Punkten in Rückenlage: Morison-Pouch (Leber–rechte Niere), Koller-Pouch (Milz–linke Niere), Douglas-Raum bzw. retrovesikal, Perikard (subxiphoidal)',
      'Erweitert (e): beidseits Pleura – Pneumothorax (kein Lungengleiten, keine B-Linien, Lungenpunkt) und Hämatothorax',
      'Instabiler Patient mit freier Flüssigkeit im Abdomen → Notfall-Laparotomie bzw. Blutstillung; Perikarderguss mit Tamponade → Entlastung'
    ] },
    { h: 'Typische Befunde', points: [
      'Gallenstein: echoreicher, lageabhängiger Reflex mit Schallschatten; Cholezystitis: Wand > 3 mm, Dreischichtung, pericholezystische Flüssigkeit, sonographisches Murphy-Zeichen; DHC normal bis ca. 6 mm, über 7 mm Hinweis auf einen Stau (nach Cholezystektomie und im Alter weiter)',
      'Harnstau: erweitertes Nierenbecken/Kelche (Grad I–IV); Bauchaortenaneurysma: Durchmesser ≥ 3 cm',
      'Leber: Zyste echofrei mit dorsaler Schallverstärkung; Hämangiom glatt begrenzt, echoreich; Metastase oft mit echoarmem Randsaum („Halo“, Kokarde); HCC meist in Zirrhose, inhomogen – Klärung mit CEUS/CT/MRT',
      'Ileus: flüssigkeitsgefüllte, erweiterte Dünndarmschlingen mit „Klaviertasten“- bzw. „Strickleiter“-Bild der Falten, Pendelperistaltik (mechanisch) oder fehlende Peristaltik (paralytisch)',
      'Invagination (Kinder): Kokarde/„Target“ im Querschnitt; Appendizitis: nicht komprimierbare Appendix > 6 mm, Kokarde; Divertikulitis: verdickte Darmwand mit entzündetem Divertikel und echoreichem Fett'
    ] }
  ],
  updates: [
    { text: 'Die Quelle nennt den Pneumothorax-Nachweis im M-Mode. Im Schockraum gehört die Pneumothorax- und Hämatothoraxsuche als „extended FAST“ (eFAST) zur Leitlinienversorgung.', ref: 'S3-Leitlinie Polytrauma (2022)' }
  ],
  bilder: [
    {titel: "Stein oder Zyste?", abschnitt: "3. So entsteht das Bild", text: "Schauen Sie immer hinter den Befund, also im Bild nach unten. Links wirft der Stein den ganzen Schall zurück: heller Bogen, dahinter ein schwarzer Schatten. Rechts lässt die Flüssigkeit den Schall leicht durch: Die Zyste ist schwarz, dahinter wird es heller.", svg: "<svg viewBox=\"0 0 440 228\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"b\">Stein: Schallschatten</text><rect class=\"fp\" x=\"24\" y=\"50\" width=\"172\" height=\"150\"/><path class=\"mut\" d=\"M24 50 h172 v150 h-172 Z\"/><rect class=\"fa\" x=\"80\" y=\"28\" width=\"60\" height=\"20\"/><path class=\"ac\" d=\"M80 28 h60 v20 h-60 Z\"/><text x=\"110\" y=\"42\" text-anchor=\"middle\" class=\"sm\">Schallkopf</text><path class=\"ac\" d=\"M50 54 L50 190 M54.2 183.2 L50 190 L45.8 183.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M100 54 L100 72 M104.2 65.2 L100 72 L95.8 65.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M120 54 L120 72 M124.2 65.2 L120 72 L115.8 65.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M170 54 L170 190 M174.2 183.2 L170 190 L165.8 183.2\" style=\"stroke-width:2\"/><path class=\"warn\" d=\"M84 104 Q110 78 136 104\" style=\"stroke-width:7\"/><text x=\"110\" y=\"122\" text-anchor=\"middle\" class=\"sm b twarn\">hell</text><path class=\"ln dash\" d=\"M74 132 V198 M146 132 V198\"/><text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"sm b\">schwarz:</text><text x=\"110\" y=\"174\" text-anchor=\"middle\" class=\"sm\">kein Schall</text><text x=\"110\" y=\"218\" text-anchor=\"middle\" class=\"sm b\">heller Bogen, dahinter schwarz</text><text x=\"330\" y=\"18\" text-anchor=\"middle\" class=\"b\">Zyste: Schallverstärkung</text><rect class=\"fp\" x=\"244\" y=\"50\" width=\"172\" height=\"150\"/><path class=\"mut\" d=\"M244 50 h172 v150 h-172 Z\"/><rect class=\"fa\" x=\"300\" y=\"28\" width=\"60\" height=\"20\"/><path class=\"ac\" d=\"M300 28 h60 v20 h-60 Z\"/><text x=\"330\" y=\"42\" text-anchor=\"middle\" class=\"sm\">Schallkopf</text><path class=\"ac\" d=\"M270 54 L270 190 M274.2 183.2 L270 190 L265.8 183.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M320 54 L320 72 M324.2 65.2 L320 72 L315.8 65.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M340 54 L340 72 M344.2 65.2 L340 72 L335.8 65.2\" style=\"stroke-width:2\"/><path class=\"ac\" d=\"M390 54 L390 190 M394.2 183.2 L390 190 L385.8 183.2\" style=\"stroke-width:2\"/><ellipse class=\"fa\" cx=\"330\" cy=\"98\" rx=\"32\" ry=\"22\"/><ellipse class=\"ac\" cx=\"330\" cy=\"98\" rx=\"32\" ry=\"22\"/><text x=\"330\" y=\"102\" text-anchor=\"middle\" class=\"sm b\">schwarz</text><rect class=\"fwarn\" x=\"304\" y=\"124\" width=\"52\" height=\"75\"/><text x=\"330\" y=\"160\" text-anchor=\"middle\" class=\"sm b twarn\">heller</text><text x=\"330\" y=\"174\" text-anchor=\"middle\" class=\"sm twarn\">Streifen</text><text x=\"330\" y=\"218\" text-anchor=\"middle\" class=\"sm b\">schwarz, dahinter heller</text></svg>"}
  ],
  notes: {
    'piezoelektrischen Effekt': 'Bestimmte Kristalle verformen sich, wenn Strom anliegt, und erzeugen dabei Schall. Umgekehrt machen sie aus ankommendem Schall wieder Strom. Darum kann der Schallkopf senden und empfangen.',
    'MHz': 'Megahertz = Millionen Schwingungen pro Sekunde. Hohe MHz: scharfes Bild, aber nur nahe an der Haut. Niedrige MHz: tiefer, aber gröber.',
    'Impuls-Echo-Prinzip': 'Der Schallkopf sendet kurze Töne und hört danach auf das Echo. Aus der Zeit bis zum Echo berechnet das Gerät die Tiefe, aus der Stärke die Helligkeit.',
    'Impedanz': 'Widerstand eines Gewebes gegen Schall. Je größer der Unterschied zwischen zwei Geweben, desto mehr Schall wird zurückgeworfen. Zwischen Gewebe und Luft ist er riesig, darum sieht man hinter Luft nichts.',
    'Echoreich/hyperechogen': 'Wirft viel Schall zurück und erscheint hell. Beim Ultraschall beschreibt man Befunde immer mit „echo-“, nicht mit „dicht“ wie beim CT.',
    'echofrei': 'Es kommt gar kein Echo zurück, das Bild ist schwarz. Typisch für klare Flüssigkeit. Eiter oder altes Blut hat dagegen feine Echos im Inneren.',
    'untersucherabhängig': 'Das Ergebnis hängt davon ab, wie erfahren der Untersucher ist. Darum gehört in den Befund auch, was man nicht sehen konnte, z. B. „Pankreasschwanz durch Darmgas überlagert“.',
    'Linearschallkopf': 'Gerader Schallkopf mit hoher Frequenz. Das Bild ist rechteckig und sehr scharf, reicht aber nur wenige Zentimeter tief.',
    'Konvexschallkopf': 'Gebogener Schallkopf mit niedriger Frequenz. Er blickt breit und tief in den Körper, darum der Standard für den Bauch.',
    'Phased Array': 'Die Kristalle werden zeitlich versetzt angesteuert, so schwenkt der Schall elektronisch wie ein Fächer. Der Schallkopf ist klein genug, um zwischen den Rippen hindurchzuschauen.',
    'Interkostalfenster': 'Lücke zwischen zwei Rippen. Knochen hält den Schall auf, darum schaut man durch diese Lücke auf das Herz.',
    'Gain': 'Verstärkung des ganzen Bildes, wie der Helligkeitsregler. Zu hoch: Eine Zyste sieht fälschlich gefüllt aus. Zu niedrig: Man übersieht feine Echos.',
    'TGC': 'Time Gain Compensation = Tiefenausgleich. Echos aus der Tiefe sind schwächer. Mit den Schiebereglern verstärkt man sie, damit das Bild überall gleich hell ist.',
    'Caliper': 'Messkreuze auf dem Bildschirm, zwischen denen das Gerät den Abstand misst. Zuerst mit „Freeze“ das Bild anhalten, dann messen und speichern.',
    'Blick von kaudal': 'Man stellt sich vor, man steht am Fußende und schaut zum Kopf des Patienten. Darum ist im Querschnitt seine rechte Seite links im Bild, genau wie beim CT.',
    'B-Mode': 'Brightness = Helligkeit: Jedes Echo wird als mehr oder weniger heller Punkt gezeigt. Das ist das normale Ultraschallbild.',
    'M-Mode': 'Motion = Bewegung: Eine einzige Schalllinie wird über die Zeit aufgezeichnet. So kann man Bewegungen genau beurteilen, z. B. Herzklappen oder Lungengleiten.',
    'Pleuragleiten': 'Bei gesunder Lunge gleitet das Lungenfell bei jedem Atemzug am Rippenfell entlang, man sieht eine flimmernde Linie. Fehlt es, kann Luft dazwischen sein. Es fehlt aber auch bei Verklebung oder ohne Belüftung.',
    'Strichcode-Zeichen': 'Im M-Mode sieht man nur parallele Linien wie beim Strichcode, weil sich nichts bewegt. Spricht für einen Pneumothorax. Normal ist das „Meeresstrand-Zeichen“ mit körnigem „Sand“ unter der Pleura.',
    'Farbdoppler': 'Bewegtes Blut verändert die Frequenz des Echos (Doppler-Effekt). Das Gerät färbt die Richtung ein. Eine Vene kann also rot und eine Arterie blau sein.',
    'PW-/CW-Doppler': 'PW = pulsed wave: misst an einer gewählten Stelle, aber keine sehr hohen Geschwindigkeiten. CW = continuous wave: misst auch sehr schnellen Fluss, z. B. bei Aortenstenose, aber nicht genau wo.',
    'Duplex': 'Zwei Verfahren zusammen: normales Bild (Gefäßwand) und Doppler (Blutfluss). In Deutschland die erste Untersuchung bei Verdacht auf Beinvenenthrombose und Karotisstenose.',
    'TVT': 'Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Vene, meist im Bein. Gefahr ist die Lungenembolie.',
    'Kompressionssonographie': 'Man drückt mit dem Schallkopf auf die Vene. Eine gesunde Vene lässt sich ganz zusammendrücken, eine mit Thrombus nicht. Einfach, schnell und am Bett möglich.',
    'Turbulenzen': 'Verwirbeltes Blut hinter einer Engstelle, wie Wasser hinter einer Schleuse. Im Farbbild sieht man viele Farben durcheinander (Mosaik).',
    'CEUS': 'Contrast-enhanced ultrasound = Kontrastmittelsonographie. Man spritzt winzige Gasbläschen in die Vene und beobachtet, wie ein Herd sich füllt und leert. Das Gas wird über die Lunge ausgeatmet, die Niere ist nicht belastet.',
    'EUS': 'Endosonographie: Ein kleiner Schallkopf sitzt an der Spitze des Endoskops. Er kommt so nah an Magenwand und Pankreas, dass man einzelne Wandschichten sieht.',
    'T- und N-Staging': 'T = wie tief der Tumor in die Wand gewachsen ist, N = ob Lymphknoten befallen sind. Danach entscheidet die Tumorkonferenz, ob zuerst operiert oder zuerst mit Chemo- oder Strahlentherapie behandelt wird.',
    'Feinnadelpunktion': 'Mit einer dünnen Nadel werden unter Ultraschallsicht Zellen entnommen und im Mikroskop untersucht. Vorher Gerinnung und Blutverdünner prüfen, aufklären und Einwilligung dokumentieren.',
    'Pankreaspseudozysten': 'Flüssigkeitsansammlung nach einer Pankreatitis mit einer Hülle aus Bindegewebe, ohne echte Zystenwand. Bei Schmerzen oder Infektion leitet man sie über den Magen ab.',
    'TRUS': 'Transrektaler Ultraschall: Der Schallkopf wird in den Enddarm eingeführt, weil die Prostata direkt davor liegt. Dient auch zur Führung der Biopsie.',
    'Douglas-Raum': 'Tiefster Punkt der Bauchhöhle bei der Frau, zwischen Gebärmutter und Enddarm. Beim Mann entspricht ihm der Raum zwischen Blase und Enddarm (retrovesikal). Freie Flüssigkeit sammelt sich dort zuerst.',
    'TTE': 'Transthorakale Echokardiographie: Herzultraschall von außen durch die Brustwand, das normale „Herzecho“. Schmerzfrei, zeigt Pumpkraft und Klappen.',
    'TEE': 'Transösophageale Echokardiographie („Schluckecho“): Der Schallkopf liegt in der Speiseröhre direkt hinter dem linken Vorhof. Das Bild ist genauer. Der Patient muss nüchtern sein, aufgeklärt werden und bekommt meist eine Sedierung.',
    'Vorhofohrthrombus': 'Gerinnsel in der Ausbuchtung des linken Vorhofs, dort steht das Blut bei Vorhofflimmern. Beim Umschalten in den Sinusrhythmus kann es sich lösen und einen Schlaganfall verursachen. Von außen sieht man es nicht.',
    'Kardioversion': 'Wiederherstellen des normalen Herzrhythmus mit Stromstoß in Kurznarkose oder mit Medikamenten. Besteht das Vorhofflimmern länger, braucht man vorher Blutverdünnung oder ein TEE ohne Thrombus.',
    'Stressecho': 'Herzultraschall unter Belastung (Fahrrad oder Dobutamin). Bekommt ein Wandabschnitt zu wenig Blut, bewegt er sich schlechter als in Ruhe.',
    'KHK': 'Koronare Herzkrankheit: verengte Herzkranzgefäße durch Atherosklerose. Beschwerden treten oft nur unter Belastung auf.',
    'Foramen ovale': 'Öffnung zwischen den Vorhöfen aus der Zeit vor der Geburt. Bei etwa jedem vierten Menschen bleibt sie offen. Ein Gerinnsel aus dem Bein kann so ins Gehirn gelangen. Gesucht vor allem bei jungen Menschen mit Schlaganfall.',
    'Elastographie': 'Misst, wie steif ein Gewebe ist. Vernarbtes Lebergewebe ist hart. Bekannt ist das Gerät „FibroScan“. Entzündung, Stauung und Essen kurz vorher machen den Wert falsch hoch.',
    'U3': 'Dritte Kinder-Vorsorgeuntersuchung in der 4.–5. Lebenswoche. In Deutschland gehört ein Ultraschall der Hüfte dazu, weil eine früh erkannte Hüftdysplasie meist ohne Operation heilt.',
    'Dorsaler Schallschatten': 'Dorsal heißt hier: hinter der Struktur, vom Schallkopf aus gesehen. Der Stein wirft allen Schall zurück, dahinter bleibt es schwarz. So beweist man den Stein.',
    'Dorsale Schallverstärkung': 'In Flüssigkeit verliert der Schall kaum Kraft. Das Gewebe dahinter erscheint darum heller als daneben. Das hilft, eine Zyste von einem festen Knoten zu unterscheiden.',
    'Reverberationen': 'Der Schall läuft zwischen zwei Grenzflächen mehrmals hin und her. Das Gerät zeichnet dafür mehrere gleiche Linien, die es im Körper nicht gibt.',
    'B-Linien': 'Helle, senkrechte Streifen von der Pleura bis zum unteren Bildrand. Viele auf beiden Seiten sprechen für Wasser im Lungengewebe, z. B. bei Herzinsuffizienz. Eine B-Linie schließt an dieser Stelle einen Pneumothorax aus.',
    'Meteorismus': 'Viel Gas im Darm (Blähbauch). Die Luft wirft den Schall zurück, die Organe dahinter sind nicht zu sehen. Darum untersucht man den Bauch am besten nüchtern.',
    'eFAST': 'Extended FAST: zusätzlich zu Bauch und Herzbeutel werden beide Brusthöhlen auf Luft und Blut untersucht. Dauert nur wenige Minuten, während das Team weiter versorgt.',
    'FAST': 'Focused Assessment with Sonography for Trauma: Kurzultraschall im Schockraum mit einer einzigen Frage: Ist freie Flüssigkeit da? Bei Trauma ist das bis zum Beweis des Gegenteils Blut.',
    'Schockraumversorgung': 'Der Schockraum ist ein Raum der Notaufnahme für lebensgefährlich Verletzte. Ein festes Team aus Chirurgie, Anästhesie, Radiologie und Pflege arbeitet dort nach ABCDE gleichzeitig am Patienten.',
    'Morison-Pouch': 'Spalt zwischen Leber und rechter Niere. In Rückenlage einer der tiefsten Punkte im Oberbauch, dort sieht man freies Blut oft zuerst.',
    'Koller-Pouch': 'Spalt zwischen Milz und linker Niere. Wichtig, weil die Milz beim stumpfen Bauchtrauma besonders oft verletzt ist. Auch zwischen Milz und Zwerchfell schauen.',
    'subxiphoidal': 'Unterhalb des Schwertfortsatzes am Brustbein. Von dort schaut man durch die Leber auf das Herz und erkennt Flüssigkeit im Herzbeutel.',
    'Lungenpunkt': 'Stelle, an der gleitende Lunge und Pneumothorax aneinandergrenzen: Beim Atmen erscheint und verschwindet das Gleiten. Beweist einen Pneumothorax. Bei ganz kollabierter Lunge fehlt er.',
    'Tamponade': 'Flüssigkeit im Herzbeutel drückt das Herz zusammen, es kann sich nicht mehr füllen. Zeichen: niedriger Blutdruck, gestaute Halsvenen, leise Herztöne. Sofort entlasten.',
    'lageabhängiger Reflex': 'Der helle Fleck rollt zum tiefsten Punkt, wenn sich der Patient dreht. Ein Stein bewegt sich, ein Polyp bleibt an der Wand. Darum lässt man den Patienten auf die Seite drehen.',
    'Dreischichtung': 'Die Gallenblasenwand zeigt hell-dunkel-hell, weil die mittlere Schicht durch Wasser geschwollen ist. Kommt auch bei Aszites oder Herzinsuffizienz vor, darum immer mit der Klinik zusammen deuten.',
    'Murphy-Zeichen': 'Druck auf die Gallenblase beim Einatmen: Der Patient hört vor Schmerz auf zu atmen. „Sonographisch“ heißt, man drückt mit dem Schallkopf genau auf die sichtbare Gallenblase.',
    'DHC': 'Ductus hepatocholedochus: großer Gallengang. Ist er weiter als etwa 6 mm, denkt man an einen Stein oder Tumor, der den Abfluss blockiert.',
    'Halo': 'Dunkler Ring um einen helleren Herd in der Leber. Er entsteht durch zusammengedrücktes Gewebe und wachsenden Tumorrand. Verdächtig auf eine Metastase.',
    'Kokarde': 'Rundes Bild mit mehreren Ringen wie eine Zielscheibe. Am Darm zeigt es eine verdickte Wand oder ineinandergeschobenen Darm, an der Leber einen verdächtigen Herd.',
    'HCC': 'Hepatozelluläres Karzinom: Leberkrebs, meist auf dem Boden einer Zirrhose. Darum bekommen Patienten mit Zirrhose alle 6 Monate einen Leberultraschall.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder mit Magnetfeld, ohne Röntgenstrahlen. Klärt Leberherde, die im Ultraschall unklar sind.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Beim stabilen Schwerverletzten folgt es auf die eFAST, weil der Ultraschall Organverletzungen ohne freies Blut übersehen kann.',
    'Pendelperistaltik': 'Der Darminhalt schwappt hin und her, statt vorwärts zu laufen. Der Darm arbeitet gegen ein Hindernis an, das spricht für einen mechanischen Ileus.',
    'Klaviertasten': 'Die Falten des erweiterten Dünndarms stehen in der Flüssigkeit nebeneinander wie Tasten. Daran erkennt man, dass Dünndarm betroffen ist.',
    'nicht komprimierbare Appendix': 'Einen gesunden Wurmfortsatz kann man mit dem Schallkopf zusammendrücken. Der entzündete ist geschwollen und bleibt rund. Sieht man ihn nicht, ist eine Appendizitis nicht ausgeschlossen.',
    'echoreichem Fett': 'Entzündetes Fettgewebe um den Darm wird im Ultraschall heller. Es zeigt, wo die Entzündung sitzt.',
    'GI': 'Gastrointestinal: den Magen-Darm-Trakt betreffend.',
    'echogleich': 'Wirft gleich viel Schall zurück wie das Gewebe daneben. Der Herd hebt sich nicht ab. Man erkennt ihn oft nur, weil er Gefäße verdrängt oder den Rand vorwölbt.',
    'echoarm': 'Wirft wenig Schall zurück und erscheint dunkelgrau. Echofrei ist dagegen ganz schwarz. Der Unterschied trennt festes Gewebe von klarer Flüssigkeit.',
    'Antikoagulation': 'Blutverdünnung mit Medikamenten wie Heparin oder Apixaban. Sie verhindert, dass ein Gerinnsel wächst, erhöht aber das Blutungsrisiko.',
    'Hb': 'Hämoglobin, roter Blutfarbstoff. Bei akuter Blutung ist er anfangs oft normal, weil Zellen und Plasma zusammen verloren gehen. Er fällt erst, wenn Flüssigkeit nachströmt.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 6–12 Stunden, ein früher Normalwert schließt eine Entzündung nicht aus.',
    'INR': 'International Normalized Ratio: Maß für die Gerinnung. Normal etwa 1. Höher heißt: Das Blut gerinnt langsamer, zum Beispiel unter Phenprocoumon.',
    'Hämangiom': 'Gutartiger Knoten aus kleinen Blutgefäßen, sehr häufig in der Leber. Meist hell und glatt. Er macht fast nie Beschwerden und muss nicht behandelt werden.',
    'Funktionsabteilung': 'Bereich der Klinik für Untersuchungen wie Ultraschall, Herzecho und Endoskopie. Patienten kommen mit Termin von Station oder im Notfall sofort.',
    'Karotisstenose': 'Verengung der Halsschlagader durch Atherosklerose. Von dort können Gerinnsel ins Gehirn gelangen und einen Schlaganfall auslösen.',
    'Rechts-Links-Shunt': 'Verbindung, durch die Blut an der Lunge vorbei in den Körperkreislauf fließt, zum Beispiel ein Loch in der Herzscheidewand. Gasbläschen würden dann nicht in der Lunge abgefangen.',
    'Eileiterschwangerschaft': 'Die befruchtete Eizelle nistet sich im Eileiter statt in der Gebärmutter ein. Wächst sie, kann der Eileiter reißen. Dann droht eine lebensgefährliche Blutung in den Bauch.',
    'eGFR': 'Geschätzte Filterleistung der Niere aus dem Kreatinin. Unter 60 ml/min über drei Monate spricht für eine chronische Nierenkrankheit.',
    'Anaphylaxie': 'Schwere allergische Reaktion mit Atemnot, Hautausschlag und Blutdruckabfall. Sofort Adrenalin 0,5 mg in den Oberschenkelmuskel.',
    'Perikarderguss': 'Flüssigkeit im Herzbeutel zwischen Herz und Hülle. Im Ultraschall ist sie ein schwarzer Saum um das Herz. Gefährlich wird sie, wenn sie das Herz zusammendrückt (Tamponade), weil es sich dann nicht mehr füllen kann.',
    'Artefakte': 'Bildfehler, die nicht zum Körper gehören, sondern durch die Physik des Schalls entstehen. Manche helfen sogar: Der Schatten hinter einem Stein beweist, dass er hart ist.',
    'Aszitespunktion': 'Mit einer Nadel wird Flüssigkeit aus dem Bauchraum entnommen, zur Untersuchung oder zur Entlastung. Der Ultraschall zeigt vorher, wo genug Flüssigkeit und kein Darm liegt.',
    'Notfall-Laparotomie': 'Sofortige Operation mit Bauchschnitt. Sie ist nötig, wenn ein instabiler Verletzter freie Flüssigkeit im Bauch hat, denn das ist bis zum Beweis des Gegenteils Blut.',
    'Aneurysma': 'Krankhafte Aussackung einer Arterie. An der Bauchaorta spricht man ab 3 cm Durchmesser davon. Je größer, desto höher ist die Gefahr, dass sie platzt.',
    'Cholezystolithiasis': 'Steine in der Gallenblase. Im Ultraschall sieht man einen hellen Bogen mit dunklem Schatten dahinter. Ohne Beschwerden muss man meist nicht operieren.'
  },
  flashcards: [
    { q: 'Auf welchem physikalischen Effekt beruht die Schallerzeugung im Ultraschallkopf?', a: 'Piezoelektrischer Effekt.' },
    { q: 'Wie sieht eine einfache Zyste im Ultraschall aus?', a: 'Echofrei, glatt begrenzt, mit dorsaler Schallverstärkung.' },
    { q: 'Welchen Schallkopf nimmt man für die Schilddrüse?', a: 'Linearschallkopf (hohe Frequenz).' },
    { q: 'Welchen Schallkopf nimmt man für die Echokardiographie?', a: 'Sektorschallkopf (Phased Array).' },
    { q: 'Was bedeutet Rot im Farbdoppler?', a: 'Meist Fluss auf den Schallkopf zu – nicht „arteriell“.' },
    { q: 'Welche Regionen untersucht die FAST?', a: 'Morison-Pouch, Koller-Pouch, Douglas/retrovesikal, Perikard (eFAST zusätzlich Pleura beidseits).' },
    { q: 'Welche Ultraschallzeichen sprechen für einen Pneumothorax, und welches beweist ihn?', a: 'Fehlendes Lungengleiten; im M-Mode Strichcode-Zeichen; beweisend: Lungenpunkt.' },
    { q: 'Welches Artefakt erzeugt ein Gallenstein im Ultraschall?', a: 'Dorsalen Schallschatten.' },
    { q: 'Ab welchem Durchmesser spricht man vom Bauchaortenaneurysma?', a: '≥ 3 cm.' },
    { q: 'Welches Ultraschallzeichen zeigt eine Darm-Invagination beim Kind?', a: 'Kokarden- oder Target-Zeichen.' },
    { q: 'Wozu dient die Endosonographie?', a: 'T- und N-Staging von GI- und Pankreastumoren, Feinnadelpunktion, Drainage von Pankreaspseudozysten.' },
    { q: 'Was misst die Elastographie?', a: 'Die Gewebesteifigkeit, v. a. zur nicht-invasiven Einschätzung einer Leberfibrose.' },
    { q: 'Wann braucht man ein Schluckecho (TEE) statt der Echokardiographie von außen (TTE)?', a: 'Endokarditis, Vorhofohrthrombus vor Kardioversion, Vorhofseptumdefekt, Aortendissektion.' },
    { q: "Warum braucht man beim Ultraschall Gel?", a: "Es verdrängt die Luft zwischen Schallkopf und Haut. Luft würde fast den ganzen Schall zurückwerfen." },
    { q: "Wie unterscheiden Sie Gallenstein und Polyp?", a: "Der Stein rollt beim Umlagern und wirft einen Schallschatten, der Polyp bleibt an der Wand und wirft meist keinen." },
    { q: "Warum soll der Patient vor dem Bauchultraschall nüchtern sein?", a: "Nach dem Essen zieht sich die Gallenblase zusammen, ihre Wand wirkt dick, und Darmluft verdeckt die Organe." },
    { q: "Wie unterscheiden Sie eine Zyste von einem Gefäß?", a: "Mit dem Farbdoppler: Nur im Gefäß sieht man Fluss." },
    { q: "Warum punktiert man die Pleura am Oberrand der Rippe?", a: "Am Unterrand jeder Rippe laufen Nerv, Arterie und Vene." },
    { q: "Warum schließt eine unauffällige FAST eine Organverletzung nicht aus?", a: "Sie sucht freie Flüssigkeit. Ein Riss ohne Blut in der Bauchhöhle, etwa ein Bluterguss unter der Kapsel, bleibt unsichtbar." },
    { q: "Schwangerschaftstest positiv, Gebärmutter im Ultraschall leer, freie Flüssigkeit im Bauch. Woran denken Sie?", a: "Eileiterschwangerschaft, bei Schock mit Ruptur. Sofort Gynäkologie rufen." }
  ],
  pruefung: [
    { q: 'Erklären Sie das Prinzip der Sonographie.', a: 'Der Schallkopf enthält piezoelektrische Kristalle, die durch Wechselspannung Ultraschallwellen aussenden und reflektierte Echos wieder in Spannung umwandeln. Echos entstehen an Grenzflächen mit unterschiedlicher akustischer Impedanz; aus Laufzeit und Stärke der Echos errechnet das Gerät das Bild. Flüssigkeit reflektiert kaum und erscheint schwarz, Steine und Knochen reflektieren stark und werfen einen Schallschatten. Hohe Frequenzen geben eine gute Auflösung bei geringer Tiefe, niedrige Frequenzen reichen tiefer. Die Methode ist strahlenfrei, schnell und bettseitig verfügbar, aber untersucherabhängig und durch Luft begrenzt.' },
    { q: 'Ein Polytrauma-Patient kommt in den Schockraum. Wozu und wie machen Sie eine FAST?', a: 'Die FAST ist Teil des Primary Survey nach ABCDE und dient der schnellen Suche nach freier Flüssigkeit, also meist Blut. Ich schalle in Rückenlage die tiefsten Punkte: den Morison-Pouch zwischen Leber und rechter Niere, den Koller-Pouch zwischen Milz und linker Niere, den Douglas-Raum bzw. retrovesikal und subxiphoidal das Perikard. In der erweiterten eFAST untersuche ich zusätzlich beide Pleuraräume auf Pneumothorax und Hämatothorax. Bei instabilem Patienten mit freier Flüssigkeit folgt die sofortige operative Blutstillung, bei stabilen Patienten das Ganzkörper-CT. Eine negative FAST schließt eine Organverletzung nicht aus.' },
    { q: 'Wie sieht eine akute Cholezystitis im Ultraschall aus?', a: 'Typisch ist eine verdickte, oft dreigeschichtete Gallenblasenwand über 3 mm, meist mit Steinen, die als echoreiche, lageabhängige Reflexe mit dorsalem Schallschatten erscheinen. Häufig sieht man Flüssigkeit um die Gallenblase und eine vergrößerte, pralle Gallenblase. Das sonographische Murphy-Zeichen ist positiv, wenn der Druck mit dem Schallkopf über der Gallenblase den Schmerz auslöst. Zusätzlich messe ich den DHC, um eine Choledocholithiasis oder einen Aufstau zu erkennen.' },
    { q: "Führen Sie an mir einen Ultraschall des Bauches vor. Wie gehen Sie vor?", a: "Ich stelle mich vor, erkläre die Untersuchung und frage nach Schmerzen, letzter Mahlzeit und Operationen. Der Patient liegt auf dem Rücken, die Arme hinter dem Kopf. Ich wähle den Konvexschallkopf, trage Gel auf und stelle Tiefe, Helligkeit und Fokus ein. Dann gehe ich immer in derselben Reihenfolge vor: Aorta und Hohlvene, Pankreas, Leber, Gallenblase und Gang, Nieren, Milz, Blase und kleines Becken. Jedes Organ sehe ich in zwei Ebenen und bitte dabei, tief einzuatmen und die Luft anzuhalten. Auffälliges messe und speichere ich und schreibe auch auf, was ich nicht sehen konnte." },
    { q: "Eine 29-Jährige mit positivem Schwangerschaftstest hat Unterbauchschmerzen und ist kreislaufinstabil. Welche Rolle spielt der Ultraschall?", a: "Ich denke zuerst an eine geplatzte Eileiterschwangerschaft. Während das Team Zugänge legt, Blut abnimmt und kreuzt, suche ich am Bett freie Flüssigkeit im Becken und im Morison-Pouch. Ist die Gebärmutter leer und freie Flüssigkeit da, rufe ich sofort Gynäkologie, Anästhesie und meinen Oberarzt. Die Patientin geht ohne CT in den Operationssaal. Ein unklarer Ultraschall darf die Operation bei Schock nicht verzögern." }
  ],
  mcqs: [
    { q: 'Welche Aussage zur farbkodierten Duplexsonographie ist richtig?', options: ['Rot bedeutet immer arterielles Blut', 'Sie kombiniert B-Bild und Doppler', 'Turbulenzen sind im Farbbild nicht erkennbar', 'Sie arbeitet mit Röntgenstrahlung', 'Gel ist überflüssig'], answer: 1, explain: 'A falsch: Rot zeigt nur die Flussrichtung zum Schallkopf. B richtig: Duplex = B-Bild + Doppler, farbkodiert. C falsch: Turbulenzen erscheinen als buntes Mosaik (z. B. hinter Stenosen). D falsch: Ultraschall ist strahlenfrei. E falsch: ohne Gel reflektiert die Luft den Schall an der Haut.' },
    { q: 'Welche Aussage zur Sonographie ist richtig?', options: ['Höhere Frequenz bedeutet größere Eindringtiefe', 'Flüssigkeit erscheint echoreich', 'Hinter Zysten entsteht eine dorsale Schallverstärkung', 'Der Konvexschallkopf ist erste Wahl für die Schilddrüse'], answer: 2, explain: 'A falsch: höhere Frequenz = bessere Auflösung, geringere Tiefe. B falsch: Flüssigkeit ist echofrei. C richtig. D falsch: Schilddrüse mit hochfrequentem Linearschallkopf.' },
    { q: "Ein 24-Jähriger hat nach einem Unfall Blutdruck 76/40 mmHg trotz Blutprodukten. Die eFAST zeigt viel freie Flüssigkeit im Bauch. Was ist der nächste Schritt?", options: ["Ganzkörper-CT", "Notfall-Laparotomie", "Ultraschall in 30 Minuten wiederholen", "Diagnostische Punktion und Labor abwarten", "MRT des Bauches"], answer: 1, explain: "B richtig: Er ist wegen einer Blutung im Bauch nicht zu stabilisieren, also muss die Blutung sofort gestillt werden. A falsch: Das CT ist für stabile oder stabilisierbare Patienten; er könnte dort verbluten. C falsch: Wiederholen hilft bei unklarem Befund und stabilem Kreislauf. D falsch: Nach einem Unfall gilt freie Flüssigkeit als Blut. E falsch: MRT dauert viel zu lang. Merkhilfe: Instabil und Flüssigkeit = OP, stabil = CT." },
    { q: "Eine Frau hat Oberbauchschmerz. Der Ultraschall zeigt einen hellen Fleck in der Gallenblase ohne Schatten, der beim Umlagern an der Wand bleibt. Was ist wahrscheinlich?", options: ["Gallenstein", "Gallenblasenpolyp", "Akute Cholezystitis", "Luft im Gallengang", "Aortenaneurysma"], answer: 1, explain: "B richtig: Ein Polyp ist an der Wand festgewachsen und wirft meist keinen Schatten. A falsch: Ein Stein rollt und wirft einen Schatten. C falsch: Dafür bräuchte es eine dicke Wand, Flüssigkeit und Druckschmerz. D falsch: Luft läge im Gang, nicht an der Blasenwand. E falsch: Die Aorta liegt vor der Wirbelsäule. Merkhilfe: Stein rollt, Polyp klebt." },
    { q: "Ein beatmeter Patient hat plötzlich eine schlechte Sättigung. Links fehlt das Lungengleiten, es gibt aber deutliche B-Linien. Was stimmt?", options: ["Ein Pneumothorax ist bewiesen", "An dieser Stelle liegt kein Pneumothorax vor, Tubuslage prüfen", "Ultraschall ist bei Beatmung wertlos", "Sofort Thoraxdrainage links legen"], answer: 1, explain: "B richtig: B-Linien entstehen am Lungenfell, also liegt die Lunge dort an. Liegt der Tubus zu tief im rechten Hauptbronchus, wird links nicht belüftet und nichts gleitet. A falsch: Fehlendes Gleiten allein beweist nichts, dafür braucht es den Lungenpunkt. C falsch: Er ist am Bett sehr hilfreich. D falsch: Eine Drainage könnte die Lunge verletzen. Merkhilfe: B-Linie da, Lunge da." },
    { q: "Welcher Patient darf kein Ultraschall-Kontrastmittel in die Vene bekommen?", options: ["Patient mit eGFR 20 ml/min", "Patientin mit Hyperthyreose", "Patient mit bekanntem Rechts-Links-Shunt", "Patientin mit Metformin", "Patient mit Leberzirrhose"], answer: 2, explain: "C richtig: Die Fachinformation schließt ihn aus, weil Bläschen an der Lunge vorbei in den großen Kreislauf gelangen. A falsch: Das Gas wird ausgeatmet, die Niere ist nicht belastet. B falsch: Es enthält kein Jod. D falsch: Eine Pause ist nur bei jodhaltigem Kontrastmittel ein Thema. E falsch: Gerade Leberherde sind der wichtigste Einsatz. Merkhilfe: Bläschen meiden Shunts, Jod meidet Niere und Schilddrüse." }
  ],
  fall: {
    titel: "Bauchschmerz und Schwindel – das Bild, das alles entscheidet",
    grund: "Frau K., 29 Jahre, kommt um 21 Uhr in die Notaufnahme, weil sie seit dem Nachmittag Schmerzen im rechten Unterbauch hat und ihr beim Aufstehen schwarz wird.",
    anamnese: "„Wann hat es angefangen?“ – vor fünf Stunden, plötzlich rechts unten. „Tut es noch woanders weh?“ – ja, seit einer Stunde in der rechten Schulter. „Wann war Ihre letzte normale Regel?“ – vor sieben Wochen, seit gestern leichte Schmierblutung. „Könnten Sie schwanger sein?“ – „Eigentlich nicht.“ „Hatten Sie schon einmal eine Entzündung oder Operation im Unterbauch?“ – vor vier Jahren eine Eileiterentzündung. „Fieber, Durchfall, Brennen beim Wasserlassen?“ – nein. „Nehmen Sie Medikamente, haben Sie Allergien?“ – nein. Letzte Mahlzeit mittags.",
    befunde: "Blutdruck 98/60 mmHg, Puls 118/min, Atemfrequenz 20/min, SpO₂ 98 %, Temperatur 36,9 °C. Blass, wach. Unterbauch druckschmerzhaft, rechts mehr als links, leichte Abwehrspannung. Nierenlager frei.",
    diagnostik: "Schwangerschaftstest im Urin positiv, β-hCG im Blut 4.800 IU/l. Hb 10,9 g/dl, Laktat 2,8 mmol/l, CRP 4 mg/l, Kreatinin und Gerinnung normal, Blutgruppe A Rhesus negativ. Ultraschall durch den Bauch: freie Flüssigkeit im Douglas-Raum und schmaler Saum im Morison-Pouch, in der Gebärmutter keine Fruchthöhle. Transvaginaler Ultraschall durch die Gynäkologie: 3 cm große Raumforderung neben dem rechten Eierstock, Flüssigkeit mit feinen Echos.",
    loesung: {
      vorstellung: "Ich möchte Ihnen Frau K., 29 Jahre, vorstellen, die sich mit seit fünf Stunden bestehenden rechtsseitigen Unterbauchschmerzen und Schwindel vorgestellt hat. Die letzte Regel war vor sieben Wochen, vor vier Jahren hatte sie eine Eileiterentzündung. Sie ist tachykard bei niedrigem Blutdruck, der Schmerz strahlt in die rechte Schulter aus. Der Schwangerschaftstest ist positiv. Im Ultraschall sieht man freie Flüssigkeit bis unter die Leber und keine Fruchthöhle in der Gebärmutter. Ich gehe von einer geplatzten Eileiterschwangerschaft mit Blutung aus. Gynäkologie und Anästhesie sind informiert, ich schlage die sofortige Operation vor.",
      diagnose: "Rupturierte Eileiterschwangerschaft rechts mit Blutung in die Bauchhöhle und beginnendem hämorrhagischem Schock.",
      ddx: "Appendizitis (kein Fieber, CRP normal, erklärt den positiven Test und die Blutung nicht); Fehlgeburt (Blutung aus der Scheide, aber kein Blut im Bauch); geplatzte Eierstockzyste (kann gleich aussehen, der positive Test macht die Eileiterschwangerschaft wahrscheinlicher); Drehung des Eierstocks (stärkster Schmerz, kaum freie Flüssigkeit); Harnleiterstein (kein Harnstau, keine freie Flüssigkeit).",
      vorgehen: "Schritt 1: Triage dringend, Monitorplatz, Oberarzt anrufen. Der Schockindex (Puls durch systolischen Druck) liegt bei 1,2. Schritt 2: Zwei große Zugänge, Labor, Blutgruppe und Kreuzprobe, Schwangerschaftstest. Jede Frau im gebärfähigen Alter mit Bauchschmerz bekommt ihn. Schritt 3: Ultraschall am Bett innerhalb weniger Minuten, weil Blut im Bauch die Dringlichkeit bestimmt. Der Schulterschmerz passt dazu: Blut reizt das Zwerchfell. Schritt 4: Kein CT. Es kostet Zeit und ändert nichts. Schritt 5: Gynäkologie kommt sofort in die Notaufnahme, die Anästhesie wird informiert. Schritt 6: Der Hb ist fast normal, weil er bei akuter Blutung verzögert fällt. Er beruhigt also nicht. Schritt 7: Die Gynäkologin klärt über Operation, Verlust des Eileiters und Bluttransfusion auf; Uhrzeit, Befund und Bilder werden dokumentiert.",
      therapie: "Volumen in kleinen Mengen, Erythrozytenkonzentrate bereitstellen, nüchtern lassen, Schmerzmittel in die Vene. Laparoskopie: 900 ml Blut, der gerissene rechte Eileiter wird entfernt, der linke ist gesund. Methotrexat wäre nur bei stabiler Patientin ohne Ruptur eine Option. Weil sie Rhesus-negativ ist, erhält sie nach der Operation Anti-D-Immunglobulin (üblich 300 µg innerhalb von 72 Stunden), damit sie keine Antikörper gegen das Blut eines späteren Kindes bildet. Danach Überwachung von Puls, Blutdruck und Hb; das β-hCG wird kontrolliert, bis es negativ ist. Vor der Entlassung ein ruhiges Gespräch: Sie hat ein Kind verloren und braucht Zeit und Hilfe. Im Arztbrief: Operation, Blutgruppe, Anti-D-Gabe, β-hCG-Kontrollen und früher Ultraschall in der nächsten Schwangerschaft."
    }
  }
});
