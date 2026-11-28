// Ansichten über die Adresse: ?seite=<name>&id=<kennung>, mit history.pushState und popstate. Ohne Parameter gilt die
// Startansicht. Ein Klickfänger leitet alle Verweise auf dieselbe Seite (auch aus Bauteilen der Bibliothek) um.
import { tick } from 'svelte';

const read = () => {
  const params = new URLSearchParams(location.search);
  return { page: params.get('seite') ?? 'start', id: params.get('id') ?? '' };
};

let current = $state(read());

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

/** Rollfelder der Hülle nach oben, damit eine neue Ansicht oben beginnt */
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'auto' });
  document.querySelectorAll('[data-el="kiste/app-shell"] main').forEach((el) => (el.scrollTop = 0));
}

/** @param {string} url relative Adresse wie aus href() */
export async function navigate(url) {
  const next = new URL(url, location.href);
  if (next.search === location.search) return;
  history.pushState(null, '', `${next.pathname}${next.search}`);
  current = read();
  await tick();
  scrollTop();
}

/** Klickfänger und popstate; gibt die Aufräumfunktion zurück. */
export function startRouter() {
  /** @param {MouseEvent} event */
  const onclick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = /** @type {HTMLElement} */ (event.target)?.closest?.('a[href]');
    if (!anchor || anchor.getAttribute('target') || anchor.hasAttribute('download')) return;
    const raw = anchor.getAttribute('href') ?? '';
    if (!raw.startsWith('?')) return;
    event.preventDefault();
    navigate(raw);
  };
  const onpopstate = () => (current = read());
  document.addEventListener('click', onclick);
  window.addEventListener('popstate', onpopstate);
  return () => {
    document.removeEventListener('click', onclick);
    window.removeEventListener('popstate', onpopstate);
  };
}
