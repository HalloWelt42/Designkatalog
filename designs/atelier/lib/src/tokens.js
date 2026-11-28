// Atelier - Marken als Daten für Muster und Werkzeuge (Vorgabe Abschnitt 1).
// Die wirksamen Werte stehen in styles/theme.css; diese Datei beschreibt sie nur.
// Klassen stehen hier als ganze Zeichenketten, damit Tailwind sie findet.

/** 1.2 bis 1.5 Rollenfarben der Werkbank je Gruppe mit beiden Themenwerten */
export const ROLE_GROUPS = [
  {
    name: 'Flächen',
    roles: [
      { token: '--at-grund', bg: 'bg-at-grund', hell: '#c9c9cd', dunkel: '#1c1c1e', use: 'um das Bild, Grund der Seite, aktiver Dokumentreiter' },
      { token: '--at-flaeche', bg: 'bg-at-flaeche', hell: '#ececee', dunkel: '#2c2c2f', use: 'Tafeln, aktiver Tafelreiter, Menüs, Dialog, Standardknopf' },
      { token: '--at-flaeche-2', bg: 'bg-at-flaeche-2', hell: '#f6f6f8', dunkel: '#34343a', use: 'kleine Knöpfe, Chips, Filter, Feld mit Schreibmarke' },
      { token: '--at-leiste', bg: 'bg-at-leiste', hell: '#dedee2', dunkel: '#252528', use: 'Menü-, Options-, Reiter- und Statuszeile, Werkzeugspalte, Dialogkopf' },
      { token: '--at-feld', bg: 'bg-at-feld', hell: '#ffffff', dunkel: '#1a1a1c', use: 'Eingabefelder, Listen in Tafeln, Kurven- und Histogrammgrund' },
      { token: '--at-hover', bg: 'bg-at-hover', hell: '#d2d2d7', dunkel: '#38383d', use: 'Überfahren und Tastaturfokus von Knöpfen, Werkzeugen, Zeilen' },
      { token: '--at-wahl', bg: 'bg-at-wahl', hell: 'Akzent 22 % + Fläche', dunkel: 'Akzent 30 % + Fläche', use: 'gewählt: Werkzeug, Symbolknopf an, Ebene, Menüzeile beim Überfahren' },
      { token: '--at-wahl-fokus', bg: 'bg-at-wahl-fokus', hell: 'Akzent 34 % + Fläche', dunkel: 'Akzent 44 % + Fläche', use: 'gewählt und im Tastaturfokus (Ergänzung)' },
      { token: '--at-lineal-grund', bg: 'bg-at-lineal-grund', hell: '#e4e4e8', dunkel: '#232326', use: 'Lineale, Linealecke, Spaltenköpfe' },
    ],
  },
  {
    name: 'Text',
    roles: [
      { token: '--at-text', bg: 'bg-at-text', hell: '#1f1f22', dunkel: '#dcdce0', use: 'Haupttext, Werte, gewählter Reiter, Menüpunkte' },
      { token: '--at-text-2', bg: 'bg-at-text-2', hell: '#4d4d55', dunkel: '#a3a3aa', use: 'Beschriftungen, Symbole in Ruhe, Statuszeile' },
      { token: '--at-text-3', bg: 'bg-at-text-3', hell: '#7b7b84', dunkel: '#86868e', use: 'Kürzel, Einheiten, hintere Reiter, Lineale, Kopfzeilen' },
      { token: '--at-auf-akzent', bg: 'bg-at-auf-akzent', hell: '#1a1206', dunkel: '#1a1206', use: 'Schrift auf der Akzentfläche (Hauptknopf, Haken an)' },
    ],
  },
  {
    name: 'Linien',
    roles: [
      { token: '--at-rand', bg: 'bg-at-rand', hell: '#b9b9be', dunkel: '#121214', use: 'alle Trennlinien, Felder, Menüs, Dialog, kleine Knöpfe' },
      { token: '--at-rand-stark', bg: 'bg-at-rand-stark', hell: '#a4a4aa', dunkel: '#3b3b40', use: 'Standardknopf, Haken-Kasten, Trenner in Leisten und Menüs' },
    ],
  },
  {
    name: 'Akzent',
    roles: [
      { token: '--at-akzent', bg: 'bg-at-akzent', hell: '#a85a00', dunkel: '#f0a34a', use: 'Bernstein: Zeiger im Lineal, Kette an, Kopflinie, Schrift heute' },
      { token: '--at-akzent-flaeche', bg: 'bg-at-akzent-flaeche', hell: '#ffa400', dunkel: '#f0a34a', use: 'Fläche des Hauptknopfs und des Hakens an (hell 9 : 1)' },
      { token: '--at-akzent-fokus', bg: 'bg-at-akzent-fokus', hell: 'Fläche 78 % + Text', dunkel: 'Fläche 78 % + Text', use: 'Hauptknopf im Tastaturfokus (Ergänzung)' },
    ],
  },
];

