// Geräteweiche nach der Schriftgröße der Seite (rem), nicht nach der Grundeinstellung des Browsers: telefon unter
// 37.5rem, tablet bis unter 64rem, rechner ab 64rem. Bei großer Schrift rückt ein Tablet so zur Telefonbedienung,
// damit nichts abgeschnitten wird. Folgt Fensterbreite und Schriftgröße (die Werkzeugleiste setzt sie am html).
const PHONE_REM = 37.5;
const DESK_REM = 64;

const rootSize = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
function measure() {
  const rem = window.innerWidth / rootSize();
  return rem < PHONE_REM ? 'telefon' : rem < DESK_REM ? 'tablet' : 'rechner';
}

export const viewport = $state({ tier: /** @type {'telefon' | 'tablet' | 'rechner'} */ (measure()) });

/** gibt die Aufräumfunktion zurück */
export function watchViewport() {
  const update = () => (viewport.tier = measure());
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('resize', update);
  update();
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', update);
  };
}
