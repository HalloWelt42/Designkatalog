// Strukturblick - Marken als Daten für Muster und Werkzeuge (Vorgabe Abschnitt 1).
// Die wirksamen Werte stehen in styles/theme.css; diese Datei beschreibt sie nur.
// Klassen stehen hier als ganze Zeichenketten, damit Tailwind sie findet.

/** 1.2 Rohpalette: nur Herkunft, Bauteile nutzen die Rollen */
export const RAW_COLORS = [
  { token: '--sb-roh-anthrazit', value: '#4a4a4a', bg: 'bg-sb-roh-anthrazit', use: 'Grundton, aus ihm ist Dunkel abgeleitet' },
  { token: '--sb-roh-silber', value: '#cbcbcb', bg: 'bg-sb-roh-silber', use: 'Panel im Mittelton' },
  { token: '--sb-roh-creme', value: '#ffffe3', bg: 'bg-sb-roh-creme', use: 'Hervorhebung im Mittelton' },
  { token: '--sb-roh-blaugrau', value: '#6d8196', bg: 'bg-sb-roh-blaugrau', use: 'Ursprung des Akzents' },
  { token: '--sb-roh-ocker', value: '#96826d', bg: 'bg-sb-roh-ocker', use: 'Komplement, Ursprung der Zweitfarbe' },
  { token: '--sb-roh-lavendel', value: '#e3e3ff', bg: 'bg-sb-roh-lavendel', use: 'Komplement zu Creme' },
];

