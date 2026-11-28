// Echte Bilder für die Demos: eigene KI-Bilder aus ImageVault, vom Nutzer freigegeben (HELF-290), einmal zentral abgelegt
// in tools/demo-content/bilder/ und beim Bau nach _site/bilder/ kopiert. Jede Demo verweist dorthin, keine Demo hat eine
// eigene Kopie. Welches Bild wozu passt, steht im Bildplan: nach Bedeutung des Inhalts, je Design mit eigenen Titelbildern.

import verzeichnis from '../bilder/verzeichnis.json';

export const BILDER = verzeichnis.bilder;
const nachDatei = new Map(BILDER.map((b) => [b.datei, b]));

/**
 * Adresse eines Bildes. Demos liegen unter designs/<design>/<demo>/, die Bilder unter bilder/ der Katalog-Wurzel;
 * im Entwicklungsserver liefert das Vite-Plugin des Werkzeugpakets dieselbe Adresse aus.
 */
export function bildUrl(datei) {
  return new URL(`../../../bilder/${datei}`, document.baseURI).href;
}

// Bildpunkt, der beim Beschneiden (object-fit: cover) sichtbar bleiben soll, als object-position. Nur für Bilder, deren
// Mitte nicht das Wesentliche zeigt, etwa Hochformate, die in breite Flächen gesetzt werden. Ohne Eintrag gilt die Mitte.
const FOKUS = {
  'natur-45826123.webp': '50% 27%', // Eissee: Baumreihe und Sonne über dem Nebel
};

/** Angaben eines Bildes (Maße, Beschreibung als Alternativtext, Thema, Farben, Bildpunkt fürs Beschneiden). */
export function bild(datei) {
  const angaben = nachDatei.get(datei);
  return angaben ? { ...angaben, fokus: FOKUS[datei] ?? 'center' } : null;
}

// Inhalt (Kennung aus den Beispielinhalten) -> Bild. Gewählt nach dem, was der Inhalt erzählt.
const PLAN = {
  // Blog
  b1: 'innenarchitektur-4876b8a8.webp', // Leise Oberflächen: ruhiger Raum in Blau
  b2: 'urban-landscape-eab2bbf6.webp', // Das Raster im Kopf: Stadt von oben
  b3: 'architektur-650f0e44.webp', // Eine Schrift wählen: Bibliothek
  b4: 'geschichte-1d94c0ab.webp', // Werkzeuge aufräumen: Schmiede
  b5: 'natur-5f80bb3d.webp', // Dunkel ist nicht invertiert: Park in der Dämmerung
  b6: 'essen-58ee792b.webp', // Langsam laden: Kaffee am Regenfenster
  // Nachrichten
  n1: 'natur-45826123.webp', // Seen erwärmen sich
  n2: 'natur-5241421a.webp', // Brücke
  n3: 'geschichte-1d94c0ab.webp', // Handwerk
  n4: 'architektur-2ea1ca61.webp', // Stadttheater
  n5: 'natur-93eebf5a.webp', // Heimverein: Rasen im Morgennebel
  n6: 'urban-landscape-eab2bbf6.webp', // Radwegenetz
  n7: 'natur-d088ee71.webp', // Zugvögel: weite Winterlandschaft
  n8: 'essen-60c8d0e0.webp', // Wochenmarkt: Orangen
  n9: 'architektur-650f0e44.webp', // Stadtbibliothek
  n10: 'natur-497ece74.webp', // Eilmeldung Sturm
  // Spiele
  g1: 'natur-477e59b5.webp', // Glasmeer: unter Wasser
  g2: 'technologie-ebee9037.webp', // Funkenstadt: Stadt der Zukunft
  g3: 'urban-49958270.webp', // Nachtläufer: nasse Neonstraße
  g4: 'kunst-0f571b68.webp', // Turm der sieben Uhren: Uhrwerk-Vogel
  g5: 'natur-b1a8f20c.webp', // Eisenwald: Wald bei Nacht
  g6: 'tiere-8969b381.webp', // Pixelpost: gemütlich
  g7: 'wissenschaft-e757fd77.webp', // Orbitale: Raumschiff am Ringplaneten
  g8: 'natur-0ebfa1f3.webp', // Wellenbrecher: klares Wasser
  // Musik
  m1: 'musik-ff2c4272.webp', // Kalte Sterne: Schallplatte mit Neonwellen
  m2: 'reisen-09575db3.webp', // Hafenlichter: Küste
  m3: 'kunst-35da490a.webp', // Holz und Draht: Gitarre
  m4: 'musik-637e4121.webp', // Signal: Mischpult mit VU-Metern
  m5: 'architektur-1c991c31.webp', // Stille Räume: Bibliothek mit Kamin
  m6: 'fahrzeuge-f3db7c82.webp', // Nachtbus: Lastwagen in der Schneenacht
  pl1: 'technologie-cf9977ee.webp', // Konzentriert arbeiten
  pl2: 'essen-180cb338.webp', // Sonntagmorgen
  pl3: 'natur-fb0e3012.webp', // Laufen: Waldweg im Herbst
  pl4: 'musik-fa31fc06.webp', // Neu diese Woche: Bühne
  // Video
  v1: 'natur-45826123.webp', // Die Küste im Winter
  v2: 'geschichte-1d94c0ab.webp', // Werkstattgeschichten
  v3: 'natur-477e59b5.webp', // Unter dem Eis
  v4: 'fahrzeuge-f3db7c82.webp', // Die letzte Station
  v5: 'wissenschaft-295ba629.webp', // Sternenstaub
  v6: 'architektur-2ea1ca61.webp', // Kleine Stadt, große Bühne
  v7: 'essen-678c5458.webp', // Brot und Feuer
  v8: 'natur-f1fc6715.webp', // Grenzgänger
  v9: 'urban-49958270.webp', // Zwischen den Gleisen
  v10: 'natur-93eebf5a.webp', // Wie Wolken entstehen
  v11: 'natur-0ebfa1f3.webp', // Das Meer in Zahlen
  v12: 'natur-9a8a589e.webp', // Werkzeuge der Steinzeit
  // Sozial
  s1: 'natur-45826123.webp', // Nebel am Hafen
  's4-1': 'architektur-2c2cccfa.webp', // Altstadt: Tor
  's4-2': 'architektur-7b574725.webp', // Altstadt: Fenster mit Feuer
  's4-3': 'natur-5f80bb3d.webp', // Altstadt: Laternen
  // Missionskontrolle
  mission: 'astronomie-3e84083c.webp', // Ziel Mond
};

