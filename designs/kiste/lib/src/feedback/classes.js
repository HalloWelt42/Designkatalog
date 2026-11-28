// Gemeinsame Klassenlisten der Gruppe feedback (Vorgabe B12, B13, B17, B22, B24, C17, C18, C21, C25, C29, 3.1).
// Ganze Zeichenketten, damit Tailwind sie findet. Ersatz 1.15: Hinweise mit neutralem Rand --ki-papier-linie und
// getönter Fläche, Meldungen ohne Rand (der Schatten trennt), nie farbiger Rand, Ring oder Schein.

/** Hinweis (B12, C17): Symbol, Text, Handlung; Rand neutral, Fläche getönt, Schrift klein */
export const ALERT_BASE = 'grid min-w-0 items-start gap-x-3 gap-y-2 rounded-ki-2 border border-ki-papier-linie px-4 py-3 text-ki-klein';
export const ALERT_TONES = {
  neutral: 'bg-ki-papier-tief text-ki-tinte-weich',
  messing: 'bg-ki-messing-flaeche text-ki-tinte',
  hilfe: 'bg-ki-hilfe-flaeche text-ki-tinte',
  gut: 'bg-ki-gut-flaeche text-ki-tinte',
  gefahr: 'bg-ki-gefahr-flaeche text-ki-tinte',
};
export const ALERT_ICON_TONES = {
  neutral: 'text-ki-tinte-weich',
  messing: 'text-ki-messing-schrift',
  hilfe: 'text-ki-hilfe',
  gut: 'text-ki-gut',
  gefahr: 'text-ki-gefahr',
};
export const ALERT_ICONS = { neutral: 'circle-info', messing: 'hourglass-half', hilfe: 'circle-info', gut: 'check', gefahr: 'triangle-exclamation' };

/** Band (3.1 .h-band): volle Breite unter dem Kopf, Linie unten, kein Rand rundum */
export const BANNER_BASE =
  'grid min-h-ki-griff-klein grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-ki-papier-linie px-ki-seitenrand py-2 text-ki-klein';
export const BANNER_TONES = {
  neutral: 'bg-ki-papier-tief text-ki-tinte-weich',
  fassung: 'bg-ki-messing-flaeche text-ki-tinte',
  hilfe: 'bg-ki-hilfe-flaeche text-ki-tinte',
  gefahr: 'bg-ki-gefahr-flaeche text-ki-tinte',
};

/** Meldung (B22, C25): Tintenfläche, Schatten tief, 48 / 44 hoch, Schrift klein; Fehler Ochsenblut getönt ohne Rand */
export const TOAST_BASE =
  'pointer-events-auto grid min-h-ki-griff w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-ki-2 py-1 pr-1 pl-4 text-ki-klein shadow-ki-tief';
export const TOAST_TONES = {
  normal: 'bg-ki-tinte text-ki-auf-tinte',
  fehler: 'bg-ki-ochsenblut-flaeche text-ki-tinte',
};

/** Fortschritt (B17, C21): Balken 8 hoch, voll gerundet, Tinte bis --ki-stand, Rest --ki-papier-tief */
export const PROGRESS_TRACK = 'relative block h-2 w-full overflow-hidden rounded-ki-voll bg-ki-papier-tief';
export const PROGRESS_TONES = { tinte: 'bg-ki-tinte', gut: 'bg-ki-moos', warn: 'bg-ki-messing', gefahr: 'bg-ki-ochsenblut' };
/** auf einer Tintenfläche (Abspielleiste, Auswahlleiste): Bahn Papier mit 25 %, Wert Papier (tinte) oder Messing auf
 * Tinte (warn); gut und gefahr bleiben */
export const PROGRESS_TRACK_ON_INK = 'relative block h-2 w-full overflow-hidden rounded-ki-voll bg-ki-auf-tinte/25';
export const PROGRESS_TONES_ON_INK = { tinte: 'bg-ki-auf-tinte', gut: 'bg-ki-moos', warn: 'bg-ki-messing-auf-tinte', gefahr: 'bg-ki-ochsenblut' };

/** Skelett (B24, C29): Papier tief, Ecke 4, Puls 1,4 s (steht bei verringerter Bewegung) */
export const SKELETON = 'block rounded-ki-2 bg-ki-papier-tief animate-ki-puls';

/** Leerzustand (B13, C18): mittig, ein Bild, ein Satz, eine Handlung */
export const EMPTY_STATE = 'grid justify-items-center gap-3 px-4 py-8 text-center @min-[36rem]:px-6 @min-[36rem]:py-12';
