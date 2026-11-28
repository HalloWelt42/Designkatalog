// Fassung der Seite nach der Fensterbreite (Vorgabe 5.1): bis 599 px Telefon (Handy-Hülle), bis 1023 px Tablet,
// sonst Rechner. Eine Wahrheit für die Hülle (AppShell form) und für die Ansichten, die je Fassung anders bauen.

/** @returns {'handy' | 'tablet' | 'rechner'} */
function measure() {
  if (typeof matchMedia === 'undefined') return 'rechner';
  if (matchMedia('(max-width: 599px)').matches) return 'handy';
  return matchMedia('(max-width: 1023px)').matches ? 'tablet' : 'rechner';
}

export const shell = $state({ form: measure() });

/** Beobachtet die Breite. Gibt das Aufräumen zurück. */
export function watchForm() {
  const queries = [matchMedia('(max-width: 599px)'), matchMedia('(max-width: 1023px)')];
  const update = () => (shell.form = measure());
  for (const q of queries) q.addEventListener('change', update);
  update();
  return () => {
    for (const q of queries) q.removeEventListener('change', update);
  };
}
