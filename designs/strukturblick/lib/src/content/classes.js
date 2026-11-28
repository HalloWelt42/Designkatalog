// Gemeinsame Klassenlisten der Gruppe content (Vorgabe 1.13, A3, E5, E6, E7). Ganze Zeichenketten, damit Tailwind sie findet.
// Keine Liste enthält eine Breite (Lehre 1); Zeilenlängen setzen nur Langtexte (max-w in ch).

/** Überschriften je Stufe (Abschnitt 4 headings): Seitentitel, Tafeltitel, Zwischentitel in Akzent, tiefe Ebene */
export const HEADING_VARIANTS = {
  page: 'text-sb-seitentitel font-semibold leading-[1.2] text-sb-text-1',
  title: 'text-sb-titel font-semibold leading-[1.25] text-sb-text-1',
  section: 'text-sb-titel font-semibold leading-[1.25] text-sb-akzent',
  sub: 'text-sb-gross font-semibold leading-[1.3] text-sb-text-1',
};

/** Etikett (Überzeile, Kartentitel): --marke 600, Großbuchstaben, 0,06em */
export const EYEBROW = 'sb-etikett';

/** Einleitung: Nebentext, Zeilenlänge 75ch; article ist die Lesegröße des Lexikons */
export const LEAD_SIZES = {
  page: 'text-sb-gross leading-[1.45] text-sb-text-2',
  article: 'text-sb-titel leading-[1.55] text-sb-text-1',
};

/** Code im Text (.ez-erklaerung code): Mono in einer Mulde */
export const CODE_INLINE = 'bg-sb-mulde px-1 font-sb-mono sb-mulde whitespace-nowrap';

/** Codeblock (.ez-code): eingelassen beschreibbar, Mono, rollt waagrecht, bricht nie um */
export const CODE_BLOCK = 'm-0 overflow-x-auto p-3 font-sb-mono leading-[1.6] whitespace-pre text-sb-text-1 sb-mulde';

/** Tastenkappe (.taste): eingelassen, Ecke 3 px, Mono in Etikettgröße, mindestens 1,6em breit */
export const KBD =
  'inline-block min-w-[1.6em] rounded-sb-knopf bg-sb-mulde px-1.5 text-center font-sb-mono text-sb-marke leading-[1.6] font-normal not-italic text-sb-text-2 whitespace-nowrap sb-mulde';

/** Markierte Stelle im Text (.af-mark): Treffer einer Suche */
export const MARK = 'bg-sb-warn-weich px-[3px] font-semibold text-sb-warn';

/** Tabelle (.ez-tabelle): Kopf Zweitfläche, Zeilen in Zeilenhöhe, Zebra, gewählt */
export const TABLE_HEAD = 'bg-sb-panel-2 px-3 py-2 text-left text-sb-marke font-semibold whitespace-nowrap text-sb-text-3 sb-linie-unten';
export const TABLE_CELL = 'h-(--sb-zeile) px-3 py-1.5 align-middle sb-linie-unten';
/** Zelle einer wählbaren Zeile auf Tippgeräten: mindestens 44 px (die Höhe einer Zelle wirkt als Mindesthöhe) */
export const TABLE_CELL_TOUCH = 'pointer-coarse:h-11';
