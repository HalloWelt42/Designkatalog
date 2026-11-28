// Ergänzungen zu den gemeinsamen Nachrichten (erfunden, neutral): Text je Meldung, Verfasser der kurzen Meldungen,
// Symbol und Farbton je Ressort, weitere Einträge für den Liveticker und die Quellen der Ausgabe.

/** Absätze je Meldung (der Anriss steht in den gemeinsamen Inhalten). */
export const bodies = {
  n1: [
    'Zwanzig Jahre lang haben Messbojen in vierzig Seen alle zehn Minuten die Wassertemperatur aufgezeichnet. Die Auswertung zeigt: Die oberen Schichten erwärmen sich im Mittel schneller als die Luft darüber.',
    'Besonders deutlich ist der Anstieg in kleinen, flachen Seen. Dort fehlt im Spätsommer oft die Durchmischung, die kühleres Wasser aus der Tiefe nach oben holt.',
    'Für Fische und Pflanzen verschiebt sich damit der Kalender. Das Team will die Messreihe fortsetzen und künftig auch den Sauerstoffgehalt erfassen.',
  ],
  n2: [
    'Die Brücke über den Kanal bekommt eine neue Fahrbahn und neue Geländer. Während der Arbeiten bleibt je Richtung eine Spur frei.',
    'Wer mit dem Rad unterwegs ist, wird über die Fußgängerbrücke am Hafen umgeleitet. Die Stadt rechnet mit längeren Wartezeiten zur Hauptverkehrszeit.',
  ],
  n3: [
    'Fast jede dritte Lehrstelle im Handwerk blieb in diesem Jahr unbesetzt. Betriebe werben inzwischen schon in den Schulen mit Probetagen in der Werkstatt.',
    'Die Kammer will Praktika einfacher machen und plant einen gemeinsamen Tag der offenen Werkstätten im Frühjahr.',
  ],
  n4: [
    'Das Stadttheater zeigt ein bekanntes Stück in einer neuen Fassung: weniger Kulissen, mehr Licht und eine Bühne, die sich mitten im Saal dreht.',
    'Die Premiere war nach wenigen Stunden ausverkauft. Zusätzliche Vorstellungen sind für Januar angesetzt.',
  ],
  n5: [
    'Lange sah es nach einer Niederlage aus. Dann trafen die Gastgeber in der Nachspielzeit zweimal innerhalb von vier Minuten.',
    'Mit dem Sieg ist der Klassenerhalt gesichert. Der Trainer lobte vor allem die Geduld seiner Mannschaft.',
  ],
  n6: [
    'Der Gemeinderat hat das neue Radwegenetz beschlossen. Bis 2030 sollen alle Ortsteile über durchgehende Wege verbunden sein.',
    'Den Anfang macht die Strecke entlang des Flusses. Anwohnerinnen und Anwohner können ihre Wünsche bis Ende Januar einbringen.',
  ],
  n7: [
    'Zugvögel finden ihren Weg über Tausende Kilometer. Ein neues Experiment deutet darauf hin, dass ein Eiweiß im Auge das Magnetfeld wahrnimmt.',
    'Noch ist offen, wie das Signal im Gehirn ankommt. Die Gruppe will dazu im nächsten Jahr Messungen im Freiland machen.',
  ],
  n8: [
    'Ab dem kommenden Monat findet der Wochenmarkt auf dem Rathausplatz statt. Die Händler hoffen auf mehr Laufkundschaft aus der Innenstadt.',
    'Die Markttage bleiben gleich: dienstags und samstags von sieben bis dreizehn Uhr.',
  ],
  n9: [
    'Die Stadtbibliothek öffnet künftig auch sonntags von zehn bis sechzehn Uhr. Möglich machen das zusätzliche Stellen und ein neues Ausleihsystem.',
    'Am ersten Sonntag gibt es eine Lesestunde für Kinder und eine Führung durch das Magazin.',
  ],
};

/** Verfasser der übrigen Meldungen (Kennungen aus den gemeinsamen Personen). */
export const writers = { n2: 'p1', n3: 'p2', n4: 'p3', n5: 'p7', n6: 'p1', n7: 'p5', n8: 'p4', n9: 'p3' };

/** Lesezeit der übrigen Meldungen in Minuten. */
export const minutes = { n2: 2, n3: 3, n4: 2, n5: 2, n6: 3, n7: 4, n8: 2, n9: 2 };

/** Symbol und Farbton je Ressort; der Ton erscheint nur als Erscheinungsbild oder Pille. */
export const sectionStyle = {
  Politik: { icon: 'landmark', tone: 'ochsenblut' },
  Wirtschaft: { icon: 'chart-line', tone: 'messing' },
  Wissen: { icon: 'flask', tone: 'moos' },
  Kultur: { icon: 'masks-theater', tone: 'tinte' },
  Sport: { icon: 'futbol', tone: 'moos' },
  Region: { icon: 'location-dot', tone: 'messing' },
};

/** Nachrichten, die der Liveticker im Lauf der Sitzung nachliefert (ältestes zuerst). */
export const liveMore = [
  'Hafenbehörde schließt die Schleuse vorsorglich bis zum Abend.',
  'Erste Bäume an der Uferstraße umgestürzt, die Feuerwehr ist vor Ort.',
  'Bahn meldet Verspätungen auf der Strecke zur Küste.',
  'Wetterdienst erwartet den Höhepunkt des Sturms gegen 14 Uhr.',
  'Inselfähre bleibt auch morgen früh im Hafen.',
  'Strom auf zwei Inseln wieder da, die Leitungen halten.',
];

/** Quellen der Ausgabe (für die Kennzahl und die Eigenschaften). */
export const sources = ['Redaktion', 'Wetterdienst', 'Hafenbehörde', 'Stadtverwaltung', 'Forschungsgruppe'];
