STUDY_CONTENT.add({
  units: ['pharma-grundlagen'],
  title: 'Pharmakologische Grundlagen',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'Arzneimittelgesetz – AMG (Neufassung 2005, laufend geändert)',
    'PRISCUS-2.0-Liste potenziell inadäquater Medikation für ältere Menschen (2023)',
    'Rote-Hand-Brief Fluoropyrimidine: DPD-Testung vor Therapiebeginn (BfArM 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 519', 'Lehrbuch KP Medizin S. 107, 318', 'Last Minute Pharmakologie S. 14–17'],
  summary: [
    { h: 'Pharmakokinetik (LADME)', points: [
      'Liberation (Freisetzung aus der Darreichungsform) → Absorption → Distribution → Metabolisierung → Exkretion',
      'Bioverfügbarkeit = Anteil der Dosis, der unverändert den systemischen Kreislauf erreicht (i.v. = 100 %); gesenkt durch unvollständige Resorption und First-Pass-Effekt der Leber',
      'Bioäquivalenz: gleiche Bioverfügbarkeit (Ausmaß und Geschwindigkeit) bei gleicher Dosis – Grundlage für Generika',
      'Hoher First-Pass-Effekt (z. B. Glyceroltrinitrat) → sublingual, transdermal oder i.v. geben; erwünscht bei Budesonid (ca. 90 % First Pass): wirkt lokal im Darm, kaum systemische Steroid-NW'
    ] },
    { h: 'Verteilung & Elimination', points: [
      'Verteilungsvolumen (Vd): großes Vd = Anreicherung im Gewebe (z. B. Amiodaron, Digoxin) → kaum dialysierbar',
      'Plasmaproteinbindung (v. a. Albumin): nur der freie Anteil wirkt; Verdrängung (z. B. Phenprocoumon) oder Hypoalbuminämie (Leberzirrhose, nephrotisches Syndrom, Alter) → mehr freier Wirkstoff, mehr NW',
      'Halbwertszeit (HWZ): Zeit bis zur Halbierung der Plasmakonzentration; Steady State nach ca. 4–5 HWZ; Aufsättigung (Loading Dose) bei langer HWZ; Sättigungsdosis richtet sich nach dem Vd, Erhaltungsdosis nach der Clearance',
      'Clearance = eliminiertes Plasmavolumen pro Zeit; renal eliminierte Mittel nach eGFR dosieren (Kreatinin-Clearance nach Cockcroft-Gault bzw. eGFR); Ausscheidung überwiegend renal (Metformin, NMH, Dabigatran), hepatisch/biliär (Opioide, die meisten Betablocker) oder pulmonal (Inhalationsanästhetika)',
      'Kinetik 1. Ordnung (konstanter Anteil pro Zeit, Regelfall) vs. 0. Ordnung (konstante Menge pro Zeit: Ethanol, Phenytoin und ASS in hoher Dosis)'
    ] },
    { h: 'Biotransformation & Interaktionen', points: [
      'Phase I (Oxidation, Reduktion, Hydrolyse; v. a. Cytochrom-P450-Enzyme) → Phase II (Konjugation: Glucuronidierung, Sulfatierung, Acetylierung) → wasserlöslich, ausscheidbar',
      'CYP3A4-Hemmer (Spiegel ↑): Clarithromycin/Erythromycin, Azol-Antimykotika, Ritonavir, Verapamil/Diltiazem, Grapefruitsaft',
      'CYP-Induktoren (Spiegel ↓): Rifampicin, Carbamazepin, Phenytoin, Phenobarbital, Johanniskraut, Rauchen (CYP1A2)',
      'Prodrugs werden erst aktiviert: Clopidogrel (CYP2C19), Codein → Morphin (CYP2D6), Enalapril, Valaciclovir'
    ] },
    { h: 'Pharmakodynamik', points: [
      'Angriffspunkte: Rezeptoren (membranständig, intrazellulär), Enzyme, Ionenkanäle, Transporter, DNA; physikalisch-chemisch (osmotische Diuretika, Antazida)',
      'Affinität = Bindungsstärke; intrinsische Aktivität = Wirkstärke nach Bindung (voller Agonist, partieller Agonist z. B. Buprenorphin, Antagonist ohne Eigenwirkung)',
      'Kompetitiver Antagonist (durch mehr Agonist verdrängbar, z. B. Naloxon) vs. nicht kompetitiv/irreversibel (z. B. ASS an COX-1, Phenoxybenzamin)',
      'Potenz (EC50, nötige Dosis) ≠ Wirksamkeit (Emax, maximal erreichbare Wirkung)',
      'Therapeutische Breite: Abstand zwischen wirksamer und toxischer Dosis; Toleranz/Tachyphylaxie z. B. bei Nitraten',
      'Ceiling-Effekt: ab einer bestimmten Dosis keine Wirkzunahme mehr, nur mehr NW – z. B. Nichtopioid-Analgetika, partielle Agonisten wie Buprenorphin (reine µ-Agonisten wie Morphin haben keinen)'
    ] },
    { h: 'Enge therapeutische Breite & besondere Gruppen', points: [
      'Spiegelkontrolle (Drug Monitoring) z. B. bei Digoxin/Digitoxin, Lithium, Theophyllin, Phenytoin, Aminoglykosiden, Vancomycin, Ciclosporin/Tacrolimus',
      'Ältere: weniger Muskelmasse (Kreatinin täuscht), mehr Fett, weniger Wasser; PRISCUS-2.0-Liste (z. B. lang wirksame Benzodiazepine, stark anticholinerge Mittel meiden)',
      'Schwangerschaft/Stillzeit: Beratung über Embryotox (Pharmakovigilanzzentrum Berlin)',
      'Niereninsuffizienz: Dosis oder Intervall anpassen; Leberinsuffizienz: Mittel mit hoher hepatischer Extraktion vorsichtig'
    ] },
    { h: 'Pharmakogenetik', points: [
      'CYP2D6-Schnellmetabolisierer: aus Codein entsteht zu viel Morphin → Atemdepression (Codein bei Kindern < 12 J. kontraindiziert)',
      'DPD-Mangel: lebensbedrohliche Toxizität von 5-Fluorouracil/Capecitabin → DPD-Testung vor Therapiebeginn',
      'TPMT-Mangel: Myelotoxizität durch Azathioprin/6-Mercaptopurin',
      'HLA-B*57:01: Hypersensitivität auf Abacavir → vorher testen'
    ] },
    { h: 'Arzneimittelrecht & Arzneimittelsicherheit', points: [
      'Zulassung nach AMG durch BfArM (bzw. Paul-Ehrlich-Institut für Impfstoffe, Blutprodukte) oder zentral über die EMA',
      'Klinische Prüfung Phase I (Gesunde, Verträglichkeit; Zytostatika nur an Patienten) – II (Dosisfindung) – III (Wirksamkeit an vielen Patienten, multizentrisch) – IV (nach Zulassung, seltene NW)',
      'Number needed to treat (NNT) = 1/absolute Risikoreduktion: Sterblichkeit 8 % → 5 % = ARR 3 % → NNT ≈ 33',
      'Unerwünschte Arzneimittelwirkungen (UAW) melden (Berufspflicht) an die Arzneimittelkommission der deutschen Ärzteschaft oder das BfArM',
      'Rote-Hand-Brief = Sicherheitsinformation des Herstellers in Abstimmung mit der Behörde; schwarzes Dreieck ▼ = zusätzliche Überwachung',
      'Off-Label-Use: Einsatz außerhalb der Zulassung – erlaubt, aber besondere Aufklärung und Dokumentation, Haftung beim Arzt'
    ] }
  ],
  updates: [
    { text: 'Das Lehrbuch nennt den Ceiling-Effekt „typisch bei Opioiden“. Das gilt nur für partielle Agonisten (Buprenorphin) und Mischagonisten; reine µ-Agonisten wie Morphin oder Fentanyl wirken dosisabhängig ohne Obergrenze (limitierend sind die NW). Typisch ist der Ceiling-Effekt bei Nichtopioid-Analgetika.', ref: 'Fachinformationen; S3-Leitlinie LONTS (AWMF 2020)' }
  ],
  flashcards: [
    { q: 'Was bedeutet LADME?', a: 'Liberation, Absorption, Distribution, Metabolisierung, Exkretion.' },
    { q: 'Was ist Bioverfügbarkeit?', a: 'Anteil einer Dosis, der unverändert den systemischen Kreislauf erreicht (i.v. = 100 %).' },
    { q: 'Nach wie vielen Halbwertszeiten ist der Steady State erreicht?', a: 'Nach etwa 4–5 Halbwertszeiten.' },
    { q: 'Was ist der First-Pass-Effekt?', a: 'Abbau eines oral aufgenommenen Wirkstoffs in Darmwand und Leber, bevor er den Kreislauf erreicht.' },
    { q: 'Drei starke CYP3A4-Induktoren?', a: 'Rifampicin, Carbamazepin, Johanniskraut (auch Phenytoin).' },
    { q: 'Drei CYP3A4-Hemmer?', a: 'Clarithromycin, Azol-Antimykotika (z. B. Itraconazol), Ritonavir; auch Grapefruitsaft, Verapamil.' },
    { q: 'Unterschied Potenz und Wirksamkeit?', a: 'Potenz = benötigte Dosis für halbmaximale Wirkung (EC50); Wirksamkeit = maximal erreichbarer Effekt (Emax).' },
    { q: 'Was ist ein partieller Agonist? Beispiel?', a: 'Bindet am Rezeptor, erreicht aber nicht die volle Wirkung; z. B. Buprenorphin am µ-Opioidrezeptor.' },
    { q: 'Welche Untersuchung vor 5-FU oder Capecitabin?', a: 'Testung auf Dihydropyrimidin-Dehydrogenase-(DPD-)Mangel.' },
    { q: 'Was ist der Ceiling-Effekt?', a: 'Ab einer bestimmten Dosis keine Wirkzunahme mehr, aber mehr Nebenwirkungen (z. B. Nichtopioid-Analgetika, Buprenorphin).' },
    { q: 'Wie berechnet man die NNT?', a: 'NNT = 1 / absolute Risikoreduktion (z. B. ARR 3 % → NNT ≈ 33).' },
    { q: 'Wohin melden Ärzte UAW?', a: 'An die Arzneimittelkommission der deutschen Ärzteschaft (AkdÄ) oder direkt an das BfArM.' }
  ],
  pruefung: [
    { q: 'Erklären Sie den Begriff Halbwertszeit und seine klinische Bedeutung.', a: 'Die Halbwertszeit ist die Zeit, in der die Plasmakonzentration eines Wirkstoffs auf die Hälfte abfällt. Sie bestimmt das Dosierungsintervall und die Zeit bis zum Steady State, der nach etwa vier bis fünf Halbwertszeiten erreicht ist. Bei sehr langer Halbwertszeit, etwa bei Amiodaron oder Digitoxin, gibt man deshalb eine Aufsättigungsdosis. Umgekehrt dauert es ebenso lange, bis ein Medikament nach dem Absetzen ausgewaschen ist, was zum Beispiel bei Phenprocoumon vor Operationen wichtig ist.' },
    { q: 'Ein Patient unter einem Medikament mit enger therapeutischer Breite erhält zusätzlich Clarithromycin. Worauf achten Sie?', a: 'Clarithromycin ist ein starker Hemmer von CYP3A4 und P-Glykoprotein und erhöht dadurch den Spiegel vieler Begleitmedikamente. Besonders gefährlich ist das bei Ciclosporin, Tacrolimus, Digoxin, Simvastatin und bei direkten oralen Antikoagulanzien, außerdem verlängert es die QT-Zeit. Ich prüfe deshalb vor der Verordnung die Interaktionen, wähle wenn möglich ein Alternativantibiotikum ohne Hemmung, zum Beispiel Azithromycin, oder passe die Dosis an und kontrolliere Spiegel, EKG und Nierenfunktion.' },
    { q: 'Was verstehen Sie unter Pharmakogenetik? Nennen Sie Beispiele.', a: 'Die Pharmakogenetik untersucht, wie genetische Unterschiede in Enzymen, Transportern oder Rezeptoren die Wirkung und Verträglichkeit von Arzneimitteln verändern. Ein klassisches Beispiel ist CYP2D6: Schnellmetabolisierer bilden aus Codein zu viel Morphin, deshalb ist Codein bei Kindern unter zwölf Jahren kontraindiziert. Vor einer Therapie mit 5-Fluorouracil oder Capecitabin muss ein DPD-Mangel ausgeschlossen werden, sonst drohen lebensbedrohliche Toxizitäten. Weitere Beispiele sind TPMT vor Azathioprin und HLA-B*57:01 vor Abacavir.' },
    { q: 'Was tun Sie, wenn Sie bei einem Patienten eine unerwartete Nebenwirkung beobachten?', a: 'Zuerst behandle ich den Patienten und entscheide, ob das Medikament abgesetzt oder reduziert werden muss. Dann dokumentiere ich die Nebenwirkung genau mit zeitlichem Zusammenhang, Dosis und Begleitmedikation. Als Arzt bin ich berufsrechtlich verpflichtet, unerwünschte Arzneimittelwirkungen an die Arzneimittelkommission der deutschen Ärzteschaft oder an das BfArM zu melden. Außerdem informiere ich den Patienten und vermerke eine relevante Unverträglichkeit im Allergiepass oder Arztbrief.' },
    { q: 'Was ist der First-Pass-Effekt und welche klinische Bedeutung hat er?', a: 'Der First-Pass-Effekt ist der Abbau eines oral aufgenommenen Wirkstoffs in Darmwand und Leber, bevor er den großen Kreislauf erreicht; er senkt die Bioverfügbarkeit. Bei Glyceroltrinitrat ist er so hoch, dass man es sublingual, transdermal oder intravenös gibt. Er kann aber auch erwünscht sein: Budesonid wird bei leichten Schüben chronisch-entzündlicher Darmerkrankungen oral oder rektal gegeben, wirkt lokal in der Schleimhaut und wird nach der Resorption zu etwa 90 % in der Leber abgebaut, sodass kaum systemische Steroidnebenwirkungen entstehen. Bei Leberzirrhose fällt der First-Pass-Effekt geringer aus, deshalb steigen dort die Spiegel solcher Mittel.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Kinetik 0. Ordnung trifft zu?', options: ['Pro Zeiteinheit wird ein konstanter Anteil eliminiert', 'Pro Zeiteinheit wird eine konstante Menge eliminiert, z. B. Ethanol', 'Sie gilt für die meisten Arzneimittel', 'Die Halbwertszeit ist dosisunabhängig'], answer: 1, explain: 'A beschreibt die Kinetik 1. Ordnung. B richtig: bei Sättigung der Enzyme (Ethanol, hoch dosiertes Phenytoin/ASS) wird eine konstante Menge pro Zeit abgebaut. C falsch, die meisten Mittel folgen der 1. Ordnung. D falsch, bei 0. Ordnung steigt die scheinbare Halbwertszeit mit der Dosis.' },
    { q: 'Welches Medikament ist ein Prodrug, das über CYP2C19 aktiviert wird?', options: ['Ticagrelor', 'Clopidogrel', 'Apixaban', 'Metoprolol'], answer: 1, explain: 'A falsch, Ticagrelor wirkt direkt. B richtig, Clopidogrel braucht CYP2C19 (schwächere Wirkung bei Langsam-Metabolisierern und unter Omeprazol). C falsch, Apixaban wirkt direkt. D falsch, Metoprolol wird über CYP2D6 abgebaut, nicht aktiviert.' }
  ]
});
