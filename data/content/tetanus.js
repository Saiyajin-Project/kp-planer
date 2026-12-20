STUDY_CONTENT.add({
  units: ['tetanus'],
  title: 'Tetanus',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'STIKO-Impfempfehlungen inkl. Tetanus-Immunprophylaxe im Verletzungsfall (RKI, Epid. Bull. 4/2025)',
    'Infektionsschutzgesetz – Meldepflicht für Labornachweise und Impfkomplikationen (IfSG §§ 6, 7, Stand 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 217'],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Wundstarrkrampf durch das Toxin von Clostridium tetani: grampositives, obligat anaerobes, sporenbildendes Stäbchen; Sporen ubiquitär in Erde und Tierkot',
      'Eintritt über verschmutzte, oft kleine Wunden (Holzsplitter, Dornen, Tierbisse, chronische Wunden, i. v.-Drogenkonsum); nicht von Mensch zu Mensch übertragbar',
      'Nicht der Erreger, sondern das Neurotoxin Tetanospasmin macht die Krankheit: retrograder axonaler Transport ins Rückenmark/Hirnstamm, dort Hemmung der Freisetzung von GABA und Glycin aus hemmenden Interneuronen → Enthemmung der Motoneurone',
      'Inkubationszeit meist 3 Tage bis 3 Wochen; je kürzer, desto schwerer der Verlauf'
    ] },
    { h: 'Klinik', points: [
      'Generalisierter Tetanus (häufigste Form), deszendierend: Trismus (Kieferklemme) → Risus sardonicus („Teufelsgrinsen“) → Nackensteife, Opisthotonus, brettharter Bauch',
      'Schmerzhafte generalisierte Spasmen, ausgelöst durch akustische, optische oder taktile Reize; Bewusstsein bleibt erhalten',
      'Gefährlich: Laryngospasmus und Zwerchfellbeteiligung → Atemstillstand; autonome Instabilität (Tachykardie, Blutdruckschwankungen, Hyperthermie, Schwitzen)',
      'Seltener: lokaler Tetanus (Wundumgebung), Kopftetanus (Hirnnervenparesen), Tetanus neonatorum (Nabelinfektion, weltweit relevant)'
    ] },
    { h: 'Diagnostik', points: [
      'Klinische Diagnose: Trismus + Spasmen + Wunde + fehlender/unklarer Impfschutz',
      'Toxinnachweis (z. B. Tierversuch aus Serum) und Erregeranzucht aus Wundmaterial gelingen oft nicht – ein negatives Ergebnis schließt Tetanus nicht aus',
      'DD: Strychninvergiftung, Dyskinesie durch Neuroleptika/Metoclopramid, Peritonsillarabszess/Kieferprozess (Trismus), Meningitis, Hypokalzämie (Tetanie), Tollwut'
    ] },
    { h: 'Therapie', points: [
      'Intensivstation, reizarme Umgebung; frühzeitige Sicherung der Atemwege (Intubation/Tracheotomie), Beatmung',
      'Toxinneutralisation: humanes Tetanus-Immunglobulin (TIG) i. m. so früh wie möglich – wirkt nur gegen noch freies, nicht gegen bereits gebundenes Toxin',
      'Chirurgische Wundsanierung (Débridement) zur Beseitigung der Toxinquelle',
      'Antibiotikum: Metronidazol i. v. (Mittel der Wahl); Penicillin G nur alternativ, da es selbst GABA-antagonistisch wirkt',
      'Spasmen: Benzodiazepine (z. B. Diazepam, Midazolam), ggf. Magnesium, Propofol, bei Bedarf Muskelrelaxation unter Beatmung; Behandlung der autonomen Instabilität',
      'Aktive Impfung (Td) gleichzeitig beginnen: Die durchgemachte Erkrankung hinterlässt keine Immunität'
    ] },
    { h: 'Prävention: Impfung (STIKO)', points: [
      'Tetanus-Toxoid ist ein Totimpfstoff, immer als Kombination (Td, Tdap, im Säuglingsalter 6-fach-Impfstoff)',
      'Grundimmunisierung Säuglinge (2+1-Schema): mit 2, 4 und 11 Monaten; Frühgeborene 3+1',
      'Auffrischung mit 5–6 Jahren (Tdap) und 9–16 Jahren (Tdap-IPV), danach alle 10 Jahre Td; die nächste fällige Auffrischung bei Erwachsenen einmalig als Tdap (Pertussis)',
      'Verletzungsfall, Impfstatus unbekannt oder < 3 Dosen: saubere, geringfügige Wunde → Td(ap); alle anderen Wunden → Td(ap) + TIG (simultan, kontralateral)',
      'Verletzungsfall, ≥ 3 Dosen: saubere, geringfügige Wunde → Td(ap) nur, wenn letzte Dosis > 10 Jahre; alle anderen Wunden → Td(ap), wenn letzte Dosis > 5 Jahre; TIG nicht nötig'
    ] },
    { h: 'Prognose & Prüfungsfalle', points: [
      'Letalität auch unter Intensivtherapie hoch (etwa 10–25 %, höher bei kurzer Inkubationszeit und im Alter)',
      'In Deutschland v. a. ältere Menschen mit lückenhaftem Impfschutz betroffen – bei jeder Wunde Impfpass prüfen',
      'Falle: Kleine Gartenverletzung bei 75-Jähriger ohne Impfpass → Td(ap) + TIG, nicht „nur Pflaster“'
    ] }
  ],
  updates: [
    { text: 'Laut Quelle „Penicillin G oder Metronidazol“: Heute ist Metronidazol bevorzugt, weil Penicillin G GABA-antagonistisch wirkt und Spasmen verstärken kann.', ref: 'RKI-Ratgeber Tetanus / internationale Empfehlungen' },
    { text: 'Grundimmunisierung bei reifgeborenen Säuglingen heute im 2+1-Schema (2, 4, 11 Monate) statt vier Dosen.', ref: 'STIKO (Epid. Bull. 4/2025)' }
  ],
  notes: {
    'obligat anaerobes': 'Das Bakterium kann nur ohne Sauerstoff wachsen. Deshalb sind tiefe, verschmutzte Wunden mit abgestorbenem Gewebe gefährlich: Dort fehlt Sauerstoff.',
    'sporenbildendes Stäbchen': 'Unter schlechten Bedingungen bildet das Bakterium Sporen, eine sehr widerstandsfähige Dauerform. Sie überlebt Jahre im Boden und wird mit Erde in die Wunde gebracht.',
    'ubiquitär': 'Überall vorkommend. Tetanussporen sind praktisch in jeder Gartenerde, darum ist auch eine kleine Gartenverletzung ein Risiko.',
    'Tetanospasmin': 'Das Gift (Toxin) von Clostridium tetani. Schon winzige Mengen genügen; nicht das Bakterium selbst, sondern dieses Gift macht die Krampfkrankheit.',
    'retrograder axonaler Transport': 'Retrograd = rückwärts. Das Gift wandert in den Nervenfasern von der Wunde zurück zum Rückenmark. Das dauert Tage, daher die Inkubationszeit.',
    'GABA und Glycin': 'GABA = Gamma-Aminobuttersäure. GABA und Glycin sind hemmende Botenstoffe im Nervensystem, die Muskeln entspannen lassen. Fehlt diese Bremse, sind die Muskeln ständig angespannt.',
    'hemmenden Interneuronen': 'Kleine Schaltnervenzellen im Rückenmark, die die Motoneurone bremsen. Sie sorgen dafür, dass sich ein Muskel entspannt, wenn sein Gegenspieler arbeitet.',
    'Enthemmung der Motoneurone': 'Die Nervenzellen, die die Muskeln steuern, feuern ungebremst. Folge: Dauerspannung und schmerzhafte Krämpfe der Muskulatur.',
    'deszendierend': 'Absteigend: Die Krämpfe beginnen oben (Kiefer, Gesicht) und breiten sich nach unten aus, weil die Nervenwege zum Kopf am kürzesten sind.',
    'Trismus (Kieferklemme)': 'Krampf der Kaumuskulatur, der Patient kann den Mund nicht mehr öffnen. Häufig das erste Zeichen eines Tetanus.',
    'Risus sardonicus': 'Lateinisch „spöttisches Lachen“: Durch Krampf der Gesichtsmuskeln sind die Mundwinkel nach außen gezogen und die Stirn gerunzelt, es sieht wie ein starres Grinsen aus.',
    'Opisthotonus': 'Überstreckung von Kopf und Rumpf nach hinten durch Krampf der kräftigen Rückenmuskeln. Der Körper bildet einen Bogen.',
    'Laryngospasmus': 'Krampf der Kehlkopfmuskeln, die Stimmritze schließt sich. Der Patient kann nicht mehr atmen; deshalb frühzeitig die Atemwege sichern.',
    'autonome Instabilität': 'Auch das vegetative (autonome) Nervensystem wird enthemmt: Puls, Blutdruck und Temperatur schwanken stark. Häufige Todesursache auf der Intensivstation.',
    'Kopftetanus': 'Seltene Form nach Kopfverletzungen, bei der Hirnnerven gelähmt sind (z. B. Fazialisparese). Kann in einen generalisierten Tetanus übergehen.',
    'Tetanus neonatorum': 'Tetanus beim Neugeborenen, meist durch unsaubere Versorgung der Nabelschnur und fehlende Impfung der Mutter. In Deutschland praktisch verschwunden, weltweit noch eine Todesursache.',
    'Strychninvergiftung': 'Strychnin (Rattengift) blockiert ebenfalls die hemmende Wirkung von Glycin und macht ein sehr ähnliches Krampfbild. Unterschied: Kieferklemme fehlt meist, Beginn rasch nach Aufnahme.',
    'Dyskinesie durch Neuroleptika/Metoclopramid': 'Unwillkürliche Verkrampfungen von Zunge, Schlund, Augen oder Nacken als Nebenwirkung von Dopaminblockern. Bessert sich schnell nach Biperiden, ein Tetanus nicht.',
    'Hypokalzämie (Tetanie)': 'Zu wenig Calcium im Blut macht Nerven übererregbar, typisch Pfötchenstellung und Kribbeln um den Mund. Tetanie ist trotz ähnlichem Namen etwas anderes als Tetanus und lässt sich mit Calcium behandeln.',
    'DD': 'DD = Differenzialdiagnosen, also Erkrankungen mit ähnlichem Bild, die man abgrenzen muss.',
    'reizarme Umgebung': 'Ruhiges, abgedunkeltes Zimmer, wenig Lärm und Berührungen. Jeder Reiz kann einen Krampfanfall auslösen.',
    'Intubation/Tracheotomie': 'Intubation = Beatmungsschlauch durch Mund in die Luftröhre; Tracheotomie = operativer Zugang zur Luftröhre am Hals für längere Beatmung. Nötig, weil Krämpfe Kehlkopf und Atemmuskeln lahmlegen.',
    'humanes Tetanus-Immunglobulin (TIG)': 'TIG = fertige Antikörper aus Spenderblut gegen das Tetanusgift (passive Impfung). Sie fangen das Gift ab, das noch frei im Blut ist; schon an Nerven gebundenes Gift erreichen sie nicht, deshalb so früh wie möglich.',
    'Débridement': 'Chirurgisches Entfernen von abgestorbenem und verschmutztem Gewebe aus der Wunde. So verschwindet der sauerstoffarme Ort, an dem die Bakterien Gift bilden.',
    'GABA-antagonistisch': 'Penicillin G hemmt in hoher Konzentration selbst die GABA-Wirkung. Es würde also die Krämpfe eher verstärken; deshalb ist Metronidazol besser.',
    'Muskelrelaxation unter Beatmung': 'Medikamente, die die Muskeln vollständig lähmen. Dann kann der Patient nicht mehr selbst atmen, deshalb nur, wenn er beatmet wird.',
    'Td': 'Td = Kombinationsimpfstoff gegen Tetanus (T) und Diphtherie (d, kleines d = niedrigere Dosis für Erwachsene). Man impft nie gegen Tetanus allein, damit der Diphtherieschutz gleich mit aufgefrischt wird.',
    'Td(ap)': 'Td mit Pertussis-Komponente (ap = azelluläre Pertussis, Keuchhusten), also Tdap. Die Klammer bedeutet: Td oder Tdap, je nachdem ob der Keuchhustenschutz auch fällig ist.',
    'Tetanus-Toxoid': 'Unschädlich gemachtes Tetanusgift. Es kann nicht mehr krank machen, aber der Körper bildet Antikörper dagegen; so entsteht der Impfschutz.',
    'Totimpfstoff': 'Impfstoff ohne vermehrungsfähige Erreger. Er ist auch bei Schwangeren und Immungeschwächten sicher, braucht aber mehrere Dosen und Auffrischungen.',
    '6-fach-Impfstoff': 'Ein Impfstoff für Säuglinge gegen Diphtherie, Tetanus, Keuchhusten, Kinderlähmung (Polio), Haemophilus influenzae Typ b und Hepatitis B. Spart Spritzen.',
    '2+1-Schema': 'Zwei Impfungen im Abstand von zwei Monaten (mit 2 und 4 Monaten) und eine dritte als Abschluss (mit 11 Monaten). Erst nach der dritten Dosis besteht ein lang anhaltender Schutz.',
    'Frühgeborene 3+1': 'Frühgeborene bekommen eine zusätzliche Dosis (2, 3, 4 und 11 Monate), weil ihr Immunsystem noch unreifer ist und schlechter auf die Impfung reagiert.',
    'Tdap-IPV': 'Kombinationsimpfstoff gegen Tetanus, Diphtherie, Pertussis (Keuchhusten) und Polio (IPV = inaktivierte Polio-Vakzine, als Spritze). Wird im Schulalter zur Auffrischung gegeben.',
    'simultan, kontralateral': 'Aktive Impfung und Immunglobulin werden zur gleichen Zeit, aber auf verschiedenen Körperseiten gespritzt. So fängt das Immunglobulin nicht direkt den Impfstoff an der Einstichstelle ab.',
    'Letalität': 'Anteil der Erkrankten, die an der Krankheit sterben. Bei Tetanus trotz Intensivmedizin hoch, darum ist die Impfung so wichtig.'
  },
  flashcards: [
    { q: 'Erreger des Tetanus?', a: 'Clostridium tetani – grampositives, anaerobes Sporenbildner-Stäbchen.' },
    { q: 'Wirkmechanismus von Tetanospasmin?', a: 'Hemmt die Freisetzung von GABA und Glycin aus hemmenden Interneuronen → spastische Lähmung.' },
    { q: 'Typisches Erstsymptom?', a: 'Trismus (Kieferklemme).' },
    { q: 'Was ist Risus sardonicus?', a: '„Teufelsgrinsen“ durch Spasmus der mimischen Muskulatur.' },
    { q: 'Ist der Patient mit Tetanus bewusstseinsgestört?', a: 'Nein, das Bewusstsein bleibt erhalten – Spasmen werden bei vollem Bewusstsein erlebt.' },
    { q: 'Antibiotikum der Wahl bei Tetanus?', a: 'Metronidazol i. v.' },
    { q: 'Wogegen wirkt Tetanus-Immunglobulin?', a: 'Nur gegen noch zirkulierendes, nicht gebundenes Toxin.' },
    { q: 'Tetanus-Auffrischung bei Erwachsenen?', a: 'Alle 10 Jahre Td; die nächste fällige Dosis einmalig als Tdap.' },
    { q: 'Verschmutzte Wunde, letzte Tetanusimpfung vor 7 Jahren, Grundimmunisierung vollständig?', a: 'Td(ap)-Auffrischung (letzte Dosis > 5 Jahre), kein TIG.' },
    { q: 'Wann TIG im Verletzungsfall?', a: 'Bei unbekanntem Impfstatus oder < 3 Dosen und nicht sauberer/nicht geringfügiger Wunde.' }
  ],
  pruefung: [
    { q: 'Eine 78-jährige Patientin hat sich vor zwei Tagen bei der Gartenarbeit an einem Rosendorn verletzt. Einen Impfpass hat sie nicht. Wie gehen Sie vor?', a: 'Zuerst versorge ich die Wunde chirurgisch mit Reinigung und gegebenenfalls Débridement. Da der Impfstatus unbekannt ist und es sich um eine verschmutzte Wunde handelt, gebe ich nach STIKO simultan eine Td(ap)-Impfung und humanes Tetanus-Immunglobulin an unterschiedlichen Körperstellen. Die Grundimmunisierung vervollständige ich anschließend nach Schema mit weiteren Dosen. Außerdem nutze ich die Gelegenheit, andere Standardimpfungen für Ältere wie Pneumokokken, Influenza und Herpes zoster anzusprechen.' },
    { q: 'Ein Patient kommt mit Kieferklemme und schmerzhaften Muskelkrämpfen bei vollem Bewusstsein. Woran denken Sie und wie behandeln Sie?', a: 'Ich denke an einen generalisierten Tetanus, besonders wenn eine Wunde und ein unklarer Impfstatus vorliegen. Die Diagnose ist klinisch, ein negativer Toxin- oder Erregernachweis schließt sie nicht aus. Der Patient gehört auf die Intensivstation in eine reizarme Umgebung, mit frühzeitiger Sicherung der Atemwege. Ich gebe Tetanus-Immunglobulin, saniere die Wunde chirurgisch und behandle antibiotisch mit Metronidazol. Die Spasmen behandle ich mit Benzodiazepinen, bei Bedarf mit Sedierung und Relaxation unter Beatmung, und beginne parallel die aktive Impfung, weil die Erkrankung keine Immunität hinterlässt.' },
    { q: 'Welche Differenzialdiagnosen kommen bei Trismus und Muskelspasmen infrage?', a: 'Lokal kommen ein Peritonsillarabszess, eine Kiefergelenkserkrankung oder ein dentogener Abszess infrage. Medikamentös muss ich an akute Dyskinesien durch Neuroleptika oder Metoclopramid denken, die auf Biperiden ansprechen. Toxikologisch ist eine Strychninvergiftung möglich, metabolisch eine hypokalzämische Tetanie. Außerdem sind Meningitis und Tollwut abzugrenzen.' }
  ],
  mcqs: [
    { q: 'Vollständig grundimmunisierter Patient, tiefe verschmutzte Stichwunde, letzte Tetanusimpfung vor 6 Jahren. Was ist korrekt?', options: ['Keine Maßnahme nötig', 'Td(ap)-Impfung, kein Immunglobulin', 'Td(ap)-Impfung plus Tetanus-Immunglobulin', 'Nur Tetanus-Immunglobulin'], answer: 1, explain: 'A falsch: Bei nicht sauberer Wunde wird bei > 5 Jahren aufgefrischt. B richtig: ≥ 3 Dosen, letzte > 5 Jahre → Td(ap). C falsch: TIG nur bei unbekanntem Status oder < 3 Dosen. D falsch: Passive Impfung allein ersetzt die Auffrischung nicht.' }
  ]
});
