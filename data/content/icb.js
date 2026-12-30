STUDY_CONTENT.add({
  units: ['icb'],
  title: 'Intrazerebrale Blutung',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'S2k-Leitlinie Behandlung von spontanen intrazerebralen Blutungen (DGN, AWMF 030-002, 2021; Gültigkeit abgelaufen, wird überarbeitet)',
    'ESO/EANS-Leitlinie Spontane intrazerebrale Blutung (2025)',
    'Querschnitts-Leitlinien Therapie mit Blutkomponenten und Plasmaderivaten (Bundesärztekammer 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 252–254', '444 S. 610–612', 'Lehrbuch KP Medizin S. 66, 251'],

  lecture: [
    { h: '1. Einführung', html: `<p>Zwei Patienten liegen nebeneinander, beide mit gelähmtem rechtem Arm. Bei einem ist ein Gefäß verstopft, beim anderen geplatzt. Was dem ersten hilft, kann den zweiten töten. Am Bett sehen Sie den Unterschied nicht.</p>
<ul><li><b>Intrazerebrale Blutung (ICB):</b> Blutung direkt in das Hirngewebe.</li>
<li><b>Häufigkeit:</b> 10–15 % aller Schlaganfälle.</li>
<li><b>Gefahr:</b> Etwa 40 % der Betroffenen sterben innerhalb von 30 Tagen.</li></ul>
<p class="kt"><b>Merke:</b> Nur die Bildgebung trennt Blutung und Infarkt. Deshalb kommt das CT vor jeder Therapie mit Einfluss auf die Gerinnung.</p>` },
    { h: '2. Grundlagen', html: `<p>Die Lage der Blutung verrät oft die Ursache:</p>
<table><tr><th>Lage</th><th>Typische Ursache</th><th>Warum?</th></tr>
<tr><td><b>Tief:</b> Stammganglien, Thalamus, Brücke (Pons), Kleinhirn</td><td>Bluthochdruck</td><td>feine Arterien gehen direkt von großen ab und tragen vollen Druck</td></tr>
<tr><td><b>Lobär:</b> im Hirnlappen, nahe der Rinde</td><td>Amyloidangiopathie im Alter</td><td>Eiweiß macht Rindengefäße brüchig</td></tr>
<tr><td><b>Untypisch</b>, junger Patient</td><td>Gefäßfehlbildung, Aneurysma, Drogen</td><td>krankes Gefäß, Druckspitze</td></tr></table>
<ul><li><b>Verstärker:</b> Blutverdünner, Plättchenhemmer, niedrige Thrombozyten, Leberkrankheit, Alkohol.</li>
<li><b>Sekundär:</b> Blutung in einen Tumor, einen Infarkt oder bei Sinusvenenthrombose.</li></ul>
<p class="kt"><b>Merke:</b> Tief und Hochdruck gehören zusammen, lobär und alt sprechen für Amyloid. Passt beides nicht, suchen Sie eine Gefäßfehlbildung.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Riss:</b> Eine kleine Arterie platzt, Blut drückt das Gewebe auseinander.</li>
<li><b>Wachstum:</b> In den ersten Stunden blutet es oft weiter. Der Druck zerreißt auch Nachbargefäße.</li>
<li><b>Einbruch:</b> Blut erreicht die Hirnkammern (Ventrikel) und verstopft den Abfluss des Nervenwassers.</li>
<li><b>Schwellung:</b> Über Tage entsteht ein Ödem um das Blut.</li></ol>
<p><b>Warum ist das so gefährlich?</b> Der Schädel gibt nicht nach. Jeder Milliliter mehr erhöht den Druck, bis das Gehirn einklemmt.</p>
<p><b>Was können wir beeinflussen?</b> Den Riss nicht mehr, das Wachstum schon: mit Blutdrucksenkung und normaler Gerinnung.</p>
<p class="kt"><b>Merke:</b> Der erste Schaden ist geschehen. Sie kämpfen gegen das Hämatomwachstum, und das passiert in den ersten Stunden.</p>` },
    { h: '4. Klinik', html: `<ul><li><b>Plötzlicher Ausfall</b> wie beim Infarkt, oft über Minuten zunehmend, weil das Hämatom wächst.</li>
<li><b>Hirndruckzeichen</b> häufiger als beim Infarkt: Kopfschmerz, Erbrechen, Schläfrigkeit.</li>
<li><b>Krampfanfall</b> vor allem bei Blutung nahe der Rinde, denn dort entstehen Anfälle.</li></ul>
<table><tr><th>Ort</th><th>Zeichen</th></tr>
<tr><td>Stammganglien</td><td>Halbseitenlähmung der Gegenseite, Blick zum Herd, links Aphasie</td></tr>
<tr><td>Thalamus</td><td>Gefühlsstörung der Gegenseite, schläfrig, Blickstörung nach oben</td></tr>
<tr><td>Kleinhirn</td><td>Schwindel, Erbrechen, kann nicht stehen; <b>oft keine Lähmung</b></td></tr>
<tr><td>Pons</td><td>Koma, alle Extremitäten gelähmt, stecknadelkopfgroße Pupillen</td></tr></table>
<p class="kt"><b>Merke:</b> Kopfschmerz, Erbrechen und Schläfrigkeit machen eine Blutung wahrscheinlicher, beweisen sie aber nicht.</p>
<p class="kt"><b>Merke:</b> Wer plötzlich erbricht und nicht mehr stehen kann, hat keinen Magen-Darm-Infekt, bis das Kleinhirn abgeklärt ist.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wann hat es begonnen? Wird es schlimmer?“</td><td>Zunahme spricht für Wachstum</td></tr>
<tr><td>„Welche Blutverdünner nehmen Sie? Name, Dosis, letzte Tablette um wie viel Uhr?“</td><td>bestimmt das Gegenmittel</td></tr>
<tr><td>„Nehmen Sie ASS oder Clopidogrel?“</td><td>erhöhtes Risiko, aber kein Gegenmittel</td></tr>
<tr><td>„Ist Ihr Blutdruck bekannt? Haben Sie Tabletten weggelassen?“</td><td>häufigste Ursache</td></tr>
<tr><td>„Kopfschmerz: schlagartig oder langsam?“</td><td>schlagartig spricht für ein Aneurysma</td></tr>
<tr><td>„Gab es einen Sturz? Lag er vor der Lähmung?“</td><td>Blutung durch Trauma?</td></tr>
<tr><td>„Trinken Sie Alkohol? Haben Sie Kokain oder Amphetamine genommen?“</td><td>Gerinnung, Druckspitze</td></tr>
<tr><td>„Gibt es eine Patientenverfügung?“</td><td>Wille bei schwerem Verlauf</td></tr></table>
<p>Lassen Sie sich Medikamentenplan, Blutverdünner-Ausweis oder Packung zeigen. Oft weiß es die Hausarztpraxis oder Apotheke.</p>
<p class="kt"><b>Merke:</b> Die wichtigste Frage lautet: „Welcher Blutverdünner, letzte Einnahme wann?“ Ohne Antwort kein gezieltes Gegenmittel.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Atemweg und Atmung:</b> Schnarcht oder gurgelt er? Fehlen Husten- und Schluckreflex, droht Aspiration.</li>
<li><b>Glasgow Coma Scale (GCS):</b> Augen, Sprache, Bewegung. Ab 8 Punkten oder weniger Intubation prüfen.</li>
<li><b>Pupillen:</b> Mit der Lampe Größe und Reaktion vergleichen. Einseitig weit und starr bedeutet Einklemmung.</li>
<li><b>Blutdruck:</b> an beiden Armen, dann alle 5 Minuten während der Senkung.</li>
<li><b>Neurologie:</b> NIHSS (Schlaganfall-Punkteskala), dazu Finger-Nase-Versuch und, wenn möglich, Sitzen: So fällt das Kleinhirn auf.</li>
<li><b>Haut:</b> Blutergüsse, Petechien, Leberzeichen, Kopfwunde.</li></ol>
<p>Hoher Blutdruck mit langsamem Puls (Cushing-Reflex) ist ein spätes Zeichen: Der Körper presst Blut gegen den Hirndruck.</p>
<p class="kt"><b>Merke:</b> GCS und Pupillen stündlich wiederholen. Zwei GCS-Punkte weniger oder eine neue weite Pupille bedeuten sofort CT und Oberarzt.</p>` },
    { h: '7. Diagnostik', html: `<ol><li><b>Nativ-CT sofort:</b> Frisches Blut ist hell (hyperdens). Beurteilen Sie Ort, Größe, Ventrikeleinbruch und Mittellinie.</li>
<li><b>CT-Angiographie</b> in derselben Sitzung: Aneurysma oder Fehlbildung? Ein heller Punkt im Hämatom (Spot Sign) heißt: Es blutet noch.</li>
<li><b>Labor als Notfall:</b> Blutbild, INR, aPTT, Fibrinogen, Kreatinin, Blutzucker, Blutgruppe; bei DOAK Spiegel oder Anti-Xa-Aktivität.</li>
<li><b>Kontroll-CT</b> bei jeder Verschlechterung, sonst nach Hausregel meist nach 6–24 Stunden.</li>
<li><b>Später MRT:</b> zeigt Mikroblutungen, Tumor oder Kavernom.</li>
<li><b>Katheterangiographie (DSA)</b> bei jungen Patienten, lobärer Lage oder fehlendem Hochdruck.</li></ol>
<p><b>Volumen schätzen:</b> Länge × Breite × Höhe in Zentimetern, geteilt durch 2, ergibt Milliliter. Beispiel: 4 × 3 × 3 cm ≈ 18 ml.</p>
<p><b>Normaler INR beruhigt nicht:</b> Apixaban oder Rivaroxaban können trotzdem voll wirken.</p>
<p class="kt"><b>Merke:</b> Hell im CT = frisches Blut. Danach drei Fragen: Wie groß, Ventrikel betroffen, blutet es noch?</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Hirninfarkt</b></td><td>CT früh oft normal, später dunkel; Blutdruck eher hoch lassen, Lyse möglich</td></tr>
<tr><td><b>Subarachnoidalblutung (SAB)</b></td><td>Vernichtungskopfschmerz, Nackensteife; Blut in den Furchen statt im Gewebe</td></tr>
<tr><td><b>Epiduralhämatom</b></td><td>Schädelverletzung, freies Intervall; linsenförmig (bikonvex)</td></tr>
<tr><td><b>Subduralhämatom</b></td><td>älterer Mensch, oft leichter Sturz; sichelförmig</td></tr>
<tr><td><b>Eingebluteter Infarkt</b></td><td>helle Flecken in dunklem Gefäßgebiet</td></tr>
<tr><td><b>Sinusvenenthrombose</b></td><td>Kopfschmerz über Tage, Anfälle, Wochenbett oder Pille; Venendarstellung</td></tr>
<tr><td><b>Eingeblutete Metastase</b></td><td>Tumor bekannt, auffällig viel Ödem, Kontrastmittel reichert an</td></tr>
<tr><td><b>Hypoglykämie</b></td><td>Blutzucker am Bett</td></tr></table>
<p class="kt"><b>Merke:</b> Infarkt und Blutung verlangen Gegensätzliches: beim Infarkt Druck halten und Gefäß öffnen, bei der Blutung Druck senken und Gerinnung herstellen.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Blutdruck senken</b> – bremst das Hämatomwachstum:</p>
<ul><li><b>Ziel:</b> systolisch höchstens 140 mmHg, möglichst in 2 Stunden nach Beginn.</li>
<li><b>Grenzen:</b> nicht unter 110 mmHg und nicht mehr als 90 mmHg senken, sonst leiden Nieren und Gehirn.</li>
<li><b>Urapidil:</b> 10 mg langsam i. v., nach einigen Minuten wiederholen, dann über Perfusor nach Wirkung. Nebenwirkungen: Schwindel, Übelkeit, Blutdruckabfall. Nicht bei Aortenisthmusstenose.</li>
<li><b>Keine Nitrate:</b> Sie erweitern Hirngefäße und erhöhen den Hirndruck.</li>
<li><b>Sehr großes Hämatom</b> (über 30 ml) oder geplante Operation: Die europäische Leitlinie 2025 ist hier zurückhaltender. Ziel mit dem Oberarzt festlegen.</li></ul>
<p><b>B. Gerinnung herstellen</b> – Mittel absetzen und Gegenmittel geben:</p>
<table><tr><th>Blutverdünner</th><th>Gegenmittel</th><th>Beachten</th></tr>
<tr><td>Phenprocoumon (Marcumar), INR über 1,2</td><td>PPSB mindestens 30 IE/kg <b>plus</b> Vitamin K 10 mg i. v.</td><td>PPSB wirkt sofort, Vitamin K hält den Effekt; INR kurz danach prüfen</td></tr>
<tr><td>Dabigatran</td><td>Idarucizumab 5 g i. v. (2 × 2,5 g)</td><td>wirkt nur gegen Dabigatran</td></tr>
<tr><td>Apixaban, Rivaroxaban</td><td>PPSB 50 IE/kg</td><td>Andexanet alfa: Vertrieb in Deutschland endet am 1.1.2027</td></tr>
<tr><td>Edoxaban</td><td>PPSB 50 IE/kg</td><td>Andexanet nicht zugelassen</td></tr>
<tr><td>Unfraktioniertes Heparin</td><td>Protamin</td><td>langsam geben, Blutdruckabfall</td></tr>
<tr><td>ASS, Clopidogrel</td><td>absetzen, keine Thrombozyten</td><td>Transfusion schadete in einer Studie; Ausnahme: Operation</td></tr></table>
<p><b>C. Gehirn schützen:</b> Oberkörper 30° hoch, Schmerzen behandeln, Blutzucker und Temperatur normal halten. Keine vorbeugenden Antiepileptika, kein Dexamethason: Beides bringt keinen Vorteil.</p>
<p><b>D. Operieren?</b></p>
<ul><li><b>Kleinhirn</b> über 15 ml (etwa 3 cm) oder Verschlechterung: rasch Neurochirurgie. Die hintere Schädelgrube ist eng, der Hirnstamm liegt daneben.</li>
<li><b>Verschlusshydrozephalus:</b> externe Ventrikeldrainage, ein Schlauch leitet Nervenwasser ab.</li>
<li><b>Großhirn:</b> Einzelfall, eher bei oberflächlicher Blutung und Verschlechterung.</li>
<li><b>Thalamus und Hirnstamm:</b> keine Ausräumung, der Zugang zerstört zu viel.</li></ul>
<p><b>E. Thrombose verhindern:</b> pneumatische Kompression der Beine ab Tag 1; niedrig dosiertes Heparin meist nach 24–48 Stunden, wenn das Hämatom stabil ist.</p>
<p class="kt"><b>Merke:</b> Zwei Dinge sofort und gleichzeitig: systolisch auf höchstens 140 mmHg senken und Gerinnung mit dem passenden Gegenmittel normalisieren.</p>
<p class="kt"><b>Merke:</b> Marcumar: PPSB plus Vitamin K. Dabigatran: Idarucizumab. Faktor-Xa-Hemmer: PPSB 50 IE/kg.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Schockraum oder Notaufnahme:</b> Schlaganfall-Alarm wie beim Infarkt. Sie untersuchen, die Pflege legt zwei Zugänge und misst Blutzucker.</li>
<li><b>CT zeigt Blut:</b> Noch im CT-Raum rufen Sie den Neurologie-Oberarzt an, die Pflege zieht Urapidil auf.</li>
<li><b>Gegenmittel:</b> PPSB kommt aus Blutdepot oder Apotheke. Bestellen Sie sofort, nicht erst nach dem Labor. Chargennummer dokumentieren (Transfusionsgesetz).</li>
<li><b>Neurochirurgie:</b> Bilder digital schicken. Keine im Haus? Verlegung klären.</li>
<li><b>Stroke Unit oder Intensivstation:</b> Blutdruck fortlaufend, stündlich GCS, Pupillen und Ausfälle.</li>
<li><b>Vor dem ersten Schluck:</b> Schlucktest. Danach Physiotherapie, Ergotherapie, Logopädie, Rehabilitation.</li></ol>
<p><b>So übergeben Sie am Telefon:</b> „72 Jahre, Stammganglienblutung links, etwa 18 ml, kein Ventrikeleinbruch. GCS 14, Pupillen gleich. Apixaban zuletzt um 8 Uhr. Blutdruck 210, Urapidil läuft. Ich möchte PPSB geben.“</p>
<p><b>Mit Angehörigen:</b> „Ein Blutgefäß im Gehirn ist gerissen. Die nächsten Stunden sind kritisch, weil die Blutung noch wachsen kann.“ Versprechen Sie nichts.</p>
<p><b>Therapiegrenzen:</b> In den ersten 48 Stunden sollte man nicht vorschnell auf Behandlung verzichten. Eine klare Patientenverfügung gilt aber sofort.</p>
<p class="kt"><b>Merke:</b> Oberarzt sofort bei jeder Blutung im CT, dann bei GCS-Abfall, Pupillendifferenz, neuem Erbrechen oder Blutdruck außerhalb des Ziels.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Szene:</b> Drei Stunden nach Aufnahme antwortet der Patient nicht mehr, die linke Pupille ist weit. Was tun Sie?</p>
<ol><li>Hilfe rufen, ABCDE, Intubation durch Anästhesie.</li>
<li>Oberkörper 30°, Kopf gerade, damit die Halsvenen frei abfließen.</li>
<li>Mannitol oder hypertone Kochsalzlösung nach Hausstandard, Neurochirurgie anrufen.</li>
<li>Sofort CT: Wachstum, Hydrozephalus, Einklemmung?</li></ol>
<table><tr><th>Komplikation</th><th>Wann, woran?</th><th>Handeln</th></tr>
<tr><td>Hämatomwachstum</td><td>erste 24 Stunden, neue Ausfälle</td><td>CT, Blutdruck, Gerinnung</td></tr>
<tr><td>Hydrozephalus</td><td>Stunden bis Tage, schläfrig</td><td>Ventrikeldrainage</td></tr>
<tr><td>Krampfanfall</td><td>jederzeit, etwa 10 %</td><td>Lorazepam i. v., dann Levetiracetam</td></tr>
<tr><td>Pneumonie, Thrombose</td><td>ab Tag 2</td><td>Schlucktest, Kompression, Mobilisation</td></tr></table>
<p><b>Neue Blutung verhindern:</b> Blutdruck dauerhaft streng einstellen, wenig Alkohol. Braucht der Patient wegen Vorhofflimmern wieder Blutverdünner, frühestens nach etwa 4–8 Wochen im Team entscheiden.</p>
<p>Bei Amyloidangiopathie ist das Rückfallrisiko hoch. Dann kann ein Vorhofohrverschluss die Alternative sein.</p>
<p class="kt"><b>Merke:</b> Neue weite Pupille plus Bewusstseinsverlust ist eine Einklemmung: Atemweg, Hirndruck senken, CT, Neurochirurgie.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwort in fünf Schritten:</b> ABCDE und CT → Blutdruck auf höchstens 140 mmHg → Gegenmittel → Neurochirurgie fragen → Stroke Unit, Ursache, Vorbeugung.</p>
<ul><li>„Warum senken Sie hier den Blutdruck, beim Infarkt nicht?“ – Hier wächst das Hämatom, dort hungert die Penumbra.</li>
<li>„Warum PPSB statt Frischplasma?“ – Es wirkt schneller, braucht kein Auftauen und kaum Volumen.</li>
<li>„Warum Vitamin K zusätzlich?“ – PPSB verschwindet nach Stunden, die Leber braucht Vitamin K für neue Faktoren.</li>
<li>„Welche Blutung operieren Sie dringend?“ – Die raumfordernde im Kleinhirn.</li></ul>
<p class="kt"><b>Merke:</b> Nennen Sie immer Zahl und Grund: „höchstens 140 mmHg systolisch, weil das Hämatom sonst wächst“.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>aPTT</dt><dd>aktivierte partielle Thromboplastinzeit</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>DSA</dt><dd>digitale Subtraktionsangiographie</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>ICB</dt><dd>intrazerebrale Blutung</dd><dt>IE</dt><dd>Internationale Einheiten</dd><dt>INR</dt><dd>International Normalized Ratio</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>NIHSS</dt><dd>National Institutes of Health Stroke Scale</dd><dt>PPSB</dt><dd>Prothrombinkomplex-Konzentrat</dd><dt>SAB</dt><dd>Subarachnoidalblutung</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Blutung in das Hirnparenchym (ggf. mit Ventrikeleinbruch); 10–15 % aller Schlaganfälle, hohe Letalität (30-Tage-Letalität ca. 40 %)',
      'Hypertensive Mikroangiopathie (häufigste): tiefe Blutung „loco typico“ in Stammganglien/Putamen, Thalamus, Pons, Kleinhirn',
      'Zerebrale Amyloidangiopathie: lobäre (kortexnahe) Blutungen beim älteren Menschen, Mikroblutungen/kortikale Siderose im MRT',
      'Weitere: Antikoagulation/Plättchenhemmer, Gerinnungsstörung, Gefäßmalformation (AVM, Kavernom, durale Fistel, Aneurysma), Tumor, hämorrhagische Transformation eines Infarkts, Sinusvenenthrombose, Kokain/Amphetamine, Vaskulitis'
    ] },
    { h: 'Klinik', points: [
      'Plötzliches fokales Defizit wie beim Infarkt, häufiger mit Kopfschmerz, Erbrechen, Vigilanzminderung und frühen epileptischen Anfällen',
      'Stammganglien/Capsula interna: kontralaterale Hemiparese, Aphasie, Blickdeviation; Thalamus: Sensibilitätsstörung, Vigilanzminderung, Blickparese',
      'Kleinhirn: Erbrechen, Schwindel, Ataxie, Nystagmus – Gefahr der Hirnstammkompression und des Verschlusshydrozephalus',
      'Pons: Koma, Tetraparese, Miosis; Frühverschlechterung durch Hämatomwachstum in den ersten Stunden',
      'Klinisch nicht sicher von der Ischämie zu unterscheiden → Bildgebung entscheidet'
    ] },
    { h: 'Diagnostik', points: [
      'Nativ-CT: akute Blutung hyperdens, Ventrikeleinbruch, Mittellinienverlagerung; CT-Angiographie: Gefäßursache, „Spot Sign“ (Kontrastmittelaustritt = Risiko für Hämatomwachstum)',
      'MRT (mit Blutungssequenz/SWI, KM): Amyloidangiopathie, Kavernom, Tumor; DSA bei Verdacht auf AVM/Aneurysma (jüngere Patienten, atypische Lage, SAB-Anteil)',
      'Labor: BB/Thrombozyten, INR, aPTT, ggf. Anti-Xa- bzw. DOAK-Spiegel, Fibrinogen, Kreatinin, BZ; Medikamentenanamnese',
      'Prognose-Score: ICH-Score (GCS, Volumen ≥ 30 ml, Ventrikeleinbruch, infratentoriell, Alter ≥ 80)'
    ] },
    { h: 'Akuttherapie', points: [
      'Stroke Unit oder Intensivstation; Intubation bei Vigilanzminderung/fehlenden Schutzreflexen',
      'Frühe Blutdrucksenkung: systolisch ≤ 140 mmHg, möglichst innerhalb von 2 h (nicht unter ca. 110 mmHg, Abfall nicht zu abrupt: höchstens 90 mmHg) mit Urapidil i.v. (z. B. 10–25 mg Bolus, dann Perfusor) oder Clonidin; keine Nitrate (steigern den Hirndruck)',
      'Normoglykämie, Normothermie, Analgesie (Paracetamol, Piritramid), keine prophylaktischen Antiepileptika, keine Glucocorticoide',
      'Thromboseprophylaxe: intermittierende pneumatische Kompression ab Tag 1, NMH nach 24–48 h bei stabilem Hämatom'
    ] },
    { h: 'Antagonisierung der Gerinnung', points: [
      'Vitamin-K-Antagonist: bei INR > 1,2 PPSB (Prothrombinkomplex, mindestens 30 IE/kg) + Vitamin K 10 mg i.v.; Ziel-INR < 1,3; PPSB ist FFP überlegen (schneller, kein Volumen)',
      'Dabigatran: Idarucizumab 5 g i.v.',
      'Faktor-Xa-Hemmer: PPSB 50 IE/kg (Andexanet alfa: Vertrieb in Deutschland endet am 1.1.2027)',
      'Unfraktioniertes Heparin: Protamin',
      'Thrombozytenaggregationshemmer: keine Thrombozytentransfusion (Nachteil in Studien), außer vor einer Operation'
    ] },
    { h: 'Hirndruck & Operation', points: [
      'Hirndruck (ICP > 20 mmHg): Oberkörper 30°, Analgosedierung, Osmotherapie (Mannitol, hypertone NaCl-Lösung), kurzfristig Hyperventilation (pCO₂ 30–35 mmHg)',
      'Ventrikeleinbruch mit Verschlusshydrozephalus: externe Ventrikeldrainage, ggf. später VP-Shunt',
      'Kleinhirnblutung > 15 ml (etwa 3 cm Durchmesser) oder mit Hirnstammkompression/Hydrozephalus: rasch operieren',
      'Supratentorielle Blutung: Einzelfallentscheidung (z. B. oberflächennahe lobäre Blutung mit Verschlechterung); minimal-invasive Ausräumung in Studien vorteilhaft; Thalamus- und Hirnstammblutungen werden nicht operiert'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Hämatomwachstum (v. a. erste 6–24 h), Ventrikeltamponade, Hydrozephalus, Hirnödem, Anfälle (ca. 10 %), Aspirationspneumonie, kardiale Komplikationen',
      'Wiederaufnahme der Antikoagulation bei Vorhofflimmern: interdisziplinäre Einzelfallentscheidung, frühestens etwa 4–8 Wochen nach der Blutung und nur bei gut eingestelltem Blutdruck; Alternative Vorhofohrverschluss',
      'Prüfungsfalle: Nitrate und rFVIIa bei spontaner ICB nicht geben; Blutdruck hier im Gegensatz zum Infarkt früh senken'
    ] }
  ],

  updates: [
    { text: 'Notiz aus Amboss: Mannitol-Schema über 7 Tage und Glycerin – heute keine feste Schemata; Osmotherapie nur bei Hirndruckzeichen, kurzzeitig, mit Osmolalitätskontrolle.', ref: 'DGN 2021' },
    { text: 'Bei ICB unter Thrombozytenaggregationshemmern keine routinemäßige Thrombozytentransfusion (schlechteres Outcome in Studien).', ref: 'DGN 2021; ESO/EANS 2025' },
    { text: 'Andexanet alfa bei Hirnblutung unter Apixaban/Rivaroxaban: in der EU zugelassen, in der Zulassungsstudie aber mehr Thrombosen und Hirninfarkte als unter der bisherigen Behandlung (meist PPSB), ohne Überlebensvorteil. Der Gemeinsame Bundesausschuss sieht einen Anhaltspunkt für einen geringeren Nutzen. In den USA wurde es vom Markt genommen, der Vertrieb in Deutschland endet am 1.1.2027. Man gibt PPSB.', ref: 'G-BA-Beschluss 22.01.2026; DGN 2021; Deutsche Schlaganfall-Gesellschaft 12/2026' },
    { text: 'Tranexamsäure (1 g Bolus, dann 1 g über 8 Stunden) kann nach DGN innerhalb von 8 Stunden erwogen werden, ist aber keine Routine.', ref: 'DGN 2021' },
    { text: 'Ziel-INR nach Antagonisierung < 1,3 (Amboss nennt ≤ 1,2); entscheidend ist die schnelle Normalisierung mit PPSB statt FFP.', ref: 'DGN 2021; BÄK 2020' }
  ],

  bilder: [
    {titel: "Lage der Blutung verrät die Ursache", abschnitt: "2. Grundlagen", text: "Schauen Sie zuerst, ob die Zahl tief oder nahe am Rand liegt. Rot, 1 bis 4: typische Orte bei Bluthochdruck, denn dort zweigen feine Arterien direkt von großen ab. Gelb, 5: nahe der Rinde, im Alter oft durch brüchige Gefäße mit Amyloid. Bei jungen Menschen oder ungewöhnlicher Lage suchen Sie eine Gefäßfehlbildung. Jede Blutung kann links oder rechts liegen.", svg: "<svg viewBox=\"0 0 400 276\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fp\" d=\"M120 30 C60 22 22 66 24 118 C26 160 62 172 92 166 L104 180 L136 180 L148 166 C178 172 214 160 216 118 C218 66 180 22 120 30 Z\"/><path class=\"ln\" d=\"M120 30 C60 22 22 66 24 118 C26 160 62 172 92 166 M148 166 C178 172 214 160 216 118 C218 66 180 22 120 30\"/><path class=\"ln thin\" d=\"M120 32 V72\"/><path class=\"mut thin\" d=\"M114 80 C104 72 92 78 96 94 C100 104 112 106 117 110 L117 84 Z M126 80 C136 72 148 78 144 94 C140 104 128 106 123 110 L123 84 Z\"/><path class=\"fp\" d=\"M100 168 C102 190 104 214 108 246 L132 246 C136 214 138 190 140 168\"/><path class=\"ln\" d=\"M100 168 C102 190 104 214 108 246 M140 168 C138 190 136 214 132 246\"/><ellipse class=\"fp\" cx=\"66\" cy=\"208\" rx=\"36\" ry=\"24\"/><ellipse class=\"ln\" cx=\"66\" cy=\"208\" rx=\"36\" ry=\"24\"/><ellipse class=\"fp\" cx=\"174\" cy=\"208\" rx=\"36\" ry=\"24\"/><ellipse class=\"ln\" cx=\"174\" cy=\"208\" rx=\"36\" ry=\"24\"/><circle class=\"fbad\" cx=\"165\" cy=\"112\" r=\"12\"/><circle class=\"bad\" cx=\"165\" cy=\"112\" r=\"12\"/><text x=\"165\" y=\"116.5\" text-anchor=\"middle\" class=\"b\">1</text><circle class=\"fbad\" cx=\"136\" cy=\"134\" r=\"12\"/><circle class=\"bad\" cx=\"136\" cy=\"134\" r=\"12\"/><text x=\"136\" y=\"138.5\" text-anchor=\"middle\" class=\"b\">2</text><circle class=\"fbad\" cx=\"120\" cy=\"198\" r=\"12\"/><circle class=\"bad\" cx=\"120\" cy=\"198\" r=\"12\"/><text x=\"120\" y=\"202.5\" text-anchor=\"middle\" class=\"b\">3</text><circle class=\"fbad\" cx=\"174\" cy=\"208\" r=\"12\"/><circle class=\"bad\" cx=\"174\" cy=\"208\" r=\"12\"/><text x=\"174\" y=\"212.5\" text-anchor=\"middle\" class=\"b\">4</text><circle class=\"fwarn\" cx=\"54\" cy=\"72\" r=\"12\"/><circle class=\"warn\" cx=\"54\" cy=\"72\" r=\"12\"/><text x=\"54\" y=\"76.5\" text-anchor=\"middle\" class=\"b\">5</text><text x=\"236\" y=\"28\" text-anchor=\"start\" class=\"b tbad\">Tief: Bluthochdruck</text><text x=\"236\" y=\"50\" text-anchor=\"start\">1  Stammganglien</text><text x=\"236\" y=\"70\" text-anchor=\"start\">2  Thalamus</text><text x=\"236\" y=\"90\" text-anchor=\"start\">3  Brücke (Pons)</text><text x=\"236\" y=\"110\" text-anchor=\"start\">4  Kleinhirn</text><text x=\"236\" y=\"148\" text-anchor=\"start\" class=\"b twarn\">Lobär: nahe der Rinde</text><text x=\"236\" y=\"170\" text-anchor=\"start\">5  Hirnlappen</text><text x=\"236\" y=\"190\" text-anchor=\"start\" class=\"sm\">im Alter oft Amyloid,</text><text x=\"236\" y=\"205\" text-anchor=\"start\" class=\"sm\">bei Jungen Gefäß-</text><text x=\"236\" y=\"220\" text-anchor=\"start\" class=\"sm\">fehlbildung suchen</text><text x=\"120\" y=\"268\" text-anchor=\"middle\" class=\"sm tmut\">Gehirn von vorn, vereinfacht</text></svg>"}
  ],
  notes: {
    'Hirnparenchym': 'Das eigentliche Hirngewebe aus Nervenzellen und Fasern, im Gegensatz zu Hirnhäuten und Liquorräumen.',
    'Ventrikeleinbruch': 'Das Blut bricht in die Hirnkammern durch. Es kann den Abfluss des Nervenwassers verstopfen, dann steigt der Hirndruck. Verschlechtert die Prognose.',
    'Hypertensive Mikroangiopathie': 'Jahrelanger Bluthochdruck macht die kleinen tiefen Hirnarterien brüchig, bis eine reißt. Darum ist gute Blutdruckeinstellung die beste Vorbeugung.',
    'loco typico': 'Lateinisch „am typischen Ort“. Gemeint sind Stammganglien, Thalamus, Brücke und Kleinhirn. Liegt die Blutung woanders, sucht man eine andere Ursache.',
    'Zerebrale Amyloidangiopathie': 'Eiweiß (Amyloid) lagert sich im Alter in die Wände der Gefäße nahe der Hirnrinde ein und macht sie brüchig. Blutungen kommen oft wieder, darum ist man mit Blutverdünnern vorsichtig.',
    'lobäre (kortexnahe)': 'In einem Hirnlappen, nahe an der Hirnrinde. Diese Lage spricht bei Älteren für Amyloidangiopathie, bei Jüngeren für eine Gefäßfehlbildung.',
    'Kavernom': 'Knäuel aus erweiterten, dünnwandigen kleinen Gefäßen, wie eine Himbeere. Im MRT gut zu sehen, in der Angiographie oft unsichtbar. Blutet manchmal, kann Anfälle auslösen.',
    'durale Fistel': 'Krankhafte Kurzschlussverbindung zwischen Arterien und Venen in der harten Hirnhaut. Manche Patienten hören ein pulsierendes Ohrgeräusch.',
    'Verschlusshydrozephalus': 'Blut oder Schwellung verstopft den Liquorabfluss, die Hirnkammern dehnen sich aus. Lebensgefahr in Stunden, Hilfe bringt ein Schlauch in die Hirnkammer.',
    'Miosis': 'Enge Pupillen. Bei einer Blutung in der Brücke sind sie stecknadelkopfklein, weil die Sympathikusbahn unterbrochen ist. Dasselbe Bild macht eine Opioidvergiftung.',
    'Hämatomwachstum': 'In den ersten Stunden blutet es oft weiter, und jeder Milliliter verschlechtert die Prognose. Darum so früh Blutdruck senken und Gerinnung normalisieren.',
    'hyperdens': 'Heller als das normale Gewebe im CT. Frisches Blut ist hyperdens, ein Infarkt nach Stunden hypodens (dunkler).',
    'Spot Sign': 'Kleiner heller Punkt im Hämatom in der CT-Angiographie. Dort tritt gerade Kontrastmittel aus, die Blutung ist also noch aktiv.',
    'infratentoriell': 'Unterhalb des Kleinhirnzelts, also in Kleinhirn oder Hirnstamm. Dort ist wenig Platz, schon kleine Blutungen sind gefährlich.',
    'Supratentorielle': 'Oberhalb des Kleinhirnzelts, also im Großhirn. Hier ist mehr Platz, eine Operation bringt nur in ausgewählten Fällen einen Vorteil.',
    'nicht unter ca. 110 mmHg, Abfall nicht zu abrupt': 'Zu starke Senkung schadet der Durchblutung von Gehirn und Nieren. Darum in der ersten Stunde ruhig und kontrolliert senken, mit engmaschiger Messung.',
    'Urapidil': 'Blutdrucksenker als Spritze, der die Gefäße im Körper weitet, ohne den Hirndruck zu erhöhen. In deutschen Notaufnahmen das Standardmittel in dieser Situation.',
    'Perfusor': 'Spritzenpumpe, die ein Medikament langsam und genau über Stunden in die Vene gibt. Name eines Geräts, auf Station das übliche Wort: „Urapidil läuft über Perfusor.“',
    'steigern den Hirndruck': 'Nitrate weiten auch die Hirngefäße. Mehr Blut im starren Schädel heißt höherer Druck. Deshalb sind sie hier ungeeignet.',
    'intermittierende pneumatische Kompression': 'Manschetten an den Beinen pumpen sich abwechselnd auf und leeren die Venen. Beugt Thrombosen vor, ohne die Blutung zu verstärken.',
    'Antagonisierung': 'Die Wirkung eines Gerinnungshemmers wird mit einem Gegenmittel aufgehoben. Bei einer Hirnblutung zählt jede Minute, darum nicht erst auf alle Laborwerte warten.',
    'Idarucizumab': 'Antikörperstück, das Dabigatran im Blut bindet und in Minuten unwirksam macht. Wirkt nur gegen Dabigatran, nicht gegen Apixaban oder Rivaroxaban.',
    'Andexanet alfa': 'Eine Art „Köder“: Es sieht aus wie der Gerinnungsfaktor Xa und fängt die Hemmer ab. Teuer und mit Thromboserisiko verbunden. Der Vertrieb in Deutschland endet am 1.1.2027, darum PPSB.',
    'Protamin': 'Gegenmittel zu Heparin, das es im Blut bindet. Wirkt voll bei unfraktioniertem, nur teilweise bei niedermolekularem Heparin.',
    'keine Thrombozytentransfusion': 'Klingt logisch, war in einer Studie bei Hirnblutung unter Plättchenhemmern aber schädlich. Nur wenn direkt operiert wird, erwägt man sie.',
    'Vorhofohrverschluss': 'Ein Schirmchen verschließt über einen Katheter die Aussackung am linken Vorhof, in der sich bei Vorhofflimmern Gerinnsel bilden. Eine Möglichkeit, wenn dauerhafte Blutverdünnung zu gefährlich ist.',
    'AVM': 'Arteriovenöse Malformation: angeborenes Gefäßknäuel, in dem Arterien ohne Kapillaren direkt in Venen übergehen. Der hohe Druck kann die Venen reißen lassen. Typische Ursache bei jungen Patienten.',
    'DSA': 'Digitale Subtraktionsangiographie: Kontrastmittel über einen Katheter direkt in die Hirnarterien, der Computer blendet den Knochen aus. Genaueste Gefäßdarstellung, aber mit kleinem Schlaganfallrisiko.',
    'FFP': 'Fresh Frozen Plasma, gefrorenes Frischplasma mit allen Gerinnungsfaktoren. Muss aufgetaut werden und braucht viel Volumen, darum hier schlechter als PPSB.',
    'ICH': 'Intracerebral Hemorrhage, englisch für intrazerebrale Blutung. Der ICH-Score (0–6 Punkte) schätzt die Sterblichkeit, darf aber nicht allein über einen Therapieabbruch entscheiden.',
    'IE': 'Internationale Einheit: Maß für die Wirkung statt für das Gewicht, zum Beispiel bei Gerinnungsfaktoren, Heparin und Insulin. Im Klinikalltag nie mit Milligramm verwechseln.',
    'hypertone NaCl-Lösung': 'Kochsalzlösung mit mehr Salz als im Blut. Sie zieht Wasser aus dem geschwollenen Gehirn in die Gefäße. Natrium regelmäßig kontrollieren.',
    'PPSB': 'Konzentrat der Gerinnungsfaktoren II, VII, IX und X. Genau diese fehlen unter Phenprocoumon. Wirkt in Minuten, das Vitamin K hält den Effekt danach aufrecht.',
    'SWI': 'Suszeptibilitätsgewichtetes MRT: sehr empfindlich für Eisen aus altem und neuem Blut. Zeigt auch winzige frühere Blutungen als schwarze Punkte.',
    'Rekombinanter Faktor VIIa': 'Künstlich hergestellter Gerinnungsfaktor 7a. Bremst zwar das Wachstum der Blutung, verbesserte in Studien aber nicht das Ergebnis und verursachte Gerinnsel. Darum keine Empfehlung.',
    'Ziel-INR': 'Der Gerinnungswert, den man erreichen will. Hier unter 1,3, also fast normal (normal etwa 1), damit die Blutung nicht weiterwächst. Kurz nach der Gabe und nach einigen Stunden erneut messen.',
    'VP-Shunt': 'Ventrikulo-peritonealer Shunt: dauerhafter Schlauch unter der Haut von der Hirnkammer in die Bauchhöhle, wenn der Liquor langfristig nicht abfließt.',
    'pCO₂': 'Kohlendioxid-Druck im Blut, normal 35–45 mmHg. Tiefer CO₂-Wert verengt die Hirngefäße und senkt kurz den Druck, vermindert aber auch die Durchblutung. Nur zur Überbrückung.',
    'rFVIIa': 'Rekombinanter aktivierter Faktor VII (Gerinnungsfaktor aus dem Labor). Bei spontaner Hirnblutung ohne Nutzen und mit Thromboserisiko, deshalb nicht geben.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (100 mg/Tag) hemmt sie die Blutplättchen und beugt Gerinnseln vor, hoch dosiert (500–1000 mg) wirkt sie gegen Schmerzen und Fieber.',
    'BB': 'Blutbild: Zahl der roten und weißen Blutzellen und der Blutplättchen. Zeigt zum Beispiel Blutarmut, Entzündung oder zu wenige Thrombozyten (Blutungsgefahr).',
    'BZ': 'Blutzucker. Am Bett in Sekunden mit einem Tropfen Blut messbar. Bei jeder akuten neurologischen Störung zuerst messen, weil eine Unterzuckerung fast alles nachahmen kann und sofort behandelbar ist.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder. Am Kopf dauert sie nur Minuten und zeigt frisches Blut sofort (hell). Darum ist sie im neurologischen Notfall meist das erste Bild.',
    'DOAK': 'Direkte orale Antikoagulanzien (Apixaban, Rivaroxaban, Edoxaban, Dabigatran): Gerinnungshemmer als Tablette mit fester Dosis. Der INR-Wert zeigt ihre Wirkung nicht zuverlässig, darum immer nach der letzten Einnahme fragen.',
    'GCS': 'Glasgow Coma Scale: Punkteskala für die Wachheit, 3 (tief bewusstlos) bis 15 (wach). Man addiert Augenöffnen, Sprechen und Bewegung. Bei 8 oder weniger sind die Schutzreflexe unsicher.',
    'ICB': 'Intrazerebrale Blutung: Blutung direkt in das Hirngewebe, meist durch langjährigen Bluthochdruck. Sieht klinisch wie ein Infarkt aus, nur das CT trennt beide sicher.',
    'ICP': 'Intracranial Pressure, Druck im Schädelinneren (Hirndruck). Normal etwa 5–15 mmHg, ab etwa 20–22 mmHg wird behandelt.',
    'INR': 'International Normalized Ratio: standardisierter Gerinnungswert. Normal etwa 1, unter Phenprocoumon (Marcumar) meist Ziel 2–3. Je höher, desto langsamer gerinnt das Blut.',
    'KM': 'Kontrastmittel: wird in die Vene gespritzt und macht Gefäße oder entzündetes Gewebe sichtbar. Vorher nach Allergie und Nierenfunktion fragen.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder mit Magnetfeld, ohne Röntgenstrahlen. Zeigt Hirngewebe viel genauer als das CT, dauert aber länger. Vorher nach Herzschrittmacher und Metall im Körper fragen.',
    'NMH': 'Niedermolekulares Heparin (z. B. Enoxaparin): Gerinnungshemmer als Spritze unter die Haut. Niedrig dosiert zur Vorbeugung, hoch und nach Gewicht dosiert zur Behandlung einer Thrombose. Vorsicht bei Nierenschwäche.',
    'SAB': 'Subarachnoidalblutung: Blutung in den Raum mit Nervenwasser um das Gehirn, meist durch ein geplatztes Aneurysma. Leitsymptom ist der schlagartige Vernichtungskopfschmerz.',
    'aPTT': 'Aktivierte partielle Thromboplastinzeit: Gerinnungstest, mit dem man vor allem unfraktioniertes Heparin steuert. Verlängert heißt: Das Blut gerinnt langsamer.',
    'ABCDE': 'Reihenfolge der Notfalluntersuchung: Atemweg (Airway), Atmung (Breathing), Kreislauf (Circulation), Bewusstsein (Disability), Entkleiden und Umgebung (Exposure). Man behandelt zuerst, was zuerst tötet.',
    'NIHSS': 'National Institutes of Health Stroke Scale: Punkteskala von 0 (kein Ausfall) bis 42 (schwerster). Sie wird auch bei Blutungen benutzt, um den Verlauf zu vergleichen.',
    'Einklemmung': 'Der Hirndruck presst Hirngewebe durch eine enge Öffnung im Schädel und drückt auf den Hirnstamm. Zeichen: Bewusstlosigkeit, einseitig weite starre Pupille, Atemstörung. Lebensgefahr in Minuten.',
    'Cushing-Reflex': 'Bei stark erhöhtem Hirndruck steigt der Blutdruck, der Puls wird langsam und die Atmung unregelmäßig. Ein spätes Warnzeichen vor der Einklemmung.',
    'Anti-Xa-Aktivität': 'Labortest, der die Wirkung von Apixaban, Rivaroxaban, Edoxaban oder Heparin misst. Er muss auf das Medikament geeicht sein. In lebensbedrohlicher Lage wartet man nicht auf das Ergebnis.',
    'Transfusionsgesetz': 'Deutsches Gesetz für Blutprodukte. PPSB wird aus Blutplasma hergestellt, darum muss jede Packung mit Chargennummer dem Patienten zugeordnet werden können.',
    'Mannitol': 'Zuckeralkohol als Infusion. Er zieht Wasser aus dem Gehirn ins Blut und senkt so für einige Stunden den Hirndruck. Wirkt entwässernd, darum Nierenwerte, Natrium und Osmolalität kontrollieren.',
    'Levetiracetam': 'Mittel gegen epileptische Anfälle, auch als Infusion verfügbar, mit wenigen Wechselwirkungen. Bei Nierenschwäche Dosis senken; kann reizbar oder müde machen.',
    'externe Ventrikeldrainage': 'Dünner Schlauch, den die Neurochirurgie durch ein kleines Loch im Schädel in die Hirnkammer legt. Er leitet Nervenwasser ab und misst den Hirndruck. Größte Gefahr ist eine Infektion.'
  },
  flashcards: [
    { q: 'Was ist die häufigste Ursache der intrazerebralen Blutung (ICB)?', a: 'Arterielle Hypertonie (hypertensive Mikroangiopathie).' },
    { q: 'Wo liegt eine hypertensive Hirnblutung typischerweise?', a: 'Stammganglien/Putamen („loco typico“), Thalamus, Pons, Kleinhirn.' },
    { q: 'Wo liegt eine Hirnblutung bei Amyloidangiopathie typischerweise, und wen trifft sie?', a: 'Lobär, kortexnah, beim älteren Menschen.' },
    { q: 'Welches Blutdruckziel gilt bei akuter intrazerebraler Blutung (ICB)?', a: 'Systolisch ≤ 140 mmHg (möglichst innerhalb von 2 h, aber nicht zu abrupt).' },
    { q: 'Welche Blutdrucksenker meiden Sie bei intrazerebraler Blutung (ICB), und warum?', a: 'Nitrate (Vasodilatation → Hirndruck ↑).' },
    { q: 'Antagonisierung: Wie heben Sie die Wirkung von Phenprocoumon bei einer Hirnblutung auf?', a: 'PPSB (mindestens 30 IE/kg) + Vitamin K 10 mg i.v., Ziel-INR < 1,3.' },
    { q: 'Welches Gegenmittel geben Sie bei einer Hirnblutung unter Dabigatran?', a: 'Idarucizumab 5 g i.v.' },
    { q: 'Welche intrazerebrale Blutung wird dringend operiert?', a: 'Raumfordernde Kleinhirnblutung (> 15 ml bzw. etwa 3 cm, Hirnstammkompression, Hydrozephalus).' },
    { q: 'Was bedeutet das „Spot Sign“ in der CT-Angiographie bei Hirnblutung?', a: 'Kontrastmittelaustritt im Hämatom → hohes Risiko für Hämatomwachstum.' },
    { q: 'Eine Hirnblutung bricht in die Ventrikel ein, es entsteht ein Verschlusshydrozephalus. Wie behandeln Sie?', a: 'Externe Ventrikeldrainage.' },
    { q: 'Warum senkt man den Blutdruck bei der Hirnblutung (ICB) früh, beim Infarkt aber nicht?', a: 'Bei der ICB fördert hoher Druck das Hämatomwachstum; beim Infarkt braucht die Penumbra den Druck.' },
    { q: 'Welche Grenzen gelten für die Blutdrucksenkung bei intrazerebraler Blutung (ICB)?', a: 'Nicht unter 110 mmHg systolisch und nicht mehr als 90 mmHg Senkung.' },
    { q: 'Welches Gegenmittel geben Sie in welcher Dosis bei einer Hirnblutung unter Edoxaban?', a: 'PPSB 50 IE/kg i. v.' },
    { q: 'Warum gibt man bei einer Blutung unter Phenprocoumon Vitamin K zusätzlich zu PPSB?', a: 'PPSB wirkt sofort, aber nur Stunden; mit Vitamin K bildet die Leber wieder eigene Gerinnungsfaktoren.' },
    { q: 'Was sind die Leitzeichen einer Kleinhirnblutung?', a: 'Plötzlich Schwindel, Erbrechen, Stand- und Gangataxie, oft ohne Lähmung.' },
    { q: 'Wie schätzen Sie das Volumen einer Hirnblutung im CT?', a: 'Länge × Breite × Höhe (cm) geteilt durch 2 = ml.' },
    { q: 'Ein Patient mit Hirnblutung trübt ein, eine Pupille wird weit. Was tun Sie?', a: 'Einklemmung: Atemweg sichern, Oberkörper 30°, Osmotherapie, sofort CT und Neurochirurgie.' },
    { q: 'Wann darf man nach einer Hirnblutung frühestens wieder antikoagulieren?', a: 'Etwa 4–8 Wochen nach der Blutung, bei klarer Indikation und gut eingestelltem Blutdruck (Teamentscheidung).' }
  ],

  pruefung: [
    { q: 'Ein 72-jähriger Patient unter Apixaban mit plötzlicher Hemiparese, RR 210/115 mmHg. Das CT zeigt eine Stammganglienblutung. Wie gehen Sie vor?', a: 'Es handelt sich um eine intrazerebrale Blutung unter Faktor-Xa-Hemmer. Ich nehme den Patienten auf die Stroke Unit oder Intensivstation, sichere die Atemwege bei Vigilanzminderung und setze das Apixaban ab. Ich senke den Blutdruck frühzeitig mit Urapidil auf systolisch unter 140 mmHg, aber nicht abrupt. Die Gerinnung antagonisiere ich mit PPSB 50 IE/kg, nachdem ich die letzte Einnahme erfragt habe; ich beachte das Thromboserisiko und entscheide mit dem Oberarzt. Andexanet alfa wird in Deutschland ab 1.1.2027 nicht mehr vertrieben. Mit einer CT-Kontrolle prüfe ich das Hämatomwachstum, und bei Hydrozephalus oder Verschlechterung ziehe ich die Neurochirurgie hinzu.' },
    { q: 'Wie unterscheiden Sie eine hypertensive Blutung von einer Amyloidangiopathie-Blutung?', a: 'Die hypertensive Blutung liegt typischerweise tief, also in den Stammganglien, im Thalamus, in der Pons oder im Kleinhirn, und tritt bei langjähriger Hypertonie auf. Die Amyloidangiopathie verursacht lobäre, kortexnahe Blutungen bei älteren Menschen, oft rezidivierend. Im MRT mit blutungssensitiven Sequenzen finden sich bei der Amyloidangiopathie zusätzlich kortikale Mikroblutungen und eine kortikale Siderose. Das ist wichtig für die Frage, ob später wieder antikoaguliert werden kann.' },
    { q: 'Welche Indikationen zur Operation einer ICB kennen Sie?', a: 'Die Operation ist eine Einzelfallentscheidung. Eindeutig ist sie bei einer raumfordernden Kleinhirnblutung mit Kompression des Hirnstamms oder des vierten Ventrikels und bei Verschlusshydrozephalus, hier ist eine Ventrikeldrainage beziehungsweise Hämatomausräumung nötig. Bei supratentoriellen, oberflächennahen Blutungen mit klinischer Verschlechterung kann eine Ausräumung erwogen werden, minimal-invasive Verfahren sind in Studien vielversprechend. Thalamus- und Hirnstammblutungen sowie ausgedehnte Blutungen mit infauster Prognose werden nicht operiert.' },
    { q: 'Warum senken Sie bei der Hirnblutung den Blutdruck, beim Hirninfarkt aber meist nicht?', a: 'Bei der Hirnblutung ist ein Gefäß gerissen, und in den ersten Stunden wächst das Hämatom oft weiter. Hoher Blutdruck fördert dieses Wachstum, deshalb senke ich systolisch auf höchstens 140 mmHg, möglichst innerhalb von zwei Stunden. Dabei gehe ich nicht unter 110 mmHg und senke nicht um mehr als 90 mmHg. Beim Infarkt ist das Gefäß verschlossen, und die Penumbra lebt nur noch vom Druck in den Umgehungsgefäßen. Dort senke ich ohne Lyse erst über 220/120 mmHg, vor einer Lyse unter 185/110 mmHg.' },
    { q: 'Eine Patientin mit Phenprocoumon (INR 3,1) hat eine Hirnblutung. Wie stellen Sie die Gerinnung wieder her?', a: 'Ich setze Phenprocoumon ab und gebe sofort PPSB intravenös, mindestens 30 Internationale Einheiten pro Kilogramm, dazu 10 mg Vitamin K langsam intravenös. PPSB enthält die fehlenden Faktoren II, VII, IX und X und wirkt in Minuten. Vitamin K braucht Stunden, hält die Wirkung aber aufrecht. Kurz nach der Gabe kontrolliere ich den INR, Ziel ist ein Wert unter 1,3, und wiederhole die Messung nach einigen Stunden. Frischplasma ist schlechter, weil es aufgetaut werden muss und viel Volumen braucht. Ich achte auf Thrombosen und dokumentiere die Chargennummer.' }
  ],

  mcqs: [
    { q: 'Welche Maßnahme ist bei spontaner ICB unter ASS empfohlen?', options: ['Thrombozytentransfusion', 'Rekombinanter Faktor VIIa', 'Blutdrucksenkung auf systolisch < 140 mmHg', 'Dexamethason zur Ödemtherapie'], answer: 2, explain: 'C richtig: frühe RR-Senkung ist Standard. A falsch: Plättchentransfusion verschlechterte in Studien das Outcome. B falsch: rFVIIa wird bei spontaner ICB nicht empfohlen. D falsch: Glucocorticoide sind bei ICB nicht wirksam und erhöhen Komplikationen.' },
    { q: 'Ein 68-Jähriger erbricht plötzlich, hat Hinterkopfschmerz und kann nicht stehen. Keine Lähmung. Was ist der nächste Schritt?', options: ['Sofort Nativ-CT des Kopfes', 'Lagerungsmanöver und Entlassung', 'Stuhlprobe bei Gastroenteritis', 'Metoclopramid und Wiedervorstellung morgen'], answer: 0, explain: 'A richtig: Verdacht auf Kleinhirnblutung, die in Stunden den Hirnstamm einklemmen kann. B falsch: Lagerungsschwindel dauert Sekunden und macht keinen neuen Kopfschmerz mit Standunfähigkeit. C falsch: Durchfall und Fieber fehlen, die Ataxie wäre nicht erklärt. D falsch: lebensgefährlicher Zeitverlust. Merkhilfe: Kann er nicht stehen, muss er ins CT.' },
    { q: 'Eine 79-Jährige unter Dabigatran hat eine Thalamusblutung. Welches Gegenmittel ist gezielt wirksam?', options: ['Vitamin K', 'Protamin', 'Andexanet alfa', 'Idarucizumab 5 g i. v.'], answer: 3, explain: 'D richtig: Der Antikörper bindet Dabigatran in Minuten. A falsch: Vitamin K hilft nur bei Vitamin-K-Antagonisten. B falsch: Protamin bindet Heparin. C falsch: Andexanet fängt Faktor-Xa-Hemmer ab, Dabigatran hemmt Thrombin. Merkhilfe: IDArucizumab gegen DAbigatran.' },
    { q: 'Eine 81-Jährige ohne Hochdruck hat eine kortexnahe Blutung im Okzipitallappen, im MRT viele kortikale Mikroblutungen. Wahrscheinlichste Ursache?', options: ['Hypertensive Mikroangiopathie', 'Geplatztes Aneurysma', 'Zerebrale Amyloidangiopathie', 'Sinusvenenthrombose'], answer: 2, explain: 'C richtig: Alter, lobäre Lage und kortikale Mikroblutungen passen zusammen. A falsch: Sie blutet typischerweise tief, zum Beispiel in den Stammganglien. B falsch: Das Blut läge vor allem im Subarachnoidalraum. D falsch: Sie betrifft eher jüngere Menschen mit Kopfschmerz über Tage. Merkhilfe: Alt und außen = Amyloid.' },
    { q: 'Ein Patient mit Stammganglienblutung kommt mit 230/120 mmHg. Welche Senkung in den ersten Stunden ist passend?', options: ['Gar nicht senken, das Gehirn braucht Druck', 'Auf etwa 140 mmHg systolisch, nicht mehr als 90 mmHg Abfall', 'In 10 Minuten auf 100 mmHg', 'Mit Nitroglycerin auf 160 mmHg'], answer: 1, explain: 'B richtig: 230 minus 90 ergibt genau 140 mmHg, das Ziel der deutschen Leitlinie. A falsch: Das gilt für den Infarkt ohne Lyse. C falsch: Unter 110 mmHg drohen Schäden an Gehirn und Nieren. D falsch: Nitrate erhöhen den Hirndruck. Merkhilfe: 140 anstreben, 110 nie unterschreiten, 90 höchstens abziehen.' },
    { q: 'Welche Hirnblutung ist am ehesten eine dringende Operationsindikation?', options: ['Thalamusblutung von 8 ml, wach', 'Ponsblutung mit Koma', 'Kleinhirnblutung von 20 ml, zunehmend schläfrig', 'Stammganglienblutung von 10 ml, stabil'], answer: 2, explain: 'C richtig: In der engen hinteren Schädelgrube drohen Hirnstammkompression und Verschlusshydrozephalus. A falsch: Der Zugang zum Thalamus schadet mehr, als er nützt. B falsch: Hirnstammblutungen werden nicht ausgeräumt. D falsch: Kleine, stabile, tiefe Blutungen behandelt man konservativ. Merkhilfe: Kleinhirn, kleiner Raum, schnelle Hilfe.' }
  ],
  fall: {
    titel: 'Lähmung im Garten unter Apixaban',
    grund: 'Frau K., 74 Jahre, wird um 11:10 Uhr mit dem Rettungswagen gebracht: seit 10:30 Uhr rechte Seite schwach, Kopfschmerz, einmal erbrochen.',
    anamnese: 'Frau K. spricht undeutlich, der Sohn hilft. „Wann hat es begonnen?“ – um 10:30 Uhr beim Blumengießen, das Bein gab nach. „Wird es schlimmer?“ – ja, der Arm war zuerst nur ungeschickt. „Welche Medikamente?“ – Apixaban wegen Vorhofflimmern, Bisoprolol, Amlodipin. „Letzte Apixaban-Tablette?“ – heute 8 Uhr, 5 mg. „Ist sie gestürzt?“ – sie sank ins Gras, kein Kopfaufprall. „Blutdruck zu Hause?“ – oft über 170, Amlodipin hat sie wegen dicker Beine weggelassen. Keine Drogen, wenig Alkohol. Patientenverfügung liegt zu Hause, der Sohn holt sie.',
    befunde: 'GCS 14 (Augen öffnet sie auf Ansprache). Pupillen gleich groß, reagieren prompt. Blutdruck 212/110 mmHg, Puls 78/min unregelmäßig, SpO₂ 96 %, Temperatur 36,7 °C, Blutzucker 141 mg/dl. Mundwinkel rechts hängt, Dysarthrie, rechter Arm und rechtes Bein fallen ab. NIHSS 11. Gewicht 70 kg. Keine Kopfwunde.',
    diagnostik: 'Nativ-CT um 11:28 Uhr: helle Blutung in den linken Stammganglien, 4 × 3 × 3 cm, also etwa 18 ml. Kein Ventrikeleinbruch, Mittellinie nicht verschoben. CT-Angiographie: Spot Sign, kein Aneurysma. Labor: Hb 13,1 g/dl, Thrombozyten 210/nl, INR 1,2, Kreatinin 0,9 mg/dl, Anti-Xa-Aktivität für Apixaban deutlich erhöht.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 74 Jahre, vorstellen, die sich mit einer seit 10:30 Uhr zunehmenden Halbseitenschwäche rechts, Kopfschmerz und Erbrechen vorgestellt hat. Bekannt sind eine arterielle Hypertonie und Vorhofflimmern, sie nahm um 8 Uhr Apixaban. Bei Aufnahme war sie leicht schläfrig, der Blutdruck betrug 212/110 mmHg, der NIHSS 11. Im CT zeigte sich eine Stammganglienblutung links von etwa 18 Millilitern mit Spot Sign, ohne Ventrikeleinbruch. Es handelt sich um eine hypertensive intrazerebrale Blutung unter Faktor-Xa-Hemmer. Wir senken den Blutdruck, geben PPSB und nehmen sie auf die Stroke Unit auf.',
      diagnose: 'Intrazerebrale Blutung in den linken Stammganglien bei unzureichend behandelter Hypertonie und Therapie mit Apixaban.',
      ddx: 'Hirninfarkt (im CT Blut, keine reine Ischämie); Subarachnoidalblutung (kein Vernichtungskopfschmerz, kein Blut in den Furchen); Subduralhämatom (kein Trauma, keine Sichel); Amyloidangiopathie (Blutung liegt tief, nicht lobär); Hypoglykämie (Blutzucker 141 mg/dl).',
      vorgehen: 'Befund → Interpretation: Halbseitenlähmung mit Kopfschmerz und Erbrechen kann Infarkt oder Blutung sein, deshalb zuerst CT. Das Spot Sign zeigt, dass es weiterblutet. Noch im CT-Raum rufen Sie den Oberarzt an. Die Pflege zieht Urapidil auf und misst alle 5 Minuten. PPSB bestellen Sie sofort, weil die letzte Tablette erst drei Stunden her ist; auf den Spiegel warten Sie nicht. Der normale INR beruhigt nicht. Die Neurochirurgie sieht die Bilder: tiefe Lage, wach, keine Operation. Dokumentiert werden Beginn, letzte Einnahme, GCS, Pupillen, Volumen, Blutdruckverlauf und Chargennummer. Neues CT bei jedem GCS-Abfall.',
      therapie: 'Urapidil 10 mg i. v., zweimal wiederholt, dann Perfusor: 138 mmHg nach 60 Minuten, also 74 mmHg weniger und damit unter der Höchstgrenze von 90 mmHg. PPSB 50 IE/kg × 70 kg = 3500 IE i. v.; Andexanet alfa nach Rücksprache nicht, wegen des Thromboserisikos. Apixaban pausieren. Oberkörper 30°, Paracetamol 1 g, nüchtern bis zum Schlucktest, pneumatische Kompression der Beine. Kontroll-CT nach 6 Stunden: 20 ml, stabil. Ab Tag 2 Enoxaparin 40 mg s. c. zur Vorbeugung. Blutdruck oral mit Ramipril statt Amlodipin (Ödeme waren der Grund für das Weglassen). Rehabilitation. Arztbrief: Apixaban nicht eigenständig wieder beginnen; Entscheidung nach 4–8 Wochen durch Neurologie und Kardiologie, Alternative Vorhofohrverschluss.'
    }
  }
});
