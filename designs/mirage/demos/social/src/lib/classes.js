// Feste Klassenlisten der Seite im Stil der Mirage-Rollen (Vorgabe 1.2.3). Vollständige Zeichenketten für Tailwind.

/** Standardkarte der Unterseiten: hell gray-100, dunkel mirage, 16 px Rundung. */
export const CARD = 'rounded-2xl bg-gray-100 dark:bg-mirage';

/** Innenfläche in Karten: hell weiß 50 %, dunkel slate-950 30 %. */
export const INSET = 'rounded-xl bg-white/60 dark:bg-slate-950/30';

/** Aktions-Pille unter Beiträgen, gebaut wie die Pillen-Taste der Kopfleiste (A3): Form, dann je ein Zustand. */
export const PILL =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-3.5 text-sm transition duration-200 select-none dark:ring-1 dark:ring-inset max-md:min-h-11';
export const PILL_IDLE =
  'bg-zinc-200/60 text-gray-600 hover:bg-zinc-200 hover:text-gray-900 dark:bg-slate-950/30 dark:text-zinc-400 dark:ring-slate-700/50 dark:hover:bg-cloud/70 dark:hover:text-white';
/** Gedrückt (offen, gemerkt) wie die offene Pillen-Taste: hell violet-300/70, dunkel cloud. */
export const PILL_ON = 'bg-violet-300/70 text-gray-900 hover:bg-violet-300 dark:bg-cloud dark:text-white dark:ring-violet-400/40';
/** Gefällt mir: Rosa als eigene Rolle für Zuneigung. */
export const PILL_LIKED =
  'bg-rose-100 text-rose-700 hover:bg-rose-200/70 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30 dark:hover:bg-rose-500/25';

/** Sichtbarer Tastaturfokus im Violett der Vorlage. */
export const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night';

/** Navigationseintrag in Ruhe und aktiv (aktiv wie die Doku-Navigation: violet-100, dunkel violet-950/50). */
export const NAV_IDLE = 'text-gray-600 hover:bg-zinc-200/60 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-cloud/50 dark:hover:text-white';
export const NAV_ACTIVE = 'bg-violet-100 font-medium text-gray-900 dark:bg-violet-950/50 dark:text-white';

/** Überzeile eines Seitenkastens. */
export const EYEBROW = 'text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400';

/** Gedämpfter Text, Sekundärtext. */
export const MUTED = 'text-gray-500 dark:text-zinc-500';
export const SECONDARY = 'text-gray-600 dark:text-zinc-400';
