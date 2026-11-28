// Fassung der Hülle nach Vorgabe 5.1 und 5.5: Telefon bis 599 px, Tablet bis 1023 px, darüber Rechner.
// Ab 140 % Schrift wird der Rechner zur Tablet-Fassung (Seitenleiste eingeklappt, Mittelspalte als Schublade).
// Gemessen wird die Fensterbreite in px und die Grundschrift der Wurzel, die der Katalog verstellt.

export const screen = $state({ width: typeof window === 'undefined' ? 1440 : window.innerWidth, rem: 16 });

/** @returns {'handy' | 'tablet' | 'rechner'} */
export function shellForm() {
  if (screen.width < 600) return 'handy';
  if (screen.width < 1024 || screen.rem >= 22.4) return 'tablet';
  return 'rechner';
}

/** Misst Breite und Grundschrift beim Start, bei Größenänderung und wenn der Katalog die Schrift ändert. */
export function watchScreen() {
  const root = document.documentElement;
  const read = () => {
    screen.width = root.clientWidth || window.innerWidth;
    screen.rem = parseFloat(getComputedStyle(root).fontSize) || 16;
  };
  read();
  window.addEventListener('resize', read);
  const observer = new MutationObserver(read);
  observer.observe(root, { attributes: true, attributeFilter: ['style', 'class'] });
  return () => {
    window.removeEventListener('resize', read);
    observer.disconnect();
  };
}

/** Bewegung erlaubt? (prefers-reduced-motion) */
export const motionOk = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
