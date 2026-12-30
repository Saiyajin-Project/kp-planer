STUDY_CONTENT.add({
  units: ['schock'],
  title: 'Schock',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Infarktbedingter kardiogener Schock – Diagnose, Monitoring und Therapie (DGK, AWMF 019-013, 2019; abgelaufen, wird überarbeitet)',
    'ESICM-Leitlinie Kreislaufschock und hämodynamisches Monitoring (ESICM 2025)',
    'Surviving Sepsis Campaign – Sepsis und septischer Schock beim Erwachsenen (SCCM/ESICM 2026)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI, AWMF 001-020, 2020)',
    'S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung (DGU, AWMF 187-023, 2022)',
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 310–314', 'Lernkarten S. 375–380', '444 S. 99–104', 'Innere Medizin in Frage und Antwort S. 57', 'Lehrbuch KP Medizin S. 291', 'Last Minute Pharmakologie S. 75', '50 EKG-Fälle S. 60, 212'],
  lecture: [
    { h: '1. Einführung', html: `<p>Die Pflege ruft: „Zimmer 12 gefällt mir nicht. Grau, schwitzt, Druck 85.“ Was tun Sie in den nächsten fünf Minuten?</p>
<p><b>Schock</b> heißt: Der Kreislauf versorgt die Organe nicht mehr mit genug Sauerstoff. Das ist mehr als „niedriger Blutdruck“ und hat nichts mit seelischem Schock zu tun.</p>
<p>Stellen Sie sich eine Wasserleitung vor. Sie versagt aus vier Gründen: Wasser fehlt, Pumpe defekt, Rohr verstopft, Rohre zu weit.</p>
<p class="kt"><b>Merke:</b> Vier Schockformen: hypovolämisch (Volumen fehlt), kardiogen (Pumpe schwach), obstruktiv (Weg verlegt), distributiv (Gefäße zu weit).</p>` },
    { h: '2. Grundlagen', html: `<p>Zwei einfache Formeln erklären fast alles:</p>
<ul><li><b>Blutdruck</b> = Herzzeitvolumen (HZV) × Gefäßwiderstand</li>
<li><b>HZV</b> = Herzfrequenz × Schlagvolumen</li></ul>
<p>Fällt das HZV, verengt der Sympathikus die Gefäße und beschleunigt das Herz. Der Blutdruck hält sich dadurch zunächst. Den Preis zahlen Haut, Niere und Darm: <b>Zentralisation</b>.</p>
<table><tr><th>Form</th><th>Was ist zuerst gestört?</th><th>Typische Ursachen</th></tr>
<tr><td><b>Hypovolämisch</b></td><td>Füllung ↓</td><td>Blutung, Erbrechen, Durchfall, Ileus, Verbrennung</td></tr>
<tr><td><b>Kardiogen</b></td><td>Pumpkraft ↓</td><td>Herzinfarkt (am häufigsten), Myokarditis, Rhythmusstörung, Klappenfehler</td></tr>
<tr><td><b>Obstruktiv</b></td><td>Blutfluss mechanisch blockiert</td><td>Lungenembolie, Tamponade, Spannungspneumothorax</td></tr>
<tr><td><b>Distributiv</b></td><td>Gefäßwiderstand ↓</td><td>Sepsis, Anaphylaxie, hohe Rückenmarksverletzung (neurogen)</td></tr></table>
<p class="kt"><b>Merke:</b> Der Körper opfert Haut, Niere und Darm, um Herz und Gehirn zu retten. Darum zeigen Haut und Urinmenge den Schock vor dem Blutdruck.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Ohne Sauerstoff gewinnen Zellen Energie auf dem Notweg. Dabei entsteht <b>Laktat</b>, das Blut wird sauer. Daraus wird die <b>Schockspirale</b>:</p>
<ol><li>Wenig Durchblutung → Sauerstoffmangel → Azidose.</li>
<li>Azidose schwächt Herz und Gefäße, Kapillaren werden undicht.</li>
<li>Flüssigkeit tritt ins Gewebe aus, das Gefäßvolumen sinkt weiter.</li>
<li>Kleinste Gerinnsel verstopfen Kapillaren: Die Durchblutung wird noch schlechter.</li></ol>
<p>Ab einem gewissen Punkt läuft die Spirale weiter, selbst wenn die Ursache behoben ist. Deshalb zählt jede Minute.</p>
<p><b>Schockorgane:</b> Niere (Oligurie), Lunge (ARDS), Leber, Darm, Gerinnung (DIC). Versagen mehrere, spricht man von Multiorganversagen.</p>
<p class="kt"><b>Merke:</b> Schock erhält sich selbst: Hypoxie, Azidose, Kapillarleck, noch weniger Volumen. Früh behandeln heißt, die Spirale vor dem Organversagen zu stoppen.</p>` },
    { h: '4. Klinik', html: `<p>Drei „Fenster“ zeigen die Durchblutung der Organe ohne Gerät:</p>
<table><tr><th>Fenster</th><th>Befund</th><th>Warum?</th></tr>
<tr><td><b>Haut</b></td><td>Kalt, blass, schweißig, marmoriert; Rekapillarisierungszeit verlängert</td><td>Gefäße verengt</td></tr>
<tr><td><b>Gehirn</b></td><td>Unruhe, Verwirrtheit, dann Schläfrigkeit</td><td>Sauerstoffmangel</td></tr>
<tr><td><b>Niere</b></td><td>Urin &lt; 0,5 ml/kg/h</td><td>Durchblutung gedrosselt</td></tr></table>
<p>Dazu kommen schneller Puls, schnelle Atmung und oft systolisch &lt; 90 mmHg oder ein mittlerer arterieller Druck (MAP) &lt; 65 mmHg.</p>
<ul><li><b>Warm und rosig</b> trotz Hypotonie: frühe Sepsis, Anaphylaxie, neurogener Schock. Die Gefäße sind weit.</li>
<li><b>Langsamer Puls:</b> neurogener Schock, AV-Block, Betablocker.</li></ul>
<p><b>Blutverlust:</b> Erst ab etwa 30 % (rund 1,5 Liter) fällt der Blutdruck deutlich. Vorher warnen Puls, Haut und Unruhe.</p>
<p class="kt"><b>Merke:</b> Normaler Blutdruck schließt Schock nicht aus. Kalte Haut, Verwirrtheit, wenig Urin und hohes Laktat beweisen die schlechte Durchblutung.</p>` },
    { h: '5. Anamnese', html: `<p>Fragen Sie, <b>während</b> das Team Zugänge legt. Jede Frage sucht eine Schockform:</p>
<table><tr><th>Ihre Frage</th><th>Verdacht</th></tr>
<tr><td>„Haben Sie Schmerzen in der Brust? Strahlen sie aus?“</td><td>Infarkt, Embolie, Aortendissektion</td></tr>
<tr><td>„War Ihr Stuhl schwarz? Haben Sie Blut erbrochen?“</td><td>Magen-Darm-Blutung</td></tr>
<tr><td>„Haben Sie gebrochen, Durchfall, kaum getrunken?“</td><td>Flüssigkeitsmangel</td></tr>
<tr><td>„Hatten Sie Fieber oder Schüttelfrost?“</td><td>Sepsis</td></tr>
<tr><td>„Was haben Sie kurz vorher gegessen oder bekommen? Juckt es?“</td><td>Anaphylaxie</td></tr>
<tr><td>„Ist ein Bein geschwollen? Wurden Sie operiert?“</td><td>Lungenembolie</td></tr>
<tr><td>„Könnten Sie schwanger sein?“</td><td>Geplatzte Eileiterschwangerschaft</td></tr>
<tr><td>„Nehmen Sie Blutverdünner oder Betablocker?“</td><td>Stärkere Blutung; Puls bleibt trotz Schock niedrig</td></tr></table>
<p>Lesen Sie auch die Kurve: neues Antibiotikum? OP gestern? Bilanz? Bluttransfusion läuft?</p>
<p class="kt"><b>Merke:</b> Brust, Blut, Bauch, Fieber, Allergie, Bein, Medikamente: sieben kurze Fragen führen zur Schockform.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Gehen Sie nach <b>ABCDE</b> vor (Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden). Behandeln Sie jedes Problem sofort. Für den Schock zählen besonders:</p>
<ul><li><b>Rekapillarisierungszeit:</b> Finger auf Herzhöhe 5 Sekunden drücken, loslassen. Rosig nach &gt; 2 Sekunden ist verdächtig, &gt; 3 Sekunden deutlich krankhaft. Kälte verlängert sie auch.</li>
<li><b>Haut:</b> Hände und Knie anfassen. Kalt bis zum Knie und marmoriert bedeutet schwerer Schock.</li>
<li><b>Halsvenen</b> bei 30–45° Oberkörperhochlage: gestaut oder leer?</li>
<li><b>Lunge:</b> feuchte Rasselgeräusche (Stauung), Giemen (Anaphylaxie), einseitig still (Pneumothorax).</li>
<li><b>Bauch, Becken, Rektum:</b> Abwehr, pulsierender Tumor, Teerstuhl?</li>
<li><b>Ganze Haut:</b> Quaddeln, Petechien, Wunden, Katheterstellen.</li></ul>
<p><b>Schockindex</b> = Herzfrequenz ÷ systolischer Blutdruck. Beispiel: 120 ÷ 80 = 1,5. Über 1 spricht für Schock.</p>
<p class="kt"><b>Merke:</b> Halsvenen leer: Volumen fehlt. Halsvenen gestaut: Herz oder Hindernis. Haut warm: Gefäße zu weit.</p>` },
    { h: '7. Diagnostik', html: `<p>Diagnostik läuft neben der Therapie. Der instabile Patient fährt nicht unbegleitet ins CT.</p>
<table><tr><th>Untersuchung</th><th>Wann und wofür?</th><th>Was folgt daraus?</th></tr>
<tr><td><b>BGA mit Laktat</b></td><td>Sofort, Ergebnis in Minuten</td><td>Laktat &gt; 2 mmol/l: Gewebe leidet. Verlauf zeigt, ob die Therapie wirkt</td></tr>
<tr><td><b>12-Kanal-EKG</b></td><td>In den ersten 10 Minuten</td><td>ST-Hebung: Herzkatheter. Rhythmusstörung: Strom</td></tr>
<tr><td><b>Echo und Notfallultraschall</b> <span class="tag new">NEU</span></td><td>Bildgebung der ersten Wahl, am Bett</td><td>Pumpkraft, rechtes Herz, Tamponade, Hohlvene, freie Flüssigkeit, Pneumothorax</td></tr>
<tr><td><b>Blutabnahme</b></td><td>Beim Legen der Zugänge</td><td>Blutbild, Gerinnung, Kreatinin, Leberwerte, Elektrolyte, Troponin, Kreuzblut; bei Infektverdacht zwei Blutkulturpaare</td></tr>
<tr><td><b>CT</b></td><td>Wenn transportfähig</td><td>Lungenembolie, Dissektion, Blutung, Infektherd</td></tr></table>
<p><b>Überwachen:</b> EKG, SpO₂ und Blasenkatheter mit Stundenurin. Braucht der Patient Noradrenalin, folgt ein <b>arterieller Katheter</b>: Er misst den Druck bei jedem Herzschlag.</p>
<p>Der zentrale Venendruck (ZVD) ist hoch bei Rückstau, niedrig bei Volumenmangel. Er sagt aber schlecht vorher, ob Volumen hilft.</p>
<p class="kt"><b>Merke:</b> Laktat, EKG und Ultraschall am Bett klären in zehn Minuten meist die Schockform. Ein normaler Hb schließt eine frische Blutung nicht aus.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Schock</th><th>Haut</th><th>Halsvenen</th><th>Entscheidender Hinweis</th></tr>
<tr><td><b>Hypovolämisch</b></td><td>Kalt</td><td><b>Leer</b></td><td>Blutung, Verluste; Lunge frei</td></tr>
<tr><td><b>Kardiogen</b></td><td>Kalt</td><td>Gestaut</td><td><b>Rasselgeräusche</b>, Brustschmerz, EKG</td></tr>
<tr><td><b>Obstruktiv</b></td><td>Kalt</td><td>Gestaut</td><td>Lunge <b>ohne</b> Stauung; Echo zeigt Tamponade oder großes rechtes Herz</td></tr>
<tr><td><b>Septisch</b></td><td>Früh <b>warm</b>, spät kalt</td><td>Eher leer</td><td>Fieber oder Untertemperatur, Infektherd</td></tr>
<tr><td><b>Anaphylaktisch</b></td><td>Warm, Quaddeln</td><td>Leer</td><td>Minuten nach Allergen, Giemen, Schwellung</td></tr>
<tr><td><b>Neurogen</b></td><td>Warm, trocken</td><td>Leer</td><td>Puls <b>langsam</b>, Lähmung nach Trauma</td></tr></table>
<p>Fallen: Ein Rechtsherzinfarkt macht gestaute Halsvenen bei freier Lunge, wie eine Lungenembolie. Und Formen mischen sich: Der septische Patient ist oft auch ausgetrocknet und herzschwach.</p>
<p><b>Keine Schockform:</b> Die Synkope dauert Sekunden, der Patient erholt sich im Liegen. Beim Schock bleibt er krank.</p>
<p class="kt"><b>Merke:</b> Gestaute Halsvenen plus nasse Lunge: kardiogen. Gestaute Halsvenen plus freie Lunge: obstruktiv oder Rechtsherzinfarkt.</p>` },
    { h: '9. Therapie', html: `<p><b>Für alle, sofort und gleichzeitig:</b></p>
<ol><li>Hilfe rufen, Monitor, Sauerstoff nach Bedarf (Ziel meist 92–96 %).</li>
<li>Zwei großlumige Zugänge. Gelingt das nicht schnell: intraossär.</li>
<li>Lagern: Beine hoch bei Volumenmangel. <b>Oberkörper hoch</b> bei kardiogenem Schock.</li>
<li>Volumen testen, wenn keine Lungenstauung: 250–500 ml balancierte Kristalloide in 10–15 Minuten, dann Puls, Druck, Haut und Lunge erneut prüfen.</li>
<li>Reicht das nicht: Noradrenalin. Ziel-MAP ≥ 65 mmHg.</li>
<li>Ursache beheben. Ohne diesen Schritt helfen alle anderen nur kurz.</li></ol>
<table><tr><th>Form</th><th>Gezielte Therapie</th></tr>
<tr><td><b>Blutung</b></td><td>Stillen (Druck, Endoskopie, OP), Blutprodukte, wärmen, Tranexamsäure bei Trauma</td></tr>
<tr><td><b>Kardiogen</b></td><td>Infarkt: sofort Herzkatheter. Dobutamin für die Pumpkraft, Noradrenalin für den Druck. Volumen höchstens vorsichtig</td></tr>
<tr><td><b>Spannungspneumothorax</b></td><td>Sofort entlasten, dann Thoraxdrainage</td></tr>
<tr><td><b>Tamponade</b></td><td>Perikardpunktion; nach Trauma oder bei Aortendissektion Operation</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Heparin und Lyse, z. B. Alteplase 100 mg über 2 h; Volumen sparsam</td></tr>
<tr><td><b>Septisch</b></td><td>Blutkulturen, Antibiotikum in der ersten Stunde, Herd beseitigen; Volumen etwa 30 ml/kg in 3 h</td></tr>
<tr><td><b>Anaphylaktisch</b></td><td>Auslöser stoppen, <b>Adrenalin 0,5 mg i. m.</b> in den Oberschenkel, Volumen</td></tr>
<tr><td><b>Neurogen</b></td><td>Wirbelsäule ruhigstellen, Volumen, Noradrenalin, bei langsamem Puls Atropin</td></tr></table>
<table><tr><th>Medikament</th><th>Wirkung und Dosis</th><th>Vorsicht</th></tr>
<tr><td><b>Noradrenalin</b></td><td>Verengt Gefäße (α₁). Perfusor ab 0,05–0,1 µg/kg/min, nach MAP steigern</td><td>Nekrose, wenn es neben die Vene läuft; Ischämie an Fingern und Darm</td></tr>
<tr><td><b>Dobutamin</b></td><td>Stärkt das Herz (β₁). Perfusor 2–10 µg/kg/min</td><td>Tachykardie, Arrhythmie; weitet Gefäße, Druck kann fallen</td></tr></table>
<p>Noradrenalin darf über einen guten peripheren Zugang starten, bis der zentrale Venenkatheter (ZVK) liegt. Warten schadet mehr.</p>
<p class="kt"><b>Merke:</b> Volumen füllt, Noradrenalin verengt, Dobutamin pumpt. Heilen kann nur die Behandlung der Ursache.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anruf der Pflege:</b> sofort hingehen, nicht telefonisch anordnen. Unterwegs Notfallwagen und EKG bestellen.</li>
<li><b>Am Bett:</b> Notfallteam über die hausinterne Nummer rufen, wenn der Patient grau, verwirrt oder systolisch &lt; 90 ist.</li>
<li><b>Aufgaben verteilen, mit Namen:</b> „Frau S., bitte zweiter Zugang und BGA. Herr T., bitte EKG.“ Die Pflege wiederholt den Auftrag.</li>
<li><b>Oberarzt sofort informieren:</b> „Schock, vermutlich kardiogen. Druck 80, Puls 120, Laktat 5, ST-Hebungen. Ich brauche Sie am Bett und das Herzkatheterlabor.“</li>
<li><b>Verlegen</b> auf die Intensivstation (ITS) mit Arzt, Monitor, Sauerstoff und laufendem Perfusor.</li>
<li><b>Alle 15–30 Minuten neu beurteilen:</b> Haut, Bewusstsein, MAP. Laktat etwa alle 2 Stunden.</li>
<li><b>Dokumentieren:</b> Uhrzeiten, Vitalwerte vor und nach jedem Bolus, Medikamente, Gespräch, Arztname.</li>
<li><b>Angehörige:</b> „Ihr Mann ist lebensgefährlich erkrankt. Der Kreislauf versorgt die Organe nicht ausreichend. Wir behandeln gerade die Ursache und stützen den Blutdruck.“</li></ol>
<p>Im Notfall ohne Einwilligungsfähigkeit handeln Sie nach mutmaßlichem Willen (§ 630d BGB). Fragen Sie früh nach einer Patientenverfügung.</p>
<p class="kt"><b>Merke:</b> Bei Schock kommt der Oberarzt sofort dazu, nicht erst nach dem Labor. Nach jeder Maßnahme prüfen, ob sie gewirkt hat.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Kreislaufstillstand:</b> Reanimation und reversible Ursachen suchen. Viele davon sind Schockursachen: Volumenmangel, Tamponade, Embolie, Spannungspneumothorax.</li>
<li><b>Lunge wird nass nach Volumen:</b> stoppen, Oberkörper hoch, Echo. Vermutlich war es ein kardiogener Schock.</li>
<li><b>Akutes Nierenversagen:</b> Stundenurin, Kreatinin und Kalium kontrollieren, nierenschädliche Mittel meiden.</li>
<li><b>ARDS:</b> steigender Sauerstoffbedarf nach Stunden bis Tagen.</li></ul>
<p><b>DIC (Verbrauchskoagulopathie):</b> Überall entstehen kleine Gerinnsel. Sie verbrauchen Thrombozyten und Faktoren, dann blutet der Patient aus Einstichstellen und Schleimhaut.</p>
<ul><li><b>Labor:</b> Thrombozyten ↓ (früh), Fibrinogen ↓, Quick ↓, D-Dimere ↑. Der Verlauf zählt.</li>
<li><b>Therapie:</b> Ursache behandeln. Bei Blutung Plasma, Thrombozyten, Fibrinogen. Kein Heparin, solange es blutet.</li></ul>
<p class="kt"><b>Merke:</b> Blutet ein Schockpatient aus allen Einstichstellen, denken Sie an DIC: Thrombozyten und Fibrinogen niedrig, D-Dimere hoch, Ursache behandeln.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Definition → vier Formen → ABCDE und Hilfe → Haut, Halsvenen, Lunge → BGA, EKG, Ultraschall → Volumen oder nicht → Noradrenalin → Ursache → ITS.</p>
<p><b>Gern gefragt:</b></p>
<ul><li>„Druck 80 zu 50, Puls 130. Was tun Sie?“ Beginnen Sie mit ABCDE und Hilferuf, nicht mit dem Labor.</li>
<li>„Wann keine Beine hoch, wann kein Volumen?“ Kardiogener Schock mit nasser Lunge.</li>
<li>„Welches Katecholamin wofür?“</li>
<li>„Was ist der Schockindex?“</li></ul>
<p><b>Häufige Fehler:</b> Schock mit Hypotonie gleichsetzen, einen Liter bei Lungenödem geben, Adrenalin bei Anaphylaxie verzögern, beim Spannungspneumothorax erst röntgen.</p>
<p class="kt"><b>Merke:</b> Erster Satz in der Prüfung: „Das ist ein lebensbedrohlicher Notfall. Ich rufe Hilfe, gehe nach ABCDE vor und suche gleichzeitig die Ursache.“</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure</dd><dt>ARDS</dt><dd>akutes Lungenversagen (Acute Respiratory Distress Syndrome)</dd><dt>AV-Block</dt><dd>atrioventrikulärer Block</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BGB</dt><dd>Bürgerliches Gesetzbuch</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DIC</dt><dd>disseminierte intravasale Gerinnung</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>HZV</dt><dd>Herzzeitvolumen</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>MAP</dt><dd>mittlerer arterieller Druck</dd><dt>OP</dt><dd>Operation</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd><dt>ZVD</dt><dd>zentraler Venendruck</dd><dt>ZVK</dt><dd>zentraler Venenkatheter</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Einteilung', points: [
      'Schock = akutes Kreislaufversagen mit Missverhältnis zwischen O₂-Angebot und O₂-Bedarf der Gewebe → Gewebehypoxie, anaerober Stoffwechsel, Laktat ↑',
      'Hypovolämisch: Blutung (hämorrhagisch), Flüssigkeits-/Plasmaverlust (Erbrechen, Diarrhö, Ileus, Verbrennung)',
      'Kardiogen: Pumpversagen – Myokardinfarkt (häufigste Ursache), Myokarditis, Kardiomyopathie, Rhythmusstörungen, akute Klappeninsuffizienz',
      'Obstruktiv: Lungenembolie, Perikardtamponade, Spannungspneumothorax (wird teils zum kardiogenen Schock gezählt, Therapie aber grundlegend anders)',
      'Distributiv (Verteilungsstörung): septisch, anaphylaktisch, neurogen (Sympathikusausfall bei hohem Rückenmarktrauma) – Vasodilatation mit relativer Hypovolämie'
    ] },
    { h: 'Pathophysiologie & Klinik', points: [
      'Sympathikusaktivierung → Tachykardie, Vasokonstriktion, Zentralisation (Herz und Gehirn bevorzugt, Haut/Niere/Splanchnikus gedrosselt)',
      'Schockspirale: Hypoxie → Azidose → Kapillarleck und Mikrozirkulationsstörung → weitere Hypovolämie; Schockorgane: Niere (ANV), Lunge (ARDS), Leber, Darm, Gerinnung (DIC) → Multiorganversagen',
      'Leitbefunde: Hypotonie (RR sys < 90 mmHg bzw. MAP < 65 mmHg), Tachykardie, blasse, kaltschweißige, marmorierte Haut, Rekapillarisierungszeit > 2 s, Oligurie, Unruhe bis Bewusstseinsstörung',
      'Schockindex = HF / RR sys; > 1 spricht für Schock (Hb kann in der Frühphase einer Blutung noch normal sein)',
      'Unterscheidende Zeichen: Halsvenen gestaut + Dyspnoe/Lungenstauung → kardiogen oder obstruktiv; Halsvenen leer → hypovolämisch; warme rosige Haut → frühe Sepsis, Anaphylaxie; Bradykardie + warme Haut → neurogen'
    ] },
    { h: 'Hypovolämischer Schock', points: [
      'Blutverlust (ATLS-Klassen): I < 15 % (< 750 ml, kaum Symptome), II 15–30 % (Tachykardie, RR noch normal), III 30–40 % (Hypotonie, Verwirrtheit, Oligurie), IV > 40 % (lebensbedrohlich)',
      'Blutung stoppen (Kompression, Tourniquet, Beckenschlinge, Notfallendoskopie/-OP), 2 großlumige Zugänge, Kreuzblut',
      'Balancierte Kristalloide; keine HES; bei Blutung frühzeitig EK, Plasma, Fibrinogen, Tranexamsäure; permissive Hypotension (außer SHT)',
      'Schocklagerung (Beine hoch) bei Hypovolämie – nicht bei kardiogenem Schock, SHT oder Wirbelsäulen-/Beckenverletzung'
    ] },
    { h: 'Kardiogener & obstruktiver Schock', points: [
      'Oberkörper hoch, O₂ nach Sättigung, ggf. NIV/Intubation; vorsichtige Volumengabe nur bei Hypovolämie bzw. Rechtsherzinfarkt',
      'Medikamente: Noradrenalin als Vasopressor (MAP ≥ 65 mmHg), Dobutamin als Inotropikum bei niedrigem HZV; Merke: Noradrenalin = Vasopressor, Dobutamin/Adrenalin = Inotropika',
      'Katecholamin-Nebenwirkungen: Tachykardie/Tachyarrhythmien (v. a. Adrenalin), steigender myokardialer O₂-Verbrauch, Nachlasterhöhung durch Vasokonstriktion (v. a. Noradrenalin), Wirkverlust durch Herunterregulation der β-Rezeptoren; bei unzureichendem Ansprechen ggf. Inodilatator (Levosimendan, PDE-3-Hemmer) – senkt zusätzlich den Gefäßwiderstand, daher oft mit Noradrenalin kombiniert',
      'Infarkt: sofortige Koronarangiographie mit PCI der verursachenden Läsion (Culprit lesion); keine routinemäßige intraaortale Ballonpumpe; mechanische Kreislaufunterstützung (z. B. ECLS, Mikroaxialpumpe) nur bei ausgewählten Patienten',
      'Obstruktiv: Spannungspneumothorax → Entlastungspunktion/Thoraxdrainage; Tamponade → Perikardpunktion; Lungenembolie mit Schock → systemische Thrombolyse (Alternative: interventionell/chirurgisch)'
    ] },
    { h: 'Distributiver Schock', points: [
      'Anaphylaktisch: Allergenzufuhr stoppen, Adrenalin 0,5 mg i. m. (Kinder 0,01 mg/kgKG), Volumen, O₂; danach H1-Antihistaminikum und Glukokortikoid',
      'Septisch: Blutkulturen, Antibiose innerhalb von 1 h, Fokussanierung, Kristalloide, Noradrenalin mit Ziel-MAP ≥ 65 mmHg (siehe Sepsis)',
      'Neurogen: Hypotonie mit Bradykardie und warmer Haut bei hohem Rückenmarktrauma → Volumen, Noradrenalin, Atropin bei Bradykardie, Atemwegssicherung, Wirbelsäulenimmobilisation'
    ] },
    { h: 'Diagnostik & Monitoring', points: [
      'Anamnese, ABCDE, Vitalparameter, Bewusstsein, Haut, Rekapillarisierungszeit, Temperatur',
      'Labor: BGA mit Laktat und Base Excess, BB, Gerinnung (DIC?), Elektrolyte, Kreatinin, Leberwerte, Troponin, CRP/PCT, Blutkulturen, Blutgruppe/Kreuzblut',
      'Apparativ: EKG, Point-of-Care-Sonographie/Echokardiographie (Pumpfunktion, Rechtsherzbelastung, Tamponade, V. cava, freie Flüssigkeit, Pneumothorax), Röntgen/CT je nach Ursache',
      'Monitoring: arterielle Blutdruckmessung, Blasenkatheter mit Stundendiurese (> 0,5 ml/kgKG/h), Laktatverlauf; ZVD nur grob orientierend (↑ kardiogen/obstruktiv, ↓ sonst)'
    ] },
    { h: 'Prüfungsfallen', points: [
      'Beim kardiogenen Schock keine Schocklagerung und keine großzügige Volumengabe',
      'Ein normaler Blutdruck schließt einen beginnenden Schock nicht aus (kompensierter Schock: Tachykardie, Laktat ↑, Oligurie)',
      'DIC: Thrombozyten ↓ (früh), Fibrinogen ↓, AT ↓, D-Dimere ↑, Quick ↓ – Therapie der Ursache, bei Blutung Substitution; Heparin nur in Frühphase ohne Blutung',
      'Glukokortikoide und Mannitol gehören nicht zur Routinetherapie des neurogenen Schocks bzw. SHT'
    ] }
  ],
  updates: [
    { text: 'Pharmakologie-Kurzlehrbuch: Katecholamine steigern die Inotropie „über β2-Rezeptoren des Herzens“ – gemeint sind die kardialen β1-Rezeptoren; β2 vermittelt v. a. Bronchodilatation und Vasodilatation.', ref: 'S3-Leitlinie Infarktbedingter kardiogener Schock (AWMF 019-013, 2019)' },
    { text: 'Quelle empfiehlt beim neurogenen Schock Glukokortikoide zur Hirndrucksenkung – beim Schädel-Hirn-Trauma sind Glukokortikoide nicht indiziert (erhöhte Sterblichkeit).', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Kardiogener Schock bei Infarkt: PCI nur der verursachenden Läsion; IABP nicht routinemäßig; ECLS ohne generellen Überlebensvorteil.', ref: 'S3-Leitlinie Infarktbedingter kardiogener Schock (AWMF 019-013, 2019); ESC ACS 2023' },
    { text: 'Dopamin wird als Katecholamin im Schock nicht mehr empfohlen; Vasopressor der Wahl ist Noradrenalin.', ref: 'S3-Leitlinie Infarktbedingter kardiogener Schock (AWMF 019-013, 2019)' },
    { text: 'Ultraschall des Herzens ist die Bildgebung der ersten Wahl, um die Schockform zu erkennen. Die Hautdurchblutung (Rekapillarisierungszeit) wird wiederholt geprüft, und nach dem ersten Volumen wird vor jeder weiteren Gabe geprüft, ob der Kreislauf darauf anspricht.', ref: 'ESICM-Leitlinie Kreislaufschock (2025)' },
    { text: 'Septischer Schock: Ziel-MAP 65 mmHg, ab 65 Jahren genügen anfangs 60–65 mmHg. Noradrenalin darf über einen peripheren Zugang beginnen.', ref: 'Surviving Sepsis Campaign (2026)' },
    { text: 'Mikroaxialpumpe: Eine Studie (2024) zeigte bei ausgewählten Patienten mit ST-Hebungsinfarkt und kardiogenem Schock eine niedrigere Sterblichkeit, aber mehr Blutungen und Beinischämien. Die deutsche S3-Leitlinie von 2019 berücksichtigt das noch nicht; die Entscheidung trifft ein erfahrenes Zentrum.', ref: 'DanGer-Shock-Studie (2024)' },
    { text: 'Lernkarten nennen beim neurogenen Schock einen systolischen Zielwert um 140 mmHg. Bei Rückenmarksverletzung oder schwerem Schädel-Hirn-Trauma gilt ein MAP von etwa 85 mmHg.', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' }
  ],
  fall: {
    titel: '„Der Patientin geht es nicht gut“ – Schock auf der Normalstation',
    grund: 'Frau K., 69 Jahre, liegt wegen einer Knieoperation auf Station; die Pflege ruft nachts wegen Kaltschweißigkeit und niedrigem Blutdruck an.',
    anamnese: 'Sie gehen sofort hin und bitten um Notfallwagen und EKG-Gerät. „Was spüren Sie?“ – „Druck auf der Brust, mir ist übel.“ „Seit wann?“ – seit etwa einer Stunde. „Strahlt es aus?“ – in den linken Arm. „Bekommen Sie schlecht Luft?“ – ja, zunehmend. „Haben Sie schwarzen Stuhl bemerkt oder Fieber gehabt?“ – nein. Aus der Kurve: Diabetes, Bluthochdruck, Operation vor drei Tagen, Hb gestern 11,8 g/dl, neue Medikamente keine, keine Allergien.',
    befunde: 'Ängstlich, verlangsamt, blass, kaltschweißig, Knie marmoriert. RR 78/54 mmHg (MAP 62), HF 118/min, Schockindex 1,5, AF 28/min, SpO₂ 88 %, Temperatur 36,4 °C. Rekapillarisierungszeit 4 s. Halsvenen gestaut, feuchte Rasselgeräusche beidseits basal, kein Herzgeräusch. Bauch weich, Verband trocken, Waden schlank.',
    diagnostik: '12-Kanal-EKG nach 6 Minuten: ST-Hebungen V1–V5. BGA: pH 7,28, Laktat 5,2 mmol/l, Hb 11,5 g/dl. Ultraschall am Bett: Vorderwand bewegt sich nicht, linke Kammer stark eingeschränkt, rechtes Herz normal, kein Perikarderguss. Troponin, Gerinnung, Kreatinin und Kreuzblut abgenommen, Ergebnis wird nicht abgewartet.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 69 Jahre, vorstellen, die am dritten Tag nach einer Knieoperation plötzlich Brustdruck, Atemnot und Hypotonie entwickelt hat. Sie ist kaltschweißig und marmoriert, hat gestaute Halsvenen, feuchte Rasselgeräusche und ein Laktat von 5,2 mmol/l. Das EKG zeigt ST-Hebungen über der Vorderwand, das Echo eine schwer eingeschränkte linke Kammer. Meine Diagnose ist ein kardiogener Schock bei akutem Vorderwandinfarkt. Ich habe den Oberarzt und das Herzkatheterteam alarmiert; die Patientin wird unter ärztlicher Begleitung sofort zur Koronarangiographie gebracht.',
      diagnose: 'Kardiogener Schock bei akutem ST-Hebungsinfarkt der Vorderwand.',
      ddx: 'Lungenembolie nach Operation: Lunge wäre meist frei, rechtes Herz im Echo groß. Blutung: Halsvenen leer, Lunge frei, Verband und Bauch auffällig; Hb kann anfangs normal sein. Sepsis: eher Fieber, Infektherd, anfangs warme Haut. Perikardtamponade: Lunge frei, Erguss im Echo.',
      vorgehen: '1. ABCDE, Notfallteam rufen, Oberkörper hoch: Beine hoch würde die Lunge weiter füllen. 2. Sauerstoff, Monitor mit Defibrillator in Reichweite, weil Kammerflimmern droht. 3. Ein Kollege möchte einen Liter Infusion geben. Sie lehnen ab: Halsvenen gestaut, Lunge nass, das Herz pumpt nicht. 4. EKG vor allem anderen Apparativen, denn es entscheidet über den Herzkatheter. 5. Oberarzt und Katheterlabor in einem Anruf mit Druck, Puls, Laktat und EKG. 6. Rücksprache mit dem Operateur wegen Blutungsrisiko; der Schock hat Vorrang. 7. Aufklärung in zwei Sätzen, Einwilligung dokumentieren, Angehörige anrufen. 8. Uhrzeiten von Beginn, EKG und Alarm notieren.',
      therapie: 'Sofortige Koronarangiographie mit PCI der verursachenden Engstelle. Acetylsalicylsäure 250 mg i. v. und Heparin nach Absprache mit der Kardiologie. Noradrenalin-Perfusor ab 0,05–0,1 µg/kg/min, Ziel-MAP ≥ 65 mmHg; Dobutamin ab etwa 2 µg/kg/min bei weiter niedrigem Herzzeitvolumen. Kein Nitrat und kein Betablocker im Schock. NIV oder Intubation, wenn die Atmung versagt. Mechanische Pumpe nur in erfahrener Hand bei ausgewählten Patienten. Danach Intensivstation mit arterieller Druckmessung, Stundenurin und Laktat alle zwei Stunden. Laktat 5,2 → 2,1 mmol/l und warme Hände nach sechs Stunden zeigen, dass die Durchblutung zurückkehrt.'
    }
  },
  bilder: [
    {titel: "Vier Formen, vier Fehler", abschnitt: "2. Grundlagen", text: "Der rote Ring ist der Kreislauf. Erste Form: Es fehlt Blut im Ring. Zweite: Das Herz pumpt zu schwach. Dritte: Ein Hindernis blockiert den Weg, z. B. eine Lungenembolie. Vierte: Die Gefäße sind zu weit, das Blut reicht nicht. Darunter steht, was Sie am Hals oder an der Haut sehen.", svg: "<svg viewBox=\"0 0 452 218\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"58\" y=\"18\" text-anchor=\"middle\" class=\"b\">Hypovolämisch</text><path class=\"bad\" d=\"M44 62 C6 70 6 142 58 142 C110 142 110 70 72 62\" style=\"stroke-width:3\"/><circle class=\"fp\" cx=\"58\" cy=\"56\" r=\"19\"/><circle class=\"ln\" cx=\"58\" cy=\"56\" r=\"19\"/><text x=\"58\" y=\"60\" text-anchor=\"middle\" class=\"sm\">Herz</text><text x=\"58\" y=\"192\" text-anchor=\"middle\" class=\"sm b\">zu wenig Blut</text><text x=\"58\" y=\"208\" text-anchor=\"middle\" class=\"sm\">Halsvenen leer</text><text x=\"170\" y=\"18\" text-anchor=\"middle\" class=\"b\">Kardiogen</text><path class=\"bad\" d=\"M156 62 C118 70 118 142 170 142 C222 142 222 70 184 62\" style=\"stroke-width:7\"/><circle class=\"fbad\" cx=\"170\" cy=\"56\" r=\"19\"/><circle class=\"bad\" cx=\"170\" cy=\"56\" r=\"19\"/><text x=\"170\" y=\"60\" text-anchor=\"middle\" class=\"sm\">Herz</text><path class=\"bad\" d=\"M150 36 L190 76 M190 36 L150 76\" style=\"stroke-width:3\"/><text x=\"170\" y=\"192\" text-anchor=\"middle\" class=\"sm b\">Pumpe schwach</text><text x=\"170\" y=\"208\" text-anchor=\"middle\" class=\"sm\">Halsvenen gestaut</text><text x=\"282\" y=\"18\" text-anchor=\"middle\" class=\"b\">Obstruktiv</text><path class=\"bad\" d=\"M268 62 C230 70 230 142 282 142 C334 142 334 70 296 62\" style=\"stroke-width:7\"/><circle class=\"fp\" cx=\"282\" cy=\"56\" r=\"19\"/><circle class=\"ln\" cx=\"282\" cy=\"56\" r=\"19\"/><text x=\"282\" y=\"60\" text-anchor=\"middle\" class=\"sm\">Herz</text><rect class=\"fwarn\" x=\"310\" y=\"88\" width=\"20\" height=\"20\"/><path class=\"ln\" d=\"M310 88 h20 v20 h-20 Z\"/><path class=\"ln\" d=\"M312 90 l16 16 M328 90 l-16 16\" style=\"stroke-width:3\"/><text x=\"282\" y=\"192\" text-anchor=\"middle\" class=\"sm b\">Weg blockiert</text><text x=\"282\" y=\"208\" text-anchor=\"middle\" class=\"sm\">Halsvenen gestaut</text><text x=\"394\" y=\"18\" text-anchor=\"middle\" class=\"b\">Distributiv</text><path class=\"bad\" d=\"M380 62 C342 70 342 142 394 142 C446 142 446 70 408 62\" style=\"stroke-width:16\"/><circle class=\"fp\" cx=\"394\" cy=\"56\" r=\"19\"/><circle class=\"ln\" cx=\"394\" cy=\"56\" r=\"19\"/><text x=\"394\" y=\"60\" text-anchor=\"middle\" class=\"sm\">Herz</text><path class=\"ln\" d=\"M394 130 L394 112 M389.8 118.8 L394 112 L398.2 118.8\" style=\"stroke-width:3\"/><path class=\"ln\" d=\"M394 154 L394 172 M398.2 165.2 L394 172 L389.8 165.2\" style=\"stroke-width:3\"/><text x=\"394\" y=\"192\" text-anchor=\"middle\" class=\"sm b\">Gefäße zu weit</text><text x=\"394\" y=\"208\" text-anchor=\"middle\" class=\"sm\">Haut oft warm</text></svg>"}
  ],
  notes: {
    'Inodilatator': 'Medikament, das die Herzkraft steigert und gleichzeitig Gefäße erweitert. Hilft dem schwachen Herzen doppelt (mehr Kraft, weniger Widerstand), kann aber den Blutdruck senken.',
    'Levosimendan': 'Calcium-Sensitizer: macht die Herzmuskelfasern empfindlicher für Calcium, ohne den O₂-Verbrauch stark zu erhöhen; wirkt auch unter Betablockern.',
    'PDE-3-Hemmer': 'Phosphodiesterase-3-Hemmer (z. B. Milrinon): erhöhen cAMP in Herz und Gefäßmuskel → mehr Kontraktionskraft und Vasodilatation.',
    'Herunterregulation der β-Rezeptoren': 'Bei Dauerstimulation baut die Zelle Rezeptoren ab; dieselbe Katecholamindosis wirkt dann schwächer (Toleranz).',
    'Gewebehypoxie': 'Sauerstoffmangel in den Geweben. Die Zellen können dann nur noch ineffektiv Energie gewinnen.',
    'anaerober Stoffwechsel': 'Energiegewinnung ohne Sauerstoff. Dabei entsteht Laktat; ein steigendes Laktat zeigt daher Gewebeminderversorgung an.',
    'hämorrhagisch': 'Durch Blutung verursacht.',
    'Plasmaverlust': 'Verlust von Blutflüssigkeit ohne Zellen, z. B. durch Verbrennungswunden. Das Blut wird eingedickt.',
    'Pumpversagen': 'Das Herz kann nicht genug Blut auswerfen, obwohl genug Volumen vorhanden ist.',
    'Kardiomyopathie': 'Erkrankung des Herzmuskels selbst, die seine Pumpkraft schwächt.',
    'Perikardtamponade': 'Flüssigkeit im Herzbeutel drückt das Herz zusammen, es kann sich nicht mehr füllen.',
    'Spannungspneumothorax': 'Luft im Pleuraspalt mit Ventilmechanismus. Der Druck verlagert das Mediastinum und drückt die Hohlvenen ab – das Herz bekommt kein Blut mehr.',
    'Distributiv': 'Durch Fehlverteilung: Gefäße weiten sich so stark, dass das vorhandene Blut nicht mehr ausreicht, sie zu füllen.',
    'Sympathikusausfall': 'Bei Rückenmarkverletzung oberhalb etwa Th6 fällt der Sympathikus aus. Die Gefäße erschlaffen und das Herz schlägt langsam, weil der Vagus überwiegt.',
    'relativer Hypovolämie': 'Die Blutmenge ist normal, aber die Gefäße sind so weit, dass sie zu wenig gefüllt sind.',
    'Sympathikusaktivierung': 'Stressreaktion: Adrenalin und Noradrenalin erhöhen die Herzfrequenz und verengen die Gefäße, um den Blutdruck zu halten.',
    'Zentralisation': 'Der Körper drosselt die Durchblutung von Haut, Darm und Nieren, um Herz und Gehirn zu versorgen. Darum ist die Haut kalt und blass.',
    'Splanchnikus': 'Gefäßgebiet der Bauchorgane (Darm, Leber, Milz). Wird im Schock früh gedrosselt, der Darm wird dadurch durchlässig für Bakterien.',
    'Schockspirale': 'Teufelskreis: Minderdurchblutung macht Azidose und undichte Kapillaren, Flüssigkeit tritt aus, das Volumen sinkt weiter, die Durchblutung wird noch schlechter.',
    'Kapillarleck': 'Die kleinsten Gefäße werden undicht, Flüssigkeit tritt ins Gewebe aus (Ödeme), das Gefäßvolumen nimmt ab.',
    'Mikrozirkulationsstörung': 'Gestörte Durchblutung der kleinsten Gefäße, z. B. durch Mikrothromben und verklebte Blutzellen. Gewebe hungert trotz ausreichendem Blutdruck.',
    'Schockorgane': 'Organe, die bei anhaltendem Schock typischerweise versagen: Niere, Lunge, Leber, Darm und Gerinnung.',
    'Multiorganversagen': 'Gleichzeitiges Versagen mehrerer Organsysteme. Die Sterblichkeit steigt mit jedem weiteren Organ stark an.',
    'Rekapillarisierungszeit': 'Zeit, bis die Haut nach Druck wieder rosig wird. Über 2 Sekunden spricht für schlechte periphere Durchblutung.',
    'Schockindex': 'Herzfrequenz geteilt durch systolischen Blutdruck. Über 1 spricht für Schock, auch wenn der Blutdruck noch nicht stark gefallen ist.',
    'Halsvenen gestaut': 'Das Blut staut sich vor dem rechten Herzen, weil es nicht weiterkommt (Herzversagen, Tamponade, Lungenembolie, Spannungspneumothorax). Bei Volumenmangel sind die Halsvenen dagegen leer.',
    'Lungenstauung': 'Rückstau von Blut in die Lunge bei Linksherzversagen; hörbar als feuchte Rasselgeräusche.',
    'Blutverlust (ATLS-Klassen)': 'Einteilung des Blutverlusts in vier Schweregrade nach Prozent des Blutvolumens (ca. 70 ml/kg beim Erwachsenen). Der Blutdruck fällt erst ab etwa 30 % Verlust.',
    'Notfallendoskopie': 'Sofortige Spiegelung des Magen-Darm-Trakts, um eine Blutungsquelle zu finden und direkt zu stillen.',
    'Kreuzblut': 'Blutprobe für die Kreuzprobe, damit passende Konserven vorbereitet werden.',
    'permissive Hypotension': 'Bewusst niedriger Blutdruck bis zur Blutstillung, damit frische Gerinnsel nicht weggespült werden.',
    'Schocklagerung': 'Beine hoch, Oberkörper flach: Blut aus den Beinen fließt zum Herzen. Schädlich, wenn das Herz das Volumen nicht verkraftet oder der Hirndruck steigt.',
    'Rechtsherzinfarkt': 'Infarkt der rechten Herzkammer. Sie braucht ausreichend Füllung, deshalb hier Volumen statt Nitrate oder Diuretika.',
    'Vasopressor': 'Medikament, das die Gefäße verengt und so den Blutdruck hebt.',
    'Inotropikum': 'Medikament, das die Kontraktionskraft des Herzens steigert.',
    'Culprit lesion': 'Die „schuldige“ Engstelle, die den Infarkt verursacht hat. Im Schock nur diese aufdehnen, nicht alle Stenosen gleichzeitig.',
    'intraaortale Ballonpumpe': 'Ballon in der Aorta, der sich in der Diastole aufbläst und in der Systole entleert. Hat in Studien keinen Überlebensvorteil im kardiogenen Schock gezeigt.',
    'Mikroaxialpumpe': 'Kleine Pumpe, die über einen Katheter durch die Aortenklappe gelegt wird und Blut aus der linken Kammer in die Aorta befördert.',
    'Entlastungspunktion': 'Nadelpunktion des Brustkorbs, um beim Spannungspneumothorax Luft entweichen zu lassen.',
    'Perikardpunktion': 'Punktion des Herzbeutels mit Nadel, um Flüssigkeit abzulassen und das Herz zu entlasten.',
    'systemische Thrombolyse': 'Auflösung eines Gerinnsels durch intravenöse Medikamente (z. B. Alteplase). Wirkt im ganzen Körper, daher hohes Blutungsrisiko.',
    'H1-Antihistaminikum': 'Blockiert Histamin-H1-Rezeptoren. Lindert Juckreiz und Quaddeln, wirkt aber zu langsam für den Schock – deshalb erst nach Adrenalin.',
    'Fokussanierung': 'Beseitigung der Infektionsquelle, z. B. Abszess drainieren oder infizierten Katheter entfernen. Ohne sie wirken Antibiotika oft nicht ausreichend.',
    'Atropin': 'Hemmt den Vagusnerv und erhöht so die Herzfrequenz.',
    'Base Excess': 'Zeigt Basenmangel oder -überschuss im Blut. Ein stark negativer Wert bedeutet metabolische Azidose, im Schock durch Minderperfusion.',
    'Troponin': 'Eiweiß aus Herzmuskelzellen, das bei deren Schädigung ins Blut gelangt. Erhöht beim Infarkt.',
    'Stundendiurese': 'Urinmenge pro Stunde. Unter 0,5 ml/kg/h ist die Niere minderdurchblutet.',
    'kompensierter Schock': 'Frühphase, in der der Körper den Blutdruck noch durch Tachykardie und Gefäßverengung hält. Laktat und Oligurie zeigen den Schock trotzdem an.',
    'D-Dimere': 'Abbauprodukte von Fibrin. Erhöht, wenn irgendwo Gerinnsel gebildet und wieder aufgelöst werden.',
    'Quick': 'Gerinnungstest des Faktor-VII-abhängigen Systems, in Prozent angegeben. Sinkt bei Faktorenverbrauch, Lebererkrankung oder Vitamin-K-Antagonisten.',
    'Mannitol': 'Osmotisch wirksamer Zucker, der Wasser aus dem Gewebe zieht. Wird bei Hirndruck in Einzelfällen gegeben, nicht routinemäßig.',
    'ABCDE': 'Strukturierte Untersuchungsreihenfolge: Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden/Umgebung.',
    'ANV': 'Akutes Nierenversagen: rasche Abnahme der Nierenfunktion mit Kreatininanstieg oder Oligurie.',
    'ARDS': 'Acute Respiratory Distress Syndrome: akutes Lungenversagen durch undichte Lungenkapillaren.',
    'AT': 'Antithrombin: körpereigener Gerinnungshemmer. Wird bei DIC verbraucht.',
    'ATLS': 'Advanced Trauma Life Support: Kurskonzept zur Versorgung Schwerverletzter, von dem auch die Blutverlust-Klassen stammen.',
    'BB': 'Blutbild: Erythrozyten, Hb, Leukozyten, Thrombozyten.',
    'BGA': 'Blutgasanalyse mit pH, Base Excess, Laktat – zeigt schnell die Schwere des Schocks.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber, steigt bei Infektionen verzögert an.',
    'CT': 'Computertomographie.',
    'DIC': 'Disseminierte intravasale Gerinnung: überschießende Gerinnungsaktivierung mit Mikrothromben und gleichzeitigem Verbrauch von Gerinnungsfaktoren und Thrombozyten.',
    'ECLS': 'Extracorporeal Life Support: Herz-Lungen-Maschine (venoarterielle ECMO), die Kreislauf und Gasaustausch übernimmt.',
    'EK': 'Erythrozytenkonzentrat: Blutkonserve mit roten Blutkörperchen.',
    'EKG': 'Elektrokardiogramm: zeigt Infarkt, Rhythmusstörungen oder Rechtsherzbelastung als Schockursache.',
    'HES': 'Hydroxyethylstärke: künstliches Kolloid; wegen Nierenschäden und Sterblichkeit nicht mehr verwenden.',
    'HF': 'Herzfrequenz.',
    'HZV': 'Herzzeitvolumen: Blutmenge pro Minute. Im kardiogenen Schock erniedrigt.',
    'MAP': 'Mittlerer arterieller Druck. Ziel ≥ 65 mmHg für ausreichende Organdurchblutung.',
    'NIV': 'Nicht-invasive Beatmung über Maske.',
    'OP': 'Operation.',
    'PCI': 'Perkutane Koronarintervention: Aufdehnung einer verengten Herzkranzarterie per Katheter mit Stent.',
    'PCT': 'Procalcitonin: steigt vor allem bei bakteriellen Infektionen früh an und hilft, Sepsis von anderen Schockformen abzugrenzen.',
    'RR': 'Blutdruck (Riva-Rocci-Messung).',
    'SHT': 'Schädel-Hirn-Trauma. Das verletzte Gehirn braucht ausreichenden Blutdruck, deshalb keine permissive Hypotension.',
    'ZVD': 'Zentraler Venendruck: Druck vor dem rechten Herzen. Erhöht bei Rückstau (kardiogen, obstruktiv), erniedrigt bei Volumenmangel.',
    'Ziel-MAP': 'Angestrebter mittlerer arterieller Druck, im septischen Schock ≥ 65 mmHg.',
    'kgKG': 'Kilogramm Körpergewicht.',
    'AV-Block': 'Störung der Reizleitung vom Vorhof zur Kammer. Das Herz schlägt zu langsam, das Herzzeitvolumen kann bis zum Schock fallen.',
    'BGB': 'Bürgerliches Gesetzbuch. § 630d erlaubt im Notfall die Behandlung nach dem mutmaßlichen Willen, wenn der Patient nicht gefragt werden kann.',
    'ITS': 'Intensivstation: dauernde Überwachung, Beatmung und Katecholamine sind dort möglich.',
    '12-Kanal-EKG': 'EKG mit zwölf Ableitungen. Nur damit lässt sich ein Infarkt sicher suchen; der Monitor mit wenigen Ableitungen reicht nicht.',
    'ST-Hebung': 'Anhebung der ST-Strecke im EKG. Zeigt meist den frischen Verschluss einer Herzkranzarterie.',
    'ST-Hebungen': 'Anhebungen der ST-Strecke im EKG; in V1–V4 sprechen sie für einen Vorderwandinfarkt.',
    'SpO₂': 'Mit dem Fingerclip gemessene Sauerstoffsättigung. Bei kalten Händen im Schock oft ungenau.',
    'ZVK': 'Zentraler Venenkatheter: Schlauch in einer großen Vene vor dem Herzen, für Katecholamine und Messung des Venendrucks.',
    'Herzzeitvolumen': 'Blutmenge, die das Herz pro Minute auswirft: Schlagvolumen mal Herzfrequenz, in Ruhe etwa 5 Liter.',
    'Gefäßwiderstand': 'Widerstand, den enge Gefäße dem Blutstrom entgegensetzen. Enge Gefäße heben den Blutdruck, weite senken ihn.',
    'Laktat': 'Stoffwechselprodukt bei Sauerstoffmangel, normal unter 2 mmol/l. Es kann auch ohne Schock steigen, z. B. nach einem Krampfanfall oder bei Leberversagen.',
    'Perfusor': 'Spritzenpumpe, die ein Medikament sehr gleichmäßig in kleinen Mengen pro Stunde abgibt.',
    'intraossär': 'Zugang über eine Nadel im Knochenmark, meist am Schienbein. Wirkt fast so schnell wie eine Vene, wenn kein Zugang gelingt.',
    'arterieller Katheter': 'Dünner Schlauch in einer Arterie, meist am Handgelenk. Zeigt den Blutdruck bei jedem Herzschlag und erlaubt häufige BGA.',
    'Giemen': 'Pfeifendes Geräusch beim Ausatmen durch verengte Bronchien, z. B. bei Anaphylaxie oder Asthma.',
    'Petechien': 'Punktförmige Hautblutungen, die sich nicht wegdrücken lassen. Hinweis auf Gerinnungsstörung oder Meningokokken-Sepsis.',
    'Teerstuhl': 'Schwarzer, klebriger Stuhl durch verdautes Blut; Hinweis auf eine Blutung im oberen Verdauungstrakt.',
    'Alteplase': 'Medikament zur Auflösung von Gerinnseln. Hauptgefahr sind Blutungen, auch im Gehirn.',
    'mutmaßlichem Willen': 'Das, was der Patient vermutlich entscheiden würde, wenn er könnte. Hinweise geben frühere Äußerungen und Angehörige.',
    'Oligurie': 'Zu wenig Urin, beim Erwachsenen weniger als etwa 500 ml am Tag oder unter 0,5 ml/kg pro Stunde. Im Schock ist sie ein frühes Warnzeichen, denn die Niere wird schlecht durchblutet.',
    'Stundenurin': 'Urinmenge, die die Pflege über den Blasenkatheter jede Stunde abliest und einträgt. Ziel ist mindestens etwa 0,5 ml/kg pro Stunde, bei 70 kg also 35 ml. So sieht man früh, ob die Behandlung wirkt.',
    'Verbrauchskoagulopathie': 'Die Gerinnung läuft überall im Körper an und verbraucht dabei Thrombozyten und Gerinnungsfaktoren. Danach blutet der Patient, zum Beispiel aus Einstichstellen, obwohl gleichzeitig kleine Gefäße verstopft sind.',
    'Kristalloide': 'Infusionslösungen aus Wasser und Salzen, z. B. balancierte Vollelektrolytlösung. Sie sind im Schock die erste Wahl, wenn Volumen fehlt.'
  },
  flashcards: [
    { q: 'Was ist ein Schock (medizinische Definition)?', a: 'Akutes Kreislaufversagen mit Missverhältnis von O₂-Angebot und -Bedarf der Gewebe.' },
    { q: 'Welche vier Schockformen gibt es?', a: 'Hypovolämisch, kardiogen, obstruktiv, distributiv (septisch, anaphylaktisch, neurogen).' },
    { q: 'Wie berechnet man den Schockindex, und ab wann ist er verdächtig?', a: 'Herzfrequenz / systolischer Blutdruck; > 1 verdächtig auf Schock.' },
    { q: 'Was ist die häufigste Ursache des kardiogenen Schocks?', a: 'Akuter Myokardinfarkt.' },
    { q: 'Welcher Schock geht mit Bradykardie und warmer Haut einher?', a: 'Neurogener Schock.' },
    { q: 'Welches Medikament ist im Schock der Vasopressor der Wahl?', a: 'Noradrenalin.' },
    { q: 'Welches Medikament stärkt im Schock die Pumpkraft des Herzens, wenn das Herzzeitvolumen niedrig ist?', a: 'Dobutamin.' },
    { q: 'Ab welchem Blutverlust (in %) fällt typischerweise der Blutdruck?', a: 'Ab ca. 30 % (Klasse III).' },
    { q: 'Wie ist der zentrale Venendruck (ZVD) im kardiogenen, wie im hypovolämischen Schock?', a: 'Kardiogen erhöht (Rückstau), hypovolämisch erniedrigt.' },
    { q: 'Welche Nebenwirkungen hat eine Therapie mit Katecholaminen?', a: 'Tachyarrhythmien, erhöhter myokardialer O₂-Verbrauch bis Ischämie, Nachlasterhöhung, Wirkverlust durch β-Rezeptor-Herunterregulation.' },
    { q: 'Bei welchen Patienten darf man keine Schocklagerung (Beine hoch) machen?', a: 'Bei kardiogenem Schock, Schädel-Hirn-Trauma (SHT), Wirbelsäulen- oder Beckenverletzung.' },
    { q: 'Warum steigt im Schock das Laktat?', a: 'Ohne genug Sauerstoff gewinnen die Zellen Energie anaerob; dabei entsteht Laktat. Über 2 mmol/l ist verdächtig.' },
    { q: 'Warum ist der Hb direkt nach einer Blutung oft normal?', a: 'Zellen und Plasma gehen gemeinsam verloren. Erst nachströmende Flüssigkeit oder Infusionen verdünnen das Blut.' },
    { q: 'Gestaute Halsvenen, Lunge frei, Schock – woran denken Sie?', a: 'Obstruktiver Schock (Lungenembolie, Tamponade, Spannungspneumothorax) oder Rechtsherzinfarkt.' },
    { q: 'Welches Medikament geben Sie beim anaphylaktischen Schock zuerst, wie viel und wohin?', a: 'Adrenalin 0,5 mg i. m. in den seitlichen Oberschenkel (Erwachsene).' },
    { q: 'Warum täuscht der Schockindex bei Patienten unter Betablocker?', a: 'Der Puls steigt trotz Schock kaum. Haut, Bewusstsein, Urin und Laktat sind dann verlässlicher.' },
    { q: 'Welche Bildgebung machen Sie zuerst, um die Schockform zu klären?', a: 'Echokardiographie mit Notfallultraschall am Bett.' },
    { q: 'Welche Laborwerte sprechen für eine disseminierte intravasale Gerinnung (DIC)?', a: 'Thrombozyten ↓, Fibrinogen ↓, Quick ↓, D-Dimere ↑. Entscheidend ist der Verlauf.' }
  ],
  pruefung: [
    { q: 'Ein Patient hat RR 80/50 mmHg und HF 130/min. Wie gehen Sie vor?', a: 'Ich gehe von einem Schock aus und arbeite nach ABCDE: Sauerstoff, Monitoring, zwei großlumige Zugänge und Blutabnahme mit BGA und Laktat. Parallel kläre ich die Schockform mit Anamnese, Haut, Halsvenen, Auskultation, EKG und Point-of-Care-Sonographie. Ohne Zeichen der Herzinsuffizienz gebe ich einen kristalloiden Bolus und beurteile die Reaktion. Gezielt behandle ich die Ursache, also Blutstillung, Antibiose, Adrenalin bei Anaphylaxie, Revaskularisation oder Entlastung einer Tamponade, und gebe bei fehlender Stabilisierung Noradrenalin mit Ziel-MAP ≥ 65 mmHg.' },
    { q: 'Wie unterscheiden Sie klinisch die Schockformen?', a: 'Beim hypovolämischen Schock sind die Halsvenen leer, die Haut kalt und blass, und es gibt oft eine Blutungs- oder Verlustanamnese. Beim kardiogenen Schock sind die Halsvenen gestaut, der Patient ist dyspnoisch mit Rasselgeräuschen und hat häufig Brustschmerz oder Infarktzeichen im EKG. Beim obstruktiven Schock finde ich gestaute Halsvenen ohne Lungenstauung, etwa mit einseitig fehlendem Atemgeräusch beim Spannungspneumothorax. Septischer und anaphylaktischer Schock zeigen anfangs oft warme Haut, die Anaphylaxie zusätzlich Urtikaria und Bronchospasmus; der neurogene Schock fällt durch Bradykardie bei warmer Haut auf.' },
    { q: 'Wie behandeln Sie einen kardiogenen Schock bei STEMI?', a: 'Der Patient wird ohne Zeitverlust ins Herzkatheterlabor gebracht, wo die verursachende Läsion mit PCI eröffnet wird. Vorher und begleitend lagere ich ihn mit erhöhtem Oberkörper, gebe Sauerstoff nach Sättigung und lege ein arterielles Monitoring. Zur Kreislaufstabilisierung gebe ich Noradrenalin für den Blutdruck und Dobutamin für die Kontraktilität. Mechanische Unterstützungssysteme kommen nur bei ausgewählten Patienten in Frage, eine IABP nicht routinemäßig.' },
    { q: 'Was verstehen Sie unter der Schockspirale?', a: 'Die Schockspirale ist ein Teufelskreis, der den Schock unabhängig von der Ursache verschlimmert. Durch die Minderdurchblutung fehlt den Zellen Sauerstoff, sie bilden Laktat, und es entsteht eine Azidose. Diese schwächt Herz und Gefäße, die Kapillaren werden undicht, und Flüssigkeit tritt ins Gewebe aus. Dadurch sinkt das Gefäßvolumen weiter, und Mikrothromben stören zusätzlich die kleinsten Gefäße. Am Ende versagen Niere, Lunge, Leber, Darm und Gerinnung. Deshalb behandle ich früh und gleichzeitig Kreislauf und Ursache.' },
    { q: 'Wann geben Sie im Schock Volumen, und wann sind Sie vorsichtig?', a: 'Volumen gebe ich, wenn Füllung fehlt: bei Blutung, Flüssigkeitsverlust, Sepsis und Anaphylaxie. Ich gebe 250 bis 500 Milliliter einer balancierten Kristalloidlösung zügig und prüfe danach Puls, Blutdruck, Haut und Lunge. Vorsichtig bin ich beim kardiogenen Schock mit Lungenstauung, weil das schwache Herz das Volumen nicht weiterpumpen kann. Auch bei der Lungenembolie überdehnt viel Volumen das rechte Herz. Beim Rechtsherzinfarkt mit freier Lunge kann eine kleine Menge dagegen helfen. Ist der Patient nach dem ersten Volumen nicht stabil, beginne ich Noradrenalin und prüfe mit Ultraschall, ob weiteres Volumen nützt.' },
    { q: 'Ein Schockpatient auf der Intensivstation blutet plötzlich aus allen Einstichstellen. Woran denken Sie?', a: 'Ich denke an eine disseminierte intravasale Gerinnung, also eine Verbrauchskoagulopathie. Im Schock wird die Gerinnung überall aktiviert, es entstehen Mikrothromben, und dabei werden Thrombozyten und Gerinnungsfaktoren verbraucht. Ich bestimme Thrombozyten, Fibrinogen, Quick, aPTT und D-Dimere und wiederhole die Werte, weil der Verlauf entscheidet. An erster Stelle behandle ich die Ursache, zum Beispiel die Sepsis. Bei Blutung ersetze ich Plasma, Thrombozyten und Fibrinogen. Heparin gebe ich bei manifester Blutung nicht, und ich informiere sofort den Oberarzt.' }
  ],
  mcqs: [
    { q: 'Patient nach Motorradunfall: RR 70/40, HF 45/min, warme Haut, schlaffe Lähmung der Beine. Welche Schockform?', options: ['Hämorrhagischer Schock', 'Neurogener Schock', 'Kardiogener Schock', 'Septischer Schock'], answer: 1, explain: 'B richtig: Sympathikusausfall bei Rückenmarkverletzung → Vasodilatation mit Bradykardie und warmer Haut. A falsch: hier Tachykardie und kalte Haut. C falsch: kein Hinweis auf Pumpversagen. D falsch: keine Infektion, akuter Beginn nach Trauma.' },
    { q: '68-Jährige, seit zwei Stunden Brustdruck: RR 82/60 mmHg, HF 116/min, kalte Haut, Rasselgeräusche beidseits, ST-Hebungen in V1–V4. Was ist jetzt am wichtigsten?', options: ['1000 ml Kristalloide im Schuss', 'Beine hoch lagern und abwarten', 'Sofortige Koronarangiographie mit PCI, dabei Kreislauf stützen', 'Troponin abwarten', 'Nitroglycerin gegen den Brustdruck'], answer: 2, explain: 'C richtig: kardiogener Schock durch Vorderwandinfarkt; nur das Öffnen des Gefäßes behebt die Ursache. A falsch: Das schwache Herz staut das Volumen in die Lunge. B falsch: mehr Rückstrom verschlechtert das Lungenödem, richtig ist Oberkörper hoch. D falsch: Bei ST-Hebung und Schock wartet man nicht auf Labor. E falsch: Nitrate senken den Blutdruck weiter, unter 90 mmHg sind sie kontraindiziert. Merkhilfe: Pumpe defekt – Rohr am Herzen öffnen, nicht auffüllen.' },
    { q: 'Zehn Minuten nach einer Antibiotika-Infusion: Quaddeln, Giemen, RR 75/40 mmHg. Welche erste medikamentöse Maßnahme nach Stoppen der Infusion?', options: ['Prednisolon 250 mg i. v.', 'Clemastin 2 mg i. v.', 'Noradrenalin-Perfusor', 'Adrenalin 0,5 mg i. m.', 'Salbutamol inhalativ'], answer: 3, explain: 'D richtig: Adrenalin verengt Gefäße, öffnet Bronchien und bremst die Mastzellen. A falsch: Kortison wirkt erst nach Stunden. B falsch: Antihistaminika lindern Juckreiz, nicht den Schock. C falsch: erst später, wenn Adrenalin und Volumen nicht reichen. E falsch: hilft nur den Bronchien, darf ergänzen. Merkhilfe: Anaphylaxie = Adrenalin in den Oberschenkel, alles andere danach.' },
    { q: 'Schock, gestaute Halsvenen, Lunge auf beiden Seiten gut belüftet und ohne Rasselgeräusche. Das Echo zeigt viel Flüssigkeit um ein kaum gefülltes Herz. Welche Therapie?', options: ['Perikardpunktion', 'Furosemid i. v.', 'Thoraxdrainage', 'Systemische Lyse', 'Nur Dobutamin'], answer: 0, explain: 'A richtig: Perikardtamponade; erst das Ablassen lässt das Herz wieder füllen. B falsch: Entwässern senkt die Füllung weiter. C falsch: Beim Spannungspneumothorax wäre eine Seite still. D falsch: Lyse gehört zur Lungenembolie und würde hier die Blutung in den Herzbeutel verstärken. E falsch: Ein Herz, das sich nicht füllt, kann auch stärker schlagend nichts auswerfen. Merkhilfe: Hindernis entfernen, nicht die Pumpe antreiben.' },
    { q: 'Welcher Befund zeigt am ehesten einen kompensierten Schock?', options: ['RR 118/80, HF 112, kalte Hände, Laktat 4,1 mmol/l', 'RR 92/58, HF 60, warme Hände, Laktat 0,8 mmol/l, sportliche Frau', 'RR 170/95, HF 80, Kopfschmerz', 'RR 60/30, HF 140, bewusstlos'], answer: 0, explain: 'A richtig: Der Blutdruck wird durch Tachykardie und enge Gefäße gehalten, aber kalte Haut und Laktat zeigen die Minderdurchblutung. B falsch: niedriger Druck ohne Minderdurchblutung ist bei jungen Sportlichen normal. C falsch: Hypertonie ohne Schockzeichen. D falsch: dekompensierter Schock. Merkhilfe: Nicht der Druck entscheidet, sondern die Durchblutung.' },
    { q: 'Patient im septischen Schock, nach 30 ml/kg Kristalloiden MAP 52 mmHg, bisher nur zwei gute periphere Zugänge. Was tun Sie?', options: ['Weitere 3 Liter geben, bis der Zentralkatheter liegt', 'Dopamin-Perfusor starten', 'Noradrenalin sofort über einen sicheren peripheren Zugang beginnen', 'Dobutamin als erstes Mittel geben', 'HES 500 ml geben'], answer: 2, explain: 'C richtig: Noradrenalin ist erste Wahl; der Start darf peripher erfolgen, weil langer niedriger Druck die Organe schädigt. Einstichstelle eng kontrollieren. A falsch: zu viel Volumen führt zu Ödemen und Lungenversagen. B falsch: Dopamin verursacht mehr Arrhythmien. D falsch: Dobutamin stärkt das Herz, hier sind aber die Gefäße zu weit. E falsch: HES schadet der Niere. Merkhilfe: Rohre zu weit – Noradrenalin.' }
  ]
});
