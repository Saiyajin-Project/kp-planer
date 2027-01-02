STUDY_CONTENT.add({
  units: ['acs'],
  title: 'Akutes Koronarsyndrom und Myokardinfarkt',
  verified: '2026-12-31',
  tiefe: 'voll',
  guidelines: [
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC, 2023)',
    'ESC-Leitlinie Herzinsuffizienz (ESC, 2026)',
    'Fünfte universelle Definition des Myokardinfarkts (ESC/ACC/AHA/WHF 2026)',
    'ERC-Leitlinien Reanimation – besondere Umstände, Koronarthrombose (ERC, 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 77–84', 'Lernkarten S. 106–110', '444 S. 29–43 (EKG-Beispiele, handschriftliche Notizen)', 'Lehrbuch KP Medizin S. 21–22, 143–148', 'Last Minute Pharmakologie S. 82', '50 EKG-Fälle S. 66–67, 83–84, 91–92, 194–195', 'EKG-Kurs S. 77–91'],
  lecture: [
    { h: '1. Einführung', html: `<p>Das <b>akute Koronarsyndrom (ACS)</b> ist eine <b>Arbeitsdiagnose</b>: Die Beschwerden passen zu einer plötzlichen Durchblutungsstörung des Herzmuskels. EKG und Troponin teilen es ein:</p>
<table><tr><th>Form</th><th>EKG</th><th>Troponin</th><th>Gefäß</th></tr>
<tr><td><b>STEMI</b></td><td>Anhaltende ST-Hebung oder gleichwertiges Bild</td><td>Steigt; nicht darauf warten</td><td>Meist ganz verschlossen</td></tr>
<tr><td><b>NSTEMI</b></td><td>ST-Senkung, negatives T oder normal</td><td>Steigt oder fällt deutlich</td><td>Meist Restfluss</td></tr>
<tr><td><b>Instabile Angina pectoris</b></td><td>Wie NSTEMI oder normal</td><td>Kein bedeutsamer Anstieg</td><td>Durchblutung bedroht</td></tr></table>
<p>NSTEMI und instabile Angina heißen zusammen <b>NSTE-ACS</b>.</p>
<p class="kt"><b>Merke:</b> Das EKG entscheidet über die Eile, das Troponin über den Namen.</p>` },
    { h: '2. Grundlagen', html: `<table><tr><th>Region</th><th>ST-Hebung in</th><th>Gefäß</th><th>Gefahr</th></tr>
<tr><td>Vorderwand</td><td>V1–V4</td><td>RIVA</td><td>Pumpversagen, Kammerflimmern</td></tr>
<tr><td>Seitenwand</td><td>I, aVL, V5–V6</td><td>RCX oder Diagonalast</td><td>Leicht übersehen</td></tr>
<tr><td>Unterwand (inferior)</td><td>II, III, aVF</td><td>RCA, seltener RCX</td><td>Bradykardie, AV-Block</td></tr>
<tr><td>Hinterwand (posterior)</td><td>V7–V9; in V1–V3 ST-<b>Senkung</b></td><td>RCX oder RCA</td><td>Als „nur ST-Senkung“ verkannt</td></tr>
<tr><td>Rechte Kammer</td><td>V3R, V4R</td><td>RCA nahe am Abgang</td><td>Blutdruckabfall nach Nitrat</td></tr></table>
<ul><li><b>Innenschicht:</b> Sie liegt am Ende der Gefäße und leidet zuerst (ST-Senkung). Ein voller Verschluss schädigt die ganze Wand (ST-Hebung).</li>
<li><b>Troponin</b> kommt aus sterbenden Herzmuskelzellen. Hochsensitive Tests (hs-Troponin) zeigen es nach etwa einer Stunde.</li></ul>
<p class="kt"><b>Merke:</b> Troponin beweist den Schaden, nicht die Ursache.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Meist reißt eine weiche Plaque mit dünner Deckschicht (→ KHK). Blutplättchen verkleben, ein Gerinnsel verschließt das Gefäß. Darum: Plättchen und Gerinnung hemmen, Gefäß öffnen.</p>
<table><tr><th>Infarkttyp</th><th>Ursache</th><th>Folge</th></tr>
<tr><td>1</td><td>Plaque reißt, Gerinnsel</td><td>Klassische ACS-Behandlung</td></tr>
<tr><td>2</td><td>Zu wenig Sauerstoff für den Bedarf: Blutarmut, Schock, Tachykardie, Gefäßkrampf</td><td>Zuerst Ursache behandeln</td></tr>
<tr><td>3 / 4 / 5</td><td>Plötzlicher Herztod / Kathetereingriff / Bypass-Operation</td><td>Nach Stent und Operation fragen</td></tr></table>
<p><b>Zeitverlauf:</b> Nach etwa 20 Minuten sterben Zellen. In den ersten Tagen ist die Wand weich und kann reißen. Nach Wochen bleibt eine Narbe, die nicht pumpt.</p>
<p class="kt"><b>Merke:</b> Stunden = Rhythmus, Tage = Riss, Wochen bis Jahre = Narbe, Herzschwäche, Aneurysma.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td>Druck hinter dem Brustbein (Sternum), Ausstrahlung in Arme, Hals, Unterkiefer (Mandibula), Rücken, Oberbauch</td><td>Herz und Körperregionen teilen Nervenbahnen im Rückenmark</td></tr>
<tr><td>Kaltschweiß, Blässe, Todesangst</td><td>Sympathikus</td></tr>
<tr><td>Übelkeit, langsamer Puls</td><td>Vagusreiz, oft inferiorer Infarkt</td></tr>
<tr><td>Atemnot</td><td>Blut staut sich in die Lunge</td></tr></table>
<ul><li><b>Untypisch:</b> Ältere, Frauen und Patienten mit Diabetes oder Niereninsuffizienz haben öfter nur Luftnot, Schwäche oder Oberbauchschmerz. Dann großzügig EKG schreiben.</li>
<li><b>Instabil</b> ist Angina, die neu ist, zunimmt oder in Ruhe kommt.</li></ul>
<p class="kt"><b>Merke:</b> Über 20 Minuten Druck in Ruhe mit Kaltschweiß ist ein ACS, bis das Gegenteil bewiesen ist.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Wann genau hat der Schmerz angefangen?“</td><td>Uhrzeit notieren; unter 12 Stunden STEMI immer wiedereröffnen</td></tr>
<tr><td>„Wie fühlt es sich an? Strahlt es aus? Stärker beim Einatmen?“</td><td>Druck spricht für das Herz</td></tr>
<tr><td>„War der Schmerz sofort maximal, reißend, zwischen den Schulterblättern?“</td><td>Aortendissektion: Gerinnungshemmung und Lyse lebensgefährlich</td></tr>
<tr><td>„Luftnot? Waren Sie bewusstlos?“</td><td>Schweregrad</td></tr>
<tr><td>„Hatten Sie schon einen Infarkt, Stent oder Bypass? Tabletten weggelassen?“</td><td>Gerinnsel im Stent</td></tr>
<tr><td>„Haben Sie in den letzten zwei Tagen ein Potenzmittel genommen?“</td><td>Nitrat verboten</td></tr>
<tr><td>„Nehmen Sie Blutverdünner? Schlaganfall, Hirnblutung, Magengeschwür, Operation?“</td><td>Lyse und Prasugrel möglich?</td></tr>
<tr><td>„Vertragen Sie Kontrastmittel und Aspirin? Nierenkrank?“</td><td>Herzkatheter</td></tr>
<tr><td>„Rauchen Sie? Bluthochdruck, Zucker, Cholesterin? Infarkte in der Familie? Kokain?“</td><td>Risikofaktoren</td></tr></table>
<p class="kt"><b>Merke:</b> Vor der ersten Spritze fragen: Beginn? Reißender Rückenschmerz? Blutverdünner oder Blutung? Potenzmittel?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>ABCDE, Haut:</b> blass, kalt, feucht, Rekapillarzeit über 2 Sekunden: beginnender Schock.</li>
<li><b>Blutdruck an beiden Armen:</b> über 20 mmHg Unterschied lässt an eine Aortendissektion denken.</li>
<li><b>Halsvenen:</b> gestaut bei freier Lunge: Infarkt der rechten Kammer, Tamponade, Lungenembolie.</li>
<li><b>Lunge:</b> feuchte Rasselgeräusche bei Linksherzinsuffizienz.</li>
<li><b>Herz:</b> neues Systolikum: Mitralinsuffizienz oder Septumriss. Reiben: Perikarditis.</li></ol>
<table><tr><th>Killip</th><th>Befund</th></tr>
<tr><td>I</td><td>Keine Rasselgeräusche, kein 3. Herzton</td></tr>
<tr><td>II</td><td>Rasselgeräusche unten, 3. Herzton oder gestaute Halsvenen</td></tr>
<tr><td>III</td><td>Lungenödem</td></tr>
<tr><td>IV</td><td>Kardiogener Schock: systolisch unter 90 mmHg, kalte Haut, wenig Urin</td></tr></table>
<p class="kt"><b>Merke:</b> Ein normaler Untersuchungsbefund schließt einen Infarkt nicht aus.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Schritt 1 – 12-Kanal-EKG in höchstens 10 Minuten.</b> Bei inferiorem Infarkt zusätzlich V3R/V4R, bei ST-Senkung in V1–V3 zusätzlich V7–V9. Unauffällig, aber weiter Schmerz: nach 15–30 Minuten wiederholen.</p>
<p>ST-Hebung am J-Punkt (Ende des QRS) messen, in mindestens zwei benachbarten Ableitungen:</p>
<table><tr><th>Ableitung</th><th>Grenzwert</th></tr>
<tr><td>Alle außer V2–V3</td><td>≥ 1 mm</td></tr>
<tr><td>V2–V3</td><td>Männer unter 40 Jahren ≥ 2,5 mm, ab 40 Jahren ≥ 2 mm; Frauen ≥ 1,5 mm</td></tr>
<tr><td>V7–V9, V3R/V4R</td><td>≥ 0,5 mm (V3R/V4R bei Männern unter 30 Jahren ≥ 1 mm)</td></tr></table>
<ul><li><b>Spiegelbildliche ST-Senkung</b> gegenüber macht den Infarkt sehr wahrscheinlich. Bei Perikarditis fehlt sie meist.</li>
<li><b>Wie STEMI behandeln:</b> posteriorer Infarkt; Schenkelblock oder Schrittmacher mit typischen Beschwerden; ST-Hebung in aVR mit Senkung in vielen Ableitungen, vor allem bei instabilem Kreislauf.</li>
<li><b>Stadien:</b> hohes T → ST-Hebung → tiefes Q und negatives T → Narben-Q.</li></ul>
<p><b>Schritt 2 – hs-Troponin</b> sofort und nach 1 (oder 2) Stunden. Jeder Hersteller hat eigene Grenzen. Beispiel hs-Troponin T:</p>
<table><tr><th>Ergebnis</th><th>Deutung</th></tr>
<tr><td>0 h unter 5 ng/l und Schmerzbeginn vor über 3 Stunden <b>oder</b> 0 h unter 12 ng/l und Anstieg in 1 h unter 3 ng/l</td><td>Infarkt sehr unwahrscheinlich</td></tr>
<tr><td>0 h ab 52 ng/l oder Änderung in 1 h ab 5 ng/l</td><td>Infarkt wahrscheinlich: Aufnahme, Katheter</td></tr>
<tr><td>Dazwischen</td><td>Dritte Messung nach 3 h, Echo</td></tr></table>
<ul><li><b>Weiteres Labor:</b> Blutbild, Elektrolyte, Kreatinin, Gerinnung, Glukose, Lipide, CRP, bei Luftnot NT-proBNP. CK-MB ist nicht mehr nötig.</li>
<li><b>Schritt 3 – Echo:</b> Wandbewegung, Pumpfunktion, andere Ursachen. Beim klaren STEMI darf es den Katheter nicht verzögern.</li>
<li><b>Schritt 4 – Koronarangiographie</b>, meist über das Handgelenk, weil es dort weniger blutet. Bei niedrigem Risiko geht auch ein Koronar-CT.</li>
<li><b>Infarkt ohne Engstelle (MINOCA):</b> Kardio-MRT.</li></ul>
<p class="kt"><b>Merke:</b> „Keine ST-Hebung“ heißt nicht „kein Verschluss“: Bei anhaltendem Schmerz Kardiologie anrufen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Krankheitsbild</th><th>Klinik</th><th>Unterschied</th></tr>
<tr><td><b>ACS</b></td><td>Druck, über Minuten zunehmend</td><td>Umschriebene ST-Veränderung, Troponin-Dynamik</td></tr>
<tr><td><b>Aortendissektion</b></td><td>Schlagartig maximal, reißend</td><td>Blutdruckdifferenz, breites Mediastinum → CT-Angiographie</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzliche Luftnot</td><td>SpO₂ niedrig, Beinschwellung → CT-Angiographie</td></tr>
<tr><td><b>Spannungspneumothorax</b></td><td>Schwere Luftnot, Schock</td><td>Atemgeräusch einseitig weg → sofort entlasten</td></tr>
<tr><td><b>Perikarditis</b></td><td>Stechend, besser im Sitzen nach vorn</td><td>Diffuse ST-Hebung, PR-Senkung, Reiben</td></tr>
<tr><td><b>Myokarditis</b></td><td>Jünger, Infekt davor</td><td>Kranzgefäße frei, Ödem im MRT</td></tr>
<tr><td><b>Takotsubo-Syndrom</b></td><td>Oft Frau nach Stress</td><td>Keine passende Engstelle</td></tr>
<tr><td><b>Ösophagusruptur</b></td><td>Nach heftigem Erbrechen</td><td>Hautemphysem</td></tr>
<tr><td><b>Reflux, Brustwandschmerz</b></td><td>Brennen nach dem Essen; bewegungsabhängig</td><td>Erst nach Ausschluss des ACS</td></tr></table>
<p>Troponin steigt auch bei Lungenembolie, Myokarditis, Sepsis, Niereninsuffizienz, Dissektion.</p>
<p class="kt"><b>Merke:</b> Vor jeder Gerinnungshemmung fragen: Könnte es eine Aortendissektion sein?</p>` },
    { h: '9. Therapie', html: `<p><b>Sofort bei jedem ACS:</b> Monitor und Defibrillator, Zugang, ASS, Heparin, Kardiologie rufen. Keine Spritze in den Muskel, weil es bluten kann.</p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Achtung</th></tr>
<tr><td><b>ASS</b></td><td>150–300 mg zerkaut oder 75–250 mg i.v., dann 75–100 mg/d</td><td>Nicht bei aktiver schwerer Blutung, echter Allergie</td></tr>
<tr><td><b>Unfraktioniertes Heparin</b></td><td>70–100 IE/kg i.v. als Bolus zur PCI</td><td>Nicht bei Verdacht auf Dissektion, aktiver Blutung, früherer HIT (dann Bivalirudin)</td></tr>
<tr><td><b>Sauerstoff</b></td><td>Nur bei SpO₂ unter 90 %, Ziel 92–96 %</td><td>Bei chronisch hohem CO₂ 88–92 %</td></tr>
<tr><td><b>Nitrat</b></td><td>Glyceroltrinitrat 0,4 mg Spray; i.v. 1–6 mg/h</td><td>Nicht bei systolisch unter 90 mmHg, Infarkt der rechten Kammer, schwerer Aortenstenose, Sildenafil (24 h), Tadalafil (48 h)</td></tr>
<tr><td><b>Morphin</b></td><td>2–5 mg langsam i.v., nach 5–10 Minuten wiederholen</td><td>Nur bei starkem Schmerz; Atmung überwachen; verzögert P2Y12-Hemmer</td></tr>
<tr><td><b>Betablocker</b></td><td>Metoprolol 2,5–5 mg langsam i.v.</td><td>Nur stabil mit Tachykardie oder Hypertonie; nicht bei Lungenstauung, Schock, Bradykardie, AV-Block, schwerem Asthma, Kokain</td></tr></table>
<p><span class="tag new">NEU</span> „MONA“ (Morphin, Sauerstoff, Nitrat, ASS für jeden) gilt nicht mehr: Nur ASS bekommt fast jeder.</p>
<p><b>Zweiter Plättchenhemmer (P2Y12-Hemmer):</b> Mit ASS heißt das duale Plättchenhemmung (DAPT). Sie schützt den Stent.</p>
<table><tr><th>Mittel</th><th>Start → täglich</th><th>Achtung</th></tr>
<tr><td><b>Prasugrel</b></td><td>60 mg → 10 mg 1×/d (5 mg ab 75 Jahren oder unter 60 kg)</td><td><b>Nie nach Schlaganfall oder TIA</b>; bei PCI bevorzugt</td></tr>
<tr><td><b>Ticagrelor</b></td><td>180 mg → 90 mg 2×/d</td><td>Nicht nach Hirnblutung, nicht mit starken CYP3A4-Hemmern; Luftnot, Bradykardie</td></tr>
<tr><td><b>Clopidogrel</b></td><td>300–600 mg → 75 mg 1×/d</td><td>Bei oraler Antikoagulation oder Lyse</td></tr></table>
<p><b>Wann?</b> STEMI: vor dem Katheter möglich, spätestens bei der PCI. NSTE-ACS mit früher Angiographie: erst danach, weil vielleicht eine Bypass-Operation nötig ist.</p>
<p><b>STEMI, Beginn unter 12 Stunden: sofort öffnen</b></p>
<ul><li><b>PCI</b>, wenn sie innerhalb von 120 Minuten nach der EKG-Diagnose möglich ist. Ziel im Haus unter 60 Minuten, nach Verlegung unter 90.</li>
<li><b>Sonst Lyse</b> innerhalb von 10 Minuten, dann sofort in ein Zentrum verlegen.</li>
<li><b>12–48 Stunden:</b> PCI meist erwägen. Bei anhaltendem Schmerz, Schock oder gefährlicher Rhythmusstörung immer.</li>
<li><b>Tenecteplase</b> als Bolus: unter 60 kg 30 mg, je 10 kg 5 mg mehr, ab 90 kg 50 mg. <b>Ab 75 Jahren halbe Dosis.</b></li>
<li><b>Dazu</b> ASS, Clopidogrel (300 mg; ab 75 Jahren 75 mg) und Enoxaparin.</li>
<li><b>Nach 60–90 Minuten:</b> ST-Hebung mehr als halbiert: Angiographie nach 2–24 Stunden. Sonst sofort Rescue-PCI.</li></ul>
<table><tr><th>Lyse verboten</th><th>Nur nach Abwägung</th></tr>
<tr><td>Hirnblutung oder ungeklärter Schlaganfall jemals; Hirninfarkt in 6 Monaten; Hirntumor, Gefäßfehlbildung im Kopf; Verdacht auf Dissektion; große Operation, schweres Trauma, Magen-Darm-Blutung im letzten Monat; Blutungsneigung; nicht abdrückbare Punktion</td><td>Orale Antikoagulation; TIA in 6 Monaten; Blutdruck nicht einstellbar über 180/110 mmHg; Schwangerschaft; schwere Leberkrankheit; aktives Magengeschwür; Endokarditis; lange Reanimation</td></tr></table>
<p><b>NSTE-ACS: Zeitpunkt nach Risiko</b></p>
<table><tr><th>Risiko</th><th>Zeichen</th><th>Angiographie</th></tr>
<tr><td>Sehr hoch</td><td>Schock, Schmerz trotz Therapie, Herzschwäche, lebensbedrohliche Rhythmusstörung, mechanische Komplikation, wechselnde ST-Strecke</td><td>Sofort, unter 2 Stunden</td></tr>
<tr><td>Hoch</td><td>NSTEMI, neue ST-/T-Veränderung, GRACE über 140</td><td>Innerhalb von 24 Stunden erwägen</td></tr>
<tr><td>Nicht hoch</td><td>EKG und Troponin unauffällig</td><td>Im Aufenthalt oder nach Ischämietest</td></tr></table>
<p>Bis dahin ASS plus Heparin oder Enoxaparin; bei späterem Termin Fondaparinux 2,5 mg/d s.c., dann bei der PCI zusätzlich Heparin.</p>
<table><tr><th>Dauertherapie</th><th>Was</th></tr>
<tr><td>DAPT</td><td>In der Regel 12 Monate, dann ASS allein; Magenschutz bei Blutungsrisiko</td></tr>
<tr><td>Mit Vorhofflimmern</td><td>Bis 1 Woche DOAK + ASS + Clopidogrel, dann DOAK + Clopidogrel bis 12 Monate, dann DOAK allein; dabei kein Prasugrel oder Ticagrelor</td></tr>
<tr><td>Statin</td><td>Atorvastatin 40–80 mg; LDL unter 55 mg/dl <b>und</b> halbiert, sonst Ezetimib 10 mg, dann PCSK9-Hemmer. Muskelschmerz: CK</td></tr>
<tr><td>ACE-Hemmer</td><td>Ramipril ab 1,25–2,5 mg; Kalium, Kreatinin prüfen</td></tr>
<tr><td>Betablocker</td><td>Bisoprolol ab 1,25–2,5 mg, klar bei EF &lt; 50 %</td></tr>
<tr><td>Eplerenon 25 mg</td><td>Bei EF ≤ 40 % mit Herzschwäche oder Diabetes</td></tr>
<tr><td>Empagliflozin 10 mg</td><td>Bei Herzinsuffizienz</td></tr></table>
<p class="kt"><b>Merke:</b> DAPT nie ohne Kardiologie absetzen, ein verschlossener Stent ist oft tödlich.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Rettungsdienst (112):</b> EKG, ASS, Heparin, STEMI telefonisch anmelden. Der Patient kommt direkt ins Katheterlabor.</li>
<li><b>Notaufnahme oder Chest Pain Unit:</b> dringliche Triage, Monitor, EKG, Zugang, Defibrillator ans Bett. Ein Arzt beurteilt das EKG sofort und unterschreibt mit Uhrzeit.</li>
<li><b>Oberarzt sofort</b> bei STEMI, Schmerz trotz Therapie, Schock, Rhythmusstörung oder unklarem EKG, auch nachts.</li>
<li><b>SBAR:</b> „Herr M., 61, seit 50 Minuten Brustschmerz, inferiorer STEMI. Keine Blutverdünner. Blutdruck 105/70, Puls 52. ASS und Heparin gegeben. Bitte Katheteralarm.“</li>
<li><b>Aufklären:</b> „Ein Herzkranzgefäß ist wahrscheinlich verstopft. Wir öffnen es mit einem dünnen Schlauch über das Handgelenk und setzen eine Gefäßstütze ein.“ Risiken nennen: Blutung, Rhythmusstörung, Schlaganfall, Kontrastmittelreaktion, Tod.</li>
<li><b>Nicht einwilligungsfähig, kein Aufschub:</b> mutmaßlicher Wille (§ 630d BGB), dokumentieren.</li>
<li><b>Nach der PCI:</b> mindestens 24 Stunden Monitor. Punktionsstelle, EKG, Blutbild, Kreatinin, Echo prüfen.</li>
<li><b>Entlassung</b> oft nach 2–4 Tagen: Anschlussrehabilitation, Rauchstopp, Stentausweis. Bei erneutem Schmerz 112.</li></ol>
<p class="kt"><b>Merke:</b> Im Arztbrief muss das Enddatum der DAPT stehen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Kammerflimmern:</b> plötzlich bewusstlos. Hilfe rufen, Herzdruckmassage, so schnell wie möglich defibrillieren.</p>
<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>Bradykardie, AV-Block</b></td><td>Oft inferiorer Infarkt</td><td>Atropin 0,5 mg i.v., bis 3 mg; sonst externer Schrittmacher</td></tr>
<tr><td><b>Lungenödem</b></td><td>Schwere Luftnot, Rasseln</td><td>Aufsetzen, Sauerstoff, Furosemid 40 mg i.v. (bei Vorbehandlung doppelte orale Tagesdosis), Nitrat bei ausreichendem Druck, nicht-invasive Beatmung</td></tr>
<tr><td><b>Kardiogener Schock</b></td><td>Unter 90 mmHg, kalt, Laktat ↑</td><td>Sofort Katheter, Noradrenalin, ggf. Dobutamin, Echo</td></tr>
<tr><td><b>Infarkt der rechten Kammer</b></td><td>Niedriger Druck, volle Halsvenen, freie Lunge</td><td>Vorsichtig Volumen (250–500 ml), <b>kein</b> Nitrat, <b>kein</b> Diuretikum</td></tr>
<tr><td><b>Riss</b> von Papillarmuskel, Septum, freier Wand</td><td>Lungenödem, neues Systolikum, Schock, Tamponade</td><td>Echo sofort, Herzchirurgie</td></tr>
<tr><td><b>Stentverschluss</b></td><td>Erneut Schmerz und ST-Hebung</td><td>Sofort Katheter</td></tr>
<tr><td><b>Blutung nach Katheter</b></td><td>Blutdruckabfall, Rückenschmerz nach Leistenpunktion</td><td>Abdrücken, Hb, CT; DAPT nicht allein absetzen</td></tr>
<tr><td><b>Kammerthrombus</b></td><td>Großer Vorderwandinfarkt</td><td>Orale Antikoagulation 3–6 Monate</td></tr>
<tr><td><b>Perikarditis</b> (spät: Dressler-Syndrom)</td><td>Lageabhängiger Schmerz, Fieber</td><td>ASS hoch dosiert, Colchicin</td></tr>
<tr><td><b>Herzschwäche</b></td><td>EF ≤ 35 % nach 6–12 Wochen Therapie</td><td>ICD prüfen</td></tr></table>
<p class="kt"><b>Merke:</b> Tag 2–7, plötzlich schlecht, neues Geräusch: sofort Echo, Oberarzt und Herzchirurgie.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>EKG beschreiben:</b> Rhythmus, Frequenz, Lagetyp, PQ, QRS, ST, T, dann Diagnose.</p>
<p><b>Antwortgerüst STEMI:</b> Monitor, EKG, Zugang → Dissektion bedenken → Katheteralarm → ASS, Heparin → PCI in 120 Minuten, sonst Lyse → Überwachung → DAPT, Statin, ACE-Hemmer, Betablocker nach EF, Reha.</p>
<p><b>Häufige Fehler:</b> auf Troponin warten, Nitrat nach Sildenafil, Sauerstoff bei normaler Sättigung, Prasugrel nach TIA, V7–V9 vergessen.</p>
<p class="kt"><b>Merke:</b> EKG in 10 Minuten, PCI im Haus unter 60, Grenze 120 Minuten, Beginn unter 12 Stunden.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACS</dt><dd>akutes Koronarsyndrom</dd><dt>ASS</dt><dd>Acetylsalicylsäure</dd><dt>DAPT</dt><dd>duale Plättchenhemmung</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>EF</dt><dd>Ejektionsfraktion</dd><dt>GRACE</dt><dd>Global Registry of Acute Coronary Events (Risikoscore)</dd><dt>HIT</dt><dd>heparininduzierte Thrombozytopenie</dd><dt>ICD</dt><dd>implantierbarer Kardioverter-Defibrillator</dd><dt>KHK</dt><dd>koronare Herzkrankheit</dd><dt>LDL</dt><dd>Low-Density-Lipoprotein</dd><dt>MINOCA</dt><dd>Myokardinfarkt ohne verschließende Kranzgefäßerkrankung</dd><dt>NSTE-ACS</dt><dd>akutes Koronarsyndrom ohne ST-Hebung</dd><dt>NSTEMI</dt><dd>Nicht-ST-Hebungsinfarkt</dd><dt>PCI</dt><dd>perkutane Koronarintervention (Aufdehnung mit Stent)</dd><dt>RCA</dt><dd>rechte Koronararterie</dd><dt>RCX</dt><dd>Ramus circumflexus</dd><dt>RIVA</dt><dd>Ramus interventricularis anterior</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation</dd><dt>SpO₂</dt><dd>Sauerstoffsättigung (Pulsoxymetrie)</dd><dt>STEMI</dt><dd>ST-Hebungsinfarkt</dd><dt>TIA</dt><dd>transitorische ischämische Attacke</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Einteilung', points: [
      'ACS = instabile Angina pectoris, NSTEMI, STEMI; klinisch nicht sicher unterscheidbar → Einteilung nach EKG und Troponin',
      'STEMI: Symptome + persistierende ST-Hebung (bzw. Äquivalente) → transmurale Ischämie durch Verschluss',
      'NSTEMI: Symptome + Troponinanstieg/-dynamik ohne ST-Hebung (ST-Senkung, T-Negativierung oder normales EKG)',
      'Instabile AP: Ruheischämie ohne Troponinanstieg (mit hs-Troponin selten geworden)',
      '<span class="tag new">NEU</span> Infarktarten seit 2026: primär (Ursache im Kranzgefäß: Plaqueruptur, Dissektion, Embolie, Spasmus) · sekundär (andere akute Krankheit, z. B. Anämie oder Tachykardie, bringt O₂-Mangel) · eingriffsbedingt (bis 30 Tage nach Herzeingriff). Ersetzt die MI-Typen 1–5'
    ] },
    { h: 'Klinik', points: [
      'Retrosternaler Druck-/Engegefühl > 20 min, Ausstrahlung linker Arm, Hals, Unterkiefer (Mandibula), Rücken, Epigastrium; kaum nitroresponsiv',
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
      'Hochintensives Statin früh (LDL < 55 mg/dl), Betablocker (v. a. EF < 50 %), ACE-Hemmer, MRA bei EF ≤ 40 % mit HI/Diabetes, SGLT2-Hemmer bei HF; kardiologische Rehabilitation, Rauchstopp',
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
    { text: 'Seit 2026 heißen die Infarktarten primär, sekundär und eingriffsbedingt statt Typ 1–5. Dissektion, Embolie und Spasmus zählen jetzt zum primären Infarkt. Troponin allein zeigt nur einen Myokardschaden; für den Infarkt braucht es Dynamik und Ischämiezeichen. Für Frauen und Männer gelten eigene Troponin-Grenzwerte.', ref: 'Fünfte universelle Definition des Myokardinfarkts (2026)' },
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
    'MI-Typen': 'Alte Einteilung des Myokardinfarkts (MI), steht noch in vielen Befunden: Typ 1 Plaqueruptur, Typ 2 Missverhältnis von Angebot und Bedarf, Typ 3–5 Sonderfälle. Seit 2026 sagt man primär, sekundär oder eingriffsbedingt.',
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
    'MINOCA': 'Myokardinfarkt ohne verschließende Kranzgefäßerkrankung, seit 2026 vorsichtiger „Myokardschaden“ genannt: Infarktzeichen, aber keine Engstelle ab 50 %. Eine Arbeitsdiagnose, deren Ursache man suchen muss.',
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
    { q: 'Welche Krankheitsbilder fasst das akute Koronarsyndrom (ACS) zusammen?', a: 'Instabile Angina pectoris, NSTEMI, STEMI.' },
    { q: 'Ab welcher ST-Hebung spricht man außerhalb von V2–V3 von einem STEMI?', a: 'ST-Hebung ≥ 1 mm in ≥ 2 benachbarten Ableitungen.' },
    { q: 'Wann soll das erste EKG beim Brustschmerz vorliegen?', a: 'Innerhalb von 10 Minuten nach Erstkontakt.' },
    { q: 'Wann ist beim STEMI eine Lyse angezeigt?', a: 'Wenn eine primäre PCI nicht innerhalb von 120 min nach Diagnose möglich ist (Symptombeginn < 12 h).' },
    { q: 'In welchen EKG-Ableitungen sieht man einen inferioren Infarkt (oft „Hinterwandinfarkt“ genannt)?', a: 'II, III, aVF.' },
    { q: 'Wie hoch sind beim akuten Koronarsyndrom die Ladedosen von Prasugrel und Ticagrelor?', a: 'Prasugrel 60 mg, Ticagrelor 180 mg.' },
    { q: 'Bei wem ist Prasugrel kontraindiziert?', a: 'Nach Schlaganfall oder TIA (nur Dosisreduktion bei ≥ 75 J. oder < 60 kg).' },
    { q: 'Wie lange dauert die duale Plättchenhemmung (DAPT) nach einem akuten Koronarsyndrom in der Regel?', a: '12 Monate.' },
    { q: 'Neues Holosystolikum und Schock am 4. Infarkttag – woran denken Sie?', a: 'Ventrikelseptumruptur oder Papillarmuskelabriss → Echo, Notfall-OP.' },
    { q: 'Wie behandelt man einen Infarkt der rechten Kammer (Rechtsherzinfarkt)?', a: 'Volumengabe, keine Nitrate und keine Diuretika, rasche Reperfusion.' },
    { q: 'Was bedeutet Killip-Klasse IV beim Herzinfarkt?', a: 'Kardiogener Schock.' },
    { q: 'Warum wartet man beim STEMI nicht auf das Troponin?', a: 'Die ST-Hebung zeigt bereits den Gefäßverschluss; jede Minute Warten kostet Herzmuskel, und Troponin kann anfangs noch normal sein.' },
    { q: 'Wodurch unterscheiden sich NSTEMI und instabile Angina pectoris?', a: 'Durch das Troponin: beim NSTEMI Anstieg oder Abfall über den Grenzwert, bei instabiler Angina kein bedeutsamer Anstieg.' },
    { q: 'Was ist der Unterschied zwischen primärem und sekundärem Herzinfarkt (früher Typ 1 und Typ 2)?', a: 'Primär: Ursache im Kranzgefäß, meist aufgerissene Plaque mit Gerinnsel. Sekundär: Missverhältnis von Sauerstoffbedarf und -angebot, z. B. bei Anämie oder Tachykardie; zuerst die Ursache behandeln.' },
    { q: 'Warum macht ein inferiorer Infarkt oft Bradykardie oder AV-Block?', a: 'Die RCA versorgt meist auch den AV-Knoten; dazu kommt eine Reizung des Vagusnervs.' },
    { q: 'ST-Senkung in V1–V3 bei Brustschmerz – was ordnen Sie an?', a: 'Ableitungen V7–V9; ST-Hebung ab 0,5 mm spricht für einen posterioren Infarkt.' },
    { q: 'Welche drei Fragen klären Sie bei Brustschmerz, bevor Sie Nitrospray geben?', a: 'Blutdruck systolisch über 90 mmHg? Potenzmittel in den letzten 24–48 Stunden? Hinweis auf einen Infarkt der rechten Kammer?' },
    { q: 'Wer bekommt beim ACS Sauerstoff?', a: 'Nur Patienten mit SpO₂ unter 90 %.' },
    { q: 'Warum gibt man beim NSTE-ACS (ohne ST-Hebung) mit früher Angiographie vorab keinen P2Y12-Hemmer?', a: 'Die Koronaranatomie ist noch unbekannt; vielleicht ist eine Bypass-Operation nötig oder die Diagnose falsch, dann steigt nur das Blutungsrisiko.' },
    { q: 'Woran erkennt man beim STEMI eine erfolgreiche Lyse?', a: 'Rückgang der ST-Hebung um mehr als 50 % nach 60–90 Minuten und Nachlassen der Schmerzen; sonst sofort Rescue-PCI.' },
    { q: 'Welches LDL-Ziel gilt nach einem Myokardinfarkt?', a: 'Unter 55 mg/dl und mindestens 50 % Senkung gegenüber dem Ausgangswert.' },
    { q: 'Welche Angaben zur dualen Plättchenhemmung (DAPT) gehören in den Arztbrief?', a: 'Wirkstoffe, Beginn und genaues Enddatum.' }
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
    { q: 'Ein 48-Jähriger hat schlagartig reißenden Schmerz zwischen den Schulterblättern. Blutdruck rechts 180/95, links 135/80 mmHg, EKG mit ST-Hebung in II, III, aVF. Was ist der nächste Schritt?', options: ['Sofort Tenecteplase', 'ASS, Heparin und Prasugrel, dann EKG-Kontrolle', 'Sofortige CT-Angiographie der Aorta und Oberarzt rufen', 'Entlassung mit Schmerzmittel'], answer: 2, explain: 'C richtig: Schmerzcharakter und Blutdruckdifferenz sprechen für eine Aortendissektion, die die rechte Koronararterie verlegt. A und B falsch: Lyse und starke Gerinnungshemmung können zur tödlichen Blutung führen. D falsch: lebensbedrohlicher Notfall. Merkhilfe: Erst an die Aorta denken, dann das Blut verdünnen.' },
    { q: 'Eine 82-jährige Patientin mit Magenblutung hat Hb 6,2 g/dl, Herzfrequenz 125/min, Troponin steigt an, EKG mit diffuser ST-Senkung, kein Brustschmerz in Ruhe. Was ist am ehesten richtig?', options: ['Primärer Infarkt (früher Typ 1), sofort DAPT und Heparin', 'Sekundärer Infarkt (früher Typ 2), zuerst Blutung stillen und transfundieren', 'Infarkt ausgeschlossen, weil kein Schmerz besteht', 'Lyse mit halber Dosis'], answer: 1, explain: 'B richtig: Blutarmut und schneller Puls führen zu Sauerstoffmangel des Herzmuskels; die Behandlung der Blutung behandelt auch das Herz. A falsch: Plättchen- und Gerinnungshemmung würden die Blutung verstärken. C falsch: Bei alten Menschen fehlt der Schmerz oft. D falsch: Lyse ist bei aktiver Blutung verboten. Merkhilfe: sekundär = Ursache zuerst.' },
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
      diagnose: 'Akuter inferiorer ST-Hebungsinfarkt (primärer Infarkt) bei Verschluss der rechten Koronararterie, Killip I; Risikofaktoren: Nikotin, arterielle Hypertonie, Hypercholesterinämie, positive Familienanamnese.',
      ddx: 'Aortendissektion mit Beteiligung der rechten Koronararterie (kein reißender Schmerz, Blutdruck und Pulse seitengleich); Perikarditis (ST-Hebung wäre diffus ohne spiegelbildliche Senkung, Schmerz lageabhängig); Lungenembolie (SpO₂ normal, keine Luftnot, keine Beinschwellung); Takotsubo-Syndrom (erst durch die Koronarangiographie sicher abgrenzbar); Ulkus oder Pankreatitis (Bauch weich, EKG beweisend für das Herz).',
      vorgehen: 'Minute 0–6: Triage in den Schockraum, Monitor, Defibrillator bereit, EKG, Zugang mit Labor. Die ST-Hebung in Nachbarableitungen mit Senkung gegenüber genügt für die Diagnose; Troponin wird abgenommen, aber nicht abgewartet. Minute 7: Katheteralarm und Anruf beim Oberarzt nach SBAR. Rechte Ableitungen, weil ein Infarkt der rechten Kammer Nitrat verbieten würde. Minute 10: ASS 250 mg i.v. (er hat erbrochen), Heparin 6000 IE i.v. (etwa 70 IE/kg), Morphin 3 mg langsam i.v. wegen starker Schmerzen, Antiemetikum. Kein Sauerstoff, weil die Sättigung normal ist; kein Betablocker wegen des langsamen Pulses; kein Nitrat bei inferiorem Infarkt und niedrigem Druck. Kurze mündliche Aufklärung, Einwilligung mit Uhrzeit dokumentiert. Minute 48: Gefäß eröffnet, ein medikamentenfreisetzender Stent; Prasugrel 60 mg im Katheterlabor, weil kein Schlaganfall bekannt ist. Kurz nach der Öffnung einzelne breite Schläge, die von selbst enden (Reperfusionsarrhythmie) – beobachten, Kalium kontrollieren. Danach 24 Stunden Intensivstation mit Rhythmusüberwachung und Kontrolle der Punktionsstelle am rechten Handgelenk. Tägliches Abhören, um mechanische Komplikationen früh zu erkennen.',
      therapie: 'ASS 100 mg dauerhaft, Prasugrel 10 mg für 12 Monate (Enddatum im Brief), Atorvastatin 80 mg, Ramipril 2,5 mg mit Steigerung, Pantoprazol 20 mg während der doppelten Plättchenhemmung. Bisoprolol 1,25 mg erst nach Erholung der Herzfrequenz erwogen, weil die Pumpfunktion fast normal ist. Rauchstopp mit Beratung und Nikotinersatz. Entlassung an Tag 4 mit Stentausweis, Anschlussrehabilitation in der folgenden Woche, Arbeitsunfähigkeit bescheinigt. LDL-Kontrolle nach 4–6 Wochen mit Ziel unter 55 mg/dl, sonst Ezetimib 10 mg dazu. Kardiologische Kontrolle mit Echo nach etwa 6–12 Wochen. Herr M. weiß: Bei erneutem Brustschmerz über 5 Minuten 112 rufen, die Tabletten nie allein absetzen.'
    }
  }
});
