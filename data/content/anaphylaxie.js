STUDY_CONTENT.add({
  units: ['anaphylaxie'],
  title: 'Allergie und Anaphylaxie',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'S2k-Leitlinie Akuttherapie und Management der Anaphylaxie (DGAKI u. a., AWMF 061-025, 2021)',
    'EAACI-Leitlinie Anaphylaxie (EAACI 2021)',
    'ERC-Leitlinien Reanimation – Kreislaufstillstand unter besonderen Umständen (ERC 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 320–323', 'Innere Medizin in Frage und Antwort S. 47', 'Lehrbuch KP Medizin S. 169', 'Last Minute Pharmakologie S. 188'],
  lecture: [
    { h: '1. Einführung', html: `<p>Station, 10 Uhr: Seit zwei Minuten läuft ein Antibiotikum. Der Patient kratzt sich die Handflächen und sagt: „Mir wird komisch, ich kriege schlecht Luft.“ Was machen Sie mit Ihrer ersten Handbewegung?</p>
<ul><li><b>Allergie:</b> Das Immunsystem bekämpft einen harmlosen Stoff (Allergen), z. B. Pollen oder Erdnuss.</li>
<li><b>Anaphylaxie:</b> die schwerste, plötzliche Form. Sie erfasst den ganzen Körper und kann in Minuten töten.</li>
<li><b>Warum wichtig?</b> Ein einziges Medikament rettet das Leben, wird aber oft zu spät gegeben: Adrenalin.</li></ul>
<p class="kt"><b>Merke:</b> Erste Handbewegung: Infusion stoppen. Zweite: Adrenalin i. m. in den äußeren Oberschenkel.</p>` },
    { h: '2. Grundlagen', html: `<p>Allergische Reaktionen teilt man nach Coombs und Gell in vier Typen ein. Entscheidend ist, <b>wer</b> angreift und <b>wie schnell</b>:</p>
<table><tr><th>Typ</th><th>Wer greift an?</th><th>Zeit</th><th>Beispiele</th></tr>
<tr><td><b>I</b> Soforttyp</td><td>IgE auf Mastzellen</td><td>Sekunden bis Minuten</td><td>Heuschnupfen, allergisches Asthma, Urtikaria, Anaphylaxie</td></tr>
<tr><td><b>II</b> zytotoxisch</td><td>IgG/IgM gegen Zellen</td><td>Stunden</td><td>Falsche Blutkonserve, Agranulozytose durch Metamizol</td></tr>
<tr><td><b>III</b> Immunkomplexe</td><td>Antigen-Antikörper-Klumpen in Gefäßen</td><td>Stunden bis Tage</td><td>Serumkrankheit, Vaskulitis, Farmerlunge</td></tr>
<tr><td><b>IV</b> Spättyp</td><td>T-Zellen, keine Antikörper</td><td>24–72 h</td><td>Nickelekzem, Tuberkulintest</td></tr></table>
<ul><li><b>Atopie:</b> angeborene Neigung, viel IgE zu bilden. Typisch sind Neurodermitis, Heuschnupfen und allergisches Asthma.</li>
<li><b>Sensibilisierung:</b> Beim ersten Kontakt bildet der Körper nur IgE, ohne Beschwerden. Erst der nächste Kontakt macht krank.</li></ul>
<p class="kt"><b>Merke:</b> I = IgE sofort, II = Zelle zerstört, III = Immunkomplexe, IV = T-Zellen nach Tagen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Kontakt:</b> Das Allergen verbindet zwei IgE-Antikörper auf einer Mastzelle.</li>
<li><b>Ausschüttung:</b> Mastzellen und Basophile entleeren sich schlagartig: Histamin, Tryptase, Leukotriene, PAF.</li>
<li><b>Gefäße werden weit:</b> Der Blutdruck fällt.</li>
<li><b>Gefäße werden undicht:</b> In Minuten verschwindet viel Flüssigkeit ins Gewebe. Haut und Kehlkopf (Larynx) schwellen an, im Gefäß fehlt Volumen.</li>
<li><b>Bronchien verengen sich:</b> Der Patient giemt und bekommt keine Luft.</li></ol>
<p><b>Ohne IgE geht es auch:</b> Kontrastmittel, NSAR und Opioide können Mastzellen direkt reizen. Klinik und Behandlung sind gleich, und es kann schon beim ersten Kontakt passieren.</p>
<table><tr><th></th><th>Häufige Auslöser</th></tr>
<tr><td><b>Kinder</b></td><td>Nahrungsmittel: Erdnuss, Baumnüsse, Milch, Ei</td></tr>
<tr><td><b>Erwachsene</b></td><td>Wespen- und Bienengift, Medikamente (Antibiotika, NSAR)</td></tr>
<tr><td><b>Krankenhaus</b></td><td>Antibiotika, Muskelrelaxanzien, Kontrastmittel, Blutprodukte</td></tr></table>
<p><b>Verstärker (Kofaktoren):</b> Anstrengung, Alkohol, Infekt, NSAR. Schwere Verläufe drohen bei schlecht eingestelltem Asthma, Mastozytose und Herzkrankheit. Unter Betablockern wirkt Adrenalin schwächer.</p>
<p class="kt"><b>Merke:</b> Weite Gefäße, undichte Gefäße, enge Bronchien. Adrenalin wirkt gegen alle drei, ein Antihistaminikum gegen keines davon schnell genug.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Organ</th><th>Was Sie sehen</th><th>Warum?</th></tr>
<tr><td><b>Haut</b></td><td>Juckreiz (oft zuerst Handflächen und Fußsohlen), Flush, Quaddeln, Angioödem</td><td>Histamin</td></tr>
<tr><td><b>Obere Atemwege</b></td><td>Kloßgefühl, Heiserkeit, inspiratorischer Stridor</td><td>Larynxödem</td></tr>
<tr><td><b>Untere Atemwege</b></td><td>Giemen, Husten, Atemnot</td><td>Bronchospasmus</td></tr>
<tr><td><b>Kreislauf</b></td><td>Schneller Puls, Blutdruckabfall, Schwindel, Kollaps</td><td>Weite, undichte Gefäße</td></tr>
<tr><td><b>Magen-Darm</b></td><td>Krämpfe, Erbrechen, Durchfall</td><td>Mediatoren reizen die glatte Muskulatur</td></tr>
<tr><td><b>Psyche</b></td><td>Unruhe, Todesangst</td><td>Frühes Warnzeichen</td></tr></table>
<p><b>Schweregrade nach Ring und Meßmer:</b> Das schwerste Zeichen zählt.</p>
<table><tr><th>Grad</th><th>Zeichen</th></tr>
<tr><td><b>I</b></td><td>Nur Haut und Allgemeinsymptome</td></tr>
<tr><td><b>II</b></td><td>Dazu Übelkeit, Heiserkeit, Atemnot, Puls &gt; 20/min schneller oder Blutdruck &gt; 20 mmHg tiefer</td></tr>
<tr><td><b>III</b></td><td>Schock, Larynxödem, Bronchospasmus oder Zyanose</td></tr>
<tr><td><b>IV</b></td><td>Atem- oder Kreislaufstillstand</td></tr></table>
<p class="kt"><b>Merke:</b> Bei bis zu 20 % fehlen Hautzeichen. Plötzlicher Schock oder Giemen nach einem Auslöser ist auch ohne Quaddeln eine Anaphylaxie.</p>` },
    { h: '5. Anamnese', html: `<p><b>Im Notfall nur drei Fragen</b>, während Ihre Hände schon arbeiten:</p>
<ul><li>„Bekommen Sie Luft?“ – Antwortet er nur in einzelnen Wörtern, ist es ernst.</li>
<li>„Was haben Sie gerade gegessen, bekommen oder sind Sie gestochen worden?“</li>
<li>„Haben Sie eine bekannte Allergie oder einen Notfallpen dabei?“</li></ul>
<p><b>Wenn er stabil ist:</b></p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Wie viele Minuten nach dem Kontakt ging es los?“</td><td>Minuten sprechen für Typ I, Tage dagegen</td></tr>
<tr><td>„Hatten Sie so etwas schon einmal?“</td><td>Wiederholung droht, Allergietest nötig</td></tr>
<tr><td>„Haben Sie Asthma? Eine Herzkrankheit?“</td><td>Risiko für schweren Verlauf</td></tr>
<tr><td>„Welche Medikamente nehmen Sie? Betablocker? ACE-Hemmer?“</td><td>Adrenalin wirkt schlechter; ACE-Hemmer machen selbst Schwellungen</td></tr>
<tr><td>„Haben Sie vorher Sport gemacht, Alkohol getrunken oder Ibuprofen genommen?“</td><td>Kofaktoren</td></tr>
<tr><td>„Schwillt in Ihrer Familie jemand ohne Ausschlag an?“</td><td>Hereditäres Angioödem</td></tr></table>
<p class="kt"><b>Merke:</b> Erst Adrenalin, dann ausführliche Anamnese. Die drei Notfallfragen dauern keine 20 Sekunden.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Sie gehen nach <b>ABCDE</b> vor und behandeln jedes Problem, bevor Sie weitergehen:</p>
<ol><li><b>A – Atemweg:</b> Zunge und Lippen ansehen, Stimme und Stridor hören. Kein Spatel tief in den Rachen: Das kann die Verlegung verschlimmern.</li>
<li><b>B – Belüftung:</b> Atemfrequenz, Sättigung, Lunge abhören. Giemen heißt enge Bronchien; „stille Lunge“ heißt fast keine Luftbewegung.</li>
<li><b>C – Kreislauf:</b> Puls, Blutdruck, Rekapillarisierungszeit. Anfangs ist die Haut oft warm und rot trotz Schock.</li>
<li><b>D – Bewusstsein:</b> ansprechbar? Blutzucker messen.</li>
<li><b>E – Entkleiden:</b> Quaddeln an Bauch, Rücken und Leisten suchen, Stachel und Einstichstelle finden. Danach warmhalten.</li></ol>
<p class="kt"><b>Merke:</b> Stridor beim Einatmen = Kehlkopf (Larynx). Giemen beim Ausatmen = Bronchien. Beides verlangt sofort Adrenalin.</p>` },
    { h: '7. Diagnostik', html: `<p>Die Anaphylaxie ist eine <b>klinische Diagnose</b>. Kein Test darf Adrenalin verzögern. Sie ist wahrscheinlich, wenn plötzlich eines davon auftritt:</p>
<ul><li>Zwei oder mehr Organsysteme sind nach möglichem Allergenkontakt betroffen.</li>
<li>Hautzeichen <b>plus</b> Atemnot oder Blutdruckabfall.</li>
<li>Allein ein Blutdruckabfall, Bronchospasmus oder Larynxödem nach Kontakt mit einem <b>bekannten</b> Allergen.</li></ul>
<table><tr><th>Untersuchung</th><th>Wann und wozu?</th></tr>
<tr><td><b>Monitor</b></td><td>Sofort: Blutdruck, EKG, Sättigung</td></tr>
<tr><td><b>EKG mit 12 Ableitungen</b></td><td>Nach Stabilisierung bei Brustschmerz: Allergie und Adrenalin können Koronarspasmen auslösen</td></tr>
<tr><td><b>Tryptase im Serum</b></td><td>1–2 h nach Beginn. Vergleich mit einem Wert ab 24 h nach Abklingen. Normal schließt eine Anaphylaxie nicht aus</td></tr>
<tr><td><b>Prick-Test</b></td><td>Nach etwa 4–6 Wochen in der Allergologie. Quaddel ≥ 3 mm nach 15 Minuten: Sensibilisierung</td></tr>
<tr><td><b>Spezifisches IgE</b></td><td>Blutprobe, auch unter Antihistaminika möglich</td></tr>
<tr><td><b>Provokation</b></td><td>Nur in der Klinik mit Notfallbereitschaft, wenn die anderen Tests unklar sind</td></tr></table>
<p><b>Warum erst nach Wochen?</b> Direkt nach der Reaktion sind die Mastzellen entleert. Der Hauttest kann dann falsch negativ sein.</p>
<p class="kt"><b>Merke:</b> Diagnose am Bett, Tryptase nach 1–2 Stunden, Allergietest nach Wochen. Ein positiver Test beweist nur Sensibilisierung, erst mit passender Geschichte eine Allergie.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Hilfreiche Fragen: Auslöser? Quaddeln? Blutdruck? Puls schnell oder langsam?</p>
<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th><th>Nächster Schritt</th></tr>
<tr><td><b>Anaphylaxie</b></td><td>Minuten nach Auslöser, meist Quaddeln, Puls schnell</td><td>Adrenalin i. m.</td></tr>
<tr><td><b>Vasovagale Synkope</b></td><td>Blass, <b>langsamer</b> Puls, keine Quaddeln, im Liegen rasch besser</td><td>Hinlegen, Beine hoch</td></tr>
<tr><td><b>Asthmaanfall</b></td><td>Giemen allein, Blutdruck normal, Asthma bekannt</td><td>Salbutamol, Kortison; im Zweifel Adrenalin</td></tr>
<tr><td><b>ACE-Hemmer-Angioödem</b></td><td>Schwellung von Lippe oder Zunge, kein Juckreiz, keine Quaddeln</td><td>Atemweg sichern, Icatibant erwägen (Off-Label)</td></tr>
<tr><td><b>Hereditäres Angioödem</b></td><td>Wiederkehrend, Familie, Bauchkoliken, C1-Inhibitor niedrig</td><td>C1-Inhibitor oder Icatibant</td></tr>
<tr><td><b>Panikattacke</b></td><td>Kribbeln, schnelle Atmung, Blutdruck und Sättigung normal</td><td>Beruhigen, beobachten</td></tr>
<tr><td><b>Fremdkörper</b></td><td>Plötzlich beim Essen, keine Quaddeln</td><td>Rückenschläge, Oberbauchkompression</td></tr>
<tr><td><b>Septischer Schock</b></td><td>Fieber, Infekt, Beginn über Stunden</td><td>Antibiotikum, Volumen</td></tr></table>
<p class="kt"><b>Merke:</b> Langsamer Puls und blass: eher vasovagal. Schwellung ohne Juckreiz und Quaddeln: an Bradykinin denken, dort wirkt Adrenalin kaum.</p>` },
    { h: '9. Therapie', html: `<p><b>Sofort, möglichst gleichzeitig:</b></p>
<ol><li><b>Auslöser stoppen:</b> Infusion abdrehen, Schlauch wechseln, Zugang behalten. Stachel rasch entfernen.</li>
<li><b>Hilfe rufen:</b> im Krankenhaus das Reanimationsteam, in der Praxis die 112.</li>
<li><b>Adrenalin i. m.</b> ab Atemnot, Kreislaufproblem oder Larynxödem.</li>
<li><b>Lagern:</b> flach, Beine hoch. Bei Atemnot sitzend. Bewusstlos mit Atmung: Seitenlage. <b>Nie aufstehen lassen</b>, der Kreislauf kann sofort versagen.</li>
<li><b>Sauerstoff</b> hoch dosiert über Maske mit Reservoir.</li>
<li><b>Volumen:</b> großlumiger Zugang, 500–1000 ml balancierte Vollelektrolytlösung in etwa 5 Minuten, Kinder 20 ml/kgKG. Im Schock sind 1–3 Liter nötig.</li></ol>
<p><b>Adrenalin i. m. – so geht es:</b></p>
<ul><li><b>Dosis:</b> Erwachsene 0,5 mg (S2k 2021: 0,3–0,6 mg), Kinder 0,01 mg/kgKG.</li>
<li><b>Aufziehen:</b> Ampulle mit 1 mg/ml, <b>unverdünnt</b>. 0,5 mg sind 0,5 ml.</li>
<li><b>Ort:</b> Mitte des äußeren Oberschenkels, senkrecht in den Muskel, notfalls durch die Kleidung.</li>
<li><b>Wiederholen</b> nach 5 Minuten, wenn es nicht besser wird.</li>
<li><b>Nebenwirkungen:</b> Herzklopfen, Zittern, Blässe, selten Angina pectoris. Im Notfall gibt es keine absolute Kontraindikation, auch nicht bei Herzkranken und Schwangeren.</li></ul>
<table><tr><th>Problem bleibt</th><th>Zusätzlich</th></tr>
<tr><td><b>Stridor</b></td><td>Adrenalin vernebeln (3–5 ml, 1 mg/ml), Anästhesie rufen, früh intubieren, notfalls Koniotomie</td></tr>
<tr><td><b>Giemen</b></td><td>Salbutamol 2–4 Hübe über Spacer oder vernebelt, wiederholen</td></tr>
<tr><td><b>Schock trotz zwei Dosen i. m. und Volumen</b></td><td>Adrenalin i. v. in kleinen Schritten oder über Perfusor, nur mit Monitor und Erfahrung</td></tr>
<tr><td><b>Betablocker, kein Ansprechen</b></td><td>Glukagon 1–5 mg langsam i. v.; Erbrechen möglich, Atemweg schützen</td></tr>
<tr><td><b>Kreislaufstillstand</b></td><td>Reanimation, Adrenalin 1 mg i. v. alle 3–5 Minuten, viel Volumen</td></tr></table>
<p><b>Erst danach die zweite Linie:</b></p>
<ul><li><b>Antihistaminikum:</b> Dimetinden 0,1 mg/kgKG langsam i. v. gegen Juckreiz und Quaddeln. Macht müde.</li>
<li><b>Prednisolon:</b> S2k 2021 nennt 500–1000 mg i. v. für Erwachsene über 60 kg, 250 mg bei 30–60 kg. Die Wirkung kommt spät.</li></ul>
<p><span class="tag new">NEU</span> ERC 2025 rät von Kortison als Routine ab, weil der Nutzen nicht belegt ist. Sagen Sie in der Prüfung beides.</p>
<p><b>Grad I (nur Haut):</b> Zugang, Antihistaminikum, eventuell Kortison, beobachten. Adrenalin liegt bereit, denn aus Grad I kann in Minuten Grad III werden.</p>
<p class="kt"><b>Merke:</b> 0,5 mg Adrenalin = 0,5 ml der unverdünnten 1-mg/ml-Ampulle, i. m., äußerer Oberschenkel, nach 5 Minuten wiederholen.</p>
<p class="kt"><b>Merke:</b> 1 mg Adrenalin i. v. als Bolus gibt es nur beim Kreislaufstillstand. Antihistaminikum und Kortison ersetzen Adrenalin nie.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Notruf:</b> Jede Klinik hat eine interne Reanimationsnummer. „Anaphylaxie, Station 3, Zimmer 12, Patient ansprechbar, Atemnot.“</li>
<li><b>Rollen verteilen:</b> Eine Person bleibt beim Patienten, eine holt Notfallwagen und Adrenalin, eine schreibt Uhrzeiten mit.</li>
<li><b>Klare Ansage:</b> „Adrenalin 0,5 Milligramm intramuskulär, das sind 0,5 Milliliter unverdünnt.“ Die Pflege wiederholt laut, so fallen Zehnerfehler auf.</li>
<li><b>Oberarzt sofort informieren</b>, bei Stridor oder Schock auch Anästhesie und Intensivstation.</li>
<li><b>Überwachen:</b> Nach schwerer Reaktion 24 Stunden stationär mit Monitor, weil eine biphasische Reaktion Stunden später folgen kann.</li>
<li><b>Dokumentieren:</b> Auslöser mit Menge und Uhrzeit, Symptome, Grad, Dosen, Ansprechen. Allergie in Kurve und Arztbrief rot markieren.</li></ol>
<p><b>Entlassung, das Notfallset:</b></p>
<ul><li><b>Adrenalin-Autoinjektor:</b> 0,15 mg für Kinder, 0,3 mg ab 25–30 kg je nach Präparat, über 50 kg auch 0,5 mg. Dazu Antihistaminikum, Kortison, bei Asthma Salbutamol.</li>
<li><b>Ein oder zwei Pens?</b> Die S2k-Leitlinie verlangt den zweiten bei erhöhtem Risiko, z. B. über 100 kg, schwere frühere Reaktion oder schlecht eingestelltes Asthma. Die Europäische Arzneimittel-Agentur rät allgemein zu zwei.</li>
<li><b>Üben</b> mit Trainingspen, Anaphylaxie-Pass, schriftlicher Plan.</li>
<li><b>Allergologie:</b> Termin nach 4–6 Wochen. Bei Insektengift schützt die spezifische Immuntherapie die meisten.</li>
<li><b>Medikament als Auslöser:</b> Allergiepass ausstellen, Wirkstoff und verwandte Mittel nennen.</li></ul>
<p><b>Patientengerecht:</b> „Bei Atemnot, Schwindel oder Ausschlag am ganzen Körper: Pen fest in den äußeren Oberschenkel drücken, 112 rufen, hinlegen. Lieber einmal zu viel als zu spät.“</p>
<p class="kt"><b>Merke:</b> Niemand geht nach einer Anaphylaxie ohne Notfallset, Schulung, Pass und Allergologie-Termin nach Hause.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Vier Stunden nach dem Wespenstich fühlt sich die Patientin gut und will heim. Lassen Sie sie gehen? Nein: Die zweite Welle ist noch möglich.</p>
<table><tr><th>Situation</th><th>Handeln und Warum</th></tr>
<tr><td><b>Biphasische Reaktion</b></td><td>Symptome kehren ohne neuen Kontakt zurück, meist nach 6–24 Stunden. Wieder Adrenalin i. m.</td></tr>
<tr><td><b>Verlegter Atemweg</b></td><td>Schwellung wächst schnell: erfahrenste Person intubiert früh. Gelingt keine Beatmung: Koniotomie</td></tr>
<tr><td><b>Refraktärer Schock</b></td><td>Adrenalin-Perfusor, weitere Liter Volumen, Intensivstation. Glukagon bei Betablockern</td></tr>
<tr><td><b>Kounis-Syndrom</b></td><td>Koronarspasmus oder Infarkt durch die Allergie: EKG, Troponin, Kardiologie</td></tr>
<tr><td><b>Adrenalin falsch dosiert</b></td><td>1 mg i. v. bei schlagendem Herzen: Kammerflimmern, Hirnblutung. Darum i. m.</td></tr></table>
<p class="kt"><b>Merke:</b> Symptomfrei heißt nicht sicher. Nach schwerer Reaktion 24 Stunden überwachen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Auslöser stoppen → Hilfe → ABCDE → Adrenalin 0,5 mg i. m. → Lagerung, Sauerstoff, Volumen → Wiederholung nach 5 Minuten → zweite Linie → 24 Stunden Überwachung → Notfallset und Allergologie.</p>
<ul><li>„Warum i. m. und nicht s. c.?“ – Der Muskel ist gut durchblutet, die Wirkung beginnt in Minuten. Unter der Haut verengt Adrenalin die Gefäße und bleibt liegen.</li>
<li>„Warum nicht gleich i. v.?“ – Gefahr von Rhythmusstörungen und Herzinfarkt. Nur titriert unter Monitor.</li>
<li>„Der Patient hat keine Quaddeln. Trotzdem?“ – Ja, Hautzeichen können fehlen oder später kommen.</li></ul>
<p><b>Häufige Fehler:</b> mit Kortison beginnen, 1 mg i. v. nennen, den Patienten aufsetzen oder laufen lassen, zu früh entlassen.</p>
<p class="kt"><b>Merke:</b> Stopp – Hilfe – Adrenalin – flach – Volumen. Diese fünf Wörter zuerst, dann alles andere.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden/Umgebung</dd><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>ERC</dt><dd>European Resuscitation Council</dd><dt>IgE, IgG, IgM</dt><dd>Immunglobulin E, G, M</dd><dt>i. m.</dt><dd>intramuskulär, in den Muskel</dd><dt>i. v.</dt><dd>intravenös, in die Vene</dd><dt>kgKG</dt><dd>Kilogramm Körpergewicht</dd><dt>NSAR</dt><dd>nichtsteroidale Antirheumatika</dd><dt>PAF</dt><dd>plättchenaktivierender Faktor</dd><dt>s. c.</dt><dd>subkutan, unter die Haut</dd></dl>` }
  ],
  summary: [
    { h: 'Allergietypen nach Coombs und Gell', points: [
      'Typ I (Soforttyp, IgE, Mastzellen/Basophile, Sekunden bis Minuten): Urtikaria, Rhinokonjunktivitis, allergisches Asthma, Anaphylaxie',
      'Typ II (zytotoxisch, IgG/IgM gegen zellgebundene Antigene, Komplement): hämolytische Transfusionsreaktion, medikamentös induzierte Zytopenien (z. B. Metamizol-Agranulozytose: dosisunabhängig, Granulozyten < 500/µl binnen Stunden, Fieber und nekrotisierende Angina; Auslöser absetzen, Schutzisolation, Breitspektrumantibiose bei Fieber)',
      'Typ III (Immunkomplexe, Stunden): Serumkrankheit, Vaskulitiden, exogen-allergische Alveolitis (Farmerlunge)',
      'Typ IV (Spättyp, T-Zell-vermittelt, 24–72 h): Kontaktekzem, Tuberkulintest, Transplantatabstoßung',
      'Atopie = genetische Bereitschaft zur IgE-Bildung (atopische Dermatitis, allergisches Asthma, Rhinokonjunktivitis); Diagnostik: Anamnese, Prick-Test (Allergenlösung auf die Haut, mit Lanzette anstechen, nach 15 min ablesen; Quaddel ≥ 3 mm = positiv; Antihistaminika vorher absetzen), spezifisches IgE, ggf. Provokation'
    ] },
    { h: 'Anaphylaxie – Definition & Auslöser', points: [
      'Akute systemische, potenziell lebensbedrohliche Überempfindlichkeitsreaktion, meist IgE-vermittelt; nicht IgE-vermittelt (früher „anaphylaktoid“, z. B. Röntgenkontrastmittel, NSAR, Opioide) klinisch gleich und gleich behandelt; davon abzugrenzen das Red-Man-Syndrom bei zu schneller Vancomycin-Infusion (Flush, Hypotonie; langsamer infundieren)',
      'Auslöser: Kinder v. a. Nahrungsmittel (Erdnuss, Baumnüsse, Milch, Ei); Erwachsene v. a. Insektengift (Wespe, Biene) und Medikamente (Antibiotika, NSAR, Muskelrelaxanzien, Kontrastmittel)',
      'Mediatoren aus Mastzellen und Basophilen: Histamin, Tryptase, Leukotriene, Prostaglandine, PAF → Vasodilatation, Kapillarleck, Bronchokonstriktion',
      'Kofaktoren: körperliche Anstrengung, Infekt, Alkohol, NSAR, Mastozytose; Betablocker und ACE-Hemmer verschlechtern Verlauf und Therapieansprechen'
    ] },
    { h: 'Klinik & Schweregrade', points: [
      'Haut/Schleimhaut: Flush, Juckreiz (oft zuerst palmar/plantar), Urtikaria, Angioödem; fehlt bei bis zu 10–20 % – keine Hautbeteiligung schließt Anaphylaxie nicht aus',
      'Atemwege: Heiserkeit, inspiratorischer Stridor (Larynxödem), Bronchospasmus, Zyanose; Kreislauf: Tachykardie, Hypotonie, Schock, Kreislaufstillstand; GI: Krämpfe, Erbrechen, Diarrhö',
      'Grad I: nur Haut/Allgemeinsymptome; Grad II: zusätzlich Organbeteiligung ohne vitale Bedrohung (Dyspnoe, Tachykardie, Blutdruckabfall, Übelkeit); Grad III: Schock, Bronchospasmus, Larynxödem; Grad IV: Atem- und/oder Kreislaufstillstand',
      'Diagnose klinisch: plötzlicher Beginn nach (wahrscheinlicher) Allergenexposition mit Beteiligung von ≥ 2 Organsystemen oder isolierter Hypotonie nach bekanntem Allergen'
    ] },
    { h: 'Akuttherapie', points: [
      'Allergenzufuhr stoppen (Infusion stoppen, Stachel entfernen), Hilfe rufen, ABCDE; Lagerung nach Symptomen: Schock → flach mit erhöhten Beinen, Atemnot → sitzend mit gestreckten Beinen, nicht aufstehen lassen, bewusstlos → stabile Seitenlage',
      'Adrenalin i. m. ist Mittel der Wahl ab Grad II mit Atemwegs- oder Kreislaufbeteiligung: 0,01 mg/kgKG in den lateralen Oberschenkel, Erwachsene 0,5 mg (ERC 2025; S2k 0,3–0,6 mg); Wiederholung nach 5 min bei unzureichender Wirkung (S2k: 5–10 min)',
      'Volumen: kristalloide Lösung zügig als Bolus (Erwachsene 500–1000 ml, Kinder 20 ml/kgKG), bei Bedarf wiederholen; O₂ hoch dosiert',
      'Bronchospasmus: inhalatives β₂-Mimetikum (Salbutamol); Stridor: zusätzlich Adrenalin inhalativ; frühe Atemwegssicherung bei progredientem Larynxödem',
      'Adrenalin i. v. nur titriert unter Monitoring durch Erfahrene (therapierefraktärer Schock); bei Kreislaufstillstand Reanimation nach ALS mit 1 mg Adrenalin i. v.',
      'Zweite Linie (keine Akutwirkung auf Schock/Atemweg): H1-Antihistaminikum i. v. (z. B. Dimetinden 0,1 mg/kgKG bzw. Clemastin 0,05 mg/kgKG), Glukokortikoid i. v. (Prednisolon 500–1000 mg bei Erwachsenen über 60 kg, 250 mg bei 30–60 kg) – laut deutscher S2k-Leitlinie gegen protrahierte Verläufe; ERC 2025 rät von der Routinegabe ab'
    ] },
    { h: 'Nach der Akutphase', points: [
      'Überwachung wegen biphasischer Reaktionen (Wiederauftreten nach Stunden): nach schwerer Reaktion 24 h stationär',
      'Tryptase im Serum ca. 1–2 h nach Beginn abnehmen und mit dem Basalwert (≥ 24 h später) vergleichen – bestätigt Mastzellaktivierung, Basalwert ↑ bei Mastozytose',
      'Bei Entlassung: Notfallset (1–2 Adrenalin-Autoinjektoren – 0,15 mg bei Kindern bis 25–30 kg, 0,3 mg darüber, ab 50 kg auch 0,5 mg; zweiter Pen laut S2k bei erhöhtem Risiko, Europäische Arzneimittel-Agentur rät immer zu zwei; H1-Antihistaminikum, Glukokortikoid, ggf. β₂-Mimetikum-Spray), Schulung, Anaphylaxie-Pass, schriftlicher Notfallplan',
      'Allergologische Abklärung nach ca. 4–6 Wochen; bei Insektengiftanaphylaxie spezifische Immuntherapie (Hyposensibilisierung) – sehr wirksam',
      'Patienten unter Betablocker mit therapierefraktärer Anaphylaxie: Glukagon erwägen'
    ] },
    { h: 'Prüfungsfallen', points: [
      'Häufigster Fehler: Adrenalin zu spät oder gar nicht – Antihistaminika und Kortison ersetzen Adrenalin nie',
      'Adrenalin i. m. (Oberschenkel), nicht s. c.; i. v.-Bolus von 1 mg nur bei Kreislaufstillstand',
      'Fehlende Hautsymptome schließen eine Anaphylaxie nicht aus',
      'Hereditäres Angioödem (C1-Esterase-Inhibitor-Mangel, bradykininvermittelt, ohne Urtikaria) und ACE-Hemmer-Angioödem sprechen kaum auf Adrenalin/Kortison an → C1-Inhibitor bzw. Icatibant'
    ] }
  ],
  updates: [
    { text: 'Kortison: ERC 2025 empfiehlt es nicht mehr routinemäßig, weil der Nutzen nicht belegt ist. Die deutsche S2k-Leitlinie (2021) nennt es noch als zweite Linie. Für beide gilt: nie statt Adrenalin und nie davor. Antihistaminika dürfen Adrenalin nicht verzögern.', ref: 'ERC 2025; S2k-Leitlinie Anaphylaxie (2021)' },
    { text: 'Prednisolon-Dosis: Die S2k-Leitlinie nennt 500–1000 mg i. v. für Erwachsene über 60 kg und 250 mg bei 30–60 kg. Die Wirkung setzt spät ein; Kortison kommt deshalb erst nach Adrenalin, Sauerstoff und Volumen.', ref: 'S2k-Leitlinie Anaphylaxie (AWMF 061-025, 2021)' },
    { text: 'Volumentherapie bevorzugt mit balancierter Vollelektrolytlösung statt NaCl 0,9 %; Dopamin wird nicht mehr als Eskalationsoption empfohlen.', ref: 'S2k-Leitlinie Anaphylaxie (AWMF 061-025, 2021); S3 Volumentherapie (AWMF 001-020, 2020)' }
  ],
  bilder: [
    {titel: "Warum erst der zweite Kontakt krank macht", abschnitt: "2. Grundlagen", text: "Links der erste Kontakt: Der Körper bildet IgE, das sich auf Mastzellen setzt. Der Patient merkt nichts. Rechts der nächste Kontakt: Das Allergen verbindet zwei IgE, die Mastzelle entleert sich schlagartig. Ohne IgE geht es auch, z. B. bei Kontrastmittel.", svg: "<svg viewBox=\"0 0 450 242\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"105\" y=\"18\" text-anchor=\"middle\" class=\"b\">1. Kontakt: stumm</text><text x=\"330\" y=\"18\" text-anchor=\"middle\" class=\"b\">Nächster Kontakt: Reaktion</text><circle class=\"fwarn\" cx=\"36\" cy=\"66\" r=\"9\"/><circle class=\"warn\" cx=\"36\" cy=\"66\" r=\"9\"/><text x=\"36\" y=\"92\" text-anchor=\"middle\" class=\"sm\">Allergen</text><path class=\"ln\" d=\"M52 66 L82 66 M75.2 61.8 L82 66 L75.2 70.2\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M104 78 V68 L98 60 M104 68 L110 60\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M126 78 V68 L120 60 M126 68 L132 60\" style=\"stroke-width:3\"/><text x=\"116\" y=\"96\" text-anchor=\"middle\" class=\"sm\">IgE entsteht</text><path class=\"ln\" d=\"M116 104 L116 122 M120.2 115.2 L116 122 L111.8 115.2\" style=\"stroke-width:3\"/><circle class=\"fp\" cx=\"116\" cy=\"168\" r=\"30\"/><circle class=\"ln\" cx=\"116\" cy=\"168\" r=\"30\"/><text x=\"116\" y=\"172\" text-anchor=\"middle\" class=\"sm\">Mastzelle</text><path class=\"ac\" d=\"M100 140 V130 L94 122 M100 130 L106 122\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M130 140 V130 L124 122 M130 130 L136 122\" style=\"stroke-width:3\"/><text x=\"116\" y=\"218\" text-anchor=\"middle\" class=\"sm tok\">keine Beschwerden</text><circle class=\"fbad\" cx=\"300\" cy=\"150\" r=\"38\"/><circle class=\"bad\" cx=\"300\" cy=\"150\" r=\"38\"/><path class=\"ac\" d=\"M286 112 V102 L280 94 M286 102 L292 94\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M312 112 V102 L306 94 M312 102 L318 94\" style=\"stroke-width:3\"/><circle class=\"fwarn\" cx=\"299\" cy=\"88\" r=\"10\"/><circle class=\"warn\" cx=\"299\" cy=\"88\" r=\"10\"/><text x=\"330\" y=\"84\" text-anchor=\"start\" class=\"sm\">Allergen verbindet</text><text x=\"330\" y=\"97\" text-anchor=\"start\" class=\"sm\">zwei IgE</text><text x=\"300\" y=\"154\" text-anchor=\"middle\" class=\"sm\">Mastzelle</text><path class=\"bad\" d=\"M341 143 L361 139 M353.5 136.2 L361 139 L355.1 144.4\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M336 171 L354 181 M350.1 174.0 L354 181 L346.0 181.3\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M314 189 L321 208 M322.6 200.2 L321 208 L314.7 203.0\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M286 189 L279 208 M285.3 203.0 L279 208 L277.4 200.2\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M264 171 L246 181 M254.0 181.3 L246 181 L249.9 174.0\" style=\"stroke-width:3\"/><path class=\"bad\" d=\"M259 143 L239 139 M244.9 144.4 L239 139 L246.5 136.2\" style=\"stroke-width:3\"/><text x=\"372\" y=\"142\" text-anchor=\"start\" class=\"sm tbad\">Histamin,</text><text x=\"372\" y=\"155\" text-anchor=\"start\" class=\"sm tbad\">Tryptase</text><text x=\"300\" y=\"234\" text-anchor=\"middle\" class=\"sm tbad\">in Minuten: Gefäße weit und undicht, Bronchien eng</text></svg>"},
    {titel: "Adrenalin: Dosis und Ort", abschnitt: "9. Therapie", text: "Drei Schritte für Erwachsene. 1 Ampulle mit 1 mg in 1 ml, nicht verdünnen. 2 Die halbe Ampulle aufziehen: 0,5 ml sind 0,5 mg. 3 Senkrecht in den Muskel an der Außenseite des Oberschenkels, notfalls durch die Kleidung. Üben Sie diesen Satz laut, er wird fast immer gefragt.", svg: "<svg viewBox=\"0 0 452 226\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"64\" y=\"18\" text-anchor=\"middle\" class=\"b\">1. Ampulle</text><rect class=\"fa\" x=\"44\" y=\"56\" width=\"40\" height=\"76\"/><path class=\"ac\" d=\"M44 56 h40 v76 h-40 Z\"/><path class=\"ac\" d=\"M52 56 L58 36 H70 L76 56\"/><text x=\"64\" y=\"90\" text-anchor=\"middle\" class=\"sm b\">1 mg</text><text x=\"64\" y=\"104\" text-anchor=\"middle\" class=\"sm\">in 1 ml</text><text x=\"64\" y=\"152\" text-anchor=\"middle\" class=\"sm tbad\">unverdünnt</text><path class=\"ln\" d=\"M98 96 L124 96 M117.2 91.8 L124 96 L117.2 100.2\" style=\"stroke-width:3\"/><text x=\"200\" y=\"18\" text-anchor=\"middle\" class=\"b\">2. Aufziehen</text><rect class=\"fp\" x=\"140\" y=\"82\" width=\"110\" height=\"28\"/><path class=\"ln\" d=\"M140 82 h110 v28 h-110 Z\"/><rect class=\"fa\" x=\"140\" y=\"82\" width=\"55\" height=\"28\"/><path class=\"ac\" d=\"M140 82 h55 v28 h-55 Z\"/><path class=\"ln\" d=\"M250 96 H276 M276 84 V108\" style=\"stroke-width:3\"/><path class=\"ln\" d=\"M140 96 H130\" style=\"stroke-width:2\"/><path class=\"ln\" d=\"M162 110 v7\"/><path class=\"ln\" d=\"M184 110 v7\"/><path class=\"ln\" d=\"M206 110 v7\"/><path class=\"ln\" d=\"M228 110 v7\"/><text x=\"168\" y=\"100\" text-anchor=\"middle\" class=\"sm b\">0,5 ml</text><text x=\"200\" y=\"152\" text-anchor=\"middle\" class=\"b tok\">0,5 ml = 0,5 mg</text><path class=\"ln\" d=\"M286 96 L308 96 M301.2 91.8 L308 96 L301.2 100.2\" style=\"stroke-width:3\"/><text x=\"368\" y=\"18\" text-anchor=\"middle\" class=\"b\">3. Spritzen</text><path class=\"fp\" d=\"M334 34 H404 C404 80 394 110 388 146 H350 C342 110 332 80 334 34 Z\"/><path class=\"ln\" d=\"M334 34 H404 C404 80 394 110 388 146 H350 C342 110 332 80 334 34 Z\"/><circle class=\"fp\" cx=\"369\" cy=\"152\" r=\"20\"/><circle class=\"ln\" cx=\"369\" cy=\"152\" r=\"20\"/><path class=\"ln\" d=\"M352 172 L356 200 M386 172 L382 200\"/><path class=\"bad\" d=\"M312 92 L342 92 M335.2 87.8 L342 92 L335.2 96.2\" style=\"stroke-width:4\"/><circle class=\"fbad\" cx=\"346\" cy=\"92\" r=\"6\"/><circle class=\"bad\" cx=\"346\" cy=\"92\" r=\"6\"/><text x=\"368\" y=\"218\" text-anchor=\"middle\" class=\"sm tbad\">Mitte des äußeren Oberschenkels</text><text x=\"120\" y=\"190\" text-anchor=\"middle\" class=\"sm\">Nach 5 Minuten wiederholen,</text><text x=\"120\" y=\"204\" text-anchor=\"middle\" class=\"sm\">wenn es nicht besser wird</text></svg>"}
  ],
  notes: {
    'Metamizol-Agranulozytose': 'Seltene, nicht vorhersehbare Immunreaktion auf Metamizol: Antikörper zerstören die Granulozyten. Warnzeichen sind Fieber, Halsschmerzen und Mundgeschwüre – dann sofort Blutbild.',
    'Schutzisolation': 'Abschirmung eines abwehrgeschwächten Patienten vor Keimen (Einzelzimmer, Händedesinfektion, keine Pflanzen); nicht zum Schutz der anderen.',
    'Red-Man-Syndrom': 'Nicht allergische Histaminfreisetzung bei zu schneller Vancomycin-Gabe mit Rötung von Gesicht und Oberkörper; bessert sich, wenn man langsamer infundiert.',
    'Mastzellen/Basophile': 'Immunzellen voller Histamin-Körnchen. Tragen IgE auf ihrer Oberfläche; bindet das Allergen daran, schütten sie ihren Inhalt schlagartig aus.',
    'Rhinokonjunktivitis': 'Entzündung von Nasen- und Augenbindehaut, z. B. Heuschnupfen.',
    'zytotoxisch': 'Zellzerstörend: Antikörper binden an Zellen und markieren sie zur Vernichtung durch Komplement oder Fresszellen.',
    'Komplement': 'Eiweißsystem im Blut, das nach Aktivierung durch Antikörper Zellen durchlöchert und Entzündung verstärkt.',
    'Agranulozytose': 'Fast vollständiges Fehlen der Granulozyten. Hohe Infektionsgefahr; kann z. B. durch Metamizol oder Thyreostatika ausgelöst werden.',
    'Immunkomplexe': 'Verbindungen aus Antikörper und Antigen, die sich in Gefäßwänden, Nieren oder Gelenken ablagern und dort Entzündungen auslösen.',
    'Serumkrankheit': 'Typ-III-Reaktion etwa 1–2 Wochen nach Gabe fremder Eiweiße (z. B. Antiseren) mit Fieber, Ausschlag, Gelenkschmerzen.',
    'exogen-allergische Alveolitis': 'Entzündung der Lungenbläschen durch eingeatmete organische Stäube (z. B. schimmeliges Heu, Vogelkot). Beschwerden Stunden nach Kontakt.',
    'Tuberkulintest': 'Test auf Tuberkulose-Kontakt: Tuberkulin wird in die Haut gespritzt, nach 48–72 h zeigt eine Verhärtung eine T-Zell-Reaktion an.',
    'Atopie': 'Angeborene Neigung, auf harmlose Umweltstoffe mit IgE-Bildung zu reagieren. Zeigt sich als Neurodermitis, Heuschnupfen oder allergisches Asthma.',
    'Prick-Test': 'Allergenlösung wird auf die Haut getropft und diese oberflächlich angestochen. Eine Quaddel nach 15–20 min zeigt eine Sensibilisierung.',
    'Provokation': 'Kontrollierte Gabe des verdächtigen Allergens unter ärztlicher Aufsicht, um eine Allergie sicher zu beweisen oder auszuschließen.',
    '„anaphylaktoid“': 'Alter Begriff für Reaktionen, die ohne IgE direkt Mastzellen aktivieren. Klinisch nicht unterscheidbar und genauso zu behandeln.',
    'Mediatoren': 'Botenstoffe, die Mastzellen freisetzen und die Symptome verursachen.',
    'Tryptase': 'Enzym, das fast nur in Mastzellen vorkommt. Steigt kurz nach einer Anaphylaxie an und beweist im Nachhinein die Mastzellaktivierung.',
    'Leukotriene': 'Entzündungsstoffe, die besonders stark die Bronchien verengen.',
    'Bronchokonstriktion': 'Verengung der Bronchien. Führt zu pfeifender Atmung und Atemnot.',
    'Kofaktoren': 'Umstände, die eine allergische Reaktion verstärken oder erst auslösen, ohne selbst Allergen zu sein.',
    'Mastozytose': 'Erkrankung mit zu vielen Mastzellen. Schon kleine Reize lösen schwere Anaphylaxien aus; die Basaltryptase ist erhöht.',
    'Betablocker': 'Blockieren die Rezeptoren, über die Adrenalin wirkt. Adrenalin hilft dann schlechter, der Schock ist schwerer behandelbar.',
    'Flush': 'Plötzliche flächige Rötung von Gesicht und Oberkörper durch Gefäßerweiterung.',
    'Urtikaria': 'Nesselsucht: juckende, flüchtige Quaddeln auf der Haut durch Histamin.',
    'Angioödem': 'Schwellung der tieferen Haut- und Schleimhautschichten (Lippen, Augenlider, Zunge, Kehlkopf). Am Kehlkopf lebensgefährlich.',
    'inspiratorischer Stridor': 'Pfeifendes Geräusch beim Einatmen durch Verengung im Kehlkopf oder der oberen Luftröhre. Alarmzeichen für drohende Atemwegsverlegung.',
    'Larynxödem': 'Schwellung des Kehlkopfs, die den Atemweg verschließen kann.',
    'Bronchospasmus': 'Krampfartige Verengung der Bronchien, wie beim Asthmaanfall.',
    'Allergenexposition': 'Kontakt mit dem Allergen, z. B. Stich, Essen oder Medikamentengabe.',
    'lateralen Oberschenkel': 'Außenseite des Oberschenkels. Der Muskel ist gut durchblutet, Adrenalin wird dort schneller aufgenommen als unter der Haut oder im Oberarm.',
    'titriert': 'In kleinen Schritten gegeben und nach Wirkung nachdosiert. Adrenalin i. v. in voller Dosis kann sonst Herzrhythmusstörungen und Ischämie auslösen.',
    'therapierefraktärer Schock': 'Schock, der trotz Adrenalin i. m. und Volumen nicht besser wird.',
    'protrahierte Verläufe': 'In die Länge gezogene Verläufe mit Beschwerden über viele Stunden. Antihistaminika und Kortison helfen hier, wirken aber erst verzögert.',
    'biphasischer Reaktionen': 'Nach scheinbarer Besserung kommen die Symptome Stunden später ohne neuen Allergenkontakt zurück. Grund für die Überwachung nach schwerer Reaktion.',
    'Basalwert': 'Tryptasewert im beschwerdefreien Zustand. Der Vergleich zeigt, ob der akute Wert wirklich erhöht war.',
    'Adrenalin-Autoinjektoren': 'Fertigspritzen (Pen), mit denen sich Patienten Adrenalin selbst in den Oberschenkel spritzen. Zwei Stück, falls eine Dosis nicht reicht oder einer versagt.',
    'Anaphylaxie-Pass': 'Ausweis mit den bekannten Auslösern und dem Notfallplan, damit Helfer richtig handeln können.',
    'spezifische Immuntherapie': 'Hyposensibilisierung: Das Allergen wird in steigender Dosis über Jahre gegeben, bis das Immunsystem es toleriert. Bei Insektengift schützt sie die meisten Patienten.',
    'Glukagon': 'Hormon, das die Herzkraft unabhängig von β-Rezeptoren steigert. Deshalb wirkt es auch, wenn Betablocker Adrenalin blockieren.',
    'Hereditäres Angioödem': 'Angeborener Mangel an funktionierendem C1-Esterase-Inhibitor. Bradykinin häuft sich an und verursacht Schwellungen – ohne Histamin, daher kein Juckreiz und keine Quaddeln.',
    'bradykininvermittelt': 'Ausgelöst durch Bradykinin, einen Stoff, der Gefäße durchlässig macht. Antihistaminika, Kortison und Adrenalin greifen hier kaum.',
    'ACE-Hemmer-Angioödem': 'ACE baut normalerweise Bradykinin ab. ACE-Hemmer lassen es ansteigen, was – auch nach Jahren Einnahme – Schwellungen auslösen kann.',
    'Icatibant': 'Blockiert den Bradykinin-Rezeptor. Wirkt bei bradykininvermittelten Angioödemen, wo Adrenalin und Kortison versagen.',
    'C1-Inhibitor': 'Konzentrat des fehlenden Hemmstoffs zur Behandlung des hereditären Angioödems.',
    'Dimetinden': 'H1-Antihistaminikum, das auch intravenös gegeben werden kann.',
    'ABCDE': 'Strukturierte Untersuchungsreihenfolge: Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden/Umgebung.',
    'ACE-Hemmer': 'Blutdrucksenker, die das Angiotensin-Converting-Enzym hemmen. Sie verschlechtern den Verlauf einer Anaphylaxie und können selbst Angioödeme auslösen.',
    'ALS': 'Advanced Life Support: erweiterte Reanimationsmaßnahmen durch Profis mit Medikamenten, Defibrillator und Atemwegssicherung.',
    'GI': 'Gastrointestinal: den Magen-Darm-Trakt betreffend.',
    'IgE': 'Immunglobulin E: Antikörper, der auf Mastzellen sitzt und bei Kontakt mit dem Allergen die Sofortreaktion auslöst.',
    'IgG': 'Immunglobulin G: häufigster Antikörper im Blut. Bei Typ-II- und Typ-III-Reaktionen beteiligt.',
    'IgM': 'Immunglobulin M: großer, früh gebildeter Antikörper, aktiviert Komplement besonders stark.',
    'NSAR': 'Nichtsteroidale Antirheumatika (z. B. Ibuprofen, Diclofenac). Können Anaphylaxien auslösen oder als Kofaktor verstärken.',
    'PAF': 'Plättchenaktivierender Faktor: Mastzellmediator, der Gefäße durchlässig macht und mit schweren Verläufen zusammenhängt.',
    'Typ-IV': 'Spättyp der Allergie: T-Zellen reagieren erst nach 1–3 Tagen, ohne Antikörper.',
    'kgKG': 'Kilogramm Körpergewicht.',
    'ERC': 'European Resuscitation Council: europäischer Rat für Wiederbelebung; seine Leitlinien (zuletzt 2025) gelten in Deutschland.',
    'Sensibilisierung': 'Das Immunsystem hat Antikörper oder T-Zellen gegen einen Stoff gebildet. Ohne Beschwerden bei Kontakt ist das noch keine Allergie.',
    'Koniotomie': 'Notfallschnitt durch das Band zwischen Schild- und Ringknorpel, um einen Beatmungsschlauch einzuführen. Letzter Weg, wenn Beatmung und Intubation nicht gelingen.',
    'Kounis-Syndrom': 'Akutes Koronarsyndrom, ausgelöst durch eine allergische Reaktion: Mediatoren verengen Herzkranzgefäße oder reißen eine Plaque auf.',
    'Vasovagale Synkope': 'Kurze Ohnmacht durch einen Reflex bei Schmerz, Angst oder langem Stehen: Puls und Blutdruck fallen, im Liegen erholt man sich rasch.',
    'Off-Label': 'Einsatz eines Medikaments außerhalb der offiziellen Zulassung. Erlaubt, wenn gut begründet; der Patient muss aufgeklärt werden.',
    'Spacer': 'Kammer zwischen Spray und Mund. Der Wirkstoff gelangt besser in die Lunge, man muss nicht gleichzeitig drücken und einatmen.',
    'Perfusor': 'Spritzenpumpe, die ein Medikament sehr genau und gleichmäßig pro Stunde abgibt.',
    'Notfallwagen': 'Fahrbarer Schrank auf Station mit Defibrillator, Beatmungsbeutel und Notfallmedikamenten.',
    'Allergiepass': 'Ausweis mit Wirkstoff, Art der Reaktion und Ausweichmitteln. Der Patient zeigt ihn vor jeder Behandlung.',
    'balancierte Vollelektrolytlösung': 'Infusion, deren Salzgehalt dem Blutplasma ähnelt.',
    'Bradykinin': 'Gewebshormon, das Gefäße weit und undicht macht. Es verursacht Schwellungen ohne Juckreiz.',
    'EKG': 'Elektrokardiogramm: Aufzeichnung der elektrischen Herzaktion.',
    'RR': 'Blutdruck (Riva-Rocci).',
    'ACE': 'Angiotensin-Converting-Enzym: bildet Angiotensin II und baut Bradykinin ab.',
    'Vaskulitis': 'Entzündung der Gefäßwand. Beim Typ III lagern sich Klumpen aus Antigen und Antikörper in den Gefäßen ab. Typisch sind tastbare rote Flecken an den Beinen, Fieber und Gelenkschmerzen.',
    'Farmerlunge': 'Allergische Entzündung der Lungenbläschen durch Schimmel in feuchtem Heu. Husten, Fieber und Atemnot beginnen erst Stunden nach dem Kontakt, nicht sofort wie bei Asthma.',
    'Oberbauchkompression': 'Auch Heimlich-Handgriff: von hinten umfassen und mit der Faust ruckartig nach innen und oben drücken. Der Druck soll einen Fremdkörper aus dem Atemweg stoßen. Nicht bei Säuglingen und Schwangeren; danach immer ärztlich untersuchen, denn Bauchorgane können verletzt sein.'
  },
  flashcards: [
    { q: 'Welches Medikament ist bei Anaphylaxie erste Wahl?', a: 'Adrenalin i. m. (in den Muskel, seitlicher Oberschenkel).' },
    { q: 'Welche Dosis Adrenalin geben Sie einem Erwachsenen mit Anaphylaxie i. m.?', a: '0,5 mg (0,01 mg/kgKG) in den lateralen Oberschenkel, ohne Besserung nach 5 min wiederholen.' },
    { q: 'Welche Dosis hat der Adrenalin-Autoinjektor für Kinder von 15–30 kg?', a: '0,15 mg. Je nach Präparat gilt das schon ab 7,5 kg, und ab 25 kg sind bereits 0,3 mg vorgesehen.' },
    { q: 'Welcher Laborwert bestätigt eine Anaphylaxie im Nachhinein?', a: 'Serumtryptase 1–2 h nach Beginn, Vergleich mit Basalwert.' },
    { q: 'Was ist eine biphasische Anaphylaxie?', a: 'Erneutes Auftreten der Symptome Stunden nach Abklingen der ersten Reaktion.' },
    { q: 'Welche Zeichen bedeuten bei Anaphylaxie Schweregrad III?', a: 'Schock, Bronchospasmus oder Larynxödem (vitale Bedrohung).' },
    { q: 'Welches Medikament hilft bei Anaphylaxie zusätzlich, wenn der Patient Betablocker nimmt?', a: 'Glukagon.' },
    { q: 'Nennen Sie ein Beispiel für eine allergische Typ-IV-Reaktion (Spättyp).', a: 'Kontaktekzem (z. B. Nickel), T-Zell-vermittelt, 24–72 h.' },
    { q: 'Was löst bei Erwachsenen am häufigsten eine Anaphylaxie aus?', a: 'Insektengift und Medikamente.' },
    { q: 'Wann ist ein Prick-Test positiv?', a: 'Quaddel ≥ 3 mm nach 15 min (Positiv- und Negativkontrolle mitführen).' },
    { q: 'Wie viel ml sind 0,5 mg Adrenalin aus der 1-mg/ml-Ampulle?', a: '0,5 ml, unverdünnt i. m.' },
    { q: 'Warum löst erst der zweite Kontakt mit einem Allergen eine IgE-Reaktion aus?', a: 'Beim ersten Kontakt bildet der Körper nur IgE (Sensibilisierung). Erst beim nächsten Kontakt aktiviert das Allergen die Mastzellen.' },
    { q: 'Warum gibt man Adrenalin bei Anaphylaxie nicht subkutan (s. c.)?', a: 'Es verengt die Hautgefäße und wird zu langsam aufgenommen.' },
    { q: 'Blass, schwitzig, Puls 45/min nach einer Injektion, keine Quaddeln – was ist es?', a: 'Eher eine vasovagale Synkope: hinlegen, Beine hoch. Bei Anaphylaxie ist der Puls meist schnell.' },
    { q: 'Warum dürfen Patienten mit Anaphylaxie nicht aufstehen?', a: 'Das Blut versackt in den weiten Beingefäßen. Das Herz bekommt kein Volumen mehr, der Kreislauf kann stillstehen.' },
    { q: 'Stridor oder Giemen bei Anaphylaxie: Wo ist jeweils die Enge?', a: 'Stridor beim Einatmen: Kehlkopf (Larynx). Giemen beim Ausatmen: Bronchien.' },
    { q: 'Wie viel Volumen bekommt ein Erwachsener im anaphylaktischen Schock als Bolus?', a: '500–1000 ml balancierte Vollelektrolytlösung in etwa 5 Minuten, insgesamt oft 1–3 Liter.' }
  ],
  pruefung: [
    { q: 'Ein Patient entwickelt während einer Antibiotikainfusion Urtikaria, Atemnot und einen Blutdruckabfall. Was tun Sie?', a: 'Ich stoppe sofort die Infusion, rufe Hilfe und gehe nach ABCDE vor. Da eine Anaphylaxie mit Atemwegs- und Kreislaufbeteiligung vorliegt, gebe ich ohne Verzögerung 0,5 mg Adrenalin intramuskulär in den lateralen Oberschenkel und wiederhole es bei unzureichender Wirkung nach 5 Minuten. Ich lagere den Patienten flach mit erhöhten Beinen, gebe hoch dosiert Sauerstoff und einen raschen Bolus kristalloider Lösung über einen neuen Zugang. Bei Bronchospasmus inhaliert er Salbutamol. Erst danach gebe ich Antihistaminikum und Kortison und überwache ihn wegen möglicher biphasischer Reaktion stationär.' },
    { q: 'Wie beraten Sie einen Patienten nach Wespenstich-Anaphylaxie bei der Entlassung?', a: 'Ich verordne ein Notfallset mit zwei Adrenalin-Autoinjektoren, einem Antihistaminikum und einem Kortisonpräparat und übe die Anwendung des Autoinjektors mit ihm. Er erhält einen Anaphylaxie-Pass und einen schriftlichen Notfallplan. Ich erkläre, dass er sich bei einem Stich sofort Adrenalin in den Oberschenkel geben und den Notruf wählen soll. Außerdem überweise ich ihn zur allergologischen Abklärung, weil eine spezifische Immuntherapie gegen Insektengift sehr wirksam ist.' },
    { q: 'Warum ist Adrenalin das wichtigste Medikament bei Anaphylaxie?', a: 'Adrenalin wirkt über α₁-Rezeptoren vasokonstriktorisch und reduziert Ödem und Kapillarleck, über β₁-Rezeptoren steigert es die Kontraktilität, und über β₂-Rezeptoren erweitert es die Bronchien und hemmt die weitere Mediatorfreisetzung aus Mastzellen. Damit greift es an allen lebensbedrohlichen Mechanismen gleichzeitig an. Antihistaminika und Kortison wirken zu langsam und nur auf einzelne Komponenten. Deshalb ist ein verzögerter Einsatz von Adrenalin der wichtigste Risikofaktor für tödliche Verläufe.' },
    { q: 'Welche Allergietypen kennen Sie? Nennen Sie je ein Beispiel.', a: 'Nach Coombs und Gell gibt es vier Typen. Typ I ist die IgE-vermittelte Sofortreaktion in Minuten, zum Beispiel Heuschnupfen oder Anaphylaxie. Beim Typ II zerstören IgG- oder IgM-Antikörper Zellen, etwa bei der hämolytischen Transfusionsreaktion. Beim Typ III lagern sich Immunkomplexe ab, zum Beispiel bei der Serumkrankheit. Der Typ IV ist die Spätreaktion durch T-Zellen nach ein bis drei Tagen, typisch ist das Kontaktekzem durch Nickel.' },
    { q: 'Ein Patient unter Ramipril hat seit zwei Stunden eine geschwollene Zunge, aber keine Quaddeln und keinen Juckreiz. Was denken und tun Sie?', a: 'Ich denke an ein bradykininvermitteltes Angioödem durch den ACE-Hemmer, weil Juckreiz und Quaddeln fehlen. Zuerst prüfe ich Stimme, Stridor, Schlucken und Sättigung und rufe früh Anästhesie und HNO, denn der Atemweg ist die Gefahr. Kann ich eine Anaphylaxie nicht sicher ausschließen, gebe ich Adrenalin i. m. Wirken Adrenalin, Antihistaminikum und Kortison nicht, erwäge ich Icatibant oder C1-Inhibitor, bei dieser Ursache als Off-Label-Einsatz. Ramipril setze ich dauerhaft ab, dokumentiere das im Arztbrief und überwache den Patienten stationär.' },
    { q: 'Wann entlassen Sie einen Patienten nach Anaphylaxie, und was bekommt er mit?', a: 'Nach einer schweren Reaktion überwache ich ihn 24 Stunden stationär, weil die Symptome ohne neuen Kontakt wiederkommen können. Vor der Entlassung muss er beschwerdefrei und kreislaufstabil sein. Er bekommt ein Notfallset mit Adrenalin-Autoinjektor, Antihistaminikum und Kortison, bei Asthma zusätzlich Salbutamol. Ich übe den Pen mit ihm und möglichst mit Angehörigen und gebe ihm Anaphylaxie-Pass und Notfallplan. Außerdem vereinbare ich eine allergologische Abklärung nach etwa vier bis sechs Wochen und schreibe den vermuteten Auslöser in den Arztbrief.' }
  ],
  mcqs: [
    { q: 'Welche Applikation von Adrenalin ist bei Anaphylaxie Grad III ohne Kreislaufstillstand Standard?', options: ['1 mg i. v. als Bolus', '0,5 mg i. m. in den Oberschenkel', '0,5 mg s. c.', '1 mg endotracheal'], answer: 1, explain: 'B richtig: i. m. in den lateralen Oberschenkel, schnelle Resorption und sicher. A falsch: 1-mg-Bolus nur bei Kreislaufstillstand (Arrhythmie-, Ischämiegefahr). C falsch: subkutan zu langsame Resorption. D falsch: endotracheal wird nicht mehr empfohlen.' },
    { q: 'Kurz nach Beginn einer Cefuroxim-Infusion: Giemen, RR 80/45 mmHg, Puls 128/min, keine Hautveränderung. Was tun Sie zuerst?', options: ['Prednisolon 250 mg i. v.', 'Infusion stoppen und Adrenalin 0,5 mg i. m.', 'Tryptase abnehmen und das Ergebnis abwarten', 'Dimetinden i. v. und beobachten', 'Adrenalin 1 mg i. v. als Bolus'], answer: 1, explain: 'B richtig: Zwei Organsysteme nach einem Auslöser bedeuten Anaphylaxie, auch ohne Hautzeichen. A falsch: Kortison wirkt erst nach Stunden. C falsch: Tryptase bestätigt nur im Nachhinein. D falsch: Antihistaminika helfen gegen Juckreiz, nicht gegen Schock. E falsch: 1 mg i. v. gehört zum Kreislaufstillstand und kann hier Kammerflimmern auslösen. Merkhilfe: Stopp, dann Oberschenkel.' },
    { q: 'Drei Tage nach dem Tragen einer neuen Gürtelschnalle juckt ein Ekzem am Bauch. Welcher Mechanismus?', options: ['IgE und Mastzellen', 'IgG gegen Zellen', 'Immunkomplexe', 'T-Zellen'], answer: 3, explain: 'D richtig: Kontaktekzem durch Nickel, Typ IV, 24–72 h nach Kontakt. A falsch: Typ I beginnt in Minuten und macht Quaddeln. B falsch: Typ II zerstört Zellen, z. B. bei Transfusion. C falsch: Typ III macht Fieber, Gelenkschmerzen und Vaskulitis. Merkhilfe: Typ IV = T-Zellen = Tage.' },
    { q: 'Eine Patientin mit Anaphylaxie unter Metoprolol bleibt nach zweimal Adrenalin i. m. und 2 Litern Volumen im Schock. Was hilft gezielt gegen die Wirkung des Betablockers?', options: ['Atropin', 'Glukagon', 'Icatibant', 'Salbutamol'], answer: 1, explain: 'B richtig: Glukagon stärkt das Herz ohne β-Rezeptoren. A falsch: Atropin hebt nur den Vagus auf. C falsch: Icatibant wirkt gegen Bradykinin, nicht gegen Histamin. D falsch: Salbutamol braucht selbst freie β-Rezeptoren und hilft nur den Bronchien. Merkhilfe: Betablocker blockiert die Tür, Glukagon nimmt den Nebeneingang.' },
    { q: 'Ein Patient ist drei Stunden nach einer Anaphylaxie Grad III beschwerdefrei und möchte nach Hause. Was ist richtig?', options: ['Entlassung, wenn der Blutdruck normal ist', 'Entlassung mit Antihistaminikum für drei Tage', 'Stationäre Überwachung für 24 Stunden', 'Sofortiger Prick-Test vor der Entlassung'], answer: 2, explain: 'C richtig: Eine biphasische Reaktion tritt meist nach 6 bis 24 Stunden auf. A falsch: Der normale Blutdruck schließt die zweite Welle nicht aus. B falsch: Antihistaminika verhindern sie nicht sicher, und das Notfallset fehlt. D falsch: Kurz nach der Reaktion ist der Test unzuverlässig, sinnvoll ist er nach Wochen. Merkhilfe: schwere Reaktion, eine Nacht im Haus.' },
    { q: 'Ein Mann ist seit fünf Minuten nach einem Wespenstich blass, kaltschweißig, Puls 44/min, RR 85/50 mmHg, keine Quaddeln, Lunge frei. Im Liegen geht es ihm nach einer Minute gut. Wahrscheinlichste Diagnose?', options: ['Anaphylaxie Grad III', 'Vasovagale Reaktion', 'Hereditäres Angioödem', 'Biphasische Reaktion'], answer: 1, explain: 'B richtig: Langsamer Puls und rasche Besserung im Liegen sprechen für eine vasovagale Reaktion auf Schmerz und Schreck. A falsch: Dabei ist der Puls meist schnell, und Liegen allein genügt nicht. Trotzdem beobachten und Adrenalin bereithalten. C falsch: Das macht Schwellungen. D falsch: Sie folgt Stunden nach einer ersten Reaktion. Merkhilfe: langsam und blass = Vagus.' }
  ],
  fall: {
    titel: 'Wespenstich im Garten – und der Betablocker auf dem Medikamentenplan',
    grund: 'Herr M., 58 Jahre, wird 20 Minuten nach einem Wespenstich mit Atemnot, Ausschlag und Schwindel vom Rettungsdienst in die Notaufnahme gebracht.',
    anamnese: 'Der Rettungsdienst hat vor 10 Minuten 0,5 mg Adrenalin i. m. gegeben und übergibt im Schockraum. Die Ärztin fragt nur kurz: „Bekommen Sie Luft?“ – „Nur … schwer.“ „Was ist passiert?“ Die Ehefrau antwortet: „Er hat Pflaumen gepflückt, eine Wespe hat ihn in den Arm gestochen. Nach fünf Minuten war er am ganzen Körper rot und ist fast umgefallen.“ „Hatte er das schon einmal?“ – „Letztes Jahr war nach einem Stich der ganze Arm dick.“ „Welche Medikamente nimmt er?“ – „Bisoprolol und Ramipril gegen den Blutdruck.“ Kein Asthma, keine bekannte Herzkrankheit.',
    befunde: 'A: Stimme klar, Zunge nicht geschwollen, kein Stridor. B: Atemfrequenz 28/min, SpO₂ 90 % unter Raumluft, Giemen über beiden Lungen. C: Blutdruck 78/40 mmHg, Puls 96/min (durch den Betablocker gebremst), Rekapillarisierungszeit 4 Sekunden. D: wach, ängstlich, Blutzucker 128 mg/dl. E: Quaddeln an Rumpf und Armen, Einstichstelle am rechten Unterarm ohne Stachel, Temperatur 36,6 °C. Körpergewicht etwa 85 kg.',
    diagnostik: 'EKG nach Stabilisierung: Sinusrhythmus, keine Hebungen. Laktat 3,4 mmol/l, nach zwei Stunden 1,3 mmol/l. Troponin zweimal normal. Tryptase 90 Minuten nach dem Stich 28 µg/l, am nächsten Tag 5 µg/l. Damit ist die Aktivierung der Mastzellen belegt.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 58 Jahre, vorstellen, der sich nach einem Wespenstich mit generalisierter Urtikaria, Atemnot und Schwindel vorgestellt hat. Die Symptome begannen fünf Minuten nach dem Stich. Vorbekannt ist ein Bluthochdruck, behandelt mit Bisoprolol und Ramipril. In der Untersuchung fanden sich Giemen, eine Sättigung von 90 % und ein Blutdruck von 78/40 mmHg. Ich gehe von einer Anaphylaxie Grad III durch Wespengift aus. Nach wiederholtem Adrenalin, Volumen und Glukagon ist der Patient stabil. Er wird 24 Stunden überwacht, danach folgen Notfallset, Schulung und allergologische Abklärung.',
      diagnose: 'Anaphylaxie Grad III nach Ring und Meßmer auf Wespengift, mit Schock und Bronchospasmus unter Betablocker.',
      ddx: 'Vasovagale Synkope nach dem Stich: Puls langsam, keine Quaddeln, kein Giemen. Asthmaanfall: erklärt Schock und Urtikaria nicht. ACE-Hemmer-Angioödem: Schwellung ohne Quaddeln, hier nicht vorhanden. Akutes Koronarsyndrom oder Kounis-Syndrom: EKG und Troponin unauffällig. Septischer Schock: kein Fieber, Beginn in Minuten.',
      vorgehen: 'Die Ärztin arbeitet nach ABCDE, während die Pflege den Monitor anschließt. Weil nach 10 Minuten Schock und Giemen bestehen, gibt sie sofort die zweite Dosis Adrenalin i. m., noch vor weiteren Fragen. Oberarzt und Anästhesie werden gerufen. Der Blick auf den Medikamentenplan erklärt das schlechte Ansprechen: Bisoprolol blockiert die β-Rezeptoren. Tryptase wird nach 90 Minuten abgenommen, weil sie dann hoch ist. Dokumentiert werden Auslöser, Uhrzeiten, Grad, Dosen und Verlauf.',
      therapie: 'Flachlagerung mit erhöhten Beinen und leicht erhöhtem Oberkörper wegen der Atemnot, Sauerstoff über Reservoirmaske, zwei große Zugänge, 2 Liter balancierte Vollelektrolytlösung. Adrenalin 0,5 mg i. m. wiederholt, Salbutamol vernebelt. Der Blutdruck bleibt bei 84/45 mmHg, deshalb Glukagon 2 mg langsam i. v. und durch die Anästhesie titriertes Adrenalin i. v. unter Monitor. Nach 15 Minuten 112/68 mmHg, Sättigung 97 %. Erst jetzt Dimetinden 8 mg i. v. und nach Hausstandard Prednisolon. Überwachung 24 Stunden auf der Intermediate-Care-Station. Entlassung mit zwei Autoinjektoren, Schulung mit der Ehefrau, Anaphylaxie-Pass und Termin in der Allergologie für Tests und spezifische Immuntherapie. Ob der Betablocker ersetzt werden kann, klärt der Hausarzt mit der Kardiologie.'
    }
  }
});
