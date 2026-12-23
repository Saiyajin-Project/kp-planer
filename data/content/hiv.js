STUDY_CONTENT.add({
  units: ['hiv'],
  title: 'HIV/AIDS',
  verified: '2026-12-23',
  tiefe: 'voll',
  guidelines: [
    'Deutsch-Österreichische Leitlinien zur antiretroviralen Therapie der HIV-1-Infektion, Version 10 (DAIG/ÖAG, AWMF 055-001, S2k, 2025)',
    'EACS-Leitlinien Version 13.0 (European AIDS Clinical Society 2025)',
    'Deutsch-Österreichische Leitlinie HIV-Therapie in der Schwangerschaft und bei HIV-exponierten Neugeborenen (DAIG, AWMF 055-002, 2025)',
    'Deutsch-Österreichische Leitlinie zur medikamentösen Postexpositionsprophylaxe nach HIV-Exposition (DAIG, AWMF 055-004, S2k, 2022)',
    'Deutsch-Österreichische Leitlinie HIV-Präexpositionsprophylaxe (DAIG, AWMF 055-008, S2k, 2024)',
    'Infektionsschutzgesetz § 7 Abs. 3 – nichtnamentliche Meldepflicht (IfSG, Stand 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 210–211', 'Lernkarten S. 136–138', 'Last Minute Pharmakologie S. 191, 198'],
  lecture: [
    { h: '1. Einführung', html: `<p>Ein 41-Jähriger hustet seit fünf Wochen trocken. Die Treppe schafft er nicht mehr. Im Mund sehen Sie weiße Beläge. Die Lunge klingt fast normal. Welche Grundkrankheit haben alle bisherigen Ärzte übersehen?</p>
<ul><li><b>HIV</b> (humanes Immundefizienz-Virus) zerstört die Zellen, die unsere Abwehr steuern.</li>
<li><b>AIDS</b> ist das Spätstadium: Es treten Krankheiten auf, die ein gesundes Immunsystem verhindert.</li>
<li><b>Warum wichtig?</b> Früh behandelt ist die Lebenserwartung fast normal. Spät erkannt droht der Tod durch vermeidbare Infektionen.</li></ul>
<p class="kt"><b>Merke:</b> HIV-positiv heißt nicht AIDS. HIV ist die Infektion, AIDS ihr spätes, meist vermeidbares Stadium.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>CD4-Zellen</b> (T-Helferzellen) sind die Dirigenten der Abwehr. Ohne sie arbeiten Fresszellen, Killerzellen und Antikörperbildung schlecht.</li>
<li><b>Übertragung:</b> ungeschützter Sex (am häufigsten), gemeinsam benutzte Spritzen, Nadelstich, Mutter auf Kind.</li>
<li><b>Nicht übertragen</b> wird HIV durch Händedruck, Geschirr, Toilette, Husten oder Mückenstich.</li></ul>
<table><tr><th>Messwert</th><th>Sagt aus</th><th>Bild zum Merken</th></tr>
<tr><td><b>CD4-Zahl</b></td><td>Wie schwach ist die Abwehr?</td><td>Entfernung bis zum Abgrund</td></tr>
<tr><td><b>Viruslast</b> (HIV-RNA)</td><td>Wie aktiv ist das Virus, wie ansteckend der Mensch?</td><td>Geschwindigkeit des Zuges</td></tr></table>
<p class="kt"><b>Merke:</b> Die CD4-Zahl zeigt, welche Krankheiten jetzt drohen. Die Viruslast zeigt, ob die Therapie wirkt.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Der Vermehrungszyklus lohnt sich, weil fast jeder Schritt ein Angriffspunkt für Medikamente ist:</p>
<table><tr><th>Schritt</th><th>Was passiert?</th><th>Wer blockiert?</th></tr>
<tr><td>1. Andocken</td><td>gp120 bindet an CD4 und an CCR5 oder CXCR4</td><td>Maraviroc (CCR5)</td></tr>
<tr><td>2. Umschreiben</td><td>reverse Transkriptase macht aus RNA DNA</td><td>NRTI, NNRTI</td></tr>
<tr><td>3. Einbau</td><td>Integrase baut Virus-DNA ins Erbgut der Zelle</td><td>INSTI</td></tr>
<tr><td>4. Reifung</td><td>Protease schneidet neue Viruseiweiße zurecht</td><td>PI</td></tr></table>
<p><b>Warum keine Heilung?</b> Eingebaute Virus-DNA schläft in langlebigen Zellen. Medikamente erreichen dieses Reservoir nicht. Nach dem Absetzen kehrt das Virus zurück.</p>
<p><b>Warum mehrere Wirkstoffe?</b> Das Umschreiben ist fehlerhaft, ständig entstehen Mutanten. Gegen ein einzelnes Mittel überlebt schnell eine resistente Variante.</p>
<p class="kt"><b>Merke:</b> Einbau ins Erbgut erklärt die lebenslange Therapie. Hohe Mutationsrate erklärt die Kombination.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Phase</th><th>Beschwerden</th><th>Warum?</th></tr>
<tr><td><b>Akute Infektion</b>, meist 2–4 Wochen nach Ansteckung</td><td>Fieber, Halsschmerz, Lymphknoten, Ausschlag am Stamm, Mundulzera</td><td>explosionsartige Virusvermehrung; sehr ansteckend</td></tr>
<tr><td><b>Latenz</b>, oft um 10 Jahre</td><td>keine oder nur geschwollene Lymphknoten</td><td>Körper ersetzt verlorene CD4-Zellen noch</td></tr>
<tr><td><b>Symptomatisch</b> (CDC B)</td><td>Mundsoor, Haarleukoplakie, Zoster, Durchfall, Gewichtsverlust</td><td>Abwehr lässt nach</td></tr>
<tr><td><b>AIDS</b> (CDC C)</td><td>opportunistische Infektionen, Tumoren</td><td>Abwehr bricht zusammen</td></tr></table>
<p><b>Welche Krankheit droht bei welcher CD4-Zahl?</b></p>
<table><tr><th>CD4 pro µl</th><th>Typisch</th></tr>
<tr><td>jede</td><td>Tuberkulose, Zoster, Pneumokokken-Pneumonie, Lymphom</td></tr>
<tr><td>&lt; 200</td><td>Pneumocystis-Pneumonie (PcP), Candida-Ösophagitis</td></tr>
<tr><td>&lt; 100</td><td>zerebrale Toxoplasmose, Kryptokokken-Meningitis</td></tr>
<tr><td>&lt; 50</td><td>CMV-Retinitis, atypische Mykobakterien</td></tr></table>
<p><b>CDC-Stadium</b> = Buchstabe (Klinik A–C) plus Zahl (CD4: 1 ab 500, 2 von 200–499, 3 unter 200). Beispiel: PcP mit 80 CD4-Zellen = C3.</p>
<p class="kt"><b>Merke:</b> „Pfeiffersches Drüsenfieber“ mit Ausschlag und negativem EBV-Test: an akute HIV-Infektion denken.</p>
<p class="kt"><b>Merke:</b> Unter 200 CD4-Zellen beginnt die Gefahrenzone; die PcP ist die häufigste Erstmanifestation von AIDS.</p>` },
    { h: '5. Anamnese', html: `<p>Erst den Rahmen schaffen: Einzelzimmer, Angehörige hinausbitten, kein Übersetzen durch Familie. „Ich stelle jetzt persönliche Fragen. Ich stelle sie allen Patienten mit diesen Beschwerden. Alles bleibt vertraulich.“</p>
<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Haben Sie Sex mit Männern, Frauen oder beiden? Benutzen Sie Kondome?“</td><td>Risiko ohne Wertung erfassen</td></tr>
<tr><td>„Wann war der letzte ungeschützte Kontakt?“</td><td>PEP noch möglich? Test schon sicher?</td></tr>
<tr><td>„Haben Sie je Drogen gespritzt und Spritzen geteilt?“</td><td>HIV, Hepatitis B und C</td></tr>
<tr><td>„Hatten Sie Syphilis, Tripper oder Chlamydien?“</td><td>gemeinsamer Übertragungsweg</td></tr>
<tr><td>„Wurden Sie schon einmal auf HIV getestet? Nehmen Sie PrEP?“</td><td>Zeitpunkt der Ansteckung, Resistenz</td></tr>
<tr><td>„Haben Sie abgenommen, Nachtschweiß, Durchfall, Luftnot?“</td><td>Hinweis auf fortgeschrittenes Stadium</td></tr>
<tr><td>„Was nehmen Sie ein, auch ohne Rezept?“</td><td>Wechselwirkungen, z. B. Säureblocker, Johanniskraut</td></tr></table>
<p class="kt"><b>Merke:</b> Fragen Sie nach Verhalten, nicht nach „Risikogruppen“. Auch verheiratete und ältere Menschen können HIV haben.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Mund mit Lampe und Spatel:</b> Weißen Belag abstreifen. Geht er ab, ist es Soor. Bleibt er am Zungenrand, ist es eine Haarleukoplakie.</li>
<li><b>Haut ganz ansehen:</b> violette Flecken (Kaposi-Sarkom), Zosterbläschen oder Narben, Ausschlag.</li>
<li><b>Lymphknoten:</b> Hals, Achseln, Leisten beidseits tasten. Weich und generalisiert passt zu HIV. Hart, einseitig, schnell wachsend: Lymphom ausschließen.</li>
<li><b>Lunge:</b> Atemfrequenz und SpO₂ messen, auch nach einigen Schritten. Bei PcP hört man oft fast nichts.</li>
<li><b>Nervensystem:</b> Orientierung, Nackensteife, Kraft, Sehen. Ausfälle bedeuten Toxoplasmose, Lymphom oder Meningitis bis zum Gegenbeweis.</li></ol>
<p class="kt"><b>Merke:</b> Normaler Auskultationsbefund plus niedrige Sättigung und trockener Husten: an PcP denken.</p>` },
    { h: '7. Diagnostik', html: `<ol><li><b>Aufklären und Einwilligung:</b> mündlich genügt, aber dokumentieren. „Ich möchte auch HIV testen, weil es Ihre Beschwerden erklären könnte. Sind Sie einverstanden?“</li>
<li><b>Suchtest:</b> Kombinationstest auf p24-Antigen und Antikörper. Hoch sensitiv, damit niemand übersehen wird; dafür selten falsch-positiv.</li>
<li><b>Bestätigung:</b> Immunoblot oder HIV-RNA-PCR. Eine zweite Blutprobe schließt eine Verwechslung aus.</li></ol>
<table><tr><th>Test</th><th>Negativ sicher ab</th></tr>
<tr><td>Labor-Kombinationstest</td><td>6 Wochen</td></tr>
<tr><td>Schnelltest, Selbsttest</td><td>12 Wochen</td></tr>
<tr><td>HIV-RNA-PCR</td><td>früh positiv, aber negativ vor 6 Wochen kein Ausschluss</td></tr></table>
<p><b>Nach der Diagnose</b> veranlassen Sie:</p>
<ul><li>CD4-Zahl, Viruslast, Resistenztest: Ausgangslage und Medikamentenwahl.</li>
<li>Hepatitis A, B, C: Hepatitis B verändert die Therapie.</li>
<li>Syphilis, Chlamydien, Gonokokken; IGRA bei Tuberkulose-Risiko; Toxoplasma-IgG.</li>
<li>Blutbild, Leber, Kreatinin, Blutzucker, Lipide; Frauen: Schwangerschaftstest und Zervixabstrich.</li></ul>
<p><b>Verdacht auf PcP:</b> Blutgase, LDH, Röntgen, dann CT (Milchglas beidseits). Beweis durch Lungenspülung (BAL). Die Therapie wartet nicht auf das Ergebnis.</p>
<p class="kt"><b>Merke:</b> Ein reaktiver Suchtest ist noch keine Diagnose. Erst nach Bestätigung sagen Sie „HIV-positiv“.</p>
<p class="kt"><b>Merke:</b> Verdacht auf frische Infektion: Kombinationstest <b>und</b> HIV-RNA-PCR, denn Antikörper fehlen anfangs.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Bild</th><th>Alternative</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td rowspan="3"><b>Akute HIV-Infektion</b></td><td>EBV-Mononukleose</td><td>Tonsillenbeläge, große Milz; Ausschlag meist nur nach Aminopenicillin</td></tr>
<tr><td>Syphilis, Stadium 2</td><td>Ausschlag auch an Handflächen und Fußsohlen; TPPA positiv</td></tr>
<tr><td>Streptokokken-Angina</td><td>eitrig, nur Halslymphknoten, kein Ausschlag am Stamm (außer Scharlach)</td></tr>
<tr><td rowspan="2"><b>PcP</b></td><td>Bakterielle Pneumonie</td><td>akut, eitriger Auswurf, Infiltrat in einem Lappen</td></tr>
<tr><td>Tuberkulose</td><td>Oberlappen, Nachtschweiß, evtl. Bluthusten → isolieren</td></tr>
<tr><td rowspan="3"><b>Zerebrale Toxoplasmose</b></td><td>ZNS-Lymphom</td><td>oft ein Herd; EBV-PCR im Liquor positiv; keine Besserung unter Toxoplasmose-Therapie</td></tr>
<tr><td>PML</td><td>kein Ringherd, keine Schwellung; schleichend</td></tr>
<tr><td>Kryptokokken-Meningitis</td><td>Kopfschmerz, Fieber; Antigen im Liquor, hoher Druck</td></tr></table>
<p class="kt"><b>Merke:</b> Mehrere Ringherde bei Immunschwäche: zuerst als Toxoplasmose behandeln. Keine Besserung nach zwei Wochen: Lymphom suchen.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Antiretrovirale Therapie (ART):</b> für jeden, unabhängig von der CD4-Zahl, lebenslang. Start möglichst innerhalb von Tagen bis Wochen.</p>
<table><tr><th>Erste Wahl</th><th>Dosis</th><th>Beachten</th></tr>
<tr><td><b>Bictegravir/TAF/Emtricitabin</b></td><td>50/25/200 mg, 1 Tablette täglich</td><td>wirkt auch gegen Hepatitis B; Start vor Resistenztest möglich</td></tr>
<tr><td><b>Dolutegravir + TDF/Emtricitabin</b></td><td>50 mg + 245/200 mg täglich</td><td>TDF belastet Niere und Knochen</td></tr>
<tr><td><b>Dolutegravir/Lamivudin</b></td><td>50/300 mg, 1 Tablette täglich</td><td>nur ohne Hepatitis B; Resistenztest soll vorliegen</td></tr>
<tr><td><b>Doravirin/TDF/Lamivudin</b></td><td>100/245/300 mg, 1 Tablette täglich</td><td>Resistenztest soll vorliegen; nicht mit Rifampicin</td></tr></table>
<ul><li><b>Nebenwirkungen INSTI:</b> Gewichtszunahme, Schlafstörung, Kopfschmerz.</li>
<li><b>Einnahme:</b> INSTI nicht zusammen mit Magnesium-, Calcium- oder Eisenpräparaten, sie binden den Wirkstoff im Darm.</li>
<li><b>Kontrolle:</b> nach 2–4 Wochen, dann alle 3–6 Monate Viruslast, CD4, Niere, Leber. Ziel: unter 50 Kopien/ml.</li>
<li><span class="tag new">NEU</span> <b>Abacavir</b> gehört nicht mehr zur empfohlenen Ersttherapie (erhöhtes Herzrisiko). Bei HLA-B*57:01 ist es verboten.</li></ul>
<p><b>B. Pneumocystis-Pneumonie</b></p>
<ul><li><b>Cotrimoxazol</b> 15–20 mg/kg Trimethoprim-Anteil pro Tag i. v., auf 3–4 Gaben verteilt, 21 Tage.</li>
<li><b>Prednisolon</b> bei pO₂ unter 70 mmHg: 2 × 40 mg für 5 Tage, 1 × 40 mg für 5 Tage, 1 × 20 mg für 11 Tage. Es bremst die Entzündung durch zerfallende Erreger.</li>
<li><b>Überwachen:</b> Kalium, Kreatinin, Blutbild, Ausschlag. Kontraindikation: Sulfonamidallergie.</li>
<li><b>Vorbeugen:</b> Cotrimoxazol 480 mg täglich bei CD4 unter 200/µl.</li></ul>
<p><b>C. Wann die ART bei schwerer Infektion?</b> Meist innerhalb von zwei Wochen. Bei Kryptokokken- oder Tuberkulose-Meningitis später, sonst droht ein IRIS mit steigendem Hirndruck.</p>
<p class="kt"><b>Merke:</b> Jede HIV-Infektion wird sofort und lebenslang behandelt: meist 2 NRTI plus Integrase-Inhibitor.</p>
<p class="kt"><b>Merke:</b> Vor Dolutegravir/Lamivudin immer Hepatitis B ausschließen, sonst wird HBV resistent.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Aufnahme:</b> Vitalwerte, SpO₂. Unklarer Husten mit Immunschwäche: Einzelzimmer, bis Tuberkulose ausgeschlossen ist. HIV allein braucht nur Basishygiene, keine Isolierung.</li>
<li><b>Oberarzt sofort anrufen:</b> SpO₂ unter 90 %, Verwirrtheit, Krampfanfall, Nackensteife, Sehverlust.</li>
<li><b>Konsil Infektiologie</b> und Kontakt zur HIV-Schwerpunktpraxis, die nach der Entlassung weiterbehandelt.</li>
<li><b>Dokumentieren:</b> Einwilligung, Testdatum, wer das Ergebnis wann mitgeteilt hat. Diagnose nie offen auf Tafel oder Zimmertür.</li>
<li><b>Meldung:</b> Labor ohne Namen direkt ans RKI. Sie ergänzen den Meldebogen.</li></ol>
<p><b>Ergebnis mitteilen</b> – persönlich, ungestört, nie am Telefon:</p>
<ul><li>„Der HIV-Test ist positiv und wurde bestätigt.“ Dann schweigen und die Reaktion abwarten.</li>
<li>„HIV ist heute gut behandelbar. Mit Tabletten können Sie fast normal alt werden.“</li>
<li>„Ist das Virus nicht mehr nachweisbar, stecken Sie beim Sex niemanden an. Bis dahin bitte Kondome.“</li></ul>
<p><b>Schweigepflicht</b> (§ 203 StGB): Auch Ehepartner erfahren nichts ohne Erlaubnis. Zuerst beharrlich zur Mitteilung motivieren. Nur bei konkreter Gefahr und Weigerung kommt § 34 StGB infrage – immer mit Oberarzt und Rechtsabteilung.</p>
<p><b>Nadelstich – jede Stunde zählt:</b></p>
<ol><li>Spontan bluten lassen, <b>nicht quetschen</b>. Mit Wasser und Seife oder Antiseptikum spülen.</li>
<li>Sofort D-Arzt oder Notaufnahme. HIV-, HBV-, HCV-Status der Indexperson klären, mit deren Einwilligung.</li>
<li>Blutende Stichverletzung und Viruslast über 50 oder unbekannt: PEP empfohlen. Unter 50: höchstens anbieten.</li>
<li>TDF/Emtricitabin plus Raltegravir 2 × 400 mg oder Dolutegravir 50 mg, 28–30 Tage. Nicht auf Laborwerte warten.</li>
<li>HIV-Test sofort und 6 Wochen nach Ende der PEP.</li></ol>
<p class="kt"><b>Merke:</b> PEP am besten binnen 2 Stunden, nach Stich bis 24, nach Schleimhautkontakt bis 72 Stunden.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Situation</th><th>Erste Schritte</th></tr>
<tr><td><b>Schwere PcP</b></td><td>Sauerstoff, Blutgase, Cotrimoxazol + Prednisolon sofort, Intensivstation; auf Pneumothorax achten</td></tr>
<tr><td><b>Krampf oder Lähmung</b></td><td>ABCDE, Blutzucker, Bildgebung vor Lumbalpunktion, bei Ringherden Toxoplasmose-Therapie</td></tr>
<tr><td><b>Sehstörung bei CD4 &lt; 50</b></td><td>Augenarzt am selben Tag: CMV-Retinitis kann blind machen</td></tr>
<tr><td><b>Verschlechterung nach ART-Start</b></td><td>IRIS erwägen, neue Infektion ausschließen, ART meist fortsetzen, evtl. Kortison</td></tr>
<tr><td><b>Fieber und Ausschlag unter Abacavir</b></td><td>absetzen, nie wieder geben: tödliche Reaktion möglich</td></tr></table>
<p class="kt"><b>Merke:</b> Wird ein Patient kurz nach ART-Beginn kränker, kann das die erwachende Abwehr sein: IRIS.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>So gliedern Sie „Erzählen Sie etwas über HIV“:</b></p>
<ol><li>Retrovirus, zerstört CD4-Zellen; Übertragung sexuell, Blut, Mutter-Kind.</li>
<li>Akute Infektion → Latenz → symptomatisch → AIDS.</li>
<li>Kombinationstest, Bestätigung, CD4 und Viruslast.</li>
<li>ART für alle, Prophylaxe unter 200 CD4-Zellen.</li>
<li>PEP, PrEP, Schweigepflicht, nichtnamentliche Meldung.</li></ol>
<p><b>Beliebte Fallen:</b></p>
<ul><li>„Test ohne Einwilligung?“ – Nein.</li>
<li>„Namentliche Meldung?“ – Nein, ohne Namen ans RKI.</li>
<li>„Erst ab CD4 unter 350 behandeln?“ – Veraltet, heute immer.</li>
<li>„Kaiserschnitt bei jeder HIV-positiven Schwangeren?“ – Nein, bei Viruslast unter 50 vaginale Geburt anstreben.</li></ul>
<p class="kt"><b>Merke:</b> Vier Zahlen genügen: CD4 200 (PcP), Viruslast 50 (Ziel), 6 Wochen (Test), 2 Stunden (PEP).</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AIDS</dt><dd>Acquired Immune Deficiency Syndrome (erworbenes Immunschwächesyndrom)</dd><dt>ART</dt><dd>antiretrovirale Therapie</dd><dt>BAL</dt><dd>bronchoalveoläre Lavage (Lungenspülung)</dd><dt>CDC</dt><dd>Centers for Disease Control (US-Gesundheitsbehörde)</dd><dt>CMV</dt><dd>Zytomegalievirus</dd><dt>EBV</dt><dd>Epstein-Barr-Virus</dd><dt>HBV/HCV</dt><dd>Hepatitis-B-/Hepatitis-C-Virus</dd><dt>HIV</dt><dd>humanes Immundefizienz-Virus</dd><dt>IGRA</dt><dd>Interferon-Gamma-Release-Assay</dd><dt>INSTI</dt><dd>Integrase-Inhibitor</dd><dt>IRIS</dt><dd>Immunrekonstitutions-inflammatorisches Syndrom</dd><dt>LDH</dt><dd>Laktatdehydrogenase</dd><dt>NRTI/NNRTI</dt><dd>nukleosidischer/nicht-nukleosidischer Reverse-Transkriptase-Inhibitor</dd><dt>PcP</dt><dd>Pneumocystis-jirovecii-Pneumonie</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>PEP/PrEP</dt><dd>Post-/Präexpositionsprophylaxe</dd><dt>PI</dt><dd>Protease-Inhibitor</dd><dt>PML</dt><dd>progressive multifokale Leukenzephalopathie</dd><dt>RKI</dt><dd>Robert Koch-Institut</dd><dt>TAF/TDF</dt><dd>Tenofovir-Alafenamid/Tenofovir-Disoproxil</dd><dt>TPPA</dt><dd>Treponema-pallidum-Partikelagglutination (Syphilis-Suchtest)</dd><dt>ZNS</dt><dd>zentrales Nervensystem</dd></dl>` }
  ],
  summary: [
    { h: 'Erreger & Übertragung', points: [
      'Humanes Immundefizienz-Virus (HIV-1, selten HIV-2): RNA-Retrovirus (Lentivirus) mit reverser Transkriptase; Zielzellen: CD4-positive T-Helferzellen, Makrophagen, Mikroglia (Korezeptoren CCR5/CXCR4).',
      'Übertragung: ungeschützter Sexualverkehr (häufigster Weg; in Deutschland v. a. Männer, die Sex mit Männern haben, zunehmend heterosexuell), gemeinsam benutzte Spritzen, Nadelstichverletzung (Risiko ca. 0,3 %), Mutter-Kind (Schwangerschaft, Geburt, Stillen); Bluttransfusion in Deutschland praktisch kein Risiko.',
      'Infektiosität korreliert mit der Viruslast – am höchsten in der akuten Infektion und bei AIDS. Unter wirksamer Therapie mit Viruslast dauerhaft < 200 Kopien/ml ist HIV sexuell nicht übertragbar (n = n).',
      'Deutschland: ca. 97.000 Menschen mit HIV, ca. 2.000–2.500 Neuinfektionen/Jahr (RKI-Schätzung).'
    ]},
    { h: 'Verlauf & Klinik', points: [
      'Akute HIV-Infektion (2–4 Wochen nach Exposition, bei ca. der Hälfte symptomatisch): mononukleoseähnlich – Fieber, Lymphadenopathie, Pharyngitis, makulopapulöses Exanthem, Schleimhautulzera, Myalgien; hohe Viruslast.',
      'Latenzphase (Jahre): oft beschwerdefrei, persistierende generalisierte Lymphadenopathie; langsamer CD4-Abfall.',
      'Symptomatisches Stadium (CDC B): Mundsoor (abstreifbar), orale Haarleukoplakie (nicht abstreifbar, EBV), Herpes zoster (mehrere Segmente), zervikale Dysplasie, B-Symptome, chronische Diarrhö, Thrombozytopenie (ITP), Polyneuropathie.',
      'AIDS (CDC C, AIDS-definierende Erkrankungen): Pneumocystis-jirovecii-Pneumonie (PcP, häufigste Erstmanifestation, CD4 < 200/µl), zerebrale Toxoplasmose (häufigste ZNS-OI, CD4 < 100), Candida-Ösophagitis, CMV-Retinitis (CD4 < 50), atypische Mykobakteriosen, Tuberkulose, Kryptokokkenmeningitis, PML (JC-Virus), HIV-Enzephalopathie, Wasting-Syndrom; Malignome: Kaposi-Sarkom (HHV-8), aggressive B-Zell-Lymphome (inkl. primäres ZNS-Lymphom), invasives Zervixkarzinom.',
      'CDC-Klassifikation: klinische Kategorie A/B/C kombiniert mit CD4-Zahl (1: ≥ 500, 2: 200–499, 3: < 200/µl); einmal erreichte Stadien werden nicht zurückgestuft.'
    ]},
    { h: 'Diagnostik', points: [
      'Test nur nach Aufklärung und Einverständnis (Ausnahmen nur im Rahmen gesetzlicher Regelungen); Indikatorerkrankungen (z. B. Zoster bei Jüngeren, Soor, STI, Hepatitis B/C, unklare Lymphadenopathie, Lymphom) sollten zum Testangebot führen.',
      'Suchtest: Antigen-Antikörper-Kombinationstest der 4. Generation (p24-Antigen + Antikörper) – sicher negativ etwa 6 Wochen nach Exposition; Selbsttests/Schnelltests (nur Antikörper) erst nach 12 Wochen aussagekräftig.',
      'Bestätigung jedes reaktiven Suchtests: Immunoblot und/oder HIV-RNA-PCR aus neuer Probe; bei Verdacht auf akute Infektion (Antikörper noch negativ) direkt HIV-RNA-PCR.',
      'Vor Therapiebeginn: CD4-Zellzahl und -Anteil, HIV-RNA (Viruslast), genotypischer Resistenztest, HLA-B*57:01 (vor Abacavir), Hepatitis-A/B/C-Serologie, Syphilis und andere STI, Toxoplasmose-IgG, CMV, Tuberkulose-Screening (IGRA), Blutbild, Nieren- und Leberwerte, Lipide, gynäkologische Vorsorge.',
      'Meldepflicht: nichtnamentlich durch das Labor direkt an das RKI (§ 7 Abs. 3 IfSG).'
    ]},
    { h: 'Antiretrovirale Therapie (ART)', points: [
      'Indikation: jede HIV-Infektion, unabhängig von CD4-Zahl, so früh wie möglich und lebenslang ohne Pause. Ziel: Viruslast < 50 Kopien/ml (nach ca. 3–6 Monaten), Immunrekonstitution, normale Lebenserwartung, keine Übertragung.',
      'Substanzklassen: nukleosidische/nukleotidische Reverse-Transkriptase-Inhibitoren (NRTI: Tenofovir-Alafenamid/-Disoproxil, Emtricitabin, Lamivudin, Abacavir), nicht-nukleosidische RTI (NNRTI: Rilpivirin, Doravirin, Efavirenz), Protease-Inhibitoren (PI: Darunavir mit Booster), Integrase-Inhibitoren (INSTI: Dolutegravir, Bictegravir, Raltegravir, Cabotegravir), Kapsid-Inhibitor (Lenacapavir), Entry-Inhibitoren (Maraviroc blockiert CCR5 – nur nach Tropismustest bei CCR5-tropem Virus; Enfuvirtid blockiert gp41; Ibalizumab als Antikörper gegen CD4) – Entry-Inhibitoren nur in Folgetherapien.',
      'Bevorzugte Erstlinie: 2 NRTI + 1 INSTI, z. B. Bictegravir/Tenofovir-Alafenamid/Emtricitabin oder Dolutegravir + Tenofovir/Emtricitabin; Zweifachtherapie Dolutegravir/Lamivudin (keine Hepatitis B, Resistenztest soll vorliegen); ohne INSTI Doravirin/Tenofovir-Disoproxil/Lamivudin. Abacavir wird für die Ersttherapie nicht mehr empfohlen (kardiovaskuläres Risiko; nie bei HLA-B*57:01).',
      'Bei stabiler Suppression: Umstellung auf langwirksames Cabotegravir + Rilpivirin i. m. alle 2 Monate möglich.',
      'Kontrollen: Viruslast und CD4 anfangs nach 2–4 Wochen, dann alle 3–6 Monate; auf Wechselwirkungen achten (Booster Ritonavir in niedriger Dosis bzw. Cobicistat hemmen CYP3A4 und heben so den Spiegel des PI – selbst antiretroviral kaum wirksam, aber viele Interaktionen; Rifampicin, Antazida mit INSTI, PPI mit Rilpivirin).',
      'Nebenwirkungen: Abacavir – Hypersensitivitätsreaktion (HLA-B*57:01); Tenofovir-Disoproxil – Niere und Knochen; Efavirenz – ZNS-Störungen; INSTI – Gewichtszunahme; Zidovudin (heute kaum verwendet) – Knochenmarktoxizität.',
      'Muss die ART pausiert werden, alle Substanzen gleichzeitig absetzen – Ausnahme NNRTI (lange Halbwertszeit, sonst Resistenz): NNRTI zuerst absetzen und die übrigen etwa 2 Wochen weitergeben oder vorher durch einen PI ersetzen.'
    ]},
    { h: 'Opportunistische Infektionen & Prophylaxe', points: [
      'PcP-Prophylaxe mit Cotrimoxazol bei CD4 < 200/µl (oder < 14 %), wirkt auch gegen Toxoplasmose (relevant bei CD4 < 100 und positivem Toxoplasma-IgG); absetzen, wenn CD4 > 200/µl über ≥ 3 Monate unter ART.',
      'PcP-Therapie: hochdosiert Cotrimoxazol über 21 Tage, bei pO₂ < 70 mmHg plus Prednisolon. Zerebrale Toxoplasmose: Pyrimethamin + Sulfadiazin + Folinsäure.',
      'ART-Beginn bei opportunistischer Infektion meist innerhalb von 2 Wochen; verzögert (bei Kryptokokken bis etwa 4 Wochen) bei Kryptokokken- und tuberkulöser Meningitis (Risiko eines Immunrekonstitutionssyndroms, IRIS).',
      'Impfungen: Totimpfstoffe nach STIKO (Pneumokokken, Influenza, Hepatitis A/B, HPV, Zoster-Totimpfstoff, COVID-19); Lebendimpfstoffe nur bei CD4 ≥ 200/µl.'
    ]},
    { h: 'Prävention (PEP, PrEP, Schwangerschaft)', points: [
      'Postexpositionsprophylaxe (PEP): möglichst innerhalb von 2 Stunden, nach Stichverletzung spätestens bis 24, nach Schleimhautkontakt bis 72 Stunden; 28–30 Tage, z. B. Tenofovir-DF/Emtricitabin + Raltegravir oder Dolutegravir (alternativ Bictegravir-Kombination, nicht in der Schwangerschaft). Nadelstich: spontan bluten lassen (nicht quetschen), spülen, desinfizieren, D-Arzt/Betriebsarzt, HIV-, HBV-, HCV-Status von Indexperson und Exponiertem.',
      'Präexpositionsprophylaxe (PrEP): Tenofovir-DF/Emtricitabin täglich oder (bei MSM) anlassbezogen; Kassenleistung für Menschen mit substanziellem Risiko; Kontrollen alle 3 Monate (HIV-Test, STI, Nierenfunktion).',
      'Schwangerschaft: HIV-Test allen Schwangeren anbieten; ART für alle Schwangeren, so früh wie möglich (bevorzugt mit Dolutegravir-Kombination; Übertragungsrisiko ohne Therapie bis ca. 40 %); bei Viruslast < 50 Kopien/ml um die 36. SSW vaginale Geburt anstreben, sonst geplante Sectio ab 37+0 und intrapartal Zidovudin; Neugeborenen-PEP je nach Viruslast (bei sicher dauerhaft < 50 verzichtbar); Stillen bei dauerhaft unterdrückter Viruslast nach Beratung möglich. Übertragungsrisiko so < 1 %.',
      'Safer Sex (Kondome), Spritzentausch, Testangebote (auch für Partner).'
    ]},
    { h: 'Prüfungsfalle', points: [
      'Negativer Antikörper-Schnelltest kurz nach Risikokontakt schließt eine akute HIV-Infektion nicht aus → HIV-RNA-PCR.',
      'Mononukleoseähnliches Bild mit Exanthem bei negativem EBV-Test → an akute HIV-Infektion denken.',
      'Abacavir nie ohne negativen HLA-B*57:01-Test.',
      'PcP-Verdacht: trockener Husten, Belastungsdyspnoe, Hypoxie, LDH ↑, interstitielle Zeichnung bzw. Milchglas im CT – Nachweis per Bronchoalveolärer Lavage (PCR/Immunfluoreszenz).'
    ]}
  ],
  updates: [
    { text: 'Lernkarte: Therapie nur bei Symptomen, CD4 < 350/µl oder Zusatzkriterien. Heute wird jede HIV-Infektion sofort nach Diagnose behandelt, unabhängig von der CD4-Zahl.', ref: 'DAIG-Leitlinie 055-001 (2025); EACS 2025' },
    { text: 'Lernkarte: Standardkombination 2 NRTI (z. B. Zidovudin) + Efavirenz oder Lopinavir. Heute sind 2 NRTI + Integrase-Inhibitor (Bictegravir, Dolutegravir) bevorzugt; Zidovudin, Efavirenz und Lopinavir gelten in der Erstlinie als überholt.', ref: 'DAIG-Leitlinie 055-001 (2025)' },
    { text: 'Last Minute Pharmakologie: ART-Beginn bei CD4 < 500/µl bzw. Symptomen, Erstlinie auch 2 NRTI + NNRTI oder geboosterter PI, in der Schwangerschaft ART spätestens ab dem 2. Trimenon mit „explizit zugelassenen“ Substanzen (Zidovudin, Atazanavir, Lopinavir, Darunavir). Heute: sofortige ART für alle, Erstlinie 2 NRTI + INSTI; Schwangere so früh wie möglich, Dolutegravir ist auch in der Schwangerschaft bevorzugt (kein relevant erhöhtes Neuralrohrrisiko).', ref: 'DAIG-Leitlinie 055-001 (2025); EACS 2025' },
    { text: 'Quellen: Bestätigungstest mit Western Blot. Heute wird mit Immunoblot und/oder HIV-RNA-Nachweis (NAT) bestätigt; Suchtest ist der Kombinationstest der 4. Generation.', ref: 'DVV/GfV-Empfehlungen HIV-Labordiagnostik; RKI' },
    { text: 'Frühere Leitlinien und Lehrbücher nennen Abacavir/Lamivudin + Dolutegravir als Erstlinie. Seit 2025 steht Abacavir nicht mehr in der Liste der empfohlenen Ersttherapien, unter anderem wegen eines erhöhten kardiovaskulären Risikos.', ref: 'DAIG-Leitlinie 055-001, Version 10 (2025)' },
    { text: 'Häufig gelehrt: PEP bis 72 Stunden bei jedem Kontakt. Die Leitlinie nennt nach Stichverletzung spätestens 24 Stunden, nach Schleimhautkontakt spätestens 72 Stunden; HIV-Kontrolltest 6 Wochen nach Ende der PEP.', ref: 'DAIG-Leitlinie PEP 055-004 (2022)' }
  ],
  notes: {
    'HIV-1, selten HIV-2': 'HIV = humanes Immundefizienz-Virus. HIV-1 ist weltweit und in Deutschland fast immer der Erreger; HIV-2 kommt vor allem in Westafrika vor, verläuft langsamer und spricht auf manche Medikamente (NNRTI) nicht an. Deshalb unterscheidet das Labor beide Typen.',
    'RNA-Retrovirus': 'RNA = Ribonukleinsäure. Ein Retrovirus trägt sein Erbgut als RNA und schreibt es in der Wirtszelle in DNA um, die dann fest in das menschliche Erbgut eingebaut wird. Darum kann man HIV heute unterdrücken, aber nicht heilen.',
    'reverser Transkriptase': 'Virus-Enzym, das RNA in DNA umschreibt (die „umgekehrte“ Richtung). Es arbeitet ungenau, dadurch entstehen schnell Mutationen und Resistenzen. Viele HIV-Medikamente (NRTI, NNRTI) blockieren genau dieses Enzym.',
    'CD4-positive T-Helferzellen': 'CD4 ist ein Oberflächenmerkmal der T-Helferzellen, die die Immunabwehr steuern. HIV dockt an CD4 an und zerstört diese Zellen. Die CD4-Zahl im Blut zeigt darum, wie stark das Immunsystem schon geschwächt ist.',
    'Korezeptoren CCR5/CXCR4': 'CCR5 und CXCR4 sind zweite Andockstellen auf der Zelle, die HIV zusätzlich zu CD4 zum Eindringen braucht. Je nachdem, welche das Virus nutzt, spricht man von CCR5- oder CXCR4-tropem Virus; das ist wichtig für das Medikament Maraviroc.',
    'Viruslast': 'Menge an HIV-RNA im Blut, angegeben in Kopien pro ml. Sie zeigt, wie aktiv sich das Virus vermehrt und wie ansteckend der Patient ist. Unter wirksamer Therapie soll sie unter die Nachweisgrenze fallen; ein Wiederanstieg spricht für Therapieversagen oder schlechte Einnahme.',
    'n = n': 'Englisch „undetectable = untransmittable“: Wer unter Therapie dauerhaft eine nicht nachweisbare Viruslast hat, überträgt HIV sexuell nicht. Wichtig für die Beratung, weil es Angst und Stigma nimmt und die Therapietreue fördert.',
    'mononukleoseähnlich': 'Die akute HIV-Infektion sieht aus wie Pfeiffersches Drüsenfieber: Fieber, Halsschmerzen, Lymphknoten. Deshalb wird sie oft übersehen. Bei solchen Beschwerden und Risikokontakt immer auch an HIV denken.',
    'Latenzphase': 'Jahrelange Phase ohne oder mit wenigen Beschwerden. Das Virus vermehrt sich aber weiter und baut die CD4-Zellen langsam ab. Gerade hier wird HIV oft nur durch einen Test entdeckt.',
    'persistierende generalisierte Lymphadenopathie': 'Lymphknoten an mehreren Körperregionen bleiben über Monate geschwollen, ohne andere Ursache. Ausdruck der dauernden Immunaktivierung durch das Virus.',
    'Symptomatisches Stadium (CDC B)': 'CDC = Centers for Disease Control, die US-Gesundheitsbehörde, deren Einteilung auch in Deutschland genutzt wird. Stadium B = Beschwerden durch die Immunschwäche, die aber noch nicht AIDS-definierend sind (z. B. Mundsoor, Zoster).',
    'orale Haarleukoplakie (nicht abstreifbar, EBV)': 'Weißliche, geriffelte Beläge am seitlichen Zungenrand, ausgelöst durch das Epstein-Barr-Virus (EBV). Anders als Soor lassen sie sich nicht abwischen. Sie zeigt eine fortgeschrittene Immunschwäche an.',
    'Thrombozytopenie (ITP)': 'ITP = Immunthrombozytopenie: Das Immunsystem baut Blutplättchen ab. Bei HIV häufig; eine unklare ITP sollte deshalb zu einem HIV-Test führen.',
    'AIDS (CDC C, AIDS-definierende Erkrankungen)': 'AIDS = Acquired Immune Deficiency Syndrome, das Endstadium der HIV-Infektion. Es liegt vor, wenn eine der festgelegten „AIDS-definierenden“ Erkrankungen auftritt, z. B. PcP oder Kaposi-Sarkom (Kategorie C).',
    'Pneumocystis-jirovecii-Pneumonie (PcP': 'PcP = Lungenentzündung durch den Pilz Pneumocystis jirovecii, typisch bei CD4 < 200/µl. Sie beginnt schleichend mit trockenem Husten und Luftnot bei Belastung, oft mit deutlichem Sauerstoffmangel. Häufigste Erkrankung, mit der AIDS erstmals auffällt.',
    'häufigste ZNS-OI': 'ZNS = zentrales Nervensystem (Gehirn, Rückenmark); OI = opportunistische Infektion, also eine Infektion durch Erreger, die nur bei geschwächter Abwehr krank machen. Die zerebrale Toxoplasmose ist die häufigste davon im Gehirn.',
    'CMV-Retinitis': 'CMV = Zytomegalievirus, ein Herpesvirus. Bei sehr wenigen CD4-Zellen (< 50/µl) befällt es die Netzhaut und kann zur Erblindung führen. Darum bei schwerer Immunschwäche augenärztliche Kontrolle.',
    'PML (JC-Virus)': 'PML = progressive multifokale Leukenzephalopathie: Das JC-Virus (benannt nach den Initialen des ersten Patienten) zerstört die weiße Hirnsubstanz. Es gibt keine spezifische Therapie; nur die Erholung des Immunsystems durch ART hilft.',
    'Wasting-Syndrom': 'Starker ungewollter Gewichtsverlust (> 10 %) mit Durchfall oder Fieber ohne andere Ursache. Zeichen einer weit fortgeschrittenen HIV-Erkrankung.',
    'Kaposi-Sarkom (HHV-8)': 'HHV-8 = humanes Herpesvirus 8. Es verursacht einen Gefäßtumor mit braun-violetten Flecken und Knoten an Haut und Schleimhäuten, auch in inneren Organen. Bildet sich unter ART oft zurück.',
    'Indikatorerkrankungen': 'Erkrankungen, hinter denen gehäuft eine unerkannte HIV-Infektion steckt (z. B. Zoster bei Jüngeren, Soor, Lymphom). Wer so etwas hat, soll aktiv einen HIV-Test angeboten bekommen, damit die Diagnose nicht erst bei AIDS gestellt wird.',
    'STI': 'STI = sexually transmitted infections, sexuell übertragbare Infektionen wie Syphilis, Gonorrhö, Chlamydien. Wer eine STI hat, hatte ungeschützten Kontakt und hat ein höheres HIV-Risiko; deshalb immer gegenseitig mittesten.',
    'p24-Antigen': 'Ein Eiweiß aus der Hülle des Viruskerns. Es ist im Blut schon nachweisbar, bevor der Körper Antikörper bildet. Deshalb erkennt der Kombinationstest eine frische Infektion früher als ein reiner Antikörpertest.',
    'Immunoblot': 'Bestätigungstest: Antikörper gegen einzelne Virusbestandteile werden getrennt nachgewiesen. Er ist spezifischer als der Suchtest und verhindert, dass ein falsch-positiver Suchtest als HIV-Diagnose mitgeteilt wird.',
    'HIV-RNA-PCR': 'PCR = Polymerase-Kettenreaktion: Sie vervielfältigt und misst das Virus-Erbgut (HIV-RNA) direkt. Sie wird früher positiv als Antikörper und dient außerdem zur Messung der Viruslast unter Therapie.',
    'genotypischer Resistenztest': 'Das Erbgut des Virus wird auf Mutationen untersucht, die bestimmte Medikamente unwirksam machen. Vor Therapiebeginn wichtig, weil man sich auch mit schon resistenten Viren anstecken kann.',
    'HLA-B*57:01 (vor Abacavir)': 'HLA = humanes Leukozyten-Antigen, ein erbliches Gewebemerkmal. Träger von HLA-B*57:01 bekommen unter Abacavir häufig eine gefährliche Überempfindlichkeitsreaktion. Darum Abacavir nur nach negativem Test.',
    'Tuberkulose-Screening (IGRA)': 'IGRA = Interferon-Gamma-Release-Assay, ein Bluttest auf eine (auch ruhende) Tuberkulose-Infektion. Bei HIV bricht eine latente Tuberkulose leicht aus, deshalb wird sie gesucht und ggf. vorbeugend behandelt.',
    'nichtnamentlich durch das Labor direkt an das RKI (§ 7 Abs. 3 IfSG)': 'IfSG = Infektionsschutzgesetz, RKI = Robert Koch-Institut (Bundesbehörde für Infektionskrankheiten). Bei HIV meldet nicht der Arzt ans Gesundheitsamt, sondern das Labor ohne Namen direkt ans RKI, zum Schutz der Betroffenen; es geht um Statistik, nicht um Kontaktverfolgung.',
    'ART': 'ART = antiretrovirale Therapie: Kombination mehrerer Medikamente gegen HIV, die lebenslang täglich eingenommen wird. Die Kombination ist nötig, weil das Virus gegen ein einzelnes Mittel schnell resistent wird.',
    'Immunrekonstitution': 'Erholung des Immunsystems unter Therapie: Die CD4-Zellen steigen wieder an. Dadurch verschwindet das Risiko für opportunistische Infektionen, und Prophylaxen können abgesetzt werden.',
    'nukleosidische/nukleotidische Reverse-Transkriptase-Inhibitoren (NRTI': 'NRTI sehen aus wie Bausteine der DNA. Die reverse Transkriptase baut sie ein, danach bricht die DNA-Kette ab. Sie bilden das „Rückgrat“ fast jeder HIV-Kombination (meist zwei NRTI).',
    'nicht-nukleosidische RTI (NNRTI': 'RTI = Reverse-Transkriptase-Inhibitor. NNRTI hemmen das Enzym nicht als falscher Baustein, sondern indem sie sich direkt daran binden. Sie haben eine lange Halbwertszeit und eine niedrige Resistenzschwelle.',
    'Protease-Inhibitoren (PI': 'PI hemmen die HIV-Protease, die neue Viruseiweiße zurechtschneidet. Ohne sie entstehen unreife, nicht ansteckende Viren. Sie werden mit einem Booster gegeben, was viele Wechselwirkungen verursacht.',
    'Integrase-Inhibitoren (INSTI': 'INSTI = Integrase-Strangtransfer-Inhibitoren. Sie verhindern, dass die Virus-DNA in das Erbgut der Zelle eingebaut wird. Sie wirken stark, werden gut vertragen und sind deshalb heute die bevorzugte dritte Substanz.',
    'Tropismustest': 'Test, ob das Virus des Patienten den Korezeptor CCR5 oder CXCR4 nutzt. Nur wenn es CCR5 nutzt, kann Maraviroc (blockiert CCR5) wirken.',
    'Darunavir mit Booster': 'Booster = Ritonavir oder Cobicistat in niedriger Dosis. Sie hemmen den Abbau in der Leber (CYP3A4), damit der Spiegel von Darunavir hoch genug bleibt. Folge: Viele andere Medikamente werden ebenfalls langsamer abgebaut, darum Wechselwirkungen immer prüfen.',
    'Bictegravir/TAF/FTC': 'TAF = Tenofovir-Alafenamid, FTC = Emtricitabin (beides NRTI), dazu der Integrase-Inhibitor Bictegravir. Alle drei stecken in einer Tablette einmal täglich; das erleichtert die Einnahme, und die ist für den Therapieerfolg entscheidend.',
    'Zweifachtherapie': 'Statt drei nur zwei Wirkstoffe (Dolutegravir + Lamivudin). Das ist nur möglich, wenn keine Resistenz und keine Hepatitis B vorliegen, weil Lamivudin allein Hepatitis B nicht sicher unterdrückt.',
    'stabiler Suppression': 'Suppression = Unterdrückung: Die Viruslast liegt seit Monaten unter der Nachweisgrenze. Erst dann darf man auf andere Therapieformen umstellen, ohne eine Resistenzbildung zu riskieren.',
    'langwirksames Cabotegravir + Rilpivirin i. m.': 'Depot-Spritzen in den Gesäßmuskel (i. m. = intramuskulär), die alle zwei Monate gegeben werden, statt täglich Tabletten. Voraussetzung ist zuverlässiges Erscheinen zu den Terminen, sonst sinken die Spiegel langsam ab und es drohen Resistenzen.',
    'hemmen CYP3A4': 'CYP3A4 = ein Enzym der Leber, das sehr viele Medikamente abbaut. Wird es gehemmt, steigen die Spiegel anderer Mittel (z. B. Statine, Kortison-Sprays, Antiarrhythmika) gefährlich an. Deshalb bei geboosterter Therapie jede neue Verordnung auf Wechselwirkungen prüfen.',
    'PPI mit Rilpivirin': 'PPI = Protonenpumpenhemmer (z. B. Pantoprazol) senken die Magensäure. Rilpivirin braucht saures Milieu zur Aufnahme; mit PPI wirkt es nicht ausreichend. Darum ist die Kombination kontraindiziert.',
    'Hypersensitivitätsreaktion': 'Überempfindlichkeitsreaktion mit Fieber, Ausschlag, Magen-Darm- und Atembeschwerden in den ersten Wochen. Bei erneuter Gabe kann sie tödlich sein, deshalb Abacavir dann nie wieder geben.',
    'lange Halbwertszeit, sonst Resistenz': 'Setzt man alles gleichzeitig ab, bleibt der NNRTI noch Tage bis Wochen im Blut, die anderen Mittel sind schon weg. Das Virus ist dann nur einem einzigen Wirkstoff ausgesetzt und wird leicht resistent.',
    'Immunrekonstitutionssyndroms, IRIS': 'IRIS = Immunrekonstitutions-inflammatorisches Syndrom. Erholt sich das Immunsystem unter ART, greift es eine vorhandene Infektion plötzlich heftig an; der Patient wird zunächst kränker. Bei Hirnhautentzündungen ist das besonders gefährlich, deshalb dort ART später beginnen.',
    'Folinsäure': 'Aktive Form der Folsäure. Pyrimethamin hemmt den Folsäurestoffwechsel auch beim Menschen und schädigt das Knochenmark; Folinsäure schützt davor, ohne die Wirkung gegen Toxoplasmen aufzuheben.',
    'Totimpfstoffe nach STIKO': 'STIKO = Ständige Impfkommission am RKI, sie gibt die Impfempfehlungen in Deutschland heraus. Totimpfstoffe enthalten keine vermehrungsfähigen Erreger und sind bei HIV immer sicher.',
    'Hepatitis A/B, HPV, Zoster-Totimpfstoff, COVID-19': 'HPV = humanes Papillomavirus (Ursache von Zervix- und Analkarzinom), COVID-19 = Erkrankung durch SARS-CoV-2. Menschen mit HIV haben für diese Infektionen ein höheres Risiko oder schwerere Verläufe, deshalb werden sie gezielt geimpft.',
    'Lebendimpfstoffe nur bei CD4 ≥ 200/µl': 'Lebendimpfstoffe enthalten abgeschwächte, aber vermehrungsfähige Erreger. Bei stark geschwächter Abwehr können diese selbst eine Erkrankung auslösen; deshalb erst ab ausreichender CD4-Zahl.',
    'Postexpositionsprophylaxe (PEP)': 'PEP = vorbeugende Einnahme einer ART nach einem Risikokontakt (z. B. Nadelstich), um die Ansteckung noch zu verhindern. Je früher, desto wirksamer, deshalb ist sie ein Notfall.',
    'HIV-, HBV-, HCV-Status von Indexperson und Exponiertem': 'HBV/HCV = Hepatitis-B-/C-Virus. Indexperson = der Patient, von dem das Blut stammt; Exponierter = die verletzte Person. Man testet beide sofort, um das Risiko einzuschätzen und den Ausgangsbefund zu dokumentieren (wichtig für die Anerkennung als Arbeitsunfall).',
    'D-Arzt/Betriebsarzt': 'D-Arzt = Durchgangsarzt, ein von der Berufsgenossenschaft zugelassener Arzt für Arbeitsunfälle. Eine Nadelstichverletzung ist ein Arbeitsunfall und muss dort bzw. beim Betriebsarzt gemeldet werden, damit spätere Folgen versichert sind.',
    'Präexpositionsprophylaxe (PrEP)': 'PrEP = HIV-Medikamente, die ein HIV-negativer Mensch mit hohem Risiko vorbeugend einnimmt. Regelmäßig genommen schützt sie sehr zuverlässig vor einer Ansteckung.',
    '(bei MSM) anlassbezogen': 'MSM = Männer, die Sex mit Männern haben. Anlassbezogen heißt: Tabletten nur rund um den Sexualkontakt nach festem Schema statt täglich. Dieses Schema ist nur für diese Gruppe ausreichend untersucht.',
    'substanziellem Risiko': 'Deutlich erhöhte Wahrscheinlichkeit, sich anzustecken, z. B. ungeschützter Sex mit wechselnden Partnern oder ein HIV-positiver Partner ohne wirksame Therapie. Dann übernimmt die Krankenkasse die PrEP.',
    '36. SSW': 'SSW = Schwangerschaftswoche. Ist die Viruslast der Mutter um diese Zeit nicht nachweisbar, ist das Übertragungsrisiko bei vaginaler Geburt so niedrig, dass kein Kaiserschnitt nötig ist.',
    'intrapartal Zidovudin': 'Intrapartal = während der Geburt. Zidovudin wird dann als Infusion gegeben, wenn die Viruslast nicht ausreichend unterdrückt ist, um das Kind während der Geburt zu schützen.',
    'Neugeborenen-PEP': 'Das Neugeborene erhält nach der Geburt für einige Wochen HIV-Medikamente, wenn die Viruslast der Mutter nicht sicher unterdrückt war. So wird eine Ansteckung während der Geburt möglichst noch verhindert.',
    'LDH ↑': 'LDH = Laktatdehydrogenase, ein Enzym, das bei Zellschaden freigesetzt wird. Bei PcP ist sie fast immer erhöht; ein normaler Wert macht eine PcP unwahrscheinlicher.',
    'Milchglas im CT': 'CT = Computertomographie. Milchglas = die Lunge sieht wie trübes Glas aus, die Gefäße sind aber noch erkennbar; Zeichen einer Entzündung im Lungengewebe. Bei PcP typisch beidseits, auch wenn das Röntgenbild noch fast normal ist.',
    'Bronchoalveolärer Lavage': 'Bei der Bronchoskopie wird Kochsalzlösung in einen Lungenabschnitt gespült und wieder abgesaugt. In dieser Flüssigkeit lässt sich Pneumocystis nachweisen, denn anzüchten kann man den Pilz nicht.',
    'HIV-PEP': 'PEP nach möglichem Kontakt mit HIV. Sie ist ein Notfall: Am besten innerhalb von zwei Stunden beginnen, weil das Virus sich in den ersten Stunden im Gewebe festsetzt.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Beatmung, Kreislauf (Circulation), Neurologie (Disability), Exposition (Patient ganz ansehen). Man behandelt zuerst, was am schnellsten tötet.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Clip am Finger. Normal sind etwa 95–100 %. Unter 90–92 % braucht der Patient Sauerstoff und eine rasche Suche nach der Ursache.',
    'BAL': 'Bronchoalveoläre Lavage: Bei der Bronchoskopie wird Kochsalzlösung in einen Lungenabschnitt gespült und wieder abgesaugt. Darin sucht das Labor Pneumocystis und Tuberkulose.',
    'DNA': 'Desoxyribonukleinsäure, der dauerhafte Bauplan im Zellkern. HIV schreibt seine RNA in DNA um, damit sie in unser Erbgut passt.',
    'Virus-DNA': 'Das in DNA umgeschriebene Erbgut des Virus. Eingebaut in den Zellkern bleibt es lebenslang erhalten und macht die Heilung bisher unmöglich.',
    'EBV-PCR': 'Nachweis von Epstein-Barr-Virus-Erbgut. Im Nervenwasser (Liquor) spricht er bei HIV und Hirnherd für ein Lymphom, denn fast alle ZNS-Lymphome bei AIDS sind EBV-bedingt.',
    'HBsAg': 'Hepatitis-B-Oberflächenantigen. Ist es positiv, besteht eine Hepatitis-B-Infektion. Dann muss die HIV-Therapie Tenofovir enthalten.',
    '§ 34 StGB': 'StGB = Strafgesetzbuch. § 34 ist der rechtfertigende Notstand: Eine Pflicht darf ausnahmsweise verletzt werden, um eine akute, anders nicht abwendbare Gefahr für einen Menschen zu verhindern.',
    '§ 203 StGB': 'StGB = Strafgesetzbuch. § 203 stellt den Bruch der ärztlichen Schweigepflicht unter Strafe, auch gegenüber Angehörigen.',
    'TDF belastet Niere und Knochen': 'TDF = Tenofovir-Disoproxil. Es kann die Nierenkanälchen schädigen und Phosphat verlieren lassen, wodurch Knochen schwächer werden. TAF (Tenofovir-Alafenamid) wirkt in kleinerer Dosis und schont beide.',
    'TPPA positiv': 'TPPA = Treponema-pallidum-Partikelagglutination, ein Suchtest auf Syphilis. Er weist Antikörper gegen den Erreger nach.',
    'gp120': 'Glykoprotein 120, ein Eiweiß auf der Virushülle. Es ist der „Schlüssel“, mit dem HIV an CD4 andockt.',
    'Schwerpunktpraxis': 'Praxis mit besonderer Erfahrung und Abrechnungsgenehmigung für HIV. Sie übernimmt nach dem Krankenhaus die lebenslange Betreuung.',
    'Indexperson': 'Der Mensch, von dem das möglicherweise infektiöse Blut stammt. Sein HIV-Status und seine Viruslast bestimmen, ob eine PEP nötig ist.',
    'pO₂ unter 70 mmHg': 'Sauerstoffdruck im arteriellen Blut, gemessen ohne Sauerstoffgabe. Normal sind je nach Alter etwa 75–100 mmHg. Unter 70 gilt die PcP als so schwer, dass Kortison das Sterberisiko senkt.',
    'Reservoir': 'Zellen, in denen HIV jahrelang schläft, z. B. Gedächtnis-T-Zellen. Medikamente treffen nur aktive Viren, darum kehrt HIV nach dem Absetzen zurück.'
  },
  flashcards: [
    { q: 'Welche Zellen befällt HIV vorwiegend?', a: 'CD4-positive T-Helferzellen (außerdem Makrophagen, Mikroglia).' },
    { q: 'Wann wird eine HIV-Infektion behandelt?', a: 'Immer, sofort nach Diagnose, unabhängig von der CD4-Zahl.' },
    { q: 'Bevorzugte Erstlinien-ART?', a: '2 NRTI + 1 Integrase-Inhibitor (z. B. Bictegravir/TAF/FTC).' },
    { q: 'Was muss vor Abacavir getestet werden?', a: 'HLA-B*57:01 (Hypersensitivitätsreaktion).' },
    { q: 'Ab welcher CD4-Zahl PcP-Prophylaxe?', a: '< 200/µl (bzw. < 14 %), mit Cotrimoxazol.' },
    { q: 'Häufigste AIDS-definierende Erstmanifestation?', a: 'Pneumocystis-jirovecii-Pneumonie.' },
    { q: 'Häufigste opportunistische ZNS-Infektion bei AIDS?', a: 'Zerebrale Toxoplasmose.' },
    { q: 'Welches Virus verursacht das Kaposi-Sarkom?', a: 'HHV-8.' },
    { q: 'Ab wann ist ein Kombinationstest der 4. Generation sicher aussagekräftig?', a: 'Ca. 6 Wochen nach Exposition.' },
    { q: 'Zeitfenster und Dauer der HIV-PEP?', a: 'Möglichst < 2 h; nach Stichverletzung bis 24 h, nach Schleimhautkontakt bis 72 h; 28–30 Tage.' },
    { q: 'Wie ist die HIV-Meldepflicht geregelt?', a: 'Nichtnamentlich, Labor direkt an das RKI (§ 7 Abs. 3 IfSG).' },
    { q: 'Warum wird ein NNRTI vor den übrigen ART-Substanzen abgesetzt?', a: 'Lange Halbwertszeit – sonst Monotherapie-Phase mit Resistenzgefahr.' },
    { q: 'Wann ist Maraviroc wirksam?', a: 'Nur bei CCR5-tropem Virus (vorher Tropismustest).' },
    { q: 'Was bedeutet n = n?', a: 'Nicht nachweisbar = nicht übertragbar (Viruslast dauerhaft < 200 Kopien/ml).' },
    { q: 'Welche zwei Laborwerte steuern die HIV-Betreuung?', a: 'CD4-Zahl (Zustand der Abwehr) und Viruslast (Therapieerfolg, Infektiosität).' },
    { q: 'Warum ist HIV mit ART nicht heilbar?', a: 'Virus-DNA bleibt in langlebigen Zellen eingebaut (Reservoir) und wird von der ART nicht erreicht.' },
    { q: 'Wie unterscheiden Sie Mundsoor und orale Haarleukoplakie?', a: 'Soor ist abstreifbar, Haarleukoplakie (seitlicher Zungenrand, EBV) nicht.' },
    { q: 'Therapie der schweren PcP?', a: 'Cotrimoxazol hoch dosiert für 21 Tage; bei pO₂ < 70 mmHg zusätzlich Prednisolon.' },
    { q: 'Was müssen Sie vor Dolutegravir/Lamivudin ausschließen – und warum?', a: 'Hepatitis B: Lamivudin allein reicht nicht, HBV wird resistent.' },
    { q: 'Wann ist bei HIV-positiven Schwangeren eine vaginale Geburt anzustreben?', a: 'Bei Viruslast < 50 Kopien/ml unter ART.' },
    { q: 'Patient wird zwei Wochen nach ART-Beginn kränker – woran denken Sie?', a: 'IRIS: Die erholte Abwehr reagiert auf eine vorhandene Infektion; neue Infektion ausschließen.' }
  ],
  pruefung: [
    { q: 'Ein 28-jähriger Mann hat seit einer Woche Fieber, Halsschmerzen, Lymphknotenschwellungen und ein Exanthem am Stamm; der EBV-Test ist negativ. Woran denken Sie und wie gehen Sie vor?', a: 'Ein mononukleoseähnliches Bild mit Exanthem bei negativem EBV-Test lässt an eine akute HIV-Infektion denken; differenzialdiagnostisch kommen CMV, Toxoplasmose, sekundäre Syphilis und Arzneimittelexantheme infrage. Ich erhebe eine Sexual- und Risikoanamnese und biete nach Aufklärung und Einwilligung einen HIV-Test an. Da Antikörper in dieser frühen Phase noch fehlen können, bestimme ich neben dem Kombinationstest der vierten Generation direkt die HIV-RNA mittels PCR. Bestätigt sich die Infektion, ergänze ich CD4-Zahl, Resistenztest, HLA-B*57:01 sowie Hepatitis- und STI-Diagnostik und beginne möglichst rasch eine antiretrovirale Therapie. Außerdem bespreche ich Partnerinformation und Safer Sex.' },
    { q: 'Eine Pflegekraft hat sich an einer Kanüle eines HIV-positiven Patienten gestochen. Was tun Sie?', a: 'Zuerst lasse ich die Wunde bluten, ohne sie zu quetschen, spüle und desinfiziere sie gründlich. Ich kläre sofort den Status der Indexperson: Ist die Viruslast unter Therapie dauerhaft nicht nachweisbar, ist das Risiko sehr gering, sonst wird eine Postexpositionsprophylaxe empfohlen. Die PEP sollte möglichst innerhalb von zwei Stunden beginnen, nach einer Stichverletzung spätestens nach 24 Stunden, zum Beispiel mit Tenofovir/Emtricitabin plus Raltegravir oder Dolutegravir für 28 bis 30 Tage. Ich nehme Ausgangsserologien für HIV, Hepatitis B und C ab, prüfe den Hepatitis-B-Impfschutz und dokumentiere den Vorfall als Arbeitsunfall beim Durchgangsarzt bzw. Betriebsarzt. Der HIV-Test wird sechs Wochen nach Ende der PEP wiederholt, die Hepatitis-Serologie je nach Status der Indexperson.' },
    { q: 'Ein HIV-Patient mit 60 CD4-Zellen/µl hat Kopfschmerzen, Fieber und eine Hemiparese. Welche Differenzialdiagnosen und welches Vorgehen?', a: 'An erster Stelle steht die zerebrale Toxoplasmose, differenzialdiagnostisch ein primäres ZNS-Lymphom, eine progressive multifokale Leukenzephalopathie, eine Kryptokokkenmeningitis, Tuberkulome oder ein Hirnabszess. Ich veranlasse ein MRT mit Kontrastmittel, in dem die Toxoplasmose typischerweise multiple ringförmig anreichernde Herde zeigt, und bestimme das Toxoplasma-IgG. Bei passendem Befund beginne ich empirisch mit Pyrimethamin, Sulfadiazin und Folinsäure und kontrolliere nach etwa zwei Wochen. Bessert sich der Befund nicht, ist eine Liquoruntersuchung mit EBV-PCR oder eine stereotaktische Biopsie nötig, um ein Lymphom auszuschließen. Innerhalb von etwa zwei Wochen beginne ich die antiretrovirale Therapie und achte auf ein Immunrekonstitutionssyndrom.' },
    { q: 'Wie teilen Sie einem Patienten die Diagnose HIV mit?', a: 'Ich führe das Gespräch persönlich, in einem ruhigen Raum, ohne Angehörige und mit genügend Zeit. Voraussetzung ist ein bestätigtes Ergebnis, nicht nur ein reaktiver Suchtest. Ich sage klar, dass der Test positiv ist, mache eine Pause und gehe auf Gefühle ein. Danach erkläre ich, dass HIV gut behandelbar ist, die Lebenserwartung fast normal sein kann und bei nicht nachweisbarer Viruslast keine sexuelle Übertragung stattfindet. Ich bespreche Schutz, Information der Partner, meine Schweigepflicht und die nichtnamentliche Meldung. Zum Schluss vereinbare ich einen zeitnahen Termin in einer HIV-Schwerpunktpraxis und nenne eine Beratungsstelle wie die Aidshilfe.' },
    { q: 'Wie beginnen und überwachen Sie eine antiretrovirale Therapie?', a: 'Ich behandle jeden Menschen mit HIV unabhängig von der CD4-Zahl, möglichst innerhalb von Tagen bis Wochen. Vorher bestimme ich CD4-Zahl, Viruslast, Resistenztest, Hepatitis-B- und -C-Status, Nieren- und Leberwerte und prüfe Wechselwirkungen. Bevorzugt sind zwei NRTI plus ein Integrase-Inhibitor, zum Beispiel Bictegravir, Tenofovir-Alafenamid und Emtricitabin als eine Tablette täglich. Nach zwei bis vier Wochen kontrolliere ich Verträglichkeit und Viruslast, später alle drei bis sechs Monate. Ziel ist eine Viruslast unter 50 Kopien pro Milliliter. Steigt sie wieder an, frage ich zuerst nach der Einnahme und veranlasse dann einen Resistenztest.' },
    { q: 'Eine Schwangere hat einen positiven, bestätigten HIV-Test. Wie gehen Sie vor?', a: 'Ich erkläre, dass mit Behandlung das Übertragungsrisiko auf unter ein Prozent sinkt, und beginne die ART so schnell wie möglich. Ich betreue sie gemeinsam mit einem HIV-erfahrenen Zentrum und der Geburtshilfe. Entscheidend ist die Viruslast um die 36. Schwangerschaftswoche: Unter 50 Kopien wird eine vaginale Geburt angestrebt. Darüber planen wir einen Kaiserschnitt ab 37+0 Wochen und geben während der Geburt Zidovudin. Ob das Neugeborene eine Prophylaxe erhält, richtet sich ebenfalls nach der mütterlichen Viruslast. Das Stillen bespreche ich individuell, bei Viruslast über 50 Kopien rate ich davon ab.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur HIV-Diagnostik ist richtig?', options: ['Ein positiver Suchtest beweist die Infektion', 'Der Kombinationstest der 4. Generation weist p24-Antigen und Antikörper nach', 'Ein negativer Antikörper-Schnelltest 2 Wochen nach Risikokontakt schließt HIV aus', 'Die Meldung erfolgt namentlich an das Gesundheitsamt'], answer: 1, explain: 'B richtig. A falsch: jeder reaktive Suchtest muss bestätigt werden (Immunoblot/PCR). C falsch: diagnostische Lücke – Schnelltest erst nach 12 Wochen verlässlich, bei Verdacht HIV-RNA. D falsch: nichtnamentlich an das RKI (§ 7 Abs. 3 IfSG).' },
    { q: 'Ein 41-Jähriger hat seit fünf Wochen trockenen Husten, SpO₂ 86 %, Mundsoor, LDH erhöht und Milchglas beidseits im CT. Was tun Sie zuerst?', options: ['Amoxicillin oral und Entlassung', 'Auf das Ergebnis der Lungenspülung warten, dann behandeln', 'Sauerstoff, sofort Cotrimoxazol hoch dosiert und Prednisolon, HIV-Test anbieten', 'Nur ART beginnen, die Pneumonie heilt dann von selbst'], answer: 2, explain: 'C richtig: Das Bild spricht für eine PcP mit schwerem Sauerstoffmangel. A falsch: Amoxicillin wirkt nicht gegen Pneumocystis. B falsch: Der Erreger bleibt nach Therapiebeginn noch Tage nachweisbar, Warten ist gefährlich. D falsch: Zuerst die akute Infektion behandeln, die ART folgt meist innerhalb von zwei Wochen. Merkhilfe: trocken, luftnötig, Soor – PcP.' },
    { q: 'Bei einer frisch diagnostizierten HIV-Patientin ist HBsAg positiv. Welche Therapie ist ungeeignet?', options: ['Bictegravir/TAF/Emtricitabin', 'Dolutegravir + TDF/Emtricitabin', 'Dolutegravir + TAF/Emtricitabin', 'Dolutegravir/Lamivudin'], answer: 3, explain: 'D ist ungeeignet und damit die gesuchte Antwort: Lamivudin wäre das einzige Mittel gegen Hepatitis B, HBV würde resistent. A, B und C enthalten Tenofovir plus Emtricitabin und behandeln beide Viren. Merkhilfe: Hepatitis B braucht Tenofovir.' },
    { q: 'Eine Pflegekraft sticht sich blutend mit einer Hohlnadel. Die Indexperson hat 40.000 HIV-Kopien/ml. Was ist richtig?', options: ['PEP sofort beginnen, Blut für den Ausgangstest abnehmen', 'Zuerst das Laborergebnis abwarten', 'Wunde kräftig ausquetschen, keine PEP', 'PEP erst bei positivem HIV-Test nach 6 Wochen'], answer: 0, explain: 'A richtig: hohes Risiko, Start am besten innerhalb von zwei Stunden. B falsch: Warten kostet Wirksamkeit. C falsch: Quetschen schädigt Gewebe, und eine PEP ist empfohlen. D falsch: Dann ist die Infektion schon eingetreten und braucht eine ART. Merkhilfe: PEP ist ein Notfall, kein Laborprojekt.' },
    { q: 'Ein Patient hatte vor 10 Tagen ungeschützten Sex und hat nun Fieber und Ausschlag. Der Selbsttest ist negativ. Was gilt?', options: ['HIV ist ausgeschlossen', 'Kombinationstest und HIV-RNA-PCR veranlassen', 'PEP für 28 Tage beginnen', 'Erst nach 12 Monaten erneut testen'], answer: 1, explain: 'B richtig: Antikörper fehlen in der Frühphase, die PCR weist das Virus direkt nach; bei negativem Ergebnis Kontrolle 6 Wochen nach Kontakt. A falsch: Ein Selbsttest ist erst nach 12 Wochen sicher. C falsch: Das PEP-Fenster von 72 Stunden ist vorbei. D falsch: viel zu spät. Merkhilfe: frisch heißt PCR.' },
    { q: 'Die Ehefrau eines HIV-Patienten fragt Sie auf dem Flur nach seiner Diagnose. Wie reagieren Sie?', options: ['Die Diagnose nennen, sie ist gefährdet', 'Sagen, das Gesundheitsamt werde sie anrufen', 'Auf die Schweigepflicht verweisen und den Patienten zur Mitteilung motivieren', 'Den Befund kopiert mitgeben'], answer: 2, explain: 'C richtig: Die Schweigepflicht gilt auch gegenüber Ehepartnern. A und D falsch: Verstoß gegen § 203 StGB; nur bei konkreter Gefahr und beharrlicher Weigerung kommt § 34 StGB nach Rücksprache infrage. B falsch: HIV wird ohne Namen ans RKI gemeldet, das Amt erfährt nichts. Merkhilfe: erst motivieren, dann Oberarzt und Rechtsabteilung.' }
  ],
  fall: {
    titel: 'Trockener Husten seit fünf Wochen – die übersehene Grundkrankheit',
    grund: 'Herr M., 41 Jahre, kommt wegen zunehmender Luftnot und trockenem Husten in die Notaufnahme; ein Antibiotikum vom Hausarzt half nicht.',
    anamnese: 'Triage: SpO₂ 86 %, die Pflege gibt sofort Sauerstoff und ruft Sie. „Seit wann husten Sie?“ – seit fünf Wochen, trocken. „Wann bekommen Sie Luftnot?“ – anfangs auf der Treppe, jetzt beim Anziehen. „Haben Sie Fieber oder abgenommen?“ – abends bis 38,5 °C, neun Kilo in vier Monaten. „Tut das Schlucken weh?“ – nein, aber alles schmecke pelzig. Unter vier Augen: „Ich frage das alle mit diesen Beschwerden: Haben Sie Sex mit Männern, Frauen oder beiden?“ – mit Männern, oft ohne Kondom. „Wurden Sie auf HIV getestet?“ – vor acht Jahren, negativ. Keine Allergien, keine Dauermedikamente.',
    befunde: 'Temperatur 38,3 °C, Puls 108/min, Blutdruck 118/72 mmHg, Atemfrequenz 28/min, SpO₂ 86 % ohne und 94 % mit 4 l Sauerstoff. Wach, orientiert, 70 kg. Weiße, abstreifbare Beläge an Gaumen und Wangen. Kleine Lymphknoten an Hals und Achseln. Lunge fast frei. Kein Meningismus, keine Ausfälle.',
    diagnostik: 'Arterielle Blutgase ohne Sauerstoff: pO₂ 54 mmHg, pCO₂ 31 mmHg. LDH 480 U/l, CRP 38 mg/l, Leukozyten 4,1/nl, Lymphozyten 0,5/nl, Kreatinin 0,9 mg/dl, Kalium 4,1 mmol/l. Röntgen: zarte Zeichnung beidseits. CT: Milchglas beidseits, kein Erguss, kein Pneumothorax. HIV-Kombinationstest nach Einwilligung reaktiv, HIV-RNA 320.000 Kopien/ml, CD4 48/µl. Hepatitis B negativ. Lungenspülung: Pneumocystis jirovecii positiv, Tuberkulose-PCR negativ.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 41 Jahre, vorstellen, der sich mit seit fünf Wochen zunehmender Belastungsdyspnoe und trockenem Husten vorgestellt hat. Zusätzlich bestehen Fieber und ein Gewichtsverlust von neun Kilogramm. In der Untersuchung fielen ein Mundsoor und eine Sättigung von 86 Prozent bei fast unauffälliger Auskultation auf. Laborchemisch sind die LDH erhöht und die Lymphozyten erniedrigt, das CT zeigt beidseits Milchglas. Meine Verdachtsdiagnose ist eine schwere Pneumocystis-Pneumonie bei neu entdeckter HIV-Infektion. Ich habe hoch dosiertes Cotrimoxazol und Prednisolon begonnen und schlage die Überwachung auf der Intensivstation vor.',
      diagnose: 'Schwere Pneumocystis-jirovecii-Pneumonie und Mundsoor bei Erstdiagnose HIV, CDC-Stadium C3 (AIDS).',
      ddx: 'Bakterielle Pneumonie (akuter, eitriger Auswurf, Lappeninfiltrat); Tuberkulose (Isolierung bis PCR negativ); Virus-Pneumonie wie COVID-19 oder Influenza (Abstrich); Lungenembolie (plötzlicher Beginn, CT mit Kontrastmittel bei Verdacht).',
      vorgehen: 'Befund → Interpretation: Subakute Luftnot, leere Auskultation und Soor passen nicht zu einer gewöhnlichen Pneumonie, sondern zu einer Abwehrschwäche. Deshalb bieten Sie sofort den HIV-Test an und dokumentieren das Einverständnis. Er liegt im Einzelzimmer, bis Tuberkulose ausgeschlossen ist. Sie rufen den Oberarzt sofort an: „Verdacht auf schwere PcP, pO₂ 54, ich beginne Cotrimoxazol und Prednisolon.“ Die Lungenspülung folgt am nächsten Tag; die Therapie wartet nicht, weil der Erreger noch tagelang nachweisbar bleibt. Die Pflege meldet Atemfrequenz über 30, steigenden Sauerstoffbedarf oder plötzlichen Brustschmerz (Pneumothorax). Die Diagnose teilen Sie nach Bestätigung allein mit ihm im ruhigen Raum mit.',
      therapie: 'Cotrimoxazol i. v. mit 15–20 mg/kg Trimethoprim pro Tag, bei 70 kg etwa 1.200 mg, verteilt auf drei Gaben, 21 Tage. Prednisolon 2 × 40 mg für fünf Tage, dann 1 × 40 mg für fünf Tage, dann 1 × 20 mg für elf Tage. Gegen den Soor Fluconazol 100 mg täglich für 7–14 Tage. Kalium, Kreatinin und Blutbild zunächst täglich. Verlauf: Ab Tag 5 braucht er weniger Sauerstoff. An Tag 10 Start mit Bictegravir/TAF/Emtricitabin, eine Tablette täglich. Danach Cotrimoxazol 480 mg täglich, bis CD4 über 200/µl für mindestens drei Monate. Arztbrief: Diagnose, CD4, Viruslast, Prophylaxe, Termin in der Schwerpunktpraxis in zwei Wochen, Augenarztkontrolle wegen CD4 unter 50.'
    }
  }
});
