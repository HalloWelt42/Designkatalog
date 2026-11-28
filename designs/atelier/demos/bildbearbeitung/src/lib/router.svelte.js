// Ansichten über die Adresse: ?seite=<name>&id=<kennung>. route spiegelt location.search; Wechsel per
// history.pushState, Zurück und Vor über popstate. Ohne Parameter gilt die Startansicht.
// Seiten: start, ebene (id = Ebene), dokument (id = Dokument), raster, menue (id = Menü), kontext (id = flaeche | ebene).

export const route = $state({ page: 'start', id: '', stand: 0 });

function read() {
  const params = new URLSearchParams(location.search);
  route.page = params.get('seite') ?? 'start';
  route.id = params.get('id') ?? '';
  route.stand++;
}

/** Adresse einer Ansicht; leere Werte fallen weg @param {Record<string, string | undefined>} params */
export function href(params = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  const text = search.toString();
  return text ? `?${text}` : location.pathname;
}

/** Wechselt die Ansicht, ohne die Seite neu zu laden @param {Record<string, string | undefined>} params */
export function navigate(params) {
  const url = href(params);
  if (url === `${location.search}` || (url === location.pathname && !location.search)) return;
  history.pushState(null, '', url);
  read();
}

/** Startet den Router und gibt die Aufräumfunktion zurück */
export function startRouter() {
  read();
  const onPop = () => read();
  addEventListener('popstate', onPop);
  return () => removeEventListener('popstate', onPop);
}
