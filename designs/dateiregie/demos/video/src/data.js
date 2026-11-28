// Ergänzungen zu den gemeinsamen Videoinhalten (erfunden, neutral): Beschreibungen, Jahre, Untertitelzeilen je
// Kapitel und Symbol samt Kategoriefarbe je Art. Die Kategoriefarbe ist eine Farbe der Dateiarten und erscheint
// nur am Symbol, nie als Fläche (Vorgabe 5.6).

export const kindStyle = {
  Dokumentation: { icon: 'film', art: 'video' },
  Reihe: { icon: 'layer-group', art: 'praesentation' },
  Spielfilm: { icon: 'clapperboard', art: 'bild' },
  Wissen: { icon: 'flask', art: 'code' },
  Kochen: { icon: 'utensils', art: 'audio' },
};

/** Kurze Beschreibung und Jahr je Titel (der Aufmacher bringt beides selbst mit). */
export const details = {
  v2: { year: 2025, text: 'Eine Tischlerin, ein Schmied und eine Buchbinderin zeigen, wie ihre Werkstatt durch den Winter kommt.' },
  v3: { year: 2026, text: 'Tauchende erkunden einen zugefrorenen See und filmen, was unter der Eisdecke lebt.' },
  v4: { year: 2024, text: 'Ein Nachtbus, eine letzte Haltestelle und drei Menschen, die dort nicht aussteigen wollen.' },
  v5: { year: 2026, text: 'Woraus Sterne bestehen und warum ein Teil davon in jedem von uns steckt.' },
  v6: { year: 2026, text: 'Ein Laientheater probt für die große Premiere im Gemeindesaal.' },
  v7: { year: 2025, text: 'Vom Sauerteig bis zum Holzofen: ein Tag in einer kleinen Dorfbäckerei.' },
  v8: { year: 2023, text: 'Zwei Freunde wandern entlang einer alten Grenze und finden mehr als den Weg.' },
  v9: { year: 2026, text: 'Ein Jahr auf einem Rangierbahnhof, zwischen Nachtschicht und Morgengrauen.' },
  v10: { year: 2026, text: 'Warum Wolken schweben, obwohl sie Tonnen von Wasser tragen.' },
  v11: { year: 2025, text: 'Tiefe, Salz und Strömung: das Meer in wenigen Zahlen erklärt.' },
  v12: { year: 2024, text: 'Wie aus Stein, Holz und Knochen die ersten Werkzeuge wurden.' },
};

/** Untertitelzeilen des Aufmachers je Kapitel (Anfang des Kapitels in Sekunden). */
export const captions = [
  { at: 0, text: 'Im Dezember wird es auf der Insel erst gegen neun Uhr hell.' },
  { at: 540, text: 'In dieser Nacht drückt der Wind das Wasser bis an die Deiche.' },
  { at: 1260, text: 'Am Morgen danach laufen die ersten Kutter wieder aus.' },
  { at: 2100, text: 'Draußen auf See arbeiten sie im Licht der Decksscheinwerfer.' },
  { at: 2760, text: 'Bis zum Frühjahr bleiben noch viele dunkle Wochen.' },
];
