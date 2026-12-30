STUDY_CONTENT.add({
  units: ['malaria'],
  title: 'Malaria',
  verified: '2026-12-23',
  tiefe: 'voll',
  guidelines: [
    'S1-Leitlinie Diagnostik und Therapie der Malaria (DTG, AWMF 042-001, 2025)',
    'Empfehlungen zur Malariaprävention (DTG 2026)',
    'Infektionsschutzgesetz § 7 Abs. 1 Nr. 36b – namentliche Meldepflicht für Plasmodium spp. (IfSG, Stand 2026)'
  ],
  sources: ['Amboss-Zusammenfassung S. 212–213', 'Last Minute Pharmakologie S. 196–197'],
  lecture: [
    { h: '1. Einführung', html: `<p>Freitagabend, volle Notaufnahme. Eine Frau hat Fieber und Durchfall. „Bestimmt Magen-Darm“, sagt jemand. Sie fragen nur einen Satz: „Waren Sie in letzter Zeit im Ausland?“ – „Ja, in Ghana.“ Dieser Satz kann ihr Leben retten.</p>
<ul><li><b>Malaria</b> ist eine Infektion der roten Blutkörperchen durch Plasmodien (einzellige Parasiten), übertragen durch Mücken.</li>
<li><b>Deutschland:</b> rund 1.000 eingeschleppte Fälle pro Jahr, meist aus Afrika.</li>
<li><b>Gefahr:</b> Malaria tropica kann einen gesunden Menschen in wenigen Tagen töten, ist aber früh erkannt heilbar.</li></ul>
<p class="kt"><b>Merke:</b> Fieber nach Aufenthalt im Malariagebiet ist Malaria, bis das Gegenteil bewiesen ist.</p>` },
    { h: '2. Grundlagen', html: `<table><tr><th>Erreger</th><th>Krankheit</th><th>Fieber</th><th>Besonderheit</th></tr>
<tr><td><b>P. falciparum</b></td><td>Malaria tropica</td><td>unregelmäßig</td><td>lebensgefährlich, häufigste Form in Deutschland</td></tr>
<tr><td><b>P. vivax, P. ovale</b></td><td>Malaria tertiana</td><td>alle 48 Stunden</td><td>Hypnozoiten in der Leber: Rückfälle</td></tr>
<tr><td><b>P. malariae</b></td><td>Malaria quartana</td><td>alle 72 Stunden</td><td>selten, mild; Nierenschaden möglich</td></tr>
<tr><td><b>P. knowlesi</b></td><td>Knowlesi-Malaria</td><td>täglich</td><td>Südostasien; wie Tropica behandeln</td></tr></table>
<ul><li><b>Überträger:</b> weibliche Anopheles-Mücke, sticht vor allem von der Dämmerung bis zum Morgen.</li>
<li><b>Nicht von Mensch zu Mensch:</b> Der Patient braucht keine Isolierung. Ausnahmen sind Blutkontakt und Schwangerschaft.</li></ul>
<p class="kt"><b>Merke:</b> Regelmäßige Fieberschübe fehlen bei der gefährlichen Tropica. Kein Rhythmus schließt Malaria also nie aus.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Stich:</b> Sporozoiten gelangen ins Blut und in Minuten in die Leber.</li>
<li><b>Leber:</b> stille Vermehrung. Deshalb vergehen mindestens 6–7 Tage bis zum ersten Fieber.</li>
<li><b>Blut:</b> Merozoiten befallen Erythrozyten, vermehren sich und sprengen sie. Beim Platzen entsteht der Fieberschub.</li>
<li><b>Mücke:</b> Sie saugt Gametozyten auf, der Kreislauf beginnt neu.</li></ol>
<p><b>Warum ist P. falciparum so gefährlich?</b></p>
<ul><li>Er befällt Erythrozyten jeden Alters. Darum können sehr viele Zellen betroffen sein.</li>
<li>Befallene Zellen kleben an Gefäßwänden und verstopfen kleine Gefäße. Gehirn, Niere und Lunge bekommen zu wenig Sauerstoff.</li>
<li>Parasiten verbrauchen Zucker, die kranke Leber bildet zu wenig nach: Hypoglykämie. Gewebe ohne Sauerstoff bildet Laktat.</li></ul>
<p class="kt"><b>Merke:</b> Zwei Mechanismen erklären alles: Zellen platzen (Fieber, Anämie, Ikterus) und Zellen kleben (Organversagen).</p>` },
    { h: '4. Klinik', html: `<ul><li><b>Typisch sind untypische Beschwerden:</b> Fieber, Schüttelfrost, Kopf- und Gliederschmerzen, starkes Krankheitsgefühl.</li>
<li><b>Irreführend:</b> Übelkeit, Erbrechen, Durchfall, Husten. So entstehen die Fehldiagnosen „Grippe“ und „Magen-Darm-Infekt“.</li>
<li><b>Später:</b> Blässe, gelbe Augen, vergrößerte Milz, weil sie zerstörte Zellen abbaut.</li>
<li><b>Kein Ausschlag:</b> Ein Exanthem spricht eher für Dengue oder eine andere Infektion.</li>
<li><b>Teilimmunität:</b> Wer im Endemiegebiet aufwuchs, hat oft mildere Beschwerden. Nach Jahren in Europa schwindet der Schutz.</li></ul>
<p><b>Zeitfenster:</b> Tropica meist innerhalb eines Monats nach Rückkehr. Tertiana und Quartana können Monate, selten Jahre später auftreten.</p>
<p class="kt"><b>Merke:</b> Gezählt wird ab dem <b>Betreten</b> des Gebiets: Fieber vor Tag 6–7 ist keine Malaria, danach immer verdächtig.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wo genau waren Sie in den letzten zwölf Monaten? Auch Zwischenstopps?“</td><td>Land und Region bestimmen das Risiko</td></tr>
<tr><td>„Wann sind Sie angekommen, wann zurückgekehrt? Seit wann Fieber?“</td><td>Inkubationszeit</td></tr>
<tr><td>„Haben Sie Tabletten gegen Malaria genommen? Welche, bis wann, auch vergessen?“</td><td>Schutz nie 100 %; dasselbe Mittel nicht zur Therapie nehmen</td></tr>
<tr><td>„Haben Sie unter einem Netz geschlafen?“</td><td>Risiko einschätzen</td></tr>
<tr><td>„War jemand aus der Reisegruppe krank?“</td><td>Mitreisende rasch untersuchen</td></tr>
<tr><td>„Haben Sie selbst schon etwas eingenommen?“</td><td>Selbstbehandlung kann den Test verfälschen</td></tr>
<tr><td>„Könnten Sie schwanger sein? Haben Sie Herzprobleme, nehmen Sie Herzmittel?“</td><td>Medikamentenwahl, QT-Zeit</td></tr>
<tr><td>„Ist der Urin dunkel? Wie viel lassen Sie?“</td><td>Hämoglobinurie, Nierenversagen</td></tr></table>
<p>Fragen Sie besonders Menschen, die Verwandte in der alten Heimat besucht haben. Sie halten sich oft für immun und reisen ohne Prophylaxe.</p>
<p class="kt"><b>Merke:</b> „Waren Sie im Ausland?“ gehört zu jedem Fieber. Eine genommene Prophylaxe schließt Malaria nicht aus.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Bewusstsein zuerst:</b> Orientierung prüfen, Glasgow Coma Scale notieren. Jede Verwirrtheit bedeutet komplizierte Malaria.</li>
<li><b>Vitalwerte:</b> Temperatur, Puls, Blutdruck, Atemfrequenz, SpO₂. Schnelle Atmung kann Azidose oder Lungenödem bedeuten.</li>
<li><b>Kraft:</b> Kann der Patient allein sitzen und stehen? Wenn nicht, ist das ein Warnzeichen (Prostration).</li>
<li><b>Augen und Haut:</b> gelbe Skleren, blasse Bindehaut, Blutungen, Ausschlag, Stichstellen.</li>
<li><b>Bauch:</b> Milz in Rechtsseitenlage vorsichtig tasten, während der Patient einatmet. Eine frisch vergrößerte Milz kann reißen.</li>
<li><b>Nacken:</b> Steife spricht für Meningitis und muss abgeklärt werden.</li></ol>
<p class="kt"><b>Merke:</b> Drei Blicke genügen für den Schweregrad: Ist er klar, atmet er ruhig, kann er stehen?</p>` },
    { h: '7. Diagnostik', html: `<p><b>Malaria-Diagnostik ist ein Notfall</b>, auch nachts und am Wochenende. Sie nehmen EDTA-Blut ab, rufen das Labor an und fordern das Ergebnis innerhalb weniger Stunden.</p>
<table><tr><th>Test</th><th>Antwortet auf</th><th>Grenze</th></tr>
<tr><td><b>Dicker Tropfen</b></td><td>Sind Parasiten da? Viel Blut, sehr empfindlich</td><td>Art schwer erkennbar</td></tr>
<tr><td><b>Dünner Ausstrich</b></td><td>Welche Art? Wie viel Prozent befallen?</td><td>übersieht wenige Parasiten</td></tr>
<tr><td><b>Schnelltest</b></td><td>schnelle Orientierung</td><td>keine Prozentzahl; falsch-negativ möglich</td></tr></table>
<ul><li><b>Negativ, Verdacht bleibt:</b> nach 12–24 Stunden wiederholen, mehrfach. Anfangs sind wenige Parasiten im Blut.</li>
<li><b>Labor:</b> Blutbild, Blutzucker sofort am Bett, Kreatinin, Kalium, Bilirubin, LDH, Haptoglobin, Gerinnung, Blutgase mit Laktat.</li>
<li><b>Dazu:</b> Blutkulturen, Urinstatus, Schwangerschaftstest, EKG wegen QT-Zeit.</li>
<li><b>Typisches Muster:</b> Thrombozyten niedrig, LDH hoch, Haptoglobin niedrig, Leukozyten normal.</li></ul>
<p><b>Kompliziert ist die Malaria tropica schon bei einem Kriterium:</b></p>
<table><tr><th>Bereich</th><th>Grenzwert</th></tr>
<tr><td>Gehirn</td><td>Bewusstseinsstörung, Krampfanfall</td></tr>
<tr><td>Atmung, Kreislauf</td><td>SpO₂ &lt; 92 %; systolisch &lt; 90 mmHg mit Tachykardie trotz Volumen</td></tr>
<tr><td>Niere</td><td>Urin &lt; 400 ml/24 h, Kreatinin &gt; 2,5 mg/dl, Hämoglobinurie</td></tr>
<tr><td>Stoffwechsel</td><td>Glukose &lt; 40 mg/dl, Laktat ≥ 5 mmol/l, Kalium &gt; 5,5 mmol/l</td></tr>
<tr><td>Blut</td><td>Hb &lt; 7 g/dl, Spontanblutung, Parasitämie ≥ 5 %</td></tr>
<tr><td>Kraft</td><td>kann nicht sitzen oder stehen</td></tr></table>
<p class="kt"><b>Merke:</b> Dicker Tropfen findet, dünner Ausstrich bestimmt Art und Menge. Ein negativer Befund reicht nicht.</p>
<p class="kt"><b>Merke:</b> Niedrige Thrombozyten plus Fieber nach Tropenreise: Malaria oder Dengue, sofort testen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Dengue</b></td><td>Beginn höchstens 14 Tage nach Rückkehr, Ausschlag, Schmerz hinter den Augen, Leukozyten niedrig</td></tr>
<tr><td><b>Typhus</b></td><td>Fieber steigt über Tage treppenförmig, Puls relativ langsam; Blutkultur positiv</td></tr>
<tr><td><b>Amöbenleberabszess</b></td><td>Schmerz im rechten Oberbauch, Herd im Ultraschall</td></tr>
<tr><td><b>Influenza, COVID-19</b></td><td>Husten, Abstrich positiv; schließt Malaria nicht aus</td></tr>
<tr><td><b>Gastroenteritis</b></td><td>Durchfall im Vordergrund; nach Tropenreise nur nach Malaria-Ausschluss</td></tr>
<tr><td><b>Meningitis, Sepsis</b></td><td>Nackensteife, Petechien, Infektherd; kann zusätzlich bestehen</td></tr>
<tr><td><b>Akute HIV-Infektion</b></td><td>Lymphknoten, Rachenentzündung, Ausschlag; Sexualanamnese</td></tr>
<tr><td><b>Virales hämorrhagisches Fieber</b></td><td>Ausbruchsgebiet, Kontakt zu Kranken, Blutungen → sofort isolieren</td></tr></table>
<p class="kt"><b>Merke:</b> Erst Malaria ausschließen, dann alles andere. Keine Alternative ist häufiger so schnell tödlich und so gut heilbar.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Unkomplizierte Malaria tropica</b> – immer stationär, Tabletten unter Aufsicht:</p>
<ul><li><b>Artemether/Lumefantrin</b> 20/120 mg: je 4 Tabletten zu Stunde 0, 8, 24, 36, 48 und 60 (ab 35 kg). Mit fettreichem Essen oder Milch.</li>
<li><b>Nicht geben</b> bei verlängerter QT-Zeit oder mit anderen QT-verlängernden Mitteln. Auch Metoprolol ist ein Problem, der Spiegel steigt.</li>
<li><b>Alternative:</b> Atovaquon/Proguanil 1000/400 mg täglich, 3 Tage. Nicht, wenn es als Prophylaxe versagt hat.</li>
<li><b>Erbricht der Patient alles?</b> Artesunat intravenös, auch ohne Komplikation.</li></ul>
<p><b>B. Komplizierte Malaria</b> – Intensivstation, sofort:</p>
<ol><li><b>Artesunat</b> 2,4 mg/kg i. v. zu Stunde 0, 12, 24, dann täglich. Mindestens drei Gaben.</li>
<li>Danach eine <b>vollständige</b> orale Kombinationstherapie über 3 Tage, damit kein Parasit übrig bleibt.</li>
<li><b>Blutzucker</b> engmaschig, bei Hypoglykämie Glukose i. v.</li>
<li><b>Flüssigkeit vorsichtig:</b> Zu viel führt zum Lungenödem, weil die Kapillaren undicht sind.</li>
<li>Bei Bedarf Beatmung, Dialyse, Transfusion. Antibiotika bei Verdacht auf bakterielle Zusatzinfektion.</li></ol>
<p><b>C. Malaria tertiana</b> – zwei Ziele:</p>
<ul><li>Blut: Artemether/Lumefantrin wie oben.</li>
<li>Leber: <b>Primaquin</b> 0,5 mg/kg täglich, 14 Tage. Vorher <b>G6PD messen</b>, sonst droht massive Hämolyse. Nicht in der Schwangerschaft.</li></ul>
<p><b>Überwachung:</b> täglich Parasitämie, Blutbild, Kreatinin. In den ersten 24–36 Stunden darf sie noch steigen. Kein Fieberabfall nach 48 Stunden: Resistenz, Aufnahmefehler oder Zweitinfektion suchen.</p>
<p class="kt"><b>Merke:</b> Unkompliziert: Artemether/Lumefantrin oral. Kompliziert: Artesunat intravenös, ohne Zeitverlust.</p>
<p class="kt"><b>Merke:</b> Primaquin nur bei Tertiana und nur nach G6PD-Test.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage:</b> Fieber plus Tropenreise = dringend. Nicht im Wartezimmer sitzen lassen.</li>
<li><b>Erste Stunde:</b> Vitalwerte, Blutzucker, Zugang, Malaria-Eilauftrag, EKG. Das Labor ruft Sie direkt an.</li>
<li><b>Oberarzt informieren:</b> bei jedem positiven Befund. Sofort bei einem Kriterium der komplizierten Malaria.</li>
<li><b>Tropenmedizin</b> oder Infektiologie telefonisch hinzuziehen, auch nachts. Fehlt Artesunat, Verlegung mit Arztbegleitung organisieren, die Therapie nicht verzögern.</li>
<li><b>Dokumentieren:</b> Reiseland, Daten, Prophylaxe, Plasmodienart, Prozent befallener Zellen, Uhrzeit jeder Dosis.</li>
<li><b>Melden:</b> Das Labor meldet <b>namentlich</b> ans Gesundheitsamt, innerhalb von 24 Stunden. <span class="tag new">NEU</span> Früher ohne Namen ans RKI.</li>
<li><b>Entlassung:</b> fieberfrei, Parasiten weg, Therapie beendet. Hb-Kontrollen beim Hausarzt über 4 Wochen nach Artesunat.</li></ol>
<p><b>Übergabe am Telefon:</b> „Frau K., 34 Jahre, Ghana-Rückkehrerin, Malaria tropica mit 7 Prozent Parasitämie und Verwirrtheit. Artesunat läuft seit 21 Uhr. Ich brauche ein Intensivbett.“</p>
<p><b>Patientengerecht erklären:</b> „Parasiten zerstören Ihre roten Blutkörperchen. Das ist gut heilbar. Weil es sich rasch verschlechtern kann, bleiben Sie bei uns.“</p>
<p><b>Will der Patient gehen?</b> Risiken einschließlich Tod klar benennen, Oberarzt holen, Gespräch und Unterschrift dokumentieren.</p>
<p class="kt"><b>Merke:</b> Malaria tropica bleibt im Krankenhaus, auch wenn der Patient noch gut aussieht.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Notfall</th><th>Erste Reaktion</th></tr>
<tr><td><b>Krampf oder Koma</b></td><td>ABCDE, Atemweg sichern, <b>Blutzucker</b>, Benzodiazepin, Intensivstation; Meningitis bedenken</td></tr>
<tr><td><b>Lungenödem, Lungenversagen</b></td><td>Oberkörper hoch, Sauerstoff, Infusion bremsen, Beatmung vorbereiten</td></tr>
<tr><td><b>Nierenversagen</b></td><td>Urinmenge stündlich, Kalium, frühzeitig Dialyse besprechen</td></tr>
<tr><td><b>Plötzlicher Schmerz links oben, Schock</b></td><td>Milzruptur: Ultraschall, Chirurgie</td></tr>
<tr><td><b>Blässe, dunkler Urin 1–3 Wochen nach Artesunat</b></td><td>verzögerte Hämolyse (PADH): Hb, LDH, evtl. Transfusion</td></tr></table>
<p><b>Schwangere</b> erkranken schwerer und unterzuckern leichter. Tropica wird in jedem Trimenon behandelt: Artemether/Lumefantrin oder bei Komplikation Artesunat.</p>
<p class="kt"><b>Merke:</b> Malaria und Bewusstseinsstörung: immer sofort Blutzucker messen, Hypoglykämie ist in Sekunden behandelbar.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortschema für „Fieber nach Tropenreise“:</b></p>
<ol><li>„Ich gehe bis zum Beweis des Gegenteils von Malaria aus.“</li>
<li>Reiseanamnese, Vitalwerte, Bewusstsein.</li>
<li>Dicker Tropfen und Ausstrich sofort, bei Bedarf wiederholen.</li>
<li>Kompliziert oder unkompliziert? Kriterien nennen.</li>
<li>Stationär, passende Therapie, Überwachung, Meldung.</li></ol>
<p><b>Vorbeugung in drei Sätzen:</b></p>
<ul><li>Mücken abwehren: DEET oder Icaridin, lange Kleidung, imprägniertes Netz.</li>
<li>Hochrisikogebiet: Atovaquon/Proguanil 250/100 mg täglich, 1–2 Tage vorher bis 7 Tage danach.</li>
<li>Jedes Fieber ab Tag 7 sofort abklären, auch Monate später.</li></ul>
<p class="kt"><b>Merke:</b> Die Prüfungsantwort beginnt immer mit der Reiseanamnese und endet mit der Meldung.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Atemweg, Beatmung, Kreislauf (Circulation), Neurologie (Disability), Exposition</dd><dt>ACT</dt><dd>Artemisinin-basierte Kombinationstherapie</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>DEET</dt><dd>Diethyltoluamid (Mückenschutz)</dd><dt>DIC</dt><dd>disseminierte intravasale Gerinnung</dd><dt>EDTA</dt><dd>Ethylendiamintetraacetat (Gerinnungshemmer im Blutröhrchen)</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>G6PD</dt><dd>Glukose-6-Phosphat-Dehydrogenase</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>HRP-2</dt><dd>histidinreiches Protein 2</dd><dt>IfSG</dt><dd>Infektionsschutzgesetz</dd><dt>LDH</dt><dd>Laktatdehydrogenase</dd><dt>P.</dt><dd>Plasmodium</dd><dt>PADH</dt><dd>Post-Artesunat-verzögerte Hämolyse</dd><dt>QT-Zeit</dt><dd>EKG-Zeit von Kammererregung bis Ende der Rückbildung</dd><dt>RKI</dt><dd>Robert Koch-Institut</dd><dt>SpO₂</dt><dd>Sauerstoffsättigung am Finger</dd></dl>` }
  ],
  summary: [
    { h: 'Erreger & Übertragung', points: [
      'Protozoen der Gattung Plasmodium, übertragen durch den Stich der weiblichen Anopheles-Mücke (dämmerungs-/nachtaktiv); selten Transfusion, Nadelstich, konnatal.',
      'P. falciparum → Malaria tropica: gefährlichste Form, kann innerhalb von Stunden bis Tagen tödlich verlaufen; ca. 80 % der importierten Fälle in Deutschland, meist aus Afrika südlich der Sahara.',
      'P. vivax und P. ovale → Malaria tertiana (48-h-Rhythmus); Hypnozoiten in der Leber → Rezidive noch Monate bis Jahre später.',
      'P. malariae → Malaria quartana (72-h-Rhythmus), selten, Spätrezidive aus Blutstadien, Nephrotisches Syndrom möglich; P. knowlesi (Südostasien) mit 24-h-Zyklus, kann schwer verlaufen.',
      'Zyklus: Sporozoiten → Leber (präerythrozytäre Schizogonie) → Merozoiten befallen Erythrozyten (erythrozytäre Schizogonie, Fieberschübe beim Zerfall) → Gametozyten werden von der Mücke aufgenommen. Teilweise Schutz: Sichelzellanlage, Thalassämie, G6PD-Mangel.'
    ]},
    { h: 'Klinik', points: [
      'Inkubationszeit: Malaria tropica meist 7–30 Tage (minimal ca. 6–7 Tage), Tertiana/Quartana auch Wochen bis Monate oder länger. Fieber in den ersten 6 Tagen nach Ankunft im Endemiegebiet ist keine Malaria.',
      'Unspezifisch grippeähnlich: Fieber (bei Tropica meist unregelmäßig, kein Rhythmus), Schüttelfrost, Kopf- und Gliederschmerzen, Abgeschlagenheit; oft gastrointestinale Symptome (Übelkeit, Erbrechen, Durchfall) → Fehldiagnose „Gastroenteritis“ oder „Grippe“.',
      'Befunde: Splenomegalie, Hepatomegalie, leichter Ikterus; Labor: Thrombozytopenie (sehr häufig), Hämolyse (LDH ↑, Haptoglobin ↓), Anämie, Hyperbilirubinämie, CRP ↑; Leukozyten meist normal.',
      'Komplizierte Malaria (fast nur P. falciparum): Bewusstseinsstörung/Krampfanfälle (zerebrale Malaria), respiratorische Insuffizienz/Lungenödem, Schock, akutes Nierenversagen, Hypoglykämie (< 40 mg/dl), Azidose/Laktat ↑, schwere Anämie, Spontanblutungen/DIC, Hämoglobinurie, Ikterus, Hyperparasitämie (≥ 5 % befallene Erythrozyten).'
    ]},
    { h: 'Diagnostik', points: [
      'Grundregel: Fieber nach Tropenaufenthalt = Malaria, bis das Gegenteil bewiesen ist – Reiseanamnese (Land, Dauer, Prophylaxe) immer erheben, auch noch Monate nach Rückkehr.',
      'Sofort (Notfalldiagnostik, Ergebnis innerhalb weniger Stunden): Mikroskopie mit Giemsa-Färbung – „dicker Tropfen“ (empfindlicher Suchtest) und dünner Blutausstrich (Speziesbestimmung, Bestimmung der Parasitämie in %).',
      'Malaria-Schnelltests (Antigen, z. B. HRP-2) nur ergänzend; ersetzen die Mikroskopie nicht (keine Parasitämie, falsch-negativ bei HRP-2-Deletion, bleiben nach Therapie positiv).',
      'Bei negativem Befund und weiter bestehendem Verdacht: Wiederholung nach 12–24 Stunden (mehrfach).',
      'Zusätzlich: Blutbild, Glukose, Kreatinin, Elektrolyte, Leberwerte, LDH, Haptoglobin, Gerinnung, Laktat/BGA, Urinstatus; bei G6PD-relevanter Therapie (Primaquin) G6PD-Test.',
      'Meldepflicht: Plasmodium-Nachweis namentlich durch das Labor an das Gesundheitsamt, innerhalb von 24 Stunden (§ 7 Abs. 1 IfSG); früher nichtnamentlich an das RKI.'
    ]},
    { h: 'Therapie', points: [
      'Malaria tropica immer stationär behandeln (Verschlechterung binnen Stunden möglich), bei Komplikationen auf Intensivstation in Zusammenarbeit mit tropenmedizinischem Zentrum.',
      'Unkomplizierte Malaria tropica: Artemisinin-basierte Kombinationstherapie (ACT) – Artemether/Lumefantrin über 3 Tage (6 Dosen, mit fetthaltiger Mahlzeit); Alternativen Atovaquon/Proguanil oder Dihydroartemisinin/Piperaquin (QT-Zeit) – letzteres derzeit in Deutschland nicht im Handel. Tägliche Parasitämie-Kontrolle.',
      'Komplizierte Malaria: Artesunat i. v. 2,4 mg/kg KG zu den Stunden 0, 12, 24, dann alle 24 h, mindestens 3 Gaben; danach bei oraler Einnahmefähigkeit vollständige orale ACT-Gabe. Supportiv: vorsichtige Flüssigkeitstherapie (Lungenödemgefahr), Glukosekontrolle, Fiebersenkung mit Paracetamol, ggf. Beatmung/Dialyse. Nach Artesunat Hb-Kontrollen über ca. 4 Wochen (verzögerte Hämolyse, PADH).',
      'Chinin i. v. (mit Doxycyclin oder Clindamycin) nur noch, wenn Artesunat nicht verfügbar ist – Nebenwirkungen Hypoglykämie, QT-Verlängerung, Cinchonismus. Austauschtransfusion wird nicht mehr empfohlen.',
      'Malaria tertiana: ACT (z. B. Artemether/Lumefantrin) oder – bei sicher chloroquinsensiblem Erreger – Chloroquin; anschließend Rezidivprophylaxe gegen Hypnozoiten mit Primaquin (z. B. 0,5 mg/kg/Tag über 14 Tage) – nur nach Ausschluss eines G6PD-Mangels, nicht in Schwangerschaft/Stillzeit.',
      'Malaria quartana und P. knowlesi: ACT oder Chloroquin (keine Hypnozoiten, keine Primaquin-Nachbehandlung); P. knowlesi wird wegen möglich schwerer Verläufe wie Malaria tropica behandelt.',
      'Schwangerschaft: Malaria tropica auch im 1. Trimenon mit Artemether/Lumefantrin, komplizierte Malaria mit Artesunat i. v.; Primaquin und Doxycyclin kontraindiziert (Rezidivprophylaxe der Tertiana erst nach Schwangerschaft/Stillzeit).'
    ]},
    { h: 'Prävention (Reiseberatung)', points: [
      'Expositionsprophylaxe (wichtigste Maßnahme): Repellentien (DEET, Icaridin), lange helle Kleidung, imprägnierte Moskitonetze, klimatisierte Räume.',
      'Chemoprophylaxe in Gebieten mit hohem Risiko (v. a. Afrika südlich der Sahara): Atovaquon/Proguanil (1–2 Tage vor bis 7 Tage nach dem Aufenthalt), Doxycyclin (1–2 Tage vor bis 4 Wochen danach; in Deutschland off-label, Fotosensibilisierung, nicht in Schwangerschaft/bei Kindern < 8 Jahren) oder Mefloquin (1–3 Wochen vor bis 4 Wochen danach; in Deutschland nur noch als Import; neuropsychiatrische Nebenwirkungen, Kontraindikation Depression/Epilepsie).',
      'In abgelegenen Gebieten mit mittlerem Risiko ggf. notfallmäßige Selbstbehandlung (Stand-by) mit Artemether/Lumefantrin oder Atovaquon/Proguanil, wenn kein Arzt innerhalb von 48 h erreichbar ist.',
      'Schwangere: von Reisen in Hochrisikogebiete abraten; wenn doch, Prophylaxe schon bei geringerem Risiko, am ehesten Mefloquin; keine Stand-by-Selbstbehandlung.',
      'Keine Prophylaxe schützt sicher – Fieber auch unter Prophylaxe abklären. Malaria-Impfstoffe (RTS,S, R21) sind für Kinder in Endemiegebieten, nicht für Reisende vorgesehen.'
    ]},
    { h: 'Differenzialdiagnosen & Prüfungsfalle', points: [
      'DD Fieber nach Tropenreise: Dengue (Thrombozytopenie, Exanthem), Typhus (relative Bradykardie), Rickettsiosen, Leptospirose, Amöbenleberabszess, Influenza/COVID-19, Hepatitis, HIV-Serokonversion, virale hämorrhagische Fieber.',
      'Prüfungsfalle: „Grippe“ oder „Gastroenteritis“ nach Afrikareise ohne Malariadiagnostik nach Hause schicken.',
      'Prüfungsfalle: ein negativer dicker Tropfen schließt Malaria nicht aus – wiederholen.',
      'Prüfungsfalle: Primaquin nie ohne G6PD-Test (schwere Hämolyse) – ebenso können Chinin, Chloroquin, Sulfonamide u. a. oxidierende Arzneimittel bei G6PD-Mangel eine Hämolyse auslösen.'
    ]}
  ],
  updates: [
    { text: 'Amboss: bei komplizierter Malaria Artesunat i. v. über 72 h, danach 7 Tage Doxycyclin. Nach Leitlinie Artesunat mindestens 3 Gaben (24 h), dann bei Besserung Wechsel auf eine vollständige orale ACT-Gabe (z. B. Artemether/Lumefantrin über 3 Tage); Doxycyclin ist Kombinationspartner nur bei Chinin-Therapie.', ref: 'S1-Leitlinie Malaria (DTG, AWMF 042-001, 2025)' },
    { text: 'Amboss nennt Chloroquin als 1. Wahl bei Malaria quartana. Chloroquin ist bei P. malariae wirksam, in Deutschland wird aber für alle Nicht-falciparum-Formen zunehmend ebenfalls eine ACT eingesetzt (einheitliche Therapie, Chloroquin oft nicht vorrätig).', ref: 'S1-Leitlinie Malaria (DTG 2025)' },
    { text: 'Last Minute Pharmakologie: Malaria tropica im 1. Trimenon mit Chinin + Clindamycin, Tertiana in der Schwangerschaft mit Chloroquin bzw. Chinin („kein ACT“); Artesunat in Deutschland nicht zugelassen. Heute: Artemether/Lumefantrin auch im 1. Trimenon (WHO 2022, DTG), Artesunat i. v. ist seit 2021 EU-weit zugelassen.', ref: 'S1-Leitlinie Malaria (DTG, AWMF 042-001, 2025); WHO Guidelines for Malaria 2022' },
    { text: 'Viele Lernunterlagen: Malaria wird nichtnamentlich direkt an das RKI gemeldet (§ 7 Abs. 3 IfSG). Heute steht Plasmodium spp. in § 7 Abs. 1 Nr. 36b: Das Labor meldet namentlich an das Gesundheitsamt.', ref: 'Infektionsschutzgesetz § 7 Abs. 1, §§ 8 und 9 (Stand 2026)' },
    { text: 'Amboss nennt den Malaria-Schnelltest als Notfalldiagnostik. Er darf ergänzen, ersetzt aber die sofortige Mikroskopie nicht, weil Parasitämie und Art fehlen.', ref: 'S1-Leitlinie Malaria (DTG, AWMF 042-001, 2025)' }
  ],
  bilder: [
    {titel: "Der Weg des Parasiten: Mücke, Leber, Blut", abschnitt: "3. Krankheitsverständnis", text: "Folgen Sie den Zahlen. 1: Beim Stich gelangen Sporozoiten in die Leber. Dort vermehren sie sich still, deshalb gibt es in den ersten 6–7 Tagen kein Fieber. 2: Merozoiten treten ins Blut über. 3: Sie befallen rote Zellen, vermehren sich und sprengen sie: Fieber und Blutarmut entstehen. 4: Einige Parasiten werden zu Gametozyten, die die nächste Mücke aufsaugt. Schläfer in der Leber haben nur P. vivax und P. ovale.", svg: "<svg viewBox=\"0 0 500 360\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"250\" y=\"16\" text-anchor=\"middle\" class=\"b\">Kreislauf der Malaria-Erreger</text><rect class=\"fp\" x=\"150\" y=\"28\" width=\"200\" height=\"72\" rx=\"10\"/><rect class=\"ln\" x=\"150\" y=\"28\" width=\"200\" height=\"72\" rx=\"10\"/><text x=\"250\" y=\"48\" text-anchor=\"middle\" class=\"b\">Anopheles-Mücke</text><ellipse class=\"ln\" cx=\"250\" cy=\"74\" rx=\"20\" ry=\"5\"/><ellipse class=\"ln\" cx=\"238\" cy=\"64\" rx=\"14\" ry=\"4\" transform=\"rotate(25 238 64)\"/><ellipse class=\"ln\" cx=\"258\" cy=\"64\" rx=\"14\" ry=\"4\" transform=\"rotate(-25 258 64)\"/><circle class=\"ln\" cx=\"274\" cy=\"74\" r=\"5\"/><path class=\"ln\" d=\"M279 75 L292 86 M240 78 L234 92 M250 79 L250 93 M260 78 L266 92\" stroke-width=\"1.5\"/><rect class=\"fwarn\" x=\"12\" y=\"160\" width=\"150\" height=\"128\" rx=\"10\"/><rect class=\"warn\" x=\"12\" y=\"160\" width=\"150\" height=\"128\" rx=\"10\"/><text x=\"87\" y=\"180\" text-anchor=\"middle\" class=\"b twarn\">Leber</text><text x=\"87\" y=\"197\" text-anchor=\"middle\" class=\"sm\">stille Vermehrung</text><text x=\"87\" y=\"212\" text-anchor=\"middle\" class=\"sm\">mindestens 6–7 Tage,</text><text x=\"87\" y=\"227\" text-anchor=\"middle\" class=\"sm\">kein Fieber</text><text x=\"87\" y=\"250\" text-anchor=\"middle\" class=\"sm b\">Nur P. vivax und P. ovale:</text><text x=\"87\" y=\"264\" text-anchor=\"middle\" class=\"sm\">Schläfer (Hypnozoiten)</text><text x=\"87\" y=\"278\" text-anchor=\"middle\" class=\"sm\">→ Rückfall möglich</text><rect class=\"fbad\" x=\"236\" y=\"160\" width=\"252\" height=\"190\" rx=\"10\"/><rect class=\"bad\" x=\"236\" y=\"160\" width=\"252\" height=\"190\" rx=\"10\"/><text x=\"362\" y=\"180\" text-anchor=\"middle\" class=\"b tbad\">Blut</text><circle class=\"fbad\" cx=\"270\" cy=\"214\" r=\"17\"/><circle class=\"bad\" cx=\"270\" cy=\"214\" r=\"17\"/><text x=\"270\" y=\"246\" text-anchor=\"middle\" class=\"sm\">rote Zelle</text><path class=\"bad\" d=\"M291.0 214.0 L320.0 214.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M313.0 210.2 L320 214 L313.0 217.8\" stroke-width=\"2\"/><circle class=\"fbad\" cx=\"342\" cy=\"214\" r=\"17\"/><circle class=\"bad\" cx=\"342\" cy=\"214\" r=\"17\"/><circle class=\"tac\" cx=\"342.0\" cy=\"214.0\" r=\"3.2\"/><text x=\"342\" y=\"246\" text-anchor=\"middle\" class=\"sm\">befallen</text><path class=\"bad\" d=\"M363.0 214.0 L400.0 214.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M393.0 210.2 L400 214 L393.0 217.8\" stroke-width=\"2\"/><circle class=\"fbad\" cx=\"423\" cy=\"214\" r=\"17\"/><circle class=\"bad\" cx=\"423\" cy=\"214\" r=\"17\"/><circle class=\"tac\" cx=\"431.0\" cy=\"214.0\" r=\"3.2\"/><circle class=\"tac\" cx=\"427.0\" cy=\"220.9\" r=\"3.2\"/><circle class=\"tac\" cx=\"419.0\" cy=\"220.9\" r=\"3.2\"/><circle class=\"tac\" cx=\"415.0\" cy=\"214.0\" r=\"3.2\"/><circle class=\"tac\" cx=\"419.0\" cy=\"207.1\" r=\"3.2\"/><circle class=\"tac\" cx=\"427.0\" cy=\"207.1\" r=\"3.2\"/><text x=\"423\" y=\"246\" text-anchor=\"middle\" class=\"sm\">Vermehrung</text><path class=\"bad\" d=\"M423.0 254.0 L423.0 276.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M426.8 269.0 L423 276 L419.2 269.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M432.0 296.0 L439.0 296.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M429.4 302.4 L434.3 307.3\" stroke-width=\"2\"/><path class=\"bad\" d=\"M423.0 305.0 L423.0 312.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M416.6 302.4 L411.7 307.3\" stroke-width=\"2\"/><path class=\"bad\" d=\"M414.0 296.0 L407.0 296.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M416.6 289.6 L411.7 284.7\" stroke-width=\"2\"/><path class=\"bad\" d=\"M423.0 287.0 L423.0 280.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M429.4 289.6 L434.3 284.7\" stroke-width=\"2\"/><circle class=\"tac\" cx=\"423\" cy=\"296\" r=\"3.2\"/><circle class=\"tac\" cx=\"416\" cy=\"291\" r=\"3.2\"/><circle class=\"tac\" cx=\"430\" cy=\"291\" r=\"3.2\"/><circle class=\"tac\" cx=\"418\" cy=\"302\" r=\"3.2\"/><circle class=\"tac\" cx=\"429\" cy=\"302\" r=\"3.2\"/><text x=\"423\" y=\"328\" text-anchor=\"middle\" class=\"sm b tbad\">Zelle platzt:</text><text x=\"423\" y=\"342\" text-anchor=\"middle\" class=\"sm b tbad\">Fieberschub</text><path class=\"bad\" d=\"M402.0 296.0 L270.0 296.0 L270.0 254.0\" stroke-width=\"2\"/><path class=\"bad\" d=\"M266.2 261.0 L270 254 L273.8 261.0\" stroke-width=\"2\"/><text x=\"335\" y=\"290\" text-anchor=\"middle\" class=\"sm\">Merozoiten befallen</text><text x=\"335\" y=\"311\" text-anchor=\"middle\" class=\"sm\">neue rote Zellen</text><path class=\"ac\" d=\"M148.0 64.0 L87.0 64.0 L87.0 157.0\" stroke-width=\"2.5\"/><path class=\"ac\" d=\"M90.8 150.0 L87 157 L83.2 150.0\" stroke-width=\"2.5\"/><text x=\"10\" y=\"108\" text-anchor=\"start\" class=\"b tac\">1</text><text x=\"20\" y=\"108\" text-anchor=\"start\" class=\"sm b tac\">Stich:</text><text x=\"10\" y=\"123\" text-anchor=\"start\" class=\"sm\">Sporozoiten</text><text x=\"10\" y=\"137\" text-anchor=\"start\" class=\"sm\">zur Leber</text><path class=\"ac\" d=\"M164.0 224.0 L233.0 224.0\" stroke-width=\"2.5\"/><path class=\"ac\" d=\"M226.0 220.2 L233 224 L226.0 227.8\" stroke-width=\"2.5\"/><text x=\"199\" y=\"196\" text-anchor=\"middle\" class=\"b tac\">2</text><text x=\"199\" y=\"211\" text-anchor=\"middle\" class=\"sm\">Merozoiten</text><text x=\"326\" y=\"336\" text-anchor=\"middle\" class=\"sm b tac\">3 Runde für Runde</text><path class=\"ac\" d=\"M413.0 158.0 L413.0 64.0 L353.0 64.0\" stroke-width=\"2.5\"/><path class=\"ac\" d=\"M360.0 67.8 L353 64 L360.0 60.2\" stroke-width=\"2.5\"/><text x=\"422\" y=\"98\" text-anchor=\"start\" class=\"b tac\">4</text><text x=\"432\" y=\"98\" text-anchor=\"start\" class=\"sm b tac\">Nächster</text><text x=\"422\" y=\"113\" text-anchor=\"start\" class=\"sm\">Stich saugt</text><text x=\"422\" y=\"127\" text-anchor=\"start\" class=\"sm\">Gametozyten</text><text x=\"422\" y=\"141\" text-anchor=\"start\" class=\"sm\">auf</text><circle class=\"tac\" cx=\"18\" cy=\"316\" r=\"3.2\"/><text x=\"28\" y=\"320\" text-anchor=\"start\" class=\"sm\">= Parasit (Plasmodium)</text><text x=\"12\" y=\"340\" text-anchor=\"start\" class=\"sm tmut\">Blaugrüne Pfeile: Weg des Parasiten</text></svg>"}
  ],
  notes: {
    'Anopheles-Mücke': 'Stechmückenart, die Malaria überträgt. Nur die Weibchen stechen, vor allem in der Dämmerung und nachts. Darum ist Mückenschutz am Abend und ein Moskitonetz zum Schlafen so wichtig.',
    'P. falciparum → Malaria tropica': 'Plasmodium falciparum befällt Erythrozyten jeden Alters, die dann an den Gefäßwänden kleben und kleine Gefäße (z. B. im Gehirn) verstopfen. Daher die schweren, schnell tödlichen Verläufe; sie ist immer ein Notfall.',
    'Hypnozoiten in der Leber': 'Ruhende Parasitenformen, die monatelang in Leberzellen schlafen und später wieder aufwachen. Die Blut-Therapie erreicht sie nicht, deshalb braucht man danach Primaquin, sonst kommt die Malaria zurück.',
    '48-h-Rhythmus': 'Fieber jeden zweiten Tag (also an Tag 1 und 3, daher „tertiana“), weil die Parasiten im Blut alle 48 Stunden gleichzeitig die roten Blutkörperchen zum Platzen bringen. Bei Malaria tropica fehlt dieser Rhythmus meist.',
    'Spätrezidive aus Blutstadien': 'P. malariae kann jahrelang in geringer Zahl im Blut überleben, ohne Beschwerden. Später flammt die Krankheit wieder auf; Hypnozoiten gibt es hier aber nicht.',
    'Nephrotisches Syndrom': 'Starker Eiweißverlust über die Niere mit Ödemen. Bei P. malariae entsteht es durch Immunkomplexe, die sich in den Nierenkörperchen ablagern.',
    'präerythrozytäre Schizogonie': 'Erste Vermehrung der Parasiten in der Leber, bevor die roten Blutkörperchen (Erythrozyten) befallen werden. Sie macht keine Beschwerden; deshalb gibt es eine Inkubationszeit von mindestens etwa einer Woche.',
    'Merozoiten': 'Parasitenform, die aus der Leber bzw. aus platzenden Erythrozyten frei wird und neue rote Blutkörperchen befällt. Ihre Freisetzung löst den Fieberschub aus.',
    'Gametozyten': 'Geschlechtsformen des Parasiten im Blut. Sie machen den Menschen nicht krank, werden aber von der stechenden Mücke aufgenommen und sorgen für die Weiterverbreitung.',
    'Sichelzellanlage, Thalassämie, G6PD-Mangel': 'G6PD = Glukose-6-Phosphat-Dehydrogenase, ein Enzym, das rote Blutkörperchen vor Oxidation schützt. Diese erblichen Blutbesonderheiten erschweren den Parasiten das Wachstum; darum sind sie in Malariagebieten häufig.',
    'Endemiegebiet': 'Region, in der die Krankheit ständig vorkommt. Wichtig für die Reiseanamnese: Wer dort war, hat ein Risiko, auch wenn er nur kurz dort war.',
    'Hämolyse (LDH ↑, Haptoglobin ↓)': 'Hämolyse = Zerfall roter Blutkörperchen. Dabei wird LDH (Laktatdehydrogenase) frei, und Haptoglobin, das freies Hämoglobin einfängt, wird verbraucht. Beide Werte zeigen also den Blutzerfall an.',
    'CRP ↑': 'CRP = C-reaktives Protein, ein Entzündungswert aus der Leber. Bei Malaria erhöht, aber unspezifisch; er hilft nicht, Malaria von einer bakteriellen Infektion zu unterscheiden.',
    'zerebrale Malaria': 'Befallene Erythrozyten verstopfen die kleinen Hirngefäße. Folgen sind Bewusstseinsstörung, Krampfanfälle bis zum Koma. Sie ist die häufigste Todesursache der Malaria tropica.',
    'Spontanblutungen/DIC': 'DIC = disseminierte intravasale Gerinnung: Im ganzen Körper wird die Gerinnung aktiviert, die Gerinnungsfaktoren und Thrombozyten werden verbraucht, und es kommt zu Blutungen. Zeichen einer lebensbedrohlichen Malaria.',
    'Hyperparasitämie': 'Sehr viele Parasiten im Blut, ab 5 % befallener Erythrozyten. Allein dieser Laborwert macht eine Malaria zur komplizierten Malaria, auch wenn der Patient noch stabil wirkt.',
    'Hämoglobinurie': 'Freier Blutfarbstoff im Urin, der Urin wird dunkel bis schwarz („Schwarzwasserfieber“). Entsteht durch massiven Blutzerfall und schädigt die Niere.',
    'dicker Tropfen': 'Ein großer Blutstropfen wird auf dem Objektträger verstrichen und gefärbt, ohne die Zellen zu fixieren. Man sieht viel Blut auf einmal und findet auch wenige Parasiten. Für die Art der Plasmodien braucht man zusätzlich den dünnen Ausstrich.',
    'Giemsa-Färbung': 'Standardfärbung für Blutausstriche. Die Parasiten färben sich darin typisch an und sind unter dem Mikroskop gut erkennbar.',
    'dünner Blutausstrich': 'Blut wird in einer dünnen Schicht ausgestrichen, die Zellen bleiben einzeln sichtbar. So erkennt man die Plasmodienart und kann auszählen, wie viel Prozent der Erythrozyten befallen sind.',
    'Bestimmung der Parasitämie in %': 'Anteil der befallenen roten Blutkörperchen. Er entscheidet mit über kompliziert oder unkompliziert und wird unter Therapie täglich kontrolliert, um das Ansprechen zu sehen.',
    'HRP-2-Deletion': 'HRP-2 = histidinreiches Protein 2 von P. falciparum, das der Schnelltest erkennt. Manche Parasiten (v. a. am Horn von Afrika) bilden es nicht mehr, dann ist der Schnelltest trotz Malaria negativ.',
    'Laktat/BGA': 'BGA = Blutgasanalyse. Laktat steigt, wenn Gewebe zu wenig Sauerstoff bekommt; eine Azidose (saures Blut) ist ein Zeichen für komplizierte Malaria und Grund für die Intensivstation.',
    'G6PD-Test': 'Prüft, ob das Enzym G6PD fehlt. Bei Mangel zerstört Primaquin die roten Blutkörperchen massiv. Daher nie Primaquin ohne diesen Test.',
    'früher nichtnamentlich an das RKI': 'RKI = Robert Koch-Institut, die Bundesbehörde für Infektionskrankheiten. Bis vor wenigen Jahren meldete das Labor Malaria ohne Namen direkt dorthin. Viele Lernunterlagen nennen noch diesen alten Weg.',
    '(§ 7 Abs. 1 IfSG)': 'IfSG = Infektionsschutzgesetz. Absatz 1 listet Erreger, die mit Namen des Patienten an das Gesundheitsamt gemeldet werden. Das Amt kann so nachfragen, wo die Ansteckung geschah. Isoliert wird der Patient nicht, weil Malaria nicht von Mensch zu Mensch übergeht.',
    'Artemisinin-basierte Kombinationstherapie (ACT)': 'ACT = Artemisinin-Combination Therapy. Ein Artemisinin-Abkömmling tötet die Parasiten sehr schnell ab, ein zweiter, langsamer wirkender Partner beseitigt die Reste und verhindert Resistenzen.',
    'mit fetthaltiger Mahlzeit': 'Lumefantrin wird nur zusammen mit Fett gut aus dem Darm aufgenommen. Ohne Fett sind die Spiegel zu niedrig und die Therapie kann versagen.',
    'Dihydroartemisinin/Piperaquin (QT-Zeit)': 'QT-Zeit = Abschnitt im EKG für die Erregungsrückbildung der Kammern. Piperaquin kann sie verlängern und damit gefährliche Herzrhythmusstörungen auslösen; deshalb vorher und unter Therapie EKG.',
    'Atovaquon/Proguanil': 'Kombinationspräparat gegen Malaria, das auch die Leberstadien erfasst. Deshalb muss es zur Prophylaxe nach der Reise nur 7 Tage weiter genommen werden.',
    '2,4 mg/kg KG': 'KG = Körpergewicht. Die Dosis wird nach Gewicht berechnet, damit schwere und leichte Patienten gleich wirksame Spiegel erreichen.',
    'verzögerte Hämolyse, PADH': 'PADH = Post-Artesunat-verzögerte Hämolyse. Nach Artesunat zerfallen die zuvor „gereinigten“ roten Blutkörperchen ein bis drei Wochen später. Darum Hb-Kontrollen über etwa vier Wochen.',
    'Cinchonismus': 'Typische Vergiftungszeichen durch Chinin: Ohrensausen, Hörminderung, Sehstörungen, Übelkeit, Schwindel.',
    'Austauschtransfusion': 'Das Blut des Patienten wird in großen Mengen gegen Spenderblut ausgetauscht, um Parasiten zu entfernen. Das wird nicht mehr empfohlen, weil Artesunat die Parasiten schnell genug beseitigt.',
    'chloroquinsensiblem Erreger': 'Ein Erreger, der auf Chloroquin noch anspricht. Viele Plasmodien (v. a. P. falciparum) sind resistent; nur wenn sicher kein Resistenzgebiet vorliegt, darf Chloroquin gegeben werden.',
    'Rezidivprophylaxe gegen Hypnozoiten mit Primaquin': 'Nach der Behandlung der Blutstadien wird Primaquin gegeben, um die ruhenden Leberformen abzutöten. Ohne diesen Schritt kehrt die Malaria tertiana oft Monate später zurück.',
    'Expositionsprophylaxe': 'Schutz vor dem Mückenstich selbst (Repellentien, Kleidung, Netz). Sie ist die wichtigste Maßnahme, weil kein Medikament vollständig schützt und sie auch gegen andere mückenübertragene Krankheiten wie Dengue hilft.',
    'Repellentien (DEET, Icaridin)': 'Repellentien = Mückenabwehrmittel, die auf die Haut aufgetragen werden. DEET (Diethyltoluamid) und Icaridin sind die wirksamsten Wirkstoffe; sie müssen nach einigen Stunden erneut aufgetragen werden.',
    'Chemoprophylaxe': 'Vorbeugende regelmäßige Einnahme eines Malariamedikaments vor, während und nach der Reise. Sie tötet eingedrungene Parasiten, bevor die Krankheit ausbricht.',
    'off-label': 'Ein Medikament wird außerhalb seiner Zulassung eingesetzt. Das ist erlaubt, wenn es medizinisch begründet ist, aber der Patient muss darüber aufgeklärt werden und es muss dokumentiert sein.',
    'Fotosensibilisierung': 'Die Haut wird durch das Medikament empfindlicher für Sonnenlicht, Sonnenbrand entsteht schneller. Deshalb unter Doxycyclin auf Sonnenschutz hinweisen.',
    'notfallmäßige Selbstbehandlung (Stand-by)': 'Der Reisende nimmt ein Malariamedikament mit und nimmt es nur bei Fieber selbst ein, wenn kein Arzt erreichbar ist. Danach muss er trotzdem so schnell wie möglich ärztlich untersucht werden.',
    'Malaria-Impfstoffe (RTS,S, R21)': 'RTS,S und R21 sind Bezeichnungen der beiden ersten Malaria-Impfstoffe. Sie schützen nur teilweise und sind für Kinder in Afrika gedacht; Reisende brauchen weiter Mückenschutz und Prophylaxe.',
    'DD Fieber nach Tropenreise': 'DD = Differenzialdiagnosen, also andere Erkrankungen, die ähnlich aussehen. Malaria wird zuerst ausgeschlossen, weil sie am schnellsten tödlich sein kann.',
    'relative Bradykardie': 'Der Puls ist für die Höhe des Fiebers zu langsam (normal steigt er pro Grad Fieber deutlich an). Typischer Hinweis auf Typhus.',
    'HIV-Serokonversion': 'HIV = humanes Immundefizienz-Virus. Serokonversion = der Körper bildet erstmals Antikörper, in der akuten Infektion oft mit Fieber und Lymphknoten. Bei Fieber nach Reise mit Risikokontakt mitdenken.',
    'Influenza/COVID-19': 'COVID-19 = Erkrankung durch das Coronavirus SARS-CoV-2. Häufige Ursachen für Fieber nach Reisen, aber sie dürfen nur angenommen werden, wenn Malaria ausgeschlossen ist.',
    'virale hämorrhagische Fieber': 'Seltene, schwere Virusinfektionen mit Fieber und Blutungen (z. B. Ebola, Lassa). Bei Verdacht sofort isolieren und ein spezialisiertes Zentrum einschalten, weil sie von Mensch zu Mensch übertragbar sind.',
    'oxidierende Arzneimittel': 'Medikamente, die in den roten Blutkörperchen oxidativen Stress erzeugen. Bei G6PD-Mangel können die Zellen sich nicht schützen und zerfallen.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Beatmung, Kreislauf (Circulation), Neurologie (Disability), Exposition (Patient ganz ansehen). Man behandelt zuerst, was am schnellsten tötet.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Clip am Finger. Normal sind etwa 95–100 %. Unter 90–92 % braucht der Patient Sauerstoff und eine rasche Suche nach der Ursache.',
    'EDTA-Blut': 'EDTA = Ethylendiamintetraacetat, ein Gerinnungshemmer im Blutröhrchen (in vielen Kliniken das Blutbild-Röhrchen). Die Zellen bleiben erhalten und können im Ausstrich beurteilt werden.',
    'EKG wegen QT-Zeit': 'EKG = Elektrokardiogramm. Die QT-Zeit zeigt, wie lange die Herzkammern zur Erholung brauchen. Artemether/Lumefantrin kann sie verlängern; dann drohen gefährliche Rhythmusstörungen.',
    'HLA-B*57:01': 'HLA = humanes Leukozyten-Antigen. Dieses erbliche Merkmal wird vor dem HIV-Medikament Abacavir geprüft, weil Träger schwer allergisch reagieren. Mit Malaria hat es nichts zu tun.',
    'TPMT-Aktivität': 'TPMT = Thiopurin-Methyltransferase, ein Enzym, das Azathioprin abbaut. Fehlt es, schädigt Azathioprin das Knochenmark.',
    'Sporozoiten': 'Die Parasitenform, die die Mücke mit dem Speichel überträgt. Sie wandert in Minuten in die Leber.',
    'Prostration': 'Ausgeprägte Schwäche: Der Patient kann ohne Hilfe nicht sitzen, stehen oder gehen. Ein einfaches Zeichen für schwere Malaria.',
    'Glasgow Coma Scale': 'Punktwert für das Bewusstsein von 3 (tiefes Koma) bis 15 (wach und klar). Bewertet werden Augenöffnen, Sprache und Bewegung.',
    'Teilimmunität': 'Unvollständiger Schutz durch viele Infektionen seit der Kindheit. Er mildert die Krankheit, verhindert sie aber nicht und schwindet nach Jahren ohne Kontakt.',
    'Triage': 'Ersteinschätzung durch geschulte Pflegekräfte: Sie legt fest, wie schnell ein Patient ärztlich gesehen werden muss, z. B. mit fünf Dringlichkeitsstufen.'
  },
  flashcards: [
    { q: 'Was ist die gefährlichste Malariaform, und welcher Erreger verursacht sie?', a: 'Malaria tropica durch Plasmodium falciparum.' },
    { q: 'Welche Plasmodien bilden Ruheformen in der Leber (Hypnozoiten)?', a: 'P. vivax und P. ovale.' },
    { q: 'Was ist der Goldstandard der Malariadiagnostik?', a: 'Mikroskopie: dicker Tropfen und dünner Ausstrich (Giemsa).' },
    { q: 'Wie lange ist die Inkubationszeit der Malaria mindestens?', a: 'Ca. 6–7 Tage – Fieber früher nach Ankunft spricht gegen Malaria.' },
    { q: 'Wie behandelt man eine unkomplizierte Malaria tropica?', a: 'Artemether/Lumefantrin über 3 Tage (stationär).' },
    { q: 'Wie behandelt man eine komplizierte Malaria?', a: 'Artesunat i. v. (2,4 mg/kg zu 0, 12, 24 h, dann täglich), danach orale ACT.' },
    { q: 'Womit verhindert man Rückfälle nach Malaria tertiana, und was prüft man vorher?', a: 'Primaquin über 14 Tage; vorher G6PD-Mangel ausschließen.' },
    { q: 'Welche Laborbefunde sind bei Malaria häufig?', a: 'Thrombozytopenie, Hämolysezeichen (LDH ↑, Haptoglobin ↓), Anämie.' },
    { q: 'Ab welcher Parasitämie gilt Malaria als kompliziert?', a: '≥ 5 % befallene Erythrozyten (Hyperparasitämie).' },
    { q: 'Welche Malaria-Chemoprophylaxe muss man nach der Reise nur kurz weiternehmen?', a: 'Atovaquon/Proguanil (bis 7 Tage nach Rückkehr).' },
    { q: 'Wie behandelt man eine Malaria tropica im 1. Trimenon der Schwangerschaft?', a: 'Artemether/Lumefantrin (komplizierte Malaria: Artesunat i. v.); kein Primaquin, kein Doxycyclin.' },
    { q: 'Wie ist die Meldepflicht bei Malaria geregelt?', a: 'Namentlich durch das Labor an das Gesundheitsamt, innerhalb von 24 Stunden (§ 7 Abs. 1 IfSG).' },
    { q: 'Warum ist P. falciparum so gefährlich?', a: 'Er befällt Erythrozyten jeden Alters; befallene Zellen kleben an Gefäßwänden und verstopfen Kapillaren (Gehirn, Niere, Lunge).' },
    { q: 'Was zeigt bei Malaria der dicke Tropfen, was der dünne Ausstrich?', a: 'Dicker Tropfen: Sind Parasiten da (empfindlich)? Dünner Ausstrich: Art und Prozentzahl befallener Zellen.' },
    { q: 'Der Malariatest ist negativ, der Verdacht besteht weiter. Was tun Sie?', a: 'Nach 12–24 Stunden wiederholen, mehrfach.' },
    { q: 'Wie dosiert man Artemether/Lumefantrin beim Erwachsenen mit Malaria tropica?', a: 'Je 4 Tabletten zu Stunde 0, 8, 24, 36, 48 und 60, mit fetthaltigem Essen.' },
    { q: 'Welche Untersuchung machen Sie bei Malaria mit Bewusstseinsstörung sofort am Bett?', a: 'Blutzucker – Hypoglykämie ist häufig und sofort behandelbar.' },
    { q: 'Warum kontrolliert man nach einer Malariatherapie mit Artesunat wochenlang das Hb?', a: 'Verzögerte Hämolyse (PADH) etwa 1–3 Wochen nach der Therapie.' },
    { q: 'Warum gibt man Infusionen bei schwerer Malaria nur vorsichtig?', a: 'Die Kapillaren sind undicht – Gefahr des Lungenödems.' }
  ],
  pruefung: [
    { q: 'Ein 35-jähriger Geschäftsmann kommt zwei Wochen nach Rückkehr aus Ghana mit Fieber, Kopfschmerzen und Durchfall. Wie gehen Sie vor?', a: 'Bei Fieber nach Aufenthalt in Westafrika muss ich bis zum Beweis des Gegenteils von einer Malaria tropica ausgehen. Ich erhebe die Reiseanamnese mit Prophylaxe und Mückenschutz, untersuche auf Bewusstseinsstörung, Ikterus und Splenomegalie und messe die Vitalparameter. Sofort veranlasse ich einen dicken Tropfen und einen dünnen Blutausstrich mit Bestimmung der Parasitämie, dazu Blutbild, Glukose, Nieren- und Leberwerte, LDH, Gerinnung und Laktat. Ist der Befund negativ, wiederhole ich ihn nach 12 bis 24 Stunden. Bestätigt sich eine unkomplizierte Malaria tropica, behandle ich stationär mit Artemether/Lumefantrin; bei Komplikationszeichen verlege ich auf die Intensivstation und gebe Artesunat intravenös. Das Labor meldet den Nachweis namentlich an das Gesundheitsamt.' },
    { q: 'Woran erkennen Sie eine komplizierte Malaria und wie behandeln Sie sie?', a: 'Eine komplizierte Malaria liegt vor bei Bewusstseinsstörung oder Krampfanfällen, respiratorischer Insuffizienz, Schock, akutem Nierenversagen, Hypoglykämie, Azidose, schwerer Anämie, Spontanblutungen, Ikterus oder einer Parasitämie von mindestens fünf Prozent. Diese Patienten gehören auf die Intensivstation. Mittel der Wahl ist Artesunat intravenös 2,4 mg pro Kilogramm zu den Stunden 0, 12 und 24, dann täglich, bis eine orale Therapie möglich ist, die dann als vollständige ACT abgeschlossen wird. Supportiv achte ich auf vorsichtige Flüssigkeitsgabe wegen Lungenödemgefahr, engmaschige Glukosekontrollen und gegebenenfalls Dialyse oder Beatmung. Nach Artesunat kontrolliere ich das Hb über etwa vier Wochen wegen einer verzögerten Hämolyse.' },
    { q: 'Wie beraten Sie eine Reisende vor einer dreiwöchigen Safari in Tansania?', a: 'Tansania ist ein Gebiet mit hohem Malariarisiko, deshalb empfehle ich Expositionsprophylaxe und eine medikamentöse Prophylaxe. Zum Mückenschutz gehören Repellentien mit DEET oder Icaridin, lange helle Kleidung in der Dämmerung und ein imprägniertes Moskitonetz. Als Chemoprophylaxe eignet sich Atovaquon/Proguanil, beginnend ein bis zwei Tage vor der Reise bis sieben Tage danach; Alternativen sind Doxycyclin oder Mefloquin unter Beachtung der Kontraindikationen. Ich erkläre, dass keine Prophylaxe vollständig schützt und jedes Fieber während oder nach der Reise, auch Monate später, sofort ärztlich abgeklärt werden muss, mit Hinweis auf den Tropenaufenthalt.' },
    { q: 'Wie funktioniert der Lebenszyklus der Plasmodien, und was bedeutet er für die Klinik?', a: 'Beim Stich gelangen Sporozoiten in die Leber und vermehren sich dort still. Das erklärt die Inkubationszeit von mindestens sechs bis sieben Tagen. Danach befallen Merozoiten die Erythrozyten, vermehren sich und bringen sie zum Platzen; so entstehen Fieber, Anämie und Ikterus. Plasmodium vivax und ovale lassen Hypnozoiten in der Leber zurück, deshalb gibt es Rückfälle und deshalb brauche ich Primaquin. Bei Plasmodium falciparum kleben befallene Zellen an den Gefäßwänden und verursachen Organversagen.' },
    { q: 'Ein Patient mit gesicherter unkomplizierter Malaria tropica fühlt sich besser und möchte nach Hause. Was sagen Sie?', a: 'Ich erkläre ihm in einfachen Worten, dass sich eine Malaria tropica innerhalb von Stunden verschlechtern kann, auch wenn er sich gerade gut fühlt. Er braucht alle sechs Dosen unter Aufsicht und tägliche Blutkontrollen, bis die Parasiten verschwunden sind. Ich frage nach dem Grund seines Wunsches und suche eine Lösung, zum Beispiel für die Kinderbetreuung. Bleibt er dabei, ziehe ich den Oberarzt hinzu und prüfe, ob er die Risiken versteht. Dann kläre ich über mögliche Folgen bis zum Tod auf, dokumentiere das Gespräch und lasse es unterschreiben. Ich gebe die Medikamente mit und vereinbare eine Kontrolle am nächsten Tag.' },
    { q: 'Welche Differenzialdiagnosen haben Sie bei Fieber nach einer Tropenreise, und wie ordnen Sie sie?', a: 'Zuerst schließe ich die Malaria aus, weil sie häufig, schnell tödlich und gut behandelbar ist. Danach denke ich an Dengue mit Ausschlag, Leukopenie und Thrombozytopenie sowie an Typhus, den ich mit Blutkulturen suche. Schmerzen im rechten Oberbauch lassen mich an einen Amöbenleberabszess denken und einen Ultraschall machen. Häufig sind auch gewöhnliche Infektionen wie Influenza, Pneumonie oder Harnwegsinfekt. Je nach Anamnese ergänze ich eine akute HIV-Infektion, Hepatitis, Rickettsiosen und Leptospirose. Kommt der Patient aus einem Ausbruchsgebiet für hämorrhagisches Fieber, isoliere ich ihn sofort und informiere Oberarzt und Gesundheitsamt.' }
  ],
  mcqs: [
    { q: 'Eine Patientin hat nach Indienreise eine P.-vivax-Malaria. Was gehört zur Therapie?', options: ['Nur Paracetamol, da selbstlimitierend', 'ACT oder Chloroquin, danach Primaquin nach Ausschluss eines G6PD-Mangels', 'Artesunat i. v. bei jeder vivax-Malaria', 'Doxycyclin als Monotherapie'], answer: 1, explain: 'B richtig: Blutstadien mit ACT/Chloroquin behandeln, Hypnozoiten mit Primaquin eliminieren (G6PD-Test vorher). A falsch: ohne Therapie Rezidive/Komplikationen. C falsch: i. v. nur bei komplizierter Malaria. D falsch: Doxycyclin wirkt zu langsam, keine Monotherapie.' },
    { q: 'Ein Patient hat 5 Tage nach seiner ersten Ankunft in Kenia Fieber. Was gilt?', options: ['Malaria ist sehr wahrscheinlich', 'Malaria ist wegen der Mindestinkubation praktisch ausgeschlossen, bei Fieber ab Tag 6–7 aber sofort testen', 'Malaria ist nur bei Fieber alle 48 Stunden möglich', 'Bei korrekter Prophylaxe ist Malaria für immer ausgeschlossen'], answer: 1, explain: 'B richtig: Die Leberphase dauert mindestens 6–7 Tage. A falsch: zu früh, an andere Infektionen denken. C falsch: Tropica hat meist keinen Rhythmus. D falsch: Kein Mittel schützt vollständig. Merkhilfe: Zähle ab Einreise, nicht ab Heimflug.' },
    { q: 'Eine 34-Jährige mit P. falciparum ist verwirrt, Parasitämie 7 %. Welche Therapie?', options: ['Artemether/Lumefantrin oral auf Normalstation', 'Chloroquin oral ambulant', 'Primaquin sofort', 'Artesunat i. v. auf der Intensivstation'], answer: 3, explain: 'D richtig: Verwirrtheit und Parasitämie ab 5 % bedeuten komplizierte Malaria. A falsch: nur bei unkompliziertem Verlauf, die Aufnahme im Darm ist unsicher. B falsch: verbreitete Resistenz und viel zu gefährlich. C falsch: Primaquin wirkt gegen Hypnozoiten, die P. falciparum nicht bildet. Merkhilfe: verwirrt = Vene.' },
    { q: 'Was muss vor einer Malariatherapie mit Primaquin bestimmt werden?', options: ['G6PD-Aktivität', 'HLA-B*57:01', 'TPMT-Aktivität', 'Vitamin B12'], answer: 0, explain: 'A richtig: Bei G6PD-Mangel zerstört Primaquin die Erythrozyten. B falsch: wichtig vor Abacavir bei HIV. C falsch: wichtig vor Azathioprin. D falsch: ohne Bedeutung für Primaquin. Merkhilfe: Primaquin prüft das Enzym.' },
    { q: 'Ein Ghana-Rückkehrer mit 39,8 °C hat einen negativen dicken Tropfen. Wie weiter?', options: ['Entlassung mit Paracetamol', 'Antikörpertest auf Malaria', 'Diagnostik nach 12–24 Stunden wiederholen und Alternativen wie Dengue und Typhus abklären', 'Blind Mefloquin geben'], answer: 2, explain: 'C richtig: Anfangs können wenige Parasiten im Blut sein; ein negativer Test schließt Malaria nicht aus. A falsch: lebensgefährlich, falls der Test zu früh war. B falsch: Antikörper zeigen früheren Kontakt, nicht die akute Krankheit. D falsch: Mefloquin wird zur Therapie nicht mehr empfohlen. Merkhilfe: einmal negativ ist keinmal negativ.' },
    { q: 'Zwei Wochen nach Artesunat kommt eine Patientin blass mit dunklem Urin zurück. Kein Parasit im Blut. Was ist wahrscheinlich?', options: ['Rückfall durch Hypnozoiten', 'Verzögerte Hämolyse nach Artesunat', 'Harnwegsinfekt', 'Eisenmangel'], answer: 1, explain: 'B richtig: Vorgeschädigte Erythrozyten zerfallen 1–3 Wochen später; Hb, LDH und Haptoglobin prüfen. A falsch: P. falciparum bildet keine Hypnozoiten, und Parasiten fehlen. C falsch: erklärt die Blässe nicht. D falsch: entsteht langsam und macht keinen dunklen Urin. Merkhilfe: nach Artesunat vier Wochen das Hb im Blick.' }
  ],
  fall: {
    titel: '„Nur Magen-Darm“ nach dem Familienbesuch in Ghana',
    grund: 'Frau K., 34 Jahre, wird am Freitagabend von ihrem Mann gebracht: seit vier Tagen Fieber und Durchfall, seit heute verwirrt.',
    anamnese: 'Der Mann berichtet, weil Frau K. langsam und falsch antwortet. „Wann hat es begonnen?“ – vor vier Tagen mit Fieber, Kopfschmerzen, Durchfall. „War sie im Ausland?“ – ja, drei Wochen bei der Familie in Ghana, zurück seit zehn Tagen. „Hat sie Tabletten gegen Malaria genommen?“ – nein, sie sei dort aufgewachsen und glaube, geschützt zu sein; sie lebe seit 15 Jahren hier. „War sie beim Arzt?“ – vorgestern, Diagnose Magen-Darm-Infekt. „Ist der Urin dunkel?“ – ja, und wenig. „Ist noch jemand krank?“ – die Kinder waren nicht mit. Keine Vorerkrankungen, keine Dauermedikamente.',
    befunde: 'Temperatur 39,9 °C, Puls 124/min, Blutdruck 98/60 mmHg, Atemfrequenz 26/min, SpO₂ 95 %. Glasgow Coma Scale 13, zeitlich nicht orientiert. Skleren leicht gelb, Bindehäute blass. Kein Ausschlag, keine Nackensteife. Bauch weich, Milz tastbar. Gewicht 60 kg.',
    diagnostik: 'Blutzucker am Bett 48 mg/dl. Dicker Tropfen und Ausstrich nach 50 Minuten: Plasmodium falciparum, Parasitämie 7 %. Hb 9,1 g/dl, Thrombozyten 38/nl, Leukozyten 5,6/nl, LDH 720 U/l, Haptoglobin nicht messbar, Bilirubin 3,4 mg/dl, Kreatinin 1,9 mg/dl, Laktat 4,2 mmol/l. Schwangerschaftstest negativ. EKG: QTc normal. Blutkulturen abgenommen. Schädel-CT unauffällig.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 34 Jahre, vorstellen, die sich mit seit vier Tagen bestehendem Fieber, Durchfall und neu aufgetretener Verwirrtheit vorgestellt hat. Sie kehrte vor zehn Tagen aus Ghana zurück und nahm keine Prophylaxe. In der Untersuchung war sie tachykard, desorientiert und leicht ikterisch, die Milz war tastbar. Im Ausstrich fand sich Plasmodium falciparum mit einer Parasitämie von sieben Prozent. Außerdem bestehen eine Thrombozytopenie, Hämolysezeichen und ein erhöhtes Kreatinin. Es handelt sich um eine komplizierte Malaria tropica. Ich habe Glukose und Artesunat intravenös begonnen und bitte um Übernahme auf die Intensivstation.',
      diagnose: 'Komplizierte Malaria tropica: Bewusstseinsstörung und Parasitämie von 7 %, mit beginnender Nierenschädigung.',
      ddx: 'Bakterielle Meningitis (keine Nackensteife, bei ausbleibender Besserung Liquor); Sepsis bei Typhus (Blutkulturen); Dengue (Ausschlag, Leukopenie fehlen); Gastroenteritis (erklärt Ikterus und Verwirrtheit nicht); virales hämorrhagisches Fieber (kein Ausbruchsgebiet, kein Kontakt).',
      vorgehen: 'Befund → Interpretation: Fieber, Ghana und Verwirrtheit sind eine komplizierte Malaria, bis der Test etwas anderes zeigt. Zuerst ABCDE und Blutzucker: 48 mg/dl kann die Verwirrtheit verstärken, deshalb Glukose sofort. Sie bringen das Blut mit einem Anruf ins Labor. Den Oberarzt rufen Sie schon vor dem Ergebnis an, weil sie bewusstseinsgestört ist. Mit dem positiven Befund beginnt Artesunat noch in der Notaufnahme. Bleibt sie nach dem Zuckerausgleich verwirrt, spricht das für eine zerebrale Malaria. Dokumentiert werden Parasitämie, Uhrzeiten der Dosen, Bewusstsein und Urinmenge. Die Pflege meldet jede Bewusstseinsänderung, SpO₂ unter 92 % und wenig Urin. Das Labor meldet namentlich ans Gesundheitsamt.',
      therapie: 'Glukose 40 %, 40 ml (16 g) i. v. über einen sicher liegenden Zugang, Kontrolle nach 15 Minuten, dann stündlich. Artesunat 2,4 mg/kg = 144 mg i. v. zu Stunde 0, 12 und 24, dann täglich. Vollelektrolytlösung in kleinen Portionen, danach jeweils Atmung prüfen. Paracetamol 1 g bis zu viermal täglich; keine NSAR wegen Niere und Thrombozyten. Ceftriaxon 2 g i. v., bis die Blutkulturen negativ sind. Verlauf: An Tag 2 ist sie wach, Parasitämie 0,4 %. Ab Tag 3 Artemether/Lumefantrin, je 4 Tabletten in sechs Gaben mit Essen. Entlassung an Tag 7. Arztbrief: Hb, LDH und Kreatinin wöchentlich über vier Wochen; vor der nächsten Reise Beratung und Prophylaxe, denn die frühere Teilimmunität schützt nicht mehr.'
    }
  }
});
