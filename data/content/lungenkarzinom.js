STUDY_CONTENT.add({
  units: ['lungenkarzinom'],
  title: 'Lungenkarzinom',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Prävention, Diagnostik, Therapie und Nachsorge des Lungenkarzinoms (Leitlinienprogramm Onkologie, AWMF 020-007OL, Version 3.0, 2024)',
    'Onkopedia-Leitlinien Lungenkarzinom, nicht-kleinzellig (NSCLC) und kleinzellig (SCLC) (DGHO, 2024)',
    'TNM-Klassifikation maligner Tumoren, 8. Auflage (UICC, 2017)'
  ],
  sources: ['Amboss-Zusammenfassung S. 57–59', 'Lernkarten S. 300–304', '444 S. 210–214 (handschriftliche TNM-/Stadienskizzen)'],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Häufigste Krebstodesursache bei Männern, zweithäufigste bei Frauen (Tendenz steigend)',
      'NSCLC ca. 80–85 %: Adenokarzinom (häufigster Typ, peripher, auch Nichtraucher/Frauen, Treibermutationen), Plattenepithelkarzinom (zentral, Raucher), großzellig',
      'SCLC ca. 15 %: neuroendokrin, zentral, schnelles Wachstum, frühe Metastasierung, Paraneoplasien',
      'Risikofaktoren: Rauchen (ca. 85–90 %, Packungsjahre = Packungen/Tag × Jahre), Radon, Asbest, Arsen, Chrom, Nickel, Passivrauchen, Feinstaub, Lungenfibrose'
    ] },
    { h: 'Klinik', points: [
      'Keine Frühsymptome; Husten > 4 Wochen oder veränderter Raucherhusten, Hämoptysen, Dyspnoe, Thoraxschmerz, rezidivierende Pneumonie (Retentionspneumonie), B-Symptomatik',
      'Lokale Ausbreitung: Heiserkeit (N. recurrens), Zwerchfellhochstand (N. phrenicus), obere Einflussstauung (V. cava superior), Dysphagie, maligner Pleuraerguss',
      'Pancoast-Tumor (Lungenspitze): Horner-Syndrom (Ptosis, Miosis, Enophthalmus), Armschmerz/Parese durch Plexus-brachialis-Infiltration, Rippendestruktion',
      'Metastasen: Gehirn, Knochen, Leber, Nebennieren',
      'Paraneoplasien (v. a. SCLC): SIADH, Cushing (ektopes ACTH), Lambert-Eaton-Syndrom; Plattenepithel-Ca: Hyperkalzämie (PTHrP); Trommelschlägelfinger/Pierre-Marie-Bamberger, Thrombosen'
    ] },
    { h: 'Diagnostik & Staging', points: [
      'Röntgen-Thorax in 2 Ebenen → CT Thorax/Oberbauch mit KM; jeder neue Rundherd bei Rauchern/Älteren ist bis zum Beweis des Gegenteils malignomverdächtig',
      'Histologie: zentral Bronchoskopie mit Biopsie/EBUS-TBNA (auch mediastinale Lymphknoten), peripher CT-gesteuerte Punktion; ggf. Thorakoskopie/Mediastinoskopie',
      'Staging: FDG-PET-CT (bei kurativem Ansatz), MRT Schädel (ab Stadium II bzw. immer bei SCLC)',
      'Molekularpathologie bei fortgeschrittenem NSCLC (v. a. Nicht-Plattenepithel): EGFR, ALK, ROS1, BRAF, KRAS G12C, MET, RET, NTRK, HER2 + PD-L1-Expression',
      'Funktionelle Operabilität: FEV₁ und DLCO, prognostizierte postoperative Werte; bei Grenzbefund Spiroergometrie (VO₂max)',
      'Tumormarker (CYFRA 21-1, NSE, CEA) nur zur Verlaufskontrolle, nie zur Diagnose'
    ] },
    { h: 'TNM & Stadien (8. Auflage)', points: [
      'T1 ≤ 3 cm · T2 > 3–5 cm oder Hauptbronchus, viszerale Pleura, Teilatelektase · T3 > 5–7 cm oder Brustwand, N. phrenicus, Perikard, Satellit im selben Lappen · T4 > 7 cm oder Mediastinum, Herz, große Gefäße, Trachea, Ösophagus, Wirbelkörper, Zwerchfell, Herd in anderem ipsilateralem Lappen',
      'N1 ipsilateral peribronchial/hilär · N2 ipsilateral mediastinal/subkarinal · N3 kontralateral oder supraklavikulär',
      'M1a Pleura/Perikard/kontralaterale Lunge · M1b einzelne extrathorakale Metastase · M1c mehrere',
      'Grob: Stadium I–II = N0/N1 ohne T4 · III = N2/N3 oder T4 · IV = M1',
      'SCLC zusätzlich praktisch: Limited Disease (in einem Strahlenfeld behandelbar, Stadium I–III) vs. Extensive Disease (Stadium IV)'
    ] },
    { h: 'Therapie NSCLC', points: [
      'Stadium I–II: anatomische Resektion (Lobektomie) mit systematischer Lymphknotendissektion; funktionell inoperabel → stereotaktische Bestrahlung (SBRT)',
      'Adjuvant ab Stadium II: cisplatinbasierte Chemotherapie; bei EGFR-Mutation Osimertinib; bei hoher PD-L1-Expression Immuntherapie; alternativ perioperative Chemo-Immuntherapie',
      'Stadium III nicht resektabel: definitive simultane Radiochemotherapie, danach Durvalumab-Konsolidierung (PD-L1 ≥ 1 %)',
      'Stadium IV mit Treibermutation: zielgerichtete Therapie (z. B. Osimertinib bei EGFR, Alectinib/Lorlatinib bei ALK)',
      'Stadium IV ohne Treiber: Immuncheckpoint-Inhibitor (PD-1/PD-L1) allein bei PD-L1 ≥ 50 % oder kombiniert mit platinhaltiger Chemotherapie',
      'Palliativ ergänzend: Bestrahlung (Knochen, Gehirn), Stent, Pleurodese/Dauerkatheter, Bisphosphonat/Denosumab, frühe Palliativversorgung'
    ] },
    { h: 'Therapie SCLC & Prognose', points: [
      'Sehr früh (T1–2 N0): Resektion + adjuvante Chemotherapie (Cisplatin/Etoposid)',
      'Limited Disease: simultane Radiochemotherapie mit Cisplatin/Etoposid; danach prophylaktische Schädelbestrahlung oder engmaschige MRT-Kontrollen',
      'Extensive Disease: Platin/Etoposid + Atezolizumab oder Durvalumab, dann Erhaltung mit dem Immuntherapeutikum; ggf. thorakale Bestrahlung',
      'Prognose gesamt schlecht (5-Jahres-Überleben ca. 15–20 %); SCLC am schlechtesten, frühes NSCLC am besten',
      'Prävention: Rauchstopp; Low-Dose-CT-Früherkennung für (ehemalige) starke Raucher'
    ] }
  ],
  updates: [
    { text: 'Für fortgeschrittenes NSCLC ist die molekulare Testung auf alle behandelbaren Treiber (nicht nur EGFR) plus PD-L1 Standard; Immun- und zielgerichtete Therapie haben die alleinige Chemotherapie als Erstlinie weitgehend ersetzt.', ref: 'S3-Leitlinie Lungenkarzinom (AWMF 020-007OL, 2024)' },
    { text: 'Nach Radiochemotherapie im Stadium III folgt Durvalumab-Konsolidierung; beim SCLC Extensive Disease wird die Chemotherapie mit Atezolizumab oder Durvalumab kombiniert (Quelle: nur Chemotherapie/Radiatio).', ref: 'S3-Leitlinie Lungenkarzinom (2024); Onkopedia (2024)' },
    { text: 'Operabilität nicht mehr nach starrer Grenze „FEV₁ > 1,5 l“, sondern nach prognostizierten postoperativen FEV₁- und DLCO-Werten, ggf. Spiroergometrie.', ref: 'S3-Leitlinie Lungenkarzinom (2024)' },
    { text: 'Hyponatriämie bei SIADH langsam ausgleichen: Anstieg höchstens ca. 8–10 mmol/l in 24 h (Quelle: 12 mmol/l), sonst osmotisches Demyelinisierungssyndrom.', ref: 'Europäische Leitlinie Hyponatriämie (ESE/ESICM/ERA, 2014)' },
    { text: 'Lungenkrebs-Früherkennung mit Low-Dose-CT ist in Deutschland seit 2024 rechtlich zugelassen (Strahlenschutz) und wird als Kassenleistung für langjährige starke Raucher (50–75 Jahre) eingeführt.', ref: 'Lungenkrebs-Früherkennungs-Verordnung (BMUV, 2024); G-BA-Beschluss (2025)' }
  ],
  flashcards: [
    { q: 'Häufigster histologischer Typ des Lungenkarzinoms?', a: 'Adenokarzinom (NSCLC), meist peripher.' },
    { q: 'Welcher Typ liegt typischerweise zentral und ist stark mit Rauchen assoziiert?', a: 'Plattenepithelkarzinom und kleinzelliges Karzinom.' },
    { q: 'Typische Paraneoplasien des SCLC?', a: 'SIADH, ektopes ACTH (Cushing), Lambert-Eaton-Syndrom.' },
    { q: 'Welche Paraneoplasie ist typisch für das Plattenepithelkarzinom?', a: 'Hyperkalzämie durch PTHrP.' },
    { q: 'Trias des Horner-Syndroms?', a: 'Ptosis, Miosis, Enophthalmus.' },
    { q: 'Was ist N2 beim Lungenkarzinom?', a: 'Ipsilaterale mediastinale und/oder subkarinale Lymphknotenmetastasen.' },
    { q: 'Standardoperation beim frühen NSCLC?', a: 'Lobektomie mit systematischer Lymphknotendissektion.' },
    { q: 'Therapie des inoperablen NSCLC im Stadium III?', a: 'Simultane Radiochemotherapie, danach Durvalumab-Konsolidierung.' },
    { q: 'Auf welche Veränderungen wird beim fortgeschrittenen Adenokarzinom getestet?', a: 'EGFR, ALK, ROS1, BRAF, KRAS G12C, MET, RET, NTRK, HER2 sowie PD-L1.' },
    { q: 'Therapie des SCLC Extensive Disease?', a: 'Platin/Etoposid plus Atezolizumab oder Durvalumab, dann Erhaltung mit dem Antikörper.' },
    { q: 'Wie berechnet man Packungsjahre?', a: 'Gerauchte Packungen pro Tag × Raucherjahre.' }
  ],
  pruefung: [
    { q: 'Ein 65-jähriger Raucher hat seit 6 Wochen Husten und einmal blutigen Auswurf. Wie gehen Sie vor?', a: 'Ich denke an ein Lungenkarzinom, bis es ausgeschlossen ist. In der Anamnese erfrage ich Packungsjahre, berufliche Exposition wie Asbest, Gewichtsverlust, Nachtschweiß, Heiserkeit und Knochenschmerzen; körperlich achte ich auf Lymphknoten supraklavikulär, Trommelschlägelfinger, Ergusszeichen und Horner-Syndrom. Ich veranlasse ein Röntgen-Thorax in zwei Ebenen und anschließend ein CT von Thorax und Oberbauch mit Kontrastmittel sowie Labor mit Blutbild, Elektrolyten inklusive Natrium und Kalzium, Leber- und Nierenwerten. Die Histologie sichere ich bei zentralem Befund bronchoskopisch, bei peripherem CT-gesteuert. Danach folgen Staging mit PET-CT und Schädel-MRT, Lungenfunktion und die Vorstellung im Tumorboard.' },
    { q: 'Wie wird ein nicht-kleinzelliges Lungenkarzinom stadiengerecht behandelt?', a: 'In den Stadien I und II wird kurativ operiert, in der Regel mit Lobektomie und systematischer Lymphknotendissektion; ist der Patient funktionell inoperabel, erfolgt eine stereotaktische Bestrahlung. Ab Stadium II schließt sich eine adjuvante cisplatinhaltige Chemotherapie an, bei EGFR-Mutation zusätzlich Osimertinib, oder es wird perioperativ eine Chemo-Immuntherapie gegeben. Im nicht resektablen Stadium III ist die simultane Radiochemotherapie mit anschließender Durvalumab-Konsolidierung Standard. Im Stadium IV richtet sich die Therapie nach der Molekularpathologie: Bei Treibermutationen zielgerichtete Medikamente, sonst Immuncheckpoint-Inhibitoren allein oder mit Chemotherapie, ergänzt durch frühe Palliativversorgung.' },
    { q: 'Ein Patient mit kleinzelligem Lungenkarzinom hat ein Natrium von 118 mmol/l. Woran denken Sie und was tun Sie?', a: 'Ich denke an ein SIADH als Paraneoplasie mit Verdünnungshyponatriämie. Zur Bestätigung bestimme ich Serum- und Urinosmolalität sowie Urin-Natrium: Typisch sind niedrige Serumosmolalität, inadäquat konzentrierter Urin und Urin-Natrium über 30 mmol/l bei Euvolämie; Hypothyreose und Nebenniereninsuffizienz schließe ich aus. Bei schweren neurologischen Symptomen gebe ich hypertone 3 %-Kochsalzlösung als Bolus, sonst Flüssigkeitsrestriktion und ggf. Harnstoff oder Tolvaptan. Das Natrium darf in 24 Stunden höchstens um etwa 8 bis 10 mmol/l steigen, um eine osmotische Demyelinisierung zu vermeiden. Entscheidend ist die Behandlung des Tumors.' }
  ],
  mcqs: [
    { q: 'Ein Patient hat Ptosis und Miosis links sowie Schmerzen im linken Arm. Das Röntgenbild zeigt eine Verschattung der linken Lungenspitze. Diagnose?', options: ['Kleinzelliges Karzinom mit Lambert-Eaton-Syndrom', 'Pancoast-Tumor', 'Mesotheliom', 'Sarkoidose'], answer: 1, explain: 'Pancoast-Tumor: Lungenspitzentumor mit Horner-Syndrom und Plexusinfiltration. Lambert-Eaton macht proximale Muskelschwäche, das Mesotheliom geht von der Pleura aus, die Sarkoidose zeigt bihiläre Lymphknoten.' },
    { q: 'Welcher Befund schließt eine kurative Operation beim NSCLC in der Regel aus?', options: ['T2 N0', 'Ipsilaterale hiläre Lymphknoten (N1)', 'Kontralaterale mediastinale Lymphknoten (N3)', 'Tumor 4 cm peripher'], answer: 2, explain: 'N3 bedeutet mindestens Stadium IIIB – Therapie ist die Radiochemotherapie, keine primäre Resektion. T2 N0, N1 und ein 4-cm-Tumor sind operable Stadien I–II.' }
  ]
});
