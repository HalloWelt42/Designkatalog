// Dateiregie - Marken als Daten für Muster und Werkzeuge (Vorgabe Abschnitt 1).
// Die wirksamen Werte stehen in styles/theme.css; diese Datei beschreibt sie nur.
// Klassen stehen hier als ganze Zeichenketten, damit Tailwind sie findet.

export { ARTEN as FILE_KINDS } from './foundations/arten.js';

/** 1.2 bis 1.5 Rollenfarben je Gruppe mit beiden Themenwerten (Zustandsfarben stehen in STATE_COLORS) */
export const ROLE_GROUPS = [
  {
    name: 'Flächen',
    roles: [
      { token: '--dr-hg', bg: 'bg-dr-hg', hell: '#f4f2ee', dunkel: '#121110', use: 'Grund hinter allem, Grund im Fenster' },
      { token: '--dr-leiste', bg: 'bg-dr-leiste', hell: '#fffdfa', dunkel: '#1f1d1a', use: 'Kopfleiste, Statuszeile, Fensterkopf' },
      { token: '--dr-flaeche', bg: 'bg-dr-flaeche', hell: '#fffdfa', dunkel: '#282621', use: 'Tafeln, Liste, Meldung, Dialog, gewählter Segmentteil' },
      { token: '--dr-flaeche-2', bg: 'bg-dr-flaeche-2', hell: '#f1ede6', dunkel: '#37332d', use: 'Knöpfe, Segmentschiene, Schildchen neutral' },
      { token: '--dr-bereich', bg: 'bg-dr-bereich', hell: '#f7f4ef', dunkel: '#1d1b18', use: 'Seitenleiste, Tabellenkopf, Hover einer Zeile' },
      { token: '--dr-karte-3', bg: 'bg-dr-karte-3', hell: '#e7e0d5', dunkel: '#45403a', use: 'Hover eines Standardknopfs' },
      { token: '--dr-feld', bg: 'bg-dr-feld', hell: '#fffdfa', dunkel: '#1b1916', use: 'Feldfüllung, im Dunkel tiefer als die Tafel' },
      { token: '--dr-feld-aus', bg: 'bg-dr-feld-aus', hell: '#f7f4ef', dunkel: '#282621', use: 'gesperrtes Feld' },
    ],
  },
  {
    name: 'Text',
    roles: [
      { token: '--dr-text', bg: 'bg-dr-text', hell: '#1f1c18', dunkel: '#f2eee8', use: 'Haupttext, Namen, Werte' },
      { token: '--dr-text-2', bg: 'bg-dr-text-2', hell: '#524d46', dunkel: '#c9c2b7', use: 'Nebentext, Etiketten, Bezeichnungen' },
      { token: '--dr-text-3', bg: 'bg-dr-text-3', hell: '#68625a', dunkel: '#aaa397', use: 'Platzhalter, Pfad, leise Kennzahl' },
    ],
  },
  {
    name: 'Linien',
    roles: [
      { token: '--dr-rand', bg: 'bg-dr-rand', hell: '#e0dad0', dunkel: '#4f4a41', use: 'alle Ränder: Tafel, Knopf, Segment, Tabelle' },
      { token: '--dr-rand-feld', bg: 'bg-dr-rand-feld', hell: '#e0dad0', dunkel: '#6e675c', use: 'Rand von Eingabe, Auswahl, Textbereich' },
      { token: '--dr-rand-stark', bg: 'bg-dr-rand-stark', hell: '#8a8276', dunkel: '#958c7f', use: 'leerer Haken, Leuchte aus, Feld im Fokus' },
    ],
  },
  {
    name: 'Akzent',
    roles: [
      { token: '--dr-akzent', bg: 'bg-dr-akzent', hell: '#0c6b6d', dunkel: '#5cc4be', use: 'Primärknopf, Haken an, Schrift gewählt und im Fokus' },
      { token: '--dr-auf-akzent', bg: 'bg-dr-auf-akzent', hell: '#ffffff', dunkel: '#0b1d1c', use: 'Schrift auf der Akzentfläche' },
      { token: '--dr-akzent-weich', bg: 'bg-dr-akzent-weich', hell: '#e0f0ee', dunkel: '#163d3a', use: 'gewählter Eintrag, gedrückt, Fokusfläche' },
      { token: '--dr-akzent-weich-2', bg: 'bg-dr-akzent-weich-2', hell: 'weich 80 % + Akzent', dunkel: 'weich 80 % + Akzent', use: 'gedrückt beim Überfahren, gewählt im Fokus' },
      { token: '--dr-akzent-fokus', bg: 'bg-dr-akzent-fokus', hell: 'Akzent 78 % + Text', dunkel: 'Akzent 78 % + Text', use: 'Primärknopf im Fokus' },
    ],
  },
];

