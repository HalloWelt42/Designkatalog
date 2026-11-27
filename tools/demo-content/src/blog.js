// Blog: Beiträge mit Langtext, Schlagworten und Kommentaren. Inhalte erfunden und neutral.
export const blog = {
  title: 'Notizbuch',
  tagline: 'Gedanken über Gestaltung, Werkzeuge und ruhiges Arbeiten',
  tags: ['Gestaltung', 'Werkzeuge', 'Schrift', 'Farbe', 'Arbeitsweise', 'Technik'],
  posts: [
    {
      id: 'b1', slug: 'leise-oberflaechen', author: 'p1', date: '2026-11-21', minutes: 7, tags: ['Gestaltung', 'Farbe'],
      title: 'Leise Oberflächen', teaser: 'Warum zurückhaltende Farben länger tragen als laute und wie man Akzente sparsam setzt.',
      body: [
        { type: 'p', text: 'Eine Oberfläche, die man täglich stundenlang sieht, darf nicht schreien. Zurückhaltende Flächen geben dem Inhalt Raum, ein einzelner Akzent zeigt, wohin der Blick gehen soll.' },
        { type: 'h2', text: 'Ein Akzent, nicht fünf' },
        { type: 'p', text: 'Sobald mehrere Farben um Aufmerksamkeit ringen, verliert jede an Bedeutung. Besser ist eine Grundfarbe für Flächen, eine für Text und genau ein Akzent für das, was zählt.' },
        { type: 'quote', text: 'Ruhe ist kein Mangel an Gestaltung, sondern ihr Ergebnis.' },
        { type: 'h2', text: 'Kontrast prüfen' },
        { type: 'list', items: ['Fließtext gegen Fläche mindestens 4,5 zu 1', 'Große Titel mindestens 3 zu 1', 'Bedienelemente auch im Dunkelmodus messen'] },
        { type: 'p', text: 'Wer diese drei Regeln einhält, hat die meisten Probleme schon gelöst, bevor sie entstehen.' },
      ],
    },
    {
      id: 'b2', slug: 'raster-im-kopf', author: 'p3', date: '2026-11-14', minutes: 5, tags: ['Gestaltung'],
      title: 'Das Raster im Kopf', teaser: 'Zwölf Spalten, vier Abstände, eine Regel: Wie ein festes Raster Entscheidungen abnimmt.',
      body: [
        { type: 'p', text: 'Ein Raster ist eine Abmachung mit sich selbst. Es nimmt Entscheidungen ab, die man sonst an jeder Stelle neu treffen müsste.' },
        { type: 'h2', text: 'Weniger Stufen' },
        { type: 'p', text: 'Vier Abstandsstufen reichen für fast jede Seite. Alles dazwischen wirkt zufällig.' },
        { type: 'code', lang: 'css', text: '.raster {\n  display: grid;\n  grid-template-columns: repeat(12, minmax(0, 1fr));\n  gap: 1.5rem;\n}' },
      ],
    },
    {
      id: 'b3', slug: 'schrift-waehlen', author: 'p3', date: '2026-11-02', minutes: 9, tags: ['Schrift'],
      title: 'Eine Schrift wählen', teaser: 'Lesbarkeit vor Charakter: woran man eine gute Grundschrift erkennt.',
      body: [{ type: 'p', text: 'Die Grundschrift trägt neunzig Prozent aller Wörter einer Seite. Sie muss vor allem eines: verschwinden, damit der Inhalt sichtbar wird.' }],
    },
    {
      id: 'b4', slug: 'werkzeuge-aufraeumen', author: 'p2', date: '2026-10-27', minutes: 4, tags: ['Werkzeuge', 'Arbeitsweise'],
      title: 'Werkzeuge aufräumen', teaser: 'Was nach einem Jahr ungenutzt im Ordner liegt, darf gehen.',
      body: [{ type: 'p', text: 'Einmal im Jahr lohnt der Blick in die eigene Werkzeugkiste. Was niemand mehr benutzt, kostet trotzdem Aufmerksamkeit.' }],
    },
    {
      id: 'b5', slug: 'dunkelmodus', author: 'p1', date: '2026-10-15', minutes: 6, tags: ['Farbe', 'Technik'],
      title: 'Dunkel ist nicht invertiert', teaser: 'Ein guter Dunkelmodus braucht eigene Farben, nicht nur vertauschte.',
      body: [{ type: 'p', text: 'Wer Hell und Dunkel einfach vertauscht, bekommt grelle Flächen und matte Akzente. Dunkle Oberflächen brauchen eigene Stufen.' }],
    },
    {
      id: 'b6', slug: 'langsam-laden', author: 'p2', date: '2026-10-03', minutes: 8, tags: ['Technik'],
      title: 'Langsam laden, schnell wirken', teaser: 'Platzhalter, Reihenfolge und Rückmeldung machen Wartezeit erträglich.',
      body: [{ type: 'p', text: 'Nicht jede Wartezeit lässt sich vermeiden. Aber jede lässt sich so gestalten, dass sie kürzer wirkt.' }],
    },
  ],
  comments: [
    { id: 'c1', post: 'b1', author: 'p5', date: '2026-11-22', text: 'Der Satz mit dem einen Akzent hängt jetzt über meinem Schreibtisch.' },
    { id: 'c2', post: 'b1', author: 'p2', date: '2026-11-22', text: 'Gilt auch für Benachrichtigungen. Eine reicht.' },
    { id: 'c3', post: 'b1', author: 'p4', date: '2026-11-23', text: 'Wie misst du den Kontrast im Dunkelmodus, im Browser oder mit einem eigenen Werkzeug?' },
  ],
};
