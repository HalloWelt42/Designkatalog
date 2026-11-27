// Hauptbereiche der Demo: eine Liste für Seitenleiste (Rechner, Tablet) und untere Leiste (Telefon).
export const sections = [
  { id: 'start', label: 'Start', icon: 'house' },
  { id: 'suche', label: 'Suche', icon: 'magnifying-glass' },
  { id: 'bibliothek', label: 'Bibliothek', icon: 'layer-group' },
  { id: 'listen', label: 'Wiedergabelisten', short: 'Listen', icon: 'list-ul' },
];

/** Zu welchem Bereich eine Ansicht gehört (Album zur Bibliothek, einzelne Liste zu den Listen). */
export function sectionOf(seite) {
  if (seite === 'album') return 'bibliothek';
  if (seite === 'liste') return 'listen';
  return sections.some((section) => section.id === seite) ? seite : 'start';
}
