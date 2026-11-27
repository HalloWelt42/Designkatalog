// Ansichten über die Adresse: ?seite=<name>&id=<kennung>, mit history.pushState und popstate.
// Ohne Parameter gilt die Startansicht. Jeder Wechsel zeigt kurz Platzhalter (loading), wie beim Nachladen.
import { reducedMotion } from './theme.svelte.js';

export const VIEWS = ['start', 'suche', 'mitteilungen', 'nachrichten', 'gemerkt', 'profil'];
const LOADING_MS = reducedMotion ? 250 : 450;

export const route = $state({ view: 'start', id: /** @type {string | null} */ (null), loading: false });

let timer;

function read() {
  const params = new URLSearchParams(location.search);
  const view = params.get('seite') ?? 'start';
  route.view = VIEWS.includes(view) ? view : 'start';
  route.id = params.get('id');
}

function settle() {
  clearTimeout(timer);
  route.loading = true;
  timer = setTimeout(() => (route.loading = false), LOADING_MS);
}

/** Adresse einer Ansicht; übrige Parameter der Seite bleiben erhalten. */
export function href(view, id = null) {
  const params = new URLSearchParams(location.search);
  params.delete('seite');
  params.delete('id');
  if (view !== 'start') params.set('seite', view);
  if (id) params.set('id', id);
  const query = params.toString();
  return query ? `?${query}` : location.pathname;
}

export function navigate(view, id = null, { replace = false } = {}) {
  const target = href(view, id);
  if (target === (location.search || location.pathname)) return;
  history[replace ? 'replaceState' : 'pushState'](null, '', target);
  read();
  settle();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Klicks auf eigene Verweise (?seite=...) abfangen, damit sie ohne Neuladen wechseln. Strg/Befehl öffnet weiter neu. */
export function interceptLinks(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link || link.target) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash) return;
  event.preventDefault();
  navigate(url.searchParams.get('seite') ?? 'start', url.searchParams.get('id'));
}

read();
window.addEventListener('popstate', () => {
  read();
  settle();
});
