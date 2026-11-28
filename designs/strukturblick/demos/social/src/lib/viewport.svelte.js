// Welche Bedienung gilt: Telefon (eine Spalte, Kopf und Reiter unten) oder Schale (Tablet und Rechner).
// Die Grenze ist 48rem gemessen an der Schriftgröße der Seite (nicht der Grundeinstellung des Browsers, die eine
// Medienabfrage nimmt): bei großer Schrift wechselt ein Tablet zur Telefonbedienung, damit nichts abgeschnitten wird.
const LIMIT_REM = 48;

const rootSize = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const measure = () => window.innerWidth >= LIMIT_REM * rootSize();

export const viewport = $state({ wide: measure() });

/** Folgt Fensterbreite und Schriftgröße (die Werkzeugleiste setzt sie am html); gibt die Aufräumfunktion zurück. */
export function watchViewport() {
  const update = () => (viewport.wide = measure());
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('resize', update);
  update();
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', update);
  };
}
