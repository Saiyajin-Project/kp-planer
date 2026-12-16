STUDY_CONTENT.add({
  units: ['struma'],
  title: 'Struma',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'S2k-Leitlinie Operative Therapie benigner Schilddrüsenerkrankungen (DGAV/CAEK, AWMF 088-007, 2015)',
    'ETA-Leitlinie Management von Schilddrüsenknoten (ETA 2023)',
    'ETA-Leitlinie EU-TIRADS (ETA 2017)'
  ],
  sources: ['Amboss-Zusammenfassung S. 428–429', 'Innere Medizin in Frage und Antwort S. 91', 'Lehrbuch KP Medizin S. 48, 208', 'Last Minute Pharmakologie S. 112, 114'],

  summary: [
    { h: 'Definition & Ätiologie', points: [
      'Struma = jede Vergrößerung der Schilddrüse, unabhängig von Ursache und Funktion; Volumen > 18 ml (Frauen) bzw. > 25 ml (Männer)',
      'Häufig: Struma oder Knoten bei ca. 30 % der Erwachsenen in Deutschland, Frauen häufiger',
      'Häufigste Ursache: alimentärer Jodmangel plus genetische Disposition (Jodversorgung in Deutschland wieder grenzwertig)',
      'Weitere: Morbus Basedow, Hashimoto-Thyreoiditis, Autonomie, Thyreoiditis, Tumoren, Medikamente (Lithium, Thyreostatika), selten TSH-produzierendes Hypophysenadenom/Akromegalie'
    ] },
    { h: 'Einteilung & Klinik', points: [
      'Morphologie: Struma diffusa, uninodosa, multinodosa; eutop vs. dystop (retrosternal/intrathorakal)',
      'Funktion: euthyreot (häufigste), hyperthyreot, hypothyreot',
      'WHO-Grade: 0 nur sonographisch; 1 tastbar (Ia), bei Reklination sichtbar (Ib); 2 sichtbar ohne Reklination; 3 große Struma mit lokalen Komplikationen',
      'Meist asymptomatisch; Globus- und Engegefühl, Dysphagie, inspiratorischer Stridor, Tracheomalazie, obere Einflussstauung (Pemberton-Zeichen bei retrosternaler Struma)'
    ] },
    { h: 'Diagnostik', points: [
      'Palpation (Größe, Konsistenz, Schluckverschieblichkeit, Lymphknoten), Auskultation',
      'Labor: TSH als Basis; bei Abweichung fT4/fT3; Antikörper (TPO-AK, TRAK) nach Verdacht; Calcitonin bei Knoten',
      'Sonographie: Volumen, Echostruktur, Knoten mit Risikoeinschätzung nach EU-TIRADS',
      'Szintigraphie (Tc-99m) bei Knoten > 1 cm und niedrigem/niedrig-normalem TSH: heiß (Autonomie) vs. kalt',
      'Feinnadelpunktion bei sonographisch suspekten Knoten; Tracheazielaufnahme/CT ohne jodhaltiges KM und Lungenfunktion bei Verdacht auf Trachealeinengung bzw. retrosternale Struma'
    ] },
    { h: 'Therapie', points: [
      'Euthyreote diffuse Struma bei Kindern/Jugendlichen/jungen Erwachsenen: Kaliumjodid 100–200 µg/d über 12–18 Monate',
      'Erwachsene: Kombination Levothyroxin + Jodid (Volumenreduktion stärker als Jodid allein); Levothyroxin-Monotherapie nicht mehr empfohlen',
      'Jodid nicht bei Autonomie/latenter Hyperthyreose (Gefahr der Jod-induzierten Hyperthyreose) – bei älteren Patienten mit lange bestehender Knotenstruma deshalb vorher TSH und ggf. Szintigraphie',
      'Radiojodtherapie: Autonomie, ältere/operationsunwillige Patienten, Rezidivstruma; Volumenreduktion ca. 40–50 %',
      'Operation (Hemi- oder Thyreoidektomie): Malignitätsverdacht, Kompression/mechanische Beschwerden, retrosternale Struma, große Knotenstruma, Autonomie mit großem Volumen; vorher Euthyreose herstellen (Thiamazol), Laryngoskopie',
      'Plummerung: bei Hyperthyreose vor der OP zusätzlich hochdosiertes Jodid (> 5 mg/d) für 5–10 Tage – hemmt die Hormonfreisetzung (Wolff-Chaikoff-Effekt) binnen 24 h, wirkt aber nur 1–2 Wochen',
      'Nach Operation: Totalresektion → Levothyroxin-Substitution; Teilresektion → Rezidivprophylaxe mit Jodid ± Levothyroxin'
    ] },
    { h: 'Komplikationen & Prüfungsfalle', points: [
      'OP-Komplikationen: Rekurrensparese (einseitig Heiserkeit, beidseitig Stridor), Hypoparathyreoidismus mit Hypokalzämie, Nachblutung mit Atemwegskompression',
      'DD Halsschwellung: Schilddrüsenkarzinom, Lymphadenitis, Lymphom, Halszyste/-fistel, Speicheldrüsentumor, Abszess',
      'Prüfungsfalle: vor jodhaltigem Kontrastmittel bei Knotenstruma TSH prüfen (Autonomie → thyreotoxische Krise); ggf. Perchlorat-Schutz'
    ] }
  ],

  updates: [
    { text: 'Levothyroxin allein zur Strumaverkleinerung wird nicht mehr empfohlen; bei Erwachsenen Kombination mit Jodid oder Radiojod/OP nach Befund.', ref: 'DGAV 2015; ETA 2023' },
    { text: 'Innere in Frage und Antwort: Levothyroxin-Monotherapie als Mittel der ersten Wahl, Dosis über den TRH-Test, Standard-OP „subtotale Resektion“. Heute: Jodid (Jüngere) bzw. Jodid + Levothyroxin (Erwachsene), Steuerung über basales TSH; operiert wird morphologiegerecht (Hemithyreoidektomie oder Thyreoidektomie), weil Schilddrüsenreste häufig Rezidive bilden.', ref: 'DGAV 2015' },
    { text: 'Die Indikation zur Punktion richtet sich nach dem Sonographie-Risikoscore (EU-TIRADS), nicht allein nach „kaltem Knoten“.', ref: 'ETA 2017/2023' }
  ],

  flashcards: [
    { q: 'Ab welchem Volumen spricht man von Struma?', a: 'Frauen > 18 ml, Männer > 25 ml.' },
    { q: 'Häufigste Ursache der Struma in Deutschland?', a: 'Jodmangel (plus genetische Disposition).' },
    { q: 'Erster Laborwert bei Struma?', a: 'TSH.' },
    { q: 'WHO-Grad 2?', a: 'Struma ohne Reklination des Kopfes sichtbar.' },
    { q: 'Therapie der euthyreoten diffusen Struma beim Jugendlichen?', a: 'Kaliumjodid 100–200 µg/d für 12–18 Monate.' },
    { q: 'Wann ist Jodid kontraindiziert?', a: 'Bei Schilddrüsenautonomie/Hyperthyreose (Jod-induzierte Hyperthyreose).' },
    { q: 'OP-Indikationen bei Struma?', a: 'Malignitätsverdacht, Kompression, retrosternale Struma, große Knotenstruma.' },
    { q: 'Was zeigt ein heißer Knoten in der Szintigraphie?', a: 'Autonomes Adenom – fast nie maligne.' },
    { q: 'Was ist die Plummerung?', a: 'Hochdosiertes Jodid für 5–10 Tage vor der Schilddrüsen-OP bei Hyperthyreose (Wolff-Chaikoff-Effekt).' }
  ],

  pruefung: [
    { q: 'Eine 52-jährige Frau bemerkt eine Schwellung am Hals und ein Engegefühl beim Schlucken. Wie gehen Sie vor?', a: 'Ich erhebe die Anamnese zu Wachstum, Schluck- und Atembeschwerden, Heiserkeit, Hyper- oder Hypothyreose-Symptomen und Strahlenexposition. Ich taste die Schilddrüse und die Lymphknoten und prüfe die Schluckverschieblichkeit. Dann bestimme ich TSH und führe eine Sonographie mit Volumen und Knotenbeurteilung durch. Bei Knoten über 1 cm und niedrigem TSH folgt eine Szintigraphie, bei suspekten Knoten eine Feinnadelpunktion. Je nach Befund bespreche ich Jod/Levothyroxin, Radiojod oder Operation.' },
    { q: 'Welche Komplikationen der Schilddrüsenoperation kennen Sie und wie beugen Sie vor?', a: 'Die wichtigsten sind die Rekurrensparese, der Hypoparathyreoidismus und die Nachblutung. Vorbeugend wird präoperativ eine Laryngoskopie durchgeführt, und intraoperativ wird der N. recurrens mit Neuromonitoring dargestellt. Die Nebenschilddrüsen werden geschont, und am ersten postoperativen Tag kontrolliere ich Kalzium und Parathormon. Eine Nachblutung mit Atemnot erfordert die sofortige Wunderöffnung und Revision.' },
    { q: 'Warum fragen Sie vor einem Kontrastmittel-CT nach der Schilddrüse?', a: 'Jodhaltiges Kontrastmittel enthält große Jodmengen. Bei einer unerkannten Autonomie, etwa in einer Knotenstruma, kann es eine Hyperthyreose bis zur thyreotoxischen Krise auslösen. Deshalb bestimme ich vorher TSH. Ist es erniedrigt, vermeide ich das Kontrastmittel oder gebe prophylaktisch Perchlorat und gegebenenfalls Thiamazol.' }
  ]
});
