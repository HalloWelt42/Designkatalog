// Ansichten der Demo über die Adresse: ?seite=<name>&id=<kennung> plus weitere Parameter (Filter).
// Eine Wahrheit: route spiegelt location.search. Interne Links sind echte Verweise ("?seite=..."),
// ein Klick darauf wird abgefangen und per history.pushState gewechselt; Zurück und Vor laufen über popstate.

export const route = $state({ page: 'start', id: '', query: /** @type {Record<string, string>} */ ({}) });

function read() {
  const params = new URLSearchParams(location.search);
  route.page = params.get('seite') ?? 'start';
  route.id = params.get('id') ?? '';
  route.query = Object.fromEntries(params);
}

/**
 * Adresse einer Ansicht. Leere Werte fallen weg; ohne Parameter bleibt der reine Pfad (Startansicht).
 * @param {Record<string, string | null | undefined>} params
 */
export function href(params = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  const text = search.toString();
  return text ? `?${text}` : location.pathname;
}

/**
 * Wechselt die Ansicht. replace ersetzt den Eintrag im Verlauf (Filter), keepScroll lässt die Lage stehen.
 * @param {string} url
 * @param {{ replace?: boolean, keepScroll?: boolean }} [options]
 */
export function navigate(url, { replace = false, keepScroll = false } = {}) {
  if (replace) history.replaceState(null, '', url);
  else history.pushState(null, '', url);
  read();
  if (!keepScroll) window.scrollTo({ top: 0 });
}

/** Ist dieser Verweis eine Ansicht der Demo (und kein Anker, kein fremder Ort)? */
function isInternal(anchor) {
  const raw = anchor.getAttribute('href') ?? '';
  if (anchor.target || anchor.hasAttribute('download')) return false;
  return raw.startsWith('?') || raw === location.pathname;
}

/** Startet den Router: liest die Adresse, hört auf popstate und fängt Klicks auf interne Verweise ab. */
export function startRouter() {
  read();
  const onPop = () => read();
  /** @param {MouseEvent} event */
  const onClick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = /** @type {HTMLElement} */ (event.target)?.closest?.('a[href]');
    if (!anchor || !isInternal(anchor)) return;
    event.preventDefault();
    navigate(anchor.getAttribute('href') ?? location.pathname);
  };
  window.addEventListener('popstate', onPop);
  document.addEventListener('click', onClick);
  return () => {
    window.removeEventListener('popstate', onPop);
    document.removeEventListener('click', onClick);
  };
}
