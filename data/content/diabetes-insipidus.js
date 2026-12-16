STUDY_CONTENT.add({
  units: ['diabetes-insipidus'],
  title: 'Diabetes insipidus',
  verified: '2026-12-15',
  tiefe: 'kompakt',

  guidelines: [
    'Positionspapier zur Umbenennung des Diabetes insipidus in Arginin-Vasopressin-Defizienz/-Resistenz (internationale Endokrinologie-Gesellschaften inkl. ESE und DGE 2022)',
    'European Clinical Practice Guideline Diagnosis and Treatment of Hyponatraemia (ESE/ESICM/ERBP 2014)'
  ],
  sources: ['Amboss-Zusammenfassung S. 214', 'Innere Medizin in Frage und Antwort S. 85–86', 'Lehrbuch KP Medizin S. 214'],

  summary: [
    { h: 'Definition & Einteilung', points: [
      'Unfähigkeit, den Urin zu konzentrieren → hypotone Polyurie (> 50 ml/kg KG/24 h, Erwachsene > 3 l/d, teils 5–20 l) mit Polydipsie',
      'Neue Bezeichnungen (2022): zentraler DI = Arginin-Vasopressin-Defizienz (AVP-D), renaler DI = AVP-Resistenz (AVP-R)',
      'Zentral (häufiger): ADH-Mangel aus Hypothalamus/Hypophysenhinterlappen – idiopathisch/autoimmun, nach Hypophysen-OP, Tumoren (Kraniopharyngeom, Metastasen), Schädel-Hirn-Trauma, Entzündungen (Hypophysitis, Sarkoidose, Langerhans-Histiozytose)',
      'Renal: fehlende Wirkung am Sammelrohr – hereditär (V2-Rezeptor, Aquaporin-2) oder erworben: Lithium, Hyperkalzämie, Hypokaliämie, Cisplatin, Amphotericin B, postobstruktiv',
      'Wichtigste DD: primäre Polydipsie (psychogen/dipsogen) – zu viel Trinken unterdrückt ADH'
    ] },
    { h: 'Klinik', points: [
      'Polyurie mit hellem, wasserklarem Urin, Polydipsie mit Verlangen nach kalten Getränken, Nykturie, Schlafmangel, Tagesmüdigkeit',
      'Solange Durst und Zugang zu Wasser bestehen: Natrium hochnormal; bei fehlendem Zugang (Bewusstlosigkeit, Säuglinge, Ältere, gestörtes Durstgefühl) → schwere Hypernatriämie und Exsikkose',
      'Fehlende Nykturie spricht stark gegen einen Diabetes insipidus'
    ] },
    { h: 'Diagnostik', points: [
      'Zuerst Polyurie sichern (24-h-Urin) und von Pollakisurie/Inkontinenz abgrenzen; osmotische Diurese und Diuretikaeinnahme/-missbrauch ausschließen: Glucose (Diabetes mellitus), Calcium, Kalium, Kreatinin',
      'Serum-Natrium und -Osmolalität (↑/hochnormal bei DI, niedrig-normal bei primärer Polydipsie), Urin-Osmolalität niedrig (< 300 mosmol/kg)',
      'Copeptin (stabiles Bruchstück des AVP-Vorläufers): basal ≥ 21,4 pmol/l ohne Vorbereitung → renaler DI',
      'Stimulierte Copeptin-Tests (Kochsalz- oder Arginin-Stimulation) unterscheiden zentralen DI und primäre Polydipsie genauer als der klassische Durstversuch',
      'Durstversuch mit Desmopressin-Test: Urin-Osmolalität steigt im Durstversuch nicht an; nach Desmopressin Anstieg → zentral, kein Anstieg → renal; nur stationär, Abbruch bei Gewichtsverlust ≥ 3–5 % oder Natrium über der Norm (Exsikkose)',
      'Bei zentralem DI: MRT Hypophyse/Hypothalamus (fehlendes „bright spot“ des Hinterlappens, Tumoren, Stielverdickung), Hypophysenvorderlappenfunktion prüfen'
    ] },
    { h: 'Therapie', points: [
      'Zentral: Desmopressin (V2-selektives Vasopressin-Analogon ohne Vasokonstriktion) oral, sublingual oder nasal; Dosis nach Diurese und Natrium titrieren',
      'Unter Desmopressin nur nach Durst trinken; Hauptrisiko Hyponatriämie → Natrium kontrollieren, ggf. regelmäßig eine Dosis auslassen („Escape“)',
      'Renal: Ursache beseitigen (Lithium, Calcium, Kalium), kochsalz- und eiweißarme Kost, Thiaziddiuretika (paradoxe Diuresereduktion), ggf. NSAR; bei Lithium-DI Amilorid',
      'Akut mit Hypernatriämie: Wasserdefizit langsam ausgleichen (Glucose 5 %), Natrium bei chronischer Form max. ca. 10 mmol/l pro 24 h senken (Hirnödem)'
    ] },
    { h: 'Abgrenzung & Prüfungsfalle', points: [
      'SIADH ist das Gegenteil: zu viel ADH, Hyponatriämie, konzentrierter Urin',
      'Primäre Polydipsie nicht mit Desmopressin behandeln – Gefahr schwerer Hyponatriämie',
      'Nach Hypophysen-OP oder Schädel-Hirn-Trauma an einen (oft passageren) zentralen DI denken; triphasischer Verlauf möglich (DI – SIADH – DI)',
      'Maskierter DI: ein gleichzeitiger Cortisolmangel (Hypophysenvorderlappeninsuffizienz) verhindert die Polyurie – erst unter Hydrocortison-Substitution wird der DI sichtbar',
      'Lithiumtherapie ist die häufigste erworbene Ursache des renalen DI'
    ] }
  ],

  updates: [
    { text: 'Umbenennung: zentraler Diabetes insipidus = AVP-Defizienz, renaler = AVP-Resistenz, um Verwechslungen mit Diabetes mellitus (z. B. Insulingabe) zu vermeiden.', ref: 'Internationales Positionspapier 2022' },
    { text: 'Diagnostik heute bevorzugt mit Copeptin (basal bzw. nach Kochsalz- oder Argininstimulation); der Durstversuch hat eine geringere diagnostische Genauigkeit.', ref: 'Positionspapier 2022; Studien zu stimulierten Copeptin-Tests' }
  ],

  notes: {
    'hypotone Polyurie': 'Große Mengen sehr verdünnten Urins, weil die Niere kein Wasser zurückhält.',
    'Polydipsie': 'Krankhaft vermehrtes Trinken.',
    'DI': 'Diabetes insipidus: der Urin kann nicht konzentriert werden, weil ADH fehlt oder nicht wirkt.',
    'AVP': 'Arginin-Vasopressin, anderer Name für ADH. Deshalb heißt der zentrale DI heute AVP-Defizienz.',
    'AVP-D': 'Arginin-Vasopressin-Defizienz: neuer Name des zentralen Diabetes insipidus.',
    'AVP-R': 'Arginin-Vasopressin-Resistenz: neuer Name des renalen Diabetes insipidus.',
    'ADH': 'Antidiuretisches Hormon aus dem Hypophysenhinterlappen: baut Wasserkanäle in das Sammelrohr ein, damit Wasser zurückgeholt wird.',
    'Hypophysenhinterlappen': 'Hinterer Teil der Hypophyse, der ADH speichert und freisetzt; gebildet wird es im Hypothalamus.',
    'Kraniopharyngeom': 'Gutartiger Tumor aus Resten der Hypophysenanlage, oft bei Kindern; drückt auf Hypophyse und Sehnerv.',
    'Hypophysitis': 'Entzündung der Hypophyse.',
    'Langerhans-Histiozytose': 'Seltene Erkrankung mit Vermehrung bestimmter Immunzellen, die u. a. den Hypophysenstiel befallen kann.',
    'Sammelrohr': 'Letzter Abschnitt der Nierenkanälchen, an dem ADH wirkt.',
    'V2-Rezeptor': 'ADH-Rezeptor in der Niere, der die Wasserrückresorption auslöst.',
    'Aquaporin-2': 'Wasserkanal im Sammelrohr, den ADH einbaut.',
    'postobstruktiv': 'Nach Beseitigung einer Harnabflussstörung: die Niere scheidet vorübergehend große Mengen Urin aus.',
    'primäre Polydipsie': 'Der Patient trinkt primär zu viel (psychisch oder bei gestörtem Durstgefühl). ADH wird dadurch unterdrückt – das Bild ähnelt einem DI.',
    'dipsogen': 'Durch ein falsch eingestelltes Durstzentrum verursacht.',
    'Nykturie': 'Nächtliches Wasserlassen. Fehlt sie, ist ein DI unwahrscheinlich, weil er die Niere auch nachts nicht konzentrieren lässt.',
    'Hypernatriämie': 'Zu viel Natrium im Blut, meist weil Wasser fehlt.',
    'Pollakisurie': 'Häufiges Wasserlassen kleiner Mengen – im Gegensatz zur Polyurie mit großer Gesamtmenge.',
    'osmotische Diurese': 'Gelöste Stoffe (z. B. Zucker) halten Wasser im Urin fest.',
    'Osmolalität': 'Konzentration gelöster Teilchen. Beim DI ist der Urin sehr verdünnt, das Blut eher konzentriert.',
    'Copeptin': 'Bruchstück der ADH-Vorstufe, das in gleicher Menge freigesetzt wird, aber stabil und leicht messbar ist – Ersatzmarker für ADH.',
    'Durstversuch': 'Der Patient trinkt kontrolliert nichts. Gesunde konzentrieren den Urin, beim DI bleibt er verdünnt.',
    'Desmopressin': 'Künstliches ADH, das nur am V2-Rezeptor der Niere wirkt und die Gefäße nicht verengt.',
    'Desmopressin-Test': 'Nach dem Durstversuch wird Desmopressin gegeben: konzentriert die Niere jetzt, fehlte ADH (zentral); bleibt der Urin verdünnt, wirkt ADH nicht (renal).',
    'bright spot': 'Heller Punkt des Hypophysenhinterlappens in der T1-gewichteten MRT durch gespeichertes ADH. Fehlt er, spricht das für einen zentralen DI.',
    'Stielverdickung': 'Verdickter Hypophysenstiel, z. B. durch Entzündung oder Tumor.',
    'MRT': 'Magnetresonanztomographie.',
    'KG': 'Körpergewicht.',
    'Escape': 'Gelegentlich eine Dosis auslassen, damit sich überschüssiges Wasser ausschwemmen kann und keine Hyponatriämie entsteht.',
    'paradoxe Diuresereduktion': 'Thiazide sind eigentlich harntreibend, senken beim renalen DI aber die Urinmenge: leichter Salz- und Volumenverlust lässt die Niere mehr Wasser schon im vorderen Tubulus zurückholen.',
    'Amilorid': 'Blockiert den Natriumkanal im Sammelrohr, über den Lithium in die Zellen gelangt – schützt so vor lithiumbedingtem DI.',
    'NSAR': 'Nichtsteroidale Antirheumatika: hemmen Prostaglandine, die der ADH-Wirkung entgegenwirken, und senken so die Urinmenge.',
    'SIADH': 'Syndrom der inadäquaten ADH-Sekretion: zu viel ADH, Wasser wird zurückgehalten, Natrium sinkt.',
    'triphasischer Verlauf': 'Nach Hypophysen-OP erst DI, dann Freisetzung gespeicherten ADHs (SIADH), dann erneut DI, wenn die Speicher leer sind.',
    'Maskierter DI': 'Cortisolmangel verhindert die Wasserausscheidung und verdeckt den DI; erst mit Cortisonersatz wird die Polyurie sichtbar.',
    'Wasserintoxikation': 'Zu viel Wasser im Körper mit Verdünnung des Natriums – Kopfschmerz, Verwirrtheit, Krampfanfälle.',
    'DD': 'Differenzialdiagnose: Erkrankung mit ähnlichem Bild, die abgegrenzt werden muss.'
  },
  flashcards: [
    { q: 'Neue Bezeichnung des zentralen Diabetes insipidus?', a: 'Arginin-Vasopressin-Defizienz (AVP-D).' },
    { q: 'Häufigste erworbene Ursache des renalen DI?', a: 'Lithiumtherapie (außerdem Hyperkalzämie, Hypokaliämie).' },
    { q: 'Urin-Osmolalität beim Diabetes insipidus?', a: 'Niedrig (hypoton, meist < 300 mosmol/kg).' },
    { q: 'Ergebnis des Desmopressin-Tests beim zentralen DI?', a: 'Anstieg der Urin-Osmolalität (ADH-Mangel ausgeglichen).' },
    { q: 'Welcher Laborwert ersetzt zunehmend den Durstversuch?', a: 'Copeptin (basal und stimuliert).' },
    { q: 'Therapie des zentralen DI?', a: 'Desmopressin.' },
    { q: 'Hauptrisiko unter Desmopressin?', a: 'Hyponatriämie (Wasserintoxikation).' },
    { q: 'Paradoxe Therapie des renalen DI?', a: 'Thiaziddiuretika (+ salzarme Kost, ggf. NSAR; bei Lithium Amilorid).' },
    { q: 'Warum kann ein zentraler DI erst unter Hydrocortison auffallen?', a: 'Cortisolmangel (bei Hypophyseninsuffizienz) senkt die freie Wasserausscheidung und maskiert die Polyurie.' },
    { q: 'Wichtigste Differenzialdiagnose?', a: 'Primäre (psychogene) Polydipsie.' }
  ],

  pruefung: [
    { q: 'Ein Patient berichtet, er müsse seit Wochen etwa 8 Liter am Tag trinken und nachts mehrmals Wasser lassen. Wie gehen Sie vor?', a: 'Zuerst sichere ich die Polyurie mit einem 24-h-Sammelurin und schließe eine osmotische Diurese aus, also vor allem einen Diabetes mellitus über Glucose und HbA1c. Ich bestimme Natrium, Serum- und Urin-Osmolalität, Calcium, Kalium und Kreatinin und frage nach Medikamenten wie Lithium. Bei hypotoner Polyurie unterscheide ich zwischen zentralem Diabetes insipidus, renalem Diabetes insipidus und primärer Polydipsie, heute bevorzugt mit Copeptin basal und nach Stimulation, alternativ mit Durstversuch und Desmopressin-Test. Bei zentraler Form veranlasse ich eine MRT der Hypophyse.' },
    { q: 'Wie behandeln Sie einen zentralen Diabetes insipidus, und worüber klären Sie auf?', a: 'Ich behandle mit Desmopressin, einem Vasopressin-Analogon, das oral, sublingual oder nasal gegeben werden kann. Die Dosis passe ich an Urinmenge und Natrium an. Der Patient soll nur noch nach Durst trinken, weil er sonst Wasser einlagert und eine gefährliche Hyponatriämie mit Kopfschmerzen, Übelkeit oder Krampfanfällen entwickeln kann. Deshalb kontrolliere ich das Natrium regelmäßig. Zusätzlich muss die Ursache abgeklärt werden, etwa ein Tumor in der Hypophysenregion.' },
    { q: 'Eine Patientin unter Lithium entwickelt eine Polyurie. Welche Erklärung und welches Vorgehen?', a: 'Lithium reichert sich in den Sammelrohrzellen an und stört die Wirkung von ADH, daraus entsteht ein renaler Diabetes insipidus. Ich prüfe Lithiumspiegel, Natrium, Kreatinin und Calcium, weil Lithium auch einen Hyperparathyreoidismus auslösen kann. Mit dem Psychiater bespreche ich, ob Lithium abgesetzt oder reduziert werden kann. Ist das nicht möglich, hilft Amilorid, das die Lithiumaufnahme in die Sammelrohrzellen hemmt. Die Patientin muss ausreichend trinken können, sonst droht eine Hypernatriämie und eine Lithiumintoxikation.' }
  ],

  mcqs: [
    { q: 'Hypotone Polyurie, Urin-Osmolalität steigt im Durstversuch nicht, nach Desmopressin auch nicht. Diagnose?', options: ['Zentraler Diabetes insipidus', 'Renaler Diabetes insipidus', 'Primäre Polydipsie', 'SIADH'], answer: 1, explain: 'A falsch: Desmopressin würde wirken. B richtig: fehlendes Ansprechen der Niere auf ADH. C falsch: Bei primärer Polydipsie konzentriert die Niere im Durstversuch (wenn auch teils eingeschränkt). D falsch: SIADH macht konzentrierten Urin und Hyponatriämie.' }
  ]
});
