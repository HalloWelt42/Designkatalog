// Ergänzungen zu den gemeinsamen Beispielinhalten (social aus @designkatalog/demo-content): Kommentare, eigene
// Beiträge, Verläufe je Gespräch, Antworten und Schlagwörter. Alles erfunden und neutral.

/** Schlagwörter je Beitrag, damit der Trend-Filter etwas findet */
export const tagsByPost = {
  s1: ['#Nebelmorgen'],
  s2: ['#Raster'],
  s3: ['#Regentag'],
  s4: ['#Nebelmorgen'],
  s5: [],
  o1: ['#Raster'],
  o2: ['#Wochenmarkt'],
};

/** Eigene Beiträge des angemeldeten Kontos (p3) */
export const ownPosts = [
  { id: 'o1', author: 'p3', ago: 'gestern', text: 'Neue Rasterstufen ausprobiert: 4, 8, 12, 16, 24, 32. Mehr braucht es selten.', likes: 76, comments: 2, shares: 4 },
  { id: 'o2', author: 'p3', ago: 'vor 3 Tagen', text: 'Auf dem Wochenmarkt die Schilder abgezeichnet. Handschrift ist die schönste Schrift.', likes: 154, comments: 1, shares: 9 },
];

/** Bilder je Beitrag (Kennungen für bildFuer) */
export const mediaByPost = {
  s1: ['s1'],
  s4: ['s4-1', 's4-2', 's4-3'],
};

export const captions = {
  s1: 'Hafen im Morgennebel',
  's4-1': 'Altstadt: Tor',
  's4-2': 'Altstadt: Fenster',
  's4-3': 'Altstadt: Laternen',
};

/** Kommentare je Beitrag */
export const commentsByPost = {
  s1: [
    { id: 'c1', author: 'p4', text: 'Wunderbares Licht!', ago: 'vor 2 Min.' },
    { id: 'c2', author: 'p2', text: 'Wie früh warst du unterwegs?', ago: 'vor 1 Min.' },
  ],
  s2: [{ id: 'c3', author: 'p3', text: 'Unterschreibe ich sofort.', ago: 'vor 10 Min.' }],
  s3: [{ id: 'c4', author: 'p1', text: 'Läuft hier in Schleife.', ago: 'vor 40 Min.' }],
  s4: [{ id: 'c5', author: 'p5', text: 'Das zweite Bild ist mein Liebling.', ago: 'vor 1 Std.' }],
  s5: [{ id: 'c6', author: 'p2', text: 'Messnetz, aber mit eigener Prüfung.', ago: 'vor 3 Std.' }],
  o1: [{ id: 'c7', author: 'p2', text: 'Und 48 für große Abstände?', ago: 'gestern' }],
  o2: [{ id: 'c8', author: 'p1', text: 'Davon bitte mehr!', ago: 'vor 2 Tagen' }],
};

/** Verläufe je Gespräch (t1 nutzt die gemeinsamen Nachrichten) */
export const extraMessages = {
  t2: [
    { from: 'p2', text: 'Ich habe die Abstände im Entwurf angeglichen.', time: 'gestern' },
    { from: 'p3', text: 'Sieht viel ruhiger aus.', time: 'gestern' },
    { from: 'p2', text: 'Passt, danke dir!', time: 'gestern' },
  ],
  t3: [
    { from: 'p6', text: 'Das neue Stück ist fertig.', time: 'Mo' },
    { from: 'p6', text: 'Hörst du mal rein?', time: 'Mo' },
  ],
};

/** Antworten, die nach einer eigenen Nachricht eintreffen */
export const replies = {
  t1: 'Danke, schaue ich mir gleich an.',
  t2: 'Gern, bis morgen.',
  t3: 'Freut mich, dass es dir gefällt.',
};

/** Vorschläge zum Folgen */
export const suggestions = ['p5', 'p7', 'p8'];

/** Folgen einzelner Konten zu Beginn */
export const followingAtStart = ['p1', 'p2', 'p6'];

/** Zahlen anderer Profile */
export const profileStats = {
  p1: { posts: 312, followers: 2210, following: 188, bio: 'Schreibt über Häfen, Küsten und das Wetter dazwischen.' },
  p2: { posts: 958, followers: 4102, following: 240, bio: 'Baut Werkzeuge und erklärt sie so kurz wie möglich.' },
  p4: { posts: 1204, followers: 6870, following: 95, bio: 'Fotografiert Städte vor Sonnenaufgang.' },
  p5: { posts: 143, followers: 512, following: 301, bio: 'Misst Wetter, Wasser und Wind.' },
  p6: { posts: 220, followers: 1733, following: 410, bio: 'Macht Musik aus Regen, Holz und Draht.' },
  p7: { posts: 87, followers: 260, following: 122, bio: 'Entwirft kleine Spiele mit großen Regeln.' },
  p8: { posts: 41, followers: 190, following: 64, bio: 'Sitzt meistens im Leitstand.' },
};
