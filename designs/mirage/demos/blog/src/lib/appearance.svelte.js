// Hell oder dunkel: die Klasse "dark" am html-Element ist die Wahrheit (gesetzt vom Katalog bzw. der Werkzeugleiste).
// Ein MutationObserver hält appearance.dark aktuell; cover() erzeugt daraus Titelbilder ohne Bilddateien.
// Je Ton eine Farbreihe aus der Palette von Mirage (Grund zuerst), damit Karte und Titelbild zusammenpassen.
import { coverBackground } from '@designkatalog/demo-content';

/** @typedef {'mirage' | 'violet' | 'cyan' | 'sky' | 'emerald' | 'amber' | 'rose'} CoverTone */

/** @type {Record<CoverTone, { light: string[], dark: string[] }>} */
const PALETTES = {
  mirage: { light: ['#e5e7eb', '#c4b4ff', '#53eafd', '#ddd6ff', '#a3b3ff'], dark: ['#141624', '#a684ff', '#00d3f2', '#2b2e53', '#7c86ff'] },
  violet: { light: ['#ddd6ff', '#a684ff', '#c4b4ff', '#8e51ff'], dark: ['#141624', '#a684ff', '#5d0ec0', '#2b2e53'] },
  cyan: { light: ['#cefafe', '#00d3f2', '#53eafd', '#00b8db'], dark: ['#141624', '#00d3f2', '#005f78', '#2b2e53'] },
  sky: { light: ['#e0e7ff', '#74d4ff', '#7c86ff', '#a3b3ff'], dark: ['#141624', '#00a6f4', '#7c86ff', '#2b2e53'] },
  emerald: { light: ['#d0fae5', '#00d492', '#46ecd5', '#00bc7d'], dark: ['#141624', '#00bc7d', '#007a55', '#2b2e53'] },
  amber: { light: ['#ffedd4', '#ffd230', '#ffb86a', '#fe9a00'], dark: ['#141624', '#fe9a00', '#7e2a0c', '#2b2e53'] },
  rose: { light: ['#ffe4e6', '#ff637e', '#e9d4ff', '#ffb86a'], dark: ['#141624', '#ff637e', '#ad46ff', '#2b2e53'] },
};

export const appearance = $state({ dark: false });

/** Beobachtet die Klasse am html-Element; gibt die Aufräumfunktion zurück. */
export function watchAppearance() {
  const root = document.documentElement;
  const read = () => (appearance.dark = root.classList.contains('dark'));
  read();
  const observer = new MutationObserver(read);
  observer.observe(root, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

/**
 * Titelbild als CSS-Hintergrund für eine Kennung, passend zum aktuellen Modus.
 * @param {string} seed
 * @param {CoverTone} [tone]
 */
export function cover(seed, tone = 'mirage') {
  const palette = PALETTES[tone] ?? PALETTES.mirage;
  return coverBackground(seed, appearance.dark ? palette.dark : palette.light);
}
