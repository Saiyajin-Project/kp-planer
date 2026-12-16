STUDY_CONTENT.add({
  units: ['icb'],
  title: 'Intrazerebrale Blutung',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'S2k-Leitlinie Behandlung von spontanen intrazerebralen Blutungen (DGN, AWMF 030-002, 2021)',
    'ESO-Leitlinie Management der spontanen intrazerebralen Blutung (ESO 2014)',
    'Querschnitts-Leitlinien Therapie mit Blutkomponenten und Plasmaderivaten (Bundesärztekammer 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 252–254', '444 S. 610–612', 'Lehrbuch KP Medizin S. 66, 251'],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Blutung in das Hirnparenchym (ggf. mit Ventrikeleinbruch); 10–15 % aller Schlaganfälle, hohe Letalität (30-Tage-Letalität ca. 40 %)',
      'Hypertensive Mikroangiopathie (häufigste): tiefe Blutung „loco typico“ in Stammganglien/Putamen, Thalamus, Pons, Kleinhirn',
      'Zerebrale Amyloidangiopathie: lobäre (kortexnahe) Blutungen beim älteren Menschen, Mikroblutungen/kortikale Siderose im MRT',
      'Weitere: Antikoagulation/Plättchenhemmer, Gerinnungsstörung, Gefäßmalformation (AVM, Kavernom, durale Fistel, Aneurysma), Tumor, hämorrhagische Transformation eines Infarkts, Sinusvenenthrombose, Kokain/Amphetamine, Vaskulitis'
    ] },
    { h: 'Klinik', points: [
      'Plötzliches fokales Defizit wie beim Infarkt, häufiger mit Kopfschmerz, Erbrechen, Vigilanzminderung und frühen epileptischen Anfällen',
      'Stammganglien/Capsula interna: kontralaterale Hemiparese, Aphasie, Blickdeviation; Thalamus: Sensibilitätsstörung, Vigilanzminderung, Blickparese',
      'Kleinhirn: Erbrechen, Schwindel, Ataxie, Nystagmus – Gefahr der Hirnstammkompression und des Verschlusshydrozephalus',
      'Pons: Koma, Tetraparese, Miosis; Frühverschlechterung durch Hämatomwachstum in den ersten Stunden',
      'Klinisch nicht sicher von der Ischämie zu unterscheiden → Bildgebung entscheidet'
    ] },
    { h: 'Diagnostik', points: [
      'Nativ-CT: akute Blutung hyperdens, Ventrikeleinbruch, Mittellinienverlagerung; CT-Angiographie: Gefäßursache, „Spot Sign“ (Kontrastmittelaustritt = Risiko für Hämatomwachstum)',
      'MRT (mit Blutungssequenz/SWI, KM): Amyloidangiopathie, Kavernom, Tumor; DSA bei Verdacht auf AVM/Aneurysma (jüngere Patienten, atypische Lage, SAB-Anteil)',
      'Labor: BB/Thrombozyten, INR, aPTT, ggf. Anti-Xa- bzw. DOAK-Spiegel, Fibrinogen, Kreatinin, BZ; Medikamentenanamnese',
      'Prognose-Score: ICH-Score (GCS, Volumen ≥ 30 ml, Ventrikeleinbruch, infratentoriell, Alter ≥ 80)'
    ] },
    { h: 'Akuttherapie', points: [
      'Stroke Unit oder Intensivstation; Intubation bei Vigilanzminderung/fehlenden Schutzreflexen',
      'Frühe Blutdrucksenkung: systolisch < 140 mmHg (nicht unter ca. 110 mmHg, Abfall nicht zu abrupt) mit Urapidil i.v. (z. B. 10–25 mg Bolus, dann Perfusor) oder Clonidin; keine Nitrate (steigern den Hirndruck)',
      'Normoglykämie, Normothermie, Analgesie (Paracetamol, Piritramid), keine prophylaktischen Antiepileptika, keine Glucocorticoide',
      'Thromboseprophylaxe: intermittierende pneumatische Kompression ab Tag 1, NMH nach 24–48 h bei stabilem Hämatom'
    ] },
    { h: 'Antagonisierung der Gerinnung', points: [
      'Vitamin-K-Antagonist: PPSB (Prothrombinkomplex, ca. 25–50 IE/kg) + Vitamin K 10 mg i.v.; Ziel-INR < 1,3; PPSB ist FFP überlegen (schneller, kein Volumen)',
      'Dabigatran: Idarucizumab 5 g i.v.',
      'Faktor-Xa-Hemmer (Apixaban, Rivaroxaban, Edoxaban): Andexanet alfa oder PPSB (ca. 50 IE/kg)',
      'Unfraktioniertes Heparin: Protamin',
      'Thrombozytenaggregationshemmer: keine Thrombozytentransfusion (Nachteil in Studien), außer vor einer Operation'
    ] },
    { h: 'Hirndruck & Operation', points: [
      'Hirndruck (ICP > 20 mmHg): Oberkörper 30°, Analgosedierung, Osmotherapie (Mannitol, hypertone NaCl-Lösung), kurzfristig Hyperventilation (pCO₂ 30–35 mmHg)',
      'Ventrikeleinbruch mit Verschlusshydrozephalus: externe Ventrikeldrainage, ggf. später VP-Shunt',
      'Kleinhirnblutung > ca. 3 cm oder mit Hirnstammkompression/Hydrozephalus: rasch operieren',
      'Supratentorielle Blutung: Einzelfallentscheidung (z. B. oberflächennahe lobäre Blutung mit Verschlechterung); minimal-invasive Ausräumung in Studien vorteilhaft; Thalamus- und Hirnstammblutungen werden nicht operiert'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Hämatomwachstum (v. a. erste 6–24 h), Ventrikeltamponade, Hydrozephalus, Hirnödem, Anfälle (ca. 10 %), Aspirationspneumonie, kardiale Komplikationen',
      'Wiederaufnahme der Antikoagulation bei Vorhofflimmern: interdisziplinäre Einzelfallentscheidung, meist nach einigen Wochen; Alternative Vorhofohrverschluss',
      'Prüfungsfalle: Nitrate und rFVIIa bei spontaner ICB nicht geben; Blutdruck hier im Gegensatz zum Infarkt früh senken'
    ] }
  ],

  updates: [
    { text: 'Notiz aus Amboss: Mannitol-Schema über 7 Tage und Glycerin – heute keine feste Schemata; Osmotherapie nur bei Hirndruckzeichen, kurzzeitig, mit Osmolalitätskontrolle.', ref: 'DGN 2021' },
    { text: 'Bei ICB unter Thrombozytenaggregationshemmern keine routinemäßige Thrombozytentransfusion (schlechteres Outcome in Studien).', ref: 'DGN 2021; ESO 2014' },
    { text: 'Ziel-INR nach Antagonisierung < 1,3 (Amboss nennt ≤ 1,2); entscheidend ist die schnelle Normalisierung mit PPSB statt FFP.', ref: 'DGN 2021; BÄK 2020' }
  ],

  flashcards: [
    { q: 'Häufigste Ursache der ICB?', a: 'Arterielle Hypertonie (hypertensive Mikroangiopathie).' },
    { q: 'Typische Lage der hypertensiven Blutung?', a: 'Stammganglien/Putamen („loco typico“), Thalamus, Pons, Kleinhirn.' },
    { q: 'Typische Lage bei Amyloidangiopathie?', a: 'Lobär, kortexnah, beim älteren Menschen.' },
    { q: 'Blutdruckziel bei akuter ICB?', a: 'Systolisch < 140 mmHg (frühzeitig, aber nicht zu abrupt).' },
    { q: 'Welches Antihypertensivum ist bei ICB zu vermeiden?', a: 'Nitrate (Vasodilatation → Hirndruck ↑).' },
    { q: 'Antagonisierung von Phenprocoumon bei ICB?', a: 'PPSB + Vitamin K 10 mg i.v., Ziel-INR < 1,3.' },
    { q: 'Antidot für Dabigatran?', a: 'Idarucizumab 5 g i.v.' },
    { q: 'Welche ICB wird dringend operiert?', a: 'Raumfordernde Kleinhirnblutung (> 3 cm, Hirnstammkompression, Hydrozephalus).' },
    { q: 'Was bedeutet das „Spot Sign“ in der CT-Angiographie?', a: 'Kontrastmittelaustritt im Hämatom → hohes Risiko für Hämatomwachstum.' },
    { q: 'Therapie des Verschlusshydrozephalus nach Ventrikeleinbruch?', a: 'Externe Ventrikeldrainage.' }
  ],

  pruefung: [
    { q: 'Ein 72-jähriger Patient unter Apixaban mit plötzlicher Hemiparese, RR 210/115 mmHg. Das CT zeigt eine Stammganglienblutung. Wie gehen Sie vor?', a: 'Es handelt sich um eine intrazerebrale Blutung unter Faktor-Xa-Hemmer. Ich nehme den Patienten auf die Stroke Unit oder Intensivstation, sichere die Atemwege bei Vigilanzminderung und setze das Apixaban ab. Ich senke den Blutdruck frühzeitig mit Urapidil auf systolisch unter 140 mmHg, aber nicht abrupt. Die Gerinnung antagonisiere ich mit Andexanet alfa oder alternativ PPSB, nachdem ich die letzte Einnahme erfragt habe. Mit einer CT-Kontrolle prüfe ich das Hämatomwachstum, und bei Hydrozephalus oder Verschlechterung ziehe ich die Neurochirurgie hinzu.' },
    { q: 'Wie unterscheiden Sie eine hypertensive Blutung von einer Amyloidangiopathie-Blutung?', a: 'Die hypertensive Blutung liegt typischerweise tief, also in den Stammganglien, im Thalamus, in der Pons oder im Kleinhirn, und tritt bei langjähriger Hypertonie auf. Die Amyloidangiopathie verursacht lobäre, kortexnahe Blutungen bei älteren Menschen, oft rezidivierend. Im MRT mit blutungssensitiven Sequenzen finden sich bei der Amyloidangiopathie zusätzlich kortikale Mikroblutungen und eine kortikale Siderose. Das ist wichtig für die Frage, ob später wieder antikoaguliert werden kann.' },
    { q: 'Welche Indikationen zur Operation einer ICB kennen Sie?', a: 'Die Operation ist eine Einzelfallentscheidung. Eindeutig ist sie bei einer raumfordernden Kleinhirnblutung mit Kompression des Hirnstamms oder des vierten Ventrikels und bei Verschlusshydrozephalus, hier ist eine Ventrikeldrainage beziehungsweise Hämatomausräumung nötig. Bei supratentoriellen, oberflächennahen Blutungen mit klinischer Verschlechterung kann eine Ausräumung erwogen werden, minimal-invasive Verfahren sind in Studien vielversprechend. Thalamus- und Hirnstammblutungen sowie ausgedehnte Blutungen mit infauster Prognose werden nicht operiert.' }
  ],

  mcqs: [
    { q: 'Welche Maßnahme ist bei spontaner ICB unter ASS empfohlen?', options: ['Thrombozytentransfusion', 'Rekombinanter Faktor VIIa', 'Blutdrucksenkung auf systolisch < 140 mmHg', 'Dexamethason zur Ödemtherapie'], answer: 2, explain: 'C richtig: frühe RR-Senkung ist Standard. A falsch: Plättchentransfusion verschlechterte in Studien das Outcome. B falsch: rFVIIa wird bei spontaner ICB nicht empfohlen. D falsch: Glucocorticoide sind bei ICB nicht wirksam und erhöhen Komplikationen.' }
  ]
});
