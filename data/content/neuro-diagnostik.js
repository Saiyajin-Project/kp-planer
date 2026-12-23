STUDY_CONTENT.add({
  units: ['neuro-diagnostik'],
  title: 'Neurologische Diagnostik und Liquorpunktion',
  verified: '2026-12-23',
  tiefe: 'voll',
  guidelines: [
    'S1-Leitlinie Lumbalpunktion und Liquordiagnostik (DGN, AWMF 030-141, 2019)',
    'S1-Leitlinie Diagnostik und Therapie des postpunktionellen und spontanen Liquorunterdruck-Syndroms (DGN, AWMF 030-113, 2023)',
    'S2k-Leitlinie Ambulant erworbene bakterielle (eitrige) Meningoenzephalitis im Erwachsenenalter (DGN, AWMF 030-089, 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 226–230', 'Innere Medizin in Frage und Antwort S. 115', 'Lehrbuch KP Medizin S. 114, 332–333'],
  lecture: [
    { h: '1. Einführung', html: `<p>Ein Patient sagt: „Meine Hand schläft ein.“ Ein anderer liegt verwirrt mit Fieber im Bett. Beide brauchen eine neurologische Untersuchung, aber eine ganz verschiedene. Welche?</p>
<ul><li>Die Elektroneurographie (ENG) prüft den <b>Nerv</b>, die Elektromyographie (EMG) den <b>Muskel</b>.</li><li>Das Elektroenzephalogramm (EEG) zeigt die <b>Hirnströme</b>.</li><li>Evozierte Potenziale prüfen <b>Leitungsbahnen</b> im zentralen Nervensystem.</li><li>Die Lumbalpunktion (LP) gewinnt <b>Nervenwasser</b> (Liquor).</li></ul>
<p>Die Lumbalpunktion ist in der Prüfung am wichtigsten: Ablauf, Kontraindikationen und Liquorbefunde werden oft gefragt.</p>
<p class="kt"><b>Merke:</b> Erst die Frage, dann der Test: Nerv → ENG, Muskel → EMG, Anfall → EEG, Entzündung oder Blutung an den Hirnhäuten → Liquor.</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Nerv:</b> Das Axon ist das Kabel, das Myelin die Isolierung. Myelin macht die Leitung <b>schnell</b>. Die Zahl der Axone bestimmt, wie <b>stark</b> das Signal ist.</li><li><b>Muskel:</b> Ein gesunder Muskel ist in Ruhe elektrisch still. Bei Anspannung feuern immer mehr motorische Einheiten.</li><li><b>Gehirn:</b> Je wacher der Mensch, desto schneller die EEG-Wellen.</li></ul>
<p><b>Liquor</b> entsteht im Plexus choroideus der Hirnventrikel, umspült Gehirn und Rückenmark und wird ins Blut abgeleitet. Er ist klar und fast frei von Zellen und Eiweiß.</p>
<p>Das Rückenmark endet beim Erwachsenen etwa auf Höhe des 1. bis 2. Lendenwirbelkörpers (LWK). Darunter schwimmen nur Nervenwurzeln, die der Nadel ausweichen.</p>
<p class="kt"><b>Merke:</b> Man punktiert zwischen LWK 3/4 oder 4/5, weil dort kein Rückenmark mehr liegt, sondern nur die Cauda equina.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Fast jeder Befund folgt aus einem einfachen Mechanismus:</p>
<table><tr><th>Was ist kaputt?</th><th>Was passiert?</th><th>Was messen Sie?</th></tr>
<tr><td>Myelin</td><td>Signal wird langsam oder bleibt stecken</td><td>Nervenleitgeschwindigkeit (NLG) ↓, Leitungsblöcke</td></tr>
<tr><td>Axon</td><td>weniger Fasern, Rest leitet normal schnell</td><td>Amplitude ↓, NLG fast normal</td></tr>
<tr><td>Muskel</td><td>jede motorische Einheit ist schwächer</td><td>kleine, kurze Potenziale im EMG</td></tr>
<tr><td>Blut-Liquor-Schranke</td><td>Eiweiß tritt aus dem Blut über</td><td>Eiweiß im Liquor ↑</td></tr>
<tr><td>Bakterien im Liquor</td><td>verbrauchen Zucker, Stoffwechsel ohne Sauerstoff</td><td>Glukose ↓, Laktat ↑</td></tr></table>
<p><b>Warum ist Hirndruck so gefährlich?</b> Lässt man unten Liquor ab, kann das Gehirn durch das Druckgefälle nach unten rutschen und den Hirnstamm quetschen.</p>
<p class="kt"><b>Merke:</b> Myelinschaden macht langsam, Axonschaden macht schwach. Bakterien machen den Liquor zellreich, sauer und zuckerarm.</p>` },
    { h: '4. Klinik', html: `<p>Das Symptom entscheidet, welche Untersuchung Sie anfordern:</p>
<table><tr><th>Patient berichtet oder zeigt</th><th>Untersuchung</th><th>Warum</th></tr>
<tr><td>Nächtliches Kribbeln in Daumen bis Mittelfinger</td><td>ENG des N. medianus</td><td>Engstelle im Karpaltunnel</td></tr>
<tr><td>Aufsteigende Schwäche, Reflexe fehlen</td><td>ENG und Liquor</td><td>Guillain-Barré-Syndrom</td></tr>
<tr><td>Muskelschwund und Zuckungen</td><td>EMG</td><td>Schaden an Vorderhorn, Nerv oder Muskel?</td></tr>
<tr><td>Krampfanfall oder unklare Bewusstseinsstörung</td><td>EEG</td><td>Epilepsie, Anfall ohne Zuckungen</td></tr>
<tr><td>Sehverschlechterung mit Augenschmerz</td><td>visuell evozierte Potenziale (VEP), MRT</td><td>Sehnerventzündung, Multiple Sklerose (MS)</td></tr>
<tr><td>Fieber, Kopfschmerz, Nackensteife</td><td>Blutkulturen, Liquor</td><td>Meningitis</td></tr></table>
<p class="kt"><b>Merke:</b> Fieber mit Nackensteife ist ein Notfall. Hier zählt die schnelle Behandlung, nicht die vollständige Diagnostik.</p>` },
    { h: '5. Anamnese', html: `<p>Vor einer Lumbalpunktion suchen Sie gezielt nach Gründen, die sie gefährlich machen:</p>
<table><tr><th>Ihre Frage</th><th>Warum</th></tr>
<tr><td>„Nehmen Sie Blutverdünner? Welche, und wann zuletzt?“</td><td>Gefahr eines Blutergusses am Rückenmarkskanal</td></tr>
<tr><td>„Bluten Sie leicht, zum Beispiel beim Zahnarzt?“</td><td>Gerinnungsstörung</td></tr>
<tr><td>„Haben Sie starke Kopfschmerzen, Erbrechen oder Sehstörungen? Hatten Sie einen Krampfanfall?“</td><td>möglicher Hirndruck: vorher Bildgebung</td></tr>
<tr><td>„Hatten Sie eine Operation an der Wirbelsäule?“</td><td>Punktion kann schwierig sein</td></tr>
<tr><td>„Sind Sie allergisch gegen Desinfektionsmittel, Latex oder Betäubungsmittel?“</td><td>sichere Vorbereitung</td></tr>
<tr><td>„Haben Sie eine Krankheit oder Medikamente, die das Immunsystem schwächen?“</td><td>vorher Bildgebung, seltene Erreger</td></tr></table>
<p>Vor dem EMG fragen Sie nach Blutverdünnern, vor dem ENG nach Herzschrittmacher oder Defibrillator, vor dem EEG nach Schlafmangel und Medikamenten.</p>
<p class="kt"><b>Merke:</b> Vor jeder Lumbalpunktion drei Fragen: Hirndruck? Blutungsneigung? Infektion an der Einstichstelle?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<table><tr><th>Was und wie</th><th>Bedeutung vor der Punktion</th></tr>
<tr><td>Bewusstsein ansprechen, Glasgow Coma Scale</td><td>Störung: erst Bildgebung</td></tr>
<tr><td>Pupillen, Augenbewegung, Kraft und Sprache prüfen</td><td>Seitendifferenz: Raumforderung möglich</td></tr>
<tr><td>Augenhintergrund spiegeln</td><td>Stauungspapille: Hirndruck. Ein normaler Befund schließt ihn nicht aus</td></tr>
<tr><td>Kopf im Liegen passiv zur Brust beugen</td><td>schmerzhafter Widerstand: Meningismus</td></tr>
<tr><td>Haut am unteren Rücken ansehen</td><td>Entzündung: hier nicht stechen</td></tr>
<tr><td>Haut am ganzen Körper ansehen</td><td>Petechien: Meningokokken oder Thrombozytenmangel</td></tr>
<tr><td>Kraft, Gefühl und Reflexe der Beine</td><td>Ausgangsbefund. Nur so erkennt man danach einen neuen Ausfall</td></tr></table>
<p class="kt"><b>Merke:</b> Dokumentieren Sie den Neurostatus der Beine vor der Punktion. Neue Schwäche danach bedeutet Verdacht auf ein spinales Hämatom.</p>` },
    { h: '7. Diagnostik', html: `<p><b>ENG:</b> Der Untersucher reizt einen Nerv mit kleinen Stromstößen und misst die Antwort. Eine kalte Hand leitet langsamer. Deshalb wird sie vorher gewärmt.</p>
<p><b>EMG:</b> Eine feine Nadel misst im Muskel, zuerst in Ruhe, dann bei leichter und voller Anspannung.</p>
<table><tr><th>EMG</th><th>Neurogen (Nerv krank)</th><th>Myopathisch (Muskel krank)</th></tr>
<tr><td>Ruhe</td><td>pathologische Spontanaktivität, erst nach 2–3 Wochen</td><td>meist wenig, bei Muskelentzündung möglich</td></tr>
<tr><td>Potenziale</td><td>groß, lang, vielzackig</td><td>klein, kurz, vielzackig</td></tr>
<tr><td>Volle Kraft</td><td>gelichtetes Muster</td><td>dichtes Muster, niedrige Amplitude</td></tr></table>
<p><b>EEG:</b> Elektroden auf der Kopfhaut, 20–30 Minuten, schmerzfrei. Beta: wach. Alpha (8–13 Hz): entspannt, Augen zu. Theta: schläfrig. Delta: Tiefschlaf, im Wachzustand krankhaft.</p>
<ul><li>Spikes und Spike-Wave-Muster stützen eine Epilepsie. Ein normales EEG schließt sie nicht aus.</li><li>Triphasische Wellen passen zu einer Stoffwechselstörung, etwa bei Leberversagen.</li></ul>
<p><b>Evozierte Potenziale:</b> Man gibt einen Reiz und misst die Ankunft im Gehirn. Bei der MS sind die VEP oft verspätet, auch nach alter, vergessener Sehnerventzündung.</p>
<p class="kt"><b>Merke:</b> Das EMG wird erst 2–3 Wochen nach einer Nervenverletzung auffällig. Ein früher Normalbefund beruhigt nicht.</p>
<p class="kt"><b>Merke:</b> Epilepsie ist eine klinische Diagnose. Das EEG kann sie stützen, ein normales EEG widerlegt sie nicht.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Lesen Sie jeden Liquor in derselben Reihenfolge: Aussehen → Zellzahl → Zellart → Laktat und Glukose → Eiweiß → Erreger und Antikörper.</p>
<table class="mix"><tr><th>Diagnose</th><th>Aussehen</th><th>Zellen/µl</th><th>Laktat, Glukose</th><th>Entscheidendes Merkmal</th></tr>
<tr><td>Normal</td><td>klar</td><td>unter 5</td><td>normal</td><td>Eiweiß unter 450 mg/l</td></tr>
<tr><td><b>Bakterielle Meningitis</b></td><td>trüb</td><td>oft über 1000, Granulozyten</td><td>Laktat über 3,5 mmol/l, Glukose ↓</td><td>Gramfärbung und Kultur</td></tr>
<tr><td><b>Virale Meningitis</b></td><td>klar</td><td>10–500, Lymphozyten</td><td>normal</td><td>PCR auf Viren</td></tr>
<tr><td><b>Tuberkulöse Meningitis</b></td><td>klar bis trüb</td><td>30–500, buntes Bild</td><td>Laktat ↑, Glukose ↓</td><td>Eiweiß stark ↑, PCR und Kultur</td></tr>
<tr><td><b>Neuroborreliose</b></td><td>klar</td><td>50–500, Lymphozyten</td><td>meist normal</td><td>Borrelien-Antikörper-Index ↑</td></tr>
<tr><td><b>Guillain-Barré-Syndrom</b></td><td>klar</td><td>unter 10</td><td>normal</td><td>Eiweiß stark ↑</td></tr>
<tr><td><b>MS</b></td><td>klar</td><td>unter 50</td><td>normal</td><td>oligoklonale Banden nur im Liquor</td></tr>
<tr><td><b>Subarachnoidalblutung</b></td><td>blutig, später gelb</td><td>viele Erythrozyten</td><td>unspezifisch</td><td>Überstand gelb (xanthochrom)</td></tr></table>
<p><b>Blut im Liquor: Stich oder Blutung?</b> Bei verletztem Gefäß wird das Blut von Glas zu Glas weniger, und der Überstand bleibt nach dem Zentrifugieren klar. Bei echter Blutung bleibt es gleich.</p>
<p>In den ersten 12 Stunden nach einer Subarachnoidalblutung kann die Gelbfärbung noch fehlen. Siderophagen erscheinen noch später.</p>
<p class="kt"><b>Merke:</b> Trüb, Granulozyten, Laktat über 3,5 = bakteriell. Klar, Lymphozyten, Laktat normal = eher viral.</p>
<p class="kt"><b>Merke:</b> Wenige Zellen und viel Eiweiß = Guillain-Barré-Syndrom. In der ersten Woche kann das Eiweiß noch normal sein.</p>` },
    { h: '9. Lumbalpunktion: Indikation und Durchführung', html: `<p><b>Wann?</b> Verdacht auf Entzündung, Subarachnoidalblutung bei negativem CT, Tumorzellen im Liquor, Demenzabklärung. Therapeutisch: Medikamente in den Liquorraum oder Druckentlastung.</p>
<table><tr><th>Kontraindikation</th><th>Was tun?</th></tr>
<tr><td>Hirndruck durch Raumforderung</td><td>nicht punktieren, Oberarzt und Neurochirurgie</td></tr>
<tr><td>Infektion an der Einstichstelle</td><td>nicht durch entzündetes Gewebe stechen</td></tr>
<tr><td>Thrombozyten unter 10.000/µl</td><td>absolut: erst Thrombozyten geben <span class="tag new">NEU</span></td></tr>
<tr><td>Thrombozyten 10.000–50.000/µl</td><td>relativ: Nutzen und Risiko mit dem Oberarzt abwägen</td></tr>
<tr><td>INR über 1,8 oder deutlich verlängerte aPTT</td><td>Gerinnung zuerst korrigieren</td></tr>
<tr><td>Direkte orale Antikoagulanzien (DOAK)</td><td>geplant: meist 2–3 Tage Pause, bei schwacher Niere länger</td></tr>
<tr><td>ASS allein</td><td>kein Hindernis, weitergeben</td></tr></table>
<p><b>Ablauf:</b></p>
<ol><li>Aufklären, Einwilligung unterschreiben lassen, Gerinnung ansehen, Material richten.</li><li>Lagern: sitzend oder in Seitenlage, Rücken rund, Kinn zur Brust. Eine Pflegekraft stützt den Patienten.</li><li>Verbindungslinie der Beckenkämme tasten (etwa LWK 4). Zwischenraum LWK 3/4 oder 4/5 markieren.</li><li>Haut mehrfach desinfizieren, Einwirkzeit abwarten, sterile Handschuhe, steriles Tuch, Mundschutz.</li><li>Lokale Betäubung nach Bedarf.</li><li>Atraumatische Nadel mit Mandrin leicht kopfwärts vorschieben. Ein kleiner Widerstandsverlust zeigt die Dura.</li><li>Mandrin ziehen, Liquor <b>abtropfen lassen</b>, nie ansaugen. Etwa 10–15 ml in nummerierte Röhrchen.</li><li>Mandrin wieder einführen, Nadel ziehen, steriler Verband.</li><li>Gleichzeitig Blut abnehmen. Nur so sind Quotienten für Glukose, Albumin und Antikörper möglich.</li></ol>
<p>Eine Druckmessung geht nur im <b>Liegen</b>. Normal sind etwa 10–25 cm Wassersäule.</p>
<p class="kt"><b>Merke:</b> Vor der Punktion Bildgebung bei Bewusstseinsstörung, Herdzeichen, erstem Anfall, Hirndruckzeichen oder Immunschwäche.</p>
<p class="kt"><b>Merke:</b> Thrombozyten über 50.000/µl und INR höchstens 1,8: Punktion möglich. ASS muss nicht pausiert werden.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Notaufnahme, 22 Uhr: Patientin, 24 Jahre, 39,2 °C, Nackensteife, wach, keine Lähmung. Was tun Sie in welcher Reihenfolge?</p>
<ol><li><b>Denkweg:</b> Fieber und Nackensteife → gereizte Hirnhäute → Verdacht auf bakterielle Meningitis → Liquor und sofortige Therapie → Monitor.</li><li><b>Sofort:</b> Vitalwerte, Zugang, zwei Paar Blutkulturen, Mundschutz und Isolierung, Oberarzt anrufen.</li><li><b>Wach, keine Warnzeichen:</b> sofort punktieren, direkt danach Dexamethason und Antibiotika.</li><li><b>Warnzeichen vorhanden:</b> Blutkulturen, Dexamethason, Antibiotika, <b>dann</b> CT, dann Punktion, wenn erlaubt.</li><li><b>Labor:</b> anrufen, Röhrchen persönlich bringen lassen. Zellen zerfallen schnell, das Notfallprogramm soll innerhalb von 2 Stunden fertig sein.</li></ol>
<p><b>Aufklärung in einfacher Sprache:</b></p>
<ul><li>„Ich möchte Nervenwasser aus dem unteren Rücken entnehmen. Dort liegt kein Rückenmark mehr.“</li><li>„Häufig sind Schmerzen am Einstich und Kopfschmerzen beim Aufstehen. Sehr selten sind Infektion, Blutung oder bleibende Nervenschäden.“</li><li>„Spüren Sie einen Blitz im Bein, sagen Sie es bitte sofort und bleiben Sie ruhig sitzen.“</li></ul>
<p><b>Ohne Einwilligung</b> punktiert man nur im Notfall, wenn der Patient nicht entscheiden kann und Warten gefährlich wäre. Dann gilt sein mutmaßlicher Wille.</p>
<p><b>Dokumentieren:</b> Indikation, Aufklärung, Gerinnungswerte, Höhe, Nadel, Zahl der Versuche, Aussehen des Liquors, Neurostatus vorher und nachher.</p>
<p>ENG, EMG und EEG macht die Neurologie. Auf dem Anforderungsschein stehen Symptom, Beginn, klare Frage und Blutverdünner.</p>
<p class="kt"><b>Merke:</b> Bei Verdacht auf bakterielle Meningitis nie auf CT, Punktion oder Labor warten: Antibiotika sofort, wenn sich die Punktion verzögert.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Kopfschmerz nach der Punktion</b> (postpunktionelles Syndrom): Liquor sickert durch das Loch in der Dura. Beim Aufstehen zieht das Gehirn an den Hirnhäuten, im Liegen wird es besser.</p>
<ul><li><b>Vorbeugen:</b> dünne, atraumatische Nadel; Mandrin vor dem Ziehen wieder einführen. Bettruhe und viel Trinken helfen nicht.</li><li><b>Behandeln:</b> hinlegen nach Beschwerden, dann Koffein 3–4 × 200–300 mg am Tag. Nicht bei schnellen Rhythmusstörungen.</li><li><b>Alternative:</b> Theophyllin 3 × 200–350 mg am Tag. Nicht bei Epilepsie oder schneller Herzrhythmusstörung.</li><li><b>Hilft das nicht:</b> epiduraler Blutpatch durch die Anästhesie.</li></ul>
<table><tr><th>Alarm nach der Punktion</th><th>Verdacht</th><th>Handeln</th></tr>
<tr><td>Starker Rückenschmerz, Beinschwäche, Blase gelähmt</td><td>spinales Hämatom</td><td>sofort Notfall-MRT, Neurochirurgie</td></tr>
<tr><td>Fieber, Nackensteife, Rückenschmerz nach Tagen</td><td>Meningitis, epiduraler Abszess</td><td>Blutkulturen, MRT, Antibiotika</td></tr>
<tr><td>Bewusstlos, weite Pupille, Blutdruck hoch, Puls langsam</td><td>Einklemmung</td><td>Notfallteam, Atemweg sichern, Oberkörper 30° hoch, Mannitol, CT, Neurochirurgie</td></tr>
<tr><td>Dauerkopfschmerz, auch im Liegen, schläfrig</td><td>Subduralhämatom</td><td>CT</td></tr></table>
<p class="kt"><b>Merke:</b> Kopfschmerz nur im Stehen = Liquorverlust: Koffein, dann Blutpatch. Kopfschmerz auch im Liegen, Fieber oder Ausfälle = sofort abklären.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst Lumbalpunktion:</b> Indikation → Kontraindikationen → Aufklärung → Lagerung → Höhe → steriler Ablauf → Röhrchen und Blut → Komplikationen.</p>
<ul><li>„Wie schließen Sie Hirndruck aus?“ – Klinik und Augenhintergrund, bei Warnzeichen Schädel-CT. Eine fehlende Stauungspapille reicht nicht.</li><li>„Warum brauchen Sie gleichzeitig Blut?“ – Weil Glukose und Antikörper im Liquor nur im Vergleich zum Blut etwas aussagen.</li><li>„Warum ist Laktat so nützlich?“ – Es braucht keinen Vergleich mit dem Blut und trennt bakteriell von viral gut.</li><li>„ENG oder EMG?“ – ENG prüft Tempo und Stärke des Nervs, EMG den Muskel und seine Nervenversorgung.</li></ul>
<p><b>Typische Fehler:</b> auf Höhe LWK 1/2 punktieren, Bettruhe als Vorbeugung nennen, Antibiotika bis nach dem CT verschieben.</p>
<p class="kt"><b>Merke:</b> In einem Satz: Hirndruck und Gerinnung prüfen, tief genug stechen, Blut mitnehmen, Antibiotika nie verzögern.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AEP</dt><dd>akustisch evozierte Potenziale</dd><dt>aPTT</dt><dd>aktivierte partielle Thromboplastinzeit</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>CT / cCT</dt><dd>Computertomographie / des Schädels</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>EEG</dt><dd>Elektroenzephalogramm</dd><dt>EMG</dt><dd>Elektromyographie</dd><dt>ENG</dt><dd>Elektroneurographie</dd><dt>INR</dt><dd>International Normalized Ratio</dd><dt>LP</dt><dd>Lumbalpunktion</dd><dt>LWK</dt><dd>Lendenwirbelkörper</dd><dt>MEP</dt><dd>motorisch evozierte Potenziale</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>MS</dt><dd>Multiple Sklerose</dd><dt>NLG</dt><dd>Nervenleitgeschwindigkeit</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>SEP</dt><dd>somatosensibel evozierte Potenziale</dd><dt>VEP</dt><dd>visuell evozierte Potenziale</dd></dl>` }
  ],
  summary: [
    { h: 'Elektrophysiologie: ENG & EMG', points: [
      'Elektroneurographie (ENG): elektrische Reizung eines peripheren Nervs, Ableitung über Muskel bzw. Nerv; misst Nervenleitgeschwindigkeit (NLG), Amplitude, distal-motorische Latenz und F-Wellen (Leitung über proximale Abschnitte/Wurzeln)',
      'NLG ↓, Latenzen ↑, Leitungsblöcke = Demyelinisierung (z. B. Guillain-Barré-Syndrom, Karpaltunnelsyndrom); Amplitude ↓ bei erhaltener NLG = axonale Schädigung (z. B. diabetische/alkoholische Polyneuropathie)',
      'Elektromyographie (EMG) mit Nadelelektrode: Spontanaktivität in Ruhe und Potenziale motorischer Einheiten bei Willkürinnervation',
      'Neurogen: pathologische Spontanaktivität (Fibrillationen, positive scharfe Wellen, frühestens ca. 2–3 Wochen nach Läsion), große, verlängerte, polyphasische Potenziale, gelichtetes Interferenzmuster',
      'Myopathisch: kleine, kurze, polyphasische Potenziale, dichtes Interferenzmuster mit niedriger Amplitude ab geringer Kraft'
    ] },
    { h: 'EEG & evozierte Potenziale', points: [
      'EEG: summierte kortikale Aktivität über Oberflächenelektroden; Frequenzbänder: Beta > 13 Hz (wach, aktiv, auch Benzodiazepine), Alpha 8–13 Hz (wach, entspannt, Augen geschlossen, okzipital), Theta 4–7 Hz (Schläfrigkeit), Delta < 4 Hz (Tiefschlaf; beim Wachen pathologisch: Herd, Enzephalopathie)',
      'Indikationen: Epilepsiediagnostik (epilepsietypische Potenziale: Spikes, Spike-Wave; 3/s-Spike-Wave bei Absencen), nicht-konvulsiver Status, Enzephalopathie (z. B. triphasische Wellen bei hepatischer Enzephalopathie), Herpes-Enzephalitis (temporale Herde), Hirntoddiagnostik (Nulllinie), Schlafmedizin (Polysomnographie)',
      'Ein normales Routine-EEG schließt eine Epilepsie nicht aus (Schlafentzugs-EEG, Langzeit-EEG)',
      'Evozierte Potenziale: VEP (visuell – Latenzverzögerung bei Optikusneuritis/MS), AEP (akustisch, Hirnstamm), SEP (somatosensibel), MEP (motorisch, Pyramidenbahn)'
    ] },
    { h: 'Lumbalpunktion: Indikation & Kontraindikation', points: [
      'Diagnostisch: Meningitis/Enzephalitis, Subarachnoidalblutung bei negativem CT, Guillain-Barré-Syndrom, Multiple Sklerose, Neuroborreliose, Meningeosis carcinomatosa, Demenzdiagnostik (Amyloid, Tau); Druckmessung (idiopathische intrakranielle Hypertension, Normaldruckhydrozephalus – Liquorablassversuch)',
      'Therapeutisch: intrathekale Gabe (Chemotherapie, Antibiotika, Nusinersen), Liquorentlastung',
      'Kontraindikationen: Zeichen erhöhten Hirndrucks bzw. raumfordernde Läsion mit Massenverschiebung (Einklemmungsgefahr) – vorher cCT (Raumforderung mit Mittellinienverlagerung, Hydrozephalus, Hirnödem?) bei Bewusstseinsstörung, fokalen Defiziten, Krampfanfall, Stauungspapille, Immunsuppression; Infektion an der Punktionsstelle; Gerinnungsstörung',
      'Gerinnung: Thrombozyten < 10.000/µl absolute, 10.000–50.000/µl relative Kontraindikation (Amboss-Zusammenfassung nennt noch < 20.000/µl als absolut); INR > 1,8; DOAK vor geplanter LP meist 2–3 Tage pausieren, Clopidogrel zusätzlich zu ASS etwa 1 Woche; ASS allein ist kein Hindernis',
      'Bei Verdacht auf bakterielle Meningitis die Antibiotikatherapie nie wegen CT oder LP verzögern: Blutkulturen → Dexamethason + Antibiotika → dann CT/LP'
    ] },
    { h: 'Durchführung & Komplikationen', points: [
      'Aufklärung und Einwilligung (Ausnahme Notfall), Gerinnung/Thrombozyten prüfen; Lagerung sitzend oder in Seitenlage (für Druckmessung) mit maximalem Rundrücken („Katzenbuckel“)',
      'Punktionsort: Höhe der Verbindungslinie der Beckenkämme (≈ LWK 4) → Zwischenraum LWK 3/4 oder 4/5, unterhalb des Conus medullaris (endet ca. LWK 1/2) – nur Cauda equina',
      'Steriles Vorgehen, Lokalanästhesie nach Bedarf, Nadel mit Mandrin leicht nach kranial gerichtet; atraumatische (Pencil-Point-)Nadel bevorzugt; 10–15 ml in mehrere Röhrchen (Zellzahl, Chemie, Mikrobiologie), parallel Serum (Glukose, Albumin, IgG für Quotienten)',
      'Postpunktionelles Syndrom (häufigste Komplikation): orthostatischer Kopfschmerz (besser im Liegen), ggf. Übelkeit, Nackensteife, Tinnitus, Hörminderung, Lichtscheu; Therapie: Flachlagerung nach Beschwerden, Koffein 3–4 × 200–300 mg/d, bei Persistenz epiduraler Blutpatch; Bettruhe nach LP beugt nicht vor',
      'Weitere: Infektion (Meningitis, epiduraler Abszess), spinales Hämatom, radikuläre Reizung, bei Hirndruck Einklemmung'
    ] },
    { h: 'Liquorbefunde', points: [
      'Normal: klar, farblos; Zellzahl ≤ 4/µl (Lymphozyten, Monozyten); Gesamteiweiß ca. 150–450 mg/l; Laktat < ca. 2,1 mmol/l (altersabhängig bis 3,5); Liquor-/Serum-Glukose-Quotient ≥ 0,5',
      'Bakterielle Meningitis: trüb, granulozytäre Pleozytose (oft > 1000/µl), Eiweiß ↑↑, Laktat > 3,5 mmol/l, Glukosequotient < 0,4; Gramfärbung, Kultur, Antigen/PCR',
      'Virale Meningitis/Enzephalitis: klar, lymphozytär (meist 10–500/µl), Eiweiß normal bis leicht ↑, Laktat und Glukose normal; HSV-PCR bei Enzephalitis',
      'Tuberkulöse Meningitis: „buntes“ Zellbild, Eiweiß stark ↑, Glukose ↓, Spinnwebgerinnsel; PCR, Kultur. Neuroborreliose: lymphozytär (oft 100–500/µl), Eiweiß ↑, borrelienspezifischer Antikörper-Index ↑',
      'Guillain-Barré-Syndrom: zytoalbuminäre Dissoziation (Eiweiß ↑↑, Zellzahl normal, < 10/µl). Multiple Sklerose: Zellzahl normal bis leicht ↑ (< 50/µl), liquorspezifische oligoklonale Banden (> 90 %), intrathekale IgG-Synthese, MRZ-Reaktion',
      'Subarachnoidalblutung: frisch blutig (Drei-Gläser-Probe bleibt gleichmäßig blutig, artifizielle Blutbeimengung klart auf); Überstand xanthochrom (kann in den ersten 12 h noch fehlen), Siderophagen erst nach etwa 12 h bis Tagen (LP bei negativem CT frühestens ca. 6–12 h nach Beginn)'
    ] }
  ],
  updates: [
    { text: 'Quelle nennt Thrombozyten < 20.000/µl als absolute Kontraindikation der LP. Die Leitlinie setzt die Grenze bei < 10.000/µl (vorher Thrombozyten geben); 10.000–50.000/µl sind relativ.', ref: 'S1-Leitlinie Lumbalpunktion und Liquordiagnostik (DGN 2019)' },
    { text: 'Quelle empfiehlt 1–2 h Bettruhe und viel Trinken nach LP: Beides beugt dem postpunktionellen Kopfschmerz nicht vor. Wirksam ist eine atraumatische, dünne Nadel.', ref: 'S1-Leitlinie Liquorunterdruck-Syndrom (DGN 2023)' },
    { text: 'Bei Verdacht auf bakterielle Meningitis mit Indikation zum CT erst Blutkulturen, Dexamethason und Antibiotika, dann CT und LP – keine Verzögerung der Therapie.', ref: 'S2k-Leitlinie Bakterielle Meningoenzephalitis (DGN 2023)' }
  ],
  notes: {
    'distal-motorische Latenz': 'Zeit vom Stromreiz am Nerv bis zur Muskelantwort. Ist sie verlängert, wird das Signal im letzten Abschnitt gebremst, zum Beispiel durch Druck im Karpaltunnel.',
    'F-Wellen': 'Späte Muskelantwort: Das Signal läuft erst zurück zum Rückenmark und dann wieder zum Muskel. So prüft man auch die Nervenwurzeln, die man außen nicht reizen kann. Beim Guillain-Barré-Syndrom früh verändert.',
    'Leitungsblöcke': 'Der Nerv ist an einer Stelle so stark entmarkt, dass das Signal dort stecken bleibt. Oberhalb gereizt ist die Antwort klein, unterhalb normal.',
    'Demyelinisierung': 'Verlust der Myelinscheide, der Isolierschicht um die Nervenfaser. Das Signal springt dann nicht mehr und wird langsam. Myelin kann nachwachsen, darum ist die Prognose oft besser.',
    'axonale Schädigung': 'Die Nervenfaser selbst geht zugrunde. Es gibt weniger Fasern, also ein kleineres Signal, aber die übrigen leiten normal schnell. Erholung ist langsam (etwa 1 mm pro Tag).',
    'Spontanaktivität': 'Elektrische Aktivität im entspannten Muskel. Ein gesunder Muskel ist in Ruhe still. Verliert er seinen Nerv, beginnen einzelne Fasern von selbst zu „feuern“.',
    'gelichtetes Interferenzmuster': 'Bei voller Anspannung sieht man normalerweise ein dichtes Muster aus vielen Signalen. Fehlen Nervenfasern, bleiben Lücken: Es ist „gelichtet“. Zeichen für einen Nervenschaden.',
    'polyphasische Potenziale': 'Die elektrische Antwort hat viele Zacken statt zwei bis vier, weil die Muskelfasern nicht mehr gleichzeitig antworten. Kommt bei Nerven- und Muskelkrankheiten vor.',
    'nicht-konvulsiver Status': 'Ein anhaltender epileptischer Anfall ohne Zuckungen. Der Patient wirkt nur verwirrt oder bewusstlos. Nur das EEG beweist ihn, darum daran denken, wenn ein Koma unklar ist.',
    'triphasische Wellen': 'Langsame EEG-Wellen mit drei Ausschlägen. Sie zeigen, dass das ganze Gehirn durch Stoffwechselgifte gestört ist, zum Beispiel Ammoniak bei Leberversagen.',
    'Nulllinie': 'Keine messbare Hirnaktivität im EEG. Sie kann in der Hirntoddiagnostik als zusätzliche Untersuchung dienen, beweist den Hirntod aber nicht allein. Dafür gibt es ein festes Protokoll mit zwei erfahrenen Fachärzten.',
    'Evozierte Potenziale': 'Man reizt ein Sinnesorgan (Licht, Ton, Strom am Nerv) und misst, wie schnell das Signal im Gehirn ankommt. Eine Verzögerung zeigt eine geschädigte Bahn, auch wenn der Patient nichts merkt.',
    'Meningeosis carcinomatosa': 'Krebszellen haben sich auf den Hirnhäuten ausgebreitet. Nachweis der Tumorzellen im Liquor, manchmal erst nach mehreren Punktionen.',
    'Liquorablassversuch': 'Man lässt 30–50 ml Liquor ab und prüft den Gang vorher und nachher. Wird er besser, hilft wahrscheinlich eine dauerhafte Ableitung (Shunt).',
    'Nusinersen': 'Medikament gegen die spinale Muskelatrophie (erblicher Untergang der motorischen Nervenzellen). Es kommt nicht aus dem Blut ins Rückenmark, darum wird es direkt in den Liquor gespritzt.',
    'Einklemmungsgefahr': 'Ist der Druck im Schädel hoch und lässt man unten Liquor ab, kann das Gehirn nach unten in das Hinterhauptloch gedrückt werden. Dabei wird das Atemzentrum gequetscht, Lebensgefahr.',
    'Mittellinienverlagerung': 'Im CT ist die Mitte des Gehirns zur Seite geschoben, weil auf einer Seite Blut, Tumor oder Schwellung Platz braucht. Zeichen für gefährlichen Druck: keine Lumbalpunktion.',
    'Blutkulturen → Dexamethason + Antibiotika → dann CT/LP': 'Reihenfolge, wenn vor der Punktion ein CT nötig ist: Erst Blut abnehmen (Erreger finden), dann sofort behandeln. Jede Stunde Verzögerung erhöht das Sterberisiko.',
    'Katzenbuckel': 'Der Patient krümmt den Rücken stark, Kinn zur Brust, Knie zum Bauch. So öffnen sich die Räume zwischen den Dornfortsätzen und die Nadel kommt leichter durch.',
    'Conus medullaris': 'Das untere Ende des Rückenmarks, beim Erwachsenen etwa auf Höhe LWK 1/2. Darunter schwimmen nur noch Nervenwurzeln, die der Nadel ausweichen. Deshalb sticht man tiefer.',
    'Cauda equina': '„Pferdeschweif“: Bündel der Nervenwurzeln unterhalb des Rückenmarks. Bei der Punktion kann eine Wurzel berührt werden, der Patient spürt dann kurz einen Blitz ins Bein. Nadel zurückziehen und korrigieren.',
    'Mandrin': 'Feiner Metallstab in der Hohlnadel. Er verhindert, dass Gewebe die Nadel verstopft oder in den Liquorraum verschleppt wird. Zum Abtropfen des Liquors zieht man ihn heraus.',
    'atraumatische (Pencil-Point-)Nadel': 'Nadel mit stumpfer, bleistiftförmiger Spitze. Sie drängt die Fasern der harten Hirnhaut auseinander, statt sie zu schneiden. Das Loch schließt sich besser, es gibt deutlich seltener Kopfschmerzen.',
    'orthostatischer Kopfschmerz': 'Kopfschmerz, der im Sitzen oder Stehen kommt und im Liegen verschwindet. Ursache: Liquor läuft durch das Punktionsloch aus, das Gehirn sinkt etwas ab und zieht an den Hirnhäuten.',
    'epiduraler Blutpatch': 'Man spritzt dem Patienten eigenes Blut neben das Punktionsloch in den Epiduralraum. Es gerinnt und dichtet das Loch wie ein Pflaster ab. Meist macht das die Anästhesie.',
    'Liquor-/Serum-Glukose-Quotient': 'Zucker im Liquor geteilt durch Zucker im Blut, gleichzeitig gemessen. Bakterien und Granulozyten verbrauchen Zucker, der Quotient sinkt. Ohne Blutwert ist der Liquorwert nicht beurteilbar.',
    'granulozytäre Pleozytose': 'Vermehrte Zellen im Liquor, vor allem neutrophile Granulozyten. Sprechen für Bakterien. Überwiegen Lymphozyten, denkt man eher an Viren, Borrelien, Tuberkulose oder MS.',
    'Spinnwebgerinnsel': 'Lässt man den Liquor stehen, bildet sich ein feines Netz aus Eiweiß (Fibrin). Klassischer, seltener Hinweis auf tuberkulöse Meningitis wegen des sehr hohen Eiweißes.',
    'Antikörper-Index': 'Vergleicht Antikörper in Liquor und Blut. Ist er erhöht, werden die Antikörper im Nervensystem selbst gebildet und sind nicht nur aus dem Blut übergetreten. Das spricht für eine Infektion dort.',
    'zytoalbuminäre Dissoziation': 'Viel Eiweiß, aber normale Zellzahl im Liquor. Die entzündeten Nervenwurzeln lassen Eiweiß durch, Zellen wandern aber kaum ein. Typisch für Guillain-Barré-Syndrom, oft erst ab der zweiten Woche.',
    'oligoklonale Banden': 'Einzelne Antikörper-Streifen im Laborgel. Findet man sie nur im Liquor und nicht im Blut, läuft im Nervensystem eine chronische Entzündung. Typisch für MS, aber nicht beweisend.',
    'MRZ-Reaktion': 'Antikörper gegen Masern (M), Röteln (R) und Zoster (Z), die im Liquorraum gebildet werden. Sind mindestens zwei davon positiv, spricht das stark für eine MS.',
    'Drei-Gläser-Probe': 'Man fängt den Liquor nacheinander in drei Röhrchen auf. Wird das Blut von Glas zu Glas weniger, stammt es vom Stich. Bleibt es gleich, spricht das für eine echte Blutung, ist aber nicht sicher.',
    'xanthochrom': 'Gelblich gefärbter Liquor nach dem Zentrifugieren. Die Farbe kommt vom Abbau des roten Blutfarbstoffs (Bilirubin) und braucht Stunden. Darum beweist sie eine ältere Blutung und keinen Punktionsfehler.',
    'Siderophagen': 'Fresszellen, die Eisen aus abgebautem Blut gespeichert haben. Die Gelbfärbung kommt zuerst (nach Stunden), Siderophagen sieht man meist erst nach Tagen, dafür noch Wochen später. Beweis für eine echte Blutung.',
    'AEP': 'Akustisch evozierte Potenziale: Klicktöne über Kopfhörer, gemessen wird die Leitung vom Hörnerv durch den Hirnstamm. Auffällig zum Beispiel beim Tumor des Hörnervs.',
    'VEP': 'Visuell evozierte Potenziale: Der Patient schaut auf ein wechselndes Schachbrettmuster. Kommt das Signal verspätet in der Sehrinde an, ist der Sehnerv geschädigt, typisch nach Sehnerventzündung bei MS.',
    'SEP': 'Somatosensibel evozierte Potenziale: kleine Stromreize am Arm- oder Beinnerv, gemessen am Kopf. Prüft die Gefühlsbahn über das Rückenmark bis zur Hirnrinde.',
    'MEP': 'Motorisch evozierte Potenziale: Ein Magnetimpuls am Kopf löst eine Muskelzuckung aus. Prüft die Pyramidenbahn. Nicht bei Metall im Kopf oder bestimmten Implantaten.',
    'ENG': 'Elektroneurographie: Messung am Nerv selbst durch kleine Stromreize auf der Haut. Zeigt, ob der Nerv langsam leitet (Myelinschaden) oder zu wenig Fasern hat (Axonschaden).',
    'NLG': 'Nervenleitgeschwindigkeit: Tempo des Signals im Nerv, am Arm normal etwa über 50 m/s. Bei kalter Haut fälschlich langsam, darum wärmt man die Hand vorher.',
    'HSV-PCR': 'Nachweis von Herpes-simplex-Virus-Erbgut im Liquor. In den ersten Tagen kann sie noch negativ sein. Bei Verdacht auf Herpes-Enzephalitis Aciclovir sofort geben, nicht auf das Ergebnis warten.',
    'IgG': 'Immunglobulin G: häufigste Antikörperklasse im Blut. Ist im Liquor mehr IgG, als durch Übertritt aus dem Blut erklärbar, wird es dort gebildet (intrathekale Synthese), also Entzündung im Nervensystem.',
    'LWK': 'Lendenwirbelkörper, gezählt von oben (1 bis 5). „LWK 3/4“ meint den Zwischenraum zwischen dem dritten und vierten Lendenwirbel.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (100 mg/Tag) hemmt sie die Blutplättchen und beugt Gerinnseln vor, hoch dosiert (500–1000 mg) wirkt sie gegen Schmerzen und Fieber.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder. Am Kopf dauert sie nur Minuten und zeigt frisches Blut sofort (hell). Darum ist sie im neurologischen Notfall meist das erste Bild.',
    'EEG': 'Elektroenzephalographie: Elektroden auf der Kopfhaut messen die Hirnströme. Zeigt Anfallsbereitschaft, eine gestörte Hirnfunktion und Anfälle, die man von außen nicht sieht.',
    'EMG': 'Elektromyographie: Eine feine Nadel im Muskel misst dessen elektrische Aktivität. So unterscheidet man, ob der Nerv oder der Muskel selbst krank ist.',
    'LP': 'Lumbalpunktion: Mit einer dünnen Nadel wird zwischen den unteren Lendenwirbeln Nervenwasser (Liquor) entnommen. Vorher müssen Hirndruck und Gerinnungsstörung bedacht werden.',
    'MS': 'Multiple Sklerose: chronische Autoimmunentzündung im zentralen Nervensystem, welche die Isolierschicht (Myelin) der Nervenfasern zerstört. Oft in Schüben, meist bei jungen Erwachsenen.',
    'PCR': 'Polymerase-Kettenreaktion: Labortest, der kleinste Mengen Erbgut eines Erregers vervielfältigt und so nachweist. Schneller als eine Kultur.',
    'cCT': 'Kraniale Computertomographie, also CT des Schädels. Schnell verfügbar und sehr gut zum Erkennen von Blutung, Hydrozephalus und Raumforderung.',
    'INR': 'International Normalized Ratio: Maß für die Gerinnung, normal etwa 1,0. Unter Phenprocoumon (Marcumar) meist 2 bis 3. Je höher, desto langsamer gerinnt das Blut.',
    'aPTT': 'Aktivierte partielle Thromboplastinzeit: Gerinnungstest, der vor allem unter unfraktioniertem Heparin und bei Hämophilie verlängert ist.',
    'DOAK': 'Direkte orale Antikoagulanzien, zum Beispiel Apixaban, Rivaroxaban, Edoxaban und Dabigatran. Sie werden zum Teil über die Niere ausgeschieden, darum bei schwacher Niere längere Pause.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder mit Magnetfeld, ohne Röntgenstrahlen. Zeigt Rückenmark und Hirngewebe viel genauer als das CT. Vorher nach Herzschrittmacher und Metall im Körper fragen.',
    'Plexus choroideus': 'Gefäßgeflecht in den Hirnkammern. Es bildet täglich etwa 500 ml Liquor. Im Umlauf sind nur ungefähr 150 ml, der Liquor wird also mehrmals am Tag erneuert.',
    'motorische Einheiten': 'Eine motorische Einheit ist eine Nervenzelle im Rückenmark mit allen Muskelfasern, die sie versorgt. Mehr Kraft entsteht, wenn mehr Einheiten gleichzeitig arbeiten.',
    'Stauungspapille': 'Geschwollener Sehnervenkopf am Augenhintergrund, meist beidseitig. Zeichen für hohen Hirndruck. Sie entsteht erst nach Stunden bis Tagen, darum schließt ein normaler Augenhintergrund Hirndruck nicht aus.',
    'Petechien': 'Punktförmige Hautblutungen, die sich nicht wegdrücken lassen. Mit Fieber und Nackensteife sprechen sie für Meningokokken: sofort behandeln.',
    'spinales Hämatom': 'Bluterguss im Wirbelkanal, der auf Rückenmark oder Nervenwurzeln drückt. Ohne schnelle Operation, möglichst innerhalb weniger Stunden, kann die Lähmung bleiben.',
    'Mannitol': 'Zuckeralkohol als Infusion. Er zieht Wasser aus dem Gehirn ins Blut und senkt so den Hirndruck für kurze Zeit. Notfallmittel bis zur Operation.',
    'mutmaßlicher Wille': 'Was der Patient wahrscheinlich wollen würde, wenn er sprechen könnte. Hinweise geben Patientenverfügung und Angehörige. Im Notfall darf danach gehandelt werden (§ 630d BGB).'
  },
  flashcards: [
    { q: 'ENG: Was zeigt eine verminderte Nervenleitgeschwindigkeit an?', a: 'Demyelinisierung.' },
    { q: 'ENG: Was zeigt eine verminderte Amplitude bei normaler NLG an?', a: 'Axonale Schädigung.' },
    { q: 'Typischer EMG-Befund bei Neuropathie?', a: 'Pathologische Spontanaktivität, große polyphasische Potenziale, gelichtetes Interferenzmuster.' },
    { q: 'Typischer EMG-Befund bei Myopathie?', a: 'Kleine, kurze, polyphasische Potenziale, dichtes Interferenzmuster mit niedriger Amplitude.' },
    { q: 'Frequenz des Alpha-Rhythmus?', a: '8–13 Hz, wach mit geschlossenen Augen, okzipital.' },
    { q: 'Wo wird lumbal punktiert und warum dort?', a: 'LWK 3/4 oder 4/5 – unterhalb des Conus medullaris (LWK 1/2).' },
    { q: 'Was muss vor einer LP bei Bewusstseinsstörung oder fokalen Defiziten erfolgen?', a: 'cCT zum Ausschluss erhöhten Hirndrucks (Einklemmungsgefahr).' },
    { q: 'Liquor bei bakterieller Meningitis?', a: 'Trüb, granulozytär > 1000/µl, Eiweiß ↑, Laktat > 3,5 mmol/l, Glukosequotient ↓.' },
    { q: 'Was ist die zytoalbuminäre Dissoziation?', a: 'Eiweiß stark erhöht bei normaler Zellzahl – typisch für Guillain-Barré-Syndrom.' },
    { q: 'Typischer Liquorbefund bei MS?', a: 'Liquorspezifische oligoklonale Banden, leichte lymphozytäre Pleozytose.' },
    { q: 'Klinik des postpunktionellen Syndroms?', a: 'Orthostatischer Kopfschmerz (besser im Liegen), Übelkeit, ggf. Tinnitus; Therapie bei Persistenz Blutpatch.' },
    { q: 'Warum macht ein Myelinschaden den Nerv langsam, ein Axonschaden aber schwach?', a: 'Myelin bestimmt das Tempo (NLG), die Zahl der Axone die Stärke des Signals (Amplitude).' },
    { q: 'Ab wann ist im EMG nach einer Nervenverletzung Spontanaktivität zu erwarten?', a: 'Frühestens nach etwa 2–3 Wochen.' },
    { q: 'Schließt ein normales EEG eine Epilepsie aus?', a: 'Nein. Bei Verdacht Schlafentzugs-EEG oder Langzeit-EEG.' },
    { q: 'Thrombozytengrenzen für die Lumbalpunktion?', a: 'Unter 10.000/µl absolut kontraindiziert, 10.000–50.000/µl relativ, darüber möglich (deutsche Leitlinie 2019).' },
    { q: 'Muss ASS vor einer Lumbalpunktion pausiert werden?', a: 'Nein, ASS allein ist kein Hindernis.' },
    { q: 'Warum wird bei der Lumbalpunktion gleichzeitig Blut abgenommen?', a: 'Für die Liquor-/Serum-Quotienten von Glukose, Albumin und Antikörpern.' },
    { q: 'In welcher Lage misst man den Liquordruck, und was ist normal?', a: 'Im Liegen (Seitenlage); etwa 10–25 cm Wassersäule.' },
    { q: 'Was unterscheidet artifizielles Blut von einer Subarachnoidalblutung im Liquor?', a: 'Artifiziell: klart von Glas zu Glas auf, Überstand klar. Blutung: gleichmäßig blutig, später Überstand xanthochrom.' }
  ],
  pruefung: [
    { q: 'Sie sollen eine Lumbalpunktion durchführen. Wie gehen Sie vor?', a: 'Zuerst kläre ich die Indikation und schließe Kontraindikationen aus, also Hirndruckzeichen per cCT bei entsprechendem Verdacht, Gerinnungsstörungen über Thrombozyten und Gerinnungswerte sowie Infektionen an der Einstichstelle. Ich kläre den Patienten auf und hole die Einwilligung ein. Der Patient sitzt oder liegt auf der Seite mit maximalem Rundrücken; ich taste die Beckenkämme und punktiere zwischen LWK 3/4 oder 4/5 unter sterilen Bedingungen mit einer atraumatischen Nadel. Ich entnehme Liquor in mehrere Röhrchen für Zellzahl, Chemie und Mikrobiologie und nehme gleichzeitig Serum ab für Glukose- und Albuminquotient. Danach lege ich einen sterilen Verband an und kläre über ein mögliches postpunktionelles Kopfschmerzsyndrom auf.' },
    { q: 'Wie interpretieren Sie einen Liquor mit 2500 Zellen/µl, überwiegend Granulozyten, Laktat 6 mmol/l und erniedrigter Glukose?', a: 'Das ist der typische Befund einer bakteriellen Meningitis. Ich würde sofort, falls noch nicht geschehen, Dexamethason und eine kalkulierte Antibiotikatherapie geben, bei Erwachsenen Ceftriaxon plus Ampicillin. Aus dem Liquor veranlasse ich Gramfärbung, Kultur und gegebenenfalls Antigen- oder PCR-Nachweis, außerdem Blutkulturen. Bei Meningokokken ist die Meldung an das Gesundheitsamt und eine Chemoprophylaxe für enge Kontaktpersonen erforderlich.' },
    { q: 'Wozu dienen EMG und ENG?', a: 'Mit der Elektroneurographie messe ich die Leitfähigkeit peripherer Nerven und kann zwischen demyelinisierender und axonaler Schädigung unterscheiden, zum Beispiel beim Karpaltunnelsyndrom, beim Guillain-Barré-Syndrom oder bei Polyneuropathien. Die Elektromyographie mit Nadelelektrode unterscheidet eine neurogene von einer myopathischen Schädigung und zeigt mit Spontanaktivität eine frische Denervierung an. Zusammen helfen sie, eine Läsion zu lokalisieren, etwa Nerv, Plexus, Wurzel oder Vorderhorn, und ihren Verlauf zu beurteilen.' },
    { q: 'Wie klären Sie einen Patienten über die Lumbalpunktion auf?', a: 'Ich erkläre zuerst in einfachen Worten den Grund: Wir suchen eine Entzündung im Nervenwasser. Dann beschreibe ich den Ablauf, also runder Rücken, Desinfektion, Einstich im unteren Rücken, wo kein Rückenmark mehr liegt. Häufig sind Schmerzen am Einstich und ein lageabhängiger Kopfschmerz, sehr selten Infektion, Blutung oder bleibende Nervenschäden. Ich nenne Alternativen und die Folgen, wenn wir nicht punktieren. Ich frage nach Blutverdünnern und Allergien, beantworte Fragen und dokumentiere Gespräch und Unterschrift.' },
    { q: 'Eine Patientin hat zwei Tage nach der Lumbalpunktion starke Kopfschmerzen. Wie gehen Sie vor?', a: 'Ich frage zuerst, ob der Schmerz im Stehen kommt und im Liegen verschwindet; das spricht für ein postpunktionelles Syndrom. Dann schließe ich Gefährliches aus: Fieber und Nackensteife für eine Meningitis, Dauerkopfschmerz mit Schläfrigkeit für ein Subduralhämatom, Rückenschmerz mit Beinschwäche für ein spinales Hämatom. Ist alles unauffällig, empfehle ich Liegen nach Beschwerden und Koffein, 3- bis 4-mal täglich 200 bis 300 mg. Hilft das nicht, bitte ich die Anästhesie um einen epiduralen Blutpatch. Vorbeugend hilft eine dünne atraumatische Nadel, Bettruhe dagegen nicht.' },
    { q: 'Wann machen Sie vor der Lumbalpunktion ein CT?', a: 'Ich mache vorher eine Bildgebung bei Bewusstseinsstörung, fokalen Ausfällen, erstem epileptischem Anfall, klinischen Hirndruckzeichen wie Stauungspapille und bei Immunsuppression. Der Grund ist die Gefahr der Einklemmung, wenn eine Raumforderung vorliegt. Bei einem wachen Patienten ohne diese Zeichen punktiere ich ohne CT. Besteht der Verdacht auf eine bakterielle Meningitis und ist ein CT nötig, nehme ich zuerst Blutkulturen ab und gebe sofort Dexamethason und Antibiotika.' }
  ],
  mcqs: [
    { q: 'Welcher Liquorbefund passt zum Guillain-Barré-Syndrom?', options: ['Granulozytäre Pleozytose, Laktat ↑', 'Eiweiß stark erhöht, Zellzahl normal', 'Oligoklonale Banden, Zellzahl 30/µl', 'Xanthochromie, Siderophagen'], answer: 1, explain: 'A = bakterielle Meningitis. B richtig: zytoalbuminäre Dissoziation. C = typisch für MS. D = Subarachnoidalblutung.' },
    { q: 'Welche Maßnahme senkt das Risiko eines postpunktionellen Kopfschmerzes?', options: ['24 h Bettruhe', 'Atraumatische Punktionsnadel', 'Hohe Trinkmenge', 'Punktion in Höhe LWK 1/2'], answer: 1, explain: 'A und C sind unwirksam. B richtig: Pencil-Point-Nadeln senken das Risiko deutlich. D falsch und gefährlich: Höhe des Conus medullaris.' },
    { q: 'Ein 60-Jähriger mit Fieber, Nackensteife und zunehmender Bewusstseinstrübung soll punktiert werden. Was ist die richtige Reihenfolge?', options: ['CT → LP → Antibiotika', 'Blutkulturen → Dexamethason und Antibiotika → CT → LP', 'LP sofort → Antibiotika nach dem Befund', 'Antibiotika → Blutkulturen am nächsten Tag'], answer: 1, explain: 'A falsch: Das CT verzögert die Therapie, die Sterblichkeit steigt. B richtig: Erst Erreger sichern, dann behandeln, dann Hirndruck ausschließen. C falsch: Bei Bewusstseinsstörung droht Einklemmung, zuerst Bildgebung; auf den Befund wartet man nie. D falsch: Nach Antibiotika sind Kulturen oft negativ. Merkhilfe: Blut, Behandlung, Bild, Liquor.' },
    { q: 'Eine Patientin nimmt ASS 100 mg, Thrombozyten 180.000/µl, INR 1,0. Eine geplante Lumbalpunktion steht an. Was gilt?', options: ['ASS 7 Tage pausieren', 'Punktion ist möglich, ASS weitergeben', 'Vorher Thrombozytenkonzentrat geben', 'Punktion ist absolut kontraindiziert'], answer: 1, explain: 'A falsch: Die Pause bringt keinen Nutzen, erhöht aber das Gefäßrisiko. B richtig: ASS allein ist kein Hindernis. C falsch: Thrombozyten gibt man bei Werten unter 10.000/µl. D falsch: Eine absolute Kontraindikation wäre z. B. eine Raumforderung mit Hirndruck. Merkhilfe: ASS bleibt, DOAK pausiert.' },
    { q: 'ENG am N. medianus: distale motorische Latenz verlängert, Amplitude normal. Was bedeutet das?', options: ['Primäre Muskelkrankheit', 'Axonaler Schaden der ganzen Hand', 'Myelinschaden an einer Engstelle, passend zum Karpaltunnelsyndrom', 'Normalbefund'], answer: 2, explain: 'A falsch: Eine Myopathie zeigt sich im EMG mit kleinen, kurzen Potenzialen. B falsch: Dann wäre die Amplitude erniedrigt. C richtig: Druck schädigt zuerst das Myelin, das Signal kommt verspätet an. D falsch: Eine verlängerte Latenz ist krankhaft. Merkhilfe: Myelin = Tempo, Axon = Stärke.' },
    { q: 'Ein Patient auf Intensivstation bleibt nach einem Krampfanfall ohne Zuckungen bewusstlos. CT unauffällig. Welche Untersuchung ist am dringendsten?', options: ['EMG', 'EEG', 'Visuell evozierte Potenziale', 'ENG'], answer: 1, explain: 'A und D falsch: Sie prüfen Muskel und Nerv, nicht das Bewusstsein. B richtig: Nur das EEG erkennt einen nicht-konvulsiven Status, der sofort behandelt werden muss. C falsch: VEP prüfen die Sehbahn. Merkhilfe: unklares Koma – an das EEG denken.' }
  ],
  fall: {
    titel: 'Die Beine tragen nicht mehr',
    grund: 'Herr M., 46 Jahre, kommt zu Fuß mit Unterstützung seiner Frau in die Notaufnahme, weil seine Beine seit drei Tagen immer schwächer werden.',
    anamnese: 'Triage durch die Pflege: rasch zunehmende Schwäche, deshalb schnelle ärztliche Untersuchung. „Wo hat es angefangen?“ – „In den Füßen, mit Kribbeln. Heute komme ich die Treppe nicht mehr hoch.“ „Bekommen Sie gut Luft? Können Sie normal schlucken?“ – „Ja, bisher schon.“ „Waren Sie in den letzten Wochen krank?“ – „Vor zwei Wochen hatte ich Durchfall nach einem Grillfest.“ „Haben Sie Rückenschmerzen, oder können Sie das Wasserlassen nicht kontrollieren?“ – „Der Rücken zieht etwas, Wasserlassen geht normal.“ „Nehmen Sie Blutverdünner?“ – „Nur ASS 100 wegen eines Stents.“ Keine Allergien.',
    befunde: 'Wach, orientiert. Temperatur 36,7 °C, Blutdruck 150/90 mmHg, Puls 98/min, Sauerstoffsättigung 97 %. Fußheber und Hüftbeuger beidseits Kraftgrad 3 von 5, Arme 4 von 5. Eigenreflexe an den Beinen nicht auslösbar. Berührung an den Füßen vermindert, aber keine Grenze am Rumpf. Hirnnerven normal, kein Meningismus, Augenhintergrund ohne Stauungspapille. Haut am Rücken reizlos.',
    diagnostik: 'Blut: Thrombozyten 240.000/µl, INR 1,0, Kalium 4,2 mmol/l, CRP 4 mg/l. EKG: Sinusrhythmus. Vitalkapazität 4,1 Liter bei 80 kg (etwa 51 ml/kg). Lumbalpunktion: klar, 3 Zellen/µl, Eiweiß 1200 mg/l, Laktat 1,7 mmol/l, Glukosequotient 0,6. ENG am nächsten Tag: Nervenleitgeschwindigkeit an den Beinen vermindert, Leitungsblöcke, F-Wellen verspätet.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 46 Jahre, vorstellen, der sich mit einer seit drei Tagen aufsteigenden Schwäche beider Beine vorgestellt hat. Zwei Wochen zuvor hatte er eine Durchfallerkrankung. In der Untersuchung zeigen sich symmetrische schlaffe Paresen, beinbetont, mit fehlenden Reflexen, ohne sensible Grenze am Rumpf und ohne Blasenstörung. Im Liquor findet sich viel Eiweiß bei normaler Zellzahl, im ENG eine Demyelinisierung. Damit besteht der hochgradige Verdacht auf ein Guillain-Barré-Syndrom. Ich nehme ihn auf eine Überwachungsstation auf, kontrolliere Atmung und Kreislauf und beginne nach Rücksprache mit dem Oberarzt eine Immuntherapie.',
      diagnose: 'Guillain-Barré-Syndrom, demyelinisierende Form, nach Magen-Darm-Infekt',
      ddx: 'Rückenmarkskompression: sensible Grenze am Rumpf, Blasenstörung, später lebhafte Reflexe; dann sofort MRT. Neuroborreliose: nächtliche Schmerzen, viele Lymphozyten im Liquor. Kaliumstörung: Laborwert und EKG auffällig. Myasthenie: Schwäche nimmt bei Belastung zu, Reflexe erhalten, Gefühl normal. Muskelentzündung: Schwäche nahe am Rumpf, CK erhöht, Reflexe meist erhalten.',
      vorgehen: '1. Atmung zuerst: Vitalkapazität messen, denn die Sauerstoffsättigung fällt erst spät. 2. Oberarzt und Neurologie sofort informieren, weil die Lähmung aufsteigt. 3. Rückenmarkskompression klinisch prüfen, bei Zweifel MRT. 4. Vor der Lumbalpunktion: kein Hirndruckzeichen, Gerinnung normal, ASS darf bleiben, Aufklärung und Unterschrift. 5. Punktion zwischen LWK 3/4 oder 4/5, gleichzeitig Blut. Warum? Wenige Zellen und viel Eiweiß stützen die Diagnose, viele Zellen sprechen dagegen. 6. ENG durch die Neurologie; in den ersten Tagen kann es noch normal sein. 7. Dokumentieren: Kraftgrade mit Uhrzeit, Reflexe, Vitalkapazität, Punktionsprotokoll.',
      therapie: 'Intravenöse Immunglobuline 0,4 g/kg Körpergewicht pro Tag für 5 Tage oder gleichwertig Plasmapherese, kein Kortison. Vorher Nierenwerte prüfen und Nebenwirkungen wie Kopfschmerz und Thrombose besprechen. Überwachung am Monitor, Vitalkapazität mehrmals täglich; unter 20 ml/kg oder bei raschem Abfall geplante Intubation auf der Intensivstation. Thromboseprophylaxe, Schmerztherapie, Physiotherapie. Nach der Punktion aufstehen erlaubt, soweit die Kraft reicht; bei lageabhängigem Kopfschmerz Koffein. Arztbrief: Verlauf der Kraft, Liquor, ENG, Rehabilitation.'
    }
  }
});
