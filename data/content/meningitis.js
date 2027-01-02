STUDY_CONTENT.add({
  units: ['meningitis'],
  title: 'Meningitis',
  verified: '2026-12-24',
  tiefe: 'voll',

  guidelines: [
    'S2k-Leitlinie Ambulant erworbene bakterielle (eitrige) Meningoenzephalitis im Erwachsenenalter (DGN, AWMF 030-089, 2023)',
    'ESCMID-Leitlinie Diagnose und Therapie der akuten bakteriellen Meningitis (ESCMID 2016)',
    'RKI-Ratgeber Meningokokken-Erkrankungen und STIKO-Empfehlungen zur Chemoprophylaxe und Impfung (RKI/STIKO 2024)',
    'Infektionsschutzgesetz §§ 6, 7 (Meldepflicht, Stand 2024)'
  ],
  sources: ['Amboss-Zusammenfassung S. 273–275', '444 S. 613–618', 'Innere Medizin in Frage und Antwort S. 115', 'Lehrbuch KP Medizin S. 67–68, 253–254'],

  lecture: [
    { h: '1. Einführung', html: `<p>Freitag, 21 Uhr, Notaufnahme. Ein Student, 20 Jahre, hat seit heute Mittag 39,6 °C und stärkste Kopfschmerzen. An den Beinen sehen Sie kleine rote Punkte. Haben Sie Zeit, bis das Labor fertig ist? Nein.</p>
<ul><li><b>Meningitis:</b> Entzündung der Hirnhäute. Ist auch das Gehirn betroffen, heißt sie <b>Meningoenzephalitis</b>.</li>
<li><b>Bakteriell:</b> selten, aber ein Notfall. Ohne Behandlung sterben fast alle Patienten.</li>
<li><b>Viral:</b> viel häufiger und meist gutartig.</li></ul>
<p class="kt"><b>Merke:</b> Fieber, Kopfschmerz und Nackensteife oder Verwirrtheit sind eine bakterielle Meningitis, bis das Gegenteil bewiesen ist. Das erste Antibiotikum soll innerhalb einer Stunde laufen.</p>` },
    { h: '2. Grundlagen', html: `<p>Der Liquor (Nervenwasser) fließt zwischen weicher Hirnhaut und Spinngewebshaut. Normal ist er klar und enthält kaum Abwehrzellen. Bakterien vermehren sich dort deshalb fast ungestört.</p>
<table><tr><th>Wer?</th><th>Typische Bakterien</th></tr>
<tr><td>Erwachsene</td><td><b>Pneumokokken</b> (am häufigsten), dann Meningokokken und Listerien</td></tr>
<tr><td>Jugendliche, Wohnheim</td><td>an <b>Meningokokken</b> denken</td></tr>
<tr><td>Über 50, schwanger, Alkohol, Immunschwäche</td><td>zusätzlich <b>Listerien</b></td></tr>
<tr><td>Neugeborene</td><td>B-Streptokokken, E. coli, Listerien</td></tr>
<tr><td>Nach Kopfoperation, Shunt</td><td>Staphylokokken, gramnegative Bakterien</td></tr></table>
<p><b>Viren:</b> vor allem Enteroviren, außerdem Herpesviren und das FSME-Virus nach Zeckenstich.</p>
<p class="kt"><b>Merke:</b> Alter und Vorgeschichte verraten den Erreger. Beim Erwachsenen führen Pneumokokken, oft ausgehend von Ohr, Nebenhöhle oder Lunge.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Eintritt:</b> Erreger kommen über das Blut, aus Ohr oder Nebenhöhle oder durch ein Leck in der Schädelbasis.</li>
<li><b>Entzündung:</b> Zerfallende Bakterien setzen Giftstoffe frei. Granulozyten strömen ein, der Liquor wird trüb.</li>
<li><b>Undichte Gefäße:</b> Eiweiß tritt in den Liquor über, das Gehirn schwillt an.</li>
<li><b>Verstopfter Abfluss:</b> Eiter behindert den Liquorfluss. Es droht ein Hydrozephalus, also ein Liquorstau.</li>
<li><b>Entzündete Gefäße:</b> Sie können sich verschließen. Folge ist ein Hirninfarkt.</li></ol>
<p><b>Warum sinkt der Zucker und steigt das Laktat?</b> Zellen im Entzündungsgebiet bauen Glukose ohne Sauerstoff ab. Dabei entsteht Laktat.</p>
<p><b>Meningokokken</b> können zusätzlich das Blut überschwemmen. Ihr Endotoxin löst Schock und Gerinnungsversagen aus.</p>
<p class="kt"><b>Merke:</b> Nicht nur das Bakterium schadet, sondern auch die heftige Entzündung. Deshalb gibt man Dexamethason zusammen mit dem Antibiotikum.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td>Fieber, Schüttelfrost</td><td>Reaktion auf die Infektion</td></tr>
<tr><td>Kopfschmerz, Nackensteife</td><td>gereizte, schmerzempfindliche Hirnhäute</td></tr>
<tr><td>Licht- und Lärmscheu, Erbrechen</td><td>Reizung der Hirnhäute, Hirndruck</td></tr>
<tr><td>Verwirrtheit, Schläfrigkeit</td><td>Gehirn beteiligt, Hirndruck</td></tr>
<tr><td>Anfall, Lähmung, Sprachstörung</td><td>gereizte Hirnrinde, Infarkt, Abszess</td></tr>
<tr><td>Nicht wegdrückbare Hautpunkte</td><td>Petechien: Verdacht auf Meningokokken</td></tr></table>
<p><b>Achtung, untypisch:</b></p>
<ul><li><b>Alte und Immunschwache:</b> manchmal nur verwirrt, wenig Fieber.</li>
<li><b>Säuglinge:</b> trinken schlecht, wimmern, sind schlaff. Die Fontanelle ist gespannt, der Nacken oft weich.</li></ul>
<p class="kt"><b>Merke:</b> Die Trias aus Fieber, Kopfschmerz und Nackensteife ist oft unvollständig. Fehlt ein Zeichen, ist die Meningitis nicht ausgeschlossen.</p>
<p class="kt"><b>Merke:</b> Fieber plus Petechien bedeutet Meningokokken-Verdacht: sofort behandeln und isolieren.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Seit wann haben Sie Fieber und Kopfschmerzen? Wie schnell wurde es schlimmer?“</td><td>Stunden: bakteriell. Wochen: Tuberkulose, Pilze</td></tr>
<tr><td>„Hatten Sie zuletzt Ohrenschmerzen, Schnupfen mit Eiter oder Husten?“</td><td>Ausgangsherd suchen</td></tr>
<tr><td>„Hatten Sie einen Unfall oder eine Operation am Kopf? Läuft klare Flüssigkeit aus der Nase?“</td><td>Liquorfistel, Krankenhauskeime</td></tr>
<tr><td>„Ist jemand in Ihrer Umgebung krank? Mit wem wohnen Sie?“</td><td>Meningokokken, Kontaktpersonen</td></tr>
<tr><td>„Nehmen Sie Kortison oder andere Mittel, die das Immunsystem schwächen? Sind Sie schwanger?“</td><td>Listerien, seltene Erreger</td></tr>
<tr><td>„Hatten Sie einen Zeckenstich? Waren Sie im Ausland?“</td><td>FSME, Borreliose, resistente Pneumokokken</td></tr>
<tr><td>„Haben Sie Allergien, vor allem gegen Penicillin? Nehmen Sie Blutverdünner?“</td><td>Antibiotikum und Punktion planen</td></tr></table>
<p>Den Angehörigen fragen Sie: „Ist er anders als sonst? Hat er gekrampft?“ Das Gespräch darf die Behandlung nicht aufhalten.</p>
<p class="kt"><b>Merke:</b> Vor der ersten Dosis immer klären: Beginn, Allergie, Blutverdünner, Immunschwäche, Kontaktpersonen.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Selbstschutz:</b> Mund-Nasen-Schutz, Handschuhe und Kittel anziehen, dem Patienten eine Maske geben.</li>
<li><b>ABCDE:</b> Atemweg, Atmung, Kreislauf, Bewusstsein, ganzer Körper. Niedriger Blutdruck und schneller Puls sprechen für Sepsis.</li>
<li><b>Bewusstsein:</b> Glasgow Coma Scale (GCS) und Pupillen mit Uhrzeit notieren.</li>
<li><b>Nacken:</b> Patient liegt flach. Sie heben den Kopf und führen das Kinn zur Brust. Schmerzhafter Widerstand ist Meningismus.</li>
<li><b>Brudzinski:</b> Beim Kopfbeugen zieht er die Beine an. <b>Kernig:</b> Hüfte und Knie gebeugt, das Strecken des Knies schmerzt.</li>
<li><b>Haut:</b> ganz entkleiden, auch Füße, Gesäß und Bindehäute ansehen. Glas aufdrücken: Petechien bleiben sichtbar.</li>
<li><b>Herdzeichen:</b> Sprache, Gesicht, Arme, Beine, Augenbewegungen, Hören.</li>
<li><b>Ausgangsherd:</b> Trommelfell (Membrana tympani), Knochen hinter dem Ohr, Nebenhöhlen und Lunge untersuchen.</li></ol>
<p class="kt"><b>Merke:</b> Drei Befunde bestimmen den Weg: Bewusstsein, Herdzeichen, Anfall. Ist einer davon auffällig, kommt das CT vor der Punktion.</p>
<p class="kt"><b>Merke:</b> Brudzinski und Kernig sind selten positiv. Ein negativer Test schließt nichts aus.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Blut sofort:</b> zwei Paar Blutkulturen, Blutbild, C-reaktives Protein (CRP), Procalcitonin, Glukose, Laktat, Gerinnung, Nieren- und Leberwerte.</p>
<p><b>Lumbalpunktion (LP):</b> Der Arzt entnimmt Liquor zwischen den Lendenwirbeln. Technik und Gegenanzeigen stehen im Thema „Neurologische Diagnostik und Liquorpunktion“.</p>
<table><tr><th>Liquor</th><th>Bakteriell</th><th>Viral</th><th>Tuberkulös</th></tr>
<tr><td>Aussehen</td><td>trüb, eitrig</td><td>klar</td><td>klar, evtl. Gerinnsel</td></tr>
<tr><td>Zellen/µl</td><td>über 1.000</td><td>unter 1.000</td><td>unter 1.000</td></tr>
<tr><td>Zellart</td><td>Granulozyten</td><td>Lymphozyten</td><td>gemischt</td></tr>
<tr><td>Laktat</td><td>über 3,5 mmol/l</td><td>unter 3,5</td><td>über 3,5</td></tr>
<tr><td>Glukosequotient</td><td>stark erniedrigt</td><td>normal</td><td>erniedrigt</td></tr>
<tr><td>Eiweiß</td><td>stark erhöht</td><td>normal bis leicht erhöht</td><td>stark erhöht</td></tr></table>
<ul><li><b>Erreger finden:</b> Gram-Präparat (schnell), Kultur (mit Resistenztest) und Polymerase-Kettenreaktion (PCR).</li>
<li><b>Gram-Präparat:</b> grampositive Diplokokken sind Pneumokokken, gramnegative Diplokokken Meningokokken.</li>
<li><b>Achtung:</b> Bei etwa einem Drittel der Pneumokokken-Fälle liegen die Zellen unter 1.000/µl, etwa ganz früh.</li>
<li><b>Bildgebung:</b> Das CT sucht Hirndruck, Abszess und einen Eiterherd in Nebenhöhle oder Mastoid.</li></ul>
<p class="kt"><b>Merke:</b> Bakteriell heißt: trüb, über 1.000 Granulozyten, Laktat über 3,5 mmol/l, Zucker niedrig, Eiweiß hoch.</p>
<p class="kt"><b>Merke:</b> Blutkulturen gehen immer vor dem Antibiotikum. Sie dauern eine Minute und retten oft den Erregernachweis.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Virale Meningitis</b></td><td>meist wach; Liquor klar, lymphozytär, Laktat normal</td></tr>
<tr><td><b>Herpes-Enzephalitis</b></td><td>verändertes Wesen, Sprachstörung, Anfälle; MRT: Schläfenlappen betroffen</td></tr>
<tr><td><b>Tuberkulöse Meningitis</b></td><td>Beginn über Wochen, Hirnnervenausfälle; gemischte Zellen, Zucker niedrig</td></tr>
<tr><td><b>Neuroborreliose</b></td><td>brennender Nachtschmerz, Fazialislähmung; Antikörper im Liquor gebildet</td></tr>
<tr><td><b>Hirnabszess</b></td><td>Herdzeichen im Vordergrund; Bild zeigt Ring mit Kontrastmittel</td></tr>
<tr><td><b>Subarachnoidalblutung</b></td><td>Schmerz in Sekunden maximal, anfangs kein Fieber; CT zeigt Blut</td></tr>
<tr><td><b>Sinusvenenthrombose</b></td><td>Kopfschmerz über Tage, Anfälle; Venendarstellung zeigt Verschluss</td></tr>
<tr><td><b>Grippaler Infekt</b></td><td>Kopf- und Gliederschmerz, aber Nacken frei und Bewusstsein klar</td></tr></table>
<p>Können Sie bakteriell und viral nicht sicher trennen, behandeln Sie weiter wie bakteriell, bis Kultur und PCR vorliegen.</p>
<p class="kt"><b>Merke:</b> Laktat trennt am besten: über 3,5 mmol/l bakteriell, darunter eher viral. Wesensänderung oder Sprachstörung: zusätzlich Aciclovir.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Die Reihenfolge ist die wichtigste Prüfungsfrage:</b></p>
<table><tr><th>Wach, kein Herdzeichen, kein Anfall</th><th>Schwer bewusstseinsgestört, Herdzeichen oder neuer Anfall</th></tr>
<tr><td>1. Blutkulturen</td><td>1. Blutkulturen</td></tr>
<tr><td>2. <b>Lumbalpunktion</b> sofort</td><td>2. <b>Dexamethason + Antibiotika</b></td></tr>
<tr><td>3. Dexamethason + Antibiotika</td><td>3. CT des Kopfes</td></tr>
<tr><td>CT nicht nötig</td><td>4. Lumbalpunktion, wenn das CT es erlaubt</td></tr></table>
<p><b>Warum erst CT?</b> Bei einer Schwellung mit Raumnot kann die Punktion eine Einklemmung auslösen: Das Gehirn wird nach unten gedrückt. Auch bei Immunschwäche oder Stauungspapille macht man zuerst das CT.</p>
<p><b>B. Medikamente beim Erwachsenen, ambulant erworben:</b></p>
<table><tr><th>Mittel und Dosis i.v.</th><th>Wozu?</th><th>Beachten</th></tr>
<tr><td><b>Dexamethason</b> 10 mg alle 6 h</td><td>dämpft Entzündung, weniger Hörverlust</td><td>direkt vor oder mit dem Antibiotikum; Blutzucker messen</td></tr>
<tr><td><b>Ceftriaxon</b> 2 g alle 12 h</td><td>Pneumokokken, Meningokokken</td><td>nicht mit Kalziumlösung mischen; Gallenblasengries, Durchfall</td></tr>
<tr><td><b>Ampicillin</b> 2 g alle 4 h</td><td>Listerien</td><td>nicht bei Penicillinallergie; Ausschlag; Dosis bei schwacher Niere anpassen</td></tr>
<tr><td><b>Aciclovir</b> 10 mg/kg alle 8 h</td><td>solange Herpes-Enzephalitis möglich ist</td><td>viel Flüssigkeit, Kreatinin kontrollieren: kann die Niere schädigen</td></tr></table>
<ul><li><b>Krankenhauskeim, Kopfoperation oder Immunschwäche:</b> Vancomycin + Meropenem. Vancomycin-Spiegel messen.</li>
<li><b>Schwere Penicillinallergie:</b> Oberarzt fragen. Gegen Listerien wirkt auch Cotrimoxazol.</li></ul>
<p><b>C. Wenn der Erreger bekannt ist:</b></p>
<table><tr><th>Erreger</th><th>Dauer</th><th>Dexamethason</th></tr>
<tr><td>Pneumokokken</td><td>10–14 Tage</td><td>4 Tage geben</td></tr>
<tr><td>Meningokokken</td><td>7–10 Tage</td><td>beenden, außer eventuell bei Hörstörung</td></tr>
<tr><td>Listerien</td><td>mindestens 21 Tage</td><td>Nutzen unklar, meist beenden</td></tr></table>
<p><b>D. Eiterherd entfernen:</b> Bei Mastoiditis oder Sinusitis operiert die Hals-Nasen-Ohren-Heilkunde (HNO) möglichst in den ersten 24 Stunden. Sonst streut der Herd weiter.</p>
<p><b>E. Virale Meningitis:</b> Schmerzmittel, Fiebersenkung, Flüssigkeit. Sie heilt meist von selbst.</p>
<p class="kt"><b>Merke:</b> Ceftriaxon + Ampicillin + Dexamethason, Beginn innerhalb 1 Stunde. Verzögert sich die Punktion, gibt man die Medikamente vorher.</p>
<p class="kt"><b>Merke:</b> Dexamethason beginnt bei jedem Verdacht. Vier Tage läuft es nur, wenn Pneumokokken nachgewiesen oder wahrscheinlich sind.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage:</b> Die Pflege stuft als sehr dringend ein und bringt den Patienten in ein Einzelzimmer.</li>
<li><b>Sie:</b> ABCDE, zwei Zugänge, Blutkulturen, Kurzanamnese. <b>Oberarzt sofort anrufen</b>, schon beim Verdacht.</li>
<li><b>Aufklären:</b> Risiken der Punktion kurz erklären. Kann der Patient nicht entscheiden und eilt es, gilt sein mutmaßlicher Wille.</li>
<li><b>Labor anrufen:</b> Liquor persönlich bringen lassen. Zellen zerfallen schnell.</li>
<li><b>Intensivstation:</b> in den ersten Tagen für alle bakteriellen Fälle. GCS und Pupillen anfangs stündlich.</li>
<li><b>Konsil HNO</b> am Aufnahmetag: Ausgangsherd und Hören prüfen.</li>
<li><b>Meldung:</b> Meningokokken schon beim Verdacht namentlich, spätestens nach 24 Stunden, an das Gesundheitsamt.</li>
<li><b>Entlassung:</b> Hörtest, neurologische Kontrolle, Impfungen prüfen. Bei Ausfällen Rehabilitation.</li></ol>
<p><b>Isolierung und Kontaktpersonen bei Meningokokken:</b></p>
<ul><li>Isolieren bis 24 Stunden nach Beginn der wirksamen Therapie.</li>
<li>Enge Kontakte erhalten schnell ein Antibiotikum, spätestens 10 Tage nach dem letzten Kontakt. Eng heißt: Haushalt, Kuss, ungeschützte Intubation.</li>
<li><b>Mittel:</b> Rifampicin 600 mg alle 12 h für 2 Tage <b>oder</b> Ciprofloxacin 500 mg einmal. In der Schwangerschaft Ceftriaxon 250 mg einmal i.m.</li></ul>
<p><b>Dokumentieren:</b> Uhrzeit von Aufnahme, Blutkultur, erster Dosis und Punktion, dazu GCS, Hautbefund, Aufklärung und Meldung.</p>
<p><b>Patientengerecht:</b> „Die Häute um Ihr Gehirn sind entzündet. Wir geben sofort Medikamente und untersuchen das Nervenwasser.“</p>
<p class="kt"><b>Merke:</b> Meningokokken heißt vier Aufgaben: behandeln, isolieren, melden, Kontaktpersonen schützen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Stunde 10: Die Patientin öffnet die Augen nicht mehr, eine Pupille ist weit. Was zuerst? ABCDE, Oberkörper hoch, Oberarzt und Anästhesie rufen, dann CT.</p>
<table><tr><th>Komplikation</th><th>Zeichen</th><th>Reaktion</th></tr>
<tr><td><b>Hirnödem</b></td><td>schläfrig, weite Pupille</td><td>Oberkörper 30°, Mannitol kurzzeitig, Intensivmedizin</td></tr>
<tr><td><b>Hydrozephalus</b></td><td>zunehmend schläfrig</td><td>CT, Ableitung des Liquors nach außen</td></tr>
<tr><td><b>Septischer Schock</b></td><td>Blutdruckabfall, Laktat hoch</td><td>Flüssigkeit, Noradrenalin</td></tr>
<tr><td><b>Waterhouse-Friderichsen</b></td><td>großflächige Hautblutung, Schock</td><td>Intensivmedizin, Hydrocortison, Gerinnung behandeln</td></tr>
<tr><td><b>Anfall</b></td><td>Zuckungen</td><td>Benzodiazepin, dann z. B. Levetiracetam</td></tr>
<tr><td><b>Sinusvenenthrombose, Infarkt</b></td><td>neue Lähmung, Anfall</td><td>Gefäßbild; bei Thrombose Heparin i.v.</td></tr>
<tr><td><b>Hörverlust</b></td><td>hört schlecht, Schwindel</td><td>früh HNO: Das Innenohr kann verknöchern</td></tr></table>
<p><b>Nach 2 Tagen nicht besser?</b> Drei Fragen: Gibt es eine Komplikation im Kopf? Besteht der Eiterherd noch? Passt das Antibiotikum?</p>
<p class="kt"><b>Merke:</b> Neue Schläfrigkeit, Lähmung oder Anfall: sofort CT. Fehlt die Besserung nach 48 Stunden, sucht man Komplikation, Herd und Resistenz.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortschema „Fieber, Kopfschmerz, Nackensteife“:</b></p>
<ol><li>„Ich denke zuerst an eine bakterielle Meningitis. Das ist ein Notfall.“</li>
<li>Eigenschutz, ABCDE, Bewusstsein, Herdzeichen, Haut.</li>
<li>Blutkulturen. Dann je nach Befund erst Punktion oder erst Medikamente und CT.</li>
<li>Dexamethason, Ceftriaxon, Ampicillin mit Dosis nennen. Bei Zeichen einer Enzephalitis Aciclovir.</li>
<li>Intensivstation, HNO, Isolierung, Meldung, Kontaktpersonen.</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>Auf CT oder Liquorbefund warten und erst dann behandeln. Falsch, jede Stunde kostet Überleben.</li>
<li>Ampicillin vergessen. Falsch, denn Ceftriaxon wirkt nicht gegen Listerien.</li>
<li>Meldung erst nach dem Labornachweis. Falsch, bei Meningokokken genügt der Verdacht.</li>
<li>Prophylaxe für alle Pneumokokken-Kontakte. Falsch, sie gilt für Meningokokken.</li></ul>
<p class="kt"><b>Merke:</b> Sagen Sie Ihre Reihenfolge laut: Blutkulturen, Punktion oder CT, Dexamethason, Antibiotika. Und immer: Die Therapie wartet nicht.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Atemweg, Beatmung, Kreislauf (Circulation), Neurologie (Disability), Exposition</dd><dt>CMV</dt><dd>Zytomegalievirus</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DIC</dt><dd>disseminierte intravasale Gerinnung</dd><dt>FSME</dt><dd>Frühsommer-Meningoenzephalitis</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>HNO</dt><dd>Hals-Nasen-Ohren-Heilkunde</dd><dt>HSV</dt><dd>Herpes-simplex-Virus</dd><dt>IfSG</dt><dd>Infektionsschutzgesetz</dd><dt>i.m.</dt><dd>intramuskulär</dd><dt>INH</dt><dd>Isoniazid</dd><dt>i.v.</dt><dd>intravenös</dd><dt>LP</dt><dd>Lumbalpunktion</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>RMP</dt><dd>Rifampicin</dd><dt>STIKO</dt><dd>Ständige Impfkommission</dd><dt>VZV</dt><dd>Varizella-Zoster-Virus</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Erreger', points: [
      'Meningitis = Entzündung der Hirn- und Rückenmarkshäute; Meningoenzephalitis bei Mitbeteiligung des Gehirns (Bewusstseinsstörung, Herdzeichen, Anfälle)',
      'Bakteriell beim Erwachsenen: Pneumokokken (häufigste, oft nach Otitis/Sinusitis/Pneumonie, Liquorfistel), Meningokokken (junge Erwachsene, Gemeinschaftseinrichtungen), Listerien (> 50 Jahre, Schwangere, Immunsuppression, Alkohol), seltener H. influenzae',
      'Neugeborene: B-Streptokokken, E. coli, Listerien; nosokomial/postoperativ (Shunt, Neurochirurgie): Staphylokokken, gramnegative Erreger',
      'Viral (häufigste Meningitis, meist gutartig): Enteroviren, HSV-2, VZV, FSME, HIV, Mumps; subakut: Tuberkulose, Borrelien, Kryptokokken; bei Immunsuppression zusätzlich an Kryptokokken, Candida, CMV/HSV und Listerien denken; chronisch-lymphozytär auch Meningeosis carcinomatosa/lymphomatosa'
    ] },
    { h: 'Klinik', points: [
      'Klassische Trias Fieber – Kopfschmerz – Meningismus (oft nicht komplett), dazu Bewusstseinsstörung, Lichtscheu, Erbrechen, Anfälle, Hirnnervenausfälle',
      'Meningismuszeichen: Nackensteifigkeit, Brudzinski (Kopfbeugung → Anziehen der Beine), Kernig (Kniestreckung bei gebeugter Hüfte schmerzhaft), Lasègue',
      'Meningokokken: petechiales Exanthem bis Purpura fulminans; Waterhouse-Friderichsen-Syndrom (Sepsis, DIC, Nebennierenblutung)',
      'Säuglinge: oft unspezifisch – Fieber, Trinkschwäche, Irritabilität, gespannte Fontanelle, Meningismus kann fehlen; ältere/immunsupprimierte Patienten: oft nur Verwirrtheit'
    ] },
    { h: 'Vorgehen bei Verdacht auf bakterielle Meningitis', points: [
      'Zeit ist entscheidend: Antibiose möglichst innerhalb von 1 h nach Aufnahme, nie später als 3 h',
      'Ohne Bewusstseinsstörung/Herdzeichen: Blutkulturen → sofort Lumbalpunktion → Dexamethason + Antibiotika („erst Liquor, dann Antibiose“)',
      'Mit Bewusstseinsstörung, Herdzeichen, Anfall, Immunsuppression oder Stauungspapille: Blutkulturen → Dexamethason + Antibiotika → CT (Hirndruck? Fokus: Sinusitis/Mastoiditis?) → LP, wenn keine Kontraindikation',
      'Dexamethason 10 mg i.v. kurz vor oder mit der ersten Antibiotikagabe, dann alle 6 h; für 4 Tage bei nachgewiesenen oder wahrscheinlichen Pneumokokken, sonst nach Erregernachweis meist beenden',
      'Kalkuliert ambulant erworben: Ceftriaxon 2 g i.v. alle 12 h (4 g/d) + Ampicillin 2 g i.v. alle 4 h (Listerien-Lücke der Cephalosporine); nosokomial, nach Kopfoperation oder bei Immunsuppression: Vancomycin + Meropenem',
      'Bei Verdacht auf Herpes-Enzephalitis (Wesensänderung, Aphasie, Anfälle, Temporallappenbefund) zusätzlich sofort Aciclovir 10 mg/kg i.v. alle 8 h für 14–21 Tage'
    ] },
    { h: 'Liquorbefunde', points: [
      'Normal: klar, < 5 Zellen/µl, Eiweiß < 450 mg/l, Laktat < 2,1 mmol/l, Liquor-/Serum-Glukose-Quotient > 0,5',
      'Bakteriell: trüb, > 1.000 Zellen/µl, granulozytär, Eiweiß ↑↑, Laktat > 3,5 mmol/l, Glukosequotient < 0,4; Gram-Präparat, Kultur, Antigen-/PCR-Nachweis',
      'Viral: klar, 10–1.000 Zellen/µl lymphozytär, Eiweiß normal bis leicht ↑, Laktat und Glukose normal; PCR (Entero-, Herpesviren)',
      'Tuberkulös: „buntes“ Zellbild, Eiweiß ↑↑, Glukose ↓↓, Spinnwebgerinnsel; Borreliose: lymphozytär, intrathekale Antikörper'
    ] },
    { h: 'Weiteres Management', points: [
      'Intensivüberwachung, Hirndrucktherapie, Anfallsbehandlung, Fokussanierung (HNO noch am Aufnahmetag), Sepsis- und DIC-Management',
      'Deeskalation nach Erreger/Antibiogramm (z. B. Meningokokken: Ceftriaxon 7–10 Tage, Penicillin G nur nach Resistenztestung; Pneumokokken 10–14 Tage; Listerien Ampicillin ≥ 21 Tage)',
      'Reevaluation nach 48 h; bei Verschlechterung: Resistenz, persistierender Fokus, Komplikation (Abszess, Empyem, Sinusvenenthrombose, Hydrozephalus, Vaskulitis)',
      'Meningokokken: Isolierung bis 24 h nach Beginn einer wirksamen Therapie; Penicillin G eradiziert den Nasen-Rachen-Raum nicht → vor Entlassung Chemoprophylaxe (z. B. Rifampicin)',
      'Tuberkulöse Meningitis: Isoniazid + Rifampicin + Pyrazinamid + Ethambutol 2 Monate, dann INH + RMP 10 Monate (insgesamt 12 Monate) + Dexamethason'
    ] },
    { h: 'Meldepflicht & Umgebungsprophylaxe', points: [
      'Namentliche Meldung schon bei Verdacht, Erkrankung oder Tod an Meningokokken-Meningitis/-Sepsis innerhalb von 24 h an das Gesundheitsamt (§ 6 IfSG); Erregernachweis meldet das Labor (§ 7)',
      'Chemoprophylaxe für enge Kontaktpersonen (Haushalt, Kuss, Kita, Reanimation ohne Schutz) möglichst rasch, bis 10 Tage nach Kontakt',
      'Erwachsene: Rifampicin 600 mg alle 12 h für 2 Tage oder Ciprofloxacin 500 mg einmalig; Schwangere: Ceftriaxon 250 mg i.m. einmalig',
      'Prävention: STIKO-Impfungen gegen Hib, Pneumokokken, Meningokokken B (Säuglinge) und ACWY (12–14 Jahre), FSME in Risikogebieten'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Hirnödem, Hydrozephalus, Hörverlust (v. a. Pneumokokken – Hörtest nach Entlassung), Hirnnervenparesen, Abszess, septische Sinusvenenthrombose, Vaskulitis mit Infarkten, Epilepsie',
      'Letalität unbehandelt nahezu 100 %, Pneumokokken ca. 15–20 %, Meningokokken 3–10 %',
      'Prüfungsfalle: Antibiotika nie wegen CT oder LP verzögern; Cephalosporine erfassen keine Listerien → Ampicillin dazu'
    ] }
  ],

  updates: [
    { text: 'Tuberkulöse Meningitis: Standard ist heute Isoniazid, Rifampicin, Pyrazinamid und Ethambutol (Streptomycin, wie in den Quellen genannt, nur noch Reserve).', ref: 'WHO 2022; DZK' },
    { text: 'Dexamethason nicht nur einmalig: 10 mg alle 6 h, beginnend mit der ersten Antibiose. Über 4 Tage nur bei nachgewiesenen oder wahrscheinlichen Pneumokokken.', ref: 'DGN 2023; ESCMID 2016' },
    { text: 'STIKO empfiehlt seit 2024 die Meningokokken-B-Impfung für alle Säuglinge. Die Meningokokken-C-Impfung mit 12 Monaten ist entfallen, dafür ACWY mit 12–14 Jahren.', ref: 'STIKO 2024/2025' },
    { text: 'Meningokokken werden ohne Resistenztest nicht mehr mit Penicillin G behandelt, weil Resistenzen zugenommen haben. Man bleibt meist bei Ceftriaxon.', ref: 'DGN 2023' }
  ],

  bilder: [
    {titel: "Drei Zeichen der gereizten Hirnhaut", abschnitt: "6. Körperliche Untersuchung", text: "Der Patient liegt flach, der Kopf ist links. Pfeile zeigen die Bewegung, rote Sterne den Schmerz. 1: Sie heben den Kopf, der Nacken hält schmerzhaft dagegen. 2: Beim Anheben des Kopfes zieht der Patient die Beine an. 3: Sie strecken das gebeugte Bein im Knie, das schmerzt. Der Grund ist immer gleich: Die Bewegung dehnt die entzündeten Häute. Fehlen die Zeichen, ist eine Meningitis trotzdem möglich.", svg: "<svg viewBox=\"0 0 400 372\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ln\" d=\"M8 92 H262\"/><path class=\"fp\" d=\"M58.0 90.0 L136.0 90.0 A11.0 11.0 0 0 0 136.0 68.0 L58.0 68.0 A11.0 11.0 0 0 0 58.0 90.0 Z\"/><path class=\"ln\" d=\"M58.0 90.0 L136.0 90.0 A11.0 11.0 0 0 0 136.0 68.0 L58.0 68.0 A11.0 11.0 0 0 0 58.0 90.0 Z\"/><circle class=\"fp\" cx=\"36\" cy=\"52\" r=\"14\"/><circle class=\"ln\" cx=\"36\" cy=\"52\" r=\"14\"/><path class=\"ln\" d=\"M50 70 L45 63\"/><path class=\"ac\" d=\"M18 78 L18 48 M15.1 53.3 L18 48 L20.9 53.3\"/><path class=\"fp\" d=\"M140.0 89.5 L195.0 89.5 A8.5 8.5 0 0 0 195.0 72.5 L140.0 72.5 A8.5 8.5 0 0 0 140.0 89.5 Z\"/><path class=\"ln\" d=\"M140.0 89.5 L195.0 89.5 A8.5 8.5 0 0 0 195.0 72.5 L140.0 72.5 A8.5 8.5 0 0 0 140.0 89.5 Z\"/><path class=\"fp\" d=\"M195.0 88.0 L246.0 88.0 A7.0 7.0 0 0 0 246.0 74.0 L195.0 74.0 A7.0 7.0 0 0 0 195.0 88.0 Z\"/><path class=\"ln\" d=\"M195.0 88.0 L246.0 88.0 A7.0 7.0 0 0 0 246.0 74.0 L195.0 74.0 A7.0 7.0 0 0 0 195.0 88.0 Z\"/><path class=\"bad\" d=\"M66 41 V59 M58 45 L74 55 M74 45 L58 55\"/><text x=\"272\" y=\"38\" text-anchor=\"start\" class=\"b\">1 Meningismus</text><text x=\"272\" y=\"55\" text-anchor=\"start\" class=\"sm\">Kopf anheben:</text><text x=\"272\" y=\"70\" text-anchor=\"start\" class=\"sm\">Nacken ist steif</text><text x=\"272\" y=\"85\" text-anchor=\"start\" class=\"sm\">und schmerzt</text><path class=\"mut thin\" d=\"M8 112 H392\"/><path class=\"ln\" d=\"M8 212 H262\"/><path class=\"fp\" d=\"M58.0 210.0 L136.0 210.0 A11.0 11.0 0 0 0 136.0 188.0 L58.0 188.0 A11.0 11.0 0 0 0 58.0 210.0 Z\"/><path class=\"ln\" d=\"M58.0 210.0 L136.0 210.0 A11.0 11.0 0 0 0 136.0 188.0 L58.0 188.0 A11.0 11.0 0 0 0 58.0 210.0 Z\"/><circle class=\"fp\" cx=\"36\" cy=\"172\" r=\"14\"/><circle class=\"ln\" cx=\"36\" cy=\"172\" r=\"14\"/><path class=\"ln\" d=\"M50 190 L45 183\"/><path class=\"ac\" d=\"M18 198 L18 168 M15.1 173.3 L18 168 L20.9 173.3\"/><path class=\"mut thin dash\" d=\"M150.0 208.0 L246.0 208.0 A7.0 7.0 0 0 0 246.0 194.0 L150.0 194.0 A7.0 7.0 0 0 0 150.0 208.0 Z\"/><path class=\"fp\" d=\"M146.6 204.3 L184.6 157.3 A8.5 8.5 0 0 0 171.4 146.7 L133.4 193.7 A8.5 8.5 0 0 0 146.6 204.3 Z\"/><path class=\"ln\" d=\"M146.6 204.3 L184.6 157.3 A8.5 8.5 0 0 0 171.4 146.7 L133.4 193.7 A8.5 8.5 0 0 0 146.6 204.3 Z\"/><path class=\"fp\" d=\"M172.0 155.5 L200.0 203.5 A7.0 7.0 0 0 0 212.0 196.5 L184.0 148.5 A7.0 7.0 0 0 0 172.0 155.5 Z\"/><path class=\"ln\" d=\"M172.0 155.5 L200.0 203.5 A7.0 7.0 0 0 0 212.0 196.5 L184.0 148.5 A7.0 7.0 0 0 0 172.0 155.5 Z\"/><path class=\"bad\" d=\"M214 178 L190 144 M190.7 150.0 L190 144 L195.4 146.6\"/><text x=\"272\" y=\"150\" text-anchor=\"start\" class=\"b\">2 Brudzinski</text><text x=\"272\" y=\"167\" text-anchor=\"start\" class=\"sm\">Kopf anheben:</text><text x=\"272\" y=\"182\" text-anchor=\"start\" class=\"sm\">Beine beugen sich</text><text x=\"272\" y=\"197\" text-anchor=\"start\" class=\"sm\">von selbst</text><path class=\"mut thin\" d=\"M8 232 H392\"/><path class=\"ln\" d=\"M8 352 H262\"/><path class=\"fp\" d=\"M58.0 350.0 L136.0 350.0 A11.0 11.0 0 0 0 136.0 328.0 L58.0 328.0 A11.0 11.0 0 0 0 58.0 350.0 Z\"/><path class=\"ln\" d=\"M58.0 350.0 L136.0 350.0 A11.0 11.0 0 0 0 136.0 328.0 L58.0 328.0 A11.0 11.0 0 0 0 58.0 350.0 Z\"/><circle class=\"fp\" cx=\"32\" cy=\"337\" r=\"14\"/><circle class=\"ln\" cx=\"32\" cy=\"337\" r=\"14\"/><path class=\"fp\" d=\"M140.0 348.0 L246.0 348.0 A7.0 7.0 0 0 0 246.0 334.0 L140.0 334.0 A7.0 7.0 0 0 0 140.0 348.0 Z\"/><path class=\"ln\" d=\"M140.0 348.0 L246.0 348.0 A7.0 7.0 0 0 0 246.0 334.0 L140.0 334.0 A7.0 7.0 0 0 0 140.0 348.0 Z\"/><path class=\"fp\" d=\"M148.5 336.9 L154.5 280.9 A8.5 8.5 0 0 0 137.5 279.1 L131.5 335.1 A8.5 8.5 0 0 0 148.5 336.9 Z\"/><path class=\"ln\" d=\"M148.5 336.9 L154.5 280.9 A8.5 8.5 0 0 0 137.5 279.1 L131.5 335.1 A8.5 8.5 0 0 0 148.5 336.9 Z\"/><path class=\"fp\" d=\"M145.2 287.0 L195.2 293.0 A7.0 7.0 0 0 0 196.8 279.0 L146.8 273.0 A7.0 7.0 0 0 0 145.2 287.0 Z\"/><path class=\"ln\" d=\"M145.2 287.0 L195.2 293.0 A7.0 7.0 0 0 0 196.8 279.0 L146.8 273.0 A7.0 7.0 0 0 0 145.2 287.0 Z\"/><path class=\"mut thin dash\" d=\"M150.6 285.3 L187.6 253.3 A7.0 7.0 0 0 0 178.4 242.7 L141.4 274.7 A7.0 7.0 0 0 0 150.6 285.3 Z\"/><path class=\"ac\" d=\"M206 284 L194 252 M193.2 257.9 L194 252 L198.5 255.9\"/><path class=\"bad\" d=\"M118 297 V315 M110 301 L126 311 M126 301 L110 311\"/><text x=\"272\" y=\"270\" text-anchor=\"start\" class=\"b\">3 Kernig</text><text x=\"272\" y=\"287\" text-anchor=\"start\" class=\"sm\">Hüfte und Knie 90°,</text><text x=\"272\" y=\"302\" text-anchor=\"start\" class=\"sm\">Knie strecken:</text><text x=\"272\" y=\"317\" text-anchor=\"start\" class=\"sm\">schmerzt und stoppt</text></svg>"},
    {titel: "Punktion oder CT zuerst?", abschnitt: "9. Therapie", text: "Lesen Sie von oben nach unten. Blutkulturen nehmen Sie immer zuerst ab. Dann entscheidet eine Frage: Gibt es Zeichen, dass im Kopf zu wenig Platz ist oder das CT etwas Gefährliches zeigen könnte? Wenn nein, punktieren Sie sofort. Wenn ja, geben Sie erst die Medikamente und machen dann das CT, denn eine Punktion könnte das Gehirn einklemmen. In beiden Wegen läuft das erste Antibiotikum innerhalb einer Stunde.", svg: "<svg viewBox=\"0 0 400 338\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fbad\" x=\"70\" y=\"4\" width=\"260\" height=\"28\" rx=\"6\"/><rect class=\"bad\" x=\"70\" y=\"4\" width=\"260\" height=\"28\" rx=\"6\"/><text x=\"200.0\" y=\"22.5\" text-anchor=\"middle\" class=\"b\">Verdacht auf bakterielle Meningitis</text><path class=\"ln\" d=\"M200 32 L200 44 M202.9 38.7 L200 44 L197.1 38.7\"/><rect class=\"fp\" x=\"70\" y=\"46\" width=\"260\" height=\"28\" rx=\"6\"/><rect class=\"ln\" x=\"70\" y=\"46\" width=\"260\" height=\"28\" rx=\"6\"/><text x=\"200.0\" y=\"64.5\" text-anchor=\"middle\" class=\"b\">1. Zwei Paar Blutkulturen</text><path class=\"ln\" d=\"M200 74 L200 86 M202.9 80.7 L200 86 L197.1 80.7\"/><rect class=\"fwarn\" x=\"40\" y=\"88\" width=\"320\" height=\"56\" rx=\"6\"/><rect class=\"warn\" x=\"40\" y=\"88\" width=\"320\" height=\"56\" rx=\"6\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" class=\"b twarn\">Eines davon?</text><text x=\"200\" y=\"120\" text-anchor=\"middle\" class=\"sm\">schwer bewusstseinsgestört, Herdzeichen, neuer Anfall,</text><text x=\"200\" y=\"135\" text-anchor=\"middle\" class=\"sm\">Immunschwäche, Stauungspapille</text><path class=\"ln\" d=\"M100 144 L100 172 M102.9 166.7 L100 172 L97.1 166.7\"/><path class=\"ln\" d=\"M300 144 L300 172 M302.9 166.7 L300 172 L297.1 166.7\"/><text x=\"92\" y=\"163\" text-anchor=\"end\" class=\"b tok\">nein</text><text x=\"308\" y=\"163\" text-anchor=\"start\" class=\"b tbad\">ja</text><rect class=\"fa\" x=\"8\" y=\"174\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"ac\" x=\"8\" y=\"174\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"100.0\" y=\"192.0\" text-anchor=\"middle\" class=\"b\">2. Lumbalpunktion</text><text x=\"100.0\" y=\"207.0\" text-anchor=\"middle\" class=\"sm\">sofort</text><rect class=\"fok\" x=\"208\" y=\"174\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"ok\" x=\"208\" y=\"174\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"300.0\" y=\"192.0\" text-anchor=\"middle\" class=\"b\">2. Medikamente</text><text x=\"300.0\" y=\"207.0\" text-anchor=\"middle\" class=\"sm\">Dexamethason + Antibiotika</text><path class=\"ln\" d=\"M100 216 L100 230 M102.9 224.7 L100 230 L97.1 224.7\"/><path class=\"ln\" d=\"M300 216 L300 230 M302.9 224.7 L300 230 L297.1 224.7\"/><rect class=\"fok\" x=\"8\" y=\"232\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"ok\" x=\"8\" y=\"232\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"100.0\" y=\"250.0\" text-anchor=\"middle\" class=\"b\">3. Medikamente</text><text x=\"100.0\" y=\"265.0\" text-anchor=\"middle\" class=\"sm\">Dexamethason + Antibiotika</text><rect class=\"fp\" x=\"208\" y=\"232\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"ln\" x=\"208\" y=\"232\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"300.0\" y=\"250.0\" text-anchor=\"middle\" class=\"b\">3. CT des Kopfes</text><text x=\"300.0\" y=\"265.0\" text-anchor=\"middle\" class=\"sm\">Raumnot, Schwellung?</text><path class=\"ln\" d=\"M300 274 L300 288 M302.9 282.7 L300 288 L297.1 282.7\"/><rect class=\"fa\" x=\"208\" y=\"290\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"ac\" x=\"208\" y=\"290\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"300.0\" y=\"308.0\" text-anchor=\"middle\" class=\"b\">4. Lumbalpunktion</text><text x=\"300.0\" y=\"323.0\" text-anchor=\"middle\" class=\"sm\">nur wenn das CT es erlaubt</text><rect class=\"fbad\" x=\"8\" y=\"290\" width=\"184\" height=\"42\" rx=\"6\"/><rect class=\"bad\" x=\"8\" y=\"290\" width=\"184\" height=\"42\" rx=\"6\"/><text x=\"100\" y=\"308\" text-anchor=\"middle\" class=\"b tbad\">Erstes Antibiotikum</text><text x=\"100\" y=\"324\" text-anchor=\"middle\" class=\"b tbad\">innerhalb von 1 Stunde</text></svg>"}
  ],
  notes: {
    'Meningoenzephalitis': 'Hirnhäute und Hirngewebe sind entzündet. Zeichen für die Beteiligung des Gehirns: Der Patient ist verwirrt, verändert, krampft oder hat Lähmungen. Dann ist es noch dringender.',
    'Pneumokokken': 'Streptococcus pneumoniae. Sitzt oft im Nasen-Rachen-Raum und wandert aus Ohr, Nebenhöhle oder Lunge ein. Schwerer Verlauf mit häufigem Hörverlust.',
    'Liquorfistel': 'Ein kleines Loch in der Schädelbasis, meist nach Unfall. Nervenwasser tropft klar aus der Nase, und Bakterien können aufsteigen. Bei wiederholter Meningitis danach suchen.',
    'Listerien': 'Bakterien aus Lebensmitteln wie Rohmilchkäse oder Räucherfisch. Sie treffen Ältere, Schwangere und Immunschwache. Wichtig, weil Ceftriaxon gegen sie nicht wirkt.',
    'nosokomial': 'Im Krankenhaus erworben, typischerweise ab 48 Stunden nach Aufnahme. Die Keime sind oft resistent, darum andere Antibiotika als bei ambulant erworbener Infektion.',
    'Kryptokokken': 'Hefepilze, unter anderem aus Vogelkot. Sie verursachen bei schwerer Immunschwäche (AIDS) eine schleichende Meningitis mit hohem Hirndruck.',
    'Meningismus': 'Schmerzhafte Nackensteife: Der Patient kann das Kinn nicht zur Brust bringen. Fehlt oft bei Säuglingen, Alten und im tiefen Koma, schließt also nichts aus.',
    'Brudzinski': 'Der Arzt beugt den Kopf des liegenden Patienten. Zieht dieser reflexartig die Beine an, um die Hirnhäute zu entspannen, ist das Zeichen positiv.',
    'Kernig': 'Hüfte und Knie sind 90° gebeugt, dann streckt der Arzt das Knie. Schmerz und Widerstand sprechen für gereizte Hirnhäute oder Nervenwurzeln.',
    'petechiales Exanthem': 'Kleine, punktförmige Hautblutungen. Sie verschwinden nicht, wenn man mit einem Glas darauf drückt. Mit Fieber zusammen gilt: Verdacht auf Meningokokken, sofort Antibiotikum. Darum den Patienten ganz entkleiden.',
    'Purpura fulminans': 'Große, schnell wachsende Hautblutungen mit absterbender Haut, weil die Gerinnung entgleist. Zeichen einer lebensgefährlichen Meningokokken-Sepsis.',
    'Waterhouse-Friderichsen-Syndrom': 'Schwerste Form der Meningokokken-Sepsis: Es blutet in die Nebennieren, das Kortisol fehlt, der Kreislauf bricht zusammen. Verlauf in Stunden.',
    'gespannte Fontanelle': 'Die weiche Stelle am Kopf des Säuglings wölbt sich vor und ist prall. Zeichen für Hirndruck. Man prüft im Sitzen und wenn das Kind nicht schreit.',
    'erst Liquor, dann Antibiose': 'Gilt nur, wenn sofort punktiert werden kann. Der Erreger ist dann leichter zu finden. Würde sich die Punktion verzögern, gibt man zuerst das Antibiotikum.',
    'Dexamethason 10 mg': 'Tote Bakterien setzen Stoffe frei, die eine heftige Entzündung auslösen. Kortison dämpft das und senkt Hörverlust und Sterblichkeit. Darum vor oder mit dem Antibiotikum, nicht Stunden später.',
    'Kalkuliert': 'Man behandelt sofort die wahrscheinlichsten Erreger, bevor der Befund da ist. Später passt man die Therapie an das Ergebnis an.',
    'Listerien-Lücke': 'Cephalosporine wirken grundsätzlich nicht gegen Listerien. Ampicillin schließt diese Lücke. Beliebte Prüfungsfrage.',
    'Herpes-Enzephalitis': 'Entzündung des Gehirns durch Herpesviren, meist im Schläfenlappen. Unbehandelt sterben etwa 70 %. Darum Aciclovir schon beim Verdacht.',
    'granulozytär': 'Es überwiegen neutrophile Granulozyten, die Bakterien fressen. Hinweis auf eine bakterielle Ursache.',
    'lymphozytär': 'Es überwiegen Lymphozyten. Spricht eher für Viren, Borrelien oder Tuberkulose.',
    'Glukosequotient': 'Zucker im Liquor geteilt durch Zucker im Blut. Normal mindestens 0,5. Bei Bakterien niedrig, weil sie den Zucker verbrauchen. Darum gleichzeitig Blut abnehmen.',
    'Fokussanierung': 'Den Ausgangsherd beseitigen, zum Beispiel ein eitriges Mittelohr operieren. Dafür ruft man noch am Aufnahmetag die HNO zum Konsil, also zur fachärztlichen Mitbeurteilung.',
    'Deeskalation': 'Sobald der Erreger bekannt ist, wechselt man vom breiten auf ein gezieltes, schmales Antibiotikum. Das schützt vor Resistenzen und Nebenwirkungen.',
    'Antibiogramm': 'Laborbefund, der zeigt, welche Antibiotika gegen den gefundenen Keim wirken: S = wirkt, I = wirkt bei höherer Dosis, R = resistent.',
    'Empyem': 'Eiteransammlung in einem vorhandenen Raum, hier zwischen den Hirnhäuten. Antibiotika kommen schlecht hinein, meist muss operiert werden.',
    'Isolierung': 'Einzelzimmer, Mund-Nasen-Schutz, Kittel und Handschuhe, weil Meningokokken durch Tröpfchen übertragen werden. Nach 24 Stunden wirksamer Therapie ist der Patient nicht mehr ansteckend.',
    'eradiziert': 'Vollständig beseitigen. Penicillin heilt die Meningitis, tötet aber nicht die Keime im Rachen. Der Patient könnte andere anstecken, darum zusätzlich zum Beispiel Rifampicin.',
    'Chemoprophylaxe': 'Vorbeugende Gabe eines Antibiotikums an gesunde Kontaktpersonen, auch wenn sie geimpft sind. Rifampicin färbt Urin und Tränen orange und schwächt die Pille: darauf hinweisen.',
    'Namentliche Meldung': 'Der behandelnde Arzt meldet Name, Adresse und Diagnose an das Gesundheitsamt. Es sucht dann Kontaktpersonen. Schon der Verdacht genügt, man wartet nicht auf das Labor.',
    'DIC': 'Disseminierte intravasale Gerinnung: Überall in den kleinen Gefäßen entstehen Gerinnsel. Dabei werden die Gerinnungsstoffe verbraucht, und der Patient blutet zugleich.',
    'FSME': 'Frühsommer-Meningoenzephalitis: Virusinfektion durch Zeckenstich. Risikogebiet ist unter anderem fast ganz Bayern, darum in der Anamnese nach Zecken und Impfung fragen. Es gibt nur die Impfung, kein Heilmittel.',
    'HNO': 'Hals-Nasen-Ohren-Heilkunde. Ohr und Nebenhöhlen sind oft der Ausgangspunkt, deshalb muss sie den Patienten noch am ersten Tag sehen.',
    'HSV': 'Herpes-simplex-Virus. Typ 1 macht Lippenherpes und die gefährliche Enzephalitis, Typ 2 Genitalherpes und eine meist gutartige Meningitis.',
    'HSV-2': 'Herpes-simplex-Virus Typ 2, Erreger des Genitalherpes. Kann eine wiederkehrende, gutartige Hirnhautentzündung auslösen.',
    'INH': 'Isoniazid: Tuberkulosemittel. Kann Nerven und Leber schädigen, darum zusammen mit Vitamin B6 geben und Leberwerte kontrollieren.',
    'RMP': 'Rifampicin: Tuberkulosemittel, das Körperflüssigkeiten orange färbt. Es regt Leberenzyme an und schwächt dadurch viele andere Medikamente, auch die Pille.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland, welche Krankheiten (§ 6, Arzt) und Erreger (§ 7, Labor) gemeldet werden müssen.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut. Sie gibt die offiziellen Impfempfehlungen für Deutschland heraus und aktualisiert sie jedes Jahr.',
    'VZV': 'Varizella-Zoster-Virus: Erreger von Windpocken und Gürtelrose. Kann auch Meningitis und Enzephalitis verursachen, behandelbar mit Aciclovir.',
    'CMV': 'Zytomegalievirus: weit verbreitetes Herpesvirus. Bei Gesunden meist harmlos, bei Immunschwäche gefährlich, kann auch ein Guillain-Barré-Syndrom auslösen.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder. Am Kopf dauert sie nur Minuten und zeigt frisches Blut sofort (hell). Darum ist sie im neurologischen Notfall meist das erste Bild.',
    'HIV': 'Humanes Immundefizienz-Virus: schwächt das Immunsystem. Es kann Gehirn und Nerven direkt schädigen und macht seltene Infektionen möglich. Der Test braucht die Einwilligung des Patienten.',
    'LP': 'Lumbalpunktion: Mit einer dünnen Nadel wird zwischen den unteren Lendenwirbeln Nervenwasser (Liquor) entnommen. Vorher müssen Hirndruck und Gerinnungsstörung bedacht werden.',
    'PCR': 'Polymerase-Kettenreaktion: Labortest, der kleinste Mengen Erbgut eines Erregers vervielfältigt und so nachweist. Schneller als eine Kultur.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Beatmung, Kreislauf, Bewusstsein, ganzer Körper. Was am schnellsten tötet, wird zuerst geprüft und behandelt.',
    'ACWY': 'Vier Untergruppen der Meningokokken: A, C, W und Y. Ein einziger Impfstoff schützt vor allen vier, aber nicht vor Gruppe B. Dafür gibt es eine eigene Impfung.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 6–12 Stunden. Ganz früh kann er trotz bakterieller Meningitis noch niedrig sein.',
    'GCS': 'Glasgow Coma Scale: Punkte für Augenöffnen, Sprechen und Bewegen, von 3 (tiefes Koma) bis 15 (wach). Ein Abfall um 2 Punkte ist ein Alarmzeichen.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder mit Magnetfeld, ohne Röntgenstrahlen. Zeigt eine Herpes-Enzephalitis und kleine Abszesse viel besser als das CT, dauert aber länger.',
    'Procalcitonin': 'Blutwert, der bei schweren bakteriellen Infektionen stark steigt und bei Virusinfekten meist niedrig bleibt. Ein niedriger Wert allein schließt eine bakterielle Meningitis nicht aus.',
    'Gram-Präparat': 'Der Liquor wird gefärbt und unter dem Mikroskop angesehen. In unter einer Stunde sieht man, ob Bakterien da sind und welche Gruppe es ist. Die Kultur dauert dagegen Tage.',
    'Diplokokken': 'Runde Bakterien, die zu zweit liegen. Blau-violett (grampositiv) sind es Pneumokokken, rot (gramnegativ) Meningokokken.',
    'Endotoxin': 'Bestandteil der Hülle gramnegativer Bakterien. Im Blut löst es eine überschießende Abwehr aus: Fieber, Blutdruckabfall und Gerinnungsstörung.',
    'Hydrozephalus': 'Nervenwasser staut sich, die Hirnkammern werden weit und der Druck steigt. Erstes Zeichen ist oft zunehmende Schläfrigkeit. Hilfe: Ableitung durch einen dünnen Schlauch.',
    'Einklemmung': 'Hirngewebe wird durch zu hohen Druck in eine enge Öffnung gepresst und drückt auf den Hirnstamm. Zeichen: Koma, weite Pupille, hoher Blutdruck, langsamer Puls. Lebensgefahr in Minuten.',
    'Stauungspapille': 'Der Sehnervenkopf ist im Augenspiegel geschwollen. Das zeigt länger bestehenden Hirndruck. In den ersten Stunden kann sie noch fehlen.',
    'Mastoiditis': 'Eitrige Entzündung des Knochens hinter dem Ohr, meist nach Mittelohrentzündung. Das Ohr steht ab, der Knochen schmerzt bei Druck. Von dort ist der Weg zu den Hirnhäuten kurz.',
    'Shunt': 'Dünner Schlauch, der Nervenwasser dauerhaft aus dem Kopf ableitet, meist in den Bauch. Bakterien können darauf wachsen, darum bei Fieber immer daran denken.',
    'Cotrimoxazol': 'Kombination aus Trimethoprim und Sulfamethoxazol. Ausweichmittel gegen Listerien bei schwerer Penicillinallergie. Kalium, Nierenwerte und Blutbild kontrollieren.',
    'mutmaßlicher Wille': 'Was der Patient vermutlich wollen würde, wenn er entscheiden könnte. Hinweise geben Angehörige oder eine Patientenverfügung. Im Notfall darf man danach behandeln und muss es dokumentieren.',
    'Triage': 'Ersteinschätzung in der Notaufnahme durch geschulte Pflegekräfte. Sie legt fest, wie schnell ein Arzt kommen muss, nicht wer zuerst da war.'
  },
  flashcards: [
    { q: 'Welcher Erreger verursacht beim Erwachsenen am häufigsten eine bakterielle Meningitis?', a: 'Streptococcus pneumoniae (Pneumokokken).' },
    { q: 'Warum gibt man bei bakterieller Meningitis Ampicillin zusätzlich zu Ceftriaxon?', a: 'Cephalosporine wie Ceftriaxon wirken nicht gegen Listerien, Ampicillin schon.' },
    { q: 'Wie dosiert man Dexamethason bei bakterieller Meningitis?', a: '10 mg i.v. mit/vor der ersten Antibiose, dann alle 6 h für 4 Tage (volle Dauer bei Pneumokokken).' },
    { q: 'Wann macht man bei Verdacht auf Meningitis das CT vor der Lumbalpunktion?', a: 'Bei Bewusstseinsstörung, Herdzeichen, Anfall, Immunsuppression oder Stauungspapille. Das Antibiotikum gibt man dann schon vor dem CT.' },
    { q: 'Wie sieht der Liquor bei bakterieller Meningitis aus?', a: 'Trüb, > 1.000 Zellen/µl granulozytär, Eiweiß ↑, Laktat > 3,5 mmol/l, Glukose ↓.' },
    { q: 'Wie sieht der Liquor bei viraler Meningitis aus?', a: 'Klar, vermehrt Lymphozyten (lymphozytäre Pleozytose), Laktat und Glukose normal.' },
    { q: 'Welche Antibiotika gibt man kalkuliert bei einer im Krankenhaus erworbenen (nosokomialen) Meningitis?', a: 'Vancomycin + Meropenem.' },
    { q: 'Welche Chemoprophylaxe bekommen Erwachsene nach engem Kontakt mit Meningokokken?', a: 'Rifampicin 600 mg 2×/d für 2 Tage oder Ciprofloxacin 500 mg einmalig; Schwangere Ceftriaxon i.m.' },
    { q: 'Wie und wann melden Sie eine Meningokokken-Erkrankung?', a: 'Namentlich schon bei Verdacht, innerhalb von 24 h an das Gesundheitsamt.' },
    { q: 'Was ist das Waterhouse-Friderichsen-Syndrom?', a: 'Meningokokkensepsis mit DIC, Purpura fulminans und Nebennierenblutung → Schock.' },
    { q: 'Welche Spätfolge ist nach einer Pneumokokken-Meningitis häufig?', a: 'Hörverlust.' },
    { q: 'Warum gibt man bei bakterieller Meningitis Dexamethason vor oder mit dem ersten Antibiotikum?', a: 'Zerfallende Bakterien verstärken die Entzündung. Dexamethason dämpft sie und senkt vor allem bei Pneumokokken Hörverlust und Sterblichkeit.' },
    { q: 'Wann beendet man Dexamethason bei bakterieller Meningitis schon vor Ablauf von 4 Tagen?', a: 'Wenn weder Pneumokokken nachgewiesen noch wahrscheinlich sind, z. B. bei Meningokokken ohne Hörstörung.' },
    { q: 'Warum ist die Liquor-Glukose bei bakterieller Meningitis niedrig und das Laktat hoch?', a: 'Im Entzündungsgebiet wird Glukose ohne Sauerstoff zu Laktat abgebaut.' },
    { q: 'Grampositive Diplokokken im Liquor: welcher Erreger?', a: 'Pneumokokken. Gramnegative Diplokokken sprechen für Meningokokken.' },
    { q: 'Wie prüfen Sie, ob rote Hautpunkte Petechien sind?', a: 'Glas aufdrücken: Petechien verschwinden nicht.' },
    { q: 'Wie lange wird ein Patient mit Meningokokken-Meningitis isoliert?', a: 'Bis 24 Stunden nach Beginn einer wirksamen Antibiotikatherapie.' },
    { q: 'Wie lange behandelt man eine Meningitis durch Pneumokokken, Meningokokken oder Listerien antibiotisch?', a: 'Pneumokokken 10–14 Tage, Meningokokken 7–10 Tage, Listerien mindestens 21 Tage.' },
    { q: 'Bakterielle Meningitis, nach 48 Stunden Therapie keine Besserung: Welche drei Ursachen suchen Sie?', a: 'Komplikation im Kopf, weiter bestehender Eiterherd, unpassendes Antibiotikum.' }
  ],

  pruefung: [
    { q: 'Ein 20-jähriger Student kommt mit Fieber, starken Kopfschmerzen, Nackensteifigkeit und Petechien an den Beinen. Wie gehen Sie vor?', a: 'Ich gehe von einer bakteriellen Meningitis mit Meningokokkensepsis aus, das ist ein lebensbedrohlicher Notfall. Ich isoliere den Patienten, nehme sofort Blutkulturen ab und gebe ohne Verzögerung Dexamethason 10 mg und Ceftriaxon 2 g plus Ampicillin intravenös. Bei klarer Bewusstseinslage ohne Herdzeichen kann vorher rasch lumbalpunktiert werden, die Antibiose darf aber nicht verzögert werden. Ich überwache ihn intensivmedizinisch wegen Schock und Gerinnungsstörung. Noch am selben Tag melde ich den Verdacht dem Gesundheitsamt und veranlasse die Chemoprophylaxe für enge Kontaktpersonen.' },
    { q: 'Wie unterscheiden Sie im Liquor eine bakterielle von einer viralen Meningitis?', a: 'Der bakterielle Liquor ist trüb mit mehr als 1.000 Zellen pro Mikroliter, überwiegend Granulozyten, stark erhöhtem Eiweiß, Laktat über 3,5 mmol/l und erniedrigtem Glukosequotienten. Der virale Liquor ist klar mit einer lymphozytären Pleozytose von meist unter 1.000 Zellen, Eiweiß nur leicht erhöht, Laktat und Glukose sind normal. Ergänzend helfen Gram-Präparat, Kultur und PCR. Ist die Unterscheidung unklar, behandle ich bis zum Ergebnis antibiotisch.' },
    { q: 'Welche Kontaktpersonen erhalten nach einer Meningokokken-Erkrankung eine Prophylaxe und womit?', a: 'Eine Chemoprophylaxe erhalten enge Kontaktpersonen in den sieben Tagen vor Erkrankungsbeginn, also Haushaltsmitglieder, Intimpartner, Kontakte in Kita oder Schlafräumen und Personal, das ungeschützt mit Sekreten in Kontakt kam, zum Beispiel bei Intubation. Sie sollte möglichst schnell, spätestens bis zehn Tage nach dem letzten Kontakt erfolgen. Erwachsene erhalten Rifampicin 600 mg zweimal täglich für zwei Tage oder einmalig Ciprofloxacin 500 mg, Schwangere einmalig Ceftriaxon 250 mg intramuskulär. Die Organisation übernimmt das Gesundheitsamt nach der Meldung.' },
    { q: 'Wann machen Sie vor der Lumbalpunktion ein CT, und warum nicht immer?', a: 'Ich mache zuerst ein CT bei schwerer Bewusstseinsstörung, neuem Herdzeichen oder neuem epileptischem Anfall, außerdem bei Zeichen von Hirndruck und bei Immunschwäche. Dann könnte Raumnot im Kopf bestehen, und die Punktion könnte eine Einklemmung auslösen. Bei einem wachen Patienten ohne diese Zeichen ist das CT unnötig und verzögert die Behandlung. Muss ich auf das CT warten, nehme ich vorher Blutkulturen ab und gebe Dexamethason und Antibiotika. Nach dem CT punktiere ich, wenn nichts dagegenspricht.' },
    { q: 'Ihr Patient mit bakterieller Meningitis ist nach zwei Tagen Therapie nicht besser. Was überlegen Sie?', a: 'Ich untersuche ihn sofort neu mit Bewusstsein, Pupillen und Herdzeichen und informiere den Oberarzt. Erstens suche ich eine Komplikation im Kopf: Hirnödem, Hydrozephalus, Abszess, Empyem, Sinusvenenthrombose oder Infarkt. Dafür veranlasse ich CT oder MRT mit Gefäßdarstellung. Zweitens frage ich, ob ein Eiterherd besteht, und bitte die HNO um eine erneute Untersuchung. Drittens prüfe ich Kultur, Antibiogramm und Dosis. Je nach Ergebnis wird operiert, Liquor abgeleitet oder das Antibiotikum gewechselt.' },
    { q: 'Wie erklären Sie einer besorgten Mitbewohnerin die Prophylaxe nach Kontakt mit Meningokokken?', a: 'Ich sage: „Ihre Mitbewohnerin hat vermutlich eine ansteckende Hirnhautentzündung. Sie hatten engen Kontakt, deshalb empfehlen wir Ihnen vorbeugend ein Antibiotikum.“ Vorher frage ich nach Schwangerschaft, Allergien und Medikamenten. Ciprofloxacin wird einmal genommen, Rifampicin zwei Tage lang. Bei Rifampicin erkläre ich, dass Urin und Tränen orange werden und die Pille unsicher wird. Ich sage auch: „Bei Fieber, Kopfschmerzen oder Hautpunkten kommen Sie sofort in die Notaufnahme.“ Das Gesundheitsamt organisiert die weiteren Kontaktpersonen und prüft eine Impfung.' }
  ],

  fall: {
    titel: 'Erst Ohrenschmerzen, dann verwirrt',
    grund: 'Frau K., 62 Jahre, kommt um 14:10 Uhr mit dem Rettungsdienst in die Notaufnahme: Fieber, Kopfschmerzen und zunehmende Verwirrtheit.',
    anamnese: 'Frau K. antwortet verlangsamt, deshalb hilft der Ehemann. „Seit wann ist Ihre Frau krank?“ – „Seit vier Tagen Ohrenschmerzen rechts, seit heute Morgen Fieber und starke Kopfschmerzen.“ „Ist sie anders als sonst?“ – „Ja, sie redet durcheinander.“ „Hat sie gekrampft?“ – „Vor einer Stunde hat der linke Arm zwei Minuten gezuckt.“ „Nimmt sie Blutverdünner oder Kortison?“ – „Nein.“ „Verträgt sie Penicillin?“ – „Ja.“ Typ-2-Diabetes mit Metformin. Keine Auslandsreise, keine kranken Kontakte.',
    befunde: 'GCS 12, Pupillen gleich weit und lichtreagibel. Temperatur 39,8 °C, Blutdruck 105/60 mmHg, Puls 118/min, Atemfrequenz 24/min, SpO₂ 95 %, Blutzucker 248 mg/dl. Deutlicher Meningismus. Leichte Schwäche des linken Arms. Rechtes Trommelfell gerötet und vorgewölbt, Druckschmerz hinter dem rechten Ohr. Haut nach Entkleiden ohne Petechien. Gewicht 70 kg.',
    diagnostik: 'Leukozyten 21.000/µl, CRP 286 mg/l, Procalcitonin 14 ng/ml, Laktat 3,1 mmol/l, Thrombozyten und Gerinnung normal. CT um 14:50 Uhr: Mastoid rechts verschattet, kein Hirnödem, kein Abszess, Ventrikel normal weit. Liquor um 15:15 Uhr: trüb, 4.200 Zellen/µl, 92 % Granulozyten, Eiweiß 3.100 mg/l, Laktat 11 mmol/l, Glukosequotient 0,1. Gram-Präparat: grampositive Diplokokken.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 62 Jahre, vorstellen, die sich mit Fieber, Kopfschmerzen und Verwirrtheit seit heute Morgen vorgestellt hat. Seit vier Tagen bestehen Ohrenschmerzen rechts, vor der Aufnahme kam es zu einem fokalen Anfall. Vorerkrankung ist ein Typ-2-Diabetes. Sie hat 39,8 °C, einen GCS von 12, Meningismus und eine leichte Armschwäche links. Der Liquor ist eitrig, im Gram-Präparat finden sich grampositive Diplokokken, das CT zeigt eine Mastoiditis rechts. Ich gehe von einer Pneumokokken-Meningitis mit Ausgang vom Ohr aus. Dexamethason, Ceftriaxon und Ampicillin laufen seit 14:30 Uhr. Als Nächstes sind die Aufnahme auf die Intensivstation und die HNO-Operation geplant.',
      diagnose: 'Bakterielle Meningoenzephalitis durch Pneumokokken, ausgehend von einer Mastoiditis rechts, mit fokalem Anfall.',
      ddx: 'Herpes-Enzephalitis (Anfall und Verwirrtheit passen, aber der Liquor ist eitrig; Aciclovir bis zur negativen PCR); Hirnabszess (Armschwäche passt, CT ohne Herd, bei Zweifel MRT); septische Sinusvenenthrombose (mögliche Folge der Mastoiditis, Venendarstellung nötig); Meningokokken-Meningitis (keine Petechien, Gram-Präparat anders); Unterzuckerung (Blutzucker sofort gemessen und hoch).',
      vorgehen: 'Befund → Interpretation: Fieber, Nackensteife und Verwirrtheit bedeuten Verdacht auf bakterielle Meningitis. Anfall und Armschwäche sind Warnzeichen, darum kommt das CT vor der Punktion. Sie ziehen Schutzkleidung an, legen zwei Zugänge und nehmen zwei Paar Blutkulturen ab. Um 14:20 Uhr rufen Sie den Oberarzt an. Um 14:30 Uhr laufen Dexamethason und die Antibiotika, also vor dem CT und 20 Minuten nach Ankunft. Das CT erlaubt die Punktion. Frau K. kann nicht einwilligen, die Untersuchung ist dringend: Es gilt ihr mutmaßlicher Wille, den der Ehemann bestätigt. Sie dokumentieren alle Uhrzeiten, GCS, Pupillen und die Entscheidung zur Punktion. Isoliert wird, bis Meningokokken ausgeschlossen sind.',
      therapie: 'Dexamethason 10 mg alle 6 h, Ceftriaxon 2 g alle 12 h, Ampicillin 2 g alle 4 h, Aciclovir 700 mg alle 8 h mit Flüssigkeit, Levetiracetam gegen weitere Anfälle, Insulin nach Blutzucker. Die HNO operiert das Mastoid noch am selben Abend, weil der Eiterherd sonst weiter streut. Eine Venendarstellung zeigt keine Thrombose. Tag 2: Kultur mit Pneumokokken, empfindlich auf Ceftriaxon; Herpes-PCR negativ. Ampicillin und Aciclovir werden beendet, Ceftriaxon läuft insgesamt 14 Tage, Dexamethason 4 Tage. Eine Chemoprophylaxe der Familie ist nicht nötig, weil es keine Meningokokken sind. Tag 4: Frau K. ist wach, hört aber rechts schlecht. Der Hörtest erfolgt sofort und die HNO plant die Kontrolle. Arztbrief: Erreger, Therapiedauer, Hörbefund, Pneumokokken-Impfung, neurologische Kontrolle und kein Autofahren bis zur ärztlichen Freigabe.'
    }
  },

  mcqs: [
    { q: 'Ein 70-jähriger Mann mit Diabetes hat eine bakterielle Meningitis. Welche kalkulierte Therapie ist richtig?', options: ['Ceftriaxon allein', 'Ceftriaxon + Ampicillin + Dexamethason', 'Ciprofloxacin + Metronidazol', 'Aciclovir allein'], answer: 1, explain: 'B richtig: Ceftriaxon deckt Pneumokokken/Meningokokken, Ampicillin die Listerien, Dexamethason senkt Letalität und Hörschäden. A falsch: Listerienlücke. C falsch: nicht liquorgängig genug bzw. falsches Spektrum. D falsch: Aciclovir nur bei Verdacht auf Herpes-Enzephalitis, zusätzlich. Merkhilfe: über 50 Jahre = Ampicillin dazu.' },
    { q: 'Ein 45-Jähriger hat Fieber, Nackensteife und eine neue Halbseitenlähmung. Blutkulturen sind abgenommen. Was folgt als Nächstes?', options: ['Sofort Lumbalpunktion', 'CT, danach Lumbalpunktion, danach Antibiotika', 'Dexamethason und Antibiotika, dann CT', 'Liquorkultur abwarten'], answer: 2, explain: 'C richtig: Das Herdzeichen verlangt ein CT vor der Punktion, die Therapie darf darauf nicht warten. A falsch: Bei möglicher Raumnot droht eine Einklemmung. B falsch: Die Antibiotika kämen zu spät. D falsch: Eine Kultur dauert Tage. Merkhilfe: Muss ins CT – Therapie geht mit.' },
    { q: 'Liquor: klar, 180 Zellen/µl, überwiegend Lymphozyten, Laktat 1,8 mmol/l, Glukosequotient 0,6. Der Patient ist wach und hat keine Herdzeichen. Was ist am wahrscheinlichsten?', options: ['Bakterielle Meningitis', 'Virale Meningitis', 'Tuberkulöse Meningitis', 'Subarachnoidalblutung'], answer: 1, explain: 'B richtig: klarer Liquor, Lymphozyten, normales Laktat und normaler Zucker. A falsch: Dort wären Granulozyten, hohes Laktat und niedriger Zucker typisch. C falsch: Der Zucker wäre niedrig, das Laktat hoch und der Beginn schleichend. D falsch: Der Liquor wäre blutig oder gelblich. Merkhilfe: klar, Lympho, Laktat normal = viral.' },
    { q: 'Meningokokken-Meningitis: Wann melden Sie an das Gesundheitsamt?', options: ['Erst nach positiver Kultur', 'Nur bei Tod des Patienten', 'Schon beim Verdacht, spätestens innerhalb von 24 Stunden', 'Gar nicht, das macht nur das Labor'], answer: 2, explain: 'C richtig: Verdacht, Erkrankung und Tod sind nach § 6 IfSG namentlich meldepflichtig. A falsch: Bis dahin wären Kontaktpersonen ungeschützt. B falsch: Auch der Verdacht zählt. D falsch: Das Labor meldet zusätzlich den Erreger nach § 7. Merkhilfe: Verdacht = Anruf.' },
    { q: 'Die Kultur zeigt Meningokokken, der Patient hört normal. Was geschieht mit Dexamethason?', options: ['Vier Tage weitergeben', 'Beenden', 'Dosis verdoppeln', 'Drei Wochen ausschleichen'], answer: 1, explain: 'B richtig: Der Nutzen ist vor allem für Pneumokokken belegt. A falsch: Die vier Tage gelten bei nachgewiesenen oder wahrscheinlichen Pneumokokken. C falsch: Mehr Dosis bringt nur Nebenwirkungen. D falsch: Nach so kurzer Gabe muss man nicht ausschleichen. Merkhilfe: Vier Tage für Pneumo.' },
    { q: 'Ein Patient mit Fieber ist seit gestern im Wesen verändert, findet Wörter nicht und krampft. Was darf in der ersten Therapie zusätzlich nicht fehlen?', options: ['Aciclovir', 'Fluconazol', 'Heparin', 'Nimodipin'], answer: 0, explain: 'A richtig: Wesensänderung, Sprachstörung und Anfall passen zur Herpes-Enzephalitis. Aciclovir beginnt schon beim Verdacht. B falsch: Pilze spielen vor allem bei Immunschwäche eine Rolle. C falsch: Heparin braucht eine nachgewiesene Thrombose. D falsch: Nimodipin gehört zur Subarachnoidalblutung. Merkhilfe: Fieber plus Schläfenlappen = Aciclovir.' }
  ]
});
