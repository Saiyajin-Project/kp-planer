STUDY_CONTENT.add({
  units: ['copd'],
  title: 'COPD',
  verified: '2026-12-31',
  tiefe: 'voll',
  guidelines: [
    'Nationale VersorgungsLeitlinie COPD (2. Auflage, 2021)',
    'S2k-Leitlinie Fachärztliche Diagnostik und Therapie der COPD (DGP, AWMF 020-006, 2026)',
    'GOLD-Report (2027) – ergänzend, ABE-Einteilung',
    'S2k-Leitlinie Langzeit-Sauerstofftherapie (AWMF 020-002, DGP, 2020)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, 2021)',
    'STIKO-Empfehlungen Pneumokokken-, Influenza-, RSV-Impfung (2023/2024)',
    'S2k-Leitlinie Nichtinvasive Beatmung als Therapie der akuten respiratorischen Insuffizienz (AWMF 020-004, DGP, 2023)',
    'S2k-Leitlinie Nichtinvasive und invasive Beatmung als Therapie der chronischen respiratorischen Insuffizienz (AWMF 020-008, DGP, 2017)',
    'S3-Leitlinie Rauchen und Tabakabhängigkeit: Screening, Diagnostik und Behandlung (AWMF 076-006, 2021)',
    'Rote-Hand-Brief Fluorchinolone (BfArM 2019)'
  ],
  sources: ['Amboss-Zusammenfassung S. 39–42', 'Lernkarten S. 161–163', '444 S. 199–209', 'Lehrbuch KP Medizin S. 30, 166–167', 'Last Minute Pharmakologie S. 84, 89–90', 'Medikamentenprofile S. 30', '50 EKG-Fälle S. 25', 'EKG-Kurs S. 31'],
  lecture: [
    { h: '1. Einführung', html: `<p>Bei der <b>COPD</b> sind die Atemwege dauerhaft verengt (Obstruktion). Ein bronchienerweiterndes Spray hebt das nicht ganz auf. Dahinter stehen <b>chronische Bronchitis</b> und <b>Lungenemphysem</b> (zerstörte Lungenbläschen), fast immer durch Rauchen.</p>
<p>Eine akute Verschlechterung heißt <b>Exazerbation</b> (AECOPD).</p>
<p class="kt"><b>Merke:</b> Drei Fragen bei jeder AECOPD: Wie viel Sauerstoff? Steigt das CO₂, braucht er eine Maskenbeatmung (NIV)? Was war der Auslöser?</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Bronchiolen</b> haben keinen Knorpel. Nur der elastische Zug des Lungengewebes hält sie offen.</li>
<li><b>Ausatmen ist das Problem:</b> Bei COPD fehlt dieser Zug. Die Bronchiolen fallen zusammen, Luft bleibt gefangen (<b>Air Trapping</b>), die Lunge überbläht.</li>
<li><b>Lungenfunktion:</b> Obstruktion = FEV₁/FVC ↓. Überblähung = Residualvolumen (RV) ↑. Emphysem = Diffusionskapazität (DLCO) ↓, weil Austauschfläche fehlt.</li>
<li><b>Partialinsuffizienz:</b> nur paO₂ ↓, der Gasaustausch ist gestört.</li>
<li><b>Globalinsuffizienz:</b> paO₂ ↓ und paCO₂ ↑, die Atempumpe ist erschöpft.</li>
<li><b>pH:</b> CO₂ bildet Säure. Akut sinkt der pH, chronisch gleicht die Niere mit Bikarbonat (HCO₃⁻) aus.</li></ul>
<p><b>Warum schadet zu viel Sauerstoff?</b> Er hebt die schützende Gefäßverengung in schlecht belüfteten Bereichen auf. Außerdem bindet sauerstoffreiches Hämoglobin weniger CO₂ (Haldane-Effekt). Folge: <b>CO₂-Narkose</b>.</p>
<p class="kt"><b>Merke:</b> Sauerstoff nie verweigern, sondern auf SpO₂ 88–92 % einstellen und das CO₂ mit einer BGA kontrollieren.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Rauch lockt Makrophagen, CD8-T-Lymphozyten und Neutrophile an. Die <b>Neutrophilen-Elastase</b> baut das Lungengerüst ab. Ihr Gegenspieler <b>α₁-Antitrypsin</b> wird durch Rauch unwirksam oder fehlt angeboren (Genotyp PiZZ).</p>
<table><tr><th>Schaden</th><th>Folge</th></tr>
<tr><td><b>Chronische Bronchitis:</b> viel Schleim, Flimmerhärchen geschädigt</td><td>Husten, Auswurf, Infekte</td></tr>
<tr><td><b>Kleine Atemwege:</b> verdickt, vernarbt</td><td>Feste Obstruktion, FEV₁ ↓</td></tr>
<tr><td><b>Emphysem:</b> Alveolenwände zerstört</td><td>DLCO ↓, Atemwegskollaps, Überblähung</td></tr></table>
<ul><li><b>Raucher-Emphysem:</b> zentrilobulär, Oberlappen. <b>α₁-Antitrypsin-Mangel:</b> panlobulär, Unterlappen, junger Patient.</li>
<li><b>Belastungsluftnot:</b> Schnelles Atmen verkürzt die Ausatmung. Luft und Überdruck (intrinsischer PEEP) bleiben in der Lunge.</li>
<li><b>Lippenbremse:</b> Gegendruck hält die Bronchiolen offen.</li>
<li><b>Cor pulmonale:</b> Hypoxie verengt die Lungengefäße, das rechte Herz versagt.</li>
<li><b>Begleitkrankheiten:</b> KHK, Herzinsuffizienz, Kachexie, Osteoporose, Depression, Lungenkrebs.</li>
<li><b>Exazerbation:</b> Meist verengt ein Infekt die Atemwege, die Atempumpe ermüdet.</li></ul>
<table><tr><th>Pink Puffer (Emphysem-Typ)</th><th>Blue Bloater (Bronchitis-Typ)</th></tr>
<tr><td>Hager, rosig, starke Luftnot, paCO₂ normal</td><td>Übergewichtig, zyanotisch, Ödeme, paCO₂ ↑, früh Cor pulmonale</td></tr></table>
<p class="kt"><b>Merke:</b> Pink Puffer und Blue Bloater sind Extreme; die meisten Patienten haben Mischformen.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td><b>A</b>uswurf und <b>H</b>usten, vor allem morgens</td><td>Nachts sammelt sich Schleim</td></tr>
<tr><td><b>A</b>temnot, erst bei Belastung</td><td>Dynamische Überblähung</td></tr>
<tr><td>Giemen</td><td>Enge Atemwege schwingen</td></tr>
<tr><td>Beinödeme, gestaute Halsvenen</td><td>Cor pulmonale</td></tr>
<tr><td>Kopfschmerz am Morgen</td><td>Nächtlicher CO₂-Anstieg</td></tr></table>
<p><b>Exazerbation:</b> über wenige Tage mehr Luftnot, mehr Auswurf, eitriger (purulenter) Auswurf (<b>Anthonisen-Kriterien</b>).</p>
<ul><li><b>Leicht:</b> nur mehr Bedarfsspray.</li>
<li><b>Mittelschwer:</b> zusätzlich Kortison und/oder Antibiotikum, ambulant.</li>
<li><b>Schwer:</b> Krankenhaus.</li>
<li><b>Alarmzeichen:</b> Ruheluftnot, Sprechdyspnoe, Atemfrequenz (AF) über 30/min, paradoxe Atmung (Bauch geht beim Einatmen nach innen), Blutdruckabfall, Bewusstseinstrübung.</li>
<li><b>CO₂-Narkose:</b> Schläfrigkeit, Kopfschmerz, warme gerötete Haut, <b>Flapping Tremor</b>.</li>
<li><b>Trommelschlägelfinger</b> sind bei COPD allein ungewöhnlich: Karzinom, Bronchiektasen, Fibrose suchen.</li></ul>
<p class="kt"><b>Merke:</b> Ein COPD-Patient, der plötzlich ruhig und schläfrig wird, ist ein Notfall: sofort BGA.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Wie viele Stockwerke schaffen Sie? Müssen Sie stehen bleiben?“</td><td>Schwere nach mMRC</td></tr>
<tr><td>„Kommt morgens Schleim hoch? Welche Farbe? War Blut dabei?“</td><td>Bronchitis; Blut: Tumor, Tuberkulose</td></tr>
<tr><td>„Was ist heute anders? Wie oft brauchten Sie das Notfallspray?“</td><td>Exazerbation, Auslöser</td></tr>
<tr><td>„Kam die Luftnot plötzlich? Schmerzen in der Brust? Bein geschwollen? Können Sie flach liegen?“</td><td>Pneumothorax, Lungenembolie, Infarkt, Herzinsuffizienz</td></tr>
<tr><td>„Wie viele Zigaretten am Tag, seit wann?“</td><td>Packungsjahre</td></tr>
<tr><td>„Hatten Sie im Beruf mit Staub oder Dämpfen zu tun?“</td><td>Berufskrankheit (BK)</td></tr>
<tr><td>„Wie oft gab es im letzten Jahr Verschlechterungen? Krankenhaus? Maskenbeatmung?“</td><td>Gruppe E, Hochrisiko</td></tr>
<tr><td>„Zeigen Sie mir bitte, wie Sie Ihr Spray benutzen.“</td><td>Falsche Technik täuscht Therapieversagen vor</td></tr>
<tr><td>„Haben Sie Sauerstoff zu Hause? Abgenommen? Geimpft?“</td><td>Schwere; Tumor; Impflücken</td></tr>
<tr><td>„Haben Sie eine Patientenverfügung? Möchten Sie im Notfall künstlich beatmet werden?“</td><td>Therapieziel</td></tr></table>
<p><b>Packungsjahre (py)</b> = Packungen pro Tag × Raucherjahre. Beispiel: 30 Zigaretten täglich, 40 Jahre: 1,5 × 40 = 60.</p>
<p class="kt"><b>Merke:</b> Mit dem Patienten einfach sprechen, in Fachsprache dokumentieren.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte:</b> AF selbst zählen, SpO₂ immer mit Sauerstoffmenge notieren.</li>
<li><b>Ansehen:</b> Lippenbremse, <b>Kutschersitz</b> (vorgebeugt, Arme auf den Knien), Atemhilfsmuskulatur, <b>Fassthorax</b>, blaue Zunge, Ödeme.</li>
<li><b>Hoover-Zeichen:</b> Das flache Zwerchfell (Diaphragma) zieht den unteren Brustkorb beim Einatmen nach innen.</li>
<li><b>Tasten:</b> Stimmfremitus abgeschwächt, weil Luft schlecht leitet.</li>
<li><b>Klopfen:</b> hypersonor, Lungengrenzen tief und kaum verschieblich (normal etwa 4–6 cm).</li>
<li><b>Abhören:</b> leises Atemgeräusch, verlängertes Exspirium, Giemen (hoch), Brummen (tief).</li>
<li><b>Herz:</b> leise Töne.</li></ol>
<table><tr><th>Gefährlicher Befund</th><th>Denken an</th></tr>
<tr><td>Kaum Atemgeräusch („silent chest“)</td><td>Kaum noch Luftfluss</td></tr>
<tr><td>Einseitig fehlendes Atemgeräusch, hypersonor</td><td>Pneumothorax</td></tr>
<tr><td>Feuchte Rasselgeräusche</td><td>Einseitig: Pneumonie; beidseits basal: Lungenödem</td></tr>
<tr><td>Einseitig dicke Wade</td><td>Lungenembolie</td></tr></table>
<p><b>Dokumentation:</b> „Fassthorax, hypersonor, leises AG, Giemen beidseits, keine RG, keine Ödeme, wach, orientiert.“</p>
<p class="kt"><b>Merke:</b> Silent chest ist kein gutes, sondern ein lebensbedrohliches Zeichen.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Diagnose:</b> Klinik + Risikofaktor + FEV₁/FVC &lt; 0,7 (GOLD) <b>nach</b> Bronchodilatation. Die NVL bevorzugt den altersabhängigen Grenzwert LLN, weil 0,7 bei Alten zu oft anzeigt.</p>
<ul><li><b>Spirometrie</b> nur im stabilen Zustand, nicht in der Exazerbation. Bodyplethysmographie zeigt die Überblähung; mit DLCO auch nötig, wenn die Spirometrie normal ist, der Verdacht aber bleibt.</li>
<li><b>Bronchospasmolysetest:</b> 400 µg Salbutamol, nach 15 Minuten neu messen. Reversibel = FEV₁-Anstieg ≥ 12 % <b>und</b> ≥ 200 ml. Fast normal: eher Asthma.</li></ul>
<table><tr><th>GOLD-Grad</th><th>1 leicht</th><th>2 mittel</th><th>3 schwer</th><th>4 sehr schwer</th></tr>
<tr><td>FEV₁ vom Soll</td><td>≥ 80 %</td><td>50–79 %</td><td>30–49 %</td><td>&lt; 30 %</td></tr></table>
<table><tr><th>Gruppe</th><th>Exazerbationen im letzten Jahr</th><th>Beschwerden</th></tr>
<tr><td><b>A</b></td><td>Keine</td><td>mMRC 0–1, CAT &lt; 10</td></tr>
<tr><td><b>B</b></td><td>Keine</td><td>mMRC ≥ 2, CAT ≥ 10</td></tr>
<tr><td><b>E</b></td><td>≥ 1 mittelschwere oder schwere <span class="tag new">NEU</span> (seit GOLD 2026)</td><td>Egal</td></tr></table>
<p><b>mMRC</b> (0–4) misst die Luftnot: 2 = langsamer als Gleichaltrige. <b>CAT</b>: acht Fragen, maximal 40 Punkte.</p>
<p><b>BGA</b> bei schwerer Exazerbation, SpO₂ ≤ 92 % oder Bewusstseinsänderung, erneut 30–60 Minuten nach jeder Sauerstoffänderung, weil die Pulsoxymetrie nie das CO₂ zeigt. Oft reicht Kapillarblut vom Ohrläppchen.</p>
<table><tr><th>Befund</th><th>pH</th><th>paCO₂</th><th>HCO₃⁻</th></tr>
<tr><td>Partialinsuffizienz</td><td>Normal</td><td>Normal oder ↓</td><td>Normal</td></tr>
<tr><td>Chronische Hyperkapnie</td><td>Normal</td><td>↑</td><td>↑</td></tr>
<tr><td>Akute Azidose</td><td>&lt; 7,35</td><td>&gt; 45 mmHg</td><td>Normal</td></tr>
<tr><td>Akut auf chronisch</td><td>&lt; 7,35</td><td>Stark ↑</td><td>↑</td></tr></table>
<ul><li><b>Röntgen-Thorax:</b> sucht Pneumonie, Pneumothorax, Stauung, Tumor. Emphysem: schwarze Lunge, flache Zwerchfelle.</li>
<li><b>Labor:</b> Blutbild mit <b>Eosinophilen</b>, CRP, PCT, Kalium, Kreatinin, Blutzucker; je nach Verdacht Troponin, NT-proBNP, D-Dimer.</li>
<li><b>α₁-Antitrypsin:</b> einmal bei jedem Patienten (WHO).</li>
<li><b>Keime:</b> Sputumkultur bei schwerer Exazerbation, in der Infektsaison PCR auf Influenza, SARS-CoV-2, RSV.</li>
<li><b>EKG:</b> P pulmonale (hohes P in II, III, aVF), Rechtstyp, Rhythmusstörungen. Echo: Druck und Pumpfunktion.</li></ul>
<p class="kt"><b>Merke:</b> GOLD 1–4 zeigt, wie eng die Atemwege sind; nur A/B/E steuert die Therapie.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Merkmal</th><th>Asthma</th><th>COPD</th></tr>
<tr><td>Beginn</td><td>Oft Kindheit, Jugend</td><td>Meist nach dem 40. Lebensjahr</td></tr>
<tr><td>Ursache</td><td>Oft Allergie</td><td>Rauchen (ca. 90 %)</td></tr>
<tr><td>Verlauf</td><td>Anfälle, beschwerdefreie Zeiten</td><td>Langsam fortschreitend</td></tr>
<tr><td>Entzündung</td><td>Eosinophil</td><td>Neutrophil</td></tr>
<tr><td>Obstruktion</td><td>Reversibel</td><td>Bleibt bestehen</td></tr>
<tr><td>DLCO</td><td>Normal</td><td>Beim Emphysem ↓</td></tr>
<tr><td>Eosinophile, FeNO</td><td>Häufig ↑</td><td>Meist normal</td></tr>
<tr><td>Basis</td><td>ICS; LABA nie allein</td><td>LAMA und/oder LABA; ICS nie allein</td></tr></table>
<p>Bei beidem (früher „Asthma-COPD-Overlap“) <b>immer mit ICS</b> behandeln.</p>
<table class="mix"><tr><th>Andere Ursache</th><th>Hinweis</th><th>Test</th></tr>
<tr><td><b>Pneumonie</b></td><td>Fieber, einseitige Rasselgeräusche</td><td>Röntgen, CRP</td></tr>
<tr><td><b>Pneumothorax</b></td><td>Plötzlich, einseitiger Schmerz</td><td>Röntgen, Sonographie</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzlich, Tachykardie, kein Infekt</td><td>Wells-Score, D-Dimer, CT-Angiographie</td></tr>
<tr><td><b>Herzinsuffizienz, Infarkt</b></td><td>Orthopnoe, Brustschmerz</td><td>EKG, Troponin, NT-proBNP, Echo</td></tr>
<tr><td><b>Medikamente</b></td><td>Opioide, Sedativa, nicht kardioselektive Betablocker</td><td>Medikamentenliste</td></tr>
<tr><td><b>Bronchiektasen</b></td><td>Täglich viel eitriger Auswurf</td><td>CT</td></tr>
<tr><td><b>Karzinom, Tuberkulose</b></td><td>Bluthusten, Gewichtsverlust</td><td>Röntgen, CT</td></tr>
<tr><td><b>Lungenfibrose</b></td><td>Knisterrasseln</td><td>Restriktion: FVC ↓, FEV₁/FVC normal oder ↑</td></tr></table>
<p class="kt"><b>Merke:</b> Nicht jede Luftnot bei COPD ist eine Exazerbation; Röntgen und EKG gehören immer dazu.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Dauertherapie: zuerst ohne Medikamente</b></p>
<ul><li><b>Rauchstopp</b> bremst als einzige Maßnahme den Funktionsverlust: Beratung plus Nikotinersatz oder Vareniclin.</li>
<li><b>Impfen:</b> Influenza, Pneumokokken (PCV20), COVID-19, RSV, Herpes zoster, Pertussis.</li>
<li><b>Training, Reha, Atemphysiotherapie</b>, Schulung.</li></ul>
<p>Namen: SA = kurz, LA = lang wirksam; MA = Anticholinergikum, BA = β₂-Mimetikum.</p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Achtung</th></tr>
<tr><td><b>SABA</b> (bei Bedarf)</td><td>Salbutamol 100 µg/Hub, 1–2 Hübe</td><td>Zittern, Tachykardie, Kalium ↓</td></tr>
<tr><td><b>SAMA</b></td><td>Ipratropium 20 µg/Hub, 2 Hübe bis 4×/Tag</td><td>Engwinkelglaukom, Harnverhalt</td></tr>
<tr><td><b>LAMA</b></td><td>Tiotropium 2,5 µg/Hub, 2 Hübe 1×/Tag</td><td>Wie SAMA; schwere Niereninsuffizienz</td></tr>
<tr><td><b>LABA</b></td><td>Formoterol 12 µg 1-0-1</td><td>Tachyarrhythmie, schwere KHK, Hyperthyreose</td></tr>
<tr><td><b>ICS</b></td><td>Nur in fester Kombination</td><td>Pneumonie, Mundsoor: Mund ausspülen</td></tr>
<tr><td><b>Roflumilast</b> (PDE-4-Hemmer)</td><td>250 µg 1×/Tag für 4 Wochen, dann 500 µg</td><td>Nicht bei Untergewicht, Depression mit Suizidgedanken; nie mit Theophyllin</td></tr>
<tr><td><b>Azithromycin</b> (off-label)</td><td>250 mg 1×/Tag oder 500 mg 3×/Woche</td><td>QT-Verlängerung: vorher EKG; Hörminderung</td></tr></table>
<ol><li><b>Alle:</b> Bedarfsspray (SABA und/oder SAMA).</li>
<li><b>Gruppe A:</b> LAMA (GOLD 2027).</li>
<li><b>Gruppe B oder E:</b> LAMA + LABA.</li>
<li><b>Weiter Exazerbationen, Eosinophile ≥ 300/µl:</b> plus ICS. Bei 100–300/µl erwägen (deutsche Leitlinie 2026: ab über 100/µl), unter 100/µl kaum Nutzen.</li>
<li><b>Ohne Eosinophilie:</b> Roflumilast (chronische Bronchitis, FEV₁ &lt; 50 %) oder Azithromycin.</li>
<li><b>Trotz Dreifachtherapie, Eosinophile ≥ 300/µl:</b> Dupilumab 300 mg s.c. alle 2 Wochen.</li></ol>
<p>Nach 3 Monaten prüfen. Vor jeder Steigerung Inhalationstechnik zeigen lassen. Kardioselektive Betablocker sind erlaubt. Nicht empfohlen: Theophyllin, Kortisontabletten auf Dauer.</p>
<ul><li><b>LTOT</b> (Langzeit-Sauerstoff, ≥ 15 h/Tag): stabil gemessen paO₂ ≤ 55 mmHg oder 56–60 mmHg mit Polyglobulie oder Cor pulmonale. Nur ohne Rauchen, sonst Brandgefahr.</li>
<li><b>Heim-NIV:</b> Beschwerden plus paCO₂ tags ≥ 50 mmHg, nachts ≥ 55 mmHg oder ≥ 53 mmHg etwa zwei Wochen nach beatmeter Exazerbation.</li></ul>
<p><b>B. Exazerbation: in dieser Reihenfolge</b></p>
<table><tr><th>Schritt</th><th>Was tun?</th><th>Achtung</th></tr>
<tr><td>1. Lagern</td><td>Aufrecht, Beine herab</td><td>Beruhigen, aber keine Sedativa</td></tr>
<tr><td>2. Sauerstoff</td><td>1–2 l/min, Ziel <b>88–92 %</b>, BGA nach 30–60 min</td><td>Nie abrupt abstellen</td></tr>
<tr><td>3. Vernebler</td><td>Salbutamol 2,5 mg + Ipratropium 0,5 mg, dann alle 4–6 h</td><td>Bei Hyperkapnie mit Druckluft, Sauerstoff separat</td></tr>
<tr><td>4. Kortison</td><td><b>Prednisolon 40 mg</b> 1×/Tag p.o., <b>5 Tage</b></td><td>Kein Ausschleichen; Blutzucker</td></tr>
<tr><td>5. Antibiotikum, nur bei Indikation</td><td>Amoxicillin/Clavulansäure 875/125 mg p.o. 2–3×/Tag oder Ampicillin/Sulbactam 3 g i.v. 3×/Tag, 5(–7) Tage</td><td>Penicillinallergie: Doxycyclin (Tag 1 200 mg, dann 100 mg) oder Clarithromycin 500 mg 2×/Tag</td></tr>
<tr><td>6. Thromboseprophylaxe</td><td>Enoxaparin 40 mg s.c. 1×/Tag</td><td>Nierenfunktion</td></tr>
<tr><td>7. NIV</td><td>pH &lt; 7,35 und paCO₂ &gt; 45 mmHg trotz 1–6</td><td>Rechtzeitig beginnen</td></tr>
<tr><td>8. Herzinsuffizienz</td><td>Furosemid 40 mg i.v.</td><td>Oft gemeinsam</td></tr></table>
<ul><li><b>Antibiotikum wann?</b> Eitriger Auswurf plus mehr Luftnot oder mehr Auswurf, Beatmung oder hohes PCT.</li>
<li><b>Pseudomonas-Risiko</b> (FEV₁ &lt; 30 %, Bronchiektasen, früherer Nachweis, häufige Antibiotika): Piperacillin/Tazobactam 4,5 g i.v. 3–4×/Tag.</li>
<li><b>Nicht geben:</b> Theophyllin, Mukolytika, Benzodiazepine. „NAC“ statt „ACC“ schreiben, weil man „ASS“ lesen kann.</li></ul>
<p><b>NIV über Mund-Nasen-Maske</b></p>
<ul><li><b>Start:</b> EPAP 4–6 cmH₂O, IPAP 10–12, rasch auf 16–20 cmH₂O steigern. BGA nach 1–2 Stunden.</li>
<li><b>Nicht bei</b> fehlender Spontanatmung, Schnappatmung, verlegten Atemwegen, Erbrechen, Ileus, oberer Magen-Darm-Blutung, frischer Gesichtsverletzung, Kreislaufinstabilität, starker Unruhe.</li>
<li><b>CO₂-Bewusstseinstrübung</b> ist kein absolutes Hindernis: NIV-Versuch auf der Intensivstation.</li>
<li><b>Intubation</b> bei Atemstillstand, Bewusstlosigkeit, Kreislaufversagen oder NIV-Versagen, wenn der Patient sie wünscht.</li></ul>
<p class="kt"><b>Merke:</b> Bessert sich die BGA unter NIV nicht, nicht abwarten, sondern Intubation besprechen.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Ankunft in der ZNA:</b> Rettungsdienst-Sauerstoff nicht abstellen, sondern auf 88–92 % herunterregeln. BGA.</li>
<li><b>Erste 15 Minuten:</b> ABCDE, Monitor, Vernebler, Zugang, Labor, EKG, Röntgen. Im KIS: „AECOPD – Infiltrat? Pneumothorax? Stauung?“</li>
<li><b>Ort:</b> pH normal: Normalstation. pH 7,30–7,35: IMC mit NIV. pH &lt; 7,30: IMC oder Intensivstation (ITS) mit Intubationsbereitschaft. Bewusstseinstrübung, instabil: ITS. SOP beachten.</li>
<li><b>Oberarzt (OA) sofort</b> bei pH &lt; 7,35, Bewusstseinstrübung, AF über 30/min, Erschöpfung, Verdacht auf Pneumothorax, Embolie oder Infarkt, unklarem Therapieziel.</li>
<li><b>SBAR:</b> „Herr K., 71, schwere AECOPD, GOLD 3. pH 7,29, pCO₂ 68, wach, erschöpft. Ich möchte NIV auf der IMC beginnen. Kommen Sie bitte?“</li>
<li><b>Aufklären:</b> „In Ihrem Blut staut sich Kohlendioxid, das macht Sie müde. Eine Maske unterstützt Ihre Atmung.“ Therapieziel klären und dokumentieren.</li>
<li><b>Entlassen</b>, wenn stabil, Bedarfsspray höchstens etwa alle 4 Stunden, Technik sicher.</li>
<li><b>Arztbrief:</b> GOLD-Grad und Gruppe, ICD-10-GM J44.1-, Kortison mit Enddatum, Rauchstopp, Impfungen, Reha, DMP, Hausarzt in 1–2 Wochen, Sauerstoff nach 3 Monaten neu prüfen.</li></ol>
<p>Begründeten Verdacht auf Berufskrankheit der Unfallversicherung melden (§ 202 SGB VII).</p>
<p class="kt"><b>Merke:</b> In jeder Kurve steht das Sauerstoffziel 88–92 %, nicht nur eine Literzahl.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Notfall</th><th>Sofort tun</th></tr>
<tr><td><b>CO₂-Narkose</b></td><td>Sauerstoff auf 88–92 % reduzieren (nicht abstellen), BGA, Oberarzt und Intensivteam, NIV oder Intubation, Opioide und Sedativa absetzen</td></tr>
<tr><td><b>Pneumothorax:</b> plötzlich, einseitig leise</td><td>In der Regel Thoraxdrainage</td></tr>
<tr><td><b>Dekompensiertes Cor pulmonale</b></td><td>Sauerstoff nach Ziel, vorsichtig Schleifendiuretikum</td></tr>
<tr><td><b>Blutdruckabfall unter invasiver Beatmung</b></td><td>Überblähung: kurz vom Gerät trennen, dann niedrigere Frequenz, längere Ausatemzeit. Pneumothorax ausschließen</td></tr></table>
<p><b>Therapieresistente Luftnot, vor allem palliativ:</b> Morphin niedrig dosiert (z. B. 2–2,5 mg i.v. oder s.c.). Atmung, Bewusstsein und CO₂ kontrollieren.</p>
<p class="kt"><b>Merke:</b> Plötzliche Verschlechterung: zuerst Pneumothorax ausschließen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst AECOPD:</b> ABCDE → aufsetzen → Sauerstoff 88–92 % → BGA → Vernebler → Prednisolon 40 mg, 5 Tage → Antibiotikum bei eitrigem Auswurf → Röntgen, EKG, Labor → NIV bei pH &lt; 7,35 → Ort.</p>
<p><b>Häufige Fehler:</b> Sauerstoff verweigern oder ohne Ziel geben, ICS allein, automatisch Antibiotikum.</p>
<p class="kt"><b>Merke:</b> Der pH entscheidet über die NIV, nicht die Sättigung.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfall-Untersuchungsschema)</dd><dt>AECOPD</dt><dd>akute Exazerbation der COPD</dd><dt>AG</dt><dd>Atemgeräusch</dd><dt>AF</dt><dd>Atemfrequenz</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BK</dt><dd>Berufskrankheit</dd><dt>CAT</dt><dd>COPD Assessment Test</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung (chronic obstructive pulmonary disease)</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DLCO</dt><dd>Diffusionskapazität für Kohlenmonoxid</dd><dt>DMP</dt><dd>Disease-Management-Programm</dd><dt>EPAP</dt><dd>exspiratorischer positiver Atemwegsdruck</dd><dt>FEV₁</dt><dd>Einsekundenkapazität (forciertes exspiratorisches Volumen in 1 Sekunde)</dd><dt>FVC</dt><dd>forcierte Vitalkapazität</dd><dt>GOLD</dt><dd>Global Initiative for Chronic Obstructive Lung Disease</dd><dt>HCO₃⁻</dt><dd>Bikarbonat</dd><dt>ICS</dt><dd>inhalatives Kortikosteroid</dd><dt>IMC</dt><dd>Intermediate Care (Überwachungsstation)</dd><dt>IPAP</dt><dd>inspiratorischer positiver Atemwegsdruck</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>LABA</dt><dd>langwirksames β₂-Mimetikum</dd><dt>LAMA</dt><dd>langwirksames Anticholinergikum (Muskarinrezeptor-Antagonist)</dd><dt>LLN</dt><dd>unterer Grenzwert der Norm (lower limit of normal)</dd><dt>LTOT</dt><dd>Langzeit-Sauerstofftherapie (long-term oxygen therapy)</dd><dt>mMRC</dt><dd>modified Medical Research Council (Dyspnoe-Skala)</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>NVL</dt><dd>Nationale VersorgungsLeitlinie</dd><dt>paCO₂ / paO₂</dt><dd>arterieller Kohlendioxid- / Sauerstoffpartialdruck</dd><dt>PCT</dt><dd>Procalcitonin</dd><dt>PDE-4</dt><dd>Phosphodiesterase 4</dd><dt>PEEP</dt><dd>positiver endexspiratorischer Druck</dd><dt>py</dt><dd>pack years (Packungsjahre)</dd><dt>RV</dt><dd>Residualvolumen</dd><dt>SABA</dt><dd>kurzwirksames β₂-Mimetikum</dd><dt>SAMA</dt><dd>kurzwirksames Anticholinergikum</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation (Übergabeschema)</dd><dt>SpO₂</dt><dd>pulsoxymetrische Sauerstoffsättigung</dd><dt>ZNA</dt><dd>Zentrale Notaufnahme</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Chronische, meist progrediente Atemwegserkrankung mit nicht vollständig reversibler Obstruktion (FEV₁/FVC < 0,7 nach Bronchodilatation) durch Entzündung der kleinen Atemwege und/oder Emphysem',
      'Chronische Bronchitis: produktiver Husten an den meisten Tagen über ≥ 3 Monate in 2 aufeinanderfolgenden Jahren',
      'Emphysem: irreversible Erweiterung und Destruktion der Lufträume distal der terminalen Bronchiolen (Diffusionskapazität ↓)',
      'Ursachen: Rauchen (ca. 90 %), Passivrauch, berufliche Stäube/Gase, Biomasse-Rauch; α₁-Antitrypsin-Mangel (junge Patienten, panlobuläres Unterlappenemphysem) – AAT bei jedem COPD-Patienten einmal bestimmen'
    ] },
    { h: 'Klinik & Diagnostik', points: [
      'AHA-Symptome: Auswurf (morgens), Husten, Atemnot (zuerst bei Belastung); Spätfolgen: Kachexie, Zyanose, Fassthorax, Cor pulmonale (Ödeme, Halsvenenstauung)',
      'Befund: verlängertes Exspirium, Giemen/Brummen, hypersonorer Klopfschall, tiefstehendes, wenig verschiebliches Zwerchfell (Diaphragma), leises Atemgeräusch beim Emphysem',
      'Spirometrie im stabilen Zustand (nicht in der Exazerbation), Bodyplethysmographie (RV/ITGV ↑), DLCO; BGA bei SpO₂ < 92 %',
      'Röntgen-Thorax (Überblähung, Ausschluss Tumor/Infiltrat), ggf. CT (Emphysemverteilung, Bronchiektasen, Lungenkrebs-Früherkennung), EKG/Echo (Cor pulmonale), Blut-Eosinophile, α₁-Antitrypsin',
      'Symptomlast: mMRC-Dyspnoeskala (≥ 2 = hoch) bzw. CAT (≥ 10 = hoch)'
    ] },
    { h: 'Einteilung', points: [
      'Spirometrischer Schweregrad (GOLD 1–4): FEV₁ ≥ 80 % / 50–79 % / 30–49 % / < 30 % Soll – beschreibt die Obstruktion, steuert aber nicht die Therapie',
      'GOLD-Gruppen (seit 2023 ABE): A = keine Exazerbation, wenig Symptome; B = keine Exazerbation, viele Symptome; E = ≥ 1 mittelschwere oder schwere Exazerbation im letzten Jahr (seit GOLD 2026; bis 2025: ≥ 2 oder ≥ 1 mit Krankenhausaufnahme)',
      'NVL 2021: Therapie nach Symptomlast und Exazerbationsrisiko, Überprüfung nach 3 Monaten'
    ] },
    { h: 'Nichtmedikamentöse Therapie', points: [
      'Rauchstopp = wichtigste Maßnahme (einzige, die den FEV₁-Verlust verlangsamt): Beratung, Nikotinersatz, Vareniclin',
      'Impfungen (STIKO): Influenza jährlich, Pneumokokken (PCV20), COVID-19, RSV (ab 60 mit chronischer Lungenerkrankung)',
      'Körperliches Training, Lungensport, pneumologische Rehabilitation (v. a. nach Exazerbation), Atemphysiotherapie (Lippenbremse), Schulung, Ernährung (Kachexie)',
      'Langzeit-O₂ (≥ 15 h/Tag) bei paO₂ in Ruhe ≤ 55 mmHg bzw. 56–60 mmHg mit Cor pulmonale/Polyglobulie; Heimbeatmung (NIV) bei chronischer Hyperkapnie',
      'Lungenvolumenreduktion (Ventile, OP) oder Transplantation bei schwerem Emphysem in Zentren'
    ] },
    { h: 'Medikamentöse Langzeittherapie', points: [
      'Bedarfsmedikation: SABA (Salbutamol) und/oder SAMA (Ipratropium)',
      'Wenig Symptome: ein langwirksamer Bronchodilatator (LAMA wie Tiotropium oder LABA wie Formoterol, Indacaterol)',
      'Viele Symptome oder Exazerbationen: LAMA + LABA',
      'Exazerbationen trotz LAMA/LABA und Eosinophile ≥ 300/µl: + ICS (Triple-Therapie); ICS nie als Monotherapie, Pneumonierisiko ↑',
      'Weitere Optionen: Roflumilast (FEV₁ < 50 %, chronische Bronchitis, Exazerbationen), Azithromycin-Dauertherapie (Ex-Raucher, off-label), Dupilumab (Typ-2-COPD mit Eosinophilie)'
    ] },
    { h: 'Akute Exazerbation (AECOPD)', points: [
      'Akute Verschlechterung der Symptome; meist viral oder bakteriell (H. influenzae, Pneumokokken, Moraxella); DD Pneumonie, LAE, Herzinsuffizienz, Pneumothorax',
      'Sitzende Lagerung, O₂ titriert auf SpO₂ 88–92 %, BGA',
      'SABA ± SAMA inhalativ (Vernebler/Dosieraerosol), Prednisolon 40 mg/Tag p.o. für 5 Tage',
      'Antibiotika bei purulentem Sputum oder schwerer/beatmungspflichtiger Exazerbation, z. B. Aminopenicillin/β-Laktamase-Inhibitor; bei Pseudomonas-Risiko pseudomonaswirksam',
      'NIV bei hyperkapnischer Azidose (pH < 7,35, paCO₂ > 45 mmHg); Intubation bei NIV-Versagen, Bewusstlosigkeit, Kreislaufinstabilität; Thromboseprophylaxe'
    ] },
    { h: 'Prüfungsfalle', points: [
      'COPD-Patient mit Atemnot nie O₂ vorenthalten – aber auf 88–92 % titrieren',
      'Spirometrische Diagnose immer nach Bronchodilatation und im stabilen Zustand',
      'Junger Patient (< 45 J.) oder Nichtraucher mit Emphysem → α₁-Antitrypsin-Mangel',
      'Theophyllin nur noch Reserve (geringe therapeutische Breite); Roflumilast nie mit Theophyllin kombinieren (beide hemmen Phosphodiesterasen); keine oralen Steroide als Dauertherapie',
      'Begleiterkrankungen beachten: Anticholinergika vorsichtig bei Engwinkelglaukom und Prostatahyperplasie (Harnverhalt), β₂-Mimetika vorsichtig bei Tachyarrhythmie und KHK; Mukolytika (Ambroxol, Acetylcystein) nicht routinemäßig',
      'EKG bei Rechtsherzbelastung: Drehung der Herzachse nach rechts (Steil-/Rechtstyp, bei Emphysem auch Sagittaltyp), P pulmonale – Details siehe Pulmonale Hypertonie'
    ] }
  ],
  updates: [
    { text: 'Neue deutsche Facharzt-Leitlinie (2026): bei Beschwerden LAMA + LABA; ICS + LABA allein nicht empfohlen; Dreifachtherapie bei weiteren Exazerbationen und Eosinophilen über 100/µl. Differenzialblutbild und α₁-Antitrypsin einmal bei jedem. CT, wenn Beschwerden und Lungenfunktion nicht zusammenpassen.', ref: 'S2k-Leitlinie COPD (DGP 2026)' },
    { text: 'GOLD-Gruppen ABCD wurden 2023 durch ABE ersetzt (C und D zu E zusammengefasst); ICS-Indikation an Exazerbationen und Blut-Eosinophile (≥ 300/µl) geknüpft.', ref: 'GOLD 2025; NVL COPD 2021' },
    { text: 'Seit GOLD 2026 genügt eine einzige mittelschwere oder schwere Exazerbation im letzten Jahr für Gruppe E (vorher zwei mittelschwere oder eine mit Krankenhausaufnahme). GOLD 2027 empfiehlt in Gruppe A als Start ein LAMA statt „LAMA oder LABA“. Viele Bücher und Kliniken nutzen noch die alte Grenze: beide kennen.', ref: 'GOLD 2026 und 2027' },
    { text: 'Systemische Steroide in der Exazerbation: Prednisolon 40 mg für 5 Tage (statt 5–14 Tage bzw. initial 100 mg i.v.).', ref: 'NVL COPD 2021' },
    { text: 'Notiz aus 444: O₂ 2 l/min pauschal – laut Leitlinie Gabe nach Zielbereich SpO₂ 88–92 %.', ref: 'S3-Leitlinie Sauerstoff (AWMF 2021)' },
    { text: 'Pneumokokken: einmalig PCV20 statt PPSV23 mit Auffrischung alle 5 Jahre (Lernkarten-Angabe veraltet).', ref: 'STIKO 2023' },
    { text: 'Notiz aus 444: bei Vorhofflimmern in der Exazerbation Verapamil statt Betablocker – laut NVL COPD und ESC dürfen und sollen kardioselektive Betablocker (Bisoprolol, Metoprolol) bei COPD gegeben werden.', ref: 'NVL COPD 2021; ESC-Leitlinie Herzinsuffizienz 2026' },
    { text: 'Theophyllin als Eskalation in der Akuttherapie (444, Amboss) – heute weder akut noch als Dauertherapie empfohlen (geringe therapeutische Breite).', ref: 'NVL COPD 2021' },
    { text: 'LABA + ICS ohne LAMA (Amboss-Schema für die alten Gruppen C/D) wird bei COPD nicht mehr empfohlen; bei Indikation für ICS gleich LAMA + LABA + ICS.', ref: 'GOLD 2025' },
    { text: 'α₁-Antitrypsin: einmal bei jedem COPD-Patienten bestimmen, nicht nur unter 50 Jahren (Amboss).', ref: 'WHO-Empfehlung; GOLD 2025' }
  ],
  bilder: [
    {titel: "COPD: gesunde und kranke Lunge", abschnitt: "3. Krankheitsverständnis", text: "Oben gesunde Alveolen: viele kleine Bläschen mit großer Oberfläche. Unten bei COPD/Emphysem: Die Wände zwischen den Bläschen sind zerstört, es entstehen wenige große, schlaffe Blasen. Dadurch fehlt Austauschfläche (DLCO ↓), und die Atemwege fallen beim Ausatmen zusammen (Air Trapping, Überblähung).", quelle: "Wikimedia Commons", lizenz: "Public domain", link: "https://commons.wikimedia.org/wiki/File:Copd_versus_healthy_lung.jpg", privat: false, src: "data:image/webp;base64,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"}
  ],
  notes: {
    'nicht vollständig reversibler Obstruktion': 'Die Bronchien bleiben auch nach einem bronchienerweiternden Spray eng. Das unterscheidet COPD vom Asthma, wo die Enge weitgehend verschwindet.',
    'nach Bronchodilatation': 'Man misst erst, nachdem der Patient ein bronchienerweiterndes Spray inhaliert hat. Was dann noch eng ist, ist die bleibende COPD-Obstruktion.',
    'distal der terminalen Bronchiolen': 'Hinter den kleinsten luftleitenden Bronchien, also im Bereich der Alveolen, wo der Gasaustausch stattfindet.',
    'α₁-Antitrypsin-Mangel': 'α₁-Antitrypsin schützt die Lunge vor eiweißspaltenden Enzymen der Entzündungszellen. Fehlt es (angeboren), wird die Lunge schon in jungen Jahren zerstört, oft auch ohne Rauchen.',
    'panlobuläres Unterlappenemphysem': 'Die Lungenläppchen sind komplett zerstört, vor allem in den Unterlappen. Beim Raucher-Emphysem sind eher die Oberlappen betroffen.',
    'AHA-Symptome': 'Merkhilfe für die drei Leitsymptome: Auswurf, Husten, Atemnot.',
    'Kachexie': 'Starker Gewichts- und Muskelverlust. Die Atemarbeit verbraucht viel Energie, dazu kommt die Entzündung im ganzen Körper.',
    'mMRC-Dyspnoeskala': 'Kurzer Fragebogen (0–4) dazu, ab welcher Belastung der Patient Luftnot bekommt.',
    'CAT': 'COPD Assessment Test: acht Fragen zu Husten, Auswurf, Luftnot, Schlaf, Energie. Mehr Punkte = mehr Beschwerden.',
    'beschreibt die Obstruktion, steuert aber nicht die Therapie': 'Die FEV₁ sagt, wie eng die Bronchien sind. Welche Medikamente der Patient braucht, richtet sich aber nach Beschwerden und Exazerbationen.',
    'Exazerbation': 'Akute Verschlechterung: mehr Luftnot, mehr Husten, mehr oder eitriger Auswurf, über das normale Maß hinaus. Oft durch Infekte ausgelöst.',
    'Vareniclin': 'Medikament zur Rauchentwöhnung: dockt am Nikotin-Rezeptor an, mildert das Verlangen und macht Zigaretten weniger „belohnend“.',
    'Heimbeatmung (NIV) bei chronischer Hyperkapnie': 'Der Patient wird nachts zu Hause über eine Maske beatmet. Die Atemmuskulatur erholt sich, das CO₂ sinkt.',
    'Lungenvolumenreduktion (Ventile, OP)': 'Stark überblähte, funktionslose Lungenteile werden ausgeschaltet (Ventile in den Bronchien oder Operation). Die gesünderen Teile und das Zwerchfell arbeiten dann besser.',
    'SAMA': 'Kurzwirksamer Anticholinergikum-Bronchienerweiterer (Ipratropium).',
    '(Triple-Therapie)': 'Drei Wirkstoffe zusammen: LAMA + LABA + inhalatives Kortison. Kortison nützt bei COPD vor allem, wenn viele Eosinophile da sind.',
    'Pneumonierisiko ↑': 'Inhalatives Kortison schwächt die lokale Abwehr in den Atemwegen. COPD-Patienten bekommen darunter häufiger Lungenentzündungen.',
    'Roflumilast': 'Tablette (PDE-4-Hemmer), die die Entzündung in den Bronchien dämpft. Senkt Exazerbationen bei chronischer Bronchitis.',
    'Azithromycin-Dauertherapie (Ex-Raucher, off-label)': 'Niedrig dosiertes Antibiotikum über Monate. Es wirkt hier vor allem entzündungshemmend und senkt Exazerbationen. „Off-label“: für diese Anwendung nicht offiziell zugelassen.',
    'purulentem Sputum': 'Eitriger (gelb-grüner) Auswurf. Bei der COPD-Exazerbation ein Hinweis auf bakterielle Beteiligung.',
    'Pseudomonas-Risiko': 'Z. B. sehr schwere COPD, häufige Antibiotika, bekannter Pseudomonas-Nachweis. Dann braucht man Antibiotika, die Pseudomonas erfassen.',
    'Theophyllin nur noch Reserve (geringe therapeutische Breite)': 'Wirksame und giftige Dosis liegen nah beieinander. Schon leicht zu hohe Spiegel verursachen Rhythmusstörungen und Krampfanfälle.',
    'AAT': 'Alpha-1-Antitrypsin: Schutzeiweiß der Lunge gegen Enzyme aus Entzündungszellen. Fehlt es angeboren, entsteht früh ein Emphysem.',
    'ABE': 'GOLD-Einteilung der COPD in die Gruppen A, B und E nach Beschwerden und Exazerbationen (E = Exazerbationen); seit 2023 ersetzt sie die alten Gruppen A–D.',
    'AECOPD': 'Acute Exacerbation of COPD: akute Verschlechterung der COPD über das normale Maß hinaus, meist durch einen Infekt.',
    'BGA': 'Blutgasanalyse: misst pO₂, pCO₂, pH, Bikarbonat und Base Excess im (meist arteriellen) Blut.',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'COVID-19': 'Coronavirus Disease 2019: die Erkrankung durch das Virus SARS-CoV-2.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; deutlich genauer als das Röntgenbild, aber mit höherer Strahlendosis.',
    'DD': 'Differenzialdiagnose: andere Erkrankungen, die ähnliche Beschwerden machen und ausgeschlossen werden müssen.',
    'DLCO': 'Diffusionskapazität für Kohlenmonoxid: misst, wie gut Gas aus den Alveolen ins Blut übertritt. Erniedrigt bei Emphysem, Lungenfibrose und Lungengefäßerkrankungen.',
    'EKG': 'Elektrokardiogramm: Ableitung der elektrischen Herzaktivität.',
    'FEV₁': 'Forced Expiratory Volume in 1 Sekunde, Einsekundenkapazität: Luftmenge, die nach tiefer Einatmung in der ersten Sekunde maximal ausgeatmet wird.',
    'FVC': 'Forcierte Vitalkapazität: Luftmenge, die nach tiefer Einatmung mit voller Kraft insgesamt ausgeatmet wird.',
    'GOLD': 'Global Initiative for Chronic Obstructive Lung Disease: internationales Expertengremium, das jährlich Empfehlungen zur COPD herausgibt.',
    'ICS': 'Inhalative Kortikosteroide: Kortison zum Inhalieren, hemmt die Entzündung der Atemwege.',
    'ITGV': 'Intrathorakales Gasvolumen: Luft, die nach normaler Ausatmung noch in der Lunge ist, gemessen in der Bodyplethysmographie. Erhöht bei Überblähung.',
    'LABA': 'Long-Acting Beta-2-Agonist: lang wirksamer Bronchienerweiterer (z. B. Formoterol, Salmeterol), wirkt etwa 12–24 h.',
    'LAE': 'Lungenarterienembolie: Ein Blutgerinnsel (meist aus den Beinvenen) verstopft eine Lungenarterie.',
    'LAMA': 'Long-Acting Muscarinic Antagonist: lang wirksames Anticholinergikum (z. B. Tiotropium), erweitert die Bronchien über 24 h.',
    'NVL': 'Nationale VersorgungsLeitlinie: deutsche Leitlinie für häufige Krankheiten, gemeinsam von vielen Fachgesellschaften.',
    'PCV20': '20-valenter Pneumokokken-Konjugatimpfstoff: schützt gegen 20 Pneumokokken-Typen; von der STIKO u. a. ab 60 Jahren empfohlen.',
    'RSV': 'Respiratorisches Synzytial-Virus: häufiger Erreger von Atemwegsinfekten; gefährlich für Säuglinge und alte Menschen, Impfung ab 75 bzw. ab 60 mit Risiko.',
    'RV': 'Residualvolumen: Luft, die auch nach maximaler Ausatmung in der Lunge bleibt (ca. 1–1,5 l). Erhöht bei Überblähung (Emphysem).',
    'SABA': 'Short-Acting Beta-2-Agonist: kurz wirksamer Bronchienerweiterer (z. B. Salbutamol), wirkt nach Minuten für etwa 4–6 h; Bedarfsspray.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen in Deutschland heraus.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Pulsoxymeter (S = Sättigung, p = pulsoxymetrisch). Normal ≥ 94–95 %.',
    'Typ-2-COPD': 'COPD mit Typ-2-Entzündung: viele eosinophile Granulozyten im Blut, ähnlich wie beim allergischen Asthma; spricht auf Kortison und Antikörper wie Dupilumab an.',
    'paCO₂': 'Arterieller Kohlendioxid-Partialdruck: normal 35–45 mmHg. Zeigt direkt, wie gut die Lunge ventiliert.',
    'KHK': 'Koronare Herzkrankheit: Verengung der Herzkranzgefäße durch Arteriosklerose.',
    'ABCDE': 'Notfall-Untersuchungsschema: Atemweg (Airway), Atmung (Breathing), Kreislauf (Circulation), neurologischer Zustand (Disability), Rest des Körpers (Exposure) – in dieser Reihenfolge prüfen und behandeln.',
    'ACC': 'Handelsname eines Präparats mit N-Acetylcystein (Schleimlöser). Handschriftlich leicht mit „ASS“ zu verwechseln – deshalb „NAC“ anordnen.',
    'AF': 'Atemfrequenz: Atemzüge pro Minute, normal etwa 12–20/min; über 30/min ist ein Alarmzeichen.',
    'AG': 'Atemgeräusch: das Geräusch, das man beim Abhören über der Lunge hört (normal vesikulär).',
    'ASS': 'Acetylsalicylsäure (z. B. Aspirin): Schmerzmittel und Thrombozytenhemmer.',
    'Asthma-COPD-Overlap': 'Früherer Begriff für Patienten mit Merkmalen von Asthma und COPD. Die NVL nutzt ihn nicht mehr; man behandelt dann nach Asthma-Regeln mit inhalativem Kortison.',
    'BA': 'Im Kürzel SABA/LABA: Beta-Agonist, also β₂-Mimetikum (bronchienerweiternd über β₂-Rezeptoren).',
    'BK': 'Berufskrankheit: Krankheit durch die berufliche Tätigkeit, in der Berufskrankheiten-Verordnung mit Nummer aufgeführt (z. B. BK 4111). Zuständig ist die gesetzliche Unfallversicherung.',
    'CD8': 'CD8-T-Lymphozyten (zytotoxische T-Zellen): Abwehrzellen, die bei der COPD vermehrt in der Bronchialwand liegen und Gewebe schädigen.',
    'CO₂': 'Kohlendioxid: entsteht im Stoffwechsel und wird abgeatmet. Steigt es im Blut, wird das Blut sauer (respiratorische Azidose).',
    'CRP': 'C-reaktives Protein: Entzündungswert im Blut, steigt vor allem bei bakteriellen Infektionen.',
    'DMP': 'Disease-Management-Programm: strukturiertes Behandlungsprogramm der Krankenkassen für chronische Krankheiten (z. B. COPD, Asthma) mit regelmäßigen Kontrollen beim Hausarzt.',
    'EPAP': 'Exspiratorischer positiver Atemwegsdruck: der niedrigere Druck der NIV beim Ausatmen. Er hält die Atemwege offen und gleicht den intrinsischen PEEP aus.',
    'FeNO': 'Fraktioniertes exhaliertes Stickstoffmonoxid: in der Ausatemluft gemessen; erhöht bei eosinophiler (Typ-2-)Entzündung wie beim allergischen Asthma.',
    'HCO₃⁻': 'Bikarbonat: Puffer im Blut (normal 22–26 mmol/l). Bei chronisch erhöhtem CO₂ hält die Niere mehr Bikarbonat zurück und gleicht den pH aus.',
    'Heim-NIV': 'Nichtinvasive Beatmung zu Hause, meist nachts über eine Maske, bei chronisch erhöhtem CO₂.',
    'ICD-10-GM': 'Deutsche Fassung (German Modification) der internationalen Klassifikation der Krankheiten; jede Diagnose im Arztbrief bekommt einen solchen Code.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation, z. B. für NIV oder engmaschiges Monitoring.',
    'IPAP': 'Inspiratorischer positiver Atemwegsdruck: der höhere Druck der NIV beim Einatmen. Der Unterschied zum EPAP unterstützt die Atemmuskeln und senkt das CO₂.',
    'ITS': 'Intensivstation: Station für lebensbedrohlich Kranke mit Beatmung und Kreislaufunterstützung.',
    'KIS': 'Krankenhausinformationssystem: elektronisches System der Klinik für Befunde, Anforderungen und Dokumentation.',
    'LA': 'Im Kürzel LABA/LAMA: Long-Acting, also langwirksam (12–24 h) – für die Dauertherapie.',
    'LLN': 'Lower Limit of Normal: unterer Normwert, abhängig von Alter, Größe und Geschlecht. Liegt FEV₁/FVC darunter, besteht eine Obstruktion.',
    'LTOT': 'Long-Term Oxygen Therapy, Langzeit-Sauerstofftherapie: mindestens 15 Stunden Sauerstoff täglich zu Hause bei chronischer Hypoxämie.',
    'MA': 'Im Kürzel SAMA/LAMA: Muscarinic Antagonist, also Anticholinergikum (hemmt den Vagus-Reiz an den Bronchien).',
    'NAC': 'N-Acetylcystein: Schleimlöser. In Anordnungen „NAC“ schreiben, nicht den Handelsnamen „ACC“, damit keine Verwechslung mit ASS entsteht.',
    'NT-proBNP': 'Herzhormon-Vorstufe, die bei Dehnung der Herzkammern freigesetzt wird; erhöht bei Herzinsuffizienz, normaler Wert macht sie unwahrscheinlich.',
    'OA': 'Oberarzt bzw. Oberärztin: erfahrener Facharzt, der Assistenzärzte anleitet und im Dienst als „Hintergrund“ entscheidet.',
    'PCR': 'Polymerase-Kettenreaktion: Labortest, der Erbgut von Erregern (z. B. Influenza, SARS-CoV-2, RSV) im Abstrich nachweist.',
    'PCT': 'Procalcitonin: Laborwert, der vor allem bei bakteriellen Infektionen steigt; hilft bei der Entscheidung für oder gegen ein Antibiotikum.',
    'PDE-4': 'Phosphodiesterase 4: Enzym in Entzündungszellen. Roflumilast hemmt es und dämpft so die Entzündung.',
    'PEEP': 'Positiver endexspiratorischer Druck: Druck, der am Ende der Ausatmung in der Lunge bleibt. Beim intrinsischen PEEP entsteht er durch gefangene Luft.',
    'PiZZ': 'Schwerste häufige Genvariante des α₁-Antitrypsin-Mangels (beide Genkopien mit der Z-Mutation): sehr niedrige Spiegel, frühes Emphysem und mögliche Leberschäden.',
    'QT': 'QT-Zeit im EKG: Dauer der Kammererregung und -rückbildung. Manche Medikamente (z. B. Makrolide) verlängern sie und können gefährliche Rhythmusstörungen auslösen.',
    'RG': 'Rasselgeräusche: Nebengeräusche beim Abhören, wenn Flüssigkeit oder Schleim in Alveolen oder Atemwegen ist.',
    'SA': 'Im Kürzel SABA/SAMA: Short-Acting, also kurzwirksam (4–6 h) – für den Bedarf.',
    'SARS-CoV-2': 'Das Coronavirus, das COVID-19 auslöst.',
    'SBAR': 'Schema für Telefonate und Übergaben: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).',
    'SGB': 'Sozialgesetzbuch: deutsches Gesetzbuch zur Sozialversicherung; SGB V regelt die Krankenversicherung, SGB VII die Unfallversicherung.',
    'SOP': 'Standard Operating Procedure: schriftliche Arbeitsanweisung der Klinik für häufige Abläufe.',
    'WHO': 'Weltgesundheitsorganisation (World Health Organization).',
    'ZNA': 'Zentrale Notaufnahme des Krankenhauses.',
    'aVF': 'Eine der Extremitätenableitungen im EKG (Blick von unten auf das Herz).',
    'cmH₂O': 'Zentimeter Wassersäule: Einheit für Beatmungsdrücke (1 cmH₂O ≈ 1 mbar).',
    'pCO₂': 'Kohlendioxid-Partialdruck im Blut; in der kapillären BGA praktisch gleich dem arteriellen paCO₂.',
    'Air Trapping': '„Gefangene Luft“: Die kleinen Atemwege fallen beim Ausatmen zu, bevor die Luft draußen ist; die Lunge bleibt überbläht.',
    'Haldane-Effekt': 'Sauerstoffreiches Hämoglobin bindet weniger CO₂. Gibt man viel Sauerstoff, wird CO₂ aus dem Hämoglobin verdrängt und steigt im Blut.',
    'Hoover-Zeichen': 'Der untere Rippenbogen zieht sich beim Einatmen nach innen, weil das flache Zwerchfell an den Rippen zieht – Zeichen starker Überblähung.',
    'Flapping Tremor': 'Grobschlägiges Flattern der nach oben abgewinkelten Hände (Asterixis); Zeichen einer Stoffwechselstörung des Gehirns, z. B. bei hohem CO₂ oder Leberversagen.',
    'Anthonisen-Kriterien': 'Drei Zeichen der Exazerbation: mehr Luftnot, mehr Auswurf, eitriger Auswurf. Je mehr vorliegen (besonders der eitrige Auswurf), desto eher nützt ein Antibiotikum.'
  },
  flashcards: [
    { q: 'Welcher Spirometriewert sichert die Diagnose COPD?', a: 'FEV₁/FVC < 0,7 nach Bronchodilatation.' },
    { q: 'Wie ist die chronische Bronchitis definiert?', a: 'Produktiver Husten ≥ 3 Monate in 2 aufeinanderfolgenden Jahren.' },
    { q: 'Was ist die wichtigste Einzelmaßnahme bei COPD?', a: 'Rauchstopp.' },
    { q: 'Welche COPD-Patienten gehören zur GOLD-Gruppe E?', a: '≥ 1 mittelschwere oder schwere Exazerbation im letzten Jahr (seit GOLD 2026). Bis 2025: ≥ 2 oder ≥ 1 mit Krankenhausaufnahme.' },
    { q: 'Wann gibt man bei COPD zusätzlich ein inhalatives Kortikosteroid (ICS)?', a: 'Bei Exazerbationen trotz LAMA/LABA und Blut-Eosinophilen ≥ 300/µl – nie als Monotherapie.' },
    { q: 'Welche Sauerstoffsättigung ist in der COPD-Exazerbation das Ziel?', a: 'SpO₂ 88–92 %.' },
    { q: 'Welches Kortison gibt man bei akuter COPD-Exazerbation, in welcher Dosis und wie lange?', a: 'Prednisolon 40 mg/Tag für 5 Tage.' },
    { q: 'Wann ist bei akuter COPD-Exazerbation eine nichtinvasive Beatmung (NIV) indiziert?', a: 'Hyperkapnische Azidose: pH < 7,35 und paCO₂ > 45 mmHg.' },
    { q: 'Wann ist bei COPD eine Langzeit-Sauerstofftherapie (LTOT) indiziert?', a: 'paO₂ in Ruhe ≤ 55 mmHg bzw. 56–60 mmHg mit Cor pulmonale/Polyglobulie; ≥ 15 h/Tag.' },
    { q: 'Wann denken Sie bei einem Emphysem an einen α₁-Antitrypsin-Mangel?', a: 'Junges Alter, Nichtraucher, basal betontes panlobuläres Emphysem, Leberbeteiligung.' },
    { q: 'Was bedeutet bei COPD ein Wert ≥ 2 auf der Atemnot-Skala mMRC?', a: 'Hohe Symptomlast (geht langsamer als Gleichaltrige/muss Pausen machen).' },
    { q: 'Warum steigt bei einem COPD-Patienten unter zu viel Sauerstoff das CO₂?', a: 'Vor allem weil die hypoxische Vasokonstriktion aufgehoben wird (Belüftung und Durchblutung passen schlechter) und durch den Haldane-Effekt – weniger durch einen fehlenden Atemantrieb.' },
    { q: 'Ab wann gilt der Bronchospasmolysetest als positiv (relevante Reversibilität)?', a: 'FEV₁-Anstieg um ≥ 12 % und ≥ 200 ml etwa 15 Minuten nach Salbutamol.' },
    { q: 'Welcher Emphysemtyp passt zum Raucher, welcher zum α₁-Antitrypsin-Mangel?', a: 'Raucher: zentrilobulär, Oberlappen. α₁-Antitrypsin-Mangel: panlobulär, Unterlappen.' },
    { q: 'Wie deuten Sie diese BGA bei COPD: pH 7,30, paCO₂ 66 mmHg, HCO₃⁻ 32 mmol/l?', a: 'Akut-auf-chronische hyperkapnische Azidose (hohes Bikarbonat = chronisch, niedriger pH = akut) → NIV-Indikation.' },
    { q: 'Warum betreibt man den Vernebler bei COPD mit Hyperkapnie mit Druckluft?', a: 'Ein Sauerstoffvernebler braucht 6–8 l/min O₂ und würde das CO₂ steigern; Sauerstoff gibt man getrennt nach Ziel-SpO₂ über die Nasenbrille.' },
    { q: 'Welches Antibiotikum ist bei COPD-Exazerbation mit eitrigem Auswurf erste Wahl?', a: 'Amoxicillin/Clavulansäure p.o. bzw. Ampicillin/Sulbactam i.v. für 5(–7) Tage; bei Pseudomonas-Risiko Piperacillin/Tazobactam.' },
    { q: 'Was ist das Hoover-Zeichen bei COPD?', a: 'Der untere Rippenbogen zieht sich beim Einatmen nach innen – das tiefstehende, flache Zwerchfell (Diaphragma) zieht an den Rippen (Überblähung).' },
    { q: 'Welche Voraussetzungen hat eine Langzeit-Sauerstofftherapie?', a: 'Messung im stabilen Zustand (nicht in der Exazerbation), BGA-Titration ohne relevanten CO₂-Anstieg und Rauchstopp (Brandgefahr).' },
    { q: 'Dürfen COPD-Patienten Betablocker bekommen?', a: 'Ja – kardioselektive Betablocker (Bisoprolol, Metoprolol) bei Herzinsuffizienz, KHK oder Vorhofflimmern; nicht selektive meiden.' },
    { q: 'Mit welchen Drücken startet man die nichtinvasive Beatmung (NIV) bei COPD-Exazerbation?', a: 'EPAP 4–6 cmH₂O, IPAP ab 10–12 cmH₂O rasch auf 16–20 cmH₂O steigern, Ziel-SpO₂ 88–92 %, BGA nach 1–2 h.' }
  ],
  pruefung: [
    { q: 'Ein 68-jähriger Raucher mit bekannter COPD kommt mit zunehmender Atemnot und gelbem Auswurf. Wie gehen Sie vor?', a: 'Ich gehe von einer akuten Exazerbation der COPD aus und prüfe zuerst Vitalparameter, Bewusstsein und Atemarbeit. Ich lagere den Patienten sitzend, gebe Sauerstoff titriert auf eine Sättigung von 88–92 % und mache eine BGA. Therapeutisch gebe ich Salbutamol und Ipratropium inhalativ sowie Prednisolon 40 mg für fünf Tage, wegen des purulenten Auswurfs zusätzlich ein Antibiotikum wie Amoxicillin/Clavulansäure. Ein Röntgen-Thorax schließt Pneumonie und Pneumothorax aus, EKG und Labor helfen bei der Abgrenzung von Herzinsuffizienz und Lungenembolie. Zeigt die BGA eine hyperkapnische Azidose mit pH unter 7,35, beginne ich eine nichtinvasive Beatmung.' },
    { q: 'Wie unterscheiden Sie Asthma und COPD?', a: 'Asthma beginnt meist in Kindheit oder Jugend, oft allergisch, verläuft variabel mit beschwerdefreien Intervallen, und die Obstruktion ist weitgehend reversibel. Die COPD betrifft meist Raucher über 40 Jahre, verläuft chronisch progredient mit Belastungsdyspnoe und persistierender Obstruktion. Bei Asthma sind Eosinophile und FeNO häufig erhöht und die Diffusionskapazität normal, beim Emphysem ist sie erniedrigt. Therapeutisch ist beim Asthma das ICS die Basis, bei der COPD stehen langwirksame Bronchodilatatoren im Vordergrund.' },
    { q: 'Wie behandeln Sie einen stabilen COPD-Patienten langfristig?', a: 'An erster Stelle stehen Rauchstopp, Impfungen gegen Influenza, Pneumokokken, COVID-19 und RSV sowie körperliches Training und Rehabilitation. Medikamentös beginne ich bei geringer Symptomlast mit einem langwirksamen Bronchodilatator, bei hoher Symptomlast oder Exazerbationen mit LAMA plus LABA, dazu ein SABA bei Bedarf. Bei weiteren Exazerbationen und Eosinophilen ab 300 pro Mikroliter ergänze ich ein ICS. Bei chronischer Hypoxämie prüfe ich die Indikation zur Langzeit-Sauerstofftherapie und bei Hyperkapnie zur Heimbeatmung.' },
    { q: 'Wie sichern Sie die Diagnose einer COPD?', a: 'Ich beginne mit der Anamnese: AHA-Symptome, Packungsjahre, berufliche Staubbelastung, Exazerbationen und Begleiterkrankungen. In der Untersuchung achte ich auf Fassthorax, hypersonoren Klopfschall, verlängertes Exspirium und Giemen. Gesichert wird die Diagnose im stabilen Zustand mit der Spirometrie und Bronchospasmolyse: Ein FEV₁/FVC-Verhältnis unter 0,7 bzw. unter dem unteren Normwert nach Bronchodilatation beweist die persistierende Obstruktion. Ergänzend mache ich eine Bodyplethysmographie und Diffusionsmessung, einen Röntgen-Thorax, ein Blutbild mit Eosinophilen und bestimme einmalig das α₁-Antitrypsin. Danach teile ich nach GOLD 1–4 und in die Gruppen A, B oder E ein.' },
    { q: 'Die BGA Ihres COPD-Patienten zeigt pH 7,29 und paCO₂ 68 mmHg. Was tun Sie?', a: 'Das ist eine hyperkapnische respiratorische Azidose, also ein Versagen der Atempumpe, und damit eine Indikation zur nichtinvasiven Beatmung. Ich informiere den Oberarzt, prüfe Kontraindikationen wie Erbrechen, verlegte Atemwege oder Kreislaufinstabilität und kläre das Therapieziel des Patienten. Die NIV beginnt über eine Mund-Nasen-Maske auf der Überwachungs- oder Intensivstation, mit einem EPAP von 4–6 und einem IPAP, das rasch auf etwa 16–20 cmH₂O gesteigert wird, Sauerstoff weiter auf eine Sättigung von 88–92 %. Nach ein bis zwei Stunden kontrolliere ich die BGA. Bessern sich pH und CO₂ nicht oder verschlechtert sich der Patient, bespreche ich ohne Verzögerung die Intubation.' },
    { q: 'Warum geben Sie einem COPD-Patienten in der Exazerbation nicht einfach 10 Liter Sauerstoff?', a: 'Bei Patienten mit Hyperkapnie-Risiko kann viel Sauerstoff das CO₂ weiter erhöhen. Der Hauptgrund ist, dass Sauerstoff die hypoxische Vasokonstriktion in schlecht belüfteten Bereichen aufhebt und so das Ventilations-Perfusions-Missverhältnis verschlechtert; hinzu kommt der Haldane-Effekt. Im Extremfall entsteht eine CO₂-Narkose. Ich verweigere den Sauerstoff aber nie, sondern titriere ihn auf eine Zielsättigung von 88–92 % und kontrolliere das CO₂ nach 30–60 Minuten mit einer BGA. Die Zielsättigung schreibe ich in die Anordnung, damit Pflege und Nachtdienst sie kennen.' },
    { q: 'Wann verordnen Sie eine Langzeit-Sauerstofftherapie, und worüber klären Sie auf?', a: 'Eine Langzeit-Sauerstofftherapie ist indiziert, wenn im stabilen Zustand in Ruhe mehrfach ein paO₂ von 55 mmHg oder weniger gemessen wird, oder 56 bis 60 mmHg bei Polyglobulie oder Cor pulmonale. Die Flussrate stelle ich mit einer BGA so ein, dass der paO₂ mindestens 60 mmHg erreicht, ohne dass das CO₂ relevant steigt. Der Patient muss den Sauerstoff mindestens 15 Stunden täglich nehmen, auch nachts, denn nur dann verlängert er das Leben. Ich kläre ihn darüber auf, dass er nicht rauchen darf, weil Brand- und Verbrennungsgefahr besteht, und dass offenes Feuer zu meiden ist. Wurde die Therapie nach einer Exazerbation begonnen, prüfe ich die Indikation nach etwa drei Monaten erneut.' },
    { q: 'Ihr COPD-Patient wird nach einer Exazerbation entlassen. Wie beugen Sie der nächsten vor?', a: 'Am wichtigsten ist der Rauchstopp, für den ich Beratung und Medikamente wie Nikotinersatz oder Vareniclin anbiete. Ich prüfe die Inhalationstechnik und passe die Dauertherapie an, bei Gruppe E mindestens LAMA plus LABA und bei Eosinophilen ab 300 pro Mikroliter zusätzlich ein inhalatives Kortison. Ich empfehle die Impfungen gegen Influenza, Pneumokokken, COVID-19 und RSV sowie eine pneumologische Rehabilitation und Lungensport. Der Patient bekommt einen schriftlichen Aktionsplan für Verschlechterungen und einen Termin beim Hausarzt in ein bis zwei Wochen. Im Arztbrief nenne ich außerdem das Enddatum des Kortisons und, falls nötig, die Kontrolle der Sauerstoffindikation nach drei Monaten.' }
  ],
  mcqs: [
    { q: 'Ein COPD-Patient hatte unter LAMA/LABA 2 Exazerbationen im letzten Jahr, die Eosinophilen liegen bei 420/µl. Was ist der nächste Schritt?', options: ['Absetzen von LABA', 'ICS-Monotherapie', 'Ergänzung eines ICS (Triple-Therapie)', 'Theophyllin als Erstes'], answer: 2, explain: 'A falsch: Bronchodilatation bleibt Basis. B falsch: ICS nie als Monotherapie bei COPD. C richtig: Exazerbationen + Eosinophile ≥ 300/µl. D falsch: Theophyllin nur Reserve.' },
    { q: 'BGA in der akuten COPD-Exazerbation (AECOPD): pH 7,30, paCO₂ 62 mmHg, SpO₂ 89 % unter 2 l O₂. Was ist indiziert?', options: ['O₂ auf 10 l/min erhöhen', 'Nichtinvasive Beatmung', 'Sofortige Intubation bei wachem Patienten', 'Nur Antibiose'], answer: 1, explain: 'A falsch: Hyperkapnie würde zunehmen, SpO₂ liegt im Ziel. B richtig: hyperkapnische Azidose. C falsch: Intubation erst bei NIV-Versagen/Kontraindikation. D falsch: unzureichend.' },
    { q: 'Ein 72-jähriger Patient mit bekannter COPD kommt mit dem Rettungsdienst unter 8 l/min Sauerstoff über Maske. SpO₂ 98 %, er ist schläfrig, aber erweckbar. Was tun Sie zuerst?', options: ['Sauerstoff unverändert lassen, die Sättigung ist gut', 'Sauerstoff komplett abstellen', 'Sauerstoff auf eine Ziel-SpO₂ von 88–92 % reduzieren und sofort eine BGA abnehmen', 'Midazolam gegen die Unruhe geben', 'Sättigung auf 100 % anheben'], answer: 2, explain: 'C ist richtig: Schläfrigkeit unter viel Sauerstoff spricht für eine CO₂-Retention; man titriert den Sauerstoff auf das Ziel und klärt das CO₂ mit der BGA. A ist falsch, weil 98 % bei Hyperkapnie-Risiko zu hoch ist. B ist falsch: Abruptes Abstellen führt zu einem gefährlichen Sättigungsabfall. D ist falsch, Sedativa verstärken die Hyperkapnie. E ist falsch, mehr Sauerstoff treibt das CO₂ weiter. Merkhilfe: schläfriger COPD-Patient = CO₂, bis das Gegenteil bewiesen ist.' },
    { q: 'Spirometrie im stabilen Zustand: FEV₁ vor Salbutamol 1,60 l, danach 1,72 l; FEV₁/FVC nach Salbutamol 0,58. Wie ist der Befund zu bewerten?', options: ['Asthma bronchiale, weil die FEV₁ gestiegen ist', 'Persistierende Obstruktion ohne relevante Reversibilität – passend zur COPD', 'Restriktive Ventilationsstörung', 'Normalbefund'], answer: 1, explain: 'B ist richtig: Der Anstieg beträgt 120 ml bzw. 7,5 %, also unter 200 ml und 12 %; FEV₁/FVC bleibt nach Bronchodilatation unter 0,7. A ist falsch, weil eine kleine Besserung kein Asthma beweist – entscheidend ist der Wert nach der Inhalation. C ist falsch: Bei Restriktion ist FEV₁/FVC normal oder erhöht. D ist falsch wegen der Obstruktion. Merkhilfe: COPD = nach dem Spray immer noch unter 0,7.' },
    { q: 'Ein stabiler COPD-Patient hat in Ruhe wiederholt einen paO₂ von 57 mmHg, der Hämatokrit liegt bei 58 %. Er raucht nicht mehr. Was ist richtig?', options: ['Keine LTOT, weil der paO₂ über 55 mmHg liegt', 'LTOT ist indiziert (paO₂ 56–60 mmHg mit Polyglobulie), mindestens 15 h/Tag', 'Sauerstoff nur bei Bedarf während Belastung', 'Aderlass statt Sauerstoff'], answer: 1, explain: 'B ist richtig: Zwischen 56 und 60 mmHg besteht die Indikation, wenn eine Polyglobulie (Hämatokrit ≥ 55 %) oder ein Cor pulmonale vorliegt. A ist falsch, weil die Zusatzkriterien übersehen werden. C ist falsch: Ein Nutzen für das Überleben besteht nur bei langer täglicher Anwendung. D ist falsch, die Polyglobulie ist Folge der Hypoxie, die man behandeln muss. Merkhilfe: 55 oder weniger immer, 56–60 nur mit Blut (Hämatokrit) oder Herz (Cor pulmonale).' },
    { q: 'Welche Maßnahme wird bei einer akuten COPD-Exazerbation nicht empfohlen?', options: ['Prednisolon 40 mg p.o. für 5 Tage', 'Ipratropium und Salbutamol über Vernebler', 'Theophyllin i.v.', 'Thromboseprophylaxe mit niedermolekularem Heparin', 'Sauerstoff mit Ziel-SpO₂ 88–92 %'], answer: 2, explain: 'C ist richtig (nicht empfohlen): Theophyllin hat eine geringe therapeutische Breite, verursacht Rhythmusstörungen und Krampfanfälle und bringt kaum Nutzen. A, B, D und E gehören zur leitliniengerechten Akuttherapie. Merkhilfe: In der AECOPD – Vernebler, Prednisolon, Sauerstoff nach Ziel, Heparin, ggf. Antibiotikum und NIV; Theophyllin gehört nicht dazu.' },
    { q: 'Ein 38-jähriger Nichtraucher hat Belastungsdyspnoe, die Spirometrie zeigt eine Obstruktion, das CT ein basal betontes panlobuläres Emphysem. Welche Untersuchung ist jetzt am wichtigsten?', options: ['Allergietest (Pricktest)', 'Bestimmung des α₁-Antitrypsin-Spiegels (ggf. mit Genotyp)', 'Schweißtest', 'Bronchoskopie mit Biopsie'], answer: 1, explain: 'B ist richtig: Junges Alter, Nichtraucher und panlobuläres Unterlappenemphysem sind typisch für einen α₁-Antitrypsin-Mangel. A ist falsch, Allergien erklären kein Emphysem. C (Mukoviszidose) würde eher Bronchiektasen und Infekte seit der Kindheit zeigen. D ist ohne Tumorverdacht nicht angezeigt. Merkhilfe: Jung + Nichtraucher + Emphysem unten = α₁-Antitrypsin.' },
    { q: 'Ein Patient mit AECOPD wird seit 2 Stunden mit NIV behandelt. pH vorher 7,28, jetzt 7,23; Atemfrequenz 38/min, er wird zunehmend unruhig. Was ist der nächste Schritt?', options: ['NIV-Drücke senken und abwarten', 'NIV unverändert über Nacht fortführen', 'Oberarzt/Intensivmedizin informieren und Intubation besprechen (Therapieziel beachten)', 'Sauerstoff auf 10 l/min erhöhen', 'Lorazepam gegen die Unruhe geben'], answer: 2, explain: 'C ist richtig: Fallender pH und steigende Atemfrequenz unter NIV bedeuten NIV-Versagen; eine verzögerte Intubation erhöht die Sterblichkeit. A und B sind falsch, weil sie die Verschlechterung hinnehmen. D behandelt nicht das Pumpenversagen und steigert das CO₂. E ist gefährlich, Sedativa vertiefen die Hyperkapnie. Merkhilfe: NIV-Erfolg nach 1–2 h prüfen – wird es schlechter, nicht warten.' }
  ],
  fall: {
    titel: 'Zunehmende Luftnot und gelber Auswurf bei einem 71-jährigen COPD-Patienten – von der Notaufnahme über die NIV bis zur Entlassung',
    grund: 'Herr K., 71 Jahre, wird vom Rettungsdienst wegen seit 4 Tagen zunehmender Luftnot, jetzt in Ruhe, in die Zentrale Notaufnahme gebracht; er bekommt 6 l/min Sauerstoff über eine Maske, die Triage-Pflege stuft ihn orange ein.',
    anamnese: 'Wegen der Sprechdyspnoe zuerst kurze Fragen, ergänzt durch die Ehefrau. Auf „Was ist heute anders als sonst?“ und „Wie oft brauchen Sie Ihr Notfallspray?“ berichtet er: seit 4 Tagen Schnupfen, dann mehr Husten mit mehr und gelb-grünem Auswurf, Luftnot zuletzt schon beim Sprechen; Salbutamol fast stündlich. Kein Brustschmerz, kein plötzlicher Beginn, keine geschwollenen Beine. Die Ehefrau berichtet, er sei seit dem Morgen „so müde“. Bekannt: COPD seit 9 Jahren (FEV₁ zuletzt 38 % vom Soll), 2 Exazerbationen im letzten Jahr, davon 1 stationär; arterielle Hypertonie, Vorhofflimmern. Medikation: Tiotropium/Olodaterol 2 Hübe 1×/Tag, Salbutamol bei Bedarf, Bisoprolol 2,5 mg, Apixaban 5 mg 2×/Tag, Ramipril 5 mg. Allergien: keine. Raucht weiter 15 Zigaretten/Tag (ca. 50 Packungsjahre). Früher Schweißer. Geimpft nur gegen Influenza. Patientenverfügung vorhanden: Maskenbeatmung ja, Intubation nur nach Rücksprache.',
    befunde: 'Sitzend, Lippenbremse, Atemhilfsmuskulatur, Sprechdyspnoe, schläfrig, aber erweckbar und orientiert, leichter Flapping Tremor. AF 30/min, SpO₂ 97 % unter 6 l O₂/min, HF 112/min unregelmäßig, RR 150/85 mmHg, Temperatur 37,9 °C. Fassthorax, hypersonorer Klopfschall, tiefstehende Lungengrenzen, leises Atemgeräusch mit verlängertem Exspirium, Giemen und Brummen beidseits, keine Rasselgeräusche, Atemgeräusch seitengleich. Herztöne leise, arrhythmisch. Keine Ödeme, Waden weich.',
    diagnostik: 'Kapilläre BGA unter 6 l O₂: pH 7,28, paCO₂ 71 mmHg, HCO₃⁻ 32 mmol/l, paO₂ 78 mmHg. Labor: Leukozyten 12.400/µl, Eosinophile 380/µl, CRP 48 mg/l, PCT 0,3 ng/ml, Kalium 3,6 mmol/l, Kreatinin 1,0 mg/dl, Troponin und NT-proBNP nicht wegweisend erhöht. EKG: Vorhofflimmern mit 110/min, Steiltyp, P-Wellen nicht beurteilbar. Röntgen-Thorax: Überblähung mit flachen Zwerchfellen, kein Infiltrat, kein Pneumothorax, keine Stauung. Influenza- und SARS-CoV-2-PCR negativ, RSV positiv.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn K., 71 Jahre alt, vorstellen, der mit seit vier Tagen zunehmender Luftnot bis zur Ruhedyspnoe, vermehrtem purulentem Auswurf und seit heute Morgen zunehmender Müdigkeit vom Rettungsdienst gebracht wurde. Bekannt ist eine COPD mit einer FEV₁ von 38 % vom Soll, also GOLD 3, mit zwei Exazerbationen im letzten Jahr, davon eine stationär, damit Gruppe E; außerdem Vorhofflimmern unter Apixaban und eine arterielle Hypertonie. Er raucht weiter, etwa 50 Packungsjahre, und war Schweißer. Bei der Aufnahme war er schläfrig, aber orientiert, tachypnoisch mit 30 pro Minute, unter 6 Litern Sauerstoff mit 97 Prozent übersättigt; auskultatorisch fanden sich ein verlängertes Exspirium mit Giemen und Brummen, kein Hinweis auf Pneumothorax oder Stauung. Die BGA zeigte eine akut-auf-chronische hyperkapnische Azidose mit pH 7,28 und paCO₂ 71 mmHg bei erhöhtem Bikarbonat. Das Röntgen zeigt kein Infiltrat, der RSV-Abstrich ist positiv. Zusammenfassend handelt es sich um eine schwere, virusgetriggerte akute Exazerbation einer COPD GOLD 3, Gruppe E, mit hyperkapnischem Atemversagen, begünstigt durch zu hohe Sauerstoffgabe. Ich habe den Sauerstoff auf eine Zielsättigung von 88–92 % reduziert, vernebelte Bronchodilatatoren und Prednisolon begonnen und würde mit dem Oberarzt eine NIV auf der Überwachungsstation einleiten, mit BGA-Kontrolle nach ein bis zwei Stunden.',
      diagnose: 'Schwere akute Exazerbation einer COPD GOLD 3, Gruppe E (RSV-Infekt, purulentes Sputum), mit akut-auf-chronisch hyperkapnischer respiratorischer Insuffizienz (pH 7,28, paCO₂ 71 mmHg), begünstigt durch unkontrollierte Sauerstoffgabe; tachykardes Vorhofflimmern.',
      ddx: 'Pneumonie (Röntgen ohne Infiltrat, PCT niedrig); Pneumothorax (seitengleiches Atemgeräusch, Röntgen unauffällig); Lungenembolie (unter Apixaban unwahrscheinlicher, kein plötzlicher Beginn – bei fehlender Besserung CT-Angiographie); kardiale Dekompensation oder akutes Koronarsyndrom (keine Stauung, NT-proBNP und Troponin nicht wegweisend); CO₂-Narkose durch Medikamente (keine Sedativa oder Opioide eingenommen).',
      vorgehen: 'Minute 0–5 (Assistenzarzt in der ZNA): Patient aufgesetzt, Monitor; Anordnung an die Pflege: „Sauerstoff von 6 Litern Maske auf 2 Liter Nasenbrille reduzieren, Ziel 88 bis 92 Prozent“ – bewusst nicht abgestellt. Kapilläre BGA. Minute 5–20: Salbutamol 2,5 mg + Ipratropium 0,5 mg über Druckluftvernebler, nach 20 Minuten wiederholt; Zugang, Blutentnahme, EKG, Röntgen-Thorax mit Fragestellung „Infiltrat? Pneumothorax? Stauung?“, Rachenabstrich. Prednisolon 40 mg p.o. Minute 20: BGA-Befund mit hyperkapnischer Azidose → Oberarzt nach SBAR informiert; Therapiezielgespräch mit Patient und Ehefrau anhand der Patientenverfügung (NIV ja, Intubation nur nach Rücksprache) und Dokumentation. Minute 30: NIV-Beginn auf der IMC über Mund-Nasen-Maske, EPAP 5, IPAP von 12 auf 18 cmH₂O gesteigert, Hintergrundfrequenz 14/min, Sauerstoff 1–2 l/min eingespeist, Ziel-SpO₂ 88–92 %. Nach 1 h BGA: pH 7,32, paCO₂ 62 mmHg, Patient wacher, AF 24/min → NIV fortgeführt; nach 4 h pH 7,36. Wegen purulentem Sputum Amoxicillin/Clavulansäure 875/125 mg p.o. 3×/Tag nach Abnahme einer Sputumkultur. Enoxaparin nicht nötig (therapeutische Antikoagulation mit Apixaban läuft). Frequenzkontrolle des Vorhofflimmerns: Bisoprolol fortgeführt, Herzfrequenz fiel mit Besserung der Atmung auf 85/min. Isolation wegen RSV. Übergabe an den Nachtdienst: „NIV nachts durchgehend, BGA um 6 Uhr, bei Schläfrigkeit sofort BGA.“ Tag 2–3 (Visite): NIV tagsüber in Pausen, dann nur nachts; Tag 4 ohne NIV pH 7,40, paCO₂ 52 mmHg. Tag 5: Prednisolon beendet, Umstellung vom Vernebler auf die Inhalatoren mit Prüfung der Technik, Physiotherapie und Mobilisation. Raucherberatung, Vareniclin begonnen. Tag 7: Entlassung mit Arztbrief, Anschlussheilbehandlung beantragt; BGA-Kontrolle nach zwei Wochen (Indikation Heim-NIV bei paCO₂ ≥ 53 mmHg prüfen) und nach drei Monaten (Sauerstoff).',
      therapie: 'Akut: Sauerstoff nach Ziel-SpO₂ 88–92 %; Salbutamol 2,5 mg + Ipratropium 0,5 mg vernebelt mit Druckluft, anfangs wiederholt, dann alle 4–6 h; Prednisolon 40 mg p.o. für 5 Tage (Blutzucker kontrollieren); Amoxicillin/Clavulansäure 875/125 mg p.o. 3×/Tag für 5 Tage wegen purulentem Sputum; NIV bei hyperkapnischer Azidose mit BGA-Kontrolle nach 1–2 h und 4 h; Weiterführung der Antikoagulation und des kardioselektiven Betablockers; keine Sedativa, kein Theophyllin. Bei Entlassung: Eskalation auf Dreifachtherapie (Exazerbationen + Eosinophile 380/µl), z. B. Fluticasonfuroat/Umeclidinium/Vilanterol 1 Inhalation 1×/Tag, Salbutamol bei Bedarf; Rauchstopp mit Vareniclin und Beratung; Impfungen gegen Pneumokokken (PCV20), COVID-19, RSV (nach überstandenem Infekt nach Rücksprache) und jährlich Influenza; pneumologische Rehabilitation, Lungensport, schriftlicher Aktionsplan; Kontrolle der Blutgase zur Frage Heim-NIV und LTOT; Hausarzttermin in 1–2 Wochen.'
    }
  }
});
