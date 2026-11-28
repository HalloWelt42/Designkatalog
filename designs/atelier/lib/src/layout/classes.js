// Feste Klassenlisten der Gruppe layout, damit Tailwind jede Variante findet (keine zusammengesetzten Namen).
// Spalten schalten über die Breite des umgebenden Felds (Containerabfrage), nie über das Fenster (Lehre 8).
// Lücken kommen aus den festen Lücken der Werkbank (1.11: 1 bis 12 px, mal --at-faktor).

/** Spaltenzahl je Containerstufe: base gilt immer, @xs ab 20rem, @sm ab 24rem, @md ab 28rem Feldbreite usw. Spalten sind minmax(0, 1fr). */
export const GRID_COLS = {
  "base": { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5", 6: "grid-cols-6", 7: "grid-cols-7", 8: "grid-cols-8", 9: "grid-cols-9", 10: "grid-cols-10", 11: "grid-cols-11", 12: "grid-cols-12" },
  "@xs": { 1: "@xs:grid-cols-1", 2: "@xs:grid-cols-2", 3: "@xs:grid-cols-3", 4: "@xs:grid-cols-4", 5: "@xs:grid-cols-5", 6: "@xs:grid-cols-6", 7: "@xs:grid-cols-7", 8: "@xs:grid-cols-8", 9: "@xs:grid-cols-9", 10: "@xs:grid-cols-10", 11: "@xs:grid-cols-11", 12: "@xs:grid-cols-12" },
  "@sm": { 1: "@sm:grid-cols-1", 2: "@sm:grid-cols-2", 3: "@sm:grid-cols-3", 4: "@sm:grid-cols-4", 5: "@sm:grid-cols-5", 6: "@sm:grid-cols-6", 7: "@sm:grid-cols-7", 8: "@sm:grid-cols-8", 9: "@sm:grid-cols-9", 10: "@sm:grid-cols-10", 11: "@sm:grid-cols-11", 12: "@sm:grid-cols-12" },
  "@md": { 1: "@md:grid-cols-1", 2: "@md:grid-cols-2", 3: "@md:grid-cols-3", 4: "@md:grid-cols-4", 5: "@md:grid-cols-5", 6: "@md:grid-cols-6", 7: "@md:grid-cols-7", 8: "@md:grid-cols-8", 9: "@md:grid-cols-9", 10: "@md:grid-cols-10", 11: "@md:grid-cols-11", 12: "@md:grid-cols-12" },
  "@lg": { 1: "@lg:grid-cols-1", 2: "@lg:grid-cols-2", 3: "@lg:grid-cols-3", 4: "@lg:grid-cols-4", 5: "@lg:grid-cols-5", 6: "@lg:grid-cols-6", 7: "@lg:grid-cols-7", 8: "@lg:grid-cols-8", 9: "@lg:grid-cols-9", 10: "@lg:grid-cols-10", 11: "@lg:grid-cols-11", 12: "@lg:grid-cols-12" },
  "@xl": { 1: "@xl:grid-cols-1", 2: "@xl:grid-cols-2", 3: "@xl:grid-cols-3", 4: "@xl:grid-cols-4", 5: "@xl:grid-cols-5", 6: "@xl:grid-cols-6", 7: "@xl:grid-cols-7", 8: "@xl:grid-cols-8", 9: "@xl:grid-cols-9", 10: "@xl:grid-cols-10", 11: "@xl:grid-cols-11", 12: "@xl:grid-cols-12" },
  "@2xl": { 1: "@2xl:grid-cols-1", 2: "@2xl:grid-cols-2", 3: "@2xl:grid-cols-3", 4: "@2xl:grid-cols-4", 5: "@2xl:grid-cols-5", 6: "@2xl:grid-cols-6", 7: "@2xl:grid-cols-7", 8: "@2xl:grid-cols-8", 9: "@2xl:grid-cols-9", 10: "@2xl:grid-cols-10", 11: "@2xl:grid-cols-11", 12: "@2xl:grid-cols-12" },
  "@3xl": { 1: "@3xl:grid-cols-1", 2: "@3xl:grid-cols-2", 3: "@3xl:grid-cols-3", 4: "@3xl:grid-cols-4", 5: "@3xl:grid-cols-5", 6: "@3xl:grid-cols-6", 7: "@3xl:grid-cols-7", 8: "@3xl:grid-cols-8", 9: "@3xl:grid-cols-9", 10: "@3xl:grid-cols-10", 11: "@3xl:grid-cols-11", 12: "@3xl:grid-cols-12" },
  "@4xl": { 1: "@4xl:grid-cols-1", 2: "@4xl:grid-cols-2", 3: "@4xl:grid-cols-3", 4: "@4xl:grid-cols-4", 5: "@4xl:grid-cols-5", 6: "@4xl:grid-cols-6", 7: "@4xl:grid-cols-7", 8: "@4xl:grid-cols-8", 9: "@4xl:grid-cols-9", 10: "@4xl:grid-cols-10", 11: "@4xl:grid-cols-11", 12: "@4xl:grid-cols-12" },
  "@5xl": { 1: "@5xl:grid-cols-1", 2: "@5xl:grid-cols-2", 3: "@5xl:grid-cols-3", 4: "@5xl:grid-cols-4", 5: "@5xl:grid-cols-5", 6: "@5xl:grid-cols-6", 7: "@5xl:grid-cols-7", 8: "@5xl:grid-cols-8", 9: "@5xl:grid-cols-9", 10: "@5xl:grid-cols-10", 11: "@5xl:grid-cols-11", 12: "@5xl:grid-cols-12" },
};

/** Spaltenbreite je Feldbreite: so viele Spalten, wie mit dieser Mindestbreite (rem mal --at-faktor) passen */
export const GRID_MIN = {
  8: 'grid-cols-[repeat(auto-fill,minmax(min(100%,calc(8rem*var(--at-faktor))),1fr))]',
  12: 'grid-cols-[repeat(auto-fill,minmax(min(100%,calc(12rem*var(--at-faktor))),1fr))]',
  16: 'grid-cols-[repeat(auto-fill,minmax(min(100%,calc(16rem*var(--at-faktor))),1fr))]',
  20: 'grid-cols-[repeat(auto-fill,minmax(min(100%,calc(20rem*var(--at-faktor))),1fr))]',
};

/** Feste Lücken der Werkbank in px (1.11): 0, 1, 2, 3, 4, 5, 6, 8, 10, 12 */
export const GAP = { 0: 'gap-0', 1: 'gap-at-l1', 2: 'gap-at-l2', 3: 'gap-at-l3', 4: 'gap-at-l4', 5: 'gap-at-l5', 6: 'gap-at-l6', 8: 'gap-at-l8', 10: 'gap-at-l10', 12: 'gap-at-l12' };
export const GAP_X = { 0: 'gap-x-0', 1: 'gap-x-at-l1', 2: 'gap-x-at-l2', 3: 'gap-x-at-l3', 4: 'gap-x-at-l4', 5: 'gap-x-at-l5', 6: 'gap-x-at-l6', 8: 'gap-x-at-l8', 10: 'gap-x-at-l10', 12: 'gap-x-at-l12' };
export const GAP_Y = { 0: 'gap-y-0', 1: 'gap-y-at-l1', 2: 'gap-y-at-l2', 3: 'gap-y-at-l3', 4: 'gap-y-at-l4', 5: 'gap-y-at-l5', 6: 'gap-y-at-l6', 8: 'gap-y-at-l8', 10: 'gap-y-at-l10', 12: 'gap-y-at-l12' };
export const HEIGHT = { 0: 'h-0', 1: 'h-at-l1', 2: 'h-at-l2', 3: 'h-at-l3', 4: 'h-at-l4', 5: 'h-at-l5', 6: 'h-at-l6', 8: 'h-at-l8', 10: 'h-at-l10', 12: 'h-at-l12' };
export const WIDTH = { 0: 'w-0', 1: 'w-at-l1', 2: 'w-at-l2', 3: 'w-at-l3', 4: 'w-at-l4', 5: 'w-at-l5', 6: 'w-at-l6', 8: 'w-at-l8', 10: 'w-at-l10', 12: 'w-at-l12' };

/** Die Lücken als Liste (px) */
export const SPACE_STEPS = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

/** Raster in ganzen Teilen: zwei, drei oder vier gleich breite Spalten, Sprung nur auf ganze Teilungen */
export const RASTER = {
  1: 'at-raster',
  2: 'at-raster at-raster-zwei',
  3: 'at-raster at-raster-drei',
  4: 'at-raster at-raster-vier',
};

/** Breiten der Fenster und Dialoge (B13, G3), mal --at-faktor; ohne Seitenrand */
export const CONTAINER = {
  suche: 'max-w-[calc(35rem*var(--at-faktor))]',
  dialog: 'max-w-[calc(40rem*var(--at-faktor))]',
  einstellungen: 'max-w-[calc(47.5rem*var(--at-faktor))]',
  datei: 'max-w-[calc(53.75rem*var(--at-faktor))]',
  voll: '',
};
