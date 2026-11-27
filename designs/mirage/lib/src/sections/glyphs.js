// Eigene Formen der Gruppe sections (selbst gezeichnet, nicht aus der Vorlage übernommen).
// Jede Form: Viewbox und Pfad; Striche werden mit stroke="currentColor" gezeichnet, Flächen mit fill.

/** Pfeil 29 x 27: Schaft und zweiteilige Spitze, als Strich. */
export const ARROW = { viewBox: '0 0 29 27', d: 'M2.5 13.5h22M15.5 4l9.5 9.5-9.5 9.5', stroke: 3 };

/** Häkchen 16 x 16, als Strich. */
export const CHECK = { viewBox: '0 0 16 16', d: 'M3.5 8.4 6.6 11.5 12.5 4.8', stroke: 1.8 };

/** Abspiel-Dreieck 17 x 22 mit gerundeten Ecken, gefüllt. */
export const PLAY = {
  viewBox: '0 0 17 22',
  d: 'M1.5 3.1v15.8c0 1.4 1.5 2.2 2.7 1.5l11.6-7.9c1-.7 1-2.3 0-3L4.2 1.6C3 .9 1.5 1.7 1.5 3.1Z',
};

/** Winkel nach unten 30 x 30 (Fragen), als Strich. */
export const CHEVRON = { viewBox: '0 0 30 30', d: 'M9.5 12.5 15 18l5.5-5.5', stroke: 2 };

/** Verbindungskurve 94 x 41 vom Startpunkt unten links zum Abspielknopf oben rechts. */
export const CONNECTOR = { viewBox: '0 0 94 41', d: 'M1 40C15 39 27 33 39 25S66 7 93 5' };

/** Anfangsbuchstaben für Avatare aus Initialen. */
export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
