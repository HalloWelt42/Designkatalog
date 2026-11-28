// Feste Klassenlisten der Gruppe forms (Vorgabe 4.E1 bis E4, Farbrollen 1.2.3). Eine Quelle für alle Felder.
// Grundlage ist das Eingabefeld der Anmeldung (E4): 40 px hoch, Unterkante eine Spur dunkler, dunkel 10 % Weiß.
// Fokus im Hauptakzent Violett (Rahmen plus 1 px Ring aus dem Formular-Plugin), Fehler rot, Erfolg smaragd.
// Schrift 16 px auf Telefonen (kein Zoom beim Antippen), ab sm 14 px.

/** Fläche, Rahmen, Schrift und Zustände eines Feldes, ohne Breite, Rundung, Schatten und Maße. */
export const CONTROL_BASE = [
  'appearance-none border bg-white text-zinc-700 placeholder-zinc-400 transition duration-200',
  'border-zinc-200 border-b-zinc-300/80',
  'focus:border-violet-400 focus:ring-violet-400 focus:outline-none',
  'disabled:cursor-not-allowed disabled:border-b-zinc-200 disabled:text-zinc-500 disabled:placeholder-zinc-400/70',
  'aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500',
  'data-valid:border-emerald-500 data-valid:focus:border-emerald-500 data-valid:focus:ring-emerald-500',
  'dark:border-white/10 dark:bg-white/10 dark:text-zinc-300 dark:placeholder-zinc-400 dark:focus:border-violet-400',
  'dark:disabled:border-white/5 dark:disabled:bg-white/[7%] dark:disabled:text-zinc-400 dark:disabled:placeholder-zinc-500',
  'dark:aria-invalid:border-red-500 dark:data-valid:border-emerald-500',
].join(' ');

/** Feld über die volle Breite seines Behälters: Fläche wie CONTROL_BASE. Feste Größen (Einmalcode) nehmen CONTROL_BASE. */
export const CONTROL_SURFACE = `block w-full min-w-0 ${CONTROL_BASE}`;

/** Schriftgröße der Felder: 16 px auf Telefonen, ab sm 14 px. */
export const CONTROL_TEXT = 'text-base sm:text-sm';

/** Rundung und Schatten des Standardfeldes. */
export const CONTROL_SHAPE = 'rounded-lg shadow-xs disabled:shadow-none aria-invalid:shadow-none dark:shadow-none';

/** Pillenfeld (E1 Newsletter, Kurs): größer, 12 px Rundung, dunkel gray-800. */
export const PILL_SURFACE = [
  'block w-full min-w-0 appearance-none rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition duration-200',
  'focus:border-violet-400 focus:ring-violet-400 focus:outline-none',
  'disabled:cursor-not-allowed disabled:opacity-60',
  'aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500',
  'data-valid:border-emerald-500 data-valid:focus:ring-emerald-500',
  'dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:border-violet-400',
  'dark:aria-invalid:border-red-500 dark:data-valid:border-emerald-500',
].join(' ');

/** Höhe und Zeilenhöhe eines einzeiligen Feldes. */
export const INPUT_BOX = 'h-10 pointer-coarse:h-11 py-2 leading-[1.375rem]';
export const PILL_BOX = 'py-3 leading-6';

/** Innenabstand am Anfang (mit oder ohne führendes Symbol) und am Ende (Anzahl der Zusätze rechts). */
export const PAD_START = { default: { 0: 'ps-3', 1: 'ps-10' }, pill: { 0: 'ps-4', 1: 'ps-11' } };
export const PAD_END = { default: { 0: 'pe-3', 1: 'pe-10', 2: 'pe-20' }, pill: { 0: 'pe-4', 1: 'pe-11', 2: 'pe-20' } };

/** Beschriftung, Beschreibung, Meldungen (E4). */
export const LABEL = 'inline-flex items-center text-sm font-medium text-zinc-800 dark:text-white';
export const DESCRIPTION = 'text-sm text-zinc-500 dark:text-white/60';
export const MESSAGE = {
  error: 'text-sm font-medium text-red-500 dark:text-red-400',
  success: 'text-sm font-medium text-emerald-600 dark:text-emerald-400',
  warning: 'text-sm font-medium text-amber-600 dark:text-amber-400',
  hint: 'text-sm text-zinc-500 dark:text-white/60',
};

/** Zusätze links und rechts im Feld (Symbol, Ladekreis, Taste). */
export const ADORN_START = 'pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3 text-zinc-400 dark:text-zinc-500';
export const ADORN_END = 'absolute inset-y-0 end-0 flex items-center gap-x-1.5 pe-2 text-xs text-zinc-400';

/** Kleine Taste im Feld (Sichtbarkeit, Kalender, Leeren): wie die Sichtbarkeits-Taste der Anmeldung. */
export const FIELD_BUTTON =
  'relative inline-flex size-8 items-center justify-center rounded-md bg-transparent text-zinc-500 transition duration-200 hover:bg-zinc-800/5 hover:text-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 disabled:pointer-events-none disabled:opacity-75 dark:text-zinc-400 dark:hover:bg-white/15 dark:hover:text-white';

/** Kästchen und Kreise (E3, UI-Bibliothek): 18 px, Akzentfläche wenn gewählt. */
export const CHOICE_BOX = [
  'peer size-[1.125rem] appearance-none border border-zinc-300 bg-white shadow-xs transition duration-150 [grid-area:1/1]',
  'checked:border-transparent checked:bg-accent checked:bg-none checked:shadow-none',
  'focus:ring-0 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
  'disabled:cursor-default disabled:border-zinc-200 disabled:opacity-75 disabled:shadow-none [&:disabled:checked]:opacity-50',
  'aria-invalid:border-red-500 data-invalid:border-red-500',
  'dark:border-white/10 dark:bg-white/10 dark:checked:border-transparent dark:checked:bg-accent dark:focus-visible:ring-offset-night',
  'dark:disabled:border-white/5 dark:aria-invalid:border-red-500 dark:data-invalid:border-red-500',
].join(' ');

/** Schwebende Fläche für Listen und Kalender (A4 Dropdown-Panel). */
export const PANEL =
  'rounded-xl bg-white shadow-xl ring-1 shadow-black/5 ring-zinc-200/80 dark:bg-mirage dark:text-white dark:ring-zinc-700/70';

/** Eintrag in Listen: Ruhe und markiert (A4 Menüeintrag, Hover-Farben hell Limette, dunkel Violett). */
export const OPTION = 'flex cursor-pointer items-center gap-3 rounded-lg py-2 pr-3 pl-2 text-sm ring-1 transition select-none';
export const OPTION_IDLE = 'ring-transparent';
export const OPTION_ACTIVE = 'bg-snow-flurry-50/70 ring-snow-flurry-100 dark:bg-violet-400/40 dark:ring-violet-400/70';
