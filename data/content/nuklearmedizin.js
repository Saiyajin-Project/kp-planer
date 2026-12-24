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
  notes: {
    'Szintigraphie': 'Der Patient bekommt eine kleine Menge eines radioaktiven Stoffs, eine Kamera misst, wo er sich sammelt. Man sieht, wie ein Organ arbeitet, nicht genau, wie es aussieht.',
    'Radiopharmakon/Tracer': 'Zwei Teile: ein Stoff, der in ein bestimmtes Gewebe geht, und ein radioaktives Atom, das ihn sichtbar macht. Die Menge ist so klein, dass sie im Körper sonst nichts bewirkt.',
    'Gammakamera': 'Gerät, das Gammastrahlen aus dem Körper auffängt. Anders als beim Röntgen strahlt der Patient, nicht das Gerät.',
    'Technetium-99m': 'Das übliche radioaktive Atom der Diagnostik. Es sendet Gammastrahlen, die gut messbar sind, und nach etwa 6 Stunden ist die Hälfte zerfallen. Darum ist die Belastung gering.',
    'Halbwertszeit': 'Zeit, bis die Hälfte der radioaktiven Atome zerfallen ist. Kurz ist gut für die Diagnostik (wenig Belastung), länger ist nötig für die Therapie.',
    'Iod-123': 'Radioaktives Jod für die Diagnostik: Es sendet Gammastrahlen, aber keine gewebezerstörende Betastrahlung. Nicht mit Iod-131 zur Therapie verwechseln.',
    'SPECT': 'Single Photon Emission Computed Tomography: Die Gammakamera dreht sich um den Patienten, der Computer rechnet Schnittbilder. So kann man die Tiefe eines Herdes bestimmen.',
    'CT': 'Computertomographie. Kombiniert mit PET oder SPECT zeigt das CT den genauen Ort und die Nuklearmedizin die Aktivität an diesem Ort.',
    'PET': 'Positronen-Emissions-Tomographie: Der Stoff sendet Positronen. Treffen sie auf Elektronen, entstehen zwei Strahlen in Gegenrichtung. So findet das Gerät den Ort sehr genau, genauer als SPECT.',
    '511-keV-Photonen': 'keV = Kiloelektronenvolt, Maß für die Energie. Beide Strahlen fliegen gleichzeitig in Gegenrichtung. Nur wenn zwei Detektoren gleichzeitig etwas messen, zählt das Gerät es.',
    'heißer Knoten': 'Dieser Knoten nimmt mehr Stoff auf als das übrige Schilddrüsengewebe, er bildet selbstständig Hormone. Eine Punktion ist meist nicht nötig, weil er fast nie Krebs ist.',
    'kalter Knoten': 'Dieser Knoten nimmt keinen Stoff auf. Er kann Zyste, Narbe, gutartiger Knoten oder selten Krebs sein. Darum schaut man ihn im Ultraschall genau an.',
    'TcTU': 'Technetium-Uptake: Anteil des Technetiums in Prozent, den die Schilddrüse aufnimmt. Er zeigt, wie aktiv sie ist. Hoch bei Basedow, niedrig bei Thyreoiditis oder nach Kontrastmittel.',
    'mit Iod gesättigt': 'Die Schilddrüse hat so viel Jod aus dem Kontrastmittel bekommen, dass sie kein weiteres aufnimmt. Auf Station heißt das: erst Szintigraphie, dann Kontrastmittel-CT planen, falls das CT warten kann.',
    '⁹⁹ᵐTc-Phosphonate': 'Technetium an einen Stoff gekoppelt, der sich in Knochen mit aktivem Umbau einlagert. Er zeigt Metastasen, Brüche und Entzündungen. Welche Ursache vorliegt, klärt meist erst Röntgen, CT oder MRT.',
    'okkulte Frakturen': 'Knochenbrüche, die man im Röntgenbild nicht sieht. Der Patient hat Schmerzen, das Bild ist normal. Heute klärt man das meist mit MRT oder CT.',
    'Mismatch': 'Belüftung und Durchblutung passen nicht zusammen: Luft kommt an, Blut nicht. Das spricht für ein Gerinnsel in der Lungenarterie. Bei einer Pneumonie fehlt meist beides.',
    'chronisch-thromboembolischer pulmonaler Hypertonie': 'Alte, nicht aufgelöste Lungenembolien erhöhen dauerhaft den Druck im Lungenkreislauf. Man denkt daran, wenn 3 Monate nach einer Embolie noch Luftnot besteht. Die Szintigraphie ist dann der wichtigste Suchtest.',
    'Myokardperfusions-SPECT': 'Zeigt die Durchblutung des Herzmuskels in Ruhe und unter Belastung. Fehlt sie nur unter Belastung, ist es eine Ischämie. Fehlt sie auch in Ruhe, ist es eher eine Narbe.',
    'KHK': 'Koronare Herzkrankheit: verengte Herzkranzgefäße. Unter Belastung bekommt der Herzmuskel zu wenig Blut, das macht die Szintigraphie sichtbar.',
    'MAG3': 'Mercaptoacetyltriglycin, an Technetium gekoppelt: Stoff, den die Niere rasch ausscheidet. Man sieht, wie viel Prozent jede Niere leistet. Wichtig, bevor man eine Niere entfernt.',
    'FDG-PET': 'PET mit radioaktivem Zucker. Viele Tumoren verbrauchen viel Zucker und leuchten. Der Patient muss nüchtern sein und einen normalen Blutzucker haben, sonst nehmen die Tumorzellen den Stoff schlechter auf.',
    'FDG': 'Fluordesoxyglukose: Traubenzucker mit radioaktivem Fluor-18. Die Zelle nimmt ihn auf, kann ihn aber nicht weiter abbauen. Er bleibt liegen und wird messbar.',
    'Rezidivsuche': 'Suche, ob ein behandelter Tumor zurückgekommen ist (Rezidiv = Rückfall).',
    'falsch positiv bei Entzündung': 'Auch Entzündungszellen verbrauchen viel Zucker und leuchten. Ein heller Lymphknoten kann also Tumor, Infekt oder Sarkoidose sein. Im Zweifel braucht man eine Biopsie.',
    'PSMA-PET': 'PSMA = prostataspezifisches Membranantigen, sitzt auf Prostatakrebszellen. Ein radioaktiver Stoff bindet daran und zeigt auch sehr kleine Metastasen. Nicht mit PSA verwechseln, dem Blutwert.',
    'RIT': 'Radioiodtherapie: Behandlung mit radioaktivem Jod (Iod-131). Die Schilddrüse sammelt es selbst ein und wird von innen bestrahlt.',
    'Thyreozyten': 'Schilddrüsenzellen, die Hormone bilden. Sie nehmen als fast einzige Körperzellen viel Jod auf, darum trifft die Behandlung gezielt sie.',
    'Betastrahlung': 'Schnelle Elektronen, die nur etwa 1–2 mm weit kommen. Sie zerstören die Zelle, in der das Jod liegt, und die Nachbarn. Das Gewebe weiter weg bleibt geschont.',
    'funktionelle Autonomie': 'Teile der Schilddrüse bilden Hormone, ohne auf das Steuerhormon TSH zu hören. Unifokal = ein Knoten, multifokal = mehrere.',
    'Thyreostatika': 'Medikamente, die die Hormonbildung hemmen, z. B. Thiamazol. Beim Basedow gibt man sie etwa 12–18 Monate. Kommt die Krankheit zurück, folgt Radioiod oder Operation.',
    'differenziertes': 'Die Krebszellen ähneln noch normalen Schilddrüsenzellen und nehmen Jod auf. Nur deshalb wirkt Radioiod auch gegen Metastasen.',
    'medullären (C-Zell)': 'Dieser Krebs entsteht aus den C-Zellen, die Calcitonin bilden, nicht aus Schilddrüsenhormon-Zellen. C-Zellen nehmen kein Jod auf, darum hilft hier vor allem die Operation.',
    'anaplastischen': 'Völlig entartete, sehr aggressive Krebszellen. Sie haben die Fähigkeit verloren, Jod aufzunehmen.',
    'Iodkontamination': 'Der Körper hat schon viel normales Jod bekommen, z. B. durch Kontrastmittel oder Amiodaron. Die Schilddrüse ist „satt“ und nimmt das radioaktive Jod nicht auf. Darum vor der Therapie gezielt danach fragen.',
    'Ortsdosisleistung': 'Strahlung, die man in einem festen Abstand vom Patienten pro Stunde misst. Erst wenn sie unter dem Grenzwert liegt, darf er nach Hause. So werden Familie und Umgebung geschützt.',
    'TSH': 'Steuerhormon der Hypophyse für die Schilddrüse. Hoch = Schilddrüse arbeitet zu wenig, niedrig = zu viel. Nach Radioiod kontrolliert man es regelmäßig, um die Unterfunktion früh zu behandeln.',
    'Strahlenthyreoiditis': 'Entzündung der Schilddrüse durch die Bestrahlung, meist in den ersten Tagen. Zerstörte Zellen geben gespeicherte Hormone ab, darum kurz Überfunktion. Kühlen und Entzündungshemmer helfen.',
    'Sialadenitis': 'Entzündung der Speicheldrüsen. Auch sie nehmen etwas Jod auf. Viel trinken und saure Bonbons regen den Speichel an.',
    'Endokrine Orbitopathie': 'Augenbeteiligung beim Morbus Basedow: Antikörper lassen das Gewebe hinter dem Auge anschwellen. Die Augen treten hervor, Doppelbilder sind möglich. Rauchen verschlechtert sie deutlich.',
    'kumulativen Aktivitäten': 'Summe aller radioaktiven Dosen über mehrere Behandlungen, gemessen in Becquerel. Je höher die Summe, desto größer das Risiko für Spätfolgen.',
    'Zweitmalignome': 'Neue, andere Krebserkrankungen, die durch die Behandlung entstehen, oft erst nach vielen Jahren. Darum ist die Nachsorge lang.',
    'DNA': 'Erbsubstanz der Zelle. Strahlung zerbricht sie. Gesunde Zellen reparieren den Schaden meist besser als Tumorzellen, darauf beruht die Strahlentherapie.',
    'Radikale': 'Sehr reaktive Teilchen, die entstehen, wenn Strahlung Wasser in der Zelle spaltet. Sie greifen die DNA an. Dafür braucht es Sauerstoff, schlecht durchblutete Tumoren sind darum weniger empfindlich.',
    'Gray (Gy)': 'Maß für die Energie, die das Gewebe pro Kilogramm aufnimmt. In der Strahlentherapie benutzt man Gray, im Strahlenschutz Sievert, weil dort das Risiko zählt.',
    'Fraktionierung': 'Die Gesamtdosis wird auf viele kleine Sitzungen verteilt. In den Pausen repariert sich gesundes Gewebe, der Tumor weniger. Darum kommen Patienten über Wochen fast täglich.',
    'Hypofraktionierung': 'Weniger Sitzungen mit höherer Einzeldosis. Bei Brustkrebs ist das genauso wirksam und für die Patientin bequemer: etwa 3 statt 5–6 Wochen.',
    'Teletherapie': 'Bestrahlung von außen durch die Haut (tele = fern). Der Patient spürt davon nichts und strahlt danach nicht.',
    'Linearbeschleuniger': 'Gerät, das Elektronen stark beschleunigt und damit sehr energiereiche Strahlen erzeugt. Es dreht sich um den Patienten. Im Tumor treffen sich die Strahlen, die Haut wird geschont.',
    'Stereotaxie/Radiochirurgie': 'Sehr genaue Bestrahlung eines kleinen Ziels mit hoher Dosis in einer oder wenigen Sitzungen, z. B. bei einer Hirnmetastase. Geschnitten wird dabei nicht.',
    'Afterloading': 'Zuerst legt man leere Röhrchen an den Tumor. Erst wenn das Personal den Raum verlassen hat, fährt die Strahlenquelle automatisch hinein. So wird das Personal geschützt.',
    'Seeds': 'Reiskorngroße radioaktive Stifte, die dauerhaft in den Tumor eingesetzt werden, z. B. beim frühen Prostatakrebs.',
    'kurativ': 'Mit dem Ziel zu heilen. Das Gegenteil ist palliativ: Beschwerden lindern, wenn Heilung nicht möglich ist. Dieses Ziel muss der Patient in der Aufklärung verstehen.',
    'neoadjuvant (Downstaging': 'Neoadjuvant = Behandlung vor der Operation. Downstaging = Der Tumor wird kleiner und lässt sich besser vollständig entfernen.',
    'adjuvant': 'Zusätzliche Behandlung nach der Operation. Sie soll einzelne verbliebene Krebszellen zerstören, die man nicht sieht, und so einen Rückfall verhindern.',
    'Rückenmarkkompression': 'Eine Metastase in der Wirbelsäule drückt auf das Rückenmark. Zeichen: Rückenschmerz, Schwäche der Beine, Blasenstörung. Notfall: sofort Kortison, MRT und noch am selben Tag Neurochirurgie und Strahlentherapie anrufen.',
    'heterotoper Ossifikationen': 'Knochen bildet sich an falscher Stelle in Muskeln, z. B. nach einer Hüftprothese. Das Gelenk wird steif. Eine einzelne niedrige Bestrahlung um die Operation kann das verhindern.',
    'Keloid': 'Wuchernde Narbe, die über die Wunde hinauswächst und nach dem Entfernen oft wiederkommt. Eine niedrige Bestrahlung direkt danach senkt das Risiko.',
    'Mukositis': 'Entzündung der Schleimhaut. Schleimhautzellen teilen sich schnell und sind darum sehr strahlenempfindlich. Welche Beschwerden entstehen, hängt vom bestrahlten Ort ab.',
    'Strahlenpneumonitis': 'Entzündung der bestrahlten Lunge ohne Bakterien, meist 1–6 Monate danach. Sie sieht aus wie eine Pneumonie. Die Frage nach früherer Bestrahlung führt zur Diagnose, behandelt wird mit Kortison.',
    'Strikturen': 'Narbige Engstellen, z. B. in Speiseröhre oder Darm. Sie entstehen Monate bis Jahre nach der Bestrahlung und machen Schluckstörung oder Darmverschluss.',
    'Leukenzephalopathie': 'Schädigung der weißen Hirnsubstanz. Folgen sind langsames Denken und Gedächtnisstörungen, oft erst Monate bis Jahre nach Bestrahlung des Kopfes.',
    'Mantelfeldbestrahlung': 'Frühere große Bestrahlung von Hals, Achseln und Brustkorb beim Hodgkin-Lymphom. Damals bestrahlte Frauen haben ein hohes Brustkrebsrisiko und brauchen eine intensivierte Früherkennung.'
  },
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
