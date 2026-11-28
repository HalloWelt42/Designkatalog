// Echter Ton für die Musikdemos: eigene KI-Musik des Nutzers (HELF-292), einmal zentral abgelegt in tools/demo-content/ton/
// und beim Bau nach _site/ton/ kopiert. Jede Demo verweist dorthin, keine Demo hat eine eigene Kopie. Die Beispieltitel der
// Demos haben erfundene Namen und Längen; alle spielen dieselbe Aufnahme, jeder Titel an seiner eigenen Stelle darin.

import verzeichnis from '../ton/verzeichnis.json';

export const TOENE = verzeichnis.toene;
const nachDatei = new Map(TOENE.map((t) => [t.datei, t]));

/** Adresse eines Tons, wie bildUrl: Demos liegen unter designs/<design>/<demo>/, der Ton unter ton/ der Katalog-Wurzel. */
export function tonUrl(datei) {
  return new URL(`../../../ton/${datei}`, document.baseURI).href;
}

// Rolle -> Aufnahme. Bisher gibt es eine; weitere Rollen (etwa Hörbuch, Geräusch) bekommen hier ihren Eintrag.
const PLAN = {
  musik: 'ki-musik.mp3',
};

/** Ton zu einer Rolle (etwa 'musik') mit Adresse, Titel, Künstler und Dauer in Sekunden; null, wenn keiner vorgesehen ist. */
export function tonFuer(rolle) {
  const datei = PLAN[rolle];
  const ton = datei && nachDatei.get(datei);
  return ton ? { ...ton, url: tonUrl(datei) } : null;
}

/**
 * Stelle in der Aufnahme für eine Position in einem Beispieltitel: jeder Titel beginnt an einer festen, aus seinem
 * Schlüssel abgeleiteten Stelle, damit Titelwechsel hörbar sind; über das Ende der Aufnahme hinaus geht es von vorn weiter.
 * @param {string} schluessel Kennung des Titels (etwa 'm1:3')
 * @param {number} position Sekunden im Titel
 * @param {number} dauer Länge der Aufnahme in Sekunden
 */
export function stelleImTon(schluessel, position, dauer) {
  let h = 0;
  for (const z of schluessel) h = (h * 31 + z.charCodeAt(0)) >>> 0;
  const start = h % Math.max(1, Math.floor(dauer));
  return (start + position) % dauer;
}
