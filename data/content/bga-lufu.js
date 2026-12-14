STUDY_CONTENT.add({
  units: ['bga-lufu'],
  title: 'Pulsoxymetrie, Blutgasanalyse und Säure-Basen-Haushalt',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, DGP, 2021)',
    'S2k-Leitlinie Langzeit-Sauerstofftherapie (AWMF 020-002, DGP, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 8–9', 'Lernkarten S. 185–189', '444 S. 225–226', 'Innere Medizin in Frage und Antwort S. 58–59, 78'],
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
      'Natriumbikarbonat nur ausnahmsweise (z. B. schwere metabolische Azidose mit pH < 7,1–7,2 bei Nierenversagen, Bikarbonatverlust, bestimmte Intoxikationen) – nicht bei respiratorischer Azidose. Faustformel Bedarf: negativer Basenüberschuss × 0,3 × kg Körpergewicht = mmol; 8,4-%-Lösung enthält 1 mmol/ml; zunächst nur die Hälfte geben, dann neue BGA; Kalium kontrollieren (fällt bei Korrektur)',
      'Hyperventilationstetanie: Kribbeln um den Mund, Pfötchenstellung durch ionisiertes Calcium ↓ bei Alkalose; Calcium i.v. ist nicht indiziert. Gefahr beim Tauchen: Hyperventilation vorher senkt den CO₂-Atemreiz → Bewusstlosigkeit unter Wasser durch Hypoxie',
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
  bilder: [
    {titel: "Sauerstoffbindungskurve", abschnitt: "Pulsoxymetrie", text: "Die Kurve ist S-förmig. Oben ist sie flach: Ein sinkender pO₂ ändert die Sättigung kaum, deshalb bemerkt man einen Abfall zuerst nicht. Unterhalb von etwa 60 mmHg (SpO₂ ≈ 90 %) wird sie steil, und schon kleine Verluste an pO₂ lassen die Sättigung stark fallen. Bei Azidose, Fieber oder hohem CO₂ verschiebt sie sich nach rechts: Hämoglobin gibt den Sauerstoff im Gewebe leichter ab.", svg: "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"fbad\" x=\"40\" y=\"46\" width=\"180\" height=\"144\" opacity=\".35\"/><path class=\"ln thin\" d=\"M40 30 V190 H340\"/><text x=\"190\" y=\"222\" text-anchor=\"middle\" class=\"sm\">pO₂ (mmHg)</text><text x=\"14\" y=\"110\" text-anchor=\"middle\" class=\"sm\" transform=\"rotate(-90 14 110)\">O₂-Sättigung (%)</text><text x=\"40\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">0</text><text x=\"100\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">20</text><text x=\"160\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">40</text><text x=\"220\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">60</text><text x=\"280\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">80</text><text x=\"340\" y=\"204\" text-anchor=\"middle\" class=\"sm tmut\">100</text><text x=\"34\" y=\"194\" text-anchor=\"end\" class=\"sm tmut\">0</text><text x=\"34\" y=\"114\" text-anchor=\"end\" class=\"sm tmut\">50</text><text x=\"34\" y=\"50\" text-anchor=\"end\" class=\"sm tmut\">90</text><text x=\"34\" y=\"34\" text-anchor=\"end\" class=\"sm tmut\">100</text><path class=\"mut thin dash\" d=\"M40 46.0 H220 V190\"/><path class=\"ac dash\" d=\"M41.5 190.0 L43.0 190.0 L44.5 190.0 L46.0 189.9 L47.5 189.9 L49.0 189.8 L50.5 189.7 L52.0 189.5 L53.5 189.3 L55.0 189.1 L56.5 188.8 L58.0 188.5 L59.5 188.2 L61.0 187.8 L62.5 187.3 L64.0 186.8 L65.5 186.3 L67.0 185.7 L68.5 185.0 L70.0 184.3 L71.5 183.6 L73.0 182.7 L74.5 181.9 L76.0 180.9 L77.5 179.9 L79.0 178.9 L80.5 177.8 L82.0 176.6 L83.5 175.4 L85.0 174.2 L86.5 172.9 L88.0 171.5 L89.5 170.1 L91.0 168.7 L92.5 167.2 L94.0 165.6 L95.5 164.1 L97.0 162.5 L98.5 160.8 L100.0 159.2 L101.5 157.5 L103.0 155.8 L104.5 154.0 L106.0 152.3 L107.5 150.5 L109.0 148.7 L110.5 146.9 L112.0 145.1 L113.5 143.2 L115.0 141.4 L116.5 139.6 L118.0 137.8 L119.5 135.9 L121.0 134.1 L122.5 132.3 L124.0 130.5 L125.5 128.7 L127.0 126.9 L128.5 125.1 L130.0 123.4 L131.5 121.6 L133.0 119.9 L134.5 118.2 L136.0 116.5 L137.5 114.9 L139.0 113.2 L140.5 111.6 L142.0 110.0 L143.5 108.4 L145.0 106.9 L146.5 105.3 L148.0 103.8 L149.5 102.4 L151.0 100.9 L152.5 99.5 L154.0 98.1 L155.5 96.7 L157.0 95.3 L158.5 94.0 L160.0 92.7 L161.5 91.4 L163.0 90.2 L164.5 89.0 L166.0 87.8 L167.5 86.6 L169.0 85.5 L170.5 84.3 L172.0 83.2 L173.5 82.1 L175.0 81.1 L176.5 80.1 L178.0 79.1 L179.5 78.1 L181.0 77.1 L182.5 76.2 L184.0 75.2 L185.5 74.3 L187.0 73.4 L188.5 72.6 L190.0 71.7 L191.5 70.9 L193.0 70.1 L194.5 69.3 L196.0 68.6 L197.5 67.8 L199.0 67.1 L200.5 66.4 L202.0 65.7 L203.5 65.0 L205.0 64.3 L206.5 63.6 L208.0 63.0 L209.5 62.4 L211.0 61.8 L212.5 61.2 L214.0 60.6 L215.5 60.0 L217.0 59.5 L218.5 58.9 L220.0 58.4 L221.5 57.9 L223.0 57.4 L224.5 56.9 L226.0 56.4 L227.5 55.9 L229.0 55.4 L230.5 55.0 L232.0 54.6 L233.5 54.1 L235.0 53.7 L236.5 53.3 L238.0 52.9 L239.5 52.5 L241.0 52.1 L242.5 51.7 L244.0 51.3 L245.5 51.0 L247.0 50.6 L248.5 50.3 L250.0 49.9 L251.5 49.6 L253.0 49.3 L254.5 49.0 L256.0 48.6 L257.5 48.3 L259.0 48.0 L260.5 47.7 L262.0 47.5 L263.5 47.2 L265.0 46.9 L266.5 46.6 L268.0 46.4 L269.5 46.1 L271.0 45.9 L272.5 45.6 L274.0 45.4 L275.5 45.1 L277.0 44.9 L278.5 44.7 L280.0 44.4 L281.5 44.2 L283.0 44.0 L284.5 43.8 L286.0 43.6 L287.5 43.4 L289.0 43.2 L290.5 43.0 L292.0 42.8 L293.5 42.6 L295.0 42.4 L296.5 42.3 L298.0 42.1 L299.5 41.9 L301.0 41.7 L302.5 41.6 L304.0 41.4 L305.5 41.2 L307.0 41.1 L308.5 40.9 L310.0 40.8 L311.5 40.6 L313.0 40.5 L314.5 40.3 L316.0 40.2 L317.5 40.1 L319.0 39.9 L320.5 39.8 L322.0 39.7 L323.5 39.5 L325.0 39.4 L326.5 39.3 L328.0 39.1 L329.5 39.0 L331.0 38.9 L332.5 38.8 L334.0 38.7 L335.5 38.6 L337.0 38.5 L338.5 38.4 L340.0 38.2\"/><path class=\"ac\" d=\"M41.5 190.0 L43.0 190.0 L44.5 189.9 L46.0 189.9 L47.5 189.7 L49.0 189.6 L50.5 189.3 L52.0 189.1 L53.5 188.7 L55.0 188.3 L56.5 187.8 L58.0 187.2 L59.5 186.6 L61.0 185.8 L62.5 185.0 L64.0 184.1 L65.5 183.1 L67.0 182.0 L68.5 180.8 L70.0 179.6 L71.5 178.2 L73.0 176.7 L74.5 175.2 L76.0 173.6 L77.5 171.9 L79.0 170.1 L80.5 168.3 L82.0 166.4 L83.5 164.4 L85.0 162.4 L86.5 160.3 L88.0 158.2 L89.5 156.0 L91.0 153.8 L92.5 151.5 L94.0 149.3 L95.5 147.0 L97.0 144.7 L98.5 142.4 L100.0 140.1 L101.5 137.7 L103.0 135.4 L104.5 133.1 L106.0 130.8 L107.5 128.5 L109.0 126.3 L110.5 124.0 L112.0 121.8 L113.5 119.6 L115.0 117.5 L116.5 115.4 L118.0 113.3 L119.5 111.2 L121.0 109.2 L122.5 107.2 L124.0 105.3 L125.5 103.4 L127.0 101.5 L128.5 99.7 L130.0 97.9 L131.5 96.2 L133.0 94.5 L134.5 92.8 L136.0 91.2 L137.5 89.6 L139.0 88.1 L140.5 86.6 L142.0 85.1 L143.5 83.7 L145.0 82.4 L146.5 81.0 L148.0 79.7 L149.5 78.4 L151.0 77.2 L152.5 76.0 L154.0 74.9 L155.5 73.7 L157.0 72.6 L158.5 71.6 L160.0 70.5 L161.5 69.5 L163.0 68.5 L164.5 67.6 L166.0 66.7 L167.5 65.8 L169.0 64.9 L170.5 64.1 L172.0 63.2 L173.5 62.4 L175.0 61.7 L176.5 60.9 L178.0 60.2 L179.5 59.5 L181.0 58.8 L182.5 58.1 L184.0 57.5 L185.5 56.8 L187.0 56.2 L188.5 55.6 L190.0 55.1 L191.5 54.5 L193.0 53.9 L194.5 53.4 L196.0 52.9 L197.5 52.4 L199.0 51.9 L200.5 51.4 L202.0 51.0 L203.5 50.5 L205.0 50.1 L206.5 49.7 L208.0 49.2 L209.5 48.8 L211.0 48.5 L212.5 48.1 L214.0 47.7 L215.5 47.3 L217.0 47.0 L218.5 46.6 L220.0 46.3 L221.5 46.0 L223.0 45.7 L224.5 45.4 L226.0 45.1 L227.5 44.8 L229.0 44.5 L230.5 44.2 L232.0 43.9 L233.5 43.7 L235.0 43.4 L236.5 43.2 L238.0 42.9 L239.5 42.7 L241.0 42.4 L242.5 42.2 L244.0 42.0 L245.5 41.8 L247.0 41.6 L248.5 41.3 L250.0 41.1 L251.5 40.9 L253.0 40.8 L254.5 40.6 L256.0 40.4 L257.5 40.2 L259.0 40.0 L260.5 39.9 L262.0 39.7 L263.5 39.5 L265.0 39.4 L266.5 39.2 L268.0 39.0 L269.5 38.9 L271.0 38.8 L272.5 38.6 L274.0 38.5 L275.5 38.3 L277.0 38.2 L278.5 38.1 L280.0 37.9 L281.5 37.8 L283.0 37.7 L284.5 37.6 L286.0 37.4 L287.5 37.3 L289.0 37.2 L290.5 37.1 L292.0 37.0 L293.5 36.9 L295.0 36.8 L296.5 36.7 L298.0 36.6 L299.5 36.5 L301.0 36.4 L302.5 36.3 L304.0 36.2 L305.5 36.1 L307.0 36.0 L308.5 35.9 L310.0 35.9 L311.5 35.8 L313.0 35.7 L314.5 35.6 L316.0 35.5 L317.5 35.5 L319.0 35.4 L320.5 35.3 L322.0 35.2 L323.5 35.2 L325.0 35.1 L326.5 35.0 L328.0 34.9 L329.5 34.9 L331.0 34.8 L332.5 34.7 L334.0 34.7 L335.5 34.6 L337.0 34.6 L338.5 34.5 L340.0 34.4\" stroke-width=\"3\"/><circle class=\"tbad\" cx=\"220\" cy=\"46.0\" r=\"4\"/><text x=\"232\" y=\"98\" class=\"sm tbad b\">Knick: 60 mmHg ≈ 90 %</text><text x=\"232\" y=\"111\" class=\"sm tbad\">darunter fällt die Sättigung steil</text><text x=\"166\" y=\"128\" class=\"sm tac\">Rechtsverschiebung</text><text x=\"166\" y=\"141\" class=\"sm tmut\">(Azidose, Fieber, CO₂↑)</text><text x=\"244\" y=\"22\" class=\"sm b\">oben flach: Puffer</text></svg>"}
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
    'Rückatmung in einen Beutel': 'Man atmet die eigene, CO₂-reiche Luft wieder ein, so steigt das CO₂. Gefährlich, wenn die Hyperventilation eigentlich durch Sauerstoffmangel (z. B. Lungenembolie) ausgelöst ist.',
    'BE': 'Base Excess, Basenüberschuss: zeigt die metabolische Seite des Säure-Basen-Haushalts. Positiv = zu viel Base (Alkalose), negativ = Basendefizit (Azidose).',
    'BGA': 'Blutgasanalyse: misst pO₂, pCO₂, pH, Bikarbonat und Base Excess im (meist arteriellen) Blut.',
    'COPD': 'Chronic Obstructive Pulmonary Disease, chronisch obstruktive Lungenerkrankung: dauerhafte, nicht vollständig reversible Atemwegsverengung, meist durch Rauchen.',
    'LAE': 'Lungenarterienembolie: Ein Blutgerinnsel (meist aus den Beinvenen) verstopft eine Lungenarterie.',
    'LTOT': 'Long-Term Oxygen Therapy, Langzeit-Sauerstofftherapie: Sauerstoff zu Hause, mindestens 15–16 Stunden am Tag.',
    'NaCl': 'Natriumchlorid, Kochsalz; als 0,9-%-Lösung die übliche Infusion („physiologische Kochsalzlösung“).',
    'paCO₂': 'Arterieller Kohlendioxid-Partialdruck: normal 35–45 mmHg. Zeigt direkt, wie gut die Lunge ventiliert.'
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
