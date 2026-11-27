// Video: Mediathek mit Reihen, Abspielseite, Kapitel, Weiterschauen. Titel erfunden.
export const video = {
  title: 'Leinwand',
  featured: { id: 'v1', title: 'Die Küste im Winter', kind: 'Dokumentation', year: 2026, minutes: 52, age: 0,
    text: 'Eine Reise entlang der Nordsee in den dunkelsten Wochen des Jahres, von den Inseln bis zu den Häfen.' },
  rows: [
    { title: 'Weiterschauen', items: [
      { id: 'v2', title: 'Werkstattgeschichten', kind: 'Reihe', episode: 'Folge 4', minutes: 28, progress: 62 },
      { id: 'v3', title: 'Unter dem Eis', kind: 'Dokumentation', minutes: 45, progress: 18 },
      { id: 'v4', title: 'Die letzte Station', kind: 'Spielfilm', minutes: 104, progress: 81 },
    ] },
    { title: 'Neu', items: [
      { id: 'v5', title: 'Sternenstaub', kind: 'Wissen', minutes: 30 },
      { id: 'v6', title: 'Kleine Stadt, große Bühne', kind: 'Reihe', episode: 'Staffel 2', minutes: 42 },
      { id: 'v7', title: 'Brot und Feuer', kind: 'Kochen', minutes: 25 },
      { id: 'v8', title: 'Grenzgänger', kind: 'Spielfilm', minutes: 97 },
      { id: 'v9', title: 'Zwischen den Gleisen', kind: 'Dokumentation', minutes: 58 },
    ] },
    { title: 'Wissen', items: [
      { id: 'v10', title: 'Wie Wolken entstehen', kind: 'Wissen', minutes: 14 },
      { id: 'v11', title: 'Das Meer in Zahlen', kind: 'Wissen', minutes: 22 },
      { id: 'v12', title: 'Werkzeuge der Steinzeit', kind: 'Wissen', minutes: 19 },
    ] },
  ],
  chapters: [
    { at: 0, title: 'Anfang auf der Insel' },
    { at: 540, title: 'Sturmnacht' },
    { at: 1260, title: 'Der Hafen erwacht' },
    { at: 2100, title: 'Fischer bei Nacht' },
    { at: 2760, title: 'Ausblick' },
  ],
  player: { position: 1388, duration: 3120, quality: '1080p', subtitles: 'Deutsch' },
};
