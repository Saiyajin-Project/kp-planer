STUDY_CONTENT.add({
  units: ['covid'],
  title: 'COVID-19',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Empfehlungen zur Therapie von Patienten mit COVID-19 (AWMF 113-001LG, 2024)',
    'S1-Leitlinie Long/Post-COVID (AWMF 020-027, 2024)',
    'STIKO-Empfehlungen zur COVID-19-Impfung (RKI, Epidemiologisches Bulletin, 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 62–63', 'Lernkarten S. 194–195', 'Last Minute Pharmakologie S. 199'],
  summary: [
    { h: 'Erreger & Übertragung', points: [
      'SARS-CoV-2: behülltes RNA-Virus (Coronaviridae), Zelleintritt über ACE2-Rezeptor und Protease TMPRSS2',
      'Übertragung v. a. über Tröpfchen und Aerosole, seltener Kontakt; Inkubationszeit 2–14 Tage (aktuelle Varianten meist 2–4 Tage)',
      'Ständige Variantenbildung (Omikron-Sublinien) → Impfstoffe werden angepasst'
    ] },
    { h: 'Klinik & Risikofaktoren', points: [
      'Meist mild: Fieber, Husten, Halsschmerzen, Schnupfen, Abgeschlagenheit, Kopf- und Gliederschmerzen; Geruchs-/Geschmacksverlust (bei Omikron seltener), Diarrhö',
      'Schwerer Verlauf: Dyspnoe als Warnzeichen → interstitielle (virale) Pneumonie, ARDS, Multiorganversagen',
      'Risiko für schweren Verlauf: höheres Alter (v. a. ≥ 60–70), fehlende Impfung, Immunsuppression, chronische Herz-, Lungen-, Nieren-, Lebererkrankung, Diabetes, Adipositas, Trisomie 21',
      'Komplikationen: Thromboembolien, Myokarditis, akutes Nierenversagen, bakterielle Superinfektion, Long-/Post-COVID'
    ] },
    { h: 'Diagnostik', points: [
      'RT-PCR aus tiefem Nasen-/Rachenabstrich = Goldstandard; Ct-Wert als grobes Maß der Viruslast',
      'Antigen-Schnelltest: Ergebnis nach ca. 15 min, geringere Sensitivität',
      'Labor bei stationären Patienten: Blutbild (Lymphopenie), CRP, D-Dimere, LDH, Ferritin, Troponin, Kreatinin',
      'Bildgebung: CT-Thorax mit beidseitigen, peripher/subpleural betonten Milchglastrübungen und Konsolidierungen; Röntgen/Lungensonographie zur Verlaufskontrolle',
      'Wichtige Warnzeichen: SpO₂ < 92–94 %, Atemfrequenz > 22/min'
    ] },
    { h: 'Therapie ambulant & stationär', points: [
      'Mild ohne Risiko: symptomatisch (Paracetamol/Ibuprofen, Flüssigkeit), Pulsoxymetrie bei Risikopatienten',
      'Risikopatient ohne O₂-Bedarf, Symptombeginn ≤ 5 Tage: Nirmatrelvir/Ritonavir p.o. für 5 Tage – Wechselwirkungen (CYP3A4) prüfen; alternativ Remdesivir i.v. für 3 Tage',
      'Mit O₂-Bedarf: Dexamethason 6 mg/Tag für bis zu 10 Tage; Ziel-SpO₂ 92–96 %; Bauchlage auch beim wachen Patienten erwägen',
      'Fortschreitender O₂-Bedarf mit Entzündungsaktivität: zusätzlich Tocilizumab oder Baricitinib',
      'Thromboseprophylaxe mit NMH bei allen stationären Patienten; HFNC/NIV, bei Versagen Intubation und lungenprotektive Beatmung',
      'Kein Dexamethason ohne Sauerstoffbedarf, keine Antibiotika ohne Hinweis auf bakterielle Infektion; (Hydroxy-)Chloroquin und Ivermectin werden nicht empfohlen'
    ] },
    { h: 'Prävention & Impfung', points: [
      'Basisimmunität = 3 Antigenkontakte (Impfung oder Infektion), davon mindestens 1 Impfung',
      'Jährliche Auffrischung im Herbst (mit angepasstem mRNA- oder Proteinimpfstoff) für Personen ≥ 60 Jahre, Risikogruppen ab 6 Monaten, Pflegeheimbewohner, medizinisches/pflegerisches Personal, enge Kontaktpersonen von Hochrisikopatienten',
      'Impfung schützt vor allem vor schweren Verläufen und senkt das Risiko für Long-COVID, verhindert Infektionen aber nur begrenzt',
      'Hygiene: Masken (MNS/FFP2), Lüften, Händehygiene, bei Symptomen zu Hause bleiben; im Krankenhaus Isolierung nach Hygieneplan'
    ] },
    { h: 'Long-/Post-COVID, Meldepflicht & Prüfungsfalle', points: [
      'Long-COVID: Beschwerden > 4 Wochen; Post-COVID: > 12 Wochen, nicht anders erklärbar (Fatigue mit Belastungsintoleranz/PEM, Dyspnoe, Konzentrationsstörung, Riech-/Schmeckstörung)',
      'Bei Post-Exertioneller Malaise kein forciertes Training, sondern Pacing',
      'Meldepflicht: Labornachweis von SARS-CoV-2 namentlich (§ 7 IfSG); Arztmeldung nach § 6 IfSG in der jeweils gültigen Fassung',
      'Falle: Dexamethason erst ab Sauerstoffbedarf – vorher eher schädlich'
    ] }
  ],
  updates: [
    { text: 'Remdesivir: Die Pharmakologie-Quelle (Stand 2021) nennt weder Empfehlung noch Ablehnung. Heute früh im Verlauf für Risikopatienten (3 Tage) bzw. stationär bei geringem O₂-Bedarf erwägbar, nicht mehr bei invasiver Beatmung.', ref: 'S3-Leitlinie COVID-19 (AWMF 113-001LG, 2024)' },
    { text: 'Glukokortikoide: Dexamethason 6 mg/Tag bis 10 Tage ist Standard bei COVID-19 mit Sauerstoffbedarf (Quelle Amboss: „keine routinemäßige Gabe“ – veraltet).', ref: 'S3-Leitlinie COVID-19-Therapie (AWMF 113-001LG, 2024)' },
    { text: 'Für ambulante Risikopatienten früh antiviral mit Nirmatrelvir/Ritonavir; Remdesivir vor allem früh im Verlauf, nicht mehr bei invasiver Beatmung.', ref: 'S3-Leitlinie COVID-19-Therapie (2024)' },
    { text: 'Keine generelle 14-tägige Quarantäne mehr; seit 2023 gibt es keine gesetzliche Isolationspflicht, empfohlen wird bei Symptomen zu Hause zu bleiben. Die AHA+L-Regeln, Grundimmunisierung mit 2 Dosen und halbjährlichen Booster der Lernkarte sind überholt.', ref: 'RKI-Empfehlungen; STIKO (2025)' }
  ],
  bilder: [
    {titel: "Therapie nach Schweregrad", abschnitt: "Therapie ambulant & stationär", text: "Die Stufen richten sich vor allem nach dem Sauerstoffbedarf (Pfeil = schwerer werdend). Ohne O₂ bekommen nur Risikopatienten früh (≤ 5 Tage nach Symptombeginn) ein antivirales Mittel; ab O₂-Bedarf kommt Dexamethason dazu, bei weiter steigendem Bedarf mit Entzündung Tocilizumab oder Baricitinib. Beliebte Prüfungsfrage: Ab wann Dexamethason? – Erst wenn der Patient Sauerstoff braucht.", svg: "<svg viewBox=\"0 0 440 372\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"220\" y=\"16\" text-anchor=\"middle\" class=\"b\">COVID-19: Therapie nach Schweregrad</text><text x=\"110\" y=\"38\" text-anchor=\"middle\" class=\"sm b tmut\">Situation</text><text x=\"305\" y=\"38\" text-anchor=\"middle\" class=\"sm b tmut\">Therapie</text><rect class=\"fok\" x=\"30\" y=\"46\" width=\"160\" height=\"46\" rx=\"6\"/><rect class=\"fp\" x=\"200\" y=\"46\" width=\"236\" height=\"46\" rx=\"6\"/><path class=\"ln thin\" d=\"M190 69 H200\"/><text x=\"110\" y=\"73\" text-anchor=\"middle\" class=\"sm b\">Mild, kein Risiko</text><text x=\"208\" y=\"66\" text-anchor=\"start\" class=\"sm\">Symptomatisch: Paracetamol/Ibuprofen,</text><text x=\"208\" y=\"81\" text-anchor=\"start\" class=\"sm\">Flüssigkeit; kein Dexamethason</text><rect class=\"fok\" x=\"30\" y=\"100\" width=\"160\" height=\"46\" rx=\"6\"/><rect class=\"fp\" x=\"200\" y=\"100\" width=\"236\" height=\"46\" rx=\"6\"/><path class=\"ln thin\" d=\"M190 123 H200\"/><text x=\"110\" y=\"120\" text-anchor=\"middle\" class=\"sm b\">Risikopatient, kein O₂,</text><text x=\"110\" y=\"135\" text-anchor=\"middle\" class=\"sm b\">Symptome ≤ 5 Tage</text><text x=\"208\" y=\"120\" text-anchor=\"start\" class=\"sm\">Nirmatrelvir/Ritonavir p.o. 5 Tage (CYP3A4!)</text><text x=\"208\" y=\"135\" text-anchor=\"start\" class=\"sm\">oder Remdesivir i.v. 3 Tage</text><rect class=\"fwarn\" x=\"30\" y=\"154\" width=\"160\" height=\"46\" rx=\"6\"/><rect class=\"fp\" x=\"200\" y=\"154\" width=\"236\" height=\"46\" rx=\"6\"/><path class=\"ln thin\" d=\"M190 177 H200\"/><text x=\"110\" y=\"181\" text-anchor=\"middle\" class=\"sm b\">Braucht Sauerstoff</text><text x=\"208\" y=\"174\" text-anchor=\"start\" class=\"sm\">Dexamethason 6 mg/Tag bis 10 Tage,</text><text x=\"208\" y=\"189\" text-anchor=\"start\" class=\"sm\">Ziel-SpO₂ 92–96 %, Bauchlage erwägen</text><rect class=\"fwarn\" x=\"30\" y=\"208\" width=\"160\" height=\"46\" rx=\"6\"/><rect class=\"fp\" x=\"200\" y=\"208\" width=\"236\" height=\"46\" rx=\"6\"/><path class=\"ln thin\" d=\"M190 231 H200\"/><text x=\"110\" y=\"228\" text-anchor=\"middle\" class=\"sm b\">O₂-Bedarf steigt,</text><text x=\"110\" y=\"243\" text-anchor=\"middle\" class=\"sm b\">Entzündung aktiv</text><text x=\"208\" y=\"235\" text-anchor=\"start\" class=\"sm\">+ Tocilizumab oder Baricitinib</text><rect class=\"fbad\" x=\"30\" y=\"262\" width=\"160\" height=\"46\" rx=\"6\"/><rect class=\"fp\" x=\"200\" y=\"262\" width=\"236\" height=\"46\" rx=\"6\"/><path class=\"ln thin\" d=\"M190 285 H200\"/><text x=\"110\" y=\"289\" text-anchor=\"middle\" class=\"sm b\">Atemversagen</text><text x=\"208\" y=\"282\" text-anchor=\"start\" class=\"sm\">HFNC/NIV → Intubation,</text><text x=\"208\" y=\"297\" text-anchor=\"start\" class=\"sm\">lungenprotektive Beatmung</text><path class=\"ln\" d=\"M14 50 V312\" stroke-width=\"2\"/><path class=\"ln\" d=\"M10 304 L14 314 L18 304\" stroke-width=\"2\"/><text x=\"9\" y=\"180\" text-anchor=\"middle\" class=\"sm\" transform=\"rotate(-90 9 180)\">schwerer</text><rect class=\"fa\" x=\"30\" y=\"322\" width=\"406\" height=\"22\" rx=\"6\"/><text x=\"233\" y=\"337\" text-anchor=\"middle\" class=\"sm b\">Alle stationären Patienten: Thromboseprophylaxe mit NMH</text><text x=\"233\" y=\"362\" text-anchor=\"middle\" class=\"sm b tbad\">Falle: Dexamethason ohne Sauerstoffbedarf schadet eher</text></svg>"}
  ],
  notes: {
    'behülltes RNA-Virus': 'Das Virus hat eine äußere Fetthülle. Seife und Desinfektionsmittel zerstören sie leicht.',
    'ACE2-Rezeptor': 'Eiweiß auf Zellen in Lunge, Gefäßen, Darm. Das Virus dockt daran an, um in die Zelle zu gelangen.',
    'Protease TMPRSS2': 'Ein Enzym der Wirtszelle, das das Spike-Eiweiß des Virus „schneidet“, damit es mit der Zelle verschmelzen kann.',
    'Trisomie 21': 'Down-Syndrom. Diese Menschen haben ein deutlich erhöhtes Risiko für schwere Verläufe.',
    'Long-/Post-COVID': 'Beschwerden, die Wochen bis Monate nach der Infektion bleiben oder neu auftreten (Erschöpfung, Atemnot, Konzentrationsstörung).',
    'Ct-Wert': 'Zahl der PCR-Zyklen, bis das Virus nachweisbar ist. Niedriger Wert = viel Virus.',
    'Lymphopenie': 'Zu wenige Lymphozyten im Blut. Bei COVID häufig und mit schwerem Verlauf verbunden.',
    'Ferritin': 'Speichereiweiß für Eisen, das bei starker Entzündung stark steigt. Hohe Werte zeigen eine heftige Entzündungsreaktion.',
    'Milchglastrübungen': 'Im CT ist die Lunge leicht grau „verschleiert“, Gefäße sind darin noch sichtbar. Die Alveolen sind teilweise mit Flüssigkeit oder Entzündung gefüllt.',
    'Konsolidierungen': 'Dichte, weiße Bereiche: Die Alveolen sind vollständig gefüllt, keine Luft mehr darin.',
    'Nirmatrelvir/Ritonavir': 'Tablette gegen das Virus. Nirmatrelvir hemmt die Virusvermehrung, Ritonavir bremst dessen Abbau in der Leber, damit es länger wirkt.',
    'Wechselwirkungen (CYP3A4)': 'Ritonavir hemmt das Leberenzym CYP3A4 stark. Viele andere Medikamente (z. B. manche Statine, Antikoagulanzien) werden dann nicht abgebaut und können überdosiert wirken.',
    'Bauchlage auch beim wachen Patienten': 'Auch ohne Beatmung kann sich der Patient auf den Bauch legen. Die Rückenpartien der Lunge werden besser belüftet, die Sättigung steigt.',
    'Tocilizumab oder Baricitinib': 'Medikamente, die die überschießende Entzündung dämpfen (Tocilizumab blockiert Interleukin-6, Baricitinib einen Signalweg in den Zellen).',
    'Basisimmunität': 'Grundschutz, den das Immunsystem nach mehreren Kontakten mit dem Virus oder Impfstoff aufgebaut hat.',
    'PEM': 'Post-exertionelle Malaise: Schon nach kleiner Anstrengung verschlechtert sich der Zustand für Tage deutlich.',
    'Pacing': 'Die eigenen Kräfte genau einteilen und unter der Belastungsgrenze bleiben, um Rückfälle zu vermeiden.',
    'vorher eher schädlich': 'Ohne Sauerstoffbedarf kämpft das Immunsystem noch gegen das Virus. Kortison würde diese Abwehr schwächen, statt nur die schädliche Entzündung zu dämpfen.',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Die Lungenkapillaren werden durchlässig, die Alveolen laufen voll Flüssigkeit, es entsteht eine schwere Hypoxie trotz Sauerstoffgabe.',
    'COVID-19': 'Coronavirus Disease 2019: die Erkrankung durch das Virus SARS-CoV-2.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber; steigt bei bakteriellen Infektionen stark, bei Viren meist nur leicht.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; deutlich genauer als das Röntgenbild, aber mit höherer Strahlendosis.',
    'DOAK': 'Direkte orale Antikoagulanzien: Blutverdünner als Tablette (Apixaban, Rivaroxaban, Edoxaban, Dabigatran), ohne INR-Kontrolle.',
    'FFP2': 'Atemschutzmaske der Klasse 2 (filtering face piece): filtert mindestens 94 % der Partikel und schützt so auch den Träger.',
    'HFNC': 'High-Flow Nasal Cannula: angewärmter, befeuchteter Sauerstoff mit hohem Fluss (bis 60 l/min) über eine Nasenbrille.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland u. a. Meldepflicht und Schutzmaßnahmen bei Infektionskrankheiten.',
    'LDH': 'Laktatdehydrogenase: Enzym in fast allen Zellen; steigt, wenn Gewebe zerfällt (Hämolyse, Tumor, Lungenschaden).',
    'Long-COVID': 'Beschwerden, die länger als 4 Wochen nach einer COVID-19-Erkrankung anhalten oder neu auftreten (z. B. Erschöpfung, Atemnot, Konzentrationsstörung).',
    'MNS': 'Mund-Nasen-Schutz, OP-Maske: schützt vor allem andere vor den eigenen Tröpfchen.',
    'NIV': 'Nicht-invasive Beatmung: Beatmung über eine dicht sitzende Maske statt über einen Tubus; der Patient bleibt wach und kann sprechen.',
    'NMH': 'Niedermolekulares Heparin (z. B. Enoxaparin): Spritze unter die Haut zur Thromboseprophylaxe oder -therapie.',
    'RT-PCR': 'Reverse-Transkriptase-PCR: schreibt RNA-Viren (z. B. Influenza, SARS-CoV-2) zuerst in DNA um und weist sie dann per PCR nach.',
    'SARS-CoV-2': 'Severe Acute Respiratory Syndrome Coronavirus 2: das Coronavirus, das COVID-19 auslöst.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen in Deutschland heraus.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Pulsoxymeter (S = Sättigung, p = pulsoxymetrisch). Normal ≥ 94–95 %.',
    'mRNA': 'Messenger-RNA, Boten-RNA: Bauanleitung für ein Eiweiß. mRNA-Impfstoffe lassen die Körperzellen kurz das Virus-Spike-Protein bilden.'
  },
  flashcards: [
    { q: 'Über welchen Rezeptor dringt SARS-CoV-2 in die Zelle ein?', a: 'ACE2 (mit der Protease TMPRSS2).' },
    { q: 'Goldstandard der COVID-19-Diagnostik?', a: 'RT-PCR aus Nasen-/Rachenabstrich.' },
    { q: 'Typischer CT-Befund bei COVID-Pneumonie?', a: 'Beidseitige, peripher/subpleural betonte Milchglastrübungen, später Konsolidierungen.' },
    { q: 'Wann und wie dosiert wird Dexamethason gegeben?', a: 'Bei Sauerstoffbedarf: 6 mg/Tag für bis zu 10 Tage.' },
    { q: 'Orale antivirale Therapie für ambulante Risikopatienten?', a: 'Nirmatrelvir/Ritonavir für 5 Tage, Beginn ≤ 5 Tage nach Symptombeginn.' },
    { q: 'Wichtigstes Problem von Nirmatrelvir/Ritonavir?', a: 'Wechselwirkungen durch CYP3A4-Hemmung (Ritonavir), z. B. mit Statinen, DOAK, Tacrolimus, Amiodaron.' },
    { q: 'Ab wann spricht man von Post-COVID?', a: 'Beschwerden länger als 12 Wochen nach Infektion.' },
    { q: 'Wem empfiehlt die STIKO eine jährliche COVID-Auffrischung?', a: 'Personen ≥ 60 Jahre, Risikogruppen ab 6 Monaten, Pflegeheimbewohner, Personal in Medizin/Pflege, enge Kontakte von Hochrisikopatienten.' },
    { q: 'Was ist bei allen stationären COVID-Patienten indiziert?', a: 'Medikamentöse Thromboseprophylaxe mit NMH.' }
  ],
  pruefung: [
    { q: 'Ein 72-jähriger Patient mit positivem SARS-CoV-2-PCR hat eine SpO₂ von 89 % und Atemfrequenz 26/min. Wie gehen Sie vor?', a: 'Der Patient hat einen schweren Verlauf mit Hypoxämie und muss stationär mit Monitoring und Isolierung aufgenommen werden. Ich gebe Sauerstoff mit dem Ziel einer Sättigung von 92 bis 96 Prozent, erhebe Labor mit Blutbild, CRP, D-Dimeren, Troponin und Nierenwerten, eine BGA und ein Röntgen-Thorax oder CT. Medikamentös beginne ich Dexamethason 6 mg täglich für bis zu 10 Tage, eine Thromboseprophylaxe mit niedermolekularem Heparin und erwäge früh Remdesivir. Steigt der Sauerstoffbedarf, ergänze ich Tocilizumab oder Baricitinib und eskaliere über High-Flow oder NIV; bei Versagen informiere ich frühzeitig die Intensivstation.' },
    { q: 'Eine 68-jährige Patientin mit Diabetes hat seit 2 Tagen Halsschmerzen und Husten, der Schnelltest ist positiv, die Sättigung normal. Was empfehlen Sie?', a: 'Sie hat einen milden Verlauf, gehört aber zur Risikogruppe. Ich empfehle eine frühe antivirale Therapie mit Nirmatrelvir/Ritonavir für 5 Tage, nachdem ich ihre Medikamente auf Wechselwirkungen geprüft und die Nierenfunktion beachtet habe. Symptomatisch kann sie Paracetamol nehmen und sollte ausreichend trinken. Ich erkläre ihr die Warnzeichen wie Luftnot, Brustschmerz oder Verwirrtheit, bei denen sie sich sofort melden muss, und empfehle, bis zur Besserung zu Hause zu bleiben und Kontakt zu gefährdeten Personen zu meiden.' },
    { q: 'Was wissen Sie über Long-COVID?', a: 'Long-COVID bezeichnet Beschwerden, die länger als vier Wochen nach der Infektion bestehen, Post-COVID solche über zwölf Wochen, die nicht anders erklärbar sind. Häufig sind Fatigue, Belastungsintoleranz mit Verschlechterung nach Anstrengung, Dyspnoe, Konzentrations- und Gedächtnisstörungen sowie Riech- und Schmeckstörungen. Die Diagnose ist eine Ausschlussdiagnose, daher schließe ich organische Ursachen wie Lungenembolie, Myokarditis oder Anämie aus. Die Therapie ist symptomorientiert und multimodal; bei Belastungsintoleranz empfehle ich Pacing statt forciertem Training. Die Impfung senkt das Risiko für Long-COVID.' }
  ]
});
