// Ergänzungen zu den gemeinsamen Blog-Inhalten (erfunden, neutral): weitere Absätze je Beitrag,
// Vorstellungen der Verfasser, weitere Kommentare, Symbol und Kategoriefarbe je Schlagwort.

/** Weitere Blöcke je Beitrag; sie folgen dem Text aus den gemeinsamen Inhalten. */
export const extraBody = {
  b1: [
    { type: 'h2', text: 'Farben als Rollen' },
    { type: 'p', text: 'Statt Farbwerte über die ganze Oberfläche zu verteilen, lohnt es sich, Rollen zu benennen: Fläche, Text, Linie, Akzent. Dann ändert man eine Stelle, und alles folgt.' },
    { type: 'code', lang: 'css', text: ':root {\n  --flaeche: #fffdfa;\n  --text: #1f1c18;\n  --akzent: #0c6b6d;\n}' },
    { type: 'p', text: 'Im Dunkelmodus bekommen dieselben Rollen eigene Werte. Der Akzent wird dort heller, damit er auf dunklem Grund nicht versinkt.' },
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
    { type: 'p', text: 'Wer zweimal mit Nein antwortet, darf aufräumen. Ein Ordner mit dem Namen "Später" hilft beim Übergang.' },
  ],
  b5: [
    { type: 'h2', text: 'Eigene Stufen' },
    { type: 'p', text: 'Statt Weiß in Schwarz zu verwandeln, beginnt ein dunkler Grund bei einem tiefen Braunschwarz. Flächen darüber werden in kleinen Schritten heller, Linien bleiben fein.' },
    { type: 'code', lang: 'css', text: '.dark {\n  --grund: #121110;\n  --leiste: #1f1d1a;\n  --flaeche: #282621;\n}' },
    { type: 'h2', text: 'Akzente zurücknehmen' },
    { type: 'p', text: 'Kräftige Farben strahlen auf dunklem Grund stärker. Eine Stufe heller und etwas weniger gesättigt wirkt meist ruhiger.' },
  ],
  b6: [
    { type: 'h2', text: 'Platzhalter statt Leere' },
    { type: 'p', text: 'Eine leere Fläche wirkt wie ein Fehler. Ein Platzhalter in der richtigen Form sagt dagegen: Hier kommt gleich etwas.' },
    { type: 'list', items: ['Zuerst das Gerüst, dann der Inhalt', 'Texte vor Bildern laden', 'Rückmeldung nach spätestens einer Sekunde'] },
    { type: 'quote', text: 'Warten ist leichter, wenn man sieht, dass etwas passiert.' },
  ],
};

/** Kurze Vorstellung je Verfasser. */
export const bios = {
  p1: 'Schreibt über Farbe, Ruhe und alles, was Oberflächen lesbar macht.',
  p2: 'Baut Werkzeuge und räumt sie gelegentlich wieder weg.',
  p3: 'Denkt in Rastern und Schriften, am liebsten zuerst auf Papier.',
};

/** Weitere Kommentare zu den übrigen Beiträgen. */
export const extraComments = [
  { id: 'c4', post: 'b2', author: 'p1', date: '2026-11-15', text: 'Vier Abstände reichen wirklich. Ich habe es mit sechs versucht und am Ende nur vier benutzt.' },
  { id: 'c5', post: 'b3', author: 'p4', date: '2026-11-03', text: 'Die Probe am nächsten Morgen ist gut. Abends liest sich alles schöner.' },
  { id: 'c6', post: 'b5', author: 'p3', date: '2026-10-16', text: 'Das mit dem helleren Akzent hat bei mir sofort geholfen.' },
  { id: 'c7', post: 'b5', author: 'p2', date: '2026-10-18', text: 'Linien im Dunkeln mache ich inzwischen halb so stark wie im Hellen.' },
];

/**
 * Symbol und Kategoriefarbe je Schlagwort. Die Farbe ist eine Farbe der Dateiarten (data-art) und erscheint nur
 * am Symbol, nie als Fläche (Vorgabe 5.6).
 */
export const tagStyle = {
  Gestaltung: { icon: 'pen-ruler', art: 'bild' },
  Werkzeuge: { icon: 'screwdriver-wrench', art: 'code' },
  Schrift: { icon: 'font', art: 'dokument' },
  Farbe: { icon: 'palette', art: 'praesentation' },
  Arbeitsweise: { icon: 'list-check', art: 'tabelle' },
  Technik: { icon: 'microchip', art: 'audio' },
};
