STUDY_CONTENT.add({
  units: ['influenza'],
  title: 'Influenza',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'STIKO-Empfehlungen zur Influenza-Impfung (RKI, Epidemiologisches Bulletin, 2025)',
    'RKI-Ratgeber Influenza (saisonale Influenza) (RKI, 2023)',
    'S3-Leitlinie Ambulant erworbene Pneumonie (AWMF 020-020, 2021) – Influenzapneumonie und Neuraminidasehemmer',
    'Infektionsschutzgesetz §§ 6, 7 (IfSG, Fassung 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 60–61'],
  summary: [
    { h: 'Erreger & Übertragung', points: [
      'Influenzaviren A und B (Orthomyxoviridae, segmentiertes RNA-Genom); C klinisch unbedeutend',
      'Influenza A: Subtypen nach Hämagglutinin (H) und Neuraminidase (N), Reservoir Mensch, Vögel, Schweine → Antigendrift (saisonale Epidemien) und Antigenshift (Reassortment → Pandemie)',
      'Influenza B: nur Mensch, keine Subtypen, nur Drift',
      'Tröpfchen, Aerosol, Kontakt; Inkubationszeit 1–2 Tage; ansteckend ca. 1 Tag vor bis 5–7 Tage nach Symptombeginn (Kinder, Immunsupprimierte länger)'
    ] },
    { h: 'Klinik & Komplikationen', points: [
      'Plötzlicher Beginn mit hohem Fieber, Schüttelfrost, ausgeprägtem Krankheitsgefühl, Kopf-, Muskel- und Gliederschmerzen, trockenem Husten, Halsschmerzen; Dauer 5–7 Tage',
      'Nur etwa ein Drittel zeigt den typischen Verlauf, viele milde/asymptomatisch; Ältere oft untypisch (Verwirrtheit, Schwäche)',
      'Primäre Influenzapneumonie (rasch progredient, ARDS) und sekundäre bakterielle Pneumonie (S. aureus, Pneumokokken, H. influenzae – „zweiter Fiebergipfel“)',
      'Myokarditis, Myositis/Rhabdomyolyse, Enzephalitis, Otitis media (Kinder), Dekompensation chronischer Erkrankungen (Herzinsuffizienz, COPD)',
      'Risikogruppen: ≥ 60 Jahre, Schwangere, chronisch Kranke, Immunsupprimierte, Pflegeheimbewohner, starke Adipositas'
    ] },
    { h: 'Diagnostik', points: [
      'In der Grippesaison klinische Diagnose meist ausreichend',
      'RT-PCR aus Nasen-/Rachenabstrich = Goldstandard (oft als Multiplex mit SARS-CoV-2 und RSV)',
      'Antigen-Schnelltest: schnell, aber geringe Sensitivität (negativer Test schließt nicht aus)',
      'Stark erhöhtes CRP/PCT oder neues Infiltrat → an bakterielle Superinfektion denken; bei Pneumonie Röntgen-Thorax'
    ] },
    { h: 'Therapie', points: [
      'Symptomatisch: Flüssigkeit, Paracetamol/Ibuprofen, Schonung; bei Kindern/Jugendlichen kein ASS (Reye-Syndrom)',
      'Neuraminidasehemmer Oseltamivir 75 mg p.o. 2×/Tag für 5 Tage (Dosisanpassung bei Niereninsuffizienz) – Indikation: schwerer Verlauf, Hospitalisierung, Risikopatienten',
      'Beginn möglichst innerhalb von 48 h; bei Hospitalisierten und Schwerkranken auch später noch geben',
      'Alternativen: Zanamivir inhalativ (nicht bei Asthma/COPD), Baloxavir (Einmalgabe)',
      'Sekundäre bakterielle Pneumonie: Antibiose nach CAP-Leitlinie (S. aureus mitbedenken)'
    ] },
    { h: 'Prävention & Hygiene', points: [
      'STIKO: jährliche Impfung im Herbst (Oktober bis Mitte Dezember), Impfstoff jedes Jahr an die zirkulierenden Stämme angepasst',
      'Standardimpfung ab 60 Jahren mit Hochdosis- oder MF59-adjuvantiertem Impfstoff',
      'Indikationsimpfung: chronisch Kranke (Atemwege, Herz-Kreislauf, Leber, Niere, Diabetes, Immundefekt, neurologische Erkrankungen), Schwangere ab 2. Trimenon (bei Grunderkrankung ab 1.), Pflegeheimbewohner',
      'Beruflich: medizinisches Personal, Personal mit Publikumsverkehr, Kontakt zu Geflügel/Wildvögeln',
      'Krankenhaus: Isolierung (Einzelzimmer/Kohorte), Schutzkittel, Handschuhe, MNS bzw. FFP2-Maske bei aerosolbildenden Maßnahmen, Händedesinfektion',
      'Postexpositionsprophylaxe mit Oseltamivir 75 mg 1×/Tag (10 Tage) bei ungeimpften Risikopersonen erwägen'
    ] },
    { h: 'Meldepflicht & Prüfungsfalle', points: [
      'Labormeldepflicht: direkter Nachweis von Influenzaviren, namentlich (§ 7 IfSG)',
      'Arztmeldepflicht bei Verdacht, Erkrankung und Tod an zoonotischer Influenza, z. B. Vogelgrippe (§ 6 IfSG)',
      'Falle: „Grippe“ (Influenza) nicht mit „grippalem Infekt“ (Rhino-, Adeno-, Parainfluenzaviren; langsamer Beginn, milder) verwechseln',
      'Falle: Antibiotika wirken nicht gegen Influenza – nur bei bakterieller Superinfektion'
    ] }
  ],
  updates: [
    { text: 'Für Personen ab 60 Jahren empfiehlt die STIKO einen Hochdosis- oder MF59-adjuvantierten Impfstoff (Quelle: tetravalenter Spaltimpfstoff). Seit 2024/25 sind die Impfstoffe trivalent, da die B/Yamagata-Linie nicht mehr zirkuliert.', ref: 'STIKO-Empfehlungen (2025)' },
    { text: 'Neuraminidasehemmer bei hospitalisierten oder schwer kranken Patienten auch nach mehr als 48 Stunden Symptomdauer geben.', ref: 'S3-Leitlinie CAP (AWMF 2021); RKI-Ratgeber Influenza (2023)' }
  ],
  notes: {
    'segmentiertes RNA-Genom': 'Das Erbgut liegt in acht getrennten Stücken vor. Darum können zwei Viren in einer Zelle ihre Stücke tauschen und ein neues Virus bilden.',
    'Hämagglutinin (H) und Neuraminidase (N)': 'Zwei Oberflächeneiweiße: Hämagglutinin hilft beim Eintritt in die Zelle, Neuraminidase beim Verlassen. Gegen sie richten sich Antikörper und Impfung.',
    'Antigendrift': 'Kleine, laufende Veränderungen der Oberflächeneiweiße. Die alte Immunität schützt nur noch teilweise, darum jedes Jahr neue Grippewellen und neue Impfstoffe.',
    'Antigenshift (Reassortment → Pandemie)': 'Zwei verschiedene Viren (z. B. Vogel und Mensch) tauschen ganze Gensegmente. Es entsteht ein völlig neuer Subtyp, gegen den niemand immun ist.',
    '„zweiter Fiebergipfel“': 'Der Patient wird zunächst besser, dann steigt das Fieber erneut. Typisches Zeichen einer bakteriellen Pneumonie, die sich auf die Grippe setzt.',
    'Rhabdomyolyse': 'Muskelzellen zerfallen, ihr Inhalt (Myoglobin, CK) geht ins Blut. Er kann die Nieren schädigen.',
    'Multiplex': 'Ein PCR-Test, der gleichzeitig nach mehreren Viren sucht (Grippe, Corona, RSV).',
    '(Reye-Syndrom)': 'Seltene, gefährliche Leber- und Hirnschädigung bei Kindern, die bei Virusinfekten ASS bekommen.',
    'Baloxavir (Einmalgabe)': 'Grippemittel mit anderem Angriffspunkt: Es hemmt die Vermehrung des Virus. Eine einzige Tablette reicht.',
    'MF59-adjuvantiertem Impfstoff': 'Impfstoff mit Wirkverstärker (Adjuvans MF59), der die schwächere Immunantwort älterer Menschen anregt.',
    'Indikationsimpfung': 'Impfung nicht für alle, sondern für Menschen mit besonderem Risiko (Grunderkrankung, Schwangerschaft).',
    'Kohorte': 'Mehrere Patienten mit derselben Infektion werden zusammen in einem Zimmer isoliert.',
    'Postexpositionsprophylaxe': 'Vorbeugende Medikamenteneinnahme nach engem Kontakt zu einem Erkrankten, damit man selbst nicht erkrankt.',
    'zoonotischer Influenza': 'Grippe, die von Tieren auf Menschen übergeht (z. B. Vogelgrippe).',
    '„grippalem Infekt“': 'Gewöhnliche Erkältung durch andere Viren. Beginnt langsam und verläuft milder, ist keine echte Grippe.',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Die Lungenkapillaren werden durchlässig, die Alveolen laufen voll Flüssigkeit, es entsteht eine schwere Hypoxie trotz Sauerstoffgabe.',
    'ASS': 'Acetylsalicylsäure (Aspirin): Schmerzmittel und Thrombozytenhemmer.',
    'CAP': 'Community-Acquired Pneumonia, ambulant erworbene Pneumonie: außerhalb des Krankenhauses entstanden (bzw. in den ersten 48 h nach Aufnahme).',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber; steigt bei bakteriellen Infektionen stark, bei Viren meist nur leicht.',
    'FFP2': 'Atemschutzmaske der Klasse 2 (filtering face piece): filtert mindestens 94 % der Partikel und schützt so auch den Träger.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland u. a. Meldepflicht und Schutzmaßnahmen bei Infektionskrankheiten.',
    'MNS': 'Mund-Nasen-Schutz, OP-Maske: schützt vor allem andere vor den eigenen Tröpfchen.',
    'PCT': 'Procalcitonin: Laborwert, der bei bakteriellen Infektionen deutlich steigt, bei Viren kaum; hilft bei der Entscheidung über Antibiotika und deren Dauer.',
    'RSV': 'Respiratorisches Synzytial-Virus: häufiger Erreger von Atemwegsinfekten; gefährlich für Säuglinge und alte Menschen, Impfung ab 75 bzw. ab 60 mit Risiko.',
    'RT-PCR': 'Reverse-Transkriptase-PCR: schreibt RNA-Viren (z. B. Influenza, SARS-CoV-2) zuerst in DNA um und weist sie dann per PCR nach.',
    'SARS-CoV-2': 'Severe Acute Respiratory Syndrome Coronavirus 2: das Coronavirus, das COVID-19 auslöst.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen in Deutschland heraus.'
  },
  flashcards: [
    { q: 'Was ist der Unterschied zwischen Antigendrift und Antigenshift?', a: 'Drift = Punktmutationen → saisonale Epidemien (A und B); Shift = Austausch ganzer Gensegmente (nur A) → Pandemien.' },
    { q: 'Inkubationszeit der Influenza?', a: 'Etwa 1–2 Tage.' },
    { q: 'Goldstandard der Influenzadiagnostik?', a: 'RT-PCR aus Nasen-/Rachenabstrich.' },
    { q: 'Dosis und Dauer von Oseltamivir bei Erwachsenen?', a: '75 mg p.o. 2×/Tag für 5 Tage (Nierenfunktion beachten).' },
    { q: 'Wirkprinzip von Oseltamivir?', a: 'Hemmung der Neuraminidase → Viren können nicht aus der Zelle freigesetzt werden.' },
    { q: 'Häufigster Erreger der sekundären bakteriellen Pneumonie nach Influenza (gefürchtet)?', a: 'Staphylococcus aureus (außerdem Pneumokokken, H. influenzae).' },
    { q: 'Wem empfiehlt die STIKO die Influenza-Standardimpfung?', a: 'Allen Personen ab 60 Jahren, jährlich im Herbst.' },
    { q: 'Ab wann wird eine gesunde Schwangere gegen Influenza geimpft?', a: 'Ab dem 2. Trimenon (mit Grunderkrankung ab dem 1.).' },
    { q: 'Warum kein ASS bei Kindern mit Influenza?', a: 'Gefahr des Reye-Syndroms (Enzephalopathie, Leberversagen).' },
    { q: 'Welche Influenza ist arztmeldepflichtig nach § 6 IfSG?', a: 'Die zoonotische Influenza (z. B. aviäre Influenza) bei Verdacht, Erkrankung und Tod.' }
  ],
  pruefung: [
    { q: 'Eine 78-jährige Patientin mit Herzinsuffizienz kommt im Januar mit seit gestern bestehendem hohem Fieber, Gliederschmerzen und trockenem Husten. Wie gehen Sie vor?', a: 'Ich denke an eine Influenza, insbesondere bei plötzlichem Beginn in der Grippesaison. Ich erhebe die Vitalparameter, untersuche Herz und Lunge und achte auf Zeichen einer Pneumonie oder kardialen Dekompensation. Ich veranlasse eine PCR aus dem Nasen-Rachen-Abstrich, idealerweise kombiniert mit SARS-CoV-2 und RSV, sowie Labor mit CRP, Blutbild und Nierenwerten, bei Auffälligkeiten ein Röntgen-Thorax. Da sie zur Risikogruppe gehört, beginne ich ohne Abwarten des Befunds mit Oseltamivir 75 mg zweimal täglich für 5 Tage, angepasst an die Nierenfunktion. Im Krankenhaus wird sie isoliert, und ich prüfe den Impfstatus für die Zukunft.' },
    { q: 'Wem empfehlen Sie die Grippeimpfung?', a: 'Nach STIKO allen Menschen ab 60 Jahren als Standardimpfung, und zwar jährlich im Herbst mit einem Hochdosis- oder adjuvantierten Impfstoff. Als Indikationsimpfung erhalten sie Personen jeden Alters mit chronischen Erkrankungen, etwa der Lunge, des Herzens, der Niere oder Leber, mit Diabetes oder Immundefekt, außerdem Schwangere ab dem zweiten Trimenon und Bewohner von Pflegeheimen. Beruflich indiziert ist sie für medizinisches Personal und Menschen mit viel Publikumsverkehr oder Kontakt zu Geflügel. Die Impfung muss jährlich erfolgen, weil sich die Viren durch Antigendrift verändern.' },
    { q: 'Wie unterscheiden Sie eine echte Grippe von einem grippalen Infekt?', a: 'Die Influenza beginnt schlagartig mit hohem Fieber, Schüttelfrost, starkem Krankheitsgefühl und Gliederschmerzen, der Patient fühlt sich schwer krank. Der grippale Infekt wird durch andere Viren wie Rhino- oder Adenoviren verursacht, beginnt langsam mit Schnupfen und Halsschmerzen und verläuft meist mild ohne hohes Fieber. Komplikationen wie Pneumonie oder Myokarditis sind bei der Influenza deutlich häufiger. Sicher unterscheiden lassen sich beide nur durch den Erregernachweis mittels PCR.' }
  ]
});
