// Übergänge der schwebenden Flächen (Vorgabe 3.6, Nav-Dropdown-Panel):
// auf 150 ms ease-out von -translate-y-2 scale-y-90 opacity-0, zu 100 ms ease-in zurück, Ursprung oben.
// Bei reduzierter Bewegung ohne Animation.

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeIn = (t) => t * t * t;

function reduced() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function panel(duration, easing) {
  return () => ({
    duration: reduced() ? 0 : duration,
    easing,
    css: (t) => `transform-origin: top; transform: translateY(${(1 - t) * -0.5}rem) scaleY(${0.9 + 0.1 * t}); opacity: ${t};`,
  });
}

/** Eintritt einer schwebenden Fläche. */
export const panelIn = panel(150, easeOut);
/** Austritt einer schwebenden Fläche. */
export const panelOut = panel(100, easeIn);
