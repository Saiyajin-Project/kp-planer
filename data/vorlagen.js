// Vorlagen für die mündlich-praktische Kenntnisprüfung: feste Abläufe und Formulierungen zum lauten Üben.
window.KP_VORLAGEN = [
  {
    titel: 'Ablauf der Kenntnisprüfung (Bayern)',
    html: `<p>Die Kenntnisprüfung ist eine mündlich-praktische Prüfung mit Patientenvorstellung. Geprüft wird auf dem Niveau
der deutschen ärztlichen Abschlussprüfung, Schwerpunkt Innere Medizin und Chirurgie; dazu kommen Fragen aus weiteren
Fächern, Notfallmedizin, klinischer Pharmakologie, Bildgebung, Strahlenschutz und Rechtsfragen der ärztlichen Berufsausübung.</p>
<p>Alles an einem Tag, in drei Stationen (§ 37 ÄApprO, Format der Bayerischen Landesärztekammer):</p>
<ol>
<li><b>Praxis, 20 Minuten</b>: Anamnese und körperliche Untersuchung bei einem echten Patienten oder einem Simulationspatienten,
ohne vorher die Akte zu sehen. Ein Prüfer schaut zu.</li>
<li><b>Bericht, 30 Minuten</b>: Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise schreiben
(Epikrise siehe Vorlage „Arztbrief“). Dafür bekommst du den Rest der Akte, z. B. Labor und Bildgebung.
Bewertet werden auch Aufbau, Struktur und Verständlichkeit.</li>
<li><b>Fachgespräch, 60 Minuten</b> (Gesetz: 60–90 Minuten je Person): zuerst den Fall vorstellen, dann Fragen dazu und aus den anderen Fächern
(„Ein Patient kommt mit … Wie gehen Sie vor?“). Praktische Aufgaben an Modellen sind möglich.</li>
</ol>
<p>Ebenfalls Pflichtinhalt: Gespräche mit Patienten, Angehörigen und anderen Berufsgruppen (Thema „Kommunikation“) und
Besonderheiten von Kindern, Schwangeren und älteren Menschen (Thema „Besondere Patientengruppen“).</p>
<p>Üben: „Simulation“ → „Prüfungstag starten“.</p>
<p>Die Kommission hat drei Mitglieder und bewertet Gespräch und Bericht zusammen. Es gibt keine Noten, nur „bestanden“ oder „nicht bestanden“;
zwei Wiederholungen sind möglich. Zeitplan und erlaubte Hilfsmittel vorab beim Prüfungsort erfragen.</p>
<p>Antrag bis 31.10.2026 gestellt? Dann gilt noch die alte Fassung der ÄApprO (§ 42 Abs. 2): den Ablauf unbedingt nachfragen.</p>
<p class="kt"><b>Merke:</b> Immer strukturiert antworten: zuerst das Gefährliche ausschließen, dann Verdachtsdiagnose,
Diagnostik, Therapie – laut denken und Leitlinien nennen.</p>`
  },
  {
    titel: 'Fallvorstellung',
    html: `<p>Feste Reihenfolge, frei gesprochen, etwa 3–5 Minuten:</p>
<ol>
<li>„Ich möchte Ihnen <b>Herrn/Frau X</b>, <b>NN Jahre</b> alt, vorstellen, der/die sich <b>heute/am …</b> mit
<b>[Leitsymptom] seit [Zeit]</b> in unserer Notaufnahme vorgestellt hat.“</li>
<li><b>Aktuelle Anamnese</b>: Beginn, Verlauf, Charakter, Lokalisation/Ausstrahlung, Begleitsymptome, Auslöser.</li>
<li><b>Vorerkrankungen, Voroperationen, Medikation</b> (mit Dosis), <b>Allergien</b>, Noxen (Nikotin in pack years,
Alkohol, Drogen), Familien-, Sozial- und vegetative Anamnese – nur das Relevante.</li>
<li><b>Körperliche Untersuchung</b>: Allgemein- und Ernährungszustand, Vitalparameter (RR, HF, AF, SpO₂, Temperatur),
dann die pathologischen und die wichtigen unauffälligen Befunde.</li>
<li><b>Zusammenfassung</b>: „Zusammenfassend handelt es sich um einen NN-jährigen Patienten mit …“</li>
<li><b>Verdachtsdiagnose</b> und <b>Differenzialdiagnosen</b> (mit je einem Argument dafür/dagegen).</li>
<li><b>Procedere</b>: weitere Diagnostik (Labor, EKG, Bildgebung), Therapie nach Leitlinie, Aufklärung, weitere Planung.</li>
</ol>
<p class="kt"><b>Merke:</b> Mit dem Leitsymptom anfangen, mit einem klaren Procedere enden. Eigene Befunde nennen, nicht
alle Normalbefunde aufzählen.</p>`
  },
  {
    titel: 'Anamnese-Schema',
    html: `<ul>
<li><b>Persönliche Daten</b>: Name, Alter, Größe, Gewicht, Beruf.</li>
<li><b>Aktuelle Beschwerden</b>: Was? Seit wann? Wo (Ausstrahlung)? Wie (Charakter, Stärke 0–10)? Verlauf? Auslöser,
Verstärkung/Linderung? Begleitsymptome?</li>
<li><b>Vegetative Anamnese</b>: Fieber, Nachtschweiß, Gewichtsverlust (B-Symptomatik), Appetit, Durst, Schlaf,
Stuhlgang, Wasserlassen, Menstruation.</li>
<li><b>Vorerkrankungen</b> und <b>Voroperationen</b>, Krankenhausaufenthalte.</li>
<li><b>Medikamente</b> (Name, Dosis, Einnahme), <b>Allergien</b> (mit Reaktion), Impfstatus (Tetanus).</li>
<li><b>Noxen</b>: Nikotin (pack years), Alkohol (Menge), Drogen.</li>
<li><b>Familienanamnese</b>: Herz-Kreislauf, Diabetes, Krebs, Thrombosen.</li>
<li><b>Sozialanamnese</b>: Beruf, Wohnsituation, Familienstand, Pflegegrad, Reisen, Haustiere.</li>
<li><b>Gynäkologische Anamnese</b> (bei Frauen): letzte Periode, Schwangerschaft möglich?, Verhütung.</li>
</ul>
<p class="kt"><b>Merke:</b> Offene Frage zuerst („Was führt Sie zu uns?“), dann gezielt nachfragen. Am Ende
zusammenfassen und fragen: „Habe ich etwas vergessen?“</p>`
  },
  {
    titel: 'Körperliche Untersuchung (Ablauf)',
    html: `<ol>
<li><b>Allgemeinzustand</b> und Ernährungszustand, Bewusstsein/Orientierung, Haut (Blässe, Ikterus, Zyanose), Ödeme.</li>
<li><b>Vitalparameter</b>: Blutdruck, Puls (Frequenz, Rhythmus), Atemfrequenz, Sauerstoffsättigung, Temperatur, Blutzucker.</li>
<li><b>Kopf/Hals</b>: Pupillen, Mundhöhle, Lymphknoten, Schilddrüse, Halsvenen, Meningismus.</li>
<li><b>Herz</b>: Inspektion, Palpation (Herzspitzenstoß), Auskultation aller Klappenpunkte (Aorta 2. ICR rechts,
Pulmonalis 2. ICR links, Erb 3. ICR links, Trikuspidal 4. ICR links, Mitral 5. ICR medioklavikulär links).</li>
<li><b>Lunge</b>: Inspektion (Atemtyp), Palpation (Stimmfremitus), Perkussion (Klopfschall, Atemverschieblichkeit),
Auskultation (Atemgeräusch, Nebengeräusche).</li>
<li><b>Abdomen</b>: Inspektion, Auskultation (vor Palpation!), Perkussion, Palpation (oberflächlich/tief, Abwehrspannung,
Loslassschmerz, Leber, Milz, Bruchpforten), Nierenlager.</li>
<li><b>Extremitäten und Gefäße</b>: Pulsstatus, Ödeme, Varikosis, Thrombosezeichen.</li>
<li><b>Neurologischer Kurzstatus</b>: Orientierung, Hirnnerven, Kraft, Sensibilität, Reflexe, Koordination.</li>
</ol>
<p class="kt"><b>Merke:</b> Am Abdomen immer erst auskultieren, dann perkutieren und palpieren; schmerzhafte Region zuletzt.</p>`
  },
  {
    titel: 'Arztbrief / Epikrise (Aufbau)',
    html: `<ol>
<li><b>Kopf</b>: Adressat, Patient (Name, Geburtsdatum), stationärer Aufenthalt vom … bis …</li>
<li><b>Diagnosen</b>: Hauptdiagnose, Nebendiagnosen, ggf. ICD-10.</li>
<li><b>Anamnese</b> (kurz), <b>Aufnahmebefund</b>.</li>
<li><b>Diagnostik</b>: Labor (pathologische Werte), EKG, Bildgebung, Endoskopie, jeweils mit Befund.</li>
<li><b>Therapie und Verlauf</b> (Epikrise): Was wurde gemacht, wie war der Verlauf, Komplikationen.</li>
<li><b>Medikation bei Entlassung</b> (Wirkstoff, Dosis, Schema; Änderungen kenntlich machen).</li>
<li><b>Procedere/Empfehlungen</b>: Kontrollen, Wiedervorstellung, Arbeitsunfähigkeit, Nachsorge.</li>
<li>Grußformel, Unterschrift.</li>
</ol>
<p class="kt"><b>Merke:</b> Die Epikrise fasst Verlauf und Behandlung in ganzen Sätzen zusammen; Empfehlungen an den
Hausarzt konkret formulieren.</p>`
  },
  {
    titel: 'Aufklärungsgespräch',
    html: `<p>Rechtsgrundlage: § 630e BGB – mündlich, durch eine ärztliche Person mit der nötigen Ausbildung, rechtzeitig
(bei planbaren Eingriffen in der Regel spätestens am Vortag), verständlich; Unterlagen in Kopie aushändigen.</p>
<ol>
<li>Vorstellen, Ziel des Gesprächs nennen.</li>
<li><b>Diagnose</b> und <b>Art des Eingriffs</b>, Notwendigkeit und Dringlichkeit.</li>
<li><b>Risiken</b>: typische und schwerwiegende, auch seltene (z. B. Blutung, Infektion, Thrombose, Verletzung
benachbarter Strukturen, Narkoserisiken).</li>
<li><b>Alternativen</b> (auch konservativ) und Folgen bei Nichtbehandlung.</li>
<li>Erfolgsaussichten, Verhalten vor/nach dem Eingriff.</li>
<li>Fragen beantworten, Einwilligung dokumentieren, Bedenkzeit lassen.</li>
</ol>
<p class="kt"><b>Merke:</b> Ohne wirksame Einwilligung ist der Eingriff rechtswidrig (§ 630d BGB). Bei
Einwilligungsunfähigkeit: Betreuer/Bevollmächtigter; im Notfall mutmaßlicher Wille.</p>`
  },
  {
    titel: 'Antworten auf Prüferfragen (Formulierungen)',
    html: `<ul>
<li>„Mein erster Verdacht wäre …, weil … Differenzialdiagnostisch denke ich an … und an …“</li>
<li>„Zunächst würde ich eine lebensbedrohliche Ursache ausschließen, also …“</li>
<li>„Nach der aktuellen S3-Leitlinie … ist die Therapie der ersten Wahl …“</li>
<li>„Das weiß ich im Moment nicht genau; ich würde es in der Leitlinie nachschlagen bzw. Rücksprache mit dem
Oberarzt halten.“ (ehrlich bleiben – besser als raten)</li>
<li>„Darf ich kurz zusammenfassen: …“</li>
</ul>
<p class="kt"><b>Merke:</b> Ruhig, strukturiert, in ganzen Sätzen. Nachfragen, wenn eine Frage unklar ist.</p>`
  }
];
