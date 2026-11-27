// Ansichten über die Adresse: ?seite=<name>&id=<kennung>&abschnitt=<anker>. Startansicht ohne Parameter.
// Abschnitte als Parameter statt Sprungmarke mit #, damit jede Adresse ein sauberer Pfad bleibt.
// Ein zentraler Klickfänger leitet alle Verweise auf dieselbe Seite (auch aus Bauteilen der Bibliothek)
// über history.pushState um; Zurück und Vor laufen über popstate.
import { tick } from 'svelte';

/** @typedef {{ page: string, id: string, hash: string }} Route */

/** @returns {Route} */
function readLocation() {
  const params = new URLSearchParams(location.search);
  return { page: params.get('seite') ?? 'start', id: params.get('id') ?? '', hash: params.get('abschnitt') ?? '' };
}

let current = $state(readLocation());

export const route = {
  get page() {
    return current.page;
  },
  get id() {
    return current.id;
  },
  get hash() {
    return current.hash;
  },
};

/** Adresse einer Ansicht; die Startansicht ist "?" (gleiche Seite ohne Parameter). */
export function href(page = 'start', id = '', hash = '') {
  const params = new URLSearchParams();
  if (page !== 'start') params.set('seite', page);
  if (id) params.set('id', id);
  if (hash) params.set('abschnitt', hash);
  return `?${params.toString()}`;
}

/** Nach dem Zeichnen zur Sprungmarke bzw. nach oben; innerhalb derselben Ansicht weich (außer bei reduzierter Bewegung). */
async function scrollAfterRender(hash, sameView) {
  await tick();
  const smooth = sameView && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = smooth ? 'smooth' : 'auto';
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ block: 'start', behavior });
  else window.scrollTo({ top: 0, behavior });
}

/** @param {string} url relative Adresse wie aus href() */
export function navigate(url) {
  const next = new URL(url, location.href);
  const before = current;
  history.pushState(null, '', `${next.pathname}${next.search}`);
  current = readLocation();
  scrollAfterRender(current.hash, before.page === current.page && before.id === current.id);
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
    // auch Sprungmarken in derselben Ansicht selbst führen: "?#x" und "" sind für den Browser verschiedene
    // Adressen und würden die Seite neu laden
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
