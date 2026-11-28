// Feste Klassenlisten, damit Tailwind jede Variante findet (keine zusammengesetzten Namen).
// Spalten schalten über die Breite des umgebenden Felds (Containerabfrage), nie über das Fenster (Lehre 8).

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

/** So viele Spalten, wie mit dieser Mindestbreite passen (auto-fill); nie breiter als das Feld */
export const GRID_MIN = {
  10: 'grid-cols-[repeat(auto-fill,minmax(min(100%,10rem),1fr))]',
  12: 'grid-cols-[repeat(auto-fill,minmax(min(100%,12.5rem),1fr))]',
  13: 'grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))]',
  16: 'grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))]',
  20: 'grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))]',
};

/**
 * Raster der Vorgabe (C30, B27, C14): Kacheln ab 200 px, Karten ab 208 px, Zwei, Drei (unter 520 px Feldbreite
 * untereinander), Detail (Inhalt und Seitenspalte 280 px, unter 760 px untereinander), Handy-Kacheln drei je Reihe.
 * Lücken nach der Quelle: Kacheln und Karten 12, Zwei 24, Drei 12, Detail 32.
 */
export const PATTERNS = {
  kacheln: 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,12.5rem),1fr))] gap-3',
  karten: 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-3',
  zwei: 'grid grid-cols-2 items-start gap-6 @max-[32.5rem]:grid-cols-1',
  drei: 'grid grid-cols-3 items-stretch gap-3 @max-[32.5rem]:grid-cols-1',
  detail: 'grid grid-cols-[minmax(0,1fr)_var(--ki-seite)] items-start gap-8 @max-[47.5rem]:grid-cols-1',
  // drei Kennzahlen nebeneinander (B27 .h-kacheln); ist das Feld schmal (Telefon bei großer Schrift), stehen alle drei
  // untereinander, nie zwei und eine
  'handy-kacheln': 'grid grid-cols-3 gap-2 @max-[20rem]:grid-cols-1',
};

/** Abstandsstufe a0 bis a9 (Vorgabe 1.8: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48 px) */
export const GAP = { 0: 'gap-0', 1: 'gap-1', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 5: 'gap-5', 6: 'gap-6', 7: 'gap-8', 8: 'gap-10', 9: 'gap-12' };
export const GAP_X = { 0: 'gap-x-0', 1: 'gap-x-1', 2: 'gap-x-2', 3: 'gap-x-3', 4: 'gap-x-4', 5: 'gap-x-5', 6: 'gap-x-6', 7: 'gap-x-8', 8: 'gap-x-10', 9: 'gap-x-12' };
export const GAP_Y = { 0: 'gap-y-0', 1: 'gap-y-1', 2: 'gap-y-2', 3: 'gap-y-3', 4: 'gap-y-4', 5: 'gap-y-5', 6: 'gap-y-6', 7: 'gap-y-8', 8: 'gap-y-10', 9: 'gap-y-12' };
export const HEIGHT = { 1: 'h-1', 2: 'h-2', 3: 'h-3', 4: 'h-4', 5: 'h-5', 6: 'h-6', 7: 'h-8', 8: 'h-10', 9: 'h-12' };
export const WIDTH = { 1: 'w-1', 2: 'w-2', 3: 'w-3', 4: 'w-4', 5: 'w-5', 6: 'w-6', 7: 'w-8', 8: 'w-10', 9: 'w-12' };

export const SPACE_STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
