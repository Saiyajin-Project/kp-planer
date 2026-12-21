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

  notes: {
    'Hirnparenchym': 'Das eigentliche Hirngewebe aus Nervenzellen und Fasern, im Gegensatz zu Hirnhäuten und Liquorräumen.',
    'Ventrikeleinbruch': 'Das Blut bricht in die Hirnkammern durch. Es kann den Abfluss des Nervenwassers verstopfen, dann steigt der Hirndruck. Verschlechtert die Prognose.',
    'Hypertensive Mikroangiopathie': 'Jahrelanger Bluthochdruck macht die kleinen tiefen Hirnarterien brüchig, bis eine reißt. Darum ist gute Blutdruckeinstellung die beste Vorbeugung.',
    'loco typico': 'Lateinisch „am typischen Ort“. Gemeint sind Stammganglien, Thalamus, Brücke und Kleinhirn. Liegt die Blutung woanders, sucht man eine andere Ursache.',
    'Zerebrale Amyloidangiopathie': 'Eiweiß (Amyloid) lagert sich im Alter in die Wände der Gefäße nahe der Hirnrinde ein und macht sie brüchig. Blutungen kommen oft wieder, darum ist man mit Blutverdünnern vorsichtig.',
    'lobäre (kortexnahe)': 'In einem Hirnlappen, nahe an der Hirnrinde. Diese Lage spricht bei Älteren für Amyloidangiopathie, bei Jüngeren für eine Gefäßfehlbildung.',
    'Kavernom': 'Knäuel aus erweiterten, dünnwandigen kleinen Gefäßen, wie eine Himbeere. Im MRT gut zu sehen, in der Angiographie oft unsichtbar. Blutet manchmal, kann Anfälle auslösen.',
    'durale Fistel': 'Krankhafte Kurzschlussverbindung zwischen Arterien und Venen in der harten Hirnhaut. Manche Patienten hören ein pulsierendes Ohrgeräusch.',
    'Verschlusshydrozephalus': 'Blut oder Schwellung verstopft den Liquorabfluss, die Hirnkammern dehnen sich aus. Lebensgefahr in Stunden, Hilfe bringt ein Schlauch in die Hirnkammer.',
    'Miosis': 'Enge Pupillen. Bei einer Blutung in der Brücke sind sie stecknadelkopfklein, weil die Sympathikusbahn unterbrochen ist. Dasselbe Bild macht eine Opioidvergiftung.',
    'Hämatomwachstum': 'In den ersten Stunden blutet es oft weiter, und jeder Milliliter verschlechtert die Prognose. Darum so früh Blutdruck senken und Gerinnung normalisieren.',
    'hyperdens': 'Heller als das normale Gewebe im CT. Frisches Blut ist hyperdens, ein Infarkt nach Stunden hypodens (dunkler).',
    'Spot Sign': 'Kleiner heller Punkt im Hämatom in der CT-Angiographie. Dort tritt gerade Kontrastmittel aus, die Blutung ist also noch aktiv.',
    'infratentoriell': 'Unterhalb des Kleinhirnzelts, also in Kleinhirn oder Hirnstamm. Dort ist wenig Platz, schon kleine Blutungen sind gefährlich.',
    'Supratentorielle': 'Oberhalb des Kleinhirnzelts, also im Großhirn. Hier ist mehr Platz, eine Operation bringt nur in ausgewählten Fällen einen Vorteil.',
    'nicht unter ca. 110 mmHg, Abfall nicht zu abrupt': 'Zu starke Senkung schadet der Durchblutung von Gehirn und Nieren. Darum in der ersten Stunde ruhig und kontrolliert senken, mit engmaschiger Messung.',
    'Urapidil': 'Blutdrucksenker als Spritze, der die Gefäße im Körper weitet, ohne den Hirndruck zu erhöhen. In deutschen Notaufnahmen das Standardmittel in dieser Situation.',
    'Perfusor': 'Spritzenpumpe, die ein Medikament langsam und genau über Stunden in die Vene gibt. Name eines Geräts, auf Station das übliche Wort: „Urapidil läuft über Perfusor.“',
    'steigern den Hirndruck': 'Nitrate weiten auch die Hirngefäße. Mehr Blut im starren Schädel heißt höherer Druck. Deshalb sind sie hier ungeeignet.',
    'intermittierende pneumatische Kompression': 'Manschetten an den Beinen pumpen sich abwechselnd auf und leeren die Venen. Beugt Thrombosen vor, ohne die Blutung zu verstärken.',
    'Antagonisierung': 'Die Wirkung eines Gerinnungshemmers wird mit einem Gegenmittel aufgehoben. Bei einer Hirnblutung zählt jede Minute, darum nicht erst auf alle Laborwerte warten.',
    'Idarucizumab': 'Antikörperstück, das Dabigatran im Blut bindet und in Minuten unwirksam macht. Wirkt nur gegen Dabigatran, nicht gegen Apixaban oder Rivaroxaban.',
    'Andexanet alfa': 'Eine Art „Köder“: Es sieht aus wie der Gerinnungsfaktor Xa und fängt die Hemmer ab. Teuer, nicht überall vorhanden und mit Thromboserisiko verbunden, darum oft PPSB.',
    'Protamin': 'Gegenmittel zu Heparin, das es im Blut bindet. Wirkt voll bei unfraktioniertem, nur teilweise bei niedermolekularem Heparin.',
    'keine Thrombozytentransfusion': 'Klingt logisch, war in einer Studie bei Hirnblutung unter Plättchenhemmern aber schädlich. Nur wenn direkt operiert wird, erwägt man sie.',
    'Vorhofohrverschluss': 'Ein Schirmchen verschließt über einen Katheter die Aussackung am linken Vorhof, in der sich bei Vorhofflimmern Gerinnsel bilden. Eine Möglichkeit, wenn dauerhafte Blutverdünnung zu gefährlich ist.',
    'AVM': 'Arteriovenöse Malformation: angeborenes Gefäßknäuel, in dem Arterien ohne Kapillaren direkt in Venen übergehen. Der hohe Druck kann die Venen reißen lassen. Typische Ursache bei jungen Patienten.',
    'DSA': 'Digitale Subtraktionsangiographie: Kontrastmittel über einen Katheter direkt in die Hirnarterien, der Computer blendet den Knochen aus. Genaueste Gefäßdarstellung, aber mit kleinem Schlaganfallrisiko.',
    'FFP': 'Fresh Frozen Plasma, gefrorenes Frischplasma mit allen Gerinnungsfaktoren. Muss aufgetaut werden und braucht viel Volumen, darum hier schlechter als PPSB.',
    'ICH': 'Intracerebral Hemorrhage, englisch für intrazerebrale Blutung. Der ICH-Score (0–6 Punkte) schätzt die Sterblichkeit, darf aber nicht allein über einen Therapieabbruch entscheiden.',
    'IE': 'Internationale Einheit: Maß für die Wirkung statt für das Gewicht, zum Beispiel bei Gerinnungsfaktoren, Heparin und Insulin. Im Klinikalltag nie mit Milligramm verwechseln.',
    'hypertone NaCl-Lösung': 'Kochsalzlösung mit mehr Salz als im Blut. Sie zieht Wasser aus dem geschwollenen Gehirn in die Gefäße. Natrium regelmäßig kontrollieren.',
    'PPSB': 'Konzentrat der Gerinnungsfaktoren II, VII, IX und X. Genau diese fehlen unter Phenprocoumon. Wirkt in Minuten, das Vitamin K hält den Effekt danach aufrecht.',
    'SWI': 'Suszeptibilitätsgewichtetes MRT: sehr empfindlich für Eisen aus altem und neuem Blut. Zeigt auch winzige frühere Blutungen als schwarze Punkte.',
    'Rekombinanter Faktor VIIa': 'Künstlich hergestellter Gerinnungsfaktor 7a. Bremst zwar das Wachstum der Blutung, verbesserte in Studien aber nicht das Ergebnis und verursachte Gerinnsel. Darum keine Empfehlung.',
    'Ziel-INR': 'Der Gerinnungswert, den man erreichen will. Hier unter 1,3, also fast normal (normal etwa 1), damit die Blutung nicht weiterwächst. Kurz nach der Gabe und nach einigen Stunden erneut messen.',
    'VP-Shunt': 'Ventrikulo-peritonealer Shunt: dauerhafter Schlauch unter der Haut von der Hirnkammer in die Bauchhöhle, wenn der Liquor langfristig nicht abfließt.',
    'pCO₂': 'Kohlendioxid-Druck im Blut, normal 35–45 mmHg. Tiefer CO₂-Wert verengt die Hirngefäße und senkt kurz den Druck, vermindert aber auch die Durchblutung. Nur zur Überbrückung.',
    'rFVIIa': 'Rekombinanter aktivierter Faktor VII (Gerinnungsfaktor aus dem Labor). Bei spontaner Hirnblutung ohne Nutzen und mit Thromboserisiko, deshalb nicht geben.',
    'ASS': 'Acetylsalicylsäure (Aspirin). Niedrig dosiert (100 mg/Tag) hemmt sie die Blutplättchen und beugt Gerinnseln vor, hoch dosiert (500–1000 mg) wirkt sie gegen Schmerzen und Fieber.',
    'BB': 'Blutbild: Zahl der roten und weißen Blutzellen und der Blutplättchen. Zeigt zum Beispiel Blutarmut, Entzündung oder zu wenige Thrombozyten (Blutungsgefahr).',
    'BZ': 'Blutzucker. Am Bett in Sekunden mit einem Tropfen Blut messbar. Bei jeder akuten neurologischen Störung zuerst messen, weil eine Unterzuckerung fast alles nachahmen kann und sofort behandelbar ist.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder. Am Kopf dauert sie nur Minuten und zeigt frisches Blut sofort (hell). Darum ist sie im neurologischen Notfall meist das erste Bild.',
    'DOAK': 'Direkte orale Antikoagulanzien (Apixaban, Rivaroxaban, Edoxaban, Dabigatran): Gerinnungshemmer als Tablette mit fester Dosis. Der INR-Wert zeigt ihre Wirkung nicht zuverlässig, darum immer nach der letzten Einnahme fragen.',
    'GCS': 'Glasgow Coma Scale: Punkteskala für die Wachheit, 3 (tief bewusstlos) bis 15 (wach). Man addiert Augenöffnen, Sprechen und Bewegung. Bei 8 oder weniger sind die Schutzreflexe unsicher.',
    'ICB': 'Intrazerebrale Blutung: Blutung direkt in das Hirngewebe, meist durch langjährigen Bluthochdruck. Sieht klinisch wie ein Infarkt aus, nur das CT trennt beide sicher.',
    'ICP': 'Intracranial Pressure, Druck im Schädelinneren (Hirndruck). Normal etwa 5–15 mmHg, ab etwa 20–22 mmHg wird behandelt.',
    'INR': 'International Normalized Ratio: standardisierter Gerinnungswert. Normal etwa 1, unter Phenprocoumon (Marcumar) meist Ziel 2–3. Je höher, desto langsamer gerinnt das Blut.',
    'KM': 'Kontrastmittel: wird in die Vene gespritzt und macht Gefäße oder entzündetes Gewebe sichtbar. Vorher nach Allergie und Nierenfunktion fragen.',
    'MRT': 'Magnetresonanztomographie: Schichtbilder mit Magnetfeld, ohne Röntgenstrahlen. Zeigt Hirngewebe viel genauer als das CT, dauert aber länger. Vorher nach Herzschrittmacher und Metall im Körper fragen.',
    'NMH': 'Niedermolekulares Heparin (z. B. Enoxaparin): Gerinnungshemmer als Spritze unter die Haut. Niedrig dosiert zur Vorbeugung, hoch und nach Gewicht dosiert zur Behandlung einer Thrombose. Vorsicht bei Nierenschwäche.',
    'SAB': 'Subarachnoidalblutung: Blutung in den Raum mit Nervenwasser um das Gehirn, meist durch ein geplatztes Aneurysma. Leitsymptom ist der schlagartige Vernichtungskopfschmerz.',
    'aPTT': 'Aktivierte partielle Thromboplastinzeit: Gerinnungstest, mit dem man vor allem unfraktioniertes Heparin steuert. Verlängert heißt: Das Blut gerinnt langsamer.'
  },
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
