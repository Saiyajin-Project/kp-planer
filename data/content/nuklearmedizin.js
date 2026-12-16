STUDY_CONTENT.add({
  units: ['nuklearmedizin'],
  title: 'Szintigraphie, Radioiodtherapie und Strahlentherapie',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'Strahlenschutzgesetz (StrlSchG 2017) und Strahlenschutzverordnung (StrlSchV 2018)',
    'EANM-Leitlinie Radioiodtherapie benigner Schilddrüsenerkrankungen (EANM 2023)',
    'ETA-Leitlinie Management der Basedow-Hyperthyreose (European Thyroid Association 2018)',
    'S3-Leitlinie Mammakarzinom (AWMF 032-045OL, Version 4.4, 2021) – Hypofraktionierung'
  ],
  sources: ['Amboss-Zusammenfassung S. 586–588', '444 S. 794–795 (Prüfungsfragen Szintigraphie, Strahlenschutz)', 'Innere Medizin in Frage und Antwort S. 52–53 und 88', 'Lehrbuch KP Medizin S. 177 und 227 (PET/CT im Staging)'],
  summary: [
    { h: 'Szintigraphie – Prinzip', points: [
      'Radioaktiv markierte Substanz (Radiopharmakon/Tracer) wird meist i.v. gegeben, reichert sich funktionsabhängig an; die Gammakamera misst die Gammastrahlung → Funktionsbild (nicht in erster Linie Anatomie)',
      'Häufigstes Nuklid: Technetium-99m (Gammastrahler, Halbwertszeit ca. 6 h); daneben Iod-123 (Diagnostik) und Iod-131 (Therapie)',
      'Planar = zweidimensional; SPECT = rotierende Gammakamera mit Schnittbildern (Einzelphotonen); SPECT/CT bzw. PET/CT verbinden Funktion mit Anatomie',
      'PET: Positronenstrahler (meist Fluor-18, Halbwertszeit ca. 110 min; Gallium-68) – Positron zerstrahlt mit einem Elektron zu zwei gegenläufigen 511-keV-Photonen; SPECT ist keine Variante der PET'
    ] },
    { h: 'Wichtige Untersuchungen', points: [
      'Schilddrüse (⁹⁹ᵐTc-Pertechnetat): heißer Knoten = autonom, fast nie maligne; kalter Knoten = funktionslos → Sonographie, ggf. Feinnadelpunktion (Karzinomrisiko gering, aber relevant); Uptake (TcTU) zur Planung der Radioiodtherapie; Sonographie zeigt die Form, Szintigraphie die Funktion – beide ergänzen sich',
      'Nach jodhaltigem Kontrastmittel ist die Schilddrüse für ca. 4–6 Wochen mit Iod gesättigt und nimmt kaum Tracer auf → Szintigraphie (und Radioiodtherapie) erst danach sinnvoll; deshalb Szintigraphie vor einem geplanten Kontrastmittel-CT',
      'Skelett (⁹⁹ᵐTc-Phosphonate): Knochenmetastasen (Prostata, Mamma, Lunge, Niere), Osteomyelitis, okkulte Frakturen, Lockerung von Prothesen',
      'Lungenventilations-/Perfusionsszintigraphie: Lungenembolie bei Kontraindikation gegen CT-Kontrastmittel und in der Schwangerschaft; Mismatch (Perfusionsdefekt bei erhaltener Ventilation) spricht für Embolie; auch bei chronisch-thromboembolischer pulmonaler Hypertonie',
      'Myokardperfusions-SPECT (Belastung/Ruhe): Ischämienachweis bei KHK-Verdacht; Nierenfunktionsszintigraphie (MAG3): seitengetrennte Funktion, Abflussstörung',
      'FDG-PET/CT: erhöhter Glukosestoffwechsel – Staging (Lymphome, Bronchialkarzinom), Rezidivsuche, Fieber unklarer Ursache, Vitalitätsdiagnostik des Herzmuskels, Demenzdiagnostik; falsch positiv bei Entzündung; PSMA-PET beim Prostatakarzinom; beim Hodgkin-Lymphom ersetzt ein unauffälliges PET/CT die Knochenmarkbiopsie und steuert die Therapie, beim Ösophaguskarzinom gehört es zum Staging'
    ] },
    { h: 'Radioiodtherapie (RIT)', points: [
      'Iod-131 (oral als Natriumiodid) wird von Thyreozyten aufgenommen; Betastrahlung (Reichweite im Gewebe nur ca. 1–2 mm) zerstört gezielt Schilddrüsengewebe; Gammaanteil erlaubt Bildgebung; physikalische Halbwertszeit ca. 8 Tage',
      'Indikationen: funktionelle Autonomie (uni-/multifokal), Morbus Basedow (Rezidiv oder Versagen der Thyreostatika, als definitive Therapie), Strumaverkleinerung, differenziertes (papilläres/follikuläres) Schilddrüsenkarzinom nach Thyreoidektomie',
      'Nicht wirksam beim medullären (C-Zell) und anaplastischen Karzinom (speichern kein Iod)',
      'Kontraindikationen: Schwangerschaft und Stillzeit (vorher Schwangerschaft ausschließen, danach mehrere Monate sicher verhüten); Iodkontamination (z. B. Kontrastmittel, Amiodaron) mindert die Wirkung',
      'In Deutschland nur stationär auf einer nuklearmedizinischen Therapiestation (Strahlenschutz, Entlassung erst unterhalb der Grenzwerte der Ortsdosisleistung)'
    ] },
    { h: 'RIT – Nebenwirkungen und Nachsorge', points: [
      'Hypothyreose: häufig, beim Morbus Basedow meist Therapieziel → lebenslang L-Thyroxin und TSH-Kontrollen',
      'Strahlenthyreoiditis (Schwellung, Schmerz, vorübergehende Hyperthyreose), Sialadenitis, Geschmacksstörung, Übelkeit/Gastritis',
      'Endokrine Orbitopathie kann sich beim Basedow nach RIT verschlechtern → Glukokortikoid-Prophylaxe bei Risiko (z. B. Raucher, aktive Orbitopathie), Rauchstopp',
      'Bei hohen kumulativen Aktivitäten (Karzinom) seltene Spätfolgen: Zweitmalignome, Knochenmarkschädigung, Lungenfibrose bei diffusen Lungenmetastasen; bei benignen Erkrankungen kein relevant erhöhtes Krebsrisiko'
    ] },
    { h: 'Strahlentherapie – Prinzip', points: [
      'Dritte Säule der Tumortherapie neben Operation und Systemtherapie; ionisierende Strahlung schädigt die DNA (direkt und über Radikale) → Zelltod v. a. teilungsaktiver Zellen; Dosis in Gray (Gy)',
      'Fraktionierung schont gesundes Gewebe (Reparatur zwischen den Sitzungen): konventionell 1,8–2,0 Gy pro Tag, 5 × pro Woche; Hypofraktionierung (weniger, höhere Einzeldosen) z. B. nach brusterhaltender Operation Standard',
      'Teletherapie (perkutan, Linearbeschleuniger, aus mehreren Richtungen; Stereotaxie/Radiochirurgie mit sehr hoher, präziser Dosis); Brachytherapie (Quelle im oder am Tumor: Afterloading, Seeds)',
      'Einsatz: kurativ (primär, z. B. Larynx-, Prostata-, Analkarzinom als Radiochemotherapie), neoadjuvant (Downstaging, z. B. Rektumkarzinom), adjuvant (z. B. nach brusterhaltender Mammakarzinom-OP), palliativ (Knochenschmerz, Rückenmarkkompression, Hirnmetastasen, Blutung)',
      'Gutartige Indikationen in niedriger Dosis: Arthrose- und Sehnenschmerz (z. B. Fersensporn), endokrine Orbitopathie, Prophylaxe heterotoper Ossifikationen, Keloid'
    ] },
    { h: 'Strahlentherapie – Nebenwirkungen', points: [
      'Akut (während und bis ca. 90 Tage danach): Müdigkeit, Übelkeit, Radiodermatitis, Mukositis (Stomatitis, Ösophagitis mit Dysphagie, Enteritis mit Diarrhö, Zystitis, Proktitis), Blutbildveränderungen bei Bestrahlung großer Knochenmarkareale',
      'Strahlenpneumonitis typisch wenige Wochen bis Monate nach Thoraxbestrahlung (Husten, Dyspnoe, Fieber) → Glukokortikoide',
      'Spät (Monate bis Jahre): Fibrose (Lunge, Haut, Darm), Strikturen, Lymphödem, KHK und Herzklappenschäden, Hypothyreose nach Halsbestrahlung, Infertilität, Leukenzephalopathie/kognitive Störungen nach Schädelbestrahlung',
      'Zweitmalignome (z. B. Mammakarzinom nach Mantelfeldbestrahlung beim Hodgkin-Lymphom, Sarkome im Feld, Schilddrüsenkarzinom)'
    ] }
  ],
  updates: [
    { text: 'Quelle: „SPECT ist eine Variante der PET“. Falsch – SPECT arbeitet mit Einzelphotonen-Strahlern (z. B. ⁹⁹ᵐTc) und rotierender Gammakamera, PET mit Positronenstrahlern und Koinzidenzmessung.', ref: 'Nuklearmedizinische Grundlagen' },
    { text: 'Quelle nennt ein Risiko für Sekundärmalignome/Leukämie von etwa 1 % nach Radioiodtherapie. Für die RIT gutartiger Schilddrüsenerkrankungen ist kein relevant erhöhtes Krebsrisiko belegt; ein geringer Anstieg betrifft hohe kumulative Aktivitäten beim Schilddrüsenkarzinom.', ref: 'EANM-Leitlinie Radioiodtherapie benigner Schilddrüsenerkrankungen (2023)' },
    { text: 'Nach brusterhaltender Operation ist die hypofraktionierte Bestrahlung (z. B. ca. 40 Gy in 15 Fraktionen) Standard statt konventioneller Fraktionierung.', ref: 'S3-Leitlinie Mammakarzinom (2021)' }
  ],
  flashcards: [
    { q: 'Welches Nuklid wird für die Schilddrüsenszintigraphie meist verwendet?', a: '⁹⁹ᵐTc-Pertechnetat.' },
    { q: 'Was bedeutet ein heißer Schilddrüsenknoten?', a: 'Funktionelle Autonomie; fast nie maligne.' },
    { q: 'Was ist bei einem kalten Knoten der nächste Schritt?', a: 'Sonographie (Risikostratifizierung) und ggf. Feinnadelpunktion.' },
    { q: 'Welcher Tracer wird bei der PET meist verwendet?', a: '¹⁸F-Fluordesoxyglukose (FDG).' },
    { q: 'Halbwertszeit von Iod-131?', a: 'Ca. 8 Tage.' },
    { q: 'Wie lange nach jodhaltigem Kontrastmittel ist eine Schilddrüsenszintigraphie nicht aussagekräftig?', a: 'Ca. 4–6 Wochen (Schilddrüse mit Iod gesättigt, kaum Traceraufnahme).' },
    { q: 'Wichtigste Kontraindikation der Radioiodtherapie?', a: 'Schwangerschaft und Stillzeit.' },
    { q: 'Welche Schilddrüsenkarzinome sprechen nicht auf Radioiod an?', a: 'Medulläres und anaplastisches Karzinom.' },
    { q: 'Häufigste Folge der RIT beim Morbus Basedow?', a: 'Hypothyreose (lebenslang L-Thyroxin).' },
    { q: 'Übliche konventionelle Einzeldosis der Strahlentherapie?', a: '1,8–2,0 Gy pro Tag, 5 × pro Woche.' },
    { q: 'Was ist Brachytherapie?', a: 'Bestrahlung mit der Quelle im oder direkt am Tumor (z. B. Afterloading, Seeds).' }
  ],
  pruefung: [
    { q: 'Wann ist eine Schilddrüsenszintigraphie indiziert und was sagt sie aus?', a: 'Die Szintigraphie ist sinnvoll bei Schilddrüsenknoten über etwa 1 cm, besonders bei niedrigem oder niedrig-normalem TSH, und bei Hyperthyreose zur Unterscheidung von Autonomie und Morbus Basedow. Sie zeigt die Funktion: Ein heißer Knoten speichert vermehrt und entspricht einer Autonomie, die fast nie bösartig ist. Ein kalter Knoten speichert nicht; hier beurteile ich ihn sonographisch und punktiere bei Malignitätskriterien. Vor der Untersuchung darf möglichst kein jodhaltiges Kontrastmittel gegeben worden sein, sonst ist die Aussage eingeschränkt.' },
    { q: 'Wie klären Sie eine Patientin über eine Radioiodtherapie bei Morbus Basedow auf?', a: 'Ich erkläre, dass sie radioaktives Iod als Kapsel einnimmt, das sich fast nur in der Schilddrüse anreichert und dort das überaktive Gewebe von innen bestrahlt. Die Behandlung erfolgt in Deutschland stationär für einige Tage, bis die Strahlung unter die Entlassungsgrenze gefallen ist. Eine Schwangerschaft muss vorher ausgeschlossen werden, sie darf nicht stillen und muss danach mehrere Monate sicher verhüten. Häufig entsteht eine Unterfunktion, die mit L-Thyroxin gut behandelbar ist; selten treten eine Entzündung der Schilddrüse oder der Speicheldrüsen auf. Bei Augenbeteiligung kann sich die Orbitopathie verschlechtern, daher bekommt sie ggf. Kortison und sollte nicht rauchen.' },
    { q: 'Welche Nebenwirkungen der Strahlentherapie kennen Sie?', a: 'Man unterscheidet akute und späte Nebenwirkungen. Akut, also während und bis etwa drei Monate nach der Therapie, treten Müdigkeit, Hautrötung bis Radiodermatitis und Schleimhautentzündungen auf – je nach Feld Stomatitis, Ösophagitis, Enteritis, Zystitis oder Proktitis. Nach Thoraxbestrahlung ist eine Strahlenpneumonitis nach Wochen bis Monaten typisch. Spätfolgen nach Monaten bis Jahren sind Fibrosen, Strikturen, Lymphödem, Herzschäden, Hypothyreose, Infertilität und Zweitmalignome. Die Fraktionierung und moderne, zielgenaue Techniken sollen diese Schäden am gesunden Gewebe gering halten.' }
  ],
  mcqs: [
    { q: 'Welche Aussage zur Radioiodtherapie ist richtig?', options: ['Sie wird beim medullären Schilddrüsenkarzinom eingesetzt', 'Sie erfolgt in Deutschland ambulant', 'Jodhaltiges Kontrastmittel kurz vorher mindert die Wirksamkeit', 'Eine Hypothyreose ist eine seltene Folge'], answer: 2, explain: 'A falsch: C-Zellen speichern kein Iod. B falsch: in Deutschland stationär. C richtig: das stabile Iod blockiert die Aufnahme von Iod-131. D falsch: Hypothyreose ist häufig, beim Basedow sogar Ziel.' }
  ]
});
