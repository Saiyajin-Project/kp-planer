STUDY_CONTENT.add({
  units: ['hitze-kaelte'],
  title: 'Hitzschlag, Unterkühlung und Stromunfall',
  verified: '2026-12-30',
  tiefe: 'voll',
  guidelines: [
    'S1-Handlungsempfehlung Hitzebedingte Gesundheitsstörungen in der hausärztlichen Praxis (DEGAM, AWMF 053-052, 2020; Gültigkeit 2025 abgelaufen, wird überarbeitet)',
    'Leitlinien des European Resuscitation Council 2025: Besondere Umstände und Erste Hilfe (ERC/GRC 2025)',
    'Leitlinie Hitzeerkrankungen der Wilderness Medical Society (WMS 2024, ergänzend)',
    'Leitlinie Erfrierungen der Wilderness Medical Society (WMS 2024, ergänzend)',
    'Stromunfall – pragmatischer Algorithmus einer deutschen Universitäts-Notaufnahme (2024; eine eigene AWMF-Leitlinie wurde nicht gefunden)'
  ],
  sources: ['Lehrbuch KP Medizin S. 92 und 294', 'Amboss-Zusammenfassung S. 325', '50 EKG-Fälle S. 191', 'Leitlinientexte zu Hitze, Reanimation und Erfrierung', 'Übersicht hitzekritischer Arzneimittel der Apothekerschaft (Mai 2026)', 'Hitzebericht des Robert Koch-Instituts (Sommer 2026)'],
  lecture: [
    { h: '1. Einführung', html: `<p>Juli, 36 °C, Dachwohnung im vierten Stock. Die Nachbarin findet eine 81-Jährige verwirrt im Bett, die Haut ist heiß und trocken. Was tun Sie zuerst: Blut abnehmen oder kühlen?</p>
<p>Kühlen. Beim Hitzschlag zählt jede Minute. Hitze, Kälte und Strom haben etwas gemeinsam: Außen sieht man wenig, innen drohen Herz, Gehirn und Muskeln zu versagen.</p>
<ul><li><b>Hitze:</b> Im Sommer 2026 starben in Deutschland nach Schätzung rund 16.000 Menschen durch Hitze, vor allem Hochbetagte.</li>
<li><b>Kälte:</b> trifft Obdachlose, Betrunkene, Gestürzte, Wintersportler.</li>
<li><b>Strom:</b> trifft Handwerker und Kinder.</li></ul>
<p class="kt"><b>Merke:</b> Hitzschlag: sofort kühlen. Unterkühlung: vorsichtig bewegen und wärmen. Strom: zuerst abschalten, dann EKG.</p>` },
    { h: '2. Grundlagen', html: `<p>Der Körper hält innen etwa 37 °C. Der Hypothalamus im Gehirn arbeitet wie ein Thermostat.</p>
<table><tr><th>Zu warm</th><th>Zu kalt</th></tr>
<tr><td>Hautgefäße werden weit und geben Wärme ab</td><td>Hautgefäße werden eng und halten Wärme</td></tr>
<tr><td>Schwitzen: Verdunstung kühlt</td><td>Muskelzittern macht Wärme</td></tr></table>
<p><b>Warum sind alte Menschen gefährdet?</b> Sie schwitzen weniger, haben weniger Durst, ein schwächeres Herz und nehmen Medikamente, die stören. Bei schwüler Luft verdunstet der Schweiß zudem schlecht.</p>
<p><b>Kerntemperatur</b> misst man rektal, in der Blase oder in der Speiseröhre (Ösophagus). Stirn und Achsel täuschen, weil die Haut anders warm ist als das Gehirn.</p>
<p class="kt"><b>Merke:</b> Bei Verdacht auf Hitzschlag oder Unterkühlung immer die Kerntemperatur messen, am einfachsten rektal. Für Kälte braucht man ein Thermometer, das niedrig genug misst.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Hitze: eine Treppe nach oben</b></p>
<table><tr><th>Bild</th><th>Was passiert?</th></tr>
<tr><td><b>Sonnenstich</b></td><td>Sonne auf den Kopf reizt die Hirnhäute; der Körper bleibt meist normal warm</td></tr>
<tr><td><b>Hitzekrampf</b></td><td>Salz- und Wasserverlust durch Schwitzen, Muskeln krampfen</td></tr>
<tr><td><b>Hitzeerschöpfung</b></td><td>Volumenmangel, Kreislauf schwach, Gehirn arbeitet noch</td></tr>
<tr><td><b>Hitzschlag</b></td><td>Regulation bricht zusammen, Kern meist über 40 °C, Gehirn gestört, Organe versagen</td></tr></table>
<p><b>Zwei Wege zum Hitzschlag:</b> <b>klassisch</b> bei Alten in Hitzewellen, oft mit trockener Haut; <b>durch Anstrengung</b> bei jungen Sportlern, oft noch schwitzend.</p>
<p><b>Kälte:</b> Alles wird langsamer: Herz, Atmung, Denken, Gerinnung. Gleichzeitig braucht das Gehirn weniger Sauerstoff. Deshalb kann ein eiskalter Mensch einen langen Stillstand überleben. Das Herz ist aber so reizbar, dass schon Umdrehen Kammerflimmern auslösen kann.</p>
<p><b>Strom</b> schadet auf drei Wegen:</p>
<ul><li><b>Herz:</b> Wechselstrom kann sofort Kammerflimmern auslösen, vor allem beim Weg von Hand zu Hand.</li>
<li><b>Muskel:</b> Die Hand krampft und kann nicht loslassen. Zerfallender Muskel setzt Kalium und Myoglobin frei.</li>
<li><b>Hitze:</b> Verbrennung in der Tiefe entlang von Nerven, Gefäßen und Knochen.</li></ul>
<p class="kt"><b>Merke:</b> Hitzeerschöpfung oder Hitzschlag? Das Gehirn entscheidet. Verwirrt, krampfend oder bewusstlos bei Hitze = Hitzschlag, auch wenn das Thermometer unter 40 °C zeigt.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Krankheit</th><th>Leitsymptome</th></tr>
<tr><td><b>Sonnenstich</b></td><td>roter heißer Kopf, Kopfschmerz, Übelkeit, steifer Nacken nach Sonne</td></tr>
<tr><td><b>Hitzekrampf</b></td><td>schmerzhafte Krämpfe in Waden oder Bauch nach Anstrengung</td></tr>
<tr><td><b>Hitzeerschöpfung</b></td><td>schwach, schwindlig, feuchte Haut, Puls schnell, Blutdruck niedrig, wach</td></tr>
<tr><td><b>Hitzschlag</b></td><td>verwirrt, Krampfanfall oder Koma, heiße Haut, trocken oder feucht</td></tr></table>
<p><b>Unterkühlung (Kern unter 35 °C):</b></p>
<table><tr><th>Stadium</th><th>Kern etwa</th><th>So finden Sie den Patienten</th></tr>
<tr><td><b>I leicht</b></td><td>35–32 °C</td><td>wach, zittert</td></tr>
<tr><td><b>II mittel</b></td><td>32–28 °C</td><td>schläfrig, zittert kaum noch</td></tr>
<tr><td><b>III schwer</b></td><td>28–24 °C</td><td>bewusstlos, Puls und Atmung noch da</td></tr>
<tr><td><b>IV</b></td><td>unter 24 °C</td><td>keine Lebenszeichen</td></tr></table>
<p><b>Erfrierung</b> trifft Finger, Zehen, Nase, Ohren: zuerst weiß, kalt, taub. Der Grad zeigt sich erst <b>nach dem Auftauen</b>: 1 Rötung, 2 klare Blasen, 3 blutige Blasen, 4 schwarz bis auf den Knochen.</p>
<p><b>Strom:</b> kleine Strommarken an Eintritt und Austritt, Herzstolpern, Muskelschmerz, Bewusstlosigkeit, Taubheit. Dazu Sturzverletzungen, wenn der Schlag vom Gerüst wirft.</p>
<p class="kt"><b>Merke:</b> Hört das Zittern auf, ohne dass dem Patienten warm ist, wird es gefährlich. Er hat keine Kraft mehr, selbst Wärme zu machen.</p>` },
    { h: '5. Anamnese', html: `<p>Oft kann der Patient nicht antworten. Fragen Sie Angehörige, Nachbarn und den Rettungsdienst.</p>
<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Wo wurde er gefunden? Wie warm oder kalt war es dort? Wie lange?“</td><td>klärt die Ursache</td></tr>
<tr><td>„Hat er Sport gemacht oder schwer gearbeitet?“</td><td>Hitzschlag durch Anstrengung</td></tr>
<tr><td>„Wie viel hat sie getrunken? Wann zuletzt Wasser gelassen?“</td><td>Volumenmangel</td></tr>
<tr><td>„Welche Medikamente? Alkohol oder Drogen?“</td><td>stören Schwitzen und Wärmehaushalt</td></tr>
<tr><td>„Hatte sie vorher schon Fieber, Husten oder Brennen beim Wasserlassen?“</td><td>spricht für Sepsis statt Hitze</td></tr>
<tr><td>„Welche Spannung? Steckdose oder Hochspannung?“</td><td>Grenze 1000 Volt</td></tr>
<tr><td>„Waren Sie bewusstlos? Sind Sie gestürzt?“</td><td>Risiko fürs Herz, Trauma</td></tr>
<tr><td>„Haben Sie Herzkrankheiten oder einen Schrittmacher?“</td><td>Überwachung nötig</td></tr>
<tr><td>„Ist es bei der Arbeit passiert?“</td><td>Arbeitsunfall, siehe dort</td></tr></table>
<p class="kt"><b>Merke:</b> Beim Stromunfall fünf Fragen: Spannung? Stromweg? Bewusstlos? Herzkrank? Gestürzt?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Eigenschutz.</b> Bei Strom: Fassen Sie niemanden an, bevor der Strom aus ist. Bei Hochspannung großen Abstand halten, bis Fachleute abgeschaltet und gesichert haben.</li>
<li><b>ABCDE</b> mit Blutzucker. Eine Unterzuckerung macht ebenfalls verwirrt.</li>
<li><b>Kerntemperatur</b> rektal.</li>
<li><b>Bewusstsein</b> (GCS), Pupillen, Halbseitenzeichen, Nackensteife.</li>
<li><b>Haut</b> am ganzen Körper: trocken oder feucht, Strommarken, Blasen, weiße Zehen, Druckstellen.</li>
<li><b>Muskeln:</b> hart, prall, schmerzhaft? Dann an ein Kompartmentsyndrom denken.</li></ol>
<p><b>Bei Unterkühlung anders:</b> Puls und Atmung bis zu <b>1 Minute</b> suchen, weil beides sehr langsam sein kann. Den Patienten flach lassen, nicht aufsetzen, Kleidung aufschneiden.</p>
<p class="kt"><b>Merke:</b> Unterkühlte waagerecht und sanft bewegen. Kreislauf bis zu 1 Minute prüfen, bevor Sie „kein Puls“ sagen.</p>` },
    { h: '7. Diagnostik', html: `<p>Die Diagnose ist klinisch. <b>Kühlen Sie zuerst, Labor läuft nebenher.</b></p>
<table><tr><th>Untersuchung</th><th>Was suchen Sie?</th></tr>
<tr><td><b>EKG</b></td><td>Strom: Rhythmus, ST-Strecke. Kälte: Bradykardie, Vorhofflimmern, J-Welle nach dem QRS</td></tr>
<tr><td><b>BGA mit Laktat</b></td><td>Azidose, schlechte Durchblutung, Kalium</td></tr>
<tr><td><b>Natrium, Kalium, Kreatinin</b></td><td>Wasser- und Salzverlust, Nierenversagen</td></tr>
<tr><td><b>CK, Myoglobin, Urin</b></td><td>Muskelzerfall; Urin dunkel, Streifen „Blut“ positiv ohne Erythrozyten</td></tr>
<tr><td><b>Leberwerte, Gerinnung, Thrombozyten</b></td><td>Organschaden, DIC beim Hitzschlag</td></tr>
<tr><td><b>Troponin</b></td><td>Herzschaden nach Strom</td></tr>
<tr><td><b>Blutkulturen, Röntgen Thorax</b></td><td>wenn eine Sepsis möglich ist</td></tr>
<tr><td><b>CT des Kopfes</b></td><td>bleibt er trotz Normaltemperatur bewusstlos, Sturz, Herdzeichen</td></tr></table>
<p><b>EKG-Überwachung nach Strom: wer braucht sie?</b> Jeder bekommt ein 12-Kanal-EKG. An den Monitor gehört, wer mindestens <b>einen</b> Punkt erfüllt:</p>
<ul><li>Hochspannung (über 1000 Volt) oder Blitz</li><li>Bewusstlosigkeit</li><li>EKG verändert</li><li>Herzkrankheit</li><li>Troponin erhöht</li></ul>
<p>Kein Punkt, keine Verletzung, keine Beschwerden: Der Patient darf nach Hause. Gibt es einen Punkt, überwacht man mindestens etwa 6 Stunden und misst Troponin erneut; die Literatur nennt 6–24 Stunden.</p>
<p class="kt"><b>Merke:</b> Steckdose (230 Volt), wach geblieben, herzgesund, normales EKG, keine Beschwerden: Entlassung ist sicher. 24 Stunden Monitor für alle ist überholt.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheit</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Hitzschlag</b></td><td>Hitze oder Anstrengung plus gestörtes Bewusstsein</td></tr>
<tr><td><b>Hitzeerschöpfung</b></td><td>wach, erholt sich schnell mit Kühle und Trinken</td></tr>
<tr><td><b>Sonnenstich</b></td><td>heißer Kopf, Körper normal warm, wach</td></tr>
<tr><td><b>Meningitis</b></td><td>Fieber und Nackensteife ohne Sonne, Lichtscheu, schwer krank</td></tr>
<tr><td><b>Sepsis</b></td><td>Infektquelle, Schüttelfrost; kann mit Hitze zusammen auftreten</td></tr>
<tr><td><b>Schwere Hyponatriämie</b></td><td>Sportler hat sehr viel Wasser getrunken, Temperatur kaum erhöht, krampft</td></tr>
<tr><td><b>Malignes neuroleptisches Syndrom</b></td><td>Neuroleptikum, Muskeln steif wie ein Bleirohr</td></tr>
<tr><td><b>Maligne Hyperthermie</b></td><td>während oder kurz nach Narkose</td></tr>
<tr><td><b>Thyreotoxische Krise</b></td><td>Überfunktion der Schilddrüse, Puls sehr schnell</td></tr></table>
<p>Bei Unterkühlung ohne Kälte fragen Sie: Warum? Mögliche Gründe sind Sepsis, Unterzuckerung, Hypothyreose, Alkohol, Schlaganfall oder ein Sturz mit langem Liegen.</p>
<p class="kt"><b>Merke:</b> Nackensteife plus Fieber ist eine Meningitis, bis das Gegenteil bewiesen ist. „Sonnenstich“ ist erst danach erlaubt.</p>` },
    { h: '9. Therapie', html: `<p><b>Hitzschlag: „Erst kühlen, dann transportieren“</b></p>
<ol><li>Raus aus der Hitze, Kleidung weg, 112, ABCDE.</li>
<li><b>Junger Sportler:</b> bis zum Hals in kaltes Wasser. <b>Alter Patient:</b> Haut mit Wasser besprühen und Ventilator an. Kühlpacks an Hals, Achseln und Leisten helfen zusätzlich, allein reichen sie nicht.</li>
<li><b>Ziel: Kern unter 39 °C</b>, dann aktive Kühlung stoppen. Sonst kippt er in die Unterkühlung. Ohne Kernmessung etwa 15 Minuten kühlen.</li>
<li>Kristalloide i.v., Erwachsene anfangs 1–2 Liter; bei Herzschwäche in kleinen Portionen.</li>
<li>Krampfanfall: Benzodiazepin.</li>
<li>Immer Klinik, meist Intensivstation.</li></ol>
<p><b>Kein Paracetamol, kein ASS.</b> Bei Fieber ist der Thermostat hochgestellt, das senken diese Mittel. Beim Hitzschlag ist er überfordert, sie nützen nichts und schaden Leber oder Gerinnung.</p>
<table><tr><th>Leichtere Formen</th><th>Behandlung</th></tr>
<tr><td>Sonnenstich</td><td>Schatten, Oberkörper hoch, Kopf und Nacken kühlen</td></tr>
<tr><td>Hitzekrampf</td><td>Pause, dehnen, Elektrolytlösung trinken</td></tr>
<tr><td>Hitzeerschöpfung</td><td>kühler Ort, Beine hoch, kühlen, trinken oder Infusion</td></tr></table>
<p><b>Unterkühlung:</b></p>
<table><tr><th>Stadium</th><th>Wärmen</th></tr>
<tr><td>I</td><td>nasse Kleidung weg, warme Decken, warme gezuckerte Getränke, bewegen erlaubt</td></tr>
<tr><td>II–III</td><td>flach lagern, EKG-Monitor, Warmluftdecke am Rumpf, Infusionen auf etwa 40–42 °C erwärmt</td></tr>
<tr><td>instabil oder IV</td><td>direkt in ein Zentrum mit Herz-Lungen-Maschine (ECMO)</td></tr></table>
<p><b>Erfrierung:</b> Wasserbad mit <b>37–39 °C</b>, etwa 15–60 Minuten, bis die Haut rot und weich ist. Das tut sehr weh: Schmerzmittel geben. Nicht reiben, nicht am Feuer wärmen. Nur auftauen, wenn es nicht wieder einfrieren kann.</p>
<p>Schwere Erfrierung gehört früh ins Zentrum: Dort kommen Lyse (bis 24 Stunden) oder Iloprost infrage. Tetanusschutz prüfen. Amputiert wird spät, wenn die Grenze klar ist.</p>
<p><b>Strom:</b> Strom aus, ABCDE, EKG, Wunden, Tetanus. Bei dunklem Urin oder hoher CK viel Flüssigkeit, Kalium kontrollieren. Urinziel und Zentrumskriterien stehen im Thema Verbrennung.</p>
<p class="kt"><b>Merke:</b> Hitzschlag: ganzen Körper kühlen bis unter 39 °C, keine Fiebermittel. Kühlen vor Transport.</p>
<p class="kt"><b>Merke:</b> Erfrierung: schnell auftauen bei 37–39 °C, nie reiben, nie wieder einfrieren lassen. Ist der Patient unterkühlt, zuerst den Rumpf wärmen.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage:</b> Bewusstseinsstörung mit extremer Temperatur ist sofort oder sehr dringend. Der Schockraum wird vorbereitet.</li>
<li><b>Sie</b> leiten die Kühlung an, die Pflege misst fortlaufend die Kerntemperatur und bilanziert Urin über Blasenkatheter.</li>
<li><b>Oberarzt und Intensivstation</b> rufen Sie bei Hitzschlag, Unterkühlung ab Stadium II und Hochspannung sofort an.</li>
<li><b>Dokumentieren:</b> Fundort, Temperaturen mit Uhrzeit, Kühlbeginn, Medikamente, Hergang, Strommarken mit Foto.</li>
<li><b>Entlassung:</b> Wer versorgt den Patienten? Ohne kühle Wohnung und Hilfe ruft man den Sozialdienst.</li></ol>
<p><b>Hitzeschutz: Medikamente vor dem Sommer prüfen</b></p>
<table><tr><th>Gruppe</th><th>Problem bei Hitze</th></tr>
<tr><td>Diuretika, SGLT2-Hemmer, Abführmittel</td><td>Wasser- und Salzverlust</td></tr>
<tr><td>ACE-Hemmer, andere Blutdruckmittel</td><td>Blutdruck fällt, Nierenversagen, weniger Durst</td></tr>
<tr><td>Anticholinergika, Amitriptylin, Neuroleptika</td><td>weniger Schwitzen, Regulation gestört</td></tr>
<tr><td>Lithium, Digitalis</td><td>Spiegel steigt bei Wassermangel</td></tr>
<tr><td>Opioidpflaster</td><td>warme Haut nimmt mehr auf: Atemdepression</td></tr>
<tr><td>Insulin</td><td>wirkt schneller: Unterzuckerung</td></tr></table>
<p><b>Dem Patienten sagen Sie:</b> „Trinken Sie über den Tag verteilt, auch ohne Durst. Lüften Sie nachts, dunkeln Sie tags ab. Setzen Sie keine Tabletten selbst ab, rufen Sie uns an.“ Bei Herz- oder Nierenschwäche legen Sie die Trinkmenge persönlich fest.</p>
<p class="kt"><b>Merke:</b> Hitzewelle bei alten Menschen: Medikamentenplan prüfen, Gewicht, Blutdruck, Natrium, Kalium und Kreatinin kontrollieren, Trinkmenge absprechen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Hitzschlag:</b> Hirnödem, Krampfanfälle, Muskelzerfall mit Nierenversagen, Leberversagen, DIC, Schock.</p>
<p><b>Unterkühlung hat zwei Fallen:</b></p>
<ul><li><b>Bergungstod:</b> Beim Aufrichten oder Herausziehen versackt Blut, das Herz flimmert. Deshalb waagerecht und sanft.</li>
<li><b>Afterdrop:</b> Kaltes Blut aus Armen und Beinen fließt zum Herzen, der Kern kühlt weiter ab. Deshalb zuerst den Rumpf wärmen, Beine nicht massieren.</li></ul>
<p><b>Kreislaufstillstand bei Kälte.</b> Grundlagen stehen im Thema Reanimation. Hier die Ausnahmen:</p>
<table><tr><th>Maßnahme</th><th>Bei Kern unter 30 °C</th></tr>
<tr><td>Defibrillation</td><td>höchstens 3 Schocks, weitere erst über 30 °C</td></tr>
<tr><td>Adrenalin</td><td>unter 30 °C keines; 1 mg, sobald 30 °C erreicht sind; bei 30–35 °C Abstand auf 6–10 Minuten verdoppeln</td></tr>
<tr><td>Ziel</td><td>unter laufender Reanimation ins ECMO-Zentrum</td></tr></table>
<p><b>Drohender Stillstand:</b> Kern unter 30 °C, Puls unter 45, systolisch unter 90 mmHg oder ventrikuläre Rhythmusstörung. Auch dann direkt ins ECMO-Zentrum.</p>
<p><b>Strom:</b> Kammerflimmern kommt meist sofort. Später drohen Hyperkaliämie, Nierenversagen, Kompartmentsyndrom und Nervenschäden.</p>
<p><b>Blitz:</b> Das Herz startet oft von selbst wieder, die Atmung bleibt gelähmt. Wer jetzt beatmet, rettet Leben. Bei mehreren Opfern deshalb zuerst zu den scheinbar Toten.</p>
<p class="kt"><b>Merke:</b> Niemand ist tot, bevor er warm und tot ist. Ausnahme: sichere Todeszeichen oder tödliche Verletzung.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>„Eine alte Dame wird bei 36 °C Außentemperatur verwirrt eingeliefert.“ Antworten Sie so:</p>
<ol><li><b>Sichern:</b> ABCDE, Blutzucker, Kerntemperatur</li><li><b>Verdacht:</b> klassischer Hitzschlag, daneben Sepsis und Schlaganfall</li><li><b>Handeln:</b> sofort kühlen bis unter 39 °C, Volumen</li><li><b>Suchen:</b> Elektrolyte, CK, Niere, Leber, Gerinnung, Infekt</li><li><b>Vorbeugen:</b> Medikamente, Trinken, Wohnung</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Geben Sie Paracetamol?“ → Nein, es wirkt beim Hitzschlag nicht.</li>
<li>„Trockene Haut ist Pflicht?“ → Nein, Sportler schwitzen oft noch.</li>
<li>„Kleine Strommarke, also harmlos?“ → Nein, der Schaden liegt in der Tiefe.</li>
<li>„Den Erfrorenen mit Schnee abreiben?“ → Nein, das zerstört Gewebe.</li></ul>
<p class="kt"><b>Merke:</b> Hitze und Kopf gestört = Hitzschlag = kühlen. Kälte = flach, sanft, Rumpf wärmen. Strom = Eigenschutz, EKG, Muskeln.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Notfallschema: Atemweg, Beatmung, Kreislauf, Neurologie, Entkleiden</dd><dt>ACE</dt><dd>Angiotensin-Converting-Enzym</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>CK</dt><dd>Creatinkinase</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DIC</dt><dd>disseminierte intravasale Gerinnung</dd><dt>ECMO</dt><dd>extrakorporale Membranoxygenierung</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>QRS</dt><dd>Kammerkomplex im EKG</dd><dt>SGLT2</dt><dd>Natrium-Glucose-Cotransporter 2 der Niere</dd></dl>` }
  ],
  summary: [
    { h: 'Hitzekrankheiten', points: [
      'Sonnenstich: isolierte Sonne auf den Kopf, heißer Kopf, Kopfschmerz, Nackensteife, Körper meist normal warm – Meningitis ausschließen',
      'Hitzekrampf: Muskelkrämpfe durch Salz- und Wasserverlust; Hitzeerschöpfung: Kreislaufschwäche, Kern unter 40 °C, keine schwere Bewusstseinsstörung',
      'Hitzschlag: Kern meist über 40 °C plus Störung des Gehirns; klassisch (alt, Haut oft trocken) oder durch Anstrengung (jung, Haut oft feucht)',
      'Im Zweifel auch bei Kern unter 40 °C als Hitzschlag behandeln'
    ] },
    { h: 'Hitzschlag: Therapie', points: [
      'Sofort ganzen Körper kühlen, vor dem Transport: Sportler Kaltwasserbad, Ältere Besprühen plus Ventilator, Kühlpacks nur zusätzlich',
      'Ziel: Kern unter 39 °C, dann aktive Kühlung stoppen; ohne Messung etwa 15 Minuten',
      'Kristalloide i.v., Benzodiazepin bei Krampf, Überwachung stationär; keine Antipyretika, kein Dantrolen',
      'Komplikationen: Hirnödem, Rhabdomyolyse, Nieren- und Leberversagen, DIC'
    ] },
    { h: 'Unterkühlung', points: [
      'Kern unter 35 °C; Stadium I 35–32 °C (wach, zittert), II 32–28 °C (schläfrig), III 28–24 °C (bewusstlos), IV unter 24 °C (keine Lebenszeichen)',
      'Flach und sanft bewegen (Bergungstod), Rumpf zuerst wärmen (Afterdrop), EKG: Bradykardie, J-Welle',
      'Lebenszeichen bis zu 1 Minute prüfen; bei Kern unter 30 °C höchstens 3 Schocks und kein Adrenalin, dann wärmen',
      'Direkt ins ECMO-Zentrum: Stillstand, Kern unter 30 °C, Puls unter 45/min, systolisch unter 90 mmHg, ventrikuläre Arrhythmie'
    ] },
    { h: 'Erfrierung', points: [
      'Grad 1 Rötung, 2 klare Blasen, 3 blutige Blasen, 4 Nekrose aller Schichten; Grad erst nach dem Auftauen beurteilbar',
      'Wasserbad 37–39 °C für etwa 15–60 Minuten, Schmerzmittel, Tetanusschutz; nicht reiben, erneutes Einfrieren verhindern',
      'Schwer: Zentrum, Lyse innerhalb von 24 Stunden oder Iloprost innerhalb von etwa 48–72 Stunden; Amputation erst nach Demarkierung'
    ] },
    { h: 'Stromunfall', points: [
      'Eigenschutz: Strom aus, bei Hochspannung (über 1000 Volt) Abstand, bis Fachleute gesichert haben',
      'Jeder bekommt ein 12-Kanal-EKG; Monitor bei Hochspannung/Blitz, Bewusstlosigkeit, EKG-Veränderung, Herzkrankheit oder erhöhtem Troponin',
      'Niedriges Risiko ohne Beschwerden: Entlassung; hohes Risiko: mindestens etwa 6 Stunden Monitor, Troponin wiederholen',
      'CK, Myoglobin, Kalium, Kreatinin; Kompartmentsyndrom und Sturzverletzungen suchen'
    ] },
    { h: 'Hitzeschutz im Alter', points: [
      'Riskante Medikamente: Diuretika, ACE-Hemmer, SGLT2-Hemmer, Anticholinergika, trizyklische Antidepressiva, Neuroleptika, Lithium, Opioidpflaster',
      'Medikamentenplan vor dem Sommer prüfen; Gewicht, Blutdruck, Elektrolyte und Kreatinin kontrollieren; nichts eigenmächtig absetzen',
      'Trinken über den Tag verteilt, bei Herz- oder Nierenschwäche nach Absprache; Wohnung nachts lüften, tags abdunkeln'
    ] }
  ],
  updates: [
    { text: 'Früher wurde nach jedem Stromunfall 24 Stunden am Monitor überwacht. Heute entscheidet das Risiko: Mit normalem EKG und ohne Risikofaktor ist die Entlassung sicher.', ref: 'Algorithmus Stromunfall, Notfall + Rettungsmedizin (2024)' },
    { text: 'Kühlziel beim Hitzschlag: Die Leitlinien nennen leicht verschiedene Werte. Der Rettungsrat (ERC 2025) kühlt bis unter 39 °C, die Hausärzte (DEGAM 2020) bis 39–38,5 °C, die Bergmedizin (WMS 2024) bis 38,3–38,8 °C.', ref: 'ERC 2025, DEGAM 2020, WMS 2024' },
    { text: 'Die Hausärzte-Leitlinie von 2020 bevorzugt Leitungswasser statt Eiswasser und bei Älteren Besprühen mit Luftstrom. ERC 2025 und WMS 2024 bevorzugen das schnellste Verfahren, also das Kaltwasserbad. Am wichtigsten ist, sofort zu beginnen.', ref: 'DEGAM 2020, ERC 2025' },
    { text: 'Iloprost ist in den USA seit 2024 gegen schwere Erfrierungen zugelassen. In Deutschland wird es dafür außerhalb der Zulassung eingesetzt.', ref: 'FDA 2024, WMS 2024' }
  ],
  bilder: [
    {titel: "Kerntemperatur: zu kalt und zu heiß", abschnitt: "3. Krankheitsverständnis", text: "Links stehen die Stadien der Unterkühlung: Mit sinkender Temperatur hört erst das Zittern auf, dann schwindet das Bewusstsein, dann steht der Kreislauf. Rechts beginnt der Hitzschlag bei etwa 40 °C zusammen mit einer Bewusstseinsstörung. Die Grenzen sind Richtwerte; entscheidend ist, wie es dem Patienten geht.", svg: "<svg viewBox=\"0 0 660 312\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fbad\" x=\"40\" y=\"60\" width=\"98\" height=\"60\"/><path class=\"ln thin\" d=\"M40 60 h98 v60 h-98 Z\"/><text x=\"89\" y=\"96\" text-anchor=\"middle\" class=\"sm b tbad\">IV</text><text x=\"89\" y=\"142\" text-anchor=\"middle\" class=\"sm\">kein Kreislauf</text><rect class=\"fbad\" x=\"138\" y=\"60\" width=\"98\" height=\"60\"/><path class=\"ln thin\" d=\"M138 60 h98 v60 h-98 Z\"/><text x=\"187\" y=\"96\" text-anchor=\"middle\" class=\"sm b tbad\">III</text><text x=\"187\" y=\"164\" text-anchor=\"middle\" class=\"sm\">bewusstlos</text><rect class=\"fwarn\" x=\"236\" y=\"60\" width=\"98\" height=\"60\"/><path class=\"ln thin\" d=\"M236 60 h98 v60 h-98 Z\"/><text x=\"285\" y=\"96\" text-anchor=\"middle\" class=\"sm b twarn\">II</text><text x=\"285\" y=\"142\" text-anchor=\"middle\" class=\"sm\">schläfrig</text><rect class=\"fa\" x=\"334\" y=\"60\" width=\"74\" height=\"60\"/><path class=\"ln thin\" d=\"M334 60 h74 v60 h-74 Z\"/><text x=\"371\" y=\"96\" text-anchor=\"middle\" class=\"sm b tac\">I</text><text x=\"371\" y=\"164\" text-anchor=\"middle\" class=\"sm\">zittert, wach</text><rect class=\"fok\" x=\"408\" y=\"60\" width=\"74\" height=\"60\"/><path class=\"ln thin\" d=\"M408 60 h74 v60 h-74 Z\"/><text x=\"444\" y=\"96\" text-anchor=\"middle\" class=\"sm b tok\">normal</text><rect class=\"fwarn\" x=\"481\" y=\"60\" width=\"49\" height=\"60\"/><path class=\"ln thin\" d=\"M481 60 h49 v60 h-49 Z\"/><text x=\"506\" y=\"86\" text-anchor=\"middle\" class=\"sm b twarn\">Hitze-</text><text x=\"506\" y=\"106\" text-anchor=\"middle\" class=\"sm b twarn\">ersch.</text><rect class=\"fbad\" x=\"530\" y=\"60\" width=\"98\" height=\"60\"/><path class=\"ln thin\" d=\"M530 60 h98 v60 h-98 Z\"/><text x=\"579\" y=\"96\" text-anchor=\"middle\" class=\"sm b tbad\">Hitzschlag</text><text x=\"224\" y=\"44\" text-anchor=\"middle\" class=\"b tac\">Unterkühlung (Stadien)</text><text x=\"559\" y=\"44\" text-anchor=\"middle\" class=\"b tbad\">Überwärmung</text><path class=\"ln\" d=\"M40 190 H628\"/><path class=\"ln\" d=\"M40 190 v6\"/><text x=\"40\" y=\"209\" text-anchor=\"middle\" class=\"sm\">20</text><path class=\"ln\" d=\"M138 190 v6\"/><text x=\"138\" y=\"209\" text-anchor=\"middle\" class=\"sm\">24</text><path class=\"ln\" d=\"M236 190 v6\"/><text x=\"236\" y=\"209\" text-anchor=\"middle\" class=\"sm\">28</text><path class=\"ln\" d=\"M334 190 v6\"/><text x=\"334\" y=\"209\" text-anchor=\"middle\" class=\"sm\">32</text><path class=\"ln\" d=\"M408 190 v6\"/><text x=\"408\" y=\"209\" text-anchor=\"middle\" class=\"sm\">35</text><path class=\"ln\" d=\"M481 190 v6\"/><text x=\"481\" y=\"209\" text-anchor=\"middle\" class=\"sm\">38</text><path class=\"ln\" d=\"M530 190 v6\"/><text x=\"530\" y=\"209\" text-anchor=\"middle\" class=\"sm\">40</text><path class=\"ln\" d=\"M628 190 v6\"/><text x=\"628\" y=\"209\" text-anchor=\"middle\" class=\"sm\">44</text><text x=\"334\" y=\"225\" text-anchor=\"middle\" class=\"sm tmut\">Körperkerntemperatur in °C</text><rect class=\"fa\" x=\"40\" y=\"240\" width=\"285\" height=\"62\"/><path class=\"ac\" d=\"M40 240 h285 v62 h-285 Z\"/><text x=\"182\" y=\"264\" text-anchor=\"middle\" class=\"b tac\">waagerecht, wenig bewegen</text><text x=\"182\" y=\"286\" text-anchor=\"middle\" class=\"sm\">Gefahr: Kammerflimmern</text><rect class=\"fbad\" x=\"343\" y=\"240\" width=\"285\" height=\"62\"/><path class=\"bad\" d=\"M343 240 h285 v62 h-285 Z\"/><text x=\"485\" y=\"264\" text-anchor=\"middle\" class=\"b tbad\">sofort kühlen, Ziel unter 39 °C</text><text x=\"485\" y=\"286\" text-anchor=\"middle\" class=\"sm\">Zeichen: Verwirrtheit, Krampf, Koma</text></svg>"}
  ],
  notes: {
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Beatmung, Kreislauf, Neurologie, Entkleiden mit Schutz vor Auskühlung. Was zuerst tötet, wird zuerst behandelt.',
    'ACE-Hemmer': 'Blutdruckmittel wie Ramipril. Bei Hitze und Wassermangel droht zu niedriger Blutdruck und ein Nierenversagen, außerdem kann das Durstgefühl abnehmen.',
    'ASS': 'Acetylsalicylsäure. Beim Hitzschlag nutzlos und schädlich, weil sie die Blutungsneigung verstärkt.',
    'BGA': 'Blutgasanalyse: zeigt in wenigen Minuten Säure-Basen-Haushalt, Laktat, Kalium und Blutzucker.',
    'CK': 'Creatinkinase, ein Muskelenzym. Sehr hohe Werte zeigen Muskelzerfall, z. B. nach Hitzschlag, Strom oder langem Liegen.',
    'CT': 'Computertomographie: Schichtbilder mit Röntgenstrahlen, hier zur Suche nach Blutung oder Hirnödem.',
    'DIC': 'Disseminierte intravasale Gerinnung: Überall entstehen kleine Gerinnsel, Gerinnungsstoffe werden verbraucht, danach blutet der Patient. Labor: Thrombozyten niedrig, D-Dimere hoch.',
    'ECMO': 'Maschine, die Blut außerhalb des Körpers mit Sauerstoff versorgt, wärmt und zurückpumpt. Sie ersetzt Herz und Lunge, bis der Patient warm ist.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Aktivität des Herzens auf. Nach jedem Stromunfall Pflicht.',
    'GCS': 'Glasgow Coma Scale: Punktwert für das Bewusstsein aus Augenöffnen, Sprache und Bewegung, von 3 (tiefes Koma) bis 15 (wach).',
    '12-Kanal-EKG': 'Vollständiges EKG mit sechs Extremitäten- und sechs Brustwandableitungen. Ein Monitor zeigt nur ein bis drei Ableitungen und ersetzt es nicht.',
    'QRS': 'Kammerkomplex im EKG. Direkt dahinter kann bei Unterkühlung eine kleine Extrawelle stehen, die J-Welle.',
    'ST-Strecke': 'Abschnitt im EKG nach dem Kammerkomplex. Hebung oder Senkung kann nach Strom auf einen Herzmuskelschaden hinweisen.',
    'SGLT2': 'Transporter in der Niere, der Zucker zurückholt. Hemmt man ihn, gehen Zucker und Wasser mit dem Urin verloren. Bei Hitze droht Austrocknung.',
    'Hypothalamus': 'Teil des Zwischenhirns. Er vergleicht die Bluttemperatur mit dem Sollwert und steuert Schwitzen, Hautdurchblutung und Zittern.',
    'Kerntemperatur': 'Temperatur im Körperinneren, also von Herz, Gehirn und Leber. Man misst sie rektal, in der Blase oder in der Speiseröhre.',
    'Hitzeerschöpfung': 'Kreislaufschwäche durch Wasser- und Salzverlust. Der Patient ist wach und erholt sich in kühler Umgebung schnell. Tut er das nicht, ist es ein Hitzschlag.',
    'Sonnenstich': 'Reizung der Hirnhäute durch Sonne auf den ungeschützten Kopf. Trifft oft Kleinkinder und Menschen mit wenig Haaren.',
    'J-Welle': 'Auch Osborn-Welle: kleine Zacke am Ende des Kammerkomplexes. Typisch für Unterkühlung, verschwindet beim Erwärmen.',
    'Bergungstod': 'Plötzlicher Stillstand bei oder kurz nach der Rettung eines Unterkühlten. Auslöser sind Aufrichten, Bewegung und der Rückstrom kalten Blutes.',
    'Afterdrop': 'Die Kerntemperatur sinkt noch, obwohl die Rettung schon läuft, weil kaltes Blut aus Armen und Beinen zurückfließt.',
    'Myoglobin': 'Muskelfarbstoff. Nach Muskelzerfall färbt er den Urin braun und verstopft die Nierenkanälchen.',
    'Rhabdomyolyse': 'Zerfall von Skelettmuskel. Gefahr durch Kalium (Herz) und Myoglobin (Niere). Mehr dazu in den Themen Kompartmentsyndrom und Akutes Nierenversagen.',
    'Kompartmentsyndrom': 'Der Muskel schwillt in seiner festen Hülle, bis kein Blut mehr hineinkommt. Zeichen: extremer Schmerz, vor allem beim Dehnen. Notoperation nötig.',
    'Strommarken': 'Kleine, harte, graue oder verkohlte Stellen, an denen der Strom in den Körper eintrat oder ihn verließ. Ihre Größe sagt nichts über den Schaden in der Tiefe.',
    'Hochspannung': 'Mehr als 1000 Volt Wechselspannung, z. B. Bahnoberleitung oder Überlandleitung. Der Strom kann durch die Luft überspringen, ohne dass man etwas berührt.',
    'Malignes neuroleptisches Syndrom': 'Seltene, lebensgefährliche Nebenwirkung von Neuroleptika: Fieber, steife Muskeln, Bewusstseinsstörung, hohe CK.',
    'Maligne Hyperthermie': 'Erbliche Stoffwechselentgleisung des Muskels durch Narkosegase oder Succinylcholin. Hier hilft Dantrolen, siehe Thema Anästhesie.',
    'Iloprost': 'Gefäßerweiterndes Medikament als Infusion. Es verbessert die Durchblutung erfrorener Finger und Zehen; Blutdruckabfall möglich.',
    'Kristalloide': 'Salzlösungen als Infusion, z. B. Vollelektrolytlösung oder 0,9 % Natriumchlorid.',
    'Anticholinergika': 'Mittel, die Acetylcholin blockieren, z. B. gegen Reizblase. Sie hemmen das Schwitzen, der Körper kann sich nicht kühlen.',
    'Dantrolen': 'Löst den Muskelkrampf bei maligner Hyperthermie. Beim Hitzschlag ohne belegten Nutzen.',
    'Demarkierung': 'Die Grenze zwischen totem und lebendem Gewebe wird sichtbar. Das dauert nach Erfrierung Wochen.',
    'Triage': 'Ersteinschätzung in der Notaufnahme, meist durch Pflegekräfte: Wer muss sofort behandelt werden, wer kann warten?'
  },
  flashcards: [
    { q: 'Was unterscheidet den Hitzschlag von der Hitzeerschöpfung?', a: 'Die Störung des Gehirns (Verwirrtheit, Krampf, Koma), meist mit Kerntemperatur über 40 °C.' },
    { q: 'Welche Maßnahme ist beim Hitzschlag am wichtigsten?', a: 'Sofort den ganzen Körper kühlen, noch vor dem Transport.' },
    { q: 'Bis zu welcher Kerntemperatur kühlen Sie beim Hitzschlag?', a: 'Bis unter 39 °C, dann aktive Kühlung stoppen, um keine Unterkühlung auszulösen.' },
    { q: 'Warum helfen Paracetamol und ASS beim Hitzschlag nicht?', a: 'Der Sollwert im Hypothalamus ist nicht verstellt wie beim Fieber. Die Mittel nützen nichts und können Leber und Gerinnung schaden.' },
    { q: 'Wie kühlen Sie einen jungen Sportler, wie eine alte Patientin mit Hitzschlag?', a: 'Sportler: Kaltwasserbad bis zum Hals. Ältere: mit Wasser besprühen und Ventilator.' },
    { q: 'Woran erkennen Sie einen Sonnenstich?', a: 'Heißer roter Kopf, Kopfschmerz, Übelkeit und Nackensteife nach Sonne, Körpertemperatur meist normal. Meningitis ausschließen.' },
    { q: 'Ab welcher Kerntemperatur spricht man von Unterkühlung?', a: 'Unter 35 °C.' },
    { q: 'Was zeigt an, dass eine Unterkühlung gefährlich wird?', a: 'Das Zittern hört auf und der Patient wird schläfrig (Stadium II, etwa 32–28 °C).' },
    { q: 'Was ist der Bergungstod bei Unterkühlung, und wie verhindern Sie ihn?', a: 'Kreislaufstillstand bei der Rettung eines Unterkühlten. Waagerecht lagern, sanft bewegen, Rumpf zuerst wärmen.' },
    { q: 'Welche EKG-Zeichen passen zur Unterkühlung?', a: 'Bradykardie, Vorhofflimmern und die J-Welle (Osborn-Welle) nach dem QRS.' },
    { q: 'Wie lange suchen Sie beim bewusstlosen Unterkühlten nach Lebenszeichen?', a: 'Bis zu 1 Minute, weil Puls und Atmung sehr langsam sein können.' },
    { q: 'Kammerflimmern bei 27 °C Kerntemperatur: Wie oft schocken Sie?', a: 'Höchstens 3-mal, weitere Schocks erst über 30 °C. Weiter drücken und ins ECMO-Zentrum.' },
    { q: 'Wie tauen Sie eine Erfrierung auf?', a: 'Wasserbad mit 37–39 °C, etwa 15–60 Minuten, mit Schmerzmittel. Nicht reiben, nicht wieder einfrieren lassen.' },
    { q: 'Warum beurteilt man den Grad einer Erfrierung erst nach dem Auftauen?', a: 'Gefroren sieht alles weiß und taub aus. Erst danach zeigen sich Rötung, klare oder blutige Blasen oder Nekrose.' },
    { q: 'Was ist beim Stromunfall der allererste Schritt?', a: 'Eigenschutz: Strom abschalten. Bei Hochspannung Abstand, bis Fachleute gesichert haben.' },
    { q: 'Wer braucht nach einem Stromunfall eine EKG-Überwachung?', a: 'Hochspannung oder Blitz, Bewusstlosigkeit, EKG-Veränderung, Herzkrankheit oder erhöhtes Troponin.' },
    { q: 'Warum ist eine kleine Strommarke nach einem Stromunfall kein Zeichen für eine harmlose Verletzung?', a: 'Der Strom verbrennt Muskeln, Nerven und Gefäße in der Tiefe. Die Haut zeigt das Ausmaß nicht.' },
    { q: 'Mehrere Menschen vom Blitz getroffen: Wem helfen Sie zuerst?', a: 'Den scheinbar Toten, denn oft ist nur die Atmung gelähmt. Beatmung kann sie retten.' },
    { q: 'Welche Medikamente erhöhen bei einer Hitzewelle das Gesundheitsrisiko?', a: 'Diuretika, ACE-Hemmer, SGLT2-Hemmer, Anticholinergika, Neuroleptika, trizyklische Antidepressiva, Lithium, Opioidpflaster.' },
    { q: 'Ein Marathonläufer krampft, Temperatur 38 °C, er hat 6 Liter Wasser getrunken. Welcher Verdacht?', a: 'Schwere Hyponatriämie. Sofort Natrium messen.' }
  ],
  pruefung: [
    { q: 'Eine 81-Jährige wird bei 36 °C Außentemperatur verwirrt aus ihrer Wohnung gebracht. Wie gehen Sie vor?', a: 'Ich gehe nach ABCDE vor und messe sofort Blutzucker und rektale Kerntemperatur. Bei Hitze und Bewusstseinsstörung gehe ich von einem klassischen Hitzschlag aus. Ich warte nicht auf das Labor, sondern beginne sofort zu kühlen: Kleidung weg, Haut besprühen, Ventilator, dazu Kühlpacks. Ziel ist eine Kerntemperatur unter 39 °C. Parallel gebe ich vorsichtig Kristalloide und bestimme Elektrolyte, Nieren- und Leberwerte, CK, Gerinnung und Blutgase. Eine Sepsis und einen Schlaganfall schließe ich aus. Ich rufe den Oberarzt und melde die Patientin auf der Intensivstation an.' },
    { q: 'Was ist der Unterschied zwischen Fieber und Hitzschlag, und warum ist das für die Therapie wichtig?', a: 'Beim Fieber stellen Botenstoffe den Sollwert im Hypothalamus höher. Der Körper heizt absichtlich, und Paracetamol senkt den Sollwert wieder. Beim Hitzschlag ist der Sollwert normal, aber der Körper kann die Wärme nicht mehr abgeben. Fiebersenkende Mittel haben dort keinen Angriffspunkt und können schaden. Deshalb hilft nur Kühlung von außen. Ich kühle, bis die Kerntemperatur unter 39 °C liegt.' },
    { q: 'Ein Betrunkener liegt im Januar bewusstlos im Park, Kerntemperatur 27 °C, Puls 38. Was tun Sie?', a: 'Das ist eine schwere Unterkühlung, Stadium III. Ich lagere den Patienten waagerecht und bewege ihn so wenig wie möglich, weil sonst Kammerflimmern droht. Nasse Kleidung schneide ich auf, decke ihn warm zu und schließe einen EKG-Monitor an. Ich messe den Blutzucker und suche nach Kopfverletzung und Vergiftung. Gewärmt wird zuerst der Rumpf, zum Beispiel mit Warmluft, dazu erwärmte Infusionen. Kerntemperatur unter 30 °C und Puls unter 45 bedeuten einen drohenden Stillstand. Deshalb organisiere ich mit dem Oberarzt die direkte Verlegung in ein ECMO-Zentrum.' },
    { q: 'Ein Elektriker bekommt einen Schlag aus der Steckdose. Er war nie bewusstlos und hat keine Beschwerden. Muss er in der Klinik bleiben?', a: 'Nicht unbedingt. Ich frage nach Spannung, Stromweg, Bewusstlosigkeit, Sturz und Herzkrankheiten. Ich untersuche ihn vollständig, suche Strommarken und schreibe ein 12-Kanal-EKG, Troponin kann ich zusätzlich bestimmen. Bei 230 Volt, normalem EKG, ohne Bewusstlosigkeit und ohne Herzkrankheit ist das Risiko gering, und er darf nach Hause. Bei Hochspannung, Bewusstlosigkeit, auffälligem EKG, Herzkrankheit oder erhöhtem Troponin würde ich ihn mindestens sechs Stunden am Monitor überwachen. Weil es bei der Arbeit passiert ist, stelle ich ihn dem Durchgangsarzt vor.' },
    { q: 'Wie behandeln Sie erfrorene Zehen?', a: 'Zuerst schließe ich eine allgemeine Unterkühlung aus, denn dann muss zuerst der Rumpf gewärmt werden. Die Zehen taue ich im Wasserbad bei 37 bis 39 °C auf, bis sie rot und weich sind. Das ist sehr schmerzhaft, also gebe ich vorher Schmerzmittel. Ich reibe nicht und achte darauf, dass das Gewebe nicht wieder einfriert. Danach lagere ich die Füße hoch, verbinde sie locker steril und prüfe den Tetanusschutz. Bei blutigen Blasen oder fehlender Durchblutung rufe ich früh ein Zentrum an, weil eine Lyse nur in den ersten 24 Stunden sinnvoll ist. Über eine Amputation entscheidet man erst nach Wochen.' },
    { q: 'Wie beraten Sie einen 78-Jährigen mit Herzschwäche vor einer Hitzewelle?', a: 'Ich gehe seinen Medikamentenplan durch, besonders Diuretikum, ACE-Hemmer und SGLT2-Hemmer. Wir legen eine persönliche Trinkmenge fest, denn zu wenig schadet der Niere und zu viel dem Herzen. Er soll sich täglich wiegen und den Blutdruck messen. Ich kontrolliere Natrium, Kalium und Kreatinin. Ich rate, nachts zu lüften, tags abzudunkeln und Anstrengung in der Mittagshitze zu meiden. Bei Schwindel, Verwirrtheit, wenig Urin oder schnellem Gewichtsverlust soll er anrufen, aber keine Tabletten selbst absetzen. Ich frage auch, wer täglich nach ihm sieht.' }
  ],
  mcqs: [
    { q: 'Ein 24-jähriger Läufer bricht bei Kilometer 18 zusammen, ist verwirrt, schwitzt stark, Kerntemperatur 41,2 °C. Was ist richtig?', options: ['Kein Hitzschlag, weil die Haut feucht ist', 'Sofort bis zum Hals in kaltes Wasser, dann Transport', 'Paracetamol i.v. und rasch in die Klinik', 'Warme Decke gegen Kältezittern'], answer: 1, explain: 'A falsch: Beim Hitzschlag durch Anstrengung schwitzen viele noch. B richtig: Je schneller der Kern unter 39 °C fällt, desto besser die Überlebenschance; darum kühlen vor Transport. C falsch: Fiebermittel wirken hier nicht, die Fahrt ohne Kühlung kostet Zeit. D falsch: Das hält die Wärme im Körper. Merkhilfe: Erst kühlen, dann fahren.' },
    { q: 'Bei einem Patienten mit Hitzschlag zeigt die rektale Sonde nach dem Kühlen 38,8 °C. Was tun Sie?', options: ['Weiter aktiv kühlen bis 36 °C', 'Dantrolen geben', 'Den Patienten entlassen', 'Aktive Kühlung stoppen, Temperatur weiter messen, stationär überwachen'], answer: 3, explain: 'A falsch: Der Kern sinkt nach, es droht Unterkühlung. B falsch: Dantrolen gehört zur malignen Hyperthermie, beim Hitzschlag ist kein Nutzen belegt. C falsch: Niere, Leber, Muskel und Gerinnung können Stunden später versagen. D richtig: Ziel unter 39 °C ist erreicht. Merkhilfe: Bei 39 den Hahn zudrehen.' },
    { q: 'Eine Wanderin wird nach einer Nacht im Schnee gefunden: schläfrig, zittert nicht, Kerntemperatur 30,5 °C. Was ist falsch und gefährlich?', options: ['Sie aufstehen und zum Hubschrauber laufen lassen', 'Waagerecht lagern', 'EKG-Monitor anschließen', 'Zuerst den Rumpf wärmen'], answer: 0, explain: 'A ist die gefährliche Maßnahme und damit die gesuchte Antwort: Aufrichten und Bewegung können den Bergungstod auslösen. B ist richtig, weil der Kreislauf stabil bleibt. C ist richtig, weil Rhythmusstörungen drohen. D ist richtig, weil sonst kaltes Blut aus den Beinen zum Herzen strömt. Merkhilfe: Unterkühlte wie ein rohes Ei behandeln.' },
    { q: 'Unterkühlter Patient, Kerntemperatur 26 °C, Kammerflimmern, drei Schocks ohne Erfolg. Wie geht es weiter?', options: ['Alle 2 Minuten weiter schocken', 'Tod feststellen, weil die Pupillen weit sind', 'Weiter reanimieren, wärmen, Transport ins ECMO-Zentrum, nächster Schock über 30 °C', 'Adrenalin jede Minute geben'], answer: 2, explain: 'A falsch: Ein kaltes Herz lässt sich kaum defibrillieren. B falsch: Weite Pupillen sind bei Kälte kein sicheres Todeszeichen. C richtig: Kälte schützt das Gehirn, die ECMO wärmt und ersetzt den Kreislauf. D falsch: Unter 30 °C wird Adrenalin kaum abgebaut und sammelt sich an, deshalb keines. Merkhilfe: Drei Schocks, dann erst wärmen.' },
    { q: 'Welcher Patient darf nach einem Stromunfall ohne Monitorüberwachung nach Hause?', options: ['Bahnarbeiter nach Kontakt mit der Oberleitung', 'Koch nach Schlag am Herd (230 Volt), beschwerdefrei, EKG normal, herzgesund', 'Rentnerin mit früherem Herzinfarkt nach Schlag am Bügeleisen', 'Kind nach Griff in die Steckdose mit kurzer Bewusstlosigkeit'], answer: 1, explain: 'A falsch: Hochspannung bedeutet tiefe Schäden und Herzrisiko. B richtig: kein Risikopunkt erfüllt. C falsch: Eine Herzkrankheit verlangt Überwachung. D falsch: Die Bewusstlosigkeit kann eine kurze Rhythmusstörung gewesen sein. Merkhilfe: Volt, Wach, Welle, Vorerkrankung. Ist alles gut, darf er heim.' },
    { q: 'Nach einem Hochspannungsunfall hat ein Patient nur zwei kleine Strommarken. Der Urin ist braun, der Teststreifen zeigt „Blut“, im Mikroskop fehlen Erythrozyten. Was bedeutet das?', options: ['Harnwegsinfekt durch den Blasenkatheter', 'Normaler, konzentrierter Urin', 'Nierenstein', 'Myoglobin durch Muskelzerfall: Kalium und CK prüfen, viel Flüssigkeit, Extremitäten kontrollieren'], answer: 3, explain: 'A falsch: Dort fände man Leukozyten und Bakterien. B falsch: Konzentrierter Urin macht den Streifen nicht blutpositiv. C falsch: Beim Stein sieht man Erythrozyten. D richtig: Der Strom hat Muskel in der Tiefe zerstört; Kalium bedroht das Herz, Myoglobin die Niere, die Schwellung das Bein. Merkhilfe: Blut ohne Blutkörperchen = Muskel.' },
    { q: 'Eine 79-Jährige nimmt Furosemid, Ramipril, Amitriptylin und ein Fentanylpflaster. Eine Hitzewelle ist angekündigt. Was ist am besten?', options: ['Alle Medikamente sofort absetzen lassen', 'Medikamente prüfen, Trinkmenge und Gewicht absprechen, Nierenwerte und Elektrolyte kontrollieren, Pflaster vor Wärme schützen', 'Nichts ändern, Hitze betrifft nur Sportler', 'Vorsorglich Paracetamol gegen Überwärmung geben'], answer: 1, explain: 'A falsch: Abruptes Absetzen kann Herzschwäche und Entzug auslösen. B richtig: Diuretikum und ACE-Hemmer bedrohen Kreislauf und Niere, Amitriptylin hemmt das Schwitzen, Wärme beschleunigt die Aufnahme aus dem Pflaster. C falsch: Die meisten Hitzetoten sind alt. D falsch: Es schützt nicht vor Überwärmung. Merkhilfe: Vor dem Sommer den Plan prüfen.' }
  ],
  fall: {
    titel: 'Verwirrt in der Dachwohnung',
    grund: 'Frau M., 81 Jahre, wird im Juli bei 36 °C Außentemperatur vom Rettungsdienst verwirrt in die Notaufnahme gebracht.',
    anamnese: 'Frau M. kann nicht zusammenhängend antworten. Die Nachbarin ist mitgekommen. „Wann haben Sie sie zuletzt gesund gesehen?“ – „Vorgestern, da war sie nur sehr müde.“ „Wie war es in der Wohnung?“ – „Unerträglich heiß, die Fenster waren zu.“ „Hatte sie Fieber, Husten oder Schmerzen?“ – „Davon hat sie nichts gesagt.“ „Hat sie getrunken?“ – „Auf dem Tisch stand ein volles Glas.“ Auf dem Medikamentenplan stehen Ramipril, Hydrochlorothiazid und Amitriptylin zur Nacht. Vorbekannt: Bluthochdruck, Nervenschmerzen. Sie lebt allein.',
    befunde: 'Rektale Kerntemperatur 40,9 °C, Blutdruck 92/50 mmHg, Puls 128/min, Atemfrequenz 28/min, SpO₂ 94 %, GCS 11, Blutzucker 118 mg/dl. Haut heiß und trocken, Zunge trocken, stehende Hautfalten. Kein Meningismus, keine Lähmung, Pupillen seitengleich. Lunge frei, Bauch weich, keine Wunden, keine Druckstellen. Blasenkatheter: 60 ml dunkler Urin.',
    diagnostik: 'EKG: Sinustachykardie. BGA: Laktat 3,8 mmol/l, leichte metabolische Azidose. Natrium 151 mmol/l, Kalium 3,3 mmol/l, Kreatinin 2,1 mg/dl, CK 2.400 U/l, Leberwerte leicht erhöht, Thrombozyten 162/nl, Gerinnung normal, CRP 14 mg/l. Urin ohne Leukozyten, Röntgen Thorax ohne Infiltrat, Blutkulturen abgenommen. Nach 25 Minuten Kühlung Kerntemperatur 38,8 °C, GCS 14.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau M., 81 Jahre, vorstellen, die verwirrt aus einer überhitzten Dachwohnung gebracht wurde. Die Kerntemperatur lag bei 40,9 °C, die Patientin war tachykard, hypoton und hatte heiße, trockene Haut. Auffällig sind Hypernatriämie, akute Nierenschädigung und eine erhöhte CK. Hinweise auf eine Infektion oder einen Schlaganfall fanden sich bisher nicht. Sie nimmt ein Diuretikum, einen ACE-Hemmer und das anticholinerg wirkende Amitriptylin. Ich gehe von einem klassischen Hitzschlag aus. Wir haben sofort mit Wasser und Ventilator gekühlt, bei 38,8 °C gestoppt und nehmen sie auf die Intensivstation auf.',
      diagnose: 'Klassischer Hitzschlag mit akuter Nierenschädigung, Hypernatriämie und beginnender Rhabdomyolyse, begünstigt durch Medikamente.',
      ddx: 'Sepsis: möglich, aber keine Infektquelle, CRP niedrig; Blutkulturen laufen. Meningitis: keine Nackensteife; bei fehlender Besserung nach dem Kühlen Liquor untersuchen. Schlaganfall: keine Herdzeichen; CT, wenn sie nicht aufklart. Hitzeerschöpfung: dagegen spricht die deutliche Bewusstseinsstörung. Malignes neuroleptisches Syndrom: kein Neuroleptikum, Muskeln nicht steif.',
      vorgehen: 'ABCDE und Blutzucker zuerst, weil eine Unterzuckerung sofort behandelbar wäre. Dann rektale Temperatur. Sie beginnen das Kühlen, bevor Laborwerte da sind, denn die Dauer der Überhitzung bestimmt den Organschaden. Die Pflege besprüht die Haut, der Ventilator läuft, Kühlpacks liegen an Hals, Achseln und Leisten. Der Oberarzt wird sofort angerufen. Dokumentiert werden Fundsituation, Temperatur alle paar Minuten und Kühlbeginn. Blutkulturen, weil Hitze und Infekt zusammen vorkommen.',
      therapie: 'Kühlung bis unter 39 °C, dann Stopp und weiter messen. Kristalloide in Portionen mit Kontrolle von Blutdruck, Lunge und Urinmenge; Natrium langsam senken und Kalium ersetzen. Kein Paracetamol. Ramipril, Hydrochlorothiazid und Amitriptylin pausieren. CK, Kreatinin, Kalium, Leberwerte und Gerinnung mehrmals am Tag. Nach zwei Tagen ist sie orientiert, das Kreatinin fällt. Vor der Entlassung organisiert der Sozialdienst tägliche Besuche, der Hausarzt bekommt im Arztbrief den Auftrag, den Medikamentenplan anzupassen und die Elektrolyte zu kontrollieren.'
    }
  }
});
