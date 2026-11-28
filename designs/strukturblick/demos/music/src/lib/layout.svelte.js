// Anordnung der Seite nach der Breite in rem (wächst die Schrift, greift die schmalere Anordnung):
//   phone    unter 48rem   Kopf am Telefon, untere Reiter, Mini-Abspieler, großer Abspieler als Blatt
//   tablet   48 bis 80rem  Kopfleiste, Seitenleiste, Abspielleiste unten, Warteschlange als Schublade
//   desktop  ab 80rem      dazu rechts die Spalte "Läuft gerade" mit der Warteschlange
// Eine Wahrheit für Gerüst und Größen der Tippflächen; gemessen am Fenster, aktualisiert bei jeder Größenänderung.
const PHONE_BELOW = 48;
const DESKTOP_FROM = 80;

/** Breite in rem, unter der Karten am Telefon einspaltig stehen (große Schrift) */
const ONE_COLUMN_BELOW = 20;

/** @returns {{ mode: 'phone' | 'tablet' | 'desktop', cardCols: 1 | 2 }} */
function measure() {
  if (typeof window === 'undefined') return { mode: 'desktop', cardCols: 2 };
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const width = document.documentElement.clientWidth / rem;
  return {
    mode: width < PHONE_BELOW ? 'phone' : width < DESKTOP_FROM ? 'tablet' : 'desktop',
    cardCols: width < ONE_COLUMN_BELOW ? 1 : 2,
  };
}

/** mode: Gerüst; cardCols: Grundspalten der Kartenraster (1 bei sehr schmalem Feld) */
export const layout = $state(measure());

/** Beobachtet Fenster und Schriftgröße. Gibt das Aufräumen zurück. */
export function watchLayout() {
  const update = () => Object.assign(layout, measure());
  const observer = new ResizeObserver(update);
  observer.observe(document.documentElement);
  const styles = new MutationObserver(update); // Schriftgröße wird am html gesetzt
  styles.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
  update();
  return () => {
    observer.disconnect();
    styles.disconnect();
  };
}
