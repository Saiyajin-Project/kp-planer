STUDY_CONTENT.add({
  units: ['kurzdarm'],
  title: 'Kurzdarmsyndrom',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Klinische Ernährung in der Gastroenterologie (Teil 3) – Chronisches Darmversagen (DGEM, AWMF 073-026, 2014)',
    'S3-Leitlinie Heimenterale und heimparenterale Ernährung (DGEM, AWMF 073-021, 2024)',
    'ESPEN-Leitlinie Chronisches Darmversagen bei Erwachsenen (Update 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 364–365', 'Last Minute Pharmakologie S. 102'],
  summary: [
    { h: 'Definition & Ursachen', points: [
      'Darmversagen: Resorptionskapazität reicht nicht, um Flüssigkeits-, Elektrolyt- oder Nährstoffbedarf ohne intravenöse Zufuhr zu decken',
      'Kurzdarmsyndrom (KDS): Darmversagen nach Resektion; anatomisch meist Restdünndarm < 200 cm',
      'Ursachen Erwachsene: Mesenterialischämie, Morbus Crohn, Strahlenenteritis, Volvulus/Briden mit Nekrose, Trauma, Tumorchirurgie; Kinder: nekrotisierende Enterokolitis, Volvulus, Gastroschisis, Atresien',
      'Prognostisch entscheidend: Länge des Restdünndarms, Erhalt von Kolon und Ileozäkalklappe, Anteil Ileum'
    ] },
    { h: 'Anatomische Typen & Phasen', points: [
      'Typ I: endständiges Jejunostoma (ungünstigste Form, hohe Stomaverluste); Typ II: jejunokolische Anastomose; Typ III: jejunoileale Anastomose mit erhaltener Ileozäkalklappe und Kolon (günstigste Form)',
      'Hypersekretionsphase (erste Wochen): massive Verluste, Magensäure-Hypersekretion → parenterale Ernährung, PPI',
      'Adaptationsphase (ca. 1–2 Jahre): Zottenhypertrophie, Kolon übernimmt Wasser- und Energieresorption',
      'Stabilisationsphase: Endzustand; ggf. dauerhafte heimparenterale Ernährung'
    ] },
    { h: 'Klinik & Pathophysiologie', points: [
      'Wässrige Diarrhö/hoher Stoma-Output, Dehydratation, prärenales Nierenversagen, Hyponatriämie, Hypomagnesiämie, Hypokaliämie',
      'Gewichtsverlust, Mangelernährung, Steatorrhö, sekundäre Laktoseintoleranz, Meteorismus',
      'Ileumresektion < 100 cm: chologene (Gallensäure-)Diarrhö → Colestyramin; > 100 cm: Gallensäureverlust mit Fettmalabsorption → Fettreduktion/MCT-Fette, Colestyramin verschlechtert hier',
      'Terminales Ileum fehlt: Vitamin-B12-Mangel → lebenslang parenteral substituieren; Mangel an fettlöslichen Vitaminen (A, D, E, K), Zink, Eisen'
    ] },
    { h: 'Diagnostik & Monitoring', points: [
      'Bilanz (Ein- und Ausfuhr, Stoma-Output, Urinmenge > ca. 1 l/d anstreben), tägliches Gewicht',
      'Labor: Elektrolyte inkl. Magnesium, Glukose, Nieren- und Leberwerte, Blutbild, CRP; Spurenelemente und Vitamine regelmäßig; Urin-Natrium (< 20 mmol/l zeigt Natriummangel)',
      'Ambulant mindestens alle 3 Monate Labor, jährlich Knochendichte; Katheterkontrolle bei parenteraler Ernährung'
    ] },
    { h: 'Therapie', points: [
      'Ernährung: enterale Zufuhr so früh und viel wie möglich (Adaptationsreiz), häufige kleine Mahlzeiten, ergänzend oder komplett parenteral über getunnelten Katheter/Port',
      'Jejunostoma: hypotone Getränke begrenzen, stattdessen orale Rehydratationslösung mit hohem Natriumgehalt (≥ 90 mmol/l); mit erhaltenem Kolon: oxalatarme Kost, komplexe Kohlenhydrate',
      'Medikamente: PPI (v. a. Hypersekretionsphase), Loperamid vor den Mahlzeiten (oft höher dosiert), ggf. Opiumtinktur, Octreotid bei sehr hohem Output',
      'GLP-2-Analogon Teduglutid: Zottenhöhe und Kryptentiefe ↑, Darmdurchblutung ↑ → fördert Adaptation, senkt Bedarf an parenteraler Ernährung bei stabilem KDS mit PE-Abhängigkeit',
      'Chirurgie: Wiederanschluss stillgelegter Darmabschnitte (Kontinuität), darmverlängernde Verfahren (z. B. STEP), Dünndarmtransplantation bei lebensbedrohlichen Komplikationen der parenteralen Ernährung'
    ] },
    { h: 'Komplikationen', points: [
      'Katheterinfektionen/-sepsis und Katheterthrombosen (häufigste Komplikationen der parenteralen Ernährung)',
      'Darmversagen-assoziierte Lebererkrankung (IFALD) bis Zirrhose',
      'Cholelithiasis; Nephrolithiasis (Kalziumoxalat bei erhaltenem Kolon: enterische Hyperoxalurie)',
      'D-Laktatazidose (bei erhaltenem Kolon nach Kohlenhydratlast): Verwirrtheit, Ataxie, Anionenlücke',
      'Bakterielle Fehlbesiedlung, metabolische Knochenerkrankung/Osteoporose, Gerinnungsstörungen (Vitamin-K-Mangel)'
    ] }
  ],
  updates: [
    { text: 'Teduglutid (GLP-2-Analogon) ist bei Erwachsenen mit stabilem, PE-abhängigem Kurzdarmsyndrom zugelassen und in den Leitlinien als Option genannt.', ref: 'ESPEN 2023' },
    { text: 'Loperamid wird beim Kurzdarmsyndrom häufig über die übliche Tageshöchstdosis hinaus eingesetzt (schnelle Passage, Resorption vermindert); Begrenzung auf 4 Wochen gilt nicht – Dosis individuell nach Output.', ref: 'ESPEN 2023' }
  ],
  notes: {
    'Darmversagen': 'Der Darm nimmt so wenig auf, dass der Patient ohne Infusionen austrocknet oder verhungert. Es geht um die Funktion, nicht nur um die Länge.',
    'Briden': 'Narbenstränge im Bauch nach Operation oder Entzündung. Sie können Darm und Gefäße abschnüren; stirbt dabei viel Darm ab, muss er entfernt werden.',
    'nekrotisierende Enterokolitis': 'Schwere Darmentzündung mit absterbender Darmwand, vor allem bei Frühgeborenen. Muss viel Darm entfernt werden, bleibt ein Kurzdarm.',
    'Gastroschisis': 'Angeborene Lücke in der Bauchwand neben dem Nabel. Darm liegt ohne Hülle außerhalb des Bauches und kann geschädigt sein.',
    'Ileozäkalklappe': 'Ventil zwischen Dünn- und Dickdarm. Sie bremst den Speisebrei und hält Dickdarmbakterien zurück. Ohne sie gibt es mehr Durchfall und Fehlbesiedlung.',
    'endständiges Jejunostoma': 'Der obere Dünndarm endet direkt in der Bauchhaut. Ileum und Dickdarm fehlen zur Wasseraufnahme. Der Patient kann täglich mehrere Liter verlieren.',
    'Hypersekretionsphase': 'Die ersten Wochen nach der Operation. Der Magen bildet zu viel Säure, weil hemmende Darmhormone fehlen. Das verstärkt Durchfall und stört die Verdauungsenzyme, darum gibt man Säureblocker.',
    'Adaptationsphase': 'Der verbliebene Darm passt sich an: Zotten werden länger und nehmen mehr auf. Dafür braucht er Nahrung im Darm, darum früh enteral ernähren.',
    'Zottenhypertrophie': 'Die Darmzotten werden höher. Dadurch wächst die Oberfläche, und es wird mehr aufgenommen.',
    'heimparenterale Ernährung': 'Der Patient bekommt Nährlösung zu Hause über einen Venenkatheter, meist nachts. Pflege und Angehörige müssen streng keimfrei arbeiten.',
    'prärenales Nierenversagen': 'Die Niere bekommt zu wenig Blut, weil Flüssigkeit fehlt. Zeichen sind wenig konzentrierter Urin und steigendes Kreatinin. Behandlung: Volumen geben und Verluste ersetzen.',
    'Steatorrhö': 'Fettstuhl: glänzend, voluminös, übel riechend, klebt an der Toilette. Fett wird nicht aufgenommen, und mit ihm gehen fettlösliche Vitamine verloren.',
    'Colestyramin': 'Pulver, das Gallensäuren im Darm bindet. Es hilft, wenn zu viele Gallensäuren in den Dickdarm kommen. Fehlen Gallensäuren schon, stört es die Fettaufnahme noch mehr. Andere Medikamente zeitversetzt einnehmen.',
    'Urin-Natrium (< 20 mmol/l zeigt Natriummangel)': 'Bei Natriummangel hält die Niere jedes Natrium zurück, im Urin ist kaum noch welches. Der Blutwert kann dabei noch normal sein.',
    'getunnelten Katheter/Port': 'Zentraler Venenzugang für lange Zeit. Er läuft ein Stück unter der Haut (oder liegt als Kammer ganz darunter), damit Keime schwerer in das Blut gelangen.',
    'hypotone Getränke begrenzen': 'Wasser, Tee oder Kaffee enthalten kaum Salz. Im kurzen Darm strömt dann Natrium in den Darm und zieht Wasser mit: Je mehr der Patient davon trinkt, desto mehr verliert er.',
    'orale Rehydratationslösung': 'Getränk mit Salz und Zucker im richtigen Verhältnis. Glukose nimmt Natrium mit in die Darmzelle, Wasser folgt nach.',
    'oxalatarme Kost': 'Wenig Spinat, Rhabarber, Rote Bete, Nüsse und Kakao. Das senkt die Gefahr von Kalziumoxalat-Nierensteinen.',
    'Teduglutid': 'Wirkstoff, der wie das Darmhormon GLP-2 das Wachstum der Darmschleimhaut fördert. Bei aktivem Darmkrebs verboten; vorher und im Verlauf auf Polypen prüfen.',
    'enterische Hyperoxalurie': 'Zu viel Oxalat im Urin wegen einer Darmkrankheit. Nicht aufgenommenes Fett bindet Kalzium, dadurch bleibt Oxalat frei, geht im Dickdarm ins Blut und bildet in der Niere Steine.',
    'D-Laktatazidose': 'Dickdarmbakterien machen aus viel Zucker D-Laktat. Der Körper baut es langsam ab, der Patient wirkt betrunken. Das normale Laktat (L-Laktat) ist dabei oft unauffällig. Behandlung: Kohlenhydrate stoppen, eventuell Antibiotika.',
    'Chologene Diarrhö': 'Durchfall durch Gallensäuren, die in den Dickdarm gelangen und dort Wasser anziehen.',
    'GLP-2': 'Glucagon-like Peptide 2: Darmhormon, das Schleimhautwachstum und Durchblutung fördert. (Nicht verwechseln mit GLP-1, das Blutzucker und Appetit senkt.)',
    'IFALD': 'Intestinal Failure-Associated Liver Disease: Leberschaden bei Darmversagen und langer Ernährung über die Vene. Leberwerte regelmäßig prüfen und so viel wie möglich über den Darm ernähren.',
    'KDS': 'Kurzdarmsyndrom: Nach Entfernung von viel Dünndarm reicht die Aufnahmefläche nicht mehr.',
    'MCT': 'Mittelkettige Fettsäuren (Medium-Chain Triglycerides). Sie werden fast ohne Gallensäuren aufgenommen und liefern so Energie, wenn normales Fett nicht verdaut wird.',
    'PE': 'Hier: parenterale Ernährung, also Nährstoffe direkt in die Vene. (Achtung: In anderem Zusammenhang bedeutet PE Probeexzision oder Lungenembolie.)',
    'STEP': 'Serial Transverse Enteroplasty: Der erweiterte Dünndarm wird abwechselnd von beiden Seiten eingeschnitten und geklammert. Er wird dadurch schmaler und länger.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber. Er steigt erst nach etwa 12–24 Stunden deutlich an. Ein normaler Wert ganz am Anfang schließt eine Entzündung darum nicht aus.',
    'PPI': 'Protonenpumpeninhibitor (z. B. Pantoprazol): hemmt die Säurebildung im Magen. Man nimmt ihn etwa 30–60 Minuten vor dem Essen, weil er nur aktive Säurepumpen blockiert.'
  },
  flashcards: [
    { q: 'Ab welcher Restdünndarmlänge spricht man anatomisch vom Kurzdarmsyndrom?', a: 'Restdünndarm < 200 cm.' },
    { q: 'Welcher anatomische Typ des Kurzdarmsyndroms hat die schlechteste Prognose?', a: 'Typ I – endständiges Jejunostoma ohne Kolon.' },
    { q: 'Welches Vitamin fehlt nach Resektion des terminalen Ileums?', a: 'Vitamin B12 (lebenslang parenteral substituieren).' },
    { q: 'Ileumresektion < 100 cm – welche Diarrhö und Therapie?', a: 'Chologene Diarrhö (Gallensäuren im Kolon) → Colestyramin.' },
    { q: 'Warum entstehen Oxalatsteine beim Kurzdarm mit erhaltenem Kolon?', a: 'Fettsäuren binden Kalzium, freies Oxalat wird im Kolon vermehrt resorbiert (enterische Hyperoxalurie).' },
    { q: 'Welche Trinklösung bei Jejunostoma?', a: 'Orale Rehydratationslösung mit hohem Natrium (≥ 90 mmol/l); hypotone Getränke begrenzen.' },
    { q: 'Welches Medikament fördert die Darmadaptation?', a: 'Teduglutid (GLP-2-Analogon).' },
    { q: 'Häufigste Komplikation der heimparenteralen Ernährung?', a: 'Katheterinfektion/Kathetersepsis.' },
    { q: 'Was ist IFALD?', a: 'Darmversagen-assoziierte Lebererkrankung (Steatose, Cholestase bis Zirrhose).' }
  ],
  pruefung: [
    { q: 'Ein Patient hat nach Mesenterialinfarkt noch 80 cm Jejunum mit endständigem Stoma. Was erwarten Sie und wie behandeln Sie?', a: 'Es handelt sich um ein Kurzdarmsyndrom Typ I mit hohem Risiko für Dehydratation, Elektrolytverlust und Mangelernährung. Ich bilanziere Ein- und Ausfuhr, wiege täglich und kontrolliere Elektrolyte inklusive Magnesium sowie die Nierenwerte. Initial ist parenterale Ernährung nötig, dazu PPI gegen die Hypersekretion und Loperamid zur Verlangsamung der Passage. Oral begrenze ich hypotone Getränke und gebe stattdessen eine natriumreiche Rehydratationslösung, enterale Kost so früh wie möglich. Langfristig kommen heimparenterale Ernährung, Teduglutid und ein späterer Wiederanschluss erhaltener Darmabschnitte infrage.' },
    { q: 'Welche Mangelzustände erwarten Sie nach Resektion des terminalen Ileums?', a: 'Im terminalen Ileum werden Vitamin B12 und Gallensäuren resorbiert. Daher entsteht ein B12-Mangel mit makrozytärer Anämie und neurologischen Störungen, der lebenslang parenteral substituiert wird. Der Gallensäureverlust führt bei kurzer Resektion zur chologenen Diarrhö, bei langer Resektion zur Fettmalabsorption mit Mangel an Vitamin A, D, E und K. Folgen sind außerdem Gallen- und Oxalatnierensteine.' },
    { q: 'Welche Komplikationen der langfristigen parenteralen Ernährung kennen Sie?', a: 'Am häufigsten sind Katheterinfektionen bis zur Sepsis und Katheterthrombosen, deshalb ist eine strikt aseptische Handhabung entscheidend. Hinzu kommt die darmversagen-assoziierte Lebererkrankung mit Steatose und Cholestase bis zur Zirrhose. Weitere Probleme sind Gallensteine, metabolische Knochenerkrankung und Störungen von Elektrolyten und Glukose. Bei wiederholten lebensbedrohlichen Komplikationen wird eine Dünndarmtransplantation erwogen.' }
  ],
  mcqs: [
    { q: 'Patient mit Kurzdarm und erhaltenem Kolon wird nach kohlenhydratreicher Mahlzeit verwirrt und ataktisch, Anionenlücke erhöht. Ursache?', options: ['Hypoglykämie', 'D-Laktatazidose', 'Wernicke-Enzephalopathie', 'Hyperkaliämie', 'Hepatische Enzephalopathie durch Zirrhose'], answer: 1, explain: 'B richtig: bakterielle Fermentation von Kohlenhydraten im Kolon bildet D-Laktat. A, D ohne Anionenlücke-Azidose; C durch Thiaminmangel, nicht an Mahlzeit gebunden; E unwahrscheinlich ohne Lebervorgeschichte.' }
  ]
});
