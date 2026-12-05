STUDY_CONTENT.add({
  units: ['schrittmacher'],
  title: 'Herzschrittmacher',
  verified: '2026-12-05',
  tiefe: 'kompakt',
  guidelines: [
    'ESC-Leitlinie Herzschrittmacher- und kardiale Resynchronisationstherapie (ESC 2021)',
    'ESC-Leitlinie Ventrikuläre Arrhythmien und Prävention des plötzlichen Herztodes (ESC 2022)',
    'ESC-Leitlinie Herzinsuffizienz (ESC 2021, Update 2023)',
    'ERC-Leitlinien Reanimation – Bradykardie-Algorithmus (ERC 2025)'
  ],
  sources: ['Amboss-Zusammenfassung S. 101–102', '444 S. 166'],
  summary: [
    { h: 'Indikationen antibradykarde Stimulation', points: [
      'Grundsatz: Bradykardie mit Symptomen (Synkope, Adams-Stokes-Anfall, Schwindel, Herzinsuffizienz), die nicht reversibel ist (Medikamente, Hyperkaliämie, Hypothyreose, akuter Infarkt, Lyme-Borreliose ausschließen)',
      'AV-Block III° und AV-Block II° Typ Mobitz (II) bzw. höhergradig: Schrittmacher auch ohne Symptome',
      'AV-Block II° Typ Wenckebach (Mobitz I): nur bei Symptomen oder infrahisärer Leitungsstörung',
      'Sinusknotensyndrom (Sick-Sinus, Bradykardie-Tachykardie-Syndrom): bei Symptomen; bradykardes Vorhofflimmern mit Symptomen; kardioinhibitorisches Karotissinussyndrom mit rezidivierenden Synkopen',
      'Passager (transkutan/transvenös): bis zur Klärung, z. B. Hinterwandinfarkt, Intoxikation (Digitalis, Betablocker)'
    ] },
    { h: 'Schrittmachercode & Modi', points: [
      '1. Buchstabe = Stimulationsort, 2. = Wahrnehmungsort (A = Atrium, V = Ventrikel, D = beide, 0 = keiner), 3. = Reaktion (I = Inhibierung, T = Triggerung, D = beides), 4. R = Frequenzadaptation',
      'VVI(R): Einkammer-Ventrikelschrittmacher, stimuliert, wenn keine Eigenaktion wahrgenommen wird → v. a. bei permanentem bradykardem VHF (Vorhof nicht stimulierbar)',
      'DDD(R): Zweikammersystem, erhält die AV-Synchronität → Standard bei AV-Block und bei Sinusknotensyndrom',
      'AAI: nur Vorhof, setzt intakte AV-Leitung voraus, heute selten; VAT obsolet',
      'Neu: sondenloser Schrittmacher (Kapsel im rechten Ventrikel, VVI) und Conduction-System-Pacing (His-Bündel-/Linksschenkelstimulation)'
    ] },
    { h: 'ICD', points: [
      'Implantierbarer Kardioverter-Defibrillator erkennt VT/VF und terminiert sie durch Überstimulation (ATP) oder Schock',
      'Sekundärprophylaxe: nach überlebtem Kammerflimmern oder hämodynamisch instabiler VT ohne reversible Ursache (nicht in den ersten 48 h eines akuten Infarkts)',
      'Primärprophylaxe: symptomatische Herzinsuffizienz NYHA II–III, LVEF ≤ 35 % trotz ≥ 3 Monate optimaler Therapie, v. a. ischämisch (frühestens 40 Tage nach Infarkt); bei nicht-ischämischer Genese individuell',
      'Weitere: HCM mit hohem Risiko (HCM-Risk-SCD), Long-QT-/Brugada-Syndrom mit Synkope oder überlebtem Herzstillstand, ARVC; Alternative: subkutaner ICD bzw. tragbare Defibrillatorweste als Überbrückung'
    ] },
    { h: 'Kardiale Resynchronisation (CRT)', points: [
      'Biventrikuläre Stimulation (Sonden in rechtem Vorhof, rechtem Ventrikel und über den Koronarsinus am linken Ventrikel) → synchrone Kontraktion',
      'Klasse-I-Indikation: symptomatische HFrEF, LVEF ≤ 35 % trotz optimaler Therapie, Sinusrhythmus, Linksschenkelblock mit QRS ≥ 150 ms',
      'Bei LSB 130–149 ms CRT erwägen; bei QRS < 130 ms keine CRT',
      'Kombination mit Defibrillator = CRT-D; bei Schrittmacherindikation und reduzierter EF eher CRT statt reiner RV-Stimulation'
    ] },
    { h: 'Komplikationen & Kontrolle', points: [
      'Früh: Pneumothorax, Taschenhämatom (v. a. unter Antikoagulation/DAPT), Sondendislokation, Perforation/Perikarderguss',
      'Spät: Tascheninfektion/Sondenendokarditis (meist Systemexplantation nötig), Exit-Block, Sondenbruch, Batterieerschöpfung',
      'Schrittmachersyndrom (v. a. VVI): Verlust der AV-Synchronität mit Vorhofkontraktion gegen geschlossene AV-Klappen → Schwindel, Hypotonie, Dyspnoe, Halsvenenpulsationen',
      'Schrittmacher-vermittelte Tachykardie (DDD), Sensing-Fehler (Under-/Oversensing), Stimulationsverlust; EKG: Spike, bei RV-Stimulation Linksschenkelblock-Bild',
      'Kontrollen (Abfrage) regelmäßig, Schrittmacherausweis; MRT nur mit MR-tauglichem System nach Umprogrammierung'
    ] },
    { h: 'Akutbehandlung Bradykardie (ERC)', points: [
      'Instabil (Schock, Synkope, Ischämie, Herzinsuffizienz): Atropin 0,5 mg i.v., wiederholbar bis max. 3 mg',
      'Bei fehlender Wirkung: Adrenalin 2–10 µg/min oder Isoprenalin, transkutanes Pacing (Analgosedierung), dann transvenöser Schrittmacher',
      'Atropin wirkt kaum bei AV-Block III° mit breitem Ersatzrhythmus und bei Herztransplantierten'
    ] },
    { h: 'Prüfungsfalle', points: [
      'Magnet auf Schrittmacher → asynchrone Stimulation (V00/D00); Magnet auf ICD → nur Tachykardieerkennung/Schock aus, Schrittmacherfunktion bleibt',
      'Bei OP mit monopolarer Elektrokoagulation Schrittmacher/ICD vorher prüfen bzw. umprogrammieren',
      'AV-Block II° Mobitz und III° = Schrittmacher unabhängig von Symptomen'
    ] }
  ],
  updates: [
    { text: 'CRT-Indikation an QRS-Breite gebunden (LSB ≥ 150 ms Klasse I, 130–149 ms erwägen), nicht nur „kompletter Linksschenkelblock“.', ref: 'ESC 2021 Pacing/CRT' },
    { text: 'Bei Sinusknotensyndrom DDD bevorzugt statt AAI; VAT-Modus obsolet.', ref: 'ESC 2021 Pacing/CRT' },
    { text: 'Primärprophylaktischer ICD bei nicht-ischämischer Kardiomyopathie nur noch nach individueller Risikoabschätzung (Klasse IIa), bei ischämischer Genese Klasse I.', ref: 'ESC 2021/2023 Herzinsuffizienz; ESC 2022' }
  ],
  flashcards: [
    { q: 'Was bedeuten die drei Buchstaben im Schrittmachercode?', a: 'Stimulationsort – Wahrnehmungsort – Reaktion auf Wahrnehmung (I = Inhibierung, T = Triggerung, D = beides).' },
    { q: 'Welcher Schrittmachermodus bei permanentem bradykardem Vorhofflimmern?', a: 'VVI(R) – Vorhof ist nicht sinnvoll stimulierbar.' },
    { q: 'Standardsystem bei AV-Block III° im Sinusrhythmus?', a: 'DDD(R)-Zweikammerschrittmacher.' },
    { q: 'Bei welchen AV-Blockierungen besteht auch ohne Symptome eine Schrittmacherindikation?', a: 'AV-Block II° Typ Mobitz (II), höhergradig (2:1, 3:1) und AV-Block III°, sofern nicht reversibel.' },
    { q: 'Klasse-I-Indikation für CRT?', a: 'HFrEF mit LVEF ≤ 35 % trotz optimaler Therapie, Sinusrhythmus, LSB mit QRS ≥ 150 ms.' },
    { q: 'ICD-Sekundärprophylaxe – wann?', a: 'Nach überlebtem Kammerflimmern oder instabiler VT ohne reversible Ursache.' },
    { q: 'Wie wirkt ein Magnet auf einen Herzschrittmacher?', a: 'Starrfrequente, asynchrone Stimulation (V00/D00) ohne Wahrnehmung.' },
    { q: 'Was ist das Schrittmachersyndrom?', a: 'Verlust der AV-Synchronität (meist VVI) mit Vorhofkontraktion gegen geschlossene AV-Klappen → Schwindel, Hypotonie, Dyspnoe.' },
    { q: 'Atropin-Dosis bei instabiler Bradykardie?', a: '0,5 mg i.v., wiederholbar bis 3 mg.' },
    { q: 'EKG-Bild bei rechtsventrikulärer Stimulation?', a: 'Schrittmacherspike gefolgt von breitem QRS mit Linksschenkelblock-Morphologie.' }
  ],
  pruefung: [
    { q: 'Ein 78-jähriger Patient hat Synkopen; im EKG AV-Block III° mit Kammerersatzrhythmus 35/min, RR 80/50 mmHg. Wie gehen Sie vor?', a: 'Der Patient ist instabil, daher Monitoring, Zugang und Defibrillator mit Pacing-Funktion bereitlegen. Zuerst gebe ich Atropin 0,5 mg i.v., erwarte aber bei breitem Ersatzrhythmus wenig Wirkung. Danach beginne ich eine Adrenalin-Infusion oder ein transkutanes Pacing in Analgosedierung und organisiere einen passageren transvenösen Schrittmacher. Parallel schließe ich reversible Ursachen aus: Hyperkaliämie, Medikamente wie Betablocker oder Digitalis und einen Hinterwandinfarkt. Ist die Ursache nicht reversibel, erhält der Patient einen permanenten DDD-Schrittmacher.' },
    { q: 'Erklären Sie die Funktionsweise eines VVI- und eines DDD-Schrittmachers.', a: 'Der VVI-Schrittmacher hat eine Sonde im rechten Ventrikel, nimmt dort Eigenaktionen wahr und gibt nur dann einen Impuls ab, wenn innerhalb des eingestellten Intervalls keine Eigenaktion kommt. Er eignet sich vor allem bei permanentem bradykardem Vorhofflimmern. Der DDD-Schrittmacher hat Sonden in Vorhof und Ventrikel, nimmt in beiden Kammern wahr und kann in beiden stimulieren. Er triggert nach einer Vorhofaktion eine Ventrikelstimulation und erhält so die AV-Synchronität. Er ist Standard beim AV-Block und beim Sinusknotensyndrom.' },
    { q: 'Wann besteht eine Indikation für einen primärprophylaktischen ICD?', a: 'Klassisch bei symptomatischer Herzinsuffizienz mit LVEF ≤ 35 % trotz mindestens dreimonatiger optimaler medikamentöser Therapie, besonders bei ischämischer Genese und frühestens 40 Tage nach einem Infarkt. Bei nicht-ischämischer Kardiomyopathie wird individuell entschieden, zum Beispiel nach Narben im Kardio-MRT oder genetischen Risikovarianten. Weitere Indikationen sind hypertrophe Kardiomyopathie mit hohem Risikoscore sowie Ionenkanalerkrankungen mit Synkopen. Besteht zusätzlich ein breiter Linksschenkelblock, implantiere ich einen CRT-D.' }
  ],
  mcqs: [
    { q: 'Ein Patient mit DDD-Schrittmacher wird operiert. Was bewirkt das Auflegen eines Magneten?', options: ['Abschaltung des Schrittmachers', 'Asynchrone starrfrequente Stimulation', 'Umschalten auf VVI-Modus mit Inhibierung', 'Abgabe eines Defibrillationsschocks'], answer: 1, explain: 'A falsch: der Schrittmacher stimuliert weiter. B richtig: Magnet → D00/V00 ohne Wahrnehmung, unempfindlich gegen Störsignale. C falsch: die Wahrnehmung wird gerade ausgeschaltet. D falsch: ein Schrittmacher kann nicht defibrillieren; beim ICD schaltet der Magnet die Schockabgabe ab.' }
  ]
});
