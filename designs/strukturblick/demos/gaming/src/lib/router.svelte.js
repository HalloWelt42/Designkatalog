// Ansichten über die Adresse: ?seite=<name>&id=<kennung>. Startansicht ohne Parameter.
// Ein zentraler Klickfänger leitet alle Verweise auf dieselbe Seite (auch aus Bauteilen der Bibliothek)
// über history.pushState um; Zurück und Vor laufen über popstate. Nach jedem Wechsel steht die Ansicht oben.
import { tick } from 'svelte';

/** @typedef {{ page: string, id: string }} Route */

/** @returns {Route} */
function readLocation() {
  const params = new URLSearchParams(location.search);
  return { page: params.get('seite') ?? 'start', id: params.get('id') ?? '' };
}

let current = $state(readLocation());

export const route = {
  get page() {
    return current.page;
  },
  get id() {
    return current.id;
  },
};

/** Adresse einer Ansicht; die Startansicht ist "?" (gleiche Seite ohne Parameter). */
export function href(page = 'start', id = '') {
  const params = new URLSearchParams();
  if (page !== 'start') params.set('seite', page);
  if (id) params.set('id', id);
  return `?${params.toString()}`;
}

/** Rollfeld der Ansicht (Hauptbereich der Schale) und das Fenster nach oben */
async function toTop() {
  await tick();
  document.getElementById('inhalt')?.scrollTo({ top: 0 });
  window.scrollTo({ top: 0 });
}

/** @param {string} url relative Adresse wie aus href() */
export function navigate(url) {
  const next = new URL(url, location.href);
  history.pushState(null, '', `${next.pathname}${next.search}`);
  current = readLocation();
  toTop();
}

/** Klickfänger und popstate; gibt die Aufräumfunktion zurück. */
export function startRouter() {
  /** @param {MouseEvent} event */
  const onclick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = /** @type {HTMLElement} */ (event.target)?.closest?.('a[href]');
    if (!anchor || anchor.getAttribute('target') || anchor.hasAttribute('download')) return;
    const raw = anchor.getAttribute('href') ?? '';
    if (raw.startsWith('#')) return;
    const url = new URL(raw, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return;
    event.preventDefault();
    navigate(raw);
  };
  const onpopstate = () => (current = readLocation());
  document.addEventListener('click', onclick);
  window.addEventListener('popstate', onpopstate);
  return () => {
    document.removeEventListener('click', onclick);
    window.removeEventListener('popstate', onpopstate);
  };
}
