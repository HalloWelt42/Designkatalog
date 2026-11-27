// Ergänzungen zu social aus demo-content: Profile der übrigen Konten, ältere Beiträge, Kommentare, Gesprächsverläufe,
// Medienangaben und Vorschläge. Alles erfunden, im Ton der gemeinsamen Inhalte.

/** Kopfdaten der Profile außer dem eigenen (das steht in social.profile). */
export const profiles = {
  p1: { bio: 'Schreibt über Häfen, Wetter und kleine Dinge am Wegrand.', followers: 2310, following: 401, posts: 712 },
  p2: { bio: 'Baut Werkzeuge für Leute, die Werkzeuge bauen. Mag klare Raster.', followers: 5120, following: 188, posts: 1033 },
  p4: { bio: 'Fotografiert Städte, bevor sie aufwachen.', followers: 3876, following: 250, posts: 954 },
  p5: { bio: 'Misst Wolken, rechnet Regen und erklärt beides gern.', followers: 1490, following: 320, posts: 388 },
  p6: { bio: 'Komponiert für kleine Besetzungen und lange Abende.', followers: 2044, following: 515, posts: 299 },
  p7: { bio: 'Entwirft Brettspiele und testet sie an Freunden.', followers: 860, following: 290, posts: 174 },
  p8: { bio: 'Hält nachts die Anzeigen am Laufen. Tagsüber Rad.', followers: 412, following: 133, posts: 96 },
};

/** Farbton des Avatars je Konto (feste Zuordnung, damit eine Person überall gleich aussieht). */
export const avatarTone = { p1: 'cyan', p2: 'indigo', p3: 'rose', p4: 'amber', p5: 'emerald', p6: 'slate', p7: 'rose', p8: 'cyan' };

/** Ältere Beiträge: erscheinen im Verlauf erst nach "Ältere Beiträge laden", in Profilen sofort. */
export const olderPosts = [
  { id: 'o1', author: 'p3', ago: 'gestern', text: 'Neue Schriftprobe an der Wand. Drei Schnitte, eine Familie, viel Kaffee.', likes: 76, comments: 8, shares: 2, media: 'wide' },
  { id: 'o2', author: 'p7', ago: 'gestern', text: 'Erste Runde auf dem neuen Spielbrett. Die Würfel waren gnädig, die Regeln noch nicht.', likes: 133, comments: 12, shares: 4, media: 'gallery' },
  { id: 'o3', author: 'p3', ago: 'vor 2 Tagen', text: 'Abstände nachgemessen, Raster angepasst, jetzt sitzt die Seite.', likes: 58, comments: 5, shares: 1 },
  { id: 'o4', author: 'p8', ago: 'vor 2 Tagen', text: 'Nachtschicht ruhig. Alle Anzeigen grün, die Thermoskanne halb voll.', likes: 41, comments: 3, shares: 0 },
  { id: 'o5', author: 'p1', ago: 'vor 3 Tagen', text: 'Wochenmarkt am Samstag: Äpfel, Käse und ein langes Gespräch über Möwen.', likes: 97, comments: 11, shares: 5, media: 'wide' },
  { id: 'o6', author: 'p6', ago: 'vor 4 Tagen', text: 'Probeaufnahme aus dem Keller. Klingt noch sehr nach Keller.', likes: 64, comments: 6, shares: 2, media: 'audio' },
];

/** Angaben zu Medien je Beitrag: Bildunterschriften, Titel und Länge der Tonstücke. */
export const media = {
  s1: { captions: ['Hafen im Nebel'] },
  s3: { title: 'Regentag', secs: 240 },
  s4: { captions: ['Gasse am Markt', 'Brücke im Dunst', 'Turm vor Sonnenaufgang'] },
  o1: { captions: ['Schriftprobe an der Wand'] },
  o2: { captions: ['Spielbrett', 'Würfelrunde', 'Kartenstapel'] },
  o5: { captions: ['Marktstand am Samstag'] },
  o6: { title: 'Kellerprobe', secs: 95 },
};

