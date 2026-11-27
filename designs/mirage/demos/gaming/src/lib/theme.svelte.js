// Hell oder dunkel: die Klasse "dark" am html-Element ist die Wahrheit (gesetzt von der Werkzeugleiste).
// Ein MutationObserver hält den Zustand aktuell, damit Titelbilder ihre Palette wechseln.
import { coverBackground } from '@designkatalog/demo-content';

const root = document.documentElement;
let dark = $state(root.classList.contains('dark'));

export const theme = {
  get dark() {
    return dark;
  },
};

/** Beobachtet die Klasse am html-Element; gibt die Aufräumfunktion zurück. */
export function watchTheme() {
  const observer = new MutationObserver(() => (dark = root.classList.contains('dark')));
  observer.observe(root, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

// Farben des Designs (night/mirage, violett, cyan, cloud, indigo) bzw. ihre hellen Stufen
const PALETTE_DARK = ['#141624', '#a684ff', '#00d3f2', '#2b2e53', '#7c86ff'];
const PALETTE_LIGHT = ['#e5e7eb', '#c4b4ff', '#53eafd', '#ddd6ff', '#a3b3ff'];

/** Titelbild einer Kennung als CSS-Hintergrund in der Palette des aktuellen Modus. */
export const cover = (seed) => coverBackground(seed, dark ? PALETTE_DARK : PALETTE_LIGHT);

/** Nutzer möchte weniger Bewegung. */
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
