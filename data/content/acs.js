STUDY_CONTENT.add({
  units: ['acs'],
  title: 'Akutes Koronarsyndrom und Myokardinfarkt',
  verified: '2026-12-22',
  tiefe: 'voll',
  guidelines: [
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC, 2023)',
    'Vierte universelle Definition des Myokardinfarkts (ESC/ACC/AHA/WHF, 2018)',
    'ERC-Leitlinien Reanimation – Akutes Koronarsyndrom (ERC, 2021)'
  ],
  sources: ['Amboss-Zusammenfassung S. 77–84', 'Lernkarten S. 106–110', '444 S. 29–43 (EKG-Beispiele, handschriftliche Notizen)', 'Lehrbuch KP Medizin S. 21–22, 143–148', 'Last Minute Pharmakologie S. 82', '50 EKG-Fälle S. 66–67, 83–84, 91–92, 194–195', 'EKG-Kurs S. 77–91'],
  lecture: [
    { h: '1. Einführung', html: `<p>Das <b>akute Koronarsyndrom (ACS)</b> ist kein einzelnes Krankheitsbild, sondern eine <b>Arbeitsdiagnose</b> für den Notfall: Ein Patient hat Beschwerden, die zu einer plötzlichen Durchblutungsstörung des Herzmuskels passen. Am Krankenbett wissen Sie noch nicht, ob gerade Herzmuskel stirbt. Zwei Untersuchungen teilen das ACS ein: das Elektrokardiogramm (EKG) in den ersten Minuten und das Troponin (Eiweiß aus dem Herzmuskel) in der ersten Stunde.</p>
<table><tr><th>Form</th><th>EKG</th><th>Troponin</th><th>Was im Gefäß passiert</th></tr>
<tr><td><b>ST-Hebungsinfarkt (STEMI)</b></td><td>anhaltende ST-Hebung oder gleichwertiges Bild</td><td>steigt; Sie warten aber nicht darauf</td><td>Kranzgefäß meist ganz verschlossen</td></tr>
<tr><td><b>Nicht-ST-Hebungsinfarkt (NSTEMI)</b></td><td>ST-Senkung, negatives T oder normal</td><td>steigt oder fällt deutlich</td><td>meist Restfluss, Muskel stirbt vor allem innen</td></tr>
<tr><td><b>Instabile Angina pectoris</b></td><td>wie NSTEMI oder normal</td><td>kein bedeutsamer Anstieg</td><td>Durchblutung bedroht, noch kein nachweisbarer Zelltod</td></tr></table>
<p>NSTEMI und instabile Angina pectoris heißen zusammen <b>NSTE-ACS</b> (ACS ohne ST-Hebung).</p>
<p class="kt"><b>Merke:</b> Das EKG entscheidet über die Eile, das Troponin über den Namen. Beim STEMI wartet man nicht auf das Labor.</p>
<p><b>Warum das wichtig ist:</b> Jede Minute Verschluss kostet Herzmuskel, und Herzmuskel wächst nicht nach („time is muscle“). Außerdem kann jederzeit Kammerflimmern auftreten. Deshalb arbeiten Sie hier anders als sonst: Diagnose, Behandlung und Organisation laufen gleichzeitig.</p>
<p class="kt"><b>Merke:</b> Zwei Gefahren von der ersten Minute an: Muskelverlust und Kammerflimmern. Darum schnelles EKG und Defibrillator am Bett.</p>` },
    { h: '2. Grundlagen', html: `<p><b>Die Kranzgefäße:</b> Aus der Aorta entspringen eine rechte und eine linke Koronararterie. Die linke beginnt mit dem kurzen <b>Hauptstamm</b> und teilt sich in <b>RIVA</b> (Vorderwand) und <b>RCX</b> (Seitenwand). Die rechte Koronararterie (<b>RCA</b>) versorgt bei den meisten Menschen die Unterwand, die rechte Kammer und den AV-Knoten. Mit dieser Karte im Kopf verstehen Sie EKG und Komplikationen.</p>
<table><tr><th>Region</th><th>Ableitungen mit ST-Hebung</th><th>Gefäß</th><th>Typische Gefahr</th></tr>
<tr><td>Vorderwand</td><td>V1–V4, bei großem Infarkt bis V6, I, aVL</td><td>RIVA</td><td>Pumpversagen, Kammerflimmern, Thrombus in der Kammer</td></tr>
<tr><td>Seitenwand</td><td>I, aVL, V5–V6</td><td>RCX oder Diagonalast</td><td>wird im EKG leicht übersehen</td></tr>
<tr><td>Unterwand (inferior)</td><td>II, III, aVF</td><td>RCA, seltener RCX</td><td>Bradykardie, AV-Block, Beteiligung der rechten Kammer</td></tr>
<tr><td>Hinterwand (posterior)</td><td>V7–V9 (≥ 0,5 mm); in V1–V3 spiegelbildlich ST-Senkung</td><td>RCX oder RCA</td><td>wird als „nur ST-Senkung“ verkannt</td></tr>
<tr><td>Rechte Kammer</td><td>V3R, V4R</td><td>RCA nahe am Abgang</td><td>Blutdruckabfall, besonders nach Nitrat</td></tr></table>
<p>Im Klinikalltag sagen viele „Hinterwandinfarkt“ und meinen den inferioren Infarkt (II, III, aVF). Sagen Sie in der Prüfung genau, welche Ableitungen betroffen sind.</p>
<p class="kt"><b>Merke:</b> V1–V4 = RIVA = Pumpe in Gefahr. II, III, aVF = meist RCA = Rhythmus und rechte Kammer in Gefahr.</p>
<p><b>Warum die Innenschicht zuerst stirbt:</b> Die großen Kranzgefäße liegen außen auf dem Herzen, ihre Äste ziehen nach innen. Die Innenschicht liegt am Ende der Leitung und steht unter dem höchsten Druck. Bei Mangel leidet sie zuerst (oft ST-Senkung). Ist das Gefäß ganz zu, breitet sich der Schaden durch die ganze Wand aus (transmural, ST-Hebung).</p>
<p class="kt"><b>Merke:</b> ST-Senkung = eher Innenschicht. ST-Hebung = ganze Wanddicke, Gefäß sofort öffnen.</p>
<p><b>Troponin:</b> Troponin T und I sind Bauteile der Muskelfaser im Herzen. Stirbt eine Herzmuskelzelle, gelangen sie ins Blut. Hochsensitive Tests (hs-Troponin) zeigen das schon nach etwa einer Stunde; der Wert bleibt ein bis zwei Wochen erhöht. Troponin beweist den <b>Schaden</b>, nicht seine <b>Ursache</b>.</p>
<p class="kt"><b>Merke:</b> Erhöhtes Troponin allein ist kein Infarkt. Es braucht zusätzlich Zeichen einer Durchblutungsstörung.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Vom Plaque zum Verschluss:</b> Über Jahre lagert sich Fett in der Gefäßwand ab (→ Thema KHK). Ein weicher Plaque mit dünner Deckschicht kann plötzlich aufreißen. Das Blut trifft auf Material, das die Gerinnung startet: Blutplättchen haften an, verkleben, ein Gerinnsel wächst. Verschließt es das Gefäß, entsteht meist ein STEMI, bei Restfluss eher ein NSTEMI. Daraus folgt die Behandlung: Plättchen hemmen, Gerinnung hemmen, Gefäß öffnen. Überraschend, aber typisch: Oft reißt ein Plaque, der das Gefäß vorher nur wenig eingeengt hat. Deshalb hatten viele Patienten nie Angina pectoris.</p>
<p class="kt"><b>Merke:</b> Riss → Plättchen → Gerinnsel → Verschluss. Jede Stufe hat ihr Medikament oder ihren Eingriff.</p>
<p><b>Nicht jeder Infarkt ist ein Gerinnsel.</b> Die universelle Definition (2018) unterscheidet fünf Typen:</p>
<table><tr><th>Typ</th><th>Ursache</th><th>Folge für Sie</th></tr>
<tr><td>1</td><td>Plaque reißt, Gerinnsel im Kranzgefäß</td><td>klassische ACS-Behandlung</td></tr>
<tr><td>2</td><td>Sauerstoffbedarf und Angebot passen nicht zusammen: schnelle Rhythmusstörung, Blutarmut, Schock, Gefäßkrampf (auch durch Kokain), Einriss der Kranzarterie</td><td>zuerst die Ursache behandeln, z. B. Blutung stoppen</td></tr>
<tr><td>3</td><td>Herztod mit Infarktzeichen, bevor Blutwerte vorlagen</td><td>Diagnose im Nachhinein</td></tr>
<tr><td>4</td><td>Folge eines Kathetereingriffs, z. B. Gerinnsel im Stent</td><td>nach Stent und Tabletteneinnahme fragen</td></tr>
<tr><td>5</td><td>Folge einer Bypass-Operation</td><td>Herzchirurgie einbeziehen</td></tr></table>
<p class="kt"><b>Merke:</b> Typ 1 = Gerinnsel, Typ 2 = Missverhältnis. Beim blutenden Patienten mit Troponinanstieg wäre starke Gerinnungshemmung gefährlich.</p>
<p><b>Was danach passiert:</b> Der betroffene Muskel zieht sich schon nach Sekunden schlecht zusammen, nach etwa 20 Minuten beginnen Zellen abzusterben. In den ersten Tagen ist die Wand weich und kann reißen. Nach Wochen entsteht eine Narbe. Sie pumpt nicht mit, kann sich ausbeulen (Aneurysma) und Rhythmusstörungen auslösen.</p>
<p class="kt"><b>Merke:</b> Stunden = Rhythmus, Tage = Riss, Wochen bis Jahre = Narbe, Herzschwäche, Aneurysma.</p>` },
    { h: '4. Klinik', html: `<p><b>Das typische Bild:</b> Druck, Enge oder Brennen hinter dem Brustbein, länger als 20 Minuten, in Ruhe, oft mit Ausstrahlung. Viele Patienten legen die Faust auf die Brust. Dazu kommen Zeichen des erregten vegetativen Nervensystems.</p>
<table><tr><th>Symptom</th><th>Warum es entsteht</th></tr>
<tr><td>Druck hinter dem Brustbein, Ausstrahlung in Arme, Hals, Unterkiefer, Rücken, Oberbauch</td><td>Schmerzfasern des Herzens treffen im Rückenmark auf Nerven dieser Körperregionen</td></tr>
<tr><td>Kaltschweiß, Blässe, Todesangst</td><td>starke Aktivierung des Sympathikus</td></tr>
<tr><td>Übelkeit, Erbrechen, langsamer Puls</td><td>Reizung des Vagusnervs, vor allem bei inferiorem Infarkt</td></tr>
<tr><td>Atemnot</td><td>linke Kammer pumpt schlechter, Blut staut sich in die Lunge</td></tr>
<tr><td>Bewusstlosigkeit</td><td>Rhythmusstörung oder Blutdruckabfall</td></tr></table>
<p class="kt"><b>Merke:</b> Mehr als 20 Minuten Druck in Ruhe mit Kaltschweiß = ACS, bis das Gegenteil bewiesen ist.</p>
<p><b>Untypische Verläufe:</b> Ältere Menschen, Frauen, Patienten mit Diabetes oder Niereninsuffizienz haben häufiger nur Luftnot, Schwäche, Übelkeit oder Oberbauchschmerz. Bei Diabetes können Schmerznerven geschädigt sein: Der Infarkt bleibt „stumm“. Druck auf der Brust ist aber auch bei Frauen das häufigste Symptom. Schreiben Sie deshalb bei Oberbauchschmerz oder plötzlicher Schwäche in diesen Gruppen großzügig ein EKG.</p>
<p class="kt"><b>Merke:</b> Diabetes + plötzliche Luftnot oder Oberbauchschmerz → EKG und Troponin, auch ohne Brustschmerz.</p>
<p><b>Wann ist eine Angina instabil?</b> Wenn sie neu und schon bei geringer Belastung auftritt, wenn sie häufiger, stärker oder länger wird, oder wenn sie in Ruhe kommt. Stabile Angina ist dagegen vorhersehbar und endet nach wenigen Minuten Ruhe.</p>
<p class="kt"><b>Merke:</b> Neu, zunehmend oder in Ruhe = instabil = ins Krankenhaus.</p>` },
    { h: '5. Anamnese', html: `<p>Die Anamnese darf das EKG nicht verzögern: Während Sie fragen, klebt die Pflege die Elektroden. Stellen Sie zuerst die Fragen, die eine Entscheidung ändern.</p>
<table><tr><th>Ziel</th><th>So fragen Sie</th><th>Worauf es ankommt</th></tr>
<tr><td>Beginn</td><td>„Wann genau hat der Schmerz angefangen? War er seitdem einmal ganz weg?“</td><td>Uhrzeit notieren; unter 12 Stunden ist die Wiedereröffnung beim STEMI immer angezeigt</td></tr>
<tr><td>Charakter</td><td>„Wie fühlt es sich an: Druck, Brennen, Stechen? Strahlt es aus? Wird es beim Einatmen oder beim Drücken stärker?“</td><td>Druck spricht für das Herz; atem- oder druckabhängig eher dagegen, schließt es aber nicht aus</td></tr>
<tr><td>Gefährliche Alternative</td><td>„War der Schmerz sofort maximal, reißend, zwischen den Schulterblättern?“</td><td>Aortendissektion: Gerinnungshemmung und Lyse wären lebensgefährlich</td></tr>
<tr><td>Begleitzeichen</td><td>„Haben Sie Luftnot, Übelkeit, Schwitzen? Waren Sie bewusstlos?“</td><td>Schweregrad</td></tr>
<tr><td>Vorgeschichte</td><td>„Hatten Sie schon einen Infarkt, einen Stent oder eine Bypass-Operation? Haben Sie ein altes EKG?“</td><td>Vergleichs-EKG; Gerinnsel im Stent</td></tr>
<tr><td>Medikamente</td><td>„Nehmen Sie Blutverdünner? Haben Sie in letzter Zeit Tabletten weggelassen? Haben Sie in den letzten zwei Tagen ein Potenzmittel genommen?“</td><td>Blutungsrisiko; abgesetzter Plättchenhemmer; Nitrat verboten</td></tr>
<tr><td>Blutungsrisiko</td><td>„Hatten Sie einen Schlaganfall, eine Hirnblutung, ein Magengeschwür, eine Operation oder einen Sturz auf den Kopf?“</td><td>Lyse möglich? Prasugrel möglich?</td></tr>
<tr><td>Allergie, Niere</td><td>„Vertragen Sie Kontrastmittel und Aspirin? Ist die Niere krank?“</td><td>Vorbereitung auf den Herzkatheter</td></tr>
<tr><td>Risikofaktoren</td><td>„Rauchen Sie? Haben Sie Bluthochdruck, Zucker, hohes Cholesterin? Gab es Infarkte in der Familie? Nehmen Sie Drogen, zum Beispiel Kokain?“</td><td>stützen den Verdacht; fehlende Risikofaktoren schließen nichts aus</td></tr></table>
<p class="kt"><b>Merke:</b> Vier Fragen vor der ersten Spritze: Beginn? Reißender Rückenschmerz? Blutverdünner oder Blutung? Potenzmittel?</p>
<p><b>Patientensprache:</b> statt „Wir machen eine Koronarangiographie mit PCI“ → „Ein Herzkranzgefäß ist wahrscheinlich verstopft. Wir gehen mit einem dünnen Schlauch über das Handgelenk zum Herzen, öffnen das Gefäß und setzen eine kleine Gefäßstütze ein.“ In die Akte schreiben Sie: „Seit 7:40 Uhr anhaltender retrosternaler Druck (8/10) mit Ausstrahlung in den linken Arm, Kaltschweißigkeit, keine Synkope.“</p>
<p class="kt"><b>Merke:</b> Den Beginn als Uhrzeit dokumentieren, nicht als „seit heute Morgen“.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Sie untersuchen kurz und gezielt nach dem ABCDE-Schema. Beim unkomplizierten Infarkt ist der Befund oft normal. Die Untersuchung soll drei Fragen beantworten: Ist der Kreislauf stabil? Ist die Lunge gestaut? Spricht etwas für eine andere Ursache?</p>
<table><tr><th>Was Sie tun</th><th>Befund</th><th>Bedeutung</th></tr>
<tr><td>Haut ansehen und anfassen, Rekapillarzeit prüfen</td><td>blass, kalt, feucht; über 2 Sekunden</td><td>Stress oder beginnender Schock</td></tr>
<tr><td>Blutdruck an <b>beiden</b> Armen, Pulse tasten</td><td>deutlicher Seitenunterschied (über 20 mmHg)</td><td>an Aortendissektion denken</td></tr>
<tr><td>Halsvenen bei 45° ansehen</td><td>gestaut bei freier Lunge und niedrigem Druck</td><td>Infarkt der rechten Kammer, Tamponade, Lungenembolie</td></tr>
<tr><td>Lunge abhören</td><td>feuchte Rasselgeräusche; einseitig fehlendes Atemgeräusch</td><td>Linksherzinsuffizienz; Pneumothorax</td></tr>
<tr><td>Herz abhören</td><td>3. Herzton; neues Systolikum; Reiben</td><td>Pumpschwäche; Mitralinsuffizienz oder Septumriss; Perikarditis</td></tr>
<tr><td>Bauch und Beine</td><td>Abwehrspannung; einseitige Schwellung</td><td>Bauchursache; Thrombose mit Lungenembolie</td></tr></table>
<p class="kt"><b>Merke:</b> Normaler Untersuchungsbefund schließt einen Infarkt nicht aus.</p>
<p><b>Killip-Klassen:</b> Sie ordnen den Infarkt am Bett nach der Herzschwäche. Je höher die Klasse, desto höher die Sterblichkeit.</p>
<table><tr><th>Klasse</th><th>Befund</th></tr>
<tr><td>I</td><td>keine Rasselgeräusche, kein 3. Herzton</td></tr>
<tr><td>II</td><td>Rasselgeräusche in den unteren Lungenabschnitten, 3. Herzton oder gestaute Halsvenen</td></tr>
<tr><td>III</td><td>Lungenödem: Rasselgeräusche über der ganzen Lunge</td></tr>
<tr><td>IV</td><td>kardiogener Schock: systolisch unter 90 mmHg, kalte Haut, wenig Urin, verwirrt</td></tr></table>
<p><b>Dokumentation:</b> „Pat. wach, kaltschweißig, RR re. 138/84, li. 135/80 mmHg, HF 96/min rhythmisch, SpO₂ 96 % Raumluft. Lunge frei, kein Geräusch, keine Ödeme. Killip I.“</p>
<p class="kt"><b>Merke:</b> Nach einem Infarkt täglich abhören: Ein neues lautes Systolikum ist ein Alarmzeichen.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Schritt 1 – 12-Kanal-EKG in höchstens 10 Minuten nach dem ersten Kontakt.</b> Die Pflege schreibt es, ein Arzt beurteilt es sofort und unterschreibt mit Uhrzeit. Bei inferiorem Infarkt lassen Sie zusätzlich die rechten Ableitungen V3R/V4R schreiben, bei ST-Senkung in V1–V3 die hinteren V7–V9. Ist das EKG unauffällig und hält der Schmerz an, wird es nach 15–30 Minuten wiederholt. Ein Vergleich mit einem alten EKG hilft, neue von alten Veränderungen zu trennen.</p>
<p><b>So messen Sie eine ST-Hebung:</b> am J-Punkt, also dort, wo der QRS-Komplex endet. Nötig sind mindestens zwei benachbarte Ableitungen.</p>
<table><tr><th>Ableitung</th><th>Grenzwert der ST-Hebung</th></tr>
<tr><td>alle außer V2–V3</td><td>≥ 1 mm (0,1 mV)</td></tr>
<tr><td>V2–V3, Männer unter 40 Jahren</td><td>≥ 2,5 mm</td></tr>
<tr><td>V2–V3, Männer ab 40 Jahren</td><td>≥ 2 mm</td></tr>
<tr><td>V2–V3, Frauen</td><td>≥ 1,5 mm</td></tr>
<tr><td>V7–V9, V3R/V4R</td><td>≥ 0,5 mm (V3R/V4R bei Männern unter 30 Jahren ≥ 1 mm)</td></tr></table>
<p>Suchen Sie danach die <b>spiegelbildliche ST-Senkung</b> auf der Gegenseite, zum Beispiel in I und aVL bei Hebung in II, III, aVF. Sie macht den Infarkt sehr wahrscheinlich. Bei der Perikarditis fehlt sie meist.</p>
<p class="kt"><b>Merke:</b> Hebung in Nachbarn + Senkung gegenüber = STEMI. Diffuse Hebung ohne Senkung gegenüber = eher Perikarditis.</p>
<p><b>Bilder, die Sie wie einen STEMI behandeln:</b> posteriorer Infarkt; Schenkelblock oder Schrittmacher-EKG mit anhaltenden typischen Beschwerden; ST-Hebung in aVR mit Senkung in vielen anderen Ableitungen, vor allem bei instabilem Kreislauf (Hauptstamm oder mehrere Gefäße). Beim Linksschenkelblock helfen die Sgarbossa-Kriterien in „Kurz &amp; knapp“.</p>
<p class="kt"><b>Merke:</b> „Keine ST-Hebung“ heißt nicht „kein Verschluss“. Bei anhaltendem Schmerz Kardiologie anrufen.</p>
<p><b>EKG-Stadien:</b> Erst wird das T hoch und spitz (Minuten), dann hebt sich ST (Minuten bis Stunden). Später sinkt ST, das R wird klein, es entsteht ein tiefes breites Q, und das T wird negativ (Stunden bis Tage). Als Narbe bleibt oft das Q. Ein hohes spitzes T gibt es auch bei zu hohem Kalium: Kaliumwert prüfen.</p>
<p class="kt"><b>Merke:</b> Hohes T → ST-Hebung → Q und negatives T → Narben-Q.</p>
<p><b>Schritt 2 – Labor:</b> hs-Troponin sofort und nach 1 Stunde (oder 2 Stunden), Blutbild (Anämie? Thrombozyten?), Elektrolyte, Kreatinin (Kontrastmittel, Dosierung), Gerinnung, Glukose, Lipide, CRP; NT-proBNP bei Luftnot. CK-MB braucht man für die Diagnose nicht mehr. Jeder Hersteller hat eigene Grenzwerte. Beispiel für hs-Troponin T:</p>
<table><tr><th>Ergebnis (hs-Troponin T)</th><th>Deutung</th><th>Nächster Schritt</th></tr>
<tr><td>0 h unter 5 ng/l und Schmerzbeginn vor mehr als 3 Stunden, oder 0 h unter 12 ng/l und Anstieg in 1 h unter 3 ng/l</td><td>Infarkt sehr unwahrscheinlich</td><td>andere Ursache suchen; Entlassung nur, wenn Klinik und EKG passen</td></tr>
<tr><td>0 h ab 52 ng/l oder Änderung in 1 h ab 5 ng/l</td><td>Infarkt wahrscheinlich</td><td>Aufnahme, Katheter planen</td></tr>
<tr><td>dazwischen</td><td>Beobachtungszone</td><td>dritte Messung nach 3 h, Echo</td></tr></table>
<p class="kt"><b>Merke:</b> Hoher Wert oder schneller Anstieg = Infarkt wahrscheinlich. Stabil leicht erhöht = eher chronischer Schaden, z. B. Niere oder Herzschwäche.</p>
<p><b>Schritt 3 – Echokardiographie am Bett:</b> Sie zeigt, ob ein Wandabschnitt schlecht arbeitet, wie gut die Pumpe ist und ob eine andere Ursache vorliegt (Perikarderguss, große rechte Kammer bei Lungenembolie, erweiterte Aorta). Beim klaren STEMI darf sie den Katheter nicht verzögern.</p>
<p><b>Schritt 4 – Koronarangiographie:</b> Der Kardiologe spritzt Kontrastmittel in die Kranzgefäße, meist über die Arterie am Handgelenk (weniger Blutungen als über die Leiste). Er sieht den Verschluss und kann ihn gleich öffnen. Bei niedrigem Risiko und unklarem Befund ist ein Koronar-CT eine Alternative. Findet man keine Engstelle, obwohl ein Infarkt vorliegt (<b>MINOCA</b>), klärt ein Kardio-MRT, ob es eine Myokarditis, ein Takotsubo-Syndrom oder ein echter Infarkt war.</p>
<p class="kt"><b>Merke:</b> EKG in 10 Minuten, Troponin 0/1 h, Echo ohne Zeitverlust, Katheter nach Risiko.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Vor der Gerinnungshemmung fragen Sie sich immer: Könnte es eine Aortendissektion sein? Sie kann sogar selbst einen Infarkt auslösen, wenn sie ein Kranzgefäß verlegt.</p>
<table class="mix"><tr><th>Krankheitsbild</th><th>Schmerz und Klinik</th><th>Was den Unterschied macht</th></tr>
<tr><td><b>ACS</b></td><td>Druck, zunehmend über Minuten, Kaltschweiß</td><td>umschriebene ST-Veränderung, Troponin-Dynamik, Wandbewegungsstörung</td></tr>
<tr><td><b>Aortendissektion</b></td><td>schlagartig maximal, reißend, wandernd</td><td>Puls- und Blutdruckdifferenz, neurologische Ausfälle, breites Mediastinum → CT-Angiographie</td></tr>
<tr><td><b>Lungenembolie</b></td><td>plötzliche Luftnot, atemabhängiger Schmerz</td><td>SpO₂ niedrig, Beinschwellung, Rechtsherzbelastung → CT-Angiographie</td></tr>
<tr><td><b>Spannungspneumothorax</b></td><td>rasche schwere Luftnot, Schock</td><td>Atemgeräusch einseitig weg, hypersonorer Klopfschall → sofort entlasten</td></tr>
<tr><td><b>Perikarditis</b></td><td>stechend, besser im Sitzen nach vorn</td><td>diffuse ST-Hebung, PR-Senkung, Reiben</td></tr>
<tr><td><b>Myokarditis</b></td><td>jünger, Infekt davor</td><td>Troponin erhöht, Kranzgefäße frei, Ödem im MRT</td></tr>
<tr><td><b>Takotsubo-Syndrom</b></td><td>wie Infarkt, oft Frau nach Stress</td><td>Herzspitze steht, keine passende Engstelle</td></tr>
<tr><td><b>Ösophagusruptur</b></td><td>Schmerz nach heftigem Erbrechen</td><td>Hautemphysem, Luft im Mediastinum</td></tr>
<tr><td><b>Refluxkrankheit</b></td><td>Brennen nach dem Essen, im Liegen</td><td>EKG und Troponin normal; erst nach Ausschluss des ACS annehmen</td></tr>
<tr><td><b>Brustwandschmerz</b></td><td>bewegungsabhängig, Punkt tastbar</td><td>Ausschlussdiagnose bei normalem EKG und Troponin</td></tr></table>
<p class="kt"><b>Merke:</b> Druck = Herz, Riss = Aorta, Luftnot = Lunge, lageabhängig = Perikard. Besserung nach Nitrospray beweist kein Herzproblem, denn auch die Speiseröhre entspannt sich.</p>
<p><b>Denkkette:</b> <b>Befund:</b> 61-Jähriger, 50 Minuten Druck, ST-Hebung II, III, aVF, Senkung in I und aVL. <b>Interpretation:</b> Verschluss eines Gefäßes zur Unterwand. <b>Verdachtsdiagnose:</b> inferiorer STEMI. <b>Differenzialdiagnosen:</b> Dissektion mit Beteiligung der RCA, Perikarditis. <b>Diagnostik:</b> V4R, Blutdruck beidseits, kein Warten auf Troponin. <b>Therapie:</b> ASS, Heparin, sofort Katheter. <b>Überwachung:</b> Monitor, Defibrillator bereit, danach Intensivstation.</p>
<p class="kt"><b>Merke:</b> Troponin steigt auch bei Lungenembolie, Myokarditis, Sepsis, Niereninsuffizienz und Dissektion.</p>` },
    { h: '9. Therapie', html: `<p><b>Sofortmaßnahmen bei jedem ACS:</b></p>
<ol><li><b>Monitor und Defibrillator:</b> Kammerflimmern ist früh am häufigsten und nur mit Strom zu beenden.</li>
<li><b>Venöser Zugang</b> und Blutabnahme. Keine Spritzen in den Muskel (Blutungsgefahr).</li>
<li><b>Oberkörper hoch</b> bei Luftnot; bei niedrigem Blutdruck flach.</li>
<li><b>Hilfe rufen:</b> Oberarzt oder Kardiologie, Herzkatheterteam.</li></ol>
<table><tr><th>Medikament</th><th>Dosis</th><th>Wann nicht, worauf achten</th></tr>
<tr><td><b>ASS</b></td><td>150–300 mg zerkaut oder 75–250 mg i.v., danach 75–100 mg/d</td><td>nicht bei aktiver schwerer Blutung oder echter Allergie</td></tr>
<tr><td><b>Unfraktioniertes Heparin</b></td><td>70–100 IE/kg als Bolus i.v. zur PCI</td><td>nicht bei Verdacht auf Dissektion, aktiver Blutung oder früherer heparininduzierter Thrombozytopenie (HIT); dann Bivalirudin</td></tr>
<tr><td><b>Sauerstoff</b></td><td>nur bei SpO₂ unter 90 %, Ziel meist 94–98 %, bei chronischer CO₂-Erhöhung 88–92 %</td><td>bei normaler Sättigung kein Nutzen</td></tr>
<tr><td><b>Nitrat</b></td><td>Glyceroltrinitrat 0,4 mg als Spray; i.v. 1–6 mg/h nach Blutdruck</td><td>nicht bei systolisch unter 90 mmHg, Infarkt der rechten Kammer, schwerer Aortenstenose, PDE-5-Hemmer (Sildenafil 24 h, Tadalafil 48 h); Kopfschmerz</td></tr>
<tr><td><b>Morphin</b></td><td>2–5 mg langsam i.v., nach 5–10 Minuten wiederholen</td><td>nur bei starkem Schmerz; Atmung und Blutdruck überwachen; verlangsamt die Aufnahme der P2Y12-Hemmer; Antiemetikum bereithalten</td></tr>
<tr><td><b>Betablocker</b></td><td>z. B. Metoprolol 2,5–5 mg langsam i.v. unter Monitor</td><td>nur bei stabilem Kreislauf mit Tachykardie oder Hypertonie; nicht bei Lungenstauung, Schock, Bradykardie, AV-Block, schwerem Asthma oder Kokain</td></tr></table>
<p><span class="tag new">NEU</span> Das alte Merkwort „MONA“ (Morphin, Oxygen, Nitrat, ASS für jeden) gilt so nicht mehr. Nur ASS bekommt praktisch jeder Patient, die übrigen drei brauchen einen Grund.</p>
<p class="kt"><b>Merke:</b> Für alle: Monitor, Zugang, ASS, Gerinnungshemmung. Nur bei Bedarf: Sauerstoff, Nitrat, Morphin, Betablocker.</p>
<p><b>Der zweite Plättchenhemmer (P2Y12-Hemmer):</b> ASS blockiert nur einen Weg der Plättchenaktivierung. Ein frischer Stent braucht Schutz auf zwei Wegen, das nennt man duale Plättchenhemmung (DAPT).</p>
<table><tr><th>Wirkstoff</th><th>Startdosis → täglich</th><th>Kontraindikation, Besonderheit</th></tr>
<tr><td><b>Prasugrel</b></td><td>60 mg → 10 mg 1×/d (5 mg ab 75 Jahren oder unter 60 kg)</td><td>nie nach Schlaganfall oder TIA; bei geplanter PCI bevorzugt</td></tr>
<tr><td><b>Ticagrelor</b></td><td>180 mg → 90 mg 2×/d</td><td>nicht nach Hirnblutung; kann Luftnot und Bradykardie auslösen; keine starken CYP3A4-Hemmer</td></tr>
<tr><td><b>Clopidogrel</b></td><td>300–600 mg → 75 mg 1×/d</td><td>schwächer; Mittel der Wahl zusammen mit oraler Antikoagulation oder Lyse</td></tr></table>
<p>Beim STEMI kann der P2Y12-Hemmer vor dem Katheter gegeben werden, spätestens bei der PCI. Beim NSTE-ACS mit früher Angiographie wartet man, bis die Kranzgefäße gesehen wurden: Vielleicht braucht der Patient eine Bypass-Operation oder hat gar keinen Infarkt.</p>
<p class="kt"><b>Merke:</b> Prasugrel nie nach Schlaganfall oder TIA. Beim NSTE-ACS erst Katheter, dann zweiter Plättchenhemmer.</p>
<p><b>STEMI – das Gefäß öffnen:</b> Beginn vor weniger als 12 Stunden → sofort öffnen. Ist die <b>PCI innerhalb von 120 Minuten</b> nach der EKG-Diagnose möglich, ist sie der bessere Weg. Im Haus mit Katheterlabor soll der Draht das Gefäß in weniger als 60 Minuten passieren, nach Verlegung in weniger als 90 Minuten. Zwischen 12 und 48 Stunden wird eine PCI meist noch erwogen; bei anhaltendem Schmerz, Schock oder gefährlichen Rhythmusstörungen erfolgt sie unabhängig von der Zeit. Weitere enge Gefäße werden ebenfalls behandelt, sofort oder innerhalb von 45 Tagen, bei Schock zunächst nur das verschlossene.</p>
<p class="kt"><b>Merke:</b> Uhr startet mit der EKG-Diagnose: PCI in 120 Minuten erreichbar? Ja → PCI. Nein → Lyse in 10 Minuten.</p>
<p><b>Lyse:</b> In Deutschland selten nötig, in der Prüfung aber beliebt. <b>Tenecteplase</b> als Einzelbolus nach Gewicht: unter 60 kg 30 mg, dann je 10 kg 5 mg mehr, ab 90 kg 50 mg; <b>ab 75 Jahren die halbe Dosis</b>. Dazu ASS, Clopidogrel (300 mg; ab 75 Jahren 75 mg) und Enoxaparin. Danach sofort in ein Zentrum verlegen. Nach 60–90 Minuten prüfen: Ist die ST-Hebung um mehr als die Hälfte zurückgegangen, folgt die Angiographie nach 2–24 Stunden; sonst sofort Rescue-PCI.</p>
<table><tr><th>Lyse verboten</th><th>Nur nach Abwägung</th></tr>
<tr><td>Hirnblutung oder ungeklärter Schlaganfall jemals; Hirninfarkt in den letzten 6 Monaten; Hirntumor oder Gefäßfehlbildung im Kopf; Verdacht auf Dissektion; größere Operation, schweres Trauma oder Magen-Darm-Blutung im letzten Monat; Blutungsneigung; frische Punktion, die man nicht abdrücken kann (z. B. Leber, Lumbalpunktion)</td><td>Behandlung mit oralem Gerinnungshemmer; TIA in den letzten 6 Monaten; nicht einstellbarer Blutdruck (über 180/110 mmHg); Schwangerschaft; schwere Leberkrankheit; aktives Magengeschwür; Endokarditis; lange Reanimation</td></tr></table>
<p class="kt"><b>Merke:</b> Vor jeder Lyse fragen: Kopf? Aorta? Blutung? Operation? Blutverdünner?</p>
<p><b>NSTE-ACS – der Zeitpunkt richtet sich nach dem Risiko:</b></p>
<table><tr><th>Risiko</th><th>Zeichen</th><th>Koronarangiographie</th></tr>
<tr><td>sehr hoch</td><td>Schock, Schmerz trotz Medikamenten, Herzschwäche durch Ischämie, lebensbedrohliche Rhythmusstörung, mechanische Komplikation, wiederholt wechselnde ST-Strecke</td><td>sofort, unter 2 Stunden</td></tr>
<tr><td>hoch</td><td>gesicherter NSTEMI, neue ST- oder T-Veränderung, GRACE-Score über 140</td><td>innerhalb von 24 Stunden erwägen</td></tr>
<tr><td>nicht hoch</td><td>Troponin und EKG unauffällig, Klinik verdächtig</td><td>während des Aufenthalts oder nach Ischämietest bzw. Koronar-CT</td></tr></table>
<p>Bis zum Katheter erhält der Patient ASS und einen Gerinnungshemmer: Heparin oder Enoxaparin, bei späterem Termin Fondaparinux 2,5 mg/d s.c.; dann braucht er während der PCI zusätzlich Heparin.</p>
<p class="kt"><b>Merke:</b> NSTE-ACS und instabil = wie STEMI behandeln: sofort ins Katheterlabor.</p>
<p><b>Dauertherapie nach dem Infarkt:</b></p>
<table><tr><th>Baustein</th><th>Was</th><th>Warum, Kontrolle</th></tr>
<tr><td>Plättchenhemmung</td><td>DAPT in der Regel 12 Monate, dann ASS allein; Protonenpumpenhemmer bei erhöhtem Risiko für Magenblutung</td><td>schützt den Stent; bei hohem Blutungsrisiko kürzer</td></tr>
<tr><td>Vorhofflimmern</td><td>bis zu 1 Woche DOAK + ASS + Clopidogrel, dann DOAK + Clopidogrel bis 12 Monate, danach DOAK allein</td><td>kein Prasugrel oder Ticagrelor in der Dreifachtherapie</td></tr>
<tr><td>Statin</td><td>Atorvastatin 40–80 mg oder Rosuvastatin 20–40 mg früh, Ziel LDL unter 55 mg/dl <b>und</b> mindestens halbiert</td><td>LDL nach 4–6 Wochen; dann Ezetimib 10 mg, danach PCSK9-Hemmer. Muskelschmerz → CK</td></tr>
<tr><td>ACE-Hemmer</td><td>Ramipril, Beginn 1,25–2,5 mg</td><td>besonders bei EF ≤ 40 %, Diabetes, Hypertonie, Nierenkrankheit; Kalium und Kreatinin prüfen</td></tr>
<tr><td>Betablocker</td><td>Bisoprolol, Beginn 1,25–2,5 mg</td><td>klar bei EF ≤ 40 %; bei normaler Pumpfunktion ist der Nutzen umstritten</td></tr>
<tr><td>MRA, SGLT2-Hemmer</td><td>Eplerenon 25 mg; Empagliflozin 10 mg</td><td>bei EF ≤ 40 % mit Herzschwäche oder Diabetes bzw. bei Herzinsuffizienz</td></tr></table>
<p class="kt"><b>Merke:</b> DAPT nie ohne Rücksprache mit der Kardiologie absetzen: Ein verschlossener Stent ist oft tödlich.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p>Einzelheiten unterscheiden sich von Haus zu Haus. Viele Kliniken haben eine <b>Chest Pain Unit</b>: einen Bereich mit Monitoren und festen Abläufen für Patienten mit Brustschmerz.</p>
<p><b>Schritt 1 – vor der Klinik:</b> Der Patient ruft 112. Der Notarzt schreibt das EKG, gibt ASS und Heparin und meldet den STEMI telefonisch an. Dann wartet das Katheterteam schon, und der Patient wird an der Notaufnahme vorbei direkt ins Labor gebracht.</p>
<p><b>Schritt 2 – Notaufnahme:</b> Die Pflege stuft Brustschmerz bei der Triage (Ersteinschätzung der Dringlichkeit) hoch ein. In den ersten zehn Minuten: Monitor, EKG, Zugang, Vitalwerte. Ihre Ansage: „Verdacht auf ACS. Bitte EKG jetzt, Defi ans Bett, Zugang, Labor mit Troponin null und eine Stunde. Ich schaue mir das EKG sofort an.“</p>
<p class="kt"><b>Merke:</b> Das EKG wird nicht abgelegt, sondern sofort einem Arzt in die Hand gegeben und mit Uhrzeit unterschrieben.</p>
<p><b>Schritt 3 – Anruf nach SBAR:</b> „<i>Situation:</i> Herr M., 61, seit 50 Minuten Brustschmerz, inferiorer STEMI. <i>Hintergrund:</i> Raucher, Hypertonie, keine Blutverdünner, kein Schlaganfall. <i>Einschätzung:</i> Blutdruck 105/70, Puls 52, Lunge frei, V4R ohne Hebung. <i>Empfehlung:</i> Bitte Katheteralarm. ASS und Heparin sind gegeben.“ Den Oberarzt rufen Sie bei jedem STEMI, bei Schmerz trotz Therapie, Schock, Rhythmusstörung und jedem unklaren EKG sofort an, auch nachts.</p>
<p><b>Schritt 4 – Aufklärung:</b> Auch im Notfall erklären Sie kurz Ziel, Risiken (Blutung, Rhythmusstörung, Schlaganfall, Kontrastmittelreaktion, Tod) und Alternativen. Kann der Patient nicht einwilligen und duldet die Behandlung keinen Aufschub, dürfen Sie nach dem mutmaßlichen Willen handeln (§ 630d BGB). Den Grund dokumentieren Sie.</p>
<p class="kt"><b>Merke:</b> Notfallaufklärung darf kurz sein, aber nicht fehlen, solange der Patient ansprechbar ist.</p>
<p><b>Schritt 5 – nach der PCI:</b> mindestens 24 Stunden Rhythmusüberwachung auf Intensivstation oder Chest Pain Unit. Sie kontrollieren die Punktionsstelle (Nachblutung, Schwellung, Strömungsgeräusch, Puls und Gefühl der Hand), schreiben am nächsten Tag ein EKG, prüfen Blutbild und Kreatinin und melden das Echo an. Ohne Komplikation steht der Patient früh auf und kann oft nach 2–4 Tagen gehen.</p>
<p><b>Schritt 6 – Visite:</b> „Herr M., Tag 1 nach inferiorem STEMI, ein Stent in der RCA über rechts radial. Schmerzfrei, Telemetrie unauffällig, Punktionsstelle reizlos, Hb stabil. Echo heute: EF 50 Prozent. Plan: Mobilisation, Ramipril beginnen, Reha anmelden.“</p>
<p class="kt"><b>Merke:</b> Täglich vier Dinge: Schmerz, Rhythmus, Herzgeräusch und Lunge, Punktionsstelle.</p>
<p><b>Schritt 7 – Entlassung:</b> Der Sozialdienst beantragt die <b>Anschlussrehabilitation</b> (etwa drei Wochen, Beginn meist innerhalb von 14 Tagen). In den Arztbrief gehören: Infarkttyp, behandeltes Gefäß, Stent, EF, <b>Enddatum der DAPT</b>, LDL-Ziel, Medikamente mit Zieldosis und Kontrolltermine. Der Patient bekommt den Stentausweis und genug Tabletten bis zum Hausarztbesuch. Sie besprechen Rauchstopp, Ernährung, Bewegung, Sexualität (keine Nitrate mit Potenzmitteln), Influenza-Impfung und was bei erneutem Schmerz zu tun ist: 112.</p>
<p><b>Autofahren (privat):</b> Bei EF über 35 % und unkompliziertem Verlauf ist es nach der Entlassung in der Regel wieder möglich, sonst frühestens nach etwa vier Wochen. Berufskraftfahrer pausieren mindestens sechs Wochen und brauchen eine fachärztliche Beurteilung nach den Begutachtungsleitlinien.</p>
<p class="kt"><b>Merke:</b> Im Arztbrief muss das Enddatum der DAPT stehen. Sonst wird sie zu früh oder nie beendet.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Kammerflimmern:</b> Der Patient wird plötzlich bewusstlos, der Monitor zeigt ein chaotisches Bild. Sofort Hilfe rufen, Herzdruckmassage und so schnell wie möglich defibrillieren (→ Thema Reanimation). Nach erfolgreicher Reanimation mit ST-Hebung geht es direkt in den Katheter.</p>
<p class="kt"><b>Merke:</b> Bewusstlos nach Infarkt = zuerst an Kammerflimmern denken. Strom vor allem anderen.</p>
<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>Bradykardie, AV-Block</b></td><td>meist inferiorer Infarkt; Schwindel, niedriger Druck</td><td>Atropin 0,5 mg i.v., bis 3 mg; sonst externer Schrittmacher; Gefäß öffnen. Beim Vorderwandinfarkt ist ein AV-Block ein schlechtes Zeichen</td></tr>
<tr><td><b>Lungenödem</b></td><td>schwere Luftnot, Rasseln, SpO₂ ↓</td><td>aufsetzen, Sauerstoff, Furosemid 20–40 mg i.v., Nitrat bei ausreichendem Druck, nicht-invasive Beatmung</td></tr>
<tr><td><b>Kardiogener Schock</b></td><td>Druck unter 90 mmHg, kalte Haut, Laktat ↑</td><td>Intensivstation, sofort Katheter, Noradrenalin, ggf. Dobutamin; Echo zur Suche nach einem Riss</td></tr>
<tr><td><b>Infarkt der rechten Kammer</b></td><td>niedriger Druck, volle Halsvenen, freie Lunge; V4R gehoben</td><td>vorsichtig Volumen (250–500 ml), kein Nitrat, kein Diuretikum, Gefäß öffnen</td></tr>
<tr><td><b>Papillarmuskelabriss</b></td><td>Tag 2–7, plötzliches Lungenödem, Systolikum oft leise</td><td>Echo sofort, Herzchirurgie</td></tr>
<tr><td><b>Riss der Kammerscheidewand</b></td><td>neues lautes Holosystolikum, Schock</td><td>Echo sofort, Herzteam, mechanische Kreislaufhilfe</td></tr>
<tr><td><b>Riss der freien Wand</b></td><td>Kreislaufstillstand mit elektrischer Aktivität, Tamponade</td><td>Reanimation, Echo, Notoperation; meist tödlich</td></tr>
<tr><td><b>Verschluss des Stents</b></td><td>erneuter Schmerz mit ST-Hebung, oft nach abgesetzten Tabletten</td><td>sofort erneuter Katheter</td></tr>
<tr><td><b>Thrombus in der Kammer</b></td><td>nach großem Vorderwandinfarkt, im Echo; Schlaganfall</td><td>orale Antikoagulation 3–6 Monate, dann neue Bildgebung</td></tr>
<tr><td><b>Perikarditis</b></td><td>erste Tage oder nach Wochen (Dressler-Syndrom): lageabhängiger Schmerz, Fieber, Erguss</td><td>hoch dosiertes ASS und Colchicin</td></tr>
<tr><td><b>Aneurysma, Herzschwäche</b></td><td>ST-Hebung bleibt über Wochen; Luftnot</td><td>Herzinsuffizienztherapie; ICD prüfen, wenn EF nach 6–12 Wochen Therapie ≤ 35 %</td></tr></table>
<p class="kt"><b>Merke:</b> Tag 2–7, plötzlich schlecht, neues Geräusch: sofort Echo, Oberarzt und Herzchirurgie.</p>
<p><b>Blutung unter DAPT:</b> Drücken Sie die Punktionsstelle ab, kontrollieren Sie Kreislauf und Hb. Bei Rückenschmerz und Blutdruckabfall nach Leistenpunktion denken Sie an eine Blutung hinter das Bauchfell und veranlassen ein CT. Plättchenhemmer setzen Sie nicht allein ab, sondern nach Rücksprache.</p>
<p class="kt"><b>Merke:</b> Blutdruckabfall nach dem Katheter: Blutung, Tamponade, Rhythmusstörung oder erneuter Verschluss?</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>So wird geprüft:</b> Meist bekommen Sie einen Brustschmerzfall und ein EKG. Beschreiben Sie das EKG immer in derselben Reihenfolge: Rhythmus, Frequenz, Lagetyp, PQ, QRS, ST, T. Nennen Sie erst dann die Diagnose und das Gefäß. Sagen Sie danach laut, was Sie <b>gleichzeitig</b> tun: überwachen, behandeln, Katheter alarmieren.</p>
<table><tr><th>Typische Frage</th><th>Gerüst Ihrer Antwort</th></tr>
<tr><td>„Was ist ein ACS?“</td><td>Arbeitsdiagnose → STEMI, NSTEMI, instabile Angina → Einteilung durch EKG und Troponin</td></tr>
<tr><td>„Was tun Sie beim STEMI?“</td><td>Monitor, EKG, Zugang, ASS, Heparin → Katheteralarm → PCI in 120 min, sonst Lyse</td></tr>
<tr><td>„Wann darf man nicht lysieren?“</td><td>Kopf, Aorta, Blutung, Operation, Blutungsneigung</td></tr>
<tr><td>„Welche Ursachen hat ein erhöhtes Troponin?“</td><td>Infarkt; andere Herzursachen; Lungenembolie; Niere; Sepsis</td></tr>
<tr><td>„Welche Komplikationen kennen Sie?“</td><td>nach Zeit ordnen: Stunden, Tage, Wochen</td></tr>
<tr><td>„Womit entlassen Sie den Patienten?“</td><td>DAPT, Statin, ACE-Hemmer, Betablocker nach EF, Reha, Rauchstopp</td></tr></table>
<p class="kt"><b>Merke:</b> Erst beschreiben, dann deuten, dann handeln. Die Zahlen 10, 60, 120 und 12 sollten sitzen: EKG in 10 min, PCI im Haus unter 60 min, Grenze 120 min, Beginn unter 12 h.</p>
<p><b>Typische Fallen:</b> auf Troponin warten; Nitrat bei Infarkt der rechten Kammer oder nach Sildenafil; Sauerstoff bei normaler Sättigung; Prasugrel nach TIA; V7–V9 vergessen; DAPT vor einer Zahnbehandlung einfach absetzen; Heparin bei übersehener Dissektion.</p>
<p><b>Aktiver Abruf:</b> Welche Ableitungen gehören zur RCA? Welche drei Fragen stellen Sie vor Nitrospray? Wann ist die Lyse besser als die PCI? Was bedeutet ein neues Systolikum am vierten Tag?</p>
<p class="kt"><b>Merke:</b> Wer beim STEMI zuerst „Katheter alarmieren“ sagt und dann die Medikamente nennt, zeigt die richtige Priorität.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACS</dt><dd>akutes Koronarsyndrom</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>DAPT</dt><dd>duale Plättchenhemmung</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>EF</dt><dd>Ejektionsfraktion</dd><dt>GRACE</dt><dd>Global Registry of Acute Coronary Events (Risikoscore)</dd><dt>HIT</dt><dd>heparininduzierte Thrombozytopenie</dd><dt>ICD</dt><dd>implantierbarer Kardioverter-Defibrillator</dd><dt>KHK</dt><dd>koronare Herzkrankheit</dd><dt>LDL</dt><dd>Low-Density-Lipoprotein</dd><dt>MINOCA</dt><dd>Myokardinfarkt ohne verschließende Kranzgefäßerkrankung</dd><dt>MRA</dt><dd>Mineralokortikoid-Rezeptor-Antagonist</dd><dt>NSTE-ACS</dt><dd>akutes Koronarsyndrom ohne ST-Hebung</dd><dt>NSTEMI</dt><dd>Nicht-ST-Hebungsinfarkt</dd><dt>PCI</dt><dd>perkutane Koronarintervention (Aufdehnung mit Stent)</dd><dt>RCA</dt><dd>rechte Koronararterie</dd><dt>RCX</dt><dd>Ramus circumflexus</dd><dt>RIVA</dt><dd>Ramus interventricularis anterior</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation</dd><dt>SpO₂</dt><dd>Sauerstoffsättigung (Pulsoxymetrie)</dd><dt>STEMI</dt><dd>ST-Hebungsinfarkt</dd><dt>TIA</dt><dd>transitorische ischämische Attacke</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Einteilung', points: [
      'ACS = instabile Angina pectoris, NSTEMI, STEMI; klinisch nicht sicher unterscheidbar → Einteilung nach EKG und Troponin',
      'STEMI: Symptome + persistierende ST-Hebung (bzw. Äquivalente) → transmurale Ischämie durch Verschluss',
      'NSTEMI: Symptome + Troponinanstieg/-dynamik ohne ST-Hebung (ST-Senkung, T-Negativierung oder normales EKG)',
      'Instabile AP: Ruheischämie ohne Troponinanstieg (mit hs-Troponin selten geworden)',
      'MI-Typen: 1 Plaqueruptur mit Thrombus · 2 O₂-Missverhältnis (Tachykardie, Anämie, Hypotonie, Spasmus) · 3 Herztod vor Labornachweis · 4 PCI-assoziiert · 5 Bypass-assoziiert'
    ] },
    { h: 'Klinik', points: [
      'Retrosternaler Druck-/Engegefühl > 20 min, Ausstrahlung linker Arm, Hals, Unterkiefer, Rücken, Epigastrium; kaum nitroresponsiv',
      'Vegetativ: Kaltschweißigkeit, Übelkeit, Erbrechen, Todesangst; Dyspnoe, Synkope, Rhythmusstörungen',
      'Atypisch bei Frauen, Älteren, Diabetikern (stumme Infarkte durch autonome Neuropathie), Niereninsuffizienz; Hinterwandinfarkt oft mit Oberbauchschmerz und Bradykardie',
      'Killip-Klassifikation: I keine Stauung · II Rasselgeräusche basal/3. Herzton · III Lungenödem · IV kardiogener Schock'
    ] },
    { h: 'EKG & Labor', points: [
      '12-Kanal-EKG innerhalb von 10 min nach Erstkontakt, ggf. V7–V9 (posterior) und V3R/V4R (rechtsventrikulär)',
      'STEMI-Kriterien: neue ST-Hebung am J-Punkt in ≥ 2 benachbarten Ableitungen ≥ 1 mm; in V2–V3 ≥ 2 mm (Männer ≥ 40 J.), ≥ 2,5 mm (Männer < 40 J.), ≥ 1,5 mm (Frauen). Bei vorbekanntem Linksschenkelblock oder Schrittmacher-EKG helfen die Sgarbossa-Kriterien (je eines spricht stark für Infarkt): gleichsinnige ST-Hebung ≥ 1 mm in Ableitungen mit positivem QRS, ST-Senkung ≥ 1 mm in V1–V3, gegensinnige ST-Hebung ≥ 5 mm (modifiziert: ≥ 25 % der S-Zacke)',
      'STEMI-Äquivalente: posteriorer Infarkt (ST-Senkung V1–V3), Linksschenkelblock/Schrittmacher-EKG mit ischämieverdächtiger Klinik, ST-Hebung aVR mit diffusen Senkungen (Hauptstamm)',
      'Stadien: Erstickungs-T → monophasische ST-Hebung → R-Verlust, T-Negativierung, pathologisches Q → persistierendes Q',
      'Lokalisation: Vorderwand V1–V4 (RIVA) · lateral I, aVL, V5–V6 (RCX/Diagonalast) · inferior II, III, aVF (RCA/RCX)',
      'hs-Troponin nach 0/1-h- (oder 0/2-h-)Algorithmus; Erhöhung auch bei Myokarditis, Lungenembolie, Niereninsuffizienz, Sepsis, Takotsubo; bei STEMI Troponin nicht abwarten'
    ] },
    { h: 'Akuttherapie', points: [
      'Monitoring, Defibrillationsbereitschaft, i.v.-Zugang; keine i.m.-Injektionen',
      'O₂ nur bei SpO₂ < 90 %; Nitrate bei anhaltender Angina/Hypertonie/Stauung (nicht bei RR syst. < 90 mmHg, Rechtsherzinfarkt, PDE-5-Hemmern)',
      'Opioide (Morphin titriert 2–5 mg i.v.) nur bei starken Schmerzen; Antiemetikum, ggf. Anxiolyse',
      'ASS 150–300 mg p.o. (75–250 mg i.v.) sofort',
      'P2Y12-Hemmer: Prasugrel 60 mg → 10 mg/Tag (5 mg bei ≥ 75 J. oder < 60 kg; kontraindiziert nach Schlaganfall/TIA) bevorzugt bei PCI, Ticagrelor 180 mg → 2 × 90 mg, Clopidogrel 300–600 mg → 75 mg; bei NSTE-ACS mit früher Koronarangiographie keine routinemäßige Vorbehandlung',
      'Antikoagulation: unfraktioniertes Heparin 70–100 IE/kg i.v. (bei PCI); Alternativen Enoxaparin, bei konservativem NSTE-ACS Fondaparinux'
    ] },
    { h: 'Reperfusion & Sekundärprävention', points: [
      'STEMI: primäre PCI, wenn innerhalb von 120 min nach Diagnose möglich (Ziel ≤ 60 min im PCI-Zentrum); Symptombeginn < 12 h, später bei anhaltender Ischämie/Instabilität',
      'Sonst Fibrinolyse (Tenecteplase) innerhalb von 10 min nach Diagnose, dann sofortige Verlegung; Angiographie 2–24 h nach Lyse, Rescue-PCI bei Lyseversagen',
      'NSTE-ACS: sehr hohes Risiko (Schock, refraktäre Angina, maligne Arrhythmien, mechanische Komplikation, akute HI) → sofort < 2 h; hohes Risiko (gesicherter NSTEMI, dynamische ST-Veränderungen, GRACE > 140) → < 24 h; sonst selektiv',
      'DAPT in der Regel 12 Monate (Verkürzung bei hohem Blutungsrisiko), dann lebenslang ASS; bei Vorhofflimmern OAK + Clopidogrel (Triple-Therapie kurz, kein Prasugrel/Ticagrelor)',
      'Hochintensives Statin früh (LDL < 55 mg/dl), Betablocker (v. a. EF ≤ 40 %), ACE-Hemmer, MRA bei EF ≤ 40 % mit HI/Diabetes, SGLT2-Hemmer bei HF; kardiologische Rehabilitation, Rauchstopp',
      'Echokardiographie vor Entlassung; ICD-Entscheidung frühestens 6–12 Wochen nach Infarkt (Lifevest überbrückend)'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Früh: Kammerflimmern (häufigste Todesursache, oft vor Klinik), Bradykardien/AV-Block (Hinterwand), akute HI, kardiogener Schock',
      'Mechanisch (Tag 2–7): Papillarmuskelabriss (akute Mitralinsuffizienz), Ventrikelseptumruptur (neues Holosystolikum), freie Wandruptur mit Tamponade',
      'Spät: Ventrikelaneurysma, LV-Thrombus mit Embolie, Postinfarktperikarditis (Dressler), Herzinsuffizienz, Reinfarkt',
      'Rechtsherzinfarkt: Hypotonie + gestaute Halsvenen + freie Lunge → Volumen, keine Nitrate/Diuretika',
      'Falle: Bei STEMI nicht auf Troponin warten; Lyse-Kontraindikationen (frühere ICB, Schlaganfall < 6 Monate, Aortendissektion, aktive Blutung) immer abfragen'
    ] }
  ],
  updates: [
    { text: 'ASS-Initialdosis 150–300 mg p.o. bzw. 75–250 mg i.v. (Lernkarte: 300–500 mg i.v.); Heparin gewichtsadaptiert statt pauschal 5000 IE; O₂ nur bei SpO₂ < 90 %.', ref: 'ESC ACS (2023)' },
    { text: 'Bei NSTE-ACS mit geplanter früher Koronarangiographie keine routinemäßige P2Y12-Vorbehandlung; bei PCI wird Prasugrel gegenüber Ticagrelor bevorzugt.', ref: 'ESC ACS (2023)' },
    { text: 'Diagnose mit hochsensitivem Troponin im 0/1-h-Algorithmus statt Messung nach 3–6 h; CK, Myoglobin und LDH sind für die Infarktdiagnose entbehrlich.', ref: 'ESC ACS (2023)' },
    { text: 'Lehrbuch und Pharmakologie-Skript nennen „MONA“ (Morphin routinemäßig), Herzkatheter beim NSTEMI „innerhalb 2–72 h“ und zusätzlich Rivaroxaban für 1 Jahr. Aktuell: Morphin nur bei starken Schmerzen; Zeitpunkt nach Risiko (sehr hoch < 2 h, hoch < 24 h, sonst selektiv invasiv); niedrig dosiertes Rivaroxaban zusätzlich zur Plättchenhemmung ist kein Standard.', ref: 'ESC ACS (2023)' },
    { text: 'Ein neuer LSB gilt nicht mehr automatisch als STEMI, sondern Schenkelblock oder Schrittmacherrhythmus mit anhaltender ischämietypischer Klinik → Vorgehen wie STEMI.', ref: 'ESC ACS (2023)' }
  ],
  notes: {
    'QRS': 'Kammerkomplex im EKG: zeigt die Erregung der Herzkammern (Q-, R- und S-Zacke).',
    'hs-Troponin': 'Hochsensitiver Troponin-Test: misst schon kleinste Mengen dieses Herzmuskeleiweißes; ein Anstieg zeigt Herzmuskelschaden an.',
    'transmurale Ischämie': 'Durchblutungsstörung durch die gesamte Wanddicke des Herzmuskels; entsteht bei komplettem Gefäßverschluss und zeigt sich als ST-Hebung.',
    'Troponinanstieg/-dynamik': 'Nicht ein einzelner erhöhter Wert zählt, sondern der Anstieg oder Abfall zwischen zwei Messungen; das spricht für einen frischen Schaden.',
    'T-Negativierung': 'T-Welle zeigt nach unten statt nach oben; Zeichen einer Störung der Erregungsrückbildung, z. B. bei Ischämie.',
    'Plaqueruptur': 'Aufreißen einer atherosklerotischen Ablagerung; das freigelegte Material löst die Bildung eines Thrombus aus.',
    'stumme Infarkte': 'Infarkte ohne typischen Schmerz, weil die Schmerznerven (z. B. durch diabetische Neuropathie) geschädigt sind.',
    'autonome Neuropathie': 'Schädigung der vegetativen Nerven (häufig bei Diabetes); Schmerzempfinden am Herzen und Kreislaufregulation sind gestört.',
    'Killip-Klassifikation': 'Einteilung des Infarktpatienten nach Herzinsuffizienzzeichen am Krankenbett (I keine bis IV Schock); zeigt das Sterberisiko.',
    'J-Punkt': 'Übergang vom QRS-Komplex in die ST-Strecke; dort wird die ST-Hebung gemessen.',
    'benachbarten Ableitungen': 'Ableitungen, die auf dieselbe Herzregion schauen (z. B. II, III, aVF); erst eine Hebung in mindestens zwei davon spricht für einen Infarkt.',
    'STEMI-Äquivalente': 'EKG-Bilder ohne klassische ST-Hebung, hinter denen trotzdem ein Gefäßverschluss steckt; sie werden wie ein STEMI sofort katheterisiert.',
    'Erstickungs-T': 'Hohe, spitze T-Welle in den ersten Minuten eines Infarkts; frühestes und schnell vergehendes Zeichen.',
    'monophasische ST-Hebung': 'ST-Strecke geht vom QRS bogenförmig nach oben direkt in das T über: typisches Bild des frischen Infarkts.',
    'pathologisches Q': 'Breite, tiefe Q-Zacke (≥ 40 ms): abgestorbenes Myokard leitet keinen Strom mehr; bleibt oft lebenslang als Infarktnarbe sichtbar.',
    'Takotsubo': 'Stresskardiomyopathie: plötzliche Funktionsstörung der Herzspitze nach starkem Stress, die einen Infarkt vortäuscht; Koronarien sind offen.',
    'Defibrillationsbereitschaft': 'Defibrillator angeschlossen und bereit, weil in den ersten Stunden Kammerflimmern droht.',
    'keine i.m.-Injektionen': 'Spritzen in den Muskel verfälschen die CK und bluten unter Lyse oder Gerinnungshemmung stark ein.',
    'Rechtsherzinfarkt': 'Infarkt des rechten Ventrikels (meist bei RCA-Verschluss). Das rechte Herz braucht dann viel Füllung, Nitrate und Diuretika senken diese gefährlich.',
    'Fondaparinux': 'Synthetischer Faktor-Xa-Hemmer, subkutan gespritzt; geringeres Blutungsrisiko bei konservativ behandeltem NSTE-ACS.',
    'Tenecteplase': 'Fibrinolytikum, das als Einzelbolus gegeben wird und das Gerinnsel im Koronargefäß auflöst.',
    'Rescue-PCI': 'Notfall-Katheter, wenn die Lyse das Gefäß nicht wiedereröffnet hat (anhaltende Beschwerden, ST-Hebung bildet sich < 50 % zurück).',
    'Triple-Therapie': 'Gleichzeitig orale Antikoagulation plus zwei Plättchenhemmer; wegen des hohen Blutungsrisikos nur kurz (meist ≤ 1 Woche).',
    'Lifevest': 'Tragbare Defibrillatorweste: überbrückt die Zeit, bis über einen dauerhaften ICD entschieden wird.',
    'Papillarmuskelabriss': 'Abriss eines Muskels, der die Mitralsegel hält, nach Infarkt; plötzliche schwere Mitralinsuffizienz mit Lungenödem.',
    'Ventrikelseptumruptur': 'Einriss der Kammerscheidewand nach Infarkt; Blut fließt von links nach rechts, neues lautes Holosystolikum und Schock.',
    'Dressler': 'Dressler-Syndrom: autoimmune Herzbeutelentzündung Wochen nach Infarkt oder Herz-OP.',
    'freie Lunge': 'Keine Rasselgeräusche: die Lunge ist nicht gestaut, weil das linke Herz gar nicht genug Blut bekommt.',
    'MI-Typen': 'Einteilung des Myokardinfarkts (MI) nach Ursache: Typ 1 Plaqueruptur, Typ 2 Missverhältnis von Angebot und Bedarf, Typ 3–5 Sonderfälle.',
    'IE': 'Internationale Einheiten: Heparin wird nach Wirkung, nicht nach Gewicht dosiert.',
    'HF': 'Hier Heart Failure = Herzinsuffizienz.',
    'P2Y12': 'ADP-Rezeptor auf Thrombozyten. P2Y12-Hemmer (Clopidogrel, Prasugrel, Ticagrelor) blockieren ihn und ergänzen ASS in der DAPT.',
    'V3R': 'Rechtsthorakale Brustwandableitung, spiegelbildlich zu V3 auf der rechten Brustseite; zeigt den rechten Ventrikel.',
    'V4R': 'Rechtsthorakale Ableitung an der Stelle von V4 rechts; ST-Hebung ≥ 1 mm spricht für einen Rechtsherzinfarkt.',
    'ACE': 'Angiotensin-Converting-Enzym. ACE-Hemmer (z. B. Ramipril) bremsen die Bildung von Angiotensin II: Gefäße weiten sich, das Herz wird entlastet, Umbauvorgänge an Herz und Niere werden gebremst.',
    'ACS': 'Akutes Koronarsyndrom: Oberbegriff für instabile Angina pectoris, NSTEMI und STEMI. Gemeinsam ist eine akute Durchblutungsstörung des Herzmuskels, meist durch einen aufgerissenen Plaque mit Thrombus.',
    'AP': 'Angina pectoris: Brustenge durch Sauerstoffmangel des Herzmuskels, typisch als Druck hinter dem Brustbein.',
    'ASS': 'Acetylsalicylsäure. In niedriger Dosis hemmt sie dauerhaft die Thrombozyten (Plättchenhemmer), in hoher Dosis wirkt sie entzündungshemmend und schmerzlindernd.',
    'AV': 'Atrioventrikulär = zwischen Vorhof und Kammer. Gemeint sind z. B. der AV-Knoten (Schaltstelle der Erregung) oder die AV-Klappen (Mitral- und Trikuspidalklappe).',
    'DAPT': 'Duale Antiplättchentherapie: ASS plus P2Y12-Hemmer (Clopidogrel, Prasugrel oder Ticagrelor). Schützt frische Stents und das Gefäß vor erneuten Thrombosen, erhöht aber das Blutungsrisiko.',
    'EF': 'Ejektionsfraktion: Anteil des Blutes, den die linke Kammer pro Schlag auswirft (normal ≥ 50 %). Zentrale Messgröße für die Pumpleistung.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Erregung des Herzens auf.',
    'HI': 'Herzinsuffizienz: das Herz kann den Körper nicht ausreichend mit Blut versorgen oder schafft das nur mit erhöhten Füllungsdrücken.',
    'ICB': 'Intrazerebrale Blutung: Blutung ins Hirngewebe. Eine frühere ICB ist eine wichtige Kontraindikation gegen Lyse und starke Gerinnungshemmung.',
    'ICD': 'Implantierbarer Kardioverter-Defibrillator: erkennt lebensgefährliche Kammerrhythmusstörungen und beendet sie durch Überstimulation oder Schock.',
    '12-Kanal-EKG': 'Standard-EKG mit 12 Ableitungen (6 Extremitäten-, 6 Brustwandableitungen); erst damit lassen sich Ischämien örtlich zuordnen und Rhythmusstörungen sicher beurteilen.',
    'LDL': 'Low-Density-Lipoprotein, das „schlechte“ Cholesterin. Lagert sich in der Gefäßwand ab; je niedriger, desto langsamer schreitet die Atherosklerose fort.',
    'LV': 'Linker Ventrikel (linke Herzkammer).',
    'MRA': 'Mineralokortikoid-Rezeptor-Antagonist (Spironolacton, Eplerenon): blockiert Aldosteron. Verbessert bei HFrEF die Prognose; Kalium und Nierenwerte kontrollieren.',
    'NSTE-ACS': 'Akutes Koronarsyndrom ohne ST-Hebung: Sammelbegriff für NSTEMI und instabile Angina pectoris.',
    'NSTEMI': 'Nicht-ST-Hebungsinfarkt: Herzinfarkt mit Troponinanstieg, aber ohne anhaltende ST-Hebung im EKG.',
    'OAK': 'Orale Antikoagulation: Blutverdünnung mit Tabletten (DOAK oder Vitamin-K-Antagonist), z. B. zur Schlaganfallprophylaxe bei Vorhofflimmern.',
    'PDE-5': 'Phosphodiesterase-5. PDE-5-Hemmer (Sildenafil, Tadalafil) gegen Erektionsstörung weiten Gefäße; zusammen mit Nitraten droht ein schwerer Blutdruckabfall.',
    'RCA': 'Right Coronary Artery: rechte Koronararterie; versorgt meist Hinterwand, rechten Ventrikel und AV-Knoten. Ihr Verschluss erklärt Bradykardien beim Hinterwandinfarkt.',
    'RCX': 'Ramus circumflexus der linken Koronararterie; versorgt Seiten- und Teile der Hinterwand.',
    'RIVA': 'Ramus interventricularis anterior der linken Koronararterie (englisch LAD); versorgt Vorderwand und vorderes Septum.',
    'RR': 'Blutdruck (nach Riva-Rocci, dem Erfinder der Manschettenmessung). Im EKG steht „RR-Abstand“ dagegen für den Abstand zweier R-Zacken.',
    'SGLT2': 'Natrium-Glukose-Cotransporter 2 in der Niere. SGLT2-Hemmer (Dapagliflozin, Empagliflozin) scheiden Zucker und Salz aus und verbessern auch ohne Diabetes die Prognose bei Herzinsuffizienz.',
    'SpO₂': 'Pulsoxymetrisch gemessene Sauerstoffsättigung: Anteil des Hämoglobins, der mit Sauerstoff beladen ist.',
    'TIA': 'Transitorische ischämische Attacke: vorübergehende Durchblutungsstörung des Gehirns mit Ausfällen, die sich ohne Infarkt zurückbilden. Warnzeichen für einen Schlaganfall.',
    'aVF': 'Extremitätenableitung „augmented Voltage Foot“: blickt von unten auf die Hinterwand (inferior), zusammen mit II und III.',
    'aVL': 'Extremitätenableitung „augmented Voltage Left“: blickt von links oben auf die Seitenwand der linken Kammer.',
    'aVR': 'Extremitätenableitung „augmented Voltage Right“: blickt von rechts oben auf das Herz, gewissermaßen in die Herzhöhle; daher dort meist spiegelbildliche Ausschläge.',
    'ABCDE': 'Notfallschema: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (neurologischer Zustand), Exposure (Entkleiden, ganzer Körper). Das Lebensbedrohlichste wird zuerst behandelt.',
    'BGB': 'Bürgerliches Gesetzbuch. §§ 630d und 630e regeln Einwilligung und Aufklärung; bei unaufschiebbaren Maßnahmen zählt der mutmaßliche Wille.',
    'CK': 'Kreatinkinase: Enzym aus Muskelzellen. Steigt bei Schaden von Herz- oder Skelettmuskel, z. B. als Nebenwirkung von Statinen.',
    'CK-MB': 'Anteil der Kreatinkinase, der vor allem im Herzmuskel vorkommt; durch das genauere Troponin weitgehend ersetzt.',
    'CRP': 'C-reaktives Protein: Entzündungswert im Blut.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; mit Kontrastmittel lassen sich Aorta, Lungen- und Kranzgefäße darstellen.',
    'CYP3A4': 'Leberenzym, das viele Medikamente abbaut. Hemmstoffe wie Clarithromycin erhöhen den Ticagrelor-Spiegel und damit die Blutungsgefahr.',
    'DOAK': 'Direkte orale Antikoagulanzien: Apixaban, Rivaroxaban, Edoxaban, Dabigatran. Blutverdünner in fester Dosis.',
    'GRACE': 'Risikoscore aus Alter, Herzfrequenz, Blutdruck, Kreatinin, Killip-Klasse, EKG, Troponin und Herzstillstand. Über 140 Punkte = hohes Sterberisiko.',
    'HIT': 'Heparininduzierte Thrombozytopenie: Antikörper gegen Heparin aktivieren die Blutplättchen. Ihre Zahl fällt, trotzdem entstehen Gerinnsel. Heparin nie wieder geben.',
    'KHK': 'Koronare Herzkrankheit: Atherosklerose der Herzkranzgefäße mit Durchblutungsstörung des Herzmuskels.',
    'MINOCA': 'Myokardinfarkt ohne verschließende Kranzgefäßerkrankung: Infarktzeichen, aber keine Engstelle ab 50 %. Eine Arbeitsdiagnose, deren Ursache man suchen muss.',
    'MRT': 'Magnetresonanztomographie: Schnittbilder ohne Röntgenstrahlen; zeigt am Herzen Narbe und Entzündung.',
    'NT-proBNP': 'Bruchstück der BNP-Vorstufe; steigt, wenn die Herzkammern gedehnt werden, also bei Herzschwäche.',
    'PCI': 'Perkutane Koronarintervention: Aufdehnen eines Kranzgefäßes mit einem Ballon über einen Katheter, meist mit Einsetzen eines Stents.',
    'PCSK9': 'Eiweiß, das LDL-Rezeptoren der Leber abbaut. PCSK9-Hemmer (Spritze alle 2–4 Wochen) lassen mehr Rezeptoren übrig und senken LDL stark.',
    'PQ': 'PQ-Zeit im EKG: Überleitung vom Vorhof zur Kammer (normal 120–200 ms).',
    'PR': 'PR-Strecke im EKG zwischen P-Welle und QRS-Komplex; ihre Senkung ist typisch für eine Perikarditis.',
    'SBAR': 'Schema für Übergabe und Anruf: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).',
    'ST': 'ST-Strecke im EKG zwischen QRS-Komplex und T-Welle. Hebung oder Senkung zeigt eine Durchblutungsstörung an.',
    'STEMI': 'ST-Hebungsinfarkt: Herzinfarkt mit anhaltender ST-Hebung, meist durch vollständigen Verschluss; das Gefäß muss sofort geöffnet werden.',
    'Chest Pain Unit': 'Spezialeinheit für Brustschmerz mit Monitoren, festen Abläufen und schnellem Zugang zum Herzkatheter.',
    'Triage': 'Ersteinschätzung in der Notaufnahme: Wer ist wie dringend krank und wird zuerst behandelt?',
    'Hauptstamm': 'Kurzes Anfangsstück der linken Koronararterie. Ein Verschluss gefährdet fast die ganze linke Kammer.',
    'Deckschicht': 'Bindegewebskappe über dem Fettkern eines Plaques; ist sie dünn, reißt sie leicht.',
    'Bivalirudin': 'Direkter Thrombinhemmer i.v.; Ersatz für Heparin bei HIT.',
    'Rekapillarzeit': 'Fingernagel oder Haut 5 Sekunden drücken und loslassen: Kehrt die Farbe erst nach mehr als 2 Sekunden zurück, ist die Durchblutung schlecht.',
    'Anschlussrehabilitation': 'Rehabilitation direkt nach dem Krankenhaus (Training, Schulung, Medikamenteneinstellung). Den Antrag stellt der Sozialdienst noch während des Aufenthalts.',
    'Noradrenalin': 'Kreislaufmedikament, das Gefäße verengt und so den Blutdruck hebt; Dauerinfusion auf der Intensivstation.',
    'Katheteralarm': 'Ein Anruf holt das ganze Herzkatheterteam zusammen, auch nachts; ihn darf der diensthabende Arzt auslösen.',
    'CO₂': 'Kohlendioxid: wird über die Lunge abgeatmet. Bei chronisch erhöhtem CO₂ (z. B. schwere COPD) kann zu viel Sauerstoff die Atmung verschlechtern, daher das niedrigere Sättigungsziel.',
    'MONA': 'Altes Merkwort: Morphin, Oxygen (Sauerstoff), Nitrat, ASS. Heute bekommt nur ASS fast jeder, der Rest nur bei klarem Grund.'
  },
  flashcards: [
    { q: 'Welche Krankheitsbilder fasst das ACS zusammen?', a: 'Instabile Angina pectoris, NSTEMI, STEMI.' },
    { q: 'STEMI-Kriterium außerhalb V2–V3?', a: 'ST-Hebung ≥ 1 mm in ≥ 2 benachbarten Ableitungen.' },
    { q: 'Wann soll das erste EKG beim Brustschmerz vorliegen?', a: 'Innerhalb von 10 Minuten nach Erstkontakt.' },
    { q: 'Wann ist beim STEMI eine Lyse angezeigt?', a: 'Wenn eine primäre PCI nicht innerhalb von 120 min nach Diagnose möglich ist (Symptombeginn < 12 h).' },
    { q: 'Ableitungen beim Hinterwandinfarkt (inferior)?', a: 'II, III, aVF.' },
    { q: 'Ladedosen von Prasugrel und Ticagrelor?', a: 'Prasugrel 60 mg, Ticagrelor 180 mg.' },
    { q: 'Kontraindikation für Prasugrel?', a: 'Z. n. Schlaganfall oder TIA (Dosisreduktion bei ≥ 75 J. oder < 60 kg).' },
    { q: 'Standarddauer der DAPT nach ACS?', a: '12 Monate.' },
    { q: 'Neues Holosystolikum und Schock am 4. Infarkttag – woran denken Sie?', a: 'Ventrikelseptumruptur oder Papillarmuskelabriss → Echo, Notfall-OP.' },
    { q: 'Therapieprinzip beim Rechtsherzinfarkt?', a: 'Volumengabe, keine Nitrate und keine Diuretika, rasche Reperfusion.' },
    { q: 'Killip IV bedeutet?', a: 'Kardiogener Schock.' },
    { q: 'Warum wartet man beim STEMI nicht auf das Troponin?', a: 'Die ST-Hebung zeigt bereits den Gefäßverschluss; jede Minute Warten kostet Herzmuskel, und Troponin kann anfangs noch normal sein.' },
    { q: 'Wodurch unterscheiden sich NSTEMI und instabile Angina pectoris?', a: 'Durch das Troponin: beim NSTEMI Anstieg oder Abfall über den Grenzwert, bei instabiler Angina kein bedeutsamer Anstieg.' },
    { q: 'Was ist der Unterschied zwischen Infarkt Typ 1 und Typ 2?', a: 'Typ 1: aufgerissener Plaque mit Gerinnsel. Typ 2: Missverhältnis von Sauerstoffbedarf und -angebot, z. B. bei Anämie oder Tachykardie; zuerst die Ursache behandeln.' },
    { q: 'Warum macht ein inferiorer Infarkt oft Bradykardie oder AV-Block?', a: 'Die RCA versorgt meist auch den AV-Knoten; dazu kommt eine Reizung des Vagusnervs.' },
    { q: 'ST-Senkung in V1–V3 bei Brustschmerz – was ordnen Sie an?', a: 'Ableitungen V7–V9; ST-Hebung ab 0,5 mm spricht für einen posterioren Infarkt.' },
    { q: 'Drei Fragen vor Nitrospray?', a: 'Blutdruck systolisch über 90 mmHg? Potenzmittel in den letzten 24–48 Stunden? Hinweis auf einen Infarkt der rechten Kammer?' },
    { q: 'Wer bekommt beim ACS Sauerstoff?', a: 'Nur Patienten mit SpO₂ unter 90 %.' },
    { q: 'Warum beim NSTE-ACS mit früher Angiographie keinen P2Y12-Hemmer vorab?', a: 'Die Koronaranatomie ist noch unbekannt; vielleicht ist eine Bypass-Operation nötig oder die Diagnose falsch, dann steigt nur das Blutungsrisiko.' },
    { q: 'Woran erkennt man eine erfolgreiche Lyse?', a: 'Rückgang der ST-Hebung um mehr als 50 % nach 60–90 Minuten und Nachlassen der Schmerzen; sonst sofort Rescue-PCI.' },
    { q: 'LDL-Ziel nach Myokardinfarkt?', a: 'Unter 55 mg/dl und mindestens 50 % Senkung gegenüber dem Ausgangswert.' },
    { q: 'Welche Angabe zur DAPT gehört in den Arztbrief?', a: 'Wirkstoffe, Beginn und genaues Enddatum.' }
  ],
  pruefung: [
    { q: 'Ein 58-jähriger Mann hat seit 40 Minuten starken retrosternalen Druck, das EKG zeigt ST-Hebungen in II, III und aVF. Wie gehen Sie vor?', a: 'Es handelt sich um einen inferioren ST-Hebungsinfarkt. Ich überwache den Patienten mit Monitor und Defibrillationsbereitschaft, lege einen Zugang und leite rechtsventrikuläre Ableitungen ab, um einen Rechtsherzinfarkt nicht zu übersehen. Ich gebe 150 bis 300 mg ASS, unfraktioniertes Heparin gewichtsadaptiert, bei Bedarf titriert Morphin und Sauerstoff nur bei einer Sättigung unter 90 Prozent. Ohne auf das Troponin zu warten, alarmiere ich das Herzkatheterlabor für eine primäre PCI, die innerhalb von 120 Minuten nach Diagnose erfolgen muss; der P2Y12-Hemmer wird spätestens bei der PCI geladen. Wäre die PCI nicht rechtzeitig möglich, würde ich nach Ausschluss von Kontraindikationen lysieren und den Patienten sofort verlegen.' },
    { q: 'Eine Patientin mit Brustschmerz hat ein unauffälliges EKG und ein leicht erhöhtes hs-Troponin. Wie geht es weiter?', a: 'Ich wiederhole Troponin nach dem 0/1-Stunden-Algorithmus und das EKG, um eine Dynamik zu erkennen. Ein relevanter Anstieg spricht für einen NSTEMI; dann bekommt sie ASS und Antikoagulation und eine Koronarangiographie innerhalb von 24 Stunden, bei Instabilität sofort. Bleibt das Troponin ohne Dynamik erhöht, denke ich an einen chronischen Myokardschaden, etwa bei Niereninsuffizienz oder Herzinsuffizienz. Wichtig sind auch Differenzialdiagnosen mit Troponinerhöhung wie Lungenembolie, Myokarditis, Aortendissektion und Takotsubo, die ich mit Echokardiographie und gegebenenfalls CT abkläre.' },
    { q: 'Welche Medikamente bekommt ein Patient nach Myokardinfarkt bei Entlassung?', a: 'Er erhält eine duale Plättchenhemmung aus ASS 100 mg und einem P2Y12-Hemmer wie Prasugrel oder Ticagrelor für in der Regel 12 Monate, danach ASS lebenslang. Dazu kommt ein hochintensives Statin mit dem Ziel eines LDL unter 55 mg/dl, bei Bedarf ergänzt durch Ezetimib. Bei eingeschränkter Pumpfunktion oder Hypertonie gebe ich einen ACE-Hemmer und einen Betablocker, bei EF bis 40 Prozent mit Herzinsuffizienz zusätzlich einen MRA und SGLT2-Hemmer. Außerdem gehören eine kardiologische Rehabilitation, Rauchstopp, Lebensstilmaßnahmen und eine Echo-Kontrolle zur Nachsorge.' },
    { q: 'Sie arbeiten in einem kleinen Krankenhaus ohne Herzkatheterlabor. Ein Patient hat seit einer Stunde einen Vorderwand-STEMI. Was tun Sie?', a: 'Ich überwache den Patienten mit Defibrillationsbereitschaft, gebe ASS und Heparin und rufe sofort das nächste Zentrum mit Herzkatheter an. Entscheidend ist, ob die PCI innerhalb von 120 Minuten nach der EKG-Diagnose möglich ist. Wenn ja, verlege ich ihn ohne Verzögerung mit Notarztbegleitung. Wenn nein, prüfe ich die Kontraindikationen und beginne innerhalb von 10 Minuten eine Lyse mit Tenecteplase nach Gewicht, ab 75 Jahren in halber Dosis, zusammen mit ASS, Clopidogrel und Enoxaparin. Auch danach wird er sofort verlegt. Nach 60 bis 90 Minuten beurteile ich das EKG: Bei fehlendem Erfolg folgt sofort die Rescue-PCI, sonst die Angiographie nach 2 bis 24 Stunden.' },
    { q: 'Am vierten Tag nach einem Infarkt bekommt Ihre Patientin plötzlich schwere Luftnot, und Sie hören ein neues Systolikum. Woran denken Sie und was tun Sie?', a: 'Ich denke an eine mechanische Komplikation: einen Papillarmuskelabriss mit akuter Mitralinsuffizienz oder einen Riss der Kammerscheidewand. Das ist ein lebensbedrohlicher Notfall. Ich rufe sofort Oberarzt und Intensivteam, setze die Patientin auf, gebe Sauerstoff, überwache sie und schreibe ein EKG, um einen erneuten Infarkt zu erkennen. Die entscheidende Untersuchung ist die Echokardiographie am Bett. Bestätigt sie den Verdacht, stabilisieren wir den Kreislauf auf der Intensivstation, und das Herzteam entscheidet mit der Herzchirurgie über den Eingriff.' },
    { q: 'Ein Patient möchte sechs Wochen nach einer Stentimplantation wegen eines Infarkts seine Blutverdünner absetzen, weil er einen Zahnarzttermin hat. Was sagen Sie ihm?', a: 'Ich frage zuerst, welche Medikamente er nimmt und was der Zahnarzt plant. Dann erkläre ich in einfachen Worten, dass die beiden Tabletten verhindern, dass sich die neue Gefäßstütze wieder verschließt, und dass ein plötzliches Absetzen einen lebensgefährlichen Infarkt auslösen kann. Die meisten zahnärztlichen Eingriffe sind unter dieser Behandlung mit örtlicher Blutstillung möglich. Planbare größere Eingriffe verschiebt man möglichst, bis die Behandlung abgeschlossen ist. Er soll nichts allein absetzen; ich spreche mit Zahnarzt und Kardiologie und dokumentiere das Gespräch.' }
  ],
  mcqs: [
    { q: 'Welcher EKG-Befund entspricht bei passender Klinik einem STEMI-Äquivalent?', options: ['Isolierte T-Negativierung in III', 'ST-Senkungen in V1–V3 mit hohen R-Zacken', 'Sinustachykardie', 'Inkompletter Rechtsschenkelblock'], answer: 1, explain: 'ST-Senkungen V1–V3 mit hohen R entsprechen gespiegelt einem posterioren Infarkt → V7–V9 ableiten, Vorgehen wie STEMI. Eine isolierte T-Negativierung in III, Sinustachykardie und inkompletter RSB sind unspezifisch.' },
    { q: 'Ein Patient mit inferiorem STEMI ist hypoton, hat gestaute Halsvenen und eine freie Lunge. Was ist kontraindiziert?', options: ['Volumengabe', 'Primäre PCI', 'Nitroglycerin', 'ASS'], answer: 2, explain: 'Beim Rechtsherzinfarkt senkt Nitro die Vorlast und verstärkt die Hypotonie. Volumen ist richtig, PCI und ASS sind Standard.' },
    { q: 'Ein 70-jähriger Patient hat einen NSTEMI. Vor zwei Jahren hatte er eine TIA. Welcher P2Y12-Hemmer ist kontraindiziert?', options: ['Clopidogrel', 'Ticagrelor', 'Prasugrel', 'Keiner davon'], answer: 2, explain: 'C richtig: Prasugrel erhöht nach Schlaganfall oder TIA das Risiko für eine Hirnblutung. A falsch: Clopidogrel ist erlaubt, aber schwächer. B falsch: Ticagrelor ist nach TIA möglich, verboten nach Hirnblutung. D falsch, weil Prasugrel ausscheidet. Merkhilfe: Prasugrel – Problem im Kopf.' },
    { q: 'Eine 59-jährige Frau hat seit 2 Stunden Brustschmerz. EKG: ST-Hebung V1–V4. Die Fahrt zum nächsten Katheterlabor mit PCI-Beginn dauert insgesamt 70 Minuten. Was ist richtig?', options: ['Lyse, weil kein Katheterlabor im Haus ist', 'Erst Troponin abwarten, dann verlegen', 'Sofortige Verlegung zur primären PCI', 'Echokardiographie und Beobachtung über Nacht'], answer: 2, explain: 'C richtig: Die PCI ist innerhalb von 120 Minuten erreichbar und dann der Lyse überlegen. A falsch: Lyse nur, wenn die 120 Minuten nicht einzuhalten sind. B falsch: Beim STEMI entscheidet das EKG, Troponin kostet Zeit. D falsch: Beobachten bedeutet Muskelverlust. Merkhilfe: 120 Minuten sind die Weiche.' },
    { q: 'Ein 48-Jähriger hat schlagartig reißenden Schmerz zwischen den Schulterblättern. Blutdruck rechts 180/95, links 135/80 mmHg, EKG mit ST-Hebung in II, III, aVF. Nächster Schritt?', options: ['Sofort Tenecteplase', 'ASS, Heparin und Prasugrel, dann EKG-Kontrolle', 'Sofortige CT-Angiographie der Aorta und Oberarzt rufen', 'Entlassung mit Schmerzmittel'], answer: 2, explain: 'C richtig: Schmerzcharakter und Blutdruckdifferenz sprechen für eine Aortendissektion, die die rechte Koronararterie verlegt. A und B falsch: Lyse und starke Gerinnungshemmung können zur tödlichen Blutung führen. D falsch: lebensbedrohlicher Notfall. Merkhilfe: Erst an die Aorta denken, dann das Blut verdünnen.' },
    { q: 'Eine 82-jährige Patientin mit Magenblutung hat Hb 6,2 g/dl, Herzfrequenz 125/min, Troponin steigt an, EKG mit diffuser ST-Senkung, kein Brustschmerz in Ruhe. Was ist am ehesten richtig?', options: ['Infarkt Typ 1, sofort DAPT und Heparin', 'Infarkt Typ 2, zuerst Blutung stillen und transfundieren', 'Infarkt ausgeschlossen, weil kein Schmerz besteht', 'Lyse mit halber Dosis'], answer: 1, explain: 'B richtig: Blutarmut und schneller Puls führen zu Sauerstoffmangel des Herzmuskels; die Behandlung der Blutung behandelt auch das Herz. A falsch: Plättchen- und Gerinnungshemmung würden die Blutung verstärken. C falsch: Bei alten Menschen fehlt der Schmerz oft. D falsch: Lyse ist bei aktiver Blutung verboten. Merkhilfe: Typ 2 = Ursache zuerst.' },
    { q: 'Ein Patient mit NSTEMI hat trotz Nitrat und Morphin weiter Schmerzen, der Blutdruck fällt auf 85/50 mmHg. Wann soll die Koronarangiographie erfolgen?', options: ['Innerhalb von 72 Stunden', 'Innerhalb von 24 Stunden', 'Sofort, innerhalb von 2 Stunden', 'Erst nach Belastungstest'], answer: 2, explain: 'C richtig: Anhaltender Schmerz und Schock bedeuten sehr hohes Risiko. A ist eine veraltete Zeitspanne für stabile Patienten. B gilt für hohes Risiko ohne Instabilität. D falsch: Ein Belastungstest ist bei instabilen Patienten verboten. Merkhilfe: instabil = wie STEMI.' }
  ],
  fall: {
    titel: 'Brustschmerz beim Frühstück bei einem 61-jährigen Mann – vom EKG bis zum Entlassungsbrief',
    grund: 'Herr M., 61 Jahre, kommt mit dem Rettungsdienst in die Notaufnahme wegen seit 50 Minuten anhaltendem Druck hinter dem Brustbein.',
    anamnese: 'Auf „Wann genau hat es angefangen?“ – „Um 7:40 Uhr beim Frühstück, seitdem war es nie weg.“ „Wie fühlt es sich an?“ – „Als ob jemand auf meiner Brust sitzt“, Stärke 8 von 10, Ausstrahlung in den linken Arm und den Kiefer. Dazu Schwitzen und einmal Erbrechen, keine Bewusstlosigkeit. „War der Schmerz sofort maximal oder reißend im Rücken?“ – nein, er nahm über zehn Minuten zu. In den letzten zwei Wochen zweimal kurzer Druck beim Treppensteigen. Vorerkrankungen: arterielle Hypertonie, erhöhtes Cholesterin (unbehandelt). Medikamente: Amlodipin 5 mg. „Nehmen Sie Blutverdünner oder haben Sie ein Potenzmittel genommen?“ – beides nein. Kein Schlaganfall, keine Blutung, keine Operation in letzter Zeit, keine Allergien. Raucher, 35 Packungsjahre. Vater mit 58 Jahren Herzinfarkt. Beruf: Lagerist, verheiratet.',
    befunde: 'Wach, orientiert, kaltschweißig, ängstlich. RR rechts 108/70, links 105/70 mmHg, HF 52/min regelmäßig, AF 18/min, SpO₂ 96 % unter Raumluft, Temperatur 36,6 °C, Gewicht 84 kg. Halsvenen nicht gestaut, Herztöne rein, kein Geräusch, Lunge frei, Bauch weich, Pulse seitengleich, keine Ödeme. Killip I.',
    diagnostik: 'EKG 6 Minuten nach Ankunft: Sinusbradykardie 52/min, ST-Hebung 2–3 mm in II, III, aVF (III höher als II), spiegelbildliche Senkung in I und aVL; V3R/V4R ohne Hebung. hs-Troponin T bei Aufnahme 38 ng/l (Ergebnis kam erst während des Katheters). Hb 14,8 g/dl, Thrombozyten 240/nl, Kreatinin 0,9 mg/dl, Kalium 4,2 mmol/l, LDL 162 mg/dl. Koronarangiographie: Verschluss der RCA im mittleren Abschnitt, übrige Gefäße ohne bedeutsame Engstelle. Echo am Folgetag: Unterwand bewegt sich schlecht, EF 50 %, Klappen und rechte Kammer unauffällig.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 61 Jahre alt, vorstellen, der sich mit seit 50 Minuten anhaltendem retrosternalem Druck mit Ausstrahlung in den linken Arm, Schwitzen und Erbrechen vorgestellt hat. An Risikofaktoren bestehen arterielle Hypertonie, Hypercholesterinämie, Nikotinkonsum mit 35 Packungsjahren und ein Herzinfarkt des Vaters. Bei Aufnahme war er kaltschweißig, mit 108/70 mmHg und 52 Schlägen pro Minute kreislaufstabil, die Lunge war frei, entsprechend Killip I. Im EKG zeigten sich ST-Hebungen in II, III und aVF mit spiegelbildlichen Senkungen in I und aVL, die rechtsventrikulären Ableitungen waren unauffällig. Ich gehe von einem inferioren ST-Hebungsinfarkt durch Verschluss der rechten Koronararterie aus. Differenzialdiagnostisch habe ich an eine Aortendissektion und eine Perikarditis gedacht; Schmerzcharakter, seitengleicher Blutdruck und das EKG sprechen dagegen. Ich habe ASS und Heparin gegeben, sofort das Herzkatheterteam alarmiert und eine primäre PCI veranlasst. Danach folgen Überwachung, duale Plättchenhemmung, Statin, Echokardiographie und Rehabilitation.',
      diagnose: 'Akuter inferiorer ST-Hebungsinfarkt (Typ 1) bei Verschluss der rechten Koronararterie, Killip I; Risikofaktoren: Nikotin, arterielle Hypertonie, Hypercholesterinämie, positive Familienanamnese.',
      ddx: 'Aortendissektion mit Beteiligung der rechten Koronararterie (kein reißender Schmerz, Blutdruck und Pulse seitengleich); Perikarditis (ST-Hebung wäre diffus ohne spiegelbildliche Senkung, Schmerz lageabhängig); Lungenembolie (SpO₂ normal, keine Luftnot, keine Beinschwellung); Takotsubo-Syndrom (erst durch die Koronarangiographie sicher abgrenzbar); Ulkus oder Pankreatitis (Bauch weich, EKG beweisend für das Herz).',
      vorgehen: 'Minute 0–6: Triage in den Schockraum, Monitor, Defibrillator bereit, EKG, Zugang mit Labor. Die ST-Hebung in Nachbarableitungen mit Senkung gegenüber genügt für die Diagnose; Troponin wird abgenommen, aber nicht abgewartet. Minute 7: Katheteralarm und Anruf beim Oberarzt nach SBAR. Rechte Ableitungen, weil ein Infarkt der rechten Kammer Nitrat verbieten würde. Minute 10: ASS 250 mg i.v. (er hat erbrochen), Heparin 6000 IE i.v. (etwa 70 IE/kg), Morphin 3 mg langsam i.v. wegen starker Schmerzen, Antiemetikum. Kein Sauerstoff, weil die Sättigung normal ist; kein Betablocker wegen des langsamen Pulses; kein Nitrat bei inferiorem Infarkt und niedrigem Druck. Kurze mündliche Aufklärung, Einwilligung mit Uhrzeit dokumentiert. Minute 48: Gefäß eröffnet, ein medikamentenfreisetzender Stent; Prasugrel 60 mg im Katheterlabor, weil kein Schlaganfall bekannt ist. Kurz nach der Öffnung einzelne breite Schläge, die von selbst enden (Reperfusionsarrhythmie) – beobachten, Kalium kontrollieren. Danach 24 Stunden Intensivstation mit Rhythmusüberwachung und Kontrolle der Punktionsstelle am rechten Handgelenk. Tägliches Abhören, um mechanische Komplikationen früh zu erkennen.',
      therapie: 'ASS 100 mg dauerhaft, Prasugrel 10 mg für 12 Monate (Enddatum im Brief), Atorvastatin 80 mg, Ramipril 2,5 mg mit Steigerung, Pantoprazol 20 mg während der doppelten Plättchenhemmung. Bisoprolol 1,25 mg erst nach Erholung der Herzfrequenz erwogen, weil die Pumpfunktion fast normal ist. Rauchstopp mit Beratung und Nikotinersatz. Entlassung an Tag 4 mit Stentausweis, Anschlussrehabilitation in der folgenden Woche, Arbeitsunfähigkeit bescheinigt. LDL-Kontrolle nach 4–6 Wochen mit Ziel unter 55 mg/dl, sonst Ezetimib 10 mg dazu. Kardiologische Kontrolle mit Echo nach etwa 6–12 Wochen. Herr M. weiß: Bei erneutem Brustschmerz über 5 Minuten 112 rufen, die Tabletten nie allein absetzen.'
    }
  }
});
