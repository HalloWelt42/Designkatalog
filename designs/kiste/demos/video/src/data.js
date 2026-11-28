// Ergänzungen zur gemeinsamen Mediathek (erfunden, neutral): Code-Stempel, Jahr, Auflösung und kurzer Text je Titel,
// Kapitel für Titel ohne eigene, Symbol je Art.

/** Angaben je Titel; Codes aus vier Zeichen ohne I, L, O und U. */
export const extra = {
  v1: { code: 'K7W1', year: 2026, quality: '1080p', text: 'Eine Reise entlang der Nordsee in den dunkelsten Wochen des Jahres, von den Inseln bis zu den Häfen.' },
  v2: { code: 'W3R4', year: 2025, quality: '1080p', text: 'In kleinen Werkstätten entstehen Dinge, die lange halten. Folge 4 besucht eine Messerschmiede.' },
  v3: { code: 'E9S2', year: 2026, quality: '2160p', text: 'Taucherinnen erkunden die Welt unter einem zugefrorenen See und finden mehr Leben als gedacht.' },
  v4: { code: 'S4T8', year: 2024, quality: '1080p', text: 'Ein Fahrer, eine letzte Fahrt durch die Schneenacht und ein Gast, der mehr weiß, als er sagt.' },
  v5: { code: 'N2Z5', year: 2026, quality: '2160p', text: 'Woraus Sterne bestehen und warum wir alle aus ihrem Staub gemacht sind.' },
  v6: { code: 'B6H3', year: 2025, quality: '1080p', text: 'Ein kleines Theater, ein großer Plan: die zweite Staffel über eine Bühne in der Provinz.' },
  v7: { code: 'F8B7', year: 2026, quality: '1080p', text: 'Ein Holzofen, drei Sorten Mehl und viel Geduld: Brot wie früher.' },
  v8: { code: 'G5N9', year: 2023, quality: '720p', text: 'Zwei Fremde wandern über die Berge und lernen unterwegs, sich zu vertrauen.' },
  v9: { code: 'Z3G6', year: 2025, quality: '1080p', text: 'Ein Jahr im Leben eines Rangierbahnhofs, bei Tag und bei Nacht.' },
  v10: { code: 'W4K2', year: 2026, quality: '1080p', text: 'Vom Wasserdampf zur Gewitterwolke, erklärt in vierzehn Minuten.' },
  v11: { code: 'M7Z4', year: 2026, quality: '1080p', text: 'Tiefe, Salz, Strömung: das Meer in Zahlen, die man sich merken kann.' },
  v12: { code: 'S2T9', year: 2025, quality: '1080p', text: 'Wie aus Stein, Holz und Knochen die ersten Werkzeuge wurden.' },
};

/** Symbol je Art (Erscheinungsbild und Navigation). */
export const kindIcon = {
  Dokumentation: 'video',
  Reihe: 'layer-group',
  Spielfilm: 'film',
  Wissen: 'flask',
  Kochen: 'kitchen-set',
};

/** Kapitel für Titel ohne eigene (Anteile der Länge 0 bis 1). */
export const genericChapters = [
  { share: 0, title: 'Anfang' },
  { share: 0.3, title: 'Mittelteil' },
  { share: 0.7, title: 'Wendung' },
  { share: 0.9, title: 'Abspann' },
];

/** Untertitel je Kapitel (Geräusche in Klammern, wie bei Dokumentationen üblich). */
export const captionLines = ['(Wind über dem Wasser)', '(Regen schlägt gegen die Scheiben)', '(Stimmen im Hafen)', '(Motor eines Kutters)', '(Leise Musik)'];