/** 1.5 Zustandsfarben: volle Farbe für Schrift und Symbol, weiche Farbe als Grund */
export const STATE_COLORS = [
  { name: 'gut', label: 'Gut', token: '--dr-gut', soft: '--dr-gut-weich', text: 'text-dr-gut', bg: 'bg-dr-gut', softBg: 'bg-dr-gut-weich', hell: ['#276f38', '#e4f1e5'], dunkel: ['#66cc82', '#1c3822'], icon: 'circle-check', use: 'bereit, umbenannt, verstanden' },
  { name: 'warn', label: 'Warnung', token: '--dr-warn', soft: '--dr-warn-weich', text: 'text-dr-warn', bg: 'bg-dr-warn', softBg: 'bg-dr-warn-weich', hell: ['#945600', '#f8ecd7'], dunkel: ['#ebb257', '#3d3016'], icon: 'hourglass-half', use: 'von Hand, unterbrochen, Zwischenname' },
  { name: 'gefahr', label: 'Gefahr', token: '--dr-gefahr', soft: '--dr-gefahr-weich', text: 'text-dr-gefahr', bg: 'bg-dr-gefahr', softBg: 'bg-dr-gefahr-weich', hell: ['#b3261e', '#f8e3e1'], dunkel: ['#f5877b', '#4a2420'], icon: 'triangle-exclamation', use: 'Konflikt, unklar, Fehler, Abbrechen' },
  { name: 'info', label: 'Hinweis', token: '--dr-info', soft: '--dr-info-weich', text: 'text-dr-info', bg: 'bg-dr-info', softBg: 'bg-dr-info-weich', hell: ['#3a5bbd', '#e6ebf8'], dunkel: ['#94b1f5', '#222d4a'], icon: 'circle-info', use: 'Hinweis, Meldung, Modell' },
];

/** Ordnerfarbe (Ocker): nur für Ordnersymbole */
export const FOLDER_COLOR = { label: 'Ordner', token: '--dr-ordner', text: 'text-dr-ordner', bg: 'bg-dr-ordner', hell: '#dfa63e', dunkel: '#e0ab52', use: 'Ordnersymbole in Seitenleiste, Statuszeile, Willkommen, Leerzustand' };

/** 1.10 Schriftstufen, px bei Schriftgröße 100 % */
export const TYPE_STEPS = [
  { token: '--dr-titel', cls: 'text-dr-titel', px: 20, use: 'Seitentitel, Kennzahl-Ziffer' },
  { token: '--dr-kennzahl', cls: 'text-dr-kennzahl', px: 24, use: 'große Zahlen in Preisen und Kacheln' },
  { token: '--dr-gross', cls: 'text-dr-gross', px: 16, use: 'Grundschrift, Fenstertitel, Anweisungsfeld' },
  { token: '--dr-klein', cls: 'text-dr-klein', px: 14, use: 'Knöpfe, Tabellen, Hinweise, Bezeichnungen' },
  { token: '--dr-marke', cls: 'text-dr-marke', px: 13, use: 'Etiketten, Schildchen, Zeit, kleine Knöpfe, Pfad' },
];

/** 1.9 Schriften */
export const FONTS = [
  { name: 'Barlow', token: '--dr-schrift', cls: 'font-dr', weights: [400, 500, 600, 700], use: 'alle Texte' },
  { name: 'Chakra Petch', token: '--dr-schrift-zahl', cls: 'font-dr-zahl tabular-nums', weights: [500, 600], use: 'Zahlen mit festen Ziffernbreiten' },
  { name: 'Systemschrift für Code', token: '--dr-schrift-code', cls: 'font-dr-code', weights: [400], use: 'Pfade, Platzhalter, Code' },
];

