// Hell oder dunkel: die Klasse "dark" am html-Element, beobachtet per MutationObserver. Daraus folgt die Palette der
// Titelbilder und Medienflächen (coverBackground), damit sie in beiden Modi zum Design passen.
import { coverBackground } from '@designkatalog/demo-content';

const PALETTE = {
  dark: ['#141624', '#a684ff', '#00d3f2', '#2b2e53', '#7c86ff'],
  light: ['#e5e7eb', '#c4b4ff', '#53eafd', '#ddd6ff', '#a3b3ff'],
};

const root = document.documentElement;
let dark = $state(root.classList.contains('dark'));

new MutationObserver(() => {
  dark = root.classList.contains('dark');
}).observe(root, { attributes: true, attributeFilter: ['class'] });

export const theme = {
  get dark() {
    return dark;
  },
};

/** Hintergrund einer Medienfläche aus einer festen Kennung, passend zum Modus. */
export const cover = (seed) => coverBackground(seed, dark ? PALETTE.dark : PALETTE.light);

/** Bewegung reduzieren (Systemeinstellung), einmal gelesen. */
export const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
