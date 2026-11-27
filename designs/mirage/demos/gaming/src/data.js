// Ergänzungen zu den gemeinsamen Spiele-Inhalten: Beschreibungen, letzte Sitzung, weitere Erfolge,
// Ranglisten je Zeitraum und je Spiel. Alles erfunden und neutral.
import { gaming, people, personById, seeded } from '@designkatalog/demo-content';

export const player = { ...gaming.player, person: people.find((p) => p.handle === gaming.player.name) };

/** Zusätze je Spiel: Kurzbeschreibung, Kapitelstand, Tage seit der letzten Sitzung. */
const extras = {
  g1: { text: 'Mit einem kleinen Segelboot zwischen versunkenen Inseln unterwegs. Leuchttürme entzünden, Karten zeichnen, dem Wetter ausweichen.', chapter: 'Kapitel 7 von 9', daysAgo: 0 },
  g2: { text: 'Eine Stadt aus Laternen und Werkstätten wächst Straße um Straße. Wer gut plant, bringt Licht in jedes Viertel.', chapter: 'Viertel 4 von 10', daysAgo: 1 },
  g3: { text: 'Nächtliche Rennen durch nasse Straßen und leere Tunnel. Kurze Runden, saubere Linien, knappe Zieleinläufe.', chapter: 'Liga Gold', daysAgo: 3 },
  g4: { text: 'Sieben Uhren, sieben Stockwerke, ein Turm voller Zahnräder. Jedes Rätsel stellt die Zeit ein Stück weiter.', chapter: 'Abgeschlossen', daysAgo: 12 },
  g5: { text: 'Ein Wald aus rostigen Bäumen und alten Maschinen. Eine Geschichte über zwei Geschwister, die ihr Dorf suchen.', chapter: 'Kapitel 2 von 8', daysAgo: 5 },
  g6: { text: 'Briefe austragen in einer Stadt aus Pixeln. Jeder Brief erzählt ein bisschen über die Leute, die dort wohnen.', chapter: 'Woche 1', daysAgo: 20 },
  g7: { text: 'Zwei Raumstationen, ein Gürtel aus Trümmern und viele Züge zum Nachdenken. Rundenbasiert für zwei.', chapter: 'Saison 3', daysAgo: 2 },
  g8: { text: 'Auf einer Welle reiten, Hindernissen ausweichen, den Takt halten. Kurz, schnell und gern zu viert.', chapter: 'Welt 1', daysAgo: 30 },
};

export const games = gaming.games.map((game) => ({ ...game, ...extras[game.id] }));
export const gameById = (id) => games.find((game) => game.id === id);
export const genres = [...new Set(games.map((game) => game.genre))].sort((a, b) => a.localeCompare(b, 'de'));

/** Das Spiel für "Weiterspielen": zuletzt gespielt und noch nicht abgeschlossen. */
export const continueGame = [...games].filter((g) => g.progress < 100).sort((a, b) => a.daysAgo - b.daysAgo)[0];

export const sortOptions = [
  { value: 'recent', label: 'Zuletzt gespielt' },
  { value: 'title', label: 'Name' },
  { value: 'rating', label: 'Bewertung' },
  { value: 'hours', label: 'Spielzeit' },
  { value: 'progress', label: 'Fortschritt' },
];

const sorters = {
  recent: (a, b) => a.daysAgo - b.daysAgo,
  title: (a, b) => a.title.localeCompare(b.title, 'de'),
  rating: (a, b) => b.rating - a.rating,
  hours: (a, b) => b.hours - a.hours,
  progress: (a, b) => b.progress - a.progress,
};
export const sortGames = (list, key) => [...list].sort(sorters[key] ?? sorters.recent);

/** "heute", "gestern", "vor 3 Tagen" */
export const lastPlayedLabel = (daysAgo) => (daysAgo === 0 ? 'heute' : daysAgo === 1 ? 'gestern' : `vor ${daysAgo} Tagen`);