/** 1.9 Gewichte und ihr Einsatz */
export const WEIGHTS = [
  { weight: 400, cls: 'font-normal', use: 'Grund' },
  { weight: 500, cls: 'font-medium', use: 'Einträge, Segmentteile, Endungszahl' },
  { weight: 600, cls: 'font-semibold', use: 'Knöpfe, Etiketten, Schildchen, Tabellenköpfe, gewählt' },
  { weight: 700, cls: 'font-bold', use: 'Seitentitel, Fenstertitel, Marke im Kopf' },
];

/** 1.9 Typografische Muster als Klassen */
export const TYPE_PATTERNS = [
  { cls: 'dr-zahl', name: 'Zahl', sample: '1.284 · 12.11.2026, 10:30', use: 'Kennzahl, Schrittnummer, Zeit, Version' },
  { cls: 'dr-code', name: 'Code und Pfad', sample: '/Ablage/Bücher/Atlas der Welt.epub', use: 'Pfade, Platzhalter {nr}' },
  { cls: 'dr-klein', name: 'Nebentext', sample: 'Endung .epub, ohne "entwurf"', use: 'Grund, Hilfe, Folge' },
  { cls: 'dr-etikett', name: 'Etikett', sample: 'Anweisung an die Leitstelle', use: 'Tafeltitel, Abschnitt; keine Großbuchstaben' },
  { cls: 'dr-problem', name: 'Problem', sample: 'Denselben neuen Namen bekäme auch eine andere Datei.', use: 'Fehler unter einem Feld' },
];

/** Schriftgröße am html in Prozent (1.1): alles in rem wächst mit; ab 135 % stellt die Schale um */
export const FONT_SCALE = { min: 75, max: 200, step: 10, normal: 100, gross: 135 };

/** 1.11 Abstände: Stufe der Bauteile (gap, Spacer) -> Tailwind-Stufe */
export const SPACING = [
  { step: 1, token: '--dr-a1', px: 4, tw: '1' },
  { step: 2, token: '--dr-a2', px: 8, tw: '2' },
  { step: 3, token: '--dr-a3', px: 12, tw: '3' },
  { step: 4, token: '--dr-a4', px: 16, tw: '4' },
  { step: 5, token: '--dr-a5', px: 24, tw: '6' },
];

/** 1.11 Höhenleiter; coarse ist die gehobene Stufe bei grobem Zeiger (5.2) */
export const HEIGHTS = [
  { token: '--dr-h1', cls: 'h-dr-h1', px: 28, coarse: 36, use: 'kleiner Knopf, Schalter, Fußknöpfe, Namensfeld in der Zeile' },
  { token: '--dr-h2', cls: 'h-dr-h2', px: 36, coarse: 44, use: 'Knopf, Feld, Auswahl, Eintrag, Kachel, Tabellenkopf' },
  { token: '--dr-h3', cls: 'h-dr-h3', px: 44, coarse: 52, use: 'Kopfleiste, Ablaufschritt, Fensterkopf, Eintrag in Fensterliste' },
];

/** 1.11 feste Spalten */
export const COLUMNS = [
  { token: '--dr-bez-b', cls: 'w-dr-bez-b', px: 108, use: 'Bezeichnungen in Formtabellen' },
  { token: '--dr-teil-b', cls: 'w-dr-teil-b', px: 40, use: 'Bezeichnungen in Teilfeldern ("ab", "Schritt", "Stellen")' },
];

/** 1.12 Ecken */
export const RADII = [
  { token: '--dr-r1', cls: 'rounded-dr-r1', value: '3 px', use: 'Haken, Segmentteil, Schildchen, Balken' },
  { token: '--dr-r2', cls: 'rounded-dr-r2', value: '4 px', use: 'Knopf, Feld, Segmentschiene, Eintrag, Hinweis' },
  { token: '--dr-r3', cls: 'rounded-dr-r3', value: '6 px', use: 'Tafel, Aktionsleiste, Liste, Meldung, Dialog' },
  { token: '50 %', cls: 'rounded-full', value: '50 %', use: 'nur die Leuchte' },
];

