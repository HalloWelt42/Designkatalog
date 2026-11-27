// Feste Klassenlisten der Hilfen, damit Bauteile sie unverändert übernehmen können (Tailwind findet sie hier).

// Tastaturfokus: Vorbild Partnerkarte (ring-2 blue-500 60 %), nur bei Tastaturbedienung sichtbar
export const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60';
// Mit Abstand zum Element wie beim Formularknopf (ring-gray-500, 2 px Versatz auf Seitengrund)
export const FOCUS_RING_OFFSET =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-gray-400 dark:focus-visible:ring-offset-night';
// Nach innen für Flächen, die am Rand abschneiden (Bildfläche im Karussell)
export const FOCUS_RING_INSET = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset';

// Bewegung beim Überfahren; Verschiebungen nur ohne reduzierte Bewegung (motion-safe)
export const HOVER_LIFT = 'transition duration-200 will-change-transform motion-safe:hover:-translate-y-0.5';
export const HOVER_LIFT_LG =
  'transition duration-300 will-change-transform hover:shadow-lg motion-safe:hover:-translate-y-1 dark:hover:shadow-gray-900/30';
export const HOVER_SCALE = 'transition duration-200 will-change-transform motion-safe:hover:scale-105';
export const HOVER_NUDGE = 'transition duration-200 will-change-transform motion-safe:group-hover:translate-x-1';

export const LINE_CLAMP = { 2: 'line-clamp-2', 3: 'line-clamp-3', 4: 'line-clamp-4' };
