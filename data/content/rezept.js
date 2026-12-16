STUDY_CONTENT.add({
  units: ['rezept'],
  title: 'Arzneimittelrezept und BtM-Rezept',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'Arzneimittelverschreibungsverordnung – AMVV (2005, laufend geändert; Pflichtangaben § 2, T-Rezept § 3a)',
    'Betäubungsmittelgesetz – BtMG (Neufassung 1994) und Betäubungsmittel-Verschreibungsverordnung – BtMVV (1998, grundlegend geändert 2017)',
    'Arzneimittel-Richtlinie des G-BA – AM-RL (2008, laufend aktualisiert)',
    'E-Rezept-Pflicht für verschreibungspflichtige Arzneimittel in der GKV (§ 360 SGB V, seit 1.1.2024)',
    'Medizinal-Cannabisgesetz – MedCanG und Konsumcannabisgesetz – KCanG (seit 1.4.2024)'
  ],
  sources: ['Amboss-Zusammenfassung S. 520–521', '444 S. 730 (Arzneimittelrezept); 444 S. 686–733 durchgesehen (übrige Seiten: andere Themen)', 'Rechtsmedizin (QE) S. 10–12', 'Rechtsmedizin S. 6–7'],
  summary: [
    { h: 'Rezeptarten', points: [
      'Kassenrezept (Muster 16, „rosa/rot“) bzw. E-Rezept: verschreibungspflichtige Arzneimittel für gesetzlich Versicherte, durch Vertragsärzte',
      'Privatrezept („blau“ oder weiß, kein fester Vordruck): Privatversicherte, Selbstzahler, nicht erstattungsfähige Mittel; jeder approbierte Arzt, auch für sich selbst',
      'Grünes Rezept: nur Empfehlung rezeptfreier Arzneimittel, Patient zahlt selbst',
      'BtM-Rezept (gelb, dreiteilig): Betäubungsmittel nach Anlage III BtMG – unabhängig von der Versicherung',
      'T-Rezept (amtlich, zweiteilig): Thalidomid, Lenalidomid, Pomalidomid (teratogen)'
    ] },
    { h: 'Pflichtangaben (§ 2 AMVV)', points: [
      'Name, Berufsbezeichnung, Anschrift und Telefonnummer der verschreibenden Person',
      'Ausstellungsdatum; Name und Geburtsdatum des Patienten',
      'Arzneimittel mit Wirkstärke, Darreichungsform und Menge (Packungsgröße N1/N2/N3 oder Stückzahl)',
      'Dosierung (seit 2020 Pflicht) oder Hinweis „Dj“ (Dosierungsanweisung bzw. Medikationsplan liegt vor)',
      'Eigenhändige Unterschrift bzw. beim E-Rezept qualifizierte elektronische Signatur (eHBA)'
    ] },
    { h: 'Gültigkeit & Umfang', points: [
      'Kassenrezept/E-Rezept: 28 Tage zulasten der GKV, danach bis 3 Monate nur noch als Privatverordnung (Patient zahlt)',
      'Privatrezept: 3 Monate',
      'Entlassrezept aus dem Krankenhaus: 3 Werktage, kleinste Packung (N1)',
      'BtM-Rezept: 7 Tage nach Ausstellung (bei der Abgabe in der Apotheke vorlegen); T-Rezept: 6 Tage',
      'Papier-Kassenrezept: max. 3 Arzneimittel pro Blatt; Zuzahlung 10 % (mind. 5 €, max. 10 €), Kinder/Jugendliche < 18 J. befreit'
    ] },
    { h: 'Aut idem, Kürzel, Packungsgrößen', points: [
      'Aut idem („oder ein Gleiches“): Apotheke darf ein wirkstoffgleiches Präparat (gleiche Stärke, Packungsgröße, Darreichungsform) abgeben – Regelfall wegen Rabattverträgen',
      'Kreuz im Aut-idem-Feld = Austausch ausgeschlossen (medizinisch begründen); Substitutionsausschlussliste des G-BA (z. B. Levothyroxin, Ciclosporin, Phenytoin, Digitoxin)',
      'Aut simile („oder ein Ähnliches“): anderer Wirkstoff mit ähnlicher Wirkung – in der deutschen Abgabepraxis nicht vorgesehen',
      'Rp. (recipe = „nimm“), S. (signa = Gebrauchsanweisung)',
      'Packungsgrößen nach Reichweite: N1 ca. 10 Tage, N2 ca. 30 Tage, N3 ca. 100 Tage'
    ] },
    { h: 'BtM-Rezept (BtMVV)', points: [
      'Personengebundene, nummerierte Formulare von der Bundesopiumstelle (BfArM) – jeder approbierte Arzt kann eine BtM-Nummer beantragen (keine Zusatzqualifikation; nur Substitution braucht die suchtmedizinische Qualifikation); Teil I + II an die Apotheke (I bleibt dort 3 Jahre, II zur Kasse), Teil III bleibt beim Arzt und wird 3 Jahre aufbewahrt',
      'BtMG-Anlagen: I nicht verkehrsfähig (z. B. Heroin, LSD), II verkehrsfähig, aber nicht verschreibungsfähig (Ausgangsstoffe), III verkehrs- und verschreibungsfähig (Morphin, Fentanyl, Methadon, Tapentadol, Methylphenidat, Barbiturate) – nur III auf BtM-Rezept',
      'Pro Patient innerhalb von 30 Tagen bis zu 2 BtM (je unter der Höchstmenge); auf dem Formular dürfen zusätzlich Nicht-BtM stehen (z. B. Lactulose gegen opioidbedingte Obstipation); 7-Tage-Frist ohne den Ausstellungstag (ausgestellt 1.2. → einlösbar bis 8.2.)',
      'Verlust: Patient verliert ein Rezept → Arzt vermerkt es auf Teil III und informiert die umliegenden Apotheken; Arzt verliert Formulare (Diebstahl) → unverzüglich Meldung an die Bundesopiumstelle',
      'Zusätzlich: Menge des BtM in g/ml/Stück, Gebrauchsanweisung mit Einzel- und Tagesgabe (oder „gemäß schriftlicher Anweisung“), Anschrift des Patienten',
      'Höchstmengen für 30 Tage; Überschreitung mit Kennzeichen „A“; Substitution: „S“ (Take-home/Sonderregeln mit weiteren Kennzeichen)',
      'Notfall: Verschreibung auf normalem Rezept mit „Notfall-Verschreibung“, BtM-Rezept mit Kennzeichen „N“ unverzüglich nachreichen',
      'Vertretung: Vermerk „i. V.“; Stationsbedarf über BtM-Anforderungsschein; Fehlausfertigungen aufbewahren'
    ] },
    { h: 'E-Rezept', points: [
      'Seit 1.1.2024 Pflicht für verschreibungspflichtige Arzneimittel bei gesetzlich Versicherten',
      'Einlösung per elektronischer Gesundheitskarte, App oder Papierausdruck mit Token (QR-Code)',
      'Gleiche Pflichtangaben und Fristen wie Muster 16; Signatur mit elektronischem Heilberufsausweis',
      'BtM- und T-Rezepte laufen derzeit noch überwiegend auf amtlichem Papierformular',
      'Medizinal-Cannabis ist seit 1.4.2024 kein BtM mehr → normales Rezept/E-Rezept statt BtM-Rezept (Kassengenehmigung vor Erstverordnung bleibt, außer bei bestimmten Fachärzten)'
    ] }
  ],
  updates: [
    { text: 'Das Kassenrezept ist heute im Regelfall ein E-Rezept (Pflicht seit 1.1.2024); das rosa Muster 16 nur noch als Ersatzverfahren.', ref: '§ 360 SGB V' },
    { text: 'Die Quellen nennen „4 Wochen“ Gültigkeit des Kassenrezepts – genau sind es 28 Tage zulasten der GKV, danach bis 3 Monate als Privatverordnung.', ref: 'AM-RL § 11 / AMVV' },
    { text: 'Ein Rechtsmedizin-Skript nennt für das BtM-Rezept „14 Tage gültig, bis 8 Tage einlösbar“ und eine eigene „BtM-Approbation“. Richtig: Vorlage in der Apotheke bis 7 Tage nach dem Ausstellungstag (§ 12 BtMVV); BtM-Rezepte erhält jeder approbierte Arzt auf Antrag beim BfArM.', ref: 'BtMVV §§ 8, 12' },
    { text: 'Die Skripte führen Marihuana in Anlage I des BtMG. Seit 1.4.2024 ist Cannabis aus dem BtMG herausgenommen (KCanG); Medizinal-Cannabis wird nach MedCanG auf normalem Rezept verordnet.', ref: 'KCanG/MedCanG 2024' },
    { text: 'Seit November 2020 ist die Dosierungsangabe auf jeder Verschreibung Pflicht (alternativ „Dj“); die Quellen erwähnen das nur für BtM-Rezepte.', ref: 'AMVV § 2' }
  ],
  flashcards: [
    { q: 'Wie lange ist ein Kassenrezept gültig?', a: '28 Tage zulasten der GKV, danach bis 3 Monate als Privatrezept.' },
    { q: 'Wie lange ist ein BtM-Rezept gültig?', a: '7 Tage nach dem Ausstellungsdatum.' },
    { q: 'Wie lange ist ein T-Rezept gültig und für welche Wirkstoffe?', a: '6 Tage; Thalidomid, Lenalidomid, Pomalidomid.' },
    { q: 'Was bedeutet ein Kreuz im Aut-idem-Feld?', a: 'Die Apotheke darf das Präparat nicht gegen ein wirkstoffgleiches austauschen.' },
    { q: 'Gültigkeit eines Privatrezepts?', a: '3 Monate.' },
    { q: 'Gültigkeit eines Entlassrezepts?', a: '3 Werktage, Verordnung der kleinsten Packung (N1).' },
    { q: 'Was passiert mit Teil III des BtM-Rezepts?', a: 'Bleibt beim Arzt und wird 3 Jahre aufbewahrt.' },
    { q: 'Was tun im Notfall, wenn kein BtM-Rezept zur Hand ist?', a: 'Normales Rezept mit Vermerk „Notfall-Verschreibung“, BtM-Rezept mit Kennzeichen „N“ unverzüglich nachreichen.' },
    { q: 'Was regeln die Anlagen I–III des BtMG?', a: 'I nicht verkehrsfähig (Heroin, LSD), II verkehrs-, aber nicht verschreibungsfähig, III verschreibungsfähig (auf BtM-Rezept).' },
    { q: 'Wie viele Betäubungsmittel dürfen Sie einem Patienten innerhalb von 30 Tagen verschreiben?', a: 'Bis zu zwei, jeweils bis zur Höchstmenge der BtMVV (darüber nur mit Kennzeichen „A“).' },
    { q: 'Auf welchem Rezept wird Medizinal-Cannabis seit April 2024 verordnet?', a: 'Auf normalem Rezept bzw. E-Rezept – Cannabis ist kein BtM mehr (MedCanG).' },
    { q: 'Seit wann ist das E-Rezept in der GKV Pflicht?', a: 'Seit 1. Januar 2024 (verschreibungspflichtige Arzneimittel).' },
    { q: 'Was bedeutet „Dj“ auf dem Rezept?', a: 'Der Patient hat eine schriftliche Dosierungsanweisung bzw. einen Medikationsplan.' }
  ],
  pruefung: [
    { q: 'Sie wollen einem Tumorpatienten Morphin verordnen. Wie gehen Sie vor?', a: 'Morphin ist ein Betäubungsmittel, deshalb brauche ich ein gelbes BtM-Rezept aus meinem personengebundenen Formularsatz der Bundesopiumstelle. Darauf stehen Name, Anschrift und Geburtsdatum des Patienten, das Ausstellungsdatum, das Präparat mit Darreichungsform und Stärke, die Menge in Stück und die Gebrauchsanweisung mit Einzel- und Tagesdosis. Außerdem gehören mein Name, meine Berufsbezeichnung, Anschrift, Telefonnummer und meine eigenhändige Unterschrift darauf. Teil I und II erhält der Patient für die Apotheke, Teil III bewahre ich drei Jahre auf, und das Rezept muss innerhalb von sieben Tagen eingelöst werden.' },
    { q: 'Welche Rezeptarten kennen Sie?', a: 'Für gesetzlich Versicherte verordne ich verschreibungspflichtige Arzneimittel auf dem Kassenrezept, das heute in der Regel als E-Rezept ausgestellt wird. Für Privatversicherte oder nicht erstattungsfähige Mittel nutze ich das Privatrezept, das drei Monate gültig ist. Mit dem grünen Rezept empfehle ich rezeptfreie Arzneimittel, die der Patient selbst bezahlt. Für Betäubungsmittel gibt es das gelbe BtM-Rezept und für Thalidomid, Lenalidomid und Pomalidomid das T-Rezept.' },
    { q: 'Was bedeutet aut idem und wann setzen Sie das Kreuz?', a: 'Aut idem bedeutet, dass die Apotheke ein wirkstoffgleiches Präparat mit gleicher Stärke, Packungsgröße und Darreichungsform abgeben darf, meist wegen der Rabattverträge der Krankenkassen. Setze ich das Kreuz, schließe ich diesen Austausch aus. Das mache ich nur bei medizinischen Gründen, zum Beispiel bei Wirkstoffen mit enger therapeutischer Breite oder wenn ein Patient auf bestimmte Hilfsstoffe nicht verträgt. Für manche Wirkstoffe wie Levothyroxin, Ciclosporin oder Phenytoin ist der Austausch ohnehin durch die Substitutionsausschlussliste ausgeschlossen.' },
    { q: 'Ein Patient meldet, er habe sein BtM-Rezept verloren. Was tun Sie?', a: 'Ich vermerke den Verlust auf dem Teil III, den ich ohnehin drei Jahre aufbewahre, und informiere sofort die umliegenden Apotheken, damit niemand das Rezept innerhalb der siebentägigen Gültigkeit einlöst. Bevor ich ein neues Rezept ausstelle, prüfe ich kritisch, ob ein Missbrauch vorliegen könnte, zum Beispiel bei wiederholten Verlustmeldungen, und dokumentiere alles. Verliere ich selbst Formulare, etwa durch Diebstahl, melde ich das unverzüglich der Bundesopiumstelle beim BfArM.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zum BtM-Rezept ist richtig?', options: ['Es ist 28 Tage gültig', 'Es gilt nur für gesetzlich Versicherte', 'Teil III bleibt beim Arzt und wird 3 Jahre aufbewahrt', 'Eine Dosierungsangabe ist nicht erforderlich'], answer: 2, explain: 'A falsch, Gültigkeit 7 Tage. B falsch, gilt unabhängig von der Versicherung. C richtig. D falsch, Einzel- und Tagesgabe bzw. „gemäß schriftlicher Anweisung“ ist Pflicht.' }
  ]
});