/** 1.6 Bedeutung: volle Farbe für Schrift und Symbol, weiche Farbe als Grund */
export const STATE_COLORS = [
  { name: 'gut', label: 'Gut', token: '--at-gut', soft: '--at-gut-weich', text: 'text-at-gut', bg: 'bg-at-gut', softBg: 'bg-at-gut-weich', hell: ['#0b7a52', 'rgba(15, 155, 106, 0.14)'], dunkel: ['#22e39a', 'rgba(34, 227, 154, 0.14)'], icon: 'cloud-arrow-up', use: 'gesichert, verbunden' },
  { name: 'warn', label: 'Warnung', token: '--at-warn', soft: '--at-warn-weich', text: 'text-at-warn', bg: 'bg-at-warn', softBg: 'bg-at-warn-weich', hell: ['#b54708', 'rgba(217, 83, 15, 0.13)'], dunkel: ['#ff9a62', 'rgba(255, 122, 31, 0.16)'], icon: 'triangle-exclamation', use: 'gestörte Verbindung, verworfen' },
  { name: 'gefahr', label: 'Gefahr', token: '--at-gefahr', soft: '--at-gefahr-weich', text: 'text-at-gefahr', bg: 'bg-at-gefahr', softBg: 'bg-at-gefahr-weich', hell: ['#c8243f', 'rgba(224, 30, 69, 0.12)'], dunkel: ['#ff5c74', 'rgba(255, 59, 92, 0.16)'], icon: 'circle-exclamation', use: 'Fehler, Löschen, Aufnahme' },
  { name: 'info', label: 'Hinweis', token: '--at-info', soft: '--at-info-weich', text: 'text-at-info', bg: 'bg-at-info', softBg: 'bg-at-info-weich', hell: ['#1f55d6', 'Hinweis 10 % + Fläche'], dunkel: ['#3a7dff', 'Hinweis 10 % + Fläche'], icon: 'circle-info', use: 'Hinweis als Symbol und Fläche' },
];

/** Gefahrfläche (G3) für Löschen, darauf --at-auf-farbe */
export const DANGER_FILL = { token: '--at-gefahr-flaeche', bg: 'bg-at-gefahr-flaeche', hell: '#c8243f', dunkel: '#d92847', use: 'Fläche von Löschen und Halt, Schrift --at-auf-farbe' };

/** 1.5 Zeichenfarben: Leitstelle, Hilfslinien, Zeichen der App, Schieber */
export const SIGN_COLORS = [
  { token: '--at-flieder', bg: 'bg-at-flieder', hell: '#5b45e6', dunkel: '#8f7bff', use: 'alles über die Leitstelle: Rechenort, Zusatz in Menüs, Lauf, Balken' },
  { token: '--at-hilfslinie', bg: 'bg-at-hilfslinie', hell: '#2ec4d6', dunkel: '#2ec4d6', use: 'Hilfslinien, Transformationsrahmen, Andockhinweis' },
  { token: '--at-schlau', bg: 'bg-at-schlau', hell: '#e64980', dunkel: '#e64980', use: 'intelligente Hilfslinien und Abstandsmaß' },
  { token: '--at-koralle', bg: 'bg-at-koralle', hell: '#bc3e16', dunkel: '#ff6a3d', use: 'Symbol der Absicht, Zeichen der App (Verlauf zu Violett)' },
  { token: '--at-violett', bg: 'bg-at-violett', hell: '#8e2fe0', dunkel: '#c45cff', use: 'zweite Farbe im Zeichen der App' },
  { token: '--at-griff', bg: 'bg-at-griff', hell: '#5a5a62', dunkel: '#b9b9bf', use: 'Griff des Schiebers (beim Überfahren #ffffff)' },
];