/** Rollenfarben je Gruppe mit beiden Themenwerten */
export const ROLE_GROUPS = [
  {
    name: 'Flächen',
    roles: [
      { token: '--sb-seite', bg: 'bg-sb-seite', mittelton: '#a6a6a6', dunkel: '#232323', use: 'Seitengrund hinter allem' },
      { token: '--sb-leiste', bg: 'bg-sb-leiste', mittelton: '#979797', dunkel: '#2b2b2b', use: 'Kopf, Leisten, Inspektor, Fuß' },
      { token: '--sb-panel', bg: 'bg-sb-panel', mittelton: '#cbcbcb', dunkel: '#353535', use: 'Hauptbereich, Karten, Tafeln' },
      { token: '--sb-panel-2', bg: 'bg-sb-panel-2', mittelton: '#bdbdbd', dunkel: '#404040', use: 'Knöpfe, Tafelköpfe, Zweitfläche' },
      { token: '--sb-eingabe', bg: 'bg-sb-eingabe', mittelton: '#d8d8d1', dunkel: '#2a2a2a', use: 'Felder, Editor, Code' },
      { token: '--sb-mulde', bg: 'bg-sb-mulde', mittelton: '#b3b3b0', dunkel: '#1c1c1c', use: 'Schienen, Balkengrund, Tasten' },
      { token: '--sb-hervor', bg: 'bg-sb-hervor', mittelton: '#ffffe3', dunkel: 'Creme 14 %', use: 'Hinweisband, Hervorhebung' },
      { token: '--sb-gewaehlt', bg: 'bg-sb-gewaehlt', mittelton: 'Creme', dunkel: 'weicher Akzent', use: 'gewählte Zeile, gewählter Eintrag' },
      { token: '--sb-wechsel', bg: 'bg-sb-wechsel', mittelton: 'Schwarz 3 %', dunkel: 'Weiß 2,5 %', use: 'Zebrastreifen, leiser Hover' },
    ],
  },
  {
    name: 'Text',
    roles: [
      { token: '--sb-text-1', bg: 'bg-sb-text-1', mittelton: '#222222', dunkel: '#e8e8e8', use: 'Haupttext' },
      { token: '--sb-text-2', bg: 'bg-sb-text-2', mittelton: '#3e3e3e', dunkel: '#cbcbcb', use: 'Nebentext, Teile in Ruhe' },
      { token: '--sb-text-3', bg: 'bg-sb-text-3', mittelton: '#575757', dunkel: '#a3a3a3', use: 'Etiketten, Zähler, Platzhalter' },
    ],
  },
  {
    name: 'Linien',
    roles: [
      { token: '--sb-rand-1', bg: 'bg-sb-rand-1', mittelton: 'Schwarz 22 %', dunkel: 'Weiß 12 %', use: 'Haarlinien, Rand der Lichtkante' },
      { token: '--sb-rand-2', bg: 'bg-sb-rand-2', mittelton: 'Schwarz 38 %', dunkel: 'Weiß 24 %', use: 'stärkere Linie, Säulen außerhalb' },
    ],
  },
  {
    name: 'Akzent und Zweitfarbe',
    roles: [
      { token: '--sb-akzent', bg: 'bg-sb-akzent', mittelton: '#2f5478', dunkel: '#9fc4ea', use: 'Schrift und Symbol: gewählt, Verweis' },
      { token: '--sb-akzent-flaeche', bg: 'bg-sb-akzent-flaeche', mittelton: '#3c6690', dunkel: '#5b85b0', use: 'Primärknopf, Haken an, Balken, Fokus' },
      { token: '--sb-akzent-weich', bg: 'bg-sb-akzent-weich', mittelton: '#b8cbe0', dunkel: '#33475e', use: 'Hover, Marken, Chips' },
      { token: '--sb-auf-akzent', bg: 'bg-sb-auf-akzent', mittelton: '#f2f4f6', dunkel: '#f2f4f6', use: 'Schrift auf Akzentfläche' },
      { token: '--sb-zweit', bg: 'bg-sb-zweit', mittelton: '#5e4728', dunkel: '#e0c08f', use: 'Hinweismarken, Vorher, Operatoren' },
      { token: '--sb-zweit-weich', bg: 'bg-sb-zweit-weich', mittelton: '#dccaa9', dunkel: '#4b4131', use: 'Grund der Zweitmarken, Treffer' },
    ],
  },
  {
    name: 'Zustand',
    roles: [
      { token: '--sb-gut', bg: 'bg-sb-gut', mittelton: '#1d5a30', dunkel: '#7fd69a', use: 'gültig, bereit' },
      { token: '--sb-gut-weich', bg: 'bg-sb-gut-weich', mittelton: '#b5d9bd', dunkel: '#2c4a35', use: 'Grund dazu' },
      { token: '--sb-warn', bg: 'bg-sb-warn', mittelton: '#5e4205', dunkel: '#f0c46a', use: 'geändert, Warnung' },
      { token: '--sb-warn-weich', bg: 'bg-sb-warn-weich', mittelton: '#ecd391', dunkel: '#4f4124', use: 'Grund dazu' },
      { token: '--sb-fehler', bg: 'bg-sb-fehler', mittelton: '#82291f', dunkel: '#f08f86', use: 'Fehler' },
      { token: '--sb-fehler-weich', bg: 'bg-sb-fehler-weich', mittelton: '#e6b7b1', dunkel: '#563330', use: 'Grund dazu' },
    ],
  },
  {
    name: 'Unterschied',
    roles: [
      { token: '--sb-diff-hinzu', bg: 'bg-sb-diff-hinzu', mittelton: 'Grün 38 %', dunkel: 'Grün 32 %', use: 'neu, Nachher' },
      { token: '--sb-diff-weg', bg: 'bg-sb-diff-weg', mittelton: 'Rot 36 %', dunkel: 'Rot 34 %', use: 'entfernt, Vorher' },
      { token: '--sb-diff-geaendert', bg: 'bg-sb-diff-geaendert', mittelton: 'Gelb 40 %', dunkel: 'Gelb 30 %', use: 'geänderte Zeile' },
    ],
  },
];

