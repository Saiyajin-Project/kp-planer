STUDY_CONTENT.add({
  units: ['bronchitis'],
  title: 'Akute Bronchitis',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Akuter und chronischer Husten (DEGAM, AWMF 053-013, 2021)',
    'S2k-Leitlinie Diagnostik und Therapie von erwachsenen Patienten mit Husten (DGP, AWMF 020-003, 2019)'
  ],
  sources: ['Amboss-Zusammenfassung S. 43'],
  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Akute Entzündung der Bronchialschleimhaut, meist im Rahmen eines Infekts der oberen Atemwege („Erkältung“)',
      'Ca. 90 % viral: Rhino-, Adeno-, Influenza-, Parainfluenza-, RS-, Coronaviren',
      'Bakteriell selten: Mycoplasma pneumoniae, Chlamydia pneumoniae, Bordetella pertussis; bakterielle Superinfektion möglich',
      'Abgrenzung: chronische Bronchitis = produktiver Husten ≥ 3 Monate in 2 aufeinanderfolgenden Jahren (→ COPD)'
    ] },
    { h: 'Klinik', points: [
      'Husten, anfangs trocken, dann mit zähem, weißlichem Auswurf; gelblich-grüner Auswurf beweist keine bakterielle Infektion',
      'Begleitend Schnupfen, Halsschmerzen, Heiserkeit, retrosternales Brennen, leichtes Fieber, Kopf- und Gliederschmerzen',
      'Husten hält oft 1–3 Wochen an (bis 8 Wochen = subakut, z. B. postinfektiös)',
      'Auskultation: unauffällig oder grobblasige Rasselgeräusche, bei Obstruktion Giemen/Brummen'
    ] },
    { h: 'Diagnostik', points: [
      'Klinische Diagnose aus Anamnese und Untersuchung; keine Routine-Labor- oder Röntgendiagnostik',
      'Red Flags → weitere Abklärung: Dyspnoe, Hämoptysen, Thoraxschmerz, hohes Fieber, schwere Komorbidität, Immunsuppression, Husten > 8 Wochen',
      'Pneumonieverdacht (Tachypnoe, Tachykardie, Fieber, fokaler Auskultationsbefund) → Röntgen-Thorax, CRP',
      'Keuchhustenverdacht (anfallsartiger Stakkatohusten, inspiratorisches Ziehen, Erbrechen) → PCR aus Nasopharyngealabstrich'
    ] },
    { h: 'Therapie', points: [
      'Selbstlimitierend: Aufklärung über den natürlichen Verlauf, ausreichend trinken, Rauchkarenz',
      'Keine Antibiotika bei unkompliziertem Verlauf beim Lungengesunden (kein Nutzen, Nebenwirkungen, Resistenzen)',
      'Antitussiva (z. B. Dextromethorphan, Codein) nur kurzfristig bei quälendem, schlafstörendem Reizhusten; nicht mit Expektoranzien kombinieren',
      'Sekretolytika/Mukolytika (Ambroxol, N-Acetylcystein) ohne belegten Nutzen; pflanzliche Präparate allenfalls als Option',
      'Influenza bei Risikopatienten: Neuraminidasehemmer früh erwägen; Pertussis: Makrolid (Azithromycin)'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'Komplikationen: Bronchopneumonie, bakterielle Superinfektion, Exazerbation von Asthma/COPD, postinfektiöse Hyperreagibilität',
      'Eitriger Auswurf allein ist keine Antibiotika-Indikation',
      'Antitussivum + Mukolytikum gleichzeitig ist widersinnig (Sekretstau)',
      'Husten > 8 Wochen = chronisch → Röntgen-Thorax, Lungenfunktion; DD Asthma, Reflux, Postnasal-Drip, ACE-Hemmer, Tumor'
    ] }
  ],
  updates: [
    { text: 'Mukolytika/Sekretolytika (Ambroxol, ACC) werden in den Leitlinien nicht mehr generell empfohlen, da ein Nutzen nicht belegt ist; Basis ist Aufklärung über den selbstlimitierenden Verlauf.', ref: 'DEGAM S3 Husten (2021); DGP S2k Husten (2019)' }
  ],
  notes: {
    'Bordetella pertussis': 'Erreger des Keuchhustens. Er führt zu wochenlangen Hustenanfällen, auch bei Erwachsenen.',
    'bakterielle Superinfektion': 'Auf die virale Entzündung setzen sich zusätzlich Bakterien drauf, weil die geschädigte Schleimhaut sich schlechter wehrt.',
    'gelblich-grüner Auswurf beweist keine bakterielle Infektion': 'Die Farbe kommt von Enzymen der Abwehrzellen. Die gibt es bei Virusinfekten genauso. Farbe allein ist kein Grund für Antibiotika.',
    'retrosternales Brennen': 'Brennen hinter dem Brustbein, weil die entzündete Luftröhre beim Husten gereizt wird.',
    'postinfektiös': 'Der Husten bleibt nach dem Infekt noch Wochen, weil die Bronchialschleimhaut noch überempfindlich ist. Er ist keine neue Infektion.',
    'Red Flags': 'Warnzeichen, bei denen man nicht von einer harmlosen Bronchitis ausgehen darf und weiter abklären muss.',
    'inspiratorisches Ziehen': 'Nach einem Hustenanfall zieht der Patient laut und keuchend Luft ein. Typisch für Keuchhusten.',
    'Nasopharyngealabstrich': 'Abstrich aus dem Nasenrachen (tief durch die Nase). Dort findet man den Keuchhustenerreger am besten.',
    'Neuraminidasehemmer': 'Grippe-Medikamente (z. B. Oseltamivir). Sie verhindern, dass neue Viren die Zelle verlassen. Wirken nur, wenn man sie früh (in 48 h) gibt.',
    'Antitussiva': 'Hustenstiller: Sie dämpfen den Hustenreflex im Hirnstamm.',
    'Expektoranzien': 'Schleimlöser: Sie sollen den Auswurf flüssiger machen, damit er besser abgehustet wird.',
    'widersinnig (Sekretstau)': 'Der Schleimlöser macht mehr flüssigen Schleim, der Hustenstiller verhindert, dass er abgehustet wird. Der Schleim bleibt in den Bronchien liegen.',
    'Postnasal-Drip': 'Sekret aus Nase und Nebenhöhlen läuft hinten den Rachen herunter und reizt zum Husten.',
    'ACE-Hemmer': 'Blutdruckmittel (z. B. Ramipril). Bei manchen Patienten verursacht es trockenen Reizhusten, weil Bradykinin nicht mehr abgebaut wird.',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber; steigt bei bakteriellen Infektionen stark, bei Viren meist nur leicht.',
    'DD': 'Differenzialdiagnose: andere Erkrankungen, die ähnliche Beschwerden machen und ausgeschlossen werden müssen.',
    'PCR': 'Polymerase-Kettenreaktion: vervielfältigt Erbgut von Erregern und weist sie so sehr empfindlich und schnell nach.',
    'RS': 'RS-Virus = Respiratorisches Synzytial-Virus: häufiger Erreger von Atemwegsinfekten, gefährlich für Säuglinge und alte Menschen.'
  },
  flashcards: [
    { q: 'Häufigste Ursache der akuten Bronchitis?', a: 'Viren (ca. 90 %).' },
    { q: 'Sind Antibiotika bei akuter Bronchitis indiziert?', a: 'Nein, beim sonst Gesunden mit unkompliziertem Verlauf nicht.' },
    { q: 'Beweist grüner Auswurf eine bakterielle Infektion?', a: 'Nein (Farbe durch Peroxidase der Leukozyten).' },
    { q: 'Wie lange dauert der Husten typischerweise?', a: '1–3 Wochen, bis 8 Wochen gilt als subakut.' },
    { q: 'Wann Röntgen-Thorax bei Husten?', a: 'Bei Pneumonieverdacht, Red Flags oder Husten > 8 Wochen.' },
    { q: 'Wann sind Antitussiva sinnvoll?', a: 'Kurzfristig bei quälendem, schlafstörendem trockenem Reizhusten.' },
    { q: 'Definition chronische Bronchitis?', a: 'Produktiver Husten ≥ 3 Monate in 2 aufeinanderfolgenden Jahren.' },
    { q: 'Hinweis auf Pertussis beim Erwachsenen?', a: 'Wochenlanger anfallsartiger Stakkatohusten, ggf. mit Erbrechen.' }
  ],
  pruefung: [
    { q: 'Eine 30-jährige gesunde Patientin hat seit 5 Tagen Husten mit gelblichem Auswurf und möchte ein Antibiotikum. Wie gehen Sie vor?', a: 'Ich erhebe die Anamnese und untersuche, um Red Flags und eine Pneumonie auszuschließen, also Atemfrequenz, Puls, Fieber und Auskultation. Bei unauffälligem Befund handelt es sich am ehesten um eine virale akute Bronchitis. Ich erkläre, dass die Auswurffarbe keine bakterielle Infektion beweist, dass Antibiotika hier nicht helfen, aber Nebenwirkungen und Resistenzen verursachen. Ich empfehle ausreichend Flüssigkeit, Schonung und bei nächtlichem Reizhusten kurzfristig ein Antitussivum. Bei Atemnot, hohem Fieber oder Husten über drei Wochen soll sie wiederkommen.' },
    { q: 'Wann denken Sie bei Husten an eine Pneumonie statt an eine Bronchitis?', a: 'An eine Pneumonie denke ich bei Fieber, Tachypnoe, Tachykardie, Dyspnoe, atemabhängigem Thoraxschmerz und einem fokalen Auskultationsbefund mit Dämpfung oder klingenden Rasselgeräuschen. Ältere Patienten zeigen oft nur Verwirrtheit oder Verschlechterung des Allgemeinzustands. Dann veranlasse ich ein Röntgen-Thorax und CRP und bestimme den CRB-65. Ein neues Infiltrat sichert die Pneumonie und begründet die Antibiotikatherapie.' },
    { q: 'Welche Differenzialdiagnosen hat ein Husten, der seit 10 Wochen besteht?', a: 'Ab acht Wochen spricht man von chronischem Husten. Häufige Ursachen sind Rauchen und COPD, Asthma beziehungsweise Husten-Variante, Postnasal-Drip bei Rhinosinusitis, gastroösophagealer Reflux und ACE-Hemmer. Ausschließen muss ich ein Bronchialkarzinom, Tuberkulose, Bronchiektasen, Herzinsuffizienz und Pertussis. Basisdiagnostik sind Röntgen-Thorax und Lungenfunktion, ergänzt je nach Befund.' }
  ]
});
