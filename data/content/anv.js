STUDY_CONTENT.add({
  units: ['anv'],
  title: 'Akutes Nierenversagen',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'KDIGO Clinical Practice Guideline for Acute Kidney Injury (KDIGO 2012)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI/AWMF 2020)',
    'ESUR Guidelines on Contrast Agents, Version 10 (European Society of Urogenital Radiology 2018)'
  ],
  sources: ['Amboss-Zusammenfassung S. 182–183', 'Lernkarten S. 177–179', '444 S. 465–468', 'Innere Medizin in Frage und Antwort S. 62–64', 'Lehrbuch KP Medizin S. 199'],

  summary: [
    { h: 'Definition & Stadien (KDIGO)', points: [
      'Akute Nierenschädigung (AKI), mindestens 1 Kriterium: Kreatininanstieg ≥ 0,3 mg/dl in 48 h, oder auf ≥ 1,5-Fache des Ausgangswerts in 7 Tagen, oder Urin < 0,5 ml/kg/h über 6 h',
      'Stadium 1: Kreatinin 1,5–1,9-fach oder +0,3 mg/dl; Urin < 0,5 ml/kg/h für 6–12 h',
      'Stadium 2: 2,0–2,9-fach; Urin < 0,5 ml/kg/h ≥ 12 h',
      'Stadium 3: ≥ 3-fach oder Kreatinin ≥ 4 mg/dl oder Nierenersatztherapie; Urin < 0,3 ml/kg/h ≥ 24 h oder Anurie ≥ 12 h',
      'Bei Diskrepanz zählt das höhere Stadium; potenziell reversibel, erhöht aber Mortalität und CKD-Risiko',
      'Klassischer Verlauf: Schädigung → oligurische Phase (Tage bis Wochen; Gefahr Hyperkaliämie und Überwässerung) → polyurische Phase (Gefahr Exsikkose, Kalium-/Natriumverlust; Retentionswerte können noch steigen) → Erholung über 1–3 Monate; nach Wegfall der Noxe meist Restitutio ad integrum'
    ] },
    { h: 'Ätiologie', points: [
      'Prärenal (ca. 60 %): Hypovolämie (Blutung, Erbrechen, Diarrhö, Diuretika, Pankreatitis, Verbrennung), Hypotonie/Schock, Sepsis, Herzinsuffizienz (kardiorenal), Leberzirrhose (hepatorenal), Medikamente (ACE-Hemmer/ARB, NSAR)',
      'Intrarenal (ca. 35 %): akute Tubulusnekrose (häufigste; ischämisch nach langer prärenaler Phase oder toxisch: Aminoglykoside, Vancomycin, Cisplatin, Kontrastmittel, Myoglobin bei Rhabdomyolyse, Hämoglobin), akute interstitielle Nephritis (Medikamente: Antibiotika, PPI, NSAR), rapid-progressive Glomerulonephritis, Gefäße (Cholesterinembolie, HUS/TTP, Nierenarterienverschluss)',
      'Postrenal (ca. 5 %): Abflusshindernis beider Seiten bzw. Einzelniere – Prostatahyperplasie, Harnverhalt, Steine, Tumoren, retroperitoneale Fibrose; nach Entlastung eines Harnverhalts Entlastungspolyurie mit Volumen- und Elektrolytverlust → bilanzieren',
      'Kinder: häufigste Ursache eines ANV ist das hämolytisch-urämische Syndrom nach EHEC-Enteritis (Details: Thrombozytopenie)'
    ] },
    { h: 'Klinik & Diagnostik', points: [
      'Oft asymptomatisch (Laborbefund); Oligo-/Anurie (nicht obligat), Überwässerung (Ödeme, Lungenödem), urämische Zeichen; polyurische Erholungsphase mit Kalium- und Volumenverlust',
      'Anamnese: Volumenverlust, Medikamente (NSAR, ACE-Hemmer, Diuretika, Antibiotika), Kontrastmittel, Trauma/Immobilisation',
      'Untersuchung: Volumenstatus (Hautturgor, Halsvenen, Ödeme, Lunge), Blase tasten/Bladder-Scan, Haut (Livedo, Purpura)',
      'Labor: Kreatinin, Harnstoff, Kalium, BGA, Blutbild (Thrombopenie, Fragmentozyten), CK, LDH, Urinstatus und -sediment, Natrium und Kreatinin im Urin',
      'Fraktionelle Natriumexkretion: < 1 % prärenal (Tubulus funktioniert), > 2 % renal; unter Diuretika fraktionelle Harnstoffexkretion (< 35 % prärenal)',
      'Kreatinin und Harnstoff steigen verzögert und zeigen nur die Funktion; Tubulusschadensmarker im Urin (z. B. NGAL, KIM-1) sind früher positiv, aber keine Routine',
      'Sonographie: schnellster Test für Harnstau (postrenal), Nierengröße (klein → vorbestehende CKD), V. cava (Volumenstatus); Biopsie bei Verdacht auf RPGN'
    ] },
    { h: 'Therapie', points: [
      'Ursache behandeln: prärenal → balancierte kristalloide Lösung (Vollelektrolytlösung) nach Volumenstatus, Kreislauf stabilisieren (MAP ≥ 65 mmHg); postrenal → Dauerkatheter, Ureterschiene oder Nephrostomie; RPGN → Immunsuppression',
      'Nephrotoxische Medikamente absetzen (NSAR, Aminoglykoside), ACE-Hemmer/ARB, Diuretika und Metformin pausieren; alle Dosierungen anpassen',
      'Bilanzierung (Ein-/Ausfuhr, tägliches Wiegen – einfachster Schutz vor Überwässerung; wegen Katabolie ist ein leichter Gewichtsverlust von ca. 200–400 g/d zu erwarten, gleichbleibendes Gewicht deutet auf Wassereinlagerung), Elektrolyte und BGA engmaschig',
      'Schleifendiuretika nur bei Überwässerung, nicht zur Prävention oder „Nierenspülung“; kein Dopamin',
      'Nach Polyurie-Phase Kalium und Volumen ersetzen'
    ] },
    { h: 'Akutdialyse – „AEIOU“', points: [
      'A – Azidose: therapierefraktär, pH < 7,15–7,2',
      'E – Elektrolyte: therapierefraktäre Hyperkaliämie (K⁺ > 6,5 mmol/l oder EKG-Veränderungen)',
      'I – Intoxikation mit dialysierbaren Stoffen (Lithium, Methanol, Ethylenglykol, Salicylate)',
      'O – Overload: diuretikarefraktäre Überwässerung mit Lungenödem',
      'U – Urämie: Perikarditis, Enzephalopathie, Blutungen (hohe Harnstoffwerte allein sind keine feste Indikation)',
      'Ein routinemäßig früher Dialysebeginn ohne diese Indikationen bringt keinen Vorteil'
    ] },
    { h: 'Kontrastmittel & Prüfungsfalle', points: [
      'Kontrastmittelassoziiertes ANV: Risiko v. a. bei eGFR < 30 (i. v.) bzw. < 45 (intraarteriell); Prophylaxe: geringe Menge, iso-/niedrigosmolares KM, Hydratation mit NaCl 0,9 % oder Bicarbonat bei Risikopatienten, NSAR pausieren; kein Acetylcystein',
      'Metformin bei eGFR < 30 oder AKI vor KM pausieren',
      'Harnverhalt immer zuerst ausschließen (Bladder-Scan) – einfachste reversible Ursache',
      'Rhabdomyolyse: CK stark ↑, Stix „Blut“ positiv ohne Erythrozyten → großzügige Volumengabe'
    ] }
  ],

  updates: [
    { text: 'Schleifendiuretika werden nicht zur Behandlung oder Prävention des ANV gegeben, nur bei Volumenüberladung; „Nierenspülung“ mit Diuretika und Flüssigkeit ist obsolet.', ref: 'KDIGO AKI 2012' },
    { text: 'Volumentherapie mit balancierten kristalloiden Lösungen statt NaCl 0,9 % in großen Mengen; HES ist bei Nierenschädigung kontraindiziert.', ref: 'S3-Leitlinie Volumentherapie 2020' },
    { text: 'Notiz aus 444/Lernkarten: Dialyse bei „Harnstoff > 200 mg/dl“ – heute keine feste Laborgrenze; entscheidend sind Symptome und therapierefraktäre Komplikationen (Studien zu frühem vs. abwartendem Beginn ohne Vorteil des frühen Starts).', ref: 'KDIGO 2012; AKIKI-/STARRT-AKI-Studien' },
    { text: 'Lernkarten: „Glomerulonephritis → Immunglobuline“ ist falsch; RPGN wird mit Glucocorticoiden plus Cyclophosphamid oder Rituximab, ggf. Plasmapherese behandelt.', ref: 'KDIGO Glomerular Diseases 2021' },
    { text: 'Innere in Frage und Antwort nennt „strikte Bettruhe“ und eine Antibiotikaprophylaxe gegen Harnwegsinfekte als Grundmaßnahmen beim ANV sowie ca. 80 % prärenale Fälle. Beides ist nicht mehr empfohlen (keine Prophylaxe, Mobilisation nach Zustand); Blasenkatheter nur bei Bedarf. Der Anteil prärenaler Ursachen wird heute mit ca. 60 % angegeben.', ref: 'KDIGO AKI 2012' }
  ],

  notes: {
    'ANV': 'Akutes Nierenversagen: Die Nierenfunktion fällt innerhalb von Stunden bis Tagen ab. Heute meist „akute Nierenschädigung“ (AKI) genannt, weil auch leichte Formen die Prognose verschlechtern.',
    'AKI': 'Acute kidney injury, akute Nierenschädigung – der international übliche Begriff für das ANV, definiert über Kreatininanstieg oder Urinmenge nach KDIGO.',
    'KDIGO': 'Kidney Disease: Improving Global Outcomes – internationale Leitliniengruppe. Ihre AKI-Kriterien und Stadien 1–3 sind heute Standard.',
    'Retentionswerte': 'Blutwerte, die steigen, wenn die Niere Stoffe nicht mehr ausscheidet – vor allem Kreatinin und Harnstoff.',
    'Restitutio ad integrum': 'Vollständige Heilung ohne bleibenden Schaden.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit. Ein ANV erhöht das Risiko, später eine dauerhafte Nierenschwäche zu entwickeln.',
    'Prärenal': 'Die Ursache liegt „vor“ der Niere: zu wenig Blut kommt an (Volumenmangel, Schock, Herzschwäche). Die Niere selbst ist zunächst gesund und erholt sich schnell, wenn der Kreislauf wieder stimmt.',
    'kardiorenal': 'Herz und Niere ziehen sich gegenseitig herunter: Bei Herzinsuffizienz wird die Niere schlecht durchblutet und gestaut, die Niere hält Wasser zurück und belastet das Herz weiter.',
    'hepatorenal': 'Nierenversagen bei schwerer Lebererkrankung (Zirrhose) durch starke Verengung der Nierengefäße – obwohl die Niere selbst strukturell gesund ist.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane). Wie ACE-Hemmer senken sie den Filterdruck – bei Volumenmangel kann das die GFR stark drücken, daher im ANV pausieren.',
    'ACE-Hemmer': 'Hemmen die Bildung von Angiotensin II, das normalerweise die abführende Arteriole des Glomerulus eng stellt. Ohne diese Gegenregulation fällt bei Volumenmangel der Filterdruck – ANV-Risiko.',
    'NSAR': 'Nichtsteroidale Antirheumatika (z. B. Ibuprofen): hemmen Prostaglandine, die die zuführende Nierenarterie weit halten. Bei Volumenmangel kann so die Nierendurchblutung zusammenbrechen.',
    'Intrarenal': 'Die Niere selbst ist geschädigt – an Tubuli, Interstitium, Glomeruli oder Gefäßen.',
    'akute Tubulusnekrose': 'Absterben der Tubuluszellen durch Sauerstoffmangel (langer Schock) oder Gifte. Abgestorbene Zellen verstopfen die Tubuli; Erholung dauert Tage bis Wochen.',
    'Rhabdomyolyse': 'Zerfall von Skelettmuskulatur (Trauma, langes Liegen, Krampfanfall, Medikamente). Das freigesetzte Myoglobin verstopft und schädigt die Tubuli.',
    'interstitielle Nephritis': 'Entzündung des Bindegewebes zwischen den Tubuli, meist eine allergische Reaktion auf Medikamente. Hinweise: Fieber, Ausschlag, Eosinophile, sterile Leukozyturie.',
    'PPI': 'Protonenpumpenhemmer (z. B. Pantoprazol): Magensäureblocker, die selten eine allergische interstitielle Nephritis auslösen.',
    'rapid-progressive Glomerulonephritis': 'Glomerulonephritis, bei der die Nierenfunktion in Tagen bis Wochen verloren geht. Notfall: schnelle Biopsie und Immunsuppression, sonst droht die Dialysepflicht.',
    'RPGN': 'Rapid-progressive Glomerulonephritis: rasch fortschreitende Entzündung der Glomeruli mit Halbmonden in der Biopsie. Ohne schnelle Behandlung droht dauerhafte Dialyse.',
    'Cholesterinembolie': 'Nach Kathetereingriffen an der Aorta lösen sich Cholesterinkristalle aus Plaques und verstopfen kleine Nierengefäße. Hinweise: Livedo an den Beinen, Eosinophilie.',
    'HUS': 'Hämolytisch-urämisches Syndrom: Gerinnsel in kleinen Gefäßen zerstören rote Blutkörperchen (Hämolyse), verbrauchen Blutplättchen und schädigen die Niere. Bei Kindern meist nach EHEC-Durchfall.',
    'TTP': 'Thrombotisch-thrombozytopenische Purpura: verwandt mit dem HUS, aber durch Mangel des Enzyms ADAMTS13; neurologische Störungen stehen im Vordergrund. Notfall – Plasmaaustausch.',
    'Postrenal': 'Die Ursache liegt „nach“ der Niere: Der Urin kann nicht abfließen (Harnverhalt, Steine, Tumor). Es muss beide Seiten betreffen (oder eine Einzelniere), damit die Gesamtfunktion fällt.',
    'retroperitoneale Fibrose': 'Bindegewebige Verhärtung hinter dem Bauchfell (Morbus Ormond), die die Harnleiter von außen einschnüren kann – Harnstau beidseits.',
    'Entlastungspolyurie': 'Nach Beseitigung eines länger bestehenden Abflusshindernisses scheidet die Niere große Mengen Urin aus, weil sich die Tubuli erst erholen müssen. Gefahr von Volumen- und Elektrolytverlust – Ein- und Ausfuhr bilanzieren.',
    'EHEC': 'Enterohämorrhagische Escherichia coli: Darmbakterien, die Shigatoxin bilden. Nach blutigem Durchfall kann das Toxin ein HUS auslösen.',
    'Bladder-Scan': 'Kleines Ultraschallgerät, das am Bett die Urinmenge in der Blase misst – schneller Ausschluss eines Harnverhalts ohne Katheter.',
    'Livedo': 'Netzförmige, bläulich-violette Hautzeichnung durch gestörte Durchblutung kleiner Hautgefäße – Hinweis z. B. auf Cholesterinembolie oder Vaskulitis.',
    'Fragmentozyten': 'Zerstückelte rote Blutkörperchen im Blutausstrich. Sie entstehen, wenn Erythrozyten an Gerinnseln in kleinen Gefäßen zerschnitten werden – Leitbefund bei HUS/TTP.',
    'CK': 'Kreatinkinase: Enzym aus der Muskulatur. Stark erhöht (oft > 5000 U/l) spricht sie für eine Rhabdomyolyse.',
    'LDH': 'Laktatdehydrogenase: Enzym, das bei Zellzerfall frei wird. Erhöht bei Hämolyse (z. B. HUS) oder Gewebsuntergang.',
    'BGA': 'Blutgasanalyse: zeigt pH, Bicarbonat und Kalium schnell an – wichtig, um Azidose und Hyperkaliämie beim ANV zu erkennen.',
    'Fraktionelle Natriumexkretion': 'Anteil des gefilterten Natriums, der im Urin landet. Ist die Niere nur schlecht durchblutet, hält ein gesunder Tubulus Natrium gierig zurück (< 1 %); ist der Tubulus kaputt, verliert er es (> 2 %).',
    'FENa': 'Fraktionelle Natriumexkretion (Natrium im Urin geteilt durch Natrium im Serum, im Verhältnis zum Kreatinin). Hilft, prärenales von renalem ANV zu trennen.',
    'fraktionelle Harnstoffexkretion': 'Wie FENa, aber mit Harnstoff. Diuretika verfälschen die Natriumausscheidung, den Harnstoff aber kaum – darum nimmt man ihn unter Diuretika.',
    'NGAL': 'Neutrophil Gelatinase-Associated Lipocalin: Eiweiß, das geschädigte Tubuluszellen schnell freisetzen. Steigt Stunden vor dem Kreatinin, ist aber noch keine Routine.',
    'KIM-1': 'Kidney Injury Molecule 1: Marker im Urin für geschädigte proximale Tubuluszellen – früh positiv, bisher vor allem in Studien genutzt.',
    'V. cava': 'Vena cava inferior (untere Hohlvene). Im Ultraschall zeigen ihre Weite und ihr Atemkollaps grob, ob der Patient eher zu wenig oder zu viel Volumen hat.',
    'balancierte kristalloide Lösung': 'Infusion, deren Salzzusammensetzung dem Blutplasma ähnelt (z. B. Ringer-Acetat). Sie belastet weniger mit Chlorid als reine Kochsalzlösung und schützt so die Niere.',
    'MAP': 'Mittlerer arterieller Druck: der durchschnittliche Blutdruck über einen Herzschlag. Unter etwa 65 mmHg reicht die Durchblutung der Organe, auch der Niere, oft nicht mehr.',
    'Nephrostomie': 'Ein Katheter wird durch die Haut direkt ins Nierenbecken gelegt, damit gestauter Urin nach außen abfließen kann.',
    'Katabolie': 'Abbaustoffwechsel: Der kranke Körper baut Muskel- und Fettgewebe ab. Deshalb ist ein leichter täglicher Gewichtsverlust normal – bleibt das Gewicht gleich, wird Wasser eingelagert.',
    'AEIOU': 'Merkwort für die Notfall-Dialyse-Indikationen: Azidose, Elektrolyte (Kalium), Intoxikation, Overload (Überwässerung), Urämie.',
    'EKG': 'Elektrokardiogramm. Bei Hyperkaliämie zeigt es gefährliche Veränderungen (hohe T-Wellen, breiter QRS) – dann ist rasches Handeln nötig.',
    'KM': 'Kontrastmittel, hier jodhaltiges Röntgen-/CT-Kontrastmittel. Es kann vor allem bei vorgeschädigter Niere die Funktion vorübergehend verschlechtern.',
    'NaCl': 'Natriumchlorid, Kochsalz. „NaCl 0,9 %“ ist isotone Kochsalzlösung, die zur Vorwässerung vor Kontrastmittel genutzt wird.',
    'ACC': 'Acetylcystein: Schleimlöser und Antidot bei Paracetamolvergiftung. Zur Vorbeugung des Kontrastmittel-ANV wirkt es nicht und wird nicht mehr empfohlen.',
    'eGFR': 'Geschätzte glomeruläre Filtrationsrate aus dem Kreatinin. Sie entscheidet, wie hoch das Risiko eines Kontrastmittel-ANV ist und wie Medikamente dosiert werden.'
  },
  flashcards: [
    { q: 'KDIGO-Kriterien des ANV?', a: 'Kreatinin +0,3 mg/dl in 48 h, oder ≥ 1,5-fach in 7 Tagen, oder Urin < 0,5 ml/kg/h über 6 h.' },
    { q: 'Häufigste Form des ANV?', a: 'Prärenal (ca. 60 %).' },
    { q: 'Häufigste intrarenale Ursache?', a: 'Akute Tubulusnekrose (ischämisch oder toxisch).' },
    { q: 'FENa bei prärenalem ANV?', a: '< 1 %.' },
    { q: 'Was bei FENa unter Diuretika?', a: 'Fraktionelle Harnstoffexkretion (< 35 % = prärenal).' },
    { q: 'Erste Bildgebung beim ANV?', a: 'Sonographie (Harnstau, Nierengröße).' },
    { q: 'Akutdialyse-Indikationen?', a: 'AEIOU: Azidose, Elektrolyte (K⁺), Intoxikation, Overload, Urämie.' },
    { q: 'Rolle von Furosemid beim ANV?', a: 'Nur bei Überwässerung; keine Prävention, keine Verbesserung der Nierenfunktion.' },
    { q: 'Kontrastmittelprophylaxe bei Risikopatienten?', a: 'Hydratation mit NaCl 0,9 %, wenig KM, Nephrotoxine pausieren; kein ACC.' },
    { q: 'Gefahr in der polyurischen Phase?', a: 'Hypokaliämie und Volumenmangel.' },
    { q: 'Einfachste tägliche Bilanzkontrolle beim ANV?', a: 'Tägliches Wiegen.' },
    { q: 'Häufigste Ursache eines ANV im Kindesalter?', a: 'Hämolytisch-urämisches Syndrom (meist nach EHEC-Enteritis).' }
  ],

  pruefung: [
    { q: 'Ein 78-jähriger Patient mit Diarrhö seit drei Tagen hat ein Kreatinin von 2,8 mg/dl (Ausgangswert 1,0) und nimmt Ramipril, HCT und Ibuprofen. Wie gehen Sie vor?', a: 'Es handelt sich um ein akutes Nierenversagen KDIGO Stadium 2, am ehesten prärenal durch Volumenmangel, verstärkt durch die „triple whammy“-Kombination aus ACE-Hemmer, Diuretikum und NSAR. Ich pausiere alle drei Medikamente und beginne eine Volumentherapie mit balancierter Vollelektrolytlösung unter Bilanzierung. Ich kontrolliere Kalium, BGA, Urinstatus und Natrium im Urin und mache eine Sonographie, um einen Harnstau auszuschließen. Kreatinin und Diurese verfolge ich täglich. Bei therapierefraktärer Hyperkaliämie, Azidose oder Überwässerung wäre eine Dialyse nötig.' },
    { q: 'Wie unterscheiden Sie prärenales, intrarenales und postrenales Nierenversagen?', a: 'Anamnese und Volumenstatus geben den ersten Hinweis: Volumenverlust oder Hypotonie sprechen für prärenal, nephrotoxische Medikamente oder Kontrastmittel für renal. Die Sonographie zeigt bei postrenaler Ursache einen Harnstau, und mit dem Bladder-Scan schließe ich einen Harnverhalt aus. Im Urin spricht eine fraktionelle Natriumexkretion unter 1 % für prärenal, darüber eher für eine Tubulusschädigung. Das Sediment hilft weiter: granulierte Zylinder bei Tubulusnekrose, Erythrozytenzylinder und Akanthozyten bei Glomerulonephritis, Leukozyten und Eosinophile bei interstitieller Nephritis.' },
    { q: 'Ein Patient mit ANV hat Kalium 7,1 mmol/l und breite QRS-Komplexe. Was tun Sie?', a: 'Das ist ein lebensbedrohlicher Notfall. Ich lege den Patienten an den Monitor und gebe sofort Calciumgluconat 10 % i. v. zum Membranschutz. Dann verschiebe ich Kalium nach intrazellulär mit Altinsulin und Glucose und vernebeltem Salbutamol, bei Azidose zusätzlich Bicarbonat. Gleichzeitig organisiere ich die Elimination: Diuretikum, falls der Patient noch Urin ausscheidet, Kaliumbinder und, da das ANV die Ursache ist, eine notfallmäßige Hämodialyse. Kaliumhaltige Infusionen und Medikamente setze ich ab.' }
  ],

  mcqs: [
    { q: 'Welche Maßnahme ist beim oligurischen ANV ohne Überwässerung nicht empfohlen?', options: ['Pausieren von NSAR', 'Furosemid zur Steigerung der Diurese', 'Sonographie der Nieren', 'Anpassung der Medikamentendosen'], answer: 1, explain: 'A falsch: Nephrotoxine absetzen ist richtig. B richtig: Diuretika verbessern die Nierenfunktion nicht und sind nur bei Überwässerung indiziert. C falsch: Sonographie ist Standard. D falsch: Dosisanpassung ist Pflicht.' }
  ]
});
