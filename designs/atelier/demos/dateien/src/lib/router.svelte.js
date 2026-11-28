// Ansichten über die Adresse: ?seite=<name>&id=<kennung>. route spiegelt location.search, verlauf zählt die
// Schritte dieser Sitzung (history.state.n), damit Zurück und Vor wissen, ob es einen Schritt gibt.
// Wechsel laufen über history.pushState, Zurück und Vor des Browsers über popstate.

export const route = $state({ page: 'start', id: '', query: /** @type {Record<string, string>} */ ({}) });
export const verlauf = $state({ n: 0, max: 0 });

function read() {
  const params = new URLSearchParams(location.search);
  params.delete('aufnahme');
  route.page = params.get('seite') ?? 'start';
  route.id = params.get('id') ?? '';
  route.query = Object.fromEntries(params);
  verlauf.n = typeof history.state?.n === 'number' ? history.state.n : 0;
}

/**
 * Adresse einer Ansicht. Leere Werte fallen weg; ohne Parameter bleibt der reine Pfad (Startansicht).
 * Der Prüfschalter ?aufnahme bleibt erhalten, damit Bildschirmfotos in jeder Ansicht gleich aussehen.
 * @param {Record<string, string | null | undefined>} params
 */
export function href(params = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  if (new URLSearchParams(location.search).has('aufnahme')) search.set('aufnahme', '');
  const text = search.toString().replace(/aufnahme=(&|$)/, 'aufnahme$1');
  return text ? `?${text}` : location.pathname;
}

/**
 * Wechselt die Ansicht. replace ersetzt den Eintrag im Verlauf.
 * @param {string} url
 * @param {{ replace?: boolean }} [options]
 */
export function navigate(url, { replace = false } = {}) {
  const target = new URL(url, location.href);
  if (target.search === location.search && target.pathname === location.pathname) return;
  if (replace) {
    history.replaceState({ n: verlauf.n }, '', url);
  } else {
    const n = verlauf.n + 1;
    history.pushState({ n }, '', url);
    verlauf.max = n;
  }
  read();
}

export const zurueck = () => history.back();
export const vor = () => history.forward();

/** Startet den Router und gibt die Aufräumfunktion zurück. */
export function startRouter() {
  if (typeof history.state?.n !== 'number') history.replaceState({ n: 0 }, '', location.href);
  read();
  verlauf.max = Math.max(verlauf.max, verlauf.n);
  const onPop = () => read();
  window.addEventListener('popstate', onPop);
  return () => window.removeEventListener('popstate', onPop);
}
