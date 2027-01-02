STUDY_CONTENT.add({
  units: ['bildgebung'],
  title: 'Röntgen, CT und MRT',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'Strahlenschutzgesetz (StrlSchG 2017, in Kraft seit 31. 12. 2018)',
    'Strahlenschutzverordnung (StrlSchV 2018)',
    'ESUR Guidelines on Contrast Agents (Version 10, 2018) und ESUR-Empfehlung Post-Contrast Acute Kidney Injury (2018)',
    'ESUR-Leitlinie Überempfindlichkeitsreaktionen auf Kontrastmittel, Teil 1 und 2 (Contrast Media Safety Committee 2025)',
    'ETA-Leitlinie Schilddrüse und jodhaltige Kontrastmittel (European Thyroid Association 2021)',
    'DDG-Praxisempfehlung Diabetes im Krankenhaus (2025)',
    'S2k-Leitlinie Venenthrombose und Lungenembolie (AWMF 065-002, 2023) – für den Übungsfall',
    'EMA-Bewertung gadoliniumhaltiger Kontrastmittel (2017)',
    'S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung (DGU, AWMF 187-023, 2022)'
  ],
  sources: ['Amboss-Zusammenfassung S. 571–579 und 584–585', 'Lehrbuch KP Medizin S. 99–102, 187, 248 und 303–311', 'Radiologie und Strahlenschutz S. 1–5, 21–30 und 45–54 (Prüfungsbilder)', 'Innere Medizin in Frage und Antwort S. 89 und 131 (Befundbeschreibung)', '444 S. 734–757 (Bildbeispiele: Ileus, freie Luft, Hiatushernie, Leberherde, Divertikulitis)', '444 S. 794–795 (Prüfungsfragen Bildgebung, Strahlenschutz)'],
  lecture: [
    { h: '1. Einführung', html: `<p>23 Uhr, Notaufnahme: Ein Mann hat plötzlich Brustschmerz und Atemnot. Röntgen, CT oder Ultraschall? Mit Kontrastmittel? Und was, wenn seine Nieren schlecht sind? Diese Entscheidungen bereiten Sie als Assistenzarzt vor.</p>
<ul><li><b>Bildgebung</b> macht sichtbar, was die Hand nicht tastet.</li>
<li><b>Warum nicht einfach immer CT?</b> Es belastet mit Strahlung, oft mit Jod, und findet harmlose Zufallsbefunde, die neue Untersuchungen auslösen.</li></ul>
<p>Die genaue Befundung der Lunge steht im Thema Röntgen-Thorax, Grenzwerte im Thema Strahlenschutz.</p>
<p class="kt"><b>Merke:</b> Erst die klinische Frage, dann das Verfahren. Reicht Ultraschall, braucht der Patient keine Strahlung.</p>` },
    { h: '2. Grundlagen', html: `<table><tr><th>Verfahren</th><th>Prinzip</th><th>Hell heißt</th><th>Stark bei</th><th>Schwach bei</th></tr>
<tr><td><b>Röntgen</b></td><td>Strahlen werden je nach Dichte geschluckt</td><td>Verschattung</td><td>Knochen, Lunge, freie Luft</td><td>Weichteile</td></tr>
<tr><td><b>CT</b></td><td>Röntgenröhre kreist, Computer rechnet Schichten</td><td>hyperdens</td><td>Notfall, Blutung, Lunge, Knochen, Gefäße</td><td>Strahlung; Rückenmark, Knorpel</td></tr>
<tr><td><b>MRT</b></td><td>Magnetfeld und Radiowellen regen Wasserstoffkerne an</td><td>hyperintens</td><td>Gehirn, Rückenmark, Gelenke, Leber</td><td>dauert lange; Metall, unruhige Patienten</td></tr>
<tr><td><b>Ultraschall</b></td><td>Schallwellen werden zurückgeworfen</td><td>echoreich</td><td>Galle, Niere, Schwangerschaft, freie Flüssigkeit</td><td>Luft und Knochen</td></tr></table>
<p><b>Angiographie</b> zeigt Gefäße. Bei der DSA zieht der Computer das Leerbild vom Kontrastbild ab. Ihr Vorteil: Man kann die Engstelle über denselben Katheter sofort aufdehnen.</p>
<p class="kt"><b>Merke:</b> Endungen verraten das Verfahren: Verschattung = Röntgen, -dens = CT, -intens = MRT, -echogen oder -echoreich = Ultraschall.</p>` },
    { h: '3. So entsteht das Bild', html: `<p><b>Röntgen:</b> In der Röhre prallen schnelle Elektronen auf die Anode. Sie werden abgebremst, dabei entsteht Bremsstrahlung (nur etwa 1 %, der Rest ist Wärme). Luft lässt Strahlen durch: schwarz. Knochen schluckt sie: weiß.</p>
<p><b>Warum zwei Ebenen?</b> Alles liegt im Bild übereinander. Eine Fraktur ohne Verschiebung kann von vorn unsichtbar und von der Seite deutlich sein.</p>
<p><b>CT:</b> Jeder Bildpunkt bekommt einen Dichtewert in Hounsfield-Einheiten (HE):</p>
<table><tr><th>Luft</th><th>Fett</th><th>Wasser</th><th>Weichteile</th><th>frisches Blut</th><th>Knochen</th></tr>
<tr><td>−1000</td><td>etwa −100</td><td>0</td><td>20–60</td><td>50–80</td><td>bis über 1000</td></tr></table>
<p><b>Fensterung:</b> Das Auge sieht nicht alle Graustufen. Man wählt darum das Lungen-, Weichteil- oder Knochenfenster. Die Daten bleiben gleich.</p>
<p><b>MRT:</b> Wasserstoffkerne richten sich im Magnetfeld aus. Ein Radioimpuls lenkt sie aus, beim Zurückkehren senden sie Signale. Fett und Wasser kehren verschieden schnell zurück, das ergibt T1- und T2-Bilder.</p>
<p class="kt"><b>Merke:</b> Hounsfield: Luft −1000, Wasser 0, Knochen bis über 1000. Frisches Blut ist im nativen CT hell.</p>
<p class="kt"><b>Merke:</b> T2: Wasser ist hell, also auch Ödem und Entzündung. T1: Fett und Gadolinium sind hell, Wasser ist dunkel.</p>` },
    { h: '4. Klinik: Welche Frage, welches Verfahren?', html: `<table><tr><th>Situation</th><th>Zuerst</th><th>Warum?</th></tr>
<tr><td>Sturz, Schmerz, Fehlstellung</td><td>Röntgen in zwei Ebenen</td><td>schnell, zeigt den Knochen</td></tr>
<tr><td>Oberbauchschmerz rechts</td><td>Ultraschall</td><td>zeigt Steine besser als CT</td></tr>
<tr><td>Halbseitenlähmung</td><td>Schädel-CT ohne Kontrastmittel, dann CT-Angiographie</td><td>Blutung ausschließen, bevor man Lyse gibt</td></tr>
<tr><td>Verdacht auf Lungenembolie, stabil</td><td>CT-Angiographie der Lunge</td><td>zeigt das Gerinnsel direkt</td></tr>
<tr><td>brettharter Bauch</td><td>CT mit Kontrastmittel, sonst Röntgen im Stehen</td><td>CT findet auch kleinste freie Luft und die Ursache</td></tr>
<tr><td>Schwerverletzter</td><td>eFAST, dann Ganzkörper-CT</td><td>findet in Minuten lebensgefährliche Verletzungen</td></tr>
<tr><td>Rückenschmerz mit Lähmung oder Blasenstörung</td><td>MRT als Notfall</td><td>nur sie zeigt Rückenmark und Cauda equina gut</td></tr>
<tr><td>Verdacht auf Multiple Sklerose</td><td>MRT</td><td>zeigt kleine Herde</td></tr>
<tr><td>Kind, Schwangere</td><td>Ultraschall, MRT ohne Gadolinium</td><td>keine Röntgenstrahlung</td></tr></table>
<p class="kt"><b>Merke:</b> CT = Notfall, Blut, Knochen, Lunge. MRT = Nerven, Weichteile, Gelenke, wenn Zeit ist. Ultraschall = Bauch, Kind, Schwangere.</p>
<p class="kt"><b>Merke:</b> Ein lebensrettendes CT bekommt auch eine Schwangere. Die Mutter zu retten ist der beste Schutz für das Kind.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Könnten Sie schwanger sein?“</td><td>vor jeder Röntgenstrahlung fragen, bei Zweifel β-hCG</td></tr>
<tr><td>„Haben Sie schon einmal Kontrastmittel bekommen? Was ist passiert?“</td><td>frühere Reaktion ist der wichtigste Risikofaktor; Präparat herausfinden</td></tr>
<tr><td>„Haben Sie eine Nierenkrankheit?“</td><td>eGFR, Flüssigkeit vorher</td></tr>
<tr><td>„Haben Sie Knoten oder eine Überfunktion der Schilddrüse? Ist eine Radiojodtherapie geplant?“</td><td>Jod kann eine Krise auslösen und blockiert die Therapie für Wochen</td></tr>
<tr><td>„Nehmen Sie Metformin?“</td><td>sammelt sich bei Nierenversagen an, Gefahr der Laktatazidose</td></tr>
<tr><td>„Tragen Sie einen Schrittmacher, ein Hörimplantat, eine Pumpe oder Gefäßclips?“</td><td>vor MRT Implantatausweis prüfen</td></tr>
<tr><td>„Hatten Sie jemals einen Metallsplitter im Auge?“</td><td>er kann sich im Magnetfeld bewegen</td></tr>
<tr><td>„Haben Sie Angst in engen Räumen?“</td><td>Beruhigungsmittel oder offenes MRT planen</td></tr></table>
<p class="kt"><b>Merke:</b> Vor Jod: Niere, Schilddrüse, Allergie, Metformin, Schwangerschaft. Vor MRT: Metall, Implantat, enge Räume, Niere.</p>` },
    { h: '6. Körperliche Untersuchung und Vorbereitung', html: `<ol><li><b>Vitalwerte zuerst:</b> Ist der Patient stabil genug für Transport und flaches Liegen? In der Röhre kommen Sie schlecht an ihn heran.</li>
<li><b>Instabil?</b> Dann die Untersuchung zum Patienten bringen: Ultraschall und Röntgen am Bett.</li>
<li><b>Schilddrüse</b> ansehen und tasten: Knoten, Struma?</li>
<li><b>Zugang:</b> große Vene in der Ellenbeuge (20 G rosa, besser 18 G grün für Gefäßfragen). Mit Kochsalz prüfen, ob er sicher liegt.</li>
<li><b>Metall ablegen:</b> Schmuck, Hörgerät, Zahnprothese; vor MRT auch Wirkstoffpflaster mit Metallfolie.</li></ol>
<p class="kt"><b>Merke:</b> Ein instabiler Patient fährt nicht ungesichert ins CT. Erst stabilisieren, dann mit Arzt, Monitor und Notfallkoffer transportieren.</p>` },
    { h: '7. Diagnostik: Bilder beschreiben', html: `<p><b>Immer gleich beginnen:</b> Name, Datum, Verfahren, Ebene, Kontrastmittel ja oder nein, Voraufnahme. Danach: Seite, Ort, Anzahl, Größe, Dichte, Rand, Form. Erst am Ende die Diagnose.</p>
<p><b>Seiten:</b> Man schaut den Patienten von vorn an, im Querschnitt von den Füßen her. Links im Bild liegt also rechts beim Patienten: dort sehen Sie die Leber.</p>
<p><b>Röntgen-Abdomen:</b></p>
<ul><li><b>Freie Luft:</b> Sichel unter dem Zwerchfell (Diaphragma) im Stehen. Wer nicht stehen kann, liegt 10–15 Minuten auf der linken Seite; dann sammelt sich Luft über der Leber.</li>
<li><b>Spiegel und weite Schlingen:</b> Ileus. Kaffeebohne: gedrehtes Sigma.</li></ul>
<p><b>CT-Schädel, vier Fragen:</b> Ist etwas zu hell (Blut)? Zu dunkel (Infarkt, Ödem)? Ist die Mittellinie verschoben? Sind Ventrikel und Zisternen normal weit?</p>
<p><b>CT mit Kontrastmittel:</b> In der arteriellen Phase leuchten die Arterien, in der portalvenösen Phase (nach etwa 70 Sekunden) die Leber. Metastasen bleiben dort meist dunkel.</p>
<p class="kt"><b>Merke:</b> Erst beschreiben, dann deuten. Bildseite und Patientenseite sind vertauscht.</p>
<p class="kt"><b>Merke:</b> Freie Luft ohne vorherige Bauchoperation bedeutet Perforation: sofort die Chirurgie rufen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Bild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Epiduralhämatom</b></td><td>Linse, stoppt an Schädelnähten; meist Arterie nach Fraktur</td></tr>
<tr><td><b>Subduralhämatom</b></td><td>Sichel, läuft über Nähte; Brückenvenen, oft alter Mensch</td></tr>
<tr><td><b>Subarachnoidalblutung</b></td><td>Blut in Zisternen und Furchen; Aneurysma, Vernichtungskopfschmerz</td></tr>
<tr><td><b>Intrazerebrale Blutung</b></td><td>heller Herd im Hirngewebe; oft Hypertonie</td></tr>
<tr><td><b>Hirninfarkt</b></td><td>CT anfangs oft normal, später dunkel; in der Diffusions-MRT früh hell</td></tr>
<tr><td><b>Dünndarmileus</b></td><td>Schlingen zentral, Falten über die ganze Breite</td></tr>
<tr><td><b>Dickdarmileus</b></td><td>Schlingen am Rand, Haustren nur über einen Teil</td></tr>
<tr><td><b>Leberzyste</b></td><td>CT um 0 HE, scharf, nimmt kein Kontrastmittel auf</td></tr>
<tr><td><b>Lebermetastasen</b></td><td>mehrere dunkle Herde, unscharfer Rand</td></tr></table>
<p><b>Auch nicht verwechseln:</b> Verkalkung und Blut sind im CT beide hell. Kalk hat meist über 100 HE, frisches Blut 50–80 HE.</p>
<p class="kt"><b>Merke:</b> Epidural = Linse, subdural = Sichel, subarachnoidal = in den Furchen. Ein normales frühes CT schließt den Infarkt nicht aus, aber die große Blutung.</p>` },
    { h: '9. Therapie: Kontrastmittel sicher geben', html: `<table><tr><th>Problem</th><th>Was tun?</th><th>Warum?</th></tr>
<tr><td><b>eGFR unter 30</b> oder akutes Nierenversagen</td><td>Alternative prüfen; sonst NaCl 0,9 % 1 ml/kg/h, 3–4 Stunden vorher bis 4–6 Stunden danach</td><td>Flüssigkeit schützt die Niere; nicht bei Überwässerung</td></tr>
<tr><td><b>Metformin</b></td><td>unter 30: absetzen, nach 48 Stunden Niere prüfen, Neubeginn nur ab eGFR 30. 30–44: ESUR gibt weiter, DDG pausiert</td><td>Laktatazidose</td></tr>
<tr><td><b>TSH niedrig</b>, fT4 normal</td><td>Natriumperchlorat 30 Tropfen (600 mg) 2–4 Stunden vorher und danach, dann 3 × 15–20 Tropfen für 7–14 Tage</td><td>sperrt die Jodaufnahme</td></tr>
<tr><td><b>Manifeste Überfunktion</b></td><td>nur bei Lebensgefahr; Perchlorat plus Thiamazol 20–40 mg</td><td>thyreotoxische Krise</td></tr>
<tr><td><b>Frühere Reaktion</b></td><td>anderes Verfahren oder anderes Präparat, Allergologie</td><td>Wechsel hilft mehr als vorbeugendes Kortison</td></tr></table>
<p><b>Perchlorat nicht</b> bei Struma hinter dem Brustbein (Sternum) oder früherer Blutbildschädigung durch Perchlorat. Der Nutzen ist begrenzt belegt; Europa empfiehlt die Vorbeugung nur bei hohem Risiko.</p>
<p><b>Gadolinium (MRT):</b> unter eGFR 30 nur streng begründet und nur makrozyklisch. <b>Barium</b> nie bei Verdacht auf Perforation oder Ileus.</p>
<p class="kt"><b>Merke:</b> Bei Lebensgefahr wartet das CT nicht auf Kreatinin oder TSH. Die Werte nehmen Sie ab und handeln danach.</p>
<p class="kt"><b>Merke:</b> Risiko für die Niere besteht vor allem unter eGFR 30. Flüssigkeit schützt, Acetylcystein nicht.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anfordern</b> im Krankenhausinformationssystem: Verfahren, Dringlichkeit, Klinik, eine klare Frage, Risiken.</li>
<li><b>Rechtfertigende Indikation:</b> stellt ein Arzt mit Fachkunde im Strahlenschutz, meist der Radiologe (§ 83 Strahlenschutzgesetz). Er darf Ihre Anforderung ablehnen oder ändern.</li>
<li><b>Aufklären:</b> ein Arzt, mündlich, meist mit Bogen und Unterschrift. Ist der Patient bewusstlos, gilt im Notfall der mutmaßliche Wille.</li>
<li><b>Durchführen:</b> Medizinische Technologen für Radiologie bedienen das Gerät. Nach Kontrastmittel bleibt der Patient 30 Minuten unter Beobachtung.</li>
<li><b>Ansehen:</b> Bilder erscheinen im Bildarchiv (PACS). Bei Notfällen sehen Sie selbst hin und rufen den Radiologen an.</li>
<li><b>Dokumentieren:</b> Präparat, Menge, Reaktionen, Befund, Konsequenz.</li></ol>
<p><b>Gute Anforderung:</b> „CT-Angiographie Lunge, Notfall. 71 Jahre, seit 3 Stunden Atemnot, SpO₂ 90 %, Bein links geschwollen. eGFR 38, TSH erniedrigt. Frage: Lungenembolie?“</p>
<p><b>Dem Patienten erklären:</b> „Wir machen Schichtbilder Ihrer Lunge. Beim Kontrastmittel wird Ihnen kurz warm. Sagen Sie sofort Bescheid, wenn es juckt oder Sie schlecht Luft bekommen.“</p>
<p class="kt"><b>Merke:</b> Sie fordern an, der fachkundige Arzt rechtfertigt. Ohne klare Frage gibt es keine gute Antwort.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Atemnot, Quaddeln, Blutdruckabfall:</b> Kontrastmittel stoppen, Hilfe rufen, Adrenalin 0,5 mg i. m. in den Oberschenkel, Beine hoch, Sauerstoff, Volumen. Danach Tryptase abnehmen und Allergiepass veranlassen.</li>
<li><b>Schwellung und Schmerz am Arm (Paravasat):</b> Injektion stoppen, Arm hoch, kühlen. Bei Blasen, Gefühlsstörung oder schlechter Durchblutung Chirurgie rufen.</li>
<li><b>Fieber, Herzrasen, Verwirrtheit Stunden bis Tage danach:</b> thyreotoxische Krise, Intensivstation.</li>
<li><b>Kreislaufstillstand im MRT:</b> Patienten sofort aus dem Magnetraum fahren, Druckmassage dabei beginnen. Sauerstoffflaschen und Defibrillator werden im Raum zu Geschossen.</li></ul>
<p class="kt"><b>Merke:</b> Der MRT-Magnet ist immer an, auch nachts. Niemand geht mit Metall hinein, auch nicht zur Reanimation.</p>
<p class="kt"><b>Merke:</b> Oberarzt sofort bei: intrakranieller Blutung, freier Luft, Dissektion, zentraler Lungenembolie, schwerer Kontrastmittelreaktion.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Der Prüfer zeigt ein Bild: „Was sehen Sie?“</p>
<ol><li>Verfahren, Region, Ebene, Kontrastmittel</li><li>auffälligen Befund beschreiben</li><li>Verdacht und Differenzialdiagnosen</li><li>nächster Schritt</li></ol>
<p><b>Beispiel:</b> „Dies ist ein natives CT des Schädels, axial. Rechts sehe ich eine sichelförmige, hyperdense Raumforderung mit Verschiebung der Mittellinie. Ich vermute ein akutes Subduralhämatom und rufe sofort die Neurochirurgie.“</p>
<p><b>Typische Fallen:</b></p>
<ul><li>„Titanhüfte – kein MRT?“ → Meist möglich. Gefährlich sind elektronische Implantate und Eisen.</li>
<li>„Jodallergie?“ → Die Reaktion richtet sich gegen das Kontrastmittel, nicht gegen Jod selbst. Fischallergie ist kein Hindernis.</li>
<li>„CT, um eine Lungenembolie bei jedem Brustschmerz auszuschließen?“ → Nein, erst Wahrscheinlichkeit und D-Dimer.</li></ul>
<p class="kt"><b>Merke:</b> Wer systematisch beschreibt, besteht auch, wenn die Diagnose nicht sofort klar ist.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CT</dt><dd>Computertomographie</dd><dt>DDG</dt><dd>Deutsche Diabetes Gesellschaft</dd><dt>DSA</dt><dd>digitale Subtraktionsangiographie</dd><dt>eFAST</dt><dd>Notfall-Ultraschall von Bauch, Herzbeutel (Perikard) und Brustkorb</dd><dt>eGFR</dt><dd>geschätzte glomeruläre Filtrationsrate</dd><dt>ESUR</dt><dd>European Society of Urogenital Radiology</dd><dt>fT4</dt><dd>freies Thyroxin</dd><dt>HE</dt><dd>Hounsfield-Einheiten</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>PACS</dt><dd>digitales Bildarchiv</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
  ],
  summary: [
    { h: 'Strahlenschutz', points: [
      'Rechtfertigende Indikation, ALARA, die „A“-Regeln, Grenzwerte und Dosiswerte: eigenes Thema „Strahlenschutz“ (Diagnostik und Radiologie)'
    ] },
    { h: 'Röntgen – Technik und Röntgen-Thorax', points: [
      'Röntgenstrahlen entstehen in der Röhre durch Abbremsen beschleunigter Elektronen an der Anode (Bremsstrahlung, charakteristische Strahlung; ca. 99 % der Energie wird Wärme); dichtes Gewebe absorbiert mehr → hell (Verschattung/Transparenzminderung), Luft → dunkel (Transparenzerhöhung)',
      'Absorption steigt mit Dichte, Dicke und Ordnungszahl: Luft < Fett < Weichteile < Knochen < Metall; Streustrahlung (abgelenkte Strahlen) mindert den Kontrast („Nebel“)',
      'Zwei Ebenen, weil das Röntgenbild ein Summationsbild ist (Überlagerung): erst so räumliche Zuordnung, Frakturen werden nicht übersehen',
      'Weichstrahltechnik (energiearm, viel Absorption): Knochen, Mammographie; Hartstrahltechnik (energiereich): Thorax, weniger Dosis; Durchleuchtung = bewegte Bilder in Echtzeit (Breischluck, ERCP, Koronarangiographie, C-Bogen im OP)',
      'Mammographie: zwei Ebenen (kraniokaudal, mediolateral-schräg), Kompression der Brust (bessere Bilder, weniger Dosis), Mikrokalk als Karzinomhinweis; Screening siehe Krebsvorsorge',
      'Standard: Thorax im Stehen p.a. und seitlich; a.p.-Liegendaufnahme bei Bettlägerigen (Herz wirkt größer, Erguss läuft nach dorsal aus, Pneumothorax schwerer erkennbar)',
      'Qualität prüfen: Name/Datum/Seite, Vollständigkeit (Spitzen, Randwinkel), Rotation (Dornfortsätze mittig zwischen den Klavikulaköpfchen), Inspiration (Zwerchfell auf Höhe 10. Rippe dorsal bzw. 6. Rippe ventral)',
      'Systematik: Fremdmaterial (Tubus, ZVK, Magensonde, Drainage, Schrittmacher) → Weichteile und Knochen → Zwerchfell (Diaphragma)/freie Luft → Pleura/Randwinkel → Trachea und Lunge → Hili (links ca. 1–2 cm höher) → Mediastinum und Herz',
      'Merkwort Qualität „Patient SIRI“: Patient (Name, Datum), Strahlengang, Inklusion (alles abgebildet), Rotation, Inspiration; Läsion beschreiben nach Seite (immer Patientenseite: rechts im Bild = links beim Patienten), Lokalisation, Anzahl, Verteilung (fokal/diffus), Dichte, Größe, Begrenzung, Form (rund, spikuliert), Muster (alveolär/interstitiell)',
      'Verbreitertes vorderes Mediastinum – die „4 T“: Thymom, Teratom (Keimzelltumor), „terrible“ Lymphom, Thyreoidea (retrosternale Struma)',
      'Herz-Thorax-Quotient (p.a.) < 0,5; Silhouettenzeichen: Verschattung löscht die Kontur angrenzender Strukturen (z. B. Mittellappen → rechter Herzrand, Lingula → linker Herzrand, Unterlappen → Zwerchfell)'
    ] },
    { h: 'Typische Röntgenbefunde (Prüfungsbilder)', points: [
      'Pneumonie: Infiltrat mit positivem Aerobronchogramm; Erguss: verstrichener Randwinkel, Meniskuszeichen; Pneumothorax: Pleuralinie ohne Lungengefäßzeichnung peripher',
      'Kardiale Stauung: Herzvergrößerung, Umverteilung in die Oberfelder, Kerley-B-Linien, perihiläre Verschattung („Schmetterling“), Ergüsse',
      'Freie Luft (Hohlorganperforation): Luftsichel unter dem Zwerchfell (Diaphragma) im Stehen bzw. zwischen Leber und Bauchwand in Linksseitenlage (Patient vorher ca. 10–15 min so lagern, damit die Luft aufsteigt)',
      'Ileus: erweiterte Schlingen mit Spiegeln; Dünndarm zentral mit Kerckring-Falten (quer durchgehend), Dickdarm (Kolon) peripher mit Haustren; Sigmavolvulus: „Kaffeebohnenzeichen“',
      'Upside-down-Magen/große Hiatushernie: retrokardiale Aufhellung mit Spiegel; Lungenabszess: Rundherd mit Spiegel'
    ] },
    { h: 'Computertomographie', points: [
      'Rotierende Röntgenröhre und gegenüberliegende Detektoren in der ringförmigen Gantry, Tisch fährt durch, Rekonstruktion überlagerungsfreier Schichten (Voxel); Dichte in Hounsfield-Einheiten (HE): Luft −1000, Fett ca. −100, Wasser 0, Weichteile ca. 20–60, frisches Blut ca. 50–80 (hyperdens), Knochen bis > 1000',
      'Fensterung (Lungen-, Weichteil-, Knochenfenster), axiale Bilder werden von kaudal betrachtet (rechte Patientenseite links im Bild); hypodens = dunkel, hyperdens = hell',
      'Traumaspirale (Ganzkörper-CT, Standard beim Polytrauma): zuerst natives CCT (Blutung, Schädelfraktur), dann HWS, dann Thorax, Abdomen und Becken mit Kontrastmittel',
      'Indikationen: Polytrauma (Ganzkörper-CT), Schlaganfall/Blutung (natives CCT, CT-Angiographie, Perfusion), Lungenembolie (CT-Pulmonalisangiographie), akutes Abdomen, Aortendissektion, Tumorstaging',
      'Intrakranielle Blutungen im CCT: epidural bikonvex/linsenförmig (überschreitet keine Suturen); subdural sichelförmig (überschreitet Suturen, nicht die Falx); Subarachnoidalblutung: Blut in basalen Zisternen und Sulci; intrazerebral: hyperdenser Herd im Parenchym'
    ] },
    { h: 'Jodhaltiges Kontrastmittel', points: [
      'Vorher: Nierenfunktion (eGFR), Schilddrüse (TSH bei Risiko), Allergieanamnese, Metformin, geplante Radioiodtherapie/Szintigraphie (Jod blockiert die Schilddrüse für Wochen)',
      'Kontrastmittelassoziierte Nierenschädigung: Risiko v. a. bei eGFR < 30 ml/min (i.v.); Prophylaxe = Indikation prüfen, niedrigste Dosis, i.v. Hydratation (NaCl 0,9 % oder Bikarbonat) bei Risikopatienten; Acetylcystein wird nicht mehr empfohlen',
      'Metformin: eGFR ≥ 45 → weitergeben; eGFR 30–44 → ESUR gibt bei i.v.-Gabe weiter, DDG pausiert 48 h vorher; eGFR < 30 oder akute Nierenschädigung → absetzen; frühestens nach 48 h und nur bei stabiler eGFR ab 30 wieder beginnen',
      'Hyperthyreose/Autonomie: Gefahr der jodinduzierten Hyperthyreose bis thyreotoxischen Krise; bei manifester Hyperthyreose Kontrastmittel nur bei vitaler Indikation, dann Natriumperchlorat (blockiert die Jodaufnahme) plus Thiamazol; bei latenter Hyperthyreose/Autonomie Perchlorat-Prophylaxe',
      'Positive Kontrastmittel (mehr Absorption/Signal): Jod, Bariumsulfat, Gadolinium; negative: Luft, CO₂, Methylcellulose; Doppelkontrast = beides (Magen-Darm); CO₂-Angiographie als Ausweich bei Jod-Allergie',
      'Bariumsulfat bei Verdacht auf Perforation oder Ileus kontraindiziert (Barium-Peritonitis mit Granulomen und Verwachsungen) → wasserlösliches jodhaltiges Kontrastmittel; Magen-Darm-Breiuntersuchungen sind weitgehend durch Endoskopie ersetzt',
      'Nebenwirkungen jodhaltiger Mittel: Überempfindlichkeit (Urtikaria, Bronchospasmus, Larynxödem bis Schock), dosisabhängig chemotoxisch (Wärmegefühl, Übelkeit, vasovagal, Rhythmusstörungen, Krampfanfall), Nierenschädigung, jodinduzierte Hyperthyreose',
      'Perchlorat-Schema (Natriumperchlorat-Tropfen, 1 Tropfen = 20 mg): latente Hyperthyreose/Autonomie 30 Tropfen 2–4 h vorher und erneut danach, dann 3 × 15–20 Tropfen täglich für 7–14 Tage; nicht bei retrosternaler Struma; manifeste Hyperthyreose nur bei vitaler Indikation, dann zusätzlich Thiamazol 20–40 mg unmittelbar vorher',
      'Überempfindlichkeitsreaktion: Behandlung wie Anaphylaxie (Adrenalin 0,5 mg i.m., Volumen, H1-Blocker, Glukokortikoid); bei früherer Reaktion anderes Präparat wählen und allergologisch abklären; der Wechsel schützt besser als eine Prämedikation (Antihistaminikum + Glukokortikoid; ESUR 2025)'
    ] },
    { h: 'Magnetresonanztomographie', points: [
      'Starkes Magnetfeld und Hochfrequenzpulse regen Wasserstoffprotonen an; keine ionisierende Strahlung; besser Weichteilkontrast als CT, aber länger, laut, eng, bewegungsempfindlich',
      'Hell = hyperintens (signalreich), dunkel = hypointens; T1: Fett hell, Wasser/Liquor dunkel, Kontrastmittel hell (Anatomie); T2: Wasser/Liquor/Ödem hell (Pathologie, „Wasser weiß in T2“); FLAIR: T2 mit unterdrücktem Liquorsignal; Diffusion (DWI): akuter Infarkt nach Minuten hell',
      'Indikationen: Gehirn und Rückenmark (MS, Tumor, Infarkt, Entzündung), Bandscheibe/Spinalkanal, Bänder/Menisken/Knorpel, Weichteil- und Knochentumoren, Leber, Becken (Rektum, Prostata), Herz',
      'Kontraindikationen: nicht MR-taugliche Schrittmacher/ICD, Cochlea-Implantate, Neurostimulatoren, Insulinpumpen, ferromagnetische Fremdkörper (Metallsplitter im Auge), ältere Gefäßclips; moderne Schrittmacher sind oft „MR-bedingt sicher“ (Ausweis prüfen); Titan- und Gelenkimplantate meist unproblematisch; Klaustrophobie (Sedierung, offenes MRT); Tätowierungen können sich erwärmen (relative Kontraindikation); immer Implantatpass prüfen',
      'Gadolinium: bei eGFR < 30 ml/min Risiko einer nephrogenen systemischen Fibrose → nur strenge Indikation, makrozyklische Präparate, niedrigste Dosis; in der Schwangerschaft vermeiden'
    ] },
    { h: 'Angiographie', points: [
      'DSA (digitale Subtraktionsangiographie): Leerbild minus Kontrastbild → nur die Gefäße sichtbar; Katheter arteriell, Vorteil: Intervention in derselben Sitzung (Ballon, Stent – Koronarien, pAVK)',
      'CT-Angiographie: schnell, nicht-invasiv (Kontrastmittel i. v.) – Lungenembolie, Aneurysma, Dissektion, Stenosen; Nachteil Strahlung und Jod, keine Intervention',
      'MR-Angiographie: ohne Strahlung, auch ohne Kontrastmittel möglich – intrakranielle Gefäße, Nierenarterien, Aneurysmen; Nachteil lange Untersuchung'
    ] },
    { h: 'Wahl der Bildgebung (Prüfungslogik)', points: [
      'Erst strahlenfrei: Sonographie zuerst bei Bauch, Galle, Niere, Schilddrüse, Gefäßen, Erguss, Schwangerschaft und bei Kindern',
      'CT: schnell, überall verfügbar, gut für Knochen, Lunge, Blutung, Trauma, Notfall; MRT: Weichteile, ZNS, Gelenke, wenn Zeit ist',
      'Schwangerschaft: bevorzugt Sonographie/MRT ohne Gadolinium; ist ein CT notwendig, wird es durchgeführt (Dosis außerhalb des Beckens für den Fetus gering); Dosen < 100 mGy am Uterus sind kein Grund für einen Schwangerschaftsabbruch',
      'Patienten über Strahlendosis verständlich aufklären, z. B. Vergleich mit natürlicher Jahresdosis oder Flugreisen'
    ] }
  ],
  updates: [
    { text: 'Das Lehrbuch KP rät, Metformin 48 h vor jeder i.v.-Kontrastmittelgabe abzusetzen. Nach ESUR wird Metformin bei eGFR ≥ 30 ohne akute Nierenschädigung weitergegeben; die DDG (2025) pausiert bei eGFR 30–44 schon 48 h vorher. Bei eGFR < 30 oder akuter Nierenschädigung zum Zeitpunkt der Gabe immer absetzen und frühestens nach 48 h wieder beginnen, nur bei stabiler eGFR ab 30.', ref: 'ESUR Guidelines on Contrast Agents (2018); DDG-Praxisempfehlung Diabetes im Krankenhaus (2025)' },
    { text: 'Das Lehrbuch KP nennt 60 Tropfen Perchlorat (Irenat®) vor dem Kontrastmittel und 3 × 20 Tropfen für 14 Tage. Irenat® wird nicht mehr hergestellt. Die aktuelle Fachinformation nennt 30 Tropfen (600 mg) 2–4 h vorher und erneut danach, dann 3 × 15–20 Tropfen für 7–14 Tage. Die europäische Leitlinie empfiehlt eine Vorbeugung nicht für alle, sondern nur bei hohem Risiko.', ref: 'Fachinformation Natriumperchlorat (2025); ETA-Leitlinie Kontrastmittel (2021)' },
    { text: 'Nach einer früheren Kontrastmittelreaktion ist der Wechsel auf ein anderes Präparat wirksamer als eine Vorbehandlung mit Kortison und Antihistaminikum; am besten nach allergologischer Testung.', ref: 'ESUR Contrast Media Safety Committee (2025)' },
    { text: 'Acetylcystein zur Vorbeugung der Kontrastmittel-Nephropathie wird nicht mehr empfohlen; Prophylaxe = Hydratation bei Risikopatienten (v. a. eGFR < 30 ml/min).', ref: 'ESUR PC-AKI (2018)' },
    { text: 'Quelle: „Harte Strahlung 100–1000 keV“. Diagnostische Röntgenröhren arbeiten mit ca. 25–150 kV; Thoraxaufnahmen in Hartstrahltechnik mit ca. 110–125 kV, Mammographie mit ca. 25–35 kV.', ref: 'Radiologische Physik' },
    { text: 'Quelle führt nicht-ferromagnetische Metalle (Titan, Gold) unter Kontraindikationen der MRT. Sie sind meist unproblematisch; entscheidend sind aktive Implantate und ferromagnetische Fremdkörper.', ref: 'Herstellerangaben/MR-Sicherheit' },
    { text: 'Bei Hyperthyreose vor jodhaltigem Kontrastmittel wird Natriumperchlorat (ggf. plus Thiamazol) gegeben, nicht nur Thiamazol.', ref: 'Klinische Praxis Nuklearmedizin/Endokrinologie' }
  ],
  bilder: [
    {titel: "Von schwarz bis weiß im CT", abschnitt: "3. So entsteht das Bild", text: "Jeder Bildpunkt im CT hat eine Zahl. Luft ist ganz schwarz, Knochen fast weiß, Wasser liegt bei null. Merken Sie sich besonders frisches Blut: Es ist heller als das Gehirn. Deshalb findet das CT ohne Kontrastmittel eine Hirnblutung in Minuten.", svg: "<svg viewBox=\"0 0 452 232\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"225\" y=\"18\" text-anchor=\"middle\" class=\"b\">Dichte im CT in Hounsfield-Einheiten (HE)</text><rect class=\"fp\" x=\"8\" y=\"148\" width=\"66\" height=\"12\"/><path class=\"mut\" d=\"M8 148 h66 v12 h-66 Z\"/><text x=\"41\" y=\"140\" text-anchor=\"middle\" class=\"sm b\">schwarz</text><text x=\"41\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">Luft</text><text x=\"41\" y=\"192\" text-anchor=\"middle\" class=\"sm\">−1000</text><rect class=\"fp\" x=\"81\" y=\"114\" width=\"66\" height=\"46\"/><path class=\"mut\" d=\"M81 114 h66 v46 h-66 Z\"/><text x=\"114\" y=\"106\" text-anchor=\"middle\" class=\"sm b\">dunkelgrau</text><text x=\"114\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">Fett</text><text x=\"114\" y=\"192\" text-anchor=\"middle\" class=\"sm\">−100</text><rect class=\"fa\" x=\"154\" y=\"98\" width=\"66\" height=\"62\"/><path class=\"ac\" d=\"M154 98 h66 v62 h-66 Z\"/><text x=\"187\" y=\"90\" text-anchor=\"middle\" class=\"sm b\">grau</text><text x=\"187\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">Wasser</text><text x=\"187\" y=\"192\" text-anchor=\"middle\" class=\"sm\">0</text><rect class=\"fa\" x=\"227\" y=\"82\" width=\"66\" height=\"78\"/><path class=\"ac\" d=\"M227 82 h66 v78 h-66 Z\"/><text x=\"260\" y=\"74\" text-anchor=\"middle\" class=\"sm b\">mittelgrau</text><text x=\"260\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">Weichteile</text><text x=\"260\" y=\"192\" text-anchor=\"middle\" class=\"sm\">20–60</text><rect class=\"fbad\" x=\"300\" y=\"66\" width=\"66\" height=\"94\"/><path class=\"bad\" d=\"M300 66 h66 v94 h-66 Z\"/><text x=\"333\" y=\"58\" text-anchor=\"middle\" class=\"sm b\">hell</text><text x=\"333\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">frisches Blut</text><text x=\"333\" y=\"192\" text-anchor=\"middle\" class=\"sm\">50–80</text><rect class=\"fp\" x=\"373\" y=\"36\" width=\"66\" height=\"124\"/><path class=\"ln\" d=\"M373 36 h66 v124 h-66 Z\"/><text x=\"406\" y=\"28\" text-anchor=\"middle\" class=\"sm b\">weiß</text><text x=\"406\" y=\"176\" text-anchor=\"middle\" class=\"sm b\">Knochen</text><text x=\"406\" y=\"192\" text-anchor=\"middle\" class=\"sm\">bis über 1000</text><path class=\"ln\" d=\"M8 206 L444 206 M437.2 201.8 L444 206 L437.2 210.2\" style=\"stroke-width:3\"/><text x=\"226\" y=\"224\" text-anchor=\"middle\" class=\"sm tmut\">immer dichter, immer heller (Höhe der Säulen nicht maßstäblich)</text></svg>"},
    {titel: "Warum immer zwei Ebenen?", abschnitt: "3. So entsteht das Bild", text: "Derselbe Knochen aus zwei Richtungen. Von vorn liegen die Bruchstücke genau übereinander, das Bild wirkt normal. Von der Seite sehen Sie den Bruch und die Stufe. Darum bestellen Sie nach einem Unfall immer zwei Aufnahmen im rechten Winkel.", svg: "<svg viewBox=\"0 0 440 214\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"b\">Von vorn</text><path class=\"fp\" d=\"M94 34 H126 V180 H94 Z\"/><path class=\"ln\" d=\"M94 34 H126 V180 H94 Z\"/><text x=\"110\" y=\"204\" text-anchor=\"middle\" class=\"sm b tok\">kein Bruch zu sehen</text><text x=\"330\" y=\"18\" text-anchor=\"middle\" class=\"b\">Von der Seite</text><path class=\"fp\" d=\"M300 34 H332 V104 L300 114 Z\"/><path class=\"ln\" d=\"M300 34 H332 V104 L300 114 Z\"/><path class=\"fp\" d=\"M324 114 L356 104 V180 H324 Z\"/><path class=\"ln\" d=\"M324 114 L356 104 V180 H324 Z\"/><path class=\"bad\" d=\"M296 116 L360 102\" style=\"stroke-width:4\"/><text x=\"330\" y=\"204\" text-anchor=\"middle\" class=\"sm b tbad\">Bruch und Stufe deutlich</text><text x=\"220\" y=\"100\" text-anchor=\"middle\" class=\"sm\">gleicher</text><text x=\"220\" y=\"114\" text-anchor=\"middle\" class=\"sm\">Knochen</text><path class=\"ln\" d=\"M190 124 L250 124 M243.2 119.8 L250 124 L243.2 128.2\" style=\"stroke-width:3\"/></svg>"}
  ],
  notes: {
    'Rechtfertigende Indikation': 'Ein Arzt mit Fachkunde im Strahlenschutz muss vor jeder Röntgenaufnahme entscheiden, dass der Nutzen größer ist als das Strahlenrisiko. Deine Anforderung auf Station reicht rechtlich nicht. Darum gehören klare Fragestellung und Vorbefunde hinein.',
    'ALARA': 'As Low As Reasonably Achievable: so wenig Strahlung wie vernünftigerweise möglich. Das heißt nicht „so wenig wie möglich um jeden Preis“, das Bild muss die Frage noch beantworten.',
    'Bremsstrahlung': 'Schnelle Elektronen werden an den Atomkernen der Anode abgebremst. Die verlorene Energie wird zum Teil als Röntgenstrahlung frei. Das ist der größte Teil der Strahlung im Röntgengerät.',
    'Verschattung': 'Heller Bereich im Röntgenbild. Das Wort verwirrt am Anfang: Im klassischen Röntgen ist der „Schatten“ hell, weil dort weniger Strahlung ankommt. Dunkle Bereiche heißen Aufhellung.',
    'Streustrahlung': 'Strahlen, die im Körper abgelenkt werden und aus falscher Richtung auf den Detektor treffen. Sie macht das Bild flau. Sie trifft auch das Personal, darum Abstand halten und Bleischürze tragen.',
    'Summationsbild': 'Alle Strukturen auf dem Weg des Strahls liegen im Bild übereinander. Man sieht nicht, was vorne und was hinten liegt. Darum braucht man eine zweite Ebene.',
    'Hartstrahltechnik': 'Aufnahme mit hoher Röhrenspannung. Die Strahlen durchdringen auch Rippen und Herz, die Lunge dahinter wird sichtbar. Der Körper absorbiert weniger, die Dosis sinkt.',
    'Durchleuchtung': 'Röntgen als bewegtes Bild in Echtzeit, z. B. um einen Katheter zu führen. Je länger man durchleuchtet, desto höher die Dosis für Patient und Team.',
    'ERCP': 'Endoskopisch retrograde Cholangiopankreatikographie: Über ein Endoskop im Zwölffingerdarm spritzt man Kontrastmittel in Gallen- und Pankreasgang. Heute vor allem zur Behandlung, z. B. um Steine zu entfernen. Risiko: Pankreatitis.',
    'C-Bogen': 'Fahrbares Röntgengerät in C-Form im Operationssaal. Damit prüft der Chirurg während der Operation z. B. die Lage von Schrauben. Im Raum tragen alle Strahlenschutzkleidung.',
    'OP': 'Operationssaal oder Operation, beides ist im Klinikalltag üblich („Der Patient ist im OP“).',
    'Mikrokalk': 'Winzige Kalkablagerungen in der Brust, nur in der Mammographie sichtbar. Gruppierte, unregelmäßige Kalkpünktchen können eine Krebsvorstufe sein und werden biopsiert.',
    'p.a.': 'Posterior-anterior: Der Strahl tritt am Rücken ein, die Brust liegt am Detektor. Das Herz liegt nahe am Detektor und wird kaum vergrößert. Standard beim stehenden Patienten.',
    'a.p.-Liegendaufnahme': 'Anterior-posterior: Der Strahl kommt von vorn, der Detektor liegt unter dem Rücken. Das Herz ist weiter vom Detektor entfernt und wirkt größer. Eine Herzvergrößerung darf man daraus nicht sicher ablesen.',
    'Randwinkel': 'Spitzer Winkel zwischen Zwerchfell und Rippen. Dort sammelt sich im Stehen zuerst Flüssigkeit. Ist er abgerundet („verstrichen“), spricht das für einen Pleuraerguss, ab etwa 200 ml im p.a.-Bild.',
    'ZVK': 'Zentraler Venenkatheter, meist über Hals- oder Schlüsselbeinvene. Nach der Anlage prüft man die Lage: Die Spitze soll in der oberen Hohlvene kurz vor dem Vorhof liegen. Außerdem sucht man einen Pneumothorax.',
    'Hili': 'Mehrzahl von Hilus: Stelle, an der Bronchien und Gefäße in die Lunge eintreten. Der linke steht normal etwas höher. Vergrößerte Hili lassen an Lymphknoten, z. B. Sarkoidose, oder weite Gefäße denken.',
    'SIRI': 'Merkwort für die Bildqualität: Strahlengang, Inklusion, Rotation, Inspiration. Erst wenn die Qualität geprüft ist, darf man das Bild deuten. In der Prüfung zeigt das ein sicheres System.',
    'spikuliert': 'Mit feinen Ausläufern wie Stacheln. Ein Rundherd mit so einem Rand ist verdächtig auf Krebs, weil er in das Gewebe hineinwächst.',
    'alveolär/interstitiell': 'Alveolär: Flüssigkeit oder Eiter füllt die Lungenbläschen, das Bild ist fleckig-flächig weiß. Interstitiell: Das Stützgewebe dazwischen ist verdickt, man sieht Linien und Netze.',
    '4 T': 'Merkhilfe für Raumforderungen im vorderen Mediastinum, alle beginnen im Englischen mit T. „Terrible lymphoma“ ist nur ein Trick, damit auch das Lymphom passt.',
    'retrosternale Struma': 'Vergrößerte Schilddrüse, die hinter das Brustbein wächst. Sie kann die Luftröhre einengen. Vor einer Narkose wichtig, weil die Intubation schwierig sein kann.',
    'Herz-Thorax-Quotient': 'Größte Breite des Herzens geteilt durch größte Breite des Brustkorbs. Über 0,5 gilt das Herz als vergrößert, aber nur in der p.a.-Aufnahme bei guter Einatmung.',
    'Silhouettenzeichen': 'Zwei gleich dichte Strukturen, die sich berühren, haben keine sichtbare Grenze. Fehlt z. B. der rechte Herzrand, liegt das Infiltrat im Mittellappen. So findet man den betroffenen Lappen.',
    'Aerobronchogramm': 'Luftgefüllte Bronchien heben sich dunkel vom weißen, mit Flüssigkeit gefüllten Lungengewebe ab. Das spricht für eine Pneumonie und gegen einen Verschluss des Bronchus.',
    'Meniskuszeichen': 'Der obere Rand eines Pleuraergusses steigt zur Seite hin bogenförmig an, wie Wasser am Rand eines Glases.',
    'Umverteilung in die Oberfelder': 'Normal sind im Stehen die unteren Lungengefäße weiter. Bei Rückstau vor dem linken Herzen werden auch die oberen weit. Das ist ein frühes Zeichen der Lungenstauung.',
    'Kerley-B-Linien': 'Kurze, waagrechte Linien am unteren seitlichen Lungenrand. Sie sind mit Flüssigkeit gefüllte Trennwände der Lungenläppchen, also ein Zeichen für ein beginnendes Lungenödem.',
    'Luftsichel': 'Dunkler, sichelförmiger Streifen unter dem Zwerchfell. Luft im Bauchraum steigt im Stehen nach oben. Ohne vorherige Operation heißt das: Loch in Magen oder Darm, sofort die Chirurgie rufen.',
    'Linksseitenlage': 'Der Patient liegt auf der linken Seite, freie Luft steigt nach rechts oben über die Leber. Dort stört keine Magenblase. Die Lösung für Patienten, die nicht stehen können.',
    'Spiegeln': 'Waagrechte Grenze zwischen Flüssigkeit unten und Luft oben in den Darmschlingen. Sie entstehen, wenn der Inhalt nicht weiterläuft.',
    'Kerckring-Falten': 'Querfalten des Dünndarms, sie laufen über die ganze Breite der Schlinge. So erkennt man im Bild: Das ist Dünndarm.',
    'Haustren': 'Ausbuchtungen des Dickdarms. Die Einschnürungen dazwischen reichen nur über einen Teil der Breite. So erkennt man Dickdarm.',
    'Kaffeebohnenzeichen': 'Die gedrehte, stark geblähte Sigmaschlinge sieht aus wie eine riesige Kaffeebohne. Zeichen des Sigmavolvulus. Der Darm kann absterben, darum schnelle Entlastung, oft endoskopisch.',
    'Upside-down-Magen': 'Der Magen ist fast ganz durch das Zwerchfell in den Brustkorb gerutscht und steht auf dem Kopf. Gefahr: Er dreht sich und wird nicht mehr durchblutet.',
    'CT': 'Computertomographie: Röntgenstrahlen aus allen Richtungen, der Computer rechnet Schnittbilder. Schnell und genau, aber mit deutlich mehr Strahlung als ein normales Röntgenbild.',
    'Gantry': 'Der große Ring des CT-Geräts. Darin kreisen Röhre und Detektoren um den Patienten.',
    'Voxel': 'Kleinster Baustein eines Schnittbilds, ein winziger Würfel (dreidimensionales Pixel). Jeder bekommt einen Dichtewert.',
    'HE': 'Hounsfield-Einheiten (englisch HU): Skala für die Dichte im CT, Wasser ist 0. So kann man ablesen, ob ein Herd Fett, Flüssigkeit, Blut oder Kalk ist.',
    'hyperdens': 'Dichter als die Umgebung, im CT hell. Frisches Blut im Gehirn ist hyperdens. „-dens“ benutzt man nur beim CT, beim MRT sagt man „-intens“, beim Ultraschall „-echogen“.',
    'Fensterung': 'Der Bildschirm kann nicht alle Dichten gleichzeitig zeigen. Man wählt einen Ausschnitt, z. B. das Lungenfenster. Dieselben Daten sehen dann anders aus. Einen Pneumothorax übersieht man im Weichteilfenster leicht.',
    'Traumaspirale': 'CT vom Kopf bis zum Becken in einem Durchgang bei Schwerverletzten. Es dauert nur Minuten und findet lebensbedrohliche Verletzungen, an die man noch nicht gedacht hat.',
    'CCT': 'Craniale Computertomographie = CT des Kopfes. „Nativ“ heißt ohne Kontrastmittel. Beim Schlaganfall die erste Untersuchung, weil man eine Blutung ausschließen muss, bevor man Lyse gibt.',
    'natives': 'Nativ = ohne Kontrastmittel. Wichtig bei der Suche nach Blut: Frisches Blut ist schon von allein hell, Kontrastmittel könnte es verdecken.',
    'HWS': 'Halswirbelsäule. Bei Schwerverletzten bleibt sie ruhiggestellt, bis eine Verletzung ausgeschlossen ist, weil sonst das Rückenmark geschädigt werden kann.',
    'Perfusion': 'CT, das die Durchblutung des Gehirns misst. Es zeigt, welcher Teil schon tot ist und welcher noch gerettet werden kann. Das hilft bei der Entscheidung zur Thrombektomie im späten Zeitfenster.',
    'Tumorstaging': 'Untersuchung, wie weit sich ein Tumor ausgebreitet hat (Größe, Lymphknoten, Metastasen). Davon hängt ab, ob die Behandlung heilen oder nur lindern kann. Besprochen wird das in der Tumorkonferenz.',
    'bikonvex': 'Nach beiden Seiten gewölbt wie eine Linse. Beim Epiduralhämatom klebt die harte Hirnhaut an den Schädelnähten, das Blut kann sich nicht weiter ausbreiten und wölbt sich vor.',
    'Suturen': 'Schädelnähte zwischen den Schädelknochen. Dort ist die harte Hirnhaut fest angewachsen. Darum stoppt ein Epiduralhämatom dort, ein Subduralhämatom nicht.',
    'Falx': 'Falx cerebri: Blatt der harten Hirnhaut zwischen den beiden Großhirnhälften. Subdurales Blut kann diese Grenze nicht überqueren.',
    'basalen Zisternen': 'Mit Hirnwasser gefüllte Räume an der Unterseite des Gehirns. Dort liegen die großen Hirnarterien. Reißt ein Aneurysma, ist hier zuerst Blut zu sehen.',
    'eGFR': 'Geschätzte Filtrationsleistung der Nieren, berechnet aus Kreatinin, Alter und Geschlecht. Das Kontrastmittel wird über die Niere ausgeschieden, darum gehört der Wert auf jede Anmeldung.',
    'TSH': 'Hormon der Hypophyse, das die Schilddrüse antreibt. Ist es niedrig, arbeitet die Schilddrüse oft zu stark. Dann kann das Jod im Kontrastmittel eine gefährliche Überfunktion auslösen.',
    'Kontrastmittelassoziierte Nierenschädigung': 'Das Kreatinin steigt in den ersten 48–72 Stunden nach Kontrastmittel. „Assoziiert“, weil oft andere Ursachen wie Schock oder Medikamente mitspielen. Meist erholt sich die Niere wieder.',
    'NaCl': 'Natriumchlorid = Kochsalz. NaCl 0,9 % ist die übliche Kochsalzlösung zur Infusion. Genug Flüssigkeit in den Gefäßen schützt die Niere.',
    'ESUR': 'European Society of Urogenital Radiology. Ihre Empfehlungen zu Kontrastmitteln sind in Deutschland die übliche Grundlage, z. B. für Metformin und Nierenwerte.',
    'Metformin': 'Diabetes-Medikament, das nur über die Niere ausgeschieden wird. Fällt die Nierenfunktion stark ab, sammelt es sich an und kann eine Laktatazidose auslösen. Es schädigt die Niere nicht selbst.',
    'Autonomie': 'Teile der Schilddrüse bilden Hormone, ohne auf TSH zu hören. Bekommen sie viel Jod, produzieren sie ungebremst. Häufig bei älteren Menschen mit Knotenstruma.',
    'thyreotoxischen Krise': 'Lebensbedrohliche Entgleisung einer Überfunktion: hohes Fieber, sehr schneller Puls, Unruhe bis Koma. Behandlung auf der Intensivstation.',
    'vitaler Indikation': 'Die Untersuchung ist nötig, um das Leben zu retten. Dann nimmt man Risiken in Kauf, die man sonst vermeiden würde.',
    'Natriumperchlorat': 'Tropfen (z. B. Irenat), die den Jodtransport in die Schilddrüse blockieren. Es muss vor dem Kontrastmittel wirken. Die Hormonbildung selbst hemmt es nicht, das macht Thiamazol.',
    'CO₂': 'Kohlendioxid. Als Gas in ein Gefäß gespritzt verdrängt es kurz das Blut und dient als „negatives“ Kontrastmittel. Man benutzt es nicht oberhalb des Zwerchfells, weil Gas ins Gehirn gelangen könnte.',
    'Doppelkontrast': 'Barium beschichtet die Schleimhaut, Luft dehnt den Darm auf. So sieht man feine Veränderungen der Oberfläche. Heute meist durch Endoskopie ersetzt.',
    'Bariumsulfat': 'Weißer Kontrastbrei für Magen und Darm, er löst sich nicht in Wasser. Gelangt er durch ein Loch in die Bauchhöhle, bleibt er dort und verursacht eine schwere Entzündung.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder mit Magnetfeld und Radiowellen, ohne Röntgenstrahlung. Sehr gut für Gehirn, Rückenmark und Gelenke. Dauert oft 20–40 Minuten in einer engen, lauten Röhre.',
    'T1': 'Art der MRT-Aufnahme: Fett hell, Wasser dunkel. Gut für die Anatomie. Kontrastmittel leuchtet hier hell, z. B. bei Tumor oder Entzündung mit gestörter Blut-Hirn-Schranke.',
    'T2': 'Art der MRT-Aufnahme: Wasser hell. Viele Krankheiten bringen Wasser ins Gewebe (Ödem, Entzündung) und fallen darum hier auf.',
    'FLAIR': 'Fluid-attenuated inversion recovery: T2-Bild, bei dem das Hirnwasser dunkel gemacht wird. So sieht man Herde direkt neben den Hirnkammern, z. B. bei Multipler Sklerose.',
    'DWI': 'Diffusion weighted imaging: zeigt, wie frei sich Wasser bewegt. Im frischen Infarkt schwellen die Zellen, das Wasser bewegt sich schlecht, der Bereich leuchtet. Viel früher als im CT.',
    'MS': 'Multiple Sklerose: chronische Entzündung, die die Markscheiden in Gehirn und Rückenmark zerstört. Im MRT sucht man Herde an verschiedenen Orten und aus verschiedenen Zeiten.',
    'MR': 'Magnetresonanz, das Prinzip hinter dem MRT. Bei Implantaten heißt „MR-bedingt sicher“: erlaubt, aber nur unter den Bedingungen im Implantatausweis, z. B. bestimmte Feldstärke und umprogrammierter Schrittmacher.',
    'ICD': 'Implantierbarer Kardioverter-Defibrillator: Gerät unter der Haut, das gefährliche Rhythmusstörungen erkennt und mit einem Stromstoß beendet. Das Magnetfeld kann ihn stören.',
    'ferromagnetische Fremdkörper': 'Eisenhaltige Teile, die der Magnet anzieht. Ein Splitter im Auge kann sich bewegen und zur Erblindung führen. Darum fragt man Metallarbeiter gezielt danach.',
    'nephrogenen systemischen Fibrose': 'Seltene, schwere Verhärtung von Haut und Organen nach Gadolinium bei schwerer Niereninsuffizienz. Mit den stabilen makrozyklischen Mitteln ist sie extrem selten.',
    'makrozyklische Präparate': 'Das giftige Gadolinium sitzt fest in einem ringförmigen Molekül und löst sich kaum heraus. In der EU sind darum die meisten linearen Mittel nicht mehr zugelassen.',
    'DSA': 'Digitale Subtraktionsangiographie: Der Computer zieht das Bild ohne Kontrastmittel vom Bild mit Kontrastmittel ab. Knochen verschwinden, nur Gefäße bleiben. Eingriff mit Aufklärung, Risiken sind Blutung und Gefäßverletzung.',
    'pAVK': 'Periphere arterielle Verschlusskrankheit: Atherosklerose verengt die Beinarterien. Typisch sind Wadenschmerzen beim Gehen, die im Stehen aufhören („Schaufensterkrankheit“).',
    'ZNS': 'Zentrales Nervensystem: Gehirn und Rückenmark. Das MRT zeigt es viel genauer als das CT.',
    '100 mGy': 'Milligray, Maß für die Energie, die das Gewebe aufnimmt. Unter 100 mGy an der Gebärmutter sind keine Fehlbildungen nachgewiesen. Ein CT liegt fast immer deutlich darunter, das hilft bei der Beratung einer besorgten Schwangeren.',
    'DDG': 'Deutsche Diabetes Gesellschaft. Sie rät vorsichtiger als die europäische Radiologie-Leitlinie: Metformin bei eGFR 30–44 schon 48 Stunden vor Kontrastmittel pausieren. In der Klinik gilt die Hausregel.',
    'PACS': 'Picture Archiving and Communication System: digitales Bildarchiv. Dort sehen Sie Röntgen-, CT- und MRT-Bilder am Stationscomputer und können sie mit alten Aufnahmen vergleichen.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Clip am Finger. Normal sind etwa 95–99 %. Bei kalten Fingern oder Nagellack kann der Wert falsch sein.',
    'eFAST': 'Kurzer Notfall-Ultraschall bei Verletzten: Man sucht Blut im Bauch und Herzbeutel und Luft oder Blut im Brustkorb. Er dauert wenige Minuten und geht direkt am Bett.',
    'β-hCG': 'Schwangerschaftshormon, im Urin oder Blut messbar. Vor Röntgen und CT bestimmt man es, wenn eine Schwangerschaft möglich ist.',
    'makrozyklisch': 'Bauart des Gadolinium-Kontrastmittels: Das Metall sitzt fest in einem Ring und löst sich kaum. Darum sicherer als die alten linearen Mittel.',
    'Paravasat': 'Kontrastmittel oder Medikament läuft neben die Vene ins Gewebe. Meist harmlos, große Mengen können aber Druck auf Nerven und Gefäße machen.',
    'mutmaßliche Wille': 'Was der Patient vermutlich wollen würde, wenn er sprechen könnte. Bei Bewusstlosen in Lebensgefahr darf man danach handeln. Gibt es eine Patientenverfügung oder Betreuer, gelten diese.',
    'Tryptase': 'Eiweiß aus Mastzellen. Steigt es 1–4 Stunden nach der Reaktion, spricht das für eine Anaphylaxie. Zum Vergleich misst man später, frühestens 24 Stunden nach Ende der Beschwerden, noch einmal.',
    'Cauda equina': 'Nervenbündel im unteren Wirbelkanal. Wird es gequetscht, drohen Lähmung und dauerhafte Blasen- und Darmstörung. MRT und Operation sind dann Notfälle.',
    'arteriellen Phase': 'Zeitpunkt etwa 25–35 Sekunden nach der Injektion. Das Kontrastmittel ist in den Arterien, aber noch kaum in den Venen. Gut für Blutungen und gefäßreiche Tumoren.',
    'portalvenösen Phase': 'Zeitpunkt etwa 70 Sekunden nach der Injektion. Jetzt ist die gesunde Leber hell, Metastasen heben sich dunkel ab. Standard für das Bauch-CT.',
    'Medizinische Technologen für Radiologie': 'Beruf mit dreijähriger Ausbildung (MTR, früher MTRA). Sie lagern den Patienten und bedienen Röntgen, CT und MRT. Der Arzt stellt die Indikation und befundet.',
    'Zufallsbefunde': 'Auffälligkeiten, nach denen niemand gesucht hat, z. B. eine Zyste. Die meisten sind harmlos, machen aber Angst und führen zu weiteren Untersuchungen.',
    'Radiojodtherapie': 'Behandlung der Schilddrüse mit radioaktivem Jod. Nach jodhaltigem Kontrastmittel ist die Schilddrüse mit Jod gesättigt und nimmt das Radiojod wochenlang kaum auf.',
    'fT4': 'Freies Thyroxin, ein Schilddrüsenhormon. TSH niedrig und fT4 normal heißt latente Überfunktion, fT4 erhöht heißt manifeste Überfunktion.',
    'Gadolinium': 'Kontrastmittel für die MRT. Es enthält kein Jod. Bei schwerer Nierenschwäche kann es sehr selten Haut und Organe verhärten (nephrogene systemische Fibrose), darum dann nur stabile Präparate und nur bei gutem Grund.',
    'Diffusions-MRT': 'Zeigt, wie frei sich Wasser im Gewebe bewegt. Beim frischen Hirninfarkt schwellen die Zellen an, das Wasser bewegt sich kaum, und der Bereich leuchtet schon nach Minuten hell. Das CT ist dann oft noch normal.',
    'Fachkunde im Strahlenschutz': 'Bescheinigung der Ärztekammer nach Kursen und praktischer Erfahrung. Nur wer sie hat, darf entscheiden, ob eine Röntgenuntersuchung gerechtfertigt ist. Als Berufsanfänger fordern Sie an, die Entscheidung trifft der Fachkundige.',
    'Laktatazidose': 'Übersäuerung des Blutes durch zu viel Laktat. Metformin kann sie auslösen, wenn die Niere es nicht mehr ausscheidet. Zeichen sind Übelkeit, Bauchschmerz, schnelle tiefe Atmung und Müdigkeit. Blutgase zeigen pH und Laktat.',
    'Mittellinie': 'Gedachte Linie zwischen den beiden Gehirnhälften, sichtbar an der Falx. Ist sie zur Seite verschoben, drückt eine Blutung, ein Tumor oder eine Schwellung auf das Gehirn. Dann droht eine Einklemmung: sofort Neurochirurgie.',
    'CT-Angiographie': 'CT, bei dem das Kontrastmittel genau dann fotografiert wird, wenn es die gesuchten Gefäße füllt. Ein Gerinnsel sieht man als dunkle Aussparung im hellen Gefäß. Nötig ist ein großer, sicher liegender Zugang.'
  },
  flashcards: [
    { q: 'Welche Hounsfield-Werte (HE) haben Luft, Wasser und Fett im CT?', a: 'Luft −1000, Wasser 0, Fett ca. −100.' },
    { q: 'Wie groß ist der normale Herz-Thorax-Quotient im Röntgenbild?', a: '< 0,5 (p.a.-Aufnahme).' },
    { q: 'Welche Form hat eine epidurale Blutung im CT des Schädels?', a: 'Bikonvex/linsenförmig, überschreitet keine Suturen.' },
    { q: 'Was erscheint im MRT in der T2-Wichtung hell?', a: 'Wasser: Liquor, Ödem, Entzündung, Zysten.' },
    { q: 'Unter welcher eGFR ist das MRT-Kontrastmittel Gadolinium besonders kritisch, und warum?', a: '< 30 ml/min (nephrogene systemische Fibrose).' },
    { q: 'Was gibt man vor jodhaltigem Kontrastmittel bei Schilddrüsenautonomie?', a: 'Natriumperchlorat (ggf. plus Thiamazol).' },
    { q: 'Wie geht man bei einer eGFR < 30 ml/min mit Metformin um, wenn jodhaltiges Kontrastmittel nötig ist?', a: 'Nicht geben. Nach 48 h Nierenfunktion kontrollieren und nur wieder beginnen, wenn die eGFR stabil bei mindestens 30 liegt.' },
    { q: 'Wo sieht man freie Luft im Bauch auf dem Röntgenbild, wenn der Patient nicht stehen kann?', a: 'In Linksseitenlage zwischen Leber und seitlicher Bauchwand.' },
    { q: 'Wie unterscheidet man beim Ileus im Röntgenbild Dünndarm- von Dickdarmschlingen?', a: 'Dünndarm zentral mit Kerckring-Falten, Dickdarm (Kolon) peripher mit Haustren.' },
    { q: 'Warum röntgt man Knochen in zwei Ebenen?', a: 'Röntgen ist ein Summationsbild – erst zwei Ebenen erlauben räumliche Zuordnung und verhindern übersehene Frakturen.' },
    { q: 'Nach welchem Prinzip arbeitet die digitale Subtraktionsangiographie (DSA)?', a: 'Leeraufnahme wird vom Kontrastbild subtrahiert, sodass nur die Gefäße bleiben; Intervention gleich möglich.' },
    { q: 'Wann ist Bariumsulfat als Kontrastmittel kontraindiziert, und was nimmt man dann?', a: 'Bei Verdacht auf Perforation oder Ileus – dann wasserlösliches jodhaltiges Kontrastmittel.' },
    { q: 'Welche vier Raumforderungen im vorderen Mediastinum meint die Merkhilfe „4 T“?', a: 'Thymom, Teratom, „terrible“ Lymphom, Thyreoidea (retrosternale Struma).' },
    { q: 'Wie lange müssen Röntgenaufzeichnungen bei Erwachsenen aufbewahrt werden?', a: '10 Jahre.' },
    { q: 'Warum macht man beim Schlaganfall zuerst ein CT ohne Kontrastmittel?', a: 'Um eine Blutung auszuschließen, bevor man Lyse gibt. Frisches Blut ist nativ hell.' },
    { q: 'Ein Patient hat Rückenschmerz, Beinschwäche und eine neue Blasenstörung. Welche Bildgebung ordnen Sie an?', a: 'Notfall-MRT der Wirbelsäule (Verdacht auf Cauda-equina-Syndrom oder Rückenmarkskompression).' },
    { q: 'Wo liegt im axialen CT die Leber?', a: 'Links im Bild, denn man schaut von den Füßen her auf den Patienten.' },
    { q: 'Ein Patient hat im MRT einen Kreislaufstillstand. Was ist der erste Schritt?', a: 'Patienten sofort aus dem Magnetraum bringen; Defibrillator und Sauerstoffflasche dürfen nicht hinein.' },
    { q: 'Welche Bildgebung zeigt einen frischen Hirninfarkt am frühesten?', a: 'Die Diffusions-MRT (DWI), oft schon nach Minuten.' },
    { q: 'Welche Patienten bekommen vor jodhaltigem Kontrastmittel vorbeugend Flüssigkeit i. v.?', a: 'Bei eGFR unter 30 ml/min oder akuter Nierenschädigung, nicht bei Überwässerung.' }
  ],
  pruefung: [
    { q: 'Beschreiben Sie bitte dieses Röntgen-Thorax-Bild.', a: 'Es handelt sich um eine Röntgenaufnahme des Thorax im p.a.-Strahlengang von Patient X vom Datum Y; ich würde nach Voraufnahmen fragen. Die Aufnahme ist vollständig, nicht rotiert und in ausreichender Inspiration angefertigt. Ich gehe systematisch vor: Fremdmaterial, Weichteile und Knochen, Zwerchfell (Diaphragma) und freie Luft, Pleura und Randwinkel, Trachea und Lungenfelder, Hili und zuletzt Mediastinum und Herzgröße. Einen Befund beschreibe ich nach Seite, Lage, Größe, Dichte, Begrenzung und Muster und ordne ihn dann klinisch ein. Zum Schluss nenne ich die Verdachtsdiagnose und das weitere Vorgehen.' },
    { q: 'Ein Patient mit Kreatinin-Erhöhung soll ein Kontrastmittel-CT bekommen. Worauf achten Sie?', a: 'Zuerst prüfe ich die Indikation und ob eine Alternative ohne jodhaltiges Kontrastmittel, z. B. Sonographie oder natives CT, die Frage ebenfalls beantwortet. Ich bestimme die eGFR: Unter 30 ml/min besteht ein relevantes Risiko einer kontrastmittelassoziierten Nierenschädigung. Dann hydriere ich den Patienten intravenös mit isotoner Lösung, verwende die niedrigste mögliche Dosis und pausiere nephrotoxische Medikamente. Metformin setze ich bei eGFR unter 30 ab und beginne frühestens nach 48 Stunden wieder, und nur bei stabiler eGFR ab 30. Eine lebenswichtige Untersuchung darf aber nicht wegen der Nierenfunktion verzögert werden.' },
    { q: 'Wie erklären Sie einem Patienten die Strahlenbelastung eines CT?', a: 'Ich erkläre, dass wir alle jedes Jahr natürliche Strahlung von etwa zwei bis drei Millisievert aufnehmen. Ein Thorax-CT entspricht etwa der natürlichen Strahlung von zwei bis drei Jahren, eine normale Röntgenaufnahme der Lunge nur einigen Tagen oder einem Langstreckenflug. Das zusätzliche Krebsrisiko durch eine einzelne Untersuchung ist sehr klein, deshalb überwiegt bei einer richtigen Indikation der Nutzen klar. Wir wählen die Untersuchung nur, wenn sie für die Behandlung notwendig ist, und verwenden die niedrigste ausreichende Dosis.' },
    { q: 'Bei einem Patienten mit erniedrigtem TSH und normalem fT3/fT4 ist ein Kontrastmittel-CT geplant. Wie gehen Sie vor?', a: 'Es liegt eine latente Hyperthyreose vor, meist durch eine Autonomie, und jodhaltiges Kontrastmittel kann eine manifeste Hyperthyreose bis zur thyreotoxischen Krise auslösen. Zuerst prüfe ich, ob eine Untersuchung ohne Jod, etwa Sonographie oder MRT, die Frage beantwortet. Ist das CT nötig, blockiere ich die Schilddrüse mit Natriumperchlorat: 30 Tropfen, also 600 Milligramm, zwei bis vier Stunden vorher und erneut danach, dann dreimal 15 bis 20 Tropfen täglich für ein bis zwei Wochen. Bei manifester Hyperthyreose gebe ich Kontrastmittel nur bei vitaler Indikation und dann zusätzlich Thiamazol. Danach kontrolliere ich Klinik und Schilddrüsenwerte.' },
    { q: 'Welche Kontraindikationen hat die MRT?', a: 'Die wichtigsten Kontraindikationen sind aktive Implantate, die nicht als MR-tauglich gekennzeichnet sind, also ältere Herzschrittmacher und Defibrillatoren, Cochlea-Implantate, Neurostimulatoren und Insulinpumpen. Gefährlich sind auch ferromagnetische Fremdkörper, besonders Metallsplitter im Auge, und ältere ferromagnetische Gefäßclips. Relative Einschränkungen sind Klaustrophobie, das erste Schwangerschaftsdrittel und schwere Niereninsuffizienz für Gadolinium. Viele moderne Implantate aus Titan oder MR-bedingt sichere Schrittmacher sind unter bestimmten Bedingungen erlaubt, deshalb prüfe ich immer den Implantatausweis.' },
    { q: 'Ein Patient bekommt im CT Kontrastmittel und hat eine Minute später Quaddeln, Atemnot und einen Blutdruck von 80/40 mmHg. Was tun Sie?', a: 'Das ist eine Anaphylaxie. Ich lasse die Injektion stoppen, rufe Hilfe und gebe sofort 0,5 Milligramm Adrenalin intramuskulär in den äußeren Oberschenkel. Der Patient liegt flach mit erhöhten Beinen, bekommt Sauerstoff und rasch Volumen; bei Bronchospasmus zusätzlich Salbutamol. Bessert er sich nicht, wiederhole ich Adrenalin nach fünf Minuten und informiere das Notfallteam. Antihistaminikum und Glukokortikoid folgen erst danach. Ich nehme Tryptase ab, überwache stationär, dokumentiere das Präparat und veranlasse eine allergologische Abklärung.' },
    { q: 'CT oder MRT – wie entscheiden Sie?', a: 'Entscheidend sind Frage, Zeit und Patient. Das CT dauert nur Minuten und ist rund um die Uhr verfügbar; ich wähle es bei Trauma, Blutung, Lungenembolie und akutem Abdomen. Nachteile sind Strahlung und oft jodhaltiges Kontrastmittel. Die MRT zeigt Gehirn, Rückenmark, Bänder und Knorpel besser und kommt ohne ionisierende Strahlung aus, sie dauert aber lange und verlangt einen ruhigen Patienten ohne ungeeignete Implantate. Bei Verdacht auf Rückenmarkskompression ist die MRT trotzdem die Notfalluntersuchung der Wahl. Bei Kindern und Schwangeren prüfe ich zuerst den Ultraschall.' }
  ],
  mcqs: [
    { q: 'Welche Blutung zeigt im CCT eine sichelförmige, die Schädelnähte überschreitende Hyperdensität?', options: ['Epiduralhämatom', 'Akutes Subduralhämatom', 'Subarachnoidalblutung', 'Intrazerebrale Blutung'], answer: 1, explain: 'A falsch: bikonvex, durch Suturen begrenzt. B richtig: sichelförmig, über Suturen hinweg. C falsch: Blut in Zisternen und Sulci. D falsch: Herd im Hirnparenchym.' },
    { q: 'Welche Maßnahme wird zur Vorbeugung der kontrastmittelassoziierten Nierenschädigung empfohlen?', options: ['Acetylcystein oral', 'Hämodialyse direkt nach der Untersuchung', 'Intravenöse Hydratation bei Risikopatienten', 'Furosemid vor der Untersuchung'], answer: 2, explain: 'A falsch: kein belegter Nutzen, nicht mehr empfohlen. B falsch: keine Prophylaxe. C richtig (ESUR). D falsch: Diuretika verschlechtern eher die Nierenfunktion.' },
    { q: 'Eine 34-Jährige in der 20. Schwangerschaftswoche ist nach einem Autounfall schwer verletzt, freie Flüssigkeit im Bauch, stabilisierbar. Welche Aussage stimmt?', options: ['Jedes CT ist in der Schwangerschaft verboten', 'Ein nötiges Ganzkörper-CT wird durchgeführt', 'Nach einem CT muss die Schwangerschaft beendet werden', 'MRT ist im Schockraum die erste Wahl', 'Man wartet mit der Bildgebung bis zur Geburt'], answer: 1, explain: 'A falsch: Bei vitaler Indikation überwiegt der Nutzen. B richtig: Das Überleben der Mutter schützt das Kind am besten. C falsch: Unter 100 mGy an der Gebärmutter ist kein Abbruch begründet. D falsch: MRT dauert zu lange und erlaubt keine sichere Überwachung. E falsch: Das kann beide töten. Merkhilfe: Erst die Mutter, dann das Kind.' },
    { q: 'Ein 60-Jähriger hat seit einer Stunde eine Halbseitenlähmung. Das native Schädel-CT ist normal. Was bedeutet das?', options: ['Ein Schlaganfall ist ausgeschlossen', 'Eine Blutung ist weitgehend ausgeschlossen, ein Infarkt weiter wahrscheinlich', 'Es handelt sich um eine psychogene Lähmung', 'Es muss ein Epiduralhämatom sein', 'Man wiederholt das CT erst morgen'], answer: 1, explain: 'A falsch: In den ersten Stunden ist ein Infarkt im CT oft unsichtbar. B richtig: Frisches Blut wäre hell; nun folgen CT-Angiographie und die Entscheidung zur Lyse. C falsch: Das wäre eine gefährliche Fehldeutung. D falsch: Es wäre als helle Linse sichtbar. E falsch: Zeit ist Hirn. Merkhilfe: Das frühe CT sucht Blut, nicht den Infarkt.' },
    { q: 'Ein bettlägeriger Patient hat einen brettharten Bauch und kann nicht stehen; ein CT ist gerade nicht verfügbar. Welche Aufnahme sucht am besten nach freier Luft?', options: ['Abdomen in Rückenlage', 'Abdomen in Linksseitenlage', 'Abdomen in Rechtsseitenlage', 'Bariumeinlauf', 'Mammographie'], answer: 1, explain: 'A falsch: In Rückenlage verteilt sich die Luft vorn und ist kaum sichtbar. B richtig: Die Luft steigt nach rechts oben zwischen Leber und Bauchwand. C falsch: Dort stört die Luft im Magen. D falsch: Barium in der Bauchhöhle verursacht eine schwere Peritonitis. E falsch: untersucht die Brust. Merkhilfe: Links liegen, Luft über der Leber.' },
    { q: 'Welcher Patient darf ohne weitere Klärung nicht in den MRT-Raum?', options: ['Patient mit Hüftprothese aus Titan', 'Metallarbeiter mit früherem Splitter im Auge', 'Patientin mit Fischallergie', 'Patient mit Zahnfüllungen', 'Patientin mit eGFR 25 ohne geplantes Kontrastmittel'], answer: 1, explain: 'A falsch: Titan ist nicht ferromagnetisch, Ausweis kurz prüfen. B richtig: Ein Eisensplitter kann sich bewegen und das Auge zerstören; vorher Röntgen oder CT der Augenhöhle. C falsch: Sie spielt keine Rolle. D falsch: Sie stören höchstens das Bild. E falsch: Nur Gadolinium wäre kritisch, nicht das Magnetfeld. Merkhilfe: Eisen und Elektronik sind die Feinde des MRT.' }
  ],
  fall: {
    titel: 'Das CT ist dringend – aber Niere, Schilddrüse und Allergie sprechen dagegen?',
    grund: 'Herr M., 71 Jahre, kommt mit dem Rettungsdienst, weil er seit drei Stunden plötzlich schlecht Luft bekommt.',
    anamnese: 'Triage: dringend, Monitorplatz. „Wann genau hat es angefangen?“ – beim Aufstehen, von einer Minute zur anderen. „Tut das Atmen weh?“ – ja, rechts. „Ist ein Bein dicker?“ – das linke, seit vier Tagen; vor einer Woche zehn Stunden Autofahrt. „Haben Sie schon einmal Kontrastmittel bekommen?“ – „Vor sechs Jahren, danach hatte ich juckende Quaddeln am Bauch, nach einer Tablette war es weg.“ Im alten Arztbrief steht das Präparat Iomeprol. „Haben Sie etwas an Niere oder Schilddrüse?“ – „Nierenwerte etwas schlecht, und Knoten am Hals.“ „Welche Medikamente nehmen Sie?“ – Metformin 2 × 500 mg, Ramipril 5 mg. Keine Blutung, keine Operation.',
    befunde: 'Blutdruck 128/76 mmHg, Puls 112/min, Atemfrequenz 24/min, SpO₂ 90 % ohne Sauerstoff, Temperatur 37,4 °C. Lunge seitengleich belüftet, kein Giemen. Linker Unterschenkel 4 cm dicker, druckschmerzhaft. Schilddrüse mit tastbarem Knoten rechts, unterer Rand tastbar, kein Stridor, kein Zittern.',
    diagnostik: 'EKG: Sinustachykardie. Wells-Score 7,5 Punkte (hohe Wahrscheinlichkeit), daher kein D-Dimer. Kreatinin 1,7 mg/dl, eGFR 42 ml/min (stabil gegenüber dem Vorwert), Kalium 4,6 mmol/l, TSH unter 0,05 mU/l, fT4 und fT3 normal, hs-Troponin T 31 ng/l. CT-Angiographie: Füllungsdefekte in den rechten Unterlappenarterien, rechter Ventrikel nicht erweitert, kein Infiltrat, Struma nicht hinter dem Brustbein.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 71 Jahre, vorstellen, der sich mit seit drei Stunden bestehender akuter Atemnot und atemabhängigem Thoraxschmerz vorgestellt hat. Das linke Bein ist seit vier Tagen geschwollen, vor einer Woche unternahm er eine lange Autofahrt. Er ist kreislaufstabil, tachykard und hypoxämisch. Bei hoher klinischer Wahrscheinlichkeit habe ich ohne D-Dimer eine CT-Angiographie veranlasst. Als Risiken bestanden eine eGFR von 42, eine latente Hyperthyreose bei Knotenstruma und eine frühere leichte Kontrastmittelreaktion. Das CT zeigt eine Lungenembolie der rechten Unterlappenarterien ohne Rechtsherzbelastung. Ich schlage Antikoagulation, stationäre Überwachung und Kontrolle von Niere und Schilddrüse vor.',
      diagnose: 'Akute Lungenembolie rechts bei Verdacht auf tiefe Beinvenenthrombose links; CT mit jodhaltigem Kontrastmittel bei eGFR 42, latenter Hyperthyreose und früherer leichter Überempfindlichkeitsreaktion.',
      ddx: 'Pneumonie (kein Infiltrat, kaum Fieber); Pneumothorax (seitengleiches Atemgeräusch, CT); akutes Koronarsyndrom (keine ST-Veränderung, Troponin durch Embolie erklärbar, Verlauf kontrollieren); Aortendissektion (kein Vernichtungsschmerz, seitengleiche Pulse); Herzinsuffizienz (keine Stauung, einseitige Beinschwellung).',
      vorgehen: 'Schritt 1: Sauerstoff, Monitor, zwei Zugänge, Labor. Schritt 2: Weil die Wahrscheinlichkeit hoch ist und keine Blutung besteht, beginnt die Antikoagulation schon vor dem Bild. Schritt 3: Alternative prüfen. Der Ultraschall der Beinvenen könnte die Thrombose beweisen; die Ventilations-Perfusions-Szintigraphie wäre jodfrei, ist nachts aber nicht verfügbar. Schritt 4: Sie rufen Radiologie und Oberarzt an und wägen ab: Der Nutzen überwiegt. Niere: eGFR über 30, keine spezielle Hydratation nötig. Metformin: Die ESUR gibt es weiter, die DDG pausiert in diesem Bereich; das Haus pausiert bis zur Kontrolle nach 48 Stunden. Schilddrüse: Natriumperchlorat 30 Tropfen sofort, ohne das CT zu verzögern. Allergie: anderes Präparat als Iomeprol, Notfallwagen bereit, 30 Minuten Beobachtung. Aufklärung und Abwägung dokumentieren Sie.',
      therapie: 'Enoxaparin 1 mg/kg s. c. alle 12 Stunden, danach Umstellung auf Apixaban 2 × 10 mg für 7 Tage, dann 2 × 5 mg, mindestens 3 Monate. Perchlorat erneut nach dem CT, dann 3 × 15 Tropfen für 7–14 Tage; Blutbild und Hautausschlag beachten. Überwachung: Puls, Sättigung, Blutdruck, Blutungszeichen; Kreatinin nach 48 Stunden, TSH und fT4 nach 2–4 Wochen. Warnzeichen für eine Krise erklären Sie: „Bei Fieber, Herzrasen oder starker Unruhe kommen Sie sofort.“ In den Arztbrief gehören das verträgliche Kontrastmittel, die Reaktion auf Iomeprol, die Abklärung der Schilddrüsenknoten und die Dauer der Antikoagulation.'
    }
  }
});