// Titelbilder je Design: dieselbe Rolle, im Ton des Designs
const TITEL = {
  mirage: {
    blog: 'kunst-82f047f0.webp',
    news: 'natur-45826123.webp',
    gaming: 'wissenschaft-e757fd77.webp',
    music: 'musik-ff2c4272.webp',
    video: 'wissenschaft-295ba629.webp',
    social: 'kunst-d67a0597.webp',
    mission: 'astronomie-3e84083c.webp',
  },
  // Strukturblick: ruhig, sachlich, Werkzeug und Ordnung
  strukturblick: {
    blog: 'architektur-650f0e44.webp', // Bibliothek mit Lichtstreifen
    news: 'urban-landscape-eab2bbf6.webp', // Stadt von oben
    gaming: 'technologie-12353e54.webp', // leuchtende Linien auf dunklem Grund
    music: 'musik-637e4121.webp', // Mischpult mit VU-Metern
    video: 'musik-7a1e0aba.webp', // Aufnahmestudio
    social: 'innenarchitektur-4876b8a8.webp', // ruhiger Raum
    mission: 'wissenschaft-23cf165d.webp', // Saturn
  },
  // Dateiregie: warm, ruhig, Papier und Holz
  dateiregie: {
    blog: 'essen-58ee792b.webp', // Kaffeebecher am regnerischen Fenster
    news: 'natur-93eebf5a.webp', // Grasfelder im Morgennebel
    gaming: 'kunst-378e9e3c.webp', // Laderaum mit Kisten und Fässern
    music: 'musikproduktion-44369aaa.webp', // Geräteturm im Holzrahmen
    video: 'reisen-09575db3.webp', // Küste mit Terrasse
    social: 'home-design-c6e20538.webp', // helles Wohnzimmer mit Pflanzen
    mission: 'wissenschaft-50703721.webp', // Jupiter
  },
  // Kiste: Papier, Tinte, Messing; warm und häuslich
  kiste: {
    blog: 'wohnen-528d1d6c.webp', // ruhiges Wohnzimmer mit Blume
    news: 'natur-5f80bb3d.webp', // Park mit Laternen am Abend
    gaming: 'kunst-0f571b68.webp', // Vogel aus Messing und Zahnrädern
    music: 'musik-6d8b7bac.webp', // Gerätestapel mit Zeigerinstrumenten
    video: 'architektur-2ea1ca61.webp', // Café mit Leuchtern
    social: 'tiere-e7dc00cb.webp', // Katze unter der Decke
    mission: 'wissenschaft-8247e830.webp', // Sonne
  },
};

/** Bild zu einem Inhalt (Kennung wie b1, n3, g7, m2, pl1, v5, s4-2, mission); null, wenn keins vorgesehen ist. */
export function bildFuer(kennung) {
  const datei = PLAN[kennung];
  return datei ? { ...bild(datei), url: bildUrl(datei) } : null;
}

/** Titelbild einer Themenseite im Ton des Designs. */
export function titelbild(design, seite) {
  const datei = TITEL[design]?.[seite] ?? TITEL.mirage[seite];
  return datei ? { ...bild(datei), url: bildUrl(datei) } : null;
}
