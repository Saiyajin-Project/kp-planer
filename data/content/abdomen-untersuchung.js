STUDY_CONTENT.add({
  units: ['abdomen-untersuchung'],
  title: 'Körperliche Untersuchung Abdomen',
  verified: '2026-12-22',
  tiefe: 'voll',
  guidelines: [
    'S2k-Leitlinie Komplikationen der Leberzirrhose – Aszites, spontan bakterielle Peritonitis (DGVS, AWMF 021-017, 2019)',
    'Internationale Leitlinie zur Behandlung der Leistenhernie (HerniaSurge Group, 2018; Aktualisierung 2023)'
  ],
  sources: ['Lernkarten S. 65–73', 'Lehrbuch KP Medizin S. 339–341', '50 EKG-Fälle S. 208'],
  lecture: [
    { h: '1. Einführung', html: `<p>Die <b>Untersuchung des Abdomens</b> (Bauch) braucht nur Augen, Ohren, Hände und ein Stethoskop. Sie klärt in fünf bis zehn Minuten: Ist das ein Notfall für die Chirurgie?</p>
<ul><li><b>Im Alltag:</b> bei jeder Aufnahme, bei jedem Bauchschmerz, täglich nach Bauchoperationen und bei Leberkranken.</li>
<li><b>In der Prüfung:</b> Sie untersuchen oft einen echten Patienten und beschreiben laut, was Sie tun.</li></ul>
<p class="kt"><b>Merke:</b> Bei jeder Aufnahme wird der Bauch untersucht, unabhängig vom Aufnahmegrund.</p>` },
    { h: '2. Grundlagen', html: `<p>Zwei Linien durch den Nabel teilen den Bauch in vier <b>Quadranten</b>. Oberbauchmitte heißt <b>Epigastrium</b>, um den Nabel <b>periumbilikal</b>.</p>
<table><tr><th>Ort</th><th>Organe</th><th>Daran denken</th></tr>
<tr><td>Rechter Oberbauch</td><td>Leber, Gallenblase, Duodenum</td><td>Gallenkolik, Cholezystitis, Hepatitis, Pneumonie rechts unten</td></tr>
<tr><td>Epigastrium</td><td>Magen, Pankreas, Aorta</td><td>Ulkus, Pankreatitis, <b>Hinterwandinfarkt</b>, Aortenaneurysma</td></tr>
<tr><td>Linker Oberbauch</td><td>Milz, Magen, Pankreasschwanz</td><td>Milzruptur, Milzinfarkt, Pankreatitis</td></tr>
<tr><td>Rechter Unterbauch</td><td>Appendix, Zökum, Ovar, Ureter</td><td>Appendizitis, Morbus Crohn, Extrauteringravidität, Harnleiterstein</td></tr>
<tr><td>Linker Unterbauch</td><td>Sigma, Ovar, Ureter</td><td>Sigmadivertikulitis, Harnleiterstein, gynäkologische Ursachen</td></tr></table>
<table><tr><th></th><th>Viszeraler Schmerz</th><th>Somatischer Schmerz</th></tr>
<tr><td>Quelle</td><td>Inneres Bauchfell (Peritoneum viscerale): meldet Dehnung, ungenau</td><td>Äußeres Bauchfell (Peritoneum parietale): Nerven wie die Haut</td></tr>
<tr><td>Gefühl</td><td>Dumpf, wellenförmig, in der Mitte</td><td>Scharf, mit einem Finger zu zeigen</td></tr>
<tr><td>Patient</td><td>Läuft herum</td><td>Liegt still</td></tr></table>
<ul><li><b>Appendizitis</b> zeigt beides nacheinander: erst dumpf um den Nabel, Stunden später scharf rechts unten.</li>
<li><b>Abwehrspannung:</b> Dieselben Nerven versorgen äußeres Bauchfell und Bauchmuskeln. Bei Entzündung spannen sich die Muskeln reflexhaft an.</li></ul>
<p class="kt"><b>Merke:</b> Echte Abwehrspannung bleibt bei Ablenkung und Ausatmung bestehen, Anspannung durch Angst oder Kälte nicht.</p>` },
    { h: '3. Indikation und Vorbereitung', html: `<p><b>Indikation:</b> Bauchbeschwerden, Gelbsucht, Blutung, unklares Fieber, Gewichtsverlust, nach Operation oder Unfall, jede Aufnahme. Keine Kontraindikation. <b>Vorsicht</b> bei Verdacht auf Aortenaneurysma (nur sanft tasten), verletzter Milz, Mononukleose und frischen Wunden.</p>
<table><tr><th>Schritt</th><th>Warum?</th></tr>
<tr><td>Hände desinfizieren, vorstellen: „Ich möchte Ihren Bauch untersuchen. Sind Sie einverstanden?“</td><td>Ohne Einwilligung keine Untersuchung</td></tr>
<tr><td>„Müssen Sie noch zur Toilette?“</td><td>Volle Blase täuscht einen Tumor vor</td></tr>
<tr><td>Tür schließen, Begleitperson anbieten</td><td>Scham spannt an</td></tr>
<tr><td>Flach lagern, Beine angewinkelt, frei von Brustwarzen bis Leisten</td><td>Muskeln entspannt, keine Hernie übersehen</td></tr>
<tr><td>Hände und Stethoskop anwärmen, rechts stehen</td><td>Kälte spannt an; Leber von rechts tasten</td></tr>
<tr><td>„Zeigen Sie mit einem Finger, wo es am meisten wehtut.“</td><td>Dort zuletzt tasten, sonst spannt alles an</td></tr></table>
<p class="kt"><b>Merke:</b> Einverständnis, leere Blase, angewinkelte Beine, warme Hände, schmerzhafte Stelle zuletzt.</p>` },
    { h: '4. Leitsymptome des Bauches', html: `<table><tr><th>Beschwerde</th><th>Was passiert?</th><th>Worauf achten?</th></tr>
<tr><td>Kolik (wellenförmig)</td><td>Hohlorgan zieht sich gegen ein Hindernis zusammen</td><td>Unruhe, klingende Darmgeräusche, Nierenlager, Murphy-Zeichen</td></tr>
<tr><td>Dauerschmerz, schlimmer bei Bewegung</td><td>Äußeres Bauchfell (Peritoneum) gereizt</td><td>Abwehrspannung, Loslassschmerz</td></tr>
<tr><td>Kein Stuhl, keine Winde, Erbrechen</td><td><b>Ileus</b>: Darminhalt steht</td><td>Blähbauch, Narben, <b>alle Bruchpforten</b>, rektal</td></tr>
<tr><td>Gelbe Augen, dunkler Urin, heller Stuhl</td><td>Bilirubin staut sich</td><td>Leberrand, Gallenblase, Leberhautzeichen</td></tr>
<tr><td>Bauch wird dicker</td><td>Fünf F: Fett, Flüssigkeit, Flatus, Fäzes, Fetus; Tumor, volle Blase</td><td>Flankendämpfung, Tympanie, Resistenz</td></tr>
<tr><td>Schwarzer oder blutiger Stuhl</td><td>Blutung im Verdauungstrakt</td><td>Puls, Blutdruck, Fingerling</td></tr></table>
<p class="kt"><b>Merke:</b> Bei Ileus Narben und Bruchpforten ansehen: Verwachsungen und eingeklemmte Hernien sind häufige Ursachen.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Kamen die Schmerzen plötzlich oder nach und nach?“</td><td>Schlagartig: Perforation, Gefäßverschluss, Ruptur. Langsam: Entzündung</td></tr>
<tr><td>„Wo hat es angefangen, wo ist es jetzt? Zieht es irgendwohin?“</td><td>Nabel → rechts unten: Appendizitis; Rücken: Pankreatitis, Aorta; rechte Schulter: Galle; Leiste: Harnleiterstein</td></tr>
<tr><td>„Kommt es in Wellen? Können Sie stillliegen?“</td><td>Kolik oder Bauchfellreizung</td></tr>
<tr><td>„Haben Sie erbrochen? Wann zuletzt Stuhlgang, wann Winde?“</td><td>Ileus</td></tr>
<tr><td>„War Blut dabei oder der Stuhl schwarz?“</td><td>Blutung</td></tr>
<tr><td>„Brennt es beim Wasserlassen? Ist der Urin dunkel oder blutig?“</td><td>Harnwegsinfekt, Stein, Gallenstau</td></tr>
<tr><td>„Wann war die letzte Regel? Könnten Sie schwanger sein?“</td><td>Im gebärfähigen Alter immer Schwangerschaftstest</td></tr>
<tr><td>„Wurden Sie am Bauch operiert? Beule in der Leiste?“</td><td>Briden, Hernie</td></tr>
<tr><td>„Nehmen Sie Schmerzmittel, Blutverdünner, Kortison? Alkohol?“</td><td>Ulkus, Blutung, Leber, Pankreatitis; Kortison schwächt Bauchzeichen ab</td></tr></table>
<p class="kt"><b>Merke:</b> Immer fragen: schlagartig oder langsam, letzter Stuhl und Windabgang, Voroperationen, Schwangerschaft.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p><b>Reihenfolge: Inspektion → Auskultation → Perkussion → Palpation.</b> Klopfen und Drücken verändern die Darmgeräusche, Tasten schmerzt am meisten. Vorher Vitalwerte messen.</p>
<ol><li><b>Inspektion:</b> Liegt der Patient still? Form, Haut, <b>Narben</b>, Stoma, Venen, Pulsationen. „Heben Sie den Kopf und husten Sie“: zeigt Hernien und Bauchfellreizung.</li>
<li><b>Auskultation:</b> alle vier Quadranten, normal gurgelnd. „Keine Darmgeräusche“ erst nach mindestens einer Minute je Quadrant. Danach Aorta, Nieren- und Beckenarterien: Rauschen = Enge oder Aneurysma.</li>
<li><b>Perkussion:</b> <b>tympanitisch</b> = Luft, <b>gedämpft</b> = Organ, Tumor, Flüssigkeit. Leber in der Medioklavikularlinie von der Lunge abwärts klopfen, normal etwa 7–12 cm.</li>
<li><b>Palpation:</b> <b>ins Gesicht</b> schauen. Erst oberflächlich (etwa 1 cm) auf Druckschmerz und Abwehrspannung, fern vom Schmerz beginnen. Dann tief auf <b>Resistenzen</b>: Ort, Größe, Oberfläche, Verschieblichkeit, Schmerz.</li></ol>
<table><tr><th>Ziel</th><th>So geht es</th><th>Normal</th></tr>
<tr><td>Leber</td><td>Im rechten <b>Unterbauch</b> beginnen, bei tiefer Einatmung Richtung Rippenbogen tasten</td><td>Rand höchstens knapp tastbar, weich, glatt</td></tr>
<tr><td>Gallenblase (Murphy-Zeichen)</td><td>Unter den rechten Rippenbogen drücken, tief einatmen lassen</td><td>Kein Abbruch der Einatmung</td></tr>
<tr><td>Milz</td><td>Vom linken Unterbauch zum Rippenbogen, sonst Rechtsseitenlage</td><td>Nicht tastbar</td></tr>
<tr><td>Aorta</td><td>Oberhalb des Nabels beidhändig sanft</td><td>Schmal; über etwa 3 cm: Sonographie</td></tr>
<tr><td>Aszites</td><td>Vom Nabel zur Flanke klopfen, auf die Seite drehen, erneut klopfen</td><td>Dämpfung wandert nicht</td></tr>
<tr><td>Nierenlager</td><td>Vorwarnen, im Sitzen vorsichtig klopfen, gesunde Seite zuerst</td><td>Kein Schmerz</td></tr></table>
<ul><li><b>Loslassschmerz:</b> ankündigen, nur einmal prüfen. Husten oder leichtes Beklopfen ist schonender.</li>
<li><b>Bruchpforten:</b> Nabel, Narben, Leisten, Schenkel; beidseits, im Liegen und Stehen, beim Husten. Ist die Hernie <b>reponibel</b> (zurückschiebbar)?</li>
<li><b>Leistenhernie beim Mann:</b> Kleinfinger durch die Skrotalhaut in den äußeren Leistenring führen, husten lassen.</li>
<li><b>Digitale rektale Untersuchung (DRU):</b> in der Prüfung nur nennen, bei Blutung, Ileus und akutem Abdomen wirklich durchführen.</li>
<li><b>Ablauf der DRU:</b> Einverständnis, Linksseitenlage, Gleitmittel; Schließmuskel, Schleimhaut, Prostata, <b>Douglas-Raum</b> (tiefster Punkt der Bauchhöhle), Blut am Fingerling.</li></ul>
<p class="kt"><b>Merke:</b> Am Bauch erst hören, dann klopfen, dann tasten.</p>` },
    { h: '7. Befunde und ihre Bedeutung', html: `<table><tr><th>Befund</th><th>Bedeutung</th></tr>
<tr><td>Spider naevi, Palmarerythem, Bauchglatze, Caput medusae</td><td>Zirrhose: Östrogenabbau gestört, Pfortaderdruck hoch</td></tr>
<tr><td>Blaue Flecken: Nabel (<b>Cullen</b>), Flanke (<b>Grey-Turner</b>)</td><td>Schwere Pankreatitis, Blutung im Bauch; selten</td></tr>
<tr><td>Klingende, metallische Darmgeräusche</td><td>Früher mechanischer Ileus: Darm arbeitet gegen das Hindernis</td></tr>
<tr><td>„Totenstille“</td><td>Paralytischer Ileus, Peritonitis, später mechanischer Ileus</td></tr>
<tr><td>Peritonismus an einer Stelle</td><td>Lokale Entzündung, z. B. Appendizitis</td></tr>
<tr><td>Ganzer Bauch bretthart</td><td>Diffuse Peritonitis, Perforation</td></tr>
<tr><td>Prall-teigig (Gummibauch)</td><td>Pankreatitis: Entzündung liegt hinter dem Bauchfell (Peritoneum)</td></tr>
<tr><td><b>Carnett-Zeichen:</b> Druckschmerz beim Kopfheben stärker</td><td>Ursache in der Bauchwand</td></tr>
<tr><td>Leber weich, schmerzhaft / hart, knotig</td><td>Hepatitis, Rückstau / Zirrhose, Metastasen</td></tr>
<tr><td>Tastbare Milz</td><td>Portale Hypertension, Mononukleose, Leukämie, Lymphom</td></tr>
<tr><td>Nierenlager klopfschmerzhaft</td><td>Pyelonephritis (Fieber), Harnstau (Kolik)</td></tr></table>
<p><b>Peritonismus</b> = Abwehrspannung, Loslass- und Erschütterungsschmerz. Bei Alten, unter Kortison und bei Adipositas kann die Abwehrspannung trotz Peritonitis fehlen.</p>
<ul><li><b>Leber immer oben und unten bestimmen:</b> Ein Lungenemphysem drückt sie nach unten und täuscht eine Vergrößerung vor. Bei fortgeschrittener Zirrhose ist sie oft klein.</li>
<li><b>Courvoisier-Zeichen:</b> Ein Tumor verschließt den Gallengang langsam, die Gallenblase dehnt sich schmerzlos. Bei Steinen ist sie meist narbig geschrumpft und kann das nicht.</li></ul>
<p>Bei Appendizitis sind oft nicht alle Zeichen vorhanden:</p>
<table><tr><th>Appendizitiszeichen</th><th>So prüfen Sie</th></tr>
<tr><td>McBurney-Punkt</td><td>Linie rechte Spina iliaca anterior superior (SIAS, vorderer oberer Darmbeinstachel)–Nabel, äußeres Drittel drücken</td></tr>
<tr><td>Lanz-Punkt</td><td>Linie zwischen beiden Spinae iliacae anteriores superiores, rechter Drittelpunkt</td></tr>
<tr><td>Blumberg-Zeichen</td><td>Links eindrücken, loslassen: Schmerz rechts</td></tr>
<tr><td>Rovsing-Zeichen</td><td>Dickdarm (Kolon) Richtung Zökum ausstreichen: Schmerz rechts</td></tr>
<tr><td>Psoaszeichen</td><td>Rechtes Bein gegen Widerstand heben (retrozökale Lage)</td></tr>
<tr><td>Baldwin-Zeichen</td><td>Gehobenes rechtes Bein fallen lassen: Flankenschmerz (retrozökale Lage)</td></tr>
<tr><td>Douglas-Schmerz</td><td>Schmerz vorn oben bei der DRU</td></tr></table>
<p class="kt"><b>Merke:</b> Bretthart = Perforation oder Peritonitis bis zum Beweis des Gegenteils.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<table class="mix"><tr><th>Befund A</th><th>Befund B</th></tr>
<tr><td><b>Kolik:</b> unruhig, Wellen, Bauch dazwischen weich</td><td><b>Peritonitis:</b> liegt still, Dauerschmerz, Abwehrspannung</td></tr>
<tr><td><b>Mechanischer Ileus:</b> klingend, Koliken, schwallartiges Erbrechen</td><td><b>Paralytischer Ileus:</b> Stille, Blähbauch, Dauerdruck</td></tr>
<tr><td><b>Murphy:</b> Schmerz stoppt Einatmung, Cholezystitis</td><td><b>Courvoisier:</b> pralle, schmerzlose Gallenblase, Ikterus, Tumorverdacht</td></tr>
<tr><td><b>Aszites:</b> Flanken gedämpft, Dämpfung wandert</td><td><b>Meteorismus</b> (Luft): überall tympanitisch. <b>Adipositas:</b> Nabel eingezogen</td></tr>
<tr><td><b>Milz:</b> atemverschieblich, kein Spalt zum Rippenbogen, gedämpft</td><td><b>Linke Niere:</b> von hinten und vorn tastbar, darüber Tympanie</td></tr>
<tr><td><b>Leistenhernie:</b> oberhalb des Leistenbandes (Lig. inguinale), meist Männer</td><td><b>Schenkelhernie:</b> unterhalb, ältere Frauen, klemmt häufig ein</td></tr>
<tr><td><b>Indirekte Leistenhernie:</b> seitlich der Vasa epigastrica inferiora, Anprall Fingerspitze</td><td><b>Direkte:</b> innen davon, Anprall Fingerbeere, erworben</td></tr>
<tr><td><b>Bauchursache:</b> passender Tastbefund</td><td><b>Hinterwandinfarkt, Pneumonie:</b> Bauch meist weich; EKG, Troponin, Lunge abhören</td></tr>
<tr><td><b>Volle Blase:</b> nach Entleerung weg</td><td><b>Tumor, Schwangerschaft:</b> bleibt; Schwangerschaftstest</td></tr></table>
<p class="kt"><b>Merke:</b> Bei Oberbauchschmerz ohne passenden Tastbefund an das Herz denken und ein EKG schreiben.</p>` },
    { h: '9. Erste Maßnahmen nach dem Befund', html: `<table><tr><th>Befund</th><th>Nächster Schritt</th></tr>
<tr><td><b>Bretthart oder instabil</b></td><td>ABCDE, zwei große Zugänge, Laktat, Gerinnung, Kreuzprobe, <b>sofort Chirurgie und Oberarzt</b>, nüchtern; CT nur, wenn der Zustand es zulässt</td></tr>
<tr><td>Lokaler Peritonismus</td><td>Blutbild, CRP, Lipase, Leberwerte, Kreatinin, Urin, Schwangerschaftstest, Sonographie, chirurgisches Konsil</td></tr>
<tr><td>Ileuszeichen</td><td>Nüchtern, Magensonde, Flüssigkeit, Elektrolyte, CT mit Kontrastmittel, Chirurgie: Abgeschnürter Darm stirbt ab</td></tr>
<tr><td>Schmerzhafte, nicht reponible Hernie</td><td>Nüchtern, sofort Chirurgie, <b>nicht</b> mit Gewalt zurückdrücken: Darm kann abgestorben sein</td></tr>
<tr><td>Neuer Aszites</td><td>Sonographie, dann diagnostische Parazentese (Punktion); ab 250 neutrophilen Granulozyten/µl spontan bakterielle Peritonitis: sofort behandeln</td></tr>
<tr><td>Breite Pulsation</td><td>Sofort Sonographie; mit Schmerz oder Schock Gefäßchirurgie, CT-Angiographie</td></tr></table>
<p><b>Schmerzmittel nicht zurückhalten:</b> Der entspannte Patient lässt sich sogar besser untersuchen.</p>
<table><tr><th>Mittel</th><th>Dosis</th><th>Achtung</th></tr>
<tr><td><b>Metamizol</b></td><td>1 g Kurzinfusion über 15 Minuten, bis 4×/Tag</td><td>Nicht bei Allergie, früherer Agranulozytose, Knochenmarksstörung, instabilem Kreislauf. Über Fieber und Halsschmerz aufklären. Zu schnell: Blutdruckabfall</td></tr>
<tr><td><b>Piritramid</b></td><td>3,75–7,5 mg langsam i. v., nach Wirkung wiederholen</td><td>Atmung, Sättigung, Wachheit überwachen; Vorsicht bei Alten, Schlafapnoe; macht Übelkeit, trägen Darm</td></tr>
<tr><td><b>Butylscopolamin</b> (Krämpfe)</td><td>20 mg langsam i. v.</td><td>Nicht bei mechanischem Ileus, Tachyarrhythmie, Engwinkelglaukom, Myasthenia gravis, Harnverhalt</td></tr></table>
<p class="kt"><b>Merke:</b> Erst Befund dokumentieren, dann früh Schmerzmittel geben.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage:</b> Die Pflege schätzt die Dringlichkeit ein und misst Vitalwerte.</li>
<li><b>Anamnese, Befund, Zugang, Blut.</b> Nüchtern lassen, bis klar ist, dass nicht operiert wird.</li>
<li><b>Sonographie im KIS anfordern</b> mit Frage: „Abwehrspannung rechter Unterbauch, Fieber 38,2 °C – Appendizitis?“</li>
<li><b>Chirurgie anrufen</b> nach SBAR: „24-jährige Patientin, seit 12 Stunden Schmerz rechts unten. Schwangerschaftstest negativ. McBurney positiv, CRP 68. Verdacht Appendizitis. Bitte jetzt ansehen.“</li>
<li><b>Oberarzt sofort</b> bei diffuser Abwehrspannung, Schock, nicht reponibler Hernie, Aneurysmaverdacht und starkem Schmerz bei weichem Bauch (Mesenterialischämie).</li>
<li><b>Aufklären:</b> „Ich untersuche Sie in ein bis zwei Stunden noch einmal. Bitte essen und trinken Sie bis dahin nichts.“</li>
<li><b>Verlauf:</b> dieselbe Person tastet nach 1–2 Stunden erneut.</li>
<li><b>Nach Bauchoperation:</b> „Gehen Winde ab?“ Neue Abwehrspannung, Fieber oder Herzrasen: Anastomoseninsuffizienz (undichte Naht).</li></ol>
<p><b>Normalbefund:</b> „Bauchdecke weich, kein Druckschmerz, keine Abwehrspannung, keine Resistenzen. Darmgeräusche regelrecht. Leber am Rippenbogen, Milz nicht palpabel. Nierenlager frei, Bruchpforten geschlossen. DRU nicht durchgeführt.“</p>
<p class="kt"><b>Merke:</b> Uhrzeit und Befund notieren; nie einen Normalbefund schreiben, den Sie nicht geprüft haben.</p>` },
    { h: '11. Komplikationen, Notfälle und typische Fehler', html: `<table><tr><th>Notfall</th><th>Erkennen</th><th>Sofort</th></tr>
<tr><td><b>Perforation</b></td><td>Bretthart, still, kaltschweißig</td><td>Volumen, Blutkulturen, dann Antibiose, Chirurgie</td></tr>
<tr><td><b>Rupturiertes Aortenaneurysma</b></td><td>Rückenschmerz, Schock; Pulsation fehlt oft</td><td>Sonographie am Bett, Gefäßchirurgie, Blutprodukte</td></tr>
<tr><td><b>Eingeklemmte Hernie</b></td><td>Harte, schmerzhafte Beule, Ileuszeichen</td><td>Notfall-OP</td></tr>
<tr><td><b>Mesenterialischämie</b></td><td>Stärkster Schmerz, Bauch zunächst weich; Vorhofflimmern</td><td>CT-Angiographie, Gefäß- und Viszeralchirurgie</td></tr>
<tr><td><b>Milzruptur</b></td><td>Schmerz links oben, nach Unfall auch verzögert</td><td>Sonographie, Schockbehandlung</td></tr>
<tr><td><b>Rupturierte Extrauteringravidität</b></td><td>Unterbauchschmerz, Kreislaufschwäche</td><td>Schwangerschaftstest, Gynäkologie</td></tr></table>
<p><b>Typische Fehler:</b> auf der schmerzhaften Stelle beginnen, Schwangerschaftstest vergessen, Hernie oder große Leber übersehen, stark auf ein Aneurysma drücken, bei Männern den Hoden nicht ansehen (Hodentorsion).</p>
<p class="kt"><b>Merke:</b> Schock plus Bauchschmerz = Blutung oder Perforation, bis das Gegenteil bewiesen ist.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p>Mit dem Patienten Alltagssprache, mit dem Prüfer Fachsprache. <b>Antwortgerüst:</b></p>
<ol><li>Hände desinfizieren, vorstellen, Einverständnis.</li>
<li>Lagern, Schmerzort erfragen.</li>
<li>Inspektion → Auskultation → Perkussion → Palpation, Befund jeweils nennen.</li>
<li>Leber, Milz, Nierenlager, Bruchpforten.</li>
<li>„Eine digitale rektale Untersuchung würde ich anschließen.“</li>
<li>Befund, Verdacht, nächster Schritt; Patienten zudecken, danken.</li></ol>
<p><b>Nachfragen:</b> Warum erst auskultieren? McBurney und Lanz? Murphy oder Courvoisier? Aszites-Nachweis? Leberhautzeichen? Direkte oder indirekte Hernie?</p>
<p class="kt"><b>Merke:</b> Laut denken: Was tue ich, was finde ich, was bedeutet es, was folgt daraus?</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Reihenfolge der Notfalluntersuchung: Atemweg, Beatmung, Kreislauf, Bewusstsein, Entkleiden</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>DRU</dt><dd>digitale rektale Untersuchung</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>OP</dt><dd>Operation</dd><dt>SBAR</dt><dd>Situation, Background, Assessment, Recommendation</dd></dl>` }
  ],
  summary: [
    { h: 'Setting & Reihenfolge', points: [
      'Händedesinfektion, Vorstellung, Einverständnis; Rückenlage, Oberkörper frei, Arme neben dem Körper, Knierolle bzw. Beine angewinkelt (entspannt die Bauchdecke)',
      'Reihenfolge: Inspektion → Auskultation → Perkussion → Palpation – Auskultation vor Perkussion und Palpation, damit die Darmgeräusche nicht verändert werden',
      'Schmerzfern beginnen, zuerst oberflächlich, dann tief palpieren, dabei immer ins Gesicht des Patienten schauen',
      'Zum vollständigen Abdomenbefund gehören Bruchpforten und der Hinweis auf die digitale rektale Untersuchung (DRU); Befunde nach 4 Quadranten oder 9 Regionen angeben (Epigastrium, rechtes/linkes Hypochondrium, Flanken, Nabelregion, Leisten, Regio pubica); Narben und Drainagen dokumentieren'
    ] },
    { h: 'Inspektion', points: [
      'Allgemeinzustand (AZ) und Ernährungszustand (EZ: normal, adipös, kachektisch)',
      'Verhalten: ruhig liegend mit Schonhaltung bei Peritonitis (somatischer Schmerz: scharf, gut lokalisierbar, Erschütterung verstärkt) – unruhig, sich krümmend bei Kolik (viszeraler Schmerz: wellenförmig, dumpf, schlecht lokalisierbar, mit Übelkeit und Schwitzen)',
      'Narben (z. B. nach Appendektomie → Appendizitis unwahrscheinlich; Briden als Ileusursache), Hernien (Vorwölbung beim Husten/Pressen), Vorwölbung, Venenzeichnung',
      'Leberhautzeichen: Ikterus (Sklerenikterus ab Bilirubin > ca. 2 mg/dl), Spider naevi, Palmarerythem, Lacklippen/-zunge, Gynäkomastie, Bauchglatze, Caput medusae, Weißnägel, Dupuytren-Kontraktur, Kratzspuren',
      'Akute nekrotisierende Pankreatitis (selten, prognostisch ungünstig): Cullen-Zeichen (periumbilikale livide Verfärbung), Grey-Turner-Zeichen (Flanken)'
    ] },
    { h: 'Auskultation & Perkussion', points: [
      'Darmgeräusche in allen vier Quadranten: normal regelmäßige, glucksende Geräusche',
      'Mechanischer Ileus: hochgestellte, „metallisch“ klingende, spritzende Geräusche, Koliken, schwallartiges Erbrechen bis Miserere',
      'Paralytischer Ileus: „Totenstille“ (erst nach mindestens 1 Minute Hören je Quadrant feststellen), z. B. bei Peritonitis, postoperativ, Opioide, Hypokaliämie',
      'Strömungsgeräusche über Aorta und Nierenarterien (Aneurysma, Nierenarterienstenose); Kratzauskultation zur Lebergrößenbestimmung (über Leber lauter)',
      'Perkussion: tympanitisch über Darm, gedämpft über Leber, Tumoren und Flüssigkeit; Lebergröße in der Medioklavikularlinie (MCL) normal etwa 7–12 cm',
      'Aszites: Flankendämpfung in Rückenlage, die sich in Seitenlage verschiebt („wandernde Dämpfung“); Undulationsphänomen (Fluktuationswelle) erst bei großen Mengen; klinisch erst ab etwa 1–2 l erkennbar, Sonographie weist schon kleine Mengen nach'
    ] },
    { h: 'Palpation & Organe', points: [
      'Abwehrspannung (reflektorisch, „bretthart“ bei generalisierter Peritonitis), Druckschmerz, Loslassschmerz, Resistenzen',
      'Leber: Hand unterhalb des rechten Rippenbogens, Patient atmet tief ein; Rand weich und glatt, ggf. knapp unter dem Rippenbogen tastbar; hart und knotig bei Zirrhose/Metastasen; Palpation im rechten Unterbauch beginnen, damit eine große Leber nicht übersehen wird; Emphysem kann eine Hepatomegalie vortäuschen',
      'Gallenblase normal nicht tastbar; Murphy-Zeichen: schmerzbedingter Inspirationsstopp bei Palpation unter dem rechten Rippenbogen (Cholezystitis); Courvoisier-Zeichen: prall tastbare, schmerzlose Gallenblase mit Ikterus (Verschluss distal, z. B. Pankreaskopfkarzinom)',
      'Milz: linke Hand unter die linke Flanke, Palpation vom linken Unterbauch zum Rippenbogen in tiefer Inspiration (alternativ bimanuell in rechter Seitenlage mit angewinkelten Beinen); normal nicht tastbar – tastbar = Splenomegalie (z. B. portale Hypertension, CML, Lymphome, Mononukleose)',
      'Nierenlager: Klopfschmerz bei Pyelonephritis, Urolithiasis'
    ] },
    { h: 'Appendizitis- & Peritonitiszeichen', points: [
      'McBurney-Punkt: Grenze äußeres/mittleres Drittel zwischen Spina iliaca anterior superior rechts und Nabel',
      'Lanz-Punkt: Grenze rechtes/mittleres Drittel der Verbindungslinie beider Spinae iliacae anteriores superiores',
      'Blumberg: kontralateraler Loslassschmerz (links eindrücken, rechts Schmerz beim Loslassen) · Rovsing: Schmerz rechts beim retrograden Ausstreichen des Kolons zum Zökum',
      'Psoaszeichen: Schmerz beim Anheben des rechten Beins gegen Widerstand (retrozökale Appendix); Baldwin-Zeichen: Flankenschmerz, wenn das gestreckt angehobene rechte Bein fallen gelassen wird (ebenfalls retrozökal) · Erschütterungsschmerz (Hüpfen auf dem rechten Bein) · Douglas-Schmerz bei der DRU',
      'Kein Zeichen ist für sich beweisend – Diagnose aus Klinik, Labor, Sonographie (ggf. Score)'
    ] },
    { h: 'DRU & Bruchpforten', points: [
      'DRU: Linksseitenlage mit angezogenen Beinen (alternativ Steinschnittlage); Inspektion (Fisteln, Hämorrhoiden, Fissuren), Sphinktertonus, Prostata, Raumforderungen, Douglas-Schmerz, Blut am Fingerling; Lageangabe nach der Uhr in Steinschnittlage (12 Uhr = Richtung Skrotum/Symphyse)',
      'Leistenhernie im Stehen: Inspektion beim Husten/Pressen; Kleinfinger über die Skrotalhaut in den äußeren Leistenring, Patient husten lassen',
      'Indirekte Hernie: Anprall an der Fingerspitze (Bruchpforte lateral der Vasa epigastrica inferiora, innerer Leistenring, oft angeboren) · direkte Hernie: Anprall an der Fingerbeere (medial der epigastrischen Gefäße, Hinterwand, erworben)',
      'Schenkelhernie: Vorwölbung unterhalb des Leistenbandes (Lig. inguinale), medial der Femoralgefäße, v. a. ältere Frauen; hohes Inkarzerationsrisiko',
      'Inkarzeration: schmerzhafte, nicht reponible, ggf. gerötete Vorwölbung + Ileuszeichen → Notfall-OP'
    ] },
    { h: 'Normalbefund & Prüfungsfalle', points: [
      'Normalbefund: „Abdomen weich, kein Druckschmerz, keine Abwehrspannung, keine Resistenzen; Darmgeräusche regelrecht über allen Quadranten; Leber und Milz nicht vergrößert tastbar; Nierenlager frei; Bruchpforten geschlossen; DRU nicht durchgeführt“',
      'In der mündlichen Prüfung die DRU nur nennen, nicht durchführen',
      'Falle: Bei Abdomen-Untersuchung erst auskultieren, dann palpieren (Gegensatz zu anderen Organsystemen)',
      'Falle: Fehlende Abwehrspannung schließt Peritonitis bei Älteren, unter Steroiden oder bei Adipositas nicht aus'
    ] }
  ],
  updates: [
    { text: 'Die Lernkarten beschreiben Totenstille erst nach drei Minuten, das Lehrbuch verlangt mindestens eine Minute je Quadrant. Eine einheitliche Vorgabe gibt es nicht; entscheidend ist, lange genug zu hören und das Ergebnis nur zusammen mit dem übrigen Befund zu werten.', ref: 'Lernkarten S. 67; Lehrbuch KP Medizin S. 339' },
    { text: 'Früher galt: keine Schmerzmittel vor der chirurgischen Untersuchung. Heute wird früh behandelt, weil Analgesie die Diagnosestellung beim akuten Abdomen nicht verschlechtert.', ref: 'siehe Thema Akutes Abdomen' },
    { text: 'Für den Sklerenikterus wird in den Lernkarten eine Grenze von Bilirubin > 1 mg/dl genannt; gängig ist ein sichtbarer Sklerenikterus erst ab etwa 2 mg/dl (Hautikterus meist erst ab etwa 2,5–3 mg/dl).', ref: 'Lehrbuchwerte Innere Medizin; S2k-Leitlinie Komplikationen der Leberzirrhose (DGVS 2019)' }
  ],
  bilder: [
    {titel: "Wandernde Flankendämpfung bei Aszites", abschnitt: "6. Körperliche Untersuchung", text: "Die getönte Fläche ist freie Flüssigkeit, die Kreise sind luftgefüllte Darmschlingen. 1: In Rückenlage sammelt sich Flüssigkeit in den Flanken, dort klingt das Klopfen gedämpft; am Nabel klingt es trommelartig (tympanitisch). Markieren Sie die Grenze. 2: Nach dem Drehen läuft die Flüssigkeit nach unten, die obere Flanke klingt jetzt tympanitisch. Wandert die Grenze mit, spricht das für Aszites. Beweisen lässt er sich mit der Sonographie.", svg: "<svg viewBox=\"0 0 480 286\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"240\" y=\"14\" text-anchor=\"middle\" class=\"sm tmut\">Querschnitt durch den Bauch: Flüssigkeit sinkt, Darm mit Luft schwimmt oben</text><text x=\"122\" y=\"38\" text-anchor=\"middle\" class=\"b\">1  Rückenlage</text><text x=\"358\" y=\"38\" text-anchor=\"middle\" class=\"b\">2  Seitenlage (rechts unten)</text><path class=\"fa\" d=\"M35 164 A88 56 0 1 0 209 164 Z\"/><path class=\"ac\" d=\"M34 164 H210\" stroke-width=\"1.5\"/><ellipse class=\"ln\" cx=\"122\" cy=\"170\" rx=\"88\" ry=\"56\" stroke-width=\"2.5\"/><circle class=\"fp\" cx=\"84\" cy=\"146\" r=\"13\"/><circle class=\"mut\" cx=\"84\" cy=\"146\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"110\" cy=\"136\" r=\"13\"/><circle class=\"mut\" cx=\"110\" cy=\"136\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"137\" cy=\"136\" r=\"13\"/><circle class=\"mut\" cx=\"137\" cy=\"136\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"162\" cy=\"146\" r=\"13\"/><circle class=\"mut\" cx=\"162\" cy=\"146\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"tmut\" cx=\"122\" cy=\"212\" r=\"7\"/><path class=\"fa\" d=\"M303 186 A56 88 0 0 0 413 186 Z\"/><path class=\"ac\" d=\"M303 186 H413\" stroke-width=\"1.5\"/><ellipse class=\"ln\" cx=\"358\" cy=\"170\" rx=\"56\" ry=\"88\" stroke-width=\"2.5\"/><circle class=\"fp\" cx=\"346\" cy=\"108\" r=\"13\"/><circle class=\"mut\" cx=\"346\" cy=\"108\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"372\" cy=\"112\" r=\"13\"/><circle class=\"mut\" cx=\"372\" cy=\"112\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"336\" cy=\"136\" r=\"13\"/><circle class=\"mut\" cx=\"336\" cy=\"136\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"364\" cy=\"142\" r=\"13\"/><circle class=\"mut\" cx=\"364\" cy=\"142\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"390\" cy=\"136\" r=\"13\"/><circle class=\"mut\" cx=\"390\" cy=\"136\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"346\" cy=\"168\" r=\"13\"/><circle class=\"mut\" cx=\"346\" cy=\"168\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"fp\" cx=\"376\" cy=\"170\" r=\"13\"/><circle class=\"mut\" cx=\"376\" cy=\"170\" r=\"13\" stroke-width=\"1.5\"/><circle class=\"tmut\" cx=\"402\" cy=\"170\" r=\"7\"/><text x=\"122\" y=\"102\" text-anchor=\"middle\" class=\"sm b tok\">Nabel: tympanitisch</text><path class=\"ok\" d=\"M122 106 V112\" stroke-width=\"2\"/><text x=\"122\" y=\"240\" text-anchor=\"middle\" class=\"sm b tac\">Flanken: gedämpft</text><path class=\"ac\" d=\"M60 236 L44 206\" stroke-width=\"1.5\"/><path class=\"ac\" d=\"M184 236 L200 206\" stroke-width=\"1.5\"/><text x=\"122\" y=\"202\" text-anchor=\"middle\" class=\"sm b tac\">Aszites</text><text x=\"358\" y=\"226\" text-anchor=\"middle\" class=\"sm b tac\">Aszites</text><text x=\"358\" y=\"60\" text-anchor=\"middle\" class=\"sm b tok\">linke Flanke: jetzt tympanitisch</text><path class=\"ok\" d=\"M358 64 V80\" stroke-width=\"2\"/><text x=\"358\" y=\"276\" text-anchor=\"middle\" class=\"sm b tac\">rechte Flanke: gedämpft</text><path class=\"ac\" d=\"M358 266 V260\" stroke-width=\"2\"/><text x=\"300\" y=\"192\" text-anchor=\"end\" class=\"sm tmut\">Nabel</text><text x=\"420\" y=\"160\" text-anchor=\"start\" class=\"sm tmut\">Rücken</text><text x=\"122\" y=\"262\" text-anchor=\"middle\" class=\"sm tmut\">(grauer Punkt = Wirbelsäule)</text><path class=\"ln\" d=\"M224 170 H270\" stroke-width=\"2\"/><path class=\"ln\" d=\"M262 163 L271 170 L262 177\" stroke-width=\"2\"/><text x=\"246\" y=\"146\" text-anchor=\"middle\" class=\"sm\">drehen,</text><text x=\"246\" y=\"158\" text-anchor=\"middle\" class=\"sm\">kurz warten</text></svg>"},
    {titel: "McBurney- und Lanz-Punkt finden", abschnitt: "7. Befunde und ihre Bedeutung", text: "Tasten Sie zuerst den vorderen oberen Darmbeinstachel (Spina iliaca anterior superior) und den Nabel. Rot: Auf der Linie zwischen beiden liegt der McBurney-Punkt nach dem ersten Drittel von der Spina aus. Waagerecht: Auf der Linie zwischen beiden Spinae liegt der Lanz-Punkt am rechten Drittelpunkt. Druckschmerz hier passt zur Appendizitis. Die Appendix liegt aber nicht bei jedem gleich, deshalb schließt ein schmerzfreier Punkt sie nicht aus.", svg: "<svg viewBox=\"0 0 480 392\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"240\" y=\"14\" text-anchor=\"middle\" class=\"sm tmut\">Blick von vorn: rechts vom Patienten ist links im Bild</text><path class=\"ln\" d=\"M122 40 C112 110 118 160 104 215 C98 250 100 290 112 330\" stroke-width=\"2\"/><path class=\"ln\" d=\"M358 40 C368 110 362 160 376 215 C382 250 380 290 368 330\" stroke-width=\"2\"/><path class=\"mut\" d=\"M146 110 C180 96 215 72 240 46 C265 72 300 96 334 110\" stroke-width=\"2\"/><text x=\"240\" y=\"40\" text-anchor=\"middle\" class=\"sm tmut\">Rippenbogen</text><path class=\"mut\" d=\"M138 250 C160 290 200 312 240 318 C280 312 320 290 342 250\" stroke-width=\"2\"/><text x=\"240\" y=\"334\" text-anchor=\"middle\" class=\"sm tmut\">Symphyse (Schambein)</text><path class=\"mut dash\" d=\"M240 62 V312\" stroke-width=\"1\"/><path class=\"mut dash\" d=\"M116 170 H364\" stroke-width=\"1\"/><text x=\"180\" y=\"132\" text-anchor=\"middle\" class=\"sm tmut\">rechter Oberbauch</text><text x=\"300\" y=\"132\" text-anchor=\"middle\" class=\"sm tmut\">linker Oberbauch</text><text x=\"300\" y=\"205\" text-anchor=\"middle\" class=\"sm tmut\">linker Unterbauch</text><path class=\"bad\" d=\"M138 250 L240 170\" stroke-width=\"2\"/><path class=\"ac\" d=\"M138 250 H342\" stroke-width=\"2\"/><circle class=\"fp\" cx=\"240\" cy=\"170\" r=\"6\"/><circle class=\"ln\" cx=\"240\" cy=\"170\" r=\"6\" stroke-width=\"2\"/><text x=\"250\" y=\"164\" text-anchor=\"start\" class=\"sm b\">Nabel</text><circle class=\"tmut\" cx=\"138\" cy=\"250\" r=\"5\"/><circle class=\"tmut\" cx=\"342\" cy=\"250\" r=\"5\"/><circle class=\"tbad\" cx=\"172\" cy=\"223\" r=\"7\"/><circle class=\"tac\" cx=\"206\" cy=\"250\" r=\"7\"/><text x=\"4\" y=\"216\" text-anchor=\"start\" class=\"b tbad\">McBurney</text><path class=\"bad\" d=\"M66 213 L162 222\" stroke-width=\"1.2\"/><text x=\"206\" y=\"274\" text-anchor=\"middle\" class=\"b tac\">Lanz</text><text x=\"4\" y=\"262\" text-anchor=\"start\" class=\"sm\">Spina iliaca</text><text x=\"4\" y=\"275\" text-anchor=\"start\" class=\"sm\">ant. sup.</text><path class=\"mut\" d=\"M66 258 L130 251\" stroke-width=\"1\"/><text x=\"384\" y=\"262\" text-anchor=\"start\" class=\"sm\">linke Spina</text><path class=\"mut thin\" d=\"M8 346 H472\" stroke-width=\"1\"/><text x=\"12\" y=\"364\" text-anchor=\"start\" class=\"sm b tbad\">McBurney</text><text x=\"76\" y=\"364\" text-anchor=\"start\" class=\"sm\">Linie Spina–Nabel in Drittel teilen: erster Drittelpunkt von der Spina aus</text><text x=\"12\" y=\"382\" text-anchor=\"start\" class=\"sm b tac\">Lanz</text><text x=\"76\" y=\"382\" text-anchor=\"start\" class=\"sm\">Linie zwischen beiden Spinae in Drittel teilen: rechter Drittelpunkt</text></svg>"}
  ],
  notes: {
    'Knierolle': 'Polster unter den Knien. Die angewinkelten Beine entspannen die Bauchmuskulatur, so lässt sich besser tasten.',
    'Bruchpforten': 'Schwachstellen der Bauchwand, an denen Hernien austreten können: Leiste, Schenkelkanal, Nabel, Narben.',
    'Schonhaltung': 'Der Patient liegt ganz still, weil jede Bewegung das entzündete Bauchfell reizt und Schmerz auslöst.',
    'somatischer Schmerz': 'Schmerz vom Bauchfell der Bauchwand, das gut mit Nerven versorgt ist: scharf, genau zu zeigen, verstärkt durch Bewegung.',
    'viszeraler Schmerz': 'Schmerz aus den Organen selbst, z. B. durch Dehnung. Dumpf, krampfartig, schlecht zu orten, oft mit Übelkeit und Schwitzen.',
    'Briden': 'Narbige Verwachsungsstränge im Bauch nach Operationen. Sie können den Darm abschnüren und einen Ileus verursachen.',
    'Cullen-Zeichen': 'Bläulich-livide Verfärbung um den Nabel. Blut aus einer nekrotisierenden Pankreatitis sickert durch das Gewebe nach vorne.',
    'Grey-Turner-Zeichen': 'Bläuliche Verfärbung der Flanken, gleicher Mechanismus wie beim Cullen-Zeichen, nur seitlich.',
    'Miserere': 'Koterbrechen bei fortgeschrittenem, tiefem Darmverschluss.',
    'Totenstille': 'Über mehrere Minuten sind keine Darmgeräusche zu hören – der Darm ist gelähmt.',
    'Kratzauskultation': 'Stethoskop auf die Leber setzen und mit dem Finger leicht über die Haut kratzen. Über der Leber klingt das Kratzen lauter – so findet man ihren Rand.',
    'tympanitisch': 'Hohl klingender, lauter Klopfschall wie bei einer Trommel – über luftgefülltem Darm.',
    'wandernde Dämpfung': 'Der gedämpfte Klopfschall der Flüssigkeit verschiebt sich bei Seitenlage zur tieferen Seite – spricht für frei bewegliche Flüssigkeit im Bauch; die Sonographie sichert den Befund.',
    'Undulationsphänomen': 'Klopfen auf einer Seite des Bauches erzeugt eine Welle, die die Hand auf der Gegenseite spürt. Nur bei viel Aszites.',
    'Abwehrspannung': 'Unwillkürliche Anspannung der Bauchmuskeln über entzündetem Bauchfell. Bei diffuser Peritonitis wird der Bauch bretthart.',
    'Loslassschmerz': 'Schmerz nicht beim Eindrücken, sondern beim plötzlichen Loslassen, weil dabei das entzündete Bauchfell zurückschnellt.',
    'Murphy-Zeichen': 'Der Untersucher drückt unter den rechten Rippenbogen, der Patient atmet tief ein; die entzündete Gallenblase stößt gegen die Hand, der Patient bricht die Einatmung schmerzbedingt ab.',
    'Courvoisier-Zeichen': 'Prall tastbare, nicht schmerzhafte Gallenblase mit Ikterus. Spricht für einen langsamen Tumorverschluss unterhalb der Gallenblase, nicht für Steine.',
    'Splenomegalie': 'Vergrößerte Milz. Normal ist sie nicht tastbar; ist sie tastbar, ist sie mindestens auf das Doppelte vergrößert.',
    'McBurney-Punkt': 'Druckpunkt im rechten Unterbauch über der typischen Lage des Wurmfortsatzes.',
    'Lanz-Punkt': 'Weiterer Druckpunkt der Appendizitis auf der Linie zwischen beiden Spinae iliacae anteriores superiores (vordere obere Darmbeinstacheln).',
    'Blumberg': 'Kontralateraler Loslassschmerz: Beim Loslassen links bewegt sich das Bauchfell auch rechts, und dort schmerzt die entzündete Stelle.',
    'Rovsing': 'Schmerz rechts, wenn man den Dickdarm von links nach rechts Richtung Blinddarm ausstreicht. Die verdrängte Luft dehnt den entzündeten Bereich.',
    'retrograden Ausstreichen': 'Ausstreichen gegen die normale Transportrichtung des Darms, also vom Colon descendens zurück zum Zökum.',
    'Psoaszeichen': 'Der Hüftbeuger (M. psoas) zieht an einer dahinter liegenden (retrozökalen) Appendix. Anheben des rechten Beins gegen Widerstand schmerzt.',
    'retrozökale Appendix': 'Der Wurmfortsatz liegt hinter dem Blinddarm. Dann sind die klassischen Druckpunkte oft wenig auffällig.',
    'Douglas-Schmerz': 'Schmerz bei der rektalen Untersuchung, wenn der Finger gegen den tiefsten Punkt der Bauchhöhle (Douglas-Raum) drückt. Hinweis auf Entzündung oder Flüssigkeit im Becken.',
    'Steinschnittlage': 'Rückenlage mit gespreizten, angehobenen Beinen. Ortsangaben am After werden auf dieses Zifferblatt bezogen (12 Uhr = vorne).',
    'Indirekte Hernie': 'Bruch durch den inneren Leistenring entlang des Samenstrangs (seitlich der unteren epigastrischen Gefäße). Oft angeboren durch einen offenen Bauchfellfortsatz.',
    'direkte Hernie': 'Bruch direkt durch die geschwächte Hinterwand des Leistenkanals (innen von den Gefäßen). Erworben, meist bei älteren Männern.',
    'Vasa epigastrica inferiora': 'Untere Bauchwandgefäße. Sie sind die Grenzlinie: Hernien seitlich davon sind indirekt, innen davon direkt.',
    'Schenkelhernie': 'Bruch unter dem Leistenband durch den engen Schenkelkanal. Wegen der engen Pforte klemmen sie leicht ein.',
    'Inkarzeration': 'Einklemmung des Bruchinhalts. Die Durchblutung des eingeklemmten Darms ist gefährdet – Notfall.',
    'AZ': 'Allgemeinzustand: Gesamteindruck, wie krank der Patient wirkt (gut, reduziert, schlecht).',
    'CML': 'Chronische myeloische Leukämie. Macht typischerweise eine sehr große Milz.',
    'DRU': 'Digital-rektale Untersuchung: Austasten des Enddarms mit dem Finger. Prüft Schließmuskel, Prostata, Tumoren, Blut und Douglas-Schmerz.',
    'EZ': 'Ernährungszustand: normal, adipös oder kachektisch (abgemagert).',
    'MCL': 'Medioklavikularlinie: senkrechte Linie durch die Mitte des Schlüsselbeins, Bezugslinie für die Lebergröße.',
    'ABCDE': 'Feste Reihenfolge im Notfall: Atemweg (A), Beatmung (B), Kreislauf (C), Bewusstsein (D), Entkleiden und Umgebung (E). Was zuerst tötet, wird zuerst behandelt.',
    'CRP': 'C-reaktives Protein: Eiweiß aus der Leber, steigt bei Entzündung. Es hinkt etwa 12–24 Stunden hinterher und kann am Anfang normal sein.',
    'CT': 'Computertomographie: Schnittbilder mit Röntgenstrahlen. Zeigt beim akuten Bauch freie Luft, Darmverschluss und Durchblutung am genauesten.',
    'EKG': 'Elektrokardiogramm. Gehört zu jedem Oberbauchschmerz, weil ein Hinterwandinfarkt wie Magenschmerz wirken kann.',
    'KIS': 'Krankenhausinformationssystem: Computerprogramm der Klinik für Akten, Anforderungen und Befunde.',
    'SBAR': 'Schema für Telefonate und Übergaben: Situation, Hintergrund (Background), Einschätzung (Assessment), Empfehlung oder Bitte (Recommendation).',
    'Quadranten': 'Vier Felder des Bauches, geteilt durch eine senkrechte und eine waagerechte Linie durch den Nabel.',
    'Epigastrium': 'Oberbauchmitte direkt unter dem Brustbein. Dahinter liegen Magen, Bauchspeicheldrüse und Aorta.',
    'Peritoneum parietale': 'Äußeres Blatt des Bauchfells an der Bauchwand. Es ist sehr schmerzempfindlich und meldet den Ort genau.',
    'Peritoneum viscerale': 'Inneres Blatt des Bauchfells, das die Organe überzieht. Es meldet Dehnung nur dumpf und ungenau.',
    'Ileus': 'Darminhalt wird nicht weitertransportiert – durch ein Hindernis (mechanisch) oder eine Lähmung (paralytisch).',
    'Spider naevi': 'Kleine rote Gefäßsternchen, meist an Gesicht und Oberkörper. Drückt man auf die Mitte, werden sie blass.',
    'Palmarerythem': 'Rote Handflächen, vor allem an Daumen- und Kleinfingerballen; bei Leberkranken häufig.',
    'Caput medusae': 'Geschlängelte, erweiterte Venen um den Nabel. Zeichen eines Umgehungskreislaufs bei Pfortaderhochdruck.',
    'Dupuytren-Kontraktur': 'Bindegewebsstränge in der Hohlhand ziehen Ring- und Kleinfinger in die Beugung.',
    'Gummibauch': 'Prall-elastischer Bauch bei akuter Pankreatitis: weniger hart als bei Peritonitis, weil die Entzündung hinter dem Bauchfell liegt.',
    'Peritonismus': 'Sammelbegriff für die Zeichen eines gereizten Bauchfells: Abwehrspannung, Loslass- und Erschütterungsschmerz.',
    'Carnett-Zeichen': 'Schmerz beim Drücken nimmt zu, wenn der Patient den Kopf hebt: Ursache eher in der Bauchwand als in einem Organ.',
    'Baldwin-Zeichen': 'Flankenschmerz, wenn das angehobene gestreckte rechte Bein fällt. Hinweis auf eine Appendix hinter dem Zökum.',
    'Resistenzen': 'Fachwort für tastbare Verhärtungen im Bauch, z. B. Tumor, Abszess oder Stuhl im Darm.',
    'Douglas-Raum': 'Tiefster Punkt der Bauchhöhle: bei der Frau zwischen Gebärmutter und Mastdarm, beim Mann zwischen Harnblase und Mastdarm. Hier sammeln sich Eiter und Blut.',
    'reponibel': 'Lässt sich zurückschieben. Eine plötzlich nicht mehr reponible, schmerzhafte Hernie ist ein Notfall.',
    'diagnostische Parazentese': 'Punktion des Bauchraums, um Flüssigkeit zu untersuchen. Klärt Ursache und Infektion des Aszites.',
    'Mesenterialischämie': 'Verschluss eines Darmgefäßes. Anfangs stärkster Schmerz bei weichem Bauch, nach Stunden stirbt Darm ab.',
    'Extrauteringravidität': 'Schwangerschaft außerhalb der Gebärmutter, meist im Eileiter. Kann reißen und lebensgefährlich bluten.',
    'Meteorismus': 'Geblähter Bauch durch viel Gas im Darm; überall trommelartiger Klopfschall.',
    'Anastomoseninsuffizienz': 'Undichte Darmnaht nach einer Operation. Darminhalt läuft in den Bauch – Fieber, Herzrasen, Abwehrspannung.',
    'Triage': 'Erste Einschätzung in der Notaufnahme, wer wie schnell einen Arzt braucht.',
    'Metamizol': 'Schmerz- und Fiebermittel, wirkt auch krampflösend. In Deutschland sehr gebräuchlich; seltene, gefährliche Nebenwirkung ist die Agranulozytose.',
    'Agranulozytose': 'Fast völliges Fehlen der neutrophilen Granulozyten. Warnzeichen: Fieber, Halsschmerzen, wunde Mundschleimhaut – Mittel absetzen, sofort Blutbild.',
    'Piritramid': 'Starkes Opioid zum Spritzen, in deutschen Kliniken oft nach Operationen und in der Notaufnahme verwendet.',
    'SIAS': 'Abkürzung für Spina iliaca anterior superior, den vorderen oberen Darmbeinstachel. Das ist der harte Knochenvorsprung vorn seitlich am Becken, den man gut tasten kann.'
  },
  flashcards: [
    { q: 'In welcher Reihenfolge wird das Abdomen untersucht?', a: 'Inspektion – Auskultation – Perkussion – Palpation.' },
    { q: 'Welcher Auskultationsbefund passt zum mechanischen Ileus?', a: 'Hochgestellte, metallisch klingende Darmgeräusche.' },
    { q: 'Welcher Auskultationsbefund passt zum paralytischen Ileus?', a: '„Totenstille“ – keine Darmgeräusche.' },
    { q: 'Was ist das Murphy-Zeichen?', a: 'Schmerzbedingter Abbruch der tiefen Einatmung bei Palpation unter dem rechten Rippenbogen – Cholezystitis.' },
    { q: 'Was ist das Courvoisier-Zeichen?', a: 'Prall tastbare, schmerzlose Gallenblase mit Ikterus – Hinweis auf distalen Gallengangsverschluss, z. B. Pankreaskopfkarzinom.' },
    { q: 'Wo liegt der McBurney-Punkt?', a: 'Am Übergang vom äußeren zum mittleren Drittel der Linie Spina iliaca anterior superior rechts – Nabel.' },
    { q: 'Was ist das Blumberg-Zeichen?', a: 'Kontralateraler Loslassschmerz: Eindrücken links, Schmerz rechts beim Loslassen.' },
    { q: 'Was ist das Rovsing-Zeichen?', a: 'Schmerz im rechten Unterbauch beim retrograden Ausstreichen des Kolonrahmens Richtung Zökum.' },
    { q: 'Wie unterscheidet man indirekte und direkte Leistenhernie bei der Palpation?', a: 'Indirekt: Anprall an der Fingerspitze; direkt: Anprall an der Fingerbeere.' },
    { q: 'Wie weist man Aszites klinisch nach?', a: 'Wandernde Flankendämpfung bei Lagewechsel; Undulationsphänomen bei großen Mengen.' },
    { q: 'Was sind Cullen- und Grey-Turner-Zeichen?', a: 'Livide Verfärbung periumbilikal bzw. an den Flanken – Hinweis auf hämorrhagisch-nekrotisierende Pankreatitis.' },
    { q: 'Warum wird das Abdomen vor der Palpation auskultiert?', a: 'Klopfen und Drücken können die Darmgeräusche verändern; außerdem schmerzt das Tasten am meisten.' },
    { q: 'Warum liegt der Patient bei der Bauchuntersuchung mit angewinkelten Beinen?', a: 'Das entspannt die Bauchmuskeln; so lässt sich Abwehrspannung beurteilen und tiefer tasten.' },
    { q: 'Was ist der Unterschied zwischen viszeralem und somatischem Bauchschmerz?', a: 'Viszeral: dumpf oder kolikartig, schlecht zu orten, Patient unruhig. Somatisch: scharf, genau zu orten, Patient liegt still.' },
    { q: 'Wie unterscheiden Sie am Bauch echte Abwehrspannung von willkürlicher Anspannung?', a: 'Echte Abwehrspannung ist ein Reflex und bleibt bei Ablenkung und Ausatmung bestehen.' },
    { q: 'Warum beginnt man die Leberpalpation im rechten Unterbauch?', a: 'Damit der Rand einer stark vergrößerten Leber nicht übersehen wird.' },
    { q: 'Wann dürfen Sie „keine Darmgeräusche“ dokumentieren?', a: 'Erst nach mindestens einer Minute Hören je Quadrant.' },
    { q: 'Was bedeutet ein positives Carnett-Zeichen bei Bauchschmerz?', a: 'Der Druckschmerz nimmt beim Anspannen der Bauchdecke zu – die Ursache liegt eher in der Bauchwand.' },
    { q: 'Ein älterer Patient hat Zeichen eines Ileus. Welche Untersuchung wird leicht vergessen?', a: 'Alle Bruchpforten beidseits (eingeklemmte Leisten- oder Schenkelhernie), dazu Narben und die rektale Untersuchung.' },
    { q: 'Ein Patient hat stärkste Bauchschmerzen, aber der Bauch ist weich. Woran denken Sie?', a: 'Mesenterialischämie; sofort Oberarzt und CT-Angiographie.' }
  ],
  pruefung: [
    { q: 'Bitte untersuchen Sie das Abdomen und erklären Sie dabei Ihr Vorgehen.', a: 'Nach Händedesinfektion und Einverständnis lagere ich den Patienten flach auf dem Rücken mit Knierolle, damit die Bauchdecke entspannt ist. Zuerst inspiziere ich Allgemeinzustand, Haut auf Ikterus und Leberhautzeichen, Narben und Vorwölbungen. Dann auskultiere ich alle vier Quadranten auf Darmgeräusche und Strömungsgeräusche, danach perkutiere ich und bestimme die Lebergröße. Anschließend palpiere ich schmerzfern beginnend erst oberflächlich, dann tief auf Druckschmerz, Abwehrspannung und Resistenzen und taste Leber und Milz in tiefer Inspiration. Zum Schluss prüfe ich Nierenlager und Bruchpforten und würde eine digitale rektale Untersuchung ergänzen.' },
    { q: 'Ein Patient hat Schmerzen im rechten Unterbauch. Welche Untersuchungszeichen prüfen Sie?', a: 'Ich prüfe Druckschmerz am McBurney- und Lanz-Punkt, den kontralateralen Loslassschmerz nach Blumberg und das Rovsing-Zeichen. Bei retrozökaler Lage kann das Psoaszeichen positiv sein, außerdem achte ich auf Erschütterungsschmerz und Abwehrspannung als Zeichen der Peritonitis. Die digitale rektale Untersuchung kann einen Douglas-Schmerz zeigen. Bei Frauen denke ich immer an gynäkologische Differenzialdiagnosen wie Extrauteringravidität oder Adnexitis und veranlasse einen Schwangerschaftstest. Die Zeichen sind nicht beweisend, deshalb ergänze ich Labor und Sonographie.' },
    { q: 'Wie untersuchen Sie einen Patienten mit Verdacht auf Aszites und was ist das weitere Vorgehen?', a: 'Klinisch perkutiere ich in Rückenlage vom Nabel zur Flanke und markiere den Übergang von tympanitisch zu gedämpft; dreht sich der Patient zur Seite, wandert diese Dämpfungsgrenze bei freier Flüssigkeit. Bei großen Mengen ist eine Fluktuationswelle tastbar. Die klinische Untersuchung ist aber erst bei größeren Mengen zuverlässig, deshalb sichere ich den Befund mit der Sonographie. Bei neu aufgetretenem Aszites oder Verschlechterung führe ich eine diagnostische Parazentese durch, um eine spontan bakterielle Peritonitis auszuschließen und die Ursache zu klären.' },
    { q: 'Der Patient liegt vor Ihnen und hat einen brettharten Bauch. Was bedeutet das und was tun Sie?', a: 'Ein brettharter Bauch ist eine generalisierte Abwehrspannung und spricht für eine diffuse Peritonitis, zum Beispiel nach Perforation eines Hohlorgans. Das ist ein chirurgischer Notfall. Ich untersuche nach ABCDE, lasse Vitalwerte messen, lege zwei großlumige Zugänge, gebe Volumen und nehme Blut mit Laktat, Gerinnung, Kreuzprobe und Blutkulturen ab. Parallel rufe ich die Chirurgie und meinen Oberarzt. Der Patient bleibt nüchtern, erhält eine Analgesie und eine Breitbandantibiose. Ist er stabil genug, zeigt ein CT mit Kontrastmittel die Ursache; die Operation darf dadurch nicht verzögert werden.' },
    { q: 'Erklären Sie den Unterschied zwischen Murphy- und Courvoisier-Zeichen.', a: 'Beim Murphy-Zeichen drücke ich unter den rechten Rippenbogen und lasse tief einatmen. Bricht der Patient die Einatmung vor Schmerz ab, spricht das für eine akute Cholezystitis. Das Courvoisier-Zeichen ist dagegen eine prall tastbare, schmerzlose Gallenblase bei gleichzeitigem Ikterus. Es entsteht, wenn der Gallengang langsam unterhalb der Gallenblase verschlossen wird, typischerweise durch ein Pankreaskopfkarzinom. Bei Steinen ist die Gallenblase meist narbig verändert und kann sich nicht so dehnen. Beides kläre ich zuerst mit Sonographie und Laborwerten weiter ab.' },
    { q: 'Welche Leberhautzeichen kennen Sie und wie entstehen sie?', a: 'Ich achte auf Spider naevi, Palmarerythem, Lacklippen und Lackzunge, Weißnägel, Bauchglatze und Gynäkomastie sowie auf Ikterus und Kratzspuren. Viele dieser Zeichen erklärt man damit, dass die kranke Leber Östrogene schlechter abbaut. Das Caput medusae entsteht durch Umgehungskreisläufe bei portaler Hypertension. Finde ich mehrere Zeichen, denke ich an eine Leberzirrhose und suche nach Aszites, Splenomegalie und Bewusstseinsveränderung. Danach folgen Labor mit Syntheseleistung und eine Sonographie.' }
  ],
  mcqs: [
    { q: 'In welcher Reihenfolge untersuchen Sie das Abdomen?', options: ['Inspektion – Palpation – Perkussion – Auskultation', 'Inspektion – Auskultation – Perkussion – Palpation', 'Palpation – Auskultation – Inspektion – Perkussion', 'Auskultation – Inspektion – Palpation – Perkussion'], answer: 1, explain: 'B richtig: Erst ansehen, dann hören, weil Klopfen und Drücken die Darmgeräusche verändern können; Tasten kommt zuletzt, weil es am meisten schmerzt. A falsch: Das ist die Reihenfolge an der Lunge. C falsch: Tasten am Anfang löst Anspannung aus. D falsch: Immer zuerst ansehen. Merkhilfe: „Schauen, hören, klopfen, drücken“.' },
    { q: 'Ein 50-jähriger Patient wälzt sich vor Schmerzen, die in Wellen kommen. Zwischen den Wellen ist der Bauch weich. Was liegt am ehesten vor?', options: ['Diffuse Peritonitis', 'Kolik eines Hohlorgans', 'Bauchwandhämatom', 'Paralytischer Ileus'], answer: 1, explain: 'B richtig: Unruhe und wellenförmiger Schmerz sprechen für viszeralen Schmerz, z. B. durch einen Stein. A falsch: Bei Peritonitis liegt der Patient still und der Bauch ist gespannt. C falsch: Der Schmerz wäre dauernd, genau zu orten und beim Anspannen stärker (Carnett). D falsch: Typisch sind Blähung, Stille und Dauerdruck, keine Koliken. Merkhilfe: Kolik krümmt, Peritonitis hält still.' },
    { q: 'Eine 70-jährige Patientin hat einen Ikterus ohne Schmerzen. Unter dem rechten Rippenbogen tasten Sie eine pralle, nicht schmerzhafte Gallenblase. Welchen Verdacht haben Sie?', options: ['Akute Cholezystitis', 'Akute Hepatitis', 'Pankreaskopfkarzinom', 'Unkomplizierte Gallenblasensteine', 'Milzruptur'], answer: 2, explain: 'C richtig: Das ist das Courvoisier-Zeichen, Hinweis auf einen langsamen Verschluss unterhalb der Gallenblase durch einen Tumor. A falsch: Hier wäre das Murphy-Zeichen mit Schmerz und oft Fieber zu erwarten. B falsch: Die Leber wäre druckschmerzhaft, die Gallenblase nicht prall tastbar. D falsch: Steine in der Gallenblase allein machen keinen Ikterus; die Gallenblase ist oft geschrumpft. E falsch: Schmerz links und Schock. Merkhilfe: schmerzlos + gelb + prall = Tumorverdacht.' },
    { q: 'Welcher Befund spricht am ehesten für Aszites?', options: ['Tympanitischer Klopfschall in beiden Flanken', 'Gedämpfte Flanken, deren Grenze sich beim Drehen auf die Seite verschiebt', 'Hochgestellte Darmgeräusche', 'Druckschmerz am McBurney-Punkt'], answer: 1, explain: 'B richtig: Freie Flüssigkeit läuft der Schwerkraft nach, die Dämpfung wandert. A falsch: Tympanie bedeutet Luft; ohne Flankendämpfung ist viel Aszites unwahrscheinlich. C falsch: Das passt zum mechanischen Ileus. D falsch: Das passt zur Appendizitis. Merkhilfe: Wasser wandert. Gesichert wird Aszites mit der Sonographie.' },
    { q: 'Ein 81-jähriger Patient unter Kortisontherapie hat seit heute starke Bauchschmerzen, Puls 118/min, der Bauch ist nur wenig gespannt. Was ist richtig?', options: ['Ohne Abwehrspannung ist eine Peritonitis ausgeschlossen', 'Kontrolle in einer Woche beim Hausarzt genügt', 'Die schwachen Bauchzeichen schließen eine Perforation nicht aus; CT und Chirurgie sind nötig', 'Schmerzmittel dürfen erst nach der CT gegeben werden'], answer: 2, explain: 'C richtig: Alter und Kortison dämpfen Entzündungszeichen und Abwehrspannung; die Tachykardie ist ein Warnzeichen. A falsch: Genau das ist die Falle. B falsch: Der Patient ist akut gefährdet. D falsch: Frühe Analgesie verschlechtert die Diagnostik nicht, der Befund wird vorher dokumentiert. Merkhilfe: alter Patient, stiller Bauch, trotzdem krank.' },
    { q: 'Sie prüfen das Psoaszeichen, es ist positiv. Worauf weist das besonders hin?', options: ['Appendix im kleinen Becken', 'Retrozökal gelegene, entzündete Appendix', 'Akute Cholezystitis', 'Direkte Leistenhernie'], answer: 1, explain: 'B richtig: Der Hüftbeuger liegt direkt hinter dem Zökum und reizt beim Anspannen die entzündete Appendix. A falsch: Bei Beckenlage ist eher der Douglas-Schmerz bei der DRU positiv. C falsch: Dort prüft man das Murphy-Zeichen. D falsch: Sie zeigt sich als Vorwölbung beim Husten. Merkhilfe: Psoas liegt hinten – die Appendix dann auch.' }
  ],
  fall: {
    titel: 'Erbrechen und geblähter Bauch – der entscheidende Blick in die Leiste',
    grund: 'Frau K., 78 Jahre, kommt mit dem Rettungsdienst in die Zentrale Notaufnahme, weil sie seit gestern krampfartige Bauchschmerzen hat und mehrfach erbrochen hat.',
    anamnese: 'Auf „Wann hat es angefangen und kommt der Schmerz in Wellen?“ antwortet sie: seit gestern Mittag, alle paar Minuten ein Krampf, seit heute Morgen dauernd Schmerz rechts unten. „Wann hatten Sie zuletzt Stuhlgang, wann gingen zuletzt Winde ab?“ – beides vorgestern bzw. gestern früh. „Wie sah das Erbrochene aus?“ – erst Essen, dann grünlich, jetzt bräunlich und übel riechend. „Sind Sie am Bauch operiert worden?“ – nie. „Haben Sie eine Beule in der Leiste bemerkt?“ – ja, rechts seit einigen Tagen, sie habe es aus Scham nicht gesagt. Vorerkrankung: Hypertonie. Medikation: Ramipril 5 mg. Keine Allergien, keine Blutverdünner. Lebt allein, selbstständig.',
    befunde: 'Allgemeinzustand reduziert, schlank, wach und orientiert. Blutdruck 108/64 mmHg, Puls 112/min regelmäßig, Atemfrequenz 22/min, SpO₂ 95 % unter Raumluft, Temperatur 37,9 °C. Zunge trocken, stehende Hautfalten. Inspektion: Bauch vorgewölbt, keine Narben. Auskultation: hochgestellte, metallisch klingende Darmgeräusche. Perkussion: tympanitisch. Palpation: diffuser Druckschmerz, keine generalisierte Abwehrspannung. Erst nach vollständigem Freimachen der Leisten: rechts unterhalb des Leistenbandes eine pralle, stark druckschmerzhafte, 3 cm große, leicht gerötete, nicht reponible Schwellung. Linke Leiste frei. DRU: leere Ampulle, kein Blut.',
    diagnostik: 'Labor: Leukozyten 15.200/µl, CRP 64 mg/l, Laktat 2,9 mmol/l, Kreatinin 1,5 mg/dl, Natrium 133 mmol/l, Kalium 3,3 mmol/l, Hämoglobin 14,9 g/dl. EKG: Sinustachykardie, keine Ischämiezeichen. Sonographie: erweiterte, flüssigkeitsgefüllte Dünndarmschlingen mit Pendelperistaltik, Darmschlinge in der Schwellung ohne erkennbare Durchblutung. CT Abdomen (sofort verfügbar, ohne Zeitverlust): Dünndarmileus mit Kalibersprung an einer rechtsseitigen Schenkelhernie, keine freie Luft.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Frau K., 78 Jahre alt, vorstellen, die sich mit seit einem Tag bestehenden krampfartigen Bauchschmerzen, Erbrechen sowie Stuhl- und Windverhalt vorgestellt hat. Voroperationen bestehen keine, bekannt ist eine arterielle Hypertonie. Bei der Untersuchung war die Patientin tachykard und exsikkiert, das Abdomen gebläht mit hochgestellten, metallisch klingenden Darmgeräuschen. Unterhalb des rechten Leistenbandes fand sich eine druckschmerzhafte, gerötete, nicht reponible Schwellung. Laborchemisch zeigten sich Leukozytose, CRP- und Laktaterhöhung. Sonographie und CT bestätigen einen Dünndarmileus mit Kalibersprung an einer Schenkelhernie. Zusammenfassend liegt eine inkarzerierte Schenkelhernie rechts mit mechanischem Ileus und Verdacht auf Strangulation vor. Ich habe die Patientin nüchtern gelassen, Volumen und Analgesie begonnen, eine Magensonde gelegt und die Viszeralchirurgie zur Notfalloperation hinzugezogen.',
      diagnose: 'Inkarzerierte Schenkelhernie rechts mit mechanischem Dünndarmileus und Verdacht auf Darmischämie; begleitend Exsikkose, prärenale Nierenfunktionseinschränkung und Hypokaliämie.',
      ddx: 'Bridenileus (keine Voroperation, keine Narbe); inkarzerierte Leistenhernie (Schwellung läge oberhalb des Leistenbandes); Ileus durch Kolonkarzinom (langsamer, Kalibersprung im Dickdarm); paralytischer Ileus bei Peritonitis (stille Darmgeräusche, brettharter Bauch); entzündeter Leistenlymphknoten (kein Ileus, in der Sonographie kein Darm).',
      vorgehen: '1. Triage durch die Pflege als dringlich, Vitalwerte. 2. Assistenzarzt: Anamnese, vollständige Untersuchung mit Leisten – die Frage nach der Beule und der Blick unter die Unterwäsche führen zur Diagnose. Interpretation: Koliken + klingende Geräusche + Windverhalt = mechanischer Ileus; ohne Narben ist eine eingeklemmte Hernie die naheliegende Ursache. 3. Zwei Zugänge, Labor mit Laktat, Gerinnung und Blutgruppe, EKG wegen Alter und Narkose. 4. Nahrungskarenz, Magensonde (entlastet und schützt vor Aspiration), balancierte Vollelektrolytlösung unter Kontrolle von Blutdruck und Urinmenge, Kalium ersetzen. 5. Kein Repositionsversuch, weil Rötung, Dauerschmerz und Laktat auf abgestorbenen Darm hinweisen. 6. Oberarzt und Viszeralchirurgie sofort telefonisch nach SBAR, Anästhesie informieren. 7. Aufklärung durch die Chirurgie: Notfalleingriff, mögliche Darmresektion, möglicher künstlicher Ausgang; Einwilligung schriftlich, da die Patientin orientiert ist. 8. Dokumentation: Befund mit Uhrzeit, Größe und Reponibilität, Schmerzmittel, informierte Personen.',
      therapie: 'Notfalloperation: Bruchinhalt freilegen, Durchblutung des Darms beurteilen, bei Nekrose Resektion mit Anastomose, Verschluss der Bruchpforte. Analgesie mit Metamizol nach Volumengabe und titriertem Piritramid. Antibiotikagabe vor dem Schnitt, z. B. Cefuroxim 1,5 g plus Metronidazol 500 mg i. v., bei Nekrose oder Perforation fortgeführt. Ramipril wegen Exsikkose und Nierenwerten pausieren. Danach Überwachungsstation: Kreislauf, Urinmenge, Laktat, Bauchbefund, Windabgang; Thromboseprophylaxe, frühe Mobilisation, schrittweiser Kostaufbau. Warnzeichen für eine undichte Naht: Fieber, Tachykardie, neue Abwehrspannung. Vor der Entlassung klärt der Sozialdienst die Versorgung zu Hause.'
    }
  }
});
