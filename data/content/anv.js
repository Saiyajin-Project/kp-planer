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
