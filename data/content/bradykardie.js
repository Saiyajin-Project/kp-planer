STUDY_CONTENT.add({
  units: ['bradykardie'],
  title: 'Bradykarde Herzrhythmusstörungen und AV-Block',
  verified: '2026-12-19',
  tiefe: 'voll',
  guidelines: [
    'ESC-Leitlinie Herzschrittmacher- und kardiale Resynchronisationstherapie (ESC, 2021)',
    'ERC-Leitlinien Erweiterte lebensrettende Maßnahmen – Bradykardie-Algorithmus (ERC, 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 85–88', '444 S. 78–80 (S. 81–82 betreffen Vorhofflimmern)', 'Last Minute Pharmakologie S. 64', 'Medikamentenprofile S. 10, 12, 15–16', 'EKG-Kurs S. 40–48', '50 EKG-Fälle S. 16–21, 94, 103, 114–115, 142–143, 166–167'],
  lecture: [
    { h: '1. Einführung', html: `<p><b>Bradykardie</b> heißt: Das Herz schlägt langsamer als 60-mal pro Minute. Das allein ist keine Krankheit. Sportler haben in Ruhe oft 45/min, Gesunde im Schlaf auch 40/min.</p>
<p>Krankhaft ist sie, wenn sie <b>Beschwerden</b> macht oder auf einer <b>Leitungsstörung</b> beruht, die in einen Herzstillstand übergehen kann.</p>
<p class="kt"><b>Merke:</b> Drei Kernfragen: Instabil? Reversible Ursache? Schrittmacher nötig?</p>` },
    { h: '2. Grundlagen', html: `<p><b>Weg der Erregung:</b> Sinusknoten (60–100/min) → Vorhöfe (P-Welle) → AV-Knoten → His-Bündel → Tawara-Schenkel → <b>Purkinje-Fasern</b> → Kammern (QRS-Komplex).</p>
<ul><li><b>AV-Knoten:</b> Er bremst kurz, damit die Vorhöfe die Kammern füllen können. Das ist die PQ-Zeit, normal 120–200 ms.</li>
<li><b>Herzzeitvolumen</b> = Schlagvolumen × Frequenz. Ein krankes Herz kann eine langsame Frequenz nicht ausgleichen. Dann leiden Gehirn, Herzmuskel und Kreislauf.</li>
<li><b>Vagus:</b> Er bremst fast nur Sinus- und AV-Knoten. Darum hilft <b>Atropin</b>, das den Vagus hemmt, unterhalb des His-Bündels kaum.</li></ul>
<table><tr><th>Ersatzrhythmus</th><th>Frequenz</th><th>QRS</th><th>Warum?</th></tr>
<tr><td><b>Junktional</b> (um den AV-Knoten)</td><td>40–60/min</td><td>Schmal</td><td>Normaler Weg in die Kammern</td></tr>
<tr><td><b>Ventrikulär</b> (Kammermuskel)</td><td>20–40/min</td><td>Breit</td><td>Erregung läuft langsam von Zelle zu Zelle; fällt leicht aus</td></tr></table>
<table><tr><th>Infarkt</th><th>Ort des AV-Blocks</th><th>Prognose</th></tr>
<tr><td><b>Hinterwand</b> (meist rechte Koronararterie)</td><td>Im AV-Knoten</td><td>Bildet sich oft zurück</td></tr>
<tr><td><b>Vorderwand</b> (linke Koronararterie)</td><td>Unterhalb des Knotens</td><td>Schlecht, großer Infarkt</td></tr></table>
<p class="kt"><b>Merke:</b> Je tiefer der Block, desto langsamer der Ersatzrhythmus, desto breiter der QRS und desto größer die Gefahr.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Entweder <b>bildet</b> der Sinusknoten zu wenige Impulse, oder die Impulse werden auf dem Weg <b>blockiert</b>:</p>
<ul><li><b>Sinusknotendysfunktion (Sick-Sinus-Syndrom):</b> Sinusbradykardie, Sinusarrest oder SA-Block.</li>
<li><b>Chronotrope Inkompetenz:</b> Die Frequenz steigt bei Belastung nicht an.</li>
<li><b>Bradykardie-Tachykardie-Syndrom:</b> Vorhofflimmern wechselt mit langen Pausen.</li>
<li><b>AV-Block:</b> Überleitung verzögert (I. Grad), teilweise (II. Grad) oder ganz unterbrochen (III. Grad).</li>
<li><b>Bradykardes Vorhofflimmern:</b> Der kranke AV-Knoten leitet nur wenige Impulse weiter.</li></ul>
<p>Häufigste Ursache ist die altersbedingte Vernarbung (Fibrose). Sie ist nicht heilbar. Vorher immer <b>reversible Ursachen</b> suchen, sonst bekommt der Patient einen unnötigen Schrittmacher:</p>
<table><tr><th>Gruppe</th><th>Beispiele</th></tr>
<tr><td><b>Medikamente</b></td><td>Betablocker, Verapamil, Diltiazem, Digitalis, Amiodaron, Ivabradin, Clonidin, Lithium, Donepezil</td></tr>
<tr><td><b>Stoffwechsel</b></td><td>Hyperkaliämie, Hypothyreose, Hypothermie</td></tr>
<tr><td><b>Herz</b></td><td>Hinterwandinfarkt, Myokarditis, Lyme-Karditis (Borreliose), nach Herzoperation, TAVI oder Ablation</td></tr>
<tr><td><b>Vagus, andere</b></td><td>Sport, Schlaf, Erbrechen, Schmerz, Schlafapnoe; <b>Hirndruck</b> (Cushing-Reflex) = Notfall</td></tr></table>
<p class="kt"><b>Merke:</b> Betablocker plus Verapamil oder Diltiazem ist gefährlich, weil sich die Bremswirkung addiert.</p>` },
    { h: '4. Klinik', html: `<ul><li><b>Dauerhaft langsam:</b> Müdigkeit, Leistungsknick, Luftnot bei Belastung, Ödeme, bei Älteren Verwirrtheit.</li>
<li><b>Pause von etwa 2–5 Sekunden:</b> Schwindel, schwarz vor Augen.</li>
<li><b>Pause von etwa 5–15 Sekunden:</b> Bewusstlosigkeit, bei längerer Pause auch Krampfanfall.</li>
<li><b>Adams-Stokes-Anfall:</b> Ohnmacht durch Rhythmusstörung, plötzlich, oft mit Verletzung. Danach ist der Patient rasch wieder klar.</li></ul>
<table><tr><th>Vasovagale Ohnmacht</th><th>Rhythmogene Ohnmacht</th></tr>
<tr><td>Auslöser: langes Stehen, Schmerz, Blutabnahme</td><td>Auch im Liegen oder bei Belastung</td></tr>
<tr><td>Vorboten: Übelkeit, Schwitzen, Gähnen</td><td>Keine Vorboten</td></tr>
</table><p>Die rhythmogene Ohnmacht ist gefährlich: Die nächste Pause kann tödlich sein.</p>
<p class="kt"><b>Merke:</b> Instabil = Schock, Synkope, Ischämie (Brustschmerz, EKG) oder schwere Herzinsuffizienz: sofort behandeln, nicht auf die genaue Diagnose warten.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Was ist passiert? Waren Sie bewusstlos? Hat es jemand gesehen?“</td><td>Fremdanamnese: Dauer, Zuckungen, Gesichtsfarbe</td></tr>
<tr><td>„Haben Sie vorher etwas gespürt oder kam es ganz plötzlich?“</td><td>Ohne Vorboten: Rhythmusstörung</td></tr>
<tr><td>„War das im Stehen, im Liegen oder bei Anstrengung?“</td><td>Liegen, Belastung: gefährlich</td></tr>
<tr><td>„Sind Sie schneller erschöpft als früher?“</td><td>Chronotrope Inkompetenz, Herzinsuffizienz</td></tr>
<tr><td>„Welche Medikamente nehmen Sie, auch Augentropfen? Wurde etwas geändert?“</td><td>Auch Timolol-Augentropfen (Betablocker) bremsen das Herz</td></tr>
<tr><td>„Haben Sie eine Herzkrankheit? Herzoperation oder Katheter?“</td><td>Verletztes oder krankes Leitungssystem</td></tr>
<tr><td>„Hatten Sie einen Zeckenstich oder roten Ring auf der Haut?“</td><td>Borreliose, vor allem bei Jüngeren</td></tr>
<tr><td>„Frieren Sie leicht, haben Sie zugenommen?“</td><td>Hypothyreose</td></tr>
<tr><td>„Setzt nachts die Atmung aus? Nierenkrankheit? Ausdauersport?“</td><td>Schlafapnoe; Hyperkaliämie, Digitalis-Anreicherung; normale Bradykardie</td></tr></table>
<p class="kt"><b>Merke:</b> Bei jeder Bradykardie zuerst nach Medikamenten fragen, auch nach Augentropfen und neuen Dosen.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Schock?</b> Blutdruck, Bewusstsein, Hautfarbe, Rekapillarisierung.</li>
<li><b>Puls eine volle Minute zählen</b> und dabei das Herz abhören. Kommen nicht alle Schläge am Handgelenk an, heißt das <b>Pulsdefizit</b>, z. B. bei Extrasystolen.</li>
<li><b>Halsvenen:</b> Beim AV-Block III. Grades pumpt der Vorhof manchmal gegen die geschlossene Klappe: <b>Kanonenwellen</b>.</li>
<li><b>Herz:</b> wechselnd lauter erster Herzton beim AV-Block III. Grades; Geräusche, z. B. Aortenstenose.</li>
<li><b>Lunge, Beine:</b> Rasselgeräusche, Ödeme (Herzinsuffizienz).</li>
<li><b>Ursache und Folgen:</b> Temperatur, trockene teigige Haut, Erythema migrans, Sturzverletzungen.</li></ol>
<p><b>Karotissinusmassage:</b> 5–10 Sekunden, nur einseitig, nur am Monitor und mit Reanimationsbereitschaft. Pause über 3 Sekunden = Karotissinussyndrom. <b>Nicht</b> bei Strömungsgeräusch der Karotis oder Schlaganfall in den letzten Monaten.</p>
<p class="kt"><b>Merke:</b> Kanonenwellen und wechselnd lauter erster Herzton sprechen für einen AV-Block III. Grades.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Immer zuerst ein 12-Kanal-EKG mit Ausdruck</b>, der Monitor reicht nicht. Drei Fragen:</p>
<ol><li>Gibt es P-Wellen, und sind sie regelmäßig?</li>
<li>Folgt auf jede P-Welle ein QRS? Wie lang ist die PQ-Zeit?</li>
<li>Ist der QRS schmal oder breit?</li></ol>
<table><tr><th>AV-Block</th><th>EKG</th><th>Ort und Gefahr</th></tr>
<tr><td><b>I. Grad</b></td><td>PQ über 200 ms, jede P-Welle übergeleitet</td><td>Meist harmlos</td></tr>
<tr><td><b>II. Grad Wenckebach</b> (Mobitz I)</td><td>PQ wird länger, bis ein QRS ausfällt</td><td>Meist AV-Knoten, oft vagal, gute Prognose</td></tr>
<tr><td><b>II. Grad Mobitz</b> (Mobitz II)</td><td>PQ konstant, plötzlich fehlt ein QRS</td><td>Meist unterhalb des His-Bündels; kann plötzlich zum III. Grad werden</td></tr>
<tr><td><b>2:1-Block</b></td><td>Jede zweite P-Welle blockiert</td><td>Typ unklar; breiter QRS spricht für tiefen Block</td></tr>
<tr><td><b>Höhergradig</b></td><td>Zwei oder mehr P-Wellen nacheinander blockiert (3:1, 4:1)</td><td>Gefährlich</td></tr>
<tr><td><b>III. Grad</b></td><td>P und QRS völlig unabhängig (AV-Dissoziation)</td><td>Schmal 40–60/min; breit 20–40/min = gefährlich</td></tr></table>
<ul><li><b>Wenckebach oder Mobitz?</b> Belastung oder Atropin bessern Wenckebach, können Mobitz aber verschlechtern. Sicher klärt es manchmal nur die elektrophysiologische Untersuchung (EPU).</li>
<li><b>SA-Block:</b> Eine ganze P-Welle samt QRS fehlt. Beim Typ Mobitz ist die Pause genau doppelt so lang wie ein normaler PP-Abstand, oder ein Mehrfaches.</li></ul>
<table><tr><th>Schenkelblock (QRS ≥ 120 ms)</th><th>EKG</th></tr>
<tr><td><b>Rechts (RSB)</b></td><td>M-Form in V1/V2, breites S in I und V6</td></tr>
<tr><td><b>Links (LSB)</b></td><td>Breites, gekerbtes R in I, aVL, V5/V6; tiefes S in V1. <b>Neu mit Brustschmerz: wie STEMI behandeln</b></td></tr>
<tr><td><b>Bifaszikulär</b></td><td>Z. B. RSB plus linksanteriorer Hemiblock; mit Synkope: zeitweiser AV-Block III. Grades?</td></tr></table>
<table><tr><th>Untersuchung</th><th>Wozu?</th></tr>
<tr><td><b>Labor sofort</b></td><td>Kalium, Natrium, Kreatinin, Troponin, TSH, Blutzucker, Digitalisspiegel; bei Jüngeren Borrelien-Serologie</td></tr>
<tr><td><b>Telemetrie, Langzeit-EKG</b> (24 bis 72 Stunden)</td><td>Pausen finden; Patient führt Symptomtagebuch</td></tr>
<tr><td><b>Belastungs-EKG</b></td><td>Steigt die Frequenz? Wird der Block besser?</td></tr>
<tr><td><b>Loop-Rekorder</b></td><td>Seltene Synkopen</td></tr>
<tr><td><b>Echokardiographie</b></td><td>Pumpfunktion, Klappen; ggf. Kardio-MRT</td></tr></table>
<p class="kt"><b>Merke:</b> Ziel ist die <b>Symptom-Rhythmus-Korrelation</b>: Beschwerden und Bradykardie sind gleichzeitig dokumentiert.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Befund</th><th>Merkmal</th><th>Folge</th></tr>
<tr><td><b>Normale Sinusbradykardie</b></td><td>Sportler, Schlaf, beschwerdefrei, Frequenz steigt bei Belastung</td><td>Keine Therapie</td></tr>
<tr><td><b>Sick-Sinus-Syndrom</b></td><td>Pausen ohne P-Welle, Wechsel mit Vorhofflimmern</td><td>Schrittmacher nur bei Symptomen</td></tr>
<tr><td><b>Blockierte Extrasystole</b></td><td>P-Welle kommt zu früh, oft in der T-Welle versteckt</td><td>Meist harmlos, kein AV-Block</td></tr>
<tr><td><b>Bradykardes Vorhofflimmern</b></td><td>Keine P-Wellen, unregelmäßig. Regelmäßig langsam: AV-Block III. Grades</td><td>Medikamente prüfen, ggf. VVI</td></tr>
<tr><td><b>Pulsdefizit</b></td><td>Monitor normal, getasteter Puls langsam</td><td>Extrasystolen abklären</td></tr>
<tr><td><b>Hyperkaliämie</b></td><td>Hohe spitze T-Wellen, breiter QRS, flache P-Wellen</td><td>Notfall: Kalzium, Insulin-Glukose</td></tr>
<tr><td><b>Hypothermie</b></td><td><b>Osborn-Welle</b> (J-Welle)</td><td>Wärmen, nicht schrittmachen</td></tr></table>
<p class="kt"><b>Merke:</b> Vor der Diagnose „AV-Block“ prüfen: Kam die P-Welle pünktlich?</p>` },
    { h: '9. Therapie', html: `<p>Behandelt wird der Patient, nicht die Zahl. <b>Instabile Bradykardie (ERC 2025), in dieser Reihenfolge:</b></p>
<ol><li><b>ABCDE,</b> Monitor mit Defibrillator, Zugang, 12-Kanal-EKG. Klebeelektroden (Pads) gleich aufkleben. Sauerstoff nur bei niedriger Sättigung (Ziel 92–96 %).</li>
<li><b>Atropin 0,5 mg i. v.</b>, alle 3–5 Minuten, maximal 3 mg. <b>Nicht</b> bei hochgradigem AV-Block mit breitem QRS: gleich Schritt 3 und 4.</li>
<li><b>Wirkt das nicht: Adrenalin 2–10 µg/min i. v.</b> über Perfusor, oder Isoprenalin 5 µg/min, alternativ Dopamin. Nur am Monitor, weil Tachyarrhythmien und Ischämie drohen.</li>
<li><b>Transkutanes Pacing</b>, wenn Medikamente nicht reichen, oder früh bei Mobitz II und AV-Block III. Grades mit breitem QRS.</li>
<li><b>Transvenöser Schrittmacher</b> über Hals- oder Leistenvene. Er überbrückt die Zeit bis zur Klärung oder Implantation.</li></ol>
<p><b>Atropin – Achtung:</b></p>
<ul><li>Unterhalb des His-Bündels wirkt es nicht. Es beschleunigt nur die Vorhöfe, der Block kann dadurch schlechter werden.</li>
<li><span class="tag new">NEU</span> <b>ERC 2025: kein Atropin</b> bei hochgradigem AV-Block mit breitem QRS und nach Herztransplantation. 2021 war ein Versuch noch erlaubt.</li>
<li>Relative Kontraindikationen: Engwinkelglaukom, Prostatahyperplasie mit Harnverhalt. In Lebensgefahr geht der Kreislauf vor.</li>
<li>Nebenwirkungen: Mundtrockenheit, Harnverhalt, Sehstörung, Verwirrtheit, Tachykardie.</li>
<li><b>Aminophyllin</b> 100–200 mg langsam i. v. kann man erwägen nach Hinterwandinfarkt, Herztransplantation oder Rückenmarksverletzung.</li></ul>
<p><b>So geht transkutanes Pacing:</b></p>
<ol><li>Pads vorne–hinten oder vorne–seitlich kleben.</li>
<li>Wacher Patient: Schmerzmittel und Sedierung (Analgosedierung), z. B. Morphin oder Fentanyl in kleinen Dosen plus Midazolam 1–2 mg i. v.</li>
<li>Modus „Demand“, Frequenz 60–70/min.</li>
<li>Strom steigern, bis jedem Impuls ein breiter QRS folgt (elektrischer <b>Capture</b>).</li>
<li>Puls an der <b>Leiste</b> tasten (mechanischer Capture). Am Hals täuschen Muskelzuckungen.</li></ol>
<table><tr><th>Ursache</th><th>Behandlung</th></tr>
<tr><td><b>Hyperkaliämie</b></td><td>Kalziumglukonat 10 % 30 ml i. v. (schützt das Herz, senkt Kalium nicht), dann Insulin 10 IE in 25 g Glukose i. v., Blutzucker kontrollieren; ggf. Salbutamol inhalativ</td></tr>
<tr><td><b>Betablocker-, Kalziumantagonisten-Vergiftung</b></td><td>Glukagon i. v., z. B. 5–10 mg als Bolus, dann Infusion; Hochdosis-Insulin mit Glukosekontrolle, Kalzium; Giftinformationszentrum anrufen</td></tr>
<tr><td><b>Digitalis-Vergiftung</b></td><td>Absetzen, Kalium normalisieren; bei Lebensgefahr Digitalis-Antikörper</td></tr>
<tr><td><b>Hinterwandinfarkt</b></td><td>Herzkatheter</td></tr>
<tr><td><b>Lyme-Karditis</b></td><td>Ceftriaxon 2 g i. v. 1×/Tag; Schrittmacher meist nur vorübergehend</td></tr>
<tr><td><b>Hypothyreose</b></td><td>Levothyroxin, bei Alten und Herzkranken langsam steigern</td></tr></table>
<table><tr><th>Dauerhafter Schrittmacher (ESC 2021)</th><th>Wann?</th></tr>
<tr><td><b>Auch ohne Symptome</b></td><td>AV-Block III. Grades, Mobitz II, tiefer 2:1- und höhergradiger Block ohne reversible Ursache, weil plötzlich eine Asystolie droht</td></tr>
<tr><td><b>Nur mit Symptomen</b></td><td>Sinusknotendysfunktion, Wenckebach, AV-Block I. Grades</td></tr>
<tr><td><b>Weitere</b></td><td>Alternierender Schenkelblock; bifaszikulärer Block mit Synkope und tiefem Block in der EPU</td></tr>
<tr><td><b>Nicht</b></td><td>Beschwerdefreie Sinusbradykardie, reversible Ursache</td></tr></table>
<p><b>Modus:</b> DDD (Vorhof und Kammer) bei AV-Block mit Sinusrhythmus. VVI (nur Kammer) bei permanentem Vorhofflimmern.</p>
<p class="kt"><b>Merke:</b> Atropin 0,5 mg (bis 3 mg), aber nicht bei AV-Block mit breitem QRS → Adrenalin 2–10 µg/min oder transkutanes Pacing → transvenöser Schrittmacher.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Anruf der Pflege:</b> „Frau S. hat 38/min.“ Sie fragen: „Ist sie wach? Blutdruck? Brustschmerzen, Atemnot?“</li>
<li><b>Instabil:</b> „Ich komme sofort. Bitte Notfallwagen mit Defibrillator ans Bett, Pads aufkleben, Zugang prüfen.“ Ohne Puls: Reanimationsteam.</li>
<li><b>Am Bett:</b> ABCDE, EKG, Medikamentenplan, Labor.</li>
<li><b>Oberarzt oder Kardiologen sofort anrufen</b> bei Instabilität, erst recht bei Mobitz II, AV-Block III. Grades, Atropin ohne Wirkung oder nötigem Pacing. Verlegung auf Intensivstation oder IMC.</li>
<li><b>Stabil:</b> bremsende Medikamente pausieren, Telemetrie, Elektrolyte ausgleichen, Kontroll-EKG.</li>
<li><b>Aufklären vor dem Schrittmacher</b>, mindestens am Vortag: „Ein kleines Gerät gibt Ihrem Herzen den Takt, wenn es zu langsam schlägt.“ Risiken: Infektion, Blutung, Pneumothorax, verrutschte Sonde.</li><li><b>Einwilligung</b> unterschreiben lassen. Im Notfall reicht mündliche Aufklärung mit Dokumentation.</li>
<li><b>Vorher:</b> Gerinnung, Blutbild, Antikoagulation planen: meist weitergeben oder nur kurz pausieren. Heparin-Überbrückung vermeiden, weil sie Blutungen fördert.</li>
<li><b>Nachher:</b> Röntgen-Thorax, Wunde, Schrittmacherabfrage, Schrittmacherausweis.</li>
<li><b>Arztbrief:</b> Diagnose, Ursache, Kontrolltermin, Wundpflege, Fahreignung.</li></ol>
<p class="kt"><b>Merke:</b> Jedes abgesetzte Bremsmittel im Arztbrief begründen, sonst setzt der Hausarzt es wieder an.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Notfall</th><th>Sofort tun</th></tr>
<tr><td><b>Asystolie</b>, bewusstlos ohne Puls</td><td>Herzdruckmassage, Adrenalin 1 mg i. v. alle 3–5 Minuten; <b>nicht schockbar</b>. P-Wellen ohne QRS: Pacing kann helfen</td></tr>
<tr><td><b>Torsade-de-pointes-Tachykardie</b>: langsame Frequenz verlängert die QT-Zeit, vor allem bei Hypokaliämie oder QT-verlängernden Medikamenten</td><td>Magnesium 2 g i. v., Frequenz durch Pacing anheben</td></tr>
<tr><td><b>Lungenödem</b></td><td>Instabil: Algorithmus wie oben</td></tr>
<tr><td><b>Sturz nach Adams-Stokes-Anfall</b></td><td>Schädel-Hirn-Trauma und Hüftfraktur suchen</td></tr>
<tr><td><b>Pacing-Probleme</b></td><td>Fehlender mechanischer Capture, Schmerzen; transvenös Perforation, Pneumothorax, Infektion, Dislokation</td></tr></table>
<p class="kt"><b>Merke:</b> Bradykardie kann in Asystolie oder Torsade de pointes übergehen; Pacing hilft bei beidem.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Stabil oder instabil? → 12-Kanal-EKG → Atropin → Adrenalin oder Pacing → reversible Ursachen → Schrittmacherindikation.</p>
<ul><li>„Warum kein Atropin beim AV-Block III. Grades mit breitem QRS?“ – Der Block liegt unterhalb des His-Bündels, dort wirkt der Vagus nicht. Der Block kann schlechter werden.</li>
<li>„Wann ein Schrittmacher?“ – Mobitz II und III. Grad auch ohne Symptome, Wenckebach und Sinusknoten nur mit Symptomen.</li></ul>
<p class="kt"><b>Merke:</b> Mit „stabil oder instabil?“ beginnen, mit reversiblen Ursachen und Schrittmacherindikation enden.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AV</dt><dd>atrioventrikulär</dd><dt>DDD</dt><dd>Zweikammerschrittmacher (Stimulation und Wahrnehmung in Vorhof und Kammer)</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>EPU</dt><dd>Elektrophysiologische Untersuchung</dd><dt>ERC</dt><dd>European Resuscitation Council</dd><dt>ESC</dt><dd>European Society of Cardiology</dd><dt>IE</dt><dd>Internationale Einheiten</dd><dt>IMC</dt><dd>Intermediate Care</dd><dt>LSB</dt><dd>Linksschenkelblock</dd><dt>PP</dt><dd>Abstand zweier P-Wellen</dd><dt>PQ</dt><dd>PQ-Zeit (Überleitungszeit)</dd><dt>QRS</dt><dd>Kammerkomplex im EKG</dd><dt>RSB</dt><dd>Rechtsschenkelblock</dd><dt>SA</dt><dd>sinuatrial</dd><dt>STEMI</dt><dd>ST-Hebungsinfarkt</dd><dt>TAVI</dt><dd>Transkatheter-Aortenklappenimplantation</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd><dt>VVI</dt><dd>Einkammerschrittmacher in der Kammer</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Ursachen', points: [
      'Bradykardie: Herzfrequenz < 60/min (bei Sportlern und im Schlaf oft physiologisch)',
      'Formen: Sinusknotendysfunktion (Sick-Sinus-Syndrom), SA-Block, AV-Block, bradykardes Vorhofflimmern, Ersatzrhythmen',
      'Kardial: idiopathische Degeneration des Leitungssystems (häufigste Ursache), KHK/Hinterwandinfarkt, Myokarditis, Kardiomyopathie, Amyloidose, nach Herz-OP/TAVI/Ablation',
      'Reversibel: Medikamente (Betablocker, Verapamil/Diltiazem, Digitalis, Amiodaron, Ivabradin), Hyperkaliämie, Hypothyreose, Hypothermie, Hirndruck (Cushing-Reflex), Lyme-Karditis, Vagotonie, Schlafapnoe'
    ] },
    { h: 'Sinusknotendysfunktion', points: [
      'Sick-Sinus-Syndrom: Sinusbradykardie, Sinusarrest, SA-Block, chronotrope Inkompetenz (fehlender Frequenzanstieg unter Belastung)',
      'Bradykardie-Tachykardie-Syndrom: Wechsel von Vorhofflimmern/-flattern und Pausen (typisch Pause nach Ende der Tachykardie)',
      'SA-Block I° im EKG nicht sichtbar · II° Typ Wenckebach (PP-Intervalle verkürzen sich bis zur Pause) / Typ Mobitz (Pause = doppeltes PP-Intervall) · III° kompletter Ausfall → Ersatzrhythmus',
      'Therapie: auslösende Medikamente absetzen; bei Symptomen Schrittmacher (bevorzugt DDD, bei Brady-Tachy-Syndrom erlaubt der Schrittmacher frequenzsenkende Medikamente)'
    ] },
    { h: 'AV-Block', points: [
      'I°: PQ-Zeit > 200 ms, jede P-Welle wird übergeleitet – meist harmlos',
      'II° Typ Wenckebach (Mobitz I): PQ verlängert sich zunehmend bis zum Ausfall eines QRS; meist im AV-Knoten, oft vagal, gute Prognose',
      'II° Typ Mobitz II: plötzlicher QRS-Ausfall bei konstanter PQ-Zeit; infranodal, Gefahr des Übergangs in III° → Schrittmacherindikation',
      '2:1- und höhergradiger AV-Block: jede 2. (oder mehr) P-Welle blockiert',
      'III°: komplette AV-Dissoziation, P und QRS unabhängig; junktionaler Ersatzrhythmus 40–60/min (schmal) bzw. ventrikulärer 20–40/min (breit, prognostisch schlechter)',
      'Klinik: Schwindel, Leistungsknick, Herzinsuffizienz, Synkope; Adams-Stokes-Anfall = rhythmogene Synkope durch Asystolie (Bewusstlosigkeit nach ca. 5–15 s, ggf. Krampf)'
    ] },
    { h: 'Diagnostik', points: [
      '12-Kanal-EKG, Langzeit-EKG, bei seltenen Synkopen Event-Rekorder bzw. implantierbarer Loop-Rekorder',
      'Belastungs-EKG: chronotrope Kompetenz, belastungsinduzierter AV-Block',
      'Labor: Kalium, TSH, Troponin, ggf. Digitalisspiegel, Borrelien-Serologie bei jüngeren Patienten',
      'Echokardiographie (strukturelle Herzerkrankung), ggf. Kardio-MRT; EPU nur in Einzelfällen',
      'Medikamentenanamnese immer zuerst!'
    ] },
    { h: 'Akuttherapie & Schrittmacher', points: [
      'ERC: Instabilitätszeichen = Schock, Synkope, myokardiale Ischämie, schwere Herzinsuffizienz',
      'Instabil: Atropin 0,5 mg i.v., wiederholbar bis max. 3 mg; dann Adrenalin 2–10 µg/min i.v. (alternativ Isoprenalin) oder transkutanes Pacing, danach transvenöser Schrittmacher',
      'Kein Atropin bei hochgradigem AV-Block mit breitem QRS und nach Herztransplantation (ERC 2025) → sofort Adrenalin oder Isoprenalin und Pacing',
      'Reversible Ursachen behandeln (Hyperkaliämie: Kalziumglukonat, Insulin-Glukose; Betablocker-Intoxikation: Glukagon; Digitalis: Antikörper)',
      'Schrittmacherindikation (dauerhaft): AV-Block III° und Mobitz II/2:1-infranodal/höhergradig – auch ohne Symptome; Sinusknotendysfunktion oder Mobitz I nur mit Symptomen; alternierender Schenkelblock',
      'Schrittmachercode: 1. Stimulationsort, 2. Wahrnehmungsort, 3. Betriebsart (A/V/D, I = inhibiert); VVI bei permanentem Vorhofflimmern, DDD bei AV-Block mit Sinusrhythmus'
    ] },
    { h: 'Schenkelblöcke & Prüfungsfalle', points: [
      'Kompletter Schenkelblock: QRS ≥ 120 ms; inkomplett 110–119 ms',
      'RSB: rSR‘ (M-Form) in V1/V2, breites S in I und V6; oft harmlos, neu auch bei Lungenembolie',
      'LSB: breites, plumpes R mit Kerbung in I, aVL, V5/V6, tiefes S in V1; meist strukturelle Herzerkrankung; neuer LSB mit Ischämiezeichen → wie STEMI behandeln',
      'Bifaszikulärer Block (RSB + linksanteriorer Hemiblock) + Synkope → an intermittierenden AV-Block III° denken',
      'Falle: AV-Block beim Hinterwandinfarkt meist nodal und oft reversibel; beim Vorderwandinfarkt infranodal und prognostisch ungünstig'
    ] }
  ],
  updates: [
    { text: 'Atropin 0,5 mg i.v. alle 3–5 min bis 3 mg (Quelle: 0,5–1,0 mg); bei Versagen Adrenalin-Infusion oder Pacing.', ref: 'ERC-Leitlinien ALS (2025)' },
    { text: 'Der Atropin-Test zur Diagnose des Sick-Sinus-Syndroms hat heute kaum noch Bedeutung; Diagnose über Langzeit-EKG, Belastungstest und Symptom-Rhythmus-Korrelation.', ref: 'ESC Schrittmacher (2021)' },
    { text: 'Atropin bei Block unterhalb des His-Bündels: Die Quelle nennt es kontraindiziert. ERC 2021 erlaubte einen Versuch; ERC 2025 rät bei hochgradigem AV-Block mit breitem QRS wieder davon ab, weil es nicht wirkt und den Block verschlechtern kann – daher sofort Adrenalin, Isoprenalin oder Pacing. Das in der Quelle genannte Orciprenalin ist in Deutschland nicht mehr im Handel.', ref: 'ERC-Leitlinien ALS (2025)' }
  ],
  notes: {
    'Sick-Sinus-Syndrom': 'Sinusknotensyndrom: der Sinusknoten bildet unzuverlässig Impulse, mit Bradykardie, Pausen oder Wechsel mit Tachykardien.',
    'Ersatzrhythmen': 'Fällt der Sinusknoten oder die Überleitung aus, übernehmen tiefere Zentren (AV-Knoten, Kammer) mit langsamerer Eigenfrequenz.',
    'Cushing-Reflex': 'Bei hohem Hirndruck steigt der Blutdruck und der Puls fällt; Warnzeichen einer drohenden Einklemmung.',
    'Lyme-Karditis': 'Herzbeteiligung bei Borreliose, typischerweise mit wechselndem AV-Block bei jüngeren Menschen; heilt unter Antibiotika oft aus.',
    'Vagotonie': 'Überwiegen des Parasympathikus (z. B. bei Sportlern, im Schlaf); verlangsamt Sinusknoten und AV-Überleitung.',
    'chronotrope Inkompetenz': 'Die Herzfrequenz steigt unter Belastung nicht ausreichend an; Folge sind Leistungsknick und Belastungsdyspnoe.',
    'Bradykardie-Tachykardie-Syndrom': 'Form des Sinusknotensyndroms mit Wechsel aus Vorhofflimmern/-flattern und langen Pausen, typisch nach dem Ende der schnellen Phase.',
    'Wenckebach': 'Wenckebach-Periodik: die Überleitung ermüdet zunehmend, bis ein Schlag ausfällt; danach erholt sie sich und der Zyklus beginnt neu.',
    'infranodal': 'Unterhalb des AV-Knotens (His-Bündel, Tawara-Schenkel). Blockierungen dort sind instabil und die Ersatzrhythmen langsam und unzuverlässig.',
    'AV-Dissoziation': 'Vorhöfe und Kammern schlagen völlig unabhängig voneinander, jeder in seinem eigenen Takt.',
    'junktionaler Ersatzrhythmus': 'Ersatzrhythmus aus dem AV-Knoten-Bereich mit 40–60/min und schmalem QRS.',
    'Adams-Stokes-Anfall': 'Bewusstlosigkeit durch plötzlichen Herzstillstand bei Rhythmusstörung (z. B. AV-Block III°), oft ohne Vorwarnung.',
    'Event-Rekorder': 'Externes EKG-Gerät, das der Patient bei Beschwerden auslöst oder das Auffälligkeiten selbst speichert.',
    'Loop-Rekorder': 'Unter die Haut gesetzter Mini-EKG-Speicher, der bis zu 3 Jahre aufzeichnet; findet seltene Rhythmusstörungen.',
    'Atropin': 'Hemmt den Vagusnerv und beschleunigt so Sinusknoten und AV-Knoten; wirkt nicht bei Blockierungen unterhalb des AV-Knotens.',
    'transkutanes Pacing': 'Stimulation des Herzens über große Klebeelektroden auf der Brust; schmerzhaft, daher mit Analgosedierung.',
    'Isoprenalin': 'β-Agonist, der die Herzfrequenz steigert; Alternative zu Adrenalin bei Bradykardie.',
    'Kalziumglukonat': 'Stabilisiert bei Hyperkaliämie innerhalb von Minuten die Membran der Herzmuskelzellen; senkt Kalium selbst nicht.',
    'alternierender Schenkelblock': 'Mal Rechts-, mal Linksschenkelblock: beide Schenkel sind krank, ein kompletter Block droht.',
    'Bifaszikulärer Block': 'Zwei der drei Leitungsfaszikel sind blockiert (z. B. RSB + linksanteriorer Hemiblock); nur noch einer leitet.',
    'linksanteriorer Hemiblock': 'Block im vorderen Ast des linken Tawara-Schenkels; im EKG überdrehter Linkstyp.',
    'Schrittmachercode': 'Buchstabencode für den Betriebsmodus eines Schrittmachers: Ort der Stimulation, Ort der Wahrnehmung, Reaktion auf Wahrnehmung.',
    'DDD': 'Zweikammerschrittmacher, der in Vorhof und Kammer stimuliert und wahrnimmt; erhält die Abfolge Vorhof–Kammer.',
    'VVI': 'Einkammerschrittmacher in der Kammer; stimuliert nur, wenn keine Eigenaktion kommt. Passend, wenn der Vorhof ohnehin flimmert.',
    'EPU': 'Elektrophysiologische Untersuchung: Herzkatheter mit Elektroden, der Leitungszeiten misst und Rhythmusstörungen gezielt auslöst.',
    'SA': 'Sinuatrial: zwischen Sinusknoten und Vorhof. Beim SA-Block erreicht der Impuls des Sinusknotens den Vorhof nicht.',
    'PP': 'PP-Intervall: Abstand zwischen zwei P-Wellen, entspricht dem Vorhofrhythmus.',
    'rSR': 'Typische M-Form des QRS in V1 bei Rechtsschenkelblock: kleines r, S, dann zweites großes R (R‘) durch die verspätete Erregung rechts.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Erregung des Herzens auf.',
    'ERC': 'European Resuscitation Council: europäischer Rat, der die Leitlinien zur Reanimation und Notfalltherapie von Rhythmusstörungen herausgibt.',
    'Herz-OP': 'Herzoperation (z. B. Bypass- oder Klappenoperation).',
    'KHK': 'Koronare Herzkrankheit: Atherosklerose der Herzkranzgefäße mit Durchblutungsstörung des Herzmuskels.',
    '12-Kanal-EKG': 'Standard-EKG mit 12 Ableitungen (6 Extremitäten-, 6 Brustwandableitungen); erst damit lassen sich Ischämien örtlich zuordnen und Rhythmusstörungen sicher beurteilen.',
    'LSB': 'Linksschenkelblock: Leitungsblock im linken Tawara-Schenkel; die linke Kammer wird verspätet erregt (QRS ≥ 120 ms). Meist Zeichen einer strukturellen Herzerkrankung.',
    'PQ': 'PQ-Zeit: Strecke vom Beginn der P-Welle bis zum QRS, entspricht der Überleitung vom Vorhof zur Kammer (normal 120–200 ms).',
    'QRS': 'QRS-Komplex: Ausschlag im EKG, der die Erregung der Kammern zeigt. Normal schmal (< 120 ms); breit bei Schenkelblock oder Ursprung in der Kammer.',
    'RSB': 'Rechtsschenkelblock: Leitungsblock im rechten Tawara-Schenkel; die rechte Kammer wird verspätet erregt. Oft harmlos, neu aufgetreten aber z. B. bei Lungenembolie.',
    'STEMI': 'ST-Hebungsinfarkt: Herzinfarkt mit ST-Hebung im EKG, meist durch kompletten Verschluss eines Koronargefäßes. Braucht sofortige Wiedereröffnung.',
    'TAVI': 'Transkatheter-Aortenklappenimplantation: neue Aortenklappe wird über einen Katheter (meist über die Leistenarterie) eingesetzt, ohne Herz-Lungen-Maschine.',
    'TSH': 'Thyreoidea-stimulierendes Hormon: Suchtest für Schilddrüsenfunktionsstörungen. Eine Über- oder Unterfunktion kann Herzrhythmus und Herzleistung stören.',
    'aVL': 'Extremitätenableitung „augmented Voltage Left“: blickt von links oben auf die Seitenwand der linken Kammer.',
    'ABCDE': 'Notfallschema: Airway, Breathing, Circulation, Disability (Neurologie), Exposure (Entkleiden, Umgebung). Das Lebensbedrohlichste wird zuerst behandelt.',
    'ESC': 'European Society of Cardiology: Europäische Gesellschaft für Kardiologie; ihre Leitlinien (z. B. Schrittmacher 2021) gelten in Deutschland.',
    'HF': 'Herzfrequenz: Schläge pro Minute.',
    'IE': 'Internationale Einheiten: Maß für die Wirkstärke, z. B. bei Insulin.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation, mit Monitor, aber ohne Beatmung.',
    'QT': 'QT-Zeit: Beginn des QRS bis Ende der T-Welle, entspricht der gesamten Erregung und Rückbildung der Kammern. Bei Bradykardie wird sie länger; zu lang begünstigt Torsade de pointes.',
    'RR': 'Blutdruck (nach Riva-Rocci). Im EKG steht „RR-Abstand“ dagegen für den Abstand zweier R-Zacken.',
    'AV-Knoten': 'Atrioventrikularknoten: einzige elektrische Verbindung zwischen Vorhöfen und Kammern; verzögert die Erregung, damit sich die Kammern füllen können.',
    'His-Bündel': 'Kurzes Leitungsbündel unterhalb des AV-Knotens, das die Erregung zu den Tawara-Schenkeln weiterleitet.',
    'Tawara-Schenkel': 'Rechter und linker Leitungsschenkel in der Kammerscheidewand; der linke teilt sich in einen vorderen und einen hinteren Faszikel.',
    'Purkinje-Fasern': 'Feine Endaufzweigungen des Leitungssystems, die die Erregung schnell in der Kammermuskulatur verteilen.',
    'Herzzeitvolumen': 'Blutmenge, die das Herz pro Minute auswirft: Schlagvolumen × Herzfrequenz (in Ruhe etwa 5 l/min).',
    'Pulsdefizit': 'Differenz zwischen am Herzen gehörter und am Handgelenk getasteter Frequenz; manche Schläge werfen zu wenig Blut aus.',
    'Kanonenwellen': 'Große Pulswellen in der Halsvene, wenn der Vorhof gegen die geschlossene Trikuspidalklappe pumpt (z. B. bei AV-Block III. Grades).',
    'Karotissinusmassage': 'Einseitiger Druck auf die Halsschlagader in Höhe des Schildknorpels; reizt den Vagus. Nur unter Monitor, nicht bei Karotisstenose oder kürzlichem Schlaganfall.',
    'Symptom-Rhythmus-Korrelation': 'Nachweis, dass Beschwerden und Rhythmusstörung zur gleichen Zeit auftreten (z. B. im Langzeit-EKG mit Tagebuch).',
    'Capture': 'Erfolgreiche Stimulation: elektrisch folgt jedem Impuls ein QRS-Komplex, mechanisch ist dabei ein Puls tastbar.',
    'Analgosedierung': 'Kombination aus Schmerzmittel und Beruhigungsmittel, damit ein schmerzhafter Eingriff erträglich wird.',
    'Aminophyllin': 'Theophyllin-Verbindung, die die Wirkung von Adenosin am Herzen hemmt; kann bei Bradykardie nach Hinterwandinfarkt oder Herztransplantation die Frequenz steigern.',
    'Osborn-Welle': 'Kleine Zacke am Ende des QRS-Komplexes (J-Welle), typisch für Unterkühlung.',
    'Torsade-de-pointes-Tachykardie': 'Polymorphe Kammertachykardie, deren QRS-Komplexe sich um die Grundlinie zu drehen scheinen; entsteht bei langer QT-Zeit, Therapie Magnesium.',
    'Glukagon': 'Hormon, das über einen eigenen Rezeptor (nicht über Beta-Rezeptoren) die Herzfrequenz und Kontraktionskraft steigert; daher Gegenmittel bei Betablocker-Vergiftung.',
    'Erythema migrans': 'Wandernde Röte um einen Zeckenstich, Frühzeichen der Borreliose.',
    'Levothyroxin': 'Synthetisches Schilddrüsenhormon (T4) zur Behandlung der Hypothyreose.'
  },
  flashcards: [
    { q: 'Welches EKG-Kriterium definiert den AV-Block I. Grades?', a: 'PQ-Zeit > 200 ms, jede P-Welle übergeleitet.' },
    { q: 'Woran erkennt man im EKG den AV-Block II. Grades Typ Wenckebach?', a: 'Zunehmende PQ-Verlängerung bis zum Ausfall eines QRS-Komplexes.' },
    { q: 'Woran erkennt man im EKG den AV-Block II. Grades Typ Mobitz?', a: 'Plötzlicher QRS-Ausfall bei konstanter PQ-Zeit.' },
    { q: 'Warum ist der AV-Block II. Grades Typ Mobitz gefährlich?', a: 'Infranodaler Block mit Gefahr des Übergangs in einen AV-Block III° (Asystolie).' },
    { q: 'Wie schnell ist ein ventrikulärer Ersatzrhythmus, und wie sieht der QRS aus?', a: 'Etwa 20–40/min mit breiten QRS-Komplexen.' },
    { q: 'Was ist ein Adams-Stokes-Anfall?', a: 'Synkope durch rhythmogenen Kreislaufstillstand (z. B. AV-Block III°, Asystolie).' },
    { q: 'Wie dosieren Sie Atropin bei instabiler Bradykardie?', a: '0,5 mg i.v., wiederholbar bis maximal 3 mg. Nicht bei hochgradigem AV-Block mit breitem QRS.' },
    { q: 'Was tun Sie bei instabiler Bradykardie, wenn Atropin nicht wirkt?', a: 'Adrenalin 2–10 µg/min i.v. oder transkutanes Pacing, dann transvenöser Schrittmacher.' },
    { q: 'Welche AV-Blöcke sind auch ohne Symptome eine Schrittmacherindikation?', a: 'AV-Block III° und II° Typ Mobitz (bzw. 2:1 infranodal, höhergradig), sofern nicht reversibel.' },
    { q: 'Welchen Schrittmachermodus wählt man bei permanentem Vorhofflimmern mit Bradykardie?', a: 'VVI(R): Der Schrittmacher stimuliert und misst nur in der Kammer.' },
    { q: 'Ab welcher QRS-Breite spricht man von komplettem Schenkelblock?', a: '≥ 120 ms.' },
    { q: 'Warum wirkt Atropin bei einem AV-Block unterhalb des His-Bündels kaum?', a: 'Atropin hemmt den Vagus, und der wirkt nur auf Sinus- und AV-Knoten, nicht auf His-Bündel und Tawara-Schenkel.' },
    { q: 'Welche vier Instabilitätszeichen nennt der ERC-Bradykardie-Algorithmus?', a: 'Schock, Synkope, myokardiale Ischämie, schwere Herzinsuffizienz.' },
    { q: 'Warum führt ein Hinterwandinfarkt oft zu einem AV-Block?', a: 'Die rechte Koronararterie versorgt fast immer den AV-Knoten; der Block liegt im Knoten und bildet sich nach Reperfusion oft zurück.' },
    { q: 'Was sind Kanonenwellen, und bei welcher Rhythmusstörung sieht man sie?', a: 'Große Pulswellen in den Halsvenen, wenn der Vorhof gegen die geschlossene Trikuspidalklappe pumpt – bei AV-Block III. Grades (AV-Dissoziation).' },
    { q: 'Wie prüfen Sie beim transkutanen Pacing, ob die Stimulation wirkt?', a: 'Elektrisch: breiter QRS nach jedem Impuls. Mechanisch: Puls an der Leiste tasten (nicht an der Karotis wegen Muskelzuckungen).' },
    { q: 'Welche Bradykardie ist keine Indikation für einen Schrittmacher?', a: 'Asymptomatische Sinusbradykardie, asymptomatischer AV-Block I. Grades oder Wenckebach und Bradykardie mit reversibler Ursache.' },
    { q: 'Was unterscheidet eine blockierte supraventrikuläre Extrasystole von einem Mobitz-Block?', a: 'Die blockierte P-Welle kommt vorzeitig (oft in der T-Welle versteckt); beim Mobitz-Block kommt sie pünktlich bei konstantem PP-Intervall.' },
    { q: 'Wie behandeln Sie eine Bradykardie bei Hyperkaliämie akut?', a: 'Kalziumglukonat 10 % 30 ml i. v. zur Membranstabilisierung, dann Insulin 10 IE mit 25 g Glukose, Ursache beseitigen.' }
  ],
  mcqs: [
    { q: 'Im EKG verlängert sich die PQ-Zeit von Schlag zu Schlag, bis nach einer P-Welle kein QRS-Komplex folgt; danach beginnt der Zyklus neu. Was liegt vor?', options: ['AV-Block I. Grades', 'AV-Block II. Grades Typ Wenckebach', 'AV-Block II. Grades Typ Mobitz', 'AV-Block III. Grades', 'SA-Block II. Grades'], answer: 1, explain: 'Richtig ist B: Zunehmende PQ-Verlängerung bis zum Ausfall ist der Wenckebach-Block (Mobitz I). A: Beim I. Grad fällt kein QRS aus. C: Beim Mobitz-Block bleibt die PQ-Zeit konstant. D: Beim III. Grad gibt es gar keine Beziehung zwischen P und QRS. E: Beim SA-Block fällt die P-Welle selbst aus. Merkhilfe: „Wenckebach wird müde – länger, länger, Pause.“' },
    { q: 'Eine 79-jährige Frau wird nach einer Synkope gebracht: HF 34/min, RR 80/45 mmHg, verlangsamt. Im EKG AV-Block III. Grades mit breitem Ersatzrhythmus. Was ist der nächste Schritt?', options: ['Abwarten und nach 30 Minuten erneut EKG', 'Adrenalin 2–10 µg/min oder transkutanes Pacing', 'Verapamil i. v.', 'Elektrische Kardioversion', 'Sofort Langzeit-EKG anlegen'], answer: 1, explain: 'Richtig ist B: Die Patientin ist instabil (Schock, Synkope); bei einem Block unterhalb des His-Bündels gibt man kein Atropin (ERC 2025), deshalb rasch Adrenalin-Infusion oder transkutanes Pacing, danach transvenöser Schrittmacher. A verliert Zeit. C würde die Bradykardie verstärken. D ist für Tachykardien gedacht. E ist eine Diagnostik für stabile Patienten. Merkhilfe: „Breiter Ersatzrhythmus – früh pacen.“' },
    { q: 'Ein 76-jähriger Mann nimmt Bisoprolol 5 mg und Verapamil 240 mg. HF 42/min, RR 125/75 mmHg, er fühlt sich nur etwas müde. Was tun Sie zuerst?', options: ['Sofort Schrittmacher implantieren', 'Atropin 3 mg i. v.', 'Verapamil absetzen, Monitor, Kalium und Nierenwerte prüfen', 'Transkutanes Pacing', 'Digoxin ergänzen'], answer: 2, explain: 'Richtig ist C: Der Patient ist stabil, und die Kombination aus Betablocker und Verapamil ist eine typische reversible Ursache. Erst Medikament absetzen, überwachen, Elektrolyte und Nierenfunktion prüfen. A ist vorschnell, solange eine reversible Ursache besteht. B und D sind Notfallmaßnahmen für Instabile. E würde AV-Knoten zusätzlich bremsen. Merkhilfe: „Erst die Bremse lösen, dann über den Schrittmacher reden.“' },
    { q: 'Welcher Befund ist auch ohne Beschwerden eine Indikation für einen dauerhaften Schrittmacher (ohne reversible Ursache)?', options: ['Sinusbradykardie 48/min bei einem Marathonläufer', 'AV-Block I. Grades mit PQ 240 ms', 'Nächtlicher Wenckebach-Block bei einem 25-Jährigen', 'AV-Block II. Grades Typ Mobitz', 'Inkompletter Rechtsschenkelblock'], answer: 3, explain: 'Richtig ist D: Der Mobitz-Block liegt meist unterhalb des His-Bündels und kann plötzlich in einen totalen Block übergehen; deshalb ist er eine prognostische Indikation. A ist ein trainingsbedingter Vagotonus. B und C sind ohne Beschwerden harmlos. E ist meist ein Normalbefund. Merkhilfe: „Mobitz und III. Grad: Schrittmacher immer.“' },
    { q: 'Ein 32-jähriger Mann aus dem Bayerischen Wald hat seit einigen Tagen Schwindel; im EKG wechselnde AV-Blockierungen bis zum III. Grad. Vor 4 Wochen hatte er einen wandernden roten Ring am Oberschenkel. Was ist richtig?', options: ['Sofort dauerhaften Schrittmacher implantieren', 'Lyme-Karditis: Ceftriaxon i. v., Monitor, ggf. vorübergehender Schrittmacher', 'Doxycyclin nur bei Fieber', 'Betablocker zur Frequenzkontrolle', 'Keine Therapie, Spontanheilung abwarten'], answer: 1, explain: 'Richtig ist B: Ein junger Patient mit AV-Block und Erythema migrans hat wahrscheinlich eine Lyme-Karditis. Bei höhergradigem Block wird Ceftriaxon 2 g/Tag i. v. gegeben, am Monitor überwacht und bei Bedarf vorübergehend stimuliert; der Block heilt meist aus. A ist voreilig, weil die Ursache reversibel ist. C: Fieber ist kein Kriterium. D würde die Bradykardie verschlimmern. E ist bei höhergradigem Block gefährlich. Merkhilfe: „Junger Patient mit AV-Block – an die Zecke denken.“' },
    { q: 'Bei einem Patienten mit Vorhofflimmern ist der Kammerrhythmus plötzlich vollkommen regelmäßig mit 38/min und breiten QRS-Komplexen. Woran denken Sie?', options: ['Erfolgreiche Frequenzkontrolle', 'AV-Block III. Grades mit ventrikulärem Ersatzrhythmus bei Vorhofflimmern', 'Sinusrhythmus', 'Vorhofflattern mit 2:1-Überleitung', 'Normale Variante'], answer: 1, explain: 'Richtig ist B: Vorhofflimmern führt normalerweise zu einem unregelmäßigen Kammerrhythmus. Ist er regelmäßig und langsam mit breitem QRS, wird nichts mehr übergeleitet, und ein ventrikuläres Ersatzzentrum schlägt – ein totaler AV-Block, z. B. durch Digitalis. A, C und E übersehen den gefährlichen Befund. D würde eine schnelle Frequenz (etwa 150/min) ergeben. Merkhilfe: „Vorhofflimmern plus regelmäßig langsam = AV-Block III. Grades.“' }
  ],
  pruefung: [
    { q: 'Ein 80-jähriger Patient wird nach einer Synkope gebracht, Herzfrequenz 32/min, RR 85/50 mmHg. Wie gehen Sie vor?', a: 'Der Patient ist bradykard und instabil, daher handle ich nach dem ERC-Algorithmus. Ich lege ihn an den Monitor mit Defibrillator und Pacing-Funktion, lege einen Zugang, gebe bei Bedarf Sauerstoff und schreibe ein 12-Kanal-EKG, um zum Beispiel einen AV-Block III° zu erkennen. Bei schmalem QRS gebe ich zuerst Atropin 0,5 mg intravenös, wiederholbar bis 3 mg. Bei hochgradigem AV-Block mit breitem QRS lasse ich Atropin weg. Dann oder bei fehlender Wirkung beginne ich eine Adrenalin-Infusion oder ein transkutanes Pacing unter Analgosedierung. Parallel suche ich reversible Ursachen wie Hyperkaliämie, Medikamente wie Betablocker oder Digitalis und einen Infarkt. Anschließend erhält er einen passageren transvenösen und bei fortbestehender Indikation einen permanenten Schrittmacher.' },
    { q: 'Wie unterscheiden Sie die AV-Blockierungen im EKG?', a: 'Beim AV-Block I. Grades ist die PQ-Zeit über 200 ms verlängert, aber jede P-Welle wird übergeleitet. Beim AV-Block II. Grades Typ Wenckebach verlängert sich die PQ-Zeit von Schlag zu Schlag, bis ein QRS-Komplex ausfällt; beim Typ Mobitz bleibt die PQ-Zeit konstant und QRS-Komplexe fallen plötzlich aus. Beim AV-Block III. Grades schlagen Vorhöfe und Kammern unabhängig voneinander; P-Wellen laufen durch, und ein langsamer Ersatzrhythmus übernimmt. Therapeutisch ist der I. Grad und meist auch Wenckebach harmlos, während Mobitz II und der III. Grad einen Schrittmacher erfordern.' },
    { q: 'Ein 75-jähriger Patient mit Hypertonie nimmt Bisoprolol und Verapamil und hat eine Frequenz von 40/min. Woran denken Sie?', a: 'Ich denke an eine medikamentös bedingte Bradykardie, denn die Kombination von Betablocker und Verapamil hemmt den Sinus- und AV-Knoten additiv und ist deshalb ungünstig. Ich prüfe Kreislaufstabilität und Symptome, schreibe ein EKG und bestimme Kalium, Nierenwerte und TSH. Ist der Patient stabil, setze ich zunächst Verapamil ab, reduziere gegebenenfalls den Betablocker und überwache ihn am Monitor. Erst wenn die Bradykardie nach Absetzen fortbesteht, ist eine Schrittmacherindikation zu prüfen.' },
    { q: 'Wie führen Sie ein transkutanes Pacing durch?', a: 'Ich klebe die Pacing-Elektroden des Defibrillators vorne und hinten oder vorne und seitlich auf den Thorax und wähle den Demand-Modus mit einer Frequenz von etwa 60 bis 70 pro Minute. Dann steigere ich die Stromstärke schrittweise, bis jedem Stimulationsimpuls ein breiter QRS-Komplex folgt. Ob das Herz auch wirklich auswirft, prüfe ich am Puls in der Leiste, weil Muskelzuckungen an der Halsschlagader (A. carotis) einen Puls vortäuschen können. Da die Stimulation schmerzhaft ist, gebe ich dem wachen Patienten eine Analgosedierung, zum Beispiel mit kleinen Dosen eines Opioids und Midazolam. Das transkutane Pacing ist nur eine Überbrückung bis zum transvenösen Schrittmacher.' },
    { q: 'Wann ist ein dauerhafter Herzschrittmacher bei bradykarden Rhythmusstörungen indiziert?', a: 'Zuerst schließe ich reversible Ursachen wie Medikamente, Hyperkaliämie, Hypothyreose, Infarkt oder Borreliose aus. Liegt keine reversible Ursache vor, besteht nach der ESC-Leitlinie 2021 beim AV-Block III. Grades, beim AV-Block II. Grades Typ Mobitz und beim höhergradigen AV-Block eine Indikation auch ohne Beschwerden, weil diese Blöcke plötzlich in eine Asystolie übergehen können. Bei Sinusknotendysfunktion und beim Wenckebach-Block implantiere ich nur, wenn die Beschwerden nachweislich mit der Bradykardie zusammenhängen. Eine asymptomatische Sinusbradykardie, zum Beispiel bei Sportlern, wird nicht behandelt. Beim AV-Block mit erhaltenem Sinusrhythmus wähle ich einen Zweikammerschrittmacher, bei permanentem Vorhofflimmern einen VVI-Schrittmacher.' },
    { q: 'Sie werden nachts auf Station gerufen, weil eine Patientin am Monitor eine Frequenz von 38 pro Minute hat. Was tun Sie?', a: 'Schon am Telefon frage ich, ob die Patientin wach ist, wie der Blutdruck ist und ob sie Brustschmerzen oder Atemnot hat, und bitte bei Instabilität um den Notfallwagen mit Defibrillator. Am Bett beurteile ich sie nach dem ABCDE-Schema, schreibe ein 12-Kanal-EKG und sehe den Medikamentenplan auf Bremsen wie Betablocker, Verapamil oder Digitalis durch. Ich nehme Blut für Kalium, Kreatinin, Troponin und TSH ab. Ist sie instabil, gebe ich Atropin 0,5 Milligramm intravenös (nicht bei AV-Block mit breitem QRS), lasse Pacing-Elektroden aufkleben und informiere sofort den Oberarzt und die Intensivstation. Ist sie stabil, pausiere ich auslösende Medikamente, lasse sie an der Telemetrie und dokumentiere Befund, Maßnahmen und informierte Kollegen in der Kurve.' }
  ],
  fall: {
    titel: 'Ohnmacht im Supermarkt bei einer 81-jährigen Patientin – vom Schockraum bis zum Schrittmacher',
    grund: 'Frau K., 81 Jahre, wird vom Rettungsdienst in die Zentrale Notaufnahme gebracht, nachdem sie im Supermarkt ohne Vorwarnung bewusstlos zusammengebrochen ist; am Monitor des Rettungswagens Herzfrequenz 32/min, die Triage-Pflege stuft sie rot ein.',
    anamnese: 'Die Patientin ist wach, aber verlangsamt; ergänzend berichtet die Tochter am Telefon (Fremdanamnese). Auf die Fragen „Was ist passiert? Hatten Sie vorher Schwindel, Übelkeit oder Herzrasen?“ sagt sie: Sie sei an der Kasse gestanden und plötzlich „weg“ gewesen, ohne Vorboten; laut Zeugen etwa 20 Sekunden bewusstlos, kurz Zuckungen der Arme, danach schnell wieder orientiert. In den letzten zwei Wochen zweimal Schwindel, zunehmende Müdigkeit und Luftnot beim Treppensteigen. Auf die Frage „Welche Medikamente nehmen Sie? Wurde etwas neu angesetzt?“: Ramipril 5 mg, Hydrochlorothiazid 12,5 mg, Atorvastatin 20 mg; Augentropfen keine; nichts neu. Kein Brustschmerz, kein Zungenbiss, kein Einnässen. Kein Zeckenstich. Vorerkrankungen: arterielle Hypertonie, Hypercholesterinämie. Lebt allein, selbstständig.',
    befunde: 'Wach, verlangsamt, blass. Prellmarke an der rechten Stirn. RR 85/45 mmHg, HF 32/min regelmäßig (eine Minute selbst gezählt, kein Pulsdefizit), AF 18/min, SpO₂ 93 % unter Raumluft, Temperatur 36,6 °C, Blutzucker 112 mg/dl. Halsvenen mit gelegentlichen großen Pulswellen (Kanonenwellen). Wechselnd lauter erster Herzton, leises Systolikum über dem Erb-Punkt. Lunge basal feine Rasselgeräusche beidseits. Knöchelödeme beidseits. Neurologisch ohne Herdzeichen.',
    diagnostik: 'EKG: regelmäßige P-Wellen mit 78/min ohne Beziehung zu den QRS-Komplexen (AV-Dissoziation), regelmäßiger Kammerrhythmus 32/min mit breiten QRS-Komplexen (150 ms) – AV-Block III. Grades mit ventrikulärem Ersatzrhythmus. Labor: Kalium 4,6 mmol/l, Kreatinin 1,3 mg/dl, hs-Troponin T leicht erhöht ohne relevanten Anstieg nach 1 h, TSH normal, Hb 12,8 g/dl. Point-of-Care-Echo: normale Pumpfunktion, keine regionale Wandbewegungsstörung, kein Perikarderguss. CT des Kopfes (wegen Sturz): keine Blutung.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 81 Jahre alt, vorstellen, die nach einer plötzlichen Synkope ohne Prodromi im Supermarkt mit etwa 20 Sekunden Bewusstlosigkeit vom Rettungsdienst gebracht wurde. In den letzten zwei Wochen bestanden bereits zweimal Schwindel, Leistungsminderung und Belastungsdyspnoe. Bekannt sind eine arterielle Hypertonie und eine Hypercholesterinämie; sie nimmt Ramipril, Hydrochlorothiazid und Atorvastatin, keine bradykardisierenden Medikamente. Bei Aufnahme war sie verlangsamt, hypoton mit 85/45 mmHg und bradykard mit 32 pro Minute; es fanden sich Kanonenwellen, ein wechselnd lauter erster Herzton, basale Rasselgeräusche und Knöchelödeme. Im EKG zeigt sich ein AV-Block III. Grades mit breitem ventrikulärem Ersatzrhythmus. Kalium, TSH und Troponin-Verlauf sprechen nicht für eine reversible Ursache, das Echo zeigt keine Wandbewegungsstörung, das Kopf-CT ist unauffällig. Zusammenfassend handelt es sich um einen symptomatischen, hämodynamisch instabilen AV-Block III. Grades mit Adams-Stokes-Anfall, am ehesten degenerativ. Nach Stabilisierung mit Adrenalin und passagerem Schrittmacher würde ich die Implantation eines Zweikammerschrittmachers veranlassen.',
      diagnose: 'Symptomatischer AV-Block III. Grades mit ventrikulärem Ersatzrhythmus (32/min), hämodynamisch instabil, mit rhythmogener Synkope (Adams-Stokes-Anfall) und beginnender Herzinsuffizienz; am ehesten degenerative Erkrankung des Leitungssystems; Kopfprellung ohne intrakranielle Blutung.',
      ddx: 'Medikamentös bedingte Bradykardie (ausgeschlossen: keine Betablocker, Verapamil, Digitalis); Hyperkaliämie (Kalium normal); Hinterwandinfarkt mit AV-Block (kein Brustschmerz, Troponin ohne Anstieg, keine Wandbewegungsstörung; der breite Ersatzrhythmus spricht zudem für einen tiefen Block); Hypothyreose (TSH normal); epileptischer Anfall als Ursache der Bewusstlosigkeit (kurze Zuckungen sind bei Synkopen häufig, rasche Reorientierung, kein Zungenbiss); vasovagale Synkope (keine Prodromi, keine Auslöser).',
      vorgehen: 'Minute 0–5 (Schockraum, Assistenzarzt und Pflege): ABCDE; Monitor mit Defibrillator, Pacing-Pads vorne–hinten aufgeklebt, zwei Zugänge, 12-Kanal-EKG, Blutentnahme (Kalium, Kreatinin, hs-Troponin, TSH, Blutbild, Gerinnung), Blutzucker. Sauerstoff 2 l/min über Nasenbrille bei SpO₂ 93 %. Minute 5: Instabilität erkannt (Hypotonie, Synkope, Herzinsuffizienz) → Oberarzt und Kardiologie sofort informiert (SBAR). Bewusst kein Atropin, weil der AV-Block III. Grades einen breiten Ersatzrhythmus hat. Minute 6: Adrenalin-Perfusor mit 2 µg/min gestartet, schrittweise auf 5 µg/min gesteigert → HF 48/min, RR 105/60 mmHg; transkutanes Pacing vorbereitet. Medikamentenplan durchgesehen: keine Bremsen. Minute 30: Kopf-CT unter ärztlicher Begleitung mit Monitor. Minute 60: Kardiologe legt im Herzkatheterlabor einen passageren transvenösen Schrittmacher über die rechte V. jugularis interna; Verlegung auf die Intensivstation. Aufklärung über die Schrittmacherimplantation am Folgetag, Einwilligung unterschrieben. Dokumentation: Zeiten, Frequenzen, Blutdruck, Medikamente mit Dosis und Wirkung, informierte Ärzte, Aufklärung.',
      therapie: 'Akut nach ERC 2025: kein Atropin bei AV-Block III. Grades mit breitem QRS, sofort Adrenalin 2–10 µg/min i. v. bzw. transkutanes Pacing, dann passagerer transvenöser Schrittmacher. Hydrochlorothiazid und Ramipril vorübergehend pausiert wegen Hypotonie, Herzinsuffizienz-Zeichen unter Frequenzanhebung beobachten, ggf. Diuretikum. Am Folgetag Implantation eines Zweikammerschrittmachers (DDD), da der erworbene AV-Block III. Grades ohne reversible Ursache eine Indikation unabhängig von Symptomen ist (ESC 2021). Danach Röntgen-Thorax (Sondenlage, Pneumothorax?), Wundkontrolle, Schrittmacherabfrage vor Entlassung, Schrittmacherausweis. Arztbrief: Diagnose, Ausschluss reversibler Ursachen, Medikamentenänderungen, erste Schrittmacherkontrolle nach etwa 4–12 Wochen, Wundpflege, Hinweise zur Fahreignung.'
    }
  }
});
