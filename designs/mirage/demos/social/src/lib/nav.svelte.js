// Navigation: Einträge mit Zählern (Seitenleiste, Symbolleiste, untere Leiste) und der Weg zum Schreiben.
import { social } from './social.svelte.js';
import { route, href, navigate } from './router.svelte.js';
import { ui } from './ui.svelte.js';

/** Titel der Ansichten (Kopfleiste am Telefon, Seitentitel). */
export const VIEW_TITLES = {
  start: 'Start',
  suche: 'Entdecken',
  mitteilungen: 'Mitteilungen',
  nachrichten: 'Nachrichten',
  gemerkt: 'Gemerkt',
  profil: 'Profil',
};

/** Einträge der Hauptnavigation; phone markiert die fünf der unteren Leiste. */
export function navItems() {
  return [
    { view: 'start', icon: 'house', phone: true },
    { view: 'suche', icon: 'magnifying-glass', phone: true },
    { view: 'mitteilungen', icon: 'bell', phone: true, count: social.unreadNotifications, countLabel: 'ungelesen' },
    { view: 'nachrichten', icon: 'envelope', phone: true, count: social.unreadMessages, countLabel: 'neu' },
    { view: 'gemerkt', icon: 'bookmark', phone: false, count: 0, countLabel: '' },
    { view: 'profil', icon: 'user', phone: true, id: social.meId },
  ].map((item) => ({
    ...item,
    label: VIEW_TITLES[item.view],
    href: href(item.view, item.id),
    active: route.view === item.view && (item.view !== 'profil' || (route.id ?? social.meId) === social.meId),
  }));
}

/** Schreiben beginnen: am Telefon das Schreibblatt, sonst das Eingabefeld oben im Verlauf. */
export function startCompose() {
  if (window.matchMedia('(max-width: 47.99rem)').matches) {
    ui.composeOpen = true;
    return;
  }
  navigate('start');
  ui.focusComposer = true;
}
