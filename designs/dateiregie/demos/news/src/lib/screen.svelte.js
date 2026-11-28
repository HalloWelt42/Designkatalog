// Bildschirmform der Seite, gemessen in rem der Wurzel: so folgt sie auch der Schriftvergrößerung des Katalogs
// (Vorgabe 5.1). Telefon unter 37,5rem (600 px), Tablet bis 64rem (1024 px), darüber Rechner.
//   phone    Kopf und untere Leiste des Telefons, eine Spalte, Tippflächen 44 px
//   tablet   Kopfleiste, Seitenleiste als Band oben, bis zu zwei Spalten
//   desktop  Kopfleiste, Seitenleiste links, volle Gestaltung

const PHONE_BELOW = 37.5;
const DESKTOP_FROM = 64;

export const screen = $state({ width: typeof window === 'undefined' ? 1440 : window.innerWidth, rem: 16 });

/** @returns {'phone' | 'tablet' | 'desktop'} */
export function mode() {
  const w = screen.width / screen.rem;
  return w < PHONE_BELOW ? 'phone' : w < DESKTOP_FROM ? 'tablet' : 'desktop';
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

/**
 * Form der Aktionsleiste: am Telefon die Telefonform (Vorgabe 5.3; ihr Raster bricht bei großer Schrift selbst um),
 * sonst die Leiste.
 * @returns {'telefon' | 'leiste'}
 */
export const barLayout = () => (mode() === 'phone' ? 'telefon' : 'leiste');
