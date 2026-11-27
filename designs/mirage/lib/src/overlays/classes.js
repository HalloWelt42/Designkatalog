// Gemeinsame Klassenlisten der Überlagerungen und der Navigation (immer vollständige Zeichenketten).

/** Sichtbarer Tastaturfokus im Violett der Vorlage */
export const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70';

/** Panel der Aufklappmenüs (Nav-Dropdown A4): weiß, dunkel Mirage, feiner Ring, weicher Schatten */
export const PANEL =
  'rounded-xl bg-white shadow-xl ring-1 shadow-black/5 ring-zinc-200/80 dark:bg-mirage dark:text-white dark:ring-zinc-700/70';

/** Pillen-Taste der Kopfleiste (A3/A5) in Ruhe und offen */
export const PILL_IDLE = 'bg-zinc-200/60 hover:bg-zinc-200 dark:bg-slate-950/30 dark:hover:bg-cloud/70';
export const PILL_OPEN = 'bg-violet-300/70 dark:bg-cloud';
export const PILL_RING = 'dark:ring-1 dark:ring-slate-700/50 dark:ring-inset';

/** Abdunklung hinter Dialog und Schublade (A13) */
export const BACKDROP = 'fixed inset-0 z-50 bg-black/50 backdrop-blur-xs';

/** Schließen-Taste oben rechts (A13) */
export const CLOSE_BUTTON =
  'absolute top-4 right-4 rounded-lg p-2 text-gray-400 transition duration-200 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-200';