/** 1.5 und 7.11 feste Farben im Bild und an Anfassern: gelten bewusst in beiden Themen */
export const IMAGE_COLORS = [
  { token: '--at-vordergrund', bg: 'bg-at-vordergrund', value: '#e8590c', use: 'Vordergrundfarbe im Farbpaar' },
  { token: '--at-hintergrund', bg: 'bg-at-hintergrund', value: '#ffffff', use: 'Hintergrundfarbe im Farbpaar' },
  { token: '--at-sichtrahmen', bg: 'bg-at-sichtrahmen', value: '#e03131', use: 'Sichtrahmen im Navigator, leeres Farbfeld' },
  { token: '--at-schachbrett-a', bg: 'bg-at-schachbrett-a', value: '#bdbdbd', use: 'Schachbrett der Leinwand (mit #ffffff, 16 px)' },
  { token: '--at-anfasser-rand', bg: 'bg-at-anfasser-rand', value: '#333333', use: 'Rand der Anfasser (Fläche #ffffff)' },
  { token: '--at-maske', bg: 'bg-at-maske', value: 'rgba(255, 30, 60, 0.45)', use: 'Maske im Bild' },
  { token: '--at-ki-markierung', bg: 'bg-at-ki-markierung', value: 'rgba(255, 40, 80, 0.42)', use: 'Markierung des KI-Pinsels' },
  { token: '--at-auf-akzent', bg: 'bg-at-auf-akzent', value: '#1a1206', use: 'Schrift auf Akzent und Abstandsmaß' },
];

/** 1.9 Schriftstufen der Werkbank, px bei --at-faktor 1 */
export const TYPE_STEPS = [
  { token: '--at-kennzahl', cls: 'text-at-kennzahl', px: 18, use: 'Kennzahl, Zeit im Transport' },
  { token: '--at-zeichen', cls: 'text-at-zeichen', px: 13, use: 'Zeichen der App in der Menüleiste (Chakra Petch 600)' },
  { token: '--at-basis', cls: 'text-at-basis', px: 12.5, use: 'Grundschrift: Menüs, Optionen, Reiter, Regler, Ebenen, Dialog' },
  { token: '--at-zahl', cls: 'text-at-zahl', px: 12, use: 'Zahlen, kleine Knöpfe, Symbole im Symbolknopf' },
  { token: '--at-status', cls: 'text-at-status', px: 11.5, use: 'Statuszeile, Tastenkürzel, Rechenort, Leer-Texte, Kurzinfo' },
  { token: '--at-einheit', cls: 'text-at-einheit', px: 11, use: 'Einheiten, Zusätze an Ebenen, Kopfzeilen in Menüs, Marken' },
  { token: '--at-mass', cls: 'text-at-mass', px: 10.5, use: 'Abstandsmaß, Maskenname an der Ebene' },
  { token: '--at-reiter', cls: 'text-at-reiter', px: 10, use: 'Symbole in Dokumentreitern, Zahlen der Pinselvorgaben' },
  { token: '--at-skala', cls: 'text-at-skala', px: 9.5, use: 'Zahlen der Lineale' },
  { token: '--at-winzig', cls: 'text-at-winzig', px: 8, use: 'Griff der Werkzeugspalte, Haken im Kasten' },
];

/** 1.8 Schriften */
export const FONTS = [
  { name: 'Barlow', token: '--at-schrift', cls: 'font-at', weights: [400, 500, 600, 700], use: 'alle Texte' },
  { name: 'Chakra Petch', token: '--at-schrift-zahl', cls: 'font-at-zahl tabular-nums', weights: [500, 600], use: 'Zahlen, Kürzel, Zeichen der App' },
  { name: 'Systemschrift für Code', token: '--at-schrift-code', cls: 'font-at-code', weights: [400], use: 'Code, Pfade' },
];

