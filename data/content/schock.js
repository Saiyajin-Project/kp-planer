STUDY_CONTENT.add({
  units: ['schock'],
  title: 'Schock',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Infarktbedingter kardiogener Schock – Diagnose, Monitoring und Therapie (DGK, AWMF 019-013, 2019)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI, AWMF 001-020, 2020)',
    'S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung (DGU, AWMF 187-023, 2022)',
    'ESC-Leitlinie Akutes Koronarsyndrom (ESC 2023)'
  ],
  sources: ['Amboss-Zusammenfassung S. 310–314', 'Lernkarten S. 375–380', '444 S. 99–103'],
  summary: [
    { h: 'Definition & Einteilung', points: [
      'Schock = akutes Kreislaufversagen mit Missverhältnis zwischen O₂-Angebot und O₂-Bedarf der Gewebe → Gewebehypoxie, anaerober Stoffwechsel, Laktat ↑',
      'Hypovolämisch: Blutung (hämorrhagisch), Flüssigkeits-/Plasmaverlust (Erbrechen, Diarrhö, Ileus, Verbrennung)',
      'Kardiogen: Pumpversagen – Myokardinfarkt (häufigste Ursache), Myokarditis, Kardiomyopathie, Rhythmusstörungen, akute Klappeninsuffizienz',
      'Obstruktiv: Lungenembolie, Perikardtamponade, Spannungspneumothorax (wird teils zum kardiogenen Schock gezählt, Therapie aber grundlegend anders)',
      'Distributiv (Verteilungsstörung): septisch, anaphylaktisch, neurogen (Sympathikusausfall bei hohem Rückenmarktrauma) – Vasodilatation mit relativer Hypovolämie'
    ] },
    { h: 'Pathophysiologie & Klinik', points: [
      'Sympathikusaktivierung → Tachykardie, Vasokonstriktion, Zentralisation (Herz und Gehirn bevorzugt, Haut/Niere/Splanchnikus gedrosselt)',
      'Schockspirale: Hypoxie → Azidose → Kapillarleck und Mikrozirkulationsstörung → weitere Hypovolämie; Schockorgane: Niere (ANV), Lunge (ARDS), Leber, Darm, Gerinnung (DIC) → Multiorganversagen',
      'Leitbefunde: Hypotonie (RR sys < 90 mmHg bzw. MAP < 65 mmHg), Tachykardie, blasse, kaltschweißige, marmorierte Haut, Rekapillarisierungszeit > 2 s, Oligurie, Unruhe bis Bewusstseinsstörung',
      'Schockindex = HF / RR sys; > 1 spricht für Schock (Hb kann in der Frühphase einer Blutung noch normal sein)',
      'Unterscheidende Zeichen: Halsvenen gestaut + Dyspnoe/Lungenstauung → kardiogen oder obstruktiv; Halsvenen leer → hypovolämisch; warme rosige Haut → frühe Sepsis, Anaphylaxie; Bradykardie + warme Haut → neurogen'
    ] },
    { h: 'Hypovolämischer Schock', points: [
      'Blutverlust (ATLS-Klassen): I < 15 % (< 750 ml, kaum Symptome), II 15–30 % (Tachykardie, RR noch normal), III 30–40 % (Hypotonie, Verwirrtheit, Oligurie), IV > 40 % (lebensbedrohlich)',
      'Blutung stoppen (Kompression, Tourniquet, Beckenschlinge, Notfallendoskopie/-OP), 2 großlumige Zugänge, Kreuzblut',
      'Balancierte Kristalloide; keine HES; bei Blutung frühzeitig EK, Plasma, Fibrinogen, Tranexamsäure; permissive Hypotension (außer SHT)',
      'Schocklagerung (Beine hoch) bei Hypovolämie – nicht bei kardiogenem Schock, SHT oder Wirbelsäulen-/Beckenverletzung'
    ] },
    { h: 'Kardiogener & obstruktiver Schock', points: [
      'Oberkörper hoch, O₂ nach Sättigung, ggf. NIV/Intubation; vorsichtige Volumengabe nur bei Hypovolämie bzw. Rechtsherzinfarkt',
      'Medikamente: Noradrenalin als Vasopressor (MAP ≥ 65 mmHg), Dobutamin als Inotropikum bei niedrigem HZV; Merke: Noradrenalin = Vasopressor, Dobutamin/Adrenalin = Inotropika',
      'Infarkt: sofortige Koronarangiographie mit PCI der verursachenden Läsion (Culprit lesion); keine routinemäßige intraaortale Ballonpumpe; mechanische Kreislaufunterstützung (z. B. ECLS, Mikroaxialpumpe) nur bei ausgewählten Patienten',
      'Obstruktiv: Spannungspneumothorax → Entlastungspunktion/Thoraxdrainage; Tamponade → Perikardpunktion; Lungenembolie mit Schock → systemische Thrombolyse (Alternative: interventionell/chirurgisch)'
    ] },
    { h: 'Distributiver Schock', points: [
      'Anaphylaktisch: Allergenzufuhr stoppen, Adrenalin 0,5 mg i. m. (Kinder 0,01 mg/kgKG), Volumen, O₂; danach H1-Antihistaminikum und Glukokortikoid',
      'Septisch: Blutkulturen, Antibiose innerhalb von 1 h, Fokussanierung, Kristalloide, Noradrenalin mit Ziel-MAP ≥ 65 mmHg (siehe Sepsis)',
      'Neurogen: Hypotonie mit Bradykardie und warmer Haut bei hohem Rückenmarktrauma → Volumen, Noradrenalin, Atropin bei Bradykardie, Atemwegssicherung, Wirbelsäulenimmobilisation'
    ] },
    { h: 'Diagnostik & Monitoring', points: [
      'Anamnese, ABCDE, Vitalparameter, Bewusstsein, Haut, Rekapillarisierungszeit, Temperatur',
      'Labor: BGA mit Laktat und Base Excess, BB, Gerinnung (DIC?), Elektrolyte, Kreatinin, Leberwerte, Troponin, CRP/PCT, Blutkulturen, Blutgruppe/Kreuzblut',
      'Apparativ: EKG, Point-of-Care-Sonographie/Echokardiographie (Pumpfunktion, Rechtsherzbelastung, Tamponade, V. cava, freie Flüssigkeit, Pneumothorax), Röntgen/CT je nach Ursache',
      'Monitoring: arterielle Blutdruckmessung, Blasenkatheter mit Stundendiurese (> 0,5 ml/kgKG/h), Laktatverlauf; ZVD nur grob orientierend (↑ kardiogen/obstruktiv, ↓ sonst)'
    ] },
    { h: 'Prüfungsfallen', points: [
      'Beim kardiogenen Schock keine Schocklagerung und keine großzügige Volumengabe',
      'Ein normaler Blutdruck schließt einen beginnenden Schock nicht aus (kompensierter Schock: Tachykardie, Laktat ↑, Oligurie)',
      'DIC: Thrombozyten ↓ (früh), Fibrinogen ↓, AT ↓, D-Dimere ↑, Quick ↓ – Therapie der Ursache, bei Blutung Substitution; Heparin nur in Frühphase ohne Blutung',
      'Glukokortikoide und Mannitol gehören nicht zur Routinetherapie des neurogenen Schocks bzw. SHT'
    ] }
  ],
  updates: [
    { text: 'Quelle empfiehlt beim neurogenen Schock Glukokortikoide zur Hirndrucksenkung – beim Schädel-Hirn-Trauma sind Glukokortikoide nicht indiziert (erhöhte Sterblichkeit).', ref: 'S3-Leitlinie Polytrauma (AWMF 187-023, 2022)' },
    { text: 'Kardiogener Schock bei Infarkt: PCI nur der verursachenden Läsion; IABP nicht routinemäßig; ECLS ohne generellen Überlebensvorteil.', ref: 'S3-Leitlinie Infarktbedingter kardiogener Schock (AWMF 019-013, 2019); ESC ACS 2023' },
    { text: 'Dopamin wird als Katecholamin im Schock nicht mehr empfohlen; Vasopressor der Wahl ist Noradrenalin.', ref: 'S3-Leitlinie Infarktbedingter kardiogener Schock (AWMF 019-013, 2019)' }
  ],
  notes: {
    'Gewebehypoxie': 'Sauerstoffmangel in den Geweben. Die Zellen können dann nur noch ineffektiv Energie gewinnen.',
    'anaerober Stoffwechsel': 'Energiegewinnung ohne Sauerstoff. Dabei entsteht Laktat; ein steigendes Laktat zeigt daher Gewebeminderversorgung an.',
    'hämorrhagisch': 'Durch Blutung verursacht.',
    'Plasmaverlust': 'Verlust von Blutflüssigkeit ohne Zellen, z. B. durch Verbrennungswunden. Das Blut wird eingedickt.',
    'Pumpversagen': 'Das Herz kann nicht genug Blut auswerfen, obwohl genug Volumen vorhanden ist.',
    'Kardiomyopathie': 'Erkrankung des Herzmuskels selbst, die seine Pumpkraft schwächt.',
    'Perikardtamponade': 'Flüssigkeit im Herzbeutel drückt das Herz zusammen, es kann sich nicht mehr füllen.',
    'Spannungspneumothorax': 'Luft im Pleuraspalt mit Ventilmechanismus. Der Druck verlagert das Mediastinum und drückt die Hohlvenen ab – das Herz bekommt kein Blut mehr.',
    'Distributiv': 'Durch Fehlverteilung: Gefäße weiten sich so stark, dass das vorhandene Blut nicht mehr ausreicht, sie zu füllen.',
    'Sympathikusausfall': 'Bei Rückenmarkverletzung oberhalb etwa Th6 fällt der Sympathikus aus. Die Gefäße erschlaffen und das Herz schlägt langsam, weil der Vagus überwiegt.',
    'relativer Hypovolämie': 'Die Blutmenge ist normal, aber die Gefäße sind so weit, dass sie zu wenig gefüllt sind.',
    'Sympathikusaktivierung': 'Stressreaktion: Adrenalin und Noradrenalin erhöhen die Herzfrequenz und verengen die Gefäße, um den Blutdruck zu halten.',
    'Zentralisation': 'Der Körper drosselt die Durchblutung von Haut, Darm und Nieren, um Herz und Gehirn zu versorgen. Darum ist die Haut kalt und blass.',
    'Splanchnikus': 'Gefäßgebiet der Bauchorgane (Darm, Leber, Milz). Wird im Schock früh gedrosselt, der Darm wird dadurch durchlässig für Bakterien.',
    'Schockspirale': 'Teufelskreis: Minderdurchblutung macht Azidose und undichte Kapillaren, Flüssigkeit tritt aus, das Volumen sinkt weiter, die Durchblutung wird noch schlechter.',
    'Kapillarleck': 'Die kleinsten Gefäße werden undicht, Flüssigkeit tritt ins Gewebe aus (Ödeme), das Gefäßvolumen nimmt ab.',
    'Mikrozirkulationsstörung': 'Gestörte Durchblutung der kleinsten Gefäße, z. B. durch Mikrothromben und verklebte Blutzellen. Gewebe hungert trotz ausreichendem Blutdruck.',
    'Schockorgane': 'Organe, die bei anhaltendem Schock typischerweise versagen: Niere, Lunge, Leber, Darm und Gerinnung.',
    'Multiorganversagen': 'Gleichzeitiges Versagen mehrerer Organsysteme. Die Sterblichkeit steigt mit jedem weiteren Organ stark an.',
    'Rekapillarisierungszeit': 'Zeit, bis die Haut nach Druck wieder rosig wird. Über 2 Sekunden spricht für schlechte periphere Durchblutung.',
    'Schockindex': 'Herzfrequenz geteilt durch systolischen Blutdruck. Über 1 spricht für Schock, auch wenn der Blutdruck noch nicht stark gefallen ist.',
    'Halsvenen gestaut': 'Das Blut staut sich vor dem rechten Herzen, weil es nicht weiterkommt (Herzversagen, Tamponade, Lungenembolie, Spannungspneumothorax). Bei Volumenmangel sind die Halsvenen dagegen leer.',
    'Lungenstauung': 'Rückstau von Blut in die Lunge bei Linksherzversagen; hörbar als feuchte Rasselgeräusche.',
    'Blutverlust (ATLS-Klassen)': 'Einteilung des Blutverlusts in vier Schweregrade nach Prozent des Blutvolumens (ca. 70 ml/kg beim Erwachsenen). Der Blutdruck fällt erst ab etwa 30 % Verlust.',
    'Notfallendoskopie': 'Sofortige Spiegelung des Magen-Darm-Trakts, um eine Blutungsquelle zu finden und direkt zu stillen.',
    'Kreuzblut': 'Blutprobe für die Kreuzprobe, damit passende Konserven vorbereitet werden.',
    'permissive Hypotension': 'Bewusst niedriger Blutdruck bis zur Blutstillung, damit frische Gerinnsel nicht weggespült werden.',
    'Schocklagerung': 'Beine hoch, Oberkörper flach: Blut aus den Beinen fließt zum Herzen. Schädlich, wenn das Herz das Volumen nicht verkraftet oder der Hirndruck steigt.',
    'Rechtsherzinfarkt': 'Infarkt der rechten Herzkammer. Sie braucht ausreichend Füllung, deshalb hier Volumen statt Nitrate oder Diuretika.',
    'Vasopressor': 'Medikament, das die Gefäße verengt und so den Blutdruck hebt.',
    'Inotropikum': 'Medikament, das die Kontraktionskraft des Herzens steigert.',
    'Culprit lesion': 'Die „schuldige“ Engstelle, die den Infarkt verursacht hat. Im Schock nur diese aufdehnen, nicht alle Stenosen gleichzeitig.',
    'intraaortale Ballonpumpe': 'Ballon in der Aorta, der sich in der Diastole aufbläst und in der Systole entleert. Hat in Studien keinen Überlebensvorteil im kardiogenen Schock gezeigt.',
    'Mikroaxialpumpe': 'Kleine Pumpe, die über einen Katheter durch die Aortenklappe gelegt wird und Blut aus der linken Kammer in die Aorta befördert.',
    'Entlastungspunktion': 'Nadelpunktion des Brustkorbs, um beim Spannungspneumothorax Luft entweichen zu lassen.',
    'Perikardpunktion': 'Punktion des Herzbeutels mit Nadel, um Flüssigkeit abzulassen und das Herz zu entlasten.',
    'systemische Thrombolyse': 'Auflösung eines Gerinnsels durch intravenöse Medikamente (z. B. Alteplase). Wirkt im ganzen Körper, daher hohes Blutungsrisiko.',
    'H1-Antihistaminikum': 'Blockiert Histamin-H1-Rezeptoren. Lindert Juckreiz und Quaddeln, wirkt aber zu langsam für den Schock – deshalb erst nach Adrenalin.',
    'Fokussanierung': 'Beseitigung der Infektionsquelle, z. B. Abszess drainieren oder infizierten Katheter entfernen. Ohne sie wirken Antibiotika oft nicht ausreichend.',
    'Atropin': 'Hemmt den Vagusnerv und erhöht so die Herzfrequenz.',
    'Base Excess': 'Zeigt Basenmangel oder -überschuss im Blut. Ein stark negativer Wert bedeutet metabolische Azidose, im Schock durch Minderperfusion.',
    'Troponin': 'Eiweiß aus Herzmuskelzellen, das bei deren Schädigung ins Blut gelangt. Erhöht beim Infarkt.',
    'Stundendiurese': 'Urinmenge pro Stunde. Unter 0,5 ml/kg/h ist die Niere minderdurchblutet.',
    'kompensierter Schock': 'Frühphase, in der der Körper den Blutdruck noch durch Tachykardie und Gefäßverengung hält. Laktat und Oligurie zeigen den Schock trotzdem an.',
    'D-Dimere': 'Abbauprodukte von Fibrin. Erhöht, wenn irgendwo Gerinnsel gebildet und wieder aufgelöst werden.',
    'Quick': 'Gerinnungstest des Faktor-VII-abhängigen Systems, in Prozent angegeben. Sinkt bei Faktorenverbrauch, Lebererkrankung oder Vitamin-K-Antagonisten.',
    'Mannitol': 'Osmotisch wirksamer Zucker, der Wasser aus dem Gewebe zieht. Wird bei Hirndruck in Einzelfällen gegeben, nicht routinemäßig.',
    'ABCDE': 'Strukturierte Untersuchungsreihenfolge: Atemweg, Belüftung, Kreislauf, Neurologie, Entkleiden/Umgebung.',
    'ANV': 'Akutes Nierenversagen: rasche Abnahme der Nierenfunktion mit Kreatininanstieg oder Oligurie.',
    'ARDS': 'Acute Respiratory Distress Syndrome: akutes Lungenversagen durch undichte Lungenkapillaren.',
    'AT': 'Antithrombin: körpereigener Gerinnungshemmer. Wird bei DIC verbraucht.',
    'ATLS': 'Advanced Trauma Life Support: Kurskonzept zur Versorgung Schwerverletzter, von dem auch die Blutverlust-Klassen stammen.',
    'BB': 'Blutbild: Erythrozyten, Hb, Leukozyten, Thrombozyten.',
    'BGA': 'Blutgasanalyse mit pH, Base Excess, Laktat – zeigt schnell die Schwere des Schocks.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber, steigt bei Infektionen verzögert an.',
    'CT': 'Computertomographie.',
    'DIC': 'Disseminierte intravasale Gerinnung: überschießende Gerinnungsaktivierung mit Mikrothromben und gleichzeitigem Verbrauch von Gerinnungsfaktoren und Thrombozyten.',
    'ECLS': 'Extracorporeal Life Support: Herz-Lungen-Maschine (venoarterielle ECMO), die Kreislauf und Gasaustausch übernimmt.',
    'EK': 'Erythrozytenkonzentrat: Blutkonserve mit roten Blutkörperchen.',
    'EKG': 'Elektrokardiogramm: zeigt Infarkt, Rhythmusstörungen oder Rechtsherzbelastung als Schockursache.',
    'HES': 'Hydroxyethylstärke: künstliches Kolloid; wegen Nierenschäden und Sterblichkeit nicht mehr verwenden.',
    'HF': 'Herzfrequenz.',
    'HZV': 'Herzzeitvolumen: Blutmenge pro Minute. Im kardiogenen Schock erniedrigt.',
    'MAP': 'Mittlerer arterieller Druck. Ziel ≥ 65 mmHg für ausreichende Organdurchblutung.',
    'NIV': 'Nicht-invasive Beatmung über Maske.',
    'OP': 'Operation.',
    'PCI': 'Perkutane Koronarintervention: Aufdehnung einer verengten Herzkranzarterie per Katheter mit Stent.',
    'PCT': 'Procalcitonin: steigt vor allem bei bakteriellen Infektionen früh an und hilft, Sepsis von anderen Schockformen abzugrenzen.',
    'RR': 'Blutdruck (Riva-Rocci-Messung).',
    'SHT': 'Schädel-Hirn-Trauma. Das verletzte Gehirn braucht ausreichenden Blutdruck, deshalb keine permissive Hypotension.',
    'ZVD': 'Zentraler Venendruck: Druck vor dem rechten Herzen. Erhöht bei Rückstau (kardiogen, obstruktiv), erniedrigt bei Volumenmangel.',
    'Ziel-MAP': 'Angestrebter mittlerer arterieller Druck, im septischen Schock ≥ 65 mmHg.',
    'kgKG': 'Kilogramm Körpergewicht.'
  },
  flashcards: [
    { q: 'Definition Schock?', a: 'Akutes Kreislaufversagen mit Missverhältnis von O₂-Angebot und -Bedarf der Gewebe.' },
    { q: 'Vier Schockformen?', a: 'Hypovolämisch, kardiogen, obstruktiv, distributiv (septisch, anaphylaktisch, neurogen).' },
    { q: 'Schockindex – Formel und Grenzwert?', a: 'Herzfrequenz / systolischer Blutdruck; > 1 verdächtig auf Schock.' },
    { q: 'Häufigste Ursache des kardiogenen Schocks?', a: 'Akuter Myokardinfarkt.' },
    { q: 'Welcher Schock geht mit Bradykardie und warmer Haut einher?', a: 'Neurogener Schock.' },
    { q: 'Vasopressor der Wahl im Schock?', a: 'Noradrenalin.' },
    { q: 'Inotropikum der Wahl bei niedrigem HZV?', a: 'Dobutamin.' },
    { q: 'Ab welchem Blutverlust (in %) tritt typischerweise Hypotonie auf?', a: 'Ab ca. 30 % (Klasse III).' },
    { q: 'ZVD im kardiogenen vs. hypovolämischen Schock?', a: 'Kardiogen erhöht, hypovolämisch erniedrigt.' },
    { q: 'Wann keine Schocklagerung?', a: 'Kardiogener Schock, SHT, Wirbelsäulen- oder Beckenverletzung.' }
  ],
  pruefung: [
    { q: 'Ein Patient hat RR 80/50 mmHg und HF 130/min. Wie gehen Sie vor?', a: 'Ich gehe von einem Schock aus und arbeite nach ABCDE: Sauerstoff, Monitoring, zwei großlumige Zugänge und Blutabnahme mit BGA und Laktat. Parallel kläre ich die Schockform mit Anamnese, Haut, Halsvenen, Auskultation, EKG und Point-of-Care-Sonographie. Ohne Zeichen der Herzinsuffizienz gebe ich einen kristalloiden Bolus und beurteile die Reaktion. Gezielt behandle ich die Ursache, also Blutstillung, Antibiose, Adrenalin bei Anaphylaxie, Revaskularisation oder Entlastung einer Tamponade, und gebe bei fehlender Stabilisierung Noradrenalin mit Ziel-MAP ≥ 65 mmHg.' },
    { q: 'Wie unterscheiden Sie klinisch die Schockformen?', a: 'Beim hypovolämischen Schock sind die Halsvenen leer, die Haut kalt und blass, und es gibt oft eine Blutungs- oder Verlustanamnese. Beim kardiogenen Schock sind die Halsvenen gestaut, der Patient ist dyspnoisch mit Rasselgeräuschen und hat häufig Brustschmerz oder Infarktzeichen im EKG. Beim obstruktiven Schock finde ich gestaute Halsvenen ohne Lungenstauung, etwa mit einseitig fehlendem Atemgeräusch beim Spannungspneumothorax. Septischer und anaphylaktischer Schock zeigen anfangs oft warme Haut, die Anaphylaxie zusätzlich Urtikaria und Bronchospasmus; der neurogene Schock fällt durch Bradykardie bei warmer Haut auf.' },
    { q: 'Wie behandeln Sie einen kardiogenen Schock bei STEMI?', a: 'Der Patient wird ohne Zeitverlust ins Herzkatheterlabor gebracht, wo die verursachende Läsion mit PCI eröffnet wird. Vorher und begleitend lagere ich ihn mit erhöhtem Oberkörper, gebe Sauerstoff nach Sättigung und lege ein arterielles Monitoring. Zur Kreislaufstabilisierung gebe ich Noradrenalin für den Blutdruck und Dobutamin für die Kontraktilität. Mechanische Unterstützungssysteme kommen nur bei ausgewählten Patienten in Frage, eine IABP nicht routinemäßig.' }
  ],
  mcqs: [
    { q: 'Patient nach Motorradunfall: RR 70/40, HF 45/min, warme Haut, schlaffe Lähmung der Beine. Welche Schockform?', options: ['Hämorrhagischer Schock', 'Neurogener Schock', 'Kardiogener Schock', 'Septischer Schock'], answer: 1, explain: 'B richtig: Sympathikusausfall bei Rückenmarkverletzung → Vasodilatation mit Bradykardie und warmer Haut. A falsch: hier Tachykardie und kalte Haut. C falsch: kein Hinweis auf Pumpversagen. D falsch: keine Infektion, akuter Beginn nach Trauma.' }
  ]
});
