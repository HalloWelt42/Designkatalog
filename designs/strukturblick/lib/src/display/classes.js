// Gemeinsame Klassenlisten der Gruppe display (Vorgabe A6, A7, A13). Ganze Zeichenketten, damit Tailwind sie findet.
// Marken haben keine Ecken, keinen Rand und erben die Schrift (im Baum Mono, sonst Barlow), außer font ist gesetzt.

/** Abzeichen (.abzeichen): getönte deckende Fläche, Schrift in der vollen Farbe */
export const BADGE_BASE =
  'inline-flex shrink-0 items-center gap-1 px-[7px] py-px text-sb-marke leading-[1.4] font-semibold tracking-[0.02em] whitespace-nowrap';

export const BADGE_TONES = {
  accent: 'bg-sb-akzent-weich text-sb-akzent',
  second: 'bg-sb-zweit-weich text-sb-zweit',
  good: 'bg-sb-gut-weich text-sb-gut',
  warn: 'bg-sb-warn-weich text-sb-warn',
  error: 'bg-sb-fehler-weich text-sb-fehler',
  null: 'bg-sb-mulde text-sb-text-3',
};

/** Schrift der Marke: erben (Vorgabe), Barlow (in Tabellenzellen) oder Mono */
export const BADGE_FONTS = {
  inherit: '',
  sans: 'font-sb',
  mono: 'font-sb-mono',
};

/** Typmarke im Baum (.knoten .art): eingelassen, Schrift --sb-text-2; tinted färbt die Schrift nach Typ */
export const TYPE_BADGE_BASE = 'inline-flex shrink-0 items-center gap-1 bg-sb-mulde px-1.5 text-sb-marke whitespace-nowrap sb-mulde';

/** Zähler (.zahl): Mono, Etikettgröße, leise */
export const COUNTER_BASE = 'font-sb-mono text-sb-marke tabular-nums whitespace-nowrap';
export const COUNTER_TONES = {
  muted: 'text-sb-text-3',
  strong: 'text-sb-text-1',
  accent: 'text-sb-akzent',
};

/** Lampe (.punkt): 9 px rund, leuchtet mit --sb-leuchten; ruhig ohne Schein */
export const DOT_BASE = 'inline-block size-[9px] shrink-0 rounded-full';
export const DOT_TONES = {
  good: 'bg-sb-gut shadow-[0_0_calc(8px*var(--sb-leuchten))_var(--sb-gut)]',
  warn: 'bg-sb-warn shadow-[0_0_calc(8px*var(--sb-leuchten))_var(--sb-warn)]',
  error: 'bg-sb-fehler shadow-[0_0_calc(8px*var(--sb-leuchten))_var(--sb-fehler)]',
  idle: 'bg-sb-text-3',
};
/** Punkt ohne Schein, 8 px (Reiter: wird abgelegt) */
export const DOT_PLAIN = {
  good: 'bg-sb-gut',
  warn: 'bg-sb-warn',
  error: 'bg-sb-fehler',
  idle: 'bg-sb-text-3',
};

/** Chip (.br-chip, .tz-chip): weicher Akzent mit Lichtkante, rechts das Schließen */
export const CHIP_BASE = 'inline-flex shrink-0 items-stretch bg-sb-akzent-weich text-sb-text-1 whitespace-nowrap sb-lichtkante';
export const CHIP_SIZES = {
  md: 'min-h-[calc(var(--sb-knopf-hoehe)-0.375rem)] text-sb-klein',
  lg: 'min-h-10 rounded-sb-knopf text-sb-klein',
};

/** Karte (.karte, B13): erhaben in Ruhe, Innenrand 12 px; Wurzel h-full, Fuß mt-auto (Lehre 9) */
export const CARD = 'flex h-full min-w-0 flex-col bg-sb-panel p-3 sb-erhaben';
/** Kartentitel (.karte-titel): Etikett, rechts ein Teil in normaler Schreibung */
export const CARD_TITLE = 'm-0 mb-2 flex items-center gap-2 sb-etikett';

/** Wertfeld (.wertfeld): eingelassen beschreibbar, Mono, bricht an jeder Stelle um */
export const VALUE_FIELD = 'bg-sb-eingabe px-3 py-2 font-sb-mono [overflow-wrap:anywhere] sb-mulde';

/** Balken (A14): eingelassene Mulde, Höhen je Einsatz */
export const METER_SIZES = {
  xs: 'h-1.5', // 6 px: Verteilung, Facetten
  sm: 'h-2', // 8 px: Profilbalken, SQL-Ergebnis, Ladebalken
  md: 'h-2.5', // 10 px: Vorschau Bereinigen
  lg: 'h-3.5', // 14 px: Belegung der Ablage
};
export const METER_FILLS = {
  accent: 'bg-sb-akzent-flaeche',
  muted: 'bg-sb-rand-2',
  second: 'bg-sb-zweit',
  good: 'bg-sb-gut',
  warn: 'bg-sb-warn',
  error: 'bg-sb-fehler-weich',
  liste: 'bg-sb-typ-liste',
  text: 'bg-sb-typ-text',
  zahl: 'bg-sb-typ-zahl',
  objekt: 'bg-sb-typ-objekt',
  bool: 'bg-sb-typ-bool',
  null: 'bg-sb-typ-null',
};

/** Kennzahl-Kachel (.an-kachel) */
export const STAT_TILE = 'flex h-full min-w-0 flex-col bg-sb-panel p-3 sb-erhaben';

/** Zeile einer Ansicht in Zeilenhöhe: Zebra, Hover weicher Akzent, gewählt, Treffer */
export const ROW_STATES = {
  idle: 'hover:bg-sb-akzent-weich',
  selected: 'bg-sb-gewaehlt',
  match: 'bg-sb-zweit-weich hover:bg-sb-akzent-weich',
};

/** Eingelassene Art im Baum, Graph und Editor (.art, .an-wk-art, .ed-gefaltet) */
export const WELL_TAG = 'inline-flex shrink-0 items-center bg-sb-mulde px-1.5 text-sb-marke text-sb-text-2 whitespace-nowrap sb-mulde';

/** Wertmarken (A13) */
export const VALUE_MARKS = {
  plain: 'inline-block bg-sb-mulde px-1.5 font-sb-mono text-sb-klein whitespace-pre sb-mulde',
  before: 'inline-block min-w-0 truncate bg-sb-diff-weg px-[5px] font-sb-mono whitespace-pre',
  after: 'inline-block min-w-0 truncate bg-sb-diff-hinzu px-[5px] font-sb-mono whitespace-pre',
  setting: 'inline-flex items-center gap-1 bg-sb-mulde px-[7px] py-px text-sb-marke text-sb-text-2 whitespace-nowrap sb-mulde',
  variant: 'inline-flex items-center gap-2 bg-sb-eingabe px-2 py-0.5 font-sb-mono text-sb-klein whitespace-pre sb-mulde',
  old: 'text-sb-text-3 line-through',
  lost: 'bg-sb-fehler-weich text-sb-fehler line-through',
};

/** Sprachen der Abfrage (D1, D2): Wert, Name, Syntax */
export const QUERY_LANGS = [
  { value: 'jq', label: 'jq', syntax: 'jq' },
  { value: 'sql', label: 'SQL', syntax: 'sql' },
  { value: 'jsonpath', label: 'JSONPath', syntax: 'jsonpath' },
  { value: 'suche', label: 'Suche', syntax: 'text' },
];