/** 1.8 Gewichte und ihr Einsatz */
export const WEIGHTS = [
  { weight: 400, cls: 'font-normal', use: 'Grund, Standardknopf' },
  { weight: 600, cls: 'font-semibold', use: 'Werkzeugname, aktiver Reiter, Tafeltitel, Hauptknopf, Gewähltes' },
  { weight: 700, cls: 'font-bold', use: 'Seitentitel' },
];

/** 1.8 typografische Muster als Klassen */
export const TYPE_PATTERNS = [
  { cls: 'at-zahl', name: 'Zahl', sample: '+612 · 1200 x 630 · 62 %', use: 'Werte, Maße, Zoom' },
  { cls: 'at-taste', name: 'Tastenkürzel', sample: '⇧⌘N · ⌥⌘+ · ⌘/', use: 'Kürzel in Menüzeilen und Kurzinfo' },
  { cls: 'at-kopfzeile', name: 'Kopfzeile', sample: 'Darstellung', use: 'Abschnitt in Menüs, Großbuchstaben' },
  { cls: 'at-beschriftung', name: 'Beschriftung', sample: 'Deckkraft:', use: 'Regler und Optionen' },
  { cls: 'at-leise', name: 'leise', sample: 'Noch keine Maske. Auswahl ziehen', use: 'Leer-Texte, Hinweise' },
  { cls: 'at-einheit', name: 'Einheit', sample: 'px · % · °', use: 'hinter Zahlen' },
];

/** 1.9 Stufen der Schriftgröße der Werkbank (Vorschlag): eine Stellschraube --at-faktor */
export const FONT_FACTORS = [
  { value: '1', label: 'Normal', factor: 1 },
  { value: '1.2', label: 'Groß', factor: 1.2 },
  { value: '1.4', label: 'Sehr groß', factor: 1.4 },
];

/** 1.11 feste Lücken der Werkbank, mal --at-faktor */
export const GAPS = [
  { px: 1, token: '--at-l1', w: 'w-at-l1', use: 'zwischen Werkzeugen' },
  { px: 2, token: '--at-l2', w: 'w-at-l2', use: 'Symbolleiste, Zeilen einer umbrechenden Gruppe' },
  { px: 3, token: '--at-l3', w: 'w-at-l3', use: 'Zahl im Feld, nur in sehr kleinen Teilen' },
  { px: 4, token: '--at-l4', w: 'w-at-l4', use: 'Tafelinhalt, Maße mit Kette' },
  { px: 5, token: '--at-l5', w: 'w-at-l5', use: 'Haken und Wort, kleiner Knopf' },
  { px: 6, token: '--at-l6', w: 'w-at-l6', use: 'Knopf, Ebenenzeile, Felder im Dialog' },
  { px: 8, token: '--at-l8', w: 'w-at-l8', use: 'Reglerzeile, Menüzeile, Tafelinhalt seitlich' },
  { px: 10, token: '--at-l10', w: 'w-at-l10', use: 'Optionsleiste, Teile der Statuszeile' },
  { px: 12, token: '--at-l12', w: 'w-at-l12', use: 'Menüzeile seitlich, Dialoginhalt' },
];