/** Letzte Kommentare je Beitrag (die Zahl am Beitrag zählt auch ältere, nicht gezeigte). */
export const comments = {
  s1: [
    { who: 'p4', text: 'Das Licht! Welche Uhrzeit war das?', ago: 'vor 3 Min.' },
    { who: 'p1', text: 'Kurz nach sechs, bevor der Nebel aufriss.', ago: 'vor 2 Min.' },
  ],
  s2: [
    { who: 'p3', text: 'Achterschritte retten mir jede Woche den Tag.', ago: 'vor 12 Min.' },
    { who: 'p7', text: 'Gilt auch für Spielbretter, übrigens.', ago: 'vor 6 Min.' },
  ],
  s3: [{ who: 'p1', text: 'Läuft hier gerade in Dauerschleife.', ago: 'vor 40 Min.' }],
  s4: [
    { who: 'p2', text: 'Das zweite Bild hängt bald bei mir im Flur.', ago: 'vor 1 Std.' },
    { who: 'p5', text: 'Die Luftfeuchte sieht man förmlich.', ago: 'vor 50 Min.' },
  ],
  s5: [{ who: 'p8', text: 'Eigene Station, aber nur weil sie eh auf dem Dach steht.', ago: 'vor 3 Std.' }],
  o1: [{ who: 'p2', text: 'Der mittlere Schnitt gefällt mir am besten.', ago: 'gestern' }],
};

/** Beiträge zu den Trends aus social.trends. */
export const trendPosts = {
  '#Nebelmorgen': ['s1', 's4'],
  '#Raster': ['s2', 'o3'],
  '#Wochenmarkt': ['o5'],
  '#Regentag': ['s3'],
};

/** Wem das eigene Konto anfangs folgt und welche Beiträge ihm schon gefallen. */
export const initialFollowing = ['p1', 'p2', 'p4', 'p6'];
export const initialLiked = ['s2'];

/** Vorschläge zum Folgen. */
export const suggestions = ['p7', 'p5', 'p8'];

/** Was andere Konten mögen (Reiter "Gefällt mir" im Profil). */
export const likedBy = {
  p1: ['s4', 's3'],
  p2: ['s1', 'o1'],
  p4: ['s1', 's2'],
  p5: ['s4'],
  p6: ['s4', 's1'],
  p7: ['s2', 'o1'],
  p8: [],
};

/** Gesprächsverläufe zu social.threads (t1 kommt aus social.messages). */
export const threadMessages = {
  t2: [
    { from: 'p3', text: 'Kannst du dir das Raster morgen früh ansehen?', time: '16:40' },
    { from: 'p2', text: 'Klar, schick mir den Stand.', time: '16:52' },
    { from: 'p3', text: 'Liegt im Ordner, Fassung drei.', time: '16:53' },
    { from: 'p2', text: 'Passt, danke dir!', time: '17:05' },
  ],
  t3: [
    { from: 'p6', text: 'Das Regenstück ist fertig.', time: '20:14' },
    { from: 'p6', text: 'Hörst du mal rein?', time: '20:15' },
  ],
};

/** Tag über dem Verlauf je Gespräch. */
export const threadDay = { t1: 'Heute', t2: 'Gestern', t3: 'Montag' };

/** Kurze Antworten, die nach einer eigenen Nachricht eintreffen. */
export const replies = {
  p1: 'Danke, schau ich mir gleich an.',
  p2: 'Alles klar, ich melde mich.',
  p6: 'Freut mich! Sag Bescheid, wie es klingt.',
};
export const fallbackReply = 'Danke dir, bis später!';

/** Ältere, schon gelesene Mitteilungen unter denen aus social.notifications. */
export const olderNotifications = [
  { kind: 'like', who: 'p1', text: 'und 12 weiteren gefällt dein Beitrag', ago: 'gestern' },
  { kind: 'follow', who: 'p7', text: 'folgt dir jetzt', ago: 'vor 2 Tagen' },
  { kind: 'comment', who: 'p2', text: 'hat kommentiert: "Der mittlere Schnitt gefällt mir am besten."', ago: 'vor 2 Tagen' },
];

/** Anzahl ungelesener Mitteilungen aus social.notifications (die ersten n). */
export const unreadNotifications = 3;

/** Stimmen einer Umfrage insgesamt, aus denen sich die Anteile in social.posts ergeben. */
export const pollVotes = 412;
export const pollEnds = 'Läuft noch 2 Tage';

/** Suchvorschläge auf der Suchseite. */
export const searchExamples = ['Nebel', 'Raster', 'Lena', 'Musik'];

/** Längen der Eingaben. */
export const limits = { post: 280, comment: 200, message: 500, bio: 160 };
