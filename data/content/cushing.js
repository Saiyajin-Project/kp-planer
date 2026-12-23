STUDY_CONTENT.add({
  units: ['cushing'],
  title: 'Cushing-Syndrom',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'Consensus on Diagnosis and Management of Cushing’s Disease – Guideline Update (Pituitary Society, internationaler Konsens 2021)',
    'ESE/ENSAT-Leitlinie Management von Nebenniereninzidentalomen (European Society of Endocrinology 2023)',
    'Konsens Biomarker beim ACTH-abhängigen Cushing-Syndrom (Pituitary Society, internationaler Konsens 2026)',
    'Positionspapier Thromboseprophylaxe beim endogenen Cushing-Syndrom (European Journal of Endocrinology 2025)',
    'Leitlinie Glucocorticoid-induzierte Nebenniereninsuffizienz (ESE/Endocrine Society 2024)'
  ],
  sources: ['Amboss-Zusammenfassung S. 174', 'Lernkarten S. 81–84', '444 S. 447–449', 'Innere Medizin in Frage und Antwort S. 94', 'Lehrbuch KP Medizin S. 50, 211–212'],

  lecture: [
    { h: '1. Einführung', html: `<p>Frau B., 44, hat in einem Jahr 11 kg zugenommen, aber dünne Arme und Beine. Beim Heben einer Einkaufstasche bricht ein Wirbel. Was verbindet das?</p>
<ul><li><b>Cushing-Syndrom</b> heißt: Der Körper steht dauerhaft unter zu viel Cortisol, egal woher es kommt.</li><li>Fast immer stammt es aus Cortisontabletten. Ein hormonbildender Tumor ist selten, wird aber oft erst nach Jahren erkannt.</li><li>Unbehandelt drohen Thrombose, Infektion, Herzinfarkt und Knochenbrüche.</li></ul>
<p class="kt"><b>Merke:</b> Cushing-<b>Syndrom</b> = jedes Zuviel an Cortisol. <b>Morbus</b> Cushing = nur die Form durch ein ACTH-bildendes Hypophysenadenom.</p>` },
    { h: '2. Grundlagen', html: `<p>Die Befehlskette: Hypothalamus (<b>CRH</b>) → Hypophyse (<b>ACTH</b>) → Nebennierenrinde (<b>Cortisol</b>). Genug Cortisol bremst die beiden oberen Stufen.</p>
<ul><li><b>Tagesrhythmus:</b> morgens hoch, um Mitternacht fast null. Ein Einzelwert am Tag sagt deshalb wenig.</li><li><b>Cortisol macht Energie frei:</b> Es baut Eiweiß in Muskel, Haut und Knochen ab und hebt den Blutzucker.</li><li><b>In hoher Menge wirkt es wie Aldosteron:</b> Natrium und Wasser bleiben, Kalium geht verloren.</li><li><b>Dexamethason</b> ist künstliches Cortison. Es bremst die Hypophyse, stört aber die Cortisolmessung nicht. Darauf beruht der Hemmtest.</li></ul>
<p class="kt"><b>Merke:</b> Drei Dinge gehen beim Cushing-Syndrom verloren: der nächtliche Abfall, die Bremsbarkeit durch Dexamethason und die normale Tagesmenge. Genau diese drei testet man.</p>` },
    { h: '3. Krankheitsverständnis', html: `<table><tr><th>Form</th><th>Woher kommt das Cortisol?</th><th>ACTH</th></tr>
<tr><td><b>Exogen</b> (am häufigsten)</td><td>Cortison als Tablette, Spritze, Spray, Salbe</td><td>↓</td></tr>
<tr><td><b>Zentral</b> = Morbus Cushing (häufigste endogene Form)</td><td>Hypophysenadenom, meist kleiner als 1 cm</td><td>normal oder ↑</td></tr>
<tr><td><b>Ektop</b></td><td>ACTH aus einem anderen Tumor: kleinzelliges Bronchialkarzinom, neuroendokriner Tumor</td><td>↑, oft sehr hoch</td></tr>
<tr><td><b>Adrenal</b></td><td>Adenom, Karzinom oder Hyperplasie der Nebenniere</td><td>↓</td></tr></table>
<ul><li><b>Warum ACTH ↓ beim Nebennierentumor?</b> Das viele Cortisol bremst die gesunde Hypophyse.</li><li><b>Warum schrumpft die gesunde Nebenniere?</b> Ihr fehlt ACTH. Nach der Operation bildet sie deshalb zunächst kein Cortisol.</li><li><b>Pseudo-Cushing:</b> Alkohol, Depression oder starkes Übergewicht treiben die Achse etwas an, ohne Tumor.</li></ul>
<p class="kt"><b>Merke:</b> ACTH teilt die endogenen Formen: niedrig = Nebenniere; normal oder hoch = Hypophyse oder ektoper Tumor.</p>
<p class="kt"><b>Merke:</b> Ein „normales“ ACTH ist bei hohem Cortisol nicht normal. Es müsste gebremst sein, also ist die Ursache ACTH-abhängig.</p>` },
    { h: '4. Klinik', html: `<p>Fast alles folgt aus „Abbau, Zucker, Salz“:</p>
<table><tr><th>Bereich</th><th>Zeichen</th><th>Warum</th></tr>
<tr><td>Fett</td><td>Vollmondgesicht, Stiernacken, dicker Rumpf</td><td>Fett wird umverteilt</td></tr>
<tr><td>Muskel</td><td>Schwäche an Oberschenkel und Schulter: Treppe, Aufstehen</td><td>Eiweißabbau, vor allem rumpfnah (proximal)</td></tr>
<tr><td>Haut</td><td>breite rot-violette Striae, blaue Flecken, schlechte Heilung</td><td>Kollagen fehlt, Gefäße scheinen durch</td></tr>
<tr><td>Knochen</td><td>Osteoporose, Wirbelbruch</td><td>weniger Knochenaufbau, weniger Calciumaufnahme</td></tr>
<tr><td>Kreislauf</td><td>Hypertonie, Ödeme, Kalium ↓</td><td>Aldosteronwirkung</td></tr>
<tr><td>Stoffwechsel</td><td>Diabetes, hohe Blutfette</td><td>Leber bildet Glukose, Insulin wirkt schlechter</td></tr>
<tr><td>Abwehr, Blut</td><td>Infekte, Thrombosen</td><td>Lymphozyten ↓, Gerinnungsfaktoren ↑</td></tr>
<tr><td>Psyche</td><td>Depression, Reizbarkeit, Schlafstörung</td><td>Cortisol wirkt im Gehirn</td></tr>
<tr><td>Frauen</td><td>Zyklusstörung, Hirsutismus</td><td>ACTH regt auch Androgene an</td></tr></table>
<p class="kt"><b>Merke:</b> Übergewicht allein ist kein Cushing. Beweisend wirken: breite violette Striae, blaue Flecken ohne Anlass, proximale Muskelschwäche, Knochenbruch in jungen Jahren.</p>
<p class="kt"><b>Merke:</b> Ektopes ACTH sieht anders aus: Verlauf über Wochen, Gewichts<b>verlust</b>, sehr niedriges Kalium, dunkle Haut.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum</th></tr>
<tr><td>„Nehmen Sie Cortison – Tabletten, Spray, Salbe, Spritzen ins Gelenk, Mittel aus dem Internet?“</td><td>häufigste Ursache, zuerst klären</td></tr>
<tr><td>„Haben Sie Fotos von vor zwei bis drei Jahren?“</td><td>Veränderung wird sichtbar</td></tr>
<tr><td>„Kommen Sie aus der Hocke hoch, ohne sich abzustützen?“</td><td>proximale Schwäche</td></tr>
<tr><td>„Bekommen Sie leicht blaue Flecken? Hatten Sie Knochenbrüche?“</td><td>Gewebeabbau</td></tr>
<tr><td>„Haben Sie hohen Blutdruck, Zucker, eine Thrombose?“</td><td>Folgen</td></tr>
<tr><td>„Ist Ihre Regel ausgeblieben? Nehmen Sie die Pille?“</td><td>Androgene; Pille verfälscht den Test</td></tr>
<tr><td>„Wie viel Alkohol trinken Sie? Wie ist Ihre Stimmung? Arbeiten Sie nachts?“</td><td>Pseudo-Cushing, gestörter Tagesrhythmus</td></tr>
<tr><td>„Husten Sie, rauchen Sie, haben Sie abgenommen?“</td><td>Bronchialkarzinom</td></tr></table>
<p class="kt"><b>Merke:</b> Vor jedem Hormontest drei Dinge klären: Cortison in jeder Form, Pille, Alkohol.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Gesamtbild im Stehen:</b> dicker Rumpf bei dünnen Armen und Beinen, rotes rundes Gesicht, Fett im Nacken und über den Schlüsselbeinen.</li><li><b>Blutdruck</b> an beiden Armen, Gewicht, Größe. Größenverlust = Wirbelbruch.</li><li><b>Haut:</b> Striae an Bauch, Achsel, Oberschenkel messen; über 1 cm breit und violett ist typisch. Hautfalte am Handrücken: papierdünn.</li><li><b>Kraft:</b> fünfmal ohne Hilfe der Arme vom Stuhl aufstehen lassen.</li><li><b>Wirbelsäule</b> vorsichtig klopfen: Schmerz = Bruchverdacht.</li><li><b>Beine:</b> einseitige Schwellung = Thrombose?</li><li><b>Gesichtsfeld:</b> Finger von außen heranführen. Ausfall außen beidseits = großer Hypophysentumor.</li></ol>
<p class="kt"><b>Merke:</b> Schmale, blasse Streifen nach Gewichtszunahme sind harmlos. Breite, violette Striae bei dünner Haut sprechen für Cortisolüberschuss.</p>` },
    { h: '7. Diagnostik', html: `<p>Drei Fragen, immer in dieser Reihenfolge.</p>
<p><b>Frage 1: Ist wirklich zu viel Cortisol da?</b> Mindestens zwei verschiedene Tests müssen auffällig sein:</p>
<table><tr><th>Test</th><th>So geht es</th><th>Nicht geeignet bei</th></tr>
<tr><td><b>1-mg-Dexamethason-Hemmtest</b></td><td>1 mg um 23 Uhr, Cortisol um 8 Uhr. Normal: höchstens 1,8 µg/dl (50 nmol/l)</td><td>Pille, Carbamazepin, Phenytoin, Rifampicin</td></tr>
<tr><td><b>Speichelcortisol spät abends</b></td><td>an mindestens 2 Abenden auf Watte kauen, vorher nicht essen, rauchen, Zähne putzen</td><td>Nachtarbeit</td></tr>
<tr><td><b>Freies Cortisol im 24-h-Urin</b></td><td>2–3 Sammlungen; erster Morgenurin wird verworfen</td><td>Niereninsuffizienz, sehr großer Urinmenge</td></tr></table>
<p><b>Frage 2: Hängt es an ACTH?</b> Blut morgens, EDTA, gekühlt.</p>
<ul><li>ACTH ↓ → CT der Nebennieren.</li><li>ACTH normal oder ↑ → MRT der Hypophyse.</li></ul>
<p><b>Frage 3: Hypophyse oder ektoper Tumor?</b></p>
<table><tr><th>MRT der Hypophyse</th><th>Nächster Schritt</th></tr>
<tr><td>Adenom ab 10 mm, Funktionstests passen</td><td>Diagnose steht, Operation planen</td></tr>
<tr><td>unter 6 mm oder nichts sichtbar</td><td><b>Sinus-petrosus-Katheter</b></td></tr>
<tr><td>6–9 mm</td><td>uneinheitlich, meist Katheter</td></tr></table>
<ul><li><b>Katheter:</b> misst ACTH direkt neben der Hypophyse und am Arm. Zentral mindestens 2-fach, nach Stimulation 3-fach höher = Morbus Cushing.</li><li><b>Stimulationstests:</b> CRH oder Desmopressin lässt ACTH beim Adenom steigen, beim ektopen Tumor meist nicht. CRH ist vielerorts nicht lieferbar.</li><li><b>Ektop:</b> CT von Hals bis Becken, dann Somatostatinrezeptor-PET.</li></ul>
<p><b>Warum nicht gleich ein MRT?</b> Kleine zufällige Adenome sind häufig, und etwa jedes dritte echte Adenom bleibt unsichtbar. Das Bild allein führt in beide Richtungen irre.</p>
<p class="kt"><b>Merke:</b> Erst Cortison ausschließen, dann Cortisol beweisen (2 Tests), dann ACTH, erst dann Bildgebung.</p>
<p class="kt"><b>Merke:</b> 1 mg Dexamethason um 23 Uhr: Cortisol um 8 Uhr über 1,8 µg/dl (50 nmol/l) = auffällig. Bei Pille falsch positiv.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td>Exogenes Cushing-Syndrom</td><td>Cortison in der Anamnese, ACTH und eigenes Cortisol ↓</td></tr>
<tr><td>Morbus Cushing</td><td>langsam über Jahre, meist Frauen, ACTH normal oder leicht ↑, Stimulation positiv</td></tr>
<tr><td>Ektopes ACTH</td><td>schnell, Kalium stark ↓, dunkle Haut, Gewichtsverlust, Stimulation meist negativ</td></tr>
<tr><td>Nebennierentumor</td><td>ACTH ↓, Raumforderung im CT; rasche Vermännlichung = Karzinomverdacht</td></tr>
<tr><td>Metabolisches Syndrom</td><td>kräftige Muskeln, normale Haut, Dexamethason bremst</td></tr>
<tr><td>Pseudo-Cushing</td><td>Alkohol oder Depression, keine Muskelschwäche, Mitternachtswert niedrig, Besserung nach Behandlung</td></tr>
<tr><td>PCO-Syndrom</td><td>Zyklusstörung und Hirsutismus seit der Jugend, keine dünne Haut</td></tr>
<tr><td>Conn-Syndrom</td><td>Hypertonie und Kalium ↓ ohne Cushing-Aussehen, Aldosteron ↑</td></tr></table>
<p class="kt"><b>Merke:</b> Übergewicht macht kräftige Beine und normale Haut, Cushing macht dünne Beine und dünne Haut.</p>` },
    { h: '9. Therapie', html: `<p>Ziel ist, die Quelle zu entfernen. Medikamente überbrücken oder ersetzen das nur.</p>
<table><tr><th>Ursache</th><th>1. Wahl</th><th>Wenn das nicht reicht</th></tr>
<tr><td>Exogen</td><td>Cortison langsam ausschleichen, wenn die Grundkrankheit es erlaubt</td><td>steroidsparendes Medikament</td></tr>
<tr><td>Morbus Cushing</td><td>Adenom durch die Nase entfernen (transsphenoidal)</td><td>zweite Operation, Medikamente, Bestrahlung, beide Nebennieren entfernen</td></tr>
<tr><td>Nebennierenadenom</td><td>minimalinvasive Adrenalektomie</td><td>Synthesehemmer</td></tr>
<tr><td>Nebennierenkarzinom</td><td>offene Operation im Zentrum</td><td>Mitotan, Chemotherapie</td></tr>
<tr><td>Ektoper Tumor</td><td>Tumor entfernen</td><td>Synthesehemmer, beide Nebennieren entfernen</td></tr></table>
<p><b>Medikamente</b> gibt die Endokrinologie, wenn eine Operation nicht möglich ist, nicht genügt oder warten muss:</p>
<table><tr><th>Mittel</th><th>Dosis pro Tag</th><th>Darauf achten</th></tr>
<tr><td>Metyrapon</td><td>0,5–6 g, alle 6–8 h</td><td>Hypertonie, Kalium ↓, Behaarung</td></tr>
<tr><td>Osilodrostat</td><td>2 × 2–7 mg</td><td>QT-Zeit, Kalium ↓</td></tr>
<tr><td>Ketoconazol</td><td>400–1200 mg in 2 Dosen</td><td>Leberwerte, QT-Zeit, viele Wechselwirkungen; nicht mit PPI, nicht bei Leberkrankheit oder Schwangerschaft</td></tr>
<tr><td>Pasireotid (nur Hypophyse)</td><td>2 × 0,3–0,9 mg s. c.</td><td>Blutzucker steigt stark</td></tr></table>
<ul><li><b>Gemeinsame Gefahr:</b> Zu starke Hemmung führt zum Cortisolmangel. Übelkeit, Schwäche oder niedriger Blutdruck: Mittel pausieren, Cortisol messen, Hydrocortison geben.</li><li><b>Folgen mitbehandeln:</b> Blutdruck, Kalium, Blutzucker, Knochen (Vitamin D, gegebenenfalls Bisphosphonat).</li><li><b>Thromboseprophylaxe</b> mit niedermolekularem Heparin ab Diagnose erwägen, bis etwa 3 Monate nach Heilung (Konsens 2025).</li></ul>
<p><b>Ausschleichen von Prednisolon</b> (ESE 2024): über 20 mg wöchentlich um 5 mg, bei 10–20 mg um 2,5 mg alle 1–4 Wochen, bei 5–10 mg um 1 mg alle 1–4 Wochen.</p>
<p class="kt"><b>Merke:</b> Morbus Cushing: transsphenoidale Operation. Nebennierenadenom: minimalinvasive Adrenalektomie. Exogen: ausschleichen, nie plötzlich absetzen.</p>
<p class="kt"><b>Merke:</b> Nach erfolgreicher Operation fehlt Cortisol: Hydrocortison geben, bis die eigene Achse nach Monaten wieder arbeitet.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Der Verdacht entsteht oft auf einer anderen Station: Unfallchirurgie (Wirbelbruch), Kardiologie (schwere Hypertonie), Psychiatrie.</p>
<ol><li><b>Medikamentenplan prüfen</b> und beim Hausarzt nachfragen, auch nach Spritzen und Salben.</li><li><b>Test anordnen:</b> „Dexamethason 1 mg um 23 Uhr, Cortisol um 8 Uhr nüchtern.“ Die Pflege dokumentiert die Uhrzeit. Vergessene Tablette = falsch positiver Test.</li><li><b>Zeitpunkt:</b> nicht mitten in akuter Krankheit testen, weil Stress Cortisol erhöht.</li><li><b>Konsil Endokrinologie</b>, sobald ein Test auffällig ist. Katheter und Operation gehören ins Zentrum.</li><li><b>Oberarzt sofort:</b> Kalium unter 3,0 mmol/l, Fieber, Luftnot, einseitig dickes Bein, Psychose.</li><li><b>Vor der Operation:</b> Blutdruck, Kalium und Blutzucker einstellen, Hydrocortison mit der Anästhesie absprechen.</li><li><b>Danach:</b> Cortisol morgens messen. Unter 2 µg/dl (55 nmol/l) spricht für Heilung und verlangt Hydrocortison.</li><li><b>Entlassung:</b> Notfallausweis, Schulung, Termin; im Arztbrief Dosis und „nicht absetzen“.</li></ol>
<p>So erklären Sie es: „Ihr Körper bildet zu viel von einem Stresshormon. Das erklärt Gewicht, Blutdruck und den Knochenbruch. Wir suchen jetzt Schritt für Schritt, woher es kommt.“</p>
<p class="kt"><b>Merke:</b> Ein sehr niedriges Cortisol nach der Operation ist ein gutes Zeichen – und zugleich lebensgefährlich ohne Hydrocortison.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Lungenembolie, Thrombose:</b> Risiko stark erhöht, auch noch Monate nach der Operation. Luftnot immer abklären.</li><li><b>Infektion:</b> Cortisol versteckt Fieber und Bauchabwehr. Schon bei geringen Zeichen Blutkulturen und Bildgebung.</li><li><b>Schwere Hypokaliämie</b>, vor allem bei ektopem ACTH: Monitor, Kalium ersetzen, Spironolacton.</li><li><b>Addison-Krise</b> nach Operation, unter Synthesehemmern oder nach plötzlichem Cortisonstopp: sofort Hydrocortison 100 mg i. v. und NaCl 0,9 %.</li><li><b>Nelson-Syndrom:</b> Nach Entfernung beider Nebennieren fehlt die Bremse, das Hypophysenadenom wächst. Zeichen: dunkle Haut, Kopfschmerz, Gesichtsfeldausfall.</li></ul>
<p>Zweiter Tag nach der Operation, die Patientin ist schwach, RR 80/50. Was zuerst? Hydrocortison – und parallel nach Blutung und Embolie suchen.</p>
<p class="kt"><b>Merke:</b> Cushing-Patienten sterben an Embolie, Infektion und Herz-Kreislauf-Krankheiten. Daran bei jeder Verschlechterung denken.</p>
<p class="kt"><b>Merke:</b> Wenig Fieber und weicher Bauch schließen unter viel Cortisol weder Sepsis noch Perforation aus.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Definition → exogen zuerst → Klinik → 2 Tests → ACTH → Bildgebung → Operation → Hydrocortison danach.</p>
<ul><li>„Syndrom oder Morbus?“ – Der Morbus ist nur die Form aus der Hypophyse.</li><li>„Warum Dexamethason und nicht Hydrocortison?“ – Hydrocortison würde als Cortisol mitgemessen.</li><li>„Zufällig entdeckter Nebennierentumor?“ – 1-mg-Dexamethason-Test bei jedem; Metanephrine, wenn das CT kein typisches Adenom zeigt.</li></ul>
<p>Beliebte Falle: Das MRT zeigt 4 mm Adenom. „Also Operation?“ Nein. Erst Cortisol und ACTH beweisen, dann den Katheter.</p>
<p class="kt"><b>Merke:</b> Beginnen Sie jede Antwort mit: „Zuerst schließe ich eine Cortisoneinnahme aus.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACTH</dt><dd>Adrenocorticotropes Hormon</dd><dt>CBG</dt><dd>Cortisol-bindendes Globulin</dd><dt>CRH</dt><dd>Corticotropin-Releasing-Hormon</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EDTA</dt><dd>Gerinnungshemmer im Blutröhrchen</dd><dt>ESE</dt><dd>European Society of Endocrinology</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>NaCl</dt><dd>Natriumchlorid (Kochsalz)</dd><dt>NNR</dt><dd>Nebennierenrinde</dd><dt>PCO</dt><dd>Polyzystische Ovarien</dd><dt>PET</dt><dd>Positronen-Emissions-Tomographie</dd><dt>PPI</dt><dd>Protonenpumpenhemmer</dd><dt>QT-Zeit</dt><dd>EKG-Abschnitt für Erregung und Rückbildung der Kammern</dd><dt>RR</dt><dd>Blutdruck nach Riva-Rocci</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Cushing-Syndrom = klinisches Bild eines Hypercortisolismus; Morbus Cushing = zentrale Form durch ACTH-produzierendes Hypophysenadenom (meist Mikroadenom)',
      'Am häufigsten exogen/iatrogen: Langzeit-Glucocorticoide oberhalb der „Cushing-Schwelle“ (ca. 7,5 mg Prednisolon-Äquivalent/d; Äquivalenzdosen → Paket Glucocorticoide)',
      'Endogen ACTH-abhängig (ca. 80 %): Morbus Cushing (häufigste endogene Ursache), ektopes ACTH (kleinzelliges Bronchialkarzinom, neuroendokrine Tumoren/Karzinoide)',
      'Endogen ACTH-unabhängig (ca. 20 %): NNR-Adenom, NNR-Karzinom, bilaterale Hyperplasie',
      'Pseudo-Cushing (funktioneller Hypercortisolismus): Alkoholismus, Depression, Angststörung, schwere Adipositas, schlecht eingestellter Diabetes – meist ohne proximale Muskelschwäche, Mitternachts-Cortisol niedrig (Tagesrhythmus erhalten); wichtigste klinische Differenzialdiagnose ist die Adipositas mit Diabetes und Hypertonie'
    ] },
    { h: 'Klinik', points: [
      'Stammfettsucht, Vollmondgesicht, Stiernacken; proximale Muskelatrophie und -schwäche (Aufstehen aus der Hocke)',
      'Haut: Striae rubrae (breit, livide), dünne Haut, Hämatome, Wundheilungsstörung, Akne',
      'Hypertonie, diabetische Stoffwechsellage, Osteoporose (Frakturen), Thromboseneigung, Infektanfälligkeit',
      'Psyche: Depression, Euphorie, Schlafstörung; Frauen: Hirsutismus, Zyklusstörungen (bei ACTH-abhängigen Formen und Karzinom durch Androgene)',
      'Ektopes ACTH: oft rascher Verlauf mit Hypokaliämie, Hyperpigmentierung, Gewichtsverlust statt Adipositas'
    ] },
    { h: 'Diagnostik Schritt 1: Hypercortisolismus?', points: [
      'Zuerst exogene Glucocorticoide ausschließen (auch Inhalativa, Salben, Injektionen)',
      'Screening (mind. 2 Tests): 1-mg-Dexamethason-Hemmtest (1 mg um 23 Uhr, Cortisol um 8 Uhr; > 1,8 µg/dl = 50 nmol/l nicht supprimiert), Mitternachts-Speichelcortisol (aufgehobener Tagesrhythmus), freies Cortisol im 24-h-Urin',
      'Falsch positiv: Östrogene/Pille (CBG ↑), Enzyminduktoren (Carbamazepin, Phenytoin, Rifampicin), Depression, Alkohol',
      'Labor: Hypokaliämie, Hyperglykämie, Hyperlipidämie, Leukozytose mit Lymphopenie und Eosinopenie'
    ] },
    { h: 'Diagnostik Schritt 2–3: Ursache', points: [
      'Plasma-ACTH: niedrig → adrenal (CT/MRT Nebennieren); normal/hoch → ACTH-abhängig',
      'ACTH-abhängig: MRT Hypophyse; CRH- oder Desmopressin-Test (zentral: ACTH- und Cortisolanstieg, ektop: meist kein Anstieg); hochdosierter Dexamethason-Test (8 mg) allein zu ungenau, nur noch ergänzend',
      'Goldstandard bei unklarem Befund: Sinus-petrosus-inferior-Katheter mit CRH- oder Desmopressin-Stimulation (zentraler/peripherer ACTH-Gradient); nötig bei Adenom unter 6 mm oder unauffälligem MRT, nicht ab 10 mm',
      'Ektope Quelle suchen: CT Thorax/Abdomen, Somatostatinrezeptor-PET'
    ] },
    { h: 'Therapie', points: [
      'Exogen: Glucocorticoid so weit wie möglich reduzieren, immer ausschleichen (Gefahr der Addison-Krise)',
      'Morbus Cushing: transsphenoidale Adenomentfernung (1. Wahl); bei Persistenz Re-OP, Bestrahlung, Medikamente oder bilaterale Adrenalektomie (Risiko Nelson-Syndrom)',
      'Adrenal: laparoskopische Adrenalektomie; NNR-Karzinom: offene Resektion + Mitotan',
      'Ektop: Tumorresektion; sonst Steroidsynthesehemmer',
      'Medikamentös (präoperativ, inoperabel, bis zur Strahlenwirkung): Metyrapon, Osilodrostat, Ketoconazol; hypophysär zusätzlich Pasireotid, Cabergolin',
      'Postoperativ: Hydrocortison-Substitution, bis sich die supprimierte Achse erholt hat (oft Monate)'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Unbehandelt erhöhte Mortalität (kardiovaskulär, Thromboembolien, Infektionen) → Thromboseprophylaxe mit niedermolekularem Heparin ab Diagnose erwägen, perioperativ und bis etwa 3 Monate nach Heilung',
      'Nelson-Syndrom: nach bilateraler Adrenalektomie wachsendes Hypophysenadenom mit ACTH ↑ und Hyperpigmentierung',
      'Inzidentalom der Nebenniere: immer 1-mg-Dexamethason-Test (milde autonome Cortisolsekretion)',
      'Bildgebung erst nach biochemischer Sicherung – Hypophysen-Inzidentalome sind häufig'
    ] }
  ],

  updates: [
    { text: 'Screening mit 1 mg Dexamethason (nicht 2 mg wie in den Lernkarten); Grenzwert Cortisol 1,8 µg/dl (50 nmol/l).', ref: 'Pituitary Society 2021; ESE 2023' },
    { text: 'Hochdosierter Dexamethason-Langtest: allein zu ungenau, wird aber in manchen Zentren noch ergänzend genutzt; zur Unterscheidung zentral vs. ektop dienen vor allem MRT, Stimulationstest und Sinus-petrosus-Katheter.', ref: 'Pituitary Society 2021 und 2026' },
    { text: 'CRH ist in den meisten Ländern kaum noch verfügbar; statt des CRH-Tests aus den Quellen nutzt man oft Desmopressin.', ref: 'Pituitary Society 2026' },
    { text: 'Quellen (Amboss, 444, Lernkarten): „peripher betonte Muskelatrophie“ – typisch ist die Schwäche der rumpfnahen (proximalen) Muskeln an Hüfte und Schulter.', ref: 'Lehrbuchwissen' },
    { text: 'Thromboseprophylaxe nicht nur um die Operation: ab Diagnose erwägen und etwa 3 Monate nach Normalisierung des Cortisols fortsetzen.', ref: 'Positionspapier European Journal of Endocrinology 2025' },
    { text: 'Medikamentös neben Ketoconazol und Metyrapon heute auch Osilodrostat und Pasireotid; Ketoconazol nicht „mit Zytostatika“, Mitotan ist dem NNR-Karzinom vorbehalten.', ref: 'Pituitary Society 2021' }
  ],

  bilder: [
    {titel: "Cortisol im Tagesverlauf", abschnitt: "2. Grundlagen", text: "Waagerecht steht die Uhrzeit, senkrecht das Cortisol im Blut. Gestrichelt der gesunde Mensch: morgens hoch, um Mitternacht fast null. Durchgezogen das Cushing-Syndrom: Der nächtliche Abfall fehlt. Am Morgen liegen beide Kurven nah beieinander, darum sagt ein einzelner Morgenwert wenig. Spät abends ist der Abstand am größten – deshalb misst man dann das Speichelcortisol. Die Kurven sind schematisch.", svg: "<svg viewBox=\"0 0 480 284\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fp\" x=\"293.3\" y=\"40\" width=\"133.3\" height=\"200\"/><text x=\"360.0\" y=\"55\" text-anchor=\"middle\" class=\"sm tmut\">Nacht</text><path class=\"ln\" d=\"M60 240 L472 240\"/><path class=\"ln\" d=\"M465.9 236.6 L472 240 L465.9 243.4\"/><path class=\"ln\" d=\"M60 240 L60 26\"/><path class=\"ln\" d=\"M56.6 32.1 L60 26 L63.4 32.1\"/><path class=\"ln thin\" d=\"M60.0 240 v5\"/><text x=\"60.0\" y=\"259\" text-anchor=\"middle\" class=\"sm\">8</text><path class=\"ln thin\" d=\"M126.7 240 v5\"/><text x=\"126.7\" y=\"259\" text-anchor=\"middle\" class=\"sm\">12</text><path class=\"ln thin\" d=\"M193.3 240 v5\"/><text x=\"193.3\" y=\"259\" text-anchor=\"middle\" class=\"sm\">16</text><path class=\"ln thin\" d=\"M260.0 240 v5\"/><text x=\"260.0\" y=\"259\" text-anchor=\"middle\" class=\"sm\">20</text><path class=\"ln thin\" d=\"M326.7 240 v5\"/><text x=\"326.7\" y=\"259\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln thin\" d=\"M393.3 240 v5\"/><text x=\"393.3\" y=\"259\" text-anchor=\"middle\" class=\"sm\">4</text><path class=\"ln thin\" d=\"M460.0 240 v5\"/><text x=\"460.0\" y=\"259\" text-anchor=\"middle\" class=\"sm\">8</text><path class=\"ln thin\" d=\"M60 240 h-5\"/><text x=\"50\" y=\"244\" text-anchor=\"end\" class=\"sm\">0</text><path class=\"ln thin\" d=\"M60 200 h-5\"/><text x=\"50\" y=\"204\" text-anchor=\"end\" class=\"sm\">5</text><path class=\"ln thin\" d=\"M60 160 h-5\"/><text x=\"50\" y=\"164\" text-anchor=\"end\" class=\"sm\">10</text><path class=\"ln thin\" d=\"M60 120 h-5\"/><text x=\"50\" y=\"124\" text-anchor=\"end\" class=\"sm\">15</text><path class=\"ln thin\" d=\"M60 80 h-5\"/><text x=\"50\" y=\"84\" text-anchor=\"end\" class=\"sm\">20</text><text x=\"266\" y=\"277\" text-anchor=\"middle\" class=\"sm\">Uhrzeit (Stunden)</text><text x=\"66\" y=\"20\" text-anchor=\"start\" class=\"sm\">Cortisol im Blut (µg/dl)</text><path class=\"ok dash\" d=\"M60.0 120.0 C71.1 126.7 104.4 149.3 126.7 160.0 C148.9 170.7 171.1 176.0 193.3 184.0 C215.6 192.0 237.8 200.3 260.0 208.0 C282.2 215.7 310.0 227.7 326.7 230.4 C343.3 233.1 348.9 230.4 360.0 224.0 C371.1 217.6 382.2 205.3 393.3 192.0 C404.4 178.7 415.6 156.0 426.7 144.0 C437.8 132.0 454.4 124.0 460.0 120.0\"/><path class=\"bad\" d=\"M60.0 80.0 C73.9 82.0 115.6 91.3 143.3 92.0 C171.1 92.7 196.1 83.3 226.7 84.0 C257.2 84.7 298.9 96.0 326.7 96.0 C354.4 96.0 371.1 86.7 393.3 84.0 C415.6 81.3 448.9 80.7 460.0 80.0\"/><text x=\"200\" y=\"75\" text-anchor=\"middle\" class=\"b tbad\">Cushing-Syndrom: bleibt hoch</text><text x=\"156\" y=\"152\" text-anchor=\"start\" class=\"b tok\">gesund</text><path class=\"ln\" d=\"M326.7 198 L326.7 224\"/><path class=\"ln\" d=\"M330.1 217.9 L326.7 224 L323.3 217.9\"/><text x=\"326.7\" y=\"178\" text-anchor=\"middle\" class=\"sm b\">Mitternacht:</text><text x=\"326.7\" y=\"192\" text-anchor=\"middle\" class=\"sm\">gesund fast null</text></svg>"},
    {titel: "Vier Formen, ein Ergebnis: zu viel Cortisol", abschnitt: "3. Krankheitsverständnis", text: "Rot ist jeweils die Quelle. Lesen Sie jede Spalte von oben nach unten und dann die unterste Zeile: Das ACTH verrät, wo die Quelle sitzt. Ist es niedrig, kommt das Cortisol aus Tabletten oder aus der Nebenniere selbst, und die gesunde Hypophyse ist gebremst. Ist es normal oder hoch, treibt ein Tumor die Nebennieren an: in der Hypophyse (zentral) oder an anderer Stelle, etwa in der Lunge (ektop). Beim Nebennierentumor schrumpft die gesunde Gegenseite.", svg: "<svg viewBox=\"0 0 480 312\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"61.5\" y=\"16\" text-anchor=\"middle\" class=\"b\">Exogen</text><text x=\"61.5\" y=\"31\" text-anchor=\"middle\" class=\"sm tmut\">Kortisontherapie</text><rect class=\"fp\" x=\"8\" y=\"42\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"61.5\" y=\"59.0\" text-anchor=\"middle\" class=\"b\">Hypophyse</text><text x=\"61.5\" y=\"74.0\" text-anchor=\"middle\" class=\"sm\">gebremst</text><rect class=\"fp\" x=\"8\" y=\"160\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"61.5\" y=\"177.0\" text-anchor=\"middle\" class=\"b\">Nebenniere</text><text x=\"61.5\" y=\"192.0\" text-anchor=\"middle\" class=\"sm\">schrumpft</text><path class=\"mut dash\" d=\"M61.5 86 L61.5 156\"/><path class=\"mut\" d=\"M64.9 149.9 L61.5 156 L58.1 149.9\"/><text x=\"68.5\" y=\"125\" text-anchor=\"start\" class=\"sm tmut\">kaum</text><text x=\"68.5\" y=\"138\" text-anchor=\"start\" class=\"sm tmut\">ACTH</text><text x=\"61.5\" y=\"220\" text-anchor=\"middle\" class=\"sm tmut\">von außen:</text><rect class=\"fwarn\" x=\"8\" y=\"234\" width=\"107\" height=\"34\" rx=\"6\"/><text x=\"61.5\" y=\"255.5\" text-anchor=\"middle\" class=\"b\">Cortison ↑</text><text x=\"61.5\" y=\"287\" text-anchor=\"middle\" class=\"sm tmut\">ACTH im Blut</text><text x=\"61.5\" y=\"304\" text-anchor=\"middle\" class=\"b tac\">↓</text><text x=\"180.5\" y=\"16\" text-anchor=\"middle\" class=\"b\">Zentral</text><text x=\"180.5\" y=\"31\" text-anchor=\"middle\" class=\"sm tmut\">Morbus Cushing</text><path class=\"mut thin\" d=\"M121 6 V310\"/><rect class=\"fbad\" x=\"127\" y=\"42\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"180.5\" y=\"59.0\" text-anchor=\"middle\" class=\"b\">Hypophyse</text><text x=\"180.5\" y=\"74.0\" text-anchor=\"middle\" class=\"sm\">Adenom</text><rect class=\"fp\" x=\"127\" y=\"160\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"180.5\" y=\"177.0\" text-anchor=\"middle\" class=\"b\">Nebenniere</text><text x=\"180.5\" y=\"192.0\" text-anchor=\"middle\" class=\"sm\">wächst</text><path class=\"bad\" d=\"M180.5 86 L180.5 156\"/><path class=\"bad\" d=\"M183.9 149.9 L180.5 156 L177.1 149.9\"/><text x=\"187.5\" y=\"125\" text-anchor=\"start\" class=\"sm b tbad\">ACTH</text><path class=\"bad\" d=\"M180.5 204 L180.5 230\"/><path class=\"bad\" d=\"M183.9 223.9 L180.5 230 L177.1 223.9\"/><rect class=\"fwarn\" x=\"127\" y=\"234\" width=\"107\" height=\"34\" rx=\"6\"/><text x=\"180.5\" y=\"255.5\" text-anchor=\"middle\" class=\"b\">Cortisol ↑</text><text x=\"180.5\" y=\"287\" text-anchor=\"middle\" class=\"sm tmut\">ACTH im Blut</text><text x=\"180.5\" y=\"304\" text-anchor=\"middle\" class=\"b tbad\">normal oder ↑</text><text x=\"299.5\" y=\"16\" text-anchor=\"middle\" class=\"b\">Ektop</text><text x=\"299.5\" y=\"31\" text-anchor=\"middle\" class=\"sm tmut\">Tumor außerhalb</text><path class=\"mut thin\" d=\"M240 6 V310\"/><rect class=\"fp\" x=\"246\" y=\"42\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"299.5\" y=\"59.0\" text-anchor=\"middle\" class=\"b\">Hypophyse</text><text x=\"299.5\" y=\"74.0\" text-anchor=\"middle\" class=\"sm\">gebremst</text><rect class=\"fp\" x=\"246\" y=\"160\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"299.5\" y=\"177.0\" text-anchor=\"middle\" class=\"b\">Nebenniere</text><text x=\"299.5\" y=\"192.0\" text-anchor=\"middle\" class=\"sm\">wächst</text><rect class=\"fbad\" x=\"246\" y=\"94\" width=\"107\" height=\"34\" rx=\"6\"/><text x=\"299.5\" y=\"108.0\" text-anchor=\"middle\" class=\"b\">Tumor</text><text x=\"299.5\" y=\"123.0\" text-anchor=\"middle\" class=\"sm\">z. B. Lunge</text><path class=\"bad\" d=\"M299.5 132 L299.5 156\"/><path class=\"bad\" d=\"M302.9 149.9 L299.5 156 L296.1 149.9\"/><text x=\"306.5\" y=\"147\" text-anchor=\"start\" class=\"sm b tbad\">ACTH</text><path class=\"bad\" d=\"M299.5 204 L299.5 230\"/><path class=\"bad\" d=\"M302.9 223.9 L299.5 230 L296.1 223.9\"/><rect class=\"fwarn\" x=\"246\" y=\"234\" width=\"107\" height=\"34\" rx=\"6\"/><text x=\"299.5\" y=\"255.5\" text-anchor=\"middle\" class=\"b\">Cortisol ↑</text><text x=\"299.5\" y=\"287\" text-anchor=\"middle\" class=\"sm tmut\">ACTH im Blut</text><text x=\"299.5\" y=\"304\" text-anchor=\"middle\" class=\"b tbad\">↑ bis ↑↑</text><text x=\"418.5\" y=\"16\" text-anchor=\"middle\" class=\"b\">Adrenal</text><text x=\"418.5\" y=\"31\" text-anchor=\"middle\" class=\"sm tmut\">Nebenniere</text><path class=\"mut thin\" d=\"M359 6 V310\"/><rect class=\"fp\" x=\"365\" y=\"42\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"418.5\" y=\"59.0\" text-anchor=\"middle\" class=\"b\">Hypophyse</text><text x=\"418.5\" y=\"74.0\" text-anchor=\"middle\" class=\"sm\">gebremst</text><rect class=\"fbad\" x=\"365\" y=\"160\" width=\"107\" height=\"40\" rx=\"6\"/><text x=\"418.5\" y=\"177.0\" text-anchor=\"middle\" class=\"b\">Nebenniere</text><text x=\"418.5\" y=\"192.0\" text-anchor=\"middle\" class=\"sm\">Tumor</text><path class=\"mut dash\" d=\"M418.5 86 L418.5 156\"/><path class=\"mut\" d=\"M421.9 149.9 L418.5 156 L415.1 149.9\"/><text x=\"425.5\" y=\"125\" text-anchor=\"start\" class=\"sm tmut\">kaum</text><text x=\"425.5\" y=\"138\" text-anchor=\"start\" class=\"sm tmut\">ACTH</text><path class=\"bad\" d=\"M418.5 204 L418.5 230\"/><path class=\"bad\" d=\"M421.9 223.9 L418.5 230 L415.1 223.9\"/><rect class=\"fwarn\" x=\"365\" y=\"234\" width=\"107\" height=\"34\" rx=\"6\"/><text x=\"418.5\" y=\"255.5\" text-anchor=\"middle\" class=\"b\">Cortisol ↑</text><text x=\"418.5\" y=\"287\" text-anchor=\"middle\" class=\"sm tmut\">ACTH im Blut</text><text x=\"418.5\" y=\"304\" text-anchor=\"middle\" class=\"b tac\">↓</text></svg>"}
  ],
  notes: {
    'Hypercortisolismus': 'Zu viel Cortisol im Körper, egal aus welcher Quelle.',
    'Morbus Cushing': 'Nur die Form, bei der ein Hypophysenadenom zu viel ACTH bildet. „Cushing-Syndrom“ ist der Oberbegriff für jede Cortisolüberproduktion.',
    'Mikroadenom': 'Hypophysenadenom kleiner als 1 cm – oft so klein, dass es im MRT nicht sichtbar ist.',
    'Cushing-Schwelle': 'Dauerdosis Cortison, ab der typische Cushing-Nebenwirkungen zu erwarten sind (etwa 7,5 mg Prednisolon pro Tag).',
    'Prednisolon-Äquivalent': 'Umgerechnete Dosis, als wäre es Prednisolon. So lassen sich verschiedene Cortisonpräparate vergleichen.',
    'ACTH': 'Adrenocorticotropes Hormon der Hypophyse: regt die Nebennierenrinde zur Cortisolbildung an.',
    'ektopes ACTH': 'ACTH wird nicht in der Hypophyse, sondern von einem Tumor an anderer Stelle gebildet (z. B. kleinzelliges Bronchialkarzinom).',
    'neuroendokrine Tumoren': 'Tumoren aus hormonbildenden Nervenzell-ähnlichen Zellen, oft in Lunge oder Darm; können Hormone wie ACTH bilden.',
    'Karzinoide': 'Alter Name für gut differenzierte neuroendokrine Tumoren.',
    'NNR': 'Nebennierenrinde.',
    'Pseudo-Cushing': 'Cortisol ist durch eine andere Ursache (Alkohol, Depression, Adipositas) etwas erhöht, ohne dass ein Tumor vorliegt. Bessert sich, wenn die Ursache wegfällt.',
    'Tagesrhythmus': 'Normal ist Cortisol morgens hoch und um Mitternacht sehr niedrig. Beim echten Cushing ist dieser Rhythmus aufgehoben.',
    'Stammfettsucht': 'Fett am Rumpf und im Gesicht, während Arme und Beine eher dünn bleiben (Muskelabbau).',
    'Stiernacken': 'Fettpolster im Nacken zwischen den Schultern („Büffelnacken“).',
    'Striae rubrae': 'Breite, rot-violette Dehnungsstreifen an Bauch und Oberschenkeln. Die dünne Haut lässt die Gefäße durchscheinen.',
    'Hirsutismus': 'Männliches Behaarungsmuster bei Frauen durch zu viele Androgene.',
    '1-mg-Dexamethason-Hemmtest': 'Abends 1 mg Dexamethason. Bei Gesunden bremst das die Hypophyse, morgens ist Cortisol niedrig; beim Cushing bleibt es hoch.',
    'Speichelcortisol': 'Cortisol im Speichel, einfach zu Hause zur Mitternacht gesammelt. Zeigt, ob der nächtliche Abfall fehlt.',
    'CBG': 'Cortisol-bindendes Globulin: Transporteiweiß für Cortisol. Östrogene steigern es, dann ist das Gesamtcortisol im Blut falsch hoch.',
    'Enzyminduktoren': 'Medikamente, die Leberenzyme anregen. Dexamethason wird schneller abgebaut und bremst nicht ausreichend – Test falsch positiv.',
    'Eosinopenie': 'Zu wenige eosinophile Granulozyten – typische Cortisolwirkung.',
    'Plasma-ACTH': 'ACTH im Blut: niedrig bei Nebennierenursache, normal bis hoch bei Hypophyse oder ektoper Quelle.',
    'MRT': 'Magnetresonanztomographie: Bildgebung der Hypophyse.',
    'CT': 'Computertomographie: Bildgebung der Nebennieren und Suche nach ektopen Tumoren.',
    'CRH': 'Corticotropin-Releasing-Hormon. Ein Hypophysenadenom reagiert darauf noch mit ACTH-Anstieg, ein ektoper Tumor nicht.',
    'Sinus-petrosus-inferior-Katheter': 'Katheter in die Venen direkt neben der Hypophyse. Ist dort deutlich mehr ACTH als im Arm, stammt es aus der Hypophyse.',
    'Somatostatinrezeptor-PET': 'Nuklearmedizinische Bildgebung, die neuroendokrine Tumoren über ihre Somatostatinrezeptoren sichtbar macht.',
    'ausschleichen': 'Dosis schrittweise senken, damit sich die eigene Nebenniere erholen kann.',
    'transsphenoidale': 'Operativer Zugang durch die Nase und die Keilbeinhöhle zur Hypophyse, ohne den Schädel zu eröffnen.',
    'Re-OP': 'Erneute Operation.',
    'Nelson-Syndrom': 'Nach Entfernung beider Nebennieren fehlt die Bremse durch Cortisol; das Hypophysenadenom wächst und bildet viel ACTH – die Haut wird dunkel.',
    'Steroidsynthesehemmer': 'Medikamente, die Enzyme der Cortisolbildung in der Nebenniere hemmen (Metyrapon, Osilodrostat, Ketoconazol).',
    'Pasireotid': 'Somatostatin-Analogon, das die ACTH-Bildung des Hypophysenadenoms hemmt.',
    'Cabergolin': 'Dopaminagonist, der bei manchen Hypophysenadenomen die ACTH-Bildung senkt.',
    'Inzidentalom': 'Zufällig entdeckter Tumor (z. B. bei einer CT aus anderem Grund).',
    'milde autonome Cortisolsekretion': 'Ein Nebennierenadenom bildet etwas zu viel Cortisol, ohne typische Cushing-Zeichen – erhöht aber Risiko für Diabetes, Bluthochdruck und Knochenschwund.',
    'Hypophysenmikroadenom': 'Gutartiger Hypophysentumor unter 1 cm.',
    'Mitotan': 'Medikament gegen Nebennierenkarzinom, das Nebennierenrindenzellen zerstört.',
    'OP': 'Operation.',
    'EDTA': 'Zusatz im Blutröhrchen, der die Gerinnung verhindert. ACTH wird aus gekühltem EDTA-Blut gemessen, weil es schnell zerfällt.',
    'ESE': 'European Society of Endocrinology: europäische Fachgesellschaft für Hormonkrankheiten.',
    'NaCl': 'Natriumchlorid; NaCl 0,9 % ist isotone Kochsalzlösung zum Volumenersatz.',
    'PCO-Syndrom': 'Syndrom der polyzystischen Ovarien: Zyklusstörung, zu viele Androgene und viele kleine Eibläschen im Ultraschall.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol). Ketoconazol braucht Magensäure, um aufgenommen zu werden, und wirkt mit PPI schlecht.',
    'QT-Zeit': 'Zeit im EKG vom Beginn der Kammererregung bis zum Ende der Rückbildung. Ist sie zu lang, drohen gefährliche Rhythmusstörungen.',
    'RR': 'Blutdruck, nach dem Messverfahren von Riva-Rocci. Übliche Abkürzung in deutschen Krankenakten.',
    'Metyrapon': 'Hemmt den letzten Schritt der Cortisolbildung. Vorstufen stauen sich und können Blutdruck und Behaarung verstärken.',
    'Osilodrostat': 'Neuerer Hemmstoff desselben Enzyms wie Metyrapon, wird zweimal täglich genommen.',
    'Ketoconazol': 'Eigentlich ein Pilzmittel; hemmt in hoher Dosis mehrere Schritte der Cortisolbildung. Kann die Leber schädigen.',
    'Desmopressin': 'Künstliches ADH. ACTH-bildende Hypophysenadenome reagieren darauf mit ACTH-Anstieg, deshalb als Ersatz für den CRH-Test nutzbar.',
    'Metanephrine': 'Abbauprodukte von Adrenalin und Noradrenalin. Erhöht beim Phäochromozytom, das vor jeder Nebennierenoperation ausgeschlossen sein muss.',
    'Adrenalektomie': 'Operative Entfernung einer Nebenniere.',
    'Hyperplasie': 'Vergrößerung eines Organs durch mehr Zellen, hier beider Nebennierenrinden.',
    'Spironolacton': 'Medikament, das den Aldosteronrezeptor blockiert. Es senkt den Blutdruck und hält Kalium im Körper.'
  },
  flashcards: [
    { q: 'Häufigste Ursache eines Cushing-Syndroms?', a: 'Exogene Glucocorticoidtherapie.' },
    { q: 'Häufigste Ursache des endogenen Cushing-Syndroms?', a: 'Morbus Cushing (ACTH-produzierendes Hypophysenmikroadenom).' },
    { q: 'Cushing-Schwelle?', a: 'Ca. 7,5 mg Prednisolon-Äquivalent pro Tag.' },
    { q: 'Screeningtests auf Hypercortisolismus?', a: '1-mg-Dexamethason-Hemmtest, Mitternachts-Speichelcortisol, freies Cortisol im 24-h-Urin.' },
    { q: 'Grenzwert im 1-mg-Dexamethason-Test?', a: 'Cortisol morgens > 1,8 µg/dl (50 nmol/l) = fehlende Suppression.' },
    { q: 'Plasma-ACTH bei adrenalem Cushing?', a: 'Supprimiert (niedrig).' },
    { q: 'Goldstandard zur Unterscheidung zentral vs. ektop?', a: 'Sinus-petrosus-inferior-Katheter mit Stimulation (CRH oder Desmopressin).' },
    { q: 'Therapie der Wahl beim Morbus Cushing?', a: 'Transsphenoidale Adenomentfernung.' },
    { q: 'Was ist das Nelson-Syndrom?', a: 'Wachsender ACTH-bildender Hypophysentumor mit ACTH ↑ und Hyperpigmentierung nach bilateraler Adrenalektomie.' },
    { q: 'Was spricht bei Hypercortisolismus-Verdacht für ein Pseudo-Cushing?', a: 'Fehlende proximale Muskelschwäche und niedriges Mitternachts-Cortisol (z. B. bei Depression, Alkohol).' },
    { q: 'Was müssen Patienten nach Cushing-OP erhalten?', a: 'Hydrocortison-Substitution bis zur Erholung der Achse, sonst Addison-Krise.' },
    { q: 'Unterschied zwischen Cushing-Syndrom und Morbus Cushing?', a: 'Syndrom = jedes Zuviel an Cortisol. Morbus = nur die Form durch ein ACTH-bildendes Hypophysenadenom.' },
    { q: 'Warum ist Dexamethason für den Hemmtest geeignet?', a: 'Es bremst die Hypophyse wie Cortisol, wird im Labor aber nicht als Cortisol mitgemessen.' },
    { q: 'Warum ist ein normales ACTH bei bewiesenem Cortisolüberschuss auffällig?', a: 'Hohes Cortisol müsste ACTH unterdrücken. Ist es normal, liegt eine ACTH-abhängige Form vor.' },
    { q: 'Welche klinischen Zeichen sprechen eher für Cushing als für einfache Adipositas?', a: 'Breite violette Striae, blaue Flecken ohne Anlass, proximale Muskelschwäche, dünne Haut, Osteoporose in jungen Jahren.' },
    { q: 'Warum kommt es beim Cushing-Syndrom zu Hypertonie und Hypokaliämie?', a: 'Sehr viel Cortisol wirkt in der Niere wie Aldosteron: Natrium und Wasser bleiben, Kalium wird ausgeschieden.' },
    { q: 'Warum macht die Pille den Dexamethason-Hemmtest falsch positiv?', a: 'Östrogen erhöht das Transporteiweiß CBG; das gemessene Gesamtcortisol steigt, obwohl das freie normal ist.' },
    { q: 'Welcher Screeningtest ist bei Nachtarbeit ungeeignet, welcher besser?', a: 'Ungeeignet: Speichelcortisol spät abends (Rhythmus verschoben). Besser: 1-mg-Dexamethason-Hemmtest.' },
    { q: 'ACTH-abhängiges Cushing-Syndrom, MRT zeigt 4 mm Adenom. Nächster Schritt?', a: 'Sinus-petrosus-inferior-Katheter. Erst ab 10 mm mit passenden Funktionstests ist er nicht nötig.' },
    { q: 'Cortisol 1,2 µg/dl am Morgen nach Hypophysenoperation bei Morbus Cushing. Deutung?', a: 'Spricht für vollständige Entfernung (unter 2 µg/dl). Hydrocortison ist jetzt zwingend.' },
    { q: 'Thromboseprophylaxe beim endogenen Cushing-Syndrom?', a: 'Niedermolekulares Heparin ab Diagnose erwägen, bis etwa 3 Monate nach Normalisierung des Cortisols (Konsens 2025).' }
  ],

  pruefung: [
    { q: 'Eine 38-jährige Frau hat zugenommen, livide Striae, Hypertonie und einen neu aufgetretenen Diabetes. Wie gehen Sie vor?', a: 'Ich denke an ein Cushing-Syndrom und frage zuerst nach jeder Form von Glucocorticoidanwendung, weil die exogene Form am häufigsten ist. Ist das ausgeschlossen, sichere ich den Hypercortisolismus mit mindestens zwei Tests, etwa dem 1-mg-Dexamethason-Hemmtest und dem Mitternachts-Speichelcortisol oder dem 24-h-Urin. Bei Bestätigung bestimme ich das Plasma-ACTH: Ist es niedrig, folgt eine Bildgebung der Nebennieren, ist es normal oder hoch, eine MRT der Hypophyse. Bei unklarem Befund folgt ein Sinus-petrosus-Katheter. Erst nach der biochemischen Sicherung veranlasse ich die Bildgebung.' },
    { q: 'Wie unterscheiden Sie zentrales und ektopes Cushing-Syndrom?', a: 'Beide sind ACTH-abhängig, das Plasma-ACTH ist also normal oder erhöht. Beim zentralen Cushing ist die Rückkopplung teilweise erhalten, daher steigen ACTH und Cortisol im CRH-Test an. Ektope Tumoren reagieren meist nicht. Klinisch spricht ein rascher Verlauf mit ausgeprägter Hypokaliämie und Gewichtsverlust für eine ektope Quelle, etwa ein kleinzelliges Bronchialkarzinom. Den sichersten Nachweis liefert der Sinus-petrosus-inferior-Katheter mit einem zentralen ACTH-Gradienten.' },
    { q: 'Worauf achten Sie, wenn Sie eine langjährige Prednisolontherapie beenden?', a: 'Die exogenen Glucocorticoide haben die Achse aus Hypothalamus, Hypophyse und Nebenniere supprimiert, die Rinde kann atrophiert sein. Deshalb setze ich nie abrupt ab, sondern reduziere schrittweise, unterhalb der physiologischen Dosis langsamer. Der Patient braucht während dieser Zeit bei Infekten oder Operationen eine Stressdosis und sollte einen Notfallausweis tragen. Bei Beschwerden oder vor dem endgültigen Absetzen kann ich die Achse mit dem morgendlichen Cortisol oder einem ACTH-Test prüfen.' },
    { q: 'Erklären Sie den 1-mg-Dexamethason-Hemmtest: Prinzip, Durchführung, Fehlerquellen.', a: 'Dexamethason ist ein künstliches Glucocorticoid, das die Hypophyse bremst, im Labor aber nicht als Cortisol gemessen wird. Der Patient nimmt um 23 Uhr 1 mg ein, und ich bestimme das Cortisol um 8 Uhr. Ein Wert bis 1,8 µg/dl, das sind 50 nmol/l, ist normal; ein höherer Wert bedeutet fehlende Hemmung. Falsch positiv wird der Test durch die Pille, durch Medikamente wie Carbamazepin oder Rifampicin, durch Alkohol, Depression und eine vergessene Tablette. Deshalb brauche ich mindestens einen zweiten auffälligen Test. Der Test zeigt nur den Cortisolüberschuss, nicht seine Ursache.' },
    { q: 'Bei einem Patienten wird im CT zufällig ein 2,5 cm großer Nebennierentumor gefunden. Was tun Sie?', a: 'Ich beantworte zwei Fragen: Ist der Tumor bösartig, und bildet er Hormone? Im nativen CT spricht eine homogene Raumforderung mit höchstens 10 Hounsfield-Einheiten für ein gutartiges, fettreiches Adenom. Bei jedem Patienten mache ich einen 1-mg-Dexamethason-Hemmtest; Metanephrine bestimme ich, wenn das Bild nicht typisch für ein Adenom ist, und Aldosteron mit Renin bei Hypertonie oder niedrigem Kalium. Liegt das Cortisol nach Dexamethason über 50 nmol/l ohne Cushing-Zeichen, nennt man das milde autonome Cortisolsekretion; dann prüfe ich ACTH, Blutdruck, Blutzucker und Knochen. Über eine Operation entscheidet ein interdisziplinäres Team. Ein hormoninaktives, eindeutig gutartiges Adenom muss weder operiert noch weiter abgebildet werden.' },
    { q: 'Eine Patientin wurde vor zwei Tagen wegen eines Cortisol bildenden Nebennierenadenoms operiert. Jetzt hat sie RR 80/50 mmHg, Übelkeit und ist schwach. Woran denken Sie?', a: 'Ich denke zuerst an eine Addison-Krise. Der Tumor hat ACTH unterdrückt, die andere Nebenniere ist geschrumpft und kann noch kein Cortisol bilden. Ich nehme Blut für Cortisol, Elektrolyte, Blutbild und Blutgase ab und gebe sofort 100 mg Hydrocortison intravenös und 1000 ml Kochsalzlösung, ohne auf das Labor zu warten. Gleichzeitig suche ich eine Nachblutung, eine Lungenembolie und eine Sepsis, weil Cushing-Patienten dafür besonders gefährdet sind. Ich informiere sofort den Oberarzt und verlege die Patientin auf die Intensivstation. Danach prüfe ich, ob die Hydrocortison-Substitution zu niedrig war oder vergessen wurde.' }
  ],

  fall: {
    titel: 'Wirbelbruch beim Einkaufen',
    grund: 'Frau B., 44 Jahre, kommt mit plötzlichen Rückenschmerzen nach dem Heben einer Einkaufstasche in die Notaufnahme.',
    anamnese: '<p><b>Triage:</b> wach, kreislaufstabil, starke Schmerzen → dringlich. Sie bekommt zuerst ein Schmerzmittel, dann beginnt das Gespräch.</p><p>„Wie ist es passiert?“ – Sie habe nur eine Tasche gehoben. „Hatten Sie schon Brüche?“ – Vor vier Monaten zwei Rippen, beim Husten. „Was hat sich sonst verändert?“ – 11 kg mehr in einem Jahr, vor allem am Bauch; das Gesicht sei „rund wie ein Ballon“. „Kommen Sie gut die Treppe hoch?“ – Nur am Geländer. „Blaue Flecken?“ – Ständig. „Ihre Regel?“ – Seit sieben Monaten keine.</p><p>„Nehmen Sie Cortison, auch als Spray, Salbe oder Spritze ins Gelenk?“ – Nein, nie; der Hausarzt bestätigt das am Telefon. „Pille?“ – Nein. „Alkohol?“ – Ein Glas am Wochenende. Sie nimmt drei Blutdruckmittel, seit Kurzem Metformin und ein Antidepressivum.</p>',
    befunde: '<p>RR 172/104 mmHg, Puls 88/min, Temperatur 36,8 °C, SpO₂ 98 %, 84 kg bei 1,64 m (früher 1,66 m).</p><p>Rundes gerötetes Gesicht, Fettpolster im Nacken, dicker Rumpf, dünne Beine. Am Bauch violette Striae, 1,5 cm breit; Hämatome an den Unterarmen; Haut papierdünn. Aufstehen vom Stuhl nur mit Abstützen. Klopfschmerz über dem 1. Lendenwirbel, keine Lähmung, keine Gefühlsstörung am Gesäß, Blase normal. Beine gleich dick. Gesichtsfeld frei.</p><p><b>Bedeutung:</b> Ein Bruch ohne Unfall mit 44 Jahren braucht eine Erklärung. Mit Striae, Hämatomen und Muskelschwäche ist das Cushing-Syndrom die Verdachtsdiagnose.</p>',
    diagnostik: '<p><b>Röntgen und MRT der Wirbelsäule:</b> frischer Deckplattenbruch L1, Spinalkanal frei.</p><p><b>Labor:</b> Kalium 3,1 mmol/l, Glukose 214 mg/dl, HbA1c 8,1 %, Leukozyten 12,4/nl, Lymphozyten ↓, Calcium und Parathormon normal, Schwangerschaftstest negativ.</p><p><b>Frage 1 – Cortisolüberschuss?</b> 1-mg-Dexamethason-Hemmtest: Cortisol 14 µg/dl (normal bis 1,8). Speichelcortisol an zwei Abenden 4-fach erhöht. → bewiesen.</p><p><b>Frage 2 – ACTH?</b> 58 pg/ml (Norm 7–63). Bei diesem Cortisol müsste es unterdrückt sein → ACTH-abhängig.</p><p><b>Frage 3 – Quelle?</b> MRT der Hypophyse: 5 mm große Raumforderung links. Unter 6 mm, also möglicher Zufallsbefund → Sinus-petrosus-Katheter: ACTH zentral 9-mal, nach Stimulation 21-mal höher als am Arm → Hypophyse.</p>',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau B., 44 Jahre, vorstellen, die sich mit akuten Rückenschmerzen nach einem Bagatellereignis vorgestellt hat. Radiologisch zeigte sich eine osteoporotische Fraktur des ersten Lendenwirbelkörpers ohne neurologisches Defizit. Anamnestisch bestehen eine Gewichtszunahme von 11 kg in einem Jahr, eine sekundäre Amenorrhö, eine schwer einstellbare Hypertonie und ein neuer Diabetes mellitus; Glucocorticoide nimmt sie nicht ein. Klinisch fielen eine Stammfettsucht, breite livide Striae, Hämatome und eine proximale Muskelschwäche auf. Der Dexamethason-Hemmtest und das Speichelcortisol waren pathologisch, das ACTH inadäquat normal. Das MRT zeigte ein 5 mm großes Hypophysenadenom, der Sinus-petrosus-Katheter bestätigte die zentrale Quelle. Wir gehen von einem Morbus Cushing aus und haben die Patientin für die transsphenoidale Operation vorgestellt.',
      diagnose: 'Morbus Cushing (ACTH-bildendes Hypophysenmikroadenom) mit osteoporotischer Wirbelfraktur, Hypertonie, Hypokaliämie und Diabetes mellitus.',
      ddx: '<ul><li><b>Exogenes Cushing-Syndrom:</b> keine Einnahme, ACTH wäre niedrig.</li><li><b>Metabolisches Syndrom:</b> erklärt Gewicht, Blutdruck und Zucker, nicht aber Brüche, dünne Haut und Muskelschwäche.</li><li><b>Ektopes ACTH:</b> langsamer Verlauf und zentraler ACTH-Unterschied im Katheter sprechen dagegen.</li><li><b>Nebennierentumor:</b> ACTH wäre unterdrückt.</li><li><b>Andere Bruchursachen</b> (Plasmozytom, Metastase, Hyperparathyreoidismus): MRT ohne Tumorhinweis, Calcium und Parathormon normal.</li></ul>',
      vorgehen: '<ol><li><b>Zuerst Neurologie prüfen</b> (Kraft, Reithosengefühl, Blase): Ein Druck auf das Rückenmark wäre ein Notfall.</li><li><b>Dann fragen: Warum bricht ein gesunder Wirbel?</b> Der Assistenzarzt meldet dem Oberarzt am selben Tag: „Fraktur ohne Trauma, violette Striae, Kalium 3,1 – Verdacht auf Cushing-Syndrom.“</li><li><b>Hormontests</b> erst, als die Schmerzen gelindert waren. Grund: Schmerz und Stress erhöhen Cortisol.</li><li><b>Reihenfolge eingehalten:</b> Cortison ausschließen → zwei Tests → ACTH → MRT → Katheter.</li><li><b>Konsil Endokrinologie</b>, Verlegung ins Zentrum. Über Katheter und Operation klärt der durchführende Arzt auf, mindestens am Tag vorher.</li><li><b>Dokumentiert:</b> neurologischer Status, Uhrzeit der Dexamethason-Gabe, Cortisonanamnese, Größe der Striae.</li></ol>',
      therapie: '<p><b>Sofort:</b> Kalium oral und Spironolacton 25–50 mg (bremst die Aldosteronwirkung des Cortisols), Blutzucker mit Insulin, Schmerztherapie, Vitamin D. Niedermolekulares Heparin zur Prophylaxe, z. B. Enoxaparin 40 mg s. c. täglich, weil Cushing und wenig Bewegung zusammen ein hohes Embolierisiko bedeuten.</p><p><b>Operation:</b> transsphenoidale Entfernung, Hydrocortison nach Plan des Zentrums.</p><p><b>Tag 2 danach:</b> Cortisol am Morgen, vor der Hydrocortison-Dosis, 1,1 µg/dl → spricht für Heilung. Weiter Hydrocortison, schrittweise auf 15–25 mg/Tag.</p><p><b>Überwachung:</b> Blutdruck, Natrium und Trinkmenge (nach Hypophysenoperation droht ein Mangel an ADH), klare Flüssigkeit aus der Nase = Hirnwasser → sofort melden. Blutdruckmittel und Insulin rasch verringern, denn der Bedarf fällt.</p><p><b>Arztbrief:</b> Hydrocortison nicht absetzen, Notfallausweis und Stressregeln, Heparin bis etwa drei Monate nach Heilung prüfen, Osteoporosetherapie, Cortisolkontrolle in der Endokrinologie, danach jährlich Speichelcortisol wegen Rückfallgefahr.</p>'
    }
  },

  mcqs: [
    { q: 'Cushing-Klinik, Cortisol im 1-mg-Dexamethason-Test nicht supprimiert, Plasma-ACTH supprimiert. Nächster Schritt?', options: ['MRT der Hypophyse', 'CT der Nebennieren', 'Sinus-petrosus-Katheter', 'CT Thorax'], answer: 1, explain: 'A falsch: Bei supprimiertem ACTH ist die Ursache nicht hypophysär. B richtig: ACTH-unabhängig → adrenale Ursache suchen. C falsch: nur bei ACTH-abhängiger Form. D falsch: Suche nach ektoper ACTH-Quelle nur bei hohem ACTH.' },
    { q: 'Eine 29-jährige Frau mit Adipositas nimmt die Pille. Im 1-mg-Dexamethason-Test ist Cortisol 4,2 µg/dl. Keine violetten Striae, normale Muskelkraft. Was ist sinnvoll?', options: ['MRT der Hypophyse', 'Sinus-petrosus-Katheter', 'Anderen Test wählen, z. B. Speichelcortisol, oder nach Pillenpause wiederholen', 'Metyrapon beginnen', 'CT der Nebennieren'], answer: 2, explain: 'C richtig: Östrogen erhöht das Transporteiweiß CBG, das Gesamtcortisol ist falsch hoch; Speichelcortisol misst das freie Hormon. A falsch: Ohne bewiesenen Cortisolüberschuss findet man nur Zufallsbefunde. B falsch: Der Katheter klärt die Quelle, nicht die Diagnose. D falsch: Therapie ohne Diagnose. E falsch: erst bei bewiesenem Überschuss und niedrigem ACTH. Merkhilfe: Pille → Speichel statt Dexamethason.' },
    { q: 'Ein 64-jähriger Raucher verliert in sechs Wochen 9 kg, ist sehr schwach, RR 185/105 mmHg, Kalium 2,3 mmol/l, neuer Diabetes, dunkle Haut. ACTH stark erhöht. Wahrscheinlichste Ursache?', options: ['Nebennierenadenom', 'Ektopes ACTH bei kleinzelligem Bronchialkarzinom', 'Morbus Addison', 'Cortisontabletten', 'Conn-Syndrom'], answer: 1, explain: 'B richtig: Schneller Verlauf, Gewichtsverlust, sehr niedriges Kalium und dunkle Haut bei einem Raucher passen zum ektopen ACTH. A falsch: ACTH wäre niedrig. C falsch: Addison macht dunkle Haut, aber niedrigen Blutdruck und hohes Kalium. D falsch: ACTH wäre unterdrückt. E falsch: erklärt Hypertonie und Kalium, nicht ACTH, Haut und Diabetes. Merkhilfe: schnell, dünn, dunkel, Kalium tief = ektop.' },
    { q: 'Cortisolüberschuss ist mit zwei Tests bewiesen, ACTH 62 pg/ml, das MRT der Hypophyse ist unauffällig. Was folgt?', options: ['Morbus Cushing ist ausgeschlossen', 'Adrenalektomie beidseits', 'Sinus-petrosus-inferior-Katheter im Zentrum', 'MRT in fünf Jahren wiederholen', 'Fludrocortison geben'], answer: 2, explain: 'C richtig: Die Form ist ACTH-abhängig, und der Katheter zeigt, ob das ACTH aus der Hypophyse kommt. A falsch: Etwa ein Drittel der Adenome ist im MRT nicht sichtbar. B falsch: letzte Möglichkeit, solange die Quelle nicht gesucht ist. D falsch: Das Risiko für Embolie und Infektion besteht jetzt. E falsch: verstärkt Hypertonie und Hypokaliämie. Merkhilfe: MRT leer, ACTH da → Katheter.' },
    { q: 'Ein Patient nimmt seit acht Monaten 15 mg Prednisolon wegen Polymyalgia rheumatica, hat ein Vollmondgesicht und möchte „das Zeug sofort absetzen“. Was raten Sie?', options: ['Sofort absetzen, dann klingt das Cushing-Syndrom ab', 'Schrittweise reduzieren, Krankheitsaktivität prüfen, Stressregeln und Notfallausweis erklären', 'Auf Dexamethason wechseln', 'Dosis verdoppeln', 'Ketoconazol dazugeben'], answer: 1, explain: 'B richtig: Seine Nebennierenrinde ist gebremst und braucht Zeit; auch die Grundkrankheit kann aufflammen. A falsch: Es droht eine Addison-Krise. C falsch: wirkt länger und bremst die Achse noch stärker. D falsch: verstärkt die Nebenwirkungen. E falsch: hemmt die eigene Cortisolbildung, die Ursache sind aber die Tabletten. Merkhilfe: Cortison absetzen heißt Treppe gehen, nicht springen.' }
  ]
});
