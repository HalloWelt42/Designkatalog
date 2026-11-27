// Hell oder dunkel: die Klasse "dark" am html-Element ist die Wahrheit (gesetzt von der Werkzeugleiste).
// Ein MutationObserver hält den Zustand aktuell, damit die SVG-Grafiken ihre Farbverläufe wechseln.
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

/** Nutzer möchte weniger Bewegung (live, falls die Einstellung im System wechselt). */
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = $state(motionQuery.matches);
export const motion = {
  get reduced() {
    return reduced;
  },
};
export function watchMotion() {
  const onchange = () => (reduced = motionQuery.matches);
  motionQuery.addEventListener('change', onchange);
  return () => motionQuery.removeEventListener('change', onchange);
}
