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