/** 1.11 Maße der Werkbank (px bei Faktor 1), jeweils mit Muster-Klasse */
export const SIZES = [
  { name: 'Menüleiste', token: '--at-h-menue', px: 30, h: 'h-at-menue', use: 'Höhe' },
  { name: 'Optionsleiste', token: '--at-h-optionen', px: 36, h: 'h-at-optionen', use: 'Höhe' },
  { name: 'Reiterzeile', token: '--at-h-reiterzeile', px: 26, h: 'h-at-reiterzeile', use: 'Dokument- und Tafelreiter' },
  { name: 'Statuszeile', token: '--at-h-status', px: 24, h: 'h-at-status', use: 'Höhe; auch Verlaufszeile' },
  { name: 'Ebenenzeile', token: '--at-h-ebene', px: 32, h: 'h-at-ebene', use: 'Höhe' },
  { name: 'Knopf', token: '--at-h-knopf', px: 22, h: 'h-at-knopf', use: 'knopf-w, Feld, Symbolknopf hoch' },
  { name: 'kleiner Knopf', token: '--at-h-klein', px: 20, h: 'h-at-klein', use: 'be-knopf, Zahlfeld, Auswahlfeld, Chip' },
  { name: 'Lineal', token: '--at-lineal', px: 18, h: 'h-at-lineal', use: 'Lineal, Linealecke, Symbol im Dokumentreiter' },
  { name: 'Marke', token: '--at-h-marke', px: 16, h: 'h-at-marke', use: 'Marke, Zahl als Marke, Schieber' },
];
/** 1.11 Breiten der Werkbank (px bei Faktor 1) */
export const WIDTHS = [
  { name: 'Werkzeugspalte', token: '--at-b-spalte', px: 36 },
  { name: 'Symbolleiste', token: '--at-b-symbolleiste', px: 34 },
  { name: 'Tafelspalte', token: '--at-b-tafel', px: 280 },
  { name: 'Werkzeug', token: '--at-b-werkzeug', px: '30 x 28' },
  { name: 'Symbolknopf', token: '--at-b-ikon', px: '24 x 22' },
  { name: 'Beschriftung der Reglerzeile', token: '--at-b-bez', px: 78 },
  { name: 'Zahlfeld der Reglerzeile', token: '--at-b-wert', px: 48 },
  { name: 'Menü mindestens', token: '--at-b-menue', px: 250 },
  { name: 'Kontextmenü mindestens', token: '--at-b-kontext', px: 230 },
  { name: 'Dialog höchstens', token: '--at-b-dialog', px: 640 },
  { name: 'Kurzinfo höchstens', token: '--at-b-kurzinfo', px: 280 },
];

/** 1.12 Ecken */
export const RADII = [
  { token: '0', cls: 'rounded-none', value: '0', use: 'alle Bedienelemente be-*, Tafeln, Ebenenzeilen, Leisten, Chips' },
  { token: '--at-r1', cls: 'rounded-at-r1', value: '2 px', use: 'Feld, Symbolknopf, Marke, Farbfeld der Optionsleiste' },
  { token: '--at-r2', cls: 'rounded-at-r2', value: '3 px', use: 'Knopf, Menüpunkt, Werkzeug, Aufklappmenü, Dokumentreiter oben' },
  { token: '--at-r3', cls: 'rounded-at-r3', value: '4 px', use: 'Dialog, Zeichen der App' },
  { token: '50 %', cls: 'rounded-full', value: '50 %', use: 'Verbindungspunkt, Winkelrad, Punkt im Farbfeld' },
];

/** 1.4 Linien: fast immer 1 px Schatten, echte Ränder nur an Feldern, Knöpfen, Ebenenzeilen, Listen */
export const LINES = [
  { name: 'unter Leisten', cls: 'bg-at-leiste shadow-[0_1px_0_var(--at-rand)]', token: '0 1px 0 --at-rand', use: 'Menü-, Options-, Reiterzeile' },
  { name: 'an Reiterzeilen innen', cls: 'bg-at-leiste shadow-[inset_0_-1px_0_var(--at-rand)]', token: 'inset 0 -1px 0 --at-rand', use: 'Tafelreiter, Dokumentreiter' },
  { name: 'Werkzeugspalte rechts', cls: 'bg-at-leiste shadow-[1px_0_0_var(--at-rand)]', token: '1px 0 0 --at-rand', use: 'Werkzeugspalte' },
  { name: 'Tafel ringsum', cls: 'bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]', token: '0 0 0 1px --at-rand', use: 'Tafelgruppen (als 1 px Lücke)' },
  { name: 'Feldrand', cls: 'bg-at-feld border border-at-rand', token: '1px solid --at-rand', use: 'Felder, kleine Knöpfe, Listen' },
  { name: 'starker Rand', cls: 'bg-at-flaeche border border-at-rand-stark', token: '1px solid --at-rand-stark', use: 'Standardknopf, Haken-Kasten' },
];

