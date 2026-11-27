// Ergänzungen zu den gemeinsamen Blog-Inhalten (erfunden, neutral): weitere Absätze für die Beiträge,
// kurze Vorstellungen der Autorinnen und Autoren, Farbtöne der Titelbilder.

/** Weitere Blöcke je Beitrag, sie folgen dem Text aus den gemeinsamen Inhalten. */
export const extraBody = {
  b1: [
    { type: 'h2', text: 'Farben als Rollen' },
    { type: 'p', text: 'Statt Farbwerte über die ganze Oberfläche zu verteilen, lohnt es sich, Rollen zu benennen. Dann ändert man eine Stelle, und alles folgt.' },
    { type: 'code', lang: 'css', text: ':root {\n  --flaeche: #ffffff;\n  --text: #364153;\n  --akzent: #7f22fe;\n}\n\n.dark {\n  --flaeche: #141624;\n  --text: #9f9fa9;\n  --akzent: #a684ff;\n}' },
    { type: 'p', text: 'Im Dunkelmodus bekommen dieselben Rollen eigene Werte. Der Akzent wird dabei etwas heller, damit er auf dunklem Grund nicht versinkt.' },
  ],
  b2: [
    { type: 'h2', text: 'Ausnahmen sichtbar machen' },
    { type: 'p', text: 'Manchmal muss ein Element aus dem Raster ausbrechen. Das ist in Ordnung, solange es die einzige Ausnahme auf der Seite bleibt.' },
    { type: 'list', items: ['Ein Bild darf über zwei Spalten laufen', 'Ein Zitat darf in den Rand ragen', 'Alles andere bleibt in seiner Spalte'] },
  ],
  b3: [
    { type: 'h2', text: 'Woran man sie erkennt' },
    { type: 'list', items: ['Offene Buchstabenformen, die auch klein lesbar bleiben', 'Ziffern, die sich deutlich von Buchstaben unterscheiden', 'Mindestens vier Schnitte von normal bis fett'] },
    { type: 'quote', text: 'Eine gute Schrift fällt erst auf, wenn sie fehlt.' },
    { type: 'h2', text: 'Die Probe' },
    { type: 'p', text: 'Einen langen Absatz in drei Größen setzen, ausdrucken und am nächsten Morgen lesen. Wer dabei nicht stolpert, hat eine gute Wahl getroffen.' },
  ],
  b4: [
    { type: 'h2', text: 'Drei Fragen' },
    { type: 'list', items: ['Habe ich es in den letzten drei Monaten geöffnet?', 'Weiß noch jemand, wofür es gedacht war?', 'Fehlt etwas, wenn es weg ist?'] },
    { type: 'p', text: 'Wer zweimal mit Nein antwortet, darf aufräumen. Ein Verzeichnis mit dem Namen "Später" hilft beim Übergang.' },
  ],
  b5: [
    { type: 'h2', text: 'Eigene Stufen' },
    { type: 'p', text: 'Statt Weiß in Schwarz zu verwandeln, beginnt ein dunkler Grund bei einem tiefen Blau. Flächen darüber werden in kleinen Schritten heller.' },
    { type: 'code', lang: 'css', text: '.dark {\n  --grund: #050714;\n  --karte: #141624;\n  --karte-hover: #16182c;\n  --ring: #2b2e53;\n}' },
    { type: 'h2', text: 'Akzente zurücknehmen' },
    { type: 'p', text: 'Kräftige Farben strahlen auf dunklem Grund stärker. Eine Stufe heller und etwas weniger gesättigt wirkt meist ruhiger.' },
  ],
  b6: [
    { type: 'h2', text: 'Platzhalter statt Leere' },
    { type: 'p', text: 'Eine leere Fläche wirkt wie ein Fehler. Ein grauer Platzhalter in der richtigen Form sagt dagegen: Hier kommt gleich etwas.' },
    { type: 'list', items: ['Zuerst das Gerüst, dann der Inhalt', 'Texte vor Bildern laden', 'Rückmeldung nach spätestens einer Sekunde'] },
    { type: 'quote', text: 'Warten ist leichter, wenn man sieht, dass etwas passiert.' },
  ],
};

/** Kurze Vorstellung je Person (nur für Autorinnen und Autoren des Blogs). */
export const bios = {
  p1: 'Schreibt über Farbe, Ruhe und alles, was Oberflächen lesbar macht.',
  p2: 'Baut Werkzeuge und räumt sie gelegentlich wieder weg.',
  p3: 'Denkt in Rastern und Schriften, am liebsten zuerst auf Papier.',
};

/** Farbton je Beitrag: gleiche Kennung, gleicher Ton auf Karte und Titelbild. */
export const postTones = {
  b1: 'violet',
  b2: 'cyan',
  b3: 'amber',
  b4: 'emerald',
  b5: 'sky',
  b6: 'rose',
};

/** Avatarton je Person. */
export const personTones = {
  p1: 'indigo',
  p2: 'emerald',
  p3: 'amber',
  p4: 'cyan',
  p5: 'rose',
};

/** Zahl der "Gefällt mir" je Beitrag vor dieser Sitzung. */
export const likes = {
  b1: 48,
  b2: 31,
  b3: 27,
  b4: 12,
  b5: 36,
  b6: 19,
};
