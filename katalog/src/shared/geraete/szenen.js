// Szenen der Gerätebühne (Startseite und Kacheln): welche Gerätrahmen wo auf der Bühne stehen. Eine Szene nennt die
// Geräte (Kennungen aus tools/demo-themes.json), die sie zeigt, ihre feste Bühnengröße, den Bodenschatten und je Gerät
// Rahmen und Lage. Die Gerätebühne zeigt die erste Szene, deren Geräte alle zum Bereich des Designs gehören
// (tools/bereiche.json). Eine neue Gerätezusammenstellung bekommt hier ihre eigene, gestaltete Szene.
import Notebook from './Notebook.svelte';
import Telefon from './Telefon.svelte';
import Monitor from './Monitor.svelte';

/**
 * @typedef {{ geraet: string, rahmen: import('svelte').Component<any>, x: number, y: number }} Platz
 * @typedef {{ breite: number, hoehe: number, boden: { x: number, y: number, w: number, h: number }, plaetze: Platz[] }} Szene
 */

/** @type {Szene[]} */
export const SZENEN = [
  // Notebook und davor rechts versetzt das Telefon
  {
    breite: 2400,
    hoehe: 1250,
    boden: { x: 140, y: 1110, w: 2000, h: 120 },
    plaetze: [
      { geraet: 'desktop', rahmen: Notebook, x: 70, y: 70 },
      { geraet: 'phone', rahmen: Telefon, x: 1700, y: 250 },
    ],
  },
  // Monitor allein, mittig, mit gleichem Abstand oben und unten (1610 x 1218 mit Bügel und Fuß)
  {
    breite: 1690,
    hoehe: 1298,
    boden: { x: 145, y: 1196, w: 1400, h: 110 },
    plaetze: [{ geraet: 'monitor', rahmen: Monitor, x: 40, y: 40 }],
  },
];

/** Erste Szene, deren Geräte alle in der Liste stehen; ohne passende Szene keine. @param {string[]} geraete */
export const szeneFuer = (geraete) => SZENEN.find((s) => s.plaetze.every((p) => geraete.includes(p.geraet)));
