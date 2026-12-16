STUDY_CONTENT.add({
  units: ['elektrolyte'],
  title: 'Elektrolytstörungen (Natrium, Kalium, Calcium) und Exsikkose',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'European Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia (ESE/ESICM/ERBP 2014)',
    'ERC-Leitlinien Kreislaufstillstand unter besonderen Umständen – Hyper-/Hypokaliämie (European Resuscitation Council 2021)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI/AWMF 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 184–188', '444 S. 471–481', 'Innere Medizin in Frage und Antwort S. 58–59', 'Lehrbuch KP Medizin S. 197–198, 210–211, 239', 'Last Minute Pharmakologie S. 123', 'Medikamentenprofile S. 3–8, 16'],

  summary: [
    { h: 'Hyponatriämie (< 135 mmol/l)', points: [
      'Häufigste Elektrolytstörung; leicht 130–134, mittel 125–129, schwer < 125 mmol/l; akut (< 48 h) vs. chronisch – Symptomatik zählt mehr als der Wert',
      'Zuerst Serumosmolalität: normal/hoch → Pseudohyponatriämie (Lipide, Proteine) bzw. Hyperglykämie; niedrig → echte hypotone Hyponatriämie',
      'Dann Urinosmolalität (< 100 mosmol/kg → Polydipsie, „Tea and toast“) und Urin-Natrium (> 30 mmol/l → renaler Verlust/SIADH; < 30 mmol/l → extrarenaler Verlust oder Ödemerkrankung) plus Volumenstatus',
      'Hypovolämisch: Erbrechen, Diarrhö, Thiazide, NNR-Insuffizienz; euvolämisch: SIADH (Tumoren, Lunge/ZNS, SSRI, Carbamazepin), Hypothyreose, Glucocorticoidmangel; hypervolämisch: Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom, Niereninsuffizienz',
      'Schwere Symptome (Erbrechen, Krampfanfall, Somnolenz): 150 ml NaCl 3 % über 20 min, bis 2-mal wiederholen bis Na +5 mmol/l; Ziel: Anstieg max. 10 mmol/l in 24 h (bei Risiko max. 8)',
      'Ohne schwere Symptome: hypovolämisch NaCl 0,9 %; SIADH Trinkmengenbeschränkung (< 800–1000 ml/d), ggf. Harnstoff oral, Tolvaptan (Reserve); hypervolämisch Flüssigkeitsrestriktion + Schleifendiuretikum, Grunderkrankung behandeln'
    ] },
    { h: 'Osmotische Demyelinisierung & Hypernatriämie', points: [
      'Zu schneller Natriumanstieg bei chronischer Hyponatriämie → osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse): nach Tagen Dysarthrie, Dysphagie, Tetraparese, Locked-in; Risiko: Alkohol, Mangelernährung, Hypokaliämie, Leberzirrhose',
      'Bei Überkorrektur: Wasser (Glucose 5 %) und ggf. Desmopressin zur Re-Senkung',
      'Hypernatriämie (> 145 mmol/l): fast immer Wassermangel (fehlender Durst/Zugang bei Älteren, Diabetes insipidus, osmotische Diurese, Fieber, Diarrhö), selten Natriumzufuhr (NaHCO₃, hypertone Lösungen, Hyperaldosteronismus)',
      'Klinik beider Störungen: neurologisch – Verwirrtheit, Somnolenz, Krampfanfälle, Koma',
      'Therapie: freies Wasser (Glucose 5 % i. v. oder oral), bei Hypovolämie zuerst Volumen; chronische Form max. ca. 10 mmol/l pro 24 h (≈ 0,5 mmol/l/h) senken, sonst Hirnödem'
    ] },
    { h: 'Hypokaliämie (< 3,5 mmol/l)', points: [
      'Ursachen: Diuretika (Thiazide, Schleife), Erbrechen/Magensonde, Diarrhö, Laxanzien, Hyperaldosteronismus, Cushing, Insulin, β2-Mimetika, Alkalose, Hypomagnesiämie, renal-tubuläre Azidose, Mangelernährung',
      'Klinik: Muskelschwäche bis Paresen, Hyporeflexie, Obstipation bis paralytischer Ileus, Polyurie; Rhythmusstörungen (Extrasystolen, Torsade de pointes), erhöhte Digitalistoxizität',
      'EKG: T-Abflachung, ST-Senkung, U-Welle, QT(U)-Verlängerung',
      'Diagnostik: Kalium im Urin (> 20–30 mmol/l renal, darunter extrarenal), BGA, Magnesium, bei Hypertonie Aldosteron/Renin',
      'Therapie: Ursache, kaliumreiche Kost; oral KCl (bevorzugt, v. a. bei Alkalose); i. v. KCl unter Monitor, peripher langsam (in der Regel ≤ 10–20 mmol/h), höhere Raten nur über ZVK; nie als Bolus; Magnesium mit ausgleichen'
    ] },
    { h: 'Hyperkaliämie (> 5,0 mmol/l)', points: [
      'Zuerst Pseudohyperkaliämie ausschließen: Hämolyse, langes Stauen/Pumpen, Thrombozytose/Leukozytose',
      'Azidose verschiebt Kalium nach extrazellulär (Austausch gegen H⁺); umgekehrt fällt Kalium bei Korrektur mit Insulin/Bicarbonat (z. B. Ketoazidose) gefährlich ab → Kalium unter Azidosetherapie mehrfach kontrollieren',
      'Ursachen: ANV/CKD, Medikamente (ACE-Hemmer, ARB, MRA/Spironolacton, Amilorid, NSAR, Trimethoprim/Cotrimoxazol, Heparin, Ciclosporin, Digitalisintoxikation), NNR-Insuffizienz, Azidose, Insulinmangel, Zellzerfall (Rhabdomyolyse, Hämolyse, Tumorlyse)',
      'Klinik: Muskelschwäche, Parästhesien, Paresen; Bradykardie, AV-Block, Kammerflimmern, Asystolie',
      'EKG: hohe spitze T-Wellen → PQ-Verlängerung, P-Abflachung → QRS-Verbreiterung → Sinuswellenmuster',
      'Notfall (K⁺ ≥ 6,5 oder EKG-Veränderungen): 1. Membranstabilisierung mit Calciumgluconat 10 % 30 ml (oder CaCl 10 % 10 ml) i. v.; 2. Shift: 10 IE Altinsulin + 25 g Glucose i. v., Salbutamol 10–20 mg vernebelt, NaHCO₃ nur bei metabolischer Azidose; 3. Elimination: Schleifendiuretikum (wenn Diurese), Kaliumbinder (Natrium-Zirkonium-Cyclosilikat, Patiromer, Polystyrolsulfonat), Hämodialyse',
      'Unter Insulin-Glucose BZ engmaschig kontrollieren (Hypoglykämie)',
      'Hyperkaliämie-Risiko durch Kombination: ACE-Hemmer/ARB + Spironolacton/Eplerenon oder kaliumsparende Diuretika (Amilorid, Triamteren), besonders bei eingeschränkter Nierenfunktion; Diuretika im Vergleich: Schleife → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↓; Thiazid → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↑'
    ] },
    { h: 'Calciumstörungen', points: [
      'Normal Gesamt-Ca 2,2–2,65 mmol/l, ionisiert 1,15–1,35; Gesamt-Ca hängt vom Albumin ab: korrigiertes Ca = Ca + 0,02 × (40 − Albumin g/l)',
      'Hypokalzämie: Hypoparathyreoidismus (nach Schilddrüsen-OP), Vitamin-D-Mangel, CKD, Pankreatitis, Hypomagnesiämie, Rhabdomyolyse, Massivtransfusion (Citrat); Klinik: Parästhesien perioral, Karpopedalspasmen, Chvostek-/Trousseau-Zeichen (Pfötchenstellung nach Aufpumpen der Blutdruckmanschette), Laryngospasmus, Krampfanfälle, QT-Verlängerung',
      'Therapie Hypokalzämie: akut Calciumgluconat 10 % 10–20 ml langsam i. v. (Vorsicht unter Digitalis), dann Infusion; chronisch oral Calcium + Vitamin D bzw. Calcitriol; Magnesium ausgleichen',
      'Hyperventilationstetanie: Alkalose senkt das ionisierte Calcium bei normalem Gesamt-Calcium → beruhigen, Atmung verlangsamen lassen; Calcium i. v. nicht indiziert (Details: Blutgasanalyse)',
      'Hyperkalzämie: > 90 % primärer Hyperparathyreoidismus (PTH ↑) oder Malignom (PTH ↓: PTHrP, Osteolysen, Myelom); außerdem Vitamin-D-Intoxikation, Sarkoidose, Thiazide, Immobilisation',
      'Klinik: „Stein-, Bein-, Magenpein“ – Nephrolithiasis, Polyurie/Exsikkose, Knochenschmerzen, Übelkeit, Obstipation, Ulkus, Pankreatitis, Depression, Verwirrtheit; EKG: QT-Verkürzung; hyperkalzämische Krise (meist > 3,5 mmol/l) mit Exsikkose, Somnolenz bis Koma',
      'Therapie: NaCl 0,9 % reichlich (z. B. 3–4 l/d nach Herz-/Nierenfunktion), Furosemid nur nach Volumenausgleich bei Überwässerung, Bisphosphonat i. v. (Zoledronat, Dosis an Nierenfunktion anpassen) oder Denosumab, Calcitonin für raschen kurzfristigen Effekt, Glucocorticoide bei Vitamin-D-vermittelter Form (Sarkoidose, Lymphom), Dialyse bei Niereninsuffizienz'
    ] },
    { h: 'Exsikkose (Dehydratation)', points: [
      'Isoton (Na normal: Erbrechen, Diarrhö, Blutung), hypoton (Na ↓: Salzverlust, Ersatz nur mit Wasser), hyperton (Na ↑: Wassermangel, Fieber, Diabetes insipidus)',
      'Verlustwege: Magen-Darm (Erbrechen, Diarrhö, Fisteln), Niere (Diuretika, Morbus Addison, osmotische Diurese), dritter Raum (Ileus, Pankreatitis), Haut (Schwitzen, Verbrennung), zu geringe Zufuhr (Säuglinge, Ältere)',
      'Tägliche Wasserbilanz Erwachsener ca. 2,3 l: Einfuhr Trinken ca. 1,2 l + Nahrung ca. 0,8 l + Oxidationswasser ca. 0,3 l; Ausfuhr Urin ca. 1,4 l + Perspiratio insensibilis ca. 0,8 l (steigt bei Fieber) + Stuhl ca. 0,1 l',
      'Klinik: Durst, trockene Schleimhäute, stehende Hautfalten, Tachykardie, Hypotonie, Oligurie, Verwirrtheit; Kinder: eingesunkene Fontanelle, Weinen ohne Tränen',
      'Labor: Hämatokrit ↑, Harnstoff ↑ > Kreatinin, Natrium je nach Typ; Komplikationen: prärenales ANV, Thrombosen, Delir, Stürze',
      'Therapie: oral, sonst balancierte kristalloide Lösung i. v.; bei Herzinsuffizienz vorsichtig dosieren; Natrium bei hypo-/hypertoner Form langsam normalisieren'
    ] }
  ],

  updates: [
    { text: 'Hyperkaliämie: Salbutamol muss vernebelt in hoher Dosis (10–20 mg) gegeben werden; 2 Hübe Dosieraerosol (Quelle) sind unzureichend. Insulin-Glucose laut ERC 10 IE + 25 g Glucose.', ref: 'ERC 2021' },
    { text: 'Calciumgluconat 10 % laut ERC 30 ml i. v. (Quelle: 10 ml); Wirkung nach 1–3 min, nicht kaliumsenkend.', ref: 'ERC 2021' },
    { text: 'Hyponatriämie mit schweren Symptomen: Bolus 150 ml NaCl 3 % über 20 min (statt Dauerinfusion); Natriumanstieg ≤ 10 mmol/l in den ersten 24 h, danach ≤ 8 mmol/l pro 24 h.', ref: 'ESE/ESICM/ERBP 2014' },
    { text: 'Kationenaustauscher: neben Resonium heute Natrium-Zirkonium-Cyclosilikat und Patiromer (schnellerer Wirkeintritt bzw. bessere Verträglichkeit).', ref: 'ERC 2021' },
    { text: 'Hyperkalzämische Krise: Bisphosphonate oder Denosumab sind Standard; forcierte Diurese mit Furosemid nur nach Rehydratation und nicht routinemäßig.', ref: 'Gängige klinische Empfehlung (keine eigene europäische Leitlinie zur Hyperkalzämie)' }
  ],

  flashcards: [
    { q: 'Maximaler Natriumanstieg bei chronischer Hyponatriämie?', a: '≤ 10 mmol/l in 24 h (Risikopatienten ≤ 8).' },
    { q: 'Folge einer zu schnellen Natriumkorrektur?', a: 'Osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse).' },
    { q: 'Therapie der Hyponatriämie mit Krampfanfall?', a: '150 ml NaCl 3 % über 20 min, bis zu 2-mal wiederholen (Ziel +5 mmol/l).' },
    { q: 'Labor beim SIADH?', a: 'Hypotone Hyponatriämie, Urinosmolalität > 100, Urin-Na > 30 mmol/l, Euvolämie.' },
    { q: 'Erster Schritt bei Hyperkaliämie mit EKG-Veränderungen?', a: 'Calciumgluconat 10 % i. v. (Membranstabilisierung).' },
    { q: 'Shift-Therapie der Hyperkaliämie?', a: '10 IE Altinsulin + 25 g Glucose i. v.; Salbutamol 10–20 mg vernebelt.' },
    { q: 'EKG bei Hypokaliämie?', a: 'T-Abflachung, ST-Senkung, U-Welle.' },
    { q: 'Warum Magnesium bei Hypokaliämie prüfen?', a: 'Hypomagnesiämie verhindert den Kaliumausgleich (renaler Verlust).' },
    { q: 'Häufigste Ursache der Hyperkalzämie ambulant?', a: 'Primärer Hyperparathyreoidismus (stationär: Malignom).' },
    { q: 'EKG bei Hypo- bzw. Hyperkalzämie?', a: 'Hypokalzämie QT-Verlängerung, Hyperkalzämie QT-Verkürzung.' },
    { q: 'Albuminkorrektur des Calciums?', a: 'Ca korr. = Ca + 0,02 × (40 − Albumin g/l) mmol/l.' },
    { q: 'Chvostek-Zeichen?', a: 'Beklopfen des N. facialis vor dem Ohr → Mundwinkelzucken (Hypokalzämie).' },
    { q: 'Was passiert mit dem Kalium bei Korrektur einer Azidose mit Insulin/Bicarbonat?', a: 'Es fällt (Shift nach intrazellulär) – Hypokaliämiegefahr.' },
    { q: 'Wie behandeln Sie eine Hyperventilationstetanie?', a: 'Beruhigen, Atmung verlangsamen; kein Calcium i. v.' },
    { q: 'Wie hoch ist die Perspiratio insensibilis?', a: 'Ca. 800 ml/d beim Erwachsenen (mehr bei Fieber).' }
  ],

  pruefung: [
    { q: 'Eine 80-jährige Patientin unter HCT ist verwirrt, Natrium 118 mmol/l. Wie gehen Sie vor?', a: 'Ich beurteile zuerst die Schwere der Symptome: Bei Erbrechen, Krampfanfall oder Somnolenz gebe ich sofort 150 ml NaCl 3 % über 20 Minuten und kontrolliere das Natrium, bis es um etwa 5 mmol/l gestiegen ist. Bei mäßiger Verwirrtheit setze ich das Thiazid ab und schätze den Volumenstatus ein; bei Hypovolämie gebe ich vorsichtig isotone Kochsalzlösung. Parallel bestimme ich Serum- und Urinosmolalität, Urin-Natrium, TSH und Cortisol. Entscheidend ist die langsame Korrektur: höchstens 10 mmol/l in 24 Stunden, bei dieser älteren Patientin eher 8, mit Natriumkontrollen alle 2–4 Stunden, um eine osmotische Demyelinisierung zu vermeiden.' },
    { q: 'Sie sehen im EKG hohe spitze T-Wellen; das Kalium beträgt 7,0 mmol/l. Welche Maßnahmen ergreifen Sie in welcher Reihenfolge?', a: 'Zuerst schließe ich eine Pseudohyperkaliämie aus, beginne bei EKG-Veränderungen aber sofort mit der Therapie unter Monitorüberwachung. Erster Schritt ist Calciumgluconat 10 % i. v., das die Herzmembran stabilisiert, das Kalium aber nicht senkt. Zweitens verschiebe ich Kalium nach intrazellulär mit 10 IE Altinsulin und 25 g Glucose sowie vernebeltem Salbutamol, bei metabolischer Azidose zusätzlich Bicarbonat. Drittens entferne ich Kalium aus dem Körper mit Schleifendiuretikum, Kaliumbinder oder Dialyse bei Niereninsuffizienz. Kaliumsteigernde Medikamente wie ACE-Hemmer oder Spironolacton setze ich ab.' },
    { q: 'Ein Patient mit Bronchialkarzinom ist somnolent, exsikkiert und hat Calcium 3,8 mmol/l. Was tun Sie?', a: 'Es liegt eine hyperkalzämische Krise vor, am ehesten tumorbedingt über PTHrP oder Knochenmetastasen. Ich rehydriere zügig mit isotoner Kochsalzlösung, mehrere Liter am Tag unter Bilanz und Kontrolle von Herz- und Nierenfunktion. Zusätzlich gebe ich ein Bisphosphonat wie Zoledronat i. v., bei Niereninsuffizienz Denosumab, und für einen schnellen Effekt kann Calcitonin überbrücken. Schleifendiuretika setze ich nur bei Überwässerung nach Volumenausgleich ein; Calcium- und Vitamin-D-Zufuhr sowie Thiazide setze ich ab. Bei Nierenversagen ist eine Dialyse mit calciumarmem Dialysat möglich.' },
    { q: 'Wie behandeln Sie eine Hypokaliämie von 2,6 mmol/l?', a: 'Ich suche nach der Ursache, etwa Diuretika, Erbrechen oder Diarrhö, und lege bei diesem Wert ein EKG an, besonders wenn der Patient Digitalis nimmt. Bei 2,6 mmol/l substituiere ich intravenös mit Kaliumchlorid unter Monitorüberwachung, peripher langsam und nie als Bolus, und ergänze oral, sobald möglich. Gleichzeitig bestimme und ersetze ich Magnesium, weil sonst der Kaliumausgleich nicht gelingt. Kalium kontrolliere ich engmaschig, bei Hypertonie suche ich zusätzlich nach einem Hyperaldosteronismus.' }
  ],

  mcqs: [
    { q: 'Hyperkaliämie 6,9 mmol/l mit QRS-Verbreiterung. Welches Medikament wirkt am schnellsten antiarrhythmisch, senkt Kalium aber nicht?', options: ['Natriumbicarbonat', 'Calciumgluconat', 'Furosemid', 'Natrium-Zirkonium-Cyclosilikat'], answer: 1, explain: 'A falsch: verschiebt Kalium nur bei Azidose, langsamer. B richtig: stabilisiert sofort die Membran, Kalium bleibt gleich. C falsch: eliminiert Kalium langsam, nur bei Diurese. D falsch: Kaliumbinder, Wirkung nach Stunden.' },
    { q: 'Welche Konstellation passt zum SIADH?', options: ['Na ↓, Urinosmolalität < 100 mosmol/kg', 'Na ↓, Urinosmolalität > 100, Urin-Na > 30 mmol/l, euvolämisch', 'Na ↓, Urin-Na < 20 mmol/l, Ödeme', 'Na ↑, Urinosmolalität niedrig'], answer: 1, explain: 'A falsch: maximal verdünnter Urin bei Polydipsie. B richtig: inadäquat konzentrierter Urin trotz Hypoosmolalität. C falsch: hypervolämische Hyponatriämie (Herzinsuffizienz, Zirrhose). D falsch: Diabetes insipidus.' }
  ]
});
