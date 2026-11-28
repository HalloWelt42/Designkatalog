// Gemeinsame Klassenlisten der Gruppe display (Vorgabe A1, A3, A4, B11, B14, B15, C16, C19, C20).
// Ganze Zeichenketten, damit Tailwind sie findet. Keine Liste enthält eine füllende Breite (Lehre 1); Marken,
// Stempel und Pillen tragen w-fit, damit sie auch in einer Rasterzelle ihre eigene Breite behalten.
// Ersatz 1.15: Schildchen, Pillen in Farbe und Zeichen ohne farbigen Rand, nur Fläche und Schrift.

/** Zustandsmarke (B15, C20): Wort mit Symbol, 28 / 24 hoch, Schrift klein 600, Ecke 4, ohne Rand */
export const BADGE_BASE =
  'inline-flex w-fit h-ki-zustand shrink-0 items-center gap-2 rounded-ki-2 px-ki-zustand-innen text-ki-klein font-semibold whitespace-nowrap';
/** Töne: Fläche in der -flaeche, Schrift in voller Farbe; neutral ("leer") auf --ki-papier-tief */
export const BADGE_TONES = {
  neutral: 'bg-ki-papier-tief text-ki-tinte-weich',
  gut: 'bg-ki-gut-flaeche text-ki-gut',
  warn: 'bg-ki-warn-flaeche text-ki-warn',
  gefahr: 'bg-ki-gefahr-flaeche text-ki-gefahr',
  hilfe: 'bg-ki-hilfe-flaeche text-ki-hilfe',
  // volle Messingfläche: Auszeichnung auf getöntem Grund (Schildchen "Empfohlen"), wo die -flaeche nicht trägt
  'messing-voll': 'bg-ki-messing text-ki-auf-messing',
};
/** Symbol je Ton, wenn keines genannt ist (kein Zustand nur über Farbe) */
export const BADGE_ICONS = { neutral: 'minus', gut: 'check', warn: 'hourglass-half', gefahr: 'triangle-exclamation', hilfe: 'circle-info', 'messing-voll': 'star' };
/** Zeichen am Zeilenende: Kreis 28 / 24, Symbol winzig */
export const BADGE_ROUND = 'inline-grid size-ki-zeichen shrink-0 place-items-center rounded-full text-ki-winzig';

/** Code-Stempel (A1, Ersatz): Mono 0,8em 600, gesperrt 0,15em, flache Fläche --ki-papier-tief, Schrift Messing, ohne Rand */
export const CODE_STAMP =
  'inline-flex w-fit flex-none items-center rounded-ki-1 font-ki-code text-[0.8em] font-semibold leading-normal tracking-[0.15em] uppercase whitespace-nowrap py-[0.1em] pr-[0.5em] pl-[0.65em]';
export const CODE_STAMP_LOOKS = {
  normal: 'bg-ki-papier-tief text-ki-messing-schrift',
  printed: 'bg-ki-etikett text-ki-etikett-tinte',
};
/** groß (Etikett, Code-Eingabe): 1,6em, Sperrung 0,22em */
export const CODE_STAMP_LARGE = 'text-[1.6em] tracking-[0.22em] py-[0.15em] pr-[0.5em] pl-[0.72em]';

/** Pille (B14, C19): 32 / 24 hoch, voll gerundet, Schrift klein 500 */
export const CHIP_BASE =
  'inline-flex w-fit h-ki-pille shrink-0 items-center gap-ki-pille-luecke rounded-ki-voll border px-3 text-ki-klein font-medium whitespace-nowrap';
/** neutral behält --ki-papier-linie als Form; Farbtöne ohne Rand, Fläche getönt, Schrift in voller Farbe 600 */
export const CHIP_TONES = {
  neutral: 'border-ki-papier-linie bg-ki-papier text-ki-tinte-weich',
  messing: 'border-transparent bg-ki-messing-flaeche text-ki-messing-schrift font-semibold',
  moos: 'border-transparent bg-ki-moos-flaeche text-ki-moos font-semibold',
  ochsenblut: 'border-transparent bg-ki-ochsenblut-flaeche text-ki-ochsenblut font-semibold',
};

