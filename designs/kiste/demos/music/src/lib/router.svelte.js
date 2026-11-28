// Ansichten der Demo über die Adresse: ?seite=<name>&id=<kennung>. Ohne Parameter die Startansicht.
// Interne Verweise bleiben echte Links (href="?seite=..."); ein Klick darauf wechselt ohne Neuladen (pushState),
// Zurück und Vor des Browsers folgen über popstate. Andere Parameter der Adresse bleiben erhalten.

export const route = $state({
  seite: 'start',
  id: /** @type {string | null} */ (null),
});

function read() {
  const params = new URLSearchParams(location.search);
  route.seite = params.get('seite') ?? 'start';
  route.id = params.get('id');
}

/** Adresse einer Ansicht */
export function hrefFor(seite = 'start', /** @type {string | null} */ id = null) {
  const params = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
  params.delete('seite');
  params.delete('id');
  if (seite !== 'start') params.set('seite', seite);
  if (id) params.set('id', id);
  const query = params.toString();
  return query ? `?${query}` : '?';
}

/** Die Hülle rollt nie als Dokument; jede Fassung hat ein Rollfeld (main). Beim Wechsel beginnt es oben. */
function toTop() {
  for (const field of document.querySelectorAll('[data-el="kiste/app-shell"] main')) field.scrollTo({ top: 0 });
}

export function navigate(seite = 'start', /** @type {string | null} */ id = null) {
  const href = hrefFor(seite, id);
  if (href === (location.search || '?')) return;
  history.pushState({}, '', href === '?' ? location.pathname : href);
  read();
  toTop();
}

/** @param {MouseEvent} event */
function interceptLinks(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = /** @type {HTMLElement | null} */ (event.target)?.closest?.('a[href^="?"]');
  if (!link || link.getAttribute('target')) return;
  const params = new URLSearchParams(link.getAttribute('href') ?? '');
  event.preventDefault();
  navigate(params.get('seite') ?? 'start', params.get('id'));
}

/** Liest die Adresse, hört auf Zurück und Vor und fängt interne Links ab. Gibt das Aufräumen zurück. */
export function watchRoute() {
  read();
  window.addEventListener('popstate', read);
  document.addEventListener('click', interceptLinks);
  return () => {
    window.removeEventListener('popstate', read);
    document.removeEventListener('click', interceptLinks);
  };
}
