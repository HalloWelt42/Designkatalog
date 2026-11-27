// Spiele: Bibliothek, Spielseite, Ranglisten, Erfolge, Freunde. Spiele erfunden.
export const gaming = {
  title: 'Spielhalle',
  player: { name: 'ida.k', level: 42, xp: 68, hours: 1312 },
  games: [
    { id: 'g1', title: 'Glasmeer', genre: 'Erkundung', rating: 4.7, hours: 86, progress: 74, players: '1', tags: ['Ruhig', 'Rätsel'] },
    { id: 'g2', title: 'Funkenstadt', genre: 'Aufbau', rating: 4.5, hours: 212, progress: 40, players: '1-4', tags: ['Strategie'] },
    { id: 'g3', title: 'Nachtläufer', genre: 'Rennen', rating: 4.2, hours: 34, progress: 92, players: '1-8', tags: ['Schnell'] },
    { id: 'g4', title: 'Turm der sieben Uhren', genre: 'Rätsel', rating: 4.8, hours: 19, progress: 100, players: '1', tags: ['Rätsel'] },
    { id: 'g5', title: 'Eisenwald', genre: 'Abenteuer', rating: 4.4, hours: 58, progress: 23, players: '1-2', tags: ['Geschichte'] },
    { id: 'g6', title: 'Pixelpost', genre: 'Gemütlich', rating: 4.1, hours: 11, progress: 12, players: '1', tags: ['Ruhig'] },
    { id: 'g7', title: 'Orbitale', genre: 'Taktik', rating: 4.6, hours: 140, progress: 61, players: '2', tags: ['Strategie'] },
    { id: 'g8', title: 'Wellenbrecher', genre: 'Geschick', rating: 3.9, hours: 7, progress: 8, players: '1-4', tags: ['Schnell'] },
  ],
  achievements: [
    { id: 'a1', game: 'g1', title: 'Leuchtturmwärter', text: 'Alle Leuchttürme entzündet', rarity: 3.2, done: true },
    { id: 'a2', game: 'g1', title: 'Tiefseeblick', text: 'Den Grund des Meeres erreicht', rarity: 12.5, done: true },
    { id: 'a3', game: 'g1', title: 'Ohne Kompass', text: 'Ein Kapitel ohne Karte beendet', rarity: 1.1, done: false },
    { id: 'a4', game: 'g2', title: 'Erste Laterne', text: 'Das erste Viertel beleuchtet', rarity: 64.0, done: true },
  ],
  leaderboard: [
    { rank: 1, name: 'nachtfalke', score: 98420, delta: 0 },
    { rank: 2, name: 'ida.k', score: 97110, delta: 2 },
    { rank: 3, name: 'kometenjäger', score: 95300, delta: -1 },
    { rank: 4, name: 'jweber', score: 91280, delta: 1 },
    { rank: 5, name: 'polarlicht', score: 88745, delta: -2 },
  ],
  friends: [
    { id: 'p2', status: 'online', activity: 'spielt Funkenstadt' },
    { id: 'p6', status: 'online', activity: 'im Menü' },
    { id: 'p4', status: 'abwesend', activity: 'vor 12 Minuten' },
    { id: 'p5', status: 'offline', activity: 'gestern' },
  ],
};
