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

  notes: {
    'alimentärer Jodmangel': 'Zu wenig Jod in der Nahrung. Die Schilddrüse braucht Jod für ihre Hormone. Bei Mangel wachsen die Zellen, um das wenige Jod besser zu nutzen: Die Drüse wird größer.',
    'Autonomie': 'Teile der Schilddrüse bilden Hormone, ohne auf TSH zu hören. Bekommen sie plötzlich viel Jod, z. B. durch Kontrastmittel, kann eine gefährliche Überfunktion entstehen.',
    'Thyreostatika': 'Medikamente, die die Hormonbildung bremsen, z. B. Thiamazol. Sinkt dabei das Hormon zu stark, steigt TSH und lässt die Schilddrüse wachsen.',
    'dystop (retrosternal/intrathorakal)': 'An falscher Stelle: Die Struma reicht hinter das Brustbein oder in den Brustkorb. Man kann sie dort nicht ganz tasten, und sie kann Luftröhre und Venen drücken.',
    'euthyreot': 'Normale Schilddrüsenfunktion: TSH und Hormone sind normal. Eine große Schilddrüse sagt also nichts über ihre Funktion. Beides getrennt beurteilen.',
    'Reklination': 'Kopf nach hinten neigen. Dadurch spannt sich der Hals, und eine kleine Struma wird sichtbar. So unterscheidet man die WHO-Grade.',
    'Globus- und Engegefühl': 'Gefühl eines Kloßes oder von Druck im Hals. Frage an den Patienten: „Haben Sie das Gefühl, dass etwas im Hals steckt? Bekommen Sie beim Schlucken oder Liegen schlecht Luft?“',
    'inspiratorischer Stridor': 'Pfeifendes Geräusch beim Einatmen durch eine Engstelle der oberen Atemwege. Bei einer Struma heißt das: Die Luftröhre ist eng. Rasch abklären.',
    'Tracheomalazie': 'Erweichte Luftröhre. Langer Druck der Struma schwächt die Knorpelspangen, die Luftröhre kann beim Atmen zusammenfallen, auch noch nach der Operation.',
    'Pemberton-Zeichen': 'Der Patient hebt beide Arme etwa eine Minute über den Kopf. Wird das Gesicht rot und gestaut, drückt eine Struma hinter dem Brustbein auf die Venen.',
    'Szintigraphie (Tc-99m)': 'Eine schwach radioaktive Substanz (Technetium) wird gespritzt und reichert sich in aktivem Gewebe an. Das Bild zeigt die Funktion, nicht die genaue Form: heiß = sehr aktiv, kalt = inaktiv.',
    'Feinnadelpunktion': 'Mit dünner Nadel werden unter Ultraschall einzelne Zellen aus dem Knoten gesaugt. Meist ist keine Betäubung nötig. Vorher über Blutung aufklären und nach Gerinnungshemmern fragen.',
    'Tracheazielaufnahme': 'Röntgenbild der Luftröhre. Es zeigt, ob die Struma sie verschiebt oder einengt.',
    'latenter Hyperthyreose': 'TSH ist erniedrigt, fT3 und fT4 sind noch normal. Oft ohne Beschwerden, aber ein Hinweis auf Autonomie. Dann kein Jod geben.',
    'Radiojodtherapie': 'Der Patient schluckt radioaktives Jod. Es sammelt sich in der Schilddrüse und zerstört dort aktives Gewebe von innen. In Deutschland geschieht das auf einer Spezialstation mit Strahlenschutz; in Schwangerschaft und Stillzeit ist es verboten.',
    'Euthyreose herstellen': 'Vor der OP die Hormonwerte normalisieren. Sonst kann der Stress von Narkose und Operation eine lebensgefährliche thyreotoxische Krise auslösen.',
    'Wolff-Chaikoff-Effekt': 'Sehr viel Jod auf einmal blockiert kurzzeitig Bildung und Abgabe von Schilddrüsenhormon. Nach ein bis zwei Wochen gewöhnt sich die Drüse daran, darum muss die OP in diesem Zeitfenster liegen.',
    'thyreotoxische Krise': 'Lebensgefährliche Überfunktion mit hohem Fieber, sehr schnellem Puls, Unruhe und Verwirrtheit. Das ist ein Notfall für die Intensivstation.',
    'Perchlorat-Schutz': 'Perchlorat blockiert die Aufnahme von Jod in die Schilddrüse. Man gibt es vor und nach nötigem Kontrastmittel, wenn eine Autonomie bekannt oder wahrscheinlich ist.',
    'Levothyroxin-Substitution': 'Ersatz des fehlenden Schilddrüsenhormons als Tablette, morgens nüchtern etwa 30 Minuten vor dem Frühstück. Nach kompletter Entfernung lebenslang; Kontrolle über TSH nach etwa 6 Wochen.',
    'TPO-AK': 'Antikörper gegen Thyreoperoxidase, ein Enzym der Hormonbildung. Hohe Werte sprechen für eine Hashimoto-Thyreoiditis, können aber auch bei Basedow vorkommen.',
    'TRAK': 'TSH-Rezeptor-Autoantikörper. Sie stimulieren die Schilddrüse wie TSH und sind typisch für Morbus Basedow.',
    'CT': 'Computertomographie: Röntgen-Schichtbilder des Körpers, in wenigen Minuten fertig. Mit Kontrastmittel sieht man Gefäße, Entzündung und Tumoren besser. Vorher nach Allergie, Nierenfunktion, Schilddrüse und Schwangerschaft fragen.',
    'DD': 'Differenzialdiagnose: andere Krankheiten, die ähnliche Beschwerden machen. In der Prüfung nennt man die gefährlichen zuerst und sagt, wie man sie ausschließt.',
    'EU-TIRADS': 'Europäisches Punktesystem für Schilddrüsenknoten im Ultraschall (1–5). Je höher die Stufe, desto größer das Krebsrisiko und desto kleiner ist die Größe, ab der man punktiert.',
    'KM': 'Kontrastmittel: macht Gefäße, Organe oder den Darm im Bild besser sichtbar. Jodhaltiges Kontrastmittel nutzt man im CT; vorher Allergie, Nierenwerte und Schilddrüse prüfen.',
    'OP': 'Operation, auch der Operationssaal. „Der Patient ist im OP“ heißt: Er wird gerade operiert oder dafür vorbereitet.',
    'TSH': 'Thyreoidea-stimulierendes Hormon aus der Hypophyse, steuert die Schilddrüse. Niedriges TSH spricht für zu viel, hohes für zu wenig Schilddrüsenhormon. Es ist immer der erste Schilddrüsenwert.',
    'WHO': 'Weltgesundheitsorganisation. Sie gibt international genutzte Einteilungen heraus, z. B. für Strumagrade und die stufenweise Schmerztherapie.'
  },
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