/** 1.4 Linien und Ränder: echte Ränder mit 1 px, wenige Innenlinien */
export const LINES = [
  { name: 'Rand', cls: 'border border-dr-rand', token: '1px solid --dr-rand', use: 'Tafel, Knopf, Segment, Dialog' },
  { name: 'Feldrand', cls: 'border border-dr-rand-feld bg-dr-feld', token: '1px solid --dr-rand-feld', use: 'Eingabe, Auswahl, Textbereich' },
  { name: 'starker Rand', cls: 'border-[1.5px] border-dr-rand-stark bg-dr-feld', token: '1.5px solid --dr-rand-stark', use: 'leerer Haken, Feld im Fokus' },
  { name: 'Linie unten', cls: 'shadow-[inset_0_-1px_var(--dr-rand)]', token: 'inset 0 -1px --dr-rand', use: 'Tabellenkopf unten' },
  { name: 'Innenlinie', cls: 'shadow-[inset_0_0_0_1px_var(--dr-rand)]', token: 'inset 0 0 0 1px --dr-rand', use: 'Schildchen "ausgelassen", "geplant"' },
];

/** 1.8 Schatten */
export const SHADOWS = [
  { token: '--dr-schatten', cls: 'shadow-dr-ruhig', hell: '0 1px 1px, 5 %', dunkel: 'keiner', use: 'Tafel, Aktionsleiste, Liste (kaum sichtbar)' },
  { token: '--dr-schatten-schwebend', cls: 'shadow-dr-schwebend', hell: '0 10px 28px, 14 %', dunkel: '0 12px 30px, 55 %', use: 'Meldung, Dialog, Menü' },
  { token: '--dr-abdunkeln', cls: 'bg-dr-abdunkeln', hell: 'Text 45 %', dunkel: 'Schwarz 60 %', use: 'Abdunkeln unter Dialog und Schublade' },
];

/** 1.13 Bewegung */
export const MOTION = [
  { token: 'kein Übergang', value: '-', use: 'Hover, Gedrückt, Wahl und Fokus wechseln sofort' },
  { token: 'animate-dr-laufen', value: '1,2 s linear, endlos', use: 'unbestimmter Balken, 30 % breit; bei reduzierter Bewegung still, voll breit, Deckkraft 0,4' },
  { token: 'fa-spinner', value: 'ohne Drehung', use: 'Warten auf die Vorschau' },
  { token: 'Meldungen', value: 'ohne Bewegung', use: 'Info verschwindet nach 6 s von selbst, Fehler bleiben' },
];

/** 1.15 Umbruchpunkte der Fensterbreite und -höhe; 5.1 Geräte der Webfassung */
export const BREAKPOINTS = [
  { rule: 'max-width: 960px', use: 'Fläche einspaltig, Seitenleiste wird Band oben' },
  { rule: 'max-width: 720px', use: 'Tafeln und Spalten untereinander' },
  { rule: 'max-height: 700px', use: 'Steuerung höchstens 46 % hoch' },
  { rule: 'Schrift ab 135 %', use: 'wie 960 px, Tafeln einspaltig, Steuerung höchstens 34 %' },
  { rule: 'bis 599px', use: 'Telefon: eine Spalte, untere Leiste mit den Ablaufschritten' },
  { rule: '600px bis 1023px', use: 'Tablet: Band oben, Tafeln nebeneinander ab 720 px' },
  { rule: 'ab 1024px', use: 'Rechner: wie die App' },
];

/** Containerabfragen der Bauteile (Breite des eigenen Felds) */
export const CONTAINER_QUERIES = [
  { container: 'kopf', rule: 'max-width: 44rem', use: 'Werkzeugknöpfe nur Symbol' },
  { container: 'kopf', rule: 'max-width: 28rem', use: 'Leitstelle-Knopf nur Leuchte' },
  { container: 'tafel', rule: 'max-width: 24rem', use: 'Vorlagenwahl: Profil in eigener Zeile' },
  { container: 'tafel', rule: 'max-width: 20rem', use: 'Formtabelle einspaltig, Bezeichnung über dem Feld' },
];

/** 1.16 Ebenen */
export const LAYERS = [
  { z: 1, cls: 'z-1', use: 'klebender Tabellenkopf' },
  { z: 2, cls: 'z-2', use: 'klebender Fensterkopf' },
  { z: 3, cls: 'z-3', use: 'Kopf und untere Leiste am Telefon' },
  { z: 20, cls: 'z-20', use: 'Meldungen, fest unten rechts' },
  { z: 29, cls: 'z-29', use: 'Abdunkeln unter der Schublade' },
  { z: 30, cls: 'z-30', use: 'Schublade, Tafel von unten' },
  { z: 'oben', cls: 'showModal', use: 'Dialog in der obersten Ebene des Browsers' },
];