/** 1.7 Schatten */
export const SHADOWS = [
  { token: '--at-schatten-menue', cls: 'shadow-at-menue', hell: '0 8px 24px, 18 %', dunkel: '0 8px 24px, 45 %', use: 'Aufklappmenü, Kontextmenü, Kurzinfo, Meldung' },
  { token: '--at-schatten-dialog', cls: 'shadow-at-dialog', hell: '0 16px 48px, 25 %', dunkel: '0 16px 48px, 55 %', use: 'Dialog' },
  { token: '--at-schatten-tafel', cls: 'shadow-at-tafel', hell: 'Linie + 0 10px 30px, 50 %', dunkel: 'gleich', use: 'schwebende Tafel' },
  { token: '--at-schatten-leinwand', cls: 'shadow-at-leinwand', hell: 'Linie 50 % + 0 6px 24px, 45 %', dunkel: 'gleich', use: 'Leinwand auf der Arbeitsfläche' },
  { token: '--at-schleier', cls: 'bg-at-schleier', hell: 'Schwarz 30 %', dunkel: 'Schwarz 50 %', use: 'hinter dem Dialog' },
];

/** 1.13 Bewegung */
export const MOTION = [
  { token: 'kein Übergang', value: '-', use: 'Überfahren, Wahl, Aufklappen und Fokus wechseln sofort' },
  { token: 'Auswahlameisen', value: '0,8 s, zwei Schritte, endlos', use: 'gestrichelte Auswahl im Bild; bei weniger Bewegung still' },
  { token: 'fa-spinner fa-spin', value: 'dreht', use: 'laufender Auftrag; bei weniger Bewegung still' },
  { token: 'Kurzinfo', value: 'nach 400 ms, ohne Bewegung', use: 'sofort bei Fokus' },
  { token: 'Meldung', value: 'ohne Bewegung', use: 'Erfolg verschwindet nach 6 s, Fehler bleiben' },
];

/** 1.15 Fenstergrößen und Umbruchpunkte; 5.1 Monitor */
export const BREAKPOINTS = [
  { rule: '1440 x 900', use: 'Vorgabe: volle Werkbank, Tafelspalte 280 px, alle Optionen' },
  { rule: '1280 x 800', use: 'gleiche Anordnung, Prüfmaß' },
  { rule: 'max-width: 1279px', use: 'seltene Optionen aus, Tafelspalte 250 px, Statuszeile ohne Nebensachen' },
  { rule: 'max-width: 999px', use: 'seltene Menüs aus, Tafelspalte 220 px, Dialog einspaltig' },
  { rule: 'max-width: 799px', use: 'Tafelspalte aus, nur Menü Fenster bleibt' },
  { rule: '--at-faktor 1,2 und 1,4', use: 'Leisten wachsen mit, Optionsleiste und Reiterzeilen brechen um, nichts wird abgeschnitten' },
];

/** Containerabfragen der Bauteile (Breite des eigenen Felds) */
export const CONTAINER_QUERIES = [
  { container: 'Grid', rule: '@xs 20rem bis @5xl 64rem', use: 'Spaltenzahl je Feldbreite' },
  { container: 'Raster', rule: 'eigene Breite', use: 'vier, zwei, eine Spalte; nie 3 + 1' },
];

/** 1.16 Ebenen */
export const LAYERS = [
  { z: 1, cls: 'z-1', use: 'vorderes Feld im Farbpaar' },
  { z: 30, cls: 'z-30', use: 'Menüleiste (über der Optionsleiste)' },
  { z: 35, cls: 'z-35', use: 'Andockhinweis beim Ziehen' },
  { z: 40, cls: 'z-40', use: 'schwebende Tafel' },
  { z: 60, cls: 'z-60', use: 'Aufklappmenü der Menüleiste und der Werkzeuggruppe' },
  { z: 70, cls: 'z-70', use: 'Schleier und Dialog' },
  { z: 85, cls: 'z-85', use: 'Meldung' },
  { z: 90, cls: 'z-90', use: 'Kontextmenü, Maskenmenü, Aufklappfeld' },
  { z: 95, cls: 'z-95', use: 'Kurzinfo' },
];
