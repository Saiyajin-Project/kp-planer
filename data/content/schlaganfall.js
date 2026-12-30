STUDY_CONTENT.add({
  units: ['schlaganfall'],
  title: 'Ischämischer Schlaganfall',
  verified: '2026-12-23',
  tiefe: 'voll',

  guidelines: [
    'S2e-Leitlinie Akuttherapie des ischämischen Schlaganfalls (DGN, AWMF 030-046, 2021, Ergänzung 2022; Gültigkeit abgelaufen, wird überarbeitet)',
    'S2k-Leitlinie Sekundärprophylaxe ischämischer Schlaganfall und TIA, Teil 1 und 2 (DGN/DSG, AWMF 030-133 und 030-143, 2022)',
    'ESO-Leitlinie Intravenöse Thrombolyse beim akuten ischämischen Schlaganfall (ESO 2021) und ESO-Empfehlung Tenecteplase (ESO 2023)',
    'ESO/ESMINT-Leitlinie Mechanische Thrombektomie (ESO 2019) und ESO/ESMINT-Leitlinie Basilarisverschluss (2024)',
    'S3-Leitlinie Diagnostik, Therapie und Nachsorge der extracraniellen Carotisstenose (DGG, AWMF 004-028, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 242–251', '444 S. 579, 586–594', 'Innere Medizin in Frage und Antwort S. 111–113', 'Lehrbuch KP Medizin S. 65–66, 248–250', 'Last Minute Pharmakologie S. 47'],

  lecture: [
    { h: '1. Einführung', html: `<p>Beim Frühstück fällt Herrn M. die Tasse aus der Hand. Er will etwas sagen, es kommt nur „da, da, da“. Seine Frau will warten, bis es besser wird. Genau das wäre der Fehler.</p>
<ul><li><b>Schlaganfall:</b> plötzlicher Ausfall einer Hirnfunktion durch eine Gefäßstörung.</li>
<li><b>Ischämisch</b> (Gefäß verstopft): 80–85 %. <b>Hämorrhagisch</b> (Gefäß geplatzt): der Rest.</li>
<li><b>Transitorische ischämische Attacke (TIA):</b> Die Ausfälle verschwinden, meist in unter einer Stunde, und das MRT zeigt keinen Infarkt.</li>
<li><b>Bedeutung:</b> rund 270.000 Schlaganfälle pro Jahr in Deutschland, viele Patienten bleiben behindert.</li></ul>
<p class="kt"><b>Merke:</b> Jeder plötzliche neurologische Ausfall ist ein Schlaganfall, bis das Gegenteil bewiesen ist. Zeit ist Hirn.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Vorderer Kreislauf:</b> Die innere Halsschlagader (A. carotis interna, ACI) speist A. cerebri media und anterior.</li>
<li><b>Hinterer Kreislauf:</b> Zwei Aa. vertebrales bilden die A. basilaris. Sie versorgt Hirnstamm und Kleinhirn und endet in der A. cerebri posterior.</li>
<li><b>Kreuzung:</b> Bewegungs- und Gefühlsbahnen kreuzen. Ein Infarkt links lähmt also rechts.</li>
<li><b>Sprache</b> sitzt meist links, <b>Raumaufmerksamkeit</b> eher rechts.</li></ul>
<p><b>Woher kommt der Verschluss?</b></p>
<table><tr><th>Ursache</th><th>Mechanismus</th><th>Hinweis</th></tr>
<tr><td>Herz</td><td>Gerinnsel, meist bei Vorhofflimmern (VHF)</td><td>unregelmäßiger Puls, Infarkte in mehreren Gebieten</td></tr>
<tr><td>Große Arterie</td><td>Plaque an der Karotisgabel reißt, Teile schwimmen ins Gehirn</td><td>Amaurosis fugax, Strömungsgeräusch</td></tr>
<tr><td>Kleine Arterie</td><td>Hochdruck und Diabetes verdicken die Gefäßwand</td><td>kleine, tiefe Infarkte (Lakunen)</td></tr>
<tr><td>Selten</td><td>Dissektion (Einriss der Gefäßwand), Vaskulitis, Gerinnungsstörung</td><td>junger Patient, Halsschmerz</td></tr>
<tr><td>Unklar</td><td>trotz Suche keine Ursache</td><td>länger nach VHF suchen</td></tr></table>
<p class="kt"><b>Merke:</b> Herz, große Arterie, kleine Arterie: Diese drei Quellen suchen Sie bei jedem Patienten, denn sie bestimmen die Vorbeugung.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Verschluss:</b> Nervenzellen haben keinen Energievorrat und fallen in Sekunden aus.</li>
<li><b>Infarktkern:</b> Wo fast kein Blut ankommt, sterben die Zellen in Minuten. Das ist nicht umkehrbar.</li>
<li><b>Penumbra:</b> Am Rand liefern Umgehungsgefäße noch etwas Blut. Diese Zellen schweigen, leben aber.</li>
<li><b>Ohne Wiedereröffnung</b> frisst sich der Kern in die Penumbra hinein.</li>
<li><b>Nach Tagen</b> schwillt das tote Gewebe an. Der Hirndruck steigt.</li></ol>
<p><b>Was folgt daraus?</b> Das Gefäß muss schnell auf. Und der Blutdruck darf hoch bleiben, weil er die Penumbra durch die Umgehungsgefäße versorgt.</p>
<p class="kt"><b>Merke:</b> Wir behandeln nicht den Kern, sondern retten die Penumbra: Gefäß öffnen, Blutdruck nicht unnötig senken.</p>` },
    { h: '4. Klinik', html: `<p>Die Ausfälle verraten das Gefäß:</p>
<table><tr><th>Gefäß</th><th>Typische Ausfälle</th><th>Warum?</th></tr>
<tr><td><b>A. cerebri media</b></td><td>Gegenseite: Gesicht und Arm schwächer als Bein; links Aphasie, rechts Neglect; Blick zum Herd</td><td>versorgt die seitliche Hirnrinde</td></tr>
<tr><td><b>A. cerebri anterior</b></td><td>Bein schwächer als Arm, Antrieb vermindert</td><td>Beinfeld liegt innen an der Mantelkante</td></tr>
<tr><td><b>A. cerebri posterior</b></td><td>Gesichtsfeldausfall der Gegenseite an beiden Augen</td><td>Sehrinde liegt hinten</td></tr>
<tr><td><b>A. basilaris</b></td><td>Schläfrigkeit bis Koma, Lähmung aller Extremitäten, Doppelbilder</td><td>Hirnstamm: Wachheit, Hirnnerven, alle Bahnen</td></tr>
<tr><td><b>PICA</b> (Wallenberg-Syndrom)</td><td>Schwindel, Schluckstörung, Horner-Syndrom; Schmerz und Temperatur gestört: Gesicht gleiche, Körper andere Seite</td><td>seitliches verlängertes Mark</td></tr>
<tr><td><b>Kleine Arterien</b></td><td>rein motorisch oder rein sensibel, Sprache normal</td><td>nur eine Bahn in der Tiefe betroffen</td></tr></table>
<p><b>Aphasie</b> ist eine Störung der Sprache selbst. <b>Dysarthrie</b> ist undeutliches Sprechen bei erhaltener Sprache. Beim <b>Neglect</b> beachtet der Patient eine Körper- und Raumhälfte nicht.</p>
<p class="kt"><b>Merke:</b> Media = Arm und Gesicht, Anterior = Bein, Posterior = Sehen, Basilaris = Bewusstsein.</p>
<p class="kt"><b>Merke:</b> Schwindel mit Doppelbildern, Schluck- oder Sprechstörung kommt vom Hirnstamm und ist ein Notfall.</p>` },
    { h: '5. Anamnese', html: `<p>Sie haben zwei Minuten. Fragen Sie auch Angehörige und den Rettungsdienst und notieren Sie eine Handynummer.</p>
<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wann war sie zuletzt sicher gesund?“</td><td>Ab hier läuft das Zeitfenster, nicht ab dem Auffinden</td></tr>
<tr><td>„Nehmen Sie Blutverdünner? Welchen, wann zuletzt?“</td><td>Entscheidet über die Lyse</td></tr>
<tr><td>„Gab es eine Operation, einen Unfall, eine Blutung oder einen Schlaganfall in den letzten Monaten?“</td><td>Kontraindikationen</td></tr>
<tr><td>„Hatte er einen Krampfanfall? Hat er Diabetes?“</td><td>Nachahmer erkennen</td></tr>
<tr><td>„Haben Sie Herzrhythmusstörungen? Waren Sie schon einmal kurz blind oder gelähmt?“</td><td>Vorhofflimmern, frühere TIA</td></tr>
<tr><td>„Haben Sie Hals- oder Nackenschmerzen?“</td><td>Dissektion</td></tr>
<tr><td>„Was konnte er vorher allein? Wie viel wiegt er?“</td><td>Vorzustand, Dosis</td></tr></table>
<p class="kt"><b>Merke:</b> Zwei Antworten brauchen Sie sofort: „Zuletzt gesund gesehen um …“ und „Blutverdünner ja oder nein“.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>ABCDE und Blutzucker:</b> Atemweg, Atmung, Kreislauf, Bewusstsein. Eine Unterzuckerung ahmt alles nach.</li>
<li><b>FAST-Test:</b> „Lächeln Sie bitte.“ – „Heben Sie beide Arme, Handflächen nach oben, Augen zu.“ – „Sprechen Sie mir nach: Der Himmel ist blau.“ Ein auffälliger Punkt genügt.</li>
<li><b>NIHSS:</b> Skala von 0 bis 42 für Bewusstsein, Blick, Gesichtsfeld, Gesicht, Arme, Beine, Koordination, Gefühl, Sprache und Neglect. Je höher, desto schwerer.</li>
<li><b>Herz und Hals:</b> Puls eine Minute tasten, Herz und Karotiden abhören, Blutdruck an beiden Armen messen. Eine Seitendifferenz lässt an Aortendissektion denken.</li></ol>
<p>Ein niedriger NIHSS heißt nicht harmlos: Eine reine Aphasie ergibt wenige Punkte und beendet doch viele Berufe.</p>
<p class="kt"><b>Merke:</b> Erst Blutzucker, dann FAST und NIHSS, dann sofort ins CT. Der vollständige Status folgt später.</p>` },
    { h: '7. Diagnostik', html: `<ol><li><b>Nativ-CT (ohne Kontrastmittel):</b> Blutung ist hell. Ein früher Infarkt ist oft unsichtbar. Ein normales CT schließt also die Blutung aus, nicht den Infarkt. Ziel: Beginn in 25 Minuten.</li>
<li><b>CT-Angiographie</b> direkt danach: Ist ein großes Gefäß verschlossen? Dann kommt die Thrombektomie infrage. Nicht auf das Kreatinin warten.</li>
<li><b>CT-Perfusion oder MRT</b> bei unklarem Beginn oder spätem Eintreffen: Gibt es noch Penumbra?</li>
<li><b>Labor:</b> Blutbild, Gerinnung, Elektrolyte, Kreatinin, Troponin. Die Lyse wartet nur auf den Blutzucker, bei Blutverdünnern oder Blutungsneigung auch auf die Gerinnung.</li></ol>
<p><b>MRT einfach erklärt:</b> Die DWI zeigt einen Infarkt nach Minuten, die FLAIR erst nach etwa 4–5 Stunden. DWI hell und FLAIR normal heißt: wahrscheinlich noch frisch.</p>
<p><b>Danach die Ursache suchen:</b> EKG und Monitor (VHF?), Ultraschall der Hals- und Hirngefäße (Stenose?), Echokardiographie (Thrombus, PFO?), Lipide, HbA1c.</p>
<p class="kt"><b>Merke:</b> Das Nativ-CT beantwortet eine Frage: Blutung ja oder nein? Die CT-Angiographie die zweite: großes Gefäß zu?</p>
<p class="kt"><b>Merke:</b> Keine Lyse und kein ASS vor dem CT, denn Blutung und Infarkt sehen am Bett gleich aus.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Hypoglykämie</b></td><td>Blutzucker niedrig, Ausfälle bilden sich nach Glukose zurück</td></tr>
<tr><td><b>Intrazerebrale Blutung (ICB)</b></td><td>häufiger Kopfschmerz, Erbrechen, Bewusstseinsstörung; sicher nur im CT</td></tr>
<tr><td><b>Subarachnoidalblutung</b></td><td>schlagartiger Vernichtungskopfschmerz, Nackensteife</td></tr>
<tr><td><b>Todd-Parese</b></td><td>Lähmung nach Krampfanfall; Zungenbiss, Anfall beobachtet</td></tr>
<tr><td><b>Migräne mit Aura</b></td><td>Symptome wandern über Minuten, erst Flimmern, dann Kribbeln; frühere Attacken</td></tr>
<tr><td><b>Periphere Fazialisparese</b></td><td>auch die Stirn ist gelähmt, Arm und Sprache normal</td></tr>
<tr><td><b>Neuritis vestibularis</b></td><td>Drehschwindel ohne Doppelbilder, Dysarthrie oder Lähmung</td></tr>
<tr><td><b>Subduralhämatom, Tumor</b></td><td>Beginn über Tage bis Wochen, Sturz in der Vorgeschichte</td></tr></table>
<p class="kt"><b>Merke:</b> Der Schlaganfall kommt plötzlich und macht Minus-Symptome (etwas fehlt). Wandernde Plus-Symptome wie Flimmern oder Zucken sprechen eher für Migräne oder Anfall.</p>` },
    { h: '9. Therapie', html: `<p><b>A. Thrombolyse</b> – löst das Gerinnsel, wenn der Beginn höchstens 4,5 Stunden zurückliegt und der Ausfall behindert:</p>
<ul><li><b>Alteplase</b> 0,9 mg/kg i. v., höchstens 90 mg: 10 % als Bolus in einer Minute, Rest über 60 Minuten.</li>
<li><b>Oder Tenecteplase</b> 0,25 mg/kg, höchstens 25 mg, als einmaliger Bolus.</li>
<li><b>Blutdruck</b> vorher unter 185/110 mmHg, danach 24 Stunden unter 180/105 mmHg, zum Beispiel mit Urapidil. Sonst droht eine Hirnblutung.</li>
<li><b>Später oder Beginn unklar:</b> bis 9 Stunden oder beim Erwachen nur, wenn die Bildgebung rettbares Gewebe zeigt.</li></ul>
<p><b>Nicht lysieren bei:</b> Blutung, Thrombozyten unter 100.000/µl, INR über 1,7, wirksamem DOAK, kürzlicher großer Operation, Schlaganfall in den letzten 3 Monaten, Endokarditis oder nicht senkbarem Blutdruck.</p>
<p>Blutzucker unter 50 oder über 400 mg/dl: zuerst korrigieren, dann neu untersuchen.</p>
<p><b>B. Mechanische Thrombektomie</b> – Katheter zieht das Gerinnsel aus ACI, Mediahauptstamm (M1) oder A. basilaris:</p>
<ul><li>bis 6 Stunden, mit rettbarem Gewebe in der Bildgebung bis 24 Stunden.</li>
<li>Die Lyse läuft vorher an und wird nicht abgewartet (Bridging).</li></ul>
<p><b>C. Stroke Unit für alle:</b></p>
<table><tr><th>Ziel</th><th>Warum?</th></tr>
<tr><td>Ohne Lyse/Thrombektomie: Blutdruck erst über 220/120 mmHg vorsichtig senken</td><td>Penumbra braucht Druck</td></tr>
<tr><td>Blutzucker 70–200 mg/dl, ab 180 behandeln</td><td>beide Extreme schaden Nervenzellen</td></tr>
<tr><td>Über 37,5 °C: Ursache suchen, Paracetamol</td><td>Fieber erhöht den Sauerstoffbedarf</td></tr>
<tr><td>Sauerstoff nur bei SpO₂ unter 95 %</td><td>sonst kein Nutzen</td></tr>
<tr><td>Nüchtern bis zum Schlucktest</td><td>Aspirationspneumonie verhindern</td></tr></table>
<p><b>D. Zweiten Schlaganfall verhindern:</b></p>
<ul><li><b>Kein VHF:</b> ASS 100 mg täglich, nach Lyse erst ab 24 Stunden und Kontroll-CT.</li>
<li><b>Leichter Schlaganfall oder Hochrisiko-TIA ohne Lyse:</b> ASS plus Clopidogrel (300 mg am ersten Tag, dann 75 mg) für 21 Tage, danach ein Mittel.</li>
<li><b>VHF:</b> DOAK statt Plättchenhemmer; Beginn nach Infarktgröße, meist in wenigen Tagen.</li>
<li><b>Statin:</b> Atorvastatin 40–80 mg; LDL bei Atherosklerose unter 70 mg/dl, nach ESC unter 55 mg/dl. Muskelschmerzen und Leberwerte beachten.</li>
<li><b>Blutdruck:</b> langfristig unter 140/90 mmHg, bei guter Verträglichkeit systolisch 120–130 mmHg.</li>
<li><b>Karotisstenose</b> ab 50 % auf der passenden Seite: Operation möglichst in 2 Wochen.</li></ul>
<p class="kt"><b>Merke:</b> Lyse bis 4,5 Stunden, Thrombektomie bis 6 Stunden, mit rettbarem Gewebe länger. Wer beides braucht, bekommt beides.</p>
<p class="kt"><b>Merke:</b> Blutdruckgrenzen: ohne Lyse 220/120, vor Lyse 185/110, nach Lyse 180/105 mmHg.</p>
<p class="kt"><b>Merke:</b> Nach Lyse 24 Stunden kein ASS und kein Heparin, dann Kontroll-CT.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Voranmeldung:</b> Der Rettungsdienst meldet „Schlaganfall, Lysefenster“. Der Schlaganfall-Alarm ruft Neurologie, Radiologie und Pflege zusammen.</li>
<li><b>Minute 0–10:</b> Sie untersuchen, die Pflege misst Blutzucker und Vitalwerte, legt zwei Zugänge, nimmt Blut ab und wiegt den Patienten.</li>
<li><b>Minute 10–25:</b> CT und CT-Angiographie. Sie fahren mit und rufen den Neurologie-Oberarzt an.</li>
<li><b>Lyse:</b> Oberarzt entscheidet, Sie klären kurz auf. Start möglichst im CT-Raum.</li>
<li><b>Großer Verschluss:</b> Neuroradiologie rufen oder mit laufender Lyse in ein Zentrum verlegen.</li>
<li><b>Stroke Unit:</b> spezialisierte Überwachungsstation. Blutdruck und Neurostatus nach Lyse zuerst alle 15 Minuten.</li>
<li><b>Ab Tag 1:</b> Logopädie, Physio- und Ergotherapie. Der Sozialdienst beantragt früh die Rehabilitation.</li></ol>
<p><b>So klären Sie auf:</b> „Ein Blutgerinnsel verstopft ein Gefäß in Ihrem Gehirn. Wir können es mit einem Medikament auflösen. Die wichtigste Gefahr ist eine Blutung, auch im Kopf. Je früher wir beginnen, desto größer ist die Chance.“</p>
<p><b>Patient kann nicht antworten?</b> Ist kein Vertreter rechtzeitig erreichbar, handeln Sie nach dem mutmaßlichen Willen (§ 630d BGB).</p>
<p><b>Dokumentieren:</b> zuletzt gesund gesehen, Ankunft, NIHSS, CT-Befund, Kontraindikationen, Aufklärung, Dosis, Uhrzeit der Lyse.</p>
<p class="kt"><b>Merke:</b> Oberarzt sofort anrufen: bei jedem Verdacht im Zeitfenster und bei jeder Verschlechterung. Niemand wartet auf die Visite.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Szene:</b> 40 Minuten nach Lysebeginn klagt die Patientin über Kopfschmerz, erbricht und wird schläfrig. Was tun Sie zuerst?</p>
<ol><li>Lyse stoppen, ABCDE, Oberarzt rufen.</li>
<li>Sofort Nativ-CT, Gerinnung mit Fibrinogen, Kreuzblut.</li>
<li>Bei Blutung: Blutdruck senken, Fibrinogen ersetzen, Tranexamsäure erwägen, Neurochirurgie anrufen.</li></ol>
<table><tr><th>Notfall</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td>Angioödem unter Lyse</td><td>Zunge schwillt an, oft bei ACE-Hemmer</td><td>Lyse stoppen, Anästhesie, Kortison, Antihistaminikum</td></tr>
<tr><td>Maligner Mediainfarkt</td><td>zunehmend schläfrig, Tag 1–5</td><td>Entlastungsoperation in 48 Stunden, vor allem bis 60 Jahre</td></tr>
<tr><td>Großer Kleinhirninfarkt</td><td>Erbrechen, schläfrig</td><td>Neurochirurgie: Hirnstamm und Liquorabfluss bedroht</td></tr>
<tr><td>Aspirationspneumonie</td><td>Fieber, Husten beim Trinken</td><td>nüchtern lassen, Röntgen, Antibiotikum</td></tr>
<tr><td>Thrombose, Lungenembolie</td><td>Bein geschwollen, Atemnot</td><td>vorbeugen: mobilisieren, Heparin in niedriger Dosis</td></tr></table>
<p>Später häufig: Depression, epileptische Anfälle, Spastik. Fragen Sie danach.</p>
<p class="kt"><b>Merke:</b> Kopfschmerz, Erbrechen, Blutdruckanstieg oder Schläfrigkeit unter Lyse: stoppen und sofort ins CT.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwort in sechs Schritten:</b> Verdacht nennen → ABCDE und Blutzucker → Zeitpunkt und Blutverdünner → CT mit CT-Angiographie → Lyse und/oder Thrombektomie → Stroke Unit, Ursache, Vorbeugung.</p>
<p><b>Typische Fallen:</b></p>
<ul><li>„Blutdruck 200/100, was tun Sie?“ – Ohne Lyse nichts, vor Lyse senken.</li>
<li>„Das CT ist normal, also kein Schlaganfall?“ – Doch, frühe Infarkte sieht man oft nicht.</li>
<li>„Die Symptome sind weg, darf er heim?“ – Nein, die TIA ist ein Notfall.</li>
<li>„Der Patient ist 88, noch Lyse?“ – Ja, es gibt keine Altersgrenze.</li></ul>
<p class="kt"><b>Merke:</b> Beginnen Sie mit „Das ist ein zeitkritischer Notfall“ und nennen Sie dann Uhrzeit, Blutzucker, CT.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACI</dt><dd>Arteria carotis interna</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>DWI</dt><dd>diffusionsgewichtete MRT-Bildgebung</dd><dt>FAST</dt><dd>Face, Arm, Speech, Time</dd><dt>FLAIR</dt><dd>MRT-Sequenz mit unterdrücktem Liquorsignal</dd><dt>ICB</dt><dd>intrazerebrale Blutung</dd><dt>INR</dt><dd>International Normalized Ratio</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>NIHSS</dt><dd>National Institutes of Health Stroke Scale</dd><dt>PFO</dt><dd>persistierendes Foramen ovale</dd><dt>PICA</dt><dd>Arteria cerebelli inferior posterior</dd><dt>TIA</dt><dd>transitorische ischämische Attacke</dd><dt>VHF</dt><dd>Vorhofflimmern</dd></dl>` }
  ],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Akutes fokal-neurologisches Defizit durch Ischämie eines arteriellen Versorgungsgebiets; ca. 80–85 % aller Schlaganfälle (ICB 10–15 %, SAB ca. 5 %)',
      'Ursachen (TOAST): kardiale Embolie (v. a. Vorhofflimmern, Ventrikelthrombus, Endokarditis, paradoxe Embolie bei PFO), Makroangiopathie (arterio-arterielle Embolie, z. B. Karotisstenose), Mikroangiopathie (lakunäre Infarkte), andere (Dissektion, Vaskulitis, Gerinnungsstörung), kryptogen/ESUS (ca. 25 %)',
      'Risikofaktoren: arterielle Hypertonie (wichtigster), Vorhofflimmern, Diabetes, Rauchen, Dyslipidämie, Alter, Bewegungsmangel, Alkohol',
      'TIA: vorübergehendes Defizit (meist < 1 h) ohne Infarktnachweis in der DWI-MRT (gewebebasierte Definition; die alte 24-h-Grenze und der Begriff PRIND sind überholt); Amaurosis fugax (sekundenlange einseitige Erblindung, „Vorhang“) = retinale TIA bei Stenose der A. carotis interna; hohes Frührisiko (ca. 10 % in 90 Tagen, davon die Hälfte in den ersten 48 h) → Notfall'
    ] },
    { h: 'Klinik nach Gefäß', points: [
      'A. cerebri media (häufigste): kontralaterale brachiofazial betonte Hemiparese/-hypästhesie, Aphasie (dominante Hemisphäre), Neglect (nicht dominante), Blickdeviation zur Herdseite, Hemianopsie',
      'A. cerebri anterior: kontralaterale beinbetonte Parese, Antriebsstörung, Blasenstörung',
      'A. cerebri posterior: kontralaterale homonyme Hemianopsie; Thalamus: Sensibilitätsstörung, Vigilanzminderung',
      'Vertebrobasilär („4 D“): Dysarthrie, Dysphagie, Diplopie, Dizziness; Wallenberg-Syndrom (PICA): ipsilateral Horner, Gesichtssensibilität, Ataxie, kontralateral dissoziierte Empfindungsstörung',
      'Basilaristhrombose: Vigilanzminderung, Tetraparese, Hirnnervenausfälle – lebensbedrohlich, auch spät noch rekanalisieren',
      'Lakunär: rein motorisch (Capsula interna, Pons) oder rein sensibel (Thalamus), keine kortikalen Zeichen'
    ] },
    { h: 'Diagnostik in der Notaufnahme', points: [
      'Prähospital: BE-FAST/FAST, Zeitpunkt „zuletzt gesund gesehen“, Voranmeldung Stroke Unit; Blutzucker immer messen (Hypoglykämie als Imitator)',
      'NIHSS (0–42) zur Schweregradbestimmung: Bewusstsein, Orientierung, Befolgen von Aufforderungen, Blickparese, Gesichtsfeld, Fazialisparese, Arm- und Beinhalteversuch, Ataxie, Sensibilität, Aphasie, Dysarthrie, Neglect; Ziele: Door-to-CT ≤ 25 min, Door-to-needle < 30–60 min',
      'Sofort Nativ-CT (Blutungsausschluss; Frühzeichen: verstrichene Mark-Rinden-Grenze, hyperdenses Media-Zeichen, ASPECTS) plus CT-Angiographie (Verschluss großer Gefäße?), ggf. CT-Perfusion',
      'MRT (DWI/FLAIR) bei unklarem Zeitfenster/Wake-up-Stroke: DWI-positiv und FLAIR-negativ → Ereignis vermutlich < 4,5 h',
      'Labor: BZ, BB mit Thrombozyten, INR/aPTT, Elektrolyte, Kreatinin, Troponin; bei DOAK Einnahmezeit bzw. Spiegel',
      'Ätiologie: EKG und Monitoring ≥ 24–72 h, Langzeit-EKG (VHF), Duplex der Hals- und Hirngefäße, TTE/TEE (Thrombus, PFO, Endokarditis), Lipide, HbA1c'
    ] },
    { h: 'Rekanalisation', points: [
      'i.v. Thrombolyse bis 4,5 h nach Symptombeginn (bei Wake-up-Stroke oder 4,5–9 h nur mit Mismatch in MRT bzw. CT-Perfusion, off-label): Alteplase (rekombinanter Gewebeplasminogenaktivator, rt-PA: Plasminogen → Plasmin → Fibrinspaltung) 0,9 mg/kg KG (max. 90 mg), 10 % als Bolus, Rest über 60 min; alternativ Tenecteplase 0,25 mg/kg KG (max. 25 mg) als Einmalbolus',
      'Vor Lyse RR < 185/110 mmHg, danach 24 h < 180/105 mmHg (DGN: schon vorher ≤ 180/105 mmHg anstreben); keine Altersgrenze',
      'Kontraindikationen u. a.: Blutung im CT, Thrombozyten < 100.000/µl, INR > 1,7, DOAK-Einnahme < 48 h (ohne Spiegelbestimmung/Antidot), größere OP/Trauma in den letzten 14 Tagen (Fachinformationen strenger: 2–3 Monate → Einzelfallentscheidung), Schlaganfall oder SHT in den letzten 3 Monaten, unkontrollierbarer RR, Verdacht auf SAB, bakterielle Endokarditis, Aortendissektion, akute Pankreatitis, Ösophagusvarizen, frische GI-Blutung',
      'Mechanische Thrombektomie bei Verschluss großer Gefäße (ACI, M1, ggf. M2, A. basilaris): vordere Zirkulation bis 6 h, mit Perfusions-/MRT-Mismatch bis 24 h; Basilaris bis 24 h; zusätzlich zur Lyse („Bridging“), nicht stattdessen',
      'Komplikationen der Lyse: symptomatische Hirnblutung (Kontroll-CT nach 24 h; Lyse stoppen, Fibrinogen/Kryopräzipitat und Tranexamsäure), orolinguales Angioödem (v. a. unter ACE-Hemmer)'
    ] },
    { h: 'Stroke Unit & Allgemeinmaßnahmen', points: [
      'Monitoring (EKG, RR, SpO₂, Temperatur, BZ, Neurostatus/NIHSS), Oberkörper 30°; Physio-, Ergotherapie und Logopädie ab dem ersten Tag',
      'Blutdruck ohne Lyse erst ab > 220/120 mmHg vorsichtig senken (Penumbra braucht Perfusionsdruck); Ausnahmen: Aortendissektion, Lungenödem, ACS',
      'BZ: Hyperglykämie > 180 mg/dl behandeln (Zielbereich 70–200 mg/dl), Hypoglykämie sofort ausgleichen; Temperatur > 37,5 °C: Ursache suchen, senken; Sauerstoff nur bei SpO₂ < 95 %',
      'Dysphagie-Screening vor erster oraler Gabe (Aspirationspneumonie); Frühmobilisation, Thromboseprophylaxe (NMH bzw. intermittierende pneumatische Kompression)',
      'Maligner Mediainfarkt: dekompressive Hemikraniektomie innerhalb von 48 h (v. a. ≤ 60 Jahre); raumfordernder Kleinhirninfarkt: Ventrikeldrainage/subokzipitale Dekompression'
    ] },
    { h: 'Sekundärprophylaxe', points: [
      'Ohne Vorhofflimmern: ASS 100 mg/d (Alternative Clopidogrel 75 mg/d), Beginn nach Blutungsausschluss bzw. 24 h nach Lyse',
      'Leichter Schlaganfall (NIHSS ≤ 3) oder Hochrisiko-TIA (ABCD²-Score ≥ 4): ASS + Clopidogrel (Aufsättigung) für 21 Tage, danach Monotherapie',
      'Mit Vorhofflimmern: orale Antikoagulation, bevorzugt DOAK; Beginn je nach Infarktgröße früh (leicht/mittel ca. ≤ 48 h, groß ca. Tag 6–7)',
      'Hochdosiertes Statin, LDL-Ziel bei Atherosklerose < 70 mg/dl (DGN/DSG), nach ESC < 55 mg/dl, ggf. + Ezetimib; Blutdruck-Ziel < 140/90 mmHg, bei guter Verträglichkeit systolisch 120–130 mmHg; Rauchstopp, Bewegung, Diabeteseinstellung',
      'Symptomatische Karotisstenose 50–99 % (NASCET): Karotis-TEA möglichst innerhalb von 2 Wochen, Stent als Alternative; asymptomatisch 60–99 %: Operation nur bei erhöhtem Schlaganfallrisiko und niedrigem OP-Risiko erwägen',
      'PFO-Verschluss bei Patienten bis ca. 60 Jahre mit kryptogenem Infarkt und hochrisikoreichem PFO'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Komplikationen: Hirnödem/maligner Infarkt (Tag 2–5), hämorrhagische Transformation, Aspirationspneumonie, epileptische Anfälle, TVT/LE, Post-Stroke-Depression, Harnwegsinfekt',
      'DD („Stroke mimics“): Hypoglykämie, postiktale Todd-Parese, Migräne mit Aura, ICB/SAB, subdurales Hämatom, Tumor, Enzephalitis, funktionelle Störung',
      'Klinisch kann man ICB und Ischämie nicht unterscheiden → immer erst Bildgebung, dann Lyse',
      'Keine ASS-Gabe vor dem CT; kein Heparin in therapeutischer Dosis in der Akutphase (auch nicht bei VHF)'
    ] }
  ],

  updates: [
    { text: 'Tenecteplase (0,25 mg/kg, max. 25 mg, Einmalbolus) ist inzwischen eine gleichwertige Alternative zur Alteplase und in der EU für den Schlaganfall zugelassen.', ref: 'ESO 2023; EMA-Zulassung 2024' },
    { text: 'Thrombektomie: nicht nur bis 6 h – bei Perfusions-/Bildgebungs-Mismatch bis 24 h, Basilarisverschluss ebenfalls bis 24 h (Nutzen vor allem ab NIHSS 10); zunehmend auch bei großem Infarktkern.', ref: 'ESO/ESMINT 2019/2024; DGN 2021' },
    { text: 'NIHSS > 25 ist nach der DGN-Leitlinie kein Ausschlussgrund für die Lyse mehr; entscheidend ist die Bildgebung. Die Fachinformationen von Alteplase und Tenecteplase nennen ihn weiterhin als Gegenanzeige – dann off-label und Oberarztentscheidung.', ref: 'DGN 2021; Fachinformation Actilyse und Metalyse 25 mg (2026 geprüft)' },
    { text: 'LDL-Ziel nach Schlaganfall strenger als „< 100 mg/dl“: bei Atherosklerose < 70 mg/dl (DGN/DSG), nach ESC < 55 mg/dl.', ref: 'DGN/DSG 2022; ESC 2019' },
    { text: 'Duale Plättchenhemmung nach leichtem Schlaganfall/Hochrisiko-TIA in der Regel 21 Tage (nicht länger, Blutungsrisiko).', ref: 'DGN/DSG 2022' },
    { text: 'Innere Medizin in Frage und Antwort: Akuttherapie mit Vollheparinisierung, Hämodilution mit HAES, Glukokortikoiden gegen das Hirnödem; TIA = Rückbildung < 24 h, PRIND; bei TIA Heparin, Karotis-OP erst ab 70 %. Aktuell: keine therapeutische Heparinisierung und keine Hämodilution in der Akutphase, keine Steroide beim ischämischen Hirnödem; TIA gewebebasiert (DWI-negativ); nach TIA Plättchenhemmung (Hochrisiko: ASS + Clopidogrel 21 Tage), Karotis-TEA bei symptomatischer Stenose ab 50 % (NASCET).', ref: 'S2e-Leitlinie Akuttherapie (DGN 2021); S2k Sekundärprophylaxe (DGN/DSG 2022); S3 Karotisstenose (2020)' },
    { text: 'Lehrbuch KP Medizin: Thrombektomie auch bei Verschluss der A. cerebri anterior/posterior genannt – gesichert ist der Nutzen bei Verschluss von ACI und M1 (auch M2 und A. basilaris werden behandelt); bei A. cerebri anterior/posterior kann die Thrombektomie nach DGN von Vorteil sein, ist aber eine Einzelfallentscheidung.', ref: 'ESO/ESMINT 2019/2024; DGN 2021' }
  ],

  bilder: [
    {titel: "Penumbra: Wettlauf gegen die Zeit", abschnitt: "3. Krankheitsverständnis", text: "Lesen Sie von links nach rechts. Rot ist der Infarktkern, also totes Gewebe. Gelb ist die Penumbra: Diese Zellen arbeiten nicht mehr, leben aber noch. Oben wird das Gefäß geöffnet, und nur der kleine Kern geht verloren. Unten bleibt es zu, und der Kern frisst die Penumbra auf. Darum zählt bei Lyse und Thrombektomie jede Minute. Die Größen sind vereinfacht.", svg: "<svg viewBox=\"0 0 400 312\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"70\" y=\"16\" text-anchor=\"middle\" class=\"b\">Beginn</text><text x=\"190\" y=\"16\" text-anchor=\"middle\" class=\"b\">nach Stunden</text><text x=\"325\" y=\"16\" text-anchor=\"middle\" class=\"b\">nach Tagen</text><path class=\"mut thin\" d=\"M20 26 L385 26 M378.9 22.6 L385 26 L378.9 29.4\"/><ellipse class=\"fp\" cx=\"70\" cy=\"130\" rx=\"46\" ry=\"36\"/><ellipse class=\"ln thin\" cx=\"70\" cy=\"130\" rx=\"46\" ry=\"36\"/><circle class=\"fwarn\" cx=\"78\" cy=\"130\" r=\"24\"/><circle class=\"warn dash\" cx=\"78\" cy=\"130\" r=\"24\"/><circle class=\"tbad\" cx=\"78\" cy=\"130\" r=\"6\"/><text x=\"70\" y=\"184\" text-anchor=\"middle\" class=\"sm\">Kern klein,</text><text x=\"70\" y=\"198\" text-anchor=\"middle\" class=\"sm\">Penumbra groß</text><text x=\"258\" y=\"50\" text-anchor=\"middle\" class=\"b tok\">Gefäß wird geöffnet</text><ellipse class=\"fp\" cx=\"190\" cy=\"96\" rx=\"46\" ry=\"36\"/><ellipse class=\"ln thin\" cx=\"190\" cy=\"96\" rx=\"46\" ry=\"36\"/><circle class=\"fwarn\" cx=\"198\" cy=\"96\" r=\"14\"/><circle class=\"warn dash\" cx=\"198\" cy=\"96\" r=\"14\"/><circle class=\"tbad\" cx=\"198\" cy=\"96\" r=\"7\"/><ellipse class=\"fp\" cx=\"325\" cy=\"96\" rx=\"46\" ry=\"36\"/><ellipse class=\"ln thin\" cx=\"325\" cy=\"96\" rx=\"46\" ry=\"36\"/><circle class=\"tbad\" cx=\"333\" cy=\"96\" r=\"7\"/><path class=\"ok\" d=\"M238 96 L276 96 M269.9 92.6 L276 96 L269.9 99.4\"/><text x=\"325\" y=\"148\" text-anchor=\"middle\" class=\"sm\">kleiner Infarkt</text><text x=\"258\" y=\"174\" text-anchor=\"middle\" class=\"b tbad\">Gefäß bleibt zu</text><ellipse class=\"fp\" cx=\"190\" cy=\"220\" rx=\"46\" ry=\"36\"/><ellipse class=\"ln thin\" cx=\"190\" cy=\"220\" rx=\"46\" ry=\"36\"/><circle class=\"fwarn\" cx=\"198\" cy=\"220\" r=\"24\"/><circle class=\"warn dash\" cx=\"198\" cy=\"220\" r=\"24\"/><circle class=\"tbad\" cx=\"198\" cy=\"220\" r=\"16\"/><ellipse class=\"fp\" cx=\"325\" cy=\"220\" rx=\"46\" ry=\"36\"/><ellipse class=\"ln thin\" cx=\"325\" cy=\"220\" rx=\"46\" ry=\"36\"/><circle class=\"tbad\" cx=\"333\" cy=\"220\" r=\"24\"/><path class=\"bad\" d=\"M238 220 L276 220 M269.9 216.6 L276 220 L269.9 223.4\"/><text x=\"325\" y=\"272\" text-anchor=\"middle\" class=\"sm\">großer Infarkt</text><path class=\"ok\" d=\"M118 116 L142 102 M135.0 102.2 L142 102 L138.4 108.0\"/><path class=\"bad\" d=\"M118 146 L142 204 M142.8 197.0 L142 204 L136.6 199.6\"/><circle class=\"tbad\" cx=\"24\" cy=\"296\" r=\"7\"/><text x=\"37\" y=\"300\" text-anchor=\"start\" class=\"sm\">Infarktkern: tot</text><circle class=\"fwarn\" cx=\"166\" cy=\"296\" r=\"7\"/><circle class=\"warn thin\" cx=\"166\" cy=\"296\" r=\"7\"/><text x=\"179\" y=\"300\" text-anchor=\"start\" class=\"sm\">Penumbra: stumm, aber noch zu retten</text></svg>"}
  ],
  notes: {
    'paradoxe Embolie': 'Ein Gerinnsel aus einer Beinvene gelangt durch ein Loch zwischen den Vorhöfen direkt in den linken Kreislauf und ins Gehirn, statt in der Lunge hängen zu bleiben.',
    'Makroangiopathie': 'Verkalkung der großen Arterien, zum Beispiel an der Gabel der Halsschlagader. Von dort lösen sich Gerinnsel und schwimmen ins Gehirn.',
    'lakunäre Infarkte': 'Kleine Infarkte (bis etwa 1,5 cm) tief im Gehirn, weil winzige Arterien durch Bluthochdruck oder Diabetes verschlossen sind. „Lakune“ heißt kleine Höhle.',
    'kryptogen': 'Trotz vollständiger Suche findet man keine sichere Ursache. Dann sucht man länger nach verstecktem Vorhofflimmern, zum Beispiel mit einem kleinen Rekorder unter der Haut.',
    'Amaurosis fugax': 'Vorübergehende Blindheit auf einem Auge, „wie ein Vorhang“. Ein kleines Gerinnsel aus der Halsschlagader steckt kurz in der Netzhautarterie. Warnschuss vor dem Schlaganfall.',
    'brachiofazial betonte Hemiparese': 'Halbseitige Schwäche, bei der Arm (brachium) und Gesicht (facies) stärker betroffen sind als das Bein. Grund: Die mittlere Hirnarterie versorgt genau die Rindenfelder für Arm und Gesicht.',
    'dominante Hemisphäre': 'Die Hirnhälfte, in der die Sprache sitzt. Bei fast allen Rechtshändern und den meisten Linkshändern ist es die linke.',
    'Blickdeviation zur Herdseite': 'Beide Augen schauen zur Seite des Infarkts: „Der Patient schaut seinen Herd an.“ Das Blickzentrum der kranken Seite fällt aus, das gesunde drückt die Augen hinüber. Beim epileptischen Anfall ist es meist umgekehrt.',
    'Hemianopsie': 'Ausfall einer Hälfte des Gesichtsfelds. Homonym heißt: auf beiden Augen dieselbe Seite. Patienten stoßen an Türrahmen oder übersehen Autos, sie dürfen nicht fahren.',
    'Basilaristhrombose': 'Verschluss der Arterie, die den Hirnstamm versorgt. Ohne Wiedereröffnung sterben die meisten Patienten. Bei unklarem Koma mit Augenbewegungsstörung immer daran denken und CT-Angiographie machen.',
    'Imitator': 'Krankheit, die wie ein Schlaganfall aussieht, aber keiner ist (englisch „mimic“). Die Unterzuckerung ist die wichtigste, weil man sie in Sekunden erkennt und behandelt.',
    'Door-to-needle': 'Zeit von der Ankunft in der Klinik bis zum Beginn der Lyse. Pro Minute ohne Behandlung sterben fast 2 Millionen Nervenzellen, darum gibt es dieses Qualitätsziel.',
    'Nativ-CT': 'CT ohne Kontrastmittel. Erster Schritt, weil frisches Blut hell leuchtet. Nur wenn keine Blutung da ist, darf man lysieren.',
    'hyperdenses Media-Zeichen': 'Im CT ohne Kontrastmittel sieht man die mittlere Hirnarterie als hellen Strich, weil ein Gerinnsel darin steckt. Hinweis auf einen großen Verschluss.',
    'CT-Perfusion': 'Kontrastmittel zeigt, wie gut jede Hirnregion durchblutet wird. So trennt man totes Gewebe (Infarktkern) von schlecht durchblutetem, das noch zu retten ist (Penumbra).',
    'Wake-up-Stroke': 'Der Patient wacht mit den Symptomen auf, der Beginn ist also unbekannt. Früher bedeutete das keine Lyse. Heute entscheidet eine spezielle Bildgebung, ob noch Gewebe zu retten ist.',
    'Mismatch': '„Missverhältnis“ zwischen kleinem totem Kern und großem gefährdetem Gebiet. Je größer der Unterschied, desto mehr Gewebe ist noch zu retten, und eine Behandlung lohnt sich auch später.',
    'off-label': 'Einsatz eines Medikaments außerhalb der offiziellen Zulassung. Erlaubt, wenn es gute Belege gibt, aber der Arzt muss besonders aufklären und dokumentieren.',
    'Tenecteplase': 'Weiterentwicklung der Alteplase, die länger wirkt. Eine einzige Spritze reicht, keine Infusion über eine Stunde. Praktisch, wenn der Patient noch in ein anderes Krankenhaus verlegt wird.',
    'Thrombektomie': 'Ein Katheter wird über die Leiste oder den Arm bis ins Gehirn geschoben und zieht das Gerinnsel mit einem Stent oder durch Absaugen heraus. Das macht die Neuroradiologie in größeren Zentren.',
    'Bridging': '„Überbrücken“: Erst Lyse in die Vene, dann ohne Warten die Thrombektomie. Die Lyse wirkt schon, während das Katheterteam vorbereitet wird.',
    'orolinguales Angioödem': 'Schwellung von Zunge und Lippen während oder nach der Lyse. Kann die Atemwege verschließen: Lyse stoppen, Atemweg sichern. Häufiger bei Patienten mit ACE-Hemmer, darum die Medikamente erfragen.',
    'Penumbra': 'Hirngewebe am Rand des Infarkts, das wenig Blut bekommt und nicht mehr arbeitet, aber noch lebt. Es ist das Ziel jeder Akuttherapie. Senkt man den Blutdruck zu stark, stirbt es.',
    'Dysphagie-Screening': 'Schlucktest vor dem ersten Essen, Trinken oder der ersten Tablette, meist mit kleinen Schlucken Wasser durch geschulte Pflege oder Logopädie. Hustet der Patient oder klingt die Stimme feucht: nüchtern lassen.',
    'Maligner Mediainfarkt': 'Sehr großer Infarkt der mittleren Hirnarterie, der in den ersten Tagen massiv anschwillt und das Gehirn verschiebt. Ohne Entlastungsoperation stirbt die Mehrzahl. Warnzeichen: zunehmende Schläfrigkeit.',
    'Aufsättigung': 'Am ersten Tag eine höhere Dosis (z. B. Clopidogrel 300 mg), damit der Wirkstoff sofort in ausreichender Menge da ist. Danach die normale Tagesdosis.',
    'Karotis-TEA': 'Thrombendarteriektomie: Der Gefäßchirurg öffnet die Halsschlagader und schält die Verkalkung heraus. Innerhalb von 2 Wochen, weil das Risiko eines neuen Schlaganfalls direkt nach dem ersten am höchsten ist.',
    'hämorrhagische Transformation': 'In das tote Hirngewebe blutet es nachträglich ein, weil die Gefäßwände geschädigt sind. Grund, warum man nach großen Infarkten mit der Gerinnungshemmung wartet.',
    'Todd-Parese': 'Vorübergehende Lähmung nach einem epileptischen Anfall, weil die erschöpften Nervenzellen pausieren. Verschwindet nach Stunden bis höchstens etwa zwei Tagen und kann wie ein Schlaganfall aussehen.',
    'keine Altersgrenze': 'Auch über 80-Jährige profitieren von der Lyse. Das hohe Alter allein ist kein Grund, sie nicht zu geben. Entscheidend sind Vorzustand und Kontraindikationen.',
    'Minor Stroke': 'Leichter Schlaganfall mit geringen Ausfällen (NIHSS höchstens 3). Das Risiko für einen zweiten ist in den ersten Wochen hoch, darum für kurze Zeit zwei Plättchenhemmer.',
    'ABCD²-Score': 'Risikopunkte nach einer TIA: Alter, Blutdruck (Blood pressure), Klinik (Clinical), Dauer, Diabetes. 0–7 Punkte, ab 4 hohes Risiko. Auch bei niedrigen Punkten gehört eine frische TIA in die Klinik.',
    'ACE-Hemmer': 'Blutdruckmittel wie Ramipril. Sie hemmen auch den Abbau von Bradykinin. Bei der Lyse entsteht zusätzlich Bradykinin, darum kann die Zunge anschwellen (Angioödem).',
    'ACS': 'Akutes Koronarsyndrom: Herzinfarkt oder instabile Angina pectoris. Hier schadet ein sehr hoher Blutdruck dem Herzen, deshalb senkt man ihn trotz Schlaganfall früher.',
    'ASPECTS': 'Alberta Stroke Program Early CT Score: Man teilt das Mediagebiet im CT in 10 Felder und zieht für jedes geschädigte einen Punkt ab. 10 ist normal, je weniger, desto größer der Infarkt.',
    'BE-FAST': 'Merkhilfe zum Erkennen eines Schlaganfalls: Balance (Gleichgewicht), Eyes (Sehen), Face (Gesicht hängt), Arm (sinkt ab), Speech (Sprache), Time (sofort 112 rufen).',
    'FAST': 'Kurzform der Merkhilfe: Face, Arm, Speech, Time. Man bittet den Patienten zu lächeln, beide Arme zu heben und einen Satz nachzusprechen. Ein auffälliger Punkt reicht für den Notruf 112.',
    'DAPT': 'Dual Antiplatelet Therapy: zwei Plättchenhemmer zusammen, meist ASS und Clopidogrel. Schützt besser, macht aber mehr Blutungen, darum nach dem Schlaganfall nur 21 Tage.',
    'DWI': 'Diffusionsgewichtetes MRT: zeigt schon nach Minuten, wo Wasser in geschwollenen Zellen gefangen ist, also frisch geschädigtes Hirngewebe. Es leuchtet hell.',
    'FLAIR': 'MRT-Aufnahme, bei der das Nervenwasser schwarz ist. Ein Infarkt wird hier erst nach etwa 4–5 Stunden hell. Darum kann man das Alter eines Infarkts abschätzen.',
    'DWI-FLAIR-Mismatch': 'Der Infarkt ist in der DWI sichtbar, in der FLAIR noch nicht. Er ist also wahrscheinlich jünger als 4,5 Stunden, und eine Lyse ist auch ohne bekannten Beginn möglich.',
    'DWI-MRT': 'MRT mit Diffusionsbildern. Zeigt es keinen Infarkt und sind die Symptome weg, war es eine TIA. Zeigt es einen, war es ein Schlaganfall, auch wenn der Patient wieder gesund wirkt.',
    'ESUS': 'Embolic Stroke of Undetermined Source: Der Infarkt sieht nach einer Embolie aus, aber man findet keine Quelle. Behandelt wird mit einem Plättchenhemmer, nicht vorsorglich mit Blutverdünnern.',
    'GI-Blutung': 'Gastrointestinale Blutung, also aus Magen oder Darm. Unter Lyse kann man sie kaum stillen, darum vorher nach schwarzem Stuhl und Magengeschwür fragen.',
    'LDL': 'Low-Density-Lipoprotein, das „schlechte“ Cholesterin. Es lagert sich in die Gefäßwand ein. Nach einem Schlaganfall soll es so niedrig wie möglich sein.',
    'LE': 'Lungenembolie: Ein Gerinnsel, meist aus einer Beinvene, verstopft eine Lungenarterie. Gefahr bei gelähmten, liegenden Patienten, darum früh mobilisieren.',
    'NASCET': 'Name einer großen Studie. Ihre Messmethode gibt an, um wie viel Prozent die Halsschlagader verengt ist, verglichen mit dem gesunden Abschnitt dahinter. Immer dazusagen, weil andere Methoden andere Zahlen ergeben.',
    'NIHSS': 'National Institutes of Health Stroke Scale: Punkteskala von 0 (kein Ausfall) bis 42 (schwerster). Sie dauert wenige Minuten und wird bei Aufnahme, nach Lyse und im Verlauf wiederholt.',
    'PFO': 'Persistierendes Foramen ovale: kleine Öffnung zwischen den Vorhöfen, die nach der Geburt nicht zugewachsen ist. Hat etwa jeder vierte Mensch, meist harmlos.',
    'PRIND': 'Prolongiertes reversibles ischämisches neurologisches Defizit: alter Begriff für Ausfälle, die länger als 24 Stunden dauerten und dann verschwanden. Heute zählt das als Schlaganfall.',
    'rt-PA': 'Recombinant tissue Plasminogen Activator: künstlich hergestelltes körpereigenes Enzym (Alteplase). Es aktiviert Plasmin, das Fibrin im Gerinnsel auflöst.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Clip am Finger. Sauerstoff gibt man beim Schlaganfall nur, wenn der Wert zu niedrig ist.',
    'TOAST': 'Einteilung der Schlaganfallursachen, benannt nach einer Studie: großes Gefäß, Herzembolie, kleines Gefäß, andere, ungeklärt. Wichtig, weil die Vorbeugung von der Ursache abhängt.',
    'TTE': 'Transthorakale Echokardiographie: Herzultraschall von außen über den Brustkorb. Schnell und schmerzlos, zeigt Pumpkraft und große Gerinnsel.',
    'TEE': 'Transösophageale Echokardiographie: Herzultraschall über eine Sonde in der Speiseröhre. Sieht Vorhof, PFO und Klappen genauer. Patient muss nüchtern sein und einwilligen.',
    'TVT': 'Tiefe Venenthrombose: Gerinnsel in einer tiefen Beinvene. Das gelähmte Bein ist besonders gefährdet, weil die Muskelpumpe fehlt.',
    'VHF': 'Vorhofflimmern: Die Vorhöfe zittern statt zu pumpen. Im linken Vorhofohr steht das Blut und gerinnt. Häufigste Herzursache des Schlaganfalls.',
    'ACI': 'Arteria carotis interna: innere Halsschlagader. Sie versorgt den vorderen, größeren Teil des Gehirns und das Auge.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (100 mg/Tag) hemmt sie die Blutplättchen und beugt Gerinnseln vor, hoch dosiert (500–1000 mg) wirkt sie gegen Schmerzen und Fieber.',
    'BB': 'Blutbild: Zahl der roten und weißen Blutzellen und der Blutplättchen. Zeigt zum Beispiel Blutarmut, Entzündung oder zu wenige Thrombozyten (Blutungsgefahr).',
    'BZ': 'Blutzucker. Am Bett in Sekunden mit einem Tropfen Blut messbar. Bei jeder akuten neurologischen Störung zuerst messen, weil eine Unterzuckerung fast alles nachahmen kann und sofort behandelbar ist.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder. Am Kopf dauert sie nur Minuten und zeigt frisches Blut sofort (hell). Darum ist sie im neurologischen Notfall meist das erste Bild.',
    'DD': 'Differenzialdiagnose: andere Krankheiten, die ähnlich aussehen. In der Prüfung immer 2–3 nennen und sagen, wie man sie unterscheidet.',
    'DOAK': 'Direkte orale Antikoagulanzien (Apixaban, Rivaroxaban, Edoxaban, Dabigatran): Gerinnungshemmer als Tablette mit fester Dosis. Der INR-Wert zeigt ihre Wirkung nicht zuverlässig, darum immer nach der letzten Einnahme fragen.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Herzaktivität auf. In der Neurologie wichtig, um Rhythmusstörungen als Ursache oder als Nebenwirkung von Medikamenten zu erkennen.',
    'HbA1c': 'Verzuckerter Blutfarbstoff: zeigt den durchschnittlichen Blutzucker der letzten 8–12 Wochen. Ab 6,5 % spricht er für einen Diabetes.',
    'ICB': 'Intrazerebrale Blutung: Blutung direkt in das Hirngewebe, meist durch langjährigen Bluthochdruck. Sieht klinisch wie ein Infarkt aus, nur das CT trennt beide sicher.',
    'INR': 'International Normalized Ratio: standardisierter Gerinnungswert. Normal etwa 1, unter Phenprocoumon (Marcumar) meist Ziel 2–3. Je höher, desto langsamer gerinnt das Blut.',
    'KG': 'Körpergewicht. „mg/kg KG“ heißt: Die Dosis wird mit dem Gewicht des Patienten in Kilogramm multipliziert.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder mit Magnetfeld, ohne Röntgenstrahlen. Zeigt Hirngewebe viel genauer als das CT, dauert aber länger. Vorher nach Herzschrittmacher und Metall im Körper fragen.',
    'NMH': 'Niedermolekulares Heparin (z. B. Enoxaparin): Gerinnungshemmer als Spritze unter die Haut. Niedrig dosiert zur Vorbeugung, hoch und nach Gewicht dosiert zur Behandlung einer Thrombose. Vorsicht bei Nierenschwäche.',
    'OP': 'Operation.',
    'PICA': 'Arteria cerebelli inferior posterior: hintere untere Kleinhirnarterie. Ihr Verschluss trifft Kleinhirn und seitliches verlängertes Mark (Wallenberg-Syndrom).',
    'RR': 'Blutdruck (Abkürzung nach den Erfindern der Manschettenmessung, Riva-Rocci). „RR 140/80“ in der Akte bedeutet Blutdruck 140/80 mmHg.',
    'SAB': 'Subarachnoidalblutung: Blutung in den Raum mit Nervenwasser um das Gehirn, meist durch ein geplatztes Aneurysma. Leitsymptom ist der schlagartige Vernichtungskopfschmerz.',
    'SHT': 'Schädel-Hirn-Trauma: Verletzung von Schädel und Gehirn durch Gewalt, zum Beispiel Sturz oder Unfall. Einteilung nach der Glasgow Coma Scale in leicht, mittelschwer und schwer.',
    'TIA': 'Transitorische ischämische Attacke: kurze Durchblutungsstörung des Gehirns, deren Symptome ganz verschwinden und die keinen Infarkt hinterlässt. Trotzdem ein Notfall, weil bald ein echter Schlaganfall folgen kann.',
    'aPTT': 'Aktivierte partielle Thromboplastinzeit: Gerinnungstest, mit dem man vor allem unfraktioniertes Heparin steuert. Verlängert heißt: Das Blut gerinnt langsamer.',
    'ABCDE': 'Reihenfolge der Notfalluntersuchung: Atemweg (Airway), Atmung (Breathing), Kreislauf (Circulation), Bewusstsein (Disability), Entkleiden und Umgebung (Exposure). Man behandelt zuerst, was zuerst tötet.',
    'BGB': 'Bürgerliches Gesetzbuch. § 630d regelt die Einwilligung: Ist eine Behandlung unaufschiebbar und der Patient nicht ansprechbar oder nicht einwilligungsfähig, zählt sein mutmaßlicher Wille.',
    'DGN': 'Deutsche Gesellschaft für Neurologie. Sie gibt die deutschen Leitlinien zum Schlaganfall heraus.',
    'DSG': 'Deutsche Schlaganfall-Gesellschaft. Sie prüft und zertifiziert auch die Stroke Units.',
    'ESC': 'European Society of Cardiology, europäische Fachgesellschaft für Herzkrankheiten. Ihre LDL-Ziele sind strenger als die der deutschen Schlaganfall-Leitlinie.',
    'Horner-Syndrom': 'Enge Pupille, hängendes Oberlid und scheinbar eingesunkenes Auge auf einer Seite, weil die Sympathikusbahn gestört ist. Mit Halsschmerz an eine Dissektion der Halsschlagader denken.',
    'Neglect': 'Der Patient beachtet eine Seite nicht, obwohl er sehen und fühlen kann: Er isst nur den halben Teller leer oder rasiert nur eine Gesichtshälfte. Meist Infarkt rechts, vernachlässigt wird links.',
    'Stroke Unit': 'Spezialstation für Schlaganfälle mit Überwachung, geschulter Pflege, Logopädie und Physiotherapie. Sie senkt Sterblichkeit und Behinderung bei allen Patienten, auch ohne Lyse.',
    'Dissektion': 'Einriss der inneren Gefäßwand, zum Beispiel nach einem Autounfall oder ohne Anlass. Blut wühlt sich in die Wand, dort entstehen Gerinnsel. Typisch: junger Mensch mit einseitigem Hals- oder Nackenschmerz.',
    'mutmaßlichen Willen': 'Was der Patient vermutlich wollen würde. Hinweise geben Patientenverfügung, frühere Äußerungen und Angehörige. Ist nichts bekannt, darf man die medizinisch gebotene Behandlung annehmen.',
    'Fibrinogen': 'Gerinnungsfaktor, aus dem das Fibrinnetz entsteht. Die Lyse verbraucht ihn. Ist er bei einer Blutung zu niedrig, wird er ersetzt.'
  },
  flashcards: [
    { q: 'Bis wann nach Symptombeginn ist beim Hirninfarkt eine i.v. Thrombolyse möglich?', a: 'Bis 4,5 h nach Symptombeginn (bei unklarem Beginn: DWI-FLAIR-Mismatch im MRT).' },
    { q: 'Wie dosieren Sie Alteplase beim ischämischen Schlaganfall?', a: '0,9 mg/kg KG, max. 90 mg; 10 % Bolus, 90 % über 60 min.' },
    { q: 'Unter welchem Wert muss der Blutdruck vor und nach der Lyse beim Schlaganfall liegen?', a: 'Vor der Lyse < 185/110 mmHg; danach 24 h < 180/105 mmHg.' },
    { q: 'Ab welchem Blutdruck senkt man beim akuten Hirninfarkt ohne Lyse?', a: 'Erst ab > 220/120 mmHg, langsam.' },
    { q: 'Bis wann ist beim Hirninfarkt eine mechanische Thrombektomie möglich?', a: 'Vordere Zirkulation bis 6 h, mit Mismatch-Bildgebung bis 24 h; Basilaris bis 24 h.' },
    { q: 'Was sind die Leitsymptome eines Mediainfarkts?', a: 'Kontralaterale brachiofazial betonte Hemiparese, Aphasie (dominant) bzw. Neglect (nicht dominant).' },
    { q: 'Welchen Nachahmer eines Schlaganfalls (Stroke mimic) schließen Sie immer zuerst aus?', a: 'Hypoglykämie – Blutzucker messen.' },
    { q: 'Wie lange gibt man nach einem leichten Schlaganfall (Minor Stroke) zwei Plättchenhemmer (DAPT)?', a: 'ASS + Clopidogrel 21 Tage, dann Monotherapie.' },
    { q: 'Wann operiert man eine symptomatische Karotisstenose?', a: 'Ab 50 % (NASCET), möglichst innerhalb von 2 Wochen nach dem Ereignis.' },
    { q: 'Ist eine Thrombolyse möglich, wenn der Patient mit den Ausfällen aufwacht (Wake-up-Stroke)?', a: 'Ja, mit DWI-FLAIR-Mismatch im MRT oder Perfusions-Mismatch (bis ca. 9 h, off-label).' },
    { q: 'Was ist eine Amaurosis fugax?', a: 'Sekundenlange einseitige Erblindung = retinale TIA, meist bei Stenose der A. carotis interna → Notfallabklärung.' },
    { q: 'Wie behandelt man einen malignen Mediainfarkt?', a: 'Dekompressive Hemikraniektomie innerhalb von 48 h.' },
    { q: 'Was zeigt das Nativ-CT in den ersten Stunden eines Infarkts?', a: 'Oft nichts oder nur Frühzeichen (verstrichene Mark-Rinden-Grenze, hyperdenses Mediazeichen); sicher hypodens nach ca. 12–24 h.' },
    { q: 'Was ist die Penumbra?', a: 'Minderdurchblutetes, funktionsloses, aber noch lebendes Gewebe um den Infarktkern – das Ziel der Akuttherapie.' },
    { q: 'Warum lässt man den Blutdruck beim Infarkt ohne Lyse erhöht?', a: 'Die Penumbra wird nur noch über Umgehungsgefäße versorgt und braucht den Druck.' },
    { q: 'Welche zwei Fragen klären Sie bei Schlaganfallverdacht zuerst?', a: 'Wann waren Sie zuletzt sicher gesund? Nehmen Sie Blutverdünner, und wann zuletzt?' },
    { q: 'Wie unterscheiden Sie Aphasie und Dysarthrie?', a: 'Aphasie: Die Sprache selbst ist gestört (Wortfindung, Verstehen). Dysarthrie: Nur die Aussprache ist undeutlich.' },
    { q: 'Wann darf nach einer Lyse beim Hirninfarkt mit ASS begonnen werden?', a: 'Nach 24 Stunden, wenn das Kontroll-CT keine Blutung zeigt.' },
    { q: 'Eine Patientin wird unter laufender Lyse schläfrig und erbricht. Was ist Ihr erster Schritt?', a: 'Lyse stoppen, dann sofort Nativ-CT (Verdacht auf Hirnblutung).' },
    { q: 'Wie dosieren Sie Tenecteplase beim ischämischen Schlaganfall?', a: '0,25 mg/kg KG als Einmalbolus, max. 25 mg.' },
    { q: 'Welches Blutdruckziel gilt langfristig nach einem Schlaganfall?', a: '< 140/90 mmHg; bei guter Verträglichkeit systolisch 120–130 mmHg.' }
  ],

  pruefung: [
    { q: 'Ein 68-jähriger Mann wird mit seit 90 Minuten bestehender rechtsseitiger Hemiparese und Sprachstörung gebracht. Wie gehen Sie vor?', a: 'Ich gehe von einem akuten Schlaganfall aus, Zeit ist Hirn. Nach ABCDE-Sicherung messe ich sofort den Blutzucker, erhebe den genauen Symptombeginn, die Medikamente – vor allem Antikoagulanzien – und den NIHSS. Dann folgt ohne Verzögerung ein Nativ-CT zum Blutungsausschluss mit CT-Angiographie. Bei fehlender Blutung und ohne Kontraindikationen beginne ich die Lyse mit Alteplase 0,9 mg/kg oder Tenecteplase, bei Verschluss eines großen Gefäßes veranlasse ich zusätzlich die Thrombektomie. Anschließend wird der Patient auf der Stroke Unit überwacht.' },
    { q: 'Welche Kontraindikationen der Thrombolyse kennen Sie?', a: 'Absolute Kontraindikation ist eine Blutung im CT. Weitere wichtige Gründe sind Thrombozyten unter 100.000/µl, ein INR über 1,7, eine DOAK-Einnahme innerhalb der letzten 48 Stunden ohne Spiegelbestimmung, eine größere Operation oder ein Trauma in den letzten 14 Tagen sowie ein Schlaganfall oder schweres Schädel-Hirn-Trauma in den letzten drei Monaten. Ein nicht senkbarer Blutdruck über 185/110 mmHg schließt die Lyse ebenfalls aus. Hohes Alter allein ist keine Kontraindikation.' },
    { q: 'Wie sieht die Sekundärprophylaxe aus, wenn im Langzeit-EKG Vorhofflimmern gefunden wird?', a: 'Dann ist eine orale Antikoagulation indiziert, bevorzugt mit einem DOAK wie Apixaban oder Edoxaban statt eines Vitamin-K-Antagonisten. Der Beginn richtet sich nach der Infarktgröße: bei kleinen und mittleren Infarkten früh innerhalb von etwa 48 Stunden, bei großen Infarkten nach etwa sechs bis sieben Tagen. Eine zusätzliche Plättchenhemmung ist nicht nötig. Daneben behandle ich alle Risikofaktoren: Statin mit niedrigem LDL-Ziel, Blutdruck langfristig unter 140/90 mmHg und bei guter Verträglichkeit systolisch 120 bis 130 mmHg, Rauchstopp und Diabeteseinstellung.' },
    { q: 'Wie unterscheiden Sie eine TIA von einem Schlaganfall, und warum ist die TIA ein Notfall?', a: 'Die TIA ist ein vorübergehendes fokal-neurologisches Defizit ohne Nachweis eines Infarkts in der diffusionsgewichteten MRT; die Symptome bilden sich meist innerhalb einer Stunde zurück. Beim Schlaganfall ist ein Infarkt nachweisbar. Die TIA ist ein Notfall, weil das Schlaganfallrisiko in den ersten Tagen sehr hoch ist. Deshalb nehme ich den Patienten stationär auf, kläre die Ursache mit Gefäßdiagnostik, EKG-Monitoring und Echokardiographie ab und beginne sofort eine Sekundärprophylaxe, bei hohem Risiko als duale Plättchenhemmung für 21 Tage.' },
    { q: 'Ein aphasischer Patient ist im Lysefenster, Angehörige sind nicht erreichbar. Dürfen Sie lysieren?', a: 'Ja, wenn die Lyse medizinisch klar angezeigt ist und keine Kontraindikation besteht. Der Patient kann nicht wirksam einwilligen, und ein Vertreter ist nicht rechtzeitig erreichbar. Deshalb handle ich nach seinem mutmaßlichen Willen, wie es § 630d BGB für unaufschiebbare Maßnahmen erlaubt. Ich erkläre dem Patienten trotzdem in einfachen Worten, was geschieht, und achte auf Zeichen der Ablehnung. Die Entscheidung treffe ich mit dem Oberarzt und dokumentiere Uhrzeit, Begründung und die Versuche, Angehörige zu erreichen.' },
    { q: 'Wie suchen Sie nach der Ursache eines Schlaganfalls, und warum ist das wichtig?', a: 'Die Ursache bestimmt die Vorbeugung. Zuerst suche ich nach Vorhofflimmern mit EKG, Monitor und Langzeit-EKG, weil dann eine Antikoagulation nötig ist. Mit Ultraschall oder CT-Angiographie suche ich eine Karotisstenose, die möglichst innerhalb von zwei Wochen operiert werden sollte. Die Echokardiographie zeigt Thromben, Klappenfehler oder ein offenes Foramen ovale. Lakunäre Infarkte bei Hochdruck und Diabetes sprechen für eine Mikroangiopathie. Bei jungen Patienten denke ich zusätzlich an Dissektion, Vaskulitis und Gerinnungsstörungen.' }
  ],

  mcqs: [
    { q: 'Eine 74-jährige Patientin mit akuter Hemiparese links (Beginn vor 2 h) hat einen RR von 200/110 mmHg, das CT zeigt keine Blutung. Was ist vor der Lyse zu tun?', options: ['Keine Lyse, da RR zu hoch', 'RR vorsichtig auf < 185/110 mmHg senken, dann lysieren', 'RR auf < 140 mmHg senken', 'Erst ASS 500 mg i.v. geben'], answer: 1, explain: 'B richtig: Vor Lyse wird der RR z. B. mit Urapidil auf < 185/110 mmHg gesenkt. A falsch: ein senkbarer RR ist keine Kontraindikation. C falsch: so starke Senkung gefährdet die Penumbra. D falsch: ASS ist vor bzw. innerhalb von 24 h nach Lyse kontraindiziert.' },
    { q: 'Welcher Befund spricht für einen Infarkt im Versorgungsgebiet der A. cerebri anterior?', options: ['Brachiofazial betonte Hemiparese', 'Beinbetonte Hemiparese', 'Homonyme Hemianopsie', 'Drehschwindel und Diplopie'], answer: 1, explain: 'B richtig: Die Anterior versorgt die Mantelkante mit dem Beinareal. A ist typisch für die Media, C für die Posterior, D für das vertebrobasiläre Stromgebiet.' },
    { q: 'Ein 70-Jähriger ohne Lyseindikation (Beginn vor 14 h, kein Gefäßverschluss) hat einen RR von 195/100 mmHg. Was tun Sie?', options: ['Sofort auf 120/80 mmHg senken', 'Nitroglycerin sublingual geben', 'Auf < 140 mmHg systolisch senken wie bei einer Blutung', 'Überwachen, aber nicht medikamentös senken'], answer: 3, explain: 'D richtig: Ohne Lyse oder Thrombektomie senkt man erst über 220/120 mmHg. A falsch: Der Druckabfall lässt die Penumbra sterben. B falsch: Nitrate senken unkontrolliert und erweitern Hirngefäße. C falsch: Das Ziel 140 mmHg gilt für die Hirnblutung. Merkhilfe: Infarkt braucht Druck, Blutung nicht.' },
    { q: 'Eine 66-Jährige wacht um 7 Uhr mit Hemiparese auf, um 23 Uhr war sie gesund. Das Nativ-CT ist normal. Was entscheidet über die Lyse?', options: ['Bildgebung mit Nachweis von rettbarem Gewebe, z. B. DWI-FLAIR-Mismatch', 'Die Zeit seit dem Aufwachen allein', 'Der Blutdruck allein', 'Lyse ist beim Erwachen immer verboten'], answer: 0, explain: 'A richtig: Ist der Infarkt in der DWI sichtbar und in der FLAIR noch nicht, ist er vermutlich jünger als 4,5 Stunden. B falsch: Gezählt wird ab „zuletzt gesund“, also ab 23 Uhr. C falsch: Der Blutdruck muss stimmen, beweist aber kein rettbares Gewebe. D falsch: Das galt früher. Merkhilfe: Fehlt die Uhr, entscheidet das Bild.' },
    { q: 'Ein 59-Jähriger hatte 20 Minuten lang eine Sprachstörung, jetzt ist er beschwerdefrei. EKG normal. Welches Vorgehen ist richtig?', options: ['Entlassung, Vorstellung beim Hausarzt in vier Wochen', 'Lyse mit Alteplase', 'Aufnahme auf die Stroke Unit, Gefäßdiagnostik und rasch Plättchenhemmung nach Bildgebung', 'Therapeutisches Heparin ohne Bildgebung'], answer: 2, explain: 'C richtig: Nach einer TIA ist das Schlaganfallrisiko in den ersten Tagen am höchsten. A falsch: Eine Karotisstenose oder Vorhofflimmern würde zu spät entdeckt. B falsch: Ohne bestehenden Ausfall gibt es nichts zu lysieren. D falsch: Heparin erhöht das Blutungsrisiko ohne Nutzen. Merkhilfe: Die TIA ist die Warnlampe, nicht das Ende der Gefahr.' },
    { q: 'Eine 77-Jährige mit Hemiparese links (Beginn vor 2 h) hat vor 5 h Apixaban genommen. Die CT-Angiographie zeigt einen M1-Verschluss rechts. Was ist am sinnvollsten?', options: ['Alteplase in halber Dosis', 'Mechanische Thrombektomie', 'ASS und Clopidogrel, dann abwarten', 'Lyse sofort, der INR ist ja normal'], answer: 1, explain: 'B richtig: Der Katheter öffnet das große Gefäß auch dann, wenn die Lyse wegen Apixaban nicht infrage kommt. A falsch: Eine halbe Dosis ist nicht zugelassen und bleibt gefährlich. C falsch: Der Verschluss bliebe bestehen. D falsch: Der INR zeigt die Wirkung von Apixaban nicht zuverlässig. Merkhilfe: Blutverdünner sperrt die Lyse, nicht den Katheter.' }
  ],
  fall: {
    titel: '„Da, da, da“ – Sprachstörung beim Frühstück',
    grund: 'Herr M., 71 Jahre, wird um 8:35 Uhr mit Voranmeldung „Schlaganfall, Lysefenster“ in die Notaufnahme gebracht.',
    anamnese: 'Herr M. versteht einfache Sätze, findet aber keine Worte. Seine Frau antwortet. „Wann war er zuletzt sicher gesund?“ – um 7:45 Uhr, er hat noch die Zeitung vorgelesen. „Was ist passiert?“ – die Tasse fiel aus der rechten Hand, der Mund hing. „Nimmt er Blutverdünner?“ – nein, nur Ramipril 5 mg. „Operation, Unfall, Blutung, früherer Schlaganfall?“ – nichts. „Hat er gekrampft?“ – nein. „Herzrasen?“ – manchmal „stolpert“ das Herz. „Was konnte er allein?“ – alles, er fährt Rad. Gewicht 70 kg.',
    befunde: 'Wach, Atmung unauffällig. Blutdruck 198/104 mmHg, Puls 96/min unregelmäßig, SpO₂ 96 %, Temperatur 36,8 °C, Blutzucker 128 mg/dl. Rechter Mundwinkel hängt, Stirn kann er runzeln. Rechter Arm sinkt auf die Liege, rechtes Bein sinkt leicht ab. Blick nach links gewendet, Aphasie. NIHSS 13.',
    diagnostik: 'Nativ-CT um 8:52 Uhr: keine Blutung, linke Mediaarterie hell, keine großen Frühzeichen. CT-Angiographie: Verschluss des linken Mediahauptstamms (M1). EKG: Vorhofflimmern. Labor (später eingetroffen): Thrombozyten 232/nl, INR 1,0, Kreatinin 1,0 mg/dl.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 71 Jahre, vorstellen, der sich mit plötzlicher Sprachstörung und Schwäche der rechten Körperseite seit 7:45 Uhr vorgestellt hat. Vorerkrankt ist er mit einer arteriellen Hypertonie, Blutverdünner nimmt er nicht. In der Untersuchung zeigten sich eine Aphasie, eine Blickwendung nach links und eine rechtsseitige, arm- und gesichtsbetonte Parese, NIHSS 13. Das CT zeigte keine Blutung, die CT-Angiographie einen Verschluss des linken Mediahauptstamms. Im EKG fand sich Vorhofflimmern. Ich stelle die Diagnose eines akuten Mediainfarkts links, vermutlich kardioembolisch. Wir haben die Lyse begonnen, die Thrombektomie wird vorbereitet.',
      diagnose: 'Akuter ischämischer Schlaganfall im Mediastromgebiet links bei M1-Verschluss, wahrscheinlich kardioembolisch bei neu entdecktem Vorhofflimmern.',
      ddx: 'Intrazerebrale Blutung (im CT ausgeschlossen); Hypoglykämie (Blutzucker 128 mg/dl); Todd-Parese (kein Anfall beobachtet, Gefäßverschluss nachgewiesen); periphere Fazialisparese (Stirn beweglich, Arm mitbetroffen); Migräne mit Aura (plötzlicher Beginn, keine Vorgeschichte).',
      vorgehen: 'Befund → Interpretation: Aphasie und Schwäche von Arm und Gesicht rechts bedeuten Media links. Die Pflege misst den Blutzucker und legt zwei Zugänge. Sie fahren mit ins CT und rufen dabei den Oberarzt an, weil das Zeitfenster läuft. Keine Blutung, keine Kontraindikation: Lyse. 198/104 mmHg ist dafür zu hoch, deshalb Urapidil fraktioniert bis unter 185/110 mmHg. Auf die Gerinnung warten Sie nicht, weil es keinen Hinweis auf Blutverdünner gibt. Sie erklären Herrn M. und seiner Frau Nutzen und Blutungsgefahr. Wegen des M1-Verschlusses kommt sofort die Neuroradiologie. Dokumentiert werden 7:45 Uhr, NIHSS, CT-Befund, Aufklärung und Lysebeginn um 9:05 Uhr.',
      therapie: 'Alteplase 0,9 mg/kg × 70 kg = 63 mg: 6,3 mg als Bolus, 56,7 mg über 60 Minuten. Danach ohne Wartezeit Thrombektomie, Gefäß offen um 9:58 Uhr. Stroke Unit: Blutdruck unter 180/105 mmHg, engmaschige Neurokontrollen, auf Zungenschwellung achten (Ramipril erhöht das Risiko). Nüchtern bis zum Schlucktest. Für 24 Stunden kein ASS, kein Heparin. Kontroll-CT am nächsten Tag: kleiner Infarkt, keine Blutung, NIHSS 3. Wegen Vorhofflimmerns Apixaban 2 × 5 mg ab Tag 2 nach Oberarztentscheid, kein zusätzliches ASS. Atorvastatin 40 mg, Blutdruckeinstellung, Logopädie, Anschlussrehabilitation. Arztbrief: Ursache, NIHSS bei Aufnahme und Entlassung, Beginn der Antikoagulation, vorerst kein Autofahren.'
    }
  }
});
