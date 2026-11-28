// Gemeinsame Klassenlisten der Grundlagen. Vollständige Zeichenketten, damit Tailwind sie findet.
// Flächen enthalten nie eine Breite (Lehre 1). Linien entstehen als 1 px Schatten, nicht als Rahmen (1.4).

/** Flächen der Werkbank (1.2, 1.7): alle flach, kantig */
export const SURFACE = {
  // Tafel (--at-flaeche), ringsum 1 px Linie --at-rand als Schatten
  tafel: 'bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]',
  // Leiste (--at-leiste) mit Linie unten: Menüleiste, Optionsleiste, Reiterzeile, Statuszeile
  leiste: 'bg-at-leiste shadow-[0_1px_0_var(--at-rand)]',
  // Feld (--at-feld) mit echtem Rand: Listen in Tafeln, Kurven- und Histogrammgrund, Hinweis
  feld: 'bg-at-feld border border-at-rand',
  // Menü: Aufklappmenü und Kontextmenü, Ecke 3 px, Schatten der Menüs
  menue: 'bg-at-flaeche border border-at-rand rounded-at-r2 shadow-at-menue',
  // Dialog: Ecke 4 px, Schatten des Dialogs
  dialog: 'bg-at-flaeche border border-at-rand rounded-at-r3 shadow-at-dialog',
  // schwebende Tafel: Linie und tiefer Schatten
  schwebend: 'bg-at-flaeche shadow-at-tafel',
  // Grund: um das Bild, Grund der Seite, Musterfläche
  grund: 'bg-at-grund',
};

/** Zahl der Werkbank (1.8): Chakra Petch 12 px, feste Ziffernbreiten */
export const NUMERIC = 'at-zahl';
/** Tastenkürzel als Text (1.8 .taste) */
export const SHORTCUT = 'at-taste';
/** Kopfzeile im Menü und Abschnitt (1.8) */
export const HEADLINE = 'at-kopfzeile';
/** Beschriftung von Reglern und Optionen: --at-text-2, kein Umbruch */
export const LABEL = 'at-beschriftung';
/** leiser Hinweis 11,5 px in --at-text-3 */
export const QUIET = 'at-leise';
/** Einheit hinter einer Zahl: 11 px in --at-text-3 */
export const UNIT = 'at-einheit';
/** Code und Pfad in der Systemschrift für Code */
export const CODE = 'font-at-code text-[0.92em]';

/** Gewählt (1.2 --w-wahl): Fläche --at-wahl, Schrift --at-text 600 */
export const SELECTED = 'bg-at-wahl text-at-text font-semibold';

/** Bedeutung als Schrift */
export const TONE_TEXT = {
  akzent: 'text-at-akzent',
  flieder: 'text-at-flieder',
  gut: 'text-at-gut',
  warn: 'text-at-warn',
  gefahr: 'text-at-gefahr',
  info: 'text-at-info',
  leise: 'text-at-text-3',
};

/**
 * Getönt (1.6 Ortmarke): 14 % der Farbe auf der Tafelfläche, Schrift in voller Farbe.
 * neutral steht auf --at-flaeche-2 in --at-text-2.
 */
export const TONE_SOFT = {
  neutral: 'bg-at-flaeche-2 text-at-text-2',
  akzent: 'bg-[color-mix(in_srgb,var(--at-akzent)_14%,var(--at-flaeche))] text-at-akzent',
  flieder: 'bg-[color-mix(in_srgb,var(--at-flieder)_14%,var(--at-flaeche))] text-at-flieder',
  gut: 'bg-[color-mix(in_srgb,var(--at-gut)_14%,var(--at-flaeche))] text-at-gut',
  warn: 'bg-[color-mix(in_srgb,var(--at-warn)_14%,var(--at-flaeche))] text-at-warn',
  gefahr: 'bg-[color-mix(in_srgb,var(--at-gefahr)_14%,var(--at-flaeche))] text-at-gefahr',
  info: 'bg-[color-mix(in_srgb,var(--at-info)_14%,var(--at-flaeche))] text-at-info',
};