/** Zahl: Tabellenziffern, kein Umbruch */
export const COUNTER_BASE = 'ki-zahl whitespace-nowrap';
export const COUNTER_TONES = {
  inherit: '',
  // Zahl in Navigation und Baum (.r-nav-zahl): Mono klein, leise
  leise: 'font-ki-code text-ki-klein text-ki-tinte-leise',
  // Zahl in Pille und Wahl (.h-pille-zahl): 600, 80 % Deckkraft
  pille: 'font-semibold opacity-80',
  // stark: 600 in Tinte (wie die Zahl im Mengentext)
  stark: 'font-semibold text-ki-tinte',
  // Marke (Zahl ungelesen an Reiter, Leiste und Zeile): Tintenfläche voll gerundet, Mono 11 600, mindestens 20 rund
  marke: 'inline-grid h-5 min-w-5 place-items-center rounded-ki-voll bg-ki-tinte px-1.5 font-ki-code text-[0.6875rem] font-semibold leading-none text-ki-auf-tinte',
  // dieselbe Marke auf einer Tintenfläche (gewählte Zeile, aktiver Eintrag): Papierfläche mit Tintenschrift
  'marke-auf-tinte': 'inline-grid h-5 min-w-5 place-items-center rounded-ki-voll bg-ki-auf-tinte px-1.5 font-ki-code text-[0.6875rem] font-semibold leading-none text-ki-tinte',
};

/** Kennzahl-Kachel (B11, C16): Zahl oben, Wort unten, mindestens 96 / 108 hoch, Papier weich, ruhender Schatten */
export const STAT_BASE =
  'grid h-full min-h-ki-kachel content-between gap-ki-kachel-luecke rounded-ki-2 border border-ki-papier-linie p-ki-kachel-innen text-start text-ki-tinte shadow-ki-hub no-underline';
export const STAT_TONES = {
  normal: 'bg-ki-papier-weich',
  // bald fällig (Ersatz 1.15): Rand neutral, Fläche --ki-warn-flaeche, Zahl und Wort in --ki-warn 600
  warn: 'bg-ki-warn-flaeche text-ki-warn',
};
/** Kachel, die zur Liste führt: Hover eine Papierstufe tiefer, Fokus Messingfläche */
export const STAT_LINK = 'ki-taste cursor-pointer hover:bg-ki-papier-tief ki-fokus';
export const STAT_NUMBER = 'ki-titelschrift text-ki-zahl leading-none ki-zahl';
export const STAT_WORD = 'flex items-center gap-2 text-ki-klein font-medium';
export const STAT_WORD_TONES = { normal: 'text-ki-tinte-weich', warn: 'font-semibold text-ki-warn' };

/** Mengentext (A3): Zahl 600 in Tinte, Einheit in der Umgebungsfarbe, leer ganz leise 500 */
export const AMOUNT = 'ki-zahl whitespace-nowrap';
export const AMOUNT_NUMBER = 'font-semibold text-ki-tinte';
export const AMOUNT_EMPTY = 'font-medium text-ki-tinte-leise';

/** Leuchte (B15, C20): Kreis 10 / 9 */
export const LED_BASE = 'inline-block size-ki-leuchte shrink-0 rounded-full';
export const LED_STATES = {
  verbunden: 'bg-ki-moos',
  last: 'bg-ki-messing',
  getrennt: 'bg-ki-tinte-leise',
};
export const LED_ROW = 'inline-flex items-center gap-2';

// ---------- Stufe 2: Erscheinungsbild, Zeilen, Karten, Mengenblock, Bilder, Etikett ----------

/** Erscheinungsbild (A2): Quadrat mit Seitenlänge --ki-z-mass (44 / 40 / 34), Symbol 42 % davon, Ecke 4 */
export const APPEARANCE_BASE =
  'ki-einpassen relative inline-grid size-ki-z-mass shrink-0 place-items-center overflow-hidden rounded-ki-2 border text-[calc(var(--ki-z-mass)*0.42)] leading-none';
/** Größe: Leiter der Oberfläche, kompakte Zeile 24, groß 64 (setzen --ki-z-mass nur im Teilbaum) */
export const APPEARANCE_SIZES = { auto: '', kompakt: '[--ki-z-mass:1.5rem]', gross: '[--ki-z-mass:4rem]' };
/** Farbton: keiner (Papier, Rand --ki-papier-linie) oder einer der vier festen; getönt ohne farbigen Rand (1.15) */
export const APPEARANCE_TONES = {
  keiner: 'border-ki-papier-linie bg-ki-papier text-ki-tinte-leise',
  messing: 'border-transparent bg-ki-messing text-ki-auf-messing',
  moos: 'border-transparent bg-ki-moos text-ki-auf-moos',
  ochsenblut: 'border-transparent bg-ki-ochsenblut text-ki-auf-ochsenblut',
  tinte: 'border-transparent bg-ki-tinte text-ki-auf-tinte',
};
/** gewählt auf einer Tintenfläche: Papierfläche mit Tintenhaken */
export const APPEARANCE_ON_INK = 'border-transparent bg-ki-auf-tinte text-ki-tinte';
/** Bild: Grund --ki-papier-tief, Bild eingepasst */
export const APPEARANCE_IMAGE = 'border-ki-papier-linie bg-ki-papier-tief';

