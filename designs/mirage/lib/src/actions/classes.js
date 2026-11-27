// Feste Klassenlisten der Gruppe actions (Vorgabe 4.B, 4.E5, A7). Vollständige Zeichenketten, damit Tailwind sie findet.

/** Tastaturfokus: Hauptakzent Violett mit Abstand zum Grund (Vorgabe 7.10 empfiehlt sichtbare Ringe). */
export const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night';

/** Fokusring für Gefahr-Knöpfe in Rot. */
export const FOCUS_RING_DANGER =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night';

/** Deaktiviert wie in der Vorlage: halbe Deckkraft, Zeiger gesperrt. Für Verweise über aria-disabled. */
export const DISABLED =
  'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

/** Flächen der Knopf-Varianten (hell, Hover, dunkel). */
export const BUTTON_VARIANTS = {
  // B1 Formular: dunkle Fläche, dunkel Indigo 80 %
  primary: 'bg-zinc-800 text-white hover:bg-zinc-900 dark:bg-indigo-700/80 dark:hover:bg-indigo-900',
  // B1 Groß invertiert: dunkel weiße Fläche mit schwarzer Schrift
  contrast: 'bg-zinc-800 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200',
  // B2 Grau Block
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300/80 dark:bg-slate-700/30 dark:text-white dark:hover:bg-slate-700/40',
  // B3 Rahmen
  outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800',
  // B4 Lila-Indigo
  gradient: 'bg-gradient-to-r from-purple-600 to-indigo-600 font-semibold text-white shadow-md hover:from-purple-700 hover:to-indigo-700 hover:shadow-lg dark:hover:shadow-transparent',
  // B5 Smaragd
  accent: 'bg-emerald-600 font-semibold text-white hover:bg-emerald-700',
  // B5 Limette (Förderer)
  lime: 'bg-white/50 hover:bg-white/80 dark:bg-lime-soft dark:text-black dark:hover:bg-lime-300',
  // B5 Akzent dunkel violett (Abo-Modal)
  orchid: 'bg-zinc-800 text-white hover:bg-zinc-900 dark:bg-orchid dark:text-black dark:hover:bg-orchid-light',
  // B5 Weiß auf Verlauf
  white: 'bg-white font-semibold text-violet-700 hover:bg-violet-50',
  // B13 Glas: auf Verläufen und Bildflächen
  glass: 'bg-black/20 text-white ring-1 ring-white/10 backdrop-blur-sm hover:bg-black/30 dark:bg-slate-500/20 dark:hover:bg-slate-500/30',
  // E5 Geist
  ghost: 'bg-transparent text-zinc-800 hover:bg-zinc-800/5 dark:text-white dark:hover:bg-white/15',
  // E5 Gefüllt leise
  soft: 'bg-zinc-800/5 text-zinc-800 hover:bg-zinc-800/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20',
  // B6 Textknopf in Farbe des Pfeil-Links
  text: 'text-gray-700 hover:text-gray-900 dark:text-slate-300 dark:hover:text-white',
  // ergänzt: Gefahr gefüllt (Farbrolle Fehler)
  danger: 'bg-red-600 text-white hover:bg-red-700 dark:bg-red-600/80 dark:hover:bg-red-600',
  // B12 rote Rundtaste als leiser Gefahr-Knopf
  'danger-soft': 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40',
};

/** Größen: Innenabstand und Schrift, Abstand zwischen Symbol und Text, Rundung bei Form "rounded". */
export const BUTTON_SIZES = {
  sm: { box: 'px-4 py-2 text-sm', gap: 'gap-1.5', radius: 'rounded-lg', icon: 'text-xs', arrow: 'size-3.5' },
  md: { box: 'px-6 py-3 text-sm', gap: 'gap-2', radius: 'rounded-xl', icon: 'text-sm', arrow: 'size-4' },
  lg: { box: 'px-7 py-4 text-base', gap: 'gap-2.5', radius: 'rounded-2xl', icon: 'text-base', arrow: 'size-4' },
};

/** Textknopf ohne Fläche: nur senkrechter Abstand. */
export const TEXT_BUTTON_SIZES = {
  sm: 'px-1 py-1 text-sm',
  md: 'px-1 py-1.5 text-sm',
  lg: 'px-1 py-2 text-base',
};

/** Symbolknöpfe (B12, B13, E4 Sichtbarkeits-Taste). */
export const ICON_BUTTON_VARIANTS = {
  ghost: 'bg-transparent text-zinc-500 duration-200 hover:bg-zinc-800/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/15 dark:hover:text-white',
  soft: 'bg-zinc-800/5 text-zinc-800 duration-200 hover:bg-zinc-800/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20',
  solid: 'bg-zinc-800 text-white duration-200 hover:bg-zinc-900 dark:bg-indigo-700/80 dark:hover:bg-indigo-900',
  danger: 'bg-red-50 text-red-600 duration-200 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40',
  glass: 'bg-black/20 text-white ring-1 ring-white/10 backdrop-blur-sm duration-300 ease-in-out will-change-transform hover:text-lime-glow motion-safe:hover:scale-110 dark:bg-slate-500/20 dark:hover:text-iris',
};

export const ICON_BUTTON_SIZES = {
  sm: { box: 'size-8', icon: 'text-sm', radius: 'rounded-md' },
  md: { box: 'size-10', icon: 'text-base', radius: 'rounded-lg' },
  lg: { box: 'size-12', icon: 'text-lg', radius: 'rounded-xl' },
};
