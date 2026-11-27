// Hell oder dunkel: die Klasse "dark" am html-Element ist die Wahrheit. Titelbilder entstehen aus der Palette des Modus.
import { coverBackground } from '@designkatalog/demo-content';

const PALETTE = {
  dark: ['#141624', '#a684ff', '#00d3f2', '#2b2e53', '#7c86ff'],
  light: ['#e5e7eb', '#c4b4ff', '#53eafd', '#ddd6ff', '#a3b3ff'],
};

export const theme = $state({ dark: false });

/** Beobachtet die Klasse am html-Element. Gibt das Aufräumen zurück. */
export function watchTheme() {
  const root = document.documentElement;
  const read = () => (theme.dark = root.classList.contains('dark'));
  read();
  const observer = new MutationObserver(read);
  observer.observe(root, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

/** Titelbild als Wert für style:background. */
export const cover = (seed) => coverBackground(seed, theme.dark ? PALETTE.dark : PALETTE.light);

/** Titelbild immer in der dunklen Palette (Videofläche, auf der helle Schrift steht). */
export const darkCover = (seed) => coverBackground(seed, PALETTE.dark);
