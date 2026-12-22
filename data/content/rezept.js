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
  notes: {
    'Vertragsärzte': 'Niedergelassene Ärzte mit Zulassung bei der gesetzlichen Krankenversicherung (früher „Kassenärzte“). Nur sie rechnen regulär mit den Kassen ab. Klinikärzte stellen bei Entlassung ein besonderes Entlassrezept aus.',
    'Muster 16': 'Name des rosa Formulars für das Kassenrezept. Für verschreibungspflichtige Mittel hat das E-Rezept es weitgehend ersetzt; man braucht es noch z. B. für Hilfsmittel oder bei Technikausfall.',
    'approbierte Arzt': 'Arzt mit Approbation, der unbefristeten staatlichen Zulassung zum Arztberuf. Die Kenntnisprüfung ist für Ärzte aus Nicht-EU-Ländern der Weg dorthin.',
    'Grünes Rezept': 'Merkzettel für den Patienten: Der Arzt empfiehlt ein rezeptfreies Mittel. Manche Kassen erstatten es freiwillig.',
    'teratogen': 'Schädigt das ungeborene Kind. Thalidomid (Contergan) führte um 1960 zu Tausenden Kindern mit Fehlbildungen der Gliedmaßen. Darum gibt es dafür das strenge T-Rezept.',
    'Darreichungsform': 'Form des Arzneimittels: Tablette, Tropfen, Salbe, Injektionslösung, Pflaster. Sie muss auf dem Rezept stehen, denn eine Retardtablette wirkt anders als eine normale.',
    'Medikationsplan': 'Bundeseinheitliche Liste aller Medikamente mit Dosis, Einnahmezeit und Grund. Wer dauerhaft mindestens drei verordnete Mittel nimmt, hat Anspruch darauf. Bei der stationären Aufnahme immer danach fragen.',
    'qualifizierte elektronische Signatur': 'Digitale Unterschrift, die rechtlich der Unterschrift mit der Hand gleichgestellt ist. Der Arzt braucht dafür seinen Heilberufsausweis und eine PIN.',
    'Entlassrezept': 'Rezept, das das Krankenhaus bei der Entlassung ausstellen darf, damit der Patient bis zum Hausarztbesuch versorgt ist, z. B. am Freitag vor dem Wochenende. Teil des Entlassmanagements.',
    'Zuzahlung': 'Eigenanteil gesetzlich Versicherter in der Apotheke. Wer eine Belastungsgrenze überschreitet (2 % des Einkommens, chronisch Kranke 1 %), kann sich befreien lassen.',
    'Rabattverträgen': 'Jede Krankenkasse handelt mit Herstellern günstige Preise aus. Die Apotheke muss dann das Präparat dieser Firma abgeben. Dem Patienten erklären: anderer Name, andere Farbe, gleicher Wirkstoff.',
    'Substitutionsausschlussliste': 'Wirkstoffe, die die Apotheke nicht gegen ein anderes Präparat tauschen darf, weil schon kleine Unterschiede im Spiegel schaden können.',
    'Aut idem': 'Lateinisch „oder das Gleiche“. Vorsicht, Prüfungsfalle: Das angekreuzte Feld verbietet den Austausch, es erlaubt ihn nicht.',
    'Bundesopiumstelle': 'Abteilung des BfArM, die den Verkehr mit Betäubungsmitteln überwacht. Der Arzt bestellt dort mit Kopie seiner Approbation die Formulare und erhält eine persönliche BtM-Nummer.',
    'Substitution': 'Behandlung von Opioidabhängigen mit einem ärztlich verordneten Ersatz wie Methadon oder Buprenorphin. Ziel: kein Entzug, kein Spritzen, weniger Infektionen und Todesfälle. (In der Apotheke heißt Substitution dagegen Austausch des Präparats.)',
    'verkehrsfähig': 'Darf hergestellt und gehandelt werden, z. B. als Ausgangsstoff in der Industrie. „Verschreibungsfähig“ heißt zusätzlich: Ein Arzt darf es Patienten verordnen.',
    'Take-home': 'Stabile Substitutionspatienten bekommen das Mittel für mehrere Tage mit nach Hause, statt es täglich unter Aufsicht einzunehmen.',
    'Notfall-Verschreibung': 'Ausnahme, wenn ein Patient sofort ein Betäubungsmittel braucht, aber kein BtM-Formular da ist, z. B. nachts bei starken Tumorschmerzen. Möglichst vorher die Apotheke anrufen, ob sie es vorrätig hat.',
    'BtM-Anforderungsschein': 'Formular, mit dem der leitende Arzt Betäubungsmittel für die Station bei der Klinikapotheke bestellt. Es gilt nicht für einzelne Patienten.',
    'Token': 'Digitaler Zugangsschlüssel zum E-Rezept auf dem Server. Der Papierausdruck ist nicht das Rezept selbst, sondern zeigt nur diesen Schlüssel als Code.',
    'elektronischer Gesundheitskarte': 'Versichertenkarte der gesetzlichen Kassen mit Chip. Der Patient steckt sie in der Apotheke ein, und das Rezept erscheint dort. Eine PIN braucht er dafür nicht.',
    'Vertretung: Vermerk „i. V.“': '„In Vertretung“: Ein Arzt darf im Vertretungsfall die BtM-Rezepte des Kollegen benutzen, muss das aber mit „i. V.“ kenntlich machen und selbst unterschreiben.',
    'BfArM': 'Bundesinstitut für Arzneimittel und Medizinprodukte in Bonn. Es lässt Arzneimittel zu, sammelt Meldungen zu Nebenwirkungen und überwacht mit der Bundesopiumstelle die Betäubungsmittel.',
    'BtM': 'Betäubungsmittel: Substanzen mit Suchtpotenzial, für die besondere gesetzliche Regeln gelten (z. B. Morphin, Fentanyl). Auf Station liegen sie in einem verschlossenen Schrank, und jede Entnahme wird im BtM-Buch dokumentiert.',
    'BtMG': 'Betäubungsmittelgesetz. Seine Anlagen I–III legen fest, welche Stoffe verboten sind und welche ein Arzt verschreiben darf.',
    'BtMVV': 'Betäubungsmittel-Verschreibungsverordnung: regelt praktisch, wie der Arzt Betäubungsmittel verschreibt, also Formular, Höchstmengen, Kennzeichen und Dokumentation.',
    'G-BA': 'Gemeinsamer Bundesausschuss: Gremium von Ärzten, Krankenhäusern und Krankenkassen. Er legt fest, welche Leistungen und Medikamente die gesetzliche Krankenversicherung bezahlt.',
    'GKV': 'Gesetzliche Krankenversicherung (z. B. AOK, Techniker). Rund 90 % der Menschen in Deutschland sind dort versichert. Der Vertragsarzt verordnet auf Kassenrezept, die Kasse zahlt, der Patient leistet eine kleine Zuzahlung.',
    'LSD': 'Lysergsäurediethylamid: halluzinogene Droge. In Deutschland verboten und nicht verschreibbar (Anlage I des BtMG).',
    'QR': '„Quick Response“: quadratischer, maschinenlesbarer Code. Beim E-Rezept enthält er nur den Zugangsschlüssel; die Apotheke lädt damit das Rezept vom Server.',
    'eHBA': 'Elektronischer Heilberufsausweis: Chipkarte der Ärztekammer. Damit unterschreibt der Arzt E-Rezepte rechtsgültig digital. Die Karte ist persönlich, die PIN gibt man nie weiter.'
  },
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
