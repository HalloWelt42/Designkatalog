// Musik: Alben, Titel, Wiedergabelisten, Warteschlange, Wellenform. Künstler und Alben erfunden.
const t = (title, secs) => ({ title, secs });

export const music = {
  title: 'Klangraum',
  albums: [
    { id: 'm1', title: 'Kalte Sterne', artist: 'Nordlicht Kollektiv', year: 2026, genre: 'Elektronisch',
      tracks: [t('Anflug', 214), t('Kalte Sterne', 251), t('Polarstation', 198), t('Tiefer Atem', 305), t('Rückkehr', 242), t('Morgengrau', 187)] },
    { id: 'm2', title: 'Hafenlichter', artist: 'Mira und die Möwen', year: 2025, genre: 'Pop',
      tracks: [t('Leinen los', 176), t('Hafenlichter', 203), t('Ebbe', 228), t('Salz auf der Haut', 194), t('Letzte Fähre', 261)] },
    { id: 'm3', title: 'Holz und Draht', artist: 'Trio Feldweg', year: 2024, genre: 'Akustik',
      tracks: [t('Feldweg', 165), t('Scheune', 211), t('Draht', 189), t('Holzweg', 233)] },
    { id: 'm4', title: 'Signal', artist: 'Kurzwelle', year: 2026, genre: 'Rock',
      tracks: [t('Rauschen', 145), t('Signal', 222), t('Antenne', 207), t('Funkstille', 268), t('Überreichweite', 312)] },
    { id: 'm5', title: 'Stille Räume', artist: 'Ensemble Echo', year: 2023, genre: 'Klassik',
      tracks: [t('Präludium', 342), t('Saal', 418), t('Nachhall', 377)] },
    { id: 'm6', title: 'Nachtbus', artist: 'Samuel Okoro', year: 2026, genre: 'Jazz',
      tracks: [t('Linie 4', 284), t('Haltestelle', 236), t('Nachtbus', 301), t('Endstation', 255)] },
  ],
  playlists: [
    { id: 'pl1', title: 'Konzentriert arbeiten', count: 48, hours: 3.2 },
    { id: 'pl2', title: 'Sonntagmorgen', count: 31, hours: 2.1 },
    { id: 'pl3', title: 'Laufen', count: 26, hours: 1.6 },
    { id: 'pl4', title: 'Neu diese Woche', count: 20, hours: 1.2 },
  ],
  nowPlaying: { album: 'm1', track: 1, position: 97 },
  queue: [{ album: 'm1', track: 2 }, { album: 'm6', track: 2 }, { album: 'm2', track: 1 }, { album: 'm4', track: 1 }],
};

/** Feste Wellenform (Balkenhöhen 0 bis 1) für einen Titel. */
export function waveform(seed, bars = 64) {
  let x = 0;
  for (const ch of String(seed)) x = (x * 31 + ch.charCodeAt(0)) % 997;
  return Array.from({ length: bars }, (_, i) => {
    const v = Math.abs(Math.sin((i + 1) * (x % 7 + 3) * 0.37) * Math.cos(i * 0.11 + x));
    return Math.round((0.25 + v * 0.75) * 100) / 100;
  });
}

export const formatTime = (secs) => `${Math.floor(secs / 60)}:${String(Math.round(secs % 60)).padStart(2, '0')}`;
