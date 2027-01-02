STUDY_CONTENT.add({
  units: ['rettung'],
  title: 'Rettungsablauf, Erstversorgung und Polytrauma',
  verified: '2026-12-26',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung (DGU, AWMF 187-023, Version 4.0, 2022)',
    'ERC-Leitlinien – Basismaßnahmen, Erste Hilfe und lebensrettende Maßnahmen bei Kindern (ERC/GRC 2025)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI, AWMF 001-020, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 282–286', 'Lernkarten S. 199–201', '444 S. 630–636', 'Lehrbuch KP Medizin S. 89–92, 288–292'],
  lecture: [
    { h: '1. Einführung', html: `<p>Ein Motorrad liegt auf der Straße, daneben ein Mann, der stöhnt und blutet. Sie sind zuerst da. Was tun Sie in den ersten Minuten, und wie geht es weiter bis in den Operationssaal?</p>
<p>Diese Lektion folgt dem Verletzten auf seinem Weg: Unfallort → Rettungswagen → <b>Schockraum</b> (Raum der Notaufnahme für lebensbedrohlich Verletzte) → Operation oder Intensivstation.</p>
<p><b>Polytrauma</b> heißt: mehrere gleichzeitig entstandene Verletzungen verschiedener Körperregionen, von denen eine allein oder alle zusammen das Leben bedrohen. Drei harmlose Brüche sind also kein Polytrauma.</p>
<p>Die meisten sterben an zwei Dingen: am schweren <b>Schädel-Hirn-Trauma (SHT)</b> oder am <b>Verbluten</b>. Verbluten ist oft vermeidbar.</p>
<p class="kt"><b>Merke:</b> „Treat first what kills first“: Behandle zuerst, was am schnellsten tötet, nicht was am schlimmsten aussieht.</p>` },
    { h: '2. Grundlagen', html: `<p>Die <b>Rettungskette</b>: Absichern und Sofortmaßnahmen → Notruf 112 → Erste Hilfe → Rettungsdienst → Klinik. Fällt ein Glied aus, hilft auch die beste Klinik nicht.</p>
<table><tr><th>Fahrzeug</th><th>Wer und wofür?</th></tr>
<tr><td><b>KTW</b> (Krankentransportwagen)</td><td>Patienten ohne gestörte Vitalfunktionen</td></tr>
<tr><td><b>RTW</b> (Rettungswagen)</td><td>Notfallsanitäter; versorgt und transportiert Notfälle</td></tr>
<tr><td><b>NEF</b> (Notarzteinsatzfahrzeug)</td><td>Bringt nur den Notarzt; trifft den RTW am Unfallort (<b>Rendezvous-System</b>)</td></tr>
<tr><td><b>RTH</b> (Rettungshubschrauber)</td><td>Notarzt über weite Strecken, direkt ins Zentrum</td></tr></table>
<p><b>Bleiben oder fahren?</b> Die Frage lautet immer: Kann ich das Problem hier lösen?</p>
<table><tr><th>Strategie</th><th>Wann?</th><th>Warum?</th></tr>
<tr><td><b>Load and Go</b></td><td>Stich in den Bauch, instabiler Bauch, schweres SHT</td><td>Nur die Operation hilft</td></tr>
<tr><td><b>Stay and Play</b></td><td>Reanimation, Anaphylaxie, schwere COPD-Verschlechterung</td><td>Behandlung vor Ort rettet, Transport ohne sie wäre gefährlich</td></tr>
<tr><td><b>Treat and Run</b></td><td>Polytrauma</td><td>Nur Lebensrettendes vor Ort, der Rest während der Fahrt</td></tr></table>
<p class="kt"><b>Merke:</b> Das NEF bringt den Arzt, der RTW den Patienten. Innere Blutungen stillt man nicht auf der Straße, sondern im OP.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p><b>Warum blutet der Schwerverletzte immer weiter?</b> Drei Störungen verstärken sich gegenseitig, die <b>letale Trias</b>:</p>
<ol><li><b>Hypothermie:</b> Der Körper kühlt aus, Thrombozyten und Gerinnungsenzyme arbeiten langsamer.</li>
<li><b>Azidose:</b> Schlecht durchblutetes Gewebe bildet Laktat. Das saure Blut gerinnt schlechter.</li>
<li><b>Koagulopathie:</b> Gerinnungsfaktoren werden verbraucht und durch Infusionen verdünnt. Es blutet stärker.</li></ol>
<p>Daraus folgt fast die ganze Therapie: wärmen, wenig verdünnen, Gerinnung ersetzen, kurz operieren.</p>
<ul><li><b>Wohin verliert man Blut?</b> „Boden plus vier“: nach außen, in Thorax, Bauch, Becken und lange Röhrenknochen.</li>
<li><b>Warum ist der Hb anfangs normal?</b> Blutkörperchen und Plasma gehen gemeinsam verloren. Erst mit nachströmender Flüssigkeit verdünnt sich der Rest.</li>
<li><b>Warum fällt der Blutdruck spät?</b> Schneller Puls und enge Gefäße halten ihn zunächst. Junge Menschen kompensieren lange und stürzen dann plötzlich ab.</li></ul>
<p class="kt"><b>Merke:</b> Letale Trias: Kälte, Säure, Gerinnungsstörung. Ein normaler Hb und ein normaler Blutdruck schließen eine schwere Blutung nicht aus.</p>` },
    { h: '4. Klinik', html: `<p>Diese Zeichen erkennen Sie ohne Geräte:</p>
<table><tr><th>Zeichen</th><th>Bedeutung</th></tr>
<tr><td>Schnarchen, Gurgeln, Stridor</td><td>Atemweg verlegt: Zunge, Blut, Erbrochenes, Schwellung</td></tr>
<tr><td>Atemnot, einseitig kein Atemgeräusch, gestaute Halsvenen, niedriger Blutdruck</td><td><b>Spannungspneumothorax:</b> Luft drückt Herz und Hohlvenen ab</td></tr>
<tr><td>Blass, kalt, schweißig, schneller Puls, langsame Rekapillarisierung (&gt; 2 s)</td><td>Hämorrhagischer Schock</td></tr>
<tr><td>Unruhe, dann Schläfrigkeit</td><td>Hypoxie, Schock oder Hirnverletzung; nicht „nur Aufregung“</td></tr>
<tr><td>Eine weite, lichtstarre Pupille</td><td>Hirndruck: Einklemmung droht</td></tr>
<tr><td>Bein verkürzt und verdreht, Schmerz im Becken</td><td>Becken- oder Oberschenkelbruch mit großem Blutverlust</td></tr></table>
<p><b>Schockindex</b> = Herzfrequenz ÷ systolischer Blutdruck. Beispiel: 120 ÷ 90 = 1,3. Über 1 ist ein relevanter Blutverlust wahrscheinlich; der Schockraumalarm gilt schon ab über 0,9.</p>
<p class="kt"><b>Merke:</b> Ein unruhiger Verletzter ist bis zum Beweis des Gegenteils hypoxisch oder im Schock.</p>` },
    { h: '5. Anamnese', html: `<p><b>Der Notruf (112), fünf W:</b> Wo? Was ist passiert? Wie viele Verletzte? Welche Verletzungen? Warten auf Rückfragen. Der Ort kommt zuerst: Bricht das Gespräch ab, findet man Sie trotzdem.</p>
<p><b>Den Patienten ansprechen:</b> „Hallo, ich bin Arzt. Bitte bewegen Sie den Kopf nicht. Wie heißen Sie, und was ist passiert?“ Eine klare Antwort zeigt: Atemweg frei, Gehirn durchblutet.</p>
<p>Dann <b>SAMPLER</b>, notfalls mit Angehörigen oder Zeugen:</p>
<table><tr><th>Buchstabe</th><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>S</td><td>„Wo tut es am meisten weh?“</td><td>Symptome, Leitverletzung</td></tr>
<tr><td>A</td><td>„Haben Sie Allergien?“</td><td>Medikamente, Kontrastmittel, Latex</td></tr>
<tr><td>M</td><td>„Nehmen Sie Blutverdünner oder Betablocker?“</td><td>Stärkere Blutung; Puls steigt nicht trotz Schock</td></tr>
<tr><td>P</td><td>„Welche Krankheiten haben Sie?“</td><td>Herz, Lunge, Diabetes</td></tr>
<tr><td>L</td><td>„Wann haben Sie zuletzt gegessen?“</td><td>Aspiration bei der Narkose</td></tr>
<tr><td>E</td><td>„Wie ist es passiert? Wie schnell? Wie tief?“</td><td>Energie des Unfalls sagt Verletzungen voraus</td></tr>
<tr><td>R (ss)</td><td>„Sind Sie schwanger?“</td><td>Risiken, Schwangerschaft, Stillzeit</td></tr></table>
<p>Fragen Sie auch: „Ist Ihnen vor dem Unfall schwindelig oder schwarz vor Augen geworden?“ Manchmal war der Herzinfarkt oder die Unterzuckerung zuerst da.</p>
<p class="kt"><b>Merke:</b> Notruf: Wo, Was, Wie viele, Welche, Warten. Im Notfall läuft die Anamnese neben der Behandlung, nie davor.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Vorher:</b> Unfallstelle sichern, Handschuhe an. Bei Strom erst abschalten, bei Gasgeruch nicht hineingehen. Danach <b>Primary Survey</b> nach <b>cABCDE</b>. Ein Problem wird behandelt, bevor der nächste Buchstabe kommt.</p>
<table><tr><th></th><th>Was prüfen Sie?</th><th>Was tun Sie sofort?</th></tr>
<tr><td><b>c</b></td><td>Spritzt oder strömt Blut nach außen?</td><td>Fest drücken → Druckverband, Wunde ausstopfen → <b>Tourniquet</b></td></tr>
<tr><td><b>A</b></td><td>Spricht er? Mund frei?</td><td>Esmarch-Handgriff, absaugen, Atemwegshilfe; Halswirbelsäule ruhig halten</td></tr>
<tr><td><b>B</b></td><td>Atemfrequenz, SpO₂, Brustkorb heben sich beide Seiten? Abhören</td><td>Sauerstoff; Spannungspneumothorax entlasten</td></tr>
<tr><td><b>C</b></td><td>Puls, Haut, Rekapillarisierung, Blutdruck, Bauch, Becken</td><td>Zwei große Zugänge, sonst intraossär; Beckenschlinge; Tranexamsäure</td></tr>
<tr><td><b>D</b></td><td>GCS, Pupillen, Bewegt er alle vier Glieder? Blutzucker</td><td>Glukose bei Unterzuckerung; Hirn schützen</td></tr>
<tr><td><b>E</b></td><td>Ausziehen, auch den Rücken ansehen</td><td>Sofort wieder zudecken und wärmen</td></tr></table>
<ul><li><b>Becken:</b> nicht mehrfach daran rütteln, das löst Gerinnsel. Bei Verdacht und Schock Gurt anlegen.</li>
<li><b>Rücken:</b> vier Helfer drehen den Patienten „auf mein Kommando“ als Block.</li>
<li><b>Steckendes Messer:</b> stecken lassen. Es dichtet das Gefäß ab.</li></ul>
<p>Erst wenn die Vitalwerte stabil sind, folgt der <b>Secondary Survey</b>: vollständige Untersuchung von Kopf bis Fuß.</p>
<p class="kt"><b>Merke:</b> c – A – B – C – D – E. Bei jeder Verschlechterung wieder von vorn beginnen.</p>` },
    { h: '7. Diagnostik', html: `<p>Im Schockraum läuft alles gleichzeitig. Der <b>Teamleiter</b> steht am Fußende, fasst nichts an und entscheidet.</p>
<table><tr><th>Untersuchung</th><th>Wann und wofür?</th><th>Was folgt daraus?</th></tr>
<tr><td><b>Monitor</b></td><td>Sofort: EKG, Blutdruck, SpO₂, Temperatur; nach Intubation CO₂</td><td>CO₂-Kurve beweist, dass der Tubus richtig liegt</td></tr>
<tr><td><b>BGA</b></td><td>In Minuten: Laktat, Base Excess, Hb, Kalzium</td><td>Laktat hoch: Schock, auch bei gutem Blutdruck</td></tr>
<tr><td><b>Blutabnahme</b></td><td>Gerinnung, Fibrinogen, Blutgruppe, Kreuzprobe</td><td>Röhrchen vor der ersten Transfusion abnehmen</td></tr>
<tr><td><b>eFAST</b></td><td>Ultraschall in den ersten Minuten: Bauch, Herzbeutel (Perikard), Pleura</td><td>Freie Flüssigkeit und Schock: OP</td></tr>
<tr><td><b>Ganzkörper-CT</b></td><td>Schädel ohne, dann Rumpf mit Kontrastmittel</td><td>Zeigt fast alle Verletzungen, legt die Reihenfolge fest</td></tr></table>
<ul><li><b>eFAST negativ</b> heißt nur: jetzt keine größere Flüssigkeitsmenge sichtbar. Organrisse und Blut hinter dem Bauchfell (Peritoneum) werden übersehen.</li>
<li><b>Patient instabil trotz Behandlung</b> und klare Blutungsquelle: erst OP, dann CT.</li></ul>
<p class="kt"><b>Merke:</b> Instabil plus freie Flüssigkeit: OP. Stabilisierbar: Ganzkörper-CT. Ein unauffälliges eFAST beendet die Suche nicht.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Der Verletzte hat einen Blutdruck von 80/50. Warum? Halsvenen, Puls und Haut führen zur Ursache:</p>
<table class="mix"><tr><th>Ursache</th><th>Hinweis</th><th>Sofortmaßnahme</th></tr>
<tr><td><b>Blutung</b> (häufigste)</td><td>Halsvenen <b>leer</b>, Puls schnell, Haut kalt</td><td>Blutung stillen, Blutprodukte</td></tr>
<tr><td><b>Spannungspneumothorax</b></td><td>Halsvenen <b>gestaut</b>, einseitig kein Atemgeräusch, Klopfschall laut</td><td>Entlasten ohne Röntgen</td></tr>
<tr><td><b>Herzbeuteltamponade</b></td><td>Halsvenen gestaut, Atemgeräusch <b>beidseits da</b>, leise Herztöne, Stich in die Brust</td><td>eFAST, Notfalloperation</td></tr>
<tr><td><b>Neurogener Schock</b></td><td>Puls <b>langsam</b>, Haut warm, Beine gelähmt</td><td>Volumen vorsichtig, Noradrenalin</td></tr>
<tr><td><b>Herz als Auslöser</b></td><td>Brustschmerz vor dem Unfall, EKG verändert</td><td>EKG mit 12 Ableitungen</td></tr>
<tr><td><b>Schädel-Hirn-Trauma allein</b></td><td>Blutdruck normal oder <b>hoch</b></td><td>Bei Hypotonie andere Quelle suchen</td></tr></table>
<p>Achtung: Auch beim Spannungspneumothorax können die Halsvenen leer sein, wenn der Patient zugleich viel Blut verloren hat.</p>
<p class="kt"><b>Merke:</b> Jede Hypotonie nach einem Unfall ist eine Blutung, bis das Gegenteil bewiesen ist. Gestaute Halsvenen: an Pneumothorax und Tamponade denken.</p>` },
    { h: '9. Therapie', html: `<p><b>1. Blutung stillen.</b> Tourniquet eine Handbreit oberhalb der Wunde, nicht auf ein Gelenk. Fest zudrehen, bis es nicht mehr blutet. Uhrzeit notieren. Es tut weh: Schmerzmittel geben.</p>
<p><b>2. Atmung sichern.</b></p>
<ul><li><b>Spannungspneumothorax:</b> Nadel oder sofort Minithorakotomie (kleiner Schnitt in den Pleuraspalt), danach Drainage.</li>
<li><b>Offene Brustwunde:</b> Profis nehmen einen Ventilverband. Laien lassen die Wunde offen, weil ein dichter Verband einen Spannungspneumothorax erzeugt.</li>
<li><b>Intubieren</b> bei Atemstillstand oder Schnappatmung, SpO₂ &lt; 90 % trotz Sauerstoff, GCS ≤ 8 bei SHT, schwerem Thoraxtrauma mit Atemfrequenz &gt; 29/min.</li>
<li><b>Rapid Sequence Induction:</b> Notfallnarkose ohne Zwischenbeatmung, weil der Magen voll ist. Gelingt nichts: <b>Koniotomie</b>.</li></ul>
<p><b>3. Kreislauf und Gerinnung.</b></p>
<table><tr><th>Mittel</th><th>Dosis und Ziel</th><th>Vorsicht</th></tr>
<tr><td><b>Balancierte Kristalloide</b>, gewärmt</td><td>500–1000 ml, Kinder 10 ml/kg; dann Wirkung prüfen</td><td>Zu viel verdünnt die Gerinnung; kein HES</td></tr>
<tr><td><b>Tranexamsäure</b></td><td>1 g i. v. über 10 min, evtl. 1 g über 8 h</td><td>Nur bei schwerer Blutung oder Schock, Beginn in den ersten 3 h; Thrombose, Krampfanfall</td></tr>
<tr><td><b>Erythrozyten und Plasma</b></td><td>Verhältnis 1:1 bis 2:1, Hb etwa 7–9 g/dl</td><td>Lebensgefahr: ungekreuzt Blutgruppe 0; Bedside-Test trotzdem</td></tr>
<tr><td><b>Fibrinogen</b></td><td>3–6 g i. v. bei lebensbedrohlicher Blutung</td><td>Nach der Tranexamsäure geben</td></tr>
<tr><td><b>Kalzium</b></td><td>Ionisiert &gt; 0,9 mmol/l, besser normal</td><td>Zitrat der Konserven bindet Kalzium</td></tr></table>
<p><b>Blutdruckziel:</b> bis zur Blutstillung nur etwa 80 mmHg systolisch (MAP etwa 65), damit Gerinnsel halten. Das heißt <b>permissive Hypotension</b>. Mit schwerem SHT oder Rückenmarksverletzung: MAP etwa 85 mmHg.</p>
<p><b>4. Schmerz.</b> Fentanyl 0,05–0,1 mg oder Esketamin 0,125–0,25 mg/kg langsam i. v., nach Wirkung wiederholen. Atmung überwachen.</p>
<p><b>5. Damage Control Surgery:</b> kurze Operation nur zum Überleben (Blutung stillen, Bauch austamponieren, Brüche außen fixieren) → Intensivstation: wärmen, Gerinnung bessern → später endgültige Operation.</p>
<p class="kt"><b>Merke:</b> Blutung stoppen, wärmen, Tranexamsäure früh, Blut statt viel Kochsalz. Niedriger Zielblutdruck nie bei Schädel-Hirn-Trauma.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Unfallort:</b> Jeder muss helfen (§ 323c StGB). Bewusstlose behandelt der Arzt nach mutmaßlicher Einwilligung (§ 630d BGB).</li>
<li><b>Voranmeldung:</b> Die Leitstelle meldet Verletzungen, Kreislauf, Beatmung und Ankunftszeit. Ziel ist ein Haus im <b>TraumaNetzwerk</b>.</li>
<li><b>Schockraumalarm</b> bei SpO₂ &lt; 90 %, Atemfrequenz &lt; 10 oder &gt; 29, systolisch &lt; 90, Puls &gt; 120, GCS ≤ 12. Auch bei instabilem Becken, Stich in Rumpf oder Hals, Sturz über 3 m.</li>
<li><b>Ältere Menschen:</b> großzügig alarmieren, z. B. schon bei systolisch &lt; 100 mmHg.</li>
<li><b>Übergabe:</b> Alle schweigen und hören etwa eine Minute zu, dann wird umgelagert. Ausnahme: laufende Reanimation oder starke Blutung.</li>
<li><b>Ihre Rolle als Assistenzarzt:</b> eine Aufgabe übernehmen, Befunde laut melden: „Atemgeräusch links fehlt!“ Der Teamleiter bestätigt.</li>
<li><b>Dokumentieren:</b> Uhrzeiten von Tourniquet, Tranexamsäure, Intubation; GCS <b>vor</b> der Narkose; Pupillen; Wertsachen.</li>
<li><b>Oberärzte</b> von Unfallchirurgie und Anästhesie sofort rufen, wenn sie nicht schon da sind.</li>
<li><b>Danach:</b> OP oder Intensivstation. Angehörige persönlich informieren. Arbeits- oder Wegeunfall: Durchgangsarzt und Berufsgenossenschaft.</li></ol>
<p><b>Übergabe des Notarztes:</b> „Männlich, 34 Jahre, Motorrad gegen Auto vor 40 Minuten. Führend: instabiles Becken, hämorrhagischer Schock. Druck 85, Puls 130, GCS 14. Beckengurt, zwei Zugänge, 1 Gramm Tranexamsäure. Keine Blutverdünner bekannt. Fragen?“</p>
<p><b>Triage</b> der übrigen Patienten nach dem Manchester Triage System: rot sofort, orange 10, gelb 30, grün 90, blau 120 Minuten.</p>
<p class="kt"><b>Merke:</b> Schockraum heißt: Alarm vor Ankunft, eine Übergabe, ein Teamleiter, laute Rückmeldungen, Uhrzeiten notieren.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Situation</th><th>Was tun Sie?</th></tr>
<tr><td><b>Bewusstlos, atmet normal</b></td><td>Stabile Seitenlage. Beim Verletzten auf dem Rücken lassen, Kopf halten, Kiefer vorschieben; drehen nur bei Erbrechen oder unsicherem Atemweg</td></tr>
<tr><td><b>Keine normale Atmung</b></td><td>Reanimation. Beim Unfall zugleich Ursachen beheben: Blutung, Hypoxie, Spannungspneumothorax, Tamponade</td></tr>
<tr><td><b>Plötzlich SpO₂-Abfall nach Intubation</b></td><td>Tubus falsch? Verstopft? Pneumothorax? Gerät defekt?</td></tr>
<tr><td><b>Pupille wird weit</b></td><td>Neurochirurgie, CT, Oberkörper 30° hoch, kurz stärker beatmen als Überbrückung</td></tr>
<tr><td><b>Bein hart, Schmerz bei Zehendehnung</b></td><td>Kompartmentsyndrom: Oberarzt, Faszienspaltung</td></tr>
<tr><td><b>Abgetrenntes Körperteil</b></td><td>Steril feucht einwickeln, dichter Beutel, in zweiten Beutel mit Eiswasser; nie direkt auf Eis</td></tr></table>
<p><b>Später auf der Intensivstation:</b> Lungenversagen, Sepsis, Nierenversagen, Thrombose. Darum am nächsten Tag noch einmal komplett untersuchen: Kleine Brüche an Hand und Fuß werden zuerst oft übersehen.</p>
<p class="kt"><b>Merke:</b> Verschlechtert sich ein Verletzter plötzlich, beginnen Sie wieder bei c und A und denken zuerst an Spannungspneumothorax und Blutung.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Eigenschutz → Überblick → cABCDE mit Sofortmaßnahmen → Strategie und Zielklinik → Übergabe → eFAST und BGA → CT oder OP → Intensivstation → Secondary Survey.</p>
<p><b>Gern gefragt:</b></p>
<ul><li>„Was ist ein Polytrauma?“ Das Wort <b>lebensbedrohlich</b> muss fallen.</li>
<li>„Was ist die letale Trias, und was tun Sie dagegen?“</li>
<li>„Wann intubieren Sie?“ Beginnen Sie mit GCS ≤ 8 und Hypoxie.</li>
<li>„Welchen Blutdruck streben Sie an?“ Nennen Sie immer die Ausnahme SHT.</li></ul>
<p><b>Häufige Fehler:</b> Eigenschutz vergessen, mit dem CT beginnen, bei Spannungspneumothorax auf das Röntgenbild warten, viel Kochsalz geben, auf den normalen Hb vertrauen.</p>
<p class="kt"><b>Merke:</b> Sagen Sie als ersten Satz: „Ich achte auf Eigenschutz und gehe nach dem cABCDE-Schema vor.“ Damit ist die Antwort geordnet.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>AMPLE</dt><dd>Allergien, Medikamente, Patientengeschichte, letzte Mahlzeit, Ereignis</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BGB</dt><dd>Bürgerliches Gesetzbuch</dd><dt>cABCDE</dt><dd>critical bleeding, Airway, Breathing, Circulation, Disability, Exposure</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CT</dt><dd>Computertomographie</dd><dt>eFAST</dt><dd>erweiterter Notfall-Ultraschall beim Verletzten</dd><dt>EK</dt><dd>Erythrozytenkonzentrat</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>GCS</dt><dd>Glasgow Coma Scale (Bewusstseinsskala, 3–15 Punkte)</dd><dt>Hb</dt><dd>Hämoglobin</dd><dt>HES</dt><dd>Hydroxyethylstärke</dd><dt>HF</dt><dd>Herzfrequenz</dd><dt>HWS</dt><dd>Halswirbelsäule</dd><dt>KTW</dt><dd>Krankentransportwagen</dd><dt>MAP</dt><dd>mittlerer arterieller Druck</dd><dt>MTS</dt><dd>Manchester Triage System</dd><dt>NAW</dt><dd>Notarztwagen</dd><dt>NEF</dt><dd>Notarzteinsatzfahrzeug</dd><dt>OP</dt><dd>Operation, Operationssaal</dd><dt>OPQRST</dt><dd>Merkwort für die Schmerzanamnese</dd><dt>RR</dt><dd>Blutdruck (nach Riva-Rocci)</dd><dt>RTH</dt><dd>Rettungshubschrauber</dd><dt>RTW</dt><dd>Rettungswagen</dd><dt>SAMPLER</dt><dd>Merkwort für die Notfallanamnese</dd><dt>SHT</dt><dd>Schädel-Hirn-Trauma</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd><dt>StGB</dt><dd>Strafgesetzbuch</dd></dl>` }
  ],
  summary: [
    { h: 'Rettungskette & Notruf', points: [
      'Rettungskette: Sofortmaßnahmen/Absichern → Notruf 112 → Erste Hilfe → Rettungsdienst/Notarzt → Klinik',
      'Notruf nach 5 W: Wo ist es passiert? Was ist passiert? Wie viele Verletzte? Welche Verletzungen/Symptome? Warten auf Rückfragen',
      'Eigenschutz zuerst: Unfallstelle absichern (Warndreieck, Warnweste), bei Gas nicht betreten, bei Elektrounfall erst Strom trennen; Verletzte aus dem Gefahrenbereich mit dem Rautek-Rettungsgriff bergen',
      'Bewusstlos mit normaler Atmung → stabile Seitenlage (Atemweg offen, Aspirationsschutz), regelmäßig Atmung kontrollieren; beim Verletzten nur drehen, wenn der Atemweg sonst nicht frei bleibt; ohne normale Atmung → Reanimation',
      'Rettungsmittel: KTW (nur Patienten ohne gestörte Vitalfunktionen), RTW (Notfallpatienten), NEF (Notarzt ohne Patiententransport, Rendezvous-System), NAW, Rettungshubschrauber (RTH)'
    ] },
    { h: 'Primary Survey nach (c)ABCDE', points: [
      'Prinzip „Treat first what kills first“; nach jeder Intervention und bei Verschlechterung erneut bei A beginnen',
      'c (critical bleeding): lebensbedrohliche äußere Blutung sofort stoppen – Druckverband, Wundpacking (ggf. mit Hämostyptikum, z. B. Chitosan-Gaze), Tourniquet; ob das Tourniquet noch nötig ist, sobald möglich erneut prüfen',
      'A: Atemweg frei? Esmarch-Handgriff, Absaugen, Guedel-/Wendl-Tubus, supraglottische Atemwegshilfe oder Intubation; bei Trauma HWS-Immobilisation (manuelle Inline-Stabilisierung, ggf. Zervikalstütze)',
      'B: Atemfrequenz, SpO₂, Thoraxexkursion, Auskultation; O₂-Gabe; Spannungspneumothorax → Entlastung; offener Pneumothorax → Ventilverband, z. B. an drei Seiten fixierter Verband (Laien lassen die Wunde offen); Fremdkörper (Messer) in situ belassen',
      'C: Puls, Rekapillarisierungszeit (normal < 2 s), Blutdruck, EKG; Blutungsquellen „Boden plus vier“ (außen, Thorax, Abdomen, Becken, lange Röhrenknochen); 2 großlumige Zugänge, sonst intraossär; Beckenschlinge bei instabilem Becken',
      'D: GCS, Pupillen, Blutzucker (Hypoglykämie immer ausschließen), grobe Motorik/Sensibilität; E: entkleiden, Bodycheck inkl. Rücken (achsengerechtes Drehen), Wärmeerhalt'
    ] },
    { h: 'Präklinische Versorgung & Transport', points: [
      'Narkose/Intubation (als Rapid Sequence Induction) bei: Apnoe/Schnappatmung, Atemfrequenz < 6/min, SpO₂ < 90 % trotz O₂ und nach Ausschluss eines Spannungspneumothorax, schwerem SHT mit GCS ≤ 8, schwerem Thoraxtrauma mit respiratorischer Insuffizienz (AF > 29/min)',
      'Ultima Ratio bei „cannot intubate, cannot oxygenate“: Koniotomie (Durchtrennung des Lig. cricothyroideum zwischen Schild- und Ringknorpel)',
      'Analgesie z. B. Fentanyl, Esketamin oder Morphin titriert; Volumen: balancierte Kristalloide (Bolus beim Erwachsenen 500–1000 ml über 15–30 min, Kind 10 ml/kg, dann nach Wirkung), restriktiv bei unkontrollierter Blutung',
      'Frakturen grob reponieren (v. a. bei Durchblutungsstörung) und schienen; Vakuummatratze; sterile Wundabdeckung; Schutz vor Auskühlung',
      'Einsatzstrategie: „Load and Go“ (vor Ort nicht stabilisierbar, z. B. penetrierende Verletzung, schweres SHT, instabiles Abdomen → sofort fahren), „Stay and Play“ (erst vor Ort stabilisieren, z. B. Reanimation, schwere Anaphylaxie, exazerbierte COPD), „Treat and Run“ (Maßnahmen während eines schnellen Transports, z. B. Polytrauma)',
      'Zielklinik nach Verletzungsmuster (Traumazentrum im TraumaNetzwerk), bei STEMI Klinik mit Herzkatheterlabor, bei Schlaganfall Stroke Unit; strukturierte Übergabe an den Schockraum-Teamleiter'
    ] },
    { h: 'Polytrauma – Schockraum', points: [
      'Ersteinschätzung in der Notaufnahme z. B. nach Manchester Triage System (MTS): 5 Stufen – rot sofort, orange ≤ 10 min, gelb ≤ 30 min, grün ≤ 90 min, blau ≤ 120 min; rot und orange beim Schwerverletzten über den Schockraum',
      'Polytrauma = gleichzeitig entstandene Verletzungen mehrerer Körperregionen, von denen eine oder die Kombination lebensbedrohlich ist',
      'Schockraumalarm bei gestörten Vitalfunktionen (SpO₂ < 90 %, Atemfrequenz < 10 oder > 29/min, RR sys < 90 mmHg, HF > 120/min, Schockindex > 0,9, GCS ≤ 12, Temperatur < 35 °C, positives eFAST)', 'Schockraumalarm außerdem bei instabilem Thorax oder Becken, penetrierender Verletzung an Rumpf/Hals, Sturz aus > 3 m Höhe, Ejektion aus dem Fahrzeug; ältere Listen nennen auch Hochrasanztrauma, Tod eines Mitfahrers und Einklemmung',
      'Interdisziplinäres Team (Unfallchirurgie, Anästhesie, Radiologie) mit festgelegtem Teamleiter; Ablauf strukturiert nach ATLS-Prinzip (Primary Survey – Secondary Survey – definitive Versorgung)',
      'eFAST parallel zum Primary Survey: freie Flüssigkeit in Morison-Pouch, Koller-Pouch, Douglas-Raum, Perikard; Pleura (Hämato-/Pneumothorax)',
      'Ganzkörper-CT (nativer Schädel, dann KM-CT Kopf bis Becken) frühzeitig beim Schwerverletzten – Goldstandard der Diagnostik',
      'Schockraumlabor: BGA mit Laktat und Base Excess, Hb, Gerinnung inkl. Fibrinogen (ggf. viskoelastische Tests), Blutgruppe und Antikörpersuchtest, Kreuzblut'
    ] },
    { h: 'Blutung, Gerinnung & Damage Control', points: [
      'Letale Trias: Hypothermie, Azidose, Koagulopathie – Normothermie (gewärmte Infusionen, Wärmedecke), Azidosekorrektur, Normokalzämie (ionisiertes Ca²⁺ > 0,9 mmol/l)',
      'Tranexamsäure möglichst früh (innerhalb von 3 h nach Trauma): 1 g i. v. über 10 min, ggf. dann 1 g über 8 h – bei lebensbedrohlicher Blutung oder Schock, nicht automatisch bei jedem Verletzten',
      'Permissive Hypotension bis zur chirurgischen Blutstillung: RR sys ca. 80 mmHg (MAP ca. 65 mmHg); kontraindiziert bei schwerem SHT und Rückenmarksverletzung – dort Normotonie mit MAP ca. 85 mmHg (etwa RR sys ≥ 110 mmHg)',
      'Massivblutung: frühe Gabe von EK und Plasma (Verhältnis etwa 1:1 bis 2:1), Fibrinogen initial 3–6 g, Thrombozyten bei Bedarf',
      'Damage-Control-Surgery: OP-Phase I nur lebensrettend (Blutstillung, Packing, Beckenzwinge, Notfalllaparotomie/-thorakotomie/-kraniotomie) → Stabilisierung auf der Intensivstation → OP-Phase II definitive Versorgung (Frakturen, Rekonstruktion)'
    ] },
    { h: 'Secondary Survey & Prüfungsfallen', points: [
      'Secondary Survey: vollständige Untersuchung von Kopf bis Fuß, (Fremd-)Anamnese nach AMPLE (Allergien, Medikamente, Patientengeschichte, letzte Mahlzeit, Ereignis; erweitert als SAMPLERss mit Symptomen, Risikofaktoren, Schwangerschaft/Stillen), Schmerzanamnese nach OPQRST (s. Thoraxschmerz), gezielte Zusatzdiagnostik',
      'Neuroprotektion beim SHT: Normoxie, Normokapnie, Normotonie, Oberkörper 30° hoch, Normoglykämie, Normothermie',
      'Falle: Hb ist in der Frühphase einer Blutung oft noch normal – Schockindex (HF/RR sys > 1), Laktat und Klinik zählen',
      'Falle: Ein unauffälliges eFAST schließt eine relevante Verletzung nicht aus – beim Schwerverletzten trotzdem CT',
      'Falle: Hypotonie beim isolierten SHT ist untypisch → andere Blutungsquelle suchen'
    ] }
  ],
  updates: [
    { text: 'Moderne Reihenfolge cABCDE bzw. <c>ABCDE: kritische äußere Blutungen werden noch vor dem Atemweg gestillt (Tourniquet, Druckverband).', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Ältere Lernkarten nennen „Sturz aus > 5 m“ als Schockraumkriterium; die aktuelle Leitlinie nennt bereits Stürze aus > 3 m Höhe.', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Volumentherapie mit balancierten kristalloiden Lösungen; kolloidale Lösungen (v. a. HES) werden nicht mehr empfohlen.', ref: 'S3-Leitlinie Intravasale Volumentherapie (AWMF 001-020, 2020)' },
    { text: 'Permissive Hypotension: Ziel jetzt systolisch etwa 80 mmHg und MAP etwa 65 mmHg; bei schwerem SHT oder Rückenmarksverletzung MAP etwa 85 mmHg (Lehrbuch: 90 bzw. 110 mmHg systolisch).', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Intubation: Die Leitlinie von 2022 führt anhaltend niedrigen Blutdruck nicht mehr als eigenes Kriterium (Amboss und 444 nennen ihn noch). Eine Narkose senkt den Blutdruck oft weiter.', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Flüssigkeitsbolus bei Kindern: 10 ml/kg, dann neu beurteilen (Lehrbuch nennt noch 20 ml/kg).', ref: 'ERC-Leitlinien 2025' },
    { text: 'Offene Brustwunde: Ersthelfer lassen sie unbedeckt; ausgebildete Helfer nehmen einen Ventilverband. Verletzte kommen nicht automatisch in die Seitenlage.', ref: 'ERC-Leitlinien 2025; S3-Leitlinie Polytrauma (2022)' },
    { text: 'Von der S3-Leitlinie Polytrauma gibt es bei der AWMF bereits eine Version 5.0 (Stand 11/2025). Dieses Thema ist mit Version 4.0 abgeglichen; der Vergleich mit 5.0 steht noch aus.', ref: 'AWMF 187-023' }
  ],
  bilder: [
    {titel: "Die letale Trias", abschnitt: "3. Krankheitsverständnis", text: "Folgen Sie den Pfeilen im Kreis. Der ausgekühlte Körper ist schlecht durchblutet, das Blut wird sauer. Saures und kaltes Blut gerinnt nicht, der Patient blutet weiter und kühlt noch mehr aus. Unten steht, wie Sie den Kreis durchbrechen.", svg: "<svg viewBox=\"0 0 440 242\" xmlns=\"http://www.w3.org/2000/svg\"><ellipse class=\"fa\" cx=\"220\" cy=\"48\" rx=\"82\" ry=\"30\"/><ellipse class=\"ac\" cx=\"220\" cy=\"48\" rx=\"82\" ry=\"30\"/><text x=\"220\" y=\"46\" text-anchor=\"middle\" class=\"b\">Hypothermie</text><text x=\"220\" y=\"62\" text-anchor=\"middle\" class=\"sm\">Körper kühlt aus</text><ellipse class=\"fbad\" cx=\"92\" cy=\"178\" rx=\"82\" ry=\"30\"/><ellipse class=\"bad\" cx=\"92\" cy=\"178\" rx=\"82\" ry=\"30\"/><text x=\"92\" y=\"176\" text-anchor=\"middle\" class=\"b\">Koagulopathie</text><text x=\"92\" y=\"192\" text-anchor=\"middle\" class=\"sm\">Blut gerinnt nicht</text><ellipse class=\"fwarn\" cx=\"348\" cy=\"178\" rx=\"82\" ry=\"30\"/><ellipse class=\"warn\" cx=\"348\" cy=\"178\" rx=\"82\" ry=\"30\"/><text x=\"348\" y=\"176\" text-anchor=\"middle\" class=\"b\">Azidose</text><text x=\"348\" y=\"192\" text-anchor=\"middle\" class=\"sm\">Laktat steigt</text><path class=\"ln\" d=\"M286 72 L336 142 M335.4 134.0 L336 142 L328.6 138.9\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M262 186 L180 186 M186.8 190.2 L180 186 L186.8 181.8\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M104 142 L154 72 M146.6 75.1 L154 72 L153.4 80.0\" style=\"stroke-width:4\"/><ellipse class=\"fbad\" cx=\"220\" cy=\"126\" rx=\"58\" ry=\"20\"/><ellipse class=\"bad\" cx=\"220\" cy=\"126\" rx=\"58\" ry=\"20\"/><text x=\"220\" y=\"130\" text-anchor=\"middle\" class=\"b tbad\">mehr Blutung</text><text x=\"220\" y=\"232\" text-anchor=\"middle\" class=\"sm tok\">Durchbrechen: wärmen, wenig verdünnen, Gerinnung ersetzen, kurz operieren</text></svg>"},
    {titel: "Boden plus vier: Wo ist das Blut?", abschnitt: "3. Krankheitsverständnis", text: "Fünf Orte, an denen ein Verletzter viel Blut verlieren kann. Nur den Boden sehen Sie sofort. Die vier anderen sind im Körper versteckt: Thorax, Bauch, Becken und lange Knochen. Gehen Sie bei jedem Schock alle fünf Punkte der Reihe nach durch.", svg: "<svg viewBox=\"0 0 440 256\" xmlns=\"http://www.w3.org/2000/svg\"><circle class=\"fp\" cx=\"120\" cy=\"34\" r=\"18\"/><circle class=\"ln\" cx=\"120\" cy=\"34\" r=\"18\"/><path class=\"fp\" d=\"M88 60 H152 L158 150 H82 Z\"/><path class=\"ln\" d=\"M88 60 H152 L158 150 H82 Z\"/><path class=\"fp\" d=\"M86 150 H116 L112 238 H92 Z\"/><path class=\"ln\" d=\"M86 150 H116 L112 238 H92 Z\"/><path class=\"fp\" d=\"M124 150 H154 L148 238 H128 Z\"/><path class=\"ln\" d=\"M124 150 H154 L148 238 H128 Z\"/><path class=\"ln\" d=\"M84 66 L62 144 M156 66 L178 144\" style=\"stroke-width:9\"/><circle class=\"fbad\" cx=\"120\" cy=\"80\" r=\"11\"/><circle class=\"bad\" cx=\"120\" cy=\"80\" r=\"11\"/><text x=\"120\" y=\"84\" text-anchor=\"middle\" class=\"b\">2</text><circle class=\"fbad\" cx=\"120\" cy=\"112\" r=\"11\"/><circle class=\"bad\" cx=\"120\" cy=\"112\" r=\"11\"/><text x=\"120\" y=\"116\" text-anchor=\"middle\" class=\"b\">3</text><circle class=\"fbad\" cx=\"120\" cy=\"143\" r=\"11\"/><circle class=\"bad\" cx=\"120\" cy=\"143\" r=\"11\"/><text x=\"120\" y=\"147\" text-anchor=\"middle\" class=\"b\">4</text><circle class=\"fbad\" cx=\"102\" cy=\"186\" r=\"11\"/><circle class=\"bad\" cx=\"102\" cy=\"186\" r=\"11\"/><text x=\"102\" y=\"190\" text-anchor=\"middle\" class=\"b\">5</text><circle class=\"fbad\" cx=\"138\" cy=\"186\" r=\"11\"/><circle class=\"bad\" cx=\"138\" cy=\"186\" r=\"11\"/><text x=\"138\" y=\"190\" text-anchor=\"middle\" class=\"b\">5</text><ellipse class=\"fbad\" cx=\"196\" cy=\"240\" rx=\"46\" ry=\"9\"/><ellipse class=\"bad\" cx=\"196\" cy=\"240\" rx=\"46\" ry=\"9\"/><circle class=\"fbad\" cx=\"196\" cy=\"226\" r=\"11\"/><circle class=\"bad\" cx=\"196\" cy=\"226\" r=\"11\"/><text x=\"196\" y=\"230\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"258\" y=\"44\" text-anchor=\"start\" class=\"b\">1 Boden: nach außen</text><text x=\"258\" y=\"59\" text-anchor=\"start\" class=\"sm\">hinsehen, auch am Rücken</text><text x=\"258\" y=\"84\" text-anchor=\"start\" class=\"b\">2 Thorax</text><text x=\"258\" y=\"99\" text-anchor=\"start\" class=\"sm\">abhören, Ultraschall</text><text x=\"258\" y=\"124\" text-anchor=\"start\" class=\"b\">3 Bauch</text><text x=\"258\" y=\"139\" text-anchor=\"start\" class=\"sm\">Ultraschall (eFAST)</text><text x=\"258\" y=\"164\" text-anchor=\"start\" class=\"b\">4 Becken</text><text x=\"258\" y=\"179\" text-anchor=\"start\" class=\"sm\">Beckengurt</text><text x=\"258\" y=\"204\" text-anchor=\"start\" class=\"b\">5 lange Knochen</text><text x=\"258\" y=\"219\" text-anchor=\"start\" class=\"sm\">Oberschenkel dick und verkürzt?</text></svg>"}
  ],
  notes: {
    'Rautek-Rettungsgriff': 'Helfer greift von hinten unter den Achseln durch, fasst einen Unterarm des Verletzten und zieht ihn auf den eigenen Oberschenkeln aus der Gefahrenzone (z. B. aus dem Auto). Nur bei akuter Gefahr – sonst erst stabilisieren.',
    'Hämostyptikum': 'Blutstillendes Mittel. Chitosan (aus Krabbenschalen) ist positiv geladen, zieht rote Blutkörperchen und Thrombozyten an und bildet rasch einen Pfropf – auch in tiefen Stich- oder Schusswunden als Tamponade.',
    'Load and Go': 'Einsatzstrategie: kaum Zeit vor Ort, weil die lebensrettende Behandlung nur in der Klinik möglich ist (OP, Herzkatheter, Lyse).',
    'Stay and Play': 'Einsatzstrategie: Erst am Einsatzort stabilisieren, weil der Transport ohne Behandlung gefährlicher wäre (z. B. laufende Reanimation).',
    'Treat and Run': 'Mischform: Nur das Nötigste vor Ort, weitere Maßnahmen laufen während der Fahrt.',
    'MTS': 'Manchester Triage System: in deutschen Notaufnahmen verbreitete Ersteinschätzung. Anhand von Leitsymptom und Indikatoren (Blutung, Schmerz, Bewusstsein, Temperatur) wird eine von 5 Farben mit maximaler Wartezeit vergeben.',
    'SAMPLERss': 'Erweiterte Notfallanamnese: Symptome, Allergien, Medikamente, Patientengeschichte, letzte Mahlzeit, Ereignis, Risikofaktoren, Schwangerschaft/Stillen.',
    'OPQRST': 'Schmerzanamnese: Onset (Beginn), Provokation/Linderung, Qualität, Radiation (Ausstrahlung), Severity (Stärke, z. B. NRS 0–10), Time (Verlauf).',
    'STEMI': 'ST-Hebungsinfarkt: Herzinfarkt mit ST-Hebung im EKG. Braucht sofortige Herzkatheter-Wiedereröffnung, deshalb direkt in eine Klinik mit Katheterlabor.',
    'COPD': 'Chronisch obstruktive Lungenerkrankung. Bei akuter Verschlechterung (Exazerbation) wird meist erst vor Ort mit Bronchodilatatoren und O₂ stabilisiert.',
    'Stroke Unit': 'Spezialstation für Schlaganfälle mit Lyse- und Monitoringmöglichkeit. Der Transport dorthin verbessert nachweislich das Ergebnis.',
    'Rettungskette': 'Die Glieder greifen ineinander: Fällt eines aus (z. B. niemand setzt den Notruf ab), nützt auch die beste Klinik nichts. Deshalb zählt jede Minute vor Eintreffen des Rettungsdienstes.',
    'Eigenschutz zuerst': 'Ein verletzter Helfer ist ein zusätzlicher Patient und kann niemandem mehr helfen. Darum erst Gefahren (Verkehr, Strom, Gas, Feuer) ausschalten, dann helfen.',
    'stabile Seitenlage': 'Seitlich gelagert fallen Zunge und Erbrochenes nach vorn statt in den Rachen. So bleibt der Atemweg frei, obwohl die Schutzreflexe des Bewusstlosen fehlen.',
    'Rendezvous-System': 'Notarzt (im NEF) und Rettungswagen fahren getrennt los und treffen sich am Einsatzort. So kann der Notarzt nach dem Einsatz sofort zum nächsten Patienten, ohne im RTW mitfahren zu müssen.',
    'Treat first what kills first': 'Behandle zuerst, was am schnellsten tötet: Eine spritzende Blutung oder ein verlegter Atemweg tötet in Minuten, ein Beinbruch nicht. Die Reihenfolge cABCDE bildet genau das ab.',
    'Esmarch-Handgriff': 'Unterkiefer wird an den Kieferwinkeln nach vorn geschoben. Dadurch hebt sich der Zungengrund von der Rachenhinterwand und der Atemweg wird frei, ohne den Kopf stark zu überstrecken (wichtig bei HWS-Verdacht).',
    'Guedel-/Wendl-Tubus': 'Einfache Atemwegshilfen: Der Guedel-Tubus liegt im Mund, der Wendl-Tubus in der Nase. Beide halten die Zunge vom Rachen weg; der Guedel nur beim tief Bewusstlosen, sonst löst er Würgen und Erbrechen aus.',
    'supraglottische Atemwegshilfe': 'Atemwegshilfe, die oberhalb der Stimmritze (Glottis) sitzt, z. B. Larynxmaske oder Larynxtubus. Schneller und leichter einzulegen als ein Endotrachealtubus, schützt aber weniger sicher vor Aspiration.',
    'manuelle Inline-Stabilisierung': 'Ein Helfer hält den Kopf mit beiden Händen in Neutralstellung in Verlängerung der Körperachse. So wird die Halswirbelsäule bei Atemwegsmaßnahmen nicht abgeknickt, falls sie verletzt ist.',
    'Spannungspneumothorax': 'Luft gelangt bei jedem Atemzug in den Pleuraspalt, kann aber nicht entweichen (Ventilmechanismus). Der Druck verschiebt das Mediastinum, drückt die Hohlvenen ab und führt rasch zum Kreislaufstillstand – deshalb sofortige Entlastung per Nadel oder Thorakostomie.',
    'an drei Seiten fixierter Verband': 'Der Verband wirkt als Ventil: Beim Einatmen saugt er sich an und verschließt die Wunde, beim Ausatmen kann Luft über die offene vierte Seite entweichen. So entsteht kein Spannungspneumothorax.',
    'Fremdkörper (Messer) in situ belassen': 'Ein steckender Gegenstand tamponiert oft selbst das verletzte Gefäß. Zieht man ihn heraus, kann es massiv bluten – entfernt wird er erst im OP.',
    'Rekapillarisierungszeit': 'Nach Druck auf Nagelbett oder Stirn wird die Haut blass; normal ist sie in unter 2 Sekunden wieder rosig. Länger heißt: schlechte periphere Durchblutung, z. B. im Schock.',
    '„Boden plus vier“': 'Merkhilfe für die fünf Orte, an denen man viel Blut verlieren kann: nach außen auf den Boden plus vier innere Räume (Thorax, Bauch, Becken, Oberschenkel/lange Röhrenknochen). Nach innen sieht man den Blutverlust nicht.',
    'intraossär': 'Nadel wird in den Knochenmarkraum gebohrt (z. B. Schienbein, Oberarmkopf). Das Mark ist an den Kreislauf angeschlossen und kollabiert im Schock nicht wie eine Vene – Medikamente und Infusionen wirken fast so schnell wie i. v.',
    'Beckenschlinge': 'Breiter Gurt um das Becken in Höhe der Trochanteren. Er schließt einen aufgeklappten Beckenring und verkleinert dadurch den Raum, in den es bluten kann – wichtige Blutstillung vor der OP.',
    'Bodycheck': 'Schnelle Untersuchung des ganzen entkleideten Körpers von Kopf bis Fuß, damit keine Verletzung (z. B. Stichwunde am Rücken) übersehen wird.',
    'achsengerechtes Drehen': 'Kopf, Rumpf und Beine werden von mehreren Helfern gleichzeitig als Block gedreht (log roll). So wird eine verletzte Wirbelsäule nicht verdreht.',
    'Rapid Sequence Induction': 'Notfallnarkose bei nicht nüchternem Patienten: Hypnotikum und schnell wirksames Muskelrelaxans direkt hintereinander, keine Zwischenbeatmung, sofortige Intubation. Ziel ist, die Zeit ohne geschützten Atemweg kurz zu halten (Aspirationsschutz).',
    'Schnappatmung': 'Einzelne, schnappende Atemzüge kurz vor oder nach einem Kreislaufstillstand. Sie sehen aus wie Atmung, bringen aber kaum Luft – gilt als keine normale Atmung.',
    '„cannot intubate, cannot oxygenate“': 'Notfallsituation, in der weder Intubation noch Maskenbeatmung oder Larynxmaske gelingt. Ohne chirurgischen Atemweg erstickt der Patient – darum dann Koniotomie.',
    'Koniotomie': 'Notfallschnitt durch das Band zwischen Schild- und Ringknorpel direkt unter der Haut des Halses. Hier liegt die Luftröhre oberflächlich und ohne große Gefäße – schnellster chirurgischer Weg zur Beatmung.',
    'Esketamin': 'Narkose- und Schmerzmittel, das Atmung und Blutdruck kaum senkt. Deshalb im Rettungsdienst und beim Kreislaufinstabilen beliebt.',
    'titriert': 'In kleinen Einzeldosen gegeben und nach Wirkung nachdosiert, bis das Ziel erreicht ist. So vermeidet man Überdosierung, z. B. Atemdepression oder Blutdruckabfall.',
    'balancierte Kristalloide': 'Salzlösungen, deren Zusammensetzung dem Blutplasma ähnelt (z. B. Ringer-Acetat). Sie belasten weniger mit Chlorid als NaCl 0,9 % und verursachen seltener eine Azidose.',
    'restriktiv bei unkontrollierter Blutung': 'Viel Infusion verdünnt die Gerinnungsfaktoren und erhöht den Druck, der frische Gerinnsel wegspült. Darum nur so viel Volumen, dass der Kreislauf knapp ausreicht, bis die Blutung chirurgisch gestillt ist.',
    'Vakuummatratze': 'Matratze mit Kügelchen, die nach Absaugen der Luft hart wird und sich dem Körper anpasst. Sie ruhigstellt Wirbelsäule und Becken beim Transport.',
    'TraumaNetzwerk': 'Zertifizierter Verbund von Kliniken (lokale, regionale, überregionale Traumazentren) einer Region. So kommt jeder Schwerverletzte in ein Haus, das seine Verletzungen auch versorgen kann.',
    'Hochrasanztrauma': 'Unfall mit großer Energie (hohe Geschwindigkeit, großer Sturz). Selbst wenn der Patient zunächst gut aussieht, sind schwere innere Verletzungen wahrscheinlich – daher Schockraumalarm nach Unfallmechanismus.',
    'Ejektion': 'Herausschleudern aus dem Fahrzeug. Spricht für eine sehr hohe einwirkende Energie und damit für schwere Verletzungen.',
    'Morison-Pouch': 'Spaltraum zwischen Leber und rechter Niere. Tiefste Stelle des Oberbauchs im Liegen, hier sammelt sich freies Blut zuerst – Standardblick im FAST.',
    'Koller-Pouch': 'Spaltraum zwischen Milz und linker Niere. Freie Flüssigkeit hier spricht z. B. für eine Milzverletzung.',
    'Douglas-Raum': 'Tiefster Punkt der Bauchhöhle im kleinen Becken (hinter Uterus bzw. Blase). Hier sammelt sich freie Flüssigkeit im Unterbauch.',
    'Ganzkörper-CT': 'CT von Kopf bis Becken in einem Durchgang. Findet in wenigen Minuten fast alle relevanten Verletzungen und spart Zeit gegenüber Einzeluntersuchungen.',
    'Base Excess': 'Zeigt, wie viel Base dem Blut fehlt oder zu viel ist. Ein stark negativer Wert bedeutet metabolische Azidose, beim Trauma meist durch Minderdurchblutung – ein Maß für Schockschwere.',
    'viskoelastische Tests': 'Bettseitige Gerinnungstests (z. B. ROTEM, TEG), die die Bildung und Festigkeit des Gerinnsels im Vollblut zeigen. Ergebnis in Minuten, sodass gezielt Fibrinogen, Plasma oder Thrombozyten gegeben werden können.',
    'Kreuzblut': 'Blutprobe für die Kreuzprobe, damit passende Blutkonserven bereitgestellt werden können.',
    'Letale Trias': 'Unterkühlung, Übersäuerung und Gerinnungsstörung verstärken sich gegenseitig: Kälte und Säure hemmen die Gerinnung, die Blutung verschlimmert Schock und Azidose. Der Teufelskreis endet ohne Gegenmaßnahmen tödlich.',
    'Koagulopathie': 'Gerinnungsstörung. Beim Trauma durch Verbrauch, Verdünnung, Kälte und Azidose – die Blutung wird dadurch schwerer stillbar.',
    'ionisiertes Ca²⁺': 'Der freie, wirksame Calciumanteil im Blut. Calcium ist ein Gerinnungsfaktor und wichtig für die Herzkraft; Blutkonserven enthalten Citrat, das Calcium bindet.',
    'Tranexamsäure': 'Hemmt den Abbau von Gerinnseln (Antifibrinolytikum). Früh gegeben senkt sie beim Blutenden die Sterblichkeit; nach mehr als 3 h nützt sie nicht mehr und kann schaden.',
    'Permissive Hypotension': 'Bewusst niedriger Blutdruck bis zur Blutstillung. Ein höherer Druck würde frische Gerinnsel wegspülen und die Blutung verstärken.',
    'Normotonie': 'Normaler Blutdruck. Beim SHT nötig, weil das verletzte Gehirn seine Durchblutung nicht selbst regeln kann und Hypotonie den Hirnschaden vergrößert.',
    'Damage-Control-Surgery': 'Kurze, nur lebensrettende Notoperation beim instabilen Patienten. Lange Operationen würden ihn durch Unterkühlung, Azidose und Gerinnungsstörung umbringen; die endgültige Versorgung folgt später.',
    'Packing': 'Ausstopfen einer blutenden Region (z. B. Leber, Becken) mit Bauchtüchern. Der Druck stillt die Blutung vorübergehend; die Tücher werden nach Stabilisierung entfernt.',
    'Beckenzwinge': 'Äußerer Haltebügel, der mit Dornen am Becken angreift und den Beckenring zusammenpresst. Stabilisiert und reduziert die Blutung aus Beckenvenen und Frakturflächen.',
    'Secondary Survey': 'Zweite, vollständige Untersuchung von Kopf bis Fuß, erst wenn die Vitalfunktionen gesichert sind. Ziel: nichts übersehen, was im ersten Durchgang nicht lebensbedrohlich war.',
    'Neuroprotektion': 'Maßnahmen, die das verletzte Gehirn vor zusätzlichem Schaden bewahren. Hypoxie, Hypotonie, Hyperkapnie, Fieber und Zuckerentgleisung verschlimmern den Hirnschaden nach dem Trauma.',
    'Normokapnie': 'Normaler CO₂-Wert im Blut (pCO₂ ca. 35–45 mmHg). Zu viel CO₂ erweitert Hirngefäße und erhöht den Hirndruck, zu wenig verengt sie und verschlechtert die Hirndurchblutung.',
    'Schockindex': 'Herzfrequenz geteilt durch systolischen Blutdruck. Werte über 1 zeigen einen relevanten Volumenmangel an, oft bevor der Blutdruck deutlich fällt.',
    'Hypotonie beim isolierten SHT ist untypisch': 'Ein Hirntrauma allein senkt den Blutdruck meist nicht (eher steigt er durch Hirndruck). Ist der Patient hypoton, blutet er fast immer woanders, z. B. in Bauch oder Becken.',
    'Tourniquet': 'Abbindesystem am Arm oder Bein, das den arteriellen Zufluss vollständig unterbricht. Rettet bei sonst nicht stillbarer Extremitätenblutung das Leben; Anlagezeit notieren.',
    'AMPLE': 'Merkwort für die Kurzanamnese im Notfall: Allergien, Medikamente, Patientengeschichte (Vorerkrankungen), letzte Mahlzeit (Aspirationsrisiko, Narkose), Ereignis (Unfallhergang).',
    'ATLS': 'Advanced Trauma Life Support: international verbreitetes Kurskonzept für die Erstversorgung Schwerverletzter. Es legt die feste Reihenfolge Primary Survey – Secondary Survey – definitive Versorgung fest.',
    'BGA': 'Blutgasanalyse: misst pH, pO₂, pCO₂, Base Excess, Laktat, oft auch Hb und Elektrolyte. Innerhalb von Minuten sieht man Oxygenierung, Beatmung und Säure-Basen-Lage.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder. Beim Trauma schnellste umfassende Bildgebung für Kopf, Thorax, Bauch, Becken und Wirbelsäule.',
    'KM-CT': 'CT mit Kontrastmittel. Macht Gefäße und durchblutete Organe sichtbar, sodass aktive Blutungen und Organrisse erkennbar werden.',
    'EK': 'Erythrozytenkonzentrat: Blutkonserve mit roten Blutkörperchen, ohne den größten Teil von Plasma und Leukozyten. Ersetzt Sauerstoffträger bei Blutverlust.',
    'EKG': 'Elektrokardiogramm: zeichnet die elektrische Herzaktivität auf. Im Notfall Monitoring von Herzrhythmus und Hinweisen auf Ischämie.',
    'GCS': 'Glasgow Coma Scale: Bewusstseinsskala aus Augenöffnen (1–4), verbaler (1–5) und motorischer Reaktion (1–6), 3–15 Punkte. Bei ≤ 8 sind die Schutzreflexe unsicher – Intubation.',
    'HF': 'Herzfrequenz (Schläge pro Minute). Steigt beim Blutverlust früh an, um den Kreislauf zu halten.',
    'HWS': 'Halswirbelsäule. Beim Trauma bis zum Ausschluss als verletzt behandeln, weil eine Instabilität eine Querschnittlähmung verursachen kann.',
    'KTW': 'Krankentransportwagen: für Patienten ohne Störung der Vitalfunktionen, die liegend oder sitzend mit Betreuung transportiert werden müssen.',
    'MAP': 'Mittlerer arterieller Druck: der durchschnittliche Druck über einen Herzzyklus. Er bestimmt die Durchblutung der Organe besser als der systolische Wert allein.',
    'NAW': 'Notarztwagen: Rettungswagen, in dem der Notarzt gleich mitfährt (kein Rendezvous-System).',
    'NEF': 'Notarzteinsatzfahrzeug: bringt den Notarzt zum Einsatzort, transportiert aber keine Patienten.',
    'OP': 'Operation bzw. Operationssaal.',
    'RR': 'Blutdruck, gemessen nach dem Verfahren von Riva-Rocci (Manschette). „RR sys“ ist der systolische Wert.',
    'RTH': 'Rettungshubschrauber: bringt Notarzt schnell über große Strecken an den Einsatzort und transportiert Schwerverletzte direkt ins passende Zentrum.',
    'RTW': 'Rettungswagen: versorgt und transportiert Notfallpatienten, besetzt mit Notfallsanitätern.',
    'SHT': 'Schädel-Hirn-Trauma: Verletzung von Schädel und Gehirn. Hypoxie und Hypotonie verschlimmern den Hirnschaden erheblich.',
    'SpO₂': 'Pulsoxymetrisch gemessene Sauerstoffsättigung: Anteil des Hämoglobins, der Sauerstoff trägt. Sagt nichts über CO₂ aus.',
    'cABCDE': 'Untersuchungs- und Behandlungsreihenfolge: c = critical bleeding (massive Blutung), A = Atemweg, B = Belüftung/Atmung, C = Kreislauf, D = Neurologie, E = Entkleiden/Umgebung. Was am schnellsten tötet, kommt zuerst.',
    'eFAST': 'Extended Focused Assessment with Sonography for Trauma: schneller Notfallultraschall nach freier Flüssigkeit im Bauch und Herzbeutel, erweitert (e) um die Pleura (Pneumo-/Hämatothorax).',
    'StGB': 'Strafgesetzbuch. § 323c bestraft, wer bei einem Unglücksfall nicht hilft, obwohl es nötig und zumutbar ist. Man muss sich dabei nicht selbst in Gefahr bringen.',
    'BGB': 'Bürgerliches Gesetzbuch. § 630d regelt die Einwilligung. Kann der Patient nicht gefragt werden und eilt die Behandlung, gilt sein mutmaßlicher Wille.',
    'Hb': 'Hämoglobin: roter Blutfarbstoff, der Sauerstoff trägt. Nach einer akuten Blutung fällt er erst mit Verzögerung, darum wiederholt messen.',
    'HES': 'Hydroxyethylstärke: künstliches Kolloid zur Infusion. Es kann Niere und Gerinnung schaden und wird beim Verletzten nicht mehr verwendet.',
    'SAMPLER': 'Merkwort für die Notfallanamnese: Symptome, Allergien, Medikamente, Patientengeschichte, letzte Mahlzeit, Ereignis, Risikofaktoren (dazu Schwangerschaft und Stillen).',
    'Primary Survey': 'Erste Untersuchung in wenigen Minuten nach cABCDE. Sie sucht nur, was sofort tötet, und behandelt es gleich.',
    'Schockraum': 'Großer Raum der Notaufnahme mit Beatmung, Ultraschall und oft CT nebenan. Ein festes Team wartet dort schon vor der Ankunft des Schwerverletzten.',
    'Teamleiter': 'Meist ein erfahrener Unfallchirurg oder Anästhesist. Er behält den Überblick, hört alle Befunde und entscheidet. Darum führt er selbst möglichst keine Maßnahmen durch.',
    'Minithorakotomie': 'Kleiner Schnitt zwischen zwei Rippen bis in den Pleuraspalt, der mit dem Finger geöffnet wird. Die Luft entweicht sofort; danach kann eine Drainage hinein.',
    'Neurogener Schock': 'Bei einer Rückenmarksverletzung fällt der Sympathikus aus. Die Gefäße werden weit, und der Puls bleibt langsam. Darum ist die Haut warm statt kalt.',
    'Herzbeuteltamponade': 'Blut im Herzbeutel drückt das Herz zusammen, es kann sich nicht füllen. Typisch nach Stich in die Brust. Der Ultraschall zeigt es in Sekunden.',
    'Bedside-Test': 'Blutgruppentest direkt am Bett, unmittelbar vor der Transfusion, durch den transfundierenden Arzt. Er verhindert Verwechslungen und ist auch im Notfall Pflicht.',
    'Kompartmentsyndrom': 'Der Druck in einer Muskelloge steigt und schnürt Gefäße und Nerven ab. Leitzeichen ist starker Schmerz bei Dehnung. Nach etwa 6 Stunden stirbt Muskel ab.',
    'Durchgangsarzt': 'Arzt mit besonderer Zulassung der Berufsgenossenschaften. Er leitet die Behandlung nach Arbeits- und Wegeunfällen. Zahlen muss dann die Unfallversicherung, nicht die Krankenkasse.',
    'mutmaßlicher Einwilligung': 'Der Patient kann nicht antworten. Der Arzt tut, was ein vernünftiger Mensch in dieser Lage wollen würde, solange kein anderer Wille bekannt ist.',
    'CO₂': 'Kohlendioxid. Es entsteht im Körper und wird ausgeatmet. Eine CO₂-Kurve am Tubus beweist, dass er in der Luftröhre liegt und nicht in der Speiseröhre.'
  },
  flashcards: [
    { q: 'Was sind die 5 W des Notrufs?', a: 'Wo? Was? Wie viele? Welche Verletzungen? Warten auf Rückfragen.' },
    { q: 'Wie ist ein Polytrauma definiert?', a: 'Gleichzeitig entstandene Verletzungen mehrerer Körperregionen, von denen mindestens eine oder die Kombination lebensbedrohlich ist.' },
    { q: 'Wofür steht das kleine „c“ in cABCDE?', a: 'Critical bleeding – lebensbedrohliche äußere Blutung zuerst stoppen.' },
    { q: 'Ab welchem GCS-Wert ist beim SHT eine Intubation indiziert?', a: 'GCS ≤ 8.' },
    { q: 'Welche Regionen untersucht das eFAST?', a: 'Bauch: Morison-Pouch (zwischen Leber und Niere), Koller-Pouch (zwischen Milz und Niere), Douglas-Raum (im Becken). Dazu Perikard und Pleura (Hämato-/Pneumothorax).' },
    { q: 'Was ist die „letale Trias“ beim Trauma?', a: 'Hypothermie, Azidose und Koagulopathie.' },
    { q: 'Welche Dosis Tranexamsäure bekommt ein schwer blutender Verletzter, und bis wann?', a: '1 g i. v. über 10 min innerhalb von 3 h nach Trauma, danach ggf. 1 g über 8 h.' },
    { q: 'Welcher Zielblutdruck gilt bei permissiver Hypotension, und wann ist sie verboten?', a: 'RR sys ca. 80 mmHg (MAP ca. 65 mmHg) bis zur Blutstillung; nicht bei schwerem Schädel-Hirn-Trauma oder Rückenmarksverletzung.' },
    { q: 'Welchen Zugang legen Sie im Notfall, wenn kein Venenzugang gelingt?', a: 'Intraossärer Zugang (z. B. proximale Tibia oder Humeruskopf).' },
    { q: 'Was bedeuten „Load and Go“ und „Stay and Play“ im Rettungsdienst?', a: 'Load and Go: sofort transportieren, weil nur die Klinik helfen kann (z. B. penetrierendes Trauma). Stay and Play: erst vor Ort stabilisieren (z. B. Reanimation).' },
    { q: 'Welche Stufen hat das Manchester Triage System?', a: '5 Farben: rot sofort, orange 10 min, gelb 30 min, grün 90 min, blau 120 min.' },
    { q: 'Welchen Bolus Kristalloide geben Sie initial bei Volumenmangel?', a: 'Erwachsene 500–1000 ml über 15–30 min, Kinder 10 ml/kg; dann Wirkung prüfen.' },
    { q: 'Was unterscheidet Notarzteinsatzfahrzeug (NEF) und Rettungswagen (RTW)?', a: 'Das NEF bringt den Notarzt, transportiert aber keine Patienten; der RTW versorgt und transportiert Notfallpatienten.' },
    { q: 'Warum soll man eine offene Brustwunde nicht luftdicht verschließen?', a: 'Die Luft aus der verletzten Lunge kann nicht mehr entweichen, es entsteht ein Spannungspneumothorax. Profis nehmen einen Ventilverband.' },
    { q: 'Hypotonie nach Unfall: Wie unterscheiden Sie Blutung und Spannungspneumothorax?', a: 'Blutung: leere Halsvenen, beidseits Atemgeräusch. Spannungspneumothorax: meist gestaute Halsvenen, einseitig fehlendes Atemgeräusch.' },
    { q: 'Berechnen Sie den Schockindex bei Puls 130/min und RR 100/60 mmHg.', a: '130 ÷ 100 = 1,3. Über 1 ist ein relevanter Blutverlust wahrscheinlich.' },
    { q: 'Warum bekommt der blutende Schwerverletzte Kalzium?', a: 'Zitrat in den Blutkonserven bindet Kalzium. Ohne Kalzium gerinnt das Blut schlecht, und das Herz schlägt schwächer.' },
    { q: 'Wo und wie legen Sie ein Tourniquet an?', a: 'Eine Handbreit oberhalb der Wunde, nicht auf einem Gelenk, zudrehen bis zum Blutungsstopp, Uhrzeit notieren.' },
    { q: 'Welche Vitalwerte lösen beim Verletzten den Schockraumalarm aus? Nennen Sie vier.', a: 'SpO₂ < 90 %, Atemfrequenz < 10 oder > 29/min, RR sys < 90 mmHg, GCS ≤ 12 (auch HF > 120/min).' }
  ],
  pruefung: [
    { q: 'Sie kommen als Notarzt zu einem Motorradunfall. Wie gehen Sie vor?', a: 'Zuerst achte ich auf Eigenschutz und Absicherung der Unfallstelle und verschaffe mir einen Überblick über die Zahl der Verletzten. Beim Patienten stoppe ich sofort eine starke äußere Blutung und gehe dann strukturiert nach dem ABCDE-Schema vor: Atemweg mit HWS-Stabilisierung, Atmung, Kreislauf, neurologischer Status mit GCS und Pupillen, dann Entkleiden und Wärmeerhalt. Lebensbedrohliche Befunde wie einen Spannungspneumothorax behandle ich sofort. Ich lege zwei großlumige Zugänge, gebe Analgesie und Tranexamsäure bei Blutungsverdacht und intubiere bei GCS ≤ 8, Hypoxie trotz O₂ oder schwerem Thoraxtrauma mit Atemversagen. Der Transport erfolgt in ein geeignetes Traumazentrum mit Voranmeldung im Schockraum.' },
    { q: 'Was passiert im Schockraum?', a: 'Ein interdisziplinäres Team mit klarem Teamleiter übernimmt den Patienten nach einer strukturierten Übergabe. Im Primary Survey werden nach ABCDE die Vitalfunktionen gesichert, parallel erfolgen eFAST, Blutabnahme mit BGA, Gerinnung, Blutgruppe und Kreuzblut. Beim Schwerverletzten folgt zeitnah ein Ganzkörper-CT. Danach wird entschieden, ob eine Damage-Control-Operation nötig ist oder der Patient auf die Intensivstation kommt; im Secondary Survey wird er komplett von Kopf bis Fuß untersucht.' },
    { q: 'Ein Polytraumatisierter ist hypoton, das Hb ist normal. Was denken Sie?', a: 'Ein normales Hb schließt eine relevante Blutung in der Frühphase nicht aus, weil der Verdünnungseffekt erst später eintritt. Entscheidend sind Klinik, Schockindex, Laktat und Base Excess. Ich suche die Blutungsquelle gezielt mit eFAST, Beckenstabilität und CT, stille die Blutung mechanisch und starte eine gerinnungsorientierte Transfusion mit Tranexamsäure. Bis zur Blutstillung toleriere ich einen systolischen Druck um 80 mmHg, außer bei SHT.' },
    { q: 'Was verstehen Sie unter Damage Control Surgery?', a: 'Gemeint ist ein gestuftes Vorgehen beim instabilen Schwerverletzten. In einer kurzen ersten Operation werden nur lebensbedrohliche Probleme behoben, zum Beispiel Blutstillung durch Packing, Beckenstabilisierung oder Entlastung einer Hirnblutung. Danach wird der Patient auf der Intensivstation von Hypothermie, Azidose und Koagulopathie befreit. Die definitive Versorgung, etwa Osteosynthesen, erfolgt erst nach Stabilisierung in einer zweiten Phase.' },
    { q: 'Ein Verletzter hat Atemnot, RR 75/40 mmHg, gestaute Halsvenen und links kein Atemgeräusch. Was tun Sie?', a: 'Das ist ein Spannungspneumothorax links, eine Blickdiagnose und ein akuter Notfall. Ich warte nicht auf ein Röntgenbild, sondern entlaste sofort, entweder mit einer Nadel oder direkt mit einer Minithorakotomie. Gleichzeitig bekommt der Patient Sauerstoff und Monitoring. Anschließend wird eine Thoraxdrainage gelegt. Ich prüfe danach Atmung und Kreislauf erneut. Bleibt der Blutdruck niedrig, suche ich mit dem eFAST nach einer Blutung oder einer Herzbeuteltamponade.' },
    { q: 'Was ist die letale Trias, und wie behandeln Sie sie?', a: 'Die letale Trias besteht aus Hypothermie, Azidose und Koagulopathie. Die drei Störungen verstärken sich gegenseitig, sodass der Patient immer stärker blutet. Ich wärme ihn mit Decken und angewärmten Infusionen. Die Azidose behandle ich vor allem, indem ich die Blutung stille und die Durchblutung wiederherstelle. Für die Gerinnung gebe ich früh Tranexamsäure, Plasma, Fibrinogen und Kalzium und spare Kristalloide. Muss operiert werden, dann kurz nach dem Prinzip der Damage Control Surgery.' },
    { q: 'Übergeben Sie einen Schwerverletzten an das Schockraumteam.', a: '„Bitte einmal zuhören. Männlich, 34 Jahre, Motorradunfall vor 40 Minuten mit etwa 70 km/h. Führendes Problem ist ein hämorrhagischer Schock bei Verdacht auf instabiles Becken. Atemweg frei, Atemgeräusch beidseits, Sättigung 95 Prozent unter Sauerstoff, Druck 85, Puls 130, GCS 14, Pupillen gleich. Er hat einen Beckengurt, zwei Zugänge, 500 Milliliter Infusion und 1 Gramm Tranexamsäure um 14:20 Uhr bekommen. Allergien und Blutverdünner sind nicht bekannt. Gibt es Fragen?“' }
  ],
  mcqs: [
    { q: 'Welche Einsatzstrategie passt am ehesten zu einem Patienten mit Messerstichverletzung des Oberbauchs und fallendem Blutdruck?', options: ['Stay and Play', 'Load and Go', 'Erst vollständiger Secondary Survey vor Ort', 'Abwarten auf Rettungshubschrauber trotz kurzer Fahrzeit'], answer: 1, explain: 'B richtig: die Blutung ist nur chirurgisch stillbar, also schnell in die Klinik. A falsch: Stabilisieren vor Ort gelingt bei innerer Blutung nicht. C falsch: verzögert die Blutstillung. D falsch: bei kurzer Bodenfahrzeit kostet das Warten Zeit.' },
    { q: 'Welche Maßnahme hat beim Polytrauma mit spritzender Oberschenkelblutung die höchste Priorität?', options: ['Intubation', 'Anlage eines Tourniquets bzw. Kompression', 'Ganzkörper-CT', 'HWS-Immobilisation'], answer: 1, explain: 'B richtig: kritische äußere Blutungen werden nach cABCDE zuerst gestoppt. A falsch: Atemweg folgt nach der Blutstillung. C falsch: Diagnostik erst nach Stabilisierung. D falsch: wichtig, aber nachrangig gegenüber exsanguinierender Blutung.' },
    { q: 'Bei welchem Patienten ist permissive Hypotension kontraindiziert?', options: ['Milzruptur', 'Beckenfraktur', 'Schweres Schädel-Hirn-Trauma', 'Penetrierendes Bauchtrauma'], answer: 2, explain: 'C richtig: beim SHT braucht das Gehirn einen ausreichenden Perfusionsdruck. A, B und D falsch: bei unkontrollierter Blutung ohne SHT ist ein RR sys von etwa 80 mmHg bis zur Blutstillung akzeptiert.' },
    { q: 'Ein Motorradfahrer im Schockraum hat RR 70/40 mmHg trotz Blutprodukten. Das eFAST zeigt viel freie Flüssigkeit im Bauch. Was ist der nächste Schritt?', options: ['Ganzkörper-CT', 'Secondary Survey', 'Zwei Liter Kochsalz und abwarten', 'Verlegung auf die Normalstation', 'Sofortige Notfalllaparotomie'], answer: 4, explain: 'E richtig: Instabil plus freie Flüssigkeit heißt Blutstillung im OP. A falsch: Das CT ist für Patienten, die man stabilisieren kann; hier kostet es Leben. B falsch: Die genaue Untersuchung folgt erst nach der Lebensrettung. C falsch: Kochsalz verdünnt die Gerinnung und stillt nichts. D falsch: Er ist in Lebensgefahr. Merkhilfe: instabil plus Flüssigkeit gleich OP.' },
    { q: 'Ein Verletzter ist nach einem Sturz von der Leiter hypoton (80/50 mmHg), Puls 52/min, die Haut ist warm, beide Beine sind schlaff. Woran denken Sie neben einer Blutung besonders?', options: ['Neurogener Schock bei Rückenmarksverletzung', 'Spannungspneumothorax', 'Anaphylaxie', 'Isoliertes Schädel-Hirn-Trauma', 'Herzbeuteltamponade'], answer: 0, explain: 'A richtig: Der Sympathikus fällt aus, darum sind Gefäße weit, Haut warm und Puls langsam. B falsch: Er macht schnellen Puls und einseitig fehlendes Atemgeräusch. C falsch: Dafür fehlen Ausschlag, Atemnot und schneller Puls. D falsch: Es erklärt weder die Hypotonie noch die schlaffen Beine. E falsch: Sie macht gestaute Halsvenen und schnellen Puls. Merkhilfe: langsam, warm, gelähmt gleich Rückenmark.' },
    { q: 'Wann ist Tranexamsäure beim Verletzten sinnvoll?', options: ['Bei jedem Verletzten vorsorglich', 'Erst ab der sechsten Stunde', 'Bei lebensbedrohlicher Blutung oder Schock, möglichst früh und in den ersten 3 Stunden', 'Nur nach dem Ganzkörper-CT', 'Nur bei Schürfwunden'], answer: 2, explain: 'C richtig: Sie schützt Gerinnsel und senkt die Sterblichkeit nur bei schwerer Blutung und früher Gabe. A falsch: Ohne schwere Blutung überwiegt das Risiko, z. B. Thrombosen. B falsch: Nach 3 Stunden schadet sie eher. D falsch: Das Warten kostet Wirkung; sie wird schon am Unfallort gegeben. E falsch: Kleine Wunden brauchen Druck, kein Medikament. Merkhilfe: 1 Gramm, 10 Minuten, 3 Stunden.' }
  ],
  fall: {
    titel: 'Radfahrerin unter dem Auto – von der Straße in den Schockraum',
    grund: 'Frau K., 42 Jahre, wurde als Radfahrerin von einem Auto erfasst. Sie sind mit dem Notarzteinsatzfahrzeug vor Ort.',
    anamnese: 'Die Polizei sichert die Straße, es gibt nur eine Verletzte. „Hallo, ich bin Notarzt. Bitte halten Sie den Kopf ruhig. Was ist passiert?“ – „Ein Auto … ich bekomme keine Luft.“ „Wo tut es weh?“ – rechte Brust und linkes Bein. „Allergien?“ – keine. „Nehmen Sie Blutverdünner?“ – nein. „Wann haben Sie zuletzt gegessen?“ – vor einer Stunde. „Sind Sie schwanger?“ – nein. Ein Zeuge sagt, sie sei mehrere Meter weit geschleudert worden, einen Helm habe sie getragen.',
    befunde: 'c: Aus einer tiefen Wunde über dem linken Knie spritzt hellrotes Blut; Druck und Verband reichen nicht. A: spricht, Atemweg frei. B: Atemfrequenz 34/min, SpO₂ 84 %, rechts kein Atemgeräusch und lauter Klopfschall, Halsvenen gestaut. C: Puls 138/min, RR 78/50 mmHg, Haut kalt. D: GCS 14 (leicht verwirrt), Pupillen gleich und reagieren, Blutzucker 118 mg/dl. E: Becken nicht schmerzhaft, Temperatur 35,4 °C.',
    diagnostik: 'Nach Entlastung: Atemgeräusch rechts wieder da, SpO₂ 95 %, RR 92/60 mmHg. Schockraum: BGA mit Laktat 4,6 mmol/l, Base Excess −7, Hb 10,9 g/dl, ionisiertes Kalzium 1,0 mmol/l. eFAST: keine freie Flüssigkeit im Bauch, Herzbeutel frei, rechts Rest-Pneumothorax. Ganzkörper-CT: Schädel und Halswirbelsäule unauffällig, Rippenbrüche 4–7 rechts, Drainage liegt gut, Verletzung einer Oberschenkelarterie links oberhalb des Knies, kein Knochenbruch.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 42 Jahre, vorstellen, die als Radfahrerin von einem Auto erfasst wurde. Am Unfallort fanden sich eine spritzende Blutung am linken Oberschenkel und ein Spannungspneumothorax rechts mit einem Blutdruck von 78 zu 50. Die Blutung wurde um 16:05 Uhr mit einem Tourniquet gestoppt, der Pneumothorax sofort entlastet, danach stabilisierte sich der Kreislauf. Sie erhielt 1 g Tranexamsäure. Das eFAST zeigt keine freie Flüssigkeit im Bauch, im CT finden sich Rippenbrüche rechts und eine Arterienverletzung am linken Oberschenkel. Vorerkrankungen, Allergien und Blutverdünner sind nicht bekannt. Es handelt sich um ein Polytrauma mit hämorrhagischem Schock. Ich schlage die sofortige gefäßchirurgische Versorgung und danach die Überwachung auf der Intensivstation vor.',
      diagnose: 'Polytrauma mit Spannungspneumothorax rechts, Rippenserienfraktur und arterieller Blutung am linken Oberschenkel mit hämorrhagischem Schock.',
      ddx: 'Herzbeuteltamponade (Atemgeräusch fehlte einseitig, Herzbeutel im eFAST frei); Blutung in den Bauch (eFAST und CT ohne freie Flüssigkeit); Beckenringfraktur (kein Schmerz, CT unauffällig); schweres Schädel-Hirn-Trauma (GCS 14, CT unauffällig; die Verwirrtheit kam von Hypoxie und Schock).',
      vorgehen: 'Reihenfolge nach cABCDE: Zuerst Tourniquet, denn die spritzende Blutung tötet in Minuten. Dann A: Sie spricht, also ist der Atemweg frei. Bei B finden Sie den Spannungspneumothorax und entlasten sofort ohne Röntgen, weil die Luft das Herz abdrückt. Nicht zuerst intubieren: Überdruck würde den Spannungspneumothorax verschlimmern. Danach zwei Zugänge, Tranexamsäure, Decke und Schmerzmittel. Strategie „Treat and Run“: Voranmeldung im Traumazentrum mit Verletzungen, Kreislauf und Ankunftszeit. Im Schockraum übergibt der Notarzt einmal an alle. Weil sie nun stabilisierbar ist, folgt das CT vor der Operation. Dokumentiert werden Uhrzeiten von Tourniquet, Entlastung und Tranexamsäure sowie die GCS. Oberärzte der Unfallchirurgie, Anästhesie und Gefäßchirurgie sind seit der Voranmeldung informiert.',
      therapie: 'Tourniquet links, Entlastung und Thoraxdrainage rechts, Sauerstoff, Esketamin in kleinen Dosen. 500 ml gewärmte balancierte Lösung, dann Erythrozyten und Plasma statt weiterer Kristalloide, Fibrinogen 3 g, Kalzium. Zielblutdruck bis zur Naht der Arterie etwa 80 mmHg systolisch; das ist hier erlaubt, weil kein schweres Schädel-Hirn-Trauma vorliegt. Im OP wird die Arterie rekonstruiert und das Tourniquet geöffnet. Danach Intensivstation: Unterschenkel auf Kompartmentsyndrom prüfen, Laktat verfolgen, wärmen, Tetanusschutz klären, Schmerztherapie für die Rippen. Am nächsten Tag folgt die erneute Untersuchung von Kopf bis Fuß. Ein übersehener Fingerbruch wird dabei gefunden und geschient.'
    }
  }
});