/** 1.8 Typfarben für Baum, Syntax, Statistik und Legenden */
export const TYPE_COLORS = [
  { type: 'objekt', label: 'Objekt', token: '--sb-typ-objekt', text: 'text-sb-typ-objekt', bg: 'bg-sb-typ-objekt', mittelton: '#2f5478', dunkel: '#9fc4ea', sample: '{ 3 Schlüssel }' },
  { type: 'liste', label: 'Liste', token: '--sb-typ-liste', text: 'text-sb-typ-liste', bg: 'bg-sb-typ-liste', mittelton: '#563c88', dunkel: '#c3a6ef', sample: '[ 128 Einträge ]' },
  { type: 'text', label: 'Text', token: '--sb-typ-text', text: 'text-sb-typ-text', bg: 'bg-sb-typ-text', mittelton: '#285c20', dunkel: '#9fd88a', sample: '"Leipzig"' },
  { type: 'zahl', label: 'Zahl', token: '--sb-typ-zahl', text: 'text-sb-typ-zahl', bg: 'bg-sb-typ-zahl', mittelton: '#77480f', dunkel: '#ebba7c', sample: '2.59' },
  { type: 'bool', label: 'Wahrheitswert', token: '--sb-typ-bool', text: 'text-sb-typ-bool', bg: 'bg-sb-typ-bool', mittelton: '#84285a', dunkel: '#ee9cc4', sample: 'true' },
  { type: 'null', label: 'Null', token: '--sb-typ-null', text: 'text-sb-typ-null italic', bg: 'bg-sb-typ-null', mittelton: '#5c5c5c', dunkel: '#969696', sample: 'null' },
  { type: 'schluessel', label: 'Schlüssel', token: '--sb-typ-schluessel', text: 'text-sb-typ-schluessel font-semibold', bg: 'bg-sb-typ-schluessel', mittelton: '#222222', dunkel: '#e8e8e8', sample: 'preis' },
];

/** 1.14 Schriftstufen: Werte in px je Stufe */
export const TYPE_STEPS = [
  { token: '--sb-gross', cls: 'text-sb-gross', klein: 16, mittel: 17, gross: 18, use: 'Grundschrift, Werte, Tabellenzellen' },
  { token: '--sb-klein', cls: 'text-sb-klein', klein: 14, mittel: 15, gross: 16, use: 'Knöpfe, Segmente, Baum, Pfad' },
  { token: '--sb-marke', cls: 'text-sb-marke', klein: 13, mittel: 15, gross: 15, use: 'Etiketten, Zähler, Marken, Tasten' },
  { token: '--sb-titel', cls: 'text-sb-titel', klein: 19, mittel: 21, gross: 22, use: 'Marke im Kopf, Tafeltitel' },
  { token: '--sb-seitentitel', cls: 'text-sb-seitentitel', klein: 24, mittel: 26, gross: 28, use: 'Seitentitel' },
  { token: '--sb-kennzahl', cls: 'text-sb-kennzahl', klein: 24, mittel: 27, gross: 30, use: 'große Zahlen' },
];

/** 1.14 Maße, die mit der Schriftstufe wachsen */
export const SIZE_STEPS = [
  { token: '--sb-zeile', klein: 31, mittel: 34, gross: 37, use: 'Zeilenhöhe in Baum, Tabelle, Listen' },
  { token: '--sb-knopf-hoehe', klein: 34, mittel: 38, gross: 42, use: 'Höhe von Knopf, Feld, Befehlsfeld' },
  { token: '--sb-kopf-hoehe', klein: 52, mittel: 56, gross: 60, use: 'Kopfleiste' },
  { token: '--sb-leiste-breite', klein: 240, mittel: 264, gross: 284, use: 'linke Leiste' },
  { token: '--sb-inspektor-breite', klein: 320, mittel: 340, gross: 368, use: 'Inspektor' },
  { token: '--sb-fuss-hoehe', klein: 32, mittel: 36, gross: 40, use: 'Fußleiste' },
];

export const TYPE_LEVELS = [
  { value: 'klein', label: 'Klein', cls: 'sb-schrift-klein' },
  { value: 'mittel', label: 'Mittel', cls: 'sb-schrift-mittel' },
  { value: 'gross', label: 'Groß', cls: 'sb-schrift-gross' },
];

export const FONTS = [
  { name: 'Barlow', token: '--sb-schrift', cls: 'font-sb', weights: [400, 500, 600], use: 'alle Texte' },
  { name: 'JetBrains Mono', token: '--sb-schrift-mono', cls: 'font-sb-mono', weights: [400, 600], use: 'Werte, Pfade, Zahlen, Code' },
];

/** 1.15 Abstände: Stufe der Bauteile (gap, Spacer) -> Tailwind-Stufe */
export const SPACING = [
  { step: 1, token: '--sb-a1', px: 4, tw: '1' },
  { step: 2, token: '--sb-a2', px: 8, tw: '2' },
  { step: 3, token: '--sb-a3', px: 12, tw: '3' },
  { step: 4, token: '--sb-a4', px: 16, tw: '4' },
  { step: 5, token: '--sb-a5', px: 24, tw: '6' },
  { step: 6, token: '--sb-a6', px: 32, tw: '8' },
];

