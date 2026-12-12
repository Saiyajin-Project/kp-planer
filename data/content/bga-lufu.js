STUDY_CONTENT.add({
  units: ['bga-lufu'],
  title: 'Pulsoxymetrie, Blutgasanalyse und Säure-Basen-Haushalt',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, DGP, 2021)',
    'S2k-Leitlinie Langzeit-Sauerstofftherapie (AWMF 020-002, DGP, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 8–9', 'Lernkarten S. 185–189', '444 S. 225–226'],
  summary: [
    { h: 'Pulsoxymetrie', points: [
      'Nichtinvasive Messung der partiellen O₂-Sättigung (SpO₂) über Lichtabsorption am Finger/Ohrläppchen',
      'Normal ca. 95–99 %; SpO₂ 90 % entspricht etwa paO₂ 60 mmHg (Knick der O₂-Bindungskurve)',
      'Zielbereich bei O₂-Gabe: SpO₂ 92–96 %; bei Hyperkapnie-Risiko (COPD, Adipositas-Hypoventilation, neuromuskulär) 88–92 % (S3 Sauerstoff 2021)',
      'Grenzen: kein pCO₂/pH; falsch hoch bei CO-Vergiftung (CO-Hb) und Methämoglobinämie; unzuverlässig bei Zentralisation, Kälte, Nagellack, Bewegung',
      'BGA indiziert bei SpO₂ unter Zielwert trotz O₂, Verdacht auf Hyperkapnie, Schock, Sepsis, Vergiftung, Stoffwechselentgleisung'
    ] },
    { h: 'Blutgasanalyse – Normwerte', points: [
      'Arteriell (A. radialis nach Allen-Test, alternativ A. femoralis) oder kapillär aus dem hyperämisierten Ohrläppchen; venös nur für pH, HCO₃⁻, Laktat, Elektrolyte verwertbar',
      'pH 7,35–7,45; paCO₂ 35–45 mmHg (4,7–6,0 kPa); paO₂ ca. 75–100 mmHg (altersabhängig sinkend)',
      'HCO₃⁻ 22–26 mmol/l; Base Excess −2 bis +2 mmol/l; Laktat < 2 mmol/l',
      'Moderne Geräte liefern zusätzlich Hb, CO-Hb, Met-Hb, Na⁺, K⁺, Ca²⁺, Cl⁻, Glukose'
    ] },
    { h: 'Respiratorische Insuffizienz', points: [
      'Hypoxämisch (früher Partialinsuffizienz): paO₂ < 60 mmHg, paCO₂ normal/erniedrigt → Störung des Gasaustauschs (Pneumonie, LAE, Ödem, Fibrose)',
      'Hyperkapnisch (früher Globalinsuffizienz): zusätzlich paCO₂ > 45 mmHg → Versagen der Atempumpe (COPD-Exazerbation, Erschöpfung, Opioide, neuromuskulär)',
      'Akute hyperkapnische Azidose (pH < 7,35) bei COPD → Indikation zur NIV',
      'Langzeit-O₂-Therapie (LTOT) bei chronischer Hypoxämie: paO₂ in Ruhe ≤ 55 mmHg bzw. 56–60 mmHg mit Cor pulmonale oder Polyglobulie, ≥ 15 h/Tag'
    ] },
    { h: 'Säure-Basen-Störung in 4 Schritten', points: [
      '1. pH: < 7,35 Azidose, > 7,45 Alkalose',
      '2. Ursache: passt pCO₂ zum pH → respiratorisch (CO₂ wirkt sauer); passt HCO₃⁻/BE zum pH → metabolisch',
      '3. Kompensation: Gegenparameter verschiebt sich gleichsinnig (pCO₂ und HCO₃⁻ beide ↑ oder beide ↓); pH normal = vollständig, pH noch pathologisch = teilkompensiert; Überkompensation gibt es nicht',
      '4. Bei metabolischer Azidose Anionenlücke berechnen: Na⁺ − (Cl⁻ + HCO₃⁻), Normbereich etwa 8–12 mmol/l (laborabhängig; mit K⁺ gerechnet ca. 4 höher)',
      'Kombinierte Störung: pCO₂ und HCO₃⁻ gegensinnig verschoben, beide in Richtung derselben pH-Abweichung (z. B. Reanimation: pCO₂ ↑, HCO₃⁻ ↓)'
    ] },
    { h: 'Ursachen der vier Störungen', points: [
      'Respiratorische Azidose: Hypoventilation – COPD, schwerer Asthmaanfall, Opioide/Sedativa, neuromuskuläre Erkrankung, Thoraxtrauma',
      'Respiratorische Alkalose: Hyperventilation – Angst/Panik (Pfötchenstellung, Parästhesien), Lungenembolie, Hypoxämie, Sepsis früh, Schwangerschaft',
      'Metabolische Azidose mit vergrößerter Anionenlücke (Additionsazidose): Laktat (Schock, Sepsis, Metformin), Ketoazidose, Urämie, Intoxikation (Methanol, Ethylenglykol, Salicylate)',
      'Metabolische Azidose mit normaler Anionenlücke (hyperchlorämisch, Subtraktionsazidose): Diarrhö, Fisteln, renal-tubuläre Azidose, große Mengen NaCl 0,9 %',
      'Metabolische Alkalose: Erbrechen/Magensonde, Diuretika, Hyperaldosteronismus, Hypokaliämie'
    ] },
    { h: 'Klinik & Therapie', points: [
      'Azidose → Hyperkaliämie (K⁺ aus der Zelle), Kußmaul-Atmung, Katecholamin-Wirkverlust; Alkalose → Hypokaliämie, ionisiertes Ca²⁺ ↓ (Tetanie)',
      'Therapie immer kausal: Ventilation (NIV/Intubation) bei respiratorischer Azidose, Volumen/Insulin/Dialyse bei metabolischer Azidose',
      'Natriumbikarbonat nur ausnahmsweise (z. B. schwere metabolische Azidose mit pH < 7,1–7,2 bei Nierenversagen, Bikarbonatverlust, bestimmte Intoxikationen) – nicht bei respiratorischer Azidose',
      'Psychogene Hyperventilation: Beruhigung, angeleitete langsame Atmung; Rückatmung in einen Beutel nur nach sicherem Ausschluss organischer Ursachen (Gefahr Hypoxie)'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Normale SpO₂ schließt CO-Vergiftung und Hyperkapnie nicht aus',
      'COPD-Patient: O₂ nicht vorenthalten, aber titrieren (88–92 %) – zu viel O₂ verstärkt die Hyperkapnie',
      'Lungenembolie typisch: paO₂ ↓, paCO₂ ↓ (respiratorische Alkalose)'
    ] }
  ],
  updates: [
    { text: 'Sauerstoff wird nach Zielbereich titriert (SpO₂ 92–96 %, bei Hyperkapnie-Risiko 88–92 %) statt pauschal mit festen Flussraten; keine O₂-Gabe bei normaler Sättigung (z. B. unkompliziertes ACS).', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 2021)' },
    { text: 'Notiz aus 444 (Hyperventilation: in eine Plastiktüte atmen) – laut aktueller Praxis Beutelrückatmung wegen Hypoxiegefahr nur nach Ausschluss organischer Ursachen; besser Beruhigung und angeleitete Atmung.', ref: 'S3-Leitlinie Sauerstoff in der Akuttherapie (AWMF 2021)' }
  ],
  notes: {
    'partiellen O₂-Sättigung (SpO₂)': 'Gemessen wird, wie viel Prozent des Hämoglobins mit Sauerstoff beladen sind, nicht wie viel Sauerstoff gelöst im Blut ist (das wäre der paO₂ aus der BGA).',
    'Knick der O₂-Bindungskurve': 'Bis etwa 90 % fällt die Sättigung bei sinkendem paO₂ nur langsam. Darunter fällt sie steil: Kleine weitere Verschlechterungen führen dann schnell zu gefährlichem Sauerstoffmangel.',
    'Hyperkapnie-Risiko': 'Hyperkapnie = zu viel CO₂ im Blut. Diese Patienten atmen schlecht ab. Viel Sauerstoff kann bei ihnen den Atemantrieb und die Lungendurchblutung so verändern, dass das CO₂ weiter steigt. Darum niedrigeres Ziel 88–92 %.',
    'Adipositas-Hypoventilation': 'Bei starkem Übergewicht drückt das Gewicht auf Brustkorb und Zwerchfell, der Patient atmet zu flach. CO₂ steigt, vor allem im Schlaf.',
    'kein pCO₂/pH': 'Das Pulsoxymeter misst nur den Sauerstoff. Ob sich CO₂ im Blut staut (pCO₂ ↑) oder ob das Blut sauer ist (pH ↓), sieht man daran nicht, dafür braucht man eine BGA. Ein COPD-Patient kann unter O₂ 95 % Sättigung haben und trotzdem gefährlich viel CO₂.',
    'falsch hoch bei CO-Vergiftung (CO-Hb)': 'Kohlenmonoxid sitzt fest am Hämoglobin, und das Gerät hält dieses CO-Hb für sauerstoffbeladenes Hb. Es zeigt eine gute Sättigung an, obwohl das Gewebe erstickt.',
    'Methämoglobinämie': 'Hämoglobin mit oxidiertem Eisen (Fe³⁺) kann keinen Sauerstoff transportieren, z. B. durch Nitrate oder bestimmte Lokalanästhetika. Das Pulsoxymeter misst dann falsch.',
    'Zentralisation': 'Im Schock zieht der Körper das Blut aus Armen und Beinen zu Herz und Gehirn. Am Finger kommt kaum Puls an, das Gerät misst unzuverlässig oder gar nicht.',
    'Allen-Test': 'Prüft vor der Punktion der A. radialis, ob die Hand auch über die A. ulnaris genug Blut bekommt. Beide Arterien abdrücken, Faust machen, dann nur die ulnaris freigeben: Die Hand muss schnell wieder rosig werden.',
    'hyperämisierten Ohrläppchen': 'Das Ohrläppchen wird mit einer durchblutungsfördernden Salbe eingerieben. Das Kapillarblut ist dann fast so sauerstoffreich wie arterielles Blut.',
    'venös nur für pH, HCO₃⁻, Laktat, Elektrolyte verwertbar': 'Im Venenblut hat das Gewebe schon Sauerstoff entnommen, der pO₂ sagt darum nichts über die Lunge. pH, Bikarbonat, Laktat und Elektrolyte sind venös ähnlich wie arteriell.',
    'Base Excess': 'Basenüberschuss: zeigt, wie viel Base im Blut zu viel (positiv) oder zu wenig (negativ, metabolische Azidose) ist, unabhängig vom CO₂.',
    'Hypoxämisch (früher Partialinsuffizienz)': 'Nur der Sauerstoff ist zu niedrig. Der Patient atmet genug (sogar mehr, darum CO₂ normal oder niedrig), aber der Gasaustausch in der Lunge ist gestört.',
    'Versagen der Atempumpe': '„Atempumpe“ = alles, was Luft bewegt: Atemzentrum, Nerven, Atemmuskeln, Brustkorb. Pumpt sie zu wenig, bleibt CO₂ liegen und O₂ fällt.',
    'Indikation zur NIV': 'NIV = nicht-invasive Beatmung über eine dicht sitzende Maske, ohne Tubus. Sie unterstützt die erschöpfte Atemmuskulatur, damit mehr CO₂ abgeatmet wird.',
    'Polyglobulie': 'Zu viele rote Blutkörperchen. Der Körper bildet sie als Reaktion auf dauernden Sauerstoffmangel, ein Zeichen, dass die Hypoxämie schon Folgen hat.',
    'passt pCO₂ zum pH → respiratorisch (CO₂ wirkt sauer)': 'CO₂ ist eine Säure. Ist der pH sauer und das CO₂ hoch, erklärt das CO₂ die Azidose: respiratorisch. Ist das CO₂ dagegen niedrig, kann es nicht die Ursache sein, dann muss es metabolisch sein.',
    'Gegenparameter verschiebt sich gleichsinnig': 'Der Körper gleicht aus: Bei metabolischer Azidose (HCO₃⁻ ↓) atmet er mehr ab (pCO₂ ↓). Beide Werte bewegen sich dann in dieselbe Richtung.',
    'Überkompensation gibt es nicht': 'Der Ausgleich bringt den pH höchstens bis in den Normbereich, nie darüber hinaus. Liegt der pH auf der „anderen Seite“, steckt eine zweite Störung dahinter.',
    'Anionenlücke': 'Rechengröße für Säuren, die man im Labor nicht direkt misst (Laktat, Ketonkörper, Gifte). Ist sie vergrößert, wurde dem Körper eine Säure hinzugefügt.',
    'Additionsazidose': 'Eine zusätzliche Säure kommt ins Blut (Laktat, Ketonkörper, Gift) und verbraucht Bikarbonat. Die Säure-Anionen vergrößern die Anionenlücke.',
    'Subtraktionsazidose': 'Der Körper verliert Bikarbonat (Durchfall, Niere). Statt Bikarbonat wird Chlorid zurückgehalten, darum bleibt die Anionenlücke normal (hyperchlorämisch).',
    'Pfötchenstellung': 'Krampf der Hand- und Fingermuskeln bei Hyperventilation: Durch die Alkalose sinkt das freie Calcium, die Nerven werden übererregbar.',
    'Hyperkaliämie (K⁺ aus der Zelle)': 'Bei Azidose tauschen die Zellen H⁺-Ionen gegen K⁺: Säure geht in die Zelle, Kalium kommt heraus. Bei Alkalose ist es umgekehrt.',
    'Katecholamin-Wirkverlust': 'In stark saurem Milieu wirken Adrenalin und Noradrenalin schlechter. Der Blutdruck lässt sich dann kaum stabilisieren.',
    'ionisiertes Ca²⁺ ↓ (Tetanie)': 'Bei Alkalose bindet mehr Calcium an Albumin. Das Gesamt-Calcium bleibt gleich, aber das freie, wirksame Calcium sinkt: Kribbeln, Muskelkrämpfe.',
    'Rückatmung in einen Beutel': 'Man atmet die eigene, CO₂-reiche Luft wieder ein, so steigt das CO₂. Gefährlich, wenn die Hyperventilation eigentlich durch Sauerstoffmangel (z. B. Lungenembolie) ausgelöst ist.'
  },
  flashcards: [
    { q: 'Normaler arterieller pH?', a: '7,35–7,45.' },
    { q: 'Normaler arterieller pCO₂?', a: '35–45 mmHg.' },
    { q: 'Definition hypoxämische respiratorische Insuffizienz?', a: 'paO₂ < 60 mmHg bei normalem/erniedrigtem pCO₂.' },
    { q: 'Definition hyperkapnische respiratorische Insuffizienz?', a: 'paO₂ ↓ und paCO₂ > 45 mmHg (Atempumpenversagen).' },
    { q: 'SpO₂-Zielbereich bei COPD mit Hyperkapnie-Risiko?', a: '88–92 %.' },
    { q: 'Formel der Anionenlücke?', a: 'Na⁺ − (Cl⁻ + HCO₃⁻), normal ca. 8–12 mmol/l (laborabhängig).' },
    { q: 'Ursachen einer metabolischen Azidose mit vergrößerter Anionenlücke?', a: 'Laktat-, Ketoazidose, Urämie, Intoxikationen (Methanol, Ethylenglykol, Salicylate).' },
    { q: 'Häufigste Ursache einer metabolischen Alkalose?', a: 'Erbrechen bzw. Magensaftverlust, Diuretika.' },
    { q: 'Wann misst die Pulsoxymetrie falsch hoch?', a: 'Bei CO-Vergiftung (CO-Hb) und Methämoglobinämie.' },
    { q: 'Welche Elektrolytstörung begleitet die Azidose?', a: 'Hyperkaliämie (H⁺/K⁺-Austausch).' }
  ],
  pruefung: [
    { q: 'BGA: pH 7,28, pCO₂ 68 mmHg, HCO₃⁻ 31 mmol/l, pO₂ 52 mmHg bei einem COPD-Patienten. Wie interpretieren Sie das?', a: 'Der pH ist erniedrigt, es liegt also eine Azidose vor. Der pCO₂ ist erhöht und erklärt die Azidose, damit handelt es sich um eine respiratorische Azidose. Das Bikarbonat ist leicht erhöht, die Niere kompensiert also teilweise, was für eine akut-auf-chronische Hyperkapnie spricht. Zusammen mit dem erniedrigten pO₂ liegt eine hyperkapnische respiratorische Insuffizienz vor, typisch für eine COPD-Exazerbation. Ich würde Sauerstoff auf eine Sättigung von 88–92 % titrieren, bronchodilatatorisch und mit Prednisolon behandeln und bei pH unter 7,35 eine nichtinvasive Beatmung beginnen.' },
    { q: 'Eine junge Frau ist aufgeregt, hat Kribbeln in den Händen und eine Pfötchenstellung. Wie gehen Sie vor?', a: 'Ich denke an eine Hyperventilation mit respiratorischer Alkalose, bei der das ionisierte Kalzium sinkt und eine Tetanie entsteht. Bevor ich von einer psychogenen Ursache ausgehe, schließe ich organische Ursachen wie Lungenembolie, Asthmaanfall, Hypoglykämie oder Ketoazidose aus. Dazu gehören Vitalzeichen, Sättigung, Blutzucker, BGA und gegebenenfalls EKG. Bestätigt sich die psychogene Hyperventilation, beruhige ich die Patientin und leite sie zu langsamer Atmung an.' },
    { q: 'Wie gehen Sie bei einer metabolischen Azidose weiter vor?', a: 'Ich berechne zuerst die Anionenlücke aus Natrium minus Chlorid und Bikarbonat. Ist sie vergrößert, suche ich nach Additionsazidosen, also Laktat, Ketonkörpern, Nierenversagen oder Intoxikationen. Ist sie normal, liegt ein Bikarbonatverlust vor, etwa durch Durchfall oder renal-tubuläre Azidose. Außerdem prüfe ich, ob die respiratorische Kompensation ausreicht, und behandle kausal, zum Beispiel mit Volumen und Insulin bei Ketoazidose.' }
  ],
  mcqs: [
    { q: 'pH 7,50, pCO₂ 28 mmHg, HCO₃⁻ 23 mmol/l. Welche Störung liegt vor?', options: ['Metabolische Alkalose', 'Akute respiratorische Alkalose', 'Respiratorische Azidose', 'Metabolische Azidose, respiratorisch kompensiert'], answer: 1, explain: 'A falsch: HCO₃⁻ normal. B richtig: pH ↑ durch pCO₂ ↓, noch ohne renale Kompensation. C falsch: pH ist alkalisch. D falsch: pH wäre dann ≤ 7,45 und HCO₃⁻ erniedrigt.' },
    { q: 'Welche Ursache führt zu einer metabolischen Azidose mit normaler Anionenlücke?', options: ['Diabetische Ketoazidose', 'Laktatazidose im septischen Schock', 'Schwere Diarrhö', 'Methanolvergiftung'], answer: 2, explain: 'A, B und D sind Additionsazidosen mit vergrößerter Anionenlücke. C richtig: Bikarbonatverlust, Chlorid steigt kompensatorisch (hyperchlorämische Azidose).' }
  ]
});