/** Nutzerbild (.r-nutzer-bild): Kreis, Messing mit Anfangsbuchstabe 600; 24, 30, 44 */
export const AVATAR_BASE = 'ki-einpassen relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold leading-none';
export const AVATAR_SIZES = { sm: 'size-6 text-[0.6875rem]', md: 'size-[1.875rem] text-[0.8125rem]', lg: 'size-11 text-[1.125rem]' };
export const AVATAR_TONES = {
  messing: 'bg-ki-messing text-ki-auf-messing',
  moos: 'bg-ki-moos text-ki-auf-moos',
  ochsenblut: 'bg-ki-ochsenblut text-ki-auf-ochsenblut',
  tinte: 'bg-ki-tinte text-ki-auf-tinte',
  papier: 'bg-ki-papier-tief text-ki-tinte-weich',
};

/** Zeile (B10 .h-zeile): drei Spalten Erscheinungsbild, Text, Ende; Karte Papier weich mit ruhendem Schatten */
export const ROW_CARD =
  'grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-ki-2 border border-ki-papier-linie p-3 text-start no-underline';
/** kompakte Zeile (C13 .r-kompakt-zeile): 36 hoch, Erscheinungsbild 24, Linie unten im gemeinsamen Rahmen */
export const ROW_COMPACT =
  'grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 min-h-9 border-b border-ki-papier-linie px-3 py-1 text-start no-underline last:border-b-0 [--ki-z-mass:1.5rem]';
/** Zustände der Zeile: Ruhe, leer (Papier ohne Schatten), gewählt (Tintenfläche, 1.13), Ziel (Messingfläche, 1.15) */
export const ROW_STATES = {
  card: {
    normal: 'bg-ki-papier-weich text-ki-tinte shadow-ki-hub',
    leer: 'bg-ki-papier text-ki-tinte',
    gewaehlt: 'border-transparent bg-ki-tinte text-ki-auf-tinte shadow-ki-hub',
    ziel: 'bg-ki-messing-flaeche text-ki-tinte shadow-ki-hub',
  },
  compact: {
    normal: 'text-ki-tinte',
    leer: 'text-ki-tinte-leise',
    gewaehlt: 'bg-ki-tinte text-ki-auf-tinte',
    ziel: 'bg-ki-messing-flaeche text-ki-tinte',
  },
};
/** bedienbare Zeile: Hover eine Papierstufe tiefer, Fokus Messingfläche (auf Tinte --ki-tinte-weich) */
export const ROW_LINK = 'ki-taste cursor-pointer';
export const ROW_HOVER = { normal: 'hover:bg-ki-papier-tief', leer: 'hover:bg-ki-papier-weich', gewaehlt: '', ziel: 'hover:bg-ki-papier-tief' };
export const ROW_FOCUS = { normal: 'ki-fokus', leer: 'ki-fokus', gewaehlt: 'ki-fokus-tinte', ziel: 'ki-fokus' };
/** Name einzeilig gekürzt: groß 500 (Zeile), Grund 500 (kompakt) */
export const ROW_NAME = { card: 'min-w-0 truncate text-ki-gross font-medium leading-tight', compact: 'min-w-0 truncate font-medium' };
/** kompakt mit Unterzeile darunter: Name in bis zu zwei Zeilen statt starker Kürzung */
export const ROW_NAME_TWO_LINES = 'min-w-0 line-clamp-2 font-medium leading-snug [overflow-wrap:break-word]';
/** Unterzeile: Code und Menge, klein, leise, einzeilig */
export const ROW_SUB = 'flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap text-ki-klein';
/** Datum oder Zeit in der Zeile: Mono klein mit Tabellenziffern, nie umbrechend */
export const ROW_STAMP = 'ki-zahl flex-none font-ki-code text-ki-winzig whitespace-nowrap';
/** Ende: Zeichen und Chevron in --ki-tinte-blass */
export const ROW_END = 'inline-flex items-center gap-2 text-ki-icon-klein';

/** Liste aus Zeilen (B10 .h-liste): Raster mit 8 px Lücke; kompakt (C13 .r-kompakt): ein Rahmen */
export const LIST_VARIANTS = {
  zeilen: 'm-0 grid list-none grid-cols-1 gap-2 p-0',
  kompakt: 'm-0 grid list-none grid-cols-1 overflow-hidden rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-0',
};

/** Fläche (C12 .r-flaeche, B10 .h-karte): Papier weich, Rand, ruhender Schatten, Innenrand 16, Lücke 12 */
export const PANEL = 'flex h-full min-w-0 flex-col gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 shadow-ki-hub';
/** Titel der Fläche: Mono winzig Großbuchstaben, gesperrt 0,14em */
export const PANEL_TITLE = 'ki-etikett tracking-[0.14em]';