/** 1.16 Ecken */
export const RADII = [
  { token: 'rounded-none', value: '0', use: 'alle Flächen, Karten, Felder, Marken, Dialoge, Tabellen' },
  { token: 'rounded-sb-teil', value: '2px', use: 'Teile in der Segmentschiene' },
  { token: 'rounded-sb-knopf', value: '3px', use: 'Knöpfe, Segmente, Tasten' },
  { token: 'rounded-full', value: '50 %', use: 'nur Lampen' },
];

/** 1.11 und 1.12 Schatten und Plastik */
export const SHADOWS = [
  { token: '--sb-schatten-ruhig', cls: 'shadow-sb-ruhig', use: 'Karten, Tafeln, Kopf' },
  { token: '--sb-schatten-schwebend', cls: 'shadow-sb-schwebend', use: 'Meldung, Dialog, Menü, Blatt' },
  { token: '--sb-kante', cls: 'sb-lichtkante', use: 'Lichtkante oben innen und Rand ringsum' },
  { token: '--sb-vertieft', cls: 'sb-mulde', use: 'Innenschatten oben, helle Unterkante' },
  { token: '--sb-erhaben', cls: 'sb-erhaben', use: 'Verlauf hell oben, dunkel unten' },
];

export const PLASTIC_LEVELS = [
  { value: '0', label: 'aus' },
  { value: '0.5', label: 'halb' },
  { value: '1', label: 'Vorgabe' },
  { value: '1.6', label: 'stark' },
];

/** 1.17 Bewegung */
export const MOTION = [
  { token: '--sb-schnell', value: '0,12 s ease', use: 'Knopf: Drücken und Schatten (Hintergrund ohne Übergang)' },
  { token: 'animate-sb-laufen', value: '1,4 s ease-in-out, endlos', use: 'Laufbalken unbestimmter Dauer, ruht bei reduzierter Bewegung' },
  { token: 'fa-spin-pulse', value: 'acht Schritte je Sekunde', use: 'Symbol beim Warten, ruht bei reduzierter Bewegung' },
  { token: 'kein Einblenden', value: '-', use: 'Dialoge, Menüs, Meldungen und Klappen erscheinen ohne Bewegung' },
];

/** 1.19 Umbruchpunkte: Fensterbreite der Schale */
export const BREAKPOINTS = [
  { max: 1279, use: 'Inspektor fest 300 px, Befehlsfeld 200 px' },
  { max: 1199, use: 'Ansichtswahl zeigt nur am gewählten Teil den Namen' },
  { max: 1099, use: 'Inspektor ausgeblendet, Befehlsfeld nur Lupe und Tasten' },
  { max: 899, use: 'Leiste 56 px nur mit Symbolen, Markenname aus' },
];

/** Containerabfragen der Bauteile (Breite des eigenen Felds), Tailwind-Stufen */
export const CONTAINER_QUERIES = [
  { token: '@sm', px: 384 },
  { token: '@md', px: 448 },
  { token: '@lg', px: 512 },
  { token: '@xl', px: 576 },
  { token: '@2xl', px: 672 },
  { token: '@3xl', px: 768 },
  { token: '@4xl', px: 896 },
  { token: '@5xl', px: 1024 },
];

/** 1.20 Ebenen */
export const LAYERS = [
  { z: 1, cls: 'z-1', use: 'klebende Zellen, Tafelkopf, Ziehgriff' },
  { z: 3, cls: 'z-3', use: 'Kopfleiste, Tabellenkopf' },
  { z: 4, cls: 'z-4', use: 'Tabellenkopf an Nummer und erster Spalte' },
  { z: 15, cls: 'z-15', use: 'schwebendes Fenster' },
  { z: 20, cls: 'z-20', use: 'Meldung, Spaltenmenü' },
  { z: 24, cls: 'z-24', use: 'Abdunkeln unter Dialog und Palette' },
  { z: 25, cls: 'z-25', use: 'Dialog, Palette, Blatt' },
  { z: 60, cls: 'z-60', use: 'Kontextmenü' },
];
