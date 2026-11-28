// Ergänzungen zu den gemeinsamen Beispielinhalten (social aus @designkatalog/demo-content): Schlagwörter, Bilder,
// Kommentare, Gesprächsverläufe, Antworten und Profilangaben. Alles erfunden und neutral, keine echten Personen.

/** Schlagwörter je Beitrag; neue Beiträge nehmen ihre Schlagwörter aus dem Text */
export const tagsByPost = {
  s1: ['#Nebelmorgen'],
  s2: ['#Raster'],
  s3: ['#Regentag'],
  s4: ['#Nebelmorgen'],
  s5: [],
  o1: ['#Raster'],
  o2: ['#Wochenmarkt'],
};

/** Eigene ältere Beiträge des angemeldeten Kontos */
export const ownPosts = [
  { id: 'o1', author: 'p3', ago: 'gestern', text: 'Abstände heute auf fünf Stufen gekürzt: 4, 8, 12, 16, 24. Der Entwurf wirkt sofort ruhiger.', likes: 76, comments: 1, shares: 4 },
  { id: 'o2', author: 'p3', ago: 'vor 3 Tagen', text: 'Auf dem Wochenmarkt die Preisschilder abgezeichnet. Kreide auf Schiefer ist eine sehr ehrliche Schrift.', likes: 154, comments: 0, shares: 9 },
];

/** Bilder je Beitrag (Kennungen für bildFuer) mit Bildunterschrift */
export const mediaByPost = {
  s1: [{ id: 's1', caption: 'Hafen im Morgennebel' }],
  s4: [
    { id: 's4-1', caption: 'Altstadt: das alte Tor' },
    { id: 's4-2', caption: 'Altstadt: Fenster mit Feuerschein' },
    { id: 's4-3', caption: 'Altstadt: Laternen vor Sonnenaufgang' },
  ],
};

/** Tonstück im Beitrag s3: Länge in Sekunden (die Aufnahme selbst kommt aus tonFuer) */
export const audioByPost = { s3: { title: 'Regentag', length: 238 } };

/** Kommentare je Beitrag */
export const commentsByPost = {
  s1: [
    { id: 'c1', author: 'p4', text: 'Wunderbares Licht! Welche Uhrzeit war das?', ago: 'vor 2 Min.' },
    { id: 'c2', author: 'p1', text: 'Kurz nach sieben, danach war der Nebel weg.', ago: 'vor 1 Min.' },
  ],
  s2: [{ id: 'c3', author: 'p3', text: 'Bei mir sind es inzwischen fünf Stufen. Mehr brauche ich selten.', ago: 'vor 10 Min.' }],
  s4: [{ id: 'c4', author: 'p6', text: 'Das Fenster mit dem Feuer ist mein Liebling.', ago: 'vor 1 Std.' }],
  o1: [{ id: 'c5', author: 'p2', text: 'Gleich übernommen, danke.', ago: 'gestern' }],
};

/** Wem das eigene Konto zu Beginn folgt */
export const followingAtStart = ['p1', 'p2', 'p6'];

/** Angaben zu den anderen Konten (das eigene steht in social.profile) */
export const profiles = {
  p1: { bio: 'Schreibt über Küsten, Häfen und das Wetter dazwischen.', followers: 2310, following: 188, posts: 702, since: 'März 2021' },
  p2: { bio: 'Baut Werkzeuge, die niemand bemerkt, solange sie laufen.', followers: 4120, following: 96, posts: 1290, since: 'Januar 2020' },
  p4: { bio: 'Fotografiert Städte, bevor sie aufwachen.', followers: 8840, following: 402, posts: 1533, since: 'Mai 2019' },
  p5: { bio: 'Misst Wolken, Wind und Regen, am liebsten selbst.', followers: 960, following: 241, posts: 214, since: 'August 2023' },
  p6: { bio: 'Schreibt kurze Stücke für lange Abende.', followers: 3075, following: 530, posts: 388, since: 'Oktober 2022' },
};
export const ownSince = 'Juni 2022';

/** Gespräche über das gemeinsame Gespräch t1 hinaus */
export const extraMessages = {
  t2: [
    { from: 'p3', text: 'Die Abstände sind jetzt in der Datei, schau gern mal drüber.', time: 'gestern' },
    { from: 'p2', text: 'Passt, danke dir!', time: 'gestern' },
  ],
  t3: [
    { from: 'p6', text: 'Ich habe ein neues Stück fertig.', time: 'Mo' },
    { from: 'p6', text: 'Hörst du mal rein?', time: 'Mo' },
  ],
};

/** Antwort der Gegenseite, wenn man ihr schreibt */
export const replies = {
  t1: 'Danke, kommt an. Ich melde mich heute Nachmittag.',
  t2: 'Gern, sag Bescheid, wenn noch etwas fehlt.',
  t3: 'Freut mich, dass es dir gefällt!',
};
export const defaultReply = 'Danke für die Nachricht, ich antworte später ausführlich.';

/** Arten der Mitteilungen mit Symbol und Wort für den Filter */
export const notificationKinds = {
  like: { label: 'Gefällt', icon: 'heart' },
  follow: { label: 'Folgt', icon: 'user-plus' },
  comment: { label: 'Kommentare', icon: 'comment' },
  mention: { label: 'Erwähnungen', icon: 'at' },
};

/** Ziel einer Mitteilung: Beitrag (start mit id) oder Profil */
export const notificationTargets = {
  like: { page: 'start', id: 's2' },
  follow: { page: 'profil' },
  comment: { page: 'start', id: 's4' },
  mention: { page: 'start', id: 's3' },
};

/** Höchstlänge eines Beitrags */
export const MAX_LENGTH = 280;
