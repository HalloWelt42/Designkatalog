// Bildschirmform der Seite, gemessen in rem der Wurzel: so folgt sie auch der Schriftvergrößerung des Katalogs.
//   phone    unter 48rem   Kopf und Reiterleiste des Telefons, eine Spalte, große Tippflächen
//   tablet   48 bis 64rem  Kopfleiste mit Schublade, Inhalt in bis zu zwei Spalten
//   desktop  ab 64rem      Kopfleiste, Seitenleiste, Inhalt; ab 80rem (wide) zusätzlich die rechte Spalte

const PHONE_BELOW = 48;
const DESKTOP_FROM = 64;
const WIDE_FROM = 80;

export const screen = $state({ width: typeof window === 'undefined' ? 1440 : window.innerWidth, rem: 16 });

/** @returns {'phone' | 'tablet' | 'desktop'} */
export function mode() {
  const w = screen.width / screen.rem;
  return w < PHONE_BELOW ? 'phone' : w < DESKTOP_FROM ? 'tablet' : 'desktop';
}

export const isWide = () => screen.width / screen.rem >= WIDE_FROM;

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
