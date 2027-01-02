STUDY_CONTENT.add({
  units: ['strahlenschutz'],
  title: 'Strahlenschutz',
  verified: '2026-12-27',
  tiefe: 'voll',
  guidelines: [
    'Strahlenschutzgesetz – StrlSchG (2017, in Kraft seit 31.12.2018): § 14 Teleradiologie, §§ 77–78 und 80 Grenzwerte, § 83 rechtfertigende Indikation, § 85 Aufzeichnung und Aufbewahrung',
    'Strahlenschutzverordnung – StrlSchV (2018): § 52 Strahlenschutzbereiche, § 63 Unterweisung, §§ 64–66 Dosimetrie, § 108 bedeutsames Vorkommnis, § 119 rechtfertigende Indikation, § 124 Information',
    'Diagnostische Referenzwerte des Bundesamts für Strahlenschutz (BfS, aktualisiert 2022/2023)',
    'BfS: typische effektive Dosen bei Röntgenanwendungen (Stand 2023) und Strahlenanwendungen in der Schwangerschaft (Stand 2026)',
    'Empfehlung der Strahlenschutzkommission: Patienten-Strahlenschutzmittel in der Röntgendiagnostik (SSK 2022)'
  ],
  sources: ['Lehrbuch KP Medizin S. 104–105 und Lösungen S. 313–316', 'Radiologie und Strahlenschutz S. 1–5', 'bisheriger Strahlenschutz-Block aus „Röntgen, CT und MRT“ (hierher verschoben)'],
  lecture: [
    { h: '1. Einführung', html: `<p>2 Uhr nachts, Notaufnahme. Eine 29-Jährige ist auf das Handgelenk gestürzt. „Ich könnte schwanger sein“, sagt sie. Dürfen Sie röntgen? Wer entscheidet das? Und was sagen Sie ihr?</p>
<p><b>Strahlenschutz</b> heißt: Patienten, Personal und Umgebung vor unnötiger ionisierender Strahlung schützen, ohne eine nötige Untersuchung zu verhindern.</p>
<ul><li><b>Warum wichtig?</b> Rund 1,5 mSv pro Person und Jahr stammen in Deutschland aus der Medizin. Fast 90 % der Röntgendosis kommen von CT, Angiographie und Interventionen.</li>
<li><b>Warum für Sie?</b> Jeder Stationsarzt fordert Röntgen und CT an und steht irgendwann am C-Bogen.</li></ul>
<p class="kt"><b>Merke:</b> Drei Säulen: Rechtfertigung (nützt es mehr, als es schadet?), Optimierung (so wenig Dosis wie vernünftig möglich), Dosisbegrenzung (Grenzwerte für das Personal).</p>` },
    { h: '2. Grundlagen', html: `<p><b>Ionisierend</b> ist Strahlung, die Elektronen aus Atomen schlagen kann. Das schädigt die Zelle.</p>
<table><tr><th>Ionisierend</th><th>Nicht ionisierend</th></tr>
<tr><td>Röntgen, CT, Durchleuchtung, Szintigraphie, PET, Strahlentherapie, Radon</td><td>Ultraschall (Schall, keine Strahlung), MRT, Licht, Mobilfunk</td></tr></table>
<p><b>Drei Größen, die Prüfer gern mischen:</b></p>
<table><tr><th>Größe</th><th>Einheit</th><th>Bedeutung</th></tr>
<tr><td>Energiedosis</td><td>Gray (Gy)</td><td>Wie viel Energie nimmt das Gewebe auf?</td></tr>
<tr><td>Organ-Äquivalentdosis</td><td>Sievert (Sv)</td><td>berücksichtigt zusätzlich die Strahlenart</td></tr>
<tr><td>Effektive Dosis</td><td>Sievert, meist mSv</td><td>berücksichtigt auch, wie empfindlich jedes Organ ist; macht Untersuchungen vergleichbar</td></tr></table>
<p><b>Natürliche Strahlung:</b> etwa 2,1 mSv im Jahr, davon die Hälfte durch Radon in Wohnräumen. Auf dem Berg nimmt kosmische Strahlung zu, in Bergwerken und Kellern das Radon.</p>
<p class="kt"><b>Merke:</b> Ultraschall und MRT arbeiten ohne ionisierende Strahlung. Deshalb zuerst fragen: Reicht eines davon?</p>` },
    { h: '3. Krankheitsverständnis: Was macht Strahlung im Körper?', html: `<p>Strahlung trifft die DNA direkt oder bildet aus Wasser freie Radikale, die sie angreifen. Danach gibt es drei Wege:</p>
<ol><li><b>Reparatur:</b> Die Zelle bleibt gesund. Das ist der häufigste Fall.</li>
<li><b>Zelltod:</b> Sterben viele Zellen, fällt das Gewebe aus. Dafür braucht es eine Mindestdosis: <b>deterministischer</b> Schaden.</li>
<li><b>Falsche Reparatur:</b> Eine einzige veränderte Zelle kann Jahre später zu Krebs werden. Eine sichere Schwelle nimmt man nicht an: <b>stochastischer</b> Schaden.</li></ol>
<p><b>Wer ist empfindlich?</b> Gewebe mit schneller Zellteilung: Knochenmark, Darmschleimhaut, Keimdrüsen, Haut und Haare. Dazu Augenlinse, Schilddrüse und Brust.</p>
<p><b>Warum Kinder?</b> Ihre Zellen teilen sich schneller, und sie haben mehr Lebensjahre vor sich, in denen Krebs entstehen kann.</p>
<p class="kt"><b>Merke:</b> Deterministisch: Schwelle, mehr Dosis macht den Schaden <i>schwerer</i>. Stochastisch: keine Schwelle, mehr Dosis macht den Schaden <i>wahrscheinlicher</i>.</p>` },
    { h: '4. Klinik: Strahlenschäden erkennen', html: `<table><tr><th>Schaden</th><th>Wann?</th><th>Beispiel</th></tr>
<tr><td><b>Hautrötung, Haarausfall</b></td><td>Stunden bis Wochen nach hoher Hautdosis</td><td>sehr lange Herzkatheter-Intervention, Strahlentherapie</td></tr>
<tr><td><b>Katarakt</b></td><td>nach Jahren</td><td>Untersucher ohne Schutzbrille</td></tr>
<tr><td><b>Akute Strahlenkrankheit</b></td><td>Stunden bis Wochen, Ganzkörperdosis etwa ab 1 Gy</td><td>Reaktor- oder Quellenunfall</td></tr>
<tr><td><b>Leukämie, solide Tumoren</b></td><td>nach Jahren bis Jahrzehnten</td><td>stochastisch, im Einzelfall nicht beweisbar</td></tr></table>
<p><b>Akute Strahlenkrankheit:</b> Erst Übelkeit und Erbrechen, dann scheinbare Besserung, danach Infekte und Blutungen. Warum? Das Knochenmark liefert keine neuen Blutzellen mehr. Bei höherer Dosis folgt blutiger Durchfall.</p>
<p class="kt"><b>Merke:</b> Eine normale Röntgenaufnahme oder ein CT macht keine Strahlenkrankheit. Es geht dort nur um ein kleines, langfristiges Krebsrisiko.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>So fragen Sie</th><th>Warum?</th></tr>
<tr><td>„Könnten Sie schwanger sein? Wann war Ihre letzte Regel?“</td><td>das Ungeborene ist empfindlich; im Zweifel β-hCG</td></tr>
<tr><td>„Wurde diese Stelle schon einmal geröntgt? Wo sind die Bilder?“</td><td>Voraufnahmen sparen Dosis; die Frage ist Pflicht (§ 119 StrlSchV)</td></tr>
<tr><td>„Haben Sie einen Röntgenpass?“</td><td>zeigt frühere Untersuchungen</td></tr>
<tr><td>„Waren Sie in letzter Zeit im CT oder in der Nuklearmedizin?“</td><td>keine doppelte Untersuchung</td></tr>
<tr><td>Bei Kindern: „Wer kann mit hineingehen? Sind Sie schwanger?“</td><td>auch die Begleitperson wird geschützt</td></tr></table>
<p><b>Behutsam fragen:</b> „Ich frage das jede Frau in Ihrem Alter, damit wir ein Kind nicht unnötig bestrahlen.“ Fragen Sie Jugendliche möglichst ohne die Eltern.</p>
<p class="kt"><b>Merke:</b> Vor jeder Strahlung drei Fragen: Schwanger? Voraufnahmen? Geht es ohne Strahlung?</p>` },
    { h: '6. Körperliche Untersuchung und Indikation', html: `<p><b>Warum gehört Untersuchen zum Strahlenschutz?</b> Weil ein guter Befund Aufnahmen spart. „Ganzes Bein röntgen“ ist keine Fragestellung.</p>
<ol><li><b>Genau lokalisieren:</b> Wo ist der Druckschmerz? Nur diese Region wird geröntgt.</li>
<li><b>Entscheidungsregeln nutzen:</b> Beim umgeknickten Fuß helfen die Ottawa-Regeln: Kein Knochendruckschmerz an den festgelegten Punkten und vier Schritte möglich? Dann ist kein Röntgen nötig.</li>
<li><b>Konsequenz prüfen:</b> Ändert das Bild die Behandlung? Wenn nein, kein Bild. Beispiel: unkomplizierter Kreuzschmerz ohne Warnzeichen.</li></ol>
<p class="kt"><b>Merke:</b> Die beste Dosisersparnis ist die Aufnahme, die man nach guter Untersuchung nicht braucht.</p>` },
    { h: '7. Diagnostik: Dosis einordnen', html: `<p>Typische effektive Dosis bei etwa 70 kg Körpergewicht (Bundesamt für Strahlenschutz):</p>
<table><tr><th>Untersuchung</th><th>mSv</th><th>so lange natürliche Strahlung</th></tr>
<tr><td>Hand, Fuß, Zahn</td><td>0,01</td><td>etwa 2 Tage</td></tr>
<tr><td>Thorax, eine Ebene</td><td>0,04</td><td>etwa 1 Woche</td></tr>
<tr><td>Abdomenübersicht, Mammographie beidseits</td><td>0,4</td><td>etwa 10 Wochen</td></tr>
<tr><td>CT Kopf</td><td>2</td><td>etwa 1 Jahr</td></tr>
<tr><td>CT Thorax, Koronarangiographie</td><td>5</td><td>gut 2 Jahre</td></tr>
<tr><td>CT Abdomen</td><td>10</td><td>knapp 5 Jahre</td></tr>
<tr><td>Ganzkörper-CT beim Polytrauma</td><td>10–20</td><td>5–10 Jahre</td></tr></table>
<p>Die Werte schwanken je nach Gerät, Körpergewicht und Protokoll. Zur Kontrolle gibt es <b>diagnostische Referenzwerte</b>: Liegt eine Abteilung darüber, muss sie den Grund aufzeichnen.</p>
<p><b>Dem Patienten erklären:</b> „Diese Aufnahme entspricht ungefähr einer Woche natürlicher Strahlung. Das Risiko ist sehr klein. Einen Bruch zu übersehen, wäre für Sie gefährlicher.“</p>
<p class="kt"><b>Merke:</b> Thorax 0,04 – CT Kopf 2 – CT Thorax 5 – CT Abdomen 10 mSv. Ein CT des Bauchs entspricht rund 250 Thoraxaufnahmen.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Begriff</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Deterministisch</b></td><td>Schwelle; Schwere steigt; Hautrötung, Katarakt, Strahlenkrankheit</td></tr>
<tr><td><b>Stochastisch</b></td><td>keine Schwelle; Wahrscheinlichkeit steigt; Krebs, Erbgutschaden</td></tr>
<tr><td><b>Anfordern</b></td><td>darf jeder Arzt: klinische Frage stellen</td></tr>
<tr><td><b>Rechtfertigende Indikation</b></td><td>nur Arzt mit Fachkunde: entscheidet, ob und wie</td></tr>
<tr><td><b>Kenntnisse im Strahlenschutz</b></td><td>kurzer Kurs plus Praxis; Anwenden nur unter Aufsicht eines Fachkundigen</td></tr>
<tr><td><b>Fachkunde im Strahlenschutz</b></td><td>Kurse, Sachkundezeit, Bescheinigung der Ärztekammer; eigenverantwortlich</td></tr>
<tr><td><b>Strahlenschutzverantwortlicher</b></td><td>Betreiber, z. B. Klinikträger</td></tr>
<tr><td><b>Strahlenschutzbeauftragter</b></td><td>von ihm schriftlich bestellt, überwacht den Alltag</td></tr>
<tr><td><b>Grenzwert</b></td><td>gilt für Personal und Bevölkerung, darf nicht überschritten werden</td></tr>
<tr><td><b>Referenzwert</b></td><td>Richtschnur für Patientendosis, keine Obergrenze im Einzelfall</td></tr></table>
<p class="kt"><b>Merke:</b> Für Patienten gibt es keinen Dosisgrenzwert. Bei ihnen schützt die rechtfertigende Indikation, beim Personal der Grenzwert.</p>` },
    { h: '9. Therapie: Schutzmaßnahmen und Grenzwerte', html: `<p><b>Die A-Regeln am C-Bogen</b> (fahrbares Durchleuchtungsgerät im OP):</p>
<ul><li><b>Abstand:</b> Doppelter Abstand, ein Viertel der Dosis; dreifacher Abstand, ein Neuntel. Ein Schritt zurück wirkt sofort.</li>
<li><b>Aufenthaltsdauer:</b> Fußschalter kurz drücken, gepulst durchleuchten, letztes Bild stehen lassen.</li>
<li><b>Abschirmung:</b> Bleischürze, Schilddrüsenschutz, Bleiglasbrille, Bleiglasscheibe.</li>
<li><b>Aktivität und Aufnahme:</b> in der Nuklearmedizin wenig Radioaktivität, Handschuhe, nicht essen oder trinken.</li></ul>
<p><b>Warum Röhre unter den Tisch?</b> Die meiste Streustrahlung entsteht dort, wo der Strahl in den Patienten eintritt. So trifft sie eher Ihre Beine als Ihre Augen.</p>
<p><b>Grenzwerte für beruflich Exponierte (§§ 77, 78 StrlSchG):</b></p>
<table><tr><th>Wer oder was</th><th>Grenze</th></tr>
<tr><td>Erwachsene, effektive Dosis</td><td>20 mSv pro Jahr</td></tr>
<tr><td>Berufsleben gesamt</td><td>400 mSv</td></tr>
<tr><td>unter 18 Jahren</td><td>1 mSv pro Jahr; Ausbildung 16–18 Jahre mit Erlaubnis 6 mSv</td></tr>
<tr><td>Augenlinse</td><td>20 mSv pro Jahr</td></tr>
<tr><td>Haut, Hände, Füße</td><td>je 500 mSv pro Jahr</td></tr>
<tr><td>Gebärmutter (Uterus) bei gebärfähigen Frauen</td><td>2 mSv pro Monat</td></tr>
<tr><td>ungeborenes Kind</td><td>1 mSv ab Mitteilung der Schwangerschaft bis zur Geburt</td></tr></table>
<p><b>Bleischutz für Patienten?</b> <span class="tag new">NEU</span> Nicht mehr automatisch. Bei Thorax- und Wirbelsäulenaufnahmen bringt er kaum etwas und kann das Bild stören. Die Strahlenschutzkommission (2022) nennt je Untersuchung, wann er sinnvoll ist.</p>
<p class="kt"><b>Merke:</b> 20 – 20 – 500 – 400: Körper 20 mSv, Augenlinse 20 mSv, Hände 500 mSv pro Jahr, Berufsleben 400 mSv insgesamt.</p>
<p class="kt"><b>Merke:</b> Abstand, kurze Zeit, Abschirmung. Abstand ist kostenlos und wirkt mit dem Quadrat.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Sie untersuchen und fordern an:</b> Region, Frage, Verdacht, Schwangerschaft, Voraufnahmen.</li>
<li><b>Der fachkundige Arzt stellt die rechtfertigende Indikation</b> (§ 83 StrlSchG). Er muss den Patienten vor Ort untersuchen können. Er darf ablehnen oder ein anderes Verfahren wählen.</li>
<li><b>Nachts ohne Radiologen:</b> In der Teleradiologie entscheidet ein fachkundiger Radiologe aus der Ferne. Vor Ort muss ein Arzt mit Kenntnissen im Strahlenschutz sein.</li>
<li><b>Informieren:</b> Der Patient erfährt vorher das Strahlenrisiko (§ 124 StrlSchV).</li>
<li><b>Durchführen:</b> Medizinische Technologen blenden eng ein und wählen das passende Protokoll, bei Kindern ein eigenes.</li>
<li><b>Aufzeichnen:</b> Indikation, Zeitpunkt, Art, Dosis, Befund. Aufbewahren: 10 Jahre, bei Minderjährigen bis zum 28. Geburtstag, Strahlentherapie 30 Jahre.</li></ol>
<p><b>Personal:</b> Unterweisung vor dem ersten Einsatz und dann jedes Jahr. Das Dosimeter tragen Sie vorn am Rumpf unter der Schürze. Eine amtliche Messstelle wertet es monatlich aus.</p>
<p><b>Bereiche:</b> Überwachungsbereich über 1 mSv im Jahr (z. B. Schaltraum), Kontrollbereich über 6 mSv im Jahr (Röntgenraum), Sperrbereich über 3 mSv <i>pro Stunde</i> (Strahlentherapie).</p>
<p class="kt"><b>Merke:</b> Auch mit fertiger Überweisung muss der fachkundige Arzt selbst entscheiden. „Der Hausarzt will es“ ist keine rechtfertigende Indikation.</p>
<p class="kt"><b>Merke:</b> Bereiche 1 – 6 – 3: Überwachung 1 und Kontrolle 6 mSv pro Jahr, Sperrbereich 3 mSv pro Stunde.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<ul><li><b>Schwangere mit Lebensgefahr</b> (Polytrauma, Lungenembolie): Das nötige CT wird gemacht. Stirbt die Mutter, stirbt meist auch das Kind.</li>
<li><b>Schwangerschaft erst nach dem CT bemerkt:</b> Ruhe bewahren. Oberarzt und Medizinphysik-Experten informieren, Dosis an der Gebärmutter (Uterus) berechnen lassen, gynäkologisch beraten, dokumentieren.</li>
<li><b>Warum meist Entwarnung?</b> Fehlbildungen erwartet man erst ab etwa 50–100 mSv an der Gebärmutter. Übliche Untersuchungen liegen deutlich darunter. Ein kleines Krebsrisiko bleibt.</li>
<li><b>Falscher Patient oder falsche Seite bestrahlt:</b> Oberarzt und Strahlenschutzbeauftragten sofort informieren, den Patienten offen aufklären. Bedeutsame Vorkommnisse gehen an die Behörde (§ 108 StrlSchV).</li>
<li><b>Dosimeter über dem Grenzwert:</b> Der Strahlenschutzbeauftragte sucht die Ursache, weitere Tätigkeit wird eingeschränkt.</li>
<li><b>Verstrahlter Unfallpatient:</b> Lebensrettung zuerst. Kleidung ausziehen entfernt den größten Teil der radioaktiven Stoffe.</li></ul>
<p class="kt"><b>Merke:</b> Lebensrettende Bildgebung geht vor Strahlenangst. Eine Röntgenaufnahme ist fast nie ein Grund für einen Schwangerschaftsabbruch.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Der Prüfer: „Sie wollen ein CT. Was müssen Sie beachten?“ Antworten Sie in fünf Schritten:</p>
<ol><li><b>Frage:</b> Was will ich wissen, ändert es die Therapie?</li>
<li><b>Alternative:</b> Ultraschall, MRT, Voraufnahmen?</li>
<li><b>Patient:</b> Schwangerschaft, Alter, Kontrastmittelrisiken?</li>
<li><b>Recht:</b> rechtfertigende Indikation durch fachkundigen Arzt, Information, Dokumentation.</li>
<li><b>Dosis:</b> so niedrig wie vernünftig möglich (ALARA).</li></ol>
<p><b>Typische Fallen:</b></p>
<ul><li>„Dürfen Sie als approbierter Assistenzarzt ein CT rechtfertigen?“ → Nein, erst mit Fachkunde.</li>
<li>„400 mSv pro Jahr?“ → Nein, im ganzen Berufsleben.</li>
<li>„Ist ein MRT wegen der Strahlung in der Schwangerschaft verboten?“ → Nein, es hat keine ionisierende Strahlung. Gadolinium vermeidet man.</li></ul>
<p class="kt"><b>Merke:</b> Beginnen Sie mit Rechtfertigung, Optimierung, Begrenzung. Dann die A-Regeln, dann die Zahlen.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ALARA</dt><dd>as low as reasonably achievable</dd><dt>ÄSQS</dt><dd>Ärztliche Stellen Qualitätssicherung Strahlenschutz</dd><dt>BfS</dt><dd>Bundesamt für Strahlenschutz</dd><dt>CT</dt><dd>Computertomographie</dd><dt>Gy</dt><dd>Gray</dd><dt>MRT</dt><dd>Magnetresonanztomographie</dd><dt>mSv</dt><dd>Millisievert</dd><dt>PET</dt><dd>Positronen-Emissions-Tomographie</dd><dt>SSK</dt><dd>Strahlenschutzkommission</dd><dt>StrlSchG</dt><dd>Strahlenschutzgesetz</dd><dt>StrlSchV</dt><dd>Strahlenschutzverordnung</dd></dl>` }
  ],
  summary: [
    { h: 'Grundsätze', points: [
      'Drei Säulen: Rechtfertigung (Nutzen > Strahlenrisiko), Optimierung (ALARA – „as low as reasonably achievable“), Dosisbegrenzung (Grenzwerte für beruflich Exponierte)',
      'Rechtfertigende Indikation (§ 83 StrlSchG, § 119 StrlSchV): stellt ein Arzt mit Fachkunde im Strahlenschutz, der den Patienten vor Ort beurteilen kann; ohne Fachkunde (z. B. im Nachtdienst) nur anfordern; die Indikation stellt der fachkundige Arzt, in der Teleradiologie aus der Ferne (vor Ort dann ein Arzt mit Kenntnissen im Strahlenschutz)',
      'Vor jeder Röntgen-/CT-Untersuchung: strahlenfreie Alternative (Sonographie, MRT) prüfen; Voraufnahmen anfordern, um Wiederholungen zu vermeiden',
      'Frauen im gebärfähigen Alter nach Schwangerschaft fragen, im Zweifel β-hCG; Untersuchung und Indikation dokumentieren'
    ] },
    { h: 'Die „A“ des Strahlenschutzes', points: [
      'Abstand: Dosisleistung fällt mit dem Quadrat des Abstands (doppelter Abstand → ¼, dreifacher → ⅑)',
      'Aufenthaltsdauer kurz halten (Durchleuchtungszeit!)',
      'Abschirmung: Blei (hohe Ordnungszahl, Z = 82 → schon dünne Schichten schirmen ab) – Bleischürze, Schilddrüsenschutz, Bleiglasbrille, Bleiglasscheibe am C-Bogen',
      'Aktivität der Quelle klein halten; Aufnahme radioaktiver Stoffe in den Körper vermeiden (Nuklearmedizin)'
    ] },
    { h: 'Grenzwerte (beruflich exponierte Personen)', points: [
      'Effektive Dosis: 20 mSv pro Kalenderjahr; Berufslebensdosis 400 mSv (Summe aller Berufsjahre)',
      'Unter 18 Jahren: 1 mSv/Jahr, Auszubildende 16–18 J. mit Erlaubnis der Behörde bis 6 mSv/Jahr',
      'Schwangere: ungeborenes Kind max. 1 mSv von der Mitteilung der Schwangerschaft bis zur Geburt; Gebärmutter (Uterus) gebärfähiger Frauen max. 2 mSv pro Monat',
      'Organ-Äquivalentdosis pro Jahr: Augenlinse 20 mSv (seit 2019, früher 150), Haut/Hände/Füße 500 mSv',
      'Bevölkerung (nicht beruflich): 1 mSv/Jahr zusätzlich durch genehmigte Tätigkeiten (medizinische Anwendung am Patienten zählt nicht)'
    ] },
    { h: 'Überwachung & Organisation', points: [
      'Personendosimeter: amtlich, unter der Bleischürze am Rumpf getragen; monatlich von einer behördlich bestimmten Messstelle ausgewertet, Meldung an das Strahlenschutzregister des BfS',
      'Strahlenschutzbereiche (§ 52 StrlSchV): Überwachungsbereich > 1 mSv/Jahr, Kontrollbereich > 6 mSv/Jahr (gekennzeichnet, Zutritt geregelt), Sperrbereich > 3 mSv pro Stunde (z. B. Strahlentherapie)',
      'Strahlenschutzbeauftragter: überwacht Schutzausrüstung, Grenzwerte, Unterweisung (jährlich), Gerätekonstanz und Notfallpläne; Strahlenschutzverantwortlicher ist der Betreiber',
      'Ärztliche Stellen (ÄSQS) prüfen die Qualität von Röntgen, CT, Nuklearmedizin und Strahlentherapie (Bildqualität, Dosis, Indikation)',
      'Aufzeichnungen über Röntgenuntersuchungen 10 Jahre aufbewahren, bei Minderjährigen bis zum vollendeten 28. Lebensjahr, Strahlenbehandlungen 30 Jahre (§ 85 StrlSchG); Patienten können einen Röntgenpass führen (freiwillig, seit 2019 keine Pflicht der Praxen mehr; vermeidet Doppeluntersuchungen)'
    ] },
    { h: 'Strahlenwirkung', points: [
      'Deterministisch: Schwellendosis, darüber steigt der Schweregrad mit der Dosis – Hauterythem, Haarausfall, Katarakt, akute Strahlenkrankheit, Knochenmarkschaden',
      'Stochastisch: keine Schwelle, die Wahrscheinlichkeit steigt mit der Dosis, der Schweregrad nicht – Krebs (v. a. Leukämie, Schilddrüse, Brust, Lunge), Erbgutschäden',
      'Besonders empfindlich: schnell teilende Gewebe – Knochenmark, Darmschleimhaut, Gonaden, Haut, Augenlinse, Schilddrüse (Iod-131)',
      'Kinder: strahlenempfindlicheres Gewebe und längere Lebenszeit für Spätfolgen → kinderspezifische Protokolle, Sonographie/MRT bevorzugen, Wiederholungen vermeiden'
    ] },
    { h: 'Dosis-Größenordnungen (effektive Dosis, ca.)', points: [
      'Mittlere Strahlenexposition in Deutschland ≈ 4 mSv/Jahr: natürlich ≈ 2,1 mSv (v. a. Radon), zivilisatorisch ≈ 1,5–1,7 mSv (fast nur Medizin)',
      'Röntgen-Thorax (p.a.) ≈ 0,04 mSv; Langstreckenflug ≈ 0,05–0,1 mSv',
      'CT-Schädel ≈ 2 mSv; CT-Thorax ≈ 5 mSv; CT-Abdomen ≈ 10 mSv; Ganzkörper-CT (Polytrauma) 10–20 mSv',
      'Koronarangiographie ≈ 5 mSv (3–8); CT-Angiographie ≈ 5–20 mSv',
      'Höhenlage: mehr kosmische Strahlung; in Bergwerken und schlecht belüfteten Kellern mehr Radon'
    ] }
  ],
  updates: [
    { text: 'Grenzwert der Augenlinse für beruflich Exponierte seit 2019 20 mSv/Jahr (vorher 150 mSv).', ref: '§ 78 StrlSchG' },
    { text: 'Ein Lehrbuch nennt für den Röntgen-Thorax ca. 0,1 mSv – nach den Angaben des BfS liegt eine Aufnahme in einer Ebene bei etwa 0,04 mSv. Die Berufslebensdosis beträgt 400 mSv insgesamt, nicht pro Jahr.', ref: 'BfS (2023); § 77 StrlSchG' },
    { text: 'Das Lehrbuch schreibt, im Dienst dürfe ein Arzt ohne Fachkunde eine Röntgenuntersuchung anordnen und später vom Radiologen prüfen lassen. Nach dem Gesetz muss der fachkundige Arzt vor der Anwendung entscheiden; ist er nicht vor Ort, geht das nur in der genehmigten Teleradiologie.', ref: 'StrlSchG §§ 14, 83 Abs. 3 (2017)' },
    { text: 'Das Lehrbuch empfiehlt, nicht untersuchte Körperregionen bei Kindern mit Bleischürzen abzudecken. Seit 2022 wird Patienten-Bleischutz nur noch je nach Untersuchung empfohlen (bei Thoraxaufnahmen nicht); enge Einblendung und das Kinderprotokoll bringen mehr.', ref: 'Strahlenschutzkommission (SSK 2022)' }
  ],
  bilder: [
    {titel: "Mit oder ohne Schwelle?", abschnitt: "3. Krankheitsverständnis: Was macht Strahlung im Körper?", text: "Links passiert bis zur Schwelle nichts, danach wird der Schaden immer schwerer, z. B. Hautrötung. Rechts gibt es keine sichere Schwelle: Jede Dosis erhöht ein wenig das Risiko für Krebs. Der Krebs selbst wird dadurch nicht schwerer, nur wahrscheinlicher.", svg: "<svg viewBox=\"0 0 444 206\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"124\" y=\"18\" text-anchor=\"middle\" class=\"b\">Deterministisch</text><path class=\"ln\" d=\"M40 34 V140 H210\"/><text x=\"124\" y=\"158\" text-anchor=\"middle\" class=\"sm tmut\">Dosis</text><path class=\"bad\" d=\"M40 138 H110 C136 136 150 60 200 44\" style=\"stroke-width:4\"/><path class=\"mut dash\" d=\"M110 40 V140\"/><text x=\"110\" y=\"34\" text-anchor=\"middle\" class=\"sm b\">Schwelle</text><text x=\"346\" y=\"18\" text-anchor=\"middle\" class=\"b\">Stochastisch</text><path class=\"ln\" d=\"M262 34 V140 H432\"/><text x=\"346\" y=\"158\" text-anchor=\"middle\" class=\"sm tmut\">Dosis</text><path class=\"warn\" d=\"M262 138 L422 50\" style=\"stroke-width:4\"/><text x=\"272\" y=\"48\" text-anchor=\"start\" class=\"sm b\">keine Schwelle</text><text x=\"124\" y=\"180\" text-anchor=\"middle\" class=\"sm b tbad\">mehr Dosis: Schaden schwerer</text><text x=\"124\" y=\"196\" text-anchor=\"middle\" class=\"sm\">Hautrötung, Katarakt</text><text x=\"346\" y=\"180\" text-anchor=\"middle\" class=\"sm b twarn\">mehr Dosis: wahrscheinlicher</text><text x=\"346\" y=\"196\" text-anchor=\"middle\" class=\"sm\">Krebs, Leukämie</text><text x=\"4\" y=\"30\" text-anchor=\"start\" class=\"sm tmut\">Schwere</text><text x=\"222\" y=\"30\" text-anchor=\"start\" class=\"sm tmut\">Risiko</text></svg>"},
    {titel: "Abstand wirkt im Quadrat", abschnitt: "9. Therapie: Schutzmaßnahmen und Grenzwerte", text: "Die Säulen zeigen die Dosis, die bei Ihnen ankommt. Bei doppeltem Abstand ist es nur noch ein Viertel, bei dreifachem ein Neuntel. Die Streustrahlung kommt aus dem Patienten. Treten Sie also bei jeder Durchleuchtung einen Schritt zurück. Das kostet nichts.", svg: "<svg viewBox=\"0 0 440 210\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"225\" y=\"18\" text-anchor=\"middle\" class=\"b\">Abstand zur Streustrahlung</text><circle class=\"fwarn\" cx=\"36\" cy=\"100\" r=\"16\"/><circle class=\"warn\" cx=\"36\" cy=\"100\" r=\"16\"/><text x=\"36\" y=\"136\" text-anchor=\"middle\" class=\"sm\">Patient</text><rect class=\"fbad\" x=\"130\" y=\"50\" width=\"56\" height=\"100\"/><path class=\"bad\" d=\"M130 50 h56 v100 h-56 Z\"/><text x=\"158\" y=\"40\" text-anchor=\"middle\" class=\"sm b tbad\">volle Dosis</text><text x=\"158\" y=\"170\" text-anchor=\"middle\" class=\"b\">1 m</text><rect class=\"fbad\" x=\"230\" y=\"125\" width=\"56\" height=\"25\"/><path class=\"bad\" d=\"M230 125 h56 v25 h-56 Z\"/><text x=\"258\" y=\"115\" text-anchor=\"middle\" class=\"sm b tbad\">ein Viertel</text><text x=\"258\" y=\"170\" text-anchor=\"middle\" class=\"b\">2 m</text><rect class=\"fbad\" x=\"330\" y=\"139\" width=\"56\" height=\"11\"/><path class=\"bad\" d=\"M330 139 h56 v11 h-56 Z\"/><text x=\"358\" y=\"129\" text-anchor=\"middle\" class=\"sm b tbad\">ein Neuntel</text><text x=\"358\" y=\"170\" text-anchor=\"middle\" class=\"b\">3 m</text><path class=\"warn\" d=\"M56 100 L116 100 M109.2 95.8 L116 100 L109.2 104.2\" style=\"stroke-width:4\"/><path class=\"ln\" d=\"M60 150 H410\"/><text x=\"20\" y=\"200\" text-anchor=\"start\" class=\"sm\">Doppelter Abstand: 1 geteilt durch 2 × 2. Ein Schritt zurück wirkt sofort.</text></svg>"}
  ],
  notes: {
    'ALARA': 'As low as reasonably achievable – so niedrig wie vernünftigerweise erreichbar: Dosis optimieren, ohne die Bildqualität für die Fragestellung zu verlieren.',
    'mSv': 'Millisievert – Einheit der effektiven Dosis (und der Organ-Äquivalentdosis); berücksichtigt Strahlenart und Empfindlichkeit der Organe.',
    'BfS': 'Bundesamt für Strahlenschutz – legt diagnostische Referenzwerte fest und führt das Strahlenschutzregister.',
    'StrlSchG': 'Strahlenschutzgesetz (2017, gilt seit 31.12.2018), ersetzt Röntgenverordnung und alte Strahlenschutzverordnung.',
    'StrlSchV': 'Strahlenschutzverordnung (2018) – Einzelheiten zu Bereichen, Indikation, Aufzeichnung, Fachkunde.',
    'ÄSQS': 'Ärztliche Stellen Qualitätssicherung Strahlenschutz – prüfen stichprobenartig Indikation, Bildqualität und Dosis in Praxen und Kliniken.',
    'Rechtfertigende Indikation': 'Ärztliche Feststellung, dass der gesundheitliche Nutzen einer Anwendung ionisierender Strahlung beim konkreten Patienten das Strahlenrisiko überwiegt (§ 83 StrlSchG).',
    'Berufslebensdosis': 'Summe der effektiven Dosen aus allen Berufsjahren; Grenze 400 mSv.',
    'Deterministisch': 'Strahlenschaden mit Schwellendosis; oberhalb nimmt die Schwere mit der Dosis zu (z. B. Erythem, Katarakt).',
    'Stochastisch': 'Strahlenschaden ohne Schwelle; nur die Wahrscheinlichkeit steigt mit der Dosis (z. B. Krebs).',
    'β-hCG': 'Beta-Untereinheit des humanen Choriongonadotropins – Schwangerschaftstest im Urin oder Serum.',
    'p.a.': 'posterior-anterior: Strahlengang von hinten nach vorn (Standard beim stehenden Röntgen-Thorax).',
    'CT': 'Computertomographie.',
    'MRT': 'Magnetresonanztomographie (ohne ionisierende Strahlung).',
    'MTR': 'Medizinische Technologin/medizinischer Technologe für Radiologie (früher MTRA) – führt Aufnahmen technisch durch.',
    'Gy': 'Gray – Einheit der Energiedosis: 1 Joule pro Kilogramm Gewebe. Bei Röntgenstrahlung entspricht 1 Gy einem Sievert Organ-Äquivalentdosis. In der Diagnostik geht es um Milligray, in der Strahlentherapie um viele Gray.',
    'Sv': 'Sievert – Einheit der biologisch bewerteten Dosis. 1 Sv = 1000 mSv. Untersuchungen liegen im Bereich von Tausendsteln bis Hundertsteln eines Sievert.',
    'PET': 'Positronen-Emissions-Tomographie – nuklearmedizinisches Verfahren: Ein schwach radioaktiver Zucker sammelt sich in stoffwechselaktiven Zellen, z. B. in Tumoren.',
    'DNA': 'Desoxyribonukleinsäure – Träger der Erbinformation im Zellkern. Schäden an beiden Strängen sind schwer zu reparieren und können Zelltod oder Krebs auslösen.',
    'OP': 'Operationssaal (auch: Operation). Dort wird mit dem C-Bogen durchleuchtet, z. B. beim Verschrauben eines Bruchs.',
    'C-Bogen': 'Fahrbares Röntgengerät in C-Form: Röhre auf der einen, Detektor auf der anderen Seite. Es liefert im OP bewegte Bilder in Echtzeit. Der Patient streut dabei Strahlung auf das Team.',
    'Streustrahlung': 'Strahlung, die im Körper des Patienten abgelenkt wird und in alle Richtungen austritt. Sie ist die Hauptquelle der Dosis für das Personal; der direkte Strahl darf Sie nie treffen.',
    'Radon': 'Natürliches radioaktives Gas aus dem Boden. Es sammelt sich in Kellern und schlecht gelüfteten Räumen und ist nach dem Rauchen eine der wichtigsten Ursachen für Lungenkrebs. Lüften hilft.',
    'freie Radikale': 'Sehr reaktionsfreudige Teilchen. Strahlung bildet sie aus dem Wasser der Zelle; sie greifen DNA und Zellwände an. So entsteht der größere Teil der Schäden durch Röntgenstrahlen.',
    'Fachkunde im Strahlenschutz': 'Bescheinigung der Ärztekammer nach Kursen und praktischer Zeit unter Anleitung (Sachkunde). Sie gilt für ein bestimmtes Gebiet, z. B. Notfalldiagnostik, und muss alle fünf Jahre aufgefrischt werden.',
    'Kenntnisse im Strahlenschutz': 'Vorstufe der Fachkunde: kurzer Kurs und Einweisung. Damit dürfen Sie Strahlung nur unter Aufsicht eines fachkundigen Arztes anwenden, aber keine rechtfertigende Indikation stellen.',
    'Teleradiologie': 'Das CT läuft in Ihrer Klinik, der Radiologe sitzt woanders. Er spricht vorher mit dem Arzt vor Ort, entscheidet über die Untersuchung und befundet am Bildschirm. Erlaubt mit Genehmigung, vor allem nachts und am Wochenende.',
    'diagnostische Referenzwerte': 'Vom BfS veröffentlichte Vergleichswerte für die Dosis häufiger Untersuchungen. Wer regelmäßig darüber liegt, muss Technik und Ablauf überprüfen. Für den einzelnen Patienten sind sie keine Obergrenze.',
    'Medizinphysik-Experten': 'Physiker mit besonderer Fachkunde. Sie berechnen Dosen, prüfen Geräte und helfen, wenn eine Schwangere versehentlich bestrahlt wurde.',
    'Strahlenschutzbeauftragten': 'Fachkundige Person, die der Betreiber schriftlich bestellt. Sie überwacht Schutzkleidung, Dosimeter und Unterweisung und ist Ihr Ansprechpartner bei Fehlern oder Schwangerschaft.',
    'Dosimeter': 'Kleines Messgerät, das die persönliche Strahlendosis sammelt. Es misst nur, es schützt nicht. Nie verleihen und nicht im Röntgenraum liegen lassen, sonst stimmt der Wert nicht.',
    'Unterweisung': 'Vorgeschriebene mündliche Belehrung über Gefahren und Schutzregeln, vor dem ersten Einsatz und dann jedes Jahr. Sie unterschreiben die Teilnahme.',
    'blenden eng ein': 'Einblenden: Bleilamellen am Gerät begrenzen das Strahlenfeld auf die untersuchte Region. Das spart Dosis und macht das Bild kontrastreicher, weil weniger Streustrahlung entsteht.',
    'gepulst': 'Das Gerät strahlt in kurzen Blitzen statt durchgehend. Das Auge sieht trotzdem eine Bewegung, die Dosis sinkt deutlich.',
    'Ottawa-Regeln': 'Prüfregel nach Verletzung von Sprunggelenk oder Mittelfuß: Röntgen nur bei Druckschmerz an bestimmten Knochenpunkten oder wenn der Patient keine vier Schritte gehen kann. Spart viele unnötige Aufnahmen.',
    'Katarakt': 'Grauer Star: Trübung der Augenlinse mit unscharfem, blendendem Sehen. Die Linse kann geschädigte Zellen nicht abtransportieren, deshalb ist sie strahlenempfindlich.',
    'Akute Strahlenkrankheit': 'Erkrankung nach hoher Ganzkörperdosis in kurzer Zeit. Je früher das Erbrechen beginnt, desto höher war die Dosis. Behandlung in spezialisierten Zentren: Infektschutz, Blutprodukte, Wachstumsfaktoren.',
    'Ganzkörper-CT': 'CT von Kopf bis Becken bei Schwerverletzten. Hohe Dosis, aber es findet lebensgefährliche Verletzungen in wenigen Minuten.',
    'Organ-Äquivalentdosis': 'Dosis in einem Organ, die auch die Art der Strahlung berücksichtigt, Einheit Sievert. Grund: Alphastrahlen schaden bei gleicher Energie mehr als Röntgenstrahlen.',
    'Energiedosis': 'Energie, die ein Kilogramm Gewebe aufnimmt, Einheit Gray. Sie sagt noch nichts darüber, wie empfindlich das Organ ist.',
    'Durchleuchtung': 'Röntgen als laufender Film, zum Beispiel beim Herzkatheter oder im Operationssaal. Die Dosis steigt mit jeder Sekunde. Deshalb nur kurz auf den Fußschalter treten.',
    'Kontrollbereich': 'Raum, in dem man bei dauerndem Aufenthalt mehr als 6 mSv im Jahr bekommen könnte, zum Beispiel der Röntgenraum während der Aufnahme. Zutritt nur mit Grund, Dosimeter und Schutz.',
    'Voraufnahmen': 'Frühere Röntgen- oder CT-Bilder. Danach fragen Sie immer zuerst: Vielleicht ist keine neue Aufnahme nötig, und im Vergleich sieht man, was neu ist.',
    'Gadolinium': 'Kontrastmittel für das MRT, enthält kein Iod. Bei sehr schlechter Nierenfunktion ist Vorsicht nötig, in der Schwangerschaft gibt man es nur in Ausnahmefällen.'
  },
  flashcards: [
    { q: 'Was braucht jede Röntgen- oder CT-Untersuchung rechtlich?', a: 'Eine rechtfertigende Indikation durch einen Arzt mit Fachkunde im Strahlenschutz (§ 83 StrlSchG).' },
    { q: 'Wofür steht ALARA?', a: 'As low as reasonably achievable – Dosis so niedrig wie vernünftigerweise erreichbar.' },
    { q: 'Was passiert mit der Dosisleistung, wenn man den Abstand zur Strahlenquelle verdoppelt (Abstandsquadratgesetz)?', a: 'Die Dosisleistung sinkt auf ein Viertel.' },
    { q: 'Welche Grenzwerte der effektiven Dosis gelten für beruflich strahlenexponierte Erwachsene (pro Jahr und im Berufsleben)?', a: '20 mSv pro Jahr; Berufslebensdosis 400 mSv.' },
    { q: 'Welcher Dosisgrenzwert gilt für das ungeborene Kind einer beruflich strahlenexponierten Schwangeren?', a: '1 mSv von der Mitteilung der Schwangerschaft bis zur Geburt.' },
    { q: 'Welcher jährliche Dosisgrenzwert gilt für die Augenlinse bei beruflich Strahlenexponierten?', a: '20 mSv (seit 2019).' },
    { q: 'Ab welcher möglichen Dosis beginnt im Strahlenschutz der Kontrollbereich?', a: 'Mögliche effektive Dosis > 6 mSv pro Jahr (Überwachungsbereich > 1 mSv, Sperrbereich > 3 mSv pro Stunde).' },
    { q: 'Was unterscheidet deterministische von stochastischen Strahlenschäden?', a: 'Deterministisch: Schwelle, Schwere steigt mit der Dosis. Stochastisch: keine Schwelle, nur die Wahrscheinlichkeit steigt.' },
    { q: 'Wie lange werden Röntgenaufzeichnungen aufbewahrt?', a: '10 Jahre; bei Minderjährigen bis zum 28. Geburtstag.' },
    { q: 'Wie hoch ist die mittlere jährliche Strahlenexposition pro Person in Deutschland?', a: 'Etwa 4 mSv: ca. 2,1 natürlich (Radon), ca. 1,5–1,7 zivilisatorisch (Medizin).' },
    { q: 'Welche bildgebenden Untersuchungen kommen ohne ionisierende Strahlung aus?', a: 'Ultraschall und MRT.' },
    { q: 'Was misst die Einheit Gray, was die Einheit Sievert?', a: 'Gray: aufgenommene Energie im Gewebe. Sievert: biologisch bewertete Dosis (Strahlenart, Organempfindlichkeit).' },
    { q: 'Wie hoch ist etwa die effektive Dosis bei Röntgen-Thorax, CT Kopf, CT Thorax und CT Abdomen?', a: 'Etwa 0,04 – 2 – 5 – 10 mSv.' },
    { q: 'Warum sind Knochenmark und Darmschleimhaut besonders strahlenempfindlich?', a: 'Ihre Zellen teilen sich schnell; geschädigte DNA führt rasch zum Zelltod, und der Nachschub fehlt.' },
    { q: 'Gibt es für Patienten bei Röntgen und CT einen Dosisgrenzwert?', a: 'Nein. Bei Patienten schützen rechtfertigende Indikation und Optimierung; diagnostische Referenzwerte sind nur eine Richtschnur.' },
    { q: 'Was ist Teleradiologie und wer muss vor Ort sein?', a: 'Ein fachkundiger Radiologe entscheidet und befundet aus der Ferne; vor Ort ist ein Arzt mit Kenntnissen im Strahlenschutz.' },
    { q: 'Ab welcher Dosis an der Gebärmutter rechnet man mit Fehlbildungen?', a: 'Ab etwa 50–100 mSv; übliche Untersuchungen liegen deutlich darunter.' },
    { q: 'Warum steht am C-Bogen die Röntgenröhre möglichst unter dem Tisch?', a: 'Die meiste Streustrahlung entsteht an der Eintrittsseite; so trifft sie weniger Kopf und Augen des Operateurs.' },
    { q: 'Wie lange werden Aufzeichnungen einer Strahlentherapie aufbewahrt?', a: '30 Jahre (§ 85 StrlSchG).' },
    { q: 'Wie oft ist die Strahlenschutz-Unterweisung nötig?', a: 'Vor dem ersten Einsatz und danach mindestens einmal im Jahr.' }
  ],
  pruefung: [
    { q: 'Sie wollen nachts bei einem Sturzpatienten eine Röntgenaufnahme anordnen, haben aber selbst keine Fachkunde. Wie gehen Sie vor?', a: 'Die rechtfertigende Indikation darf nur ein Arzt mit Fachkunde im Strahlenschutz stellen. Ich stelle deshalb die klinische Fragestellung und kontaktiere den diensthabenden Radiologen, der die Indikation vor Ort oder im Rahmen der Teleradiologie stellt. Vorher prüfe ich, ob eine strahlenfreie Methode genügt und ob Voraufnahmen vorliegen. Bei Frauen im gebärfähigen Alter frage ich nach einer Schwangerschaft. Indikation und Untersuchung werden dokumentiert.' },
    { q: 'Was sind die Grundprinzipien des Strahlenschutzes?', a: 'Rechtfertigung: Die Untersuchung muss mehr nützen als schaden. Optimierung nach dem ALARA-Prinzip: Die Dosis so gering wie vernünftigerweise möglich halten. Dosisbegrenzung: Grenzwerte für beruflich Exponierte einhalten. Praktisch helfen die A-Regeln: Abstand, kurze Aufenthaltsdauer, Abschirmung mit Blei und geringe Aktivität.' },
    { q: 'Welche Besonderheiten gelten bei Kindern?', a: 'Kinder sind strahlenempfindlicher und haben eine lange Lebenszeit vor sich, in der stochastische Schäden wie Krebs auftreten können. Ich bevorzuge daher Sonographie oder MRT, nutze kinderspezifische Protokolle mit niedriger Dosis, blende eng auf die untersuchte Region ein und vermeide Wiederholungen. Bleischutz verwende ich nur dort, wo er für die Untersuchung empfohlen ist. Die Eltern kläre ich über Nutzen und Risiko auf.' },
    { q: 'Eine Kollegin arbeitet mit dem C-Bogen im OP. Was muss sie beachten?', a: 'Sie gilt als beruflich strahlenexponiert und trägt ein amtliches Personendosimeter unter der Bleischürze, das monatlich ausgewertet wird. Sie nutzt Bleischürze, Schilddrüsenschutz und am besten eine Bleiglasbrille, hält Abstand und kurze Durchleuchtungszeiten ein. Der Grenzwert liegt bei 20 mSv effektiver Dosis pro Jahr, für die Augenlinse bei 20 mSv. Eine Schwangerschaft sollte sie früh mitteilen, damit die Dosis für das Kind unter 1 mSv bleibt.' },
    { q: 'Eine Patientin erfährt eine Woche nach einem CT des Abdomens, dass sie schwanger ist. Was sagen und tun Sie?', a: 'Ich nehme die Sorge ernst und erkläre ruhig, dass bei einer einzelnen üblichen Untersuchung meist keine Fehlbildung zu erwarten ist. Dafür nimmt man eine Schwelle von etwa 50 bis 100 mSv an der Gebärmutter (Uterus) an, und die liegt in der Regel deutlich höher als die Dosis der Untersuchung. Ein kleines zusätzliches Krebsrisiko für das Kind lässt sich nicht ganz ausschließen. Ich informiere den Oberarzt und lasse die Dosis vom Medizinphysik-Experten berechnen. Danach wird die Patientin gynäkologisch beraten. Alles wird dokumentiert, und ich rate nicht vorschnell zu einem Abbruch.' },
    { q: 'Ein 8-jähriges Kind kommt nach einem schweren Fahrradsturz bewusstseinsgetrübt in die Notaufnahme. Machen Sie ein CT?', a: 'Ja. Bei Bewusstseinstrübung nach schwerem Unfall ist eine Hirnblutung möglich, und die Zeit zählt. Hier überwiegt der Nutzen das Strahlenrisiko deutlich. Ich sichere zuerst Atemweg, Atmung und Kreislauf, rufe Oberarzt, Kinderchirurgie oder Neurochirurgie und den Radiologen, der die rechtfertigende Indikation stellt. Untersucht wird mit einem Kinderprotokoll und nur die nötige Region. Wäre das Kind wach, unauffällig und der Sturz leicht, würde ich es stattdessen beobachten oder ein MRT erwägen.' },
    { q: 'Erklären Sie mir den Unterschied zwischen stochastischer und deterministischer Strahlenwirkung.', a: 'Deterministische Schäden entstehen, wenn so viele Zellen sterben, dass das Gewebe ausfällt. Deshalb gibt es eine Schwellendosis, und darüber nimmt die Schwere mit der Dosis zu. Beispiele sind Hautrötung, Katarakt und akute Strahlenkrankheit. Stochastische Schäden entstehen durch eine falsch reparierte DNA in einzelnen Zellen. Man nimmt keine Schwelle an, und mit der Dosis steigt nur die Wahrscheinlichkeit, nicht die Schwere. Beispiele sind Leukämie und andere Krebserkrankungen. In der Diagnostik geht es fast immer um das stochastische Risiko.' }
  ],
  mcqs: [
    { q: 'Wer darf die rechtfertigende Indikation für ein CT stellen?', options: ['Jeder approbierte Arzt', 'Ein Arzt mit Fachkunde im Strahlenschutz', 'Die MTR nach ärztlicher Anordnung', 'Der Strahlenschutzbeauftragte ohne Arztstatus'], answer: 1, explain: ['Falsch: Approbation allein genügt nicht.', 'Richtig: Fachkunde im Strahlenschutz ist Voraussetzung (§ 83 StrlSchG).', 'Falsch: MTR führen die Untersuchung technisch durch, stellen aber keine Indikation.', 'Falsch: Die Indikation ist eine ärztliche Aufgabe.'] },
    { q: 'Der Abstand zur Strahlenquelle wird verdreifacht. Die Dosisleistung beträgt dann …', options: ['ein Drittel', 'ein Sechstel', 'ein Neuntel', 'unverändert'], answer: 2, explain: 'Abstandsquadratgesetz: Dosis ~ 1/r² → 1/3² = 1/9.' },
    { q: 'Welcher Strahlenschaden ist stochastisch?', options: ['Strahlenkatarakt', 'Hauterythem', 'Strahleninduzierte Leukämie', 'Akute Strahlenkrankheit'], answer: 2, explain: ['Falsch: deterministisch (Schwelle).', 'Falsch: deterministisch.', 'Richtig: Krebs ist stochastisch – keine Schwelle, die Wahrscheinlichkeit steigt mit der Dosis.', 'Falsch: deterministisch.'] },
    { q: 'Wie hoch ist der Jahresgrenzwert der effektiven Dosis für beruflich strahlenexponierte Erwachsene?', options: ['1 mSv', '6 mSv', '20 mSv', '50 mSv', '400 mSv'], answer: 2, explain: ['Falsch: Grenzwert für die Bevölkerung bzw. unter 18 Jahren.', 'Falsch: Grenze des Kontrollbereichs.', 'Richtig: 20 mSv pro Kalenderjahr.', 'Falsch: früherer Wert vor 2001; heute nur als Ausnahme für ein einzelnes Jahr mit Erlaubnis der Behörde.', 'Falsch: Berufslebensdosis.'] },
    { q: 'Eine Schwangere (10. Woche) hat nach einem Autounfall einen instabilen Kreislauf, der Ultraschall des Bauchs ist unklar. Was ist richtig?', options: ['Kein CT, weil sie schwanger ist', 'Zuerst ein MRT, auch wenn es lange dauert', 'Stabilisieren und das notwendige CT durchführen', 'Erst die schriftliche Zustimmung des Vaters einholen'], answer: 2, explain: ['Falsch: Eine Schwangerschaft verbietet keine lebensrettende Untersuchung. Richtig wäre: Nutzen und Risiko abwägen, hier überwiegt der Nutzen.', 'Falsch: Das MRT dauert lange, und der Zugang zur instabilen Patientin ist schlecht. Es passt bei stabilen Patientinnen.', 'Richtig: Das Überleben der Mutter ist der beste Schutz für das Kind. Merkhilfe: erst die Mutter, dann das Milligray.', 'Falsch: Der Vater hat kein Entscheidungsrecht. Die Patientin entscheidet selbst; kann sie es nicht, gilt ihr mutmaßlicher Wille.'] },
    { q: 'Sie stehen am C-Bogen 1 Meter vom Patienten entfernt und gehen auf 2 Meter zurück. Was passiert mit Ihrer Dosisleistung?', options: ['Sie halbiert sich', 'Sie sinkt auf ein Viertel', 'Sie bleibt mit Bleischürze gleich', 'Sie sinkt auf ein Achtel'], answer: 1, explain: ['Falsch: Die Dosis fällt nicht linear mit dem Abstand, sondern mit dem Quadrat.', 'Richtig: Doppelter Abstand, 1/2² = ein Viertel.', 'Falsch: Die Schürze schirmt zusätzlich ab, der Abstand wirkt trotzdem.', 'Falsch: Ein Achtel wäre die dritte Potenz. Merkhilfe: Abstand zum Quadrat.'] },
    { q: 'Ein Patient mit seit drei Tagen bestehendem Kreuzschmerz ohne Warnzeichen wünscht ein Röntgenbild. Was tun Sie?', options: ['Röntgen, weil der Patient es wünscht', 'CT, weil es genauer ist', 'Keine Bildgebung, erklären, behandeln und bei Verschlechterung neu beurteilen', 'Röntgen, weil die Dosis klein ist'], answer: 2, explain: ['Falsch: Ein Wunsch ersetzt keine rechtfertigende Indikation. Richtig wäre, die Sorge anzusprechen.', 'Falsch: Mehr Dosis ohne Nutzen, dazu harmlose Zufallsbefunde.', 'Richtig: Das Bild würde die Behandlung nicht ändern. Bei Lähmung, Blasenstörung, Fieber, Tumor oder Unfall wäre es anders.', 'Falsch: Auch eine kleine Dosis braucht einen Nutzen. Merkhilfe: Ohne Konsequenz keine Strahlung.'] }
  ],
  fall: {
    titel: 'Sturz auf die Hand – und die Regel ist überfällig',
    grund: 'Frau K., 29 Jahre, kommt nachts um 1:40 Uhr in die Notaufnahme, weil nach einem Fahrradsturz das rechte Handgelenk stark schmerzt.',
    anamnese: 'Triage: normal, kein Schockzeichen. „Wie sind Sie gestürzt?“ – auf die ausgestreckte rechte Hand, vor einer Stunde. „Haben Sie den Kopf angeschlagen, waren Sie bewusstlos?“ – nein, Helm getragen. „Kribbeln die Finger?“ – nein. „Könnten Sie schwanger sein? Wann war Ihre letzte Regel?“ – „Vor fünf Wochen, eigentlich müsste sie längst da sein.“ „Haben Sie Bauchschmerzen oder Blutungen?“ – nein. „Wurde die Hand schon einmal geröntgt?“ – nie. Keine Vorerkrankungen, keine Medikamente, keine Allergien, Rechtshänderin.',
    befunde: 'Blutdruck 122/74 mmHg, Puls 84/min, Atemfrequenz 14/min, SpO₂ 99 %, Temperatur 36,7 °C. Rechtes Handgelenk geschwollen, Druckschmerz über dem körperfernen Radius, keine sichtbare Fehlstellung, Haut geschlossen. Tabatière nicht druckschmerzhaft. Durchblutung, Beweglichkeit der Finger und Gefühl intakt. Ellenbogen, Schulter, Kopf, Wirbelsäule und Bauch unauffällig.',
    diagnostik: 'β-hCG im Urin positiv. Röntgen rechtes Handgelenk in zwei Ebenen (eng eingeblendet, effektive Dosis etwa 0,01 mSv): nicht verschobene Fraktur des distalen Radius außerhalb des Gelenks, Handwurzel regelrecht.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 29 Jahre, vorstellen, die sich nach einem Fahrradsturz auf die ausgestreckte Hand mit Schmerzen im rechten Handgelenk vorgestellt hat. Klinisch bestand Druckschmerz über dem distalen Radius, Durchblutung, Motorik und Sensibilität sind intakt. Der Schwangerschaftstest ist positiv, die letzte Regel war vor fünf Wochen. Nach Rücksprache mit dem fachkundigen Radiologen wurde die Hand geröntgt, weil das Bild die Behandlung bestimmt und die Gebärmutter weit außerhalb des Strahlenfeldes liegt. Es zeigt sich eine nicht verschobene distale Radiusfraktur. Ich schlage Ruhigstellung, Schmerztherapie mit Paracetamol, unfallchirurgische Kontrolle und eine gynäkologische Vorstellung vor.',
      diagnose: 'Nicht dislozierte extraartikuläre distale Radiusfraktur rechts bei neu festgestellter Frühschwangerschaft.',
      ddx: 'Kahnbeinfraktur (Tabatière druckschmerzhaft, anfangs oft im Röntgen unsichtbar); Prellung oder Bandverletzung (Röntgen ohne Fraktur); Luxation der Handwurzel (Fehlstellung, gestörte Handwurzelbögen, oft Gefühlsstörung am Daumen); Ulnafraktur (Druckschmerz auf der Kleinfingerseite).',
      vorgehen: 'Schritt 1: Durchblutung, Motorik und Sensibilität prüfen, Schiene, Hand hoch, kühlen. Schritt 2: β-hCG, weil die Regel überfällig ist. Schritt 3: Indikation prüfen. Ultraschall kann eine Fraktur zeigen, ersetzt für die Behandlungsplanung beim Erwachsenen das Röntgen aber meist nicht. Ohne Bild könnte eine Verschiebung übersehen werden. Schritt 4: Sie haben keine Fachkunde und rufen den diensthabenden Radiologen an; er stellt die rechtfertigende Indikation. Schritt 5: Patientin informieren: „Wir röntgen nur Ihr Handgelenk. Ihr Kind bekommt dabei praktisch keine Strahlung ab.“ Sie stimmt zu. Schritt 6: zwei Ebenen, eng eingeblendet, Rumpf neben dem Strahl. Der Partner wartet draußen. Schritt 7: Dokumentieren: Schwangerschaft, Abwägung, wer die Indikation gestellt hat, Zeitpunkt, Dosis, Befund. Der unfallchirurgische Oberarzt wird über Fraktur und Schwangerschaft informiert, bei Verschiebung, offener Wunde oder Gefühlsstörung sofort.',
      therapie: 'Unterarmgips oder Schiene, zunächst gespalten, weil die Hand noch anschwillt. Paracetamol 500–1000 mg, höchstens 4 × täglich (maximal 4 g, Abstand mindestens 6 Stunden), so kurz wie möglich; nicht bei schwerer Leberschädigung. Durchblutung und Gefühl nach dem Anlegen und am nächsten Tag kontrollieren. Röntgenkontrollen nur, wenn sie die Behandlung ändern, hier meist nach etwa einer Woche, weil der Bruch verrutschen kann. Folsäure 400 µg täglich, Termin in der Gynäkologie in den nächsten Tagen (Sitz der Schwangerschaft prüfen). Mitgeben: „Bei blauen, kalten oder tauben Fingern, stärkeren Schmerzen, Bauchschmerz oder Blutung kommen Sie sofort wieder.“ Im Arztbrief stehen Röntgen, Dosis und Schwangerschaft.'
    }
  }
});
