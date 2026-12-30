STUDY_CONTENT.add({
  units: ['sepsis'],
  title: 'Sepsis',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Sepsis – Prävention, Diagnose, Therapie und Nachsorge (DSG, AWMF 079-001, Update 2025)',
    'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock (SCCM/ESICM 2026)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI, AWMF 001-020, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 315–319', 'Lernkarten S. 190–193', '444 S. 548–549', 'Lehrbuch KP Medizin S. 62, 244'],
  lecture: [
    { h: '1. Einführung', html: `<p>Anruf aus dem Pflegeheim: „Herr M., 81, isst seit gestern nicht und redet wirr. Fieber hat er keins.“ Klingt harmlos. Warum sollten Sie jetzt sofort seine Atemzüge zählen?</p>
<ul><li><b>Sepsis:</b> Der Körper reagiert auf eine Infektion so heftig und ungesteuert, dass er die eigenen Organe schädigt.</li>
<li><b>Im Volksmund:</b> „Blutvergiftung“. Der Begriff führt in die Irre, denn Bakterien im Blut sind für die Diagnose nicht nötig.</li>
<li><b>Warum wichtig?</b> Sepsis ist häufig, wird oft spät erkannt und tötet in Stunden. Früh behandelt überleben deutlich mehr Menschen.</li></ul>
<p class="kt"><b>Merke:</b> Sepsis = Infektion (Verdacht genügt) plus neues Organversagen. Sie ist ein Notfall wie Herzinfarkt und Schlaganfall.</p>` },
    { h: '2. Grundlagen', html: `<p>Vier Begriffe werden in der Prüfung gern verwechselt:</p>
<table><tr><th>Begriff</th><th>Bedeutung</th></tr>
<tr><td><b>Bakteriämie</b></td><td>Bakterien im Blut nachgewiesen. Kann ohne Krankheitszeichen vorkommen, etwa nach dem Zähneputzen</td></tr>
<tr><td><b>SIRS</b></td><td>Allgemeine Entzündungsreaktion des Körpers, auch ohne Infektion (Pankreatitis, Trauma, Operation)</td></tr>
<tr><td><b>Sepsis</b></td><td>Infektion plus Organdysfunktion: SOFA-Score steigt um ≥ 2 Punkte</td></tr>
<tr><td><b>Septischer Schock</b></td><td>Trotz ausreichender Infusion Vasopressor nötig für einen MAP ≥ 65 mmHg <b>und</b> Laktat &gt; 2 mmol/l</td></tr></table>
<ul><li><b>Mittlerer arterieller Druck (MAP):</b> der Druck, der die Organe durchblutet. Formel: diastolisch + ⅓ × (systolisch − diastolisch). Beispiel 85/50 mmHg: etwa 62 mmHg, also zu niedrig.</li>
<li><b>Laktat:</b> entsteht, wenn Zellen ohne genug Sauerstoff arbeiten. Ein hoher Wert zeigt Not im Gewebe, auch bei noch normalem Blutdruck.</li>
<li><b>Vasopressor:</b> Medikament, das Gefäße verengt und so den Blutdruck hebt.</li></ul>
<p class="kt"><b>Merke:</b> Septischer Schock braucht beides: Vasopressor trotz Volumen und Laktat über 2 mmol/l.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ol><li><b>Auslöser:</b> Bakterienteile, z. B. Endotoxin, aktivieren Abwehrzellen.</li>
<li><b>Botenstoffe:</b> TNF-α, IL-1 und IL-6 überschwemmen den Körper. Es kommt zu Fieber und Tachykardie.</li>
<li><b>Gefäße werden weit:</b> Stickstoffmonoxid (NO) entspannt die Gefäßwand. Der Blutdruck fällt.</li>
<li><b>Gefäße werden undicht (Kapillarleck):</b> Flüssigkeit tritt ins Gewebe. Der Patient hat Ödeme und trotzdem zu wenig Volumen im Gefäß.</li>
<li><b>Gerinnung springt an:</b> Mikrothromben verstopfen kleine Gefäße. Thrombozyten und Gerinnungsfaktoren werden verbraucht, am Ende blutet der Patient (DIC).</li>
<li><b>Organe versagen:</b> Niere, Lunge, Gehirn, Leber, Herz und Darm bekommen zu wenig Sauerstoff.</li></ol>
<p>Daraus folgt die Therapie: Antibiotikum und Fokussanierung gegen Schritt 1, Noradrenalin gegen Schritt 3, Volumen gegen Schritt 4.</p>
<table><tr><th>Ausgangspunkt (Fokus)</th><th>Typische Erreger</th></tr>
<tr><td>Lunge (am häufigsten)</td><td>Pneumokokken, im Krankenhaus auch S. aureus, Pseudomonas</td></tr>
<tr><td>Bauch, Gallenwege</td><td>E. coli, Klebsiellen, Enterokokken, Anaerobier</td></tr>
<tr><td>Harnwege (Urosepsis)</td><td>E. coli</td></tr>
<tr><td>Haut, Katheter, Herzklappe</td><td>S. aureus, andere Staphylokokken, Streptokokken</td></tr></table>
<p><b>Höheres Risiko:</b> Alter, Säuglinge, Diabetes, Leberzirrhose, Krebs, Immunsuppression, fehlende Milz, Katheter und frische Operation.</p>
<p class="kt"><b>Merke:</b> Weite Gefäße, undichte Gefäße, verstopfte kleine Gefäße: Diese drei Vorgänge erklären Hypotonie, Ödeme und Organversagen.</p>` },
    { h: '4. Klinik', html: `<p>Ein beweisendes Zeichen gibt es nicht. Verdächtig ist die Kombination aus Infektion und einem dieser Zeichen:</p>
<table><tr><th>Zeichen</th><th>Warum?</th></tr>
<tr><td><b>Schnelle Atmung</b> (≥ 22/min)</td><td>Der Körper atmet die Säure (Laktat) als CO₂ ab. Oft das früheste Zeichen</td></tr>
<tr><td><b>Neue Verwirrtheit</b>, Schläfrigkeit</td><td>Gehirn schlecht durchblutet, Botenstoffe wirken im Gehirn</td></tr>
<tr><td><b>Niedriger Blutdruck</b>, schneller Puls</td><td>Weite, undichte Gefäße; das Herz gleicht aus</td></tr>
<tr><td><b>Fieber, Schüttelfrost</b> oder Untertemperatur</td><td>Botenstoffe verstellen die Temperaturregelung</td></tr>
<tr><td><b>Wenig Urin</b></td><td>Niere schlecht durchblutet</td></tr>
<tr><td><b>Haut:</b> anfangs warm, später kalt und marmoriert</td><td>Erst weite Gefäße, dann Zentralisation zugunsten von Herz und Gehirn</td></tr>
<tr><td><b>Petechien</b></td><td>Gerinnungsstörung; mit Fieber an Meningokokken denken</td></tr></table>
<p><b>Patienten sagen oft:</b> „So krank habe ich mich noch nie gefühlt.“ Nehmen Sie diesen Satz ernst.</p>
<p class="kt"><b>Merke:</b> Ältere und Immunsupprimierte haben oft kein Fieber. Neue Verwirrtheit plus schnelle Atmung = Sepsis, bis das Gegenteil bewiesen ist.</p>` },
    { h: '5. Anamnese', html: `<p>Fragen und behandeln laufen gleichzeitig. Ist der Patient verwirrt, fragen Sie Angehörige, Pflegeheim oder Rettungsdienst.</p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann geht es Ihnen schlechter? Hatten Sie Schüttelfrost?“</td><td>Tempo; Schüttelfrost spricht für Bakterien im Blut</td></tr>
<tr><td>An Angehörige: „Ist er anders als sonst? Seit wann?“</td><td>Neue Verwirrtheit gegen bekannte Demenz abgrenzen</td></tr>
<tr><td>„Haben Sie Husten, Bauchschmerzen, Brennen beim Wasserlassen, eine Wunde, Kopfschmerzen?“</td><td>Fokus: Lunge, Bauch, Harnwege, Haut, Hirnhaut</td></tr>
<tr><td>„Wann haben Sie zuletzt Wasser gelassen?“</td><td>Nierenversagen, Harnverhalt</td></tr>
<tr><td>„Haben Sie einen Katheter, Port, eine künstliche Klappe oder ein künstliches Gelenk?“</td><td>Fremdmaterial als Fokus</td></tr>
<tr><td>„Waren Sie kürzlich im Krankenhaus, operiert oder im Ausland? Haben Sie Antibiotika genommen?“</td><td>Resistente Erreger, Malaria</td></tr>
<tr><td>„Ist Ihre Milz entfernt? Bekommen Sie Chemotherapie oder Kortison?“</td><td>Schwere Verläufe</td></tr>
<tr><td>„Vertragen Sie Penicillin? Was ist genau passiert?“</td><td>Wahl des Antibiotikums</td></tr></table>
<p class="kt"><b>Merke:</b> Drei Fragen lenken die Therapie: Wo ist der Fokus? Drohen resistente Erreger? Gibt es eine echte Allergie?</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte sofort selbst erheben:</b> Atemfrequenz 30 Sekunden zählen und verdoppeln. Dazu Blutdruck, Puls, Sättigung, Temperatur, Bewusstsein.</li>
<li><b>qSOFA</b> (je 1 Punkt): Atemfrequenz ≥ 22/min, systolisch ≤ 100 mmHg, verändertes Bewusstsein. Ab 2 Punkten ist das Sterberisiko erhöht.</li>
<li><b>Rekapillarisierungszeit:</b> 5 Sekunden auf den Fingernagel drücken und loslassen. Über 2 Sekunden bis zur Rötung: schlechte Durchblutung.</li>
<li><b>Haut:</b> Knie auf Marmorierung ansehen, Petechien suchen.</li></ol>
<p><b>Dann den Fokus suchen, von Kopf bis Fuß:</b></p>
<ul><li><b>Kopf:</b> Nackensteife? Zähne, Ohren?</li>
<li><b>Brust:</b> Rasselgeräusche, neues Herzgeräusch?</li>
<li><b>Bauch:</b> Abwehrspannung, Schmerz rechts oben, volle Blase?</li>
<li><b>Flanken:</b> Klopfschmerz des Nierenlagers?</li>
<li><b>Haut:</b> alle Einstichstellen, Wunden, Verbände öffnen, Rücken und Steiß (Dekubitus), Füße.</li></ul>
<p class="kt"><b>Merke:</b> qSOFA zeigt das Risiko, schließt eine Sepsis aber nicht aus. Besser zum Screening sind NEWS2 oder andere Frühwarnscores.</p>` },
    { h: '7. Diagnostik', html: `<p>Sie ordnen alles gleichzeitig an. <b>Das Antibiotikum wartet nie auf Ergebnisse.</b></p>
<table><tr><th>Untersuchung</th><th>Warum und was erwarten Sie?</th></tr>
<tr><td><b>Blutgasanalyse mit Laktat</b></td><td>Ergebnis in Minuten. Laktat &gt; 2 mmol/l: Gewebe in Not, wiederholen, bis es fällt</td></tr>
<tr><td><b>Mindestens 2 Blutkulturpaare</b></td><td>Aus getrennten Punktionen, vor dem Antibiotikum. So lässt sich später gezielt behandeln</td></tr>
<tr><td><b>Blutbild</b></td><td>Leukozyten hoch oder niedrig; fallende Thrombozyten sind ein frühes Warnzeichen</td></tr>
<tr><td><b>CRP, Procalcitonin (PCT)</b></td><td>CRP steigt erst nach 12–24 h. PCT hilft vor allem, das Antibiotikum früher zu beenden</td></tr>
<tr><td><b>Kreatinin, Bilirubin, Gerinnung</b></td><td>Niere, Leber, DIC: Thrombozyten, Fibrinogen und Antithrombin niedrig, D-Dimere hoch</td></tr></table>
<p><b>SOFA-Score:</b> sechs Organe mit je 0–4 Punkten. Gezählt wird der <b>Anstieg</b> gegenüber dem früheren Zustand:</p>
<table><tr><th>Organ</th><th>Messwert</th></tr>
<tr><td>Lunge</td><td>PaO₂/FiO₂</td></tr><tr><td>Kreislauf</td><td>MAP oder Bedarf an Katecholaminen</td></tr>
<tr><td>Gehirn</td><td>Glasgow Coma Scale (GCS)</td></tr><tr><td>Niere</td><td>Kreatinin, Urinmenge</td></tr>
<tr><td>Leber</td><td>Bilirubin</td></tr><tr><td>Gerinnung</td><td>Thrombozyten</td></tr></table>
<p><b>Fokussuche nach Verdacht:</b></p>
<ul><li><b>Bei fast allen:</b> Urinstatus und Urinkultur, Röntgen-Thorax, Ultraschall des Bauchs (Harnstau, Gallenwege, Abszess).</li>
<li><b>CT mit Kontrastmittel,</b> wenn der Fokus unklar bleibt. Der Patient muss dafür stabil genug sein und wird begleitet.</li>
<li><b>Echokardiographie</b> bei Herzgeräusch oder S. aureus im Blut, <b>Lumbalpunktion</b> bei Nackensteife.</li></ul>
<p class="kt"><b>Merke:</b> Laktat, Blutkulturen, Antibiotikum: in dieser Reihenfolge, alles in den ersten Minuten. Kein einzelner Laborwert beweist oder widerlegt eine Sepsis.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Niedriger Blutdruck, schneller Puls, schwer krank: Das muss keine Sepsis sein.</p>
<table class="mix"><tr><th>Krankheitsbild</th><th>Unterscheidendes Merkmal</th><th>Nächster Schritt</th></tr>
<tr><td><b>Septischer Schock</b></td><td>Infektion, anfangs warme Haut, Laktat hoch</td><td>Antibiotikum, Volumen, Noradrenalin</td></tr>
<tr><td><b>Hypovolämischer Schock</b></td><td>Blutung oder Flüssigkeitsverlust, kalte Haut, leere Halsvenen</td><td>Blutung stoppen, Volumen</td></tr>
<tr><td><b>Kardiogener Schock</b></td><td>Brustschmerz, gestaute Halsvenen, Lungenödem</td><td>EKG, Troponin, Echokardiographie; wenig Volumen</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzliche Atemnot, dickes Bein, rechtes Herz belastet</td><td>CT-Angiographie, Antikoagulation</td></tr>
<tr><td><b>Anaphylaxie</b></td><td>Minuten nach Auslöser, Quaddeln, Giemen</td><td>Adrenalin i. m.</td></tr>
<tr><td><b>Addison-Krise</b></td><td>Kortison abgesetzt, Natrium niedrig, Kalium hoch, Glukose niedrig</td><td>Hydrocortison sofort</td></tr>
<tr><td><b>Akute Pankreatitis</b></td><td>SIRS ohne Infektion, Gürtelschmerz, Lipase hoch</td><td>Volumen; Antibiotikum nur bei Infektion</td></tr>
<tr><td><b>Malaria</b></td><td>Fieber nach Tropenreise</td><td>Blutausstrich sofort</td></tr></table>
<p class="kt"><b>Merke:</b> Warme Haut spricht für Sepsis, gestaute Halsvenen sprechen für Herz oder Lungenembolie. Bei Zweifel hilft der Ultraschall am Bett.</p>` },
    { h: '9. Therapie', html: `<p><b>Die Prioritäten:</b> Keime bekämpfen, Kreislauf stützen, Fokus beseitigen.</p>
<table><tr><th>Situation</th><th>Wann das Antibiotikum? (S3-Leitlinie 2025)</th></tr>
<tr><td>Septischer Schock</td><td>Innerhalb von 1 Stunde</td></tr>
<tr><td>Sepsis ohne Schock</td><td>So schnell wie möglich (internationale Leitlinie 2026: auch hier innerhalb von 1 Stunde)</td></tr>
<tr><td>Nur Verdacht, kein Schock</td><td>Erst rasch abklären; bleibt der Verdacht, innerhalb von 3 Stunden</td></tr></table>
<p><b>1. Antibiotikum:</b> breit und intravenös, weil der Erreger noch unbekannt ist.</p>
<table><tr><th>Mittel</th><th>Dosis und Einsatz</th><th>Beachten</th></tr>
<tr><td><b>Piperacillin/Tazobactam</b></td><td>4/0,5 g alle 6–8 h; oft erste Wahl</td><td>Nicht bei schwerer Penicillinallergie; Dosis an Nierenfunktion anpassen</td></tr>
<tr><td><b>Meropenem</b></td><td>1 g alle 8 h; bei Verdacht auf resistente gramnegative Erreger</td><td>Senkt den Valproatspiegel: Krampfgefahr</td></tr>
<tr><td><b>Cefotaxim, Ceftriaxon</b></td><td>Ambulant erworbene Sepsis ohne Schock, ohne Resistenzrisiko (Ceftriaxon 2 g/Tag)</td><td>Wirkt nicht sicher gegen Enterokokken und Pseudomonas</td></tr>
<tr><td><b>Plus Linezolid oder Vancomycin</b></td><td>Bei MRSA-Risiko; Linezolid 600 mg alle 12 h</td><td>Vancomycin: Spiegel messen, schädigt die Niere</td></tr></table>
<p>In den ersten 24 h keine Dosis wegen schlechter Niere weglassen: Zu wenig Antibiotikum ist jetzt gefährlicher. Danach anpassen.</p>
<p><b>2. Volumen:</b> balancierte Vollelektrolytlösung, bei Hypotonie oder hohem Laktat etwa 30 ml/kgKG in 3 Stunden.</p>
<ul><li><b>Beispiel:</b> 70 kg bedeuten rund 2 Liter, gegeben in Portionen von 500 ml.</li>
<li><b>Nach jeder Portion prüfen:</b> Blutdruck, Laktat, Rekapillarisierungszeit, Lunge. Rasselgeräusche oder sinkende Sättigung: stoppen.</li>
<li><b>Herzschwäche:</b> kleinere Portionen (250 ml), aber Volumen nicht verweigern.</li>
<li><b>Kein HES:</b> Es schadet der Niere und erhöht die Sterblichkeit.</li></ul>
<p><b>3. Noradrenalin,</b> wenn der MAP unter 65 mmHg bleibt. Es verengt die weiten Gefäße. Start auch über eine gute periphere Vene, nicht auf den zentralen Venenkatheter (ZVK) warten.</p>
<ul><li><b>Risiken:</b> Rhythmusstörungen; läuft es neben die Vene, stirbt Gewebe ab. Einstichstelle ständig kontrollieren.</li>
<li><b>Reicht nicht:</b> Vasopressin dazu. Bei schwachem Herzen Dobutamin.</li>
<li><b>Hydrocortison 200 mg/Tag,</b> wenn Noradrenalin ≥ 0,25 µg/kgKG/min über 4 Stunden nötig ist. Blutzucker steigt.</li></ul>
<p><span class="tag new">NEU</span> Ab 65 Jahren schlägt die internationale Leitlinie 2026 einen MAP von 60–65 mmHg vor. Die deutsche Leitlinie 2025 nennt für alle 65 mmHg.</p>
<p><b>4. Fokus beseitigen,</b> möglichst innerhalb von 6 Stunden: Abszess ableiten, Harnstau entlasten, Peritonitis operieren, infizierten Katheter ziehen.</p>
<p><b>5. Begleitend:</b> Sauerstoff (Ziel 92–96 %), Thromboseprophylaxe mit niedermolekularem Heparin, Insulin ab 180 mg/dl, frühe Ernährung.</p>
<p class="kt"><b>Merke:</b> Blutkulturen, Antibiotikum, 30 ml/kgKG Volumen, dann Noradrenalin mit Ziel-MAP 65 mmHg.</p>
<p class="kt"><b>Merke:</b> Ohne Fokussanierung heilt das beste Antibiotikum nicht. Eiter und Stau müssen raus.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage:</b> Die Pflege erkennt auffällige Vitalwerte und stuft als sehr dringlich ein. Der Patient kommt in den Schockraum oder an den Monitor.</li>
<li><b>Hilfe holen:</b> Sagen Sie laut „Verdacht auf Sepsis“. Oberarzt und Intensivstation werden früh angerufen, nicht erst bei Verschlechterung.</li>
<li><b>Zwei Zugänge:</b> Dabei Blut, Blutgas und Blutkulturen abnehmen. Flaschen mit Uhrzeit und Entnahmeort beschriften.</li>
<li><b>Aufgaben verteilen:</b> „Bitte Piperacillin/Tazobactam 4,5 g i. v. und 500 ml Vollelektrolytlösung im Schuss. Sagen Sie mir, wenn es läuft.“</li>
<li><b>Blasenkatheter:</b> Ziel mindestens 0,5 ml/kgKG Urin pro Stunde.</li>
<li><b>Ultraschall am Bett,</b> danach Chirurgie, Urologie oder Gastroenterologie als Konsil hinzuziehen.</li>
<li><b>Verlegen:</b> Intensivstation bei Schock, steigendem Laktat, Beatmung oder Bewusstseinsstörung.</li>
<li><b>Täglich in der Visite:</b> Kulturen da? Schmaler behandeln? PCT gefallen? Katheter noch nötig?</li></ol>
<p><b>Dokumentieren:</b> Uhrzeit von Verdacht, Blutkulturen und erster Antibiotikagabe, Laktatverlauf, Volumenmenge, Fokus, Gespräch mit Angehörigen.</p>
<p><b>Einwilligung:</b> Kann der Patient nicht entscheiden, behandeln Sie im Notfall nach dem mutmaßlichen Willen. Fragen Sie früh nach Patientenverfügung und Vorsorgevollmacht.</p>
<p><b>Patientengerecht:</b> „Ihr Vater hat eine schwere Infektion. Sein Körper reagiert so stark, dass Kreislauf und Nieren leiden. Er bekommt schon Antibiotika. Wir verlegen ihn auf die Intensivstation, weil wir ihn dort rund um die Uhr überwachen können.“</p>
<p><b>Übergabe an die Intensivstation:</b> „81 Jahre, Sepsis bei Verdacht auf Pneumonie. MAP 58 nach 2 Litern, Laktat 4,2. Kulturen um 10:05 Uhr, Piperacillin/Tazobactam um 10:15 Uhr, Noradrenalin läuft.“</p>
<p class="kt"><b>Merke:</b> Sprechen Sie das Wort „Sepsis“ laut aus und notieren Sie Uhrzeiten. So arbeitet das ganze Team mit demselben Ziel.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p>Nach 2,5 Litern Infusion hat der Patient 78/40 mmHg und atmet immer schwerer. Noch ein Liter? Nein: Jetzt hilft Noradrenalin, denn mehr Wasser landet in der Lunge.</p>
<table><tr><th>Komplikation</th><th>Erkennen</th><th>Handeln</th></tr>
<tr><td><b>ARDS</b></td><td>Sättigung fällt, beide Lungen im Röntgen weiß</td><td>Lungenschonend beatmen</td></tr>
<tr><td><b>Akutes Nierenversagen</b></td><td>Kaum Urin, Kreatinin steigt</td><td>Kreislauf stützen, schädliche Medikamente absetzen, notfalls Dialyse</td></tr>
<tr><td><b>DIC</b></td><td>Blutungen, Petechien, Thrombozyten und Fibrinogen niedrig</td><td>Ursache behandeln, bei Blutung Plasma, Fibrinogen, Thrombozyten</td></tr>
<tr><td><b>Septische Kardiomyopathie</b></td><td>Schwaches Herz im Ultraschall</td><td>Dobutamin</td></tr>
<tr><td><b>Critical-Illness-Polyneuropathie</b></td><td>Schlaffe, schwache Arme und Beine, Entwöhnung vom Beatmungsgerät misslingt</td><td>Frühmobilisation</td></tr>
<tr><td><b>Meningokokkensepsis</b></td><td>Fieber, Petechien, rascher Schock</td><td>Sofort Ceftriaxon oder Cefotaxim, isolieren, Kontaktpersonen schützen, Gesundheitsamt melden</td></tr></table>
<p><b>Nach der Sepsis:</b> Viele behalten Schwäche, Gedächtnisprobleme, Angst oder Depression (Post-Sepsis-Syndrom). Im Arztbrief darauf hinweisen, Rehabilitation und Impfungen planen, z. B. gegen Pneumokokken und Influenza.</p>
<p class="kt"><b>Merke:</b> Bleibt der Schock trotz Volumen, brauchen Sie Noradrenalin statt weiterer Liter, und Sie suchen erneut nach dem Fokus.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Definition → qSOFA und SOFA → Fokus und Erreger → Laktat und Blutkulturen → Antibiotikum → Volumen → Noradrenalin → Fokussanierung → Intensivstation.</p>
<ul><li>„Was machen Sie zuerst?“ – ABCDE, zwei Zugänge, Laktat, Blutkulturen, dann sofort das Antibiotikum.</li>
<li>„Wann ist es ein Schock?“ – Wenn trotz Volumen ein Vasopressor für MAP ≥ 65 mmHg nötig ist und das Laktat über 2 mmol/l liegt.</li>
<li>„Warum Noradrenalin und nicht Dobutamin?“ – Das Hauptproblem sind weite Gefäße. Dobutamin stärkt nur das Herz und kann den Druck weiter senken.</li></ul>
<p><b>Häufige Fehler:</b> auf das CT warten, bevor das Antibiotikum läuft; fehlendes Fieber als Entwarnung sehen; SIRS und Sepsis gleichsetzen; den Fokus vergessen.</p>
<p class="kt"><b>Merke:</b> Erkennen, Kulturen, Antibiotikum, Volumen, Noradrenalin, Fokus. Wer diese sechs Schritte begründet, besteht das Thema.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ARDS</dt><dd>akutes Lungenversagen (Acute Respiratory Distress Syndrome)</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DIC</dt><dd>disseminierte intravasale Gerinnung</dd><dt>GCS</dt><dd>Glasgow Coma Scale</dd><dt>HES</dt><dd>Hydroxyethylstärke</dd><dt>IL</dt><dd>Interleukin</dd><dt>kgKG</dt><dd>Kilogramm Körpergewicht</dd><dt>MAP</dt><dd>mittlerer arterieller Druck</dd><dt>MRSA</dt><dd>Methicillin-resistenter Staphylococcus aureus</dd><dt>NEWS2</dt><dd>National Early Warning Score 2</dd><dt>NO</dt><dd>Stickstoffmonoxid</dd><dt>PCT</dt><dd>Procalcitonin</dd><dt>qSOFA</dt><dd>Quick SOFA</dd><dt>SIRS</dt><dd>Systemic Inflammatory Response Syndrome</dd><dt>SOFA</dt><dd>Sequential Organ Failure Assessment</dd><dt>TNF-α</dt><dd>Tumornekrosefaktor alpha</dd><dt>ZVK</dt><dd>zentraler Venenkatheter</dd></dl>` }
  ],
  summary: [
    { h: 'Definition (Sepsis-3)', points: [
      'Sepsis = lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion; Organdysfunktion = akuter Anstieg des SOFA-Scores um ≥ 2 Punkte; der Verdacht auf Infektion genügt',
      'Septischer Schock = Sepsis mit Vasopressorbedarf für MAP ≥ 65 mmHg trotz adäquater Volumengabe und Laktat > 2 mmol/l; Sterblichkeit ca. 40–60 %',
      'SOFA: Lunge (PaO₂/FiO₂), Gerinnung (Thrombozyten), Leber (Bilirubin), Kreislauf (MAP/Katecholamine), ZNS (GCS), Niere (Kreatinin/Urinmenge) – je Organ 0 (normal) bis 4 Punkte',
      'qSOFA (je 1 Punkt): Atemfrequenz ≥ 22/min, RR sys ≤ 100 mmHg, veränderter Bewusstseinszustand (GCS < 15); ≥ 2 Punkte = erhöhtes Sterberisiko',
      'SIRS-Kriterien (Temperatur > 38 °C oder < 36 °C, HF > 90/min, AF > 20/min bzw. PaCO₂ < 32 mmHg, Leukozyten > 12.000 oder < 4.000/µl) sind unspezifisch und kein Bestandteil der aktuellen Definition'
    ] },
    { h: 'Ätiologie & Klinik', points: [
      'Häufigste Foki: Lunge (Pneumonie), Abdomen, Harnwege (Urosepsis), Haut/Weichteile, Katheter/Fremdmaterial, ZNS, Endokarditis',
      'Häufigste Erreger: E. coli, S. aureus, Streptokokken (u. a. Pneumokokken), Klebsiellen, Pseudomonas; selten Pilze',
      'Pathophysiologie: Erregerbestandteile → Zytokinfreisetzung (TNF-α, IL-1, IL-6) → Vasodilatation (NO), Kapillarleck, Gerinnungsaktivierung (DIC), Mikrozirkulationsstörung → Organversagen; „Four-Hit-Modell“: Infektion/Verletzung → Multiorgandysfunktion (O₂-Radikale, Endothelschaden) → globales Kapillarleck → Hypovolämie',
      'Klinik: Fieber/Schüttelfrost oder Hypothermie, Tachykardie, Tachypnoe, Verwirrtheit, Hypotonie, Oligurie (zu wenig Urin), anfangs warme, später marmorierte kalte Haut; Petechien (Waterhouse-Friderichsen bei Meningokokken)',
      'Ältere und Immunsupprimierte oft ohne Fieber – Verwirrtheit oder Sturz können das einzige Zeichen sein'
    ] },
    { h: 'Diagnostik', points: [
      'Mindestens 2 Blutkulturpaare (aerob + anaerob) aus getrennten Punktionen vor der ersten Antibiotikagabe – ohne die Antibiose zu verzögern',
      'Laktat sofort und im Verlauf (Wiederholung bei > 2 mmol/l), BGA, BB (Leukozytose/-penie, Thrombozytopenie), CRP, Procalcitonin (bakterielle Infektion, Verlaufs- und Absetzhilfe), Kreatinin, Bilirubin, Gerinnung (DIC: Thrombozyten ↓, Fibrinogen ↓, AT ↓, D-Dimere ↑)',
      'Fokussuche: Urinstatus/-kultur, Röntgen-Thorax, Abdomensonographie (Harnstau, Cholestase, Abszess, freie Flüssigkeit), CT je nach Verdacht, Echokardiographie (Endokarditis), Liquor (Meningitis), Katheter- und Wundinspektion',
      'Screening auf Stationen z. B. mit qSOFA oder Frühwarnscores (NEWS) – qSOFA allein übersieht zu viele Fälle'
    ] },
    { h: 'Therapie – die erste Stunde', points: [
      'Breite kalkulierte Antibiose i. v. so schnell wie möglich, bei septischem Schock innerhalb von 1 h (SSC 2026: auch bei gesicherter oder wahrscheinlicher Sepsis ohne Schock): z. B. Piperacillin/Tazobactam 4/0,5 g alle 6–8 h oder Meropenem 1 g alle 8 h, je nach Fokus und Resistenzlage; bei MRSA-Risiko zusätzlich Vancomycin oder Linezolid; ambulant erworben ohne Risiko für resistente Erreger auch Cephalosporin der 3. Generation (Ceftriaxon, Cefotaxim)',
      'Volumen: balancierte Kristalloide, bei Hypotonie oder Laktat ≥ 4 mmol/l initial ca. 30 ml/kgKG innerhalb von 3 h, danach nach Volumenreagibilität; kein HES, Albumin bei großem Volumenbedarf laut S3 2025 möglich, SSC 2026 eher dagegen',
      'Noradrenalin als Vasopressor der ersten Wahl, Ziel-MAP ≥ 65 mmHg (SSC 2026: ab 65 Jahren 60–65 mmHg; Beginn bei Bedarf über peripheren Zugang möglich); bei steigendem Bedarf zusätzlich Vasopressin; Dobutamin bei septischer Kardiomyopathie',
      'Fokussanierung so früh wie möglich (möglichst innerhalb von 6 h): Abszessdrainage, Harnstauentlastung, OP bei Peritonitis, Entfernung infizierter Katheter',
      'Hydrocortison 200 mg/d bei weiter steigendem Vasopressorbedarf (z. B. Noradrenalin ≥ 0,25 µg/kgKG/min über ≥ 4 h)'
    ] },
    { h: 'Weiterbehandlung auf der Intensivstation', points: [
      'Antibiose alle 48–72 h reevaluieren, nach Antibiogramm deeskalieren; Dauer meist 7–10 Tage, kürzer bei rascher Besserung (PCT-gesteuert); β-Lactame ggf. als verlängerte Infusion',
      'Blutzucker: Insulin ab > 180 mg/dl, Ziel 144–180 mg/dl; EK-Transfusion meist ab Hb < 7 g/dl',
      'Thromboseprophylaxe mit niedermolekularem Heparin (bei schwerer Niereninsuffizienz unfraktioniertes Heparin); Stressulkusprophylaxe (PPI) bei Blutungsrisikofaktoren',
      'Frühe enterale Ernährung (innerhalb 48–72 h); lungenprotektive Beatmung bei ARDS; Nierenersatztherapie nur bei klarer Indikation; Bicarbonat nur bei pH ≤ 7,2 mit akutem Nierenversagen erwägen'
    ] },
    { h: 'Komplikationen & Prüfungsfallen', points: [
      'Komplikationen: septische Kardiomyopathie, ARDS, akutes Nierenversagen, septische Enzephalopathie, DIC, Critical-Illness-Polyneuropathie/-Myopathie (distale schlaffe Paresen, Weaning-Versagen; nur Frühmobilisation hilft)',
      'Nachsorge: Post-Sepsis-Syndrom mit kognitiven, psychischen und körperlichen Folgen – Rehabilitation planen',
      'Falle: Blutkulturen nie zur Verzögerung der Antibiose nutzen – Zeit bis zur Antibiose bestimmt die Sterblichkeit',
      'Falle: SIRS ≠ Sepsis; Sepsis setzt eine (vermutete) Infektion mit Organdysfunktion voraus',
      'Falle: CRP steigt verzögert (12–24 h), PCT und IL-6 früher'
    ] }
  ],
  updates: [
    { text: 'qSOFA-Kriterien: Atemfrequenz ≥ 22/min (Lernkarten: „> 22/min“) und RR sys ≤ 100 mmHg; zum Screening sind NEWS/NEWS2, MEWS oder SIRS besser geeignet als qSOFA allein.', ref: 'Surviving Sepsis Campaign (SCCM/ESICM 2026)' },
    { text: 'Stressulkusprophylaxe nicht routinemäßig, sondern nur bei Blutungsrisikofaktoren; Bicarbonat nicht, um allein den Kreislauf zu bessern.', ref: 'S3-Leitlinie Sepsis (AWMF 079-001, Update 2025)' },
    { text: 'Kombination mit Fluorchinolon oder Aminoglykosid nicht routinemäßig, sondern bei hohem Risiko multiresistenter Erreger.', ref: 'S3-Leitlinie Sepsis (AWMF 079-001, Update 2025)' },
    { text: 'Die Begriffe „schwere Sepsis“ und SIRS-basierte Sepsisdefinition sind veraltet (Sepsis-3 seit 2016).', ref: 'S3-Leitlinie Sepsis (AWMF 079-001, Update 2025)' },
    { text: 'Die 1-Stunden-Grenze für die Antibiose gilt nur noch für den septischen Schock. Ohne Schock heißt es „so schnell wie möglich“, bei nur möglicher Sepsis nach rascher Abklärung innerhalb von 3 h. Die internationale Leitlinie 2026 verlangt auch bei wahrscheinlicher oder gesicherter Sepsis ohne Schock 1 h.', ref: 'S3-Leitlinie Sepsis (AWMF 079-001, Update 2025); Surviving Sepsis Campaign 2026' },
    { text: 'Ziel-MAP: ab 65 Jahren schlägt die internationale Leitlinie 2026 60–65 mmHg vor; die S3-Leitlinie 2025 nennt für alle zunächst 65 mmHg.', ref: 'Surviving Sepsis Campaign 2026; S3-Leitlinie Sepsis (Update 2025)' }
  ],
  bilder: [
    {titel: "Drei Vorgänge im kleinen Gefäß", abschnitt: "3. Krankheitsverständnis", text: "Vergleichen Sie oben und unten. 1 Bei Sepsis ist das Gefäß weit: Der Blutdruck fällt. 2 Die Wand hat Lücken: Wasser tritt ins Gewebe, es entstehen Ödeme, und im Gefäß fehlt Volumen. 3 Gerinnsel verstopfen den Weg: Dahinter bekommt das Organ keinen Sauerstoff.", svg: "<svg viewBox=\"0 0 450 216\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"222\" y=\"18\" text-anchor=\"middle\" class=\"b\">Kleines Blutgefäß im Längsschnitt</text><text x=\"8\" y=\"58\" text-anchor=\"start\" class=\"b\">Gesund</text><rect class=\"fbad\" x=\"76\" y=\"42\" width=\"340\" height=\"26\"/><path class=\"ln\" style=\"stroke-width:4\" d=\"M76 42 H416 M76 68 H416\"/><circle class=\"fbad\" cx=\"100\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"100\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"138\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"138\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"176\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"176\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"214\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"214\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"252\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"252\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"290\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"290\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"328\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"328\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"366\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"366\" cy=\"55\" r=\"7\"/><circle class=\"fbad\" cx=\"404\" cy=\"55\" r=\"7\"/><circle class=\"bad\" cx=\"404\" cy=\"55\" r=\"7\"/><path class=\"ln\" d=\"M420 55 L440 55 M433.2 50.8 L440 55 L433.2 59.2\" style=\"stroke-width:2\"/><text x=\"8\" y=\"132\" text-anchor=\"start\" class=\"b\">Sepsis</text><rect class=\"fbad\" x=\"76\" y=\"100\" width=\"340\" height=\"60\"/><path class=\"ln\" d=\"M76 100 H150 M166 100 H230 M246 100 H416 M76 160 H150 M166 160 H230 M246 160 H416\" style=\"stroke-width:4\"/><circle class=\"fbad\" cx=\"96\" cy=\"118\" r=\"7\"/><circle class=\"bad\" cx=\"96\" cy=\"118\" r=\"7\"/><circle class=\"fbad\" cx=\"126\" cy=\"144\" r=\"7\"/><circle class=\"bad\" cx=\"126\" cy=\"144\" r=\"7\"/><circle class=\"fbad\" cx=\"186\" cy=\"120\" r=\"7\"/><circle class=\"bad\" cx=\"186\" cy=\"120\" r=\"7\"/><circle class=\"fbad\" cx=\"216\" cy=\"144\" r=\"7\"/><circle class=\"bad\" cx=\"216\" cy=\"144\" r=\"7\"/><circle class=\"fbad\" cx=\"270\" cy=\"124\" r=\"7\"/><circle class=\"bad\" cx=\"270\" cy=\"124\" r=\"7\"/><circle class=\"fbad\" cx=\"290\" cy=\"146\" r=\"7\"/><circle class=\"bad\" cx=\"290\" cy=\"146\" r=\"7\"/><path class=\"ac\" d=\"M158 96 L158 80 M153.8 86.8 L158 80 L162.2 86.8\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M238 96 L238 80 M233.8 86.8 L238 80 L242.2 86.8\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M158 164 L158 180 M162.2 173.2 L158 180 L153.8 173.2\" style=\"stroke-width:3\"/><path class=\"ac\" d=\"M238 164 L238 180 M242.2 173.2 L238 180 L233.8 173.2\" style=\"stroke-width:3\"/><path class=\"fwarn\" d=\"M340 104 Q330 130 342 156 H396 Q404 130 394 104 Z\"/><path class=\"warn\" d=\"M340 104 Q330 130 342 156 H396 Q404 130 394 104 Z\"/><path class=\"ln\" d=\"M110 104 V156\" style=\"stroke-width:2\"/><circle class=\"fp\" cx=\"110\" cy=\"130\" r=\"10\"/><circle class=\"ln\" cx=\"110\" cy=\"130\" r=\"10\"/><text x=\"110\" y=\"134\" text-anchor=\"middle\" class=\"sm b\">1</text><circle class=\"fp\" cx=\"198\" cy=\"88\" r=\"10\"/><circle class=\"ln\" cx=\"198\" cy=\"88\" r=\"10\"/><text x=\"198\" y=\"92\" text-anchor=\"middle\" class=\"sm b\">2</text><circle class=\"fp\" cx=\"368\" cy=\"130\" r=\"10\"/><circle class=\"ln\" cx=\"368\" cy=\"130\" r=\"10\"/><text x=\"368\" y=\"134\" text-anchor=\"middle\" class=\"sm b\">3</text><text x=\"20\" y=\"206\" text-anchor=\"start\" class=\"sm\">1 weit: Blutdruck fällt</text><text x=\"160\" y=\"206\" text-anchor=\"start\" class=\"sm tac\">2 undicht: Wasser tritt aus</text><text x=\"318\" y=\"206\" text-anchor=\"start\" class=\"sm twarn\">3 Gerinnsel: Stau</text></svg>"},
    {titel: "Die ersten sechs Stunden", abschnitt: "9. Therapie", text: "Lesen Sie von oben nach unten, die Zeitachse beginnt mit dem Erkennen. Laktat und Blutkulturen kommen sofort, das Antibiotikum wartet nicht auf Ergebnisse. Volumen läuft in Portionen. Noradrenalin beginnt schon parallel, wenn der Druck zu niedrig bleibt. Der Fokus muss früh weg.", svg: "<svg viewBox=\"0 0 446 218\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"b\">Laktat, Kulturen</text><rect class=\"fa\" x=\"150\" y=\"20\" width=\"14\" height=\"20\"/><path class=\"ac\" d=\"M150 20 h14 v20 h-14 Z\"/><text x=\"170\" y=\"34\" text-anchor=\"start\" class=\"sm tac\">sofort</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"b\">Antibiotikum</text><rect class=\"fbad\" x=\"150\" y=\"50\" width=\"46\" height=\"20\"/><path class=\"bad\" d=\"M150 50 h46 v20 h-46 Z\"/><text x=\"202\" y=\"64\" text-anchor=\"start\" class=\"sm tbad\">im Schock binnen 1 h</text><text x=\"8\" y=\"94\" text-anchor=\"start\" class=\"b\">Volumen</text><rect class=\"fok\" x=\"150\" y=\"80\" width=\"138\" height=\"20\"/><path class=\"ok\" d=\"M150 80 h138 v20 h-138 Z\"/><text x=\"219.0\" y=\"94\" text-anchor=\"middle\" class=\"sm tok\">30 ml/kg</text><text x=\"8\" y=\"124\" text-anchor=\"start\" class=\"b\">Noradrenalin</text><rect class=\"fwarn\" x=\"173.0\" y=\"110\" width=\"253\" height=\"20\"/><path class=\"warn\" d=\"M173.0 110 h253 v20 h-253 Z\"/><text x=\"299.5\" y=\"124\" text-anchor=\"middle\" class=\"sm twarn\">wenn MAP unter 65 mmHg</text><text x=\"8\" y=\"154\" text-anchor=\"start\" class=\"b\">Fokus beseitigen</text><rect class=\"fbad\" x=\"150\" y=\"140\" width=\"276\" height=\"20\"/><path class=\"bad\" d=\"M150 140 h276 v20 h-276 Z\"/><text x=\"288.0\" y=\"154\" text-anchor=\"middle\" class=\"sm tbad\">möglichst binnen 6 h</text><path class=\"ln\" d=\"M150 176 H436\"/><path class=\"ln\" d=\"M150 176 v6\"/><text x=\"150\" y=\"195\" text-anchor=\"middle\" class=\"sm\">0</text><path class=\"ln\" d=\"M196 176 v6\"/><text x=\"196\" y=\"195\" text-anchor=\"middle\" class=\"sm\">1</text><path class=\"ln\" d=\"M242 176 v6\"/><text x=\"242\" y=\"195\" text-anchor=\"middle\" class=\"sm\">2</text><path class=\"ln\" d=\"M288 176 v6\"/><text x=\"288\" y=\"195\" text-anchor=\"middle\" class=\"sm\">3</text><path class=\"ln\" d=\"M334 176 v6\"/><text x=\"334\" y=\"195\" text-anchor=\"middle\" class=\"sm\">4</text><path class=\"ln\" d=\"M380 176 v6\"/><text x=\"380\" y=\"195\" text-anchor=\"middle\" class=\"sm\">5</text><path class=\"ln\" d=\"M426 176 v6\"/><text x=\"426\" y=\"195\" text-anchor=\"middle\" class=\"sm\">6</text><text x=\"288\" y=\"211\" text-anchor=\"middle\" class=\"sm tmut\">Stunden nach dem Erkennen</text></svg>"}
  ],
  notes: {
    'Four-Hit-Modell': 'Lehrmodell, wie aus einer lokalen Infektion ein Organversagen wird: Erst der Auslöser, dann die überschießende Abwehr mit Gefäßwandschaden, dann das Leck in allen Kapillaren, schließlich der intravasale Volumenmangel.',
    'Cephalosporin der 3. Generation': 'β-Lactam-Antibiotika wie Ceftriaxon/Cefotaxim mit gutem gramnegativem Spektrum; erfassen weder Enterokokken noch Pseudomonas sicher – deshalb nur bei ambulant erworbener Infektion ohne Resistenzrisiko.',
    'Organdysfunktion': 'Ein Organ arbeitet nicht mehr richtig (z. B. Verwirrtheit, Nierenversagen, niedriger Blutdruck). Erst sie macht aus einer Infektion eine Sepsis.',
    'fehlregulierte Wirtsantwort': 'Das Immunsystem reagiert auf die Infektion überschießend und ungesteuert. Nicht der Erreger allein, sondern diese Reaktion schädigt die Organe.',
    'adäquater Volumengabe': 'Ausreichende Infusionsmenge. Erst wenn trotzdem Vasopressoren nötig sind, liegt ein septischer Schock vor.',
    'veränderter Bewusstseinszustand': 'Jede neue Verwirrtheit, Schläfrigkeit oder Desorientierung. Bei Älteren oft das erste Zeichen einer Sepsis.',
    'Urosepsis': 'Sepsis, die von den Harnwegen ausgeht, oft bei Harnstau oder Katheter.',
    'Endokarditis': 'Bakterielle Entzündung der Herzklappen. Streut ständig Bakterien ins Blut.',
    'Zytokinfreisetzung': 'Ausschüttung von Botenstoffen des Immunsystems. In der Sepsis zu viel davon, was Gefäße weitet und undicht macht.',
    'Vasodilatation': 'Weitstellung der Gefäße. Der Blutdruck fällt, obwohl genug Blut vorhanden ist.',
    'Gerinnungsaktivierung': 'Entzündung aktiviert die Gerinnung in den kleinen Gefäßen. Es bilden sich Mikrothromben, später fehlen Gerinnungsfaktoren.',
    'Petechien': 'Punktförmige Hautblutungen, die sich nicht wegdrücken lassen. Bei Fieber immer an Meningokokkensepsis denken.',
    'Waterhouse-Friderichsen': 'Schwerste Verlaufsform der Meningokokkensepsis mit flächigen Hautblutungen, DIC und Einblutung in die Nebennieren (Nebennierenversagen).',
    'Blutkulturpaare': 'Ein Paar = eine aerobe und eine anaerobe Flasche aus derselben Punktion. Mehrere Paare erhöhen die Trefferquote und helfen, Hautverunreinigungen zu erkennen.',
    'Leukozytose/-penie': 'Zu viele bzw. zu wenige weiße Blutkörperchen. Beides kann bei Sepsis vorkommen; Leukopenie spricht eher für einen schweren Verlauf.',
    'Procalcitonin': 'Vorstufe eines Hormons, die bei bakteriellen Infektionen stark ansteigt, bei Virusinfekten kaum. Fallende Werte helfen, Antibiotika früher abzusetzen.',
    'Absetzhilfe': 'Hilfe bei der Entscheidung, wann Antibiotika beendet werden können.',
    'Fokussuche': 'Suche nach der Infektionsquelle, damit sie gezielt behandelt oder entfernt werden kann.',
    'Harnstau': 'Rückstau von Urin in der Niere, z. B. durch Stein. Infizierter gestauter Urin ist ein Notfall: Entlastung durch Harnleiterschiene oder Nephrostomie.',
    'Frühwarnscores': 'Punktesysteme aus Vitalwerten, die verschlechternde Patienten auf Station früh erkennen lassen.',
    'kalkulierte Antibiose': 'Antibiotikum, das ohne Erregernachweis gewählt wird, nach dem wahrscheinlichsten Erreger und der lokalen Resistenzlage.',
    'Piperacillin/Tazobactam': 'Breitspektrum-Penicillin mit β-Lactamase-Hemmer. Erfasst viele gramnegative Bakterien inklusive Pseudomonas sowie Anaerobier.',
    'Meropenem': 'Carbapenem mit sehr breitem Spektrum. Reserve bei schwerem Verlauf oder Verdacht auf resistente Erreger.',
    'Resistenzlage': 'Wie häufig Bakterien in einer Klinik oder Region gegen bestimmte Antibiotika resistent sind.',
    'Vancomycin oder Linezolid': 'Antibiotika gegen grampositive Erreger einschließlich MRSA, die von Piperacillin/Tazobactam und Meropenem nicht erfasst werden.',
    'Volumenreagibilität': 'Ob das Herz auf zusätzliche Flüssigkeit mit mehr Schlagvolumen reagiert. Nur dann nützt weitere Infusion.',
    'Vasopressin': 'Hormon, das über eigene Rezeptoren die Gefäße verengt. Ergänzt Noradrenalin und spart dessen Dosis.',
    'septischer Kardiomyopathie': 'Vorübergehende Herzschwäche durch Entzündungsstoffe in der Sepsis.',
    'Hydrocortison': 'Körpereigenes Cortisol als Medikament. Im refraktären septischen Schock verkürzt es die Dauer des Vasopressorbedarfs.',
    'Antibiogramm': 'Laborbefund, gegen welche Antibiotika der gefundene Erreger empfindlich ist.',
    'deeskalieren': 'Nach Erregernachweis auf ein schmaleres, gezielt wirksames Antibiotikum umstellen. Senkt Resistenzentwicklung und Nebenwirkungen.',
    'verlängerte Infusion': 'β-Lactame wirken, solange ihr Spiegel über der Hemmkonzentration liegt. Über Stunden infundiert, bleibt der Spiegel länger wirksam.',
    'niedermolekularem Heparin': 'Fraktioniertes Heparin (z. B. Enoxaparin), subkutan zur Thromboseprophylaxe. Wird über die Niere ausgeschieden.',
    'unfraktioniertes Heparin': 'Klassisches Heparin. Wird nicht über die Niere ausgeschieden und ist gut steuerbar, deshalb bei schwerer Niereninsuffizienz.',
    'Stressulkusprophylaxe': 'Magenschutz gegen Schleimhautgeschwüre durch Minderdurchblutung bei Schwerkranken.',
    'septische Enzephalopathie': 'Hirnfunktionsstörung durch Sepsis, von Verwirrtheit bis Koma, ohne direkte Infektion des Gehirns.',
    'Critical-Illness-Polyneuropathie': 'Nervenschädigung bei schwerer Krankheit auf der Intensivstation. Führt zu Muskelschwäche, die die Entwöhnung vom Beatmungsgerät erschwert.',
    'Weaning-Versagen': 'Der Patient kann nicht von der Beatmung entwöhnt werden.',
    'Frühmobilisation': 'Möglichst frühes Bewegen und Aufsetzen schon auf der Intensivstation. Erhält Muskelkraft und verkürzt Beatmung und Liegezeit.',
    'Post-Sepsis-Syndrom': 'Langzeitfolgen nach überstandener Sepsis: Gedächtnis- und Konzentrationsstörungen, Depression, Angst, Muskelschwäche.',
    'AF': 'Atemfrequenz.',
    'ARDS': 'Akutes Lungenversagen mit undichten Lungenkapillaren, häufige Komplikation der Sepsis.',
    'AT': 'Antithrombin: körpereigener Gerinnungshemmer, bei DIC verbraucht.',
    'BB': 'Blutbild.',
    'BGA': 'Blutgasanalyse mit Laktat und Säure-Basen-Werten.',
    'CRP': 'C-reaktives Protein: Entzündungswert, steigt nach etwa 6–12 Stunden an und wird oft erst nach 12–24 Stunden deutlich hoch.',
    'CT': 'Computertomographie zur Fokussuche, z. B. Abszess im Bauch.',
    'DIC': 'Disseminierte intravasale Gerinnung: Gerinnung im ganzen Körper aktiviert, mit Mikrothromben und Verbrauch von Faktoren und Thrombozyten.',
    'EK': 'Erythrozytenkonzentrat.',
    'FiO₂': 'Sauerstoffanteil der eingeatmeten Luft (0,21–1,0).',
    'GCS': 'Glasgow Coma Scale (3–15 Punkte). Unter 15 gilt im qSOFA als veränderter Bewusstseinszustand.',
    'HES': 'Hydroxyethylstärke: bei Sepsis wegen Nierenschäden und höherer Sterblichkeit kontraindiziert.',
    'IL-1': 'Interleukin-1: früher Entzündungsbotenstoff, löst Fieber und Gefäßerweiterung aus.',
    'IL-6': 'Interleukin-6: Entzündungsbotenstoff; steigt bei Infektion sehr früh und regt die Leber zur CRP-Bildung an.',
    'MAP': 'Mittlerer arterieller Druck. Ziel ≥ 65 mmHg.',
    'MRSA': 'Methicillin-resistenter Staphylococcus aureus: gegen fast alle β-Lactame resistent, braucht z. B. Vancomycin oder Linezolid.',
    'NEWS': 'National Early Warning Score: Frühwarnscore aus Atemfrequenz, Sättigung, Blutdruck, Puls, Bewusstsein und Temperatur.',
    'NO': 'Stickstoffmonoxid: Gas, das Gefäße weitstellt. In der Sepsis massiv gebildet, ein Grund für den Blutdruckabfall.',
    'OP': 'Operation.',
    'PCT': 'Procalcitonin.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol): senkt die Magensäure.',
    'PaCO₂': 'Arterieller CO₂-Partialdruck. Unter 32 mmHg zeigt eine Hyperventilation an (SIRS-Kriterium).',
    'PaO₂': 'Arterieller Sauerstoffpartialdruck.',
    'PaO₂/FiO₂': 'Horovitz-Quotient: zeigt, wie gut die Lunge Sauerstoff aufnimmt. Im SOFA-Score Maß für die Lungenfunktion.',
    'RR': 'Blutdruck (Riva-Rocci).',
    'SIRS': 'Systemic Inflammatory Response Syndrome: allgemeine Entzündungsreaktion nach Temperatur, Puls, Atmung und Leukozyten. Auch ohne Infektion (z. B. nach OP) häufig, darum für Sepsis zu unspezifisch.',
    'SOFA': 'Sequential Organ Failure Assessment: Score für das Versagen von sechs Organsystemen (je 0–4 Punkte). Ein Anstieg um ≥ 2 Punkte definiert die Organdysfunktion bei Sepsis.',
    'TNF-α': 'Tumornekrosefaktor alpha: zentraler Entzündungsbotenstoff, der Fieber, Gefäßerweiterung und Kapillarleck auslöst.',
    'ZNS': 'Zentrales Nervensystem: Gehirn und Rückenmark.',
    'Ziel-MAP': 'Angestrebter mittlerer arterieller Druck, im septischen Schock ≥ 65 mmHg.',
    'kgKG': 'Kilogramm Körpergewicht.',
    'qSOFA': 'Quick SOFA: drei einfache Kriterien am Krankenbett (Atemfrequenz ≥ 22, systolisch ≤ 100 mmHg, veränderter Bewusstseinszustand). Zeigt erhöhtes Sterberisiko, als alleiniges Screening aber zu unempfindlich.',
    'Bakteriämie': 'Bakterien sind im Blut nachweisbar. Das kann kurz und folgenlos sein oder der Beginn einer Sepsis.',
    'Endotoxin': 'Bestandteil der Zellwand gramnegativer Bakterien (Lipopolysaccharid). Wird beim Zerfall frei und aktiviert das Immunsystem stark.',
    'Kapillarleck': 'Die kleinsten Gefäße werden undicht. Flüssigkeit und Eiweiß treten ins Gewebe aus, im Gefäß fehlt Volumen.',
    'Vasopressor': 'Medikament, das Gefäße verengt und so den Blutdruck hebt. Bei Sepsis ist Noradrenalin die erste Wahl.',
    'Fokussanierung': 'Beseitigung des Infektionsherds: Eiter ableiten, Stau entlasten, infizierten Katheter entfernen oder operieren.',
    'Rekapillarisierungszeit': 'Zeit, bis die Haut nach Druck wieder rosig wird. Verlängert bedeutet: schlechte Durchblutung der kleinen Gefäße.',
    'Zentralisation': 'Der Körper drosselt die Durchblutung von Haut und Darm, um Herz und Gehirn zu versorgen. Die Haut wird kalt und blass.',
    'Schockraum': 'Raum der Notaufnahme für lebensbedrohlich Kranke, mit Monitor, Beatmung, Ultraschall und festem Team.',
    'Vorsorgevollmacht': 'Schriftstück, in dem jemand eine Vertrauensperson bestimmt, die für ihn entscheidet, wenn er es nicht mehr kann.',
    'Patientenverfügung': 'Schriftliche Festlegung, welche Behandlungen jemand wünscht oder ablehnt, falls er sich nicht mehr äußern kann (§ 1827 BGB).',
    'Dobutamin': 'Medikament, das die Pumpkraft des Herzens steigert. Hebt den Blutdruck kaum, weil es Gefäße eher erweitert.',
    'Laktat': 'Milchsäure-Salz. Steigt, wenn Gewebe zu wenig Sauerstoff bekommt oder die Leber es nicht abbaut.',
    'balancierte Vollelektrolytlösung': 'Infusion, deren Salzgehalt dem Blutplasma ähnelt. Macht seltener eine Übersäuerung als NaCl 0,9 %.',
    'SSC': 'Surviving Sepsis Campaign: internationale Leitlinie zur Sepsis, zuletzt 2026.',
    'NEWS2': 'Neuere Fassung des Frühwarnscores NEWS: Punkte für Atmung, Sättigung, Sauerstoffgabe, Blutdruck, Puls, Bewusstsein und Temperatur.',
    'EKG': 'Elektrokardiogramm. Zeigt Infarkt oder Rhythmusstörung als andere Schockursache.',
    'ZVK': 'Zentraler Venenkatheter: Zugang in einer großen Vene nahe am Herzen, für Medikamente wie Noradrenalin. Kann selbst Infektionsherd sein.',
    'CO₂': 'Kohlendioxid. Schnelles Atmen entfernt es und gleicht so eine Übersäuerung teilweise aus.',
    'HF': 'Herzfrequenz.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden und Umgebung.',
    'Marmorierung': 'Netzartige, bläulich-violette Flecken der Haut, oft zuerst über den Knien. Sie zeigt, dass die kleinen Gefäße schlecht durchblutet sind, manchmal schon, bevor der Blutdruck fällt.',
    'Katecholaminen': 'Kreislaufmittel wie Noradrenalin und Adrenalin. Sie verengen die Gefäße oder stärken das Herz und werden über eine Spritzenpumpe unter ständiger Blutdruckkontrolle gegeben, also auf der Intensivstation.'
  },
  flashcards: [
    { q: 'Wie ist die Sepsis nach Sepsis-3 definiert?', a: 'Lebensbedrohliche Organdysfunktion (SOFA-Anstieg ≥ 2) durch fehlregulierte Wirtsantwort auf eine Infektion.' },
    { q: 'Welche zwei Kriterien machen aus einer Sepsis einen septischen Schock?', a: 'Trotz ausreichend Volumen ist ein Vasopressor für einen MAP ≥ 65 mmHg nötig, und das Laktat liegt über 2 mmol/l.' },
    { q: 'Welche drei Kriterien hat der qSOFA?', a: 'AF ≥ 22/min, RR sys ≤ 100 mmHg, veränderter Bewusstseinszustand.' },
    { q: 'Wie viele Blutkulturen nehmen Sie bei Sepsisverdacht vor dem Antibiotikum ab?', a: 'Mindestens 2 Paare (aerob und anaerob) aus getrennten Punktionen.' },
    { q: 'Wie schnell muss bei Sepsis das Antibiotikum laufen?', a: 'Septischer Schock: innerhalb von 1 h. Sepsis ohne Schock: so schnell wie möglich. Sepsis nur möglich und kein Schock: erst rasch weiter abklären; bleibt der Verdacht auf eine Infektion, Antibiose innerhalb von 3 h.' },
    { q: 'Wie viel Volumen geben Sie zu Beginn bei Sepsis mit Hypotonie?', a: 'Ca. 30 ml/kgKG balancierte Kristalloide in den ersten 3 h, dann nach Reagibilität.' },
    { q: 'Welcher Vasopressor ist im septischen Schock erste Wahl?', a: 'Noradrenalin, Ziel-MAP ≥ 65 mmHg.' },
    { q: 'Wann gibt man im septischen Schock Hydrocortison, und wie viel?', a: '200 mg/d, wenn der Vasopressorbedarf weiter steigt (z. B. Noradrenalin ≥ 0,25 µg/kgKG/min über mindestens 4 h).' },
    { q: 'Welcher Blutzuckerbereich ist bei Sepsis das Ziel?', a: '144–180 mg/dl, Insulin ab > 180 mg/dl.' },
    { q: 'Welche Antibiotika gibt man kalkuliert bei Sepsis, wenn der Infektionsherd unklar ist?', a: 'Piperacillin/Tazobactam oder Meropenem, bei MRSA-Risiko plus Vancomycin/Linezolid.' },
    { q: 'Warum atmet ein Patient mit Sepsis schnell, auch ohne Pneumonie?', a: 'Er atmet CO₂ ab, um die Säure auszugleichen, die durch Laktat entsteht.' },
    { q: 'Wie berechnen Sie den MAP?', a: 'Diastolisch + ⅓ × (systolisch − diastolisch). Beispiel 90/60 mmHg: 70 mmHg.' },
    { q: 'Welche sechs Organe bewertet der SOFA-Score?', a: 'Lunge, Kreislauf, Gehirn, Niere, Leber, Gerinnung – je 0 bis 4 Punkte.' },
    { q: 'Welche Blutkulturflasche füllen Sie zuerst, die aerobe oder die anaerobe?', a: 'Mit Butterfly-Kanüle zuerst die aerobe, weil noch Luft im Schlauch ist. Mit der Spritze zuerst die anaerobe, damit keine Luft hineinkommt.' },
    { q: 'Warum darf bei Sepsis kein HES gegeben werden?', a: 'Es schädigt die Niere und erhöht die Sterblichkeit.' },
    { q: 'Was unterscheidet Bakteriämie und Sepsis?', a: 'Bakteriämie: nur Bakterien im Blut. Sepsis: Infektion mit Organdysfunktion, auch ohne Erregernachweis im Blut.' },
    { q: 'Woran erkennen Sie eine DIC im Labor?', a: 'Thrombozyten, Fibrinogen und Antithrombin niedrig, D-Dimere hoch, Quick niedrig.' }
  ],
  pruefung: [
    { q: 'Eine 75-jährige Patientin mit Harnwegsinfekt ist verwirrt, RR 85/50 mmHg, AF 26/min. Wie gehen Sie vor?', a: 'Die Patientin erfüllt alle drei qSOFA-Kriterien, ich gehe von einer Urosepsis mit drohendem septischem Schock aus. Ich lege zwei Zugänge, nehme zwei Blutkulturpaare, Laktat, Labor und Urinkultur ab und gebe innerhalb der ersten Stunde ein Breitspektrumantibiotikum wie Piperacillin/Tazobactam. Parallel infundiere ich balancierte Kristalloide, etwa 30 ml pro kg, und beurteile wiederholt die Reaktion. Bleibt der MAP unter 65 mmHg, starte ich Noradrenalin und verlege auf die Intensivstation. Mit der Sonographie suche ich einen Harnstau, der umgehend entlastet werden muss.' },
    { q: 'Was ist der Unterschied zwischen SIRS und Sepsis?', a: 'SIRS beschreibt eine unspezifische systemische Entzündungsreaktion mit Fieber, Tachykardie, Tachypnoe und Leukozytenveränderung, die auch nicht infektiös auftreten kann, etwa nach Trauma, Verbrennung oder Pankreatitis. Sepsis setzt seit der Sepsis-3-Definition eine vermutete oder gesicherte Infektion mit Organdysfunktion voraus, gemessen am SOFA-Anstieg um mindestens 2 Punkte. SIRS-Kriterien sind daher weder notwendig noch ausreichend für die Diagnose. Sie können aber im Screening noch einen Hinweis geben.' },
    { q: 'Wie überwachen und steuern Sie die Kreislauftherapie bei septischem Schock?', a: 'Ich lege eine arterielle Druckmessung und einen Blasenkatheter und strebe einen MAP von mindestens 65 mmHg an. Ich verfolge Laktat, Urinausscheidung, Rekapillarisierungszeit und Bewusstsein. Volumen gebe ich nur, solange der Patient volumenreagibel ist, geprüft zum Beispiel mit Passive Leg Raising oder Echokardiographie, um eine Überwässerung zu vermeiden. Noradrenalin ist der Vasopressor der ersten Wahl, bei hohem Bedarf ergänze ich Vasopressin und Hydrocortison, bei eingeschränkter Pumpfunktion Dobutamin.' },
    { q: 'Erklären Sie, warum der Blutdruck in der Sepsis fällt.', a: 'Bestandteile der Erreger aktivieren das Immunsystem, das große Mengen Zytokine ausschüttet. Dadurch bilden die Gefäßwände viel Stickstoffmonoxid, und die Gefäße werden weit. Gleichzeitig werden die Kapillaren undicht, sodass Flüssigkeit ins Gewebe übertritt. Es fehlt also Volumen im Gefäß, obwohl der Patient Ödeme haben kann. Zusätzlich kann die Pumpkraft des Herzens nachlassen. Deshalb behandle ich mit Volumen und Noradrenalin, bei Pumpschwäche ergänze ich Dobutamin.' },
    { q: 'Wie nehmen Sie Blutkulturen richtig ab?', a: 'Ich nehme mindestens zwei Paare aus getrennten Punktionen ab, jeweils eine aerobe und eine anaerobe Flasche, und zwar vor dem Antibiotikum. Nach der Händedesinfektion desinfiziere ich die Haut und auch die Gummistopfen und lasse das Mittel einwirken. Danach taste ich die Einstichstelle nicht mehr mit unsterilem Handschuh. Jede Flasche bekommt etwa 8 bis 10 ml Blut. Ich beschrifte Uhrzeit und Entnahmeort und schicke alles sofort ins Labor. Liegt ein zentraler Venenkatheter als möglicher Fokus, nehme ich zusätzlich ein Paar daraus ab. Ein Fieberanstieg ist günstig, aber ich warte nicht darauf.' },
    { q: 'Der Sohn eines Patienten mit septischem Schock fragt: „Wird mein Vater sterben?“ Was sagen Sie?', a: 'Ich bitte ihn in einen ruhigen Raum, nehme mir Zeit und frage zuerst, was er schon weiß. Dann sage ich ehrlich und einfach: „Ihr Vater ist lebensgefährlich krank. Eine Infektion hat seinen Kreislauf und seine Nieren angegriffen.“ Ich erkläre, was wir gerade tun, also Antibiotikum, Kreislaufmedikament und Suche nach dem Infektionsherd. Ich verspreche keinen Ausgang, sage aber, dass die nächsten ein bis zwei Tage entscheidend sind. Ich frage nach Patientenverfügung, Vorsorgevollmacht und nach dem, was der Vater gewollt hätte. Zum Schluss vereinbare ich das nächste Gespräch und dokumentiere es.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Sepsis ist richtig?', options: ['Ein Erregernachweis ist für die Diagnose zwingend', 'Antibiose erst nach Eintreffen der Blutkulturergebnisse', 'Noradrenalin ist der Vasopressor der ersten Wahl', 'HES ist das Volumenmittel der Wahl'], answer: 2, explain: 'C richtig: Noradrenalin verengt die weiten Gefäße und hebt so den Blutdruck. A falsch: der Verdacht auf Infektion genügt. B falsch: Antibiose gleich nach Abnahme der Kulturen (bei Schock innerhalb 1 h), nicht erst nach dem Ergebnis. D falsch: HES ist bei Sepsis kontraindiziert.' },
    { q: 'Welcher Wert gehört nicht zum qSOFA?', options: ['Atemfrequenz ≥ 22/min', 'Laktat > 2 mmol/l', 'RR sys ≤ 100 mmHg', 'Veränderter Bewusstseinszustand'], answer: 1, explain: 'B richtig: Laktat gehört zur Definition des septischen Schocks, nicht zum qSOFA. A, C und D sind die drei qSOFA-Kriterien.' },
    { q: 'Eine 80-jährige Patientin ist seit heute verwirrt: Atemfrequenz 24/min, RR 96/54 mmHg, Temperatur 36,1 °C, übel riechender Urin. Was ist richtig?', options: ['Ohne Fieber ist eine Sepsis ausgeschlossen', 'Es ist eine Demenz, neurologisches Konsil in den nächsten Tagen', 'Verdacht auf Sepsis, sofort Laktat, Blutkulturen und Antibiotikum', 'Erst Urinkultur abwarten, dann gezielt behandeln'], answer: 2, explain: 'C richtig: Drei qSOFA-Punkte und ein möglicher Harnwegsfokus. A falsch: Ältere bleiben oft fieberfrei oder werden kühl. B falsch: Demenz entwickelt sich über Monate, nicht seit heute. D falsch: Die Kultur dauert Tage, die Organe versagen in Stunden. Merkhilfe: neu verwirrt plus schnelle Atmung = Sepsis prüfen.' },
    { q: 'Nach 2 Litern Vollelektrolytlösung hat ein Patient (68 kg) mit Pneumonie und Sepsis einen MAP von 55 mmHg und neue Rasselgeräusche über beiden Lungen. Nächster Schritt?', options: ['Weitere 2 Liter Infusion', 'Noradrenalin beginnen, notfalls über eine periphere Vene', 'Dobutamin als erstes Mittel', 'Furosemid und abwarten', 'Warten, bis der ZVK liegt'], answer: 1, explain: 'B richtig: Etwa 30 ml/kgKG sind gegeben, die Lunge wird nass, die Gefäße sind zu weit. A falsch: Mehr Flüssigkeit verschlechtert die Atmung. C falsch: Dobutamin hilft bei schwachem Herzen und kann Gefäße erweitern. D falsch: Furosemid senkt den Druck weiter. E falsch: Der Zeitverlust schadet den Organen. Merkhilfe: Weites Gefäß braucht Noradrenalin.' },
    { q: 'Sepsis bei Pyelonephritis, im Ultraschall gestaute Niere mit Harnleiterstein. Das Antibiotikum läuft. Was entscheidet jetzt über das Überleben?', options: ['Sofortige Entlastung durch Harnleiterschiene oder Nephrostomie', 'Antibiotikum wechseln', 'Steinzertrümmerung am selben Tag', 'Viel trinken und Kontrolle am nächsten Morgen'], answer: 0, explain: 'A richtig: Fokussanierung; in den gestauten Urin gelangt kaum Antibiotikum. B falsch: Das Problem ist der Stau, nicht das Mittel. C falsch: Die Behandlung des Steins im infizierten System kann Bakterien ins Blut treiben; erst später. D falsch: Mehr Urin erhöht den Druck, Abwarten ist lebensgefährlich. Merkhilfe: Eiter unter Druck muss raus.' },
    { q: 'Welche Kombination beschreibt einen septischen Schock?', options: ['Fieber, HF 110/min, Leukozyten 15.000/µl', 'Vasopressor für MAP ≥ 65 mmHg trotz Volumen und Laktat 3,5 mmol/l', 'RR 95/60 mmHg, nach 500 ml Infusion 120/70 mmHg, Laktat 1,2 mmol/l', 'Bakterien in der Blutkultur bei beschwerdefreiem Patienten'], answer: 1, explain: 'B richtig: Beide Kriterien sind erfüllt. A falsch: Das sind SIRS-Kriterien, sie zeigen kein Organversagen. C falsch: Der Druck erholt sich allein durch Volumen, das Laktat ist normal. D falsch: Das ist eine Bakteriämie ohne Sepsis. Merkhilfe: Schock = Pressor plus Laktat.' }
  ],
  fall: {
    titel: 'Gelb, fiebrig, verwirrt: Gallengang als Sepsisherd',
    grund: 'Frau K., 74 Jahre, wird vom Rettungsdienst mit Schüttelfrost, Oberbauchschmerzen und neuer Verwirrtheit in die Notaufnahme gebracht.',
    anamnese: 'Die Pflege misst bei der Triage 84/46 mmHg und bringt Frau K. sofort an den Monitor. Die Patientin antwortet langsam und unpassend, deshalb fragt die Ärztin den Sohn. „Ist Ihre Mutter anders als sonst?“ – „Ja, gestern Abend war sie noch klar.“ „Womit hat es angefangen?“ – „Mit Schmerzen rechts im Oberbauch, dann hat sie stark gezittert.“ „War der Urin dunkel?“ – „Ja, wie Cola.“ Gallensteine sind seit Jahren bekannt. Vorerkrankungen: Bluthochdruck, Typ-2-Diabetes. Medikamente: Ramipril, Metformin. Kein Krankenhausaufenthalt im letzten Jahr. „Verträgt sie Penicillin?“ – „Ja, das hatte sie schon öfter.“ Eine Vorsorgevollmacht liegt beim Sohn.',
    befunde: 'Blutdruck 84/46 mmHg (MAP etwa 59 mmHg), Puls 118/min, Atemfrequenz 28/min, SpO₂ 93 % unter Raumluft, Temperatur 39,4 °C, GCS 14. qSOFA 3 von 3 Punkten. Körpergewicht etwa 70 kg. Haut warm, Skleren gelb, Rekapillarisierungszeit 4 Sekunden. Druckschmerz im rechten Oberbauch, keine Abwehrspannung. Lunge frei, kein Nierenklopfschmerz, kein Meningismus, keine Petechien.',
    diagnostik: 'Blutgasanalyse nach 5 Minuten: Laktat 4,6 mmol/l, pH 7,31. Leukozyten 19,8/nl, Thrombozyten 96/nl, CRP 210 mg/l, PCT 24 ng/ml, Kreatinin 2,1 mg/dl (vor drei Monaten 0,9), Bilirubin 5,4 mg/dl, alkalische Phosphatase und γ-GT deutlich erhöht, Lipase normal. Zwei Blutkulturpaare vor dem Antibiotikum. Ultraschall am Bett: Steine in der Gallenblase, Gallengang auf 12 mm erweitert, kein Harnstau, keine freie Flüssigkeit. Röntgen-Thorax ohne Infiltrat. Am nächsten Tag meldet die Mikrobiologie telefonisch E. coli in den Blutkulturen.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 74 Jahre, vorstellen, die mit Schüttelfrost, Schmerzen im rechten Oberbauch und neuer Verwirrtheit eingeliefert wurde. Vorbekannt sind Gallensteine, Bluthochdruck und Diabetes. Die Patientin ist hypoton, tachypnoisch, ikterisch und fiebrig, das Laktat beträgt 4,6 mmol/l. Kreatinin und Bilirubin sind erhöht, die Thrombozyten erniedrigt. Im Ultraschall ist der Gallengang gestaut. Ich gehe von einem septischen Schock bei akuter Cholangitis durch einen Gallengangsstein aus. Antibiotikum, Volumen und Noradrenalin laufen. Entscheidend ist jetzt die sofortige endoskopische Entlastung des Gallengangs.',
      diagnose: 'Septischer Schock bei akuter Cholangitis durch einen Gallengangsstein, mit akutem Nierenversagen, Thrombozytopenie und septischer Enzephalopathie.',
      ddx: 'Akute Cholezystitis: Schmerz und Fieber, aber meist kein deutlicher Ikterus und kein erweiterter Gallengang. Biliäre Pankreatitis: Lipase normal. Urosepsis: kein Harnstau, kein Klopfschmerz. Pneumonie: Lunge und Röntgenbild unauffällig. Peritonitis nach Perforation: keine Abwehrspannung, keine freie Flüssigkeit.',
      vorgehen: 'Minute 0–5: Monitor, Sauerstoff, zwei Zugänge, Blutgas, Labor und Blutkulturen. Die Ärztin spricht den Verdacht „septischer Schock“ laut aus und ruft den Oberarzt an, weil MAP und Laktat Lebensgefahr anzeigen. Minute 15: erste Dosis des Antibiotikums. Danach Ultraschall am Bett, weil er den Fokus ohne Transport zeigt. Der gestaute Gallengang ändert das Vorgehen: Die Gastroenterologie wird sofort für eine ERCP gerufen, denn in gestaute Galle gelangt kaum Antibiotikum. Der Sohn wird als Bevollmächtigter aufgeklärt. Dokumentiert werden Uhrzeiten, Laktat, Volumen und Aufklärung.',
      therapie: 'Piperacillin/Tazobactam 4/0,5 g i. v. und balancierte Vollelektrolytlösung, insgesamt etwa 2 Liter (30 ml/kgKG) in Portionen. Danach beträgt der MAP nur 60 mmHg, deshalb Noradrenalin zunächst über eine gute periphere Vene, Ziel 65 mmHg. Ramipril und Metformin werden pausiert: Ramipril senkt den Druck und belastet die Niere, Metformin kann bei Nierenversagen eine Laktatazidose auslösen. Nach vier Stunden ERCP mit Ableitung von eitriger Galle. Auf der Intensivstation fällt das Laktat in zwölf Stunden auf 1,8 mmol/l, Noradrenalin ist nach zwei Tagen beendet. Nach Antibiogramm Umstellung auf Ceftriaxon, Ende nach insgesamt 7 Tagen. Später Entfernung der Gallenblase. Im Arztbrief stehen Erreger, Enddatum, Nierenwerte und der Hinweis auf mögliche Spätfolgen der Sepsis.'
    }
  }
});
