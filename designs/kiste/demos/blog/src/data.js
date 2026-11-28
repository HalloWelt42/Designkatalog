// Ergänzungen zu den gemeinsamen Blog-Inhalten (erfunden, neutral): weitere Absätze je Beitrag, Bildunterschriften,
// Vorstellungen der Verfasser, weitere Kommentare und je Schlagwort ein Symbol und ein Farbton des Erscheinungsbilds.

/** Weitere Blöcke je Beitrag; sie folgen dem Text aus den gemeinsamen Inhalten. */
export const extraBody = {
  b2: [
    { type: 'h2', text: 'Ausnahmen bewusst setzen' },
    { type: 'p', text: 'Manchmal muss ein Teil aus dem Raster ausbrechen. Das ist in Ordnung, solange es die einzige Ausnahme auf der Seite bleibt und man sie mit Absicht setzt.' },
    { type: 'list', items: ['Ein Bild darf über zwei Spalten laufen', 'Ein Zitat darf in den Rand ragen', 'Alles andere bleibt in seiner Spalte'] },
  ],
  b3: [
    { type: 'h2', text: 'Woran man sie erkennt' },
    { type: 'list', items: ['Offene Buchstabenformen, die auch klein lesbar bleiben', 'Ziffern, die sich deutlich von Buchstaben unterscheiden', 'Mindestens vier Schnitte von normal bis fett'] },
    { type: 'quote', text: 'Eine gute Schrift fällt erst auf, wenn sie fehlt.' },
    { type: 'h2', text: 'Die Probe am Morgen' },
    { type: 'p', text: 'Einen langen Absatz in drei Größen setzen, ausdrucken und am nächsten Morgen lesen. Wer dabei nicht stolpert, hat gut gewählt.' },
  ],
  b4: [
    { type: 'h2', text: 'Drei Fragen' },
    { type: 'list', items: ['Habe ich es in den letzten drei Monaten geöffnet?', 'Weiß noch jemand, wofür es gedacht war?', 'Fehlt etwas, wenn es weg ist?'] },
    { type: 'p', text: 'Wer zweimal mit Nein antwortet, darf aufräumen. Eine Kiste mit der Aufschrift "Später" hilft beim Übergang.' },
  ],
  b5: [
    { type: 'h2', text: 'Eigene Stufen' },
    { type: 'p', text: 'Statt Weiß in Schwarz zu verwandeln, beginnt ein dunkler Grund bei einem tiefen Braunschwarz. Flächen darüber werden in kleinen Schritten heller, Linien bleiben fein.' },
    { type: 'code', text: '.dunkel {\n  --papier: #1b1714;\n  --papier-weich: #24201c;\n  --papier-tief: #2a2521;\n}' },
    { type: 'h2', text: 'Akzente zurücknehmen' },
    { type: 'p', text: 'Kräftige Farben strahlen auf dunklem Grund stärker. Eine Stufe heller und etwas weniger satt wirkt meist ruhiger.' },
  ],
  b6: [
    { type: 'h2', text: 'Platzhalter statt Leere' },
    { type: 'p', text: 'Eine leere Fläche wirkt wie ein Fehler. Ein Platzhalter in der richtigen Form sagt dagegen: Hier kommt gleich etwas.' },
    { type: 'list', items: ['Zuerst das Gerüst, dann der Inhalt', 'Texte vor Bildern laden', 'Rückmeldung nach spätestens einer Sekunde'] },
    { type: 'quote', text: 'Warten ist leichter, wenn man sieht, dass etwas passiert.' },
  ],
};

/** Bildunterschrift je Beitrag (das Bild selbst kommt aus dem Bildplan). */
export const captions = {
  b1: 'Ein ruhiger Raum: wenige Farben, ein Akzent.',
  b2: 'Von oben gesehen ordnet sich jede Stadt in Blöcke.',
  b3: 'Regale voller Bücher, gesetzt in vielen Schriften.',
  b4: 'Altes Werkzeug, das noch auf seinen Einsatz wartet.',
  b5: 'Ein Park in der Dämmerung, die Laternen sind schon an.',
  b6: 'Kaffee am Fenster, während draußen der Regen fällt.',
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
 * Symbol und Farbton je Schlagwort. Der Ton erscheint nur als Erscheinungsbild oder Pille, nie als große Fläche
 * (Vorgabe 5.7).
 */
export const tagStyle = {
  Gestaltung: { icon: 'pen-ruler', tone: 'messing' },
  Werkzeuge: { icon: 'screwdriver-wrench', tone: 'tinte' },
  Schrift: { icon: 'font', tone: 'tinte' },
  Farbe: { icon: 'palette', tone: 'ochsenblut' },
  Arbeitsweise: { icon: 'list-check', tone: 'moos' },
  Technik: { icon: 'microchip', tone: 'moos' },
};
