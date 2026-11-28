// Ansichten über die Adresse: ?seite=<name>&id=<kennung> plus Filter. route spiegelt location.search.
// Interne Verweise ("?seite=...") wechseln per history.pushState, Zurück und Vor laufen über popstate.
// Gerollt wird das Rollfeld der Hülle (Dokument und Körper rollen in Kiste nie).

export const route = $state({ page: 'start', id: '', query: /** @type {Record<string, string>} */ ({}) });

function read() {
  const params = new URLSearchParams(location.search);
  params.delete('aufnahme');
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

/** Rollfeld der Hülle nach oben (bei Wechsel der Ansicht). */
function scrollTop() {
  for (const main of document.querySelectorAll('[data-el="kiste/app-shell"] main')) main.scrollTo({ top: 0 });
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
  if (!keepScroll) scrollTop();
}

/** Rollt sanft (oder sofort bei reduzierter Bewegung) zu einem Abschnitt der Seite. */
export function scrollToId(id) {
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
}

/** @param {HTMLAnchorElement} anchor */
function isInternal(anchor) {
  const raw = anchor.getAttribute('href') ?? '';
  if (anchor.target || anchor.hasAttribute('download')) return false;
  return raw.startsWith('?') || raw === location.pathname;
}

/** Startet den Router und gibt die Aufräumfunktion zurück. */
export function startRouter() {
  read();
  const onPop = () => read();
  /** @param {MouseEvent} event */
  const onClick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = /** @type {HTMLElement} */ (event.target)?.closest?.('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const raw = anchor.getAttribute('href') ?? '';
    // Sprungmarke im Text: rollt dorthin, ohne die Adresse zu ändern (Ansichten laufen nur über ?seite=)
    if (raw.startsWith('#') && raw.length > 1) {
      event.preventDefault();
      scrollToId(raw.slice(1));
      return;
    }
    if (!isInternal(anchor)) return;
    event.preventDefault();
    navigate(raw || location.pathname);
  };
  window.addEventListener('popstate', onPop);
  document.addEventListener('click', onClick);
  return () => {
    window.removeEventListener('popstate', onPop);
    document.removeEventListener('click', onClick);
  };
}