// Weitere Erfolge zu den vier gemeinsamen
const moreAchievements = [
  { id: 'a5', game: 'g1', title: 'Sturmfest', text: 'Einen Sturm auf offener See überstanden', rarity: 28.4, done: true },
  { id: 'a6', game: 'g1', title: 'Muschelsammlerin', text: 'Hundert Muscheln gesammelt', rarity: 41.0, done: true },
  { id: 'a7', game: 'g1', title: 'Kartografin', text: 'Alle Inseln auf der Karte eingetragen', rarity: 7.9, done: false },
  { id: 'a8', game: 'g1', title: 'Stille Fahrt', text: 'Eine Stunde nur unter Segel gefahren', rarity: 4.6, done: false },
  { id: 'a9', game: 'g2', title: 'Werkstattmeisterin', text: 'Zehn Werkstätten gleichzeitig betrieben', rarity: 22.3, done: true },
  { id: 'a10', game: 'g2', title: 'Lichtermeer', text: 'Alle zehn Viertel beleuchtet', rarity: 2.8, done: false },
  { id: 'a11', game: 'g2', title: 'Ohne Stau', text: 'Einen Markttag ohne Engpass geschafft', rarity: 9.5, done: false },
  { id: 'a12', game: 'g3', title: 'Saubere Linie', text: 'Eine Runde ohne Berührung gefahren', rarity: 18.2, done: true },
  { id: 'a13', game: 'g3', title: 'Tunnelblick', text: 'Alle Tunnelstrecken gewonnen', rarity: 6.1, done: true },
  { id: 'a14', game: 'g3', title: 'Fotofinish', text: 'Mit weniger als 0,1 s Vorsprung gewonnen', rarity: 3.4, done: false },
  { id: 'a15', game: 'g4', title: 'Uhrmacherin', text: 'Alle sieben Uhren gestellt', rarity: 11.7, done: true },
  { id: 'a16', game: 'g4', title: 'Ohne Hinweis', text: 'Den Turm ohne Tipp gelöst', rarity: 1.9, done: true },
  { id: 'a17', game: 'g5', title: 'Erste Spur', text: 'Den Waldrand hinter sich gelassen', rarity: 71.2, done: true },
  { id: 'a18', game: 'g5', title: 'Rostfrei', text: 'Alle Maschinen im ersten Gebiet repariert', rarity: 15.8, done: false },
  { id: 'a19', game: 'g6', title: 'Pünktlich', text: 'Zehn Briefe ohne Verspätung zugestellt', rarity: 38.0, done: true },
  { id: 'a20', game: 'g6', title: 'Stadtkenntnis', text: 'Jede Straße einmal befahren', rarity: 12.4, done: false },
  { id: 'a21', game: 'g7', title: 'Gegenzug', text: 'Eine Partie nach Rückstand gewonnen', rarity: 19.6, done: true },
  { id: 'a22', game: 'g7', title: 'Trümmerfeld', text: 'Zwanzig Trümmer in einer Runde gebunden', rarity: 5.2, done: false },
  { id: 'a23', game: 'g8', title: 'Im Takt', text: 'Eine Welle ohne Fehler beendet', rarity: 33.3, done: true },
  { id: 'a24', game: 'g8', title: 'Brandung', text: 'Alle Wellen der ersten Welt gemeistert', rarity: 8.8, done: false },
];

export const achievements = [...gaming.achievements, ...moreAchievements];
export const achievementsFor = (gameId) => achievements.filter((a) => a.game === gameId);

/** Seltenheit in Worten: unter 5 % sehr selten, unter 15 % selten, unter 40 % gelegentlich, sonst häufig. */
export function rarityLabel(rarity) {
  if (rarity < 5) return { text: 'Sehr selten', tone: 'gold' };
  if (rarity < 15) return { text: 'Selten', tone: 'violet' };
  if (rarity < 40) return { text: 'Gelegentlich', tone: 'cyan' };
  return { text: 'Häufig', tone: 'gray' };
}

