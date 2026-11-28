// Ansichten über die Adresse: ohne Angabe das erste Blatt, sonst ?seite=blatt&id=<kennung>.
// Wechsel schreiben die Adresse mit history.pushState; Zurück und Vor des Browsers stellen das Blatt wieder her.

/** Kennung des Blatts aus der Adresse oder null */
export function blattAusAdresse() {
  const p = new URLSearchParams(location.search);
  return p.get('seite') === 'blatt' ? p.get('id') : null;
}

/** Adresse auf ein Blatt setzen (erstes Blatt ohne Angabe); Prüfparameter bleiben erhalten */
export function zeigeBlatt(id, erstes) {
  const p = new URLSearchParams(location.search);
  if (id === erstes) {
    p.delete('seite');
    p.delete('id');
  } else {
    p.set('seite', 'blatt');
    p.set('id', id);
  }
  const ziel = `${location.pathname}${p.size ? `?${p}` : ''}`;
  if (ziel !== `${location.pathname}${location.search}`) history.pushState(null, '', ziel);
}

/** popstate beobachten; liefert die Aufräumfunktion */
export function beiAdresswechsel(fn) {
  const h = () => fn(blattAusAdresse());
  addEventListener('popstate', h);
  return () => removeEventListener('popstate', h);
}
