STUDY_CONTENT.add({
  units: ['bga-lufu'],
  title: 'Pulsoxymetrie, Blutgasanalyse und Säure-Basen-Haushalt',
  verified: '2026-12-18',
  tiefe: 'voll',
  guidelines: [
    "S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, DGP, 2021)",
    "S2k-Leitlinie Langzeit-Sauerstofftherapie (AWMF 020-002, DGP, 2020)",
    "S2k-Leitlinie Nichtinvasive Beatmung als Therapie der akuten respiratorischen Insuffizienz (AWMF 020-004, DGP, 2023)",
    "S2k-Leitlinie Diagnostik und Therapie der Kohlenmonoxidvergiftung (AWMF 040-012, 2021)",
    "ERC-Leitlinien Reanimation – Kreislaufstillstand unter besonderen Umständen (ERC/GRC 2025)"
  ],
  sources: ["Amboss-Zusammenfassung S. 8–9", "Lernkarten S. 185–189", "444 S. 225–226", "Innere Medizin in Frage und Antwort S. 58–59, 64, 78", "Lehrbuch KP Medizin S. 197", "50 EKG-Fälle S. 74"],
  lecture: [
    { h: '1. Einführung', html: `<p>Zwei Fragen am Krankenbett: Kommt genug Sauerstoff an? Wird genug Kohlendioxid abgeatmet?</p>
<ul><li><b>Pulsoxymetrie:</b> Ein Clip am Finger misst ohne Stich die Sauerstoffsättigung (SpO₂).</li>
<li><b>Blutgasanalyse (BGA):</b> Eine meist arterielle Blutprobe zeigt in etwa einer Minute Sauerstoff, CO₂, pH, Bikarbonat und Laktat.</li></ul>
<p>BGAs brauchen Sie bei fast jedem schweren Notfall.</p>
<p class="kt"><b>Merke:</b> Immer: Wert → Bedeutung → Ursache → Handlung.</p>` },
    { h: '2. Grundlagen', html: `<table><tr><th>Größe</th><th>Was sie zeigt</th></tr>
<tr><td><b>paO₂</b></td><td>Gelöster Sauerstoff (Partialdruck)</td></tr>
<tr><td><b>SaO₂</b> (BGA), <b>SpO₂</b> (Pulsoxymeter)</td><td>Mit Sauerstoff beladenes Hämoglobin in Prozent</td></tr>
<tr><td><b>paCO₂</b></td><td>Belüftung der Lunge: hoch = zu wenig, niedrig = zu viel Atmung</td></tr>
<tr><td><b>HCO₃⁻</b> (Bikarbonat)</td><td>Wichtigste Base, von der Niere geregelt</td></tr>
<tr><td><b>BE</b> (Base Excess)</td><td>Stoffwechselseite ohne CO₂-Einfluss: negativ = Basen fehlen</td></tr></table>
<ul><li><b>Sauerstoffangebot</b> = Sättigung × Hämoglobin × Herzzeitvolumen. Bei Anämie kann es trotz SpO₂ 99 % zu klein sein.</li>
<li><b>Sauerstoffbindungskurve:</b> SpO₂ 90 % entspricht etwa paO₂ 60 mmHg. Darunter fällt die Sättigung steil, also sofort handeln.</li>
<li><b>CO₂ ist eine Säure:</b> CO₂ + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻.</li>
<li><b>Kompensation:</b> Ist eine Seite gestört, steuert die andere gegen. paCO₂ und HCO₃⁻ gehen dann in <b>dieselbe</b> Richtung.</li>
<li><b>Anionenlücke</b> = Na⁺ − (Cl⁻ + HCO₃⁻), normal etwa 8–12 mmol/l. Groß: Eine Säure kam hinzu. Normal: Bikarbonat ging verloren.</li>
<li><b>Niedriges Albumin</b> macht die Lücke falsch klein: pro 1 g/dl unter 4 g/dl etwa 2,5 mmol/l addieren.</li></ul>
<p class="kt"><b>Merke:</b> Die Lunge regelt den pH in Minuten, die Niere in Stunden bis Tagen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<table><tr><th>Respiratorische Insuffizienz</th><th>BGA</th><th>Warum?</th><th>Hilfe</th></tr>
<tr><td><b>Hypoxämisch</b> („Lungenversagen“): Pneumonie, Lungenödem, Lungenembolie, ARDS</td><td>paO₂ &lt; 60 mmHg, paCO₂ normal oder niedrig</td><td>Gasaustausch gestört: Shunt, Ventilations-Perfusions-Missverhältnis</td><td>Sauerstoff, ggf. High-Flow oder CPAP</td></tr>
<tr><td><b>Hyperkapnisch</b> („Pumpversagen“): COPD, Asthma mit Erschöpfung, Opioide, Muskelkrankheit</td><td>paCO₂ &gt; 45 mmHg, meist auch paO₂ niedrig</td><td>Atempumpe zu schwach</td><td>NIV; Sauerstoff vorsichtig</td></tr></table>
<table><tr><th>Störung</th><th>Primär</th><th>Kompensation</th><th>Ursachen</th></tr>
<tr><td><b>Respiratorische Azidose</b></td><td>paCO₂ ↑</td><td>HCO₃⁻ ↑ (Tage)</td><td>COPD, Opioide, Muskelschwäche</td></tr>
<tr><td><b>Respiratorische Alkalose</b></td><td>paCO₂ ↓</td><td>HCO₃⁻ ↓</td><td>Angst, Schmerz, Lungenembolie, frühe Sepsis, Schwangerschaft</td></tr>
<tr><td><b>Metabolische Azidose</b></td><td>HCO₃⁻ ↓</td><td>paCO₂ ↓ (Minuten)</td><td>Laktat, Ketoazidose, Urämie, Gifte; Durchfall</td></tr>
<tr><td><b>Metabolische Alkalose</b></td><td>HCO₃⁻ ↑</td><td>paCO₂ ↑ (begrenzt)</td><td>Erbrechen, Magensonde, Diuretika, Hyperaldosteronismus</td></tr></table>
<ul><li><b>Kombinierte Störung:</b> paCO₂ und HCO₃⁻ gehen in <b>entgegengesetzte</b> Richtung, z. B. im Kreislaufstillstand. Überkompensation gibt es nicht.</li>
<li><b>Azidose hebt das Kalium</b>, weil H⁺ in die Zellen wandert und Kalium herauskommt. Unter Therapie fällt es, oft schnell.</li>
<li><b>Alkalose senkt freies Calcium</b>, weil Albumin mehr davon bindet. Folge: Kribbeln und Krämpfe (Tetanie).</li></ul>
<p class="kt"><b>Merke:</b> Schwere Atemnot mit „normalem“ paCO₂ beruhigt nicht: Die Atemmuskeln ermüden vielleicht.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Befund</th><th>Bedeutung</th><th>BGA</th></tr>
<tr><td>Schnelle Atmung, Unruhe, später Zyanose</td><td>Sauerstoffmangel</td><td>paO₂ ↓, meist paCO₂ ↓</td></tr>
<tr><td>Schläfrig, warme Haut, Kopfschmerz, Tremor</td><td>CO₂-Anstieg</td><td>paCO₂ ↑, pH ↓</td></tr>
<tr><td>Tiefe, schnelle Atmung, Azetongeruch (Kußmaul-Atmung)</td><td>Kompensierte metabolische Azidose</td><td>pH, HCO₃⁻, paCO₂ ↓</td></tr>
<tr><td>Kribbeln, Pfötchenstellung, Angst</td><td>Hyperventilation</td><td>pH ↑, paCO₂ ↓</td></tr>
<tr><td>Kalte, marmorierte Haut, Hypotonie</td><td>Schock</td><td>Laktat ↑, metabolische Azidose</td></tr>
<tr><td>Kopfschmerz bei mehreren Personen im Raum</td><td>CO-Vergiftung</td><td>CO-Hb ↑, SpO₂ „normal“</td></tr></table>
<ul><li><b>Zyanose</b> kommt spät: Erst etwa 5 g/dl unbeladenes Hämoglobin färben die Haut blau. Bei Anämie fehlt sie oft.</li>
<li><b>Atemfrequenz</b> 30 Sekunden selbst zählen. Ab 22/min ist sie ein Warnzeichen (qSOFA). Unter 8/min: an Opioide denken.</li></ul>
<p class="kt"><b>Merke:</b> Rosige Haut schließt Sauerstoffmangel nicht aus. Messen Sie.</p>` },
    { h: '5. Indikation und Anamnese', html: `<p><b>Pulsoxymetrie:</b> bei jedem Notfall, bei Sedierung, nach Operationen und unter Sauerstoff. <b>BGA zusätzlich</b> bei:</p>
<ul><li>SpO₂ unter dem Ziel trotz Sauerstoff, unklarer Atemnot, Verdacht auf CO₂-Anstieg,</li>
<li>Schock, Sepsis, Reanimation, Bewusstseinsstörung, Stoffwechselentgleisung, Vergiftung,</li>
<li>Beatmung und Langzeit-Sauerstofftherapie (LTOT).</li></ul>
<table><tr><th>Probe</th><th>Geeignet für</th><th>Grenze</th></tr>
<tr><td><b>Arteriell</b></td><td>Alles, vor allem paO₂ und paCO₂</td><td>Schmerz, Komplikationen</td></tr>
<tr><td><b>Kapillär</b> (Ohrläppchen)</td><td>pH, pCO₂, LTOT-Kontrolle</td><td>Im Schock unbrauchbar</td></tr>
<tr><td><b>Venös</b></td><td>pH, Bikarbonat, Laktat, Elektrolyte</td><td>pO₂ sagt nichts über die Lunge</td></tr></table>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Wie viel Sauerstoff bekommt der Patient, womit, seit wann?“ (Pflege)</td><td>Sonst ist der paO₂ nicht zu bewerten</td></tr>
<tr><td>„Haben Sie COPD oder Sauerstoff zu Hause? War Ihr CO₂-Wert schon zu hoch?“</td><td>Anderes Sättigungsziel</td></tr>
<tr><td>„Nehmen Sie Blutverdünner?“</td><td>Länger abdrücken</td></tr>
<tr><td>„Haben Sie an diesem Arm einen Dialyse-Shunt?“</td><td>Dort nie punktieren</td></tr>
<tr><td>„Mussten Sie erbrechen? Durchfall? Zucker? Welche Medikamente nehmen Sie?“</td><td>Metabolische Ursache</td></tr>
<tr><td>„Gibt es einen Ofen oder eine Gastherme? Sind andere auch krank?“</td><td>CO-Vergiftung</td></tr></table>
<p class="kt"><b>Merke:</b> Für Sauerstoff und CO₂ arteriell, für pH und Laktat genügt oft venös.</p>` },
    { h: '6. Vorbereitung und Durchführung', html: `<p><b>Pulsoxymeter:</b> warmer Finger ohne Nagellack, nicht am Arm mit der Blutdruckmanschette. Erst wenn die Pulskurve (Plethysmogramm) gleichmäßig ist, dem Wert glauben.</p>
<p><b>Arterielle Punktion (A. radialis):</b> Nach geänderter Sauerstoffgabe 10–20 Minuten warten. Dann:</p>
<ol><li><b>Aufklären:</b> „Ich nehme Blut aus der Schlagader am Handgelenk ab. So sehen wir, wie gut Ihre Lunge arbeitet. Es piekst etwas mehr. Einverstanden?“</li>
<li><b>Lagern:</b> Handgelenk auf einer Rolle leicht überstrecken.</li>
<li><b>Allen-Test (Prüfung des Kollateralkreislaufs):</b> beide Arterien abdrücken, Faust ballen lassen, nur die A. ulnaris loslassen. Bleibt die Hand länger als etwa 15 Sekunden blass: hier nicht punktieren.</li>
<li><b>Tasten und desinfizieren:</b> Puls 1–2 cm oberhalb der Handgelenksfalte, Einwirkzeit abwarten.</li>
<li><b>Punktieren:</b> Schliff nach oben, 30–45°, Richtung Ellenbogen. Hellrotes Blut füllt die Spritze pulsierend; etwa 1 ml genügt.</li>
<li><b>Abdrücken:</b> mindestens 3–5 Minuten, bei Blutverdünnung oder wenig Thrombozyten 5–10 Minuten.</li>
<li><b>Probe:</b> Luftblasen herausdrücken, verschließen, rollen (Lithium-Heparin mischen), sofort messen, spätestens nach 15–30 Minuten. FiO₂ eingeben.</li></ol>
<p><b>Ausweichen:</b> A. femoralis, Merkhilfe IVAN (innen Vene, Arterie, Nerv), steil punktieren, länger abdrücken. A. brachialis nur ausnahmsweise, denn sie ist eine Endarterie.</p>
<p><b>Fehlerquellen (Präanalytik):</b> Luft (paO₂ Richtung 150 mmHg, paCO₂ ↓), lange Lagerung (paO₂ ↓, Laktat ↑), venöses Blut (dunkel, füllt sich nicht pulsierend).</p>
<p class="kt"><b>Merke:</b> Passt der Wert nicht zum Patienten, wiederholen Sie die Probe.</p>` },
    { h: '7. Befunde und ihre Bedeutung', html: `<table><tr><th>Wert</th><th>Normal</th><th>Abweichung</th></tr>
<tr><td>pH</td><td>7,35–7,45</td><td>Darunter Azidose, darüber Alkalose</td></tr>
<tr><td>paO₂</td><td>75–100 mmHg, sinkt im Alter</td><td>&lt; 60: respiratorische Insuffizienz</td></tr>
<tr><td>paCO₂</td><td>35–45 mmHg (4,7–6,0 kPa)</td><td>Hoch: Hypoventilation</td></tr>
<tr><td>HCO₃⁻</td><td>22–26 mmol/l</td><td>Metabolische Seite</td></tr>
<tr><td>BE</td><td>−2 bis +2 mmol/l</td><td>Metabolische Seite</td></tr>
<tr><td>SaO₂</td><td>95–99 %</td><td>&lt; 90 %: Alarm</td></tr>
<tr><td>Laktat</td><td>&lt; 2 mmol/l</td><td>&gt; 4: schwer</td></tr>
<tr><td>CO-Hb / Met-Hb</td><td>&lt; 2 % (Raucher bis 10 %) / &lt; 1,5 %</td><td>Vergiftung</td></tr></table>
<p><b>Fünf Schritte, immer gleich:</b></p>
<ol><li><b>Oxygenierung:</b> paO₂ unter welcher Sauerstoffgabe? Horovitz-Index = paO₂/FiO₂; ≤ 300 mmHg bedeutet deutliche Gasaustauschstörung.</li>
<li><b>pH:</b> Azidose, Alkalose oder normal?</li>
<li><b>Ursache:</b> Welcher Wert erklärt den pH? paCO₂ = respiratorisch, HCO₃⁻ = metabolisch.</li>
<li><b>Kompensation:</b> gleiche Richtung? Bei metabolischer Azidose erwarteter paCO₂ ≈ 1,5 × HCO₃⁻ + 8 (± 2). Deutlich höher: Atmung zusätzlich gestört.</li>
<li><b>Anionenlücke</b> bei metabolischer Azidose, dazu Laktat, Zucker, Ketone, Nierenwerte und Kalium.</li></ol>
<p><b>Akut oder chronisch?</b> Pro 10 mmHg mehr CO₂ steigt Bikarbonat akut um etwa 1, chronisch um 3–4 mmol/l. Hohes Bikarbonat plus pH &lt; 7,35 heißt: akut auf chronisch.</p>
<table><tr><th>Beispiel</th><th>Deutung</th></tr>
<tr><td>22 Jahre, Durst: pH 7,12; paCO₂ 22; HCO₃⁻ 7; Anionenlücke 134 − (100 + 7) = 27; Glukose 520 mg/dl</td><td>Metabolische Azidose mit großer Lücke: Ketoazidose</td></tr>
<tr><td>Nach Hüft-OP plötzlich Luftnot: pH 7,49; paO₂ 58; paCO₂ 29; HCO₃⁻ 23</td><td>Hypoxämie, akute respiratorische Alkalose: Lungenembolie möglich, nicht bewiesen</td></tr></table>
<p><b>Dokumentieren:</b> „14:20 Uhr aBGA (A. radialis re.) unter 2 l O₂/min: Werte, Beurteilung, OA informiert.“</p>
<p class="kt"><b>Merke:</b> Oxygenierung → pH → Ursache → Kompensation → Anionenlücke.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Situation A</th><th>Situation B</th><th>Unterschied</th></tr>
<tr><td>Hypoxämische Insuffizienz</td><td>Hyperkapnische Insuffizienz</td><td>paCO₂ normal/niedrig oder &gt; 45 mmHg</td></tr>
<tr><td>Psychogene Hyperventilation</td><td>Lungenembolie, Asthma, Ketoazidose</td><td>paO₂ normal; bei B paO₂ ↓ oder metabolische Azidose</td></tr>
<tr><td>Additionsazidose</td><td>Subtraktionsazidose</td><td>Lücke groß: Laktat, Ketone, Urämie, Gifte. Normal: Durchfall, Fistel, viel NaCl 0,9 %</td></tr>
<tr><td>Stabile COPD</td><td>Exazerbation</td><td>pH normal oder &lt; 7,35, Bikarbonat bei beiden hoch</td></tr>
<tr><td>Kompensation</td><td>Kombinierte Störung</td><td>Gleiche oder entgegengesetzte Richtung</td></tr>
<tr><td>Normale SpO₂</td><td>CO-Vergiftung, Anämie, Hyperkapnie</td><td>CO-Hb, Hämoglobin, paCO₂ messen</td></tr>
<tr><td>Alkalose durch Erbrechen, Diuretika (chloridsensibel)</td><td>Alkalose durch Mineralokortikoid-Überschuss</td><td>Urin-Chlorid &lt; 20 mmol/l und Volumenmangel oder Urin-Chlorid hoch und Hypertonie</td></tr></table>
<p class="kt"><b>Merke:</b> Psychogene Hyperventilation ist eine Ausschlussdiagnose.</p>` },
    { h: '9. Therapie', html: `<p>Behandelt wird die Ursache, nicht die Zahl. <b>Sauerstoff ist ein Medikament mit Ziel-SpO₂:</b> meist <b>92–96 %</b>; bei Risiko für CO₂-Anstieg (z. B. COPD) <b>88–92 %</b>. Im Ziel keinen geben, denn Hyperoxie schadet.</p>
<table><tr><th>System</th><th>Fluss</th><th>FiO₂</th></tr>
<tr><td>Nasenbrille</td><td>1–6 l/min</td><td>24–40 %</td></tr>
<tr><td>Einfache Maske</td><td>5–10 l/min, nie unter 5 (CO₂-Rückatmung)</td><td>40–60 %</td></tr>
<tr><td>Reservoirmaske</td><td>10–15 l/min</td><td>60–80 %</td></tr>
<tr><td>Venturi-Maske</td><td>Nach Aufdruck</td><td>Fest 24–60 %</td></tr>
<tr><td>High-Flow (HFNC)</td><td>Bis 60 l/min</td><td>21–100 %</td></tr></table>
<ul><li><b>COPD:</b> Sauerstoff nie vorenthalten, denn Hypoxie tötet schneller. 1–2 l/min oder Venturi 24–28 %, BGA nach 30–60 Minuten.</li>
<li><b>NIV</b> (nicht-invasive Beatmung) bei pH &lt; 7,35 und paCO₂ &gt; 45 mmHg, vor allem bei COPD. Kontroll-BGA nach 1–2 Stunden.</li>
<li><b>Intubation</b> bei Verschlechterung, Bewusstlosigkeit, Erbrechen oder wenn Abhusten unmöglich ist.</li>
<li><b>Opioide als Ursache:</b> Naloxon 0,04–0,4 mg i.v., titriert.</li>
<li><b>Metabolische Azidose:</b> Schock und Sepsis behandeln; Ketoazidose mit Volumen, Insulin und Kaliumkontrolle; bei ANV ggf. Dialyse; Metformin pausieren. Laktat-Clearance alle 2–4 Stunden prüfen.</li>
<li><b>Metabolische Alkalose</b> durch Erbrechen oder Diuretika: NaCl 0,9 % plus KCl (peripher höchstens 10–20 mmol/h, Monitor). Diuretika pausieren. Bei Ödemen: Acetazolamid 250–500 mg i.v.</li>
<li><b>Psychogene Hyperventilation:</b> beruhigen, langsam atmen lassen, ggf. Lorazepam 1 mg sublingual. Kein Calcium. Keine Tüte, solange organische Ursachen möglich sind <span class="tag new">NEU</span>.</li></ul>
<table><tr><th>Natriumbikarbonat</th><th>Nur ausnahmsweise</th></tr>
<tr><td><b>Wann?</b></td><td>pH unter etwa 7,1–7,2 (ANV, Bikarbonatverlust), Hyperkaliämie nur mit Azidose, Vergiftung mit trizyklischen Antidepressiva oder Salicylaten; Ketoazidose erst unter etwa 6,9–7,0</td></tr>
<tr><td><b>Reanimation</b></td><td>Nicht routinemäßig; nur Hyperkaliämie oder trizyklische Antidepressiva (ERC 2025)</td></tr>
<tr><td><b>Dosis</b></td><td>mmol = negativer BE × 0,3 × kg; 8,4 %: 1 ml = 1 mmol. Zuerst die Hälfte über 30–60 Minuten, dann BGA</td></tr>
<tr><td><b>Verboten</b></td><td>Respiratorische Azidose ohne ausreichende Beatmung, metabolische Alkalose, Hypernatriämie, Hypokaliämie, Volumenüberladung</td></tr>
<tr><td><b>Risiken</b></td><td>Kalium und freies Calcium ↓, CO₂ ↑; Gewebeschaden bei Paravasat. Nicht mit Calcium oder Katecholaminen mischen</td></tr></table>
<p><b>LTOT:</b> im stabilen Zustand, zweimal gemessen: paO₂ ≤ 55 mmHg oder 56–60 mmHg mit Cor pulmonale oder Polyglobulie (Hämatokrit ≥ 55 %). Mindestens 15 h/Tag. Rauchen schließt sie wegen Brandgefahr aus.</p>
<p class="kt"><b>Merke:</b> Sauerstoff immer mit Ziel anordnen. Steigt CO₂ und fällt der pH, braucht die Atmung Hilfe.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Arteriell punktieren Ärzte, kapillär oft Pflege oder MFA. Das Gerät (POCT) steht in Notaufnahme und ITS, der Wert erscheint im KIS.</p>
<p><b>Nachtdienst:</b> „Herr K. ist schläfrig, Sättigung 94 % unter 4 Litern.“</p>
<ol><li><b>Hingehen</b>, nach ABCDE beurteilen, Kurve lesen: COPD? Opioide? Sauerstoff erhöht?</li>
<li><b>BGA:</b> pH 7,24; paCO₂ 82; HCO₃⁻ 34 = akut auf chronische Hyperkapnie.</li>
<li><b>Handeln:</b> Sauerstoff auf Ziel 88–92 % senken, Opioide prüfen, aufrecht lagern, NIV-Platz auf IMC organisieren.</li>
<li><b>Oberarzt anrufen (SBAR):</b> „Herr K., 71, zunehmend schläfrig. COPD GOLD 3, Morphin und 4 Liter Sauerstoff. GCS 12, pH 7,24, CO₂ 82. Ich möchte NIV beginnen. Kommen Sie bitte?“</li>
<li><b>Anordnen, schriftlich:</b> „Ziel-SpO₂ 88–92 %. Unter 88 % oder schläfriger: sofort anrufen. Kontroll-BGA um 4 Uhr.“</li>
<li><b>Aufklären:</b> „In Ihrem Blut ist zu viel Kohlendioxid. Eine Maske hilft Ihnen beim Atmen.“</li>
<li><b>Übergabe und Arztbrief:</b> BGA immer mit Sauerstoffmenge. Bei LTOT oder Heim-NIV Kontrolle beim Pneumologen.</li></ol>
<p><b>Oberarzt sofort</b> bei: pH unter 7,25, CO₂-Anstieg mit Schläfrigkeit, paO₂ &lt; 60 mmHg trotz Sauerstoff, Bedarf über 6 l/min, Laktat &gt; 4 mmol/l, Kalium über 6,0–6,5 mmol/l, geplantem Bikarbonat.</p>
<p class="kt"><b>Merke:</b> Schläfrig bei „guter“ Sättigung unter viel Sauerstoff: hingehen und CO₂ messen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Nach Punktion:</b> Hämatom, selten Thrombose, Nervenverletzung, Infektion oder Pseudoaneurysma. Kalte, blasse, schmerzende Hand: sofort Oberarzt und Gefäßchirurgie.</p>
<table><tr><th>Notfall</th><th>Sofort tun</th></tr>
<tr><td><b>CO₂-Narkose</b> (oft paCO₂ über 80–100 mmHg)</td><td>Sauerstoff auf 88–92 % senken, <b>nicht abstellen</b>; Sedativa stoppen, Oberarzt, NIV; ohne Schutzreflexe Intubation</td></tr>
<tr><td><b>pH unter 7,0–7,1 mit Hyperkaliämie</b></td><td>Monitor, 12-Kanal-EKG, Oberarzt, Ursache behandeln; bei EKG-Zeichen Calciumgluconat i.v. und Insulin-Glukose, ggf. Bikarbonat, Dialyse</td></tr>
<tr><td><b>CO-Vergiftung</b> (SpO₂ falsch normal)</td><td>100 % Sauerstoff (Reservoirmaske 15 l/min oder Beatmung); CO-Hb messen; bei schwerer Vergiftung oder Schwangerschaft hyperbare Sauerstofftherapie erwägen; Mitbewohner warnen</td></tr>
<tr><td><b>Methämoglobinämie</b> (SpO₂ um 85 %, braunes Blut; z. B. Prilocain)</td><td>Met-Hb messen. Bei Symptomen oder über 20–30 %: Methylenblau 1–2 mg/kg i.v. über 5 Minuten, nicht bei Glukose-6-Phosphat-Dehydrogenase-Mangel</td></tr></table>
<p class="kt"><b>Merke:</b> Bei CO-Vergiftung täuscht die SpO₂: Sauerstoff sofort, CO-Hb messen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Oxygenierung → pH → Ursache → Kompensation → Anionenlücke → Deutung in einem Satz → Verdacht → nächster Schritt.</p>
<ul><li>„Grenzen der Pulsoxymetrie?“ – Kein CO₂, kein pH; CO-Hb, Met-Hb, Anämie, kalte Finger, Bewegung, Nagellack.</li>
<li>„pH 7,30, paCO₂ 30, HCO₃⁻ 14?“ – Metabolische Azidose. Erwartet 29 ± 2, also passend kompensiert.</li>
<li>„pH 7,52, paCO₂ 48, HCO₃⁻ 38 nach Erbrechen?“ – Metabolische Alkalose: NaCl 0,9 % und KCl.</li></ul>
<p><b>Häufige Fehler:</b> paO₂ ohne Sauerstoffangabe bewerten, Bikarbonat bei respiratorischer Azidose geben, Hyperventilation vorschnell psychogen nennen.</p>
<p class="kt"><b>Merke:</b> Erst die Deutung in einem Satz, dann die Konsequenz.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfall-Untersuchungsschema)</dd><dt>aBGA</dt><dd>arterielle Blutgasanalyse</dd><dt>ANV</dt><dd>akutes Nierenversagen</dd><dt>ARDS</dt><dd>akutes Atemnotsyndrom (acute respiratory distress syndrome)</dd><dt>BE</dt><dd>Base Excess, Basenüberschuss</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>CO</dt><dd>Kohlenmonoxid</dd><dt>CO₂</dt><dd>Kohlendioxid</dd><dt>CO-Hb</dt><dd>Carboxyhämoglobin (mit CO beladenes Hämoglobin)</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CPAP</dt><dd>kontinuierlicher positiver Atemwegsdruck (continuous positive airway pressure)</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ERC</dt><dd>European Resuscitation Council</dd><dt>FiO₂</dt><dd>inspiratorische Sauerstofffraktion (Sauerstoffanteil der Einatemluft)</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>HCO₃⁻</dt><dd>Bikarbonat</dd><dt>HFNC</dt><dd>High-Flow-Sauerstoff über die Nase (high-flow nasal cannula)</dd><dt>IMC</dt><dd>Intermediate Care (Überwachungsstation)</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>IVAN</dt><dd>innen Vene, Arterie, Nerv (Merkhilfe Leiste)</dd><dt>KCl</dt><dd>Kaliumchlorid</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>LTOT</dt><dd>Langzeit-Sauerstofftherapie (long-term oxygen therapy)</dd><dt>Met-Hb</dt><dd>Methämoglobin</dd><dt>MFA</dt><dd>Medizinische Fachangestellte</dd><dt>NaCl</dt><dd>Natriumchlorid</dd><dt>NIV</dt><dd>nicht-invasive Beatmung</dd><dt>OA</dt><dd>Oberarzt</dd><dt>paCO₂</dt><dd>arterieller Kohlendioxid-Partialdruck</dd><dt>paO₂</dt><dd>arterieller Sauerstoff-Partialdruck</dd><dt>POCT</dt><dd>Vor-Ort-Diagnostik (point-of-care testing)</dd><dt>qSOFA</dt><dd>quick Sequential Organ Failure Assessment</dd><dt>SaO₂</dt><dd>arterielle Sauerstoffsättigung (in der BGA gemessen)</dd><dt>SBAR</dt><dd>Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung)</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd></dl>` }
  ],
  summary: [
    { h: 'Pulsoxymetrie', points: [
      'Nichtinvasive Messung der partiellen O₂-Sättigung (SpO₂) über Lichtabsorption am Finger/Ohrläppchen',
      'Normal ca. 95–99 %; SpO₂ 90 % entspricht etwa paO₂ 60 mmHg (Knick der O₂-Bindungskurve)',
      'Zielbereich bei O₂-Gabe: SpO₂ 92–96 %; bei Hyperkapnie-Risiko (COPD, Adipositas-Hypoventilation, neuromuskulär) 88–92 % (S3 Sauerstoff 2021)',
      'Grenzen: kein pCO₂/pH; falsch hoch bei CO-Vergiftung (CO-Hb) und Methämoglobinämie; unzuverlässig bei Zentralisation, Kälte, Nagellack, Bewegung',
      'BGA indiziert bei SpO₂ unter Zielwert trotz O₂, Verdacht auf Hyperkapnie, Schock, Sepsis, Vergiftung, Stoffwechselentgleisung'
    ] },
    { h: 'Blutgasanalyse – Normwerte', points: [
      'Arteriell (A. radialis nach Allen-Test, alternativ A. femoralis) oder kapillär aus dem hyperämisierten Ohrläppchen; venös nur für pH, HCO₃⁻, Laktat, Elektrolyte verwertbar',
      'pH 7,35–7,45; paCO₂ 35–45 mmHg (4,7–6,0 kPa); paO₂ ca. 75–100 mmHg (altersabhängig sinkend)',
      'HCO₃⁻ 22–26 mmol/l; Base Excess −2 bis +2 mmol/l; Laktat < 2 mmol/l',
      'Moderne Geräte liefern zusätzlich Hb, CO-Hb, Met-Hb, Na⁺, K⁺, Ca²⁺, Cl⁻, Glukose'
    ] },
    { h: 'Respiratorische Insuffizienz', points: [
      'Hypoxämisch (früher Partialinsuffizienz): paO₂ < 60 mmHg, paCO₂ normal/erniedrigt → Störung des Gasaustauschs (Pneumonie, LAE, Ödem, Fibrose)',
      'Hyperkapnisch (früher Globalinsuffizienz): zusätzlich paCO₂ > 45 mmHg → Versagen der Atempumpe (COPD-Exazerbation, Erschöpfung, Opioide, neuromuskulär)',
      'Akute hyperkapnische Azidose (pH < 7,35) bei COPD → Indikation zur NIV',
      'Langzeit-O₂-Therapie (LTOT) bei chronischer Hypoxämie: paO₂ in Ruhe ≤ 55 mmHg bzw. 56–60 mmHg mit Cor pulmonale oder Polyglobulie, ≥ 15 h/Tag'
    ] },
    { h: 'Säure-Basen-Störung in 4 Schritten', points: [
      '1. pH: < 7,35 Azidose, > 7,45 Alkalose',
      '2. Ursache: passt pCO₂ zum pH → respiratorisch (CO₂ wirkt sauer); passt HCO₃⁻/BE zum pH → metabolisch',
      '3. Kompensation: Gegenparameter verschiebt sich gleichsinnig (pCO₂ und HCO₃⁻ beide ↑ oder beide ↓); pH normal = vollständig, pH noch pathologisch = teilkompensiert; Überkompensation gibt es nicht',
      '4. Bei metabolischer Azidose Anionenlücke berechnen: Na⁺ − (Cl⁻ + HCO₃⁻), Normbereich etwa 8–12 mmol/l (laborabhängig; mit K⁺ gerechnet ca. 4 höher)',
      'Kombinierte Störung: pCO₂ und HCO₃⁻ gegensinnig verschoben, beide in Richtung derselben pH-Abweichung (z. B. Reanimation: pCO₂ ↑, HCO₃⁻ ↓)'
    ] },
    { h: 'Ursachen der vier Störungen', points: [
      'Respiratorische Azidose: Hypoventilation – COPD, schwerer Asthmaanfall, Opioide/Sedativa, neuromuskuläre Erkrankung, Thoraxtrauma',
      'Respiratorische Alkalose: Hyperventilation – Angst/Panik (Pfötchenstellung, Parästhesien), Lungenembolie, Hypoxämie, Sepsis früh, Schwangerschaft',
      'Metabolische Azidose mit vergrößerter Anionenlücke (Additionsazidose): Laktat (Schock, Sepsis, Metformin), Ketoazidose, Urämie, Intoxikation (Methanol, Ethylenglykol, Salicylate)',
      'Metabolische Azidose mit normaler Anionenlücke (hyperchlorämisch, Subtraktionsazidose): Diarrhö, Fisteln, renal-tubuläre Azidose, große Mengen NaCl 0,9 %',
      'Metabolische Alkalose: Erbrechen/Magensonde, Diuretika, Hyperaldosteronismus, Hypokaliämie'
    ] },
    { h: 'Klinik & Therapie', points: [
      'Azidose → Hyperkaliämie (K⁺ aus der Zelle), Kußmaul-Atmung, Katecholamin-Wirkverlust; Alkalose → Hypokaliämie, ionisiertes Ca²⁺ ↓ (Tetanie)',
      'Therapie immer kausal: Ventilation (NIV/Intubation) bei respiratorischer Azidose, Volumen/Insulin/Dialyse bei metabolischer Azidose',
      'Natriumbikarbonat nur ausnahmsweise (z. B. schwere metabolische Azidose mit pH < 7,1–7,2 bei Nierenversagen, Bikarbonatverlust, bestimmte Intoxikationen) – nicht bei respiratorischer Azidose. Faustformel Bedarf: negativer Basenüberschuss × 0,3 × kg Körpergewicht = mmol; 8,4-%-Lösung enthält 1 mmol/ml; zunächst nur die Hälfte geben, dann neue BGA; Kalium kontrollieren (fällt bei Korrektur)',
      'Hyperventilationstetanie: Kribbeln um den Mund, Pfötchenstellung durch ionisiertes Calcium ↓ bei Alkalose; Calcium i.v. ist nicht indiziert. Gefahr beim Tauchen: Hyperventilation vorher senkt den CO₂-Atemreiz → Bewusstlosigkeit unter Wasser durch Hypoxie',
      'Psychogene Hyperventilation: Beruhigung, angeleitete langsame Atmung; Rückatmung in einen Beutel nur nach sicherem Ausschluss organischer Ursachen (Gefahr Hypoxie)'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Normale SpO₂ schließt CO-Vergiftung und Hyperkapnie nicht aus',
      'COPD-Patient: O₂ nicht vorenthalten, aber titrieren (88–92 %) – zu viel O₂ verstärkt die Hyperkapnie',
      'Lungenembolie typisch: paO₂ ↓, paCO₂ ↓ (respiratorische Alkalose)'
    ] }
  ],
  updates: [
    { text: 'Sauerstoff wird nach Zielbereich titriert (SpO₂ 92–96 %, bei Hyperkapnie-Risiko 88–92 %) statt pauschal mit festen Flussraten; keine O₂-Gabe bei normaler Sättigung (z. B. unkompliziertes ACS).', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 2021)' },
    { text: 'Notiz aus 444 (Hyperventilation: in eine Plastiktüte atmen) – laut aktueller Praxis Beutelrückatmung wegen Hypoxiegefahr nur nach Ausschluss organischer Ursachen; besser Beruhigung und angeleitete Atmung.', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 2021)' },
    {"text":"Bikarbonat in der Reanimation nicht routinemäßig, nur bei Hyperkaliämie oder Vergiftung mit trizyklischen Antidepressiva; bei diabetischer Ketoazidose nur bei extremer Azidose (pH unter etwa 6,9–7,0).","ref":"ERC 2025; DDG-Praxisempfehlung"}
  ],
  bilder: [
    {titel: "Sauerstoffbindungskurve", abschnitt: "2. Grundlagen", text: "Die Kurve ist S-förmig. Oben ist sie flach: Ein sinkender pO₂ ändert die Sättigung kaum, deshalb bemerkt man einen Abfall zuerst nicht. Unterhalb von etwa 60 mmHg (SpO₂ ≈ 90 %) wird sie steil, und schon kleine Verluste an pO₂ lassen die Sättigung stark fallen. Bei Azidose, Fieber oder hohem CO₂ verschiebt sie sich nach rechts: Hämoglobin gibt den Sauerstoff im Gewebe leichter ab.", svg: "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fbad\" x=\"40\" y=\"46\" width=\"180\" height=\"144\" opacity=\".35\"/><path class=\"ln thin\" d=\"M40 30 V190 H340\"/><text x=\"190\" y=\"222\" text-anchor=\"middle\" class=\"sm\">pO₂ (mmHg)</text><text x=\"14\" y=\"110\" text-anchor=\"middle\" class=\"sm\" transform=\"rotate(-90 14 110)\">O₂-Sättigung (%)</text><text x=\"40\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">0</text><text x=\"100\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">20</text><text x=\"160\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">40</text><text x=\"220\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">60</text><text x=\"280\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">80</text><text x=\"340\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">100</text><text x=\"34\" y=\"194\" text-anchor=\"end\" class=\"sm tmut\">0</text><text x=\"34\" y=\"114\" text-anchor=\"end\" class=\"sm tmut\">50</text><text x=\"34\" y=\"50\" text-anchor=\"end\" class=\"sm tmut\">90</text><text x=\"34\" y=\"34\" text-anchor=\"end\" class=\"sm tmut\">100</text><path class=\"mut thin dash\" d=\"M40 46.0 H220 V190\"/><path class=\"ac dash\" d=\"M41.5 190.0 L43.0 190.0 L44.5 190.0 L46.0 189.9 L47.5 189.9 L49.0 189.8 L50.5 189.7 L52.0 189.5 L53.5 189.3 L55.0 189.1 L56.5 188.8 L58.0 188.5 L59.5 188.2 L61.0 187.8 L62.5 187.3 L64.0 186.8 L65.5 186.3 L67.0 185.7 L68.5 185.0 L70.0 184.3 L71.5 183.6 L73.0 182.7 L74.5 181.9 L76.0 180.9 L77.5 179.9 L79.0 178.9 L80.5 177.8 L82.0 176.6 L83.5 175.4 L85.0 174.2 L86.5 172.9 L88.0 171.5 L89.5 170.1 L91.0 168.7 L92.5 167.2 L94.0 165.6 L95.5 164.1 L97.0 162.5 L98.5 160.8 L100.0 159.2 L101.5 157.5 L103.0 155.8 L104.5 154.0 L106.0 152.3 L107.5 150.5 L109.0 148.7 L110.5 146.9 L112.0 145.1 L113.5 143.2 L115.0 141.4 L116.5 139.6 L118.0 137.8 L119.5 135.9 L121.0 134.1 L122.5 132.3 L124.0 130.5 L125.5 128.7 L127.0 126.9 L128.5 125.1 L130.0 123.4 L131.5 121.6 L133.0 119.9 L134.5 118.2 L136.0 116.5 L137.5 114.9 L139.0 113.2 L140.5 111.6 L142.0 110.0 L143.5 108.4 L145.0 106.9 L146.5 105.3 L148.0 103.8 L149.5 102.4 L151.0 100.9 L152.5 99.5 L154.0 98.1 L155.5 96.7 L157.0 95.3 L158.5 94.0 L160.0 92.7 L161.5 91.4 L163.0 90.2 L164.5 89.0 L166.0 87.8 L167.5 86.6 L169.0 85.5 L170.5 84.3 L172.0 83.2 L173.5 82.1 L175.0 81.1 L176.5 80.1 L178.0 79.1 L179.5 78.1 L181.0 77.1 L182.5 76.2 L184.0 75.2 L185.5 74.3 L187.0 73.4 L188.5 72.6 L190.0 71.7 L191.5 70.9 L193.0 70.1 L194.5 69.3 L196.0 68.6 L197.5 67.8 L199.0 67.1 L200.5 66.4 L202.0 65.7 L203.5 65.0 L205.0 64.3 L206.5 63.6 L208.0 63.0 L209.5 62.4 L211.0 61.8 L212.5 61.2 L214.0 60.6 L215.5 60.0 L217.0 59.5 L218.5 58.9 L220.0 58.4 L221.5 57.9 L223.0 57.4 L224.5 56.9 L226.0 56.4 L227.5 55.9 L229.0 55.4 L230.5 55.0 L232.0 54.6 L233.5 54.1 L235.0 53.7 L236.5 53.3 L238.0 52.9 L239.5 52.5 L241.0 52.1 L242.5 51.7 L244.0 51.3 L245.5 51.0 L247.0 50.6 L248.5 50.3 L250.0 49.9 L251.5 49.6 L253.0 49.3 L254.5 49.0 L256.0 48.6 L257.5 48.3 L259.0 48.0 L260.5 47.7 L262.0 47.5 L263.5 47.2 L265.0 46.9 L266.5 46.6 L268.0 46.4 L269.5 46.1 L271.0 45.9 L272.5 45.6 L274.0 45.4 L275.5 45.1 L277.0 44.9 L278.5 44.7 L280.0 44.4 L281.5 44.2 L283.0 44.0 L284.5 43.8 L286.0 43.6 L287.5 43.4 L289.0 43.2 L290.5 43.0 L292.0 42.8 L293.5 42.6 L295.0 42.4 L296.5 42.3 L298.0 42.1 L299.5 41.9 L301.0 41.7 L302.5 41.6 L304.0 41.4 L305.5 41.2 L307.0 41.1 L308.5 40.9 L310.0 40.8 L311.5 40.6 L313.0 40.5 L314.5 40.3 L316.0 40.2 L317.5 40.1 L319.0 39.9 L320.5 39.8 L322.0 39.7 L323.5 39.5 L325.0 39.4 L326.5 39.3 L328.0 39.1 L329.5 39.0 L331.0 38.9 L332.5 38.8 L334.0 38.7 L335.5 38.6 L337.0 38.5 L338.5 38.4 L340.0 38.2\"/><path class=\"ac\" d=\"M41.5 190.0 L43.0 190.0 L44.5 189.9 L46.0 189.9 L47.5 189.7 L49.0 189.6 L50.5 189.3 L52.0 189.1 L53.5 188.7 L55.0 188.3 L56.5 187.8 L58.0 187.2 L59.5 186.6 L61.0 185.8 L62.5 185.0 L64.0 184.1 L65.5 183.1 L67.0 182.0 L68.5 180.8 L70.0 179.6 L71.5 178.2 L73.0 176.7 L74.5 175.2 L76.0 173.6 L77.5 171.9 L79.0 170.1 L80.5 168.3 L82.0 166.4 L83.5 164.4 L85.0 162.4 L86.5 160.3 L88.0 158.2 L89.5 156.0 L91.0 153.8 L92.5 151.5 L94.0 149.3 L95.5 147.0 L97.0 144.7 L98.5 142.4 L100.0 140.1 L101.5 137.7 L103.0 135.4 L104.5 133.1 L106.0 130.8 L107.5 128.5 L109.0 126.3 L110.5 124.0 L112.0 121.8 L113.5 119.6 L115.0 117.5 L116.5 115.4 L118.0 113.3 L119.5 111.2 L121.0 109.2 L122.5 107.2 L124.0 105.3 L125.5 103.4 L127.0 101.5 L128.5 99.7 L130.0 97.9 L131.5 96.2 L133.0 94.5 L134.5 92.8 L136.0 91.2 L137.5 89.6 L139.0 88.1 L140.5 86.6 L142.0 85.1 L143.5 83.7 L145.0 82.4 L146.5 81.0 L148.0 79.7 L149.5 78.4 L151.0 77.2 L152.5 76.0 L154.0 74.9 L155.5 73.7 L157.0 72.6 L158.5 71.6 L160.0 70.5 L161.5 69.5 L163.0 68.5 L164.5 67.6 L166.0 66.7 L167.5 65.8 L169.0 64.9 L170.5 64.1 L172.0 63.2 L173.5 62.4 L175.0 61.7 L176.5 60.9 L178.0 60.2 L179.5 59.5 L181.0 58.8 L182.5 58.1 L184.0 57.5 L185.5 56.8 L187.0 56.2 L188.5 55.6 L190.0 55.1 L191.5 54.5 L193.0 53.9 L194.5 53.4 L196.0 52.9 L197.5 52.4 L199.0 51.9 L200.5 51.4 L202.0 51.0 L203.5 50.5 L205.0 50.1 L206.5 49.7 L208.0 49.2 L209.5 48.8 L211.0 48.5 L212.5 48.1 L214.0 47.7 L215.5 47.3 L217.0 47.0 L218.5 46.6 L220.0 46.3 L221.5 46.0 L223.0 45.7 L224.5 45.4 L226.0 45.1 L227.5 44.8 L229.0 44.5 L230.5 44.2 L232.0 43.9 L233.5 43.7 L235.0 43.4 L236.5 43.2 L238.0 42.9 L239.5 42.7 L241.0 42.4 L242.5 42.2 L244.0 42.0 L245.5 41.8 L247.0 41.6 L248.5 41.3 L250.0 41.1 L251.5 40.9 L253.0 40.8 L254.5 40.6 L256.0 40.4 L257.5 40.2 L259.0 40.0 L260.5 39.9 L262.0 39.7 L263.5 39.5 L265.0 39.4 L266.5 39.2 L268.0 39.0 L269.5 38.9 L271.0 38.8 L272.5 38.6 L274.0 38.5 L275.5 38.3 L277.0 38.2 L278.5 38.1 L280.0 37.9 L281.5 37.8 L283.0 37.7 L284.5 37.6 L286.0 37.4 L287.5 37.3 L289.0 37.2 L290.5 37.1 L292.0 37.0 L293.5 36.9 L295.0 36.8 L296.5 36.7 L298.0 36.6 L299.5 36.5 L301.0 36.4 L302.5 36.3 L304.0 36.2 L305.5 36.1 L307.0 36.0 L308.5 35.9 L310.0 35.9 L311.5 35.8 L313.0 35.7 L314.5 35.6 L316.0 35.5 L317.5 35.5 L319.0 35.4 L320.5 35.3 L322.0 35.2 L323.5 35.2 L325.0 35.1 L326.5 35.0 L328.0 34.9 L329.5 34.9 L331.0 34.8 L332.5 34.7 L334.0 34.7 L335.5 34.6 L337.0 34.6 L338.5 34.5 L340.0 34.4\" stroke-width=\"3\"/><circle class=\"tbad\" cx=\"220\" cy=\"46.0\" r=\"4\"/><text x=\"232\" y=\"98\" class=\"sm tbad b\">Knick: 60 mmHg ≈ 90 %</text><text x=\"232\" y=\"111\" class=\"sm tbad\">darunter fällt die Sättigung steil</text><text x=\"166\" y=\"128\" class=\"sm tac\">Rechtsverschiebung</text><text x=\"166\" y=\"141\" class=\"sm tmut\">(Azidose, Fieber, CO₂↑)</text><text x=\"244\" y=\"22\" class=\"sm b\">oben flach: Puffer</text></svg>"}
  ],
  notes: {
    'partiellen O₂-Sättigung (SpO₂)': 'Gemessen wird, wie viel Prozent des Hämoglobins mit Sauerstoff beladen sind, nicht wie viel Sauerstoff gelöst im Blut ist (das wäre der paO₂ aus der BGA).',
    'Knick der O₂-Bindungskurve': 'Bis etwa 90 % fällt die Sättigung bei sinkendem paO₂ nur langsam. Darunter fällt sie steil: Kleine weitere Verschlechterungen führen dann schnell zu gefährlichem Sauerstoffmangel.',
    'Hyperkapnie-Risiko': 'Hyperkapnie = zu viel CO₂ im Blut. Diese Patienten atmen schlecht ab. Viel Sauerstoff kann bei ihnen den Atemantrieb und die Lungendurchblutung so verändern, dass das CO₂ weiter steigt. Darum niedrigeres Ziel 88–92 %.',
    'Adipositas-Hypoventilation': 'Bei starkem Übergewicht drückt das Gewicht auf Brustkorb und Zwerchfell, der Patient atmet zu flach. CO₂ steigt, vor allem im Schlaf.',
    'kein pCO₂/pH': 'Das Pulsoxymeter misst nur den Sauerstoff. Ob sich CO₂ im Blut staut (pCO₂ ↑) oder ob das Blut sauer ist (pH ↓), sieht man daran nicht, dafür braucht man eine BGA. Ein COPD-Patient kann unter O₂ 95 % Sättigung haben und trotzdem gefährlich viel CO₂.',
    'falsch hoch bei CO-Vergiftung (CO-Hb)': 'Kohlenmonoxid sitzt fest am Hämoglobin, und das Gerät hält dieses CO-Hb für sauerstoffbeladenes Hb. Es zeigt eine gute Sättigung an, obwohl das Gewebe erstickt.',
    'Methämoglobinämie': 'Hämoglobin mit oxidiertem Eisen (Fe³⁺) kann keinen Sauerstoff transportieren, z. B. durch Nitrate oder bestimmte Lokalanästhetika. Das Pulsoxymeter misst dann falsch.',
    'Zentralisation': 'Im Schock zieht der Körper das Blut aus Armen und Beinen zu Herz und Gehirn. Am Finger kommt kaum Puls an, das Gerät misst unzuverlässig oder gar nicht.',
    'Allen-Test': 'Prüft vor der Punktion der A. radialis, ob die Hand auch über die A. ulnaris genug Blut bekommt. Beide Arterien abdrücken, Faust machen, dann nur die ulnaris freigeben: Die Hand muss schnell wieder rosig werden.',
    'hyperämisierten Ohrläppchen': 'Das Ohrläppchen wird mit einer durchblutungsfördernden Salbe eingerieben. Das Kapillarblut ist dann fast so sauerstoffreich wie arterielles Blut.',
    'venös nur für pH, HCO₃⁻, Laktat, Elektrolyte verwertbar': 'Im Venenblut hat das Gewebe schon Sauerstoff entnommen, der pO₂ sagt darum nichts über die Lunge. pH, Bikarbonat, Laktat und Elektrolyte sind venös ähnlich wie arteriell.',
    'Base Excess': 'Basenüberschuss: zeigt, wie viel Base im Blut zu viel (positiv) oder zu wenig (negativ, metabolische Azidose) ist, unabhängig vom CO₂.',
    'Hypoxämisch (früher Partialinsuffizienz)': 'Nur der Sauerstoff ist zu niedrig. Der Patient atmet genug (sogar mehr, darum CO₂ normal oder niedrig), aber der Gasaustausch in der Lunge ist gestört.',
    'Versagen der Atempumpe': '„Atempumpe“ = alles, was Luft bewegt: Atemzentrum, Nerven, Atemmuskeln, Brustkorb. Pumpt sie zu wenig, bleibt CO₂ liegen und O₂ fällt.',
    'Indikation zur NIV': 'NIV = nicht-invasive Beatmung über eine dicht sitzende Maske, ohne Tubus. Sie unterstützt die erschöpfte Atemmuskulatur, damit mehr CO₂ abgeatmet wird.',
    'Polyglobulie': 'Zu viele rote Blutkörperchen. Der Körper bildet sie als Reaktion auf dauernden Sauerstoffmangel, ein Zeichen, dass die Hypoxämie schon Folgen hat.',
    'passt pCO₂ zum pH → respiratorisch (CO₂ wirkt sauer)': 'CO₂ ist eine Säure. Ist der pH sauer und das CO₂ hoch, erklärt das CO₂ die Azidose: respiratorisch. Ist das CO₂ dagegen niedrig, kann es nicht die Ursache sein, dann muss es metabolisch sein.',
    'Gegenparameter verschiebt sich gleichsinnig': 'Der Körper gleicht aus: Bei metabolischer Azidose (HCO₃⁻ ↓) atmet er mehr ab (pCO₂ ↓). Beide Werte bewegen sich dann in dieselbe Richtung.',
    'Überkompensation gibt es nicht': 'Der Ausgleich bringt den pH höchstens bis in den Normbereich, nie darüber hinaus. Liegt der pH auf der „anderen Seite“, steckt eine zweite Störung dahinter.',
    'Anionenlücke': 'Rechengröße für Säuren, die man im Labor nicht direkt misst (Laktat, Ketonkörper, Gifte). Ist sie vergrößert, wurde dem Körper eine Säure hinzugefügt.',
    'Additionsazidose': 'Eine zusätzliche Säure kommt ins Blut (Laktat, Ketonkörper, Gift) und verbraucht Bikarbonat. Die Säure-Anionen vergrößern die Anionenlücke.',
    'Subtraktionsazidose': 'Der Körper verliert Bikarbonat (Durchfall, Niere). Statt Bikarbonat wird Chlorid zurückgehalten, darum bleibt die Anionenlücke normal (hyperchlorämisch).',
    'Pfötchenstellung': 'Krampf der Hand- und Fingermuskeln bei Hyperventilation: Durch die Alkalose sinkt das freie Calcium, die Nerven werden übererregbar.',
    'Hyperkaliämie (K⁺ aus der Zelle)': 'Bei Azidose tauschen die Zellen H⁺-Ionen gegen K⁺: Säure geht in die Zelle, Kalium kommt heraus. Bei Alkalose ist es umgekehrt.',
    'Katecholamin-Wirkverlust': 'In stark saurem Milieu wirken Adrenalin und Noradrenalin schlechter. Der Blutdruck lässt sich dann kaum stabilisieren.',
    'ionisiertes Ca²⁺ ↓ (Tetanie)': 'Bei Alkalose bindet mehr Calcium an Albumin. Das Gesamt-Calcium bleibt gleich, aber das freie, wirksame Calcium sinkt: Kribbeln, Muskelkrämpfe.',
    'Rückatmung in einen Beutel': 'Man atmet die eigene, CO₂-reiche Luft wieder ein, so steigt das CO₂. Gefährlich, wenn die Hyperventilation eigentlich durch Sauerstoffmangel (z. B. Lungenembolie) ausgelöst ist.',
    'BE': 'Base Excess, Basenüberschuss: zeigt die metabolische Seite des Säure-Basen-Haushalts. Positiv = zu viel Base (Alkalose), negativ = Basendefizit (Azidose).',
    'BGA': 'Blutgasanalyse: misst pO₂, pCO₂, pH, Bikarbonat und Base Excess im (meist arteriellen) Blut.',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'LAE': 'Lungenarterienembolie: Ein Blutgerinnsel (meist aus den Beinvenen) verstopft eine Lungenarterie.',
    'LTOT': 'Long-Term Oxygen Therapy, Langzeit-Sauerstofftherapie: Sauerstoff zu Hause, mindestens 15–16 Stunden am Tag.',
    'NaCl': 'Natriumchlorid, Kochsalz; als 0,9-%-Lösung die übliche Infusion („physiologische Kochsalzlösung“).',
    'paCO₂': 'Arterieller Kohlendioxid-Partialdruck: normal 35–45 mmHg. Zeigt direkt, wie gut die Lunge ventiliert.',
    'Pulsoxymetrie': 'Messung der Sauerstoffsättigung mit einem Licht-Clip am Finger oder Ohr, ohne Stich. Zeigt auch die Pulsfrequenz und eine Pulskurve.',
    'Partialdruck': 'Der Anteil des Gesamtdrucks, den ein einzelnes Gas in einem Gemisch oder gelöst im Blut ausübt. Je höher der Partialdruck, desto mehr Gas ist gelöst.',
    'SaO₂': 'Arterielle Sauerstoffsättigung, direkt in der Blutprobe gemessen (genauer als die SpO₂ des Pulsoxymeters).',
    'Sauerstoffbindungskurve': 'S-förmige Kurve, die zeigt, wie viel Prozent des Hämoglobins bei welchem Sauerstoffpartialdruck beladen sind. Oben flach, unterhalb von etwa 60 mmHg steil.',
    'Plethysmogramm': 'Die Pulskurve auf dem Monitor des Pulsoxymeters. Ist sie gleichmäßig und hoch, ist die Messung glaubwürdig; flache oder zackige Kurve = Wert unsicher.',
    'Kußmaul-Atmung': 'Tiefe, regelmäßige und beschleunigte Atmung bei schwerer metabolischer Azidose (z. B. Ketoazidose): Der Körper atmet CO₂ ab, um den pH anzuheben.',
    'CO₂-Narkose': 'Bewusstseinsminderung bis Koma durch stark erhöhtes CO₂ im Blut. Gefährlich, weil der Patient dabei immer flacher atmet und das CO₂ weiter steigt.',
    'Horovitz-Index': 'Oxygenierungsindex paO₂ geteilt durch FiO₂ (als Dezimalzahl, z. B. 0,4). Normal über etwa 400 mmHg; ≤ 300 mmHg spricht für eine schwere Gasaustauschstörung, z. B. ARDS.',
    'Winter-Formel': 'Faustregel für die erwartete Atemkompensation einer metabolischen Azidose: paCO₂ ≈ 1,5 × HCO₃⁻ + 8 (± 2). Liegt der gemessene Wert höher, ist die Atmung zusätzlich gestört.',
    'Bedarfshyperventilation': 'Schnelle Atmung als Reaktion auf Sauerstoffmangel. Dabei wird viel CO₂ abgeatmet, der paCO₂ fällt.',
    'Venturi-Maske': 'Sauerstoffmaske mit Düsenaufsatz, die einen festen Sauerstoffanteil (z. B. 24 oder 28 %) liefert – unabhängig von der Atmung des Patienten. Gut für COPD-Patienten.',
    'Hyperoxie': 'Zu viel Sauerstoff im Blut (paO₂ deutlich über dem Normbereich). Kann schaden, z. B. durch Gefäßverengung und mehr freie Sauerstoffradikale.',
    'Laktat-Clearance': 'Wie schnell ein erhöhtes Laktat unter Therapie wieder fällt. Ein Abfall zeigt, dass die Gewebedurchblutung besser wird.',
    'Paravasat': 'Infusion, die neben die Vene ins Gewebe läuft. Bei stark reizenden Lösungen wie Bikarbonat 8,4 % kann das Gewebe absterben.',
    'chloridsensibel': 'Metabolische Alkalose, die sich durch Gabe von Kochsalz (Chlorid) und Volumen bessert, z. B. nach Erbrechen oder Diuretika. Urin-Chlorid ist niedrig.',
    'Mineralokortikoid-Überschuss': 'Zu viel Aldosteron (oder ähnlich wirkende Stoffe): Die Niere hält Natrium zurück und scheidet Kalium und Säure aus – Hypertonie, Hypokaliämie, metabolische Alkalose.',
    'Acetazolamid': 'Carboanhydrase-Hemmer: Die Niere scheidet mehr Bikarbonat aus. Einsatz z. B. bei metabolischer Alkalose mit Ödemen.',
    'Methylenblau': 'Antidot bei Methämoglobinämie: wandelt Methämoglobin wieder in normales Hämoglobin um. Nicht bei G6PD-Mangel.',
    'hyperbare Sauerstofftherapie': 'Sauerstoffgabe in einer Druckkammer bei erhöhtem Umgebungsdruck. Löst viel mehr Sauerstoff im Blut und verdrängt CO schneller vom Hämoglobin.',
    'Pseudoaneurysma': 'Falsches Aneurysma: Nach einer Punktion blutet es aus der Arterie in eine Höhle im Gewebe, die mit dem Gefäß verbunden bleibt. Pulsierende Schwellung, Diagnose mit Ultraschall.',
    'Präanalytik': 'Alles, was zwischen Abnahme und Messung mit der Probe passiert (Röhrchen, Luft, Lagerung, Transport). Fehler hier verfälschen das Ergebnis, obwohl das Gerät richtig misst.',
    'Cor pulmonale': 'Rechtsherzbelastung durch eine Lungenerkrankung: Die Lungengefäße verengen sich bei Sauerstoffmangel, das rechte Herz muss gegen höheren Druck pumpen.',
    'Lithium-Heparin': 'Gerinnungshemmer in der BGA-Spritze, damit das Blut bis zur Messung nicht gerinnt.',
    'Allen-Test (Prüfung des Kollateralkreislaufs)': 'Kollateralkreislauf = Umgehungsversorgung. Der Test prüft, ob die Hand über die A. ulnaris allein genug Blut bekommt, falls die punktierte A. radialis danach verschlossen ist.',
    'Ventilations-Perfusions-Missverhältnis': 'Belüftung (Ventilation) und Durchblutung (Perfusion) eines Lungenbezirks passen nicht zusammen, z. B. gut durchblutet, aber schlecht belüftet. Häufigste Ursache einer Hypoxämie.',
    'ABCDE': 'Notfall-Schema: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (neurologischer Zustand), Exposure (Entkleiden, Rest des Körpers). Man arbeitet es der Reihe nach ab und behandelt sofort, was lebensbedrohlich ist.',
    'ANV': 'Akutes Nierenversagen: Die Nierenfunktion fällt innerhalb von Stunden bis Tagen ab (Kreatinin steigt, oft weniger Urin).',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Atemnotsyndrom: schwere Entzündung beider Lungen mit Flüssigkeit in den Alveolen und starker Hypoxämie, meist auf der Intensivstation.',
    'BGAs': 'Mehrzahl von BGA (Blutgasanalysen).',
    'CPAP': 'Continuous Positive Airway Pressure: dauerhafter Überdruck in den Atemwegen über eine Maske. Hält Alveolen offen und verbessert die Sauerstoffaufnahme, z. B. beim Lungenödem.',
    'EKG': 'Elektrokardiogramm: Aufzeichnung der elektrischen Herzaktivität.',
    '12-Kanal-EKG': 'Standard-EKG mit 12 Ableitungen (6 Extremitäten-, 6 Brustwandableitungen); zeigt z. B. Kalium-Veränderungen (hohe spitze T-Wellen) oder Infarkte.',
    'ERC': 'European Resuscitation Council: europäischer Rat für Wiederbelebung, gibt die Reanimationsleitlinien heraus.',
    'FiO₂': 'Inspiratorische Sauerstofffraktion: Anteil Sauerstoff in der Einatemluft. Raumluft 0,21 (21 %), reiner Sauerstoff 1,0.',
    'GCS': 'Glasgow Coma Scale: Punktwert für die Bewusstseinslage (Augen öffnen, verbale und motorische Reaktion), 3 bis 15 Punkte; 15 = wach und orientiert.',
    'GOLD': 'Global Initiative for Chronic Obstructive Lung Disease: teilt die COPD nach FEV₁ in die Grade 1–4 ein (GOLD 3 = schwer, FEV₁ 30–49 % Soll).',
    'HFNC': 'High-Flow Nasal Cannula: angewärmter, befeuchteter Sauerstoff mit sehr hohem Fluss (bis etwa 60 l/min) über eine breite Nasenbrille.',
    'Heim-NIV': 'Nicht-invasive Beatmung zu Hause, meist nachts, für Patienten mit chronisch erhöhtem CO₂ (z. B. schwere COPD, Adipositas-Hypoventilation).',
    'Hüft-OP': 'Operation an der Hüfte (z. B. Hüftprothese). Danach ist das Risiko für Thrombosen und Lungenembolien erhöht.',
    'H₂CO₃': 'Kohlensäure: entsteht aus CO₂ und Wasser und zerfällt in H⁺ und Bikarbonat. Darum macht mehr CO₂ das Blut saurer.',
    'H₂O': 'Wasser.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation, z. B. für NIV oder engmaschiges Monitoring.',
    'ITS': 'Intensivstation.',
    'IVAN': 'Merkhilfe für die Leiste: von innen (medial) nach außen liegen Vene, Arterie, Nerv.',
    'KCl': 'Kaliumchlorid: Kaliumsalz zum Ausgleich einer Hypokaliämie (oral oder als Infusionszusatz).',
    'KG': 'Körpergewicht (in kg).',
    'KIS': 'Krankenhausinformationssystem: elektronische Patientenakte der Klinik mit Befunden, Anordnungen und Briefen.',
    'MFA': 'Medizinische Fachangestellte: arbeitet in Praxis oder Klinik, z. B. bei Blutentnahmen und Funktionsuntersuchungen.',
    'OA': 'Oberarzt (bzw. Oberärztin): Facharzt mit Leitungsfunktion, im Dienst der „Hintergrund“, den der Assistenzarzt bei schweren Situationen informiert.',
    'POCT': 'Point-of-Care-Testing: Laboruntersuchung direkt am Patienten oder auf Station (z. B. BGA-Gerät), Ergebnis in Minuten.',
    'SBAR': 'Gesprächsschema für Übergaben und Telefonate: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).',
    'aBGA': 'Arterielle Blutgasanalyse (aus einer Arterie, meist A. radialis).',
    'qSOFA': 'Quick Sequential Organ Failure Assessment: Sepsis-Schnelltest mit drei Punkten – Atemfrequenz ≥ 22/min, systolischer Blutdruck ≤ 100 mmHg, Verwirrtheit. Ab 2 Punkten hohes Risiko.'
  },
  flashcards: [
    { q: 'Wie hoch ist der normale pH-Wert im arteriellen Blut?', a: '7,35–7,45.' },
    { q: 'Wie hoch ist der normale CO₂-Partialdruck (pCO₂) im arteriellen Blut?', a: '35–45 mmHg.' },
    { q: 'Wie ist die hypoxämische respiratorische Insuffizienz in der Blutgasanalyse definiert?', a: 'paO₂ < 60 mmHg bei normalem/erniedrigtem pCO₂.' },
    { q: 'Wie ist die hyperkapnische respiratorische Insuffizienz in der Blutgasanalyse definiert?', a: 'paO₂ ↓ und paCO₂ > 45 mmHg (Atempumpenversagen).' },
    { q: 'Welcher SpO₂-Zielbereich gilt bei COPD mit Hyperkapnie-Risiko?', a: '88–92 %.' },
    { q: 'Wie berechnet man die Anionenlücke, und welcher Wert ist normal?', a: 'Na⁺ − (Cl⁻ + HCO₃⁻), normal ca. 8–12 mmol/l (laborabhängig).' },
    { q: 'Welche Ursachen hat eine metabolische Azidose mit vergrößerter Anionenlücke?', a: 'Laktat-, Ketoazidose, Urämie, Intoxikationen (Methanol, Ethylenglykol, Salicylate).' },
    { q: 'Was sind die häufigsten Ursachen einer metabolischen Alkalose?', a: 'Erbrechen bzw. Magensaftverlust, Diuretika.' },
    { q: 'Wann misst die Pulsoxymetrie falsch hoch?', a: 'Bei CO-Vergiftung: Sie hält CO-Hb für mit Sauerstoff beladenes Hämoglobin. Bei Methämoglobinämie zeigt sie oft um 85 %, egal wie der echte Wert ist.' },
    { q: 'Welche Elektrolytstörung entsteht typischerweise bei einer Azidose?', a: 'Hyperkaliämie (H⁺/K⁺-Austausch).' },
    {"q":"Welcher paO₂ entspricht ungefähr einer SpO₂ von 90 %?","a":"Etwa 60 mmHg – darunter fällt die Sättigungskurve steil ab."},
    {"q":"Warum ist der paCO₂ bei Lungenembolie oder Pneumonie oft erniedrigt?","a":"Hypoxämie steigert den Atemantrieb (Bedarfshyperventilation); CO₂ diffundiert leicht und wird gut abgeatmet."},
    {"q":"Woran erkennen Sie in der BGA eine kombinierte Störung?","a":"paCO₂ und HCO₃⁻ sind gegensinnig verschoben und treiben den pH in dieselbe Richtung."},
    {"q":"Wie berechnet man bei metabolischer Azidose den erwarteten paCO₂ (Winter-Formel)?","a":"1,5 × HCO₃⁻ + 8 (± 2) mmHg."},
    {"q":"Was müssen Sie vor einer Punktion der A. radialis prüfen?","a":"Allen-Test (Kollateralversorgung über die A. ulnaris), Gerinnung/Antikoagulation, kein Shunt-Arm."},
    {"q":"Wie lange drücken Sie nach einer arteriellen Punktion die Einstichstelle ab?","a":"Mindestens 3–5 min, bei Antikoagulation oder Thrombopenie 5–10 min."},
    {"q":"Wie berechnet man den Bikarbonatbedarf bei einer schweren metabolischen Azidose?","a":"Negativer BE × 0,3 × kg KG = mmol; 8,4 % = 1 mmol/ml; zunächst die Hälfte, dann neue BGA."},
    {"q":"Wann ist bei chronischer Hypoxämie eine Langzeit-Sauerstofftherapie (LTOT) indiziert?","a":"Stabil paO₂ ≤ 55 mmHg in Ruhe oder 56–60 mmHg mit Cor pulmonale/Polyglobulie; ≥ 15 h/Tag."},
    {"q":"Ab wann ist bei einer COPD-Exazerbation eine nicht-invasive Beatmung (NIV) indiziert?","a":"Bei akuter hyperkapnischer Azidose: pH < 7,35 und paCO₂ > 45 mmHg."},
    {"q":"Wie unterscheidet sich venöse von arterieller BGA?","a":"pO₂ venös ohne Aussage; pCO₂ etwa 4–6 mmHg höher, pH etwa 0,03–0,05 niedriger; HCO₃⁻, Laktat, Elektrolyte vergleichbar."}
  ],
  pruefung: [
    { q: 'BGA: pH 7,28, pCO₂ 68 mmHg, HCO₃⁻ 31 mmol/l, pO₂ 52 mmHg bei einem COPD-Patienten. Wie interpretieren Sie das?', a: 'Der pH ist erniedrigt, es liegt also eine Azidose vor. Der pCO₂ ist erhöht und erklärt die Azidose, damit handelt es sich um eine respiratorische Azidose. Das Bikarbonat ist leicht erhöht, die Niere kompensiert also teilweise, was für eine akut-auf-chronische Hyperkapnie spricht. Zusammen mit dem erniedrigten pO₂ liegt eine hyperkapnische respiratorische Insuffizienz vor, typisch für eine COPD-Exazerbation. Ich würde Sauerstoff auf eine Sättigung von 88–92 % titrieren, bronchodilatatorisch und mit Prednisolon behandeln und bei pH unter 7,35 eine nichtinvasive Beatmung beginnen.' },
    { q: 'Eine junge Frau ist aufgeregt, hat Kribbeln in den Händen und eine Pfötchenstellung. Wie gehen Sie vor?', a: 'Ich denke an eine Hyperventilation mit respiratorischer Alkalose, bei der das ionisierte Kalzium sinkt und eine Tetanie entsteht. Bevor ich von einer psychogenen Ursache ausgehe, schließe ich organische Ursachen wie Lungenembolie, Asthmaanfall, Hypoglykämie oder Ketoazidose aus. Dazu gehören Vitalzeichen, Sättigung, Blutzucker, BGA und gegebenenfalls EKG. Bestätigt sich die psychogene Hyperventilation, beruhige ich die Patientin und leite sie zu langsamer Atmung an.' },
    { q: 'Wie gehen Sie bei einer metabolischen Azidose weiter vor?', a: 'Ich berechne zuerst die Anionenlücke aus Natrium minus Chlorid und Bikarbonat. Ist sie vergrößert, suche ich nach Additionsazidosen, also Laktat, Ketonkörpern, Nierenversagen oder Intoxikationen. Ist sie normal, liegt ein Bikarbonatverlust vor, etwa durch Durchfall oder renal-tubuläre Azidose. Außerdem prüfe ich, ob die respiratorische Kompensation ausreicht, und behandle kausal, zum Beispiel mit Volumen und Insulin bei Ketoazidose.' },
    {"q":"Erklären Sie den Unterschied zwischen hypoxämischer und hyperkapnischer respiratorischer Insuffizienz.","a":"Bei der hypoxämischen Insuffizienz ist nur der arterielle Sauerstoffpartialdruck unter 60 mmHg erniedrigt, der paCO₂ ist normal oder sogar erniedrigt. Ursache ist ein gestörter Gasaustausch in der Lunge, etwa bei Pneumonie, Lungenödem, Lungenembolie oder ARDS. Bei der hyperkapnischen Insuffizienz ist zusätzlich der paCO₂ über 45 mmHg erhöht, weil die Atempumpe versagt, zum Beispiel bei einer COPD-Exazerbation, durch Opioide oder bei neuromuskulären Erkrankungen. Die erste Form behandle ich mit Sauerstoff und kausal, bei der zweiten muss ich die Ventilation unterstützen, also bei Azidose eine nicht-invasive Beatmung beginnen und den Sauerstoff vorsichtig auf 88–92 % titrieren."},
    {"q":"Beschreiben Sie, wie Sie eine arterielle Blutgasanalyse abnehmen.","a":"Ich kläre den Patienten mündlich auf, frage nach Blutverdünnern und einem Shunt und notiere die aktuelle Sauerstoffgabe. Dann führe ich an der nicht dominanten Hand den Allen-Test durch, um die Versorgung über die A. ulnaris zu prüfen. Ich lagere das Handgelenk leicht überstreckt, taste die A. radialis, desinfiziere und punktiere mit der heparinisierten BGA-Spritze in einem flachen Winkel von etwa 30–45 Grad gegen den Blutstrom, bis sich die Spritze pulsierend füllt. Danach komprimiere ich mindestens drei bis fünf Minuten, unter Antikoagulation länger, entferne Luftblasen, verschließe die Spritze und messe sofort. Ich dokumentiere Uhrzeit, Entnahmeort, Allen-Test, Sauerstoffgabe, Werte und meine Beurteilung."},
    {"q":"Welche Grenzen hat die Pulsoxymetrie?","a":"Die Pulsoxymetrie misst nur die Sauerstoffsättigung des Hämoglobins, sie sagt nichts über den CO₂-Gehalt oder den pH aus. Bei CO-Vergiftung und Methämoglobinämie misst sie falsch, bei CO-Vergiftung typischerweise falsch hoch. Bei schlechter Durchblutung, Kälte, Bewegung, dunklem Nagellack und teils bei dunkler Hautfarbe ist sie unzuverlässig, und bei Anämie zeigt sie eine gute Sättigung, obwohl der Sauerstofftransport vermindert ist. Deshalb achte ich auf eine saubere Pulskurve und mache bei Zweifel, Schläfrigkeit oder Verdacht auf Hyperkapnie eine BGA."},
    {"q":"Wann und wie geben Sie Natriumbikarbonat?","a":"Bikarbonat gebe ich nur ausnahmsweise, denn im Vordergrund steht die Behandlung der Ursache. Indikationen sind eine schwere metabolische Azidose mit pH unter etwa 7,1 bis 7,2, vor allem bei Nierenversagen oder Bikarbonatverlust, eine lebensbedrohliche Hyperkaliämie mit Azidose und Vergiftungen mit trizyklischen Antidepressiva. Den Bedarf schätze ich mit negativem Base Excess mal 0,3 mal Körpergewicht in mmol; die 8,4-prozentige Lösung enthält 1 mmol pro ml, ich gebe zunächst die Hälfte über 30 bis 60 Minuten über eine große Vene und kontrolliere dann die BGA mit Kalium und Natrium. Kontraindiziert ist es bei respiratorischer Azidose ohne ausreichende Beatmung, bei Alkalose und Hypernatriämie."}
  ],
  mcqs: [
    { q: 'Eine arterielle BGA zeigt pH 7,53, pCO₂ 28 mmHg, HCO₃⁻ 23 mmol/l. Welche Störung liegt vor?', options: ['Metabolische Alkalose', 'Akute respiratorische Alkalose', 'Respiratorische Azidose', 'Metabolische Azidose, respiratorisch kompensiert'], answer: 1, explain: 'A falsch: HCO₃⁻ normal. B richtig: pH ↑ durch pCO₂ ↓, noch ohne renale Kompensation. C falsch: pH ist alkalisch. D falsch: Dann wären pH und HCO₃⁻ erniedrigt.' },
    { q: 'Welche Ursache führt zu einer metabolischen Azidose mit normaler Anionenlücke?', options: ['Diabetische Ketoazidose', 'Laktatazidose im septischen Schock', 'Schwere Diarrhö', 'Methanolvergiftung'], answer: 2, explain: 'A, B und D sind Additionsazidosen mit vergrößerter Anionenlücke. C richtig: Bikarbonatverlust, Chlorid steigt kompensatorisch (hyperchlorämische Azidose).' },
    {"q":"Ein 71-jähriger COPD-Patient ist unter 4 l/min Sauerstoff somnolent, SpO₂ 95 %. BGA: pH 7,24, paCO₂ 82 mmHg, HCO₃⁻ 34 mmol/l. Was ist der wichtigste nächste Schritt?","options":["Sauerstoff auf 8 l/min erhöhen, da er somnolent ist","Sauerstoff auf Ziel-SpO₂ 88–92 % reduzieren und NIV beginnen (Oberarzt informieren)","Natriumbikarbonat 8,4 % nach Formel geben","Abwarten, da die SpO₂ normal ist","Sauerstoff komplett abstellen"],"answer":1,"explain":"B richtig: akut-auf-chronische hyperkapnische Azidose (pH < 7,35, paCO₂ hoch, Bikarbonat schon erhöht) – Sauerstoff titrieren und NIV. A falsch: mehr Sauerstoff steigert das CO₂ weiter. C falsch: Bikarbonat wird zu CO₂ und verschlechtert eine respiratorische Azidose ohne Beatmung. D falsch: gute SpO₂ schließt eine Hyperkapnie nicht aus. E falsch: Abstellen führt zu gefährlicher Hypoxie – reduzieren, nicht abstellen. Merkhilfe: CO₂-Problem = Pumpe = Beatmung."},
    {"q":"pH 7,32, paCO₂ 30 mmHg, HCO₃⁻ 15 mmol/l, Na⁺ 138, Cl⁻ 112 mmol/l bei einem Patienten mit seit 5 Tagen wässrigem Durchfall. Welche Aussage trifft zu?","options":["Respiratorische Azidose","Metabolische Azidose mit vergrößerter Anionenlücke","Metabolische Azidose mit normaler Anionenlücke (hyperchlorämisch)","Metabolische Alkalose","Kombinierte respiratorisch-metabolische Azidose"],"answer":2,"explain":"C richtig: Anionenlücke 138 − (112 + 15) = 11 mmol/l, also normal; Bikarbonatverlust über den Darm mit kompensatorischem Chloridanstieg. A falsch: paCO₂ ist erniedrigt, nicht erhöht. B falsch: die Lücke ist normal. D falsch: pH ist sauer. E falsch: paCO₂ ist gleichsinnig erniedrigt (Kompensation, erwartet 1,5 × 15 + 8 ≈ 30). Merkhilfe: Durchfall = Base geht verloren = Lücke normal."},
    {"q":"Eine Familie wird im Winter mit Kopfschmerz und Übelkeit gebracht, die Gastherme ist defekt. Die SpO₂ zeigt 99 %. Was tun Sie?","options":["Entwarnung, da die Sättigung normal ist","BGA mit CO-Oxymetrie, sofort 100 % Sauerstoff über Reservoirmaske","Nur Schmerzmittel und Entlassung","Sauerstoff erst nach dem Laborergebnis","Calcium i.v."],"answer":1,"explain":"B richtig: Verdacht auf CO-Vergiftung; das Pulsoxymeter hält CO-Hb für Oxy-Hb und zeigt falsch hohe Werte. Sofort 100 % O₂, CO-Hb messen, bei schwerer Vergiftung Druckkammer erwägen. A und C falsch: die normale SpO₂ täuscht. D falsch: Sauerstoff ist zugleich Therapie und darf nicht verzögert werden. E falsch: keine Indikation. Merkhilfe: CO macht die SpO₂ rosig."},
    {"q":"Sie wollen bei einem Patienten mit Vorhofflimmern unter Apixaban eine arterielle BGA abnehmen. Was ist richtig?","options":["Arterielle Punktion ist unter Antikoagulation verboten","Allen-Test, Punktion der A. radialis und verlängerte Kompression (5–10 min) mit Kontrolle","Immer die A. brachialis wählen","Nach der Punktion nicht komprimieren, damit kein Thrombus entsteht","Probe auf Eis lagern und am nächsten Morgen messen"],"answer":1,"explain":"B richtig: Antikoagulation ist keine absolute Kontraindikation; man komprimiert länger und kontrolliert auf Hämatom. A falsch: zu streng. C falsch: die A. brachialis ist eine Endarterie und sollte nur ausnahmsweise punktiert werden. D falsch: ohne Kompression droht ein Hämatom. E falsch: Proben müssen sofort (innerhalb von 15–30 min) gemessen werden. Merkhilfe: Blutverdünner = länger drücken, nicht verzichten."},
    {"q":"Eine 25-jährige Frau hat Kribbeln, Pfötchenstellung und Atemfrequenz 30/min. BGA: pH 7,52, paCO₂ 26 mmHg, paO₂ 68 mmHg (Raumluft). Was ist am wichtigsten?","options":["Psychogene Hyperventilation, in eine Tüte atmen lassen","Calcium i.v. gegen die Tetanie","Der erniedrigte paO₂ passt nicht zu einer reinen psychogenen Hyperventilation – Lungenembolie und andere organische Ursachen abklären","Sofort Bikarbonat geben","Entlassung nach Beruhigung"],"answer":2,"explain":"C richtig: Bei psychogener Hyperventilation ist der paO₂ normal oder hoch; ein paO₂ von 68 mmHg bei einer jungen Frau spricht für eine organische Ursache wie eine Lungenembolie (Pille? Thrombose?). A und E falsch: psychogen ist eine Ausschlussdiagnose, die Tüte kann eine Hypoxie verschlimmern. B falsch: das Gesamt-Calcium ist normal. D falsch: es liegt eine Alkalose vor. Merkhilfe: Hyperventilation + niedriger paO₂ = organisch, bis das Gegenteil bewiesen ist."},
    {"q":"Welche BGA passt zu einer chronisch kompensierten respiratorischen Azidose bei stabiler COPD?","options":["pH 7,38, paCO₂ 58 mmHg, HCO₃⁻ 33 mmol/l","pH 7,22, paCO₂ 75 mmHg, HCO₃⁻ 29 mmol/l","pH 7,48, paCO₂ 30 mmHg, HCO₃⁻ 22 mmol/l","pH 7,30, paCO₂ 30 mmHg, HCO₃⁻ 14 mmol/l"],"answer":0,"explain":"A richtig: hoher paCO₂ mit stark erhöhtem Bikarbonat und pH im Normbereich (Richtung sauer) = über Tage renal kompensiert. B falsch: pH deutlich sauer = akute bzw. akut-auf-chronische Komponente (NIV-Indikation). C falsch: respiratorische Alkalose. D falsch: metabolische Azidose mit respiratorischer Kompensation. Merkhilfe: Bikarbonat hoch + pH fast normal = die Niere hatte Zeit."}
  ],
  fall: {
    "titel": "Zunehmende Atemnot und Schläfrigkeit bei einem 71-jährigen COPD-Patienten – BGA im Nachtdienst",
    "grund": "Herr K., 71 Jahre, wird vom Notarzt mit seit 3 Tagen zunehmender Atemnot und vermehrtem gelblichem Auswurf in die Zentrale Notaufnahme gebracht; im Rettungswagen erhielt er 6 l/min Sauerstoff über eine Maske und ist seitdem zunehmend schläfrig.",
    "anamnese": "Der Patient ist erschöpft und antwortet nur kurz; die Ehefrau ergänzt (Fremdanamnese). Auf die Fragen „Seit wann ist die Luftnot schlimmer? Husten Sie mehr Schleim ab, welche Farbe?“ und „Haben Sie zu Hause Sauerstoff oder ein Beatmungsgerät?“: seit 3 Tagen stärkere Luftnot schon beim Sprechen, mehr gelblicher Auswurf, kein Fieber gemessen. COPD seit 12 Jahren, zwei Krankenhausaufenthalte wegen Exazerbation im letzten Jahr, kein Heimsauerstoff. Medikamente: Tiotropium/Olodaterol 1×/d, Salbutamol bei Bedarf, Ramipril 5 mg. Auf die Frage „Nehmen Sie Blutverdünner?“: nein. Keine Allergien. Raucht noch 10 Zigaretten/Tag (50 pack years). Lebt mit Ehefrau, Patientenverfügung: wünscht Beatmung über Maske, zunächst auch Intubation.",
    "befunde": "Somnolent, aber erweckbar (GCS 13), eingeschränkt auskunftsfähig. AF 26/min, flache Atmung mit Einsatz der Atemhilfsmuskulatur, Lippenbremse. SpO₂ 95 % unter 6 l/min Maske. HF 108/min, RR 150/85 mmHg, Temperatur 37,6 °C. Haut warm, leichter Flattertremor der Hände. Auskultation: leises Atemgeräusch beidseits, verlängertes Exspirium, exspiratorisches Giemen. Keine Ödeme.",
    "diagnostik": "Arterielle BGA (A. radialis rechts, Allen-Test unauffällig) unter 6 l/min Maske: pH 7,26; paCO₂ 79 mmHg; paO₂ 92 mmHg; HCO₃⁻ 34 mmol/l; BE +7; Laktat 1,2 mmol/l; K⁺ 4,6 mmol/l. Labor: Leukozyten 12.100/µl, CRP 48 mg/l, Kreatinin normal. EKG: Sinustachykardie. Röntgen-Thorax: Überblähung, kein Infiltrat, kein Pneumothorax. Kontroll-BGA nach 1 h NIV unter 1 l/min O₂: pH 7,32; paCO₂ 66 mmHg; paO₂ 61 mmHg.",
    "loesung": {
      "vorstellung": "Ich möchte Ihnen Herrn K., 71 Jahre alt, vorstellen, der mit seit drei Tagen zunehmender Atemnot und vermehrtem gelblichem Auswurf vom Notarzt gebracht wurde und unter 6 Litern Sauerstoff über die Maske zunehmend schläfrig geworden ist. Bekannt ist eine COPD mit zwei Exazerbationen im letzten Jahr; er raucht weiterhin. Bei Aufnahme war er somnolent mit einem GCS von 13, tachypnoisch mit 26 pro Minute, die Sättigung lag unter Sauerstoff bei 95 Prozent, auskultatorisch fanden sich ein verlängertes Exspirium und Giemen. In der arteriellen BGA zeigte sich ein pH von 7,26 bei einem paCO₂ von 79 mmHg und einem Bikarbonat von 34 mmol/l, also eine teilkompensierte respiratorische Azidose. Zusammenfassend handelt es sich um eine akut-auf-chronische hyperkapnische respiratorische Insuffizienz bei infektexazerbierter COPD, verstärkt durch zu hoch dosierten Sauerstoff. Ich habe den Sauerstoff auf eine Zielsättigung von 88–92 % reduziert, den Oberarzt informiert und eine nicht-invasive Beatmung begonnen; parallel behandle ich die Exazerbation mit Bronchodilatatoren, Prednisolon und einem Antibiotikum und kontrolliere die BGA nach einer Stunde.",
      "diagnose": "Akut-auf-chronische hyperkapnische respiratorische Insuffizienz (teilkompensierte respiratorische Azidose) bei infektexazerbierter COPD, aggravierend unkontrollierte Sauerstoffgabe.",
      "ddx": "Pneumonie als Exazerbationsauslöser (Röntgen ohne Infiltrat); Pneumothorax bei Emphysem (Röntgen unauffällig, seitengleiches Atemgeräusch); Lungenembolie (bei fehlender Besserung CT-Angiographie erwägen); akute Herzinsuffizienz (keine Stauung, ggf. NT-proBNP, Echokardiographie); Opioid- oder Sedativa-Überhang (Medikamentenanamnese negativ); metabolische Ursache der Somnolenz (Blutzucker, Natrium normal).",
      "vorgehen": "Minute 0–10 (Assistenzarzt, ZNA): ABCDE; Sauerstoff sofort von 6 l/min Maske auf Nasenbrille 1–2 l/min bzw. Venturi-Maske 28 % reduziert, Anordnung an die Pflege: „Ziel-SpO₂ 88 bis 92 Prozent, bei Abfall unter 88 oder wenn er schläfriger wird, rufen Sie mich sofort.“ Monitor, Zugang, Oberkörper hoch. Arterielle BGA selbst abgenommen (Allen-Test rechts unauffällig, keine Antikoagulation), Ergebnis nach 2 Minuten: pH 7,26, paCO₂ 79 → NIV-Indikation. Minute 10–20: Oberarzt nach SBAR informiert; er kommt und stimmt NIV zu, Patientenverfügung geprüft (NIV und Intubation gewünscht). NIV mit Maske durch Pflege/Atmungstherapie angelegt, Patient in einfachen Worten aufgeklärt („Die Maske hilft Ihren müden Atemmuskeln, sie bläst bei jedem Atemzug mit; das fühlt sich anfangs ungewohnt an“). Parallel Salbutamol/Ipratropium vernebelt, Prednisolon 40 mg p.o., Labor, Blutkulturen bei Temperatur, Röntgen-Thorax. Nach 1 Stunde Kontroll-BGA: pH 7,32, paCO₂ 66 → NIV wirkt, Patient wacher (GCS 15). Aufnahme auf die IMC. Dokumentation: jede BGA mit Uhrzeit, Entnahmeort und Sauerstoff-/NIV-Einstellung. Übergabe an das IMC-Team: „BGA um 4 Uhr; wenn das CO₂ wieder steigt oder er schläfriger wird, Oberarzt informieren – Intubation wäre gewünscht.“ Im weiteren Verlauf NIV-Pausen tagsüber, Entwöhnung nach 2–3 Tagen; vor Entlassung BGA im stabilen Zustand, ggf. Prüfung einer Heim-NIV bzw. LTOT nach 3–4 Wochen, Rauchstopp-Beratung.",
      "therapie": "Kontrollierte Sauerstoffgabe mit Ziel-SpO₂ 88–92 % (Nasenbrille 1–2 l/min oder Venturi-Maske 24–28 %); NIV bei pH < 7,35 und paCO₂ > 45 mmHg mit BGA-Kontrolle nach 1–2 h (Erfolg: pH steigt, CO₂ fällt); Abbruch und Intubation bei Verschlechterung, fehlenden Schutzreflexen oder Erbrechen. Exazerbationstherapie: kurz wirksame Bronchodilatatoren (Salbutamol plus Ipratropium vernebelt), Prednisolon 40 mg/d für 5 Tage, Antibiotikum bei purulentem Sputum (z. B. Amoxicillin/Clavulansäure nach Hausstandard). Keine Sedativa, kein Bikarbonat (respiratorische Azidose). Überwachung auf IMC: kontinuierliche SpO₂, Atemfrequenz, Vigilanz, BGA nach Plan, Kalium unter Salbutamol und Kortison. Vor Entlassung: Rauchstopp, Inhalationstechnik, Impfungen, Prüfung Heim-NIV/LTOT in stabiler Phase."
    }
  }
});
