// Fassung der Hülle nach der Fensterbreite, mit denselben Grenzen wie die Größenleiter der Bibliothek (Vorgabe 5.1):
// bis 599 px Telefon (handy), bis 1023 px Tablet, sonst Rechner. Eine Wahrheit: die App gibt sie der Hülle (form)
// und richtet danach aus, was nur eine Fassung zeigt.
const PHONE = '(max-width: 599px)';
const TABLET = '(max-width: 1023px)';

const measure = () => (matchMedia(PHONE).matches ? 'handy' : matchMedia(TABLET).matches ? 'tablet' : 'rechner');

export const viewport = $state({ form: /** @type {'handy' | 'tablet' | 'rechner'} */ (measure()) });

/** gibt die Aufräumfunktion zurück */
export function watchViewport() {
  const queries = [matchMedia(PHONE), matchMedia(TABLET)];
  const update = () => (viewport.form = measure());
  queries.forEach((q) => q.addEventListener('change', update));
  update();
  return () => queries.forEach((q) => q.removeEventListener('change', update));
}
