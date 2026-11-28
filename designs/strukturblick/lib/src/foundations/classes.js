// Gemeinsame Klassenlisten der Grundlagen. Vollständige Zeichenketten, damit Tailwind sie findet.
// Flächen enthalten nie eine Breite (Lehre 1).

/** Flächenrezepte (Vorgabe A1): Farbe und Plastik je Rezept */
export const SURFACE = {
  // erhaben, schwebend in Ruhe: Karte, Tafel, Kachel
  raised: 'bg-sb-panel sb-erhaben',
  // erhaben, bündig ohne Schatten: gewählter Reiter, Leiste, Tafelkopf
  flat: 'bg-sb-panel sb-erhaben-flach',
  // wie flat auf der Zweitfläche: Tafelkopf, Aktionsleiste, Konsolenleiste
  'flat-2': 'bg-sb-panel-2 sb-erhaben-flach',
  // erhaben, schwebend über allem: Meldung, Dialog, Menü
  floating: 'bg-sb-panel sb-schwebend',
  // eingelassen: Schiene, Balkengrund, Typmarke
  well: 'bg-sb-mulde sb-mulde',
  // eingelassen und beschreibbar: Feld, Editor, Code
  field: 'bg-sb-eingabe sb-mulde',
};

/** Etikett in Großbuchstaben (1.13): Karten-, Leisten- und Gruppentitel */
export const LABEL = 'sb-etikett';

/** Werte in Mono mit Ziffern gleicher Breite */
export const NUMERIC = 'font-sb-mono tabular-nums';

/** Typfarben als Schrift (1.8) */
export const TYPE_TEXT = {
  objekt: 'text-sb-typ-objekt',
  liste: 'text-sb-typ-liste',
  text: 'text-sb-typ-text',
  zahl: 'text-sb-typ-zahl',
  bool: 'text-sb-typ-bool',
  null: 'text-sb-typ-null italic',
  schluessel: 'text-sb-typ-schluessel font-semibold',
};

/** Typfarben als Fläche (Legenden, Typband) */
export const TYPE_FILL = {
  objekt: 'bg-sb-typ-objekt',
  liste: 'bg-sb-typ-liste',
  text: 'bg-sb-typ-text',
  zahl: 'bg-sb-typ-zahl',
  bool: 'bg-sb-typ-bool',
  null: 'bg-sb-typ-null',
};

/** Deutsche Namen der Typen */
export const TYPE_LABEL = {
  objekt: 'Objekt',
  liste: 'Liste',
  text: 'Text',
  zahl: 'Zahl',
  bool: 'Wahrheitswert',
  null: 'Null',
};

/** Gewählte Zeile oder gewählter Eintrag: Mittelton Creme, Dunkel weicher Akzent (1.10) */
export const SELECTED = 'bg-sb-gewaehlt';