/** Karte (C14 .r-karte): Erscheinungsbild links, Text, Fuß über die volle Breite; h-full für gleiche Höhe */
export const CARD_BASE =
  'flex h-full flex-col gap-2 rounded-ki-2 border border-ki-papier-linie p-3 text-start no-underline';
export const CARD_STATES = {
  normal: 'bg-ki-papier-weich text-ki-tinte shadow-ki-hub',
  leer: 'bg-ki-papier text-ki-tinte',
  gewaehlt: 'border-transparent bg-ki-tinte text-ki-auf-tinte shadow-ki-hub',
};

/** Mengenblock (B18, C22): Karte; schmal einspaltig (Handy), ab 35rem Feldbreite Menge links, Knöpfe rechts */
export const QUANTITY_BLOCK =
  'grid h-full grid-cols-1 items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 shadow-ki-hub @min-[35rem]:grid-cols-[minmax(0,1fr)_auto] @min-[35rem]:gap-x-6';
/** Menge groß: Zahl in der Titelschrift (34 / 32), Einheit groß in --ki-tinte-weich */
export const QUANTITY_AMOUNT = 'flex flex-wrap items-baseline gap-x-2 text-ki-gross text-ki-tinte-weich';
export const QUANTITY_NUMBER = 'ki-titelschrift ki-zahl text-ki-zahl leading-none text-ki-tinte whitespace-nowrap';

/** Füllstand (B18): Gefäß 64 x 128, 2 px Rand --ki-tinte-leise, Viertelstriche, Pegel --ki-moos-weich, Pegellinie Messing */
export const FILL_VESSEL =
  'relative h-32 w-16 shrink-0 overflow-hidden rounded-t-ki-2 rounded-b-ki-3 border-2 border-ki-tinte-leise bg-ki-papier bg-[linear-gradient(to_top,var(--ki-moos-weich)_calc(var(--ki-stand,0)*1%),transparent_0),repeating-linear-gradient(to_top,transparent_0_calc(25%-1px),var(--ki-papier-linie)_calc(25%-1px)_25%)]';

/** Eigenschaften (B20, C24): Schlüssel Mono winzig Großbuchstaben, Wert blau 600, gestrichelte Linie */
export const PROPERTY_ROW =
  'grid grid-cols-[minmax(6rem,38%)_minmax(0,1fr)] items-baseline gap-3 border-b border-dashed border-ki-papier-linie py-3 last:border-b-0 @min-[30rem]:py-2';

/** Bilder (B19, C23): Rahmen 4:3 oder 1:1, Grund --ki-papier-tief, Bild eingepasst */
export const IMAGE_FRAME = 'ki-einpassen relative grid place-items-center overflow-hidden rounded-ki-2 border border-ki-papier-linie bg-ki-papier-tief';

/** Etikett (B21, C24): weiß in beiden Themen, Rand --ki-papier-linie, Innenrand 16 / 20 */
export const LABEL_TAG =
  'grid w-fit justify-items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-etikett px-4 py-5 text-ki-etikett-tinte';

/** Protokollzeile (B29 .h-scanner-protokoll-zeile): Symbol 20, Text, Zeit und Nebenwert; mindestens Griffhöhe, Linie
 * unten (die letzte ohne). Ton je Fläche: Papier oder Nacht (Scanner, Leitstand) */
export const LOG_ROW =
  'grid min-h-ki-griff-klein grid-cols-[1.25rem_minmax(0,1fr)] items-baseline gap-x-3 border-b py-2 last:border-b-0';
export const LOG_ROW_LINE = 'border-solid';
export const LOG_TEXT = 'min-w-0 [overflow-wrap:break-word]';
export const LOG_AFTER = 'inline-flex flex-wrap items-baseline gap-x-2 text-ki-winzig whitespace-nowrap @min-[22rem]:justify-end @min-[22rem]:text-ki-klein';
export const LOG_TONES = {
  papier: {
    line: 'border-ki-papier-linie',
    text: 'text-ki-tinte',
    quiet: 'text-ki-tinte-leise',
    level: { info: 'text-ki-tinte-leise', gut: 'text-ki-gut', warn: 'text-ki-warn', gefahr: 'text-ki-gefahr' },
  },
  nacht: {
    line: 'border-ki-nacht-linie',
    text: 'text-ki-auf-nacht',
    quiet: 'text-ki-auf-nacht-leise',
    level: { info: 'text-ki-auf-nacht-leise', gut: 'text-ki-gut', warn: 'text-ki-messing', gefahr: 'text-ki-gefahr' },
  },
};
