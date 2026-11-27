// Sozial: Verlauf, Profil, Nachrichten, Mitteilungen. Alle Konten erfunden.
export const social = {
  title: 'Treffpunkt',
  me: 'p3',
  profile: { id: 'p3', bio: 'Gestaltet Oberflächen, sammelt Schriften, mag lange Spaziergänge.', followers: 1284, following: 312, posts: 486 },
  posts: [
    { id: 's1', author: 'p1', ago: 'vor 4 Min.', text: 'Heute früh im Nebel am Hafen. Die Kräne sahen aus wie Riesen, die schlafen.', likes: 128, comments: 14, shares: 6, media: 'wide' },
    { id: 's2', author: 'p2', ago: 'vor 18 Min.', text: 'Kleiner Tipp: Abstände immer in festen Stufen, dann passt am Ende alles zusammen.', likes: 342, comments: 41, shares: 57 },
    { id: 's3', author: 'p6', ago: 'vor 1 Std.', text: 'Neues Stück fertig. Vier Minuten, drei Instrumente, ein Regentag.', likes: 89, comments: 9, shares: 3, media: 'audio' },
    { id: 's4', author: 'p4', ago: 'vor 2 Std.', text: 'Drei Bilder aus der Altstadt, alle vor Sonnenaufgang.', likes: 512, comments: 33, shares: 21, media: 'gallery' },
    { id: 's5', author: 'p5', ago: 'vor 5 Std.', text: 'Frage in die Runde: Welche Quelle nutzt ihr für Wetterdaten mit hoher Auflösung?', likes: 41, comments: 27, shares: 2, poll: [['Messnetz', 46], ['Satellit', 31], ['Eigene Station', 23]] },
  ],
  trends: [['#Nebelmorgen', 1820], ['#Raster', 940], ['#Wochenmarkt', 611], ['#Regentag', 433]],
  threads: [
    { id: 't1', with: 'p1', unread: 2, last: 'Schickst du mir die Fassung von gestern?', ago: '09:12' },
    { id: 't2', with: 'p2', unread: 0, last: 'Passt, danke dir!', ago: 'gestern' },
    { id: 't3', with: 'p6', unread: 1, last: 'Hörst du mal rein?', ago: 'Mo' },
  ],
  messages: [
    { from: 'p1', text: 'Hast du die neuen Farben schon gesehen?', time: '09:02' },
    { from: 'p3', text: 'Ja, der Akzent ist viel ruhiger geworden.', time: '09:05' },
    { from: 'p1', text: 'Schickst du mir die Fassung von gestern?', time: '09:12' },
  ],
  notifications: [
    { kind: 'like', who: 'p2', text: 'gefällt dein Beitrag', ago: 'vor 3 Min.' },
    { kind: 'follow', who: 'p5', text: 'folgt dir jetzt', ago: 'vor 20 Min.' },
    { kind: 'comment', who: 'p4', text: 'hat kommentiert: "Wunderbares Licht!"', ago: 'vor 1 Std.' },
    { kind: 'mention', who: 'p6', text: 'hat dich erwähnt', ago: 'gestern' },
  ],
};
