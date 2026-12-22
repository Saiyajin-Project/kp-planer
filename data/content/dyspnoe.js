STUDY_CONTENT.add({
  units: ['dyspnoe'],
  title: 'Leitsymptom Dyspnoe',
  verified: '2026-12-22',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (DGP, AWMF 020-021, 2021)',
    'ESC-Leitlinie Akute und chronische Herzinsuffizienz (ESC 2021, fokussiertes Update 2023)',
    'ESC-Leitlinie Herzinsuffizienz (ESC 2026) – neue Begriffe und Einteilung',
    'ESC-Leitlinie Akute Lungenembolie (ESC/ERS 2019)',
    'Nationale VersorgungsLeitlinie COPD (NVL, 2. Auflage 2021)',
    'S3-Leitlinie Nichtinvasive Beatmung bei akuter respiratorischer Insuffizienz (DGP, AWMF 020-004, 2015)',
    'S2k-Leitlinie Akuttherapie und Management der Anaphylaxie (AWMF 061-025, 2021)',
    'S3-Leitlinie Palliativmedizin für Patienten mit einer nicht heilbaren Krebserkrankung (AWMF 128-001OL, 2020)'
  ],
  sources: ['Lernkarten S. 366–368', '444 S. 153–157 (Tabellen akute/chronische Dyspnoe, handschriftliche Merkschemata)'],
  lecture: [
    { h: '1. Einführung', html: `<p><b>Dyspnoe</b> heißt Atemnot oder Luftnot. Es ist das <b>Gefühl</b> des Patienten, schwer oder nicht genug Luft zu bekommen. Dyspnoe ist also keine Diagnose, sondern ein Leitsymptom: ein Hauptbeschwerdebild, hinter dem viele Krankheiten stehen können. Ihre Aufgabe ist, die gefährliche Ursache schnell zu finden und den Patienten währenddessen zu stabilisieren.</p>
<p>Unterscheiden Sie das Gefühl von dem, was Sie messen. <b>Tachypnoe</b> ist eine zu schnelle Atmung (über 20 Atemzüge pro Minute). <b>Hypoxämie</b> ist zu wenig Sauerstoff im Blut. Ein Patient kann starke Luftnot haben und eine normale Sättigung (Lungenembolie, Anämie, Panik) – oder kaum Luftnot trotz schlechter Sättigung.</p>
<p class="kt"><b>Merke:</b> Dyspnoe ist ein Gefühl, Tachypnoe und Hypoxämie sind Messwerte; das eine kann ohne das andere vorkommen.</p>
<p><b>Warum so wichtig?</b> Luftnot gehört zu den häufigsten Gründen, in die Notaufnahme zu kommen, und ist ein Lieblingsfall in der Prüfung. Man teilt nach der Zeit ein, weil das die Dringlichkeit und die Liste der Ursachen bestimmt:</p>
<table><tr><th>Form</th><th>Zeit</th><th>Typische Ursachen</th></tr>
<tr><td>akut</td><td>Minuten bis Tage</td><td>Lungenödem, Lungenembolie, Pneumothorax, Asthmaanfall, Pneumonie, Infarkt, Anaphylaxie</td></tr>
<tr><td>chronisch</td><td>Wochen bis Monate (meist über 4 Wochen)</td><td>Herzinsuffizienz, COPD, Asthma, Lungenfibrose, Anämie, Trainingsmangel</td></tr>
<tr><td>akut auf chronisch</td><td>bekannte Krankheit, plötzlich schlechter</td><td>COPD-Exazerbation, dekompensierte Herzinsuffizienz – oder eine neue zweite Ursache</td></tr></table>
<p class="kt"><b>Merke:</b> Zuerst fragen: akut, chronisch oder akut auf chronisch? Akute Dyspnoe ist ein Notfall, bis das Gegenteil feststeht.</p>` },
    { h: '2. Grundlagen', html: `<p>Damit Sauerstoff im Gewebe ankommt, müssen vier Stationen funktionieren. Wer sie der Reihe nach durchgeht, vergisst keine Ursache.</p>
<table><tr><th>Station</th><th>Aufgabe</th><th>Störung (Beispiele)</th></tr>
<tr><td>1. Atemwege und Atempumpe</td><td>Luft hinein und hinaus bewegen (Ventilation)</td><td>Fremdkörper, Asthma, COPD, Muskelschwäche, Pneumothorax</td></tr>
<tr><td>2. Lungenbläschen</td><td>Sauerstoff ins Blut, Kohlendioxid heraus (Gasaustausch)</td><td>Pneumonie, Lungenödem, Lungenfibrose</td></tr>
<tr><td>3. Kreislauf</td><td>Blut durch die Lunge und zum Gewebe pumpen (Perfusion)</td><td>Lungenembolie, Herzinsuffizienz, Tamponade</td></tr>
<tr><td>4. Blut und Gewebe</td><td>Sauerstoff binden und verbrauchen</td><td>Anämie, Kohlenmonoxid, Azidose, Sepsis</td></tr></table>
<p class="kt"><b>Merke:</b> Luftweg – Lungenbläschen – Kreislauf – Blut: Mit diesen vier Stationen leiten Sie jede Ursache ab.</p>
<p><b>Die zwei Formen des Lungenversagens</b> erkennen Sie in der Blutgasanalyse. Bei <b>Typ 1</b> (Oxygenierungsstörung) ist nur der Sauerstoff niedrig: Das Blut fließt an schlecht belüfteten Bläschen vorbei, Kohlendioxid wird durch schnelles Atmen noch abgegeben. Bei <b>Typ 2</b> (Ventilationsstörung, Pumpversagen) ist zusätzlich das Kohlendioxid erhöht, weil zu wenig Luft bewegt wird. Das ist der gefährlichere Zustand: Der Patient erschöpft sich, wird schläfrig und das Blut wird sauer (Einzelheiten → Thema Blutgasanalyse und Lungenfunktion).</p>
<p class="kt"><b>Merke:</b> Nur Sauerstoff niedrig = Lunge krank; Kohlendioxid zusätzlich hoch = Atempumpe versagt, an Beatmung denken.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Wie entsteht das Gefühl Luftnot?</b> Das Atemzentrum im Hirnstamm vergleicht ständig, wie viel Luft gebraucht wird und wie viel ankommt. Es bekommt Meldungen von drei Seiten: <b>1.</b> Chemorezeptoren melden viel Kohlendioxid, viel Säure oder wenig Sauerstoff. <b>2.</b> Muskeln und Brustwand melden hohe Atemarbeit. <b>3.</b> Sensoren in der Lunge melden Wasser, Entzündung oder Dehnung. Passt der Aufwand nicht zum Ergebnis, entsteht Atemnot. Angst verstärkt sie, und Atemnot macht Angst: ein Teufelskreis, den ruhiges Auftreten durchbricht.</p>
<p class="kt"><b>Merke:</b> Atemnot = Missverhältnis zwischen Atembedarf und dem, was die Atmung leistet; Angst verstärkt sie.</p>
<p><b>Fünf Mechanismen, die Sie erklären können müssen:</b></p>
<table><tr><th>Krankheit</th><th>Was im Körper passiert</th><th>Daraus folgt der Befund</th></tr>
<tr><td>Lungenödem</td><td>linkes Herz schwach oder Druck zu hoch → Stau in den Lungenvenen → Wasser in den Bläschen</td><td>feuchte Rasselgeräusche, schlechter im Liegen</td></tr>
<tr><td>Lungenembolie</td><td>Gerinnsel verstopft Lungenarterie → belüftete Bläschen ohne Blut, rechtes Herz überlastet</td><td>Luftnot bei <b>freier</b> Lunge, schneller Puls</td></tr>
<tr><td>Asthma, COPD</td><td>Bronchien eng → Luft kommt vor allem schlecht heraus</td><td>Giemen, lange Ausatmung, Überblähung</td></tr>
<tr><td>Pneumothorax</td><td>Luft im Pleuraspalt → Unterdruck weg → Lunge fällt zusammen</td><td>Atemgeräusch einseitig leise, Klopfschall hypersonor</td></tr>
<tr><td>Azidose</td><td>Körper atmet Säure als Kohlendioxid ab</td><td>tiefe, regelmäßige Atmung bei freier Lunge und guter Sättigung</td></tr></table>
<p><b>Warum schlechter im Liegen (Orthopnoe)?</b> Im Liegen fließt Blut aus den Beinen zurück zum Herzen. Ein schwaches linkes Herz kann die Mehrmenge nicht weiterpumpen, sie staut sich in die Lunge. Im Sitzen sinkt der Rückfluss, deshalb schlafen die Patienten mit mehreren Kissen.</p>
<p class="kt"><b>Merke:</b> Luftnot im Liegen, die im Sitzen besser wird, spricht für Stau aus dem linken Herzen.</p>` },
    { h: '4. Klinik', html: `<p><b>Wie schwer ist die Atemnot?</b> Das sehen Sie von der Tür aus, bevor Sie ein Gerät anschließen: Kann der Patient einen ganzen Satz sprechen? Sitzt er aufrecht und stützt die Arme ab? Ziehen sich die Räume zwischen den Rippen ein? Ist er blau, grau oder schweißig?</p>
<table><tr><th>Warnzeichen</th><th>Warum gefährlich</th></tr>
<tr><td>spricht nur einzelne Wörter</td><td>Luft reicht nicht mehr für einen Satz</td></tr>
<tr><td>Atemfrequenz über 25–30/min oder unter 10/min</td><td>hohe Atemarbeit bzw. drohender Atemstillstand</td></tr>
<tr><td>Stille Lunge (kaum Atemgeräusch)</td><td>es strömt fast keine Luft mehr – schlimmer als lautes Giemen</td></tr>
<tr><td>Schläfrigkeit, Verwirrtheit</td><td>Kohlendioxid steigt oder Sauerstoffmangel im Gehirn</td></tr>
<tr><td>paradoxe Atmung (Bauch zieht sich beim Einatmen ein)</td><td>Zwerchfell ist erschöpft oder gelähmt</td></tr>
<tr><td>Zyanose, Blutdruck unter 90 mmHg systolisch</td><td>Sauerstoffmangel, Schock</td></tr></table>
<p class="kt"><b>Merke:</b> Einzelne Wörter, stille Lunge, Schläfrigkeit oder niedriger Blutdruck = sofort Hilfe holen.</p>
<p><b>Chronische Luftnot</b> misst man an der Belastung. Bei Herzkranken nimmt man die NYHA-Klassen I–IV, bei Lungenkranken die mMRC-Skala:</p>
<table><tr><th>mMRC</th><th>Atemnot …</th></tr>
<tr><td>0</td><td>nur bei starker Anstrengung</td></tr>
<tr><td>1</td><td>bei schnellem Gehen oder leichtem Anstieg</td></tr>
<tr><td>2</td><td>geht in der Ebene langsamer als Gleichaltrige oder muss Pausen machen</td></tr>
<tr><td>3</td><td>muss nach etwa 100 Metern stehen bleiben</td></tr>
<tr><td>4</td><td>beim An- und Ausziehen, verlässt das Haus nicht</td></tr></table>
<p class="kt"><b>Merke:</b> NYHA für das Herz, mMRC für die Lunge; immer in Alltagsbeispielen dokumentieren („ein Stockwerk mit Pause“).</p>` },
    { h: '5. Anamnese', html: `<p>Bei schwerer Luftnot stellen Sie zuerst kurze Ja/Nein-Fragen und behandeln gleichzeitig. Die ausführliche Anamnese folgt, wenn der Patient wieder sprechen kann. Fragen Sie Angehörige und den Rettungsdienst. Die wichtigste Frage ist die nach dem <b>Beginn</b>.</p>
<table><tr><th>Beginn</th><th>Denken Sie an</th></tr>
<tr><td>Sekunden bis Minuten</td><td>Lungenembolie, Pneumothorax, Fremdkörper, Anaphylaxie, Rhythmusstörung, Infarkt</td></tr>
<tr><td>Stunden</td><td>Lungenödem, Asthmaanfall, Azidose</td></tr>
<tr><td>Tage</td><td>Pneumonie, COPD-Exazerbation, Pleuraerguss, dekompensierte Herzinsuffizienz</td></tr>
<tr><td>Wochen bis Monate</td><td>Herzinsuffizienz, COPD, Lungenfibrose, Tumor, Anämie</td></tr></table>
<p class="kt"><b>Merke:</b> Schlagartiger Beginn = Verschluss oder Riss (Embolie, Pneumothorax, Fremdkörper), bis er ausgeschlossen ist.</p>
<table><tr><th>Thema</th><th>Wörtliche Frage</th><th>Bedeutung der Antwort</th></tr>
<tr><td>Beginn</td><td>„Seit wann bekommen Sie schlecht Luft? Kam es plötzlich oder langsam? Was haben Sie gerade gemacht?“</td><td>siehe Tabelle oben; beim Essen → Fremdkörper</td></tr>
<tr><td>Belastung</td><td>„Wie viele Stockwerke schaffen Sie ohne Pause? Und vor einem halben Jahr?“</td><td>Schweregrad und Verlauf</td></tr>
<tr><td>Lage</td><td>„Mit wie vielen Kissen schlafen Sie? Wachen Sie nachts auf und müssen sich aufsetzen?“</td><td>Orthopnoe, nächtliche Atemnot → Herz; Husten gegen Morgen → Asthma</td></tr>
<tr><td>Schmerz</td><td>„Tut etwas in der Brust weh? Beim Einatmen stärker? Oder drückt es und strahlt aus?“</td><td>atemabhängig → Embolie, Pleura, Pneumothorax; Druck → Koronarsyndrom</td></tr>
<tr><td>Husten</td><td>„Husten Sie? Kommt etwas heraus – welche Farbe? Blut?“</td><td>eitrig → Pneumonie; rosa-schaumig → Lungenödem; Blut → Embolie, Tumor</td></tr>
<tr><td>Fieber</td><td>„Hatten Sie Fieber oder Schüttelfrost?“</td><td>Pneumonie, Sepsis</td></tr>
<tr><td>Thrombose</td><td>„Ist ein Bein dicker oder schmerzhaft? Operation, Gips, lange Reise, Pille, Krebs, frühere Thrombose?“</td><td>Lungenembolie</td></tr>
<tr><td>Allergie</td><td>„Haben Sie etwas Neues gegessen oder eingenommen? Ein Insektenstich? Juckt es, schwillt etwas an?“</td><td>Anaphylaxie, Angioödem</td></tr>
<tr><td>Vorgeschichte</td><td>„Haben Sie eine Herz- oder Lungenkrankheit? Rauchen Sie – wie viel, seit wann? Womit arbeiten Sie?“</td><td>COPD, Herzinsuffizienz, Asbestose</td></tr>
<tr><td>Medikamente</td><td>„Welche Tabletten nehmen Sie? Haben Sie welche weggelassen? Seit wann den Blutdrucksenker?“</td><td>Diuretikum vergessen; ACE-Hemmer → Angioödem; Betablocker → Asthma; Ticagrelor macht selbst Luftnot</td></tr></table>
<p class="kt"><b>Merke:</b> Beginn, Belastung, Lage, Schmerz, Husten, Fieber, Beine, Allergie, Vorerkrankung, Medikamente – in dieser Reihenfolge fragen.</p>
<p><b>Patientensprache:</b> Sagen Sie „Luftnot“ statt „Dyspnoe“ und „Blutgerinnsel in der Lunge“ statt „Lungenembolie“. Beruhigen Sie: „Ich bleibe bei Ihnen. Sie bekommen jetzt Sauerstoff, und wir finden die Ursache.“</p>
<p class="kt"><b>Merke:</b> Ruhig sprechen und beim Patienten bleiben ist Teil der Behandlung, weil Angst die Luftnot verstärkt.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Schritt 1 – ABCDE in den ersten zwei Minuten.</b> Das Schema behandelt zuerst, was am schnellsten tötet. Finden Sie ein Problem, wird es sofort behandelt, erst dann geht es weiter.</p>
<table><tr><th>Buchstabe</th><th>Was Sie prüfen</th><th>Was Sie tun</th></tr>
<tr><td>A – Atemweg</td><td>Spricht der Patient? Stridor? Zunge geschwollen? Fremdkörper?</td><td>Atemweg freimachen, Anästhesie rufen</td></tr>
<tr><td>B – Atmung</td><td>Atemfrequenz <b>selbst zählen</b>, SpO₂, beide Seiten abhören und beklopfen</td><td>aufsetzen, Sauerstoff nach Ziel, Spannungspneumothorax entlasten</td></tr>
<tr><td>C – Kreislauf</td><td>Puls, Blutdruck, Halsvenen, Haut, Rekapillarisierungszeit</td><td>Zugang, Monitor, EKG</td></tr>
<tr><td>D – Bewusstsein</td><td>wach? verwirrt? Blutzucker</td><td>bei Schläfrigkeit: Blutgasanalyse sofort</td></tr>
<tr><td>E – Entkleiden</td><td>Beine, Ausschlag, Fieber, Verletzungen</td><td>Wärme erhalten</td></tr></table>
<p class="kt"><b>Merke:</b> Erst ABCDE und stabilisieren, dann die ausführliche Untersuchung.</p>
<p><b>Schritt 2 – gezielt untersuchen.</b> Inspektion, Palpation, Perkussion, Auskultation: immer im Seitenvergleich, am sitzenden Patienten, von oben nach unten.</p>
<table><tr><th>Atemgeräusch</th><th>Klopfschall</th><th>Zusatzbefund</th><th>Spricht für</th></tr>
<tr><td>beidseits feinblasig-feuchtes Rasseln unten</td><td>normal oder unten gedämpft</td><td>gestaute Halsvenen, Ödeme, 3. Herzton</td><td>Lungenödem, Herzinsuffizienz</td></tr>
<tr><td>Giemen, lange Ausatmung</td><td>hypersonor</td><td>Fassthorax, Lippenbremse</td><td>Asthma, COPD</td></tr>
<tr><td>einseitig Rasseln oder Bronchialatmen</td><td>gedämpft</td><td>Fieber, Stimmfremitus verstärkt</td><td>Pneumonie</td></tr>
<tr><td>einseitig leise oder fehlend</td><td>hypersonor</td><td>plötzlicher Schmerz</td><td>Pneumothorax</td></tr>
<tr><td>einseitig leise unten</td><td>gedämpft</td><td>Stimmfremitus abgeschwächt</td><td>Pleuraerguss</td></tr>
<tr><td>Knistern am Ende der Einatmung</td><td>normal</td><td>Trommelschlägelfinger</td><td>Lungenfibrose</td></tr>
<tr><td>völlig frei</td><td>normal</td><td>schneller Puls, dickes Bein</td><td>Lungenembolie; auch Anämie, Azidose</td></tr></table>
<p class="kt"><b>Merke:</b> Einseitig leise: hypersonor = Luft, gedämpft = Flüssigkeit. Luftnot bei freier Lunge = an Embolie denken.</p>
<p><b>Stridor oder Giemen?</b> Ein <b>inspiratorischer Stridor</b> ist ein ziehendes Geräusch beim Einatmen, oft ohne Stethoskop hörbar. Die Enge liegt über dem Brustkorb (Kehlkopf, obere Luftröhre), denn dort zieht der Sog beim Einatmen die Wände zusammen. <b>Giemen</b> entsteht beim Ausatmen in engen Bronchien. <b>Nie</b> mit dem Spatel in den Rachen gehen, wenn eine Epiglottitis möglich ist (hohes Fieber, Speichelfluss, kloßige Sprache): Der Reiz kann den Atemweg ganz verschließen.</p>
<p><b>Schritt 3 – Beine und Hals:</b> Beide Unterschenkel messen (Umfangsdifferenz über 3 cm spricht für Thrombose), Ödeme eindrücken, Halsvenen bei 45 Grad Oberkörperhochlage ansehen. Ein <b>Pulsus paradoxus</b> (systolischer Druck fällt beim Einatmen um mehr als 10 mmHg) kommt bei Tamponade und schwerem Asthma vor.</p>
<p class="kt"><b>Merke:</b> Stridor beim Einatmen = obere Atemwege; Giemen beim Ausatmen = Bronchien.</p>` },
    { h: '7. Diagnostik', html: `<p>In der Notaufnahme laufen Untersuchung, Behandlung und Diagnostik gleichzeitig. Die Reihenfolge richtet sich danach, was am Bett sofort möglich ist.</p>
<table><tr><th>Untersuchung</th><th>Wann und wer</th><th>Was Sie erwarten und was daraus folgt</th></tr>
<tr><td>Pulsoxymetrie</td><td>sofort, Pflege</td><td>unter 92 % → Sauerstoff; falsch hoch bei Kohlenmonoxid, unzuverlässig bei kalten Fingern und Nagellack</td></tr>
<tr><td>12-Kanal-EKG</td><td>in 10 Minuten</td><td>ST-Hebung → Herzkatheter; Vorhofflimmern; Rechtsherzbelastung → Embolie</td></tr>
<tr><td>Blutgasanalyse (BGA)</td><td>bei schwerer Luftnot, SpO₂ unter 92 %, Schläfrigkeit, COPD</td><td>Sauerstoff, Kohlendioxid, pH, Laktat, oft auch Hämoglobin in 2 Minuten; Sauerstoffmenge dazuschreiben</td></tr>
<tr><td>Labor</td><td>mit dem Zugang</td><td>Blutbild, CRP, Elektrolyte, Kreatinin, Glukose, Troponin, NT-proBNP; D-Dimer nur gezielt</td></tr>
<tr><td>Notfallsonographie</td><td>am Bett, erfahrener Arzt</td><td>B-Linien, Erguss, fehlendes Lungengleiten, Perikarderguss, großes rechtes Herz, Beinvenen</td></tr>
<tr><td>Röntgen-Thorax</td><td>wenn stabil; instabil im Bett</td><td>Stauung, Infiltrat, Erguss, Pneumothorax; bei Embolie oft normal</td></tr>
<tr><td>CT-Angiographie</td><td>bei Verdacht auf Embolie</td><td>vorher: Kontrastmittelallergie, Kreatinin, Schilddrüse, Schwangerschaft klären – beim Instabilen nicht deshalb verzögern</td></tr></table>
<p class="kt"><b>Merke:</b> Sättigung, EKG, Blutgas, Labor, Sonographie, Röntgen; ein Spannungspneumothorax wird klinisch erkannt und nicht erst geröntgt.</p>
<p><b>Drei Laborwerte richtig benutzen:</b> <b>NT-proBNP</b> steigt, wenn das Herz gedehnt wird. Unter 300 pg/ml ist eine akute Herzinsuffizienz unwahrscheinlich; erhöht ist es auch im Alter, bei Nierenschwäche, Vorhofflimmern und Embolie, also beweist ein hoher Wert nichts allein. <b>D-Dimer</b> ist nur sinnvoll, wenn die Embolie nach dem Wells-Score <b>nicht</b> wahrscheinlich ist: Ein negativer Wert schließt sie dann aus. Über 50 Jahren gilt als Grenze Alter × 10 µg/l. Bei hoher Wahrscheinlichkeit geht es direkt ins CT. <b>Troponin</b> zeigt Schaden am Herzmuskel, auch bei Embolie, und wird nach der Zeitvorgabe des Labors wiederholt.</p>
<p class="kt"><b>Merke:</b> NT-proBNP und D-Dimer sind Ausschlusstests: niedrig hilft, hoch beweist nichts.</p>
<p><b>Blutgas in drei Fragen lesen:</b> 1. Ist der Sauerstoff niedrig (pO₂ unter 60 mmHg)? 2. Ist das Kohlendioxid hoch (pCO₂ über 45 mmHg)? 3. Ist das Blut sauer (pH unter 7,35)? Vorsicht bei Asthma: Der Patient atmet schnell, das pCO₂ müsste niedrig sein. Ein <b>normales</b> pCO₂ im schweren Anfall bedeutet, dass er erschöpft.</p>
<p class="kt"><b>Merke:</b> Normales Kohlendioxid beim schweren Asthmaanfall ist ein Alarmzeichen, keine Entwarnung.</p>
<p><b>Chronische Dyspnoe abklären:</b> Meist reicht am Anfang ein kleines Paket: Blutbild (Anämie), TSH, NT-proBNP, EKG, Röntgen-Thorax, Spirometrie und Echokardiographie. Unklare Fälle: Bodyplethysmographie mit Diffusionskapazität, hochauflösendes CT (Lungenfibrose), Ventilations-Perfusions-Szintigraphie (alte Embolien), Spiroergometrie (zeigt, ob Herz, Lunge oder Trainingsmangel begrenzt). NT-proBNP unter 125 pg/ml macht eine chronische Herzinsuffizienz unwahrscheinlich.</p>
<p class="kt"><b>Merke:</b> Chronisch: Blutbild, NT-proBNP, EKG, Röntgen, Spirometrie, Echo klären die meisten Fälle.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Ordnen Sie Ihre Antwort nach Gruppen. So zeigen Sie Struktur und vergessen nichts: <b>Herz, Lunge, obere Atemwege, Stoffwechsel und Blut, Nerven und Muskeln, Psyche, Sonstige</b> (Sepsis, Vergiftung, Anaphylaxie).</p>
<table class="mix"><tr><th>Krankheit</th><th>Unterscheidendes Merkmal</th><th>Test, der entscheidet</th></tr>
<tr><td><b>Lungenödem</b></td><td>schlechter im Liegen, feuchtes Rasseln beidseits, Ödeme</td><td>B-Linien, Röntgen, NT-proBNP, Echo</td></tr>
<tr><td><b>Akutes Koronarsyndrom</b></td><td>Druck in der Brust, Schweiß, Übelkeit; bei Älteren und Diabetikern oft nur Luftnot</td><td>EKG, Troponin im Verlauf</td></tr>
<tr><td><b>Perikardtamponade</b></td><td>niedriger Blutdruck, gestaute Halsvenen, leise Herztöne, Lunge frei</td><td>Echo</td></tr>
<tr><td><b>Lungenembolie</b></td><td>plötzlich, Lunge frei, Puls schnell, Thromboserisiko</td><td>Wells-Score, D-Dimer, CT-Angiographie</td></tr>
<tr><td><b>Pneumothorax</b></td><td>plötzlich, einseitig leise und hypersonor</td><td>Sonographie, Röntgen; bei Spannung klinisch</td></tr>
<tr><td><b>Asthmaanfall</b></td><td>jung, anfallsartig, Allergie, Giemen, zwischen den Anfällen frei</td><td>Peak-Flow, Besserung auf Salbutamol</td></tr>
<tr><td><b>COPD-Exazerbation</b></td><td>Raucher, dauernde Beschwerden, mehr und eitriger Auswurf</td><td>Blutgasanalyse; Spirometrie später</td></tr>
<tr><td><b>Pneumonie</b></td><td>Fieber, einseitiges Rasseln, Tage</td><td>CRP, Röntgen</td></tr>
<tr><td><b>Anaphylaxie</b></td><td>Minuten nach Auslöser, Quaddeln, niedriger Blutdruck, Giemen oder Stridor</td><td>klinische Diagnose, sofort behandeln</td></tr>
<tr><td><b>Azidose (Kussmaul-Atmung)</b></td><td>tief und regelmäßig, Lunge frei, Sättigung gut, Acetongeruch</td><td>Blutgas, Glukose, Ketone, Laktat</td></tr>
<tr><td><b>Anämie</b></td><td>blass, müde, nur bei Belastung, Sättigung normal</td><td>Hämoglobin</td></tr>
<tr><td><b>Psychogene Hyperventilation</b></td><td>Kribbeln um den Mund und in den Händen, Angst, Sättigung 98–100 %</td><td>Blutgas: pCO₂ niedrig; Ausschlussdiagnose</td></tr></table>
<p class="kt"><b>Merke:</b> Psychogen ist immer die letzte Diagnose – vorher Embolie, Herz, Asthma und Azidose ausschließen.</p>
<p><b>Herz oder Lunge?</b> Ältere Patienten haben oft beides. Auch ein gestautes Herz kann Giemen machen, weil die Bronchialschleimhaut anschwillt (früher „Asthma cardiale“). Neu aufgetretenes „Asthma“ mit 75 Jahren ist deshalb eher eine Herzinsuffizienz. Entscheidend sind Lage, Halsvenen, Ödeme, NT-proBNP und die Sonographie der Lunge.</p>
<p class="kt"><b>Merke:</b> Erstes Giemen im hohen Alter: zuerst an das Herz denken.</p>
<p><b>Seltenere Ursachen, die Prüfer gern hören:</b> pulmonale Hypertonie (Luftnot ohne erklärenden Lungenbefund, Echo), Mukoviszidose (junge Patienten mit zähem Auswurf, Schweißtest), Myasthenia gravis und Guillain-Barré-Syndrom (Muskelschwäche; Vitalkapazität messen, denn die Sättigung fällt erst spät), beidseitige Zwerchfellparese (Luftnot sofort beim Hinlegen), Hämatothorax nach Unfall, Kohlenmonoxidvergiftung (mehrere Personen im Haus mit Kopfschmerz). Der früher übliche Edrophonium-Test („Tensilon-Test“, in 444 genannt) bei Myasthenie wird kaum noch gemacht; man bestimmt Antikörper gegen Acetylcholinrezeptoren und misst elektrophysiologisch.</p>
<p class="kt"><b>Merke:</b> Bei Muskelschwäche die Vitalkapazität messen – eine gute Sättigung täuscht.</p>` },
    { h: '9. Therapie', html: `<p><b>Sofortmaßnahmen für alle:</b> 1. Oberkörper hoch, Beine tief (bei Schock flach). 2. Sauerstoff, wenn die Sättigung zu niedrig ist. 3. Monitor (EKG, Blutdruck, SpO₂). 4. Venöser Zugang mit Blutentnahme. 5. Beruhigen. 6. Früh Hilfe holen.</p>
<p><b>Sauerstoff ist ein Medikament</b> mit Zielbereich und Nebenwirkung:</p>
<table><tr><th>Patient</th><th>Beginnen, wenn</th><th>Ziel-SpO₂</th></tr>
<tr><td>ohne Risiko für hohes Kohlendioxid</td><td>SpO₂ unter 92 %</td><td>92–96 %</td></tr>
<tr><td>mit Risiko (COPD, starkes Übergewicht mit Hypoventilation, Muskelkrankheit)</td><td>SpO₂ unter 88 %</td><td>88–92 %</td></tr>
<tr><td>Kohlenmonoxidvergiftung</td><td>immer, auch bei „100 %“</td><td>100 % Sauerstoff über dichte Maske, Zielsättigung gilt nicht</td></tr></table>
<p>Geräte: Nasenbrille 1–6 l/min, einfache Maske 5–10 l/min, Maske mit Reservoir 10–15 l/min. Bei COPD beginnt man mit 1–2 l/min über die Nasenbrille oder mit einer Venturi-Maske und kontrolliert die Blutgase nach 30–60 Minuten.</p>
<p><b>Warum schadet zu viel Sauerstoff bei COPD?</b> Er öffnet Gefäße in schlecht belüfteten Lungenteilen, das Blut fließt dorthin und gibt Kohlendioxid schlechter ab; zusätzlich sinkt der Atemantrieb. Das Kohlendioxid steigt, der Patient wird schläfrig (CO₂-Narkose). <b>Aber:</b> Sauerstoffmangel tötet schneller. Bei lebensbedrohlicher Hypoxämie wird Sauerstoff nie verweigert, sondern gegeben und eng kontrolliert.</p>
<p class="kt"><b>Merke:</b> Ziel 92–96 %, bei COPD 88–92 %; nie Sauerstoff vorenthalten, sondern steuern und Blutgas kontrollieren.</p>
<p><b>Dann die Ursache behandeln.</b> Die Tabelle nennt den ersten Schritt; Einzelheiten stehen in den jeweiligen Themen.</p>
<table><tr><th>Ursache</th><th>Erste Behandlung (Erwachsene)</th><th>Vorsicht, Überwachung</th></tr>
<tr><td>Lungenödem</td><td>Furosemid 20–40 mg i.v. (bei Dauertherapie mindestens die orale Tagesdosis), Glyceroltrinitrat bei systolisch über 110 mmHg, früh CPAP</td><td>kein Nitrat bei Aortenstenose oder nach Sildenafil; Kalium, Ausscheidung, Blutdruck</td></tr>
<tr><td>Asthmaanfall</td><td>Salbutamol 2–4 Hübe (je 100 µg) über Spacer alle 10–20 min oder vernebelt, bei schwerem Anfall plus Ipratropium 0,5 mg; Prednisolon 50–100 mg</td><td>keine Beruhigungsmittel; Zittern, Tachykardie, Kalium sinkt</td></tr>
<tr><td>COPD-Exazerbation</td><td>Salbutamol plus Ipratropium, Prednisolon 40 mg/d für 5 Tage, Antibiotikum bei eitrigem Auswurf</td><td>pH ≤ 7,35 mit hohem pCO₂ → nichtinvasive Beatmung; Blutzucker</td></tr>
<tr><td>Lungenembolie</td><td>Antikoagulation schon bei hohem Verdacht: stabil z. B. niedermolekulares Heparin oder Apixaban/Rivaroxaban, instabil unfraktioniertes Heparin 80 IE/kg i.v. und Lyse</td><td>Blutungsrisiko, Nierenfunktion; Lyse nur mit Oberarzt</td></tr>
<tr><td>Spannungspneumothorax</td><td>sofort entlasten: 2. ICR medioklavikular oder 4.–5. ICR vordere Axillarlinie, danach Thoraxdrainage</td><td>nicht auf Röntgen warten</td></tr>
<tr><td>Anaphylaxie</td><td>Adrenalin 0,5 mg i.m. in den Oberschenkel außen, nach 5–10 min wiederholbar; Volumen, Sauerstoff</td><td>Antihistaminikum und Kortison erst danach</td></tr>
<tr><td>Pneumonie</td><td>Antibiotikum nach Schweregrad, bei Sepsis innerhalb einer Stunde</td><td>vorher Blutkulturen, Allergie erfragen</td></tr>
<tr><td>Fremdkörper</td><td>husten lassen; hustet er nicht wirksam: 5 Rückenschläge, dann 5 Oberbauchkompressionen im Wechsel; bewusstlos → Reanimation</td><td>unter 1 Jahr Brustkorb- statt Bauchkompressionen; nach Oberbauchkompression auf innere Verletzungen untersuchen</td></tr></table>
<p class="kt"><b>Merke:</b> Ödem: Furosemid, Nitrat, CPAP. Bronchien: Salbutamol, Ipratropium, Prednisolon. Anaphylaxie: Adrenalin i.m. Spannung: sofort entlasten.</p>
<p><b>Nichtinvasive Beatmung (NIV)</b> bedeutet Atemhilfe über eine dicht sitzende Maske, ohne Schlauch in der Luftröhre. <b>CPAP</b> gibt dauernden Druck und hilft beim Lungenödem; <b>NIV mit Druckunterstützung</b> nimmt zusätzlich Atemarbeit ab und hilft bei hohem Kohlendioxid. Nicht geeignet bei Atemstillstand, verlegtem Atemweg, fehlenden Schutzreflexen oder massivem Erbrechen; dann Intubation. Nach 1–2 Stunden muss sich etwas bessern, sonst wird neu entschieden.</p>
<p class="kt"><b>Merke:</b> CPAP für Sauerstoff und Herz, Druckunterstützung für hohes Kohlendioxid; Erfolg nach 1–2 Stunden prüfen.</p>
<p><b>Psychogene Hyperventilation:</b> beruhigen, langsam ausatmen lassen („vier Sekunden ein, sechs Sekunden aus“). Rückatmung in eine Tüte empfiehlt man nicht mehr: Liegt doch eine Embolie oder ein Infarkt vor, sinkt der Sauerstoff gefährlich.</p>
<p><b>Unheilbar Kranke:</b> Bleibt die Luftnot trotz Behandlung der Ursache, lindert niedrig dosiertes Morphin (z. B. 2,5–5 mg oral alle 4 Stunden, bei Nierenschwäche weniger oder Hydromorphon) das Gefühl der Atemnot. Dazu ein Handventilator, frische Luft, Lagerung. Abführmittel mitverordnen, Atmung und Wachheit beobachten.</p>
<p class="kt"><b>Merke:</b> Morphin lindert Luftnot in der Palliativmedizin; beim Asthmaanfall sind Beruhigungsmittel gefährlich.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p><b>Vor der Klinik:</b> Bei akuter Luftnot kommt nach dem Notruf 112 der Rettungswagen, oft mit Notarzt. Die Leitstelle meldet schwere Fälle im Voraus an. Bei der <b>Übergabe</b> hören alle zu: Was ist passiert, welche Werte, welche Medikamente mit Uhrzeit?</p>
<p><b>Schritt 1 – Triage:</b> Die Pflege schätzt nach dem Manchester-Triage-System oder dem Emergency Severity Index die Dringlichkeit ein. Schwere Luftnot kommt sofort in den Schockraum oder ans Monitorbett.</p>
<p><b>Schritt 2 – die ersten 10 Minuten (Sie und die Pflege):</b> Klare Ansagen mit Namen und Rückmeldung: „Bitte Oberkörper hoch, Monitor an, zwei Liter Sauerstoff über die Nasenbrille, Ziel 88 bis 92 Prozent. Ich lege den Zugang und nehme Blut ab. Bitte danach EKG.“ Sie zählen die Atemfrequenz, hören ab, entscheiden über Sofortmaßnahmen.</p>
<p class="kt"><b>Merke:</b> Aufgaben mit Namen verteilen, Sauerstoffziel laut ansagen, Atemfrequenz selbst zählen.</p>
<p><b>Schritt 3 – Oberarzt oder Intensivteam rufen:</b> sofort bei SpO₂ unter 90 % trotz Sauerstoff, wenn über 6 l/min nicht für den Zielbereich reichen, bei Atemfrequenz über 30/min, Schläfrigkeit, Stridor, Blutdruck unter 90 mmHg, pH unter 7,35, ST-Hebungen oder wenn Sie unsicher sind. Nutzen Sie SBAR (Situation, Vorgeschichte, Einschätzung, Vorschlag): „Herr M., 71 Jahre, schwere Luftnot seit zwei Stunden, SpO₂ 86 Prozent unter zwei Litern. Bekannte COPD und Bluthochdruck. Feuchtes Rasseln beidseits, B-Linien, ich denke an ein Lungenödem. Furosemid ist gegeben, ich möchte CPAP beginnen. Können Sie kommen?“</p>
<p class="kt"><b>Merke:</b> Früh rufen ist professionell; Situation, Vorgeschichte, Einschätzung, Vorschlag in vier Sätzen.</p>
<p><b>Schritt 4 – wohin?</b> Intensivstation: Beatmung, Schock, steigendes Kohlendioxid. Überwachungsstation (Intermediate Care): NIV, hoher Sauerstoffbedarf. Normalstation: stabil unter wenig Sauerstoff. Ambulant: Ursache klar, SpO₂ in Ruhe <b>und</b> beim Gehen gut, Weiterbehandlung gesichert.</p>
<p><b>Schritt 5 – Dokumentation:</b> Uhrzeit, Atemfrequenz, SpO₂ <b>mit Sauerstoffmenge</b>, Auskultation, EKG-Befund, Verdachtsdiagnose, ausgeschlossene Notfälle, jede Gabe mit Dosis, wer informiert wurde. Sauerstoff wird wie ein Medikament mit Zielbereich verordnet. Klären Sie früh, ob eine Patientenverfügung vorliegt und ob der Patient eine Intubation möchte.</p>
<p><b>Schritt 6 – Verlauf und Entlassung:</b> Nach jeder Maßnahme neu beurteilen (Atemfrequenz, SpO₂, Sprechen). Auf Visite: Sauerstoffbedarf, Gewicht, Mobilisation. Konsile je nach Ursache: Kardiologie, Pneumologie, HNO. Der Arztbrief nennt Ursache, Auslöser, Sättigung ohne Sauerstoff, Medikamentenplan, Kontrollen und Warnzeichen, bei denen der Patient wiederkommen soll.</p>
<p class="kt"><b>Merke:</b> Eine Sättigung ohne Angabe der Sauerstoffmenge ist wertlos; nach jeder Maßnahme neu beurteilen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Vier Ursachen töten in Minuten und werden <b>klinisch</b> erkannt und behandelt, bevor Bilder da sind:</p>
<table><tr><th>Notfall</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td>Spannungspneumothorax</td><td>einseitig kein Atemgeräusch, hypersonor, gestaute Halsvenen, Blutdruck fällt</td><td>Entlastung sofort</td></tr>
<tr><td>Verlegter Atemweg</td><td>Stridor oder Stille, Griff an den Hals, Schwellung</td><td>Fremdkörpermanöver, Adrenalin bei Anaphylaxie, Anästhesie und HNO</td></tr>
<tr><td>Lungenembolie mit Schock</td><td>Blutdruck unter 90 mmHg, freie Lunge, großes rechtes Herz im Echo</td><td>Heparin, Lyse, Intensivteam</td></tr>
<tr><td>Erschöpfung der Atmung</td><td>Atemfrequenz <b>fällt</b>, Patient wird ruhig und schläfrig, pCO₂ steigt</td><td>Maskenbeatmung, NIV oder Intubation</td></tr></table>
<p>Wird ein Patient mit schwerer Luftnot plötzlich ruhig, ist das nicht immer Besserung. Prüfen Sie: Spricht er wieder in Sätzen? Dann geht es ihm besser. Ist er kaum weckbar? Dann versagt die Atmung.</p>
<p class="kt"><b>Merke:</b> Ruhiger und wacher = besser; ruhiger und schläfrig = Atemversagen.</p>
<p><b>Gefährliche Sonderfälle:</b> Bei <b>Kohlenmonoxid</b> zeigt das Pulsoxymeter normale Werte, weil es Kohlenmonoxid-Hämoglobin mit Sauerstoff-Hämoglobin verwechselt; die Blutgasanalyse mit CO-Hämoglobin klärt das. Beim <b>Angioödem durch ACE-Hemmer</b> hilft Adrenalin nur unsicher, denn Ursache ist Bradykinin und nicht Histamin: Atemweg früh sichern, Icatibant (zulassungsüberschreitend) mit dem Oberarzt besprechen, ACE-Hemmer nie wieder geben. Bei der <b>Epiglottitis</b> bleibt der Patient sitzen, und das Atemwegsteam kommt zu ihm.</p>
<p class="kt"><b>Merke:</b> Bei Kohlenmonoxid lügt das Pulsoxymeter; beim ACE-Hemmer-Angioödem reichen Antihistaminikum und Kortison nicht.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>So bauen Sie die Antwort auf:</b> 1. „Zuerst beurteile ich, ob der Patient vital bedroht ist, nach ABCDE.“ 2. Sofortmaßnahmen mit Sauerstoffziel. 3. Gezielte Anamnese mit Beginn und Begleitsymptomen. 4. Differenzialdiagnosen in Gruppen, die gefährlichen zuerst. 5. Diagnostik, jeweils mit Begründung. 6. Therapie der wahrscheinlichsten Ursache. 7. Überwachung, Station, Oberarzt.</p>
<p><b>Gedankengang am Beispiel:</b> Befund: plötzliche Luftnot, freie Lunge, Puls 118/min, dickes linkes Bein → Interpretation: Durchblutung der Lunge gestört → Verdacht: Lungenembolie → Differenzialdiagnosen: Pneumothorax, Infarkt, Panik → Diagnostik: Wells-Score über 4, also CT-Angiographie statt D-Dimer → Therapie: Antikoagulation schon vor dem CT → Überwachung: Blutdruck, Troponin, rechtes Herz im Echo.</p>
<p class="kt"><b>Merke:</b> Beginnen Sie immer mit ABCDE und begründen Sie jeden Test mit der Frage, die er beantwortet.</p>
<p><b>Typische Prüfungsfallen:</b> normale Sättigung als Ausschluss einer Embolie werten; D-Dimer bei hoher Wahrscheinlichkeit bestimmen; jedem Patienten viel Sauerstoff geben oder ihn einer COPD ganz verweigern; ein normales pCO₂ beim schweren Asthma für gut halten; beim Spannungspneumothorax ein Röntgenbild anfordern; Hyperventilation ohne Ausschlussdiagnostik als psychogen bezeichnen; die Anämie vergessen.</p>
<p><b>Neue Begriffe:</b> <span class="tag new">NEU</span> Die europäische Herzinsuffizienz-Leitlinie 2026 spricht statt von „akuter“ von <b>dekompensierter Herzinsuffizienz</b> und teilt nur noch in verminderte (LVEF unter 50 %) und erhaltene Pumpfunktion (ab 50 %) ein. In Klinik und Prüfung hören Sie noch beide Bezeichnungen.</p>
<p class="kt"><b>Merke:</b> „Akute“ heißt jetzt „dekompensierte“ Herzinsuffizienz; das Vorgehen beginnt weiter mit Aufsetzen, Sauerstoff nach Ziel und ABCDE.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfallschema)</dd><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>CO</dt><dd>Kohlenmonoxid</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CPAP</dt><dd>kontinuierlicher positiver Atemwegsdruck</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>FEV1</dt><dd>Einsekundenkapazität</dd><dt>FVC</dt><dd>forcierte Vitalkapazität</dd><dt>HNO</dt><dd>Hals-Nasen-Ohren-Heilkunde</dd><dt>ICR</dt><dd>Interkostalraum (Raum zwischen zwei Rippen)</dd><dt>IE</dt><dd>Internationale Einheiten</dd><dt>LE</dt><dd>Lungenembolie (auch LAE)</dd><dt>LVEF</dt><dd>linksventrikuläre Ejektionsfraktion</dd><dt>mMRC</dt><dd>modified Medical Research Council (Atemnot-Skala)</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>NT-proBNP</dt><dd>N-terminales pro B-Typ natriuretisches Peptid</dd><dt>NYHA</dt><dd>New York Heart Association (Einteilung der Herzinsuffizienz)</dd><dt>pCO₂ / pO₂</dt><dd>Kohlendioxid- / Sauerstoffpartialdruck</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation (Übergabeschema)</dd><dt>SpO₂</dt><dd>pulsoxymetrische Sauerstoffsättigung</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd><dt>TVT</dt><dd>tiefe Venenthrombose</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Einteilung', points: [
      'Dyspnoe = subjektives Gefühl erschwerter oder unzureichender Atmung; objektive Zeichen: Tachypnoe (> 20/min), Einsatz der Atemhilfsmuskulatur, Orthopnoe, Zyanose, Sprechdyspnoe.',
      'Einteilung nach Verlauf: akut (Minuten–Stunden, oft Notfall) vs. chronisch (Wochen–Monate). Schweregrad: NYHA (Herz) bzw. mMRC-Skala (Lunge).',
      'Ursachengruppen: kardial, pulmonal, obere Atemwege, metabolisch (Azidose), hämatologisch (Anämie), neuromuskulär, psychogen, toxisch, Sepsis.'
    ]},
    { h: 'Akute Dyspnoe – wichtige Differenzialdiagnosen', points: [
      'Kardial: akutes Koronarsyndrom (retrosternaler Schmerz, vegetative Begleitreaktion), akute Herzinsuffizienz/Lungenödem (Orthopnoe, feuchte Rasselgeräusche, Ödeme), Herzrhythmusstörungen (Palpitationen), Perikardtamponade (Pulsus paradoxus, obere Einflussstauung, Beck-Trias).',
      'Pulmonal: Lungenembolie (plötzlich, atemabhängiger Schmerz, Tachykardie, TVT-Zeichen), Pneumothorax (plötzlich, einseitig abgeschwächtes Atemgeräusch, hypersonorer Klopfschall), Asthmaanfall (Giemen, verlängertes Exspirium), COPD-Exazerbation, Pneumonie (Fieber, Rasselgeräusche), großer Pleuraerguss.',
      'Obere Atemwege: Fremdkörperaspiration (Kinder/Ältere, inspiratorischer Stridor), Anaphylaxie (Urtikaria, Hypotonie), Angioödem (Gesichts-/Zungenschwellung; ACE-Hemmer, C1-Esterase-Inhibitor-Mangel), Epiglottitis.',
      'Andere: metabolische Azidose (Kussmaul-Atmung, z. B. Ketoazidose), Sepsis, Intoxikation (CO, Zyanid), akute Anämie (Blutung), psychogene Hyperventilation (Parästhesien, Pfötchenstellung, normale Sättigung, Ausschlussdiagnose).'
    ]},
    { h: 'Chronische Dyspnoe – wichtige Differenzialdiagnosen', points: [
      'Kardial: chronische Herzinsuffizienz (häufigste Ursache im Alter), Klappenvitien, pulmonale Hypertonie.',
      'Pulmonal: COPD (Raucher, morgendlicher Husten mit Auswurf, nicht vollständig reversible Obstruktion), Asthma (anfallsartig, nächtlicher Husten, reversible Obstruktion), interstitielle Lungenerkrankungen (trockener Husten, Sklerosiphonie/Knisterrasseln, Trommelschlägelfinger), chronisch-thromboembolische pulmonale Hypertonie, Mukoviszidose, Bronchialkarzinom.',
      'Sonstige: Anämie, Adipositas/Trainingsmangel, Thoraxdeformität, Zwerchfellparese, neuromuskuläre Erkrankungen (Myasthenia gravis, ALS), Hyperthyreose, Angststörung.'
    ]},
    { h: 'Vorgehen & Diagnostik', points: [
      'Akut: ABCDE-Schema, Vitalparameter (Atemfrequenz, SpO₂, Puls, Blutdruck), Oberkörperhochlagerung, Sauerstoff nach Zielsättigung, venöser Zugang, Monitoring.',
      'Anamnese: Beginn (schlagartig → LE, Pneumothorax; Stunden–Tage → Pneumonie, Herzinsuffizienz), Belastungs-/Lageabhängigkeit, Begleitsymptome, Vorerkrankungen, Medikamente, Rauchen, Allergien.',
      'Untersuchung: Auskultation von Herz und Lunge, Perkussion, Halsvenen, Beinödeme, Zeichen einer TVT, Stridor (inspiratorisch = extrathorakale/obere Atemwege; exspiratorisches Giemen = Bronchialobstruktion).',
      'Basis: Pulsoxymetrie, arterielle Blutgasanalyse (Hypoxämie, Hyperkapnie, Azidose), 12-Kanal-EKG; Labor akut: Blutbild, CRP, Troponin, NT-proBNP, D-Dimer (nur bei nicht hoher klinischer Wahrscheinlichkeit für LE), Elektrolyte, Kreatinin, Laktat.',
      'Bildgebung: Röntgen-Thorax (Stauung, Infiltrat, Erguss, Pneumothorax, Kardiomegalie), Notfallsonographie (Erguss, B-Linien, Pneumothorax, Perikarderguss, rechtsventrikuläre Belastung), Echokardiographie, CT-Angiographie bei V. a. LE; chronisch: Lungenfunktion (Spirometrie, Bodyplethysmographie, Diffusionskapazität).',
      'NT-proBNP: akut < 300 pg/ml macht eine akute Herzinsuffizienz unwahrscheinlich; im nicht-akuten Setting < 125 pg/ml.'
    ]},
    { h: 'Therapie', points: [
      'Sauerstoff nur bei Hypoxämie: Zielsättigung 92–96 %; bei Risiko für Hyperkapnie (COPD, Adipositas-Hypoventilation, neuromuskuläre Erkrankung) 88–92 %. Ausnahme Kohlenmonoxidvergiftung: immer 100 % Sauerstoff.',
      'Kausal: Lungenödem → Oberkörperhoch, Schleifendiuretikum i. v., Nitrate bei hohem Blutdruck, ggf. nichtinvasive Beatmung (CPAP); Asthma/COPD → kurzwirksame β2-Sympathomimetika + Anticholinergika inhalativ, systemische Glukokortikoide, bei COPD mit pH ≤ 7,35 und hohem pCO₂ nichtinvasive Beatmung (NIV); Pneumothorax → Entlastung/Thoraxdrainage; LE → Antikoagulation, bei Instabilität Lyse; Pneumonie → Antibiose; Pleuraerguss → Punktion; Anaphylaxie → Adrenalin i. m.',
      'Fremdkörperaspiration: Husten unterstützen; bei ineffektivem Husten Rückenschläge, dann Oberbauchkompression (Heimlich, nicht bei Säuglingen – dort Thoraxkompressionen), bronchoskopische Entfernung.',
      'Psychogene Hyperventilation: Beruhigung, Anleitung zu langsamer Atmung; erst nach Ausschluss organischer Ursachen; keine Rückatmung in eine Tüte.'
    ]},
    { h: 'Prüfungsfalle', points: [
      'Normale Sättigung schließt eine Lungenembolie nicht aus; normale Auskultation schließt eine atypische Pneumonie nicht aus.',
      'Pleuraerguss: sonographisch ab ca. 20 ml, im Röntgen-Thorax p. a. erst ab ca. 200 ml sichtbar.',
      'Fremdkörper mit Ventilmechanismus (inkompletter Verschluss): einseitige Überblähung/Hypertransparenz; kompletter Verschluss: Atelektase mit Transparenzminderung der betroffenen Seite.',
      'Asthma = variable, reversible Obstruktion (Beschwerden anfallsartig); COPD = nicht vollständig reversible Obstruktion (Tiffeneau-Index FEV1/FVC < 0,7 nach Bronchodilatation).'
    ]}
  ],
  updates: [
    { text: 'Sauerstoff wird nicht mehr routinemäßig bei jeder Dyspnoe gegeben, sondern nur bei Hypoxämie und nach Zielsättigung (92–96 %, bei Hyperkapnierisiko 88–92 %); Hyperoxie ist mit schlechterem Outcome verbunden.', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 020-021, 2021)' },
    { text: 'Die ESC-Leitlinie 2026 ersetzt „akute“ durch „dekompensierte“ Herzinsuffizienz und unterscheidet nur noch LVEF < 50 % und ≥ 50 %. Die hier genannten NT-proBNP-Grenzen und Dosierungen stammen aus der Fassung 2021/2023.', ref: 'ESC-Leitlinie Herzinsuffizienz (2026)' }
  ],
  notes: {
    'Tachypnoe': 'Beschleunigte Atmung, beim Erwachsenen über 20 Atemzüge pro Minute.',
    'Atemhilfsmuskulatur': 'Hals-, Schulter- und Bauchmuskeln, die bei schwerer Atemnot zusätzlich eingesetzt werden.',
    'Sprechdyspnoe': 'Patient kann wegen Atemnot keine ganzen Sätze sprechen; Zeichen schwerer Atemnot.',
    'obere Einflussstauung': 'Gestaute Hals- und Kopfvenen, weil das Blut nicht ins rechte Herz abfließen kann.',
    'Angioödem': 'Schwellung tiefer Haut- und Schleimhautschichten (Lippen, Zunge, Kehlkopf); bei ACE-Hemmern durch Bradykinin, nicht allergisch.',
    'C1-Esterase-Inhibitor-Mangel': 'Erbliches Angioödem: ohne diesen Hemmstoff entsteht zu viel Bradykinin; Antihistaminika und Kortison helfen nicht.',
    'Epiglottitis': 'Bakterielle Entzündung des Kehldeckels mit Erstickungsgefahr; nicht in den Rachen schauen, sofort Intubationsbereitschaft.',
    'Kussmaul-Atmung': 'Tiefe, regelmäßige Atmung, mit der der Körper bei metabolischer Azidose vermehrt CO₂ abatmet.',
    'Pfötchenstellung': 'Verkrampfung der Hände bei Hyperventilation: der niedrige CO₂-Spiegel senkt das freie Kalzium.',
    'Sklerosiphonie': 'Feines, knisterndes Rasseln am Ende der Einatmung bei Lungenfibrose, wie Klettverschluss.',
    'chronisch-thromboembolische pulmonale Hypertonie': 'Lungenhochdruck durch nicht aufgelöste, vernarbte Lungenembolien.',
    'Zwerchfellparese': 'Lähmung des Zwerchfells, z. B. durch Schädigung des N. phrenicus; Atemnot v. a. im Liegen.',
    'Stridor': 'Pfeifendes Atemgeräusch durch Engstelle der großen Atemwege.',
    'Hyperkapnie': 'Zu viel CO₂ im Blut, weil die Atmung nicht ausreicht.',
    'B-Linien': 'Senkrechte helle Streifen im Lungenultraschall; viele davon zeigen Wasser in der Lunge (Lungenödem).',
    'Bodyplethysmographie': 'Lungenfunktionsmessung in einer geschlossenen Kabine; bestimmt Atemwegswiderstand und Gesamtlungenvolumen.',
    'Diffusionskapazität': 'Maß dafür, wie gut Gas aus den Lungenbläschen ins Blut übertritt; vermindert bei Lungenfibrose oder Emphysem.',
    'Zielsättigung': 'Sauerstoffsättigung, die mit Sauerstoffgabe erreicht werden soll, nicht höher, weil auch zu viel Sauerstoff schadet.',
    'Adipositas-Hypoventilation': 'Bei starkem Übergewicht atmet der Patient zu flach; CO₂ steigt, vor allem im Schlaf.',
    'Heimlich': 'Heimlich-Manöver: ruckartiger Druck auf den Oberbauch von hinten; der Druckstoß soll den Fremdkörper aus der Luftröhre treiben.',
    'Ventilmechanismus': 'Der Fremdkörper lässt Luft beim Einatmen hinein, aber nicht wieder heraus; der Lungenabschnitt bläht sich auf.',
    'Tiffeneau-Index': 'Anteil der Vitalkapazität, der in der ersten Sekunde ausgeatmet wird (FEV1/FVC); unter 0,7 spricht für eine Obstruktion.',
    'ALS': 'Amyotrophe Lateralsklerose: fortschreitende Erkrankung der motorischen Nerven, die auch die Atemmuskulatur lähmt.',
    'CO': 'Kohlenmonoxid: bindet fester an Hämoglobin als Sauerstoff; die Pulsoxymetrie zeigt dabei falsch normale Werte.',
    'FEV1': 'Einsekundenkapazität: Luftmenge, die in der ersten Sekunde maximal ausgeatmet wird.',
    'FVC': 'Forcierte Vitalkapazität: Luftmenge, die nach tiefster Einatmung maximal schnell ausgeatmet wird.',
    'mMRC': 'modified Medical Research Council: Skala (0–4) für Atemnot bei Lungenerkrankungen, von „nur bei starker Belastung“ bis „beim An- und Ausziehen“.',
    'pCO₂': 'Kohlendioxid-Partialdruck im Blut; zeigt, wie gut abgeatmet wird. Erniedrigt bei Hyperventilation, erhöht bei Hypoventilation.',
    'ABCDE': 'Notfallschema: Airway, Breathing, Circulation, Disability (Neurologie), Exposure (Entkleiden, Umgebung). Das Lebensbedrohlichste wird zuerst behandelt.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer (z. B. Ramipril) bremsen die Bildung von Angiotensin II: Gefäße weiten sich, das Herz wird entlastet, Umbauvorgänge an Herz und Niere werden gebremst.',
    'COPD': 'Chronisch obstruktive Lungenerkrankung: dauerhaft verengte Atemwege, meist durch Rauchen; die Verengung bildet sich nach Bronchodilatation nicht vollständig zurück.',
    'CPAP': 'Continuous Positive Airway Pressure: Maske mit dauerhaftem Überdruck. Hält die Lungenbläschen offen, drückt Ödemflüssigkeit zurück und entlastet das Herz.',
    'CRP': 'C-reaktives Protein: Entzündungsmarker aus der Leber. Steigt innerhalb von Stunden bis Tagen und eignet sich gut zur Verlaufskontrolle.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder, mit Kontrastmittel auch zur Darstellung von Gefäßen (CT-Angiographie).',
    '12-Kanal-EKG': 'Standard-EKG mit 12 Ableitungen (6 Extremitäten-, 6 Brustwandableitungen); erst damit lassen sich Ischämien örtlich zuordnen und Rhythmusstörungen sicher beurteilen.',
    'LE': 'Lungenembolie: Verschluss von Lungenarterien, meist durch ein Gerinnsel aus den Beinvenen.',
    'NT-proBNP': 'N-terminales pro-BNP, Bruchstück der BNP-Vorstufe. Steigt, wenn die Herzkammern unter Druck oder Volumen gedehnt werden; niedrige Werte schließen eine Herzinsuffizienz weitgehend aus.',
    'NYHA': 'New York Heart Association: Einteilung der Herzinsuffizienz nach Belastbarkeit (I keine Beschwerden bis IV Beschwerden in Ruhe).',
    'SpO₂': 'Pulsoxymetrisch gemessene Sauerstoffsättigung: Anteil des Hämoglobins, der mit Sauerstoff beladen ist.',
    'TVT': 'Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Vene, meist im Bein; Hauptquelle von Lungenembolien.',
    'BGA': 'Blutgasanalyse: Blut aus einer Arterie (oder dem erwärmten Ohrläppchen) zeigt in wenigen Minuten Sauerstoff, Kohlendioxid, Säuregrad und Laktat. Immer dazuschreiben, wie viel Sauerstoff der Patient gerade bekam.',
    'CO₂-Narkose': 'Bewusstseinstrübung bis Koma durch zu viel Kohlendioxid im Blut. Erste Zeichen: Kopfschmerz, Schläfrigkeit, Händezittern, warme rote Haut.',
    'HF': 'Herzfrequenz: Herzschläge pro Minute; normal in Ruhe etwa 60–100.',
    'RR': 'Blutdruck (nach Riva-Rocci, dem Erfinder der Messmethode); in deutschen Akten die übliche Kurzform, angegeben in mmHg.',
    'HNO': 'Hals-Nasen-Ohren-Heilkunde: wird bei Engen in Rachen und Kehlkopf gerufen, auch für einen Notfall-Luftröhrenschnitt.',
    'ICR': 'Interkostalraum: Raum zwischen zwei Rippen. Punktiert wird immer am Oberrand der unteren Rippe, weil am Unterrand Gefäße und Nerv verlaufen.',
    'IE': 'Internationale Einheiten: Wirkmaß, z. B. für Heparin.',
    'LVEF': 'Linksventrikuläre Ejektionsfraktion: Anteil des Blutes, den die linke Kammer pro Schlag auswirft; im Echo gemessen.',
    'NIV': 'Nichtinvasive Beatmung: Atemhilfe über eine dichte Maske statt über einen Schlauch in der Luftröhre. Der Patient muss wach genug sein und schlucken können.',
    'SBAR': 'Übergabeschema: Situation, Background (Vorgeschichte), Assessment (Einschätzung), Recommendation (Vorschlag). Gut für Anrufe beim Oberarzt.',
    'ST-Hebung': 'Anhebung einer EKG-Strecke nach der Kammererregung; in einem Gefäßgebiet Zeichen eines akuten Infarkts, der sofort in den Herzkatheter muss.',
    'TSH': 'Hormon der Hirnanhangdrüse, das die Schilddrüse steuert. Niedrig meist bei Überfunktion, die Luftnot und schnellen Puls machen kann.',
    'pO₂': 'Sauerstoffpartialdruck im arteriellen Blut; normal je nach Alter etwa 70–100 mmHg, unter 60 mmHg besteht eine relevante Hypoxämie.',
    'Orthopnoe': 'Luftnot im Liegen, die sich im Sitzen bessert; typisch für Linksherzschwäche. Frage: „Mit wie vielen Kissen schlafen Sie?“',
    'Stille Lunge': 'Kaum noch hörbares Atemgeräusch bei schwerer Enge der Bronchien. Es strömt fast keine Luft mehr – Lebensgefahr.',
    'Venturi-Maske': 'Sauerstoffmaske mit farbigem Aufsatz, der einen festen Sauerstoffanteil (z. B. 24 oder 28 %) liefert. Sinnvoll bei Risiko für Kohlendioxidanstieg.',
    'Wells-Score': 'Punktesystem für die Wahrscheinlichkeit einer Lungenembolie. Bis 4 Punkte: unwahrscheinlich → D-Dimer. Über 4: wahrscheinlich → CT.',
    'Lungengleiten': 'Im Ultraschall sichtbares Verschieben der Lunge an der Brustwand beim Atmen. Fehlt es, ist ein Pneumothorax möglich.',
    'Stimmfremitus': 'Vibration, die man mit den Händen am Rücken fühlt, wenn der Patient „neunundneunzig“ sagt. Verstärkt bei Pneumonie, abgeschwächt bei Erguss und Pneumothorax.',
    'Spiroergometrie': 'Belastungstest auf dem Fahrrad mit Atemgasmessung; zeigt, ob Herz, Lunge oder Kondition die Leistung begrenzt.',
    'Icatibant': 'Blockiert den Bradykinin-Rezeptor; zugelassen beim erblichen Angioödem, Spritze unter die Haut.',
    'Peak-Flow': 'Höchste Geschwindigkeit beim kräftigen Ausatmen in ein kleines Handgerät; zeigt am Bett, wie eng die Bronchien sind.',
    'Schockraum': 'Raum der Notaufnahme mit Beatmungsgerät, Monitor und Team für lebensbedrohlich Kranke.',
    'dekompensierter Herzinsuffizienz': 'Die Herzschwäche ist so schlimm geworden, dass der Körper sie nicht mehr ausgleicht: Wasser staut sich in Lunge oder Beinen.'
  },
  flashcards: [
    { q: 'Ziel-SpO₂ bei akuter Dyspnoe ohne Hyperkapnierisiko?', a: '92–96 %.' },
    { q: 'Ziel-SpO₂ bei COPD mit Hyperkapnierisiko?', a: '88–92 %.' },
    { q: 'NT-proBNP-Grenzwert, unter dem eine akute Herzinsuffizienz unwahrscheinlich ist?', a: '< 300 pg/ml.' },
    { q: 'Inspiratorischer Stridor spricht für…?', a: 'Obstruktion der oberen/extrathorakalen Atemwege (Fremdkörper, Epiglottitis, Larynxödem).' },
    { q: 'Kussmaul-Atmung – Ursache?', a: 'Kompensation einer metabolischen Azidose (z. B. diabetische Ketoazidose, Urämie).' },
    { q: 'Beck-Trias der Perikardtamponade?', a: 'Hypotonie, gestaute Halsvenen, leise Herztöne.' },
    { q: 'Ab welchem Volumen ist ein Pleuraerguss sonographisch bzw. im Röntgen p. a. sichtbar?', a: 'Sono ab ca. 20 ml, Röntgen p. a. ab ca. 200 ml.' },
    { q: 'Wann bestimmen Sie D-Dimere bei V. a. Lungenembolie?', a: 'Nur bei nicht hoher klinischer Wahrscheinlichkeit (Wells/Genfer Score); bei hoher Wahrscheinlichkeit direkt CT-Angiographie.' },
    { q: 'Häufigste Ursache chronischer Dyspnoe beim älteren Patienten?', a: 'Herzinsuffizienz (neben COPD).' },
    { q: 'Unterschied zwischen Dyspnoe, Tachypnoe und Hypoxämie?', a: 'Dyspnoe = Gefühl der Atemnot; Tachypnoe = Atemfrequenz > 20/min; Hypoxämie = zu wenig Sauerstoff im Blut.' },
    { q: 'Welche vier Stationen gehen Sie durch, um Ursachen der Dyspnoe abzuleiten?', a: 'Atemwege/Atempumpe, Lungenbläschen, Kreislauf, Blut/Gewebe.' },
    { q: 'Warum ist die Luftnot bei Linksherzinsuffizienz im Liegen schlimmer?', a: 'Im Liegen fließt mehr Blut zum Herzen zurück; das schwache linke Herz staut es in die Lunge.' },
    { q: 'Einseitig leises Atemgeräusch: Wie unterscheidet die Perkussion Pneumothorax und Pleuraerguss?', a: 'Pneumothorax: hypersonor (Luft). Pleuraerguss: gedämpft (Flüssigkeit).' },
    { q: 'Akute Dyspnoe bei freier Lunge und Tachykardie – woran denken Sie zuerst?', a: 'Lungenembolie.' },
    { q: 'Was bedeutet ein normales pCO₂ im schweren Asthmaanfall?', a: 'Erschöpfung der Atmung; eigentlich müsste es durch die schnelle Atmung niedrig sein.' },
    { q: 'Warum schadet zu viel Sauerstoff bei COPD?', a: 'Blut fließt in schlecht belüftete Lungenteile und der Atemantrieb sinkt; das Kohlendioxid steigt bis zur CO₂-Narkose.' },
    { q: 'Wann beginnen Sie bei COPD-Exazerbation mit NIV?', a: 'Bei pH ≤ 7,35 mit erhöhtem pCO₂ trotz medikamentöser Behandlung.' },
    { q: 'Warum ist die Pulsoxymetrie bei Kohlenmonoxidvergiftung unbrauchbar?', a: 'Sie hält Kohlenmonoxid-Hämoglobin für Sauerstoff-Hämoglobin und zeigt normale Werte. CO-Hämoglobin in der BGA messen.' },
    { q: 'Welche Untersuchungen klären die meisten Fälle chronischer Dyspnoe?', a: 'Blutbild, NT-proBNP, EKG, Röntgen-Thorax, Spirometrie und Echokardiographie.' },
    { q: 'Patient mit schwerer Luftnot wird plötzlich ruhig und schläfrig – Bedeutung?', a: 'Drohendes Atemversagen mit CO₂-Anstieg: Hilfe rufen, BGA, Beatmung vorbereiten.' }
  ],
  pruefung: [
    { q: 'Eine 68-jährige Patientin kommt mit akuter Luftnot in die Notaufnahme. Wie gehen Sie vor?', a: 'Ich gehe zuerst nach dem ABCDE-Schema vor, messe Atemfrequenz, Sättigung, Puls und Blutdruck, lagere die Patientin mit erhöhtem Oberkörper und gebe bei Hypoxämie Sauerstoff mit einer Zielsättigung von 92–96 %. Parallel lege ich einen Zugang, schließe das Monitoring an, schreibe ein 12-Kanal-EKG und nehme eine arterielle Blutgasanalyse ab. Im Labor bestimme ich Blutbild, CRP, Troponin, NT-proBNP, Elektrolyte, Nierenwerte und je nach klinischer Wahrscheinlichkeit D-Dimere. Mit Notfallsonographie und Röntgen-Thorax suche ich nach Stauung, Infiltrat, Erguss oder Pneumothorax. Die gezielte Therapie richtet sich dann nach der Ursache.' },
    { q: 'Welche Differenzialdiagnosen der akuten Dyspnoe kennen Sie?', a: 'Kardial denke ich an das akute Koronarsyndrom, die akute Herzinsuffizienz mit Lungenödem, Herzrhythmusstörungen und die Perikardtamponade. Pulmonal kommen Lungenembolie, Pneumothorax, Asthmaanfall, COPD-Exazerbation, Pneumonie und großer Pleuraerguss infrage. An den oberen Atemwegen sind Fremdkörperaspiration, Anaphylaxie und Angioödem wichtig. Außerdem gibt es metabolische Ursachen wie die Ketoazidose mit Kussmaul-Atmung, die Sepsis, Intoxikationen, eine akute Blutungsanämie und als Ausschlussdiagnose die psychogene Hyperventilation.' },
    { q: 'Wie unterscheiden Sie klinisch kardiale von pulmonaler Dyspnoe?', a: 'Für eine kardiale Ursache sprechen Orthopnoe, nächtliche Atemnot, Beinödeme, gestaute Halsvenen, feuchte basale Rasselgeräusche und ein erhöhtes NT-proBNP; im Röntgen sieht man Stauungszeichen und Kardiomegalie, in der Echokardiographie eine eingeschränkte Pumpfunktion. Für eine obstruktive pulmonale Ursache sprechen Giemen, verlängertes Exspirium, Raucheranamnese und Husten mit Auswurf; die Lungenfunktion zeigt die Obstruktion. Fieber, Rasselgeräusche und ein Infiltrat sprechen für eine Pneumonie. Häufig liegen bei älteren Patienten beide Ursachen gleichzeitig vor.' },
    { q: 'Wie geben Sie Sauerstoff bei akuter Dyspnoe, und warum nicht einfach so viel wie möglich?', a: 'Ich behandle Sauerstoff wie ein Medikament mit Zielbereich. Ohne Risiko für einen Kohlendioxidanstieg beginne ich unter 92 Prozent und strebe 92 bis 96 Prozent an. Bei COPD, Adipositas-Hypoventilation oder neuromuskulärer Erkrankung ist das Ziel 88 bis 92 Prozent, meist mit ein bis zwei Litern über die Nasenbrille, und ich kontrolliere die Blutgase nach 30 bis 60 Minuten. Zu viel Sauerstoff kann dort das Kohlendioxid bis zur Narkose ansteigen lassen, und auch bei anderen Patienten verbessert er das Überleben nicht. Bei lebensbedrohlicher Hypoxämie gebe ich ihn trotzdem sofort und reguliere dann herunter. Eine Ausnahme ist die Kohlenmonoxidvergiftung: Dort gebe ich 100 Prozent Sauerstoff unabhängig von der angezeigten Sättigung.' },
    { q: 'Eine 34-jährige Frau hat plötzlich Luftnot und atemabhängige Schmerzen; die Lunge ist frei, die SpO₂ 95 %. Was tun Sie?', a: 'Ich denke an eine Lungenembolie; die gute Sättigung schließt sie nicht aus. Ich prüfe die Kreislaufstabilität, schreibe ein EKG und frage nach Pille, Schwangerschaft, Reise, Operation, früherer Thrombose und einseitiger Beinschwellung. Dann bestimme ich die Wahrscheinlichkeit mit dem Wells-Score. Ist eine Embolie unwahrscheinlich, bestimme ich D-Dimere, und ein negativer Wert schließt sie aus. Ist sie wahrscheinlich oder sind die D-Dimere erhöht, veranlasse ich nach einem Schwangerschaftstest eine CT-Angiographie und beginne bei hohem Verdacht schon vorher mit der Antikoagulation. Einen Pneumothorax schließe ich mit Auskultation und Sonographie oder Röntgen aus.' },
    { q: 'Ein Patient hat seit sechs Monaten zunehmende Belastungsdyspnoe. Wie klären Sie das ab?', a: 'Ich frage zuerst nach Belastbarkeit im Alltag, nächtlicher Atemnot, Husten, Rauchen, Beruf, Gewichtsverlust, Blutungen und Medikamenten. In der Untersuchung achte ich auf Blässe, Herzgeräusche, Halsvenen, Ödeme, Giemen, Knisterrasseln und Trommelschlägelfinger. Als Basis veranlasse ich Blutbild, NT-proBNP, TSH, EKG, Röntgen-Thorax, Spirometrie und Echokardiographie. Damit erkenne ich die häufigsten Ursachen, nämlich Herzinsuffizienz, COPD, Asthma und Anämie. Bleibt es unklar, folgen Bodyplethysmographie mit Diffusionskapazität, ein hochauflösendes CT, eine Ventilations-Perfusions-Szintigraphie und eine Spiroergometrie.' }
  ],
  mcqs: [
    { q: 'Ein 75-jähriger COPD-Patient hat eine SpO₂ von 84 %. Welche Zielsättigung streben Sie an?', options: ['≥ 98 %', '94–98 %', '92–96 %', '88–92 %'], answer: 3, explain: 'D richtig: Bei Hyperkapnierisiko (COPD) 88–92 %, um eine CO₂-Narkose zu vermeiden. A ist zu hoch (Hyperoxie schadet), B ist die ältere britische Empfehlung, C gilt für Patienten ohne Hyperkapnierisiko.' },
    { q: 'Welcher Befund passt am besten zu einer psychogenen Hyperventilation?', options: ['SpO₂ 86 %, pCO₂ 55 mmHg', 'Kribbelparästhesien perioral, SpO₂ 99 %, pCO₂ erniedrigt', 'Einseitig aufgehobenes Atemgeräusch', 'Inspiratorischer Stridor bei einem Kleinkind'], answer: 1, explain: 'B richtig: respiratorische Alkalose mit Parästhesien bei normaler Sättigung. A zeigt eine hyperkapnische Insuffizienz, C spricht für Pneumothorax oder Erguss, D für Fremdkörperaspiration oder Krupp.' },
    { q: 'Ein 24-jähriger, großer, schlanker Mann hat plötzlich rechtsseitigen Brustschmerz und Luftnot. Rechts ist das Atemgeräusch aufgehoben, der Klopfschall hypersonor. RR 75/50 mmHg, HF 138/min, Halsvenen gestaut. Was ist der nächste Schritt?', options: ['Röntgen-Thorax im Stehen', 'CT-Angiographie', 'Sofortige Entlastung der rechten Pleurahöhle', 'D-Dimer bestimmen', 'Furosemid 40 mg i.v.'], answer: 2, explain: 'C ist richtig: Aufgehobenes Atemgeräusch, hypersonorer Klopfschall und Schock bedeuten Spannungspneumothorax, eine klinische Diagnose. A und B kosten Minuten, in denen der Kreislauf stillsteht. D sucht nach einer Embolie, dort wäre die Lunge seitengleich belüftet. E behandelt ein Lungenödem und senkt den Blutdruck weiter. Merkhilfe: Spannung wird entlastet, nicht fotografiert.' },
    { q: 'Eine 19-jährige Patientin mit schwerem Asthmaanfall atmete zuerst 34-mal pro Minute mit lautem Giemen. Nach einer Stunde ist sie ruhiger, das Giemen ist kaum hörbar, pCO₂ 46 mmHg. Wie beurteilen Sie das?', options: ['Deutliche Besserung, Verlegung auf Normalstation', 'Drohendes Atemversagen, Intensivteam rufen', 'Psychogene Hyperventilation', 'Nebenwirkung von Prednisolon', 'Diazepam geben, damit sie schlafen kann'], answer: 1, explain: 'B ist richtig: Stille Lunge und steigendes pCO₂ zeigen, dass kaum noch Luft bewegt wird. A verwechselt Erschöpfung mit Besserung; bei echter Besserung könnte sie wieder ganze Sätze sprechen. C hätte ein niedriges pCO₂. D macht keine Ateminsuffizienz. E ist gefährlich, weil Beruhigungsmittel die Atmung weiter dämpfen. Merkhilfe: Leise Lunge = laute Gefahr.' },
    { q: 'Ein 58-jähriger Patient hat seit gestern Luftnot, ein geschwollenes linkes Bein und hatte vor zwei Wochen eine Hüftoperation. HF 112/min, RR 128/80 mmHg. Welches Vorgehen ist richtig?', options: ['D-Dimer; bei negativem Wert Entlassung', 'CT-Angiographie direkt, Antikoagulation schon bei hohem Verdacht beginnen', 'Sofort systemische Lyse', 'Nur Röntgen-Thorax', 'Salbutamol und Kontrolle am nächsten Tag'], answer: 1, explain: 'B ist richtig: Beinschwellung, Operation und Tachykardie ergeben eine hohe Wahrscheinlichkeit. A ist falsch: D-Dimer ist hier ohnehin durch die Operation erhöht, und ein negativer Wert schließt bei hoher Wahrscheinlichkeit nicht sicher aus. C braucht man nur bei Kreislaufinstabilität; nach frischer Operation blutet der Patient. D ist bei Embolie oft normal. E behandelt Bronchien, die nicht eng sind. Merkhilfe: Wahrscheinlich → CT, unwahrscheinlich → D-Dimer.' },
    { q: 'Eine Familie kommt im Winter mit Kopfschmerz, Übelkeit und Luftnot; zu Hause lief ein Holzkohlegrill. SpO₂ 99 %. Was ist richtig?', options: ['Sättigung normal, Entlassung', '100 % Sauerstoff über Reservoirmaske und CO-Hämoglobin in der BGA bestimmen', 'Sauerstoff erst unter 92 % geben', 'Rückatmung in eine Tüte', 'Nur Paracetamol'], answer: 1, explain: 'B ist richtig: Mehrere Erkrankte und eine Feuerstelle bedeuten Kohlenmonoxidvergiftung; Sauerstoff verdrängt das Kohlenmonoxid. A und C verlassen sich auf das Pulsoxymeter, das hier falsch normale Werte zeigt. D senkt den Sauerstoff zusätzlich und wird auch bei Hyperventilation nicht mehr empfohlen. E behandelt nur den Kopfschmerz. Merkhilfe: Mehrere Kranke + Feuer = CO, bis das Gegenteil bewiesen ist.' },
    { q: 'Eine 78-jährige Patientin ohne Lungenerkrankung hat nachts erstmals Luftnot mit Giemen. Halsvenen gestaut, Unterschenkelödeme, RR 185/100 mmHg. Welche Ursache ist am wahrscheinlichsten?', options: ['Erstes allergisches Asthma', 'Dekompensierte Herzinsuffizienz mit Lungenstauung', 'Fremdkörperaspiration', 'Lungenfibrose', 'Eisenmangelanämie'], answer: 1, explain: 'B ist richtig: Stau im Lungenkreislauf lässt die Bronchialschleimhaut anschwellen und macht Giemen. A beginnt selten in diesem Alter und erklärt weder Halsvenen noch Ödeme. C käme plötzlich beim Essen und eher einseitig. D macht Knistern und entwickelt sich über Monate. E macht Belastungsdyspnoe ohne Giemen. Merkhilfe: Nicht alles, was giemt, ist Asthma.' }
  ],
  fall: {
    titel: 'Nächtliche Luftnot bei bekannter COPD – Lunge oder Herz?',
    grund: 'Herr M., 71 Jahre, wird um 3:40 Uhr vom Rettungsdienst mit schwerer Luftnot in die Zentrale Notaufnahme gebracht; angemeldet ist eine „COPD-Exazerbation“.',
    anamnese: 'Er kann nur zwei bis drei Wörter sprechen, deshalb zuerst Ja/Nein-Fragen: „Schmerzen in der Brust?“ (nein), „Fieber oder mehr Auswurf?“ (nein), „Im Liegen schlimmer?“ (deutliches Ja). Die Ehefrau ergänzt: Er sei um 2 Uhr hochgeschreckt, habe das Fenster aufgerissen und auf der Bettkante gesessen. Seit einer Woche schlafe er mit drei Kissen, die Schuhe seien zu eng, der Puls „stolpere“. Auf „Hat er Tabletten weggelassen?“ – die Wassertablette seit etwa zwei Wochen, weil er nachts so oft zur Toilette musste. Vorerkrankungen: COPD, arterielle Hypertonie. Medikation: Tiotropium 1-0-0, Ramipril 5 mg 1-0-0, Hydrochlorothiazid 25 mg 1-0-0 (abgesetzt), Salbutamol bei Bedarf. Keine Allergien. 45 Packungsjahre, raucht seit drei Jahren nicht mehr. Keine Patientenverfügung.',
    befunde: 'Sitzt aufrecht, schweißig, wach und orientiert. AF 32/min, SpO₂ 82 % ohne Sauerstoff, HF 134/min unregelmäßig, RR 192/104 mmHg, Temperatur 36,7 °C. Einsatz der Atemhilfsmuskulatur. Feuchte Rasselgeräusche beidseits bis zur Mitte, dazu Giemen. Halsvenen gestaut, Unterschenkelödeme beidseits, Waden gleich dick und weich. Herzgeräusch bei der Tachykardie nicht beurteilbar.',
    diagnostik: 'EKG: Tachyarrhythmie bei Vorhofflimmern, Kammerfrequenz 134/min, keine ST-Hebung. Arterielle BGA ohne Sauerstoff: pH 7,31, pCO₂ 52 mmHg, pO₂ 48 mmHg, HCO₃⁻ 25 mmol/l, Laktat 2,4 mmol/l. Lungensonographie: viele B-Linien beidseits, kleine Ergüsse, Lungengleiten vorhanden. Notfall-Echo: Pumpfunktion mäßig vermindert, rechte Kammer nicht erweitert, kein Perikarderguss. Labor: NT-proBNP 6.850 pg/ml, Troponin T 34 → 36 ng/l (keine Dynamik), CRP 0,6 mg/dl, Leukozyten 8,9/nl, Hämoglobin 13,8 g/dl, Kreatinin 1,2 mg/dl, Kalium 4,1 mmol/l, TSH normal. Röntgen-Thorax im Bett: zentrale Stauung, kleine Ergüsse, kein Infiltrat.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 71 Jahre alt, vorstellen, der sich mit akuter nächtlicher Luftnot vorgestellt hat. Seit einer Woche bestehen Orthopnoe, Beinödeme und Herzstolpern, nachdem er sein Diuretikum selbst abgesetzt hatte. Bekannt sind eine COPD und eine arterielle Hypertonie. Bei Aufnahme war er tachypnoisch mit 32 Atemzügen, die Sättigung betrug 82 Prozent, der Blutdruck 192/104. Auffällig waren feuchte Rasselgeräusche bis zur Mitte beider Lungen, Giemen, gestaute Halsvenen und Ödeme. Im EKG zeigte sich ein Vorhofflimmern mit 134 Schlägen, in der Blutgasanalyse eine respiratorische Azidose mit Hypoxämie. Die Sonographie ergab B-Linien beidseits, das NT-proBNP lag bei 6.850; Entzündungswerte und Temperatur waren normal. Zusammenfassend handelt es sich um ein kardiales Lungenödem bei neu entdecktem Vorhofflimmern und hypertensiver Entgleisung, nicht um eine COPD-Exazerbation. Ich würde Sauerstoff mit Ziel 88 bis 92 Prozent, Furosemid, Nitrat und nichtinvasive Beatmung geben und den Patienten auf die Überwachungsstation aufnehmen.',
      diagnose: 'Dekompensierte Herzinsuffizienz mit kardialem Lungenödem; Auslöser: abgesetztes Diuretikum, hypertensive Entgleisung und neu entdecktes tachykardes Vorhofflimmern. Respiratorische Insuffizienz Typ 2. Nebendiagnosen: COPD, arterielle Hypertonie.',
      ddx: 'COPD-Exazerbation (Giemen passt, aber kein vermehrter eitriger Auswurf, CRP normal, dafür Orthopnoe, B-Linien, hohes NT-proBNP); Lungenembolie (keine Beinasymmetrie, rechte Kammer nicht erweitert, feuchte Lunge – bei fehlender Besserung CT); akutes Koronarsyndrom (keine ST-Hebung, Troponin ohne Dynamik; Koronardiagnostik nach Stabilisierung); Pneumonie (kein Fieber, kein Infiltrat); Pneumothorax (Lungengleiten beidseits vorhanden, bei COPD immer mitdenken).',
      vorgehen: 'Minute 0–5 (Assistenzarzt und zwei Pflegekräfte): Schockraum, aufsetzen, Beine herunterhängen lassen, Monitor. Sauerstoff 2 l/min über Nasenbrille mit Ziel 88–92 %, weil er wegen der COPD gefährdet ist, Kohlendioxid anzustauen; bei 82 % wäre es falsch, Sauerstoff zurückzuhalten. Zugang, Blut, EKG. Minute 5–10: Sonographie am Bett ändert die Richtung: B-Linien statt trockener Lunge, also Herz. Warum nicht nur Salbutamol? Es würde den Puls weiter beschleunigen und das Wasser nicht entfernen. Minute 10: Oberarzt nach SBAR informiert, weil pH unter 7,35 und SpO₂ unter 90 %. Er stimmt der nichtinvasiven Beatmung zu und kommt dazu. Aufklärung in einem Satz: „Die Maske drückt Luft in die Lunge und nimmt Ihnen Arbeit ab. Ich bleibe hier, und Sie können jederzeit die Hand heben.“ Kontrolle der Blutgase nach 60 Minuten. Jede Gabe mit Uhrzeit dokumentiert.',
      therapie: 'Furosemid 40 mg i.v., Glyceroltrinitrat 2 Hübe unter die Zunge, dann über Perfusor bis zu einem systolischen Druck um 140 mmHg (vorher Sildenafil verneint, Echo ohne schwere Aortenstenose). Maskenbeatmung mit Druckunterstützung wegen des erhöhten pCO₂. Nach einer Stunde: AF 20/min, SpO₂ 91 %, pH 7,37, pCO₂ 45 mmHg, 900 ml Urin. Kammerfrequenz nach Entlastung noch 112/min: vorsichtig Metoprolol erst nach Rückgang der Stauung (β1-selektiv, trotz COPD möglich). Antikoagulation mit Apixaban 2 × 5 mg, weil Alter, Hypertonie und Herzinsuffizienz ein hohes Schlaganfallrisiko ergeben. Überwachungsstation: Bilanz, tägliches Gewicht, Kalium und Kreatinin täglich. Nach zwei Tagen Normalstation, ausführliches Echo, Beginn der Herzinsuffizienz-Therapie nach Kardiologie-Konsil, Abklärung auf Koronarkrankheit. Vor Entlassung erklärt: täglich wiegen, bei 2 kg Zunahme in drei Tagen zum Hausarzt, Wassertablette morgens nehmen. Arztbrief: Diagnose, Auslöser, Zielgewicht, SpO₂ ohne Sauerstoff 92 %, Medikationsplan, Kontrolle von Kalium und Kreatinin nach einer Woche, Lungenfunktion ambulant im stabilen Zustand.'
    }
  }
});