/** Zuletzt erreicht: je zuletzt gespieltem Spiel der seltenste erreichte Erfolg, vier Spiele. */
export const recentAchievements = [...games]
  .sort((a, b) => a.daysAgo - b.daysAgo)
  .map((game) => achievements.filter((a) => a.game === game.id && a.done).sort((a, b) => a.rarity - b.rarity)[0])
  .filter(Boolean)
  .slice(0, 4);

// Ranglisten: "gesamt" sind die gemeinsamen Inhalte, Woche und Monat eigene Stände
export const periods = [
  { value: 'woche', label: 'Woche' },
  { value: 'monat', label: 'Monat' },
  { value: 'gesamt', label: 'Gesamt' },
];

const boards = {
  woche: [
    { rank: 1, name: 'ida.k', score: 6240, delta: 3 },
    { rank: 2, name: 'polarlicht', score: 6010, delta: 3 },
    { rank: 3, name: 'nachtfalke', score: 5875, delta: -2 },
    { rank: 4, name: 'kometenjäger', score: 5420, delta: -1 },
    { rank: 5, name: 'jweber', score: 5105, delta: -3 },
  ],
  monat: [
    { rank: 1, name: 'nachtfalke', score: 24880, delta: 0 },
    { rank: 2, name: 'kometenjäger', score: 23960, delta: 1 },
    { rank: 3, name: 'ida.k', score: 23415, delta: 2 },
    { rank: 4, name: 'polarlicht', score: 21330, delta: -2 },
    { rank: 5, name: 'jweber', score: 20190, delta: -1 },
  ],
  gesamt: gaming.leaderboard,
};
export const leaderboard = (period) => boards[period] ?? boards.gesamt;

/** Rangliste eines Spiels: aus der Gesamtliste mit festem Zufall je Spiel abgeleitet. */
export function leaderboardFor(gameId, period = 'gesamt') {
  const rnd = seeded(`${gameId}-${period}`);
  const scaled = leaderboard(period).map((entry) => ({ ...entry, score: Math.round((entry.score * (0.35 + rnd() * 0.3)) / 10) * 10 }));
  return scaled
    .sort((a, b) => b.score - a.score)
    .map((entry, i) => ({ ...entry, rank: i + 1, delta: Math.round(rnd() * 6) - 3 }));
}

/** Konto zum Namen in der Rangliste (für Avatar und Klarnamen), sonst nur der Name. */
export const accountByHandle = (handle) => people.find((p) => p.handle === handle) ?? { name: handle, handle };

// Freunde: gemeinsame Einträge plus zwei weitere; game nennt das Spiel, das sie gerade oder zuletzt spielen
const moreFriends = [
  { id: 'p1', status: 'online', activity: 'spielt Glasmeer' },
  { id: 'p3', status: 'offline', activity: 'vor 3 Tagen' },
];
const friendGames = { p2: 'g2', p6: 'g7', p4: 'g1', p5: 'g4', p1: 'g1', p3: 'g6' };
const statusOrder = { online: 0, abwesend: 1, offline: 2 };

export const friends = [...gaming.friends, ...moreFriends]
  .map((friend) => ({ ...friend, person: personById(friend.id), game: friendGames[friend.id] }))
  .sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

export const friendsPlaying = (gameId) => friends.filter((f) => f.game === gameId);

/** Avatar-Farbe je Person, fest und unterscheidbar. */
const tones = ['indigo', 'emerald', 'cyan', 'amber', 'rose', 'slate'];
export const toneFor = (key) => tones[Math.floor(seeded(key)() * tones.length)];

/** 98420 -> "98.420" */
export const formatScore = (n) => n.toLocaleString('de-DE');

/** Sekunden als 00:12:05 */
export const formatClock = (secs) =>
  [Math.floor(secs / 3600), Math.floor((secs % 3600) / 60), secs % 60].map((n) => String(n).padStart(2, '0')).join(':');
