// Gemeinsame Klassenlisten der Grundlagen. Vollständige Zeichenketten, damit Tailwind sie findet.
// Flächen enthalten nie eine Breite (Lehre 1); Rand ist immer neutral (--ki-papier-linie), nie farbig (1.13).

/** Flächen der Vorlage (1.2, 1.5) */
export const SURFACE = {
  // Papier: Grund von Feldern, Fenstern, Blättern; 1 px Rand, Ecke 4
  papier: 'bg-ki-papier border border-ki-papier-linie rounded-ki-2',
  // Karte: Karten, Zeilen, Kacheln, Flächen, Mengenblock; Papier weich mit ruhendem Schatten
  karte: 'bg-ki-papier-weich border border-ki-papier-linie rounded-ki-2 shadow-ki-hub',
  // vertieft: Band, Hinweis neutral, Bildgrund
  tief: 'bg-ki-papier-tief border border-ki-papier-linie rounded-ki-2',
  // gehoben: Auswahlliste, Kalender, Anmeldekarte (Schatten Karte, Ecke 8)
  gehoben: 'bg-ki-papier-weich border border-ki-papier-linie rounded-ki-3 shadow-ki-karte',
  // schwebend: Blatt, Fenster, Schublade (Papier, Schatten tief, Ecke 8)
  schwebend: 'bg-ki-papier border border-ki-papier-linie rounded-ki-3 shadow-ki-tief',
  // Nacht: Scanner und Bildbetrachter, in beiden Themen dunkel
  nacht: 'bg-ki-nacht text-ki-auf-nacht border border-ki-nacht-linie rounded-ki-3',
};

/** Seitengrund: Papier mit Karoraster (32 px), oder glatt */
export const PAPER = { karo: 'ki-karo', glatt: 'bg-ki-papier' };

/** Titelschrift mit Achsen (SOFT 30, WONK 0) */
export const TITLE_FONT = 'ki-titelschrift';
/** Beschriftung in Großbuchstaben (Work Sans 600, gesperrt 0,08em, leise) */
export const LABEL = 'ki-beschriftung';
/** Beschriftung in Großbuchstaben (Mono, gesperrt 0,12em, leise): Abschnittszahl, Flächentitel */
export const EYEBROW = 'ki-etikett';
/** Tabellenziffern */
export const NUMERIC = 'ki-zahl';
/** Wert einer Eigenschaft: 600 in --ki-wert */
export const VALUE = 'ki-wert';
/** Code und Zeitstempel in der Mono-Schrift */
export const MONO = 'font-ki-code';
/** leise und klein */
export const QUIET = 'ki-leise';
export const SMALL = 'ki-klein';

/** Wahl (1.13): Tintenfläche, Papierschrift 600 */
export const SELECTED = 'bg-ki-tinte text-ki-auf-tinte font-semibold';
/** Hervorhebung ohne Rahmen (1.13): getönte Fläche, Schrift in voller Farbe 600, immer mit Symbol */
export const HIGHLIGHT = 'bg-ki-messing-flaeche text-ki-messing-schrift font-semibold';

/** Bedeutungsfarben als Schrift */
export const TONE_TEXT = {
  tinte: 'text-ki-tinte',
  weich: 'text-ki-tinte-weich',
  leise: 'text-ki-tinte-leise',
  messing: 'text-ki-messing-schrift',
  gut: 'text-ki-gut',
  warn: 'text-ki-warn',
  gefahr: 'text-ki-gefahr',
  wert: 'text-ki-wert',
  hilfe: 'text-ki-hilfe',
};

/** Getönt: Fläche in der -flaeche der Farbe, Schrift und Symbol in voller Farbe, ohne Rand (1.15) */
export const TONE_SOFT = {
  neutral: 'bg-ki-papier-tief text-ki-tinte-weich',
  messing: 'bg-ki-messing-flaeche text-ki-messing-schrift',
  gut: 'bg-ki-gut-flaeche text-ki-gut',
  warn: 'bg-ki-warn-flaeche text-ki-warn',
  gefahr: 'bg-ki-gefahr-flaeche text-ki-gefahr',
  hilfe: 'bg-ki-hilfe-flaeche text-ki-hilfe',
};

/** Volle Farbfläche mit passender Schrift (Erscheinungsbild, Leuchte, Kategorie) */
export const TONE_FILL = {
  messing: 'bg-ki-messing text-ki-auf-messing',
  moos: 'bg-ki-moos text-ki-auf-moos',
  ochsenblut: 'bg-ki-ochsenblut text-ki-auf-ochsenblut',
  tinte: 'bg-ki-tinte text-ki-auf-tinte',
  hilfe: 'bg-ki-hilfe text-ki-auf-hilfe',
};
