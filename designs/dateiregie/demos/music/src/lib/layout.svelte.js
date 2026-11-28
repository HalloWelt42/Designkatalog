// Anordnung der Seite nach der Breite in rem (Vorgabe 5.1; wächst die Schrift, greift die schmalere Anordnung):
//   phone    unter 37.5rem  Telefonkopf, einspaltig, Mini-Abspieler über der unteren Leiste, Abspieler als Tafel von unten
//   tablet   37.5 bis 64rem Kopfleiste, Seitenleiste, Abspielleiste unten, Läuft gerade als Schublade
//   desktop  ab 64rem       dazu rechts die Spalte "Läuft gerade" mit der Warteschlange
// Eine Wahrheit für Gerüst und Tippflächen; gemessen am Fenster, aktualisiert bei Größen- und Schriftänderung.
const PHONE_BELOW = 37.5;
const DESKTOP_FROM = 64;

/** @returns {{ mode: 'phone' | 'tablet' | 'desktop', bar: 'telefon' | 'leiste' }} */
function measure() {
  if (typeof window === 'undefined') return { mode: 'desktop', bar: 'leiste' };
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const width = document.documentElement.clientWidth / rem;
  const mode = width < PHONE_BELOW ? 'phone' : width < DESKTOP_FROM ? 'tablet' : 'desktop';
  return { mode, bar: mode === 'phone' ? 'telefon' : 'leiste' };
}

/** mode: Gerüst; bar: Anordnung der Aktionsleiste (Telefonform am Telefon, ihr Raster bricht selbst um; sonst Leiste) */
export const layout = $state(measure());

/** Beobachtet Fenster und Schriftgröße. Gibt das Aufräumen zurück. */
export function watchLayout() {
  const update = () => Object.assign(layout, measure());
  const observer = new ResizeObserver(update);
  observer.observe(document.documentElement);
  const styles = new MutationObserver(update); // die Schriftgröße steht am html
  styles.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
  update();
  return () => {
    observer.disconnect();
    styles.disconnect();
  };
}
