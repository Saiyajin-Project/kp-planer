STUDY_CONTENT.add({
  units: ['lungenfunktion'],
  title: 'Lungenfunktionsuntersuchung',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'Leitlinie zur Spirometrie der Deutschen Atemwegsliga/DGP (2015)',
    'ERS/ATS Technical Standard: Interpretive strategies for routine lung function tests (2022)',
    'Nationale VersorgungsLeitlinie COPD (2. Auflage, 2021)',
    'Nationale VersorgungsLeitlinie Asthma (4. Auflage, 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 10–14'],
  summary: [
    { h: 'Lungenvolumina', points: [
      'Atemzugvolumen (VT) ca. 0,5 l bzw. 6–8 ml/kg; inspiratorisches und exspiratorisches Reservevolumen (IRV, ERV)',
      'Vitalkapazität VC = IRV + VT + ERV (ca. 4,5–5 l); Residualvolumen RV ca. 1–1,5 l (nicht ausatembar)',
      'Funktionelle Residualkapazität FRC = ERV + RV; totale Lungenkapazität TLC = VC + RV (ca. 6 l)',
      'RV, FRC und TLC sind mit der Spirometrie nicht messbar → Bodyplethysmographie (oder Gasverdünnung)'
    ] },
    { h: 'Spirometrie', points: [
      'Sitzend, Nasenklemme, nach ruhiger Atmung maximale In- und forcierte Exspiration; mind. 3 reproduzierbare Manöver',
      'FEV₁ (Einsekundenkapazität), FVC (forcierte Vitalkapazität), Tiffeneau-Index FEV₁/VC bzw. FEV₁/FVC, PEF (Spitzenfluss), MEF 75/50/25',
      'Bewertung gegen alters-, größen-, geschlechtsabhängige Sollwerte (GLI); pathologisch unterhalb der unteren Normgrenze (LLN, z-Score < −1,645)',
      'Fluss-Volumen-Kurve: Obstruktion → „durchhängender“ exspiratorischer Schenkel; Emphysem → Knick („Kirchturmform“); Restriktion → schmale, aber normal geformte Kurve'
    ] },
    { h: 'Obstruktion vs. Restriktion', points: [
      'Obstruktion: FEV₁/FVC < LLN (praktisch und für COPD < 0,7), FEV₁ ↓, VC normal/↓; Resistance ↑; RV, ITGV/FRC ↑ (Überblähung)',
      'Ursachen Obstruktion: Asthma, COPD, Bronchiektasen, Tumor/Stenose; Verminderung MEF 50/25 = periphere (kleine) Atemwege',
      'Restriktion: TLC < LLN (Beweis nur bodyplethysmographisch), VC ↓, FEV₁/FVC normal oder ↑, Compliance ↓',
      'Ursachen Restriktion: Lungenfibrose, Sarkoidose, Pleuraerguss/-schwarte, Pneumothorax, Thoraxdeformität, Adipositas, neuromuskuläre Erkrankungen, Zwerchfellparese'
    ] },
    { h: 'Bodyplethysmographie & Diffusion', points: [
      'Geschlossene Kabine: Atemwegswiderstand (Resistance, Raw) unabhängig von der Mitarbeit, intrathorakales Gasvolumen (ITGV ≈ FRC), RV, TLC',
      'Diffusionskapazität (DLCO, CO-Transferfaktor): ↓ bei Emphysem, Lungenfibrose, Lungengefäßerkrankung (PAH, LAE), Anämie; normal bei Asthma (DD COPD/Emphysem)',
      'Ergospirometrie: kardiopulmonale Belastbarkeit (VO₂max), Unterscheidung kardial vs. pulmonal limitierte Belastung',
      'Peak-Flow-Meter: Selbstmessung zur Verlaufskontrolle bei Asthma (Variabilität)'
    ] },
    { h: 'Funktionstests', points: [
      'Bronchospasmolysetest: FEV₁ vor und 15 min nach SABA (z. B. 400 µg Salbutamol); signifikant bei Anstieg ≥ 12 % und ≥ 200 ml (NVL Asthma) – spricht für Asthma',
      'Bei COPD meist geringe Reversibilität; Diagnose COPD mit FEV₁/FVC < 0,7 nach Bronchodilatation',
      'Bronchiale Provokation (Methacholin): bei Asthmaverdacht und normaler Lungenfunktion; positiv bei FEV₁-Abfall ≥ 20 % (bzw. Verdopplung der Resistance)',
      'Provokation nur im beschwerdefreien Intervall, Notfallmedikation bereithalten'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Restriktion kann man in der Spirometrie nur vermuten (VC ↓), beweisen erst mit TLC ↓ (Bodyplethysmographie)',
      'Normale Spirometrie schließt Asthma nicht aus → Provokationstest',
      'Keine Lufu zur Erstdiagnose während einer Exazerbation',
      'Ergebnisse mitarbeitsabhängig: Qualitätskriterien prüfen'
    ] }
  ],
  updates: [
    { text: 'Interpretation nach ERS/ATS 2022 mit GLI-Sollwerten und unterer Normgrenze (LLN/z-Score) statt starrer Prozentgrenzen (≥ 80 % Soll, Tiffeneau ≥ 70 %); für die COPD-Diagnose wird in der Praxis weiter FEV₁/FVC < 0,7 nach Bronchodilatation verwendet.', ref: 'ERS/ATS 2022; NVL COPD 2021' },
    { text: 'Reversibilität: Kriterium ≥ 12 % und ≥ 200 ml FEV₁-Anstieg (NVL); ERS/ATS 2022 schlägt > 10 % des Sollwerts vor. Die Lernkarten-Angabe „≥ 15 %“ ist veraltet.', ref: 'NVL Asthma 2020; ERS/ATS 2022' }
  ],
  flashcards: [
    { q: 'Wie lautet der Tiffeneau-Index?', a: 'FEV₁ / VC (bzw. FVC) – relativer Anteil der in 1 s ausatembaren Vitalkapazität.' },
    { q: 'Leitbefund einer obstruktiven Ventilationsstörung?', a: 'FEV₁/FVC erniedrigt (< LLN bzw. < 0,7).' },
    { q: 'Leitbefund einer restriktiven Ventilationsstörung?', a: 'Totale Lungenkapazität erniedrigt; Tiffeneau normal oder erhöht.' },
    { q: 'Was kann die Spirometrie nicht messen?', a: 'Residualvolumen, FRC und TLC.' },
    { q: 'Wann ist ein Bronchospasmolysetest positiv?', a: 'FEV₁-Anstieg ≥ 12 % und ≥ 200 ml nach SABA.' },
    { q: 'Was misst die Bodyplethysmographie zusätzlich?', a: 'Resistance, ITGV, RV, TLC.' },
    { q: 'Diffusionskapazität bei Emphysem vs. Asthma?', a: 'Emphysem erniedrigt, Asthma normal.' },
    { q: 'Wann ist ein Methacholin-Provokationstest positiv?', a: 'Bei FEV₁-Abfall ≥ 20 %.' },
    { q: 'Was zeigt ein Abfall von MEF 50/25?', a: 'Obstruktion der kleinen (peripheren) Atemwege.' }
  ],
  pruefung: [
    { q: 'Wie unterscheiden Sie in der Lungenfunktion eine obstruktive von einer restriktiven Störung?', a: 'Bei der Obstruktion ist der Atemfluss behindert: FEV₁ und vor allem der Tiffeneau-Index sind erniedrigt, die Resistance ist erhöht und durch Überblähung steigen Residualvolumen und ITGV. Bei der Restriktion ist die Lunge zu klein oder zu steif: Vitalkapazität und totale Lungenkapazität sind erniedrigt, der Tiffeneau-Index ist normal oder sogar erhöht. Beweisend für die Restriktion ist die erniedrigte TLC in der Bodyplethysmographie. Typische Beispiele sind Asthma und COPD für die Obstruktion sowie Lungenfibrose, Adipositas oder neuromuskuläre Erkrankungen für die Restriktion.' },
    { q: 'Ein Patient hat anfallsweise Atemnot, die Spirometrie ist heute normal. Wie gehen Sie vor?', a: 'Eine normale Spirometrie im beschwerdefreien Intervall schließt ein Asthma nicht aus. Ich würde Peak-Flow-Tagebuchwerte zur Variabilität erheben lassen und eine bronchiale Provokation mit Methacholin durchführen. Ein FEV₁-Abfall um mindestens 20 % belegt die bronchiale Hyperreagibilität. Ergänzend sind Allergiediagnostik, Blut-Eosinophile und gegebenenfalls FeNO hilfreich.' },
    { q: 'Wie sichern Sie die Diagnose einer COPD?', a: 'Die Diagnose stützt sich auf Symptome wie Husten, Auswurf und Belastungsdyspnoe, eine Exposition wie Rauchen und die Spirometrie. Beweisend ist ein FEV₁/FVC-Verhältnis unter 0,7 nach Bronchodilatation, also eine nicht vollständig reversible Obstruktion. Mit der Bodyplethysmographie und der Diffusionskapazität erfasse ich Überblähung und Emphysem. Gemessen wird im stabilen Zustand, nicht während einer Exazerbation.' }
  ],
  mcqs: [
    { q: 'FEV₁ 55 % Soll, FEV₁/FVC 0,58, TLC 115 % Soll, RV deutlich erhöht, DLCO erniedrigt. Wahrscheinlichste Diagnose?', options: ['Lungenfibrose', 'Lungenemphysem/COPD', 'Allergisches Asthma im Intervall', 'Adipositas'], answer: 1, explain: 'A falsch: Fibrose ist restriktiv mit TLC ↓. B richtig: Obstruktion + Überblähung + DLCO ↓. C falsch: im Intervall oft normal, DLCO normal. D falsch: restriktives Muster mit ERV ↓.' }
  ]
});
