STUDY_CONTENT.add({
  units: ['covid'],
  title: 'COVID-19',
  verified: '2026-12-18',
  tiefe: 'voll',
  guidelines: [
    'S3-Leitlinie Empfehlungen zur Therapie von Patienten mit COVID-19 (AWMF 113-001LG, 2024)',
    'S1-Leitlinie Long/Post-COVID (AWMF 020-027, 2024)',
    'STIKO-Empfehlungen zur COVID-19-Impfung (RKI, Epidemiologisches Bulletin 28/2026)',
    'KRINKO-Empfehlung Infektionsprävention im Rahmen der Pflege und Behandlung von Patienten mit übertragbaren Krankheiten (RKI, 2015/2023); RKI-Empfehlungen Hygienemaßnahmen bei SARS-CoV-2 (2023)',
    'RKI: Empfehlungen zum Verhalten bei akuten Atemwegsinfektionen (2023/2024)',
    'S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen (AWMF 020-021, 2021)',
    'Infektionsschutzgesetz §§ 6, 7 IfSG (Fassung 2023, Stand prüfen)'
  ],
  sources: ['Amboss-Zusammenfassung S. 62–63', 'Lernkarten S. 194–195', 'Last Minute Pharmakologie S. 199'],
  lecture: [
    { h: '1. Einführung', html: `<p><b>COVID-19</b> ist eine Infektion mit dem Coronavirus <b>SARS-CoV-2</b>. Heute ist sie eine wiederkehrende Atemwegsinfektion wie Influenza und RSV, gehäuft im Herbst und Winter.</p>
<p>Durch Impfung und frühere Infektionen verläuft sie meist mild. Schwer krank werden vor allem Alte und Immungeschwächte.</p>
<p class="kt"><b>Merke:</b> Vier Kernfragen: Isolieren? Braucht der Patient Sauerstoff? Welche Therapie passt zum Krankheitstag? Ist er geimpft?</p>` },
    { h: '2. Grundlagen', html: `<ul><li><b>Eintritt:</b> Das Spike-Eiweiß bindet an den <b>ACE2-Rezeptor</b>, die Protease TMPRSS2 hilft. ACE2 sitzt in Lunge, Gefäßen, Herz, Niere und Darm. Darum können viele Organe erkranken.</li>
<li><b>Hülle:</b> Sie ist empfindlich. Darum reicht Desinfektion mit <b>begrenzt viruzidem</b> Mittel.</li>
<li><b>Varianten:</b> Das Virus verändert sich ständig, deshalb werden Impfstoffe angepasst.</li>
<li><b>Übertragung:</b> vor allem Tröpfchen und <b>Aerosole</b> (schwebende feinste Partikel), seltener Hände und Flächen.</li>
<li><b>Ansteckend:</b> schon 1–2 Tage vor Symptombeginn, am stärksten in den ersten Tagen danach.</li>
<li><b>Inkubationszeit:</b> meist 2–4 Tage, insgesamt 2–14 Tage.</li></ul>
<p class="kt"><b>Merke:</b> Die Sättigung kann sinken, bevor der Patient Luftnot spürt („stille Hypoxämie“): immer messen.</p>` },
    { h: '3. Krankheitsverständnis', html: `<p>Zwei Phasen erklären die ganze Therapie:</p>
<table><tr><th>Phase</th><th>Was passiert?</th><th>Was hilft?</th></tr>
<tr><td><b>1. Virusphase</b> (etwa die ersten 5–7 Tage)</td><td>Das Virus vermehrt sich und schädigt Zellen</td><td>Antivirale Mittel, nur früh</td></tr>
<tr><td><b>2. Entzündungsphase</b> (meist ab der 2. Woche)</td><td>Das Immunsystem reagiert überschießend: Pneumonie bis zum ARDS, das Blut gerinnt leichter</td><td>Dexamethason, Tocilizumab oder Baricitinib, Thromboseprophylaxe, Sauerstoff</td></tr></table>
<p><b>Warum kein Kortison ohne Sauerstoffbedarf?</b> Es bremst die Abwehr, die der Körper gegen das Virus braucht. Erst wenn die Entzündung die Lunge schädigt, senkt Dexamethason die Sterblichkeit.</p>
<p><b>Risikofaktoren:</b> höheres Alter (vor allem ab 60–70 Jahren), fehlende Impfung, Immunschwäche, chronische Krankheit von Herz, Lunge, Niere oder Leber, Diabetes, Adipositas, Trisomie 21, Pflegebedürftigkeit.</p>
<p><b>Danach:</b> Beschwerden über 4 Wochen heißen <b>Long-COVID</b>, über 12 Wochen <b>Post-COVID</b>. Typisch sind Erschöpfung, Verschlechterung nach Anstrengung (<b>PEM</b>), Atemnot, Konzentrations- und Riechstörungen.</p>
<p class="kt"><b>Merke:</b> Früh gegen das Virus, später gegen die Entzündung.</p>` },
    { h: '4. Klinik', html: `<table><tr><th>Schweregrad</th><th>Befunde</th><th>Folge</th></tr>
<tr><td><b>Mild</b></td><td>Halsschmerzen, Schnupfen, Husten, Fieber, Gliederschmerzen; seltener Riechverlust, Durchfall</td><td>Ambulant; Risikopatienten antiviral</td></tr>
<tr><td><b>Moderat</b></td><td>Pneumonie, aber SpO₂ ≥ 94 % unter Raumluft</td><td>Engmaschig kontrollieren, bei Risiko oft stationär</td></tr>
<tr><td><b>Schwer</b></td><td>SpO₂ &lt; 94 % (je nach Leitlinie 92–94 %), Atemfrequenz über 22–30/min, Sauerstoffbedarf</td><td>Stationär, Dexamethason</td></tr>
<tr><td><b>Kritisch</b></td><td>ARDS, Schock, Multiorganversagen</td><td>Intensivstation</td></tr></table>
<p><b>Warum andere Organe?</b> Entzündete Gefäße und Liegen führen zu Thrombose und Lungenembolie, ACE2 im Herzen zu Myokarditis. Dazu kommen Nierenversagen, bakterielle Superinfektion und bei Kindern selten <b>PIMS</b>, ein Entzündungssyndrom Wochen später.</p>
<p><b>Alte Patienten</b> zeigen oft nur Verwirrtheit, Sturz oder Schwäche, ohne Fieber.</p>
<p class="kt"><b>Merke:</b> Wichtigstes Warnzeichen ist Atemnot oder fallende Sättigung, oft in der 2. Woche.</p>` },
    { h: '5. Anamnese', html: `<table><tr><th>Ihre Frage</th><th>Warum?</th></tr>
<tr><td>„An welchem Tag haben die Beschwerden angefangen?“</td><td>≤ 5 Tage: antivirale Therapie möglich. Woche 2: Entzündungsphase</td></tr>
<tr><td>„Bekommen Sie schlechter Luft? In Ruhe, beim Sprechen, auf der Treppe?“</td><td>Hinweis auf schweren Verlauf</td></tr>
<tr><td>„Haben Sie Schmerzen in der Brust?“</td><td>Lungenembolie, Myokarditis</td></tr>
<tr><td>„Haben Sie einen Test gemacht? Ist jemand in Ihrer Umgebung krank?“</td><td>Diagnose, Ausbreitung</td></tr>
<tr><td>„Wie oft sind Sie geimpft, wann zuletzt? Hatten Sie schon Corona?“</td><td>Basisimmunität</td></tr>
<tr><td>„Welche Krankheiten haben Sie? Transplantation, Chemotherapie, Kortison?“</td><td>Risikopatient, Wahl des Mittels</td></tr>
<tr><td>„Welche Medikamente nehmen Sie? Auch Blutverdünner, Cholesterinsenker, Herzmittel, Johanniskraut?“</td><td>Wechselwirkungen mit Ritonavir</td></tr>
<tr><td>„Wohnen Sie allein oder im Pflegeheim? Was arbeiten Sie?“</td><td>Versorgung, Schutz anderer</td></tr>
<tr><td>„Gibt es eine Patientenverfügung?“</td><td>Therapieziel klären</td></tr></table>
<p class="kt"><b>Merke:</b> Symptombeginn mit Datum, Impfstatus und alle Medikamente notieren: Davon hängt die Therapie ab.</p>` },
    { h: '6. Körperliche Untersuchung', html: `<p>In Schutzkleidung. Die Hauptfrage lautet: <b>Wie krank ist der Patient?</b></p>
<ol><li><b>Vitalwerte:</b> Atemfrequenz eine volle Minute zählen, SpO₂ in Ruhe und nach kurzem Gehen, Blutdruck, Puls, Temperatur, Bewusstsein.</li>
<li><b>Atmung:</b> Kann er ganze Sätze sprechen? Atemhilfsmuskeln, Zyanose?</li>
<li><b>Lunge:</b> oft wenig auffällig trotz großer Infiltrate; feinblasige Rasselgeräusche.</li>
<li><b>Herz:</b> Rhythmus, Halsvenen, Ödeme.</li>
<li><b>Waden:</b> Umfang und Schmerz (TVT).</li>
<li><b>Schleimhäute und Orientierung:</b> Austrocknung, Delir.</li></ol>
<p class="kt"><b>Merke:</b> Atemfrequenz über 22/min oder SpO₂ unter 94 % zeigt den schweren Verlauf, nicht das Stethoskop.</p>` },
    { h: '7. Diagnostik', html: `<table><tr><th>Test</th><th>Stärke</th><th>Grenze</th></tr>
<tr><td><b>Antigen-Schnelltest</b></td><td>Ergebnis nach ca. 15 min</td><td>Negativ schließt nicht sicher aus</td></tr>
<tr><td><b>RT-PCR</b></td><td><b>Goldstandard</b>; im Winter als Multiplex mit Influenza und RSV</td><td>Bleibt lange positiv; hoher Ct-Wert (z. B. über 30) = wenig Virus</td></tr></table>
<p><b>Abstrich:</b> Tupfer entlang des Nasenbodens bis in den Nasenrachen schieben, nicht nach oben, kurz drehen. Dabei FFP2-Maske, Schutzbrille, Kittel, Handschuhe tragen.</p>
<table><tr><th>Bei stationären Patienten</th><th>Wozu?</th></tr>
<tr><td>Blutbild, CRP, LDH</td><td>Lymphopenie ist typisch und ungünstig</td></tr>
<tr><td>PCT</td><td>Niedrig: spricht gegen bakterielle Infektion, keine Antibiotika</td></tr>
<tr><td>Kreatinin, Leberwerte, Elektrolyte</td><td>Dosis und Verträglichkeit der Medikamente</td></tr>
<tr><td>D-Dimere, Gerinnung</td><td>Oft erhöht; sehr hoch oder steigend: Lungenembolie?</td></tr>
<tr><td>Troponin, NT-proBNP</td><td>Bei Brustschmerz oder Herzkrankheit</td></tr>
<tr><td>Blutzucker</td><td>Vor Dexamethason</td></tr>
<tr><td>BGA</td><td>Bei Atemnot</td></tr>
<tr><td>EKG</td><td>Rhythmus, Myokarditis, QT-Zeit</td></tr>
<tr><td>Röntgen-Thorax</td><td>Bei Atemnot: beidseitige, periphere und basale Verdichtungen</td></tr>
<tr><td>CT-Thorax</td><td>Gezielt: periphere <b>Milchglastrübungen</b>; bei Verschlechterung als CT-Angiographie</td></tr>
<tr><td>Lungensonographie</td><td>Verlauf am Bett (B-Linien)</td></tr></table>
<p>Zusätzlich bei Verdacht: Blutkulturen (bakterielle Infektion), Echokardiographie (Myokarditis, Herzinsuffizienz).</p>
<p class="kt"><b>Merke:</b> Das CT ist typisch, aber nicht beweisend; den Erreger zeigt die PCR.</p>` },
    { h: '8. Differenzialdiagnosen – Nicht verwechseln', html: `<p>Eine positive PCR erklärt nicht automatisch alle Beschwerden.</p>
<table class="mix"><tr><th>Erkrankung</th><th>Unterscheidendes Merkmal</th></tr>
<tr><td><b>Influenza</b></td><td>Plötzlich hohes Fieber, starke Gliederschmerzen; nur PCR unterscheidet; Oseltamivir</td></tr>
<tr><td><b>RSV-Infektion</b></td><td>Giemen, Bronchiolitis beim Kleinkind, Exazerbation bei COPD; PCR</td></tr>
<tr><td><b>Bakterielle Pneumonie</b></td><td>Eitriger Auswurf, meist einseitiges Infiltrat, CRP und PCT hoch; Antibiotika</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzliche Atemnot, Tachykardie, TVT-Zeichen; CT-Angiographie. Auch Komplikation von COVID-19</td></tr>
<tr><td><b>Kardiale Dekompensation</b></td><td>Orthopnoe, Beinödeme, beidseitige Ergüsse, NT-proBNP stark erhöht</td></tr>
<tr><td><b>Myokarditis</b></td><td>Brustschmerz, Troponin hoch, EKG verändert; Echo, Kardio-MRT</td></tr>
<tr><td><b>Pneumocystis-Pneumonie (PJP)</b></td><td>Immunschwäche (HIV, Transplantation), Milchglas, LDH hoch; BAL</td></tr>
<tr><td><b>Erkältung, Bronchitis</b></td><td>Kein Infiltrat, Sättigung normal</td></tr></table>
<p class="kt"><b>Merke:</b> Positive PCR und Verschlechterung: Lungenembolie, Superinfektion und Herz aktiv ausschließen.</p>` },
    { h: '9. Therapie', html: `<p><b>Sauerstoffbedarf</b> und <b>Krankheitstag</b> entscheiden:</p>
<table><tr><th>Situation</th><th>Therapie</th></tr>
<tr><td>Mild, kein Risiko</td><td>Paracetamol oder Ibuprofen, trinken, Ruhe</td></tr>
<tr><td><b>Risikopatient ohne O₂-Bedarf</b>, Beginn ≤ 5 Tage</td><td><b>Nirmatrelvir/Ritonavir</b> für 5 Tage. Bei Wechselwirkungen <b>Remdesivir</b> für 3 Tage (Start innerhalb von 7 Tagen)</td></tr>
<tr><td><b>O₂-Bedarf</b></td><td><b>Dexamethason</b>, Thromboseprophylaxe; Remdesivir (5 Tage) früh bei niedrigem Bedarf erwägen</td></tr>
<tr><td><b>O₂-Bedarf steigt rasch</b>, High-Flow/NIV, hohe Entzündungswerte</td><td>Plus <b>Tocilizumab oder Baricitinib</b>, nicht beide; IMC/Intensivstation</td></tr>
<tr><td><b>Invasive Beatmung</b></td><td>Dexamethason, ggf. Tocilizumab; lungenprotektiv, Bauchlage; Remdesivir nicht neu beginnen</td></tr></table>
<table><tr><th>Mittel</th><th>Dosis</th><th>Nicht geben / Achtung</th></tr>
<tr><td><b>Nirmatrelvir/ Ritonavir</b></td><td>300/100 mg p.o. 2×/Tag, 5 Tage. eGFR 30–60: 150/100 mg 2×/Tag. eGFR &lt; 30: Tag 1 300/100 mg, dann 150/100 mg, nur <b>1×/Tag</b></td><td>Nicht bei schwerer Leberinsuffizienz. Dialyse: nach der Dialyse geben. Wechselwirkungen, siehe unten</td></tr>
<tr><td><b>Remdesivir</b></td><td>Tag 1: 200 mg i.v., dann 100 mg 1×/Tag</td><td>Nicht bei ALT über 5-fach. Bradykardie, Leberwerte</td></tr>
<tr><td><b>Dexamethason</b></td><td>6 mg 1×/Tag p.o. oder i.v., bis zu 10 Tage oder bis zur Entlassung</td><td>Nicht ohne O₂-Bedarf. Blutzucker mehrmals täglich; Delir, Infektionen, Magenblutung (Magenschutz nach Risiko)</td></tr>
<tr><td><b>Tocilizumab</b></td><td>Einmalig 8 mg/kg i.v., höchstens 800 mg</td><td>Nicht bei unkontrollierter bakterieller oder Pilzinfektion, schwerer Neutropenie, Thrombopenie. CRP fällt auch bei Infekt: PCT und Blutkulturen nutzen</td></tr>
<tr><td><b>Baricitinib</b> (JAK-Hemmer)</td><td>4 mg p.o. 1×/Tag bis 14 Tage. eGFR 30–60: 2 mg; 15–30: 1 mg (amerikanische Fachinformation)</td><td>Nicht bei eGFR &lt; 15, aktiver Thrombose, schwerer Neutropenie oder Lymphopenie</td></tr>
<tr><td><b>Enoxaparin</b> (NMH)</td><td>Prophylaxe 40 mg s.c. 1×/Tag, nach Gewicht und Niere</td><td>Nicht bei aktiver Blutung, früherer HIT oder zusätzlich zu einem DOAK</td></tr></table>
<ul><li><b>Ritonavir hemmt CYP3A4.</b> Gefährlich hoch werden z. B. Amiodaron, Rivaroxaban, Ticagrelor, Simvastatin, Sildenafil (bei pulmonaler Hypertonie), Tacrolimus und Ciclosporin.</li>
<li><b>Schwächer wirkt es</b> mit Johanniskraut, Rifampicin, Carbamazepin.</li>
<li><b>Praktisch:</b> Interaktionsdatenbank prüfen, Statin oft pausieren, Apotheke oder Oberarzt fragen.</li></ul>
<p><b>Sauerstoff-Stufen:</b> Nasenbrille (bis ca. 4–6 l/min) → Reservoirmaske → High-Flow (HFNC, bis 60 l/min) oder NIV → Intubation → ggf. ECMO.</p>
<p><b>Ziel-SpO₂</b> 92–96 %, bei COPD mit Hyperkapnie 88–92 %. <b>Wache Bauchlage</b> kann helfen. Intensivmedizin früh rufen, damit die Intubation nicht zu spät kommt.</p>
<p><b>Nicht empfohlen:</b> Antibiotika ohne bakteriellen Hinweis, Chloroquin, Ivermectin, Azithromycin, Colchicin, Rekonvaleszentenplasma, therapeutische Antikoagulation bei Intensivpatienten ohne Thrombose. Antikörper gegen das Spike-Eiweiß wirken meist nicht mehr.</p><p>Therapeutisches Heparin bei hohem Thrombose- und geringem Blutungsrisiko außerhalb der Intensivstation: Leitlinien uneinig, der Oberarzt entscheidet.</p>
<p><b>Post-COVID:</b> zuerst andere Ursachen ausschließen (Lungenembolie, Myokarditis, Anämie, Schilddrüse, Depression), dann Symptome behandeln. Bei PEM <b>Pacing</b> (Energie einteilen), kein hartes Training.</p>
<p class="kt"><b>Merke:</b> Kein O₂ + Risiko + ≤ 5 Tage: antiviral. O₂-Bedarf: Dexamethason 6 mg. Weiter steigend: plus Tocilizumab oder Baricitinib.</p>` },
    { h: '10. Klinischer Ablauf in Deutschland', html: `<p><span class="tag new">NEU</span> Seit 2023 gibt es keine gesetzliche Isolationspflicht mehr. Empfohlen: bei Atemwegsinfekt 3–5 Tage bzw. bis zur Besserung zu Hause bleiben. In der Klinik gilt der Hausstandard nach RKI und KRINKO.</p>
<ol><li><b>Notaufnahme:</b> Maske für den Patienten, getrennt warten. Triage, Abstrich, Blut. Anordnung: „2 Liter Sauerstoff, Ziel 92 bis 96 Prozent, Monitor, Multiplex-PCR.“</li>
<li><b>Ambulant oder stationär?</b> Sättigung, Atemfrequenz, Risiko, Krankheitstag und Versorgung zu Hause entscheiden.</li>
<li><b>Aufklären:</b> „Bei Luftnot in Ruhe, Brustschmerzen, Verwirrtheit oder neuem Fieber kommen Sie sofort wieder oder rufen die 112.“</li>
<li><b>Isolieren:</b> Einzelzimmer oder <b>Kohortierung</b> (gleicher Erreger, ein Zimmer), Türschild, Vermerk im KIS.</li>
<li><b>Schutz:</b> FFP2, Kittel, Handschuhe; Brille bei engem Kontakt und Aerosolen (Absaugen, Intubation, NIV). Händedesinfektion nach den 5 Momenten.</li>
<li><b>Anordnen:</b> Vitalzeichen z. B. alle 4 Stunden (NEWS2), Dexamethason mit Enddatum, Blutzucker, Thromboseprophylaxe, Mobilisation.</li>
<li><b>Oberarzt anrufen</b> bei O₂ über 4–6 l/min, Sättigung unter Ziel, Atemfrequenz über 30/min, Verwirrtheit, Blutdruckabfall, Verdacht auf Lungenembolie, unklarem Therapieziel.</li>
<li><b>Am Telefon:</b> „Frau H., 74 Jahre, Tag 8. Sauerstoff von 2 auf 6 Liter gestiegen, Sättigung 91 Prozent, Atemfrequenz 28. Ich würde Tocilizumab vorschlagen.“</li>
<li><b>Isolation aufheben</b> nach Hausstandard, z. B. frühestens nach 5 Tagen und 48 h ohne Beschwerden. Immungeschwächte länger, oft bis zur negativen PCR.</li>
<li><b>Melden:</b> Das Labor meldet den Nachweis namentlich (§ 7 IfSG). Arztmeldung (§ 6): aktuellen Stand prüfen. Häufungen meldet die Klinik als Ausbruch.</li>
<li><b>Arztbrief:</b> Schweregrad, ICD-10-Code U07.1, Enddatum der Medikamente, Impfempfehlung. Pflegeheim über den Infektionsstatus informieren.</li></ol>
<p><b>Impfung nach STIKO (neu seit Juli 2026):</b></p>
<ul><li><b>Gesunde Erwachsene unter 75 Jahren:</b> keine Impfung mehr nötig. Fast alle haben durch Impfungen und Infektionen schon einen Grundschutz (Basisimmunität).</li>
<li><b>Jährlich im Spätsommer oder Frühherbst auffrischen:</b> ab 75 Jahren, im Pflegeheim, mit Risikokrankheit ab 6 Monaten, medizinisches Personal, enge Kontakte von Menschen, bei denen die Impfung schlecht wirkt.</li>
<li><b>Abstand:</b> in der Regel 12 Monate zum letzten Antigenkontakt.</li>
<li><b>Gesunde Schwangere:</b> keine allgemeine Empfehlung mehr, bei Grunderkrankung schon. Schwere Immunschwäche: zusätzliche Impfungen nach ärztlicher Entscheidung.</li>
<li><b>Aufklären:</b> Armschmerz und Fieber für 1–2 Tage, selten Myokarditis, sehr selten Anaphylaxie. Nicht bei Anaphylaxie auf einen Bestandteil; bei akutem Fieber verschieben.</li></ul>
<p class="kt"><b>Merke:</b> Isolation schützt andere, der Patient braucht trotzdem Bewegung, Trinken und Kontakt.</p>` },
    { h: '11. Komplikationen und Notfälle', html: `<table><tr><th>Notfall</th><th>Erkennen</th><th>Sofort tun</th></tr>
<tr><td><b>ARDS</b></td><td>O₂-Bedarf steigt, Atemfrequenz über 30, Erschöpfung</td><td>Oberarzt, Intensivmedizin, BGA, HFNC/NIV, rechtzeitig intubieren; Therapieziel klären</td></tr>
<tr><td><b>Lungenembolie</b></td><td>Plötzliche Atemnot, Tachykardie, Brustschmerz</td><td>CT-Angiographie, therapeutische Antikoagulation; bei Schock Lyse</td></tr>
<tr><td><b>Bakterielle Superinfektion</b></td><td>Neues Fieber nach Besserung, eitriger Auswurf, PCT steigt</td><td>Blutkulturen, Antibiotika</td></tr>
<tr><td><b>Hyperglykämie</b> durch Dexamethason</td><td>Blutzucker über 200 mg/dl, vor allem nachmittags</td><td>Korrekturinsulin, ggf. Basalinsulin morgens</td></tr>
<tr><td><b>Myokarditis</b></td><td>Brustschmerz, Troponin hoch, Vorhofflimmern</td><td>EKG, Echo, Monitor, Kardiologie</td></tr>
<tr><td><b>Delir</b></td><td>Akut verwirrt, unruhig</td><td>Ursache behandeln (Hypoxie, Infekt, Austrocknung), Brille, Hörgerät, Angehörige</td></tr>
<tr><td><b>Nierenversagen</b></td><td>Kreatinin steigt, wenig Urin</td><td>Flüssigkeit und Dosen anpassen</td></tr></table>
<p class="kt"><b>Merke:</b> Wer plötzlich schlechter wird, hat vielleicht zusätzlich etwas anderes.</p>` },
    { h: '12. Kenntnisprüfung', html: `<p><b>Antwortgerüst:</b> Schweregrad (Sättigung, Atemfrequenz) → Isolation → PCR, Labor, Bild → Therapie nach Phase → Überwachung → Impfung.</p>
<ul><li>„Wann Dexamethason?“ – Erst bei Sauerstoffbedarf, also in der Entzündungsphase.</li>
<li>„Worauf achten bei Nirmatrelvir/Ritonavir?“ – ≤ 5 Tage, Nierenfunktion, CYP3A4.</li></ul>
<p><b>Häufige Fehler:</b> Dexamethason bei normaler Sättigung, Medikamentenliste vergessen, Antibiotika routinemäßig, alte Quarantäne- und AHA-Regeln nennen, CRP nach Tocilizumab als Entwarnung werten.</p>
<p class="kt"><b>Merke:</b> Die wichtigste Zahl ist der Sauerstoffbedarf, das wichtigste Datum der Symptombeginn.</p>` },
    { h: 'Abkürzungen', html: `<dl class="abbr"><dt>ACE2</dt><dd>Angiotensin-Converting-Enzym 2 (Eintrittsrezeptor des Virus)</dd><dt>ALT</dt><dd>Alanin-Aminotransferase (Leberwert)</dd><dt>ARDS</dt><dd>akutes Atemnotsyndrom (acute respiratory distress syndrome)</dd><dt>BAL</dt><dd>bronchoalveoläre Lavage</dd><dt>BGA</dt><dd>Blutgasanalyse</dd><dt>COPD</dt><dd>chronisch obstruktive Lungenerkrankung</dd><dt>COVID-19</dt><dd>Coronavirus-Krankheit 2019</dd><dt>CRP</dt><dd>C-reaktives Protein</dd><dt>Ct-Wert</dt><dd>Zyklusschwellenwert der PCR (cycle threshold)</dd><dt>CT</dt><dd>Computertomographie</dd><dt>CYP3A4</dt><dd>Cytochrom-P450-Enzym 3A4</dd><dt>DOAK</dt><dd>direkte orale Antikoagulanzien</dd><dt>ECMO</dt><dd>extrakorporale Membranoxygenierung</dd><dt>eGFR</dt><dd>geschätzte glomeruläre Filtrationsrate</dd><dt>EKG</dt><dd>Elektrokardiogramm</dd><dt>FFP2</dt><dd>partikelfiltrierende Halbmaske Klasse 2</dd><dt>HFNC</dt><dd>High-Flow-Sauerstoff über die Nase</dd><dt>HIT</dt><dd>heparininduzierte Thrombozytopenie</dd><dt>ICD-10</dt><dd>Internationale Klassifikation der Krankheiten, 10. Revision</dd><dt>IfSG</dt><dd>Infektionsschutzgesetz</dd><dt>IMC</dt><dd>Intermediate Care (Überwachungsstation)</dd><dt>JAK</dt><dd>Januskinase</dd><dt>KIS</dt><dd>Krankenhausinformationssystem</dd><dt>KRINKO</dt><dd>Kommission für Infektionsprävention (Robert Koch-Institut)</dd><dt>LDH</dt><dd>Laktatdehydrogenase</dd><dt>NEWS2</dt><dd>National Early Warning Score 2 (Frühwarnscore)</dd><dt>NIV</dt><dd>nichtinvasive Beatmung</dd><dt>NMH</dt><dd>niedermolekulares Heparin</dd><dt>NT-proBNP</dt><dd>N-terminales pro-B-Typ natriuretisches Peptid</dd><dt>PCR</dt><dd>Polymerase-Kettenreaktion</dd><dt>PCT</dt><dd>Procalcitonin</dd><dt>PEM</dt><dd>post-exertionelle Malaise</dd><dt>PIMS</dt><dd>Pädiatrisches inflammatorisches Multisystemsyndrom</dd><dt>PJP</dt><dd>Pneumocystis-jirovecii-Pneumonie</dd><dt>RKI</dt><dd>Robert Koch-Institut</dd><dt>RSV</dt><dd>Respiratorisches Synzytial-Virus</dd><dt>RT-PCR</dt><dd>Reverse-Transkriptase-PCR</dd><dt>SARS-CoV-2</dt><dd>Severe Acute Respiratory Syndrome Coronavirus 2</dd><dt>SpO₂</dt><dd>pulsoxymetrisch gemessene Sauerstoffsättigung</dd><dt>STIKO</dt><dd>Ständige Impfkommission</dd><dt>TMPRSS2</dt><dd>transmembranäre Serinprotease 2</dd><dt>TVT</dt><dd>tiefe Venenthrombose</dd></dl>` }
  ],
  summary: [
    {
      h: 'Erreger & Übertragung',
      points: ['SARS-CoV-2: behülltes RNA-Virus (Coronaviridae), Zelleintritt über ACE2-Rezeptor und Protease TMPRSS2', 'Übertragung v. a. über Tröpfchen und Aerosole, seltener Kontakt; Inkubationszeit 2–14 Tage (aktuelle Varianten meist 2–4 Tage)', 'Ständige Variantenbildung (Omikron-Sublinien) → Impfstoffe werden angepasst']
    },
    {
      h: 'Klinik & Risikofaktoren',
      points: [
        'Meist mild: Fieber, Husten, Halsschmerzen, Schnupfen, Abgeschlagenheit, Kopf- und Gliederschmerzen; Geruchs-/Geschmacksverlust (bei Omikron seltener), Diarrhö',
        'Schwerer Verlauf: Dyspnoe als Warnzeichen → interstitielle (virale) Pneumonie, ARDS, Multiorganversagen',
        'Risiko für schweren Verlauf: höheres Alter (v. a. ≥ 60–70), fehlende Impfung, Immunsuppression, chronische Herz-, Lungen-, Nieren-, Lebererkrankung, Diabetes, Adipositas, Trisomie 21',
        'Komplikationen: Thromboembolien, Myokarditis, akutes Nierenversagen, bakterielle Superinfektion, Long-/Post-COVID'
      ]
    },
    {
      h: 'Diagnostik',
      points: [
        'RT-PCR aus tiefem Nasen-/Rachenabstrich = Goldstandard; Ct-Wert als grobes Maß der Viruslast',
        'Antigen-Schnelltest: Ergebnis nach ca. 15 min, geringere Sensitivität',
        'Labor bei stationären Patienten: Blutbild (Lymphopenie), CRP, D-Dimere, LDH, Ferritin, Troponin, Kreatinin',
        'Bildgebung: CT-Thorax mit beidseitigen, peripher/subpleural betonten Milchglastrübungen und Konsolidierungen; Röntgen/Lungensonographie zur Verlaufskontrolle',
        'Wichtige Warnzeichen: SpO₂ < 92–94 %, Atemfrequenz > 22/min'
      ]
    },
    {
      h: 'Therapie ambulant & stationär',
      points: [
        'Mild ohne Risiko: symptomatisch (Paracetamol/Ibuprofen, Flüssigkeit), Pulsoxymetrie bei Risikopatienten',
        'Risikopatient ohne O₂-Bedarf, Symptombeginn ≤ 5 Tage: Nirmatrelvir/Ritonavir p.o. für 5 Tage – Wechselwirkungen (CYP3A4) prüfen; alternativ Remdesivir i.v. für 3 Tage',
        'Mit O₂-Bedarf: Dexamethason 6 mg/Tag für bis zu 10 Tage; Ziel-SpO₂ 92–96 %; Bauchlage auch beim wachen Patienten erwägen',
        'Fortschreitender O₂-Bedarf mit Entzündungsaktivität: zusätzlich Tocilizumab oder Baricitinib',
        'Thromboseprophylaxe mit NMH bei allen stationären Patienten; HFNC/NIV, bei Versagen Intubation und lungenprotektive Beatmung',
        'Kein Dexamethason ohne Sauerstoffbedarf, keine Antibiotika ohne Hinweis auf bakterielle Infektion; (Hydroxy-)Chloroquin und Ivermectin werden nicht empfohlen'
      ]
    },
    {
      h: 'Prävention & Impfung',
      points: [
        'Neu seit Juli 2026: Gesunde unter 75 Jahren brauchen in der Regel keine COVID-19-Impfung mehr; die Basisimmunität (3 Antigenkontakte) wird nicht mehr extra aufgebaut',
        'Jährliche Auffrischung im Spätsommer oder Frühherbst (mit angepasstem mRNA- oder Proteinimpfstoff) für Personen ≥ 75 Jahre, Risikogruppen ab 6 Monaten, Pflegeheimbewohner, medizinisches/pflegerisches Personal, enge Kontaktpersonen von Hochrisikopatienten',
        'Impfung schützt vor allem vor schweren Verläufen und senkt das Risiko für Long-COVID, verhindert Infektionen aber nur begrenzt',
        'Hygiene: Masken (MNS/FFP2), Lüften, Händehygiene, bei Symptomen zu Hause bleiben; im Krankenhaus Isolierung nach Hygieneplan'
      ]
    },
    {
      h: 'Long-/Post-COVID, Meldepflicht & Prüfungsfalle',
      points: [
        'Long-COVID: Beschwerden > 4 Wochen; Post-COVID: > 12 Wochen, nicht anders erklärbar (Fatigue mit Belastungsintoleranz/PEM, Dyspnoe, Konzentrationsstörung, Riech-/Schmeckstörung)',
        'Bei Post-Exertioneller Malaise kein forciertes Training, sondern Pacing',
        'Meldepflicht: Labornachweis von SARS-CoV-2 namentlich (§ 7 IfSG); Arztmeldung nach § 6 IfSG in der jeweils gültigen Fassung',
        'Falle: Dexamethason erst ab Sauerstoffbedarf – vorher eher schädlich'
      ]
    }
  ],
  updates: [
    { text: 'Nirmatrelvir/Ritonavir ist jetzt auch bei einer eGFR unter 30 ml/min und an der Dialyse möglich: Tag 1 300/100 mg, Tag 2–5 150/100 mg, jeweils einmal täglich, an Dialysetagen nach der Dialyse. Früher galt: nicht geben. Die Erfahrung ist noch gering, darum mit der Nephrologie absprechen.', ref: 'Fachinformation Paxlovid (Stand 2026)' },
    { text: 'Remdesivir: Die Pharmakologie-Quelle (Stand 2021) nennt weder Empfehlung noch Ablehnung. Heute früh im Verlauf für Risikopatienten (3 Tage) bzw. stationär bei geringem O₂-Bedarf erwägbar, nicht mehr bei invasiver Beatmung.', ref: 'S3-Leitlinie COVID-19 (AWMF 113-001LG, 2024)' },
    { text: 'Glukokortikoide: Dexamethason 6 mg/Tag bis 10 Tage ist Standard bei COVID-19 mit Sauerstoffbedarf (Quelle Amboss: „keine routinemäßige Gabe“ – veraltet).', ref: 'S3-Leitlinie COVID-19-Therapie (AWMF 113-001LG, 2024)' },
    { text: 'Für ambulante Risikopatienten früh antiviral mit Nirmatrelvir/Ritonavir; Remdesivir vor allem früh im Verlauf, nicht mehr bei invasiver Beatmung.', ref: 'S3-Leitlinie COVID-19-Therapie (2024)' },
    { text: 'Neu seit Juli 2026: jährliche COVID-19-Impfung für Gesunde erst ab 75 Jahren (vorher ab 60); die Basisimmunität für Erwachsene wird nicht mehr empfohlen. Risikogruppen bleiben unverändert.', ref: 'STIKO, Epidemiologisches Bulletin 28/2026' },
    { text: 'Keine generelle 14-tägige Quarantäne mehr; seit 2023 gibt es keine gesetzliche Isolationspflicht, empfohlen wird bei Symptomen zu Hause zu bleiben. Die AHA+L-Regeln, Grundimmunisierung mit 2 Dosen und halbjährlichen Booster der Lernkarte sind überholt.', ref: 'RKI-Empfehlungen; STIKO (2025)' },
    { text: 'Amboss nennt eine häusliche Quarantäne von 14 Tagen und als Impfberatung nur Pneumokokken und Influenza. Heute: keine gesetzliche Isolation; bei Atemwegsbeschwerden einige Tage zu Hause bleiben; COVID-19-Auffrischung nach STIKO zusätzlich zu Influenza/Pneumokokken (und RSV ab 75 bzw. 60 mit Risiko).', ref: 'RKI (2023/2024); STIKO (2025)' },
    { text: 'Tocilizumab: In der Pharmakologie-Quelle (Stand 2021) nur als Kandidat genannt; heute bei rasch steigendem Sauerstoffbedarf mit Entzündungsaktivität zusätzlich zu Dexamethason empfohlen – alternativ Baricitinib, nicht beide zusammen.', ref: 'S3-Leitlinie COVID-19-Therapie (2024)' }
  ],
  bilder: [
    {
      titel: 'Therapie nach Schweregrad',
      abschnitt: '9. Therapie',
      text: 'Die Stufen richten sich vor allem nach dem Sauerstoffbedarf (Pfeil = schwerer werdend). Ohne O₂ bekommen nur Risikopatienten früh (≤ 5 Tage nach Symptombeginn) ein antivirales Mittel; ab O₂-Bedarf kommt Dexamethason dazu, bei weiter steigendem Bedarf mit Entzündung Tocilizumab oder Baricitinib. Beliebte Prüfungsfrage: Ab wann Dexamethason? – Erst wenn der Patient Sauerstoff braucht.',
      svg: '<svg viewBox="0 0 440 372" xmlns="http://www.w3.org/2000/svg"><text x="220" y="16" text-anchor="middle" class="b">COVID-19: Therapie nach Schweregrad</text><text x="110" y="38" text-anchor="middle" class="sm b tmut">Situation</text><text x="305" y="38" text-anchor="middle" class="sm b tmut">Therapie</text><rect class="fok" x="30" y="46" width="160" height="46" rx="6"/><rect class="fp" x="200" y="46" width="236" height="46" rx="6"/><path class="ln thin" d="M190 69 H200"/><text x="110" y="73" text-anchor="middle" class="sm b">Mild, kein Risiko</text><text x="208" y="66" text-anchor="start" class="sm">Symptomatisch: Paracetamol/Ibuprofen,</text><text x="208" y="81" text-anchor="start" class="sm">Flüssigkeit; kein Dexamethason</text><rect class="fok" x="30" y="100" width="160" height="46" rx="6"/><rect class="fp" x="200" y="100" width="236" height="46" rx="6"/><path class="ln thin" d="M190 123 H200"/><text x="110" y="120" text-anchor="middle" class="sm b">Risikopatient, kein O₂,</text><text x="110" y="135" text-anchor="middle" class="sm b">Symptome ≤ 5 Tage</text><text x="208" y="120" text-anchor="start" class="sm">Nirmatrelvir/Ritonavir p.o. 5 Tage (CYP3A4!)</text><text x="208" y="135" text-anchor="start" class="sm">oder Remdesivir i.v. 3 Tage</text><rect class="fwarn" x="30" y="154" width="160" height="46" rx="6"/><rect class="fp" x="200" y="154" width="236" height="46" rx="6"/><path class="ln thin" d="M190 177 H200"/><text x="110" y="181" text-anchor="middle" class="sm b">Braucht Sauerstoff</text><text x="208" y="174" text-anchor="start" class="sm">Dexamethason 6 mg/Tag bis 10 Tage,</text><text x="208" y="189" text-anchor="start" class="sm">Ziel-SpO₂ 92–96 %, Bauchlage erwägen</text><rect class="fwarn" x="30" y="208" width="160" height="46" rx="6"/><rect class="fp" x="200" y="208" width="236" height="46" rx="6"/><path class="ln thin" d="M190 231 H200"/><text x="110" y="228" text-anchor="middle" class="sm b">O₂-Bedarf steigt,</text><text x="110" y="243" text-anchor="middle" class="sm b">Entzündung aktiv</text><text x="208" y="235" text-anchor="start" class="sm">+ Tocilizumab oder Baricitinib</text><rect class="fbad" x="30" y="262" width="160" height="46" rx="6"/><rect class="fp" x="200" y="262" width="236" height="46" rx="6"/><path class="ln thin" d="M190 285 H200"/><text x="110" y="289" text-anchor="middle" class="sm b">Atemversagen</text><text x="208" y="282" text-anchor="start" class="sm">HFNC/NIV → Intubation,</text><text x="208" y="297" text-anchor="start" class="sm">lungenprotektive Beatmung</text><path class="ln" d="M14 50 V312" stroke-width="2"/><path class="ln" d="M10 304 L14 314 L18 304" stroke-width="2"/><text x="9" y="180" text-anchor="middle" class="sm" transform="rotate(-90 9 180)">schwerer</text><rect class="fa" x="30" y="322" width="406" height="22" rx="6"/><text x="233" y="337" text-anchor="middle" class="sm b">Alle stationären Patienten: Thromboseprophylaxe mit NMH</text><text x="233" y="362" text-anchor="middle" class="sm b tbad">Falle: Dexamethason ohne Sauerstoffbedarf schadet eher</text></svg>'
    }
  ],
  notes: {
    'behülltes RNA-Virus': 'Das Virus hat eine äußere Fetthülle. Seife und Desinfektionsmittel zerstören sie leicht.',
    'ACE2-Rezeptor': 'Eiweiß auf Zellen in Lunge, Gefäßen, Darm. Das Virus dockt daran an, um in die Zelle zu gelangen.',
    'Protease TMPRSS2': 'Ein Enzym der Wirtszelle, das das Spike-Eiweiß des Virus „schneidet“, damit es mit der Zelle verschmelzen kann.',
    'Trisomie 21': 'Down-Syndrom. Diese Menschen haben ein deutlich erhöhtes Risiko für schwere Verläufe.',
    'Long-/Post-COVID': 'Beschwerden, die Wochen bis Monate nach der Infektion bleiben oder neu auftreten (Erschöpfung, Atemnot, Konzentrationsstörung).',
    'Ct-Wert': 'Zahl der PCR-Zyklen, bis das Virus nachweisbar ist. Niedriger Wert = viel Virus.',
    'Lymphopenie': 'Zu wenige Lymphozyten im Blut. Bei COVID häufig und mit schwerem Verlauf verbunden.',
    'Ferritin': 'Speichereiweiß für Eisen, das bei starker Entzündung stark steigt. Hohe Werte zeigen eine heftige Entzündungsreaktion.',
    'Milchglastrübungen': 'Im CT ist die Lunge leicht grau „verschleiert“, Gefäße sind darin noch sichtbar. Die Alveolen sind teilweise mit Flüssigkeit oder Entzündung gefüllt.',
    'Konsolidierungen': 'Dichte, weiße Bereiche: Die Alveolen sind vollständig gefüllt, keine Luft mehr darin.',
    'Nirmatrelvir/Ritonavir': 'Tablette gegen das Virus. Nirmatrelvir hemmt die Virusvermehrung, Ritonavir bremst dessen Abbau in der Leber, damit es länger wirkt.',
    'Wechselwirkungen (CYP3A4)': 'Ritonavir hemmt das Leberenzym CYP3A4 stark. Viele andere Medikamente (z. B. manche Statine, Antikoagulanzien) werden dann nicht abgebaut und können überdosiert wirken.',
    'Bauchlage auch beim wachen Patienten': 'Auch ohne Beatmung kann sich der Patient auf den Bauch legen. Die Rückenpartien der Lunge werden besser belüftet, die Sättigung steigt.',
    'Tocilizumab oder Baricitinib': 'Medikamente, die die überschießende Entzündung dämpfen (Tocilizumab blockiert Interleukin-6, Baricitinib einen Signalweg in den Zellen).',
    'Basisimmunität': 'Grundschutz, den das Immunsystem nach mehreren Kontakten mit dem Virus oder Impfstoff aufgebaut hat.',
    'PEM': 'Post-exertionelle Malaise: Schon nach kleiner Anstrengung verschlechtert sich der Zustand für Tage deutlich.',
    'Pacing': 'Die eigenen Kräfte genau einteilen und unter der Belastungsgrenze bleiben, um Rückfälle zu vermeiden.',
    'vorher eher schädlich': 'Ohne Sauerstoffbedarf kämpft das Immunsystem noch gegen das Virus. Kortison würde diese Abwehr schwächen, statt nur die schädliche Entzündung zu dämpfen.',
    'ARDS': 'Acute Respiratory Distress Syndrome, akutes Lungenversagen: Die Lungenkapillaren werden durchlässig, die Alveolen laufen voll Flüssigkeit, es entsteht eine schwere Hypoxie trotz Sauerstoffgabe.',
    'COVID-19': 'Coronavirus Disease 2019: die Erkrankung durch das Virus SARS-CoV-2.',
    'CRP': 'C-reaktives Protein: Entzündungswert aus der Leber; steigt bei bakteriellen Infektionen stark, bei Viren meist nur leicht.',
    'CT': 'Computertomographie: Röntgen-Schnittbilder; deutlich genauer als das Röntgenbild, aber mit höherer Strahlendosis.',
    'DOAK': 'Direkte orale Antikoagulanzien: Blutverdünner als Tablette (Apixaban, Rivaroxaban, Edoxaban, Dabigatran), ohne INR-Kontrolle.',
    'FFP2': 'Atemschutzmaske der Klasse 2 (filtering face piece): filtert mindestens 94 % der Partikel und schützt so auch den Träger.',
    'HFNC': 'High-Flow Nasal Cannula: angewärmter, befeuchteter Sauerstoff mit hohem Fluss (bis 60 l/min) über eine Nasenbrille.',
    'IfSG': 'Infektionsschutzgesetz: regelt in Deutschland u. a. Meldepflicht und Schutzmaßnahmen bei Infektionskrankheiten.',
    'LDH': 'Laktatdehydrogenase: Enzym in fast allen Zellen; steigt, wenn Gewebe zerfällt (Hämolyse, Tumor, Lungenschaden).',
    'Long-COVID': 'Beschwerden, die länger als 4 Wochen nach einer COVID-19-Erkrankung anhalten oder neu auftreten (z. B. Erschöpfung, Atemnot, Konzentrationsstörung).',
    'MNS': 'Mund-Nasen-Schutz, OP-Maske: schützt vor allem andere vor den eigenen Tröpfchen.',
    'NIV': 'Nicht-invasive Beatmung: Beatmung über eine dicht sitzende Maske statt über einen Tubus; der Patient bleibt wach und kann sprechen.',
    'NMH': 'Niedermolekulares Heparin (z. B. Enoxaparin): Spritze unter die Haut zur Thromboseprophylaxe oder -therapie.',
    'RT-PCR': 'Reverse-Transkriptase-PCR: schreibt RNA-Viren (z. B. Influenza, SARS-CoV-2) zuerst in DNA um und weist sie dann per PCR nach.',
    'SARS-CoV-2': 'Severe Acute Respiratory Syndrome Coronavirus 2: das Coronavirus, das COVID-19 auslöst.',
    'STIKO': 'Ständige Impfkommission am Robert Koch-Institut: gibt die Impfempfehlungen in Deutschland heraus.',
    'SpO₂': 'Sauerstoffsättigung, gemessen mit dem Pulsoxymeter (S = Sättigung, p = pulsoxymetrisch). Normal ≥ 94–95 %.',
    'mRNA': 'Messenger-RNA, Boten-RNA: Bauanleitung für ein Eiweiß. mRNA-Impfstoffe lassen die Körperzellen kurz das Virus-Spike-Protein bilden.',
    'AHA': 'Alte Corona-Merkregel „Abstand, Hygiene, Alltagsmaske“ (mit L für Lüften und A für App); heute keine Vorschrift mehr.',
    'ALT': 'Alanin-Aminotransferase (früher GPT): Leberwert, steigt bei Leberzellschaden, z. B. unter Remdesivir.',
    'BAL': 'Bronchoalveoläre Lavage: In der Bronchoskopie wird ein Lungenabschnitt gespült und die Flüssigkeit auf Erreger untersucht.',
    'BGA': 'Blutgasanalyse: misst Sauerstoff, Kohlendioxid und pH im Blut.',
    'COPD': 'Chronisch obstruktive Lungenerkrankung; bei Neigung zu CO₂-Anstieg Sauerstoffziel 88–92 %.',
    'ECMO': 'Extrakorporale Membranoxygenierung: Eine Maschine reichert das Blut außerhalb des Körpers mit Sauerstoff an, wenn die Lunge versagt.',
    'EKG': 'Elektrokardiogramm: Aufzeichnung der elektrischen Herzaktivität.',
    'HIT': 'Heparininduzierte Thrombozytopenie: Antikörperreaktion auf Heparin mit Abfall der Thrombozyten und paradoxen Thrombosen.',
    'HIV': 'Humanes Immundefizienz-Virus: schwächt das Immunsystem; bei niedrigen Helferzellen Gefahr einer Pneumocystis-Pneumonie.',
    'ICD-10': 'Internationale Klassifikation der Krankheiten, 10. Revision: Diagnoseschlüssel (U07.1! = COVID-19 mit Virusnachweis).',
    'IL-6': 'Interleukin-6: Botenstoff der Entzündung; regt in der Leber die CRP-Bildung an. Tocilizumab blockiert seinen Rezeptor.',
    'IMC': 'Intermediate Care: Überwachungsstation zwischen Normal- und Intensivstation, z. B. für High-Flow-Sauerstoff.',
    'JAK': 'Januskinase: Enzym, das Entzündungssignale in der Zelle weiterleitet; Baricitinib hemmt es.',
    'KIS': 'Krankenhausinformationssystem: elektronische Patientenakte der Klinik.',
    'KRINKO': 'Kommission für Infektionsprävention in medizinischen Einrichtungen und in Einrichtungen und Unternehmen der Pflege und Eingliederungshilfe am Robert Koch-Institut (früher: Kommission für Krankenhaushygiene und Infektionsprävention). Gibt die Hygieneempfehlungen für Kliniken heraus.',
    'NEWS2': 'National Early Warning Score 2: Punktwert aus Vitalzeichen; hohe Werte zeigen früh eine Verschlechterung an.',
    'NT-proBNP': 'Herzhormon-Bruchstück, das bei Dehnung der Herzkammern steigt; hoch bei Herzinsuffizienz.',
    'PCT': 'Procalcitonin: steigt vor allem bei bakteriellen Infektionen; niedrig spricht gegen eine bakterielle Superinfektion.',
    'PIMS': 'Pädiatrisches inflammatorisches Multisystemsyndrom: seltene schwere Entzündungsreaktion bei Kindern einige Wochen nach COVID-19.',
    'PJP': 'Pneumocystis-jirovecii-Pneumonie: Pilzpneumonie bei Immunschwäche; im CT ebenfalls Milchglas.',
    'QT': 'QT-Zeit im EKG: Dauer von Erregung und Rückbildung der Herzkammern; Verlängerung erhöht das Risiko gefährlicher Rhythmusstörungen.',
    'RKI': 'Robert Koch-Institut: Bundesinstitut für Infektionskrankheiten; gibt Empfehlungen zu Hygiene, Meldewesen und Impfungen (STIKO).',
    'RSV': 'Respiratorisches Synzytial-Virus: Atemwegsvirus, gefährlich für Säuglinge und alte Menschen.',
    'TVT': 'Tiefe Venenthrombose: Blutgerinnsel in einer tiefen Bein- oder Beckenvene.',
    'eGFR': 'Geschätzte glomeruläre Filtrationsrate: aus Kreatinin berechnetes Maß der Nierenfunktion; bestimmt die Dosis vieler Medikamente.',
    'Kohortierung': 'Mehrere Patienten mit demselben Erreger werden gemeinsam in einem Zimmer untergebracht.',
    'begrenzt viruzidem': 'Desinfektionsmittel, das sicher gegen behüllte Viren (z. B. Corona-, Influenzaviren) wirkt, nicht aber gegen alle unbehüllten (z. B. Noroviren).',
    'stille Hypoxämie': 'Niedriger Sauerstoffgehalt im Blut, ohne dass der Patient starke Atemnot spürt.',
    'Wache Bauchlage': 'Der nicht beatmete Patient liegt mehrere Stunden auf dem Bauch; die hinteren Lungenabschnitte werden besser belüftet.',
    'Aerosole': 'Feinste Schwebeteilchen in der Atemluft, die lange im Raum bleiben und weiter als Tröpfchen fliegen.',
    'Antigenkontakte': 'Kontakte des Immunsystems mit dem Virus-Eiweiß – durch Impfung oder durch Infektion.'
  },
  flashcards: [
    { q: 'Über welchen Rezeptor dringt SARS-CoV-2 in die Zelle ein?', a: 'ACE2 (mit der Protease TMPRSS2).' },
    { q: 'Was ist der Goldstandard der COVID-19-Diagnostik?', a: 'RT-PCR aus Nasen-/Rachenabstrich.' },
    { q: 'Welcher CT-Befund ist typisch für eine COVID-19-Pneumonie?', a: 'Beidseitige, peripher/subpleural betonte Milchglastrübungen, später Konsolidierungen.' },
    { q: 'Wann gibt man bei COVID-19 Dexamethason, und in welcher Dosis?', a: 'Bei Sauerstoffbedarf: 6 mg/Tag für bis zu 10 Tage.' },
    { q: 'Welche antiviralen Tabletten bekommen ambulante Risikopatienten mit COVID-19?', a: 'Nirmatrelvir/Ritonavir für 5 Tage, Beginn ≤ 5 Tage nach Symptombeginn.' },
    { q: 'Was ist das wichtigste Problem von Nirmatrelvir/Ritonavir bei COVID-19?', a: 'Wechselwirkungen durch CYP3A4-Hemmung (Ritonavir), z. B. mit Statinen, DOAK, Tacrolimus, Amiodaron.' },
    { q: 'Ab wann spricht man von Post-COVID?', a: 'Beschwerden länger als 12 Wochen nach Infektion.' },
    { q: 'Wem empfiehlt die STIKO eine jährliche COVID-Auffrischung?', a: 'Seit Juli 2026: Personen ab 75 Jahren, Risikogruppen ab 6 Monaten, Pflegeheimbewohner, Personal in Medizin/Pflege, enge Kontakte von Hochrisikopatienten.' },
    { q: 'Welche Prophylaxe bekommen alle stationären COVID-19-Patienten ohne Kontraindikation?', a: 'Medikamentöse Thromboseprophylaxe mit NMH.' },
    { q: 'Welche zwei Krankheitsphasen hat COVID-19 und was hilft in welcher?', a: 'Virusphase (erste ca. 5–7 Tage): antivirale Mittel; Entzündungsphase (ab Woche 2): Dexamethason, Tocilizumab/Baricitinib.' },
    { q: 'Warum gibt man bei COVID-19 Dexamethason nicht ohne Sauerstoffbedarf?', a: 'Es bremst die Virusabwehr; ein Nutzen (geringere Sterblichkeit) besteht erst, wenn die Entzündung die Lunge schädigt (O₂-Bedarf).' },
    { q: 'Was ist bei COVID-19 eine „stille Hypoxämie“?', a: 'Niedrige Sättigung, obwohl der Patient wenig Atemnot spürt – deshalb immer SpO₂ und Atemfrequenz messen.' },
    { q: 'Wie dosieren Sie Nirmatrelvir/Ritonavir bei COVID-19 und einer eGFR von 30–60 ml/min?', a: '150 mg/100 mg 2×/Tag für 5 Tage (normal 300 mg/100 mg). Unter eGFR 30: Tag 1 300/100 mg, dann 150/100 mg, nur 1×/Tag.' },
    { q: 'Wie wird Remdesivir bei ambulanten Risikopatienten mit COVID-19 dosiert?', a: 'Tag 1 200 mg i.v., Tag 2–3 je 100 mg i.v. (3 Tage, Beginn innerhalb von 7 Tagen nach Symptombeginn).' },
    { q: 'Welche Schutzausrüstung tragen Sie im Isolationszimmer eines COVID-Patienten?', a: 'FFP2-Maske, Schutzkittel, Handschuhe; Schutzbrille bei engem Kontakt und Aerosol erzeugenden Maßnahmen.' },
    { q: 'Was müssen Sie unter Dexamethason bei COVID-19 regelmäßig kontrollieren?', a: 'Den Blutzucker (Steroid-Hyperglykämie, auch bei Nichtdiabetikern).' },
    { q: 'Warum ist das CRP nach Tocilizumab kein verlässlicher Infektmarker mehr?', a: 'Tocilizumab blockiert den IL-6-Rezeptor; IL-6 treibt die CRP-Bildung an, deshalb fällt das CRP auch bei neuer Infektion kaum an.' },
    { q: 'Müssen gesunde Erwachsene noch eine Basisimmunität gegen COVID-19 aufbauen?', a: 'Nein. Die STIKO hat diese Empfehlung (3 Antigenkontakte) im Juli 2026 gestrichen, weil fast alle durch Impfungen und Infektionen geschützt sind.' },
    { q: 'Wie lautet der ICD-10-Code für COVID-19 mit Virusnachweis?', a: 'U07.1!' }
  ],
  mcqs: [
    { q: 'Eine 70-jährige Patientin mit Diabetes hat seit 2 Tagen Husten und Fieber, der PCR-Test ist positiv, die SpO₂ beträgt 96 % unter Raumluft. Sie nimmt Simvastatin 40 mg. Was ist am sinnvollsten?', options: ['Dexamethason 6 mg für 10 Tage', 'Nirmatrelvir/Ritonavir für 5 Tage, Simvastatin währenddessen pausieren', 'Azithromycin für 3 Tage', 'Nur symptomatisch, da die Sättigung normal ist', 'Tocilizumab einmalig'], answer: 1, explain: 'B ist richtig: Risikopatientin (Alter, Diabetes), ohne Sauerstoffbedarf, Symptombeginn ≤ 5 Tage → frühe antivirale Therapie; Simvastatin wird wegen der CYP3A4-Hemmung durch Ritonavir pausiert. A ist falsch, Dexamethason ohne Sauerstoffbedarf schadet eher. C ist falsch, Antibiotika wirken nicht gegen Viren. D ist falsch, weil sie als Risikopatientin von der antiviralen Therapie profitiert. E ist falsch, Tocilizumab ist für schwere Verläufe mit steigendem O₂-Bedarf. Merkhilfe: Risiko + früh + kein O₂ = antiviral.' },
    { q: 'Ein 78-jähriger Patient mit COVID-19-Pneumonie braucht 3 l/min Sauerstoff (SpO₂ 93 %). Welches Medikament senkt nachweislich die Sterblichkeit und gehört jetzt dazu?', options: ['Hydroxychloroquin', 'Dexamethason 6 mg täglich', 'Ivermectin', 'Hochdosiertes Vitamin D', 'Rekonvaleszentenplasma'], answer: 1, explain: 'B ist richtig: Bei Sauerstoffbedarf senkt Dexamethason 6 mg/Tag (bis 10 Tage) die Sterblichkeit. A, C und E sind falsch, sie zeigten in Studien keinen Nutzen und werden nicht empfohlen. D ist falsch, es gibt keine belegte Wirkung als COVID-Therapie. Merkhilfe: Sauerstoff an – Dexamethason an.' },
    { q: 'Unter Dexamethason steigt bei einem Patienten mit COVID-19 der Sauerstoffbedarf binnen 24 h von 2 auf 8 l/min, das CRP auf 160 mg/l, das PCT ist 0,08 ng/ml. Was ist der nächste sinnvolle Schritt?', options: ['Breitspektrum-Antibiose', 'Zusätzlich Tocilizumab oder Baricitinib und Verlegung auf IMC', 'Dexamethason absetzen', 'Nirmatrelvir/Ritonavir beginnen', 'Abwarten bis morgen'], answer: 1, explain: 'B ist richtig: Rasch steigender Sauerstoffbedarf mit hoher Entzündungsaktivität spricht für die überschießende Immunreaktion; zusätzlich zu Dexamethason Tocilizumab oder Baricitinib, Oberarzt und IMC. A ist falsch, das niedrige PCT spricht gegen eine bakterielle Infektion. C ist falsch, Dexamethason wird fortgesetzt. D ist falsch, antivirale Tabletten wirken nur früh und ohne O₂-Bedarf. E ist falsch, die Verschlechterung kann schnell bis zur Intubation führen. Merkhilfe: O₂ steigt trotz Kortison → Immunmodulator dazu.' },
    { q: 'Welche Maßnahme gehört zur Isolation eines COVID-19-Patienten im Krankenhaus?', options: ['MNS genügt für das Personal auch beim Absaugen', 'Einzelzimmer, FFP2-Maske, Kittel, Handschuhe, Schutzbrille bei Aerosolen', 'Händewaschen mit Seife ersetzt die Händedesinfektion', 'Stethoskop nach der Visite in das nächste Zimmer mitnehmen', 'Isolation nur bei Fieber über 39 °C'], answer: 1, explain: 'B ist richtig: Übertragung vor allem über Aerosole, daher FFP2, dazu Kittel, Handschuhe und bei Absaugen, Intubation oder NIV eine Schutzbrille, in einem Einzelzimmer oder einer Kohorte. A ist falsch, ein MNS schützt den Träger kaum vor Aerosolen. C ist falsch, im Krankenhaus ist die alkoholische Händedesinfektion Standard (begrenzt viruzid). D ist falsch, Geräte bleiben patientenbezogen im Zimmer. E ist falsch, auch Patienten ohne Fieber sind ansteckend. Merkhilfe: Aerosol → FFP2.' },
    { q: 'Ein gesunder 76-jähriger Mann fragt im Oktober nach der COVID-19-Impfung. Er hatte 3 Impfungen und zuletzt vor 14 Monaten eine Infektion. Was empfehlen Sie nach STIKO?', options: ['Keine Impfung, weil er schon geschützt ist', 'Auffrischimpfung jetzt im Herbst mit angepasstem Impfstoff', 'Zwei neue Grundimmunisierungsdosen', 'Impfung erst nach einem Antikörpertest', 'Auffrischung alle 3 Monate'], answer: 1, explain: 'B ist richtig: Ab 75 Jahren empfiehlt die STIKO (seit Juli 2026) eine jährliche Auffrischung zu Beginn der Saison, in der Regel 12 Monate nach dem letzten Antigenkontakt – hier erfüllt. A ist falsch, der Grundschutz ersetzt die jährliche Auffrischung ab 75 nicht. C ist falsch, eine neue Grundimmunisierung ist nicht nötig. D ist falsch, Antikörpertests werden vor der Impfung nicht empfohlen. E ist falsch, so kurze Abstände gibt es nur bei schwerer Immunschwäche nach ärztlicher Entscheidung. Merkhilfe: gesund ab 75, mit Risiko in jedem Alter – jedes Jahr.' },
    { q: 'Ein Patient mit COVID-19 bekommt am 6. Tag auf Station plötzlich Atemnot, Herzfrequenz 120/min und Sättigungsabfall; die Lunge klingt unverändert. Woran müssen Sie vor allem denken?', options: ['Normales Fortschreiten, keine Diagnostik nötig', 'Lungenembolie – CT-Angiographie', 'Angstreaktion – Beruhigungsmittel', 'Allergie gegen Dexamethason', 'Pneumothorax ist ausgeschlossen, da kein Trauma'], answer: 1, explain: 'B ist richtig: COVID-19 erhöht das Thromboserisiko stark; plötzliche Atemnot und Tachykardie sprechen für eine Lungenembolie → CT-Angiographie, Antikoagulation. A ist falsch, eine plötzliche Verschlechterung muss abgeklärt werden. C ist falsch und gefährlich, Beruhigungsmittel können die Atmung dämpfen. D ist falsch, sehr unwahrscheinlich. E ist falsch, auch ohne Trauma (z. B. unter NIV) ist ein Pneumothorax möglich. Merkhilfe: COVID + plötzlich schlechter = an Lungenembolie denken.' },
    { q: 'Ein nierentransplantierter Patient (Tacrolimus) hat seit 3 Tagen COVID-19 ohne Sauerstoffbedarf. Welche antivirale Option ist am wenigsten problematisch?', options: ['Nirmatrelvir/Ritonavir ohne weitere Prüfung', 'Remdesivir i.v. für 3 Tage', 'Dexamethason', 'Keine Therapie, Immunsupprimierte profitieren nicht', 'Tocilizumab'], answer: 1, explain: 'B ist richtig: Remdesivir hat kaum Wechselwirkungen mit Tacrolimus und ist für Risikopatienten früh im Verlauf über 3 Tage geeignet. A ist falsch, Ritonavir lässt den Tacrolimus-Spiegel gefährlich ansteigen; wenn überhaupt, nur mit Transplantationszentrum und Spiegelkontrollen. C ist falsch, ohne Sauerstoffbedarf kein Dexamethason. D ist falsch, gerade Immunsupprimierte haben ein hohes Risiko und profitieren. E ist falsch, Tocilizumab ist für schwere Verläufe. Merkhilfe: Ritonavir + Tacrolimus = Gefahr.' },
    { q: 'Eine 45-jährige Patientin hat 4 Monate nach COVID-19 weiter Erschöpfung; nach einem Spaziergang geht es ihr 2 Tage deutlich schlechter. Welche Empfehlung ist richtig?', options: ['Tägliches intensives Ausdauertraining zur Steigerung', 'Pacing: Belastung einteilen und unter der Belastungsgrenze bleiben, organische Ursachen ausschließen', 'Langfristig Dexamethason', 'Keine Diagnostik, da Post-COVID bekannt ist', 'Antibiotika über 4 Wochen'], answer: 1, explain: 'B ist richtig: Beschwerden über 12 Wochen = Post-COVID; die Verschlechterung nach Belastung ist eine PEM, darum Pacing; vorher andere Ursachen ausschließen (Anämie, Schilddrüse, Herz, Lunge, Depression). A ist falsch, forciertes Training verschlechtert die PEM. C und E sind falsch, ohne Nutzen und mit Nebenwirkungen. D ist falsch, Post-COVID ist eine Ausschlussdiagnose. Merkhilfe: PEM – Pacing statt Pushen.' }
  ],
  pruefung: [
    { q: 'Ein 72-jähriger Patient mit positivem SARS-CoV-2-PCR hat eine SpO₂ von 89 % und Atemfrequenz 26/min. Wie gehen Sie vor?', a: 'Der Patient hat einen schweren Verlauf mit Hypoxämie und muss stationär mit Monitoring und Isolierung aufgenommen werden. Ich gebe Sauerstoff mit dem Ziel einer Sättigung von 92 bis 96 Prozent, erhebe Labor mit Blutbild, CRP, D-Dimeren, Troponin und Nierenwerten, eine BGA und ein Röntgen-Thorax oder CT. Medikamentös beginne ich Dexamethason 6 mg täglich für bis zu 10 Tage, eine Thromboseprophylaxe mit niedermolekularem Heparin und erwäge früh Remdesivir. Steigt der Sauerstoffbedarf, ergänze ich Tocilizumab oder Baricitinib und eskaliere über High-Flow oder NIV; bei Versagen informiere ich frühzeitig die Intensivstation.' },
    { q: 'Eine 68-jährige Patientin mit Diabetes hat seit 2 Tagen Halsschmerzen und Husten, der Schnelltest ist positiv, die Sättigung normal. Was empfehlen Sie?', a: 'Sie hat einen milden Verlauf, gehört aber zur Risikogruppe. Ich empfehle eine frühe antivirale Therapie mit Nirmatrelvir/Ritonavir für 5 Tage, nachdem ich ihre Medikamente auf Wechselwirkungen geprüft und die Nierenfunktion beachtet habe. Symptomatisch kann sie Paracetamol nehmen und sollte ausreichend trinken. Ich erkläre ihr die Warnzeichen wie Luftnot, Brustschmerz oder Verwirrtheit, bei denen sie sich sofort melden muss, und empfehle, bis zur Besserung zu Hause zu bleiben und Kontakt zu gefährdeten Personen zu meiden.' },
    { q: 'Was wissen Sie über Long-COVID?', a: 'Long-COVID bezeichnet Beschwerden, die länger als vier Wochen nach der Infektion bestehen, Post-COVID solche über zwölf Wochen, die nicht anders erklärbar sind. Häufig sind Fatigue, Belastungsintoleranz mit Verschlechterung nach Anstrengung, Dyspnoe, Konzentrations- und Gedächtnisstörungen sowie Riech- und Schmeckstörungen. Die Diagnose ist eine Ausschlussdiagnose, daher schließe ich organische Ursachen wie Lungenembolie, Myokarditis oder Anämie aus. Die Therapie ist symptomorientiert und multimodal; bei Belastungsintoleranz empfehle ich Pacing statt forciertem Training. Die Impfung senkt das Risiko für Long-COVID.' },
    { q: 'Wann geben Sie bei COVID-19 Dexamethason und warum erst dann?', a: 'Dexamethason gebe ich erst, wenn der Patient Sauerstoff braucht, in einer Dosis von 6 mg einmal täglich für bis zu zehn Tage. Der Grund ist der zweiphasige Verlauf: In den ersten Tagen vermehrt sich das Virus, und die Abwehr wird gebraucht; Kortison würde sie schwächen und hat ohne Sauerstoffbedarf keinen Nutzen. Ab der zweiten Woche kann eine überschießende Entzündung die Lunge schädigen; dann senkt Dexamethason die Sterblichkeit. Unter der Therapie kontrolliere ich mehrmals täglich den Blutzucker und achte auf Infektionen. Steigt der Sauerstoffbedarf trotzdem weiter, ergänze ich Tocilizumab oder Baricitinib.' },
    { q: 'Welche Hygienemaßnahmen ergreifen Sie bei einem stationären Patienten mit COVID-19?', a: 'Ich bringe den Patienten in ein Einzelzimmer oder in eine Kohorte mit Patienten mit demselben Erreger und lasse die Isolation an der Tür, in der Kurve und im KIS kennzeichnen. Beim Betreten trage ich FFP2-Maske, Schutzkittel und Handschuhe, bei Aerosol erzeugenden Maßnahmen wie Absaugen oder NIV zusätzlich eine Schutzbrille. Die Händedesinfektion erfolgt nach den fünf Momenten mit einem begrenzt viruziden Mittel, Geräte bleiben im Zimmer, Transporte nur mit Maske und Vorankündigung. Besucher werden nach Hausregel eingewiesen. Die Isolation hebe ich nach Hausstandard auf, etwa nach fünf Tagen und 48 Stunden Beschwerdefreiheit, bei Immungeschwächten erst nach negativer PCR oder hohem Ct-Wert, in Rücksprache mit der Hygiene.' },
    { q: 'Was müssen Sie bei der Verordnung von Nirmatrelvir/Ritonavir beachten?', a: 'Die Therapie ist für Risikopatienten ohne Sauerstoffbedarf gedacht und muss innerhalb von fünf Tagen nach Symptombeginn begonnen werden. Die Dosis beträgt 300/100 mg zweimal täglich für fünf Tage, bei einer eGFR von 30 bis 60 ml/min 150/100 mg; unter 30 ml/min gebe ich am ersten Tag 300/100 mg und danach 150/100 mg, jeweils nur einmal täglich. Bei schwerer Leberinsuffizienz setze ich es nicht ein. Ritonavir hemmt CYP3A4 stark, deshalb prüfe ich die vollständige Medikamentenliste mit einer Interaktionsdatenbank: Gefährlich sind zum Beispiel Amiodaron, Ticagrelor, Rivaroxaban, Simvastatin, Tacrolimus und Ciclosporin, während Induktoren wie Johanniskraut oder Rifampicin die Wirkung aufheben. Statine pausiere ich meist für die Therapiedauer. Ist die Kombination nicht möglich, weiche ich auf Remdesivir über drei Tage aus.' },
    { q: 'Welche COVID-19-Impfempfehlung gibt die STIKO aktuell?', a: 'Die STIKO hat die Empfehlung im Juli 2026 geändert. Eine jährliche Auffrischung zu Beginn der Saison, also im Spätsommer oder Frühherbst, empfiehlt sie jetzt Personen ab 75 Jahren, Bewohnern von Pflegeeinrichtungen, Menschen ab sechs Monaten mit relevanten Grunderkrankungen, Personal in Medizin und Pflege sowie engen Kontaktpersonen von Menschen, die auf die Impfung schlecht ansprechen. Gesunde Erwachsene unter 75 Jahren brauchen in der Regel keine Impfung mehr, auch der Aufbau einer Basisimmunität wird nicht mehr empfohlen. Der Abstand zum letzten Antigenkontakt beträgt in der Regel zwölf Monate. Gesunde Schwangere werden nicht mehr allgemein geimpft. Die Impfung kann gleichzeitig mit der Influenza-Impfung gegeben werden. Ich kläre über lokale Reaktionen, Fieber und die seltene Myokarditis auf und dokumentiere die Impfung im Impfausweis.' },
    { q: 'Ein Patient mit COVID-19-Pneumonie verschlechtert sich am 7. Tag plötzlich. An welche Ursachen denken Sie und was tun Sie?', a: 'Ich beurteile ihn sofort nach dem ABCDE-Schema, gebe Sauerstoff nach Ziel und informiere den Oberarzt. Ursachen können das Fortschreiten der Entzündungsphase bis zum ARDS, eine Lungenembolie, eine bakterielle Superinfektion, eine Herzbeteiligung wie Myokarditis oder Vorhofflimmern sowie eine kardiale Dekompensation sein. Ich veranlasse eine BGA, Labor mit Blutbild, CRP, PCT, D-Dimeren, Troponin und NT-proBNP, ein EKG und bei Verdacht auf Lungenembolie eine CT-Angiographie, bei Infektzeichen Blutkulturen. Je nach Ergebnis antikoaguliere ich, beginne eine Antibiose oder eskaliere die Immunmodulation mit Tocilizumab oder Baricitinib und die Atemunterstützung bis zur Verlegung auf die Intensivstation. Das Therapieziel kläre ich frühzeitig mit dem Patienten.' }
  ],
  fall: {
    titel: 'Atemnot am 6. Krankheitstag bei einer 74-jährigen Patientin mit COVID-19 – Notaufnahme, Isolation, Therapie nach Schweregrad',
    grund: 'Frau H., 74 Jahre, kommt mit dem Rettungsdienst in die Zentrale Notaufnahme, weil sie seit 6 Tagen Fieber und Husten hat und seit gestern zunehmend schlecht Luft bekommt; ihr Schnelltest zu Hause war positiv.',
    anamnese: 'Sie erhält am Eingang eine Maske und wird in einen Einzelraum gebracht. Auf die Frage „An welchem Tag hat es angefangen?“: vor 6 Tagen mit Halsschmerzen und Fieber bis 38,8 °C, seit 3 Tagen trockener Husten, seit gestern Luftnot schon beim Gang zur Toilette. „Riechen und schmecken Sie normal?“ – kaum Geschmack. Kein Brustschmerz, keine Beinschwellung. Vorerkrankungen: Vorhofflimmern, Herzinsuffizienz mit erhaltener Pumpfunktion, Diabetes mellitus Typ 2, arterielle Hypertonie. Medikation: Apixaban 5 mg 1-0-1, Bisoprolol 2,5 mg 1-0-0, Metformin 1000 mg 1-0-1, Ramipril 5 mg 1-0-0, Torasemid 10 mg 1-0-0. „Wie oft sind Sie gegen Corona geimpft, wann zuletzt?“ – 3 Impfungen, letzte vor über 2 Jahren. Keine Allergien. Lebt mit dem Ehemann, der ebenfalls erkältet ist. Keine Patientenverfügung, wünscht alle sinnvollen Maßnahmen.',
    befunde: 'Wach, orientiert, Sprechdyspnoe. AF 26/min (gezählt), SpO₂ 89 % unter Raumluft, HF 96/min unregelmäßig, RR 132/78 mmHg, Temperatur 38,3 °C. Lunge: beidseits basal feinblasige Rasselgeräusche, sonst vesikulär. Herz arrhythmisch, keine Geräusche. Keine Ödeme, Waden weich. Schleimhäute etwas trocken.',
    diagnostik: 'Multiplex-PCR: SARS-CoV-2 positiv (Ct 19), Influenza und RSV negativ. Labor: Leukozyten 5.600/µl mit Lymphopenie 600/µl, CRP 68 mg/l, PCT 0,09 ng/ml, D-Dimere 1,4 mg/l, Troponin normal, NT-proBNP 620 pg/ml (vorbekannt ca. 500), Kreatinin 1,1 mg/dl (eGFR 49 ml/min), Blutzucker 168 mg/dl, Leberwerte normal. BGA unter Raumluft: pH 7,46, paO₂ 56 mmHg, paCO₂ 32 mmHg. EKG: Vorhofflimmern 95/min, QTc normal. Röntgen-Thorax: beidseitige, peripher betonte fleckige Verdichtungen in den Unterfeldern, keine Stauung, kein Erguss.',
    loesung: { vorstellung: 'Ich möchte Ihnen Frau H., 74 Jahre alt, vorstellen, die sich am sechsten Tag einer SARS-CoV-2-Infektion mit Fieber, trockenem Husten, Geschmacksverlust und seit gestern zunehmender Belastungs- und Sprechdyspnoe vorgestellt hat. An Vorerkrankungen sind ein Vorhofflimmern unter Apixaban, eine Herzinsuffizienz mit erhaltener Pumpfunktion, ein Diabetes mellitus Typ 2 und eine arterielle Hypertonie bekannt; die letzte COVID-Impfung liegt über zwei Jahre zurück. Klinisch ist sie tachypnoisch mit 26 Atemzügen pro Minute und hat eine Sättigung von 89 Prozent unter Raumluft, beidseits basal hört man feinblasige Rasselgeräusche. Die PCR ist positiv, laborchemisch zeigen sich eine Lymphopenie, ein mäßig erhöhtes CRP bei niedrigem PCT und in der BGA eine respiratorische Partialinsuffizienz; das Röntgenbild zeigt beidseitige periphere Verdichtungen ohne Stauung. Zusammenfassend handelt es sich um eine schwere COVID-19-Pneumonie mit Sauerstoffbedarf in der beginnenden Entzündungsphase. Ich würde die Patientin isoliert stationär aufnehmen, Sauerstoff mit Ziel 92 bis 96 Prozent geben, Dexamethason 6 mg täglich beginnen, Remdesivir erwägen, Apixaban als Antikoagulation fortführen und Blutzucker, Sauerstoffbedarf und Entzündungswerte engmaschig überwachen.', diagnose: 'Schwere COVID-19-Pneumonie (U07.1!, J12.8) mit respiratorischer Partialinsuffizienz, Tag 6 nach Symptombeginn; Risikofaktoren Alter, Diabetes mellitus Typ 2, Herzinsuffizienz, unvollständige Auffrischung.', ddx: 'Bakterielle Pneumonie bzw. Superinfektion (eher einseitiges Infiltrat, eitriger Auswurf, PCT hoch – hier niedrig); kardiale Dekompensation (Orthopnoe, Ödeme, Stauung im Röntgen, NT-proBNP stark erhöht – hier nur leicht über Vorwert); Lungenembolie (unter Apixaban weniger wahrscheinlich, D-Dimere bei COVID oft erhöht; bei plötzlicher Verschlechterung CT-Angiographie); Influenza oder RSV (Multiplex-PCR negativ); Pneumocystis-Pneumonie (keine Immunsuppression).', vorgehen: 'Notaufnahme (Assistenzarzt, in FFP2-Maske, Kittel, Handschuhen, Schutzbrille): ABCDE; Anordnung an die Pflege: Sauerstoff 2 l/min über Nasenbrille, Ziel-SpO₂ 92–96 %, Monitor; Abstrich für Multiplex-PCR, Blutentnahme mit Basislabor, PCT, D-Dimeren, Troponin, NT-proBNP; BGA; EKG; Röntgen-Thorax im Isolationszimmer (mobil) angefordert. Ergebnis: Sättigung 94 % unter 2 l/min. Oberarzt telefonisch informiert (schwere COVID-19-Pneumonie mit O₂-Bedarf bei Risikopatientin) – Aufnahme auf die Isolationsstation, Therapie besprochen. Aufnahme: Einzelzimmer, Türschild, Isolation in Kurve und KIS; Anordnungen: Dexamethason 6 mg p.o. 1×/Tag (Start Tag 1, Enddatum Tag 10), Remdesivir Tag 1 200 mg, dann 100 mg i.v. für insgesamt 5 Tage (Leberwerte und Kreatinin vorher und im Verlauf), Apixaban fortgeführt (keine zusätzliche Heparin-Prophylaxe), Metformin pausiert, Blutzucker 4×/Tag mit Korrekturinsulin nach Schema, Torasemid und Ramipril unter Bilanz weiter, Vitalzeichen alle 4 h mit Frühwarnscore, wache Bauchlage mehrmals täglich angeboten, Physiotherapie. Patientin aufgeklärt: „Sie haben eine Lungenentzündung durch das Coronavirus. Sie bekommen Sauerstoff, ein Kortisonpräparat, das die Entzündung in der Lunge dämpft, und ein Medikament gegen das Virus.“ Ehemann als enge Kontaktperson auf Symptome und Testung hingewiesen. Tag 3: Sauerstoffbedarf steigt auf 6 l/min, AF 28/min, CRP 140 mg/l, PCT weiter niedrig → Oberarzt nach SBAR informiert; Verlegung auf die IMC, High-Flow-Sauerstoff, zusätzlich Tocilizumab 8 mg/kg i.v. einmalig (Infekt vorher klinisch und mit PCT ausgeschlossen). Blutzucker bis 280 mg/dl → Basalinsulin morgens ergänzt. Tag 6: Sauerstoff auf 2 l/min reduziert, Rückverlegung auf Normalstation. Tag 9: ohne Sauerstoff SpO₂ 94 % in Ruhe und beim Gehen, Isolation nach Hausstandard aufgehoben (deutlich gebessert, Ct-Wert über 30). Tag 10: Entlassung nach Hause, Dexamethason beendet, Metformin bei stabiler Nierenfunktion wieder angesetzt.', therapie: 'Nach S3-Leitlinie COVID-19-Therapie: Sauerstoff mit Ziel-SpO₂ 92–96 %, Eskalation über High-Flow; Dexamethason 6 mg 1×/Tag bis 10 Tage; Remdesivir (Tag 1 200 mg, dann 100 mg i.v., insgesamt 5 Tage) früh bei niedrigem Sauerstoffbedarf; bei rasch steigendem Bedarf mit Entzündungsaktivität zusätzlich Tocilizumab 8 mg/kg einmalig (alternativ Baricitinib 2 mg bei eGFR 30–60, nicht beides); Fortführung der therapeutischen Antikoagulation mit Apixaban statt Heparin-Prophylaxe; keine Antibiotika bei niedrigem PCT; Blutzuckerkontrollen und Insulin unter Kortison. Arztbrief: Diagnose mit U07.1!, Verlauf, Medikation ohne Dexamethason, Metformin wieder angesetzt, Blutzuckerkontrolle beim Hausarzt in einer Woche, COVID-19-Auffrischimpfung im nächsten Herbst sowie Influenza-, Pneumokokken- und RSV-Impfung nach STIKO prüfen; Warnzeichen erklärt.' }
  }
});
