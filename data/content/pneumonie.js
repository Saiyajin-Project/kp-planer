STUDY_CONTENT.add({
  units: ['pneumonie'],
  title: 'Pneumonie',
  verified: '2026-12-18',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Behandlung von erwachsenen Patienten mit ambulant erworbener Pneumonie (AWMF 020-020, DGP/PEG, 2021)',
    'S3-Leitlinie Nosokomiale Pneumonie bei Erwachsenen (AWMF 020-013, 2017; Aktualisierung 2024)',
    'ERS/ESICM/ESCMID/ALAT-Leitlinie Schwere ambulant erworbene Pneumonie (2023)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, 2021)',
    'S3-Leitlinie Sepsis – Prävention, Diagnose, Therapie und Nachsorge (AWMF 079-001, 2018)',
    'STIKO-Empfehlungen Pneumokokken- und Influenza-Impfung (2023/2024)',
    'Rote-Hand-Brief Fluorchinolone (BfArM 2018/2019)'
  ],
  sources: ['Amboss-Zusammenfassung S. 27–31', 'Lernkarten S. 164–165', '444 S. 182–189 (inkl. handschriftlicher Notizen zu Dosierungen)', 'Lehrbuch KP Medizin S. 27, 163–164, 197, 336', 'Last Minute Pharmakologie S. 187'],
  lecture: [
    { h: '1. Einführung', html: `<p>Eine <b>Pneumonie</b> (Lungenentzündung) ist eine akute Entzündung der Lungenbläschen (Alveolen) und/oder des Gerüsts dazwischen (Interstitium). Meist sind Bakterien schuld, seltener Viren oder Pilze.</p>
<p>Sie ist die häufigste tödliche Infektionskrankheit in Industrieländern.</p>
<p class="kt"><b>Merke:</b> Drei Kernfragen: Pneumonie? Wie schwer (Behandlungsort)? Welches Antibiotikum?</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Lappen:</b> rechts drei, links zwei. Unterlappen hört man am Rücken ab, den rechten Mittellappen nur von vorn.</li>
<li><b>Rechter Hauptbronchus:</b> steiler, darum fällt Eingeatmetes meist nach rechts.</li>
<li><b>Schutz der Lunge:</b> Husten- und Schluckreflex, <b>mukoziliäre Clearance</b> (Flimmerhärchen schieben Schleim nach oben), <b>Alveolarmakrophagen</b> (Fresszellen).</li>
<li><b>Schutz gestört:</b> Rauchen lähmt die Flimmerhärchen, Alkohol dämpft Reflexe, Schlaganfall und Demenz stören das Schlucken, Influenza schädigt die Schleimhaut.</li>
<li><b>Sauerstoffmangel:</b> Volle Alveolen sind durchblutet, aber nicht belüftet (<b>Rechts-links-Shunt</b>). Der paO₂ sinkt.</li>
<li><b>respiratorische Partialinsuffizienz:</b> Durch schnelles Atmen bleibt der paCO₂ normal oder niedrig.</li>
<li><b>respiratorische Globalinsuffizienz:</b> Der paCO₂ steigt, weil der Patient erschöpft ist. Notfall!</li>
<li><b>COPD:</b> Zu viel Sauerstoff kann CO₂ weiter ansammeln, bis zur Bewusstlosigkeit (<b>CO₂-Narkose</b>).</li></ul>
<p class="kt"><b>Merke:</b> Ziel-SpO₂ 92–96 %; bei Hyperkapnie-Risiko (COPD, starkes Übergewicht, neuromuskuläre Erkrankung) 88–92 %.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Erreger kommen meist durch <b>Mikroaspiration</b> von Rachenkeimen in die Lunge, seltener durch Tröpfchen, Aerosole oder über das Blut.</p>
<p>Botenstoffe (Zytokine) machen Kapillaren durchlässig. Flüssigkeit und Zellen füllen die Alveolen: <b>Konsolidierung</b> (Infiltrat). Zytokine erzeugen auch Fieber, CRP-Anstieg und Sepsis.</p>
<table><tr><th>Form</th><th>Definition</th><th>Typische Erreger</th></tr>
<tr><td><b>CAP</b> (ambulant erworben)</td><td>Außerhalb der Klinik oder in den ersten 48 h nach Aufnahme</td><td><b>Pneumokokken</b> (häufigste), Haemophilus, Mykoplasmen, Chlamydien, Legionellen, Viren</td></tr>
<tr><td><b>HAP</b> (nosokomial); beatmet: VAP</td><td>Beginn frühestens 48 h nach Aufnahme, auch kurz nach Entlassung</td><td>Pseudomonas, Enterobacterales, S. aureus inkl. MRSA</td></tr>
<tr><td><b>Bei Immunsuppression</b></td><td>Neutropenie, HIV, Transplantation, hochdosiertes Kortison</td><td>Zusätzlich Pneumocystis, CMV, Aspergillus, Mykobakterien</td></tr></table>
<p><b>Risiko für multiresistente Erreger (MRE):</b> Antibiotika in den letzten 90 Tagen, Klinikaufenthalt ≥ 5 Tage, Beatmung, Intensivstation, Langzeitpflege, bekannte Besiedlung (Kolonisation), Dialyse, Tracheostoma, offene Wunden.</p>
<ul><li><b>Typisch</b> (Pneumokokken): plötzlich, hohes Fieber, Schüttelfrost, eitriger Auswurf.</li>
<li><b>Atypisch</b> (Mykoplasmen, Chlamydien, Legionellen, Viren): schleichend, trockener Husten, wenig Abhörbefund.</li>
<li>Die Therapie richtet sich nach Schweregrad und Risiko, weil sich die Bilder überlappen.</li></ul>
<p class="kt"><b>Merke:</b> Der Entstehungsort sagt die Erreger voraus und damit die kalkulierte Antibiose.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Symptom</th><th>Warum?</th></tr>
<tr><td>Fieber, Schüttelfrost</td><td>Zytokine verstellen den Sollwert im Hypothalamus</td></tr>
<tr><td>Eitriger Auswurf</td><td>Granulozyten; rostbraun passt zu Pneumokokken</td></tr>
<tr><td>Atemnot, schnelle Atmung</td><td>Hypoxie, steife Lunge</td></tr>
<tr><td>Stechender Schmerz beim Einatmen</td><td>Pleuritis: Nur das Rippenfell (Pleura parietalis) hat Schmerzfasern</td></tr>
<tr><td>Neue Verwirrtheit, Sturz</td><td>Hypoxie und Sepsis stören das alte Gehirn</td></tr></table>
<ul><li><b>Alte Menschen</b> haben oft weder Fieber noch Husten.</li>
<li><b>Legionellen:</b> Durchfall, Verwirrtheit, niedriges Natrium, oft nach Hotel oder Whirlpool (vernebeltes Warmwasser).</li>
<li><b>Mykoplasmen:</b> junge Menschen, trockener Reizhusten.</li></ul>
<p><b>Alarmzeichen:</b> Atemfrequenz ≥ 30/min, SpO₂ &lt; 90 %, systolisch &lt; 90 mmHg, neue Verwirrtheit, marmorierte Haut, kaum Urin.</p>
<p class="kt"><b>Merke:</b> Beim alten Menschen kann Verwirrtheit das einzige Zeichen einer Pneumonie sein.</p>` },
    { h: '5. Anamnese', html: `<p>Patient verwirrt: Angehörige oder Pflegeheim fragen (<b>Fremdanamnese</b>).</p>
<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„Seit wann sind Sie krank? Kam es plötzlich?“</td><td>Plötzlich: bakteriell. Über Wochen: Tuberkulose, Tumor</td></tr>
<tr><td>„Hatten Sie Fieber oder Schüttelfrost?“</td><td>Bakterien im Blut</td></tr>
<tr><td>„Kommt Schleim hoch? Welche Farbe? Blut?“</td><td>Eitrig: bakteriell. Blut: Tumor, Tuberkulose, Lungenembolie</td></tr>
<tr><td>„Bekommen Sie schlecht Luft? Tut es beim Einatmen weh?“</td><td>Schweregrad; Pleuritis, Lungenembolie</td></tr>
<tr><td>„Haben Sie Krankheiten an Herz, Lunge, Nieren oder Zucker? Verschlucken Sie sich oft?“</td><td>Antibiotikum, Behandlungsort; Aspiration</td></tr>
<tr><td>„In den letzten drei Monaten Antibiotika oder Krankenhaus? Pflegeheim? Resistenter Keim?“</td><td>MRE-Risiko</td></tr>
<tr><td>„Allergie gegen Penicillin? Was ist genau passiert?“</td><td>Ausschlag oder Anaphylaxie?</td></tr>
<tr><td>„Nehmen Sie Kortison oder Mittel, die das Immunsystem bremsen?“</td><td>Andere Erreger</td></tr>
<tr><td>„Waren Sie im Hotel? Kontakt zu Vögeln oder Schafen?“</td><td>Legionellen, Psittakose, Q-Fieber</td></tr>
<tr><td>„Rauchen Sie? Sind Sie geimpft? Abgenommen? Wer hilft zu Hause?“</td><td>Tumor, Impflücken, Versorgung</td></tr></table>
<p class="kt"><b>Merke:</b> Vorbehandlung, Pflegeheim und Art der Penicillinallergie bestimmen das Antibiotikum.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<ol><li><b>Vitalwerte und Bewusstsein.</b> Atemfrequenz selbst eine halbe Minute zählen, unauffällig, weil Beobachtete anders atmen.</li>
<li><b>Ansehen:</b> blaue Lippen (Zyanose), Atemhilfsmuskulatur, trockene Zunge.</li>
<li><b>Lunge:</b> Oberkörper frei, Seiten vergleichen.</li>
<li><b>Herz, Beine, Halsvenen, Nacken:</b> Endokarditis, Thrombose, Herzinsuffizienz, Meningitis?</li></ol>
<table><tr><th>Test</th><th>So geht es</th><th>Infiltrat</th><th>Erguss</th></tr>
<tr><td><b>Stimmfremitus</b></td><td>Hände auf den Rücken, tief „99“ sagen lassen</td><td>Verstärkt: Dichtes Gewebe leitet besser</td><td>Abgeschwächt</td></tr>
<tr><td><b>Perkussion</b></td><td>Finger auf Finger klopfen</td><td>Gedämpft</td><td>Gedämpft</td></tr>
<tr><td><b>Auskultation</b></td><td>Mit offenem Mund tief atmen</td><td>Feinblasige, klingende RG, Bronchialatmen</td><td>Abgeschwächt</td></tr>
<tr><td><b>Bronchophonie</b></td><td>„66“ flüstern, abhören</td><td>Verstärkt</td><td>Abgeschwächt</td></tr></table>
<p><b>Dokumentation:</b> „Rechts basal gedämpfter Klopfschall, verstärkter Stimmfremitus, feinblasige klingende RG; übrige Lunge vesikuläres AG.“</p>
<p class="kt"><b>Merke:</b> Dämpfung mit verstärktem Fremitus = Infiltrat, mit abgeschwächtem Fremitus = Erguss.</p>` },
    { h: '7. Diagnostik', html: `<p><b>Diagnose:</b> neues Infiltrat im Röntgen-Thorax (Hauptkriterium) plus mindestens <b>zwei Nebenkriterien</b>:</p>
<ul><li>Fieber ≥ 38,5 °C oder Temperatur ≤ 36,5 °C</li>
<li>Leukozyten &gt; 10.000/µl oder &lt; 4.000/µl</li>
<li>eitriger Auswurf</li>
<li>Infiltrationszeichen bei der Untersuchung</li>
<li>Erregernachweis</li></ul>
<p><b>Röntgen</b> in zwei Ebenen im KIS anfordern: „Fieber, rechts basal Dämpfung – Infiltrat? Erguss?“ Die <b>rechtfertigende Indikation</b> stellt ein Arzt mit Fachkunde. Vorher nach Schwangerschaft fragen.</p>
<table><tr><th>Form</th><th>Röntgenbild</th></tr>
<tr><td>Lobärpneumonie</td><td>Verschattung bis zur Lappengrenze, luftgefüllte Bronchien sichtbar (Aerobronchogramm)</td></tr>
<tr><td>Bronchopneumonie</td><td>Fleckige, verstreute Herde</td></tr>
<tr><td>Interstitielle Pneumonie</td><td>Netzartig, oft beidseitig; im CT milchglasartig</td></tr>
<tr><td><b>Silhouettenzeichen</b></td><td>Unscharfer rechter Herzrand: Mittellappen; unscharfes Zwerchfell (Diaphragma): Unterlappen</td></tr></table>
<ul><li><b>Sonographie:</b> für Erguss, Schwangere und Bettlägerige.</li>
<li><b>CT:</b> bei unklarem Bild, Abszess, Empyem, Tumorverdacht, Therapieversagen, Immunsuppression.</li>
<li><b>Labor:</b> Blutbild (Linksverschiebung), CRP, PCT, Kreatinin, Harnstoff, Elektrolyte, Leberwerte, Blutzucker, Laktat (&gt; 2 mmol/l = Warnzeichen).</li>
<li><b>BGA</b> bei Atemnot oder SpO₂ &lt; 90 %. Sauerstoffmenge dazuschreiben, sonst ist der paO₂ nicht bewertbar.</li></ul>
<p><b>Erreger suchen</b> (nur stationär, denn ambulant ändert es die Behandlung nicht):</p>
<ul><li><b>Zwei Blutkulturpärchen vor dem Antibiotikum</b>, weil schon eine Dosis die Kultur negativ machen kann. Die Therapie dafür nicht verzögern.</li>
<li><b>Legionellen-Antigen im Urin:</b> erfasst nur Serogruppe 1; negativ schließt nicht sicher aus.</li>
<li><b>Sputum</b>, in der Saison Influenza- und SARS-CoV-2-PCR, bei Erguss Punktion, bei schwerer Erkrankung ggf. Bronchoskopie mit BAL.</li></ul>
<p><b>CRB-65-Score</b>, je 1 Punkt: neue Verwirrtheit; Atemfrequenz ≥ 30/min; Blutdruck systolisch &lt; 90 oder diastolisch ≤ 60 mmHg; Alter ≥ 65. CURB-65 zählt zusätzlich Harnstoff &gt; 7 mmol/l.</p>
<table><tr><th>Punkte</th><th>Sterblichkeit</th><th>Ort</th></tr>
<tr><td>0</td><td>&lt; 1 %</td><td>Ambulant, wenn SpO₂ ≥ 90 %, keine instabile Begleiterkrankung und Versorgung gesichert</td></tr>
<tr><td>1–2</td><td>6–8 %</td><td>In der Regel stationär</td></tr>
<tr><td>3–4</td><td>&gt; 20 %</td><td>Stationär, Überwachungs- oder Intensivstation prüfen</td></tr></table>
<p><b>Schwere CAP</b> (Überwachungs- oder Intensivstation): Atemversagen, Sepsis, dekompensierte Begleiterkrankung oder ≥ 3 Minor-Kriterien, z. B. Atemfrequenz ≥ 30/min, paO₂/FiO₂ ≤ 250, mehrere Lappen, Thrombozyten &lt; 100.000/µl.</p>
<p><b>Sepsis-Verdacht: qSOFA</b> ≥ 2 Punkte: Atemfrequenz ≥ 22/min, Verwirrtheit, systolisch ≤ 100 mmHg. Definition: SOFA-Score.</p>
<p class="kt"><b>Merke:</b> Der CRB-65 allein reicht nicht: immer auch Sättigung, Begleiterkrankungen und Versorgung prüfen.</p>` },
    { h: '8. Differenzialdiagnosen – nicht verwechseln', html: `<p><b>Nicht verwechseln:</b></p>
<table class="mix"><tr><th>Erkrankung</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Akute Bronchitis</b></td><td><b>Kein Infiltrat</b>; meist viral, kein Antibiotikum</td></tr>
<tr><td><b>Exazerbierte COPD</b></td><td>Bekannte COPD, Giemen, kein neues Infiltrat</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzliche Atemnot, Tachykardie, TVT-Zeichen; CT-Angiographie</td></tr>
<tr><td><b>Lungenstauung</b></td><td>Beidseitige RG, Orthopnoe, Ödeme, NT-proBNP ↑; kein hohes Fieber</td></tr>
<tr><td><b>Tuberkulose</b></td><td>Wochen, Nachtschweiß, Gewichtsverlust, Oberlappen; isolieren</td></tr>
<tr><td><b>Bronchialkarzinom</b> (Retentionspneumonie)</td><td>Raucher, immer derselbe Lappen, Bluthusten; CT, Bronchoskopie</td></tr>
<tr><td><b>Pleuraerguss</b></td><td><b>Abgeschwächter</b> Fremitus</td></tr>
<tr><td><b>Aspirationspneumonitis</b></td><td>Chemisch durch Magensaft, Stunden nach Aspiration; primär kein Antibiotikum</td></tr>
<tr><td><b>Sepsis anderer Ursache</b></td><td>Lunge frei, z. B. Urinbefund auffällig</td></tr></table>
<p class="kt"><b>Merke:</b> Kein Infiltrat = keine Pneumonie. Infiltrat, das bleibt = Tumor oder Tuberkulose?</p>` },
    { h: '9. Therapie', html: `<ol><li><b>Stabilisieren:</b> Sauerstoff nach Zielwert. Bei Sepsis-Zeichen Zugang und 500–1000 ml Vollelektrolytlösung zügig, bei Herzinsuffizienz kleinere Portionen.</li>
<li><b>Blutkulturen</b> abnehmen.</li>
<li><b>Antibiotikum</b> noch in der Notaufnahme, bei Sepsis <b>innerhalb von 1 Stunde</b>, weil Verzögerung die Sterblichkeit erhöht.</li></ol>
<p><b>Antibiose der CAP</b>, bevor der Erreger bekannt ist:</p>
<table><tr><th>Situation</th><th>Mittel der Wahl</th><th>Alternative</th></tr>
<tr><td>Leicht, gesund</td><td><b>Amoxicillin</b> 1 g p.o. 3×/d</td><td>Doxycyclin (200 mg, ab Tag 2 100 mg), Makrolid, Moxi-/Levofloxacin</td></tr>
<tr><td>Leicht, mit Komorbidität</td><td><b>Amoxicillin/Clavulansäure</b> 875/125 mg p.o. 2–3×/d</td><td>Moxi-/Levofloxacin</td></tr>
<tr><td>Mittelschwer</td><td><b>Ampicillin/Sulbactam</b> 3 g i.v. 3×/d <b>oder</b> Cefuroxim 1,5 g 3×/d <b>oder</b> Ceftriaxon 2 g 1×/d; ggf. plus Makrolid für 3 Tage</td><td>Moxi-/Levofloxacin</td></tr>
<tr><td>Schwer</td><td><b>Piperacillin/Tazobactam</b> 4,5 g i.v. 3–4×/d oder Ceftriaxon, <b>immer plus Makrolid</b> für 3 Tage: Clarithromycin 500 mg 2×/d oder Azithromycin 500 mg 1×/d</td><td>Moxi-/Levofloxacin allein nur ohne Schock</td></tr></table>
<ul><li><b>Clavulansäure/Sulbactam</b> schützen Penicillin vor Bakterienenzymen.</li>
<li><b>Makrolide</b> erfassen Legionellen, Mykoplasmen und Chlamydien, gegen die β-Laktame nicht wirken.</li>
<li><b>Nie Ciprofloxacin allein:</b> Es wirkt schlecht gegen Pneumokokken.</li>
<li><b>Penicillinallergie:</b> Nur Ausschlag: meist Cephalosporin möglich. Frühere Anaphylaxie: Levofloxacin oder Moxifloxacin.</li></ul>
<p><b>Dauer:</b> meist 5 Tage, bei schwerer Pneumonie etwa 7 Tage. Beenden, wenn der Patient seit ≥ 2 Tagen stabil ist:</p>
<ul><li>Herzfrequenz ≤ 100/min, Atemfrequenz ≤ 24/min, systolisch ≥ 90 mmHg</li>
<li>Temperatur ≤ 37,8 °C, SpO₂ ≥ 90 %, wach, isst und trinkt</li></ul>
<p>Wer stabil ist und schlucken kann: auf Tabletten umstellen (<b>Sequenztherapie</b>). Ambulante Patienten nach 48–72 h erneut untersuchen.</p>
<table><tr><th>Mittel</th><th>Vorsicht</th></tr>
<tr><td>Penicilline</td><td>Allergie, Durchfall (C. difficile), Dosis an die Niere anpassen; Clavulansäure: Leber</td></tr>
<tr><td>Ceftriaxon</td><td>Nicht nach Anaphylaxie auf β-Laktame; Gallenschlamm</td></tr>
<tr><td>Makrolide</td><td>QT-Verlängerung (EKG); Clarithromycin: Wechselwirkung, z. B. Statine</td></tr>
<tr><td>Levo-/Moxifloxacin</td><td>Sehnenriss, Aortenaneurysma, QT; nicht bei Schwangeren und Kindern, nur Ausweichmittel</td></tr>
<tr><td>Doxycyclin</td><td>Nicht bei Schwangeren und Kindern unter 8 Jahren; Lichtempfindlichkeit</td></tr></table>
<ul><li><b>HAP ohne MRE-Risiko:</b> z. B. Ampicillin/Sulbactam oder Ceftriaxon.</li>
<li><b>HAP mit MRE-Risiko:</b> Piperacillin/Tazobactam, Cefepim oder Meropenem. Bei Schock plus Fluorchinolon oder Aminoglykosid, bei MRSA-Verdacht plus Vancomycin oder Linezolid. Dauer meist 7–8 Tage.</li>
<li><b>Aspiration</b> (oft rechter Unterlappen): Ampicillin/Sulbactam; Clindamycin nur bei Abszess oder Empyem.</li>
<li><b>Legionellen:</b> Azithromycin oder Levofloxacin.</li>
<li><b>Pneumocystis</b> (HIV, CD4 &lt; 200/µl): Cotrimoxazol hochdosiert 21 Tage, bei paO₂ &lt; 70 mmHg plus Prednisolon.</li>
<li><span class="tag new">NEU</span> <b>Hydrocortison</b> 200 mg/Tag nur bei schwerer CAP mit septischem Schock, nicht bei Influenza.</li></ul>
<p><b>Für alle stationären Patienten:</b></p>
<ul><li><b>Sauerstoff:</b> Nasenbrille 1–6 l/min, sonst Maske.</li>
<li><b>Fieber:</b> Paracetamol 1 g bis 4×/d (max. 4 g/d, weniger bei Leberschaden oder &lt; 50 kg) oder Metamizol 1 g bis 4×/d (selten: Agranulozytose).</li>
<li><b>Thromboseprophylaxe:</b> z. B. Enoxaparin 40 mg s.c. 1×/d; bei schwerer Niereninsuffizienz anpassen.</li>
<li><b>Atemtherapie, früh aufstehen.</b> Metformin bei Sepsis, Blutdrucksenker bei Hypotonie pausieren.</li></ul>
<p class="kt"><b>Merke:</b> Stabilisieren → Blutkulturen → Antibiotikum. Bei Sepsis nie auf Röntgen oder Labor warten.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<ol><li><b>Triage</b> in der ZNA (MTS): Fieber mit SpO₂ 88 % ist mindestens orange, also Arzt in 10 Minuten.</li>
<li><b>ABCDE</b> und klare Anordnung: „Bitte 2 Liter Sauerstoff, Ziel 92 bis 96 Prozent, Monitor, vor dem Antibiotikum zwei Pärchen Blutkulturen.“</li>
<li><b>Entscheiden:</b> ambulant, Normalstation, IMC oder ITS. Erste Antibiotikadosis mit Uhrzeit dokumentieren.</li>
<li><b>Oberarzt anrufen</b> bei Sepsis, steigendem Sauerstoffbedarf oder CO₂, Atemfrequenz ≥ 30/min, Verwirrtheit, IMC/ITS-Frage, unklarem Therapieziel, Unsicherheit.</li>
<li><b>SBAR:</b> „Herr M., 74, schwere Pneumonie. COPD, seit gestern verwirrt. Sättigung 88 Prozent, CRB-65 drei Punkte. Ich würde Piperacillin/Tazobactam plus Clarithromycin geben und ihn auf die IMC legen. Einverstanden?“</li>
<li><b>Aufklären:</b> „Sie haben eine Lungenentzündung, daher Fieber und Luftnot. Sie bekommen ein Antibiotikum über die Vene und Sauerstoff.“ Eingriffe brauchen eine dokumentierte Einwilligung (§ 630e BGB).</li>
<li><b>Aufnahme:</b> Dosis, Tag 1, Sauerstoffziel und Allergien in die Kurve. Isolation und MRSA-Abstrich nach Hausstandard (SOP, KRINKO). Bei Schluckstörung nüchtern bis Schluckscreening.</li>
<li><b>Visite Tag 2–3:</b> Wirkt es? Kulturen lesen, schmaler behandeln (Deeskalation), auf Tabletten umstellen. ABS-Team fragen.</li>
<li><b>Melden:</b> Labor meldet Legionellen, Influenza, COVID-19 (§ 7 IfSG); Tuberkulose meldet auch der Arzt (§ 6).</li>
<li><b>Entlassen</b> nach 24–48 h Stabilität. <b>Entlassmanagement</b> (§ 39 SGB V): Rezept, Pflege, Hausarzt in 2–3 Tagen.</li>
<li><b>Arztbrief:</b> Diagnose mit CRB-65 und ICD-10-Code, Enddatum der Antibiose, Röntgenkontrolle, Impfungen.</li></ol>
<p class="kt"><b>Merke:</b> Tag 2–3 ist der Entscheidungstag: Ansprechen prüfen, Kulturen lesen, deeskalieren oder Ursache suchen.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Problem</th><th>Vorgehen</th></tr>
<tr><td><b>Sepsis</b> (Hypotonie, Laktat ↑, Verwirrtheit)</td><td>Blutkulturen, Antibiotikum in 1 h, Volumen, Oberarzt. Mitteldruck trotzdem &lt; 65 mmHg: Noradrenalin, Intensivstation</td></tr>
<tr><td><b>Atemversagen</b></td><td>Nasenbrille → Maske → HFNC → NIV (vor allem bei Hyperkapnie) → Intubation; Intensivstation früh rufen</td></tr>
<tr><td><b>Empyem</b> (pH &lt; 7,2, Eiter oder Erreger)</td><td>Thoraxdrainage plus Antibiose</td></tr>
<tr><td><b>Lungenabszess</b> (Rundherd mit Spiegel)</td><td>Antibiose über mehrere Wochen, ggf. Drainage</td></tr>
<tr><td><b>Herzinfarkt</b></td><td>EKG, Troponin</td></tr></table>
<p><b>Keine Besserung nach 48–72 h?</b> Erst suchen, dann umstellen:</p>
<ol><li><b>Erreger:</b> Resistenz, Legionellen, Tuberkulose?</li>
<li><b>Komplikation:</b> Erguss, Empyem, Abszess?</li>
<li><b>Falsche Diagnose:</b> Lungenembolie, Herzinsuffizienz, Tumor?</li></ol>
<ul><li><b>Röntgenkontrolle</b> nach etwa 6 Wochen bei Rauchern und Älteren, um einen Tumor nicht zu übersehen.</li>
<li><b>Impfen (STIKO):</b> ab 60 Jahren PCV20 und jährlich Influenza; RSV ab 75, mit schwerer Grunderkrankung ab 60.</li></ul>
<p class="kt"><b>Merke:</b> Wer mit Atemnot plötzlich ruhig und schläfrig wird, ist nicht beruhigt, sondern erschöpft.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> ABCDE, Vitalwerte → Sepsis? → Anamnese, Untersuchung → Labor, BGA, Blutkulturen, Röntgen → CRB-65, Sättigung, Komorbidität → Ort → Antibiose mit Dosis und Dauer → Kontrolle.</p>
<p><b>Häufige Fehler:</b> Ciprofloxacin nennen, Blutkulturen vergessen, auf Fieber beim Alten warten, 10–14 Tage behandeln, bei COPD Sauerstoff ohne Zielbereich geben.</p>
<p class="kt"><b>Merke:</b> Befund → Verdacht → Differenzialdiagnosen → Diagnostik → Therapie → Überwachung.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ABCDE</dt><dd>Airway, Breathing, Circulation, Disability, Exposure (Notfall-Untersuchungsschema)</dd><dt>ABS</dt><dd>Antibiotic Stewardship (Programm für den richtigen Antibiotikaeinsatz)</dd><dt>AG</dt><dd>Atemgeräusch</dd><dt>BAL</dt><dd>bronchoalveoläre Lavage</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>BGB</dt><dd>Bürgerliches Gesetzbuch</dd><dt>CAP</dt><dd>ambulant erworbene Pneumonie (community-acquired pneumonia)</dd><dt>CMV</dt><dd>Zytomegalievirus</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>CRB-65</dt><dd>Confusion, Respiratory rate, Blood pressure, Alter ≥ 65 (Schweregrad-Score)</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>CT</dt><dd>Computertomographie</dd><dt>CURB-65</dt><dd>wie CRB-65, zusätzlich Urea (Harnstoff)</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>HAP</dt><dd>nosokomiale Pneumonie (hospital-acquired pneumonia)</dd><dt>HFNC</dt><dd>High-Flow-Sauerstoff über die Nase (high-flow nasal cannula)</dd><dt>ICD-10</dt><dd>Internationale Klassifikation der Krankheiten, 10. Revision</dd><dt>IfSG</dt><dd>Infektionsschutzgesetz</dd><dt>IMC</dt><dd>Intermediate Care (Überwachungsstation)</dd><dt>ITS</dt><dd>Intensivstation</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>KRINKO</dt><dd>Kommission für Infektionsprävention (Robert Koch-Institut)</dd><dt>MRE</dt><dd>multiresistente Erreger</dd><dt>MRSA</dt><dd>Methicillin-resistenter Staphylococcus aureus</dd><dt>MTS</dt><dd>Manchester-Triage-System</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>PCT</dt><dd>Procalcitonin</dd><dt>PCV20</dt><dd>20-valenter Pneumokokken-Konjugatimpfstoff</dd><dt>qSOFA</dt><dd>quick Sequential Organ Failure Assessment</dd><dt>RG</dt><dd>Rasselgeräusche</dd><dt>RSV</dt><dd>Respiratorisches Synzytial-Virus</dd><dt>SBAR</dt><dd>Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung)</dd><dt>SGB V</dt><dd>Sozialgesetzbuch, Fünftes Buch (Krankenversicherung)</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd><dt>STIKO</dt><dd>Ständige Impfkommission</dd><dt>TVT</dt><dd>tiefe Venenthrombose</dd><dt>VAP</dt><dd>beatmungsassoziierte Pneumonie (ventilator-associated pneumonia)</dd><dt>ZNA</dt><dd>Zentrale Notaufnahme</dd></dl>` }
  ],
  summary: [
    { h: 'Definition & Einteilung', points: ['Entzündung von Alveolarraum und/oder Interstitium', 'CAP (ambulant) vs. HAP (≥ 48 h nach Aufnahme) vs. Immunsuppression', 'Typisch (Pneumokokken, akut, Lobärpneumonie) vs. atypisch (Mykoplasmen, Chlamydien, Legionellen, Viren; schleichend, interstitiell)', 'Beim alten Menschen oft ohne Fieber – Verwirrtheit kann das einzige Zeichen sein'] },
    { h: 'Diagnostik', points: ['Klinik + neues Infiltrat im Röntgen-Thorax (2 Ebenen)', 'Diagnose: 1 Hauptkriterium (Infiltrat) + mindestens 2 Nebenkriterien', 'Labor: BB, CRP, PCT, Kreatinin/Harnstoff, BGA bei Hypoxie', 'Stationär: 2 Blutkulturpärchen vor Antibiose, Legionellen-Antigen im Urin, Sputum', 'Befund: Dämpfung, verstärkter Stimmfremitus, klingende Rasselgeräusche'] },
    { h: 'Schweregrad', points: ['CRB-65: Verwirrtheit, AF ≥ 30, RR < 90/≤ 60, Alter ≥ 65', '0 Punkte + SpO₂ ≥ 90 % + keine instabile Komorbidität → ambulant', 'Schwer: respiratorische Insuffizienz, Sepsis, dekompensierte Komorbidität → Intensiv'] },
    { h: 'Erste Stunde in der Notaufnahme', points: ['Sauerstoff mit Ziel-SpO₂ 92–96 % (Hyperkapnie-Risiko 88–92 %)', 'Blutkulturen, dann Antibiose – bei Sepsis innerhalb 1 h', 'Oberarzt informieren bei Sepsis, steigendem Sauerstoffbedarf, neuer Verwirrtheit, IMC/ITS-Frage'] },
    { h: 'Therapie CAP', points: ['Leicht ohne Risiko: Amoxicillin 1 g 3×/d', 'Leicht mit Komorbidität: Amoxicillin/Clavulansäure', 'Mittelschwer: Ampicillin/Sulbactam oder Ceftriaxon/Cefuroxim ± Makrolid', 'Schwer: Piperacillin/Tazobactam oder Ceftriaxon + immer Makrolid', 'Dauer 5 Tage (≥ 2 Tage stabil), Reevaluation nach 48–72 h', 'Sepsis: Antibiose innerhalb 1 h'] },
    { h: 'HAP & Sonderformen', points: ['Ohne MRE-Risiko: Aminopenicillin/BLI, Ceftriaxon, Moxifloxacin', 'Mit MRE-Risiko: Piperacillin/Tazobactam, Cefepim/Ceftazidim, Carbapenem; ggf. + Fluorchinolon/Aminoglykosid, + Vancomycin/Linezolid bei MRSA', 'Aspiration: rechter Unterlappen, Ampicillin/Sulbactam', 'PJP: Cotrimoxazol hoch dosiert (+ Prednisolon bei paO₂ < 70)'] },
    { h: 'Komplikationen & Prävention', points: ['Empyem (pH < 7,2 → Drainage), Abszess, Sepsis, ARDS', 'Therapieversagen: Erreger? Komplikation? Fehldiagnose?', 'Röntgenkontrolle nach ~6 Wochen bei Rauchern', 'STIKO: Pneumokokken PCV20 und Influenza ab 60, RSV ab 75'] },
    { h: 'Prüfungsfallen', points: ['Ciprofloxacin ist kein Pneumonie-Antibiotikum (Pneumokokken-Lücke)', 'Erguss: Stimmfremitus abgeschwächt – Infiltrat: verstärkt', 'Nicht 10–14 Tage behandeln: meist 5 Tage genügen'] }
  ],
  updates: [
    { text: 'Therapiedauer CAP in der Regel 5 Tage (nicht 7–10 Tage), Ende nach ≥ 2 Tagen klinischer Stabilität.', ref: 'S3-Leitlinie CAP (AWMF 2021)' },
    { text: 'Corticosteroide bei schwerer CAP mit septischem Schock empfohlen (z. B. Hydrocortison 200 mg/d), nicht routinemäßig.', ref: 'ERS/ESICM/ESCMID/ALAT 2023' },
    { text: 'Pneumokokken-Impfung ab 60 Jahren mit PCV20 (ersetzt PPSV23); RSV-Impfung ab 75 Jahren bzw. ab 60 mit Risiko.', ref: 'STIKO 2023/2024' },
    { text: 'Aspirationspneumonie: Aminopenicillin/BLI genügt; Clindamycin nur bei Abszess/Empyem (ältere Notizen: Ceftriaxon + Clindamycin).', ref: 'S3-Leitlinie CAP (AWMF 2021)' },
    { text: 'Schwere CAP: etwa 7 Tage Antibiose statt 8–15 Tage Piperacillin/Tazobactam (Amboss); Makrolid nur 3 Tage.', ref: 'S3-Leitlinie CAP (AWMF 2021)' },
    { text: 'Fluorchinolone nur noch, wenn andere Antibiotika ungeeignet sind (Sehnen, Aorta, Nerven, QT); Ciprofloxacin nie zur Pneumonie-Monotherapie.', ref: 'Rote-Hand-Brief Fluorchinolone (BfArM 2019)' },
    { text: 'Mukolytika/Expektoranzien (z. B. Acetylcystein) bei Pneumonie nicht empfohlen (Notiz aus 444 nennt sie als Allgemeinmaßnahme).', ref: 'S3-Leitlinie CAP (AWMF 2021)' }
  ],
  notes: {
    'Interstitium': 'Das Gerüst zwischen den Alveolen (Bindegewebe um die Gefäße). Entzündet sich vor allem dieses, sieht man im Röntgen eher feine, netzartige Schatten statt eines dichten Lappens.',
    'Lobärpneumonie': 'Die Entzündung füllt einen ganzen Lungenlappen gleichmäßig aus. Im Röntgen ist der Lappen dicht weiß.',
    'PCT': 'Procalcitonin: steigt vor allem bei bakteriellen Infektionen, kaum bei viralen. Hilft bei der Frage, ob und wie lange Antibiotika nötig sind.',
    '2 Blutkulturpärchen vor Antibiose': 'Je eine aerobe und eine anaerobe Flasche, zweimal aus getrennten Punktionen. Vor dem Antibiotikum, weil es die Bakterien sonst abtötet und die Kultur negativ bleibt.',
    'Legionellen-Antigen im Urin': 'Schnelltest, der Teile von Legionellen im Urin findet. Wichtig, weil Legionellen mit den üblichen β-Laktam-Antibiotika nicht erfasst werden.',
    'keine instabile Komorbidität': 'Keine Begleiterkrankung, die gerade entgleist (z. B. dekompensierte Herzinsuffizienz, entgleister Diabetes). Sonst trotz 0 Punkten stationär behandeln.',
    '± Makrolid': 'Ein Makrolid (z. B. Clarithromycin) wird dazugegeben, um atypische Erreger wie Legionellen und Mykoplasmen zu erfassen, gegen die β-Laktame nicht wirken.',
    'Reevaluation nach 48–72 h': 'Nach zwei bis drei Tagen prüfen: Fieber, Atmung, Kreislauf, CRP besser? Wenn nicht, an falsches Antibiotikum, Komplikation (Empyem) oder andere Diagnose denken.',
    'MRE-Risiko': 'Risiko für multiresistente Erreger, z. B. nach Antibiotika in den letzten 90 Tagen, langem Krankenhausaufenthalt, Beatmung, bekannter Besiedlung. Dann breitere Antibiotika nötig.',
    'Aminopenicillin/BLI': 'Aminopenicillin (Amoxicillin/Ampicillin) plus β-Laktamase-Inhibitor (Clavulansäure/Sulbactam). Der Inhibitor schützt das Penicillin vor Enzymen, mit denen manche Bakterien es zerstören.',
    'rechter Unterlappen': 'Der rechte Hauptbronchus verläuft steiler und ist weiter als der linke. Aspiriertes Material fällt darum meist nach rechts unten.',
    'PJP': 'Pneumocystis-jirovecii-Pneumonie: Pilzpneumonie bei schwerer Immunschwäche (v. a. HIV mit wenigen CD4-Zellen).',
    '(+ Prednisolon bei paO₂ < 70)': 'Wenn die Pilze absterben, entsteht eine starke Entzündung, die die Atmung zunächst verschlechtert. Kortison dämpft das bei schwerer Hypoxie.',
    'Röntgenkontrolle nach ~6 Wochen bei Rauchern': 'Hinter einer Pneumonie kann ein Tumor stecken, der den Bronchus verlegt. Ist das Infiltrat nach Wochen nicht verschwunden, muss man das abklären.',
    'AF': 'Atemfrequenz: Atemzüge pro Minute (normal 12–20/min).',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Die Lungenkapillaren werden durchlässig, die Alveolen laufen voll Flüssigkeit, es entsteht eine schwere Hypoxie trotz Sauerstoffgabe.',
    'BB': 'Blutbild: Zählung von roten und weißen Blutkörperchen, Hämoglobin und Thrombozyten.',
    'BGA': 'Blutgasanalyse: misst pO₂, pCO₂, pH, Bikarbonat und Base Excess im (meist arteriellen) Blut.',
    'CAP': 'Community-Acquired Pneumonia, ambulant erworbene Pneumonie: außerhalb des Krankenhauses entstanden (bzw. in den ersten 48 h nach Aufnahme).',
    'CD4': 'CD4-Zellen: T-Helferzellen; das HI-Virus zerstört sie. Unter 200/µl drohen opportunistische Infektionen.',
    'CMV': 'Zytomegalievirus: Herpesvirus; bei Gesunden harmlos, bei Immunschwäche Erreger schwerer Pneumonien.',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'COVID-19': 'Coronavirus Disease 2019: die Erkrankung durch das Virus SARS-CoV-2.',
    'CRB-65': 'Score für die Schwere einer ambulanten Pneumonie: Confusion (Verwirrtheit), Respiratory rate ≥ 30, Blood pressure < 90/≤ 60, Alter ≥ 65. Je ein Punkt.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber; steigt bei bakteriellen Infektionen stark, bei Viren meist nur leicht.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; deutlich genauer als das Röntgenbild, aber mit höherer Strahlendosis.',
    'FiO₂': 'Inspiratorische Sauerstofffraktion: Anteil von Sauerstoff im eingeatmeten Gas (Raumluft 0,21 = 21 %, reiner Sauerstoff 1,0).',
    'HAP': 'Hospital-Acquired Pneumonia, nosokomiale Pneumonie: frühestens 48 h nach Aufnahme im Krankenhaus entstanden; andere Erreger, andere Antibiotika.',
    'HIV': 'Humanes Immundefizienz-Virus: zerstört die CD4-Helferzellen; unbehandelt Endstadium AIDS.',
    'MRSA': 'Methicillin-resistenter Staphylococcus aureus: gegen fast alle Betalaktam-Antibiotika unempfindlicher Krankenhauskeim.',
    'NT-proBNP': 'Herzhormon-Vorstufe, die bei Dehnung der Herzkammern freigesetzt wird. Hoch bei Herzinsuffizienz und Rechtsherzbelastung; ein normaler Wert macht eine kardiale Ursache unwahrscheinlich.',
    'PCR': 'Polymerase-Kettenreaktion: vervielfältigt Erbgut von Erregern und weist sie so sehr empfindlich und schnell nach.',
    'PCV20': '20-valenter Pneumokokken-Konjugatimpfstoff: schützt gegen 20 Pneumokokken-Typen; von der STIKO u. a. ab 60 Jahren empfohlen.',
    'RR': 'Blutdruck (nach Riva-Rocci, dem Erfinder der Manschettenmessung), in mmHg.',
    'RSV': 'Respiratorisches Synzytial-Virus: häufiger Erreger von Atemwegsinfekten; gefährlich für Säuglinge und alte Menschen, Impfung ab 75 bzw. ab 60 mit Risiko.',
    'SARS-CoV-2': 'Severe Acute Respiratory Syndrome Coronavirus 2: das Coronavirus, das COVID-19 auslöst.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen in Deutschland heraus.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Pulsoxymeter (S = Sättigung, p = pulsoxymetrisch). Normal ≥ 94–95 %.',
    'TVT': 'Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Bein- oder Beckenvene; häufigste Quelle einer Lungenembolie.',
    'qSOFA': 'Quick-SOFA: schneller Sepsis-Verdacht am Bett, je 1 Punkt für Atemfrequenz ≥ 22, Verwirrtheit, systolischer Blutdruck ≤ 100. Ab 2 Punkten erhöhtes Risiko.',
    'ABCDE': 'Notfall-Schema in fester Reihenfolge: Airway (Atemweg), Breathing (Atmung), Circulation (Kreislauf), Disability (neurologischer Zustand), Exposure (Rest des Körpers entkleidet untersuchen). Was zuerst tötet, wird zuerst behandelt.',
    'ABS': 'Antibiotic Stewardship: Team aus Infektiologie, Mikrobiologie und Apotheke, das Ärzte zur richtigen Auswahl, Dosis und Dauer von Antibiotika berät, um Resistenzen und Nebenwirkungen zu vermeiden.',
    'AG': 'Atemgeräusch: das normale Strömungsgeräusch beim Atmen. Vesikulär (leise, rauschend) über der gesunden Lunge, bronchial (laut, hohl) über den großen Atemwegen oder über verdichteter Lunge.',
    'RG': 'Rasselgeräusche: feuchte, unterbrochene Nebengeräusche, wenn Luft durch Flüssigkeit in Alveolen oder Bronchien strömt. Feinblasig = kleine Atemwege/Alveolen (Pneumonie, Lungenödem), grobblasig = große Atemwege.',
    'BAL': 'Bronchoalveoläre Lavage: Bei der Bronchoskopie wird ein Lungenabschnitt mit Kochsalzlösung gespült und die Flüssigkeit wieder abgesaugt, um Erreger und Zellen zu untersuchen.',
    'BGB': 'Bürgerliches Gesetzbuch. Die §§ 630a–h regeln den Behandlungsvertrag, § 630e die ärztliche Aufklärung vor einem Eingriff.',
    'CO₂': 'Kohlendioxid: entsteht im Stoffwechsel und wird über die Lunge abgeatmet. Steigt es im Blut an (Hyperkapnie), reicht die Atmung nicht mehr aus.',
    'paCO₂': 'Arterieller Kohlendioxid-Partialdruck in der Blutgasanalyse, normal etwa 35–45 mmHg. Niedrig bei schneller Atmung (Hyperventilation), hoch bei erschöpfter Atempumpe (Globalinsuffizienz).',
    'CURB-65': 'Britische Variante des CRB-65: zusätzlich 1 Punkt für Urea (Harnstoff) > 7 mmol/l (etwa > 42 mg/dl). Braucht also Labor; der CRB-65 geht ohne Blutabnahme.',
    'EKG': 'Elektrokardiogramm: Aufzeichnung der elektrischen Herzaktivität über Hautelektroden; zeigt Rhythmus, Infarktzeichen und die QT-Zeit.',
    'HFNC': 'High-Flow Nasal Cannula: angewärmter, angefeuchteter Sauerstoff mit sehr hohem Fluss (bis etwa 60 l/min) über eine weiche Nasenbrille. Liefert genaue Sauerstoffanteile und entlastet die Atmung etwas.',
    'ICD-10': 'Internationale Klassifikation der Krankheiten, 10. Revision (in Deutschland ICD-10-GM): Jede Diagnose bekommt einen Code, z. B. J18.9 für eine Pneumonie ohne bekannten Erreger. Wichtig für Abrechnung und Statistik.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation, mit Monitor und mehr Pflegepersonal, aber meist ohne invasive Beatmung.',
    'ITS': 'Intensivstation (Intensivtherapiestation): für Patienten mit Organversagen, z. B. Beatmung, Kreislaufmedikamente wie Noradrenalin oder Dialyse.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland die Meldepflicht für Krankheiten (§ 6, Arzt) und Erregernachweise (§ 7, Labor) an das Gesundheitsamt.',
    'KIS': 'Krankenhausinformationssystem: die elektronische Akte und Software der Klinik, über die Befunde, Anforderungen (Labor, Röntgen) und Briefe laufen.',
    'KRINKO': 'Kommission für Infektionsprävention in medizinischen Einrichtungen und in Einrichtungen und Unternehmen der Pflege und Eingliederungshilfe am Robert Koch-Institut (früher: Kommission für Krankenhaushygiene und Infektionsprävention). Gibt die Hygieneempfehlungen für deutsche Kliniken heraus (z. B. zum MRSA-Screening).',
    'MTS': 'Manchester-Triage-System: Die Pflege ordnet jeden Notfallpatienten einer von fünf Farben zu (Rot sofort, Orange 10 min, Gelb 30 min, Grün 90 min, Blau 120 min), damit die Kränksten zuerst drankommen.',
    'NIV': 'Nichtinvasive Beatmung: Unterstützung der Atmung über eine dicht sitzende Maske statt über einen Tubus. Besonders wirksam bei Hyperkapnie (z. B. COPD); bei Pneumonie engmaschig kontrollieren.',
    'QT': 'QT-Zeit im EKG: Dauer von Erregung und Rückbildung der Herzkammern. Makrolide und Fluorchinolone verlängern sie; eine starke Verlängerung kann gefährliche Rhythmusstörungen (Torsade de pointes) auslösen.',
    'SBAR': 'Schema für strukturierte Übergaben und Telefonate: Situation (Worum geht es?), Background (Vorgeschichte), Assessment (Ihre Einschätzung), Recommendation (Ihr Vorschlag, Ihre Frage). Auf Deutsch oft auch ISBAR mit Identifikation am Anfang.',
    'SGB': 'Sozialgesetzbuch; das Fünfte Buch (SGB V) regelt die gesetzliche Krankenversicherung, § 39 Abs. 1a das Entlassmanagement nach einem Krankenhausaufenthalt.',
    'SOFA': 'Sequential Organ Failure Assessment: Score auf der Intensivstation, der sechs Organsysteme bewertet (Lunge, Gerinnung, Leber, Kreislauf, Gehirn, Niere). Ein Anstieg um ≥ 2 Punkte bei Infektion = Sepsis.',
    'SOP': 'Standard Operating Procedure: schriftliche Arbeitsanweisung einer Klinik, die festlegt, wie ein bestimmter Ablauf dort gemacht wird (z. B. Antibiose bei Pneumonie).',
    'VAP': 'Ventilator-Associated Pneumonia, beatmungsassoziierte Pneumonie: entsteht frühestens 48 h nach Intubation unter maschineller Beatmung; Erreger wie bei der nosokomialen Pneumonie.',
    'ZNA': 'Zentrale Notaufnahme: gemeinsame Notaufnahme aller Fachabteilungen eines Krankenhauses.',
    'mukoziliäre Clearance': 'Selbstreinigung der Atemwege: Flimmerhärchen schlagen den Schleim mit eingefangenen Keimen und Partikeln Richtung Rachen, wo er verschluckt oder abgehustet wird. Rauchen lähmt sie.',
    'Alveolarmakrophagen': 'Fresszellen in den Lungenbläschen, die eingeatmete Keime und Staub aufnehmen und Alarm-Botenstoffe ausschütten.',
    'Rechts-links-Shunt': 'Blut fließt durch die Lunge, ohne an belüftete Alveolen zu kommen, und bleibt deshalb sauerstoffarm. Mehr Sauerstoff hilft dabei nur begrenzt, weil er die verschlossenen Alveolen nicht erreicht.',
    'respiratorische Partialinsuffizienz': 'Nur der Sauerstoff im Blut ist zu niedrig (paO₂ < 60 mmHg), das CO₂ ist normal oder erniedrigt. Typisch für Pneumonie, Lungenembolie, Lungenödem.',
    'respiratorische Globalinsuffizienz': 'Sauerstoff zu niedrig und CO₂ zu hoch (paCO₂ > 45 mmHg): Die Atempumpe schafft es nicht mehr. Gefahr der Erschöpfung, oft Beatmung nötig.',
    'CO₂-Narkose': 'Bewusstseinsstörung durch stark erhöhtes CO₂ im Blut (Hyperkapnie): erst Kopfschmerz und Schläfrigkeit, dann Koma. Kann durch zu viel Sauerstoff bei COPD ausgelöst werden.',
    'Konsolidierung': 'Lungengewebe, dessen Alveolen statt Luft Flüssigkeit, Zellen und Fibrin enthalten. Es ist luftleer, dicht und im Röntgen weiß – das Infiltrat.',
    'kalkulierte Antibiose': 'Antibiotikagabe, bevor der Erreger bekannt ist, ausgewählt nach den wahrscheinlichsten Erregern (Entstehungsort, Schweregrad, Risikofaktoren). Wird nach dem Kulturergebnis angepasst.',
    'Aerobronchogramm': 'Im Röntgen oder CT sichtbare luftgefüllte (dunkle) Bronchien innerhalb einer weißen Verschattung. Beweist, dass die Verschattung im Lungengewebe liegt (Infiltrat) und nicht in der Pleura.',
    'Silhouettenzeichen': 'Grenzen zwei gleich dichte Strukturen aneinander, verschwindet im Röntgen ihre Kontur. Verschwimmt der rechte Herzrand, liegt das Infiltrat im Mittellappen, der vorn am Herzen anliegt.',
    'rechtfertigende Indikation': 'Nach dem Strahlenschutzgesetz muss ein Arzt mit Fachkunde im Strahlenschutz vor jeder Röntgenaufnahme feststellen, dass der Nutzen das Strahlenrisiko überwiegt. Ohne sie darf nicht geröntgt werden.',
    'Deeskalation': 'Wechsel von einem breit wirksamen auf ein schmaleres, gezieltes Antibiotikum, sobald Erreger und Antibiogramm bekannt sind. Senkt Resistenzen und Nebenwirkungen.',
    'Sequenztherapie': 'Beginn mit Antibiotika über die Vene, dann Wechsel auf Tabletten mit gleichem oder ähnlichem Spektrum, sobald der Patient stabil ist und schlucken kann.',
    'Fremdanamnese': 'Angaben über den Patienten von anderen Personen (Angehörige, Pflegeheim, Rettungsdienst, Hausarzt), wenn er selbst nicht zuverlässig berichten kann.',
    'Retentionspneumonie': 'Pneumonie hinter einem verlegten Bronchus (Tumor, Fremdkörper): Das Sekret staut sich und infiziert sich. Kommt oft im selben Lappen wieder.',
    'Mikroaspiration': 'Unbemerktes Einatmen kleinster Mengen Rachensekret, vor allem im Schlaf. Häufigster Weg, auf dem Bakterien in die Lunge gelangen.',
    'Bronchialatmen': 'Lautes, hohles Atemgeräusch wie über der Luftröhre, aber an der Brustwand gehört. Entsteht, weil verdichtetes Lungengewebe den Schall der großen Bronchien gut nach außen leitet.',
    'Linksverschiebung': 'Im Blutbild vermehrt unreife (stabkernige) Neutrophile: Das Knochenmark schickt bei bakterieller Infektion auch junge Zellen ins Blut.',
    'Hyperkapnie': 'Zu viel Kohlendioxid im Blut (paCO₂ > 45 mmHg), z. B. bei schwerer COPD oder erschöpfter Atmung.',
    'Kolonisation': 'Besiedlung mit einem Keim ohne Krankheitszeichen, z. B. MRSA in der Nase. Ist der Patient besiedelt, kann der Keim später eine Infektion auslösen.',
    'Entlassmanagement': 'Gesetzlich vorgeschriebene Planung der Zeit nach dem Krankenhaus (§ 39 Abs. 1a SGB V): Rezepte, Pflege, Hilfsmittel, Arbeitsunfähigkeit, Termine – damit keine Versorgungslücke entsteht.',
    'Aspirationspneumonitis': 'Chemische Entzündung der Lunge durch eingeatmeten sauren Magensaft, innerhalb von Stunden. Anfangs keine Infektion; Antibiotika nur, wenn sich daraus eine bakterielle Pneumonie entwickelt.'
  },
  flashcards: [
    { q: 'Ab wann spricht man von einer nosokomialen Pneumonie?', a: 'Beginn frühestens 48 Stunden nach stationärer Aufnahme.' },
    { q: 'Welcher Erreger verursacht am häufigsten eine ambulant erworbene Pneumonie?', a: 'Streptococcus pneumoniae (Pneumokokken).' },
    { q: 'Wofür stehen die Buchstaben im CRB-65-Score?', a: 'Confusion (neue Verwirrtheit), Respiratory rate (Atemfrequenz) ≥ 30/min, Blood pressure (Blutdruck) < 90 systolisch oder ≤ 60 diastolisch, 65 = Alter ≥ 65.' },
    { q: 'Wann kann man eine ambulant erworbene Pneumonie (CAP) ambulant behandeln?', a: 'CRB-65 = 0, SpO₂ ≥ 90 % und keine instabile Komorbidität, Versorgung gesichert.' },
    { q: 'Was ist das Mittel der Wahl bei leichter ambulant erworbener Pneumonie (CAP) ohne Komorbidität?', a: 'Amoxicillin 1 g p.o. 3×/Tag.' },
    { q: 'Was ist das Mittel der Wahl bei leichter ambulant erworbener Pneumonie (CAP) mit Komorbidität?', a: 'Amoxicillin/Clavulansäure 875/125 mg p.o. 2–3×/Tag.' },
    { q: 'Was gehört bei schwerer ambulant erworbener Pneumonie (CAP) immer zur Antibiose?', a: 'β-Laktam (z. B. Piperacillin/Tazobactam oder Ceftriaxon) plus Makrolid.' },
    { q: 'Wie lange behandelt man eine ambulant erworbene Pneumonie (CAP) in der Regel mit Antibiotika?', a: '5 Tage, Ende nach mindestens 2 Tagen klinischer Stabilität.' },
    { q: 'Wann wird ein ambulanter Pneumoniepatient erneut beurteilt?', a: 'Nach 48–72 Stunden.' },
    { q: 'Welche Erregerdiagnostik gehört zur ambulant erworbenen Pneumonie (CAP), wenn der Patient stationär ist?', a: '2 Blutkulturpärchen vor Antibiose, Legionellen-Antigen im Urin, Sputumkultur, saisonal Influenza-/SARS-CoV-2-PCR.' },
    { q: 'Was finden Sie über einem pneumonischen Infiltrat bei Perkussion, Stimmfremitus und Auskultation?', a: 'Gedämpfter Klopfschall, verstärkter Stimmfremitus/Bronchophonie, feinblasige klingende Rasselgeräusche.' },
    { q: 'Welche Hinweise sprechen für eine Legionellenpneumonie?', a: 'Warmwasser-Exposition (Hotel, Dusche), hohes Fieber, Durchfall, Verwirrtheit, Hyponatriämie, erhöhte Leberwerte.' },
    { q: 'Wo in der Lunge sitzt eine Aspirationspneumonie typischerweise?', a: 'Rechter Unter- bzw. Mittellappen (steiler rechter Hauptbronchus).' },
    { q: 'Wie behandelt man eine nosokomiale Pneumonie (HAP) mit Risiko für multiresistente Erreger (MRE)?', a: 'Pseudomonaswirksames β-Laktam (Piperacillin/Tazobactam, Cefepim/Ceftazidim, Carbapenem), bei Schock + Fluorchinolon/Aminoglykosid, bei MRSA + Vancomycin/Linezolid.' },
    { q: 'Ab welchem pH-Wert im Pleurapunktat drainiert man einen Erguss bei Pneumonie?', a: 'Bei pH < 7,2: Das ist ein komplizierter Erguss oder ein Empyem.' },
    { q: 'Welche Pneumokokken-Impfung empfiehlt die STIKO, und für wen?', a: 'PCV20 einmalig für alle ab 60 Jahren und für Risikogruppen.' },
    { q: 'Warum nimmt man bei Pneumonie Blutkulturen vor der ersten Antibiotikagabe ab?', a: 'Schon eine Dosis kann die Bakterien abtöten, dann bleibt die Kultur falsch negativ. Die Antibiose darf dafür aber nicht verzögert werden.' },
    { q: 'Wie wird die Diagnose Pneumonie gesichert?', a: 'Hauptkriterium neues Infiltrat im Röntgen-Thorax plus mindestens 2 Nebenkriterien (Fieber/Hypothermie, Leukozytose/Leukopenie, eitriger Auswurf, Infiltrationszeichen, Erregernachweis).' },
    { q: 'Welche Sauerstoffsättigung ist bei einer Pneumonie das Ziel?', a: '92–96 %, bei Risiko für Hyperkapnie (z. B. COPD) 88–92 %.' },
    { q: 'Wann informieren Sie bei Pneumonie sofort den Oberarzt?', a: 'Bei Sepsis-Verdacht, steigendem Sauerstoffbedarf oder SpO₂ unter Ziel, Atemfrequenz ≥ 30/min, neuer Verwirrtheit, Frage nach Überwachungs-/Intensivstation oder unklarem Therapieziel.' }
  ],
  mcqs: [
    { q: 'Ein 72-jähriger Mann mit ambulant erworbener Pneumonie (CAP) ist wach und orientiert, AF 22/min, RR 135/80 mmHg, SpO₂ 94 %. Wie hoch ist sein CRB-65-Score?', options: ['0', '1', '2', '3'], answer: 1, explain: 'Nur das Alter ≥ 65 zählt (1 Punkt). Verwirrtheit, AF ≥ 30 und Hypotonie fehlen. 0 wäre richtig, wenn er jünger als 65 wäre; 2 und 3 setzen weitere Kriterien voraus.' },
    { q: 'Welche Antibiose ist bei leichter ambulant erworbener Pneumonie (CAP) eines 35-jährigen Patienten ohne Vorerkrankungen erste Wahl?', options: ['Ciprofloxacin', 'Amoxicillin', 'Piperacillin/Tazobactam', 'Ceftriaxon i.v.', 'Vancomycin'], answer: 1, explain: 'Amoxicillin p.o. ist erste Wahl. Ciprofloxacin erfasst Pneumokokken unzureichend. Piperacillin/Tazobactam und Ceftriaxon i.v. sind stationären Fällen vorbehalten, Vancomycin nur bei MRSA-Verdacht.' },
    { q: 'Welche Therapie entspricht der Leitlinie bei schwerer ambulant erworbener Pneumonie (CAP) mit septischem Schock?', options: ['Amoxicillin p.o.', 'Piperacillin/Tazobactam plus Clarithromycin', 'Levofloxacin-Monotherapie', 'Clindamycin-Monotherapie', 'Doxycyclin'], answer: 1, explain: 'Bei schwerer CAP immer β-Laktam plus Makrolid. Amoxicillin p.o. und Doxycyclin sind für leichte Fälle, Levofloxacin als Monotherapie nicht bei septischem Schock, Clindamycin allein deckt das Spektrum nicht.' },
    { q: 'Welcher Befund spricht gegen ein pneumonisches Infiltrat und für einen Pleuraerguss?', options: ['Gedämpfter Klopfschall', 'Abgeschwächter Stimmfremitus', 'Fieber', 'Erhöhtes CRP', 'Tachypnoe'], answer: 1, explain: 'Beim Erguss ist der Stimmfremitus abgeschwächt, beim Infiltrat verstärkt. Dämpfung, Fieber, CRP und Tachypnoe kommen bei beiden vor.' },
    { q: 'Wie lange wird eine unkomplizierte ambulant erworbene Pneumonie (CAP) nach aktueller S3-Leitlinie in der Regel antibiotisch behandelt?', options: ['3 Tage', '5 Tage', '10 Tage', '14 Tage', '21 Tage'], answer: 1, explain: '5 Tage, wenn der Patient seit mindestens 2 Tagen klinisch stabil ist. 3 Tage gilt nur für die Makrolidkomponente, 10–21 Tage sind zu lang (Ausnahmen: Abszess, Empyem, bestimmte Erreger).' },
    { q: 'Eine 58-jährige Frau hat nach einer Hotelreise hohes Fieber, Durchfall, Verwirrtheit und ein Natrium von 127 mmol/l. Welcher Test sichert am schnellsten den Verdacht?', options: ['Sputumkultur', 'Legionellen-Antigen im Urin', 'Procalcitonin', 'Pneumokokken-Serologie', 'Tuberkulin-Test'], answer: 1, explain: 'Das Urin-Antigen weist Legionella pneumophila Serogruppe 1 schnell nach. Die Kultur dauert Tage, PCT ist unspezifisch, Pneumokokken-Serologie und Tuberkulintest passen nicht zum Bild.' },
    { q: 'Ein 68-jähriger Mann kommt mit Fieber, Husten, AF 32/min, RR 85/50 mmHg und Laktat 4 mmol/l in die Notaufnahme. Was hat in der ersten Stunde Vorrang?', options: ['Erst das Röntgenbild abwarten, dann das Antibiotikum wählen', 'Sauerstoff und Infusion, Blutkulturen abnehmen und innerhalb von 1 Stunde die Antibiose beginnen', 'Sputumkultur abwarten, um gezielt zu behandeln', 'Amoxicillin p.o. verordnen und am nächsten Tag kontrollieren', 'Zuerst ein CT-Thorax anfertigen'], answer: 1, explain: 'B ist richtig: Hypotonie und Laktat 4 sprechen für einen septischen Schock; hier zählt jede Stunde, also stabilisieren, Blutkulturen und Antibiose in 1 h. A und E sind falsch, weil Bildgebung die Therapie nicht verzögern darf – das Röntgen läuft parallel. C ist falsch, weil eine Kultur Tage dauert; man behandelt kalkuliert und passt später an. D ist falsch, weil ein septischer Patient stationär und i.v. behandelt wird. Merkhilfe: Sepsis = Kultur ab, Antibiose dran, in 60 Minuten.' },
    { q: 'In der BGA eines Pneumonie-Patienten (Raumluft) finden Sie paO₂ 56 mmHg, paCO₂ 33 mmHg, pH 7,46. Wie erklären Sie den niedrigen paCO₂?', options: ['Respiratorische Globalinsuffizienz', 'Kompensatorische Hyperventilation bei Hypoxämie', 'Metabolische Alkalose durch Erbrechen', 'Messfehler, weil venös abgenommen', 'Folge einer Sauerstofftherapie'], answer: 1, explain: 'B ist richtig: Die Hypoxie treibt die Atmung an, der Patient atmet CO₂ ab – respiratorische Partialinsuffizienz mit leichter respiratorischer Alkalose. A ist falsch, denn bei Globalinsuffizienz ist der paCO₂ erhöht (Erschöpfung). C ist falsch, weil eine metabolische Alkalose den paCO₂ eher steigen lässt. D ist falsch, weil venöses Blut einen höheren paCO₂ hätte. E ist falsch, denn der Patient atmet Raumluft. Merkhilfe: Wer viel atmet, verliert CO₂ – steigt es, ist die Pumpe müde.' },
    { q: 'Sie lassen einen Patienten „sechsundsechzig“ flüstern und hören die Zahl rechts basal mit dem Stethoskop deutlich. Was bedeutet das?', options: ['Normalbefund', 'Verdichtetes Lungengewebe, z. B. pneumonisches Infiltrat', 'Pleuraerguss', 'Pneumothorax', 'Lungenemphysem'], answer: 1, explain: 'B ist richtig: Verstärkte Bronchophonie bedeutet, dass dichtes Gewebe die hohen Töne gut zur Brustwand leitet. A ist falsch, normal ist die geflüsterte Zahl kaum hörbar. C, D und E sind falsch, weil Flüssigkeit oder Luft zwischen Lunge und Brustwand bzw. überblähte Lunge die Leitung abschwächen. Merkhilfe: „66“ flüstern und hören = Bronchophonie, „99“ tasten = Stimmfremitus; beide sind beim Infiltrat verstärkt.' },
    { q: 'Ein 82-jähriger Patient mit Pneumonie fiebert nach 72 h Ampicillin/Sulbactam weiter; rechts basal ist das Atemgeräusch neu abgeschwächt. Was ist der nächste sinnvolle Schritt?', options: ['Antibiose unverändert um 7 Tage verlängern', 'Thoraxsonographie und bei Erguss diagnostische Pleurapunktion', 'Nur die Fiebermittel erhöhen', 'Entlassung, da das CRP gesunken ist', 'Hochdosiert Kortison geben'], answer: 1, explain: 'B ist richtig: Fieber trotz Therapie plus neue Abschwächung des Atemgeräuschs spricht für einen Erguss oder ein Empyem; Sonographie und Punktion (pH, Zellen, Kultur) klären das, bei pH < 7,2 folgt eine Drainage. A ist falsch, weil man erst die Ursache des Therapieversagens sucht. C behandelt nur das Symptom. D ist falsch, weil der Patient nicht stabil ist. E ist falsch, Kortison ist nur bei schwerer CAP mit Schock vorgesehen. Merkhilfe: Therapieversagen – Erreger? Komplikation? Fehldiagnose?' }
  ],
  pruefung: [
    { q: 'Ein Patient kommt mit Fieber, Husten und Dyspnoe in die Notaufnahme. Wie gehen Sie vor?', a: 'Zuerst prüfe ich die Vitalparameter und den Allgemeinzustand nach dem ABCDE-Schema, insbesondere Atemfrequenz, Sauerstoffsättigung, Blutdruck und Bewusstsein, und screene auf eine Sepsis. Dann erhebe ich die Anamnese mit Beginn, Auswurf, Vorerkrankungen, Vorbehandlung mit Antibiotika und Aufenthalten im Krankenhaus oder Pflegeheim. Bei der Untersuchung achte ich auf Dämpfung, Stimmfremitus und Rasselgeräusche. Ich veranlasse Labor mit Blutbild, CRP, Procalcitonin, Nierenwerten und bei Hypoxie eine Blutgasanalyse sowie einen Röntgen-Thorax in zwei Ebenen. Mit dem CRB-65-Score, der Oxygenierung und den Begleiterkrankungen entscheide ich über den Behandlungsort und beginne zügig die kalkulierte Antibiose.' },
    { q: 'Was ist der CRB-65-Score und welche Konsequenz hat er?', a: 'Der CRB-65-Score schätzt das Sterberisiko bei ambulant erworbener Pneumonie. Je ein Punkt gibt es für neue Verwirrtheit, Atemfrequenz ab 30 pro Minute, systolischen Blutdruck unter 90 oder diastolisch bis 60 mmHg und Alter ab 65 Jahren. Bei 0 Punkten, einer Sättigung von mindestens 90 Prozent und ohne instabile Begleiterkrankung kann ambulant behandelt werden. Ab einem Punkt wird in der Regel stationär aufgenommen, bei 3 bis 4 Punkten oder bei Sepsis bzw. respiratorischer Insuffizienz auf eine Überwachungs- oder Intensivstation.' },
    { q: 'Welche Antibiose geben Sie bei einem 78-jährigen Patienten mit COPD und mittelschwerer CAP?', a: 'Der Patient wird stationär behandelt. Nach der S3-Leitlinie gebe ich ein Aminopenicillin mit β-Laktamase-Inhibitor, zum Beispiel Ampicillin/Sulbactam 3 g dreimal täglich intravenös, oder alternativ ein Cephalosporin wie Ceftriaxon 2 g einmal täglich. Bei Verdacht auf atypische Erreger kann ich für drei Tage ein Makrolid ergänzen. Vor der ersten Gabe nehme ich zwei Blutkulturpärchen ab und bestimme das Legionellen-Antigen im Urin. Nach 48 bis 72 Stunden prüfe ich das Ansprechen und stelle bei Stabilität auf eine orale Therapie um; die Gesamtdauer beträgt in der Regel fünf Tage.' },
    { q: 'Ein Patient mit Pneumonie fiebert nach 72 Stunden Antibiose weiter. Woran denken Sie?', a: 'Ich denke an ein Therapieversagen. Mögliche Ursachen sind ein nicht erfasster oder resistenter Erreger, zum Beispiel Legionellen, MRSA oder Pseudomonas, und Komplikationen wie ein parapneumonischer Erguss, ein Pleuraempyem oder ein Lungenabszess. Außerdem muss ich eine Fehldiagnose ausschließen, etwa eine Lungenembolie, eine Tuberkulose, ein Bronchialkarzinom mit Retentionspneumonie oder ein Arzneimittelfieber. Ich würde die Kulturen prüfen, erneut Erregerdiagnostik veranlassen, eine Sonographie bzw. ein CT des Thorax durchführen und die Antibiose gezielt anpassen.' },
    { q: 'Wie unterscheiden Sie eine typische von einer atypischen Pneumonie?', a: 'Die typische Pneumonie beginnt plötzlich mit Schüttelfrost, hohem Fieber und produktivem Husten mit eitrigem Auswurf; auskultatorisch finden sich klingende Rasselgeräusche, radiologisch meist eine Lobär- oder Bronchopneumonie, häufigster Erreger sind Pneumokokken. Die atypische Pneumonie beginnt schleichend mit mäßigem Fieber, trockenem Husten sowie Kopf- und Gliederschmerzen, der Auskultationsbefund ist oft spärlich, radiologisch zeigt sich ein interstitielles Muster. Erreger sind Mykoplasmen, Chlamydien, Legionellen und Viren. Für die Therapie ist aber nach Leitlinie vor allem der Schweregrad entscheidend.' },
    { q: 'Welche Impfungen empfehlen Sie einem 65-jährigen Patienten nach überstandener Pneumonie?', a: 'Nach den STIKO-Empfehlungen empfehle ich eine einmalige Pneumokokken-Impfung mit dem 20-valenten Konjugatimpfstoff, da er über 60 Jahre alt ist, und eine jährliche Influenza-Impfung im Herbst. Außerdem prüfe ich die COVID-19-Auffrischung nach aktueller Empfehlung. Bei einer schweren chronischen Grunderkrankung kommt ab 60 Jahren auch die RSV-Impfung infrage, ohne Grunderkrankung ab 75 Jahren. Zusätzlich berate ich zum Rauchstopp.' },
    { q: 'Wie erklären Sie einem Patienten die Diagnose Lungenentzündung und die Behandlung?', a: 'Ich spreche in einfachen Worten und ohne Fachbegriffe. Ich würde sagen: Sie haben eine Lungenentzündung im rechten unteren Teil der Lunge, deshalb haben Sie Fieber und bekommen schlecht Luft. Wir behandeln die Entzündung mit einem Antibiotikum über die Vene und geben Ihnen etwas Sauerstoff. Weil die Entzündung recht stark ist, möchten wir Sie einige Tage im Krankenhaus überwachen; sobald es Ihnen besser geht, stellen wir auf Tabletten um. Zum Schluss frage ich, ob er alles verstanden hat und ob er Fragen hat, und ich biete an, auch die Angehörigen zu informieren, wenn er das möchte.' },
    { q: 'Sie sind nachts im Dienst und müssen den Oberarzt wegen eines Patienten mit schwerer Pneumonie anrufen. Wie gehen Sie vor?', a: 'Ich bereite mich kurz vor, habe Vitalwerte, Labor, Röntgenbefund und Medikation vor mir und spreche strukturiert nach dem SBAR-Schema. Zuerst nenne ich meinen Namen, die Station und den Grund des Anrufs, also die Situation. Dann den Hintergrund mit Alter, Vorerkrankungen und bisherigem Verlauf. Danach meine Einschätzung mit den entscheidenden Werten, zum Beispiel Atemfrequenz, Sättigung unter Sauerstoff, Blutdruck, CRB-65 und Laktat. Zum Schluss sage ich, was ich vorschlage, etwa die Verlegung auf die Überwachungsstation, und frage, ob er einverstanden ist oder selbst kommt. Das Gespräch und die Absprachen dokumentiere ich anschließend mit Uhrzeit.' },
    { q: 'Wann können Sie einen Patienten mit Pneumonie entlassen, und was schreiben Sie in den Arztbrief?', a: 'Entlassen kann ich ihn, wenn er seit mindestens 24 bis 48 Stunden klinisch stabil ist, also ohne Fieber, mit normaler Atem- und Herzfrequenz, ausreichender Sättigung ohne Sauerstoff, normalem Bewusstsein, und wenn er Tabletten nehmen, essen und trinken kann und die Versorgung zu Hause gesichert ist. Im Arztbrief stehen die Diagnose mit Schweregrad, die wichtigsten Befunde und der Verlauf. Beim Procedere nenne ich das Antibiotikum mit Dosis und Enddatum, Änderungen der Hausmedikation und die Wiedervorstellung beim Hausarzt in zwei bis drei Tagen. Außerdem empfehle ich bei Rauchern eine Röntgenkontrolle nach etwa sechs Wochen und die Impfungen nach STIKO.' },
    { q: 'Wie sichern Sie die Diagnose einer Pneumonie?', a: 'Die Diagnose stützt sich auf ein Hauptkriterium und mindestens zwei Nebenkriterien. Das Hauptkriterium ist ein neu aufgetretenes Infiltrat in der Bildgebung, in der Regel im Röntgen-Thorax in zwei Ebenen. Nebenkriterien sind Fieber oder Hypothermie, Leukozytose oder Leukopenie, eitriger Auswurf, typische Untersuchungsbefunde wie verstärkter Stimmfremitus und Bronchophonie sowie ein Erregernachweis. Ohne Infiltrat spreche ich von einer Bronchitis bzw. einem tiefen Atemwegsinfekt, der meist kein Antibiotikum braucht.' }
  ],
  fall: {
    titel: 'Fieber, Husten und neue Verwirrtheit bei einem 74-jährigen Patienten – von der Notaufnahme bis zur Entlassung',
    grund: 'Herr M., 74 Jahre, wird von seiner Tochter wegen Fieber, Husten und zunehmender Verwirrtheit seit 3 Tagen in die Zentrale Notaufnahme gebracht; die Triage-Pflege stuft ihn wegen einer Sättigung von 88 % orange ein.',
    anamnese: 'Weil der Patient zeitweise verwirrt ist, ergänzt die Tochter die Angaben (Fremdanamnese). Auf die Fragen „Seit wann sind Sie krank? Kam das plötzlich?“, „Husten Sie Schleim ab, welche Farbe?“ und „Tut das Atmen weh?“ berichtet er: Seit 3 Tagen Fieber bis 39,2 °C mit Schüttelfrost, Husten mit gelb-grünem Auswurf, Atemnot bei Belastung und rechtsseitige Schmerzen beim tiefen Einatmen. Seit gestern zeitweise verwirrt (Tochter). Vorerkrankungen: COPD GOLD 2, arterielle Hypertonie, Diabetes mellitus Typ 2. Medikation: Tiotropium/Olodaterol 1×/d, Ramipril 5 mg, Metformin 1000 mg 2×/d. Auf die Frage nach Antibiotika und Krankenhausaufenthalten in den letzten 3 Monaten: keine. Keine Allergien. Ex-Raucher (40 pack years, seit 5 Jahren abstinent). Lebt mit Ehefrau, bisher selbstständig. Keine Patientenverfügung, wünscht volle Therapie.',
    befunde: 'Patient wach, zeitlich nicht sicher orientiert. RR 105/58 mmHg, HF 112/min, AF 28/min (selbst gezählt), SpO₂ 88 % unter Raumluft, Temperatur 38,9 °C. Rechts basal gedämpfter Klopfschall, verstärkter Stimmfremitus, feinblasige klingende Rasselgeräusche und Bronchialatmen. Herz rhythmisch, keine Geräusche. Abdomen weich, keine Ödeme, Waden weich, kein Meningismus. Schleimhäute trocken.',
    diagnostik: 'Labor: Leukozyten 17.800/µl, CRP 210 mg/l, PCT 3,8 ng/ml, Kreatinin 1,4 mg/dl, Harnstoff 62 mg/dl, Natrium 134 mmol/l, Laktat 2,1 mmol/l. BGA (Raumluft): pH 7,46, paO₂ 56 mmHg, paCO₂ 33 mmHg. Röntgen-Thorax: homogene Verschattung im rechten Unterlappen mit positivem Aerobronchogramm, kleiner Randwinkelerguss rechts. Thoraxsonographie: schmaler Erguss rechts, nicht punktionswürdig.',
    loesung: {
      vorstellung: 'Ich möchte Ihnen Herrn M., 74 Jahre alt, vorstellen, der von seiner Tochter mit seit drei Tagen bestehendem Fieber bis 39,2 °C, produktivem Husten mit gelb-grünem Auswurf, Belastungsdyspnoe, rechtsseitigen atemabhängigen Thoraxschmerzen und seit gestern neu aufgetretener Verwirrtheit gebracht wurde. An Vorerkrankungen sind eine COPD GOLD 2, eine arterielle Hypertonie und ein Diabetes mellitus Typ 2 bekannt; er nimmt Tiotropium/Olodaterol, Ramipril und Metformin. In den letzten drei Monaten erhielt er keine Antibiotika und war nicht im Krankenhaus. Bei der Untersuchung war er zeitlich nicht sicher orientiert, tachykard mit 112 pro Minute, tachypnoisch mit 28 pro Minute, der Blutdruck lag bei 105/58 mmHg, die Sättigung bei 88 Prozent unter Raumluft. Rechts basal fanden sich eine Dämpfung, ein verstärkter Stimmfremitus und klingende Rasselgeräusche. Laborchemisch zeigten sich eine Leukozytose von 17.800, ein CRP von 210 und ein PCT von 3,8, in der BGA eine respiratorische Partialinsuffizienz mit einem paO₂ von 56 mmHg. Im Röntgen-Thorax sieht man ein Infiltrat im rechten Unterlappen mit kleinem Begleiterguss. Zusammenfassend handelt es sich um eine ambulant erworbene Lobärpneumonie im rechten Unterlappen mit einem CRB-65-Score von 3 (Verwirrtheit, diastolischer Blutdruck ≤ 60 mmHg, Alter) und Hypoxämie; bei respiratorischer Insuffizienz und beginnender Sepsis handelt es sich um eine schwere Pneumonie. Ich würde den Patienten stationär auf eine Überwachungsstation aufnehmen, Sauerstoff geben, Blutkulturen abnehmen und sofort eine kalkulierte Antibiose mit Piperacillin/Tazobactam plus Clarithromycin beginnen.',
      diagnose: 'Ambulant erworbene Lobärpneumonie rechter Unterlappen, CRB-65 = 3, mit respiratorischer Partialinsuffizienz und Sepsisverdacht (schwere CAP); parapneumonischer Erguss rechts.',
      ddx: 'Lungenembolie mit Infarktpneumonie (plötzlicher Beginn, TVT, D-Dimer/CT-Angiographie); kardiale Dekompensation (bilaterale Stauung, NT-proBNP); Bronchialkarzinom mit Retentionspneumonie (Raucheranamnese – Röntgenkontrolle nach 6 Wochen); Tuberkulose (subakut, Oberlappen, Nachtschweiß); infektexazerbierte COPD ohne Infiltrat; Urosepsis als Ursache der Verwirrtheit (Urinstatus).',
      vorgehen: 'Minute 0–15 (Assistenzarzt in der Notaufnahme): ABCDE; Anordnung an die Pflege: Sauerstoff 1–2 l/min über Nasenbrille mit Ziel-SpO₂ 88–92 % (COPD, Hyperkapnie-Risiko), Monitor, zwei Zugänge; Blutentnahme mit Basislabor und Laktat, zwei Blutkulturpärchen, BGA; Urin für Legionellen- und Pneumokokken-Antigen und Urinstatus; Röntgen-Thorax mit Fragestellung „Infiltrat? Erguss?“ angefordert; Influenza-/SARS-CoV-2-PCR. Minute 15–45: Befunde zusammen bewerten (CRB-65 = 3, Hypoxämie, Laktat 2,1 → schwere CAP), Oberarzt telefonisch nach SBAR informiert; er stimmt Antibiose und Aufnahme auf die Überwachungsstation (IMC) zu. Erste Antibiotikagabe mit Uhrzeit dokumentiert (innerhalb einer Stunde nach Ankunft). Infusion 500 ml Vollelektrolytlösung bei trockenen Schleimhäuten und grenzwertigem Blutdruck, danach Kontrolle. Patient und Tochter in einfacher Sprache aufgeklärt. Bei Aufnahme: Metformin pausiert (Sepsis, Kreatinin 1,4), Ramipril pausiert (niedriger Blutdruck), Blutzucker 4×/Tag, Thromboseprophylaxe, Bilanz, Physiotherapie, Isolation bis PCR negativ. Die Sonographie zeigt nur einen schmalen Erguss; eine Punktion wäre nötig, wenn er zunimmt oder das Fieber anhält. Übergabe an den Nachtdienst: BGA bei Schläfrigkeit (CO₂). Tag 3 (Visite): entfiebert, Sauerstoff 1 l/min, CRP 95, Blutkulturen negativ, Legionellen-Antigen negativ → Clarithromycin nach 3 Tagen beendet, Verlegung auf Normalstation. Tag 4: Umstellung auf Amoxicillin/Clavulansäure 875/125 mg p.o. 1-0-1. Tag 7: seit 2 Tagen stabil, Entlassung mit Arztbrief.',
      therapie: 'Kalkulierte Antibiose bei schwerer CAP: Piperacillin/Tazobactam 4,5 g i.v. 3–4×/Tag plus Clarithromycin 500 mg 2×/Tag für 3 Tage (alternativ Ceftriaxon 2 g plus Makrolid); innerhalb einer Stunde beginnen. Vor Clarithromycin Wechselwirkungen und QT-Zeit (EKG) prüfen, Piperacillin/Tazobactam an die Nierenfunktion anpassen. Nach klinischer Stabilisierung Deeskalation bzw. Oralisierung nach Antibiogramm, Gesamtdauer etwa 7 Tage. Bei septischem Schock Hydrocortison erwägen. Supportiv Sauerstoff, Antipyrese, Atemtherapie, Frühmobilisation. Im Arztbrief: Antibiose bis einschließlich Tag 7, Metformin bei stabiler Nierenfunktion wieder ansetzen, Röntgenkontrolle nach etwa 6 Wochen (Ex-Raucher), Impfungen (PCV20, Influenza, RSV ab 75 bzw. bei schwerer Grunderkrankung), Hausarzttermin in 2–3 Tagen.'
    }
  }
});
