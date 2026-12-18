STUDY_CONTENT.add({
  units: ['elektrolyte'],
  title: 'Elektrolytstörungen (Natrium, Kalium, Calcium) und Exsikkose',
  verified: '2026-12-05',
  tiefe: 'kompakt',

  guidelines: [
    'European Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia (ESE/ESICM/ERBP 2014)',
    'ERC-Leitlinien Kreislaufstillstand unter besonderen Umständen – Hyper-/Hypokaliämie (European Resuscitation Council 2021)',
    'S3-Leitlinie Intravasale Volumentherapie beim Erwachsenen (DGAI/AWMF 2020)'
  ],
  sources: ['Amboss-Zusammenfassung S. 184–188', '444 S. 471–481', 'Innere Medizin in Frage und Antwort S. 58–59', 'Lehrbuch KP Medizin S. 197–198, 210–211, 239', 'Last Minute Pharmakologie S. 123', 'Medikamentenprofile S. 3–8, 16'],

  summary: [
    { h: 'Hyponatriämie (< 135 mmol/l)', points: [
      'Häufigste Elektrolytstörung; leicht 130–134, mittel 125–129, schwer < 125 mmol/l; akut (< 48 h) vs. chronisch – Symptomatik zählt mehr als der Wert',
      'Zuerst Serumosmolalität: normal/hoch → Pseudohyponatriämie (Lipide, Proteine) bzw. Hyperglykämie; niedrig → echte hypotone Hyponatriämie',
      'Dann Urinosmolalität (< 100 mosmol/kg → Polydipsie, „Tea and toast“) und Urin-Natrium (> 30 mmol/l → renaler Verlust/SIADH; < 30 mmol/l → extrarenaler Verlust oder Ödemerkrankung) plus Volumenstatus',
      'Hypovolämisch: Erbrechen, Diarrhö, Thiazide, NNR-Insuffizienz; euvolämisch: SIADH (Tumoren, Lunge/ZNS, SSRI, Carbamazepin), Hypothyreose, Glucocorticoidmangel; hypervolämisch: Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom, Niereninsuffizienz',
      'Schwere Symptome (Erbrechen, Krampfanfall, Somnolenz): 150 ml NaCl 3 % über 20 min, bis 2-mal wiederholen bis Na +5 mmol/l; Ziel: Anstieg max. 10 mmol/l in 24 h (bei Risiko max. 8)',
      'Ohne schwere Symptome: hypovolämisch NaCl 0,9 %; SIADH Trinkmengenbeschränkung (< 800–1000 ml/d), ggf. Harnstoff oral, Tolvaptan (Reserve); hypervolämisch Flüssigkeitsrestriktion + Schleifendiuretikum, Grunderkrankung behandeln'
    ] },
    { h: 'Osmotische Demyelinisierung & Hypernatriämie', points: [
      'Zu schneller Natriumanstieg bei chronischer Hyponatriämie → osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse): nach Tagen Dysarthrie, Dysphagie, Tetraparese, Locked-in; Risiko: Alkohol, Mangelernährung, Hypokaliämie, Leberzirrhose',
      'Bei Überkorrektur: Wasser (Glucose 5 %) und ggf. Desmopressin zur Re-Senkung',
      'Hypernatriämie (> 145 mmol/l): fast immer Wassermangel (fehlender Durst/Zugang bei Älteren, Diabetes insipidus, osmotische Diurese, Fieber, Diarrhö), selten Natriumzufuhr (NaHCO₃, hypertone Lösungen, Hyperaldosteronismus)',
      'Klinik beider Störungen: neurologisch – Verwirrtheit, Somnolenz, Krampfanfälle, Koma',
      'Therapie: freies Wasser (Glucose 5 % i. v. oder oral), bei Hypovolämie zuerst Volumen; chronische Form max. ca. 10 mmol/l pro 24 h (≈ 0,5 mmol/l/h) senken, sonst Hirnödem'
    ] },
    { h: 'Hypokaliämie (< 3,5 mmol/l)', points: [
      'Ursachen: Diuretika (Thiazide, Schleife), Erbrechen/Magensonde, Diarrhö, Laxanzien, Hyperaldosteronismus, Cushing, Insulin, β2-Mimetika, Alkalose, Hypomagnesiämie, renal-tubuläre Azidose, Mangelernährung',
      'Klinik: Muskelschwäche bis Paresen, Hyporeflexie, Obstipation bis paralytischer Ileus, Polyurie; Rhythmusstörungen (Extrasystolen, Torsade de pointes), erhöhte Digitalistoxizität',
      'EKG: T-Abflachung, ST-Senkung, U-Welle, QT(U)-Verlängerung',
      'Diagnostik: Kalium im Urin (> 20–30 mmol/l renal, darunter extrarenal), BGA, Magnesium, bei Hypertonie Aldosteron/Renin',
      'Therapie: Ursache, kaliumreiche Kost; oral KCl (bevorzugt, v. a. bei Alkalose); i. v. KCl unter Monitor, peripher langsam (in der Regel ≤ 10–20 mmol/h), höhere Raten nur über ZVK; nie als Bolus; Magnesium mit ausgleichen'
    ] },
    { h: 'Hyperkaliämie (> 5,0 mmol/l)', points: [
      'Zuerst Pseudohyperkaliämie ausschließen: Hämolyse, langes Stauen/Pumpen, Thrombozytose/Leukozytose',
      'Azidose verschiebt Kalium nach extrazellulär (Austausch gegen H⁺); umgekehrt fällt Kalium bei Korrektur mit Insulin/Bicarbonat (z. B. Ketoazidose) gefährlich ab → Kalium unter Azidosetherapie mehrfach kontrollieren',
      'Ursachen: ANV/CKD, Medikamente (ACE-Hemmer, ARB, MRA/Spironolacton, Amilorid, NSAR, Trimethoprim/Cotrimoxazol, Heparin, Ciclosporin, Digitalisintoxikation), NNR-Insuffizienz, Azidose, Insulinmangel, Zellzerfall (Rhabdomyolyse, Hämolyse, Tumorlyse)',
      'Klinik: Muskelschwäche, Parästhesien, Paresen; Bradykardie, AV-Block, Kammerflimmern, Asystolie',
      'EKG: hohe spitze T-Wellen → PQ-Verlängerung, P-Abflachung → QRS-Verbreiterung → Sinuswellenmuster',
      'Notfall (K⁺ ≥ 6,5 oder EKG-Veränderungen): 1. Membranstabilisierung mit Calciumgluconat 10 % 30 ml (oder CaCl 10 % 10 ml) i. v.; 2. Shift: 10 IE Altinsulin + 25 g Glucose i. v., Salbutamol 10–20 mg vernebelt, NaHCO₃ nur bei metabolischer Azidose; 3. Elimination: Schleifendiuretikum (wenn Diurese), Kaliumbinder (Natrium-Zirkonium-Cyclosilikat, Patiromer, Polystyrolsulfonat), Hämodialyse',
      'Unter Insulin-Glucose BZ engmaschig kontrollieren (Hypoglykämie)',
      'Hyperkaliämie-Risiko durch Kombination: ACE-Hemmer/ARB + Spironolacton/Eplerenon oder kaliumsparende Diuretika (Amilorid, Triamteren), besonders bei eingeschränkter Nierenfunktion; Diuretika im Vergleich: Schleife → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↓; Thiazid → K⁺ ↓, Na⁺ ↓, Ca²⁺ ↑'
    ] },
    { h: 'Calciumstörungen', points: [
      'Normal Gesamt-Ca 2,2–2,65 mmol/l, ionisiert 1,15–1,35; Gesamt-Ca hängt vom Albumin ab: korrigiertes Ca = Ca + 0,02 × (40 − Albumin g/l)',
      'Hypokalzämie: Hypoparathyreoidismus (nach Schilddrüsen-OP), Vitamin-D-Mangel, CKD, Pankreatitis, Hypomagnesiämie, Rhabdomyolyse, Massivtransfusion (Citrat); Klinik: Parästhesien perioral, Karpopedalspasmen, Chvostek-/Trousseau-Zeichen (Pfötchenstellung nach Aufpumpen der Blutdruckmanschette), Laryngospasmus, Krampfanfälle, QT-Verlängerung',
      'Therapie Hypokalzämie: akut Calciumgluconat 10 % 10–20 ml langsam i. v. (Vorsicht unter Digitalis), dann Infusion; chronisch oral Calcium + Vitamin D bzw. Calcitriol; Magnesium ausgleichen',
      'Hyperventilationstetanie: Alkalose senkt das ionisierte Calcium bei normalem Gesamt-Calcium → beruhigen, Atmung verlangsamen lassen; Calcium i. v. nicht indiziert (Details: Blutgasanalyse)',
      'Hyperkalzämie: > 90 % primärer Hyperparathyreoidismus (PTH ↑) oder Malignom (PTH ↓: PTHrP, Osteolysen, Myelom); außerdem Vitamin-D-Intoxikation, Sarkoidose, Thiazide, Immobilisation',
      'Klinik: „Stein-, Bein-, Magenpein“ – Nephrolithiasis, Polyurie/Exsikkose, Knochenschmerzen, Übelkeit, Obstipation, Ulkus, Pankreatitis, Depression, Verwirrtheit; EKG: QT-Verkürzung; hyperkalzämische Krise (meist > 3,5 mmol/l) mit Exsikkose, Somnolenz bis Koma',
      'Therapie: NaCl 0,9 % reichlich (z. B. 3–4 l/d nach Herz-/Nierenfunktion), Furosemid nur nach Volumenausgleich bei Überwässerung, Bisphosphonat i. v. (Zoledronat, Dosis an Nierenfunktion anpassen) oder Denosumab, Calcitonin für raschen kurzfristigen Effekt, Glucocorticoide bei Vitamin-D-vermittelter Form (Sarkoidose, Lymphom), Dialyse bei Niereninsuffizienz'
    ] },
    { h: 'Exsikkose (Dehydratation)', points: [
      'Isoton (Na normal: Erbrechen, Diarrhö, Blutung), hypoton (Na ↓: Salzverlust, Ersatz nur mit Wasser), hyperton (Na ↑: Wassermangel, Fieber, Diabetes insipidus)',
      'Verlustwege: Magen-Darm (Erbrechen, Diarrhö, Fisteln), Niere (Diuretika, Morbus Addison, osmotische Diurese), dritter Raum (Ileus, Pankreatitis), Haut (Schwitzen, Verbrennung), zu geringe Zufuhr (Säuglinge, Ältere)',
      'Tägliche Wasserbilanz Erwachsener ca. 2,3 l: Einfuhr Trinken ca. 1,2 l + Nahrung ca. 0,8 l + Oxidationswasser ca. 0,3 l; Ausfuhr Urin ca. 1,4 l + Perspiratio insensibilis ca. 0,8 l (steigt bei Fieber) + Stuhl ca. 0,1 l',
      'Klinik: Durst, trockene Schleimhäute, stehende Hautfalten, Tachykardie, Hypotonie, Oligurie, Verwirrtheit; Kinder: eingesunkene Fontanelle, Weinen ohne Tränen',
      'Labor: Hämatokrit ↑, Harnstoff ↑ > Kreatinin, Natrium je nach Typ; Komplikationen: prärenales ANV, Thrombosen, Delir, Stürze',
      'Therapie: oral, sonst balancierte kristalloide Lösung i. v.; bei Herzinsuffizienz vorsichtig dosieren; Natrium bei hypo-/hypertoner Form langsam normalisieren'
    ] }
  ],

  updates: [
    { text: 'Hyperkaliämie: Salbutamol muss vernebelt in hoher Dosis (10–20 mg) gegeben werden; 2 Hübe Dosieraerosol (Quelle) sind unzureichend. Insulin-Glucose laut ERC 10 IE + 25 g Glucose.', ref: 'ERC 2021' },
    { text: 'Calciumgluconat 10 % laut ERC 30 ml i. v. (Quelle: 10 ml); Wirkung nach 1–3 min, nicht kaliumsenkend.', ref: 'ERC 2021' },
    { text: 'Hyponatriämie mit schweren Symptomen: Bolus 150 ml NaCl 3 % über 20 min (statt Dauerinfusion); Natriumanstieg ≤ 10 mmol/l in den ersten 24 h, danach ≤ 8 mmol/l pro 24 h.', ref: 'ESE/ESICM/ERBP 2014' },
    { text: 'Kationenaustauscher: neben Resonium heute Natrium-Zirkonium-Cyclosilikat und Patiromer (schnellerer Wirkeintritt bzw. bessere Verträglichkeit).', ref: 'ERC 2021' },
    { text: 'Hyperkalzämische Krise: Bisphosphonate oder Denosumab sind Standard; forcierte Diurese mit Furosemid nur nach Rehydratation und nicht routinemäßig.', ref: 'Gängige klinische Empfehlung (keine eigene europäische Leitlinie zur Hyperkalzämie)' }
  ],

  notes: {
    'Serumosmolalität': 'Konzentration aller gelösten Teilchen im Serum (normal ca. 280–295 mosmol/kg). Sie zeigt, ob eine Hyponatriämie wirklich ein Wasserüberschuss ist (dann niedrig) oder ein Messartefakt bzw. Zuckereffekt.',
    'Pseudohyponatriämie': 'Scheinbar niedriges Natrium: Sehr viele Fette oder Eiweiße im Blut verdrängen Wasser in der Probe, und bestimmte Messmethoden rechnen dann falsch. Die Osmolalität ist normal, behandeln muss man nichts.',
    'Urinosmolalität': 'Konzentration des Urins. Sehr niedrig (< 100) heißt: Die Niere verdünnt maximal, es fehlt nicht ADH, sondern es wird einfach zu viel Wasser bei zu wenig Salz zugeführt.',
    'SIADH': 'Syndrom der inadäquaten ADH-Sekretion: Es wird zu viel ADH ausgeschüttet, obwohl das Blut schon verdünnt ist. Die Niere hält Wasser zurück, Natrium wird verdünnt; der Patient ist äußerlich normal hydriert.',
    'NNR-Insuffizienz': 'Nebennierenrinden-Insuffizienz (z. B. Morbus Addison): Es fehlen Cortisol und Aldosteron, daher Salzverlust, Hyponatriämie, Hyperkaliämie und niedriger Blutdruck.',
    'ZNS': 'Zentrales Nervensystem (Gehirn und Rückenmark). Erkrankungen dort (Blutung, Entzündung, Trauma) können ein SIADH auslösen.',
    'SSRI': 'Selektive Serotonin-Wiederaufnahmehemmer (z. B. Citalopram, Sertralin): häufige Antidepressiva, die besonders bei Älteren ein SIADH mit Hyponatriämie auslösen.',
    'Tolvaptan': 'Vaptan: blockiert den ADH-Rezeptor in der Niere, sodass reines Wasser ausgeschieden wird. Nur Reservemittel, weil das Natrium damit zu schnell steigen kann und es die Leber belastet.',
    'osmotisches Demyelinisierungssyndrom': 'Wird eine chronische Hyponatriämie zu schnell ausgeglichen, verlieren Hirnzellen (v. a. in der Brücke) Wasser und ihre Markscheiden gehen zugrunde. Die Folgen zeigen sich erst Tage später und bleiben oft dauerhaft.',
    'zentrale pontine Myelinolyse': 'Älterer Name für das osmotische Demyelinisierungssyndrom: Zerstörung der Markscheiden im Pons (Hirnstamm) nach zu schneller Natriumkorrektur.',
    'Locked-in': 'Locked-in-Syndrom: Der Patient ist wach und bei Bewusstsein, kann sich aber bis auf Augenbewegungen nicht bewegen oder sprechen – durch einen Schaden im Hirnstamm.',
    'Desmopressin': 'Künstliches ADH. Bei zu schnell steigendem Natrium bremst es die Wasserausscheidung, damit das Natrium wieder sinken kann.',
    'osmotische Diurese': 'Gelöste Teilchen im Urin (z. B. Zucker bei Hyperglykämie, Mannitol) ziehen Wasser mit sich – es geht mehr Wasser als Salz verloren.',
    'NaHCO₃': 'Natriumbicarbonat: Base zur Behandlung einer schweren metabolischen Azidose. Enthält viel Natrium und kann so selbst eine Hypernatriämie verursachen.',
    'NaCl': 'Natriumchlorid (Kochsalz). „NaCl 0,9 %“ ist isotone, „NaCl 3 %“ hypertone Kochsalzlösung für schwere symptomatische Hyponatriämie.',
    'freies Wasser': 'Wasser ohne Salz. Glucose-5-%-Lösung wirkt so, weil der Zucker schnell verstoffwechselt wird und nur Wasser übrig bleibt.',
    'Hirnödem': 'Schwellung des Gehirns. Sinkt das Natrium (bei chronischer Hypernatriämie) zu schnell, strömt Wasser in die angepassten Hirnzellen ein.',
    'β2-Mimetika': 'Mittel wie Salbutamol, die β2-Rezeptoren anregen. Sie treiben Kalium in die Zellen – das senkt das Serum-Kalium (bei Hyperkaliämie therapeutisch genutzt).',
    'renal-tubuläre Azidose': 'Die Tubuli können Säure nicht ausreichend ausscheiden oder Bicarbonat nicht zurückholen. Je nach Typ kommt es dabei auch zu Kaliumverlust.',
    'Torsade de pointes': 'Gefährliche Kammertachykardie, bei der sich die QRS-Komplexe im EKG wie um eine Achse „drehen“. Begünstigt durch langes QT, Hypokaliämie und Hypomagnesiämie.',
    'U-Welle': 'Kleine Welle nach der T-Welle im EKG. Deutlich sichtbar bei Hypokaliämie.',
    'EKG': 'Elektrokardiogramm. Kalium- und Calciumstörungen verändern typische Abschnitte (T-Welle, QT-Zeit, QRS), oft bevor Symptome auftreten.',
    'ST': 'ST-Strecke im EKG: Abschnitt zwischen Ende des QRS-Komplexes und der T-Welle. Eine Senkung kann bei Hypokaliämie auftreten.',
    'QT': 'QT-Zeit im EKG: Dauer von Erregung und Rückbildung der Kammern. Hypokaliämie und Hypokalzämie verlängern sie (Rhythmusgefahr), Hyperkalzämie verkürzt sie.',
    'KCl': 'Kaliumchlorid: Standardpräparat zum Kaliumersatz, oral oder als Infusion. Chlorid hilft zusätzlich, eine Alkalose auszugleichen.',
    'ZVK': 'Zentraler Venenkatheter: Katheter in einer großen Vene nahe dem Herzen. Konzentrierte Kaliumlösungen reizen kleine Venen stark und dürfen nur so schnell gegeben werden.',
    'Pseudohyperkaliämie': 'Kalium ist nur im Röhrchen erhöht, nicht im Körper – weil beim Abnehmen Zellen platzen und Kalium freisetzen (Stauen, Pumpen, zu viele Blutplättchen). Kontrolle ohne Stauung.',
    'ANV': 'Akutes Nierenversagen: Kalium kann nicht mehr ausgeschieden werden – eine der häufigsten Ursachen einer gefährlichen Hyperkaliämie.',
    'CKD': 'Chronic kidney disease, chronische Nierenkrankheit. Mit sinkender Nierenfunktion steigt das Risiko für Hyperkaliämie, besonders zusammen mit kaliumsparenden Medikamenten.',
    'ACE-Hemmer': 'Senken über weniger Angiotensin II auch das Aldosteron – die Niere scheidet weniger Kalium aus.',
    'ARB': 'Angiotensin-Rezeptorblocker (Sartane): wirken wie ACE-Hemmer und erhöhen ebenfalls das Kalium.',
    'MRA': 'Mineralokortikoid-Rezeptor-Antagonisten (Spironolacton, Eplerenon, Finerenon) blockieren Aldosteron; dadurch wird Kalium im Körper gehalten.',
    'NSAR': 'Nichtsteroidale Antirheumatika: senken Renin und Aldosteron und die Nierendurchblutung – das Kalium steigt.',
    'AV-Block': 'Atrioventrikulärer Block: Die Erregung wird verzögert oder gar nicht von den Vorhöfen auf die Kammern übergeleitet – bei Hyperkaliämie möglich.',
    'PQ': 'PQ-Zeit im EKG: Überleitungszeit von den Vorhöfen auf die Kammern. Wird bei Hyperkaliämie länger.',
    'QRS': 'QRS-Komplex im EKG: Erregung der Herzkammern. Wird er bei Hyperkaliämie breit, droht Kammerflimmern oder Asystolie.',
    'Sinuswellenmuster': 'Endstadium der Hyperkaliämie im EKG: P, QRS und T verschmelzen zu einer sinusförmigen Welle – unmittelbar vor dem Herzstillstand.',
    'Membranstabilisierung': 'Calcium senkt das Kalium nicht, macht die Herzmuskelzellen aber für Minuten weniger erregbar und schützt so vor Rhythmusstörungen – Zeit gewinnen, bis die anderen Maßnahmen wirken.',
    'CaCl': 'Calciumchlorid: enthält etwa dreimal so viel Calcium wie Calciumgluconat, ist aber gewebereizend und wird bevorzugt über eine große Vene gegeben.',
    'Shift': 'Verschiebung von Kalium aus dem Blut in die Zellen. Insulin und Salbutamol tun das schnell, entfernen aber kein Kalium aus dem Körper – Wirkung nur für Stunden.',
    'IE': 'Internationale Einheiten – Dosierungseinheit, z. B. für Insulin.',
    'Altinsulin': 'Normalinsulin (kurz wirksames Humaninsulin). Wirkt i. v. sofort und treibt Kalium in die Zellen; mit Glucose geben, damit keine Unterzuckerung entsteht.',
    'Kaliumbinder': 'Medikamente, die im Darm Kalium gegen Natrium oder Calcium tauschen und mit dem Stuhl ausscheiden (z. B. Natrium-Zirkonium-Cyclosilikat, Patiromer).',
    'BZ': 'Blutzucker. Unter Insulin-Glucose-Gabe stündlich kontrollieren, weil eine verzögerte Hypoglykämie häufig ist.',
    'BGA': 'Blutgasanalyse: zeigt pH und Bicarbonat (Azidose? Alkalose?) und meist auch Kalium – nützlich zur Einordnung jeder Kaliumstörung.',
    'korrigiertes Ca': 'Rund die Hälfte des Calciums ist an Albumin gebunden. Bei wenig Albumin ist das Gesamt-Calcium niedrig, obwohl das wirksame freie Calcium normal ist – die Formel rechnet das heraus. Am genauesten ist das ionisierte Calcium.',
    'Karpopedalspasmen': 'Krämpfe der Hand- und Fußmuskeln bei Tetanie (Hypokalzämie oder Hyperventilation) – an der Hand entsteht die „Pfötchenstellung“.',
    'Chvostek': 'Chvostek-Zeichen: Beklopfen des Gesichtsnervs vor dem Ohr löst ein Zucken des Mundwinkels aus – Zeichen erhöhter Nervenerregbarkeit bei Hypokalzämie.',
    'Trousseau': 'Trousseau-Zeichen: Wird die Blutdruckmanschette einige Minuten über den systolischen Druck aufgepumpt, verkrampft sich die Hand zur Pfötchenstellung – Hinweis auf Hypokalzämie.',
    'Laryngospasmus': 'Krampf der Kehlkopfmuskulatur mit lebensbedrohlicher Atemnot – gefürchtete Folge einer schweren Hypokalzämie.',
    'Hyperventilationstetanie': 'Schnelles Atmen senkt das CO₂, das Blut wird alkalisch, und mehr Calcium bindet an Albumin. Das freie Calcium sinkt, Nerven werden übererregbar – Kribbeln und Pfötchenstellung, obwohl das Gesamt-Calcium normal ist.',
    'PTH': 'Parathormon aus den Nebenschilddrüsen: hebt das Calcium. Hoch bei Hyperkalzämie heißt primärer Hyperparathyreoidismus; supprimiert spricht für andere Ursachen wie Tumoren.',
    'PTHrP': 'Parathormon-verwandtes Peptid: von manchen Tumoren (z. B. Plattenepithelkarzinomen) gebildet. Es wirkt wie PTH und hebt das Calcium – häufige Ursache der Tumorhyperkalzämie.',
    '„Stein-, Bein-, Magenpein“': 'Merkspruch für die Hyperkalzämie-Symptome: Nierensteine, Knochenschmerzen und Magen-Darm-Beschwerden (Übelkeit, Ulkus, Pankreatitis).',
    'hyperkalzämische Krise': 'Lebensbedrohliche Entgleisung mit sehr hohem Calcium: Austrocknung durch Polyurie, Erbrechen, Verwirrtheit bis Koma und Rhythmusstörungen. Erste Maßnahme: viel Kochsalzlösung.',
    'Denosumab': 'Antikörper, der die knochenabbauenden Osteoklasten hemmt. Senkt Calcium auch bei eingeschränkter Nierenfunktion; Gefahr einer späteren Hypokalzämie.',
    'dritter Raum': 'Flüssigkeit, die im Körper „verschwindet“ – z. B. im gestauten Darm (Ileus) oder im entzündeten Bauchraum (Pankreatitis). Sie fehlt dem Kreislauf, obwohl sie nicht nach außen verloren geht.',
    'Oxidationswasser': 'Wasser, das beim Verbrennen von Nährstoffen in den Zellen entsteht (ca. 300 ml pro Tag).',
    'Perspiratio insensibilis': 'Unmerklicher Wasserverlust über Haut und Atemluft, ohne sichtbares Schwitzen – etwa 800 ml am Tag, bei Fieber mehr.',
    'Harnstoff ↑ > Kreatinin': 'Bei Volumenmangel holt der Tubulus vermehrt Harnstoff zurück, Kreatinin aber nicht. Darum steigt Harnstoff überproportional – Hinweis auf eine prärenale Ursache.'
  },
  flashcards: [
    { q: 'Maximaler Natriumanstieg bei chronischer Hyponatriämie?', a: '≤ 10 mmol/l in 24 h (Risikopatienten ≤ 8).' },
    { q: 'Folge einer zu schnellen Natriumkorrektur?', a: 'Osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse).' },
    { q: 'Therapie der Hyponatriämie mit Krampfanfall?', a: '150 ml NaCl 3 % über 20 min, bis zu 2-mal wiederholen (Ziel +5 mmol/l).' },
    { q: 'Labor beim SIADH?', a: 'Hypotone Hyponatriämie, Urinosmolalität > 100, Urin-Na > 30 mmol/l, Euvolämie.' },
    { q: 'Erster Schritt bei Hyperkaliämie mit EKG-Veränderungen?', a: 'Calciumgluconat 10 % i. v. (Membranstabilisierung).' },
    { q: 'Shift-Therapie der Hyperkaliämie?', a: '10 IE Altinsulin + 25 g Glucose i. v.; Salbutamol 10–20 mg vernebelt.' },
    { q: 'EKG bei Hypokaliämie?', a: 'T-Abflachung, ST-Senkung, U-Welle.' },
    { q: 'Warum Magnesium bei Hypokaliämie prüfen?', a: 'Hypomagnesiämie verhindert den Kaliumausgleich (renaler Verlust).' },
    { q: 'Häufigste Ursache der Hyperkalzämie ambulant?', a: 'Primärer Hyperparathyreoidismus (stationär: Malignom).' },
    { q: 'EKG bei Hypo- bzw. Hyperkalzämie?', a: 'Hypokalzämie QT-Verlängerung, Hyperkalzämie QT-Verkürzung.' },
    { q: 'Albuminkorrektur des Calciums?', a: 'Ca korr. = Ca + 0,02 × (40 − Albumin g/l) mmol/l.' },
    { q: 'Chvostek-Zeichen?', a: 'Beklopfen des N. facialis vor dem Ohr → Mundwinkelzucken (Hypokalzämie).' },
    { q: 'Was passiert mit dem Kalium bei Korrektur einer Azidose mit Insulin/Bicarbonat?', a: 'Es fällt (Shift nach intrazellulär) – Hypokaliämiegefahr.' },
    { q: 'Wie behandeln Sie eine Hyperventilationstetanie?', a: 'Beruhigen, Atmung verlangsamen; kein Calcium i. v.' },
    { q: 'Wie hoch ist die Perspiratio insensibilis?', a: 'Ca. 800 ml/d beim Erwachsenen (mehr bei Fieber).' }
  ],

  pruefung: [
    { q: 'Eine 80-jährige Patientin unter HCT ist verwirrt, Natrium 118 mmol/l. Wie gehen Sie vor?', a: 'Ich beurteile zuerst die Schwere der Symptome: Bei Erbrechen, Krampfanfall oder Somnolenz gebe ich sofort 150 ml NaCl 3 % über 20 Minuten und kontrolliere das Natrium, bis es um etwa 5 mmol/l gestiegen ist. Bei mäßiger Verwirrtheit setze ich das Thiazid ab und schätze den Volumenstatus ein; bei Hypovolämie gebe ich vorsichtig isotone Kochsalzlösung. Parallel bestimme ich Serum- und Urinosmolalität, Urin-Natrium, TSH und Cortisol. Entscheidend ist die langsame Korrektur: höchstens 10 mmol/l in 24 Stunden, bei dieser älteren Patientin eher 8, mit Natriumkontrollen alle 2–4 Stunden, um eine osmotische Demyelinisierung zu vermeiden.' },
    { q: 'Sie sehen im EKG hohe spitze T-Wellen; das Kalium beträgt 7,0 mmol/l. Welche Maßnahmen ergreifen Sie in welcher Reihenfolge?', a: 'Zuerst schließe ich eine Pseudohyperkaliämie aus, beginne bei EKG-Veränderungen aber sofort mit der Therapie unter Monitorüberwachung. Erster Schritt ist Calciumgluconat 10 % i. v., das die Herzmembran stabilisiert, das Kalium aber nicht senkt. Zweitens verschiebe ich Kalium nach intrazellulär mit 10 IE Altinsulin und 25 g Glucose sowie vernebeltem Salbutamol, bei metabolischer Azidose zusätzlich Bicarbonat. Drittens entferne ich Kalium aus dem Körper mit Schleifendiuretikum, Kaliumbinder oder Dialyse bei Niereninsuffizienz. Kaliumsteigernde Medikamente wie ACE-Hemmer oder Spironolacton setze ich ab.' },
    { q: 'Ein Patient mit Bronchialkarzinom ist somnolent, exsikkiert und hat Calcium 3,8 mmol/l. Was tun Sie?', a: 'Es liegt eine hyperkalzämische Krise vor, am ehesten tumorbedingt über PTHrP oder Knochenmetastasen. Ich rehydriere zügig mit isotoner Kochsalzlösung, mehrere Liter am Tag unter Bilanz und Kontrolle von Herz- und Nierenfunktion. Zusätzlich gebe ich ein Bisphosphonat wie Zoledronat i. v., bei Niereninsuffizienz Denosumab, und für einen schnellen Effekt kann Calcitonin überbrücken. Schleifendiuretika setze ich nur bei Überwässerung nach Volumenausgleich ein; Calcium- und Vitamin-D-Zufuhr sowie Thiazide setze ich ab. Bei Nierenversagen ist eine Dialyse mit calciumarmem Dialysat möglich.' },
    { q: 'Wie behandeln Sie eine Hypokaliämie von 2,6 mmol/l?', a: 'Ich suche nach der Ursache, etwa Diuretika, Erbrechen oder Diarrhö, und lege bei diesem Wert ein EKG an, besonders wenn der Patient Digitalis nimmt. Bei 2,6 mmol/l substituiere ich intravenös mit Kaliumchlorid unter Monitorüberwachung, peripher langsam und nie als Bolus, und ergänze oral, sobald möglich. Gleichzeitig bestimme und ersetze ich Magnesium, weil sonst der Kaliumausgleich nicht gelingt. Kalium kontrolliere ich engmaschig, bei Hypertonie suche ich zusätzlich nach einem Hyperaldosteronismus.' }
  ],

  mcqs: [
    { q: 'Hyperkaliämie 6,9 mmol/l mit QRS-Verbreiterung. Welches Medikament wirkt am schnellsten antiarrhythmisch, senkt Kalium aber nicht?', options: ['Natriumbicarbonat', 'Calciumgluconat', 'Furosemid', 'Natrium-Zirkonium-Cyclosilikat'], answer: 1, explain: 'A falsch: verschiebt Kalium nur bei Azidose, langsamer. B richtig: stabilisiert sofort die Membran, Kalium bleibt gleich. C falsch: eliminiert Kalium langsam, nur bei Diurese. D falsch: Kaliumbinder, Wirkung nach Stunden.' },
    { q: 'Welche Konstellation passt zum SIADH?', options: ['Na ↓, Urinosmolalität < 100 mosmol/kg', 'Na ↓, Urinosmolalität > 100, Urin-Na > 30 mmol/l, euvolämisch', 'Na ↓, Urin-Na < 20 mmol/l, Ödeme', 'Na ↑, Urinosmolalität niedrig'], answer: 1, explain: 'A falsch: maximal verdünnter Urin bei Polydipsie. B richtig: inadäquat konzentrierter Urin trotz Hypoosmolalität. C falsch: hypervolämische Hyponatriämie (Herzinsuffizienz, Zirrhose). D falsch: Diabetes insipidus.' }
  ]
});
