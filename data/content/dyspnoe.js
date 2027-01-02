STUDY_CONTENT.add({
  units: ['dyspnoe'],
  title: 'Leitsymptom Dyspnoe',
  verified: '2026-12-22',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (DGP, AWMF 020-021, 2021)',
    'ESC-Leitlinie Herzinsuffizienz (ESC 2026)',
    'ESC-Leitlinie Akute Lungenembolie (ESC/ERS 2019)',
    'Nationale VersorgungsLeitlinie COPD (NVL, 2. Auflage 2021)',
    'S2k-Leitlinie Nichtinvasive Beatmung bei akuter respiratorischer Insuffizienz (DGP, AWMF 020-004, 2023)',
    'S2k-Leitlinie Akuttherapie und Management der Anaphylaxie (AWMF 061-025, 2021)',
    'S3-Leitlinie Palliativmedizin für Patienten mit einer nicht heilbaren Krebserkrankung (AWMF 128-001OL, 2020)'
  ],
  sources: ['Lernkarten S. 366–368', '444 S. 153–157 (Tabellen akute/chronische Dyspnoe, handschriftliche Merkschemata)'],
  lecture: [
    { h: '1. Einführung', html: `<p><b>Dyspnoe</b> heißt Atemnot oder Luftnot. Sie ist ein <b>Gefühl</b> und ein Leitsymptom, keine Diagnose. Finden Sie schnell die gefährliche Ursache und stabilisieren Sie gleichzeitig.</p>
<ul><li><b>Tachypnoe</b> = Atemfrequenz über 20/min, ein Messwert.</li>
<li><b>Hypoxämie</b> = zu wenig Sauerstoff im Blut, ebenfalls ein Messwert.</li>
<li>Starke Luftnot bei normaler Sättigung gibt es z. B. bei Lungenembolie, Anämie oder Panik.</li></ul>
<table><tr><th>Form</th><th>Zeit</th><th>Typische Ursachen</th></tr>
<tr><td>Akut</td><td>Minuten bis Tage</td><td>Lungenödem, Lungenembolie, Pneumothorax, Asthmaanfall, Pneumonie, Infarkt, Anaphylaxie</td></tr>
<tr><td>Chronisch</td><td>Meist über 4 Wochen</td><td>Herzinsuffizienz, COPD, Asthma, Lungenfibrose, Anämie</td></tr>
<tr><td>Akut auf chronisch</td><td>Plötzlich schlechter</td><td>COPD-Exazerbation, dekompensierte Herzinsuffizienz oder neue zweite Ursache</td></tr></table>
<p class="kt"><b>Merke:</b> Akute Dyspnoe ist ein Notfall, bis das Gegenteil feststeht.</p>` },
    { h: '2. Grundlagen', html: `<p>Sauerstoff braucht vier Stationen. Gehen Sie sie der Reihe nach durch, dann vergessen Sie keine Ursache.</p>
<table><tr><th>Station</th><th>Störung</th></tr>
<tr><td>1. Atemwege und Atempumpe</td><td>Fremdkörper, Asthma, COPD, Muskelschwäche, Pneumothorax</td></tr>
<tr><td>2. Lungenbläschen</td><td>Pneumonie, Lungenödem, Lungenfibrose</td></tr>
<tr><td>3. Kreislauf</td><td>Lungenembolie, Herzinsuffizienz, Tamponade</td></tr>
<tr><td>4. Blut und Gewebe</td><td>Anämie, Kohlenmonoxid, Azidose, Sepsis</td></tr></table>
<p><b>Zwei Formen des Lungenversagens</b> in der Blutgasanalyse (BGA):</p>
<ul><li><b>Typ 1:</b> Nur der Sauerstoff ist niedrig. Kohlendioxid wird durch schnelles Atmen noch abgegeben.</li>
<li><b>Typ 2:</b> Zusätzlich ist Kohlendioxid hoch, weil zu wenig Luft bewegt wird. Gefährlicher: Der Patient erschöpft und wird schläfrig.</li></ul>
<p class="kt"><b>Merke:</b> Nur Sauerstoff niedrig = Lunge krank. Kohlendioxid zusätzlich hoch = Atempumpe versagt, an Beatmung denken.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Das Atemzentrum vergleicht Bedarf und Leistung. Passt der Aufwand nicht zum Ergebnis, entsteht Atemnot. Angst verstärkt sie, darum hilft ruhiges Auftreten.</p>
<table><tr><th>Krankheit</th><th>Was passiert</th><th>Befund</th></tr>
<tr><td>Lungenödem</td><td>Linkes Herz staut Blut zurück, Wasser in den Bläschen</td><td>Feuchtes Rasseln, schlechter im Liegen</td></tr>
<tr><td>Lungenembolie</td><td>Gerinnsel verstopft Lungenarterie, rechtes Herz überlastet</td><td>Luftnot bei <b>freier</b> Lunge, schneller Puls</td></tr>
<tr><td>Asthma, COPD</td><td>Enge Bronchien, Luft kommt schlecht heraus</td><td>Giemen, lange Ausatmung</td></tr>
<tr><td>Pneumothorax</td><td>Luft im Pleuraspalt, Lunge fällt zusammen</td><td>Einseitig leise, hypersonor</td></tr>
<tr><td>Azidose</td><td>Körper atmet Säure als Kohlendioxid ab</td><td>Tiefe Atmung, freie Lunge, gute Sättigung</td></tr></table>
<p><b>Orthopnoe:</b> Im Liegen fließt mehr Blut aus den Beinen zum Herzen. Ein schwaches linkes Herz schafft das nicht, das Blut staut sich in die Lunge.</p>
<p class="kt"><b>Merke:</b> Luftnot im Liegen, die im Sitzen besser wird, spricht für das linke Herz.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Warnzeichen</th><th>Warum gefährlich?</th></tr>
<tr><td>Spricht nur einzelne Wörter</td><td>Luft reicht nicht für einen Satz</td></tr>
<tr><td>Atemfrequenz über 25–30/min oder unter 10/min</td><td>Hohe Atemarbeit oder drohender Atemstillstand</td></tr>
<tr><td>Stille Lunge</td><td>Fast keine Luft strömt, schlimmer als lautes Giemen</td></tr>
<tr><td>Schläfrig, verwirrt</td><td>Kohlendioxid steigt oder Sauerstoff fehlt</td></tr>
<tr><td>Paradoxe Atmung (Bauch zieht sich beim Einatmen ein)</td><td>Zwerchfell (Diaphragma) erschöpft oder gelähmt</td></tr>
<tr><td>Zyanose, Blutdruck unter 90 mmHg systolisch</td><td>Sauerstoffmangel, Schock</td></tr></table>
<p><b>Chronische Luftnot</b> misst man an der Belastung: beim Herzen mit NYHA I–IV, bei der Lunge mit mMRC.</p>
<table><tr><th>mMRC</th><th>Atemnot</th></tr>
<tr><td>0</td><td>Nur bei starker Anstrengung</td></tr>
<tr><td>1</td><td>Bei schnellem Gehen oder leichtem Anstieg</td></tr>
<tr><td>2</td><td>In der Ebene langsamer als Gleichaltrige oder Pausen</td></tr>
<tr><td>3</td><td>Stopp nach etwa 100 Metern</td></tr>
<tr><td>4</td><td>Beim Anziehen, verlässt das Haus nicht</td></tr></table>
<p class="kt"><b>Merke:</b> Einzelne Wörter, stille Lunge, Schläfrigkeit oder niedriger Blutdruck: sofort Hilfe holen.</p>` },
    { h: '5. Anamnese', html: `<p>Bei schwerer Luftnot kurze Ja-Nein-Fragen stellen und gleichzeitig behandeln. Auch Angehörige und Rettungsdienst fragen.</p>
<table><tr><th>Beginn</th><th>Denken Sie an</th></tr>
<tr><td>Sekunden bis Minuten</td><td>Lungenembolie, Pneumothorax, Fremdkörper, Anaphylaxie, Rhythmusstörung, Infarkt</td></tr>
<tr><td>Stunden</td><td>Lungenödem, Asthmaanfall, Azidose</td></tr>
<tr><td>Tage</td><td>Pneumonie, COPD-Exazerbation, Pleuraerguss</td></tr>
<tr><td>Wochen bis Monate</td><td>Herzinsuffizienz, COPD, Fibrose, Tumor, Anämie</td></tr></table>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann bekommen Sie schlecht Luft? Plötzlich oder langsam?“</td><td>Siehe oben; beim Essen: Fremdkörper</td></tr>
<tr><td>„Wie viele Stockwerke schaffen Sie? Und vor einem halben Jahr?“</td><td>Schweregrad, Verlauf</td></tr>
<tr><td>„Mit wie vielen Kissen schlafen Sie? Wachen Sie nachts auf?“</td><td>Herz; Husten gegen Morgen: Asthma</td></tr>
<tr><td>„Tut die Brust weh? Beim Einatmen stärker? Oder drückt es?“</td><td>Atemabhängig: Embolie, Pneumothorax; Druck: Koronarsyndrom</td></tr>
<tr><td>„Husten, Auswurf, Blut? Fieber?“</td><td>Eitrig: Pneumonie; rosa-schaumig: Lungenödem; Blut: Embolie, Tumor</td></tr>
<tr><td>„Ist ein Bein dicker? Operation, Gips, lange Reise, Pille, Krebs, Thrombose?“</td><td>Lungenembolie</td></tr>
<tr><td>„Etwas Neues gegessen oder eingenommen? Insektenstich? Juckt es?“</td><td>Anaphylaxie</td></tr>
<tr><td>„Herz- oder Lungenkrankheit? Rauchen Sie? Womit arbeiten Sie?“</td><td>COPD, Herzinsuffizienz, Asbestose</td></tr>
<tr><td>„Welche Tabletten nehmen Sie? Welche weggelassen?“</td><td>Diuretikum vergessen; ACE-Hemmer: Angioödem; Betablocker: Asthma; Ticagrelor: Luftnot</td></tr></table>
<p class="kt"><b>Merke:</b> Schlagartiger Beginn heißt Embolie, Pneumothorax oder Fremdkörper, bis sie ausgeschlossen sind.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Schritt 1 – ABCDE:</b> Jedes Problem sofort behandeln, erst dann weitergehen.</p>
<table><tr><th>Buchstabe</th><th>Prüfen</th><th>Tun</th></tr>
<tr><td>A – Atemweg</td><td>Spricht er? Stridor? Schwellung? Fremdkörper?</td><td>Freimachen, Anästhesie rufen</td></tr>
<tr><td>B – Atmung</td><td>Frequenz <b>selbst zählen</b>, SpO₂, abhören, beklopfen</td><td>Aufsetzen, Sauerstoff nach Ziel, Spannungspneumothorax entlasten</td></tr>
<tr><td>C – Kreislauf</td><td>Puls, Blutdruck, Halsvenen, Rekapillarisierungszeit</td><td>Zugang, Monitor, EKG</td></tr>
<tr><td>D – Bewusstsein</td><td>Wach? Verwirrt? Blutzucker</td><td>Schläfrig: sofort BGA</td></tr>
<tr><td>E – Entkleiden</td><td>Beine, Ausschlag, Fieber, Verletzungen</td><td>Wärme erhalten</td></tr></table>
<p><b>Schritt 2 – gezielt</b>, immer im Seitenvergleich:</p>
<table><tr><th>Atemgeräusch</th><th>Klopfschall und Zusatz</th><th>Spricht für</th></tr>
<tr><td>Beidseits feuchtes Rasseln unten</td><td>Gestaute Halsvenen, Ödeme</td><td>Lungenödem</td></tr>
<tr><td>Giemen, lange Ausatmung</td><td>Hypersonor</td><td>Asthma, COPD</td></tr>
<tr><td>Einseitig Rasseln</td><td>Gedämpft, Fieber, Stimmfremitus verstärkt</td><td>Pneumonie</td></tr>
<tr><td>Einseitig leise</td><td>Hypersonor, plötzlicher Schmerz</td><td>Pneumothorax</td></tr>
<tr><td>Einseitig leise unten</td><td>Gedämpft, Stimmfremitus schwach</td><td>Pleuraerguss</td></tr>
<tr><td>Knistern am Ende der Einatmung</td><td>Trommelschlägelfinger</td><td>Lungenfibrose</td></tr>
<tr><td>Frei</td><td>Schneller Puls, dickes Bein (über 3 cm Differenz)</td><td>Lungenembolie; auch Anämie, Azidose</td></tr></table>
<ul><li><b>Stridor</b> beim Einatmen: Enge in den oberen Atemwegen. <b>Giemen</b> beim Ausatmen: enge Bronchien.</li>
<li><b>Epiglottitis möglich</b> (hohes Fieber, Speichelfluss, kloßige Sprache): <b>nie</b> mit dem Spatel in den Rachen, der Atemweg kann sich verschließen.</li></ul>
<p class="kt"><b>Merke:</b> Einseitig leise: hypersonor = Luft, gedämpft = Flüssigkeit.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Untersuchung</th><th>Wann</th><th>Was Sie suchen</th></tr>
<tr><td>Pulsoxymetrie</td><td>Sofort</td><td>Falsch hoch bei Kohlenmonoxid, unzuverlässig bei kalten Fingern</td></tr>
<tr><td>12-Kanal-EKG</td><td>In 10 Minuten</td><td>ST-Hebung: Herzkatheter; Vorhofflimmern; Rechtsherzbelastung</td></tr>
<tr><td>BGA</td><td>Schwere Luftnot, SpO₂ unter 92 %, Schläfrigkeit, COPD</td><td>pO₂, pCO₂, pH, Laktat; Sauerstoffmenge dazuschreiben</td></tr>
<tr><td>Labor</td><td>Mit dem Zugang</td><td>Blutbild, CRP, Elektrolyte, Kreatinin, Glukose, Troponin, NT-proBNP</td></tr>
<tr><td>Sonographie</td><td>Am Bett</td><td>B-Linien, Erguss, fehlendes Lungengleiten, großes rechtes Herz, Beinvenen</td></tr>
<tr><td>Röntgen-Thorax</td><td>Wenn stabil</td><td>Stauung, Infiltrat, Pneumothorax; bei Embolie oft normal</td></tr>
<tr><td>CT-Angiographie</td><td>Verdacht auf Embolie</td><td>Vorher Allergie, Kreatinin, Schilddrüse, Schwangerschaft klären; bei Instabilen nicht verzögern</td></tr></table>
<ul><li><b>NT-proBNP</b> unter 300 pg/ml: akute Herzinsuffizienz unwahrscheinlich. Hohe Werte gibt es auch im Alter und bei Nierenschwäche.</li>
<li><b>D-Dimer</b> nur, wenn die Embolie nach Wells-Score <b>nicht</b> wahrscheinlich ist. Negativ schließt aus. Grenze über 50 Jahren: Alter × 10 µg/l.</li>
<li><b>Hohe Wahrscheinlichkeit:</b> direkt ins CT.</li>
<li><b>Troponin</b> zeigt Herzmuskelschaden, auch bei Embolie. Wiederholen.</li>
<li><b>BGA lesen:</b> pO₂ unter 60 mmHg? pCO₂ über 45 mmHg? pH unter 7,35?</li>
<li><b>Chronische Dyspnoe:</b> Blutbild, TSH, NT-proBNP, EKG, Röntgen, Spirometrie, Echo; bei Unklarheit z. B. Spiroergometrie. NT-proBNP unter 125 pg/ml: chronische Herzinsuffizienz unwahrscheinlich.</li></ul>
<p class="kt"><b>Merke:</b> Ein <b>normales</b> pCO₂ im schweren Asthmaanfall ist ein Alarmzeichen: Der Patient erschöpft.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Ordnen Sie nach Gruppen: Herz, Lunge, obere Atemwege, Stoffwechsel und Blut, Nerven und Muskeln, Psyche, Sonstige.</p>
<table class="mix"><tr><th>Krankheit</th><th>Merkmal</th><th>Entscheidender Test</th></tr>
<tr><td><b>Lungenödem</b></td><td>Schlechter im Liegen, Rasseln beidseits</td><td>B-Linien, Röntgen, NT-proBNP, Echo</td></tr>
<tr><td><b>Akutes Koronarsyndrom</b></td><td>Brustdruck, Schweiß; bei Älteren und Diabetikern oft nur Luftnot</td><td>EKG, Troponin</td></tr>
<tr><td><b>Perikardtamponade</b></td><td>Blutdruck niedrig, Halsvenen gestaut, leise Herztöne</td><td>Echo</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzlich, Lunge frei, Thromboserisiko</td><td>Wells-Score, D-Dimer, CT-Angiographie</td></tr>
<tr><td><b>Pneumothorax</b></td><td>Plötzlich, einseitig leise</td><td>Sonographie, Röntgen; Spannung klinisch</td></tr>
<tr><td><b>Asthmaanfall</b></td><td>Jung, anfallsartig, Giemen</td><td>Peak-Flow, besser auf Salbutamol</td></tr>
<tr><td><b>COPD-Exazerbation</b></td><td>Raucher, mehr eitriger Auswurf</td><td>BGA</td></tr>
<tr><td><b>Pneumonie</b></td><td>Fieber, einseitiges Rasseln</td><td>CRP, Röntgen</td></tr>
<tr><td><b>Anaphylaxie</b></td><td>Minuten nach Auslöser, Quaddeln</td><td>Klinisch, sofort behandeln</td></tr>
<tr><td><b>Azidose</b> (Kussmaul-Atmung)</td><td>Tief, regelmäßig, Lunge frei</td><td>BGA, Glukose, Ketone</td></tr>
<tr><td><b>Anämie</b></td><td>Blass, Sättigung normal</td><td>Hämoglobin</td></tr>
<tr><td><b>Muskelschwäche</b></td><td>Sättigung fällt erst spät</td><td>Vitalkapazität</td></tr>
<tr><td><b>Hyperventilation</b></td><td>Kribbeln, Angst, Sättigung 98–100 %</td><td>pCO₂ niedrig; Ausschlussdiagnose</td></tr></table>
<p>Erstes Giemen im hohen Alter: zuerst an das Herz denken, weil auch Stauung die Bronchien eng macht.</p>
<p class="kt"><b>Merke:</b> „Psychogen“ ist die letzte Diagnose, nach Ausschluss von Embolie, Herz, Asthma und Azidose.</p>` },
    { h: '9. Therapie', html: `<p><b>Sofort für alle:</b> Oberkörper hoch, Beine tief (bei Schock flach) → Sauerstoff nach Ziel → Monitor → Zugang mit Blutentnahme → beruhigen → früh Hilfe holen.</p>
<table><tr><th>Patient</th><th>Sauerstoff ab</th><th>Ziel-SpO₂</th></tr>
<tr><td>Ohne Risiko für hohes Kohlendioxid</td><td>SpO₂ unter 92 %</td><td>92–96 %</td></tr>
<tr><td>Mit Risiko: COPD, starkes Übergewicht mit Hypoventilation, Muskelkrankheit</td><td>SpO₂ unter 88 %</td><td>88–92 %</td></tr>
<tr><td>Kohlenmonoxid</td><td>Immer</td><td>100 % Sauerstoff über dichte Maske, kein Zielwert</td></tr></table>
<ul><li><b>Geräte:</b> Nasenbrille 1–6 l/min, einfache Maske 5–10 l/min, Maske mit Reservoir 10–15 l/min.</li>
<li><b>COPD:</b> mit 1–2 l/min oder Venturi-Maske beginnen, BGA nach 30–60 Minuten. Zu viel Sauerstoff lässt Kohlendioxid steigen.</li>
<li><b>Lebensbedrohliche Hypoxämie:</b> Sauerstoff nie verweigern, denn Sauerstoffmangel tötet schneller.</li></ul>
<table><tr><th>Ursache</th><th>Erste Behandlung (Erwachsene)</th><th>Vorsicht</th></tr>
<tr><td>Lungenödem</td><td>Furosemid 40 mg i.v. (bei Dauertherapie doppelte orale Tagesdosis), Glyceroltrinitrat bei systolisch über 110 mmHg, früh CPAP</td><td>Kein Nitrat bei Aortenstenose oder nach Sildenafil; Kalium</td></tr>
<tr><td>Asthmaanfall</td><td>Salbutamol 2–4 Hübe (je 100 µg) über Spacer alle 10–20 min, schwer: plus Ipratropium 0,5 mg; Prednisolon 50–100 mg</td><td>Keine Beruhigungsmittel; Kalium sinkt</td></tr>
<tr><td>COPD-Exazerbation</td><td>Salbutamol + Ipratropium, Prednisolon 40 mg/d für 5 Tage, Antibiotikum bei eitrigem Auswurf</td><td>pH ≤ 7,35 mit hohem pCO₂: NIV</td></tr>
<tr><td>Lungenembolie</td><td>Antikoagulation schon bei hohem Verdacht. Stabil: niedermolekulares Heparin oder Apixaban/Rivaroxaban. Instabil: unfraktioniertes Heparin 80 IE/kg i.v. und Lyse</td><td>Blutungsrisiko, Niere; Lyse nur mit Oberarzt</td></tr>
<tr><td>Spannungspneumothorax</td><td>Sofort entlasten: 2. ICR medioklavikular oder 4.–5. ICR vordere Axillarlinie, dann Thoraxdrainage</td><td>Nicht auf Röntgen warten</td></tr>
<tr><td>Anaphylaxie</td><td>Adrenalin 0,5 mg i.m. Oberschenkel außen, nach 5–10 min wiederholbar; Volumen, Sauerstoff</td><td>Antihistaminikum und Kortison erst danach</td></tr>
<tr><td>Pneumonie</td><td>Antibiotikum nach Schweregrad, bei Sepsis innerhalb einer Stunde</td><td>Vorher Blutkulturen, Allergie</td></tr>
<tr><td>Fremdkörper</td><td>Husten lassen. Unwirksam: 5 Rückenschläge, 5 Oberbauchkompressionen im Wechsel. Bewusstlos: Reanimation</td><td>Unter 1 Jahr Brustkorb- statt Bauchkompressionen</td></tr></table>
<ul><li><b>CPAP</b> gibt dauernden Druck und hilft beim Lungenödem. <b>NIV</b> nimmt zusätzlich Atemarbeit ab und hilft bei hohem Kohlendioxid.</li>
<li><b>Keine NIV</b> bei Atemstillstand, verlegtem Atemweg, fehlenden Schutzreflexen, massivem Erbrechen: Intubation.</li>
<li><b>Erfolg der NIV</b> nach 1–2 Stunden prüfen.</li>
<li><b>Hyperventilation:</b> beruhigen, langsam ausatmen lassen. Keine Rückatmung in die Tüte, weil der Sauerstoff gefährlich sinken kann.</li>
<li><b>Palliativ:</b> Morphin 2,5–5 mg oral alle 4 Stunden, bei Nierenschwäche weniger. Abführmittel dazu.</li></ul>
<p class="kt"><b>Merke:</b> Sauerstoffziel 92–96 %, bei COPD 88–92 %. Sauerstoff steuern, nie vorenthalten.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Übergabe und Triage:</b> Schwere Luftnot kommt sofort in den Schockraum oder ans Monitorbett.</li>
<li><b>Erste 10 Minuten, klare Ansagen:</b> „Oberkörper hoch, Monitor an, zwei Liter Sauerstoff, Ziel 88 bis 92 Prozent. Ich lege den Zugang. Danach EKG.“</li>
<li><b>Oberarzt rufen</b> bei den Kriterien unten oder wenn Sie unsicher sind.</li>
<li><b>SBAR:</b> „Herr M., 71 Jahre, schwere Luftnot, SpO₂ 86 Prozent unter zwei Litern. Bekannte COPD. Ich denke an ein Lungenödem und möchte CPAP beginnen. Können Sie kommen?“</li>
<li><b>Aufklären:</b> „Ich bleibe bei Ihnen. Sie bekommen jetzt Sauerstoff, und wir finden die Ursache.“</li>
<li><b>Patientenwille:</b> früh nach Patientenverfügung und Intubation fragen.</li>
<li><b>Wohin?</b> Intensivstation: Beatmung, Schock, steigendes Kohlendioxid. Überwachungsstation: NIV. Ambulant: Ursache klar, SpO₂ in Ruhe <b>und</b> beim Gehen gut.</li>
<li><b>Dokumentieren:</b> Uhrzeit, Atemfrequenz, SpO₂ <b>mit Sauerstoffmenge</b>, jede Dosis. Nach jeder Maßnahme neu beurteilen.</li>
<li><b>Arztbrief:</b> Ursache, Sättigung ohne Sauerstoff, Medikamente, Kontrollen, Warnzeichen.</li></ol>
<p><b>Oberarzt sofort:</b> SpO₂ unter 90 % trotz Sauerstoff, Bedarf über 6 l/min, Atemfrequenz über 30/min, Schläfrigkeit, Stridor, Blutdruck unter 90 mmHg, pH unter 7,35, ST-Hebung.</p>
<p class="kt"><b>Merke:</b> Früh rufen ist professionell.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Diese vier Notfälle erkennt und behandelt man <b>klinisch</b>, bevor Bilder da sind:</p>
<table><tr><th>Notfall</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td>Spannungspneumothorax</td><td>Einseitig kein Atemgeräusch, gestaute Halsvenen, Blutdruck fällt</td><td>Sofort entlasten</td></tr>
<tr><td>Verlegter Atemweg</td><td>Stridor oder Stille, Griff an den Hals</td><td>Fremdkörpermanöver, Adrenalin bei Anaphylaxie, Anästhesie und HNO</td></tr>
<tr><td>Lungenembolie mit Schock</td><td>Blutdruck unter 90 mmHg, freie Lunge, großes rechtes Herz</td><td>Heparin, Lyse, Intensivteam</td></tr>
<tr><td>Erschöpfung</td><td>Atemfrequenz <b>fällt</b>, schläfrig, pCO₂ steigt</td><td>Maskenbeatmung, NIV oder Intubation</td></tr></table>
<ul><li><b>Kohlenmonoxid:</b> Das Pulsoxymeter zeigt falsch normale Werte. Die BGA mit CO-Hämoglobin klärt es.</li>
<li><b>Angioödem durch ACE-Hemmer:</b> Ursache ist Bradykinin, Adrenalin hilft unsicher. Atemweg früh sichern, Icatibant (zulassungsüberschreitend) mit dem Oberarzt besprechen, ACE-Hemmer nie wieder.</li>
<li><b>Epiglottitis:</b> sitzen lassen, das Atemwegsteam kommt zum Patienten.</li></ul>
<p class="kt"><b>Merke:</b> Ruhiger und wacher = besser. Ruhiger und schläfrig = Atemversagen.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> „Zuerst prüfe ich nach ABCDE, ob der Patient vital bedroht ist“ → Sofortmaßnahmen mit Sauerstoffziel → Anamnese (Beginn) → Differenzialdiagnosen, gefährliche zuerst → Diagnostik mit Begründung → Therapie → Überwachung, Oberarzt.</p>
<p><b>Beispiel:</b> Plötzliche Luftnot, freie Lunge, dickes Bein → Lungenembolie → Wells-Score über 4 → CT-Angiographie statt D-Dimer → Antikoagulation schon vor dem CT.</p>
<p><b>Häufige Fehler:</b> Embolie bei normaler Sättigung ausschließen, D-Dimer bei hoher Wahrscheinlichkeit, Röntgen beim Spannungspneumothorax, Anämie vergessen.</p>
<p><span class="tag new">NEU</span> <b>Europäische Leitlinie 2026:</b> Statt „akuter“ spricht man von <b>dekompensierter Herzinsuffizienz</b>. Einteilung: vermindert (LVEF unter 50 %) oder erhalten (ab 50 %).</p>
<p class="kt"><b>Merke:</b> Immer mit ABCDE beginnen und jeden Test begründen.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfallschema)</dd><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>CO</dt><dd>Kohlenmonoxid</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CPAP</dt><dd>kontinuierlicher positiver Atemwegsdruck</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>HNO</dt><dd>Hals-Nasen-Ohren-Heilkunde</dd><dt>ICR</dt><dd>Interkostalraum (Raum zwischen zwei Rippen)</dd><dt>IE</dt><dd>Internationale Einheiten</dd><dt>LVEF</dt><dd>linksventrikuläre Ejektionsfraktion</dd><dt>mMRC</dt><dd>modified Medical Research Council (Atemnot-Skala)</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>NT-proBNP</dt><dd>N-terminales pro B-Typ natriuretisches Peptid</dd><dt>NYHA</dt><dd>New York Heart Association (Einteilung der Herzinsuffizienz)</dd><dt>pCO₂ / pO₂</dt><dd>Kohlendioxid- / Sauerstoffpartialdruck</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation (Übergabeschema)</dd><dt>SpO₂</dt><dd>pulsoxymetrische Sauerstoffsättigung</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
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
    { text: 'Die ESC-Leitlinie 2026 ersetzt „akute“ durch „dekompensierte“ Herzinsuffizienz und unterscheidet nur noch LVEF < 50 % und ≥ 50 %. Die Ausschlussgrenzen für NT-proBNP (300 und 125 pg/ml) gelten weiter. Furosemid i.v.: 40 mg oder das Doppelte der oralen Tagesdosis.', ref: 'ESC-Leitlinie Herzinsuffizienz (2026)' }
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
    { q: 'Welche Ziel-SpO₂ gilt bei akuter Dyspnoe ohne Risiko für einen CO₂-Anstieg (Hyperkapnie)?', a: '92–96 %.' },
    { q: 'Welche Ziel-SpO₂ gilt bei COPD mit Risiko für einen CO₂-Anstieg (Hyperkapnie)?', a: '88–92 %.' },
    { q: 'Unter welchem NT-proBNP-Wert ist bei akuter Luftnot eine akute Herzinsuffizienz unwahrscheinlich?', a: '< 300 pg/ml.' },
    { q: 'Wofür spricht ein Stridor beim Einatmen (inspiratorischer Stridor)?', a: 'Für eine Enge der oberen (extrathorakalen) Atemwege, z. B. durch Fremdkörper, Epiglottitis oder Larynxödem.' },
    { q: 'Welche Ursache hat eine Kussmaul-Atmung?', a: 'Eine metabolische Azidose, z. B. diabetische Ketoazidose oder Urämie. Die tiefe Atmung gibt Säure als CO₂ ab (Kompensation).' },
    { q: 'Welche drei Zeichen gehören zur Beck-Trias der Perikardtamponade?', a: 'Hypotonie, gestaute Halsvenen, leise Herztöne.' },
    { q: 'Ab welchem Volumen ist ein Pleuraerguss sonographisch bzw. im Röntgen p. a. sichtbar?', a: 'Sono ab ca. 20 ml, Röntgen p. a. ab ca. 200 ml.' },
    { q: 'Wann bestimmen Sie D-Dimere bei V. a. Lungenembolie?', a: 'Nur bei nicht hoher klinischer Wahrscheinlichkeit (Wells/Genfer Score); bei hoher Wahrscheinlichkeit direkt CT-Angiographie.' },
    { q: 'Was ist die häufigste Ursache chronischer Dyspnoe beim älteren Patienten?', a: 'Herzinsuffizienz (neben COPD).' },
    { q: 'Was ist der Unterschied zwischen Dyspnoe, Tachypnoe und Hypoxämie?', a: 'Dyspnoe = Gefühl der Atemnot; Tachypnoe = Atemfrequenz > 20/min; Hypoxämie = zu wenig Sauerstoff im Blut.' },
    { q: 'Welche vier Stationen gehen Sie durch, um Ursachen der Dyspnoe abzuleiten?', a: 'Atemwege/Atempumpe, Lungenbläschen, Kreislauf, Blut/Gewebe.' },
    { q: 'Warum ist die Luftnot bei Linksherzinsuffizienz im Liegen schlimmer?', a: 'Im Liegen fließt mehr Blut zum Herzen zurück; das schwache linke Herz staut es in die Lunge.' },
    { q: 'Einseitig leises Atemgeräusch: Wie unterscheidet die Perkussion Pneumothorax und Pleuraerguss?', a: 'Pneumothorax: hypersonor (Luft). Pleuraerguss: gedämpft (Flüssigkeit).' },
    { q: 'Akute Dyspnoe bei freier Lunge und Tachykardie – woran denken Sie zuerst?', a: 'Lungenembolie.' },
    { q: 'Was bedeutet ein normales pCO₂ im schweren Asthmaanfall?', a: 'Erschöpfung der Atmung; eigentlich müsste es durch die schnelle Atmung niedrig sein.' },
    { q: 'Warum schadet zu viel Sauerstoff bei COPD?', a: 'Blut fließt in schlecht belüftete Lungenteile und der Atemantrieb sinkt; das Kohlendioxid steigt bis zur CO₂-Narkose.' },
    { q: 'Wann beginnen Sie bei einer COPD-Exazerbation mit nichtinvasiver Beatmung (NIV)?', a: 'Bei pH ≤ 7,35 mit erhöhtem pCO₂ trotz medikamentöser Behandlung.' },
    { q: 'Warum ist die Pulsoxymetrie bei Kohlenmonoxidvergiftung unbrauchbar?', a: 'Sie hält Kohlenmonoxid-Hämoglobin für Sauerstoff-Hämoglobin und zeigt normale Werte. CO-Hämoglobin in der BGA messen.' },
    { q: 'Welche Untersuchungen klären die meisten Fälle chronischer Dyspnoe?', a: 'Blutbild, NT-proBNP, EKG, Röntgen-Thorax, Spirometrie und Echokardiographie.' },
    { q: 'Ein Patient mit schwerer Luftnot wird plötzlich ruhig und schläfrig. Was bedeutet das, und was tun Sie?', a: 'Drohendes Atemversagen mit CO₂-Anstieg: Hilfe rufen, BGA, Beatmung vorbereiten.' }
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
