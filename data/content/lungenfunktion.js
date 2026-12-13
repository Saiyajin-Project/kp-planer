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
  notes: {
    'Residualvolumen RV': 'Die Luft, die nach maximaler Ausatmung immer in der Lunge bleibt. Man kann sie nicht ausatmen, darum misst die Spirometrie (die nur bewegte Luft misst) sie nicht.',
    'Funktionelle Residualkapazität FRC': 'Die Luftmenge in der Lunge nach einer ganz normalen, entspannten Ausatmung. Sie ist der Sauerstoff-„Vorrat“ zwischen zwei Atemzügen.',
    'Bodyplethysmographie': 'Der Patient sitzt in einer luftdichten Kabine. Aus den Druckänderungen beim Atmen berechnet man auch die Luft, die man nicht ausatmen kann (RV, TLC), und den Atemwegswiderstand.',
    'Tiffeneau-Index': 'Anteil der Vitalkapazität, der in der ersten Sekunde ausgeatmet wird. Gesund etwa 75–80 %. Ist er erniedrigt, sind die Atemwege eng: Obstruktion.',
    'MEF 75/50/25': 'Ausatemfluss, wenn noch 75, 50 oder 25 % der Vitalkapazität in der Lunge sind. Die späten Werte (50/25) zeigen vor allem die kleinen Atemwege.',
    'unteren Normgrenze (LLN, z-Score < −1,645)': 'LLN = lower limit of normal. Der Wert liegt unter dem, was 95 % der gesunden Gleichaltrigen gleicher Größe erreichen. Das ist fairer als eine feste Grenze wie 0,7, besonders bei Älteren.',
    '„durchhängender“ exspiratorischer Schenkel': 'Bei Obstruktion fällt der Fluss nach der Spitze schnell ab, die Kurve ist nach innen gebogen (konkav), statt gerade abzufallen.',
    'Knick („Kirchturmform“)': 'Beim Emphysem kollabieren die schlaffen Bronchien kurz nach Beginn der Ausatmung. Der Fluss bricht plötzlich ein, die Kurve sieht aus wie ein spitzer Kirchturm.',
    'ITGV/FRC ↑ (Überblähung)': 'Bei Obstruktion kommt beim Ausatmen nicht alle Luft heraus. Sie bleibt gefangen, die Lunge ist dauerhaft „zu voll“.',
    'Resistance': 'Atemwegswiderstand: wie schwer die Luft durch die Bronchien strömt. Erhöht bei enger Bronchien (Obstruktion).',
    'Compliance ↓': 'Compliance = Dehnbarkeit der Lunge. Eine vernarbte (fibrotische) Lunge ist steif, man braucht viel Kraft für wenig Volumen.',
    'Beweis nur bodyplethysmographisch': 'Eine kleine VC kann auch durch gefangene Luft bei Obstruktion entstehen. Nur eine verkleinerte totale Lungenkapazität (TLC) beweist, dass die Lunge wirklich kleiner ist.',
    'Diffusionskapazität (DLCO, CO-Transferfaktor)': 'Misst, wie gut ein Gas (kleine Menge CO) von den Alveolen ins Blut übertritt. Sie fällt, wenn die Membran verdickt ist (Fibrose), Alveolen zerstört sind (Emphysem) oder wenig Blut vorbeifließt.',
    'normal bei Asthma (DD COPD/Emphysem)': 'Beim Asthma sind nur die Bronchien eng, die Alveolen sind intakt. Beim Emphysem sind sie zerstört. Eine normale DLCO spricht darum gegen ein Emphysem.',
    'Ergospirometrie': 'Lungenfunktion während Belastung auf dem Fahrrad: Man misst Sauerstoffaufnahme und CO₂-Abgabe und sieht, ob Herz oder Lunge die Leistung begrenzt.',
    'Bronchospasmolysetest': 'Man misst die FEV₁, gibt ein bronchienerweiterndes Spray und misst erneut. Wird die Obstruktion deutlich besser (reversibel), spricht das für Asthma.',
    'Bronchiale Provokation (Methacholin)': 'Der Patient inhaliert steigende Mengen eines Reizstoffs. Überempfindliche Bronchien (Asthma) verengen sich schon bei kleinen Mengen. So findet man Asthma auch bei sonst normaler Lungenfunktion.',
    'mitarbeitsabhängig': 'Die Werte stimmen nur, wenn der Patient wirklich maximal ein- und schnell ausatmet. Darum mindestens drei gleich gute Versuche.',
    'Tiffeneau': 'Kurz für Tiffeneau-Index: der Anteil der Vitalkapazität, der in der ersten Sekunde ausgeatmet wird (FEV₁/VC). Gesund etwa 75–80 %. Erniedrigt heißt Obstruktion (enge Atemwege); bei Restriktion ist er normal oder sogar erhöht, weil die Lunge zwar klein ist, aber schnell entleert wird.',
    'ERV': 'Exspiratorisches Reservevolumen: Luft, die nach normaler Ausatmung zusätzlich noch ausgeatmet werden kann (ca. 1–1,5 l).',
    'FEV₁': 'Forced Expiratory Volume in 1 Sekunde, Einsekundenkapazität: Luftmenge, die nach tiefer Einatmung in der ersten Sekunde maximal ausgeatmet wird.',
    'FVC': 'Forcierte Vitalkapazität: Luftmenge, die nach tiefer Einatmung mit voller Kraft insgesamt ausgeatmet wird.',
    'GLI': 'Global Lung Function Initiative: weltweite Sollwerte für die Lungenfunktion, abhängig von Alter, Größe, Geschlecht und Herkunft.',
    'IRV': 'Inspiratorisches Reservevolumen: Luft, die nach normaler Einatmung zusätzlich noch eingeatmet werden kann (ca. 2,5–3 l).',
    'LAE': 'Lungenarterienembolie: Ein Blutgerinnsel (meist aus den Beinvenen) verstopft eine Lungenarterie.',
    'NVL': 'Nationale VersorgungsLeitlinie: deutsche Leitlinie für häufige Krankheiten, gemeinsam von vielen Fachgesellschaften.',
    'PAH': 'Pulmonal arterielle Hypertonie: Lungenhochdruck, weil die kleinen Lungenarterien selbst krankhaft verengt sind (Gruppe 1).',
    'PEF': 'Peak Expiratory Flow, Spitzenfluss: höchste Ausatemgeschwindigkeit; mit dem Peak-Flow-Meter auch zu Hause messbar.',
    'SABA': 'Short-Acting Beta-2-Agonist: kurz wirksamer Bronchienerweiterer (z. B. Salbutamol), wirkt nach Minuten für etwa 4–6 h; Bedarfsspray.',
    'TLC': 'Totale Lungenkapazität: gesamte Luft in der Lunge nach maximaler Einatmung (ca. 6 l). Erniedrigt = Restriktion.',
    'VC': 'Vitalkapazität: Luft, die nach maximaler Einatmung maximal ausgeatmet werden kann (ca. 4,5–5 l).',
    'VT': 'Tidalvolumen, Atemzugvolumen: Luft pro normalem Atemzug (ca. 0,5 l).'
  },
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
