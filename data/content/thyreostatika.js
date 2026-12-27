STUDY_CONTENT.add({
  units: ['thyreostatika'],
  title: 'Thyreostatika',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'ETA-Leitlinie Management der Basedow-Hyperthyreose (European Thyroid Association 2018)',
    'Rote-Hand-Brief Carbimazol/Thiamazol: akute Pankreatitis und verstärkte Empfehlungen zur Kontrazeption (BfArM 2019)',
    'ETA/BTA-Konsensus Management der thyreotoxischen Krise (European Thyroid Journal 2026)',
    'Fachinformationen Thiamazol (Stand 2019), Natriumperchlorat (Stand 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 550', 'Last Minute Pharmakologie S. 112–113, 115', 'Medikamentenprofile S. 36', 'Lehrbuch KP Medizin S. 206–207', 'Innere Medizin in Frage und Antwort S. 89'],
  lecture: [
    { h: '1. Einführung', html: `<p>Eine junge Frau nimmt seit fünf Wochen Thiamazol. Am Telefon sagt sie: „Ich habe nur Halsweh und Fieber.“ Warum müssen Sie jetzt hellwach sein?</p>
<ul><li><b>Thyreostatika</b> bremsen die Schilddrüse. Man braucht sie bei einer Überfunktion (Hyperthyreose).</li>
<li><b>Warum wichtig?</b> Sie wirken gut, aber langsam. Und sie können selten die Abwehrzellen auslöschen: Agranulozytose.</li>
<li><b>Hier geht es um die Medikamente.</b> Ursachen, Untersuchung und Diagnose der Krankheit stehen im Thema „Hyperthyreose“.</li></ul>
<p class="kt"><b>Merke:</b> Fieber oder Halsschmerz unter Thiamazol ist bis zum Beweis des Gegenteils eine Agranulozytose. Mittel stoppen, noch heute Blutbild.</p>` },
    { h: '2. Grundlagen', html: `<p>Die Schilddrüse baut Hormon in vier Schritten. Jedes Mittel trifft einen davon:</p>
<table><tr><th>Schritt</th><th>Was passiert?</th><th>Wer bremst?</th></tr>
<tr><td><b>1. Aufnahme</b></td><td>Der Natrium-Jodid-Symporter holt Jodid in die Zelle</td><td>Perchlorat</td></tr>
<tr><td><b>2. Einbau</b></td><td>Die Thyreoperoxidase baut Jod ein und koppelt die Bausteine</td><td>Thiamazol, Carbimazol, Propylthiouracil (PTU)</td></tr>
<tr><td><b>3. Freisetzung</b></td><td>Fertiges T4 und T3 gelangen ins Blut</td><td>Lithium, kurzzeitig sehr viel Jod</td></tr>
<tr><td><b>4. Umwandlung</b></td><td>T4 wird im Gewebe zum aktiven T3</td><td>PTU, Propranolol, Glucocorticoide</td></tr></table>
<p class="kt"><b>Merke:</b> Perchlorat sperrt die Tür für Jod. Thiamazol stoppt die Fabrik. Propranolol lindert vor allem die Folgen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<ul><li><b>Warum wirkt Thiamazol so spät?</b> Es stoppt nur die Neubildung. Der Vorrat in der Drüse reicht für Wochen und läuft weiter aus.</li>
<li><b>Warum hilft es nicht bei jeder Überfunktion?</b> Bei einer Entzündung zerfällt die Drüse und verliert fertiges Hormon. Da gibt es keine Neubildung zu stoppen.</li>
<li><b>Warum wirkt es nach Kontrastmittel schlechter?</b> Viel Jod füllt den Vorrat und schwächt den Bremseffekt.</li>
<li><b>Warum kann der Kropf wachsen?</b> Zu viel Thiamazol → zu wenig Hormon → TSH steigt → TSH ist ein Wachstumsreiz.</li>
<li><b>Warum reicht eine Tablette am Tag?</b> Thiamazol verschwindet nach Stunden aus dem Blut, sammelt sich aber in der Schilddrüse. PTU wirkt kürzer, daher dreimal täglich.</li></ul>
<p class="kt"><b>Merke:</b> Thiamazol wirkt erst nach 1–2 Wochen, weil der Hormonvorrat bleibt. Bis dahin hilft Propranolol gegen Herzrasen und Zittern.</p>` },
    { h: '4. Klinik', html: `<p>Achten Sie auf drei Bilder: noch zu viel Hormon, zu wenig Hormon oder eine Nebenwirkung.</p>
<table><tr><th>Beschwerde</th><th>Woran denken?</th></tr>
<tr><td>Fieber, Halsschmerz, wunde Stellen im Mund</td><td><b>Agranulozytose</b>, in 0,3–0,6 % der Fälle, meist in den ersten drei Monaten</td></tr>
<tr><td>Gelbsucht, dunkler Urin, Juckreiz am ganzen Körper</td><td>Leberschaden: Gallestau unter Thiamazol, Zelluntergang unter PTU</td></tr>
<tr><td>Gürtelförmiger Oberbauchschmerz</td><td>Akute Pankreatitis unter Thiamazol oder Carbimazol</td></tr>
<tr><td>Juckender Ausschlag, Gelenkschmerz</td><td>Allergie, häufig und meist mild</td></tr>
<tr><td>Blutiger Husten oder blutiger Urin</td><td>Gefäßentzündung (Vaskulitis), vor allem unter PTU</td></tr>
<tr><td>Frieren, Müdigkeit, Gewichtszunahme, Kropf wächst</td><td>Dosis zu hoch</td></tr></table>
<p class="kt"><b>Merke:</b> Vier gefährliche Nebenwirkungen: Agranulozytose, Leberschaden, Pankreatitis, Vaskulitis. Bei jedem Verdacht zuerst das Mittel stoppen.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Haben Sie Fieber, Halsschmerzen oder wunde Stellen im Mund?“</td><td>Agranulozytose, bei jedem Kontakt fragen</td></tr>
<tr><td>„Seit wann nehmen Sie das Mittel, und wie viel?“</td><td>Zeitfenster und Dosis</td></tr>
<tr><td>„Haben Sie so ein Mittel schon einmal schlecht vertragen?“</td><td>Frühere Agranulozytose oder Pankreatitis verbietet es</td></tr>
<tr><td>„Hatten Sie kürzlich ein CT mit Kontrastmittel? Nehmen Sie Amiodaron?“</td><td>Jod: Auslöser, und die Tabletten wirken schwächer</td></tr>
<tr><td>„Sind Sie schwanger, oder wünschen Sie sich ein Kind? Wie verhüten Sie?“</td><td>Fehlbildungen im ersten Drittel</td></tr>
<tr><td>„Nehmen Sie Blutverdünner?“</td><td>Mit der Normalisierung sinkt die Wirkung von Phenprocoumon</td></tr></table>
<p class="kt"><b>Merke:</b> Vor der ersten Tablette klären: Kinderwunsch, Leberkrankheit, frühere Reaktion auf Thyreostatika.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>Bei jeder Kontrolle geht es um Wirkung und Nebenwirkung:</p>
<ol><li><b>Puls und Blutdruck:</b> Sinkt der Ruhepuls, wirkt die Behandlung. Unter 50/min den Betablocker reduzieren.</li>
<li><b>Temperatur</b> im Ohr messen. Bei Verdacht auf Agranulozytose nicht rektal: Kleine Verletzungen lassen Keime ins Blut.</li>
<li><b>Mund und Rachen</b> mit Lampe und Spatel: Geschwüre, Beläge? Eiter kann fehlen, weil die Zellen dafür fehlen.</li>
<li><b>Haut und Augen:</b> Gelbfärbung, Ausschlag.</li>
<li><b>Hals:</b> Schlucken lassen und tasten. Ist die Drüse gewachsen, die Dosis prüfen.</li></ol>
<p class="kt"><b>Merke:</b> Bei Agranulozytose fehlt der Eiter. Ein fast unauffälliger Rachen mit Fieber schließt eine schwere Infektion nicht aus.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Wann?</th><th>Was?</th><th>Warum?</th></tr>
<tr><td><b>Vor Beginn</b></td><td>TSH, fT4, fT3, Differentialblutbild, Leberwerte, Schwangerschaftstest</td><td>Ohne Ausgangswert ist später unklar, ob das Mittel schuld ist</td></tr>
<tr><td><b>Nach 3–4 Wochen</b></td><td>fT4, fT3</td><td>Dosis senken, sobald sie normal werden</td></tr>
<tr><td><b>Danach</b></td><td>anfangs alle 4–6 Wochen, später alle 2–3 Monate; auch TSH</td><td>Unterfunktion vermeiden</td></tr>
<tr><td><b>Bei Fieber</b></td><td>sofort Differentialblutbild</td><td>Neutrophile unter 500/µl beweisen die Agranulozytose</td></tr></table>
<ul><li><b>TSH täuscht am Anfang:</b> Es bleibt oft Monate niedrig, obwohl fT4 schon normal ist. Nicht deshalb die Dosis erhöhen.</li>
<li><b>Leberwerte</b> können schon durch die Überfunktion leicht erhöht sein. Über dem 3-Fachen der Norm: Mittel absetzen und abklären.</li>
<li><b>Blutbild-Routine:</b> Ein normaler Wert schützt nicht, denn die Zellen verschwinden innerhalb von Tagen. Die Aufklärung schützt.</li></ul>
<p class="kt"><b>Merke:</b> Am Anfang nach fT4 und fT3 dosieren, nicht nach TSH. Bei Fieber zählt nur das Differentialblutbild vom selben Tag.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Welches Mittel wann? Diese Tabelle trennt die Gruppen:</p>
<table class="mix"><tr><th>Mittel</th><th>Unterscheidendes Merkmal</th><th>Typischer Einsatz</th></tr>
<tr><td><b>Thiamazol</b></td><td>Stark, 1× täglich, im ersten Drittel der Schwangerschaft gefährlich</td><td>Erste Wahl</td></tr>
<tr><td><b>Carbimazol</b></td><td>Wird im Körper zu Thiamazol; 15 mg entsprechen etwa 10 mg Thiamazol</td><td>Alternative, gleiche Risiken</td></tr>
<tr><td><b>PTU</b></td><td>Bremst zusätzlich T4 → T3; Leberversagen möglich</td><td>Kinderwunsch, erstes Drittel</td></tr>
<tr><td><b>Perchlorat</b></td><td>Sperrt die Jodaufnahme, wirkt rasch</td><td>Vor Jodkontrastmittel, nach Jodbelastung</td></tr>
<tr><td><b>Propranolol</b></td><td><b>Kein</b> Thyreostatikum, wirkt sofort auf Beschwerden</td><td>Überbrückung</td></tr>
<tr><td><b>Prednisolon</b></td><td>Bremst Entzündung und Umwandlung</td><td>Thyreoiditis, Amiodaron Typ 2</td></tr>
<tr><td><b>Levothyroxin</b></td><td>Das Gegenteil: ersetzt Hormon</td><td>Unterfunktion</td></tr></table>
<p class="kt"><b>Merke:</b> Überproduktion → Thiamazol. Jodflut → Perchlorat dazu. Zerfall der Drüse → Prednisolon statt Thiamazol.</p>` },
    { h: '9. Therapie', html: `<table><tr><th>Mittel</th><th>Dosis</th><th>Beachten</th></tr>
<tr><td><b>Thiamazol</b></td><td>Beginn 10–30 mg 1×/Tag, schwer bis 40 mg; später 2,5–10 mg</td><td>So niedrig wie möglich: Risiko steigt mit der Dosis</td></tr>
<tr><td><b>PTU</b></td><td>3 × 50–100 mg/Tag</td><td>Leberwerte kontrollieren</td></tr>
<tr><td><b>Propranolol</b></td><td>20–40 mg alle 6–8 Stunden</td><td>Nicht bei Asthma</td></tr>
<tr><td><b>Perchlorat vor Kontrastmittel</b></td><td>30 Tropfen 2–4 Stunden vorher und nochmals danach, dann 3 × 15–20 Tropfen für 7–14 Tage</td><td>1 Tropfen = 20 mg (deutsches Präparat); nicht bei Struma hinter dem Brustbein</td></tr></table>
<p><b>Dauer nach Ursache:</b></p>
<ul><li><b>Morbus Basedow:</b> 12–18 Monate, dann Auslassversuch. Die Autoimmunkrankheit kann zur Ruhe kommen.</li>
<li><b>Autonomie:</b> nur bis zur normalen Funktion, dann Radiojod oder Operation. Der Knoten heilt nicht.</li>
<li><b>Vor einer Operation:</b> meist 3–4 Wochen, damit keine Krise ausgelöst wird.</li>
<li><b>Um die Radiojodtherapie:</b> Thiamazol pausiert die Nuklearmedizin meist einige Tage. Danach überbrückt es, bis die Strahlung wirkt. Perchlorat ist vorher falsch: Es sperrt auch das Radiojod aus.</li></ul>
<p><b>Nicht geben bei:</b> früherer Agranulozytose oder Pankreatitis durch das Mittel, niedrigen Granulozyten, Gallestau vor Beginn.</p>
<p><b>Schwangerschaft:</b> Im ersten Drittel PTU, ab etwa Woche 16 Wechsel auf Thiamazol erwägen. Niedrigste Dosis und nie Levothyroxin dazu, denn es erreicht das Kind kaum.</p>
<p><b>Stillen</b> ist unter niedriger Dosis möglich (Thiamazol laut Fachinformation bis 10 mg/Tag); Schilddrüse des Kindes kontrollieren.</p>
<p class="kt"><b>Merke:</b> Basedow: 12–18 Monate behandeln. Autonomie: Thiamazol nur als Brücke zu Radiojod oder Operation.</p>
<p class="kt"><b>Merke:</b> Erstes Schwangerschaftsdrittel = PTU. Niedrigste Dosis, keine Kombination mit Levothyroxin, nie Radiojod.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Blut abnehmen, dann erst die erste Tablette.</b> Sonst fehlen die Ausgangswerte.</li>
<li><b>Aufklären und dokumentieren:</b> Agranulozytose, Leber, Pankreatitis, Verhütung. Merkblatt mitgeben, Uhrzeit und Inhalt in die Akte.</li>
<li><b>Anordnen:</b> „Thiamazol 20 mg 1–0–0, Propranolol 40 mg 1–1–1, bei Puls unter 55 nicht geben.“</li>
<li><b>Andere Mittel prüfen:</b> Sobald sich der Stoffwechsel beruhigt, werden Digoxin und Betablocker langsamer abgebaut. Die INR unter Phenprocoumon öfter messen.</li>
<li><b>Arztbrief:</b> Ursache, Dosis, Kontrolle von fT4 und fT3 in 3–4 Wochen, geplantes Ende, Warnzeichen.</li></ol>
<p><b>Patientengerecht:</b> „Das Mittel bremst Ihre Schilddrüse. Sehr selten fehlen dadurch Abwehrzellen. Bei Fieber, Halsweh oder wundem Mund: keine Tablette mehr, noch am selben Tag Blut abnehmen lassen, auch am Wochenende.“</p>
<p><b>Perchlorat in Milligramm verordnen:</b> Importierte Tropfen können eine andere Tropfenzahl pro Milliliter haben. Das hat schon zu Fehldosierungen geführt.</p>
<p><b>Oberarzt sofort</b> bei Neutrophilen unter 1.000/µl, Fieber, Gelbsucht oder Verdacht auf Krise.</p>
<p class="kt"><b>Merke:</b> Die dokumentierte Aufklärung über Fieber und Halsschmerz ist Pflicht. Sie rettet mehr Leben als das Routine-Blutbild.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<p><b>Agranulozytose mit Fieber</b> ist ein Notfall wie eine Sepsis:</p>
<ol><li><b>Thiamazol stoppen,</b> nie wieder ein Thionamid geben. PTU und Carbimazol können dasselbe auslösen.</li>
<li><b>Blutkulturen</b> (zwei Paar), Laktat, Differentialblutbild.</li>
<li><b>Antibiotikum innerhalb einer Stunde,</b> zum Beispiel Piperacillin/Tazobactam 4,5 g i.v. alle 6–8 Stunden. Nicht auf Erreger warten.</li>
<li><b>Einzelzimmer,</b> Händedesinfektion, Mundschutz für Besucher: Schutz des Patienten vor uns.</li>
<li><b>Filgrastim (G-CSF)</b> 5 µg/kg s.c. täglich erwägen, mit der Hämatologie. Die Zellen kommen meist nach 1–2 Wochen zurück.</li>
<li><b>Schilddrüse nicht vergessen:</b> Propranolol weiter, Endokrinologie rufen, Operation oder Radiojod planen.</li></ol>
<p><b>Thyreotoxische Krise:</b> Fieber, Puls oft über 140/min und Verwirrtheit. Auf die Intensivstation: Thiamazol 80 mg i.v., Propranolol, Hydrocortison, Kühlung, Volumen. Bei Jodbelastung Perchlorat dazu.</p>
<p>Auslöser ist manchmal das <b>eigenmächtige Absetzen</b> des Thyreostatikums.</p>
<p class="kt"><b>Merke:</b> Agranulozytose und Fieber: absetzen, Blutkulturen, Breitbandantibiotikum in einer Stunde, Einzelzimmer. Kein Wechsel auf ein anderes Thionamid.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Angriffspunkt → verzögerte Wirkung → Indikation und Dauer → Agranulozytose mit Aufklärung → Schwangerschaft → Kontrolle.</p>
<ul><li>„Darf man bei Hautausschlag wechseln?“ – Bei leichter Reaktion ist PTU unter Aufsicht möglich, nach Agranulozytose nie.</li>
<li>„TSH nach sechs Wochen noch niedrig, fT4 normal: Dosis hoch?“ – Nein, das TSH hinkt nach.</li>
<li>„Thiamazol bei schmerzhafter Schilddrüse nach Virusinfekt?“ – Nein, dort läuft nur fertiges Hormon aus.</li>
<li>„Warum Thiamazol vor der Operation?“ – Um eine Krise zu verhindern.</li></ul>
<p><b>Häufige Fehler:</b> sofortige Wirkung versprechen, Blutbildkontrolle statt Aufklärung nennen, in der Schwangerschaft gar nicht behandeln.</p>
<p class="kt"><b>Merke:</b> Drei Sätze gehören in jede Antwort: wirkt verzögert, ich kläre über Agranulozytose auf, ich frage nach Kinderwunsch.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>CT</dt><dd>Computertomographie</dd><dt>fT3 / fT4</dt><dd>freies Trijodthyronin / freies Thyroxin</dd><dt>G-CSF</dt><dd>Granulozyten-koloniestimulierender Faktor</dd><dt>INR</dt><dd>International Normalized Ratio, Gerinnungswert</dd><dt>i.v.</dt><dd>intravenös, in die Vene</dd><dt>PTU</dt><dd>Propylthiouracil</dd><dt>s.c.</dt><dd>subkutan, unter die Haut</dd><dt>TSH</dt><dd>Thyreoidea-stimulierendes Hormon</dd></dl>` }
  ],
  summary: [
    { h: 'Substanzen & Mechanismus', points: ['Thionamide: Thiamazol, Carbimazol (Prodrug von Thiamazol), Propylthiouracil (PTU)', 'Hemmen die Thyreoperoxidase → Jodisation und Kopplung↓ → Neusynthese von T3/T4↓; gespeichertes Hormon wird weiter abgegeben → Wirkung erst nach ca. 1–2 Wochen', 'PTU hemmt zusätzlich die periphere Konversion T4 → T3; Thiamazol wirkt stärker und länger (1 × täglich möglich)', 'Jodbelastung (Kontrastmittel, Amiodaron) schwächt die Wirkung der Thionamide – volles Hormonlager, viel Substrat', 'Thionamide sind plazentagängig, L-Thyroxin kaum → in der Schwangerschaft keine Kombination', 'Perchlorat (Natriumperchlorat): hemmt kompetitiv den Natrium-Jodid-Symporter → Jodaufnahme in die Schilddrüse↓, schneller Effekt', 'β-Blocker (Propranolol) nur symptomatisch (Tachykardie, Tremor), nicht thyreostatisch'] },
    { h: 'Indikationen', points: ['Morbus Basedow: Thiamazol meist 12–18 Monate, dann Auslassversuch; Rezidiv → Radiojodtherapie oder Thyreoidektomie', 'Funktionelle Autonomie/toxischer Knoten: Thiamazol bis zur Euthyreose, dann definitive Therapie (Radiojod/OP); nach Radiojod Thyreostatika noch einige Wochen weiter (verzögerter Wirkeintritt)', 'Thyreotoxische Krise: hochdosiert Thiamazol i.v. (80 mg, dann 120–240 mg in 24 Stunden, ± Perchlorat), Propranolol, Glucocorticoide, Volumen (3–4 l/d) und Kalorien, Temperatursenkung; ggf. frühe Thyreoidektomie', 'Perchlorat: Prophylaxe vor jodhaltigem Kontrastmittel bei latenter Hyperthyreose/Autonomie (meist mit Thiamazol)', 'Jodinduzierte und Amiodaron-induzierte Hyperthyreose Typ 1: Thiamazol + Perchlorat; Typ 2 (Thyreoiditis): Prednisolon'] },
    { h: 'Nebenwirkungen', points: ['Agranulozytose (selten, meist in den ersten 3 Monaten, dosisabhängig) – wichtigste NW', 'Allergische Hautreaktionen, Arthralgien, Geschmacksstörung, Thrombozytopenie; leichte Hautreaktion → Wechsel auf das andere Thionamid möglich (nicht bei Agranulozytose)', 'Cholestatische Hepatopathie (Thiamazol); schwere Leberschäden unter PTU', 'Akute Pankreatitis (Rote-Hand-Brief) → nach Pankreatitis nicht erneut geben', 'Strumawachstum durch Überdosierung (TSH↑) → Dosis an fT3/fT4 anpassen, ggf. L-Thyroxin ergänzen', 'Perchlorat: GI-Beschwerden, Exanthem, selten Agranulozytose/aplastische Anämie'] },
    { h: 'Überwachung & Aufklärung', points: ['Vor Beginn: Blutbild, Leberwerte', 'Patient aufklären: bei Fieber, Halsschmerzen, Mundschleimhautulzera sofort absetzen und Blutbild', 'fT4/fT3 alle 4–6 Wochen anfangs; TSH bleibt oft lange supprimiert', 'Agranulozytose → sofort absetzen, keine Re-Exposition mit anderem Thionamid (Kreuzreaktion), Isolation, ggf. G-CSF, Antibiose bei Fieber'] },
    { h: 'Schwangerschaft', points: ['Thiamazol/Carbimazol im 1. Trimenon teratogen (u. a. Aplasia cutis, Choanal-/Ösophagusatresie) → sichere Verhütung', 'Im 1. Trimenon PTU bevorzugt, danach ggf. Wechsel auf Thiamazol (Hepatotoxizität von PTU)', 'Niedrigste wirksame Dosis, fT4 im oberen Normbereich anstreben; keine „Block-and-Replace“-Therapie', 'Radiojod in der Schwangerschaft kontraindiziert'] },
    { h: 'Prüfungsfallen', points: ['Thyreostatika wirken nicht sofort – in der Krise zusätzlich β-Blocker, Glucocorticoide, ggf. Plasmapherese/OP', 'Jod (Kontrastmittel) bei unerkannter Autonomie kann eine thyreotoxische Krise auslösen → vor KM TSH bestimmen', 'Carbimazol wird zu Thiamazol umgewandelt (gleiche Nebenwirkungen)', 'Lithium hemmt die Hormonfreisetzung – kein Standard-Thyreostatikum, Reserve in der Krise nach Jodkontamination (wenn Thionamide nicht reichen oder nicht vertragen werden)'] }
  ],
  updates: [
    { text: 'Quelle nennt als Nebenwirkung nur „reversible Knochenmarksuppression“. Prüfungsrelevant ist ausdrücklich die Agranulozytose mit Pflicht zur Aufklärung (Fieber/Halsschmerzen → Blutbild); außerdem akute Pankreatitis.', ref: 'Rote-Hand-Brief Carbimazol/Thiamazol (2019); Fachinformation' },
    { text: 'Quelle beschreibt Perchlorat mit „vielen häufigen Nebenwirkungen“ als Thyreostatikum; heute vor allem zur Blockade vor Jodexposition und bei jodinduzierter Hyperthyreose genutzt, nicht als Dauertherapie.', ref: 'Fachinformation Natriumperchlorat' },
    { text: 'Quellen dosieren Thiamazol in der thyreotoxischen Krise mit 4 × 40–80 mg/d. Aktuell: 80 mg i.v. zu Beginn, dann 120–240 mg in 24 Stunden. Sehr hohe Dosen schädigen häufiger das Knochenmark und bleiben der Krise vorbehalten.', ref: 'ETA/BTA-Konsensus 2026; Fachinformation Thiamazol' },
    { text: 'Quelle verlangt Blutbildkontrollen als Schutz vor Agranulozytose. Sie sind verbreitet, erkennen den plötzlichen Abfall aber oft nicht. Entscheidend sind die Aufklärung und das sofortige Blutbild bei Fieber oder Halsschmerz.', ref: 'Fachinformation Thiamazol; ETA 2018' },
    { text: 'Perchlorat vor Kontrastmittel: Quelle nennt 3 × 20 Tropfen für 14 Tage. Die aktuelle Fachinformation beginnt mit 30 Tropfen 2–4 Stunden vorher und nochmals danach, dann 3 × 15–20 Tropfen für 7–14 Tage.', ref: 'Fachinformation Natriumperchlorat 2025' },
    { text: 'Importierte Perchlorat-Tropfen aus Österreich enthalten pro Tropfen weniger Wirkstoff (21 statt 15 Tropfen je Milliliter). Deshalb die Dosis in Milligramm verordnen.', ref: 'Rote-Hand-Brief Irenat 2024' },
    { text: 'Quelle empfiehlt bei Allergie auf Thiamazol den Wechsel auf Propylthiouracil. Das gilt nur für leichte Hautreaktionen und unter Kontrolle der Leberwerte, nie nach Agranulozytose.', ref: 'ETA 2018' }
  ],
  fall: {
    titel: '„Nur eine Halsentzündung“ – Fieber unter Thiamazol',
    grund: 'Frau K., 34 Jahre, kommt am Sonntag in die Notaufnahme, weil sie seit gestern Fieber und so starke Halsschmerzen hat, dass sie kaum schlucken kann.',
    anamnese: 'Triage: Fieber und schlechter Allgemeinzustand, darum dringlich. „Seit wann haben Sie Fieber? Hatten Sie Schüttelfrost?“ – Seit gestern, einmal Schüttelfrost. „Welche Medikamente nehmen Sie regelmäßig?“ – „Nur etwas für die Schilddrüse.“ „Können Sie mir die Packung zeigen?“ – Thiamazol 20 mg täglich, seit sechs Wochen, wegen Morbus Basedow. „Hat man mit Ihnen über Fieber unter diesem Mittel gesprochen?“ – Daran erinnert sie sich nicht. „Haben Sie Metamizol genommen oder neue Mittel?“ – Nein, nur Ibuprofen. „Husten, Brennen beim Wasserlassen, Durchfall?“ – Nein. „Könnten Sie schwanger sein?“ – Nein. „Sind Sie gegen Antibiotika allergisch?“ – Nein.',
    befunde: 'Temperatur 39,4 °C (Ohr), Puls 118/min regelmäßig, RR 112/68 mmHg, Atemfrequenz 20/min, SpO₂ 98 %. Wach, voll orientiert, blass. Rachen stark gerötet, zwei schmerzhafte Geschwüre an den Gaumenmandeln, kein Eiter. Halslymphknoten druckschmerzhaft. Schilddrüse diffus vergrößert, nicht schmerzhaft. Lunge, Bauch und Haut unauffällig, kein Meningismus. Bewusst keine rektale Untersuchung und Messung.',
    diagnostik: 'Labor nach 40 Minuten: Leukozyten 1,1/nl (1.100/µl), Neutrophile 80/µl, Hämoglobin 12,9 g/dl, Thrombozyten 240/nl. CRP 186 mg/l, Laktat 1,4 mmol/l, Kreatinin und Leberwerte normal. TSH unter 0,01 mU/l, fT4 27 pmol/l (12–22), vor sechs Wochen 48. Schwangerschaftstest negativ. Zwei Paar Blutkulturen, Rachenabstrich und Urinkultur abgenommen. Röntgen-Thorax ohne Infiltrat. EKG: Sinustachykardie.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 34 Jahre, vorstellen, die sich mit seit gestern bestehendem Fieber bis 39,4 Grad und starken Halsschmerzen vorgestellt hat. Sie nimmt seit sechs Wochen Thiamazol 20 mg wegen eines Morbus Basedow. Der Rachen zeigt Geschwüre ohne Eiter. Im Blutbild finden sich 1.100 Leukozyten und nur 80 Neutrophile pro Mikroliter, Hämoglobin und Thrombozyten sind normal. Ich gehe von einer Agranulozytose durch Thiamazol mit fieberhafter Infektion aus. Thiamazol ist abgesetzt, die Blutkulturen sind entnommen und Piperacillin/Tazobactam läuft. Sie liegt im Einzelzimmer; Hämatologie und Endokrinologie sind angefragt.',
      diagnose: 'Agranulozytose durch Thiamazol mit neutropenischem Fieber bei Tonsillopharyngitis; Morbus Basedow mit noch leichter Hyperthyreose',
      ddx: 'Eitrige Streptokokken-Angina (Leukozyten hoch, Eiterbeläge); Pfeiffer-Drüsenfieber (atypische Lymphozyten, Milz groß); akute Leukämie (meist auch Anämie und niedrige Thrombozyten, Blasten im Ausstrich); thyreotoxische Krise (Fieber und Tachykardie, aber hier klares Bewusstsein und fT4 deutlich gesunken); Agranulozytose durch Metamizol (nicht eingenommen).',
      vorgehen: 'Schritt 1: ABCDE und Vitalwerte, weil Fieber ohne Abwehrzellen in Stunden zur Sepsis werden kann. Schritt 2: Thiamazol sofort stoppen, schon vor dem Laborergebnis. Schritt 3: Differentialblutbild als Notfall anfordern und im Labor anrufen; ein kleines Blutbild zeigt die Neutrophilen nicht. Schritt 4: Blutkulturen vor dem Antibiotikum, aber ohne Zeitverlust. Schritt 5: Erste Dosis innerhalb einer Stunde. Schritt 6: Oberarzt sofort informieren: „Neutrophile 80, Fieber 39,4, Verdacht auf Thiamazol.“ Schritt 7: Einzelzimmer mit Schutzmaßnahmen, keine Zäpfchen und keine Injektion in den Muskel. Dokumentiert werden Beginn und Dosis von Thiamazol, Zeitpunkt des Absetzens, Uhrzeit von Kultur und Antibiotikum.',
      therapie: 'Piperacillin/Tazobactam 4,5 g i.v. alle 6 Stunden, Infusion, Paracetamol, Mundspülungen. Filgrastim 5 µg/kg s.c. täglich nach Rücksprache mit der Hämatologie; es kann die Erholung verkürzen, die Belege sind begrenzt. Propranolol 40 mg dreimal täglich gegen das Herzrasen. Täglich Differentialblutbild, Vitalwerte mindestens alle vier Stunden: Blutdruckabfall oder Verwirrtheit bedeuten Intensivstation. Verlauf: fieberfrei am dritten Tag, Neutrophile am achten Tag 1.900/µl. Weil Thiamazol, Carbimazol und Propylthiouracil nun verboten sind, planen Endokrinologie, Chirurgie und Nuklearmedizin die endgültige Behandlung: Operation oder Radiojod. Die Patientin bekommt einen Allergiepass und hört: „Dieses Mittel und seine Verwandten dürfen Sie nie wieder nehmen. Zeigen Sie den Pass bei jedem Arzt.“ Die Nebenwirkung wird der Arzneimittelkommission gemeldet, der Arztbrief nennt das Verbot an erster Stelle.'
    }
  },
  notes: {
    'Thionamide': 'Gruppe schwefelhaltiger Mittel (Thiamazol, Carbimazol, PTU), die die Bildung von Schilddrüsenhormon stoppen.',
    'Thyreoperoxidase': 'Enzym der Schilddrüse, das Jod in die Vorstufe einbaut und die Bausteine zu T3 und T4 verbindet. Antikörper dagegen (TPO-AK) findet man bei Hashimoto.',
    'Jodisation und Kopplung': 'Jodisation: Jod wird an Tyrosin gebunden. Kopplung: Zwei solche Bausteine werden zu T3 oder T4 verbunden.',
    'gespeichertes Hormon': 'Die Schilddrüse hat einen Vorrat für Wochen. Thiamazol stoppt nur den Nachschub, darum bleibt der Patient zuerst noch hyperthyreot und braucht einen Betablocker.',
    'periphere Konversion': 'Umwandlung von T4 in das aktive T3 außerhalb der Schilddrüse, vor allem in Leber und Niere.',
    'plazentagängig': 'Der Stoff geht durch den Mutterkuchen zum Kind. Thionamide bremsen dann auch dessen Schilddrüse; L-Thyroxin der Mutter gleicht das beim Kind nicht aus.',
    'Natrium-Jodid-Symporter': 'Transporter, der Jod in die Schilddrüsenzelle bringt. Perchlorat besetzt ihn wie ein falscher Schlüssel, es kommt kein Jod mehr hinein.',
    'Morbus Basedow': 'Autoimmunkrankheit: Antikörper (TRAK) treiben die Schilddrüse ständig an. Typisch: Struma, Herzrasen und hervortretende Augen (Merseburger Trias).',
    'Auslassversuch': 'Man setzt das Mittel nach 12–18 Monaten ab und beobachtet. Bei etwa der Hälfte kommt die Krankheit wieder. Sind die Antikörper noch hoch, ist ein Rückfall wahrscheinlich.',
    'Radiojodtherapie': 'Radioaktives Jod-131 als Kapsel zerstört Schilddrüsengewebe von innen. In Deutschland bleibt der Patient aus Strahlenschutzgründen mindestens 48 Stunden auf einer Spezialstation.',
    'Funktionelle Autonomie': 'Teile der Schilddrüse bilden Hormon ohne Steuerung durch TSH, oft als „heißer Knoten“. Sie heilt nicht unter Tabletten, darum am Ende Radiojod oder Operation.',
    'Euthyreose': 'Normale Schilddrüsenfunktion. Vor Operation oder Radiojod nötig, sonst kann eine Krise ausgelöst werden.',
    'Thyreotoxische Krise': 'Lebensgefährliche Entgleisung der Überfunktion: Fieber, Puls oft > 140, Unruhe bis Koma. Schon bei Verdacht behandeln und auf die Intensivstation, nicht auf Laborwerte warten.',
    'latenter Hyperthyreose': 'TSH niedrig, aber fT3 und fT4 noch normal. Der Patient merkt oft nichts. Jodhaltiges Kontrastmittel kann sie in eine echte Überfunktion verwandeln.',
    'Agranulozytose': 'Die Abwehrzellen (Neutrophile < 500/µl) fehlen plötzlich. Routinekontrollen fangen das kaum auf, weil es sehr schnell geht. Darum ist die Aufklärung über Fieber und Halsschmerz so wichtig.',
    'Cholestatische Hepatopathie': 'Leberschaden mit Gallestau: Gelbsucht, Juckreiz, dunkler Urin, alkalische Phosphatase und GGT hoch.',
    'Strumawachstum durch Überdosierung': 'Zu viel Thiamazol macht eine Unterfunktion. Die Hypophyse antwortet mit viel TSH, und TSH lässt die Schilddrüse wachsen.',
    'supprimiert': 'Unterdrückt, also kaum messbar. Die Hypophyse braucht Wochen bis Monate, um sich zu erholen. Darum am Anfang nach fT3/fT4 dosieren und nicht nach TSH.',
    'keine Re-Exposition': 'Das Mittel oder ein verwandtes nie wieder geben. In den Allergiepass eintragen und im Arztbrief deutlich vermerken.',
    'Aplasia cutis': 'Angeborener Hautdefekt, meist an der Kopfhaut des Neugeborenen. Typische Fehlbildung nach Thiamazol in der Frühschwangerschaft.',
    'Choanal-/Ösophagusatresie': 'Verschluss der hinteren Nasenöffnung bzw. der Speiseröhre beim Neugeborenen. Folge: Atemnot beim Trinken oder Schaum vor dem Mund.',
    'Block-and-Replace': 'Hoch dosiertes Thyreostatikum plus L-Thyroxin. In der Schwangerschaft falsch: Das Thyreostatikum erreicht das Kind, das L-Thyroxin kaum.',
    'Plasmapherese': 'Das Blutplasma wird maschinell ausgetauscht. Damit entfernt man in der Krise Hormone rasch, wenn Medikamente nicht reichen.',
    'Prednisolon': 'Kortison. Bei Typ 2 ist die Schilddrüse entzündet und verliert fertiges Hormon; Kortison bremst die Entzündung. Thiamazol hilft hier nicht, weil gar nicht zu viel neu gebildet wird.',
    'Rote-Hand-Brief': 'Offizieller Warnbrief an Ärzte und Apotheker über ein neues Arzneimittelrisiko, hier die Pankreatitis unter Thiamazol/Carbimazol.',
    'L-Thyroxin': 'Künstliches T4 als Tablette. Morgens nüchtern, mindestens 30 Minuten vor dem Frühstück, sonst wird es schlecht aufgenommen.',
    'Autonomie (meist mit Thiamazol)': 'Vor dem CT mit Kontrastmittel gibt man Perchlorat 2–4 Stunden vorher und danach für etwa 1–2 Wochen. Im Notfall-CT, z. B. bei Verdacht auf Aortendissektion, geht die Untersuchung vor.',
    'T3/T4': 'Schilddrüsenhormone: T4 ist die Speicherform, T3 die aktive. „fT3/fT4“ bedeutet freies, also wirksames Hormon.',
    'G-CSF': 'Granulozyten-koloniestimulierender Faktor (z. B. Filgrastim, s.c.). Regt das Knochenmark an, schneller neutrophile Granulozyten zu bilden. Typische Nebenwirkung: Knochenschmerzen.',
    'GI': 'Gastrointestinal = Magen und Darm betreffend.',
    'KM': 'Kontrastmittel, das Gefäße und Organe im CT sichtbar macht. Vorher fragt man nach Allergie, Nierenfunktion, Schilddrüse und Metformin, denn es enthält Jod und kann die Niere belasten.',
    'NW': 'Nebenwirkung(en): unerwünschte Wirkungen eines Medikaments bei normaler Anwendung. Über häufige und über gefährliche muss der Arzt den Patienten aufklären.',
    'OP': 'Operation. In Deutschland meint „der OP“ auch den Operationssaal. Vor jeder geplanten OP klärt man, welche Medikamente weitergegeben und welche pausiert werden.',
    'PTU': 'Propylthiouracil: Thyreostatikum, das im ersten Schwangerschaftsdrittel bevorzugt wird. Sonst nur zweite Wahl, weil es schwere Leberschäden machen kann.',
    'TSH': 'Thyreoidea-stimulierendes Hormon der Hypophyse: treibt die Schilddrüse an. Hoch bei Unterfunktion, niedrig bei Überfunktion. Es ist der erste Suchwert für die Schilddrüse.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Das Kontrastmittel dafür enthält viel Jod und kann eine Überfunktion auslösen.',
    'INR': 'International Normalized Ratio: Gerinnungswert zur Steuerung von Phenprocoumon. Hoch heißt mehr Blutungsgefahr, niedrig heißt weniger Schutz vor Thrombosen.',
    'ANCA-Vaskulitis': 'Entzündung kleiner Gefäße mit Antikörpern gegen neutrophile Granulozyten (ANCA). Betroffen sind vor allem Niere und Lunge. PTU ist ein bekannter Auslöser, auch noch nach Jahren.',
    'Differentialblutbild': 'Blutbild, das die weißen Blutkörperchen einzeln zählt: Neutrophile, Lymphozyten und andere. Das kleine Blutbild zeigt nur die Gesamtzahl und kann eine Agranulozytose übersehen lassen.',
    'Piperacillin/Tazobactam': 'Breitbandantibiotikum i.v., das auch Pseudomonas trifft. Typische erste Wahl bei Fieber ohne Neutrophile. Vorher nach Penicillinallergie fragen.',
    'Kreuzreaktion': 'Ein verwandtes Mittel löst dieselbe Reaktion aus, weil es ähnlich aufgebaut ist. Darum nach Agranulozytose kein anderes Thionamid.',
    'Phenprocoumon': 'Blutverdünner in Tablettenform (z. B. Marcumar®), der Vitamin K hemmt. Die Wirkung wird mit der INR gemessen und schwankt mit der Schilddrüsenfunktion.',
    'Lithium': 'Mittel gegen bipolare Störung, das nebenbei die Freisetzung von Schilddrüsenhormon hemmt. Nur Reserve, weil schon wenig zu viel giftig ist.',
    'Vaskulitis': 'Entzündung der Gefäßwand. Zeichen sind Hautflecken, blutiger Urin, blutiger Husten oder Gelenkschmerz.',
    'Einzelzimmer': 'Hier geht es um den Schutz des Patienten (Umkehrisolation): Hände desinfizieren, Mundschutz, keine erkälteten Besucher, keine frischen Blumen und keine rohen Speisen.',
    'Thiamazol': 'Wichtigstes Thyreostatikum in Deutschland. Es hemmt die Thyreoperoxidase und damit die Neubildung von Schilddrüsenhormon. Wirkung erst nach 1 bis 2 Wochen, gefährlichste Nebenwirkung ist die Agranulozytose.',
    'Levothyroxin': 'Künstliches T4, die Tablette gegen Unterfunktion. Nüchtern, etwa 30 Minuten vor dem Frühstück einnehmen. Nicht verwechseln: Thiamazol bremst, Levothyroxin ersetzt.',
    'Blutkulturen': 'Blut in Flaschen mit Nährlösung, um Bakterien zu züchten. Man nimmt mindestens zwei Paare (je eine Flasche mit und ohne Sauerstoff) keimarm ab, möglichst vor dem Antibiotikum. Die Therapie darf dadurch nicht warten.',
    'Neutrophile': 'Weiße Blutkörperchen, die Bakterien fressen und Eiter bilden. Unter 500/µl fehlt dieser Schutz: Schon normale Haut- und Darmkeime können eine Sepsis auslösen.',
    'Nuklearmedizin': 'Fachabteilung, die mit radioaktiven Stoffen untersucht und behandelt, z. B. Szintigrafie und Radiojodtherapie. Mit ihr spricht man ab, wann Thiamazol pausiert wird.',
    'Jodkontrastmittel': 'Jodhaltige Flüssigkeit für CT und Gefäßdarstellung. Eine Gabe enthält viel mehr Jod als der Tagesbedarf und kann bei Autonomie eine Überfunktion auslösen. Darum vor dem CT nach der Schilddrüse fragen.'
  },
  flashcards: [
    { q: 'Zielenzym von Thiamazol?', a: 'Thyreoperoxidase.' },
    { q: 'Gefährlichste Nebenwirkung der Thionamide?', a: 'Agranulozytose.' },
    { q: 'Wirkmechanismus von Perchlorat?', a: 'Hemmung der Jodidaufnahme über den Natrium-Jodid-Symporter.' },
    { q: 'Thyreostatikum im 1. Trimenon?', a: 'Propylthiouracil (Thiamazol dort teratogen).' },
    { q: 'Welches Thyreostatikum hemmt zusätzlich die T4→T3-Konversion?', a: 'Propylthiouracil.' },
    { q: 'Warum kann unter Thiamazol eine Struma wachsen?', a: 'Überdosierung → Hypothyreose → TSH↑ → Wachstumsreiz.' },
    { q: 'Therapie der Amiodaron-induzierten Hyperthyreose Typ 2?', a: 'Glucocorticoide (Prednisolon).' },
    { q: 'Prophylaxe vor jodhaltigem KM bei Autonomie?', a: 'Natriumperchlorat (± Thiamazol).' },
    { q: 'Warum wirken Thionamide nach Kontrastmittelgabe schlechter?', a: 'Die Jodbelastung füllt das Hormonlager und schwächt die Peroxidase-Hemmung ab.' },
    { q: 'Welches Thionamid wirkt stärker und länger: Thiamazol oder PTU?', a: 'Thiamazol.' },
    { q: 'Warum wirkt Thiamazol erst nach 1–2 Wochen?', a: 'Es stoppt nur die Neubildung; der Hormonvorrat der Drüse läuft weiter aus.' },
    { q: 'Neutrophilen-Grenze der Agranulozytose?', a: 'Unter 500/µl.' },
    { q: 'Wie häufig ist eine Agranulozytose unter Thiamazol, und wann tritt sie meist auf?', a: 'Etwa 0,3–0,6 %, meist in den ersten drei Monaten.' },
    { q: 'Nach welchen Werten dosieren Sie Thiamazol am Anfang?', a: 'Nach fT4 und fT3. Das TSH bleibt oft monatelang niedrig.' },
    { q: 'Agranulozytose unter Thiamazol: Darf man auf PTU wechseln?', a: 'Nein. Alle Thionamide sind dann verboten, sie können dasselbe auslösen.' },
    { q: 'Wie viel Thiamazol entsprechen 15 mg Carbimazol?', a: 'Etwa 10 mg.' },
    { q: 'Warum hilft Thiamazol nicht bei Thyreoiditis de Quervain?', a: 'Die entzündete Drüse verliert fertiges Hormon; es wird nicht zu viel neu gebildet.' },
    { q: 'Warum gibt man vor einer Radiojodtherapie kein Perchlorat?', a: 'Es sperrt die Jodaufnahme, das Radiojod käme nicht in die Schilddrüse.' },
    { q: 'Warum kein Levothyroxin zum Thyreostatikum in der Schwangerschaft?', a: 'Das Thyreostatikum erreicht das Kind, Levothyroxin kaum: Das Kind bekäme eine Unterfunktion.' },
    { q: 'Wie verändert sich die INR unter Phenprocoumon, wenn Thiamazol wirkt?', a: 'Sie sinkt eher, weil Gerinnungsfaktoren langsamer abgebaut werden. Öfter kontrollieren.' },
    { q: 'Patientin unter PTU mit blutigem Husten und blutigem Urin. Verdacht?', a: 'Medikamentös ausgelöste ANCA-Vaskulitis: PTU stoppen, Niere und ANCA prüfen.' },
    { q: 'Warum misst man bei Agranulozytose nicht rektal Fieber?', a: 'Kleine Schleimhautverletzungen lassen Keime ins Blut.' },
    { q: 'Struma hinter dem Brustbein: Welches Thyreostatikum ist verboten?', a: 'Perchlorat, denn die Drüse kann wachsen und die Luftröhre einengen.' }
  ],
  pruefung: [
    { q: 'Sie beginnen bei einer Patientin mit Morbus Basedow eine Therapie mit Thiamazol. Worüber klären Sie auf?', a: 'Ich erkläre, dass Thiamazol die Hormonbildung in der Schilddrüse hemmt und die Wirkung erst nach ein bis zwei Wochen eintritt; bis dahin lindert ein Betablocker Herzrasen und Zittern. Die wichtigste seltene Nebenwirkung ist eine Agranulozytose, meist in den ersten drei Monaten. Deshalb muss die Patientin bei Fieber, Halsschmerzen oder Mundschleimhautentzündungen das Medikament sofort absetzen und ein Blutbild machen lassen. Außerdem können Hautausschlag, Gelenkschmerzen, Leberschäden und selten eine Pankreatitis auftreten. Da Thiamazol im ersten Trimenon fruchtschädigend ist, bespreche ich eine sichere Verhütung und das Vorgehen bei Kinderwunsch.' },
    { q: 'Wie behandeln Sie eine thyreotoxische Krise?', a: 'Die thyreotoxische Krise ist ein intensivmedizinischer Notfall mit Fieber, Tachykardie oder Vorhofflimmern, Unruhe bis Koma und gastrointestinalen Symptomen. Ich behandle auf der Intensivstation mit hochdosiertem Thiamazol intravenös, bei Jodexposition zusätzlich Perchlorat. Propranolol senkt die Herzfrequenz und hemmt die periphere Konversion, Glucocorticoide behandeln eine relative Nebenniereninsuffizienz und hemmen ebenfalls die Konversion. Dazu kommen Volumen, Kühlung, Thromboseprophylaxe und die Behandlung des Auslösers, etwa einer Infektion. Spricht die Therapie nicht an, ist eine frühe Thyreoidektomie, gegebenenfalls nach Plasmapherese, zu erwägen.' },
    { q: 'Eine Patientin mit Basedow ist in der 8. SSW schwanger. Was ändern Sie?', a: 'Thiamazol und Carbimazol sind im ersten Trimenon teratogen, deshalb stelle ich auf Propylthiouracil in der niedrigsten wirksamen Dosis um. Nach dem ersten Trimenon kann wegen der Lebertoxizität von PTU wieder Thiamazol gegeben werden. Ich strebe ein fT4 im oberen Normbereich an, um eine fetale Hypothyreose zu vermeiden, und kontrolliere die Werte alle vier Wochen. Eine Radiojodtherapie ist in der Schwangerschaft kontraindiziert. Außerdem bestimme ich die TSH-Rezeptor-Antikörper, weil sie plazentagängig sind und eine fetale oder neonatale Hyperthyreose verursachen können.' },
    { q: 'Vergleichen Sie Thiamazol, Propylthiouracil und Perchlorat.', a: 'Thiamazol und Propylthiouracil sind Thionamide und hemmen die Thyreoperoxidase, also die Neubildung des Hormons. Thiamazol ist erste Wahl, weil es stärker wirkt, einmal täglich reicht und die Leber seltener schwer schädigt. Propylthiouracil hemmt zusätzlich die Umwandlung von T4 in T3; wegen möglichen Leberversagens gebe ich es vor allem bei Kinderwunsch und im ersten Schwangerschaftsdrittel. Perchlorat blockiert dagegen die Jodaufnahme. Es wirkt rasch, eignet sich aber nicht als Dauertherapie, sondern vor jodhaltigem Kontrastmittel und bei jodbedingter Überfunktion. Alle drei können selten eine Agranulozytose auslösen.' },
    { q: 'Ihre Patientin nimmt seit sechs Wochen Thiamazol 20 mg. fT4 und fT3 sind normal, das TSH ist unter 0,01. Was tun Sie?', a: 'Die freien Hormone sind normal, die Behandlung wirkt also. Das niedrige TSH erwarte ich, weil sich die Hypophyse erst nach Wochen bis Monaten erholt. Ich erhöhe die Dosis deshalb nicht, sondern senke sie schrittweise, zum Beispiel auf 10 mg. Sonst droht eine Unterfunktion mit steigendem TSH und wachsender Struma. Ich frage nach Fieber, Halsschmerzen, Ausschlag und Oberbauchschmerz und prüfe, ob der Betablocker noch nötig ist. fT4, fT3 und TSH kontrolliere ich in vier bis sechs Wochen.' },
    { q: 'Eine Patientin mit autonomem Adenom nimmt Thiamazol und fühlt sich gut. Sie fragt, wie lange sie es nehmen muss. Was antworten Sie?', a: 'Ich erkläre: „Die Tabletten bremsen den Knoten, sie heilen ihn aber nicht. Setzen wir sie ab, kommt die Überfunktion wieder.“ Deshalb nutze ich Thiamazol nur, bis die Schilddrüse normal arbeitet, und empfehle dann eine endgültige Behandlung. Möglich sind Radiojod, bei dem Strahlung den Knoten von innen zerstört, oder eine Operation, vor allem bei großer Struma oder Krebsverdacht. Vor einer Radiojodtherapie schließe ich eine Schwangerschaft aus. Lehnt sie beides ab, ist eine niedrig dosierte Dauertherapie mit regelmäßigen Kontrollen möglich. Beim Morbus Basedow wäre das anders, dort versucht man nach 12 bis 18 Monaten das Absetzen.' }
  ],
  mcqs: [
    { q: 'Ein 41-Jähriger mit Morbus Basedow nimmt seit vier Tagen Thiamazol 20 mg. Er hat weiter Herzrasen, Puls 112/min, kein Fieber. Kein Asthma. Was ist richtig?', options: ['Thiamazol wirkt nicht, auf Radiojod umstellen', 'Thiamazol auf 80 mg erhöhen', 'Propranolol ergänzen und Thiamazol weitergeben', 'Levothyroxin dazugeben'], answer: 2, explain: 'C richtig: Der Hormonvorrat läuft noch 1–2 Wochen aus, Propranolol lindert solange die Beschwerden. A falsch: Vier Tage sind zu früh für ein Urteil. B falsch: Der Vorrat verschwindet dadurch nicht schneller, aber das Risiko einer Agranulozytose steigt. D falsch: Mehr Hormon verschlimmert die Überfunktion. Merkhilfe: Fabrik gestoppt, Lager noch voll.' },
    { q: 'Eine 29-Jährige unter Thiamazol 10 mg ist in der 6. Schwangerschaftswoche. fT4 ist noch leicht erhöht. Was tun Sie?', options: ['Rasch auf Propylthiouracil in niedrigster wirksamer Dosis umstellen', 'Thiamazol weitergeben und Levothyroxin ergänzen', 'Radiojodtherapie planen', 'Dauerhaft Perchlorat geben'], answer: 0, explain: 'A richtig: Thiamazol kann im ersten Drittel Fehlbildungen auslösen, Propylthiouracil ist hier weniger riskant. B falsch: Die Kombination braucht mehr Thyreostatikum, das beim Kind eine Unterfunktion macht. C falsch: Radiojod zerstört die kindliche Schilddrüse. D falsch: Es fehlen Erfahrungen in der Schwangerschaft. Merkhilfe: PTU für den Anfang (Propyl = primäres Drittel).' },
    { q: 'Eine 52-Jährige hatte unter Thiamazol eine Agranulozytose. Die Neutrophilen sind wieder normal, die Hyperthyreose besteht weiter. Was ist der beste Weg?', options: ['Thiamazol in halber Dosis', 'Carbimazol', 'Propylthiouracil', 'Endgültige Therapie mit Radiojod oder Operation, bis dahin Betablocker'], answer: 3, explain: 'D richtig: Kein Thionamid darf mehr gegeben werden, also wird die Ursache endgültig behandelt. A falsch: Auch kleine Dosen können sie wieder auslösen. B falsch: Carbimazol wird im Körper zu Thiamazol. C falsch: Kreuzreaktionen sind möglich. Merkhilfe: einmal Agranulozytose, nie wieder Thionamid.' },
    { q: 'Ein 70-Jähriger mit bekannter Autonomie und latenter Hyperthyreose braucht wegen Verdacht auf Darmverschluss dringend ein CT mit Kontrastmittel. Was ist sinnvoll?', options: ['CT um vier Wochen verschieben', 'Perchlorat möglichst vorher geben, danach weiter, das CT nicht unnötig verzögern', 'Levothyroxin zum Schutz geben', 'Nichts tun, Kontrastmittel enthält kein Jod', 'Vorher eine Radiojodtherapie durchführen'], answer: 1, explain: 'B richtig: Perchlorat sperrt die Jodaufnahme; im Notfall geht das CT vor, und die Gabe folgt sofort danach. A falsch: Ein Darmverschluss kann nicht warten. C falsch: Zusätzliches Hormon schadet. D falsch: Röntgenkontrastmittel enthält sehr viel Jod. E falsch: Sie wirkt erst nach Wochen. Merkhilfe: Tür zu, bevor das Jod kommt.' },
    { q: 'Eine 38-Jährige unter Thiamazol 30 mg seit drei Monaten friert und ist müde, der Kropf ist größer. TSH 14 mU/l, fT4 erniedrigt. Ursache und Maßnahme?', options: ['Rückfall des Basedow, Dosis erhöhen', 'Schilddrüsenkrebs, sofort operieren', 'Überdosierung, Dosis senken', 'Jodmangel, hochdosiert Jod geben'], answer: 2, explain: 'C richtig: Zu viel Thiamazol macht eine Unterfunktion, das hohe TSH lässt die Drüse wachsen. A falsch: Beim Rückfall wäre das fT4 hoch und das TSH niedrig. B falsch: Der Laborbefund erklärt das Wachstum; ein Ultraschall klärt Knoten. D falsch: Jod kann den Basedow anfachen. Merkhilfe: TSH hoch = Bremse zu fest.' },
    { q: 'Eine 45-Jährige nimmt Thiamazol und hat seit heute gürtelförmige Oberbauchschmerzen. Lipase 9-fach erhöht, keine Gallensteine, kein Alkohol. Was gilt?', options: ['Thiamazol stoppen und nie wieder geben', 'Thiamazol pausieren, nach einer Woche neu beginnen', 'Auf Carbimazol wechseln', 'Thiamazol weitergeben, ein Zusammenhang ist unmöglich'], answer: 0, explain: 'A richtig: Eine akute Pankreatitis ist als Nebenwirkung bekannt (Rote-Hand-Brief 2019), eine erneute Gabe ist verboten. B falsch: Beim zweiten Mal kommt die Entzündung oft schneller zurück. C falsch: Carbimazol wird zu Thiamazol. D falsch: Der Zusammenhang ist beschrieben. Merkhilfe: Bauchschmerz unter Thiamazol = Lipase.' }
  ]
});
