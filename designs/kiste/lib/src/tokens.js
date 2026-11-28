// Kiste - Marken als Daten für Muster und Werkzeuge (Vorgabe Abschnitt 1 und 5.1).
// Die wirksamen Werte stehen in styles/theme.css; diese Datei beschreibt sie nur.
// Klassen stehen hier als ganze Zeichenketten, damit Tailwind sie findet.

export { CONTRAST_PAIRS } from './foundations/kontrast.js';

/** 1.2 bis 1.4 Rollenfarben je Gruppe mit beiden Themenwerten */
export const ROLE_GROUPS = [
  {
    name: 'Papier',
    roles: [
      { token: '--ki-papier', bg: 'bg-ki-papier', hell: '#F5F0E3', dunkel: '#1B1714', use: 'Grund der Hülle, Felder, Knöpfe, Fenster, Blätter' },
      { token: '--ki-papier-weich', bg: 'bg-ki-papier-weich', hell: '#EDE6D3', dunkel: '#24201C', use: 'Karten, Zeilen, Kacheln, Seitenleiste, Symbolknopf, Wahlreihe' },
      { token: '--ki-papier-tief', bg: 'bg-ki-papier-tief', hell: '#E2D9C2', dunkel: '#2A2521', use: 'vertieft: Band, Bildgrund, Skelett, Hover, gesperrtes Feld' },
      { token: '--ki-papier-linie', bg: 'bg-ki-papier-linie', hell: '#D4CDB8', dunkel: '#3A342C', use: 'alle Ränder und Trennlinien' },
      { token: '--ki-raster-linie', bg: 'bg-ki-raster-linie', hell: '#F0EBDD', dunkel: '#201B18', use: 'Karoraster auf dem Grund, 32 px' },
    ],
  },
  {
    name: 'Tinte',
    roles: [
      { token: '--ki-tinte', bg: 'bg-ki-tinte', hell: '#1A1814', dunkel: '#F0E8D6', use: 'Text; Fläche von Hauptknopf, Wahl, aktivem Eintrag, Meldung' },
      { token: '--ki-tinte-weich', bg: 'bg-ki-tinte-weich', hell: '#4A433A', dunkel: '#D4C9B1', use: 'Nebentext, stiller Knopf, Fokus auf Tinte' },
      { token: '--ki-tinte-leise', bg: 'bg-ki-tinte-leise', hell: '#665D4F', dunkel: '#9F947E', use: 'leiser Text, Beschriftungen, Platzhalter, Leuchte getrennt' },
      { token: '--ki-tinte-blass', bg: 'bg-ki-tinte-blass', hell: '#A39878', dunkel: '#6E6554', use: 'nur Linien und Zeichen, nie Text' },
      { token: '--ki-feld-rand', bg: 'bg-ki-feld-rand', hell: '#8C8266', dunkel: '#786E5C', use: 'Rand von Feldern und Knöpfen' },
    ],
  },
  {
    name: 'Messing',
    roles: [
      { token: '--ki-messing', bg: 'bg-ki-messing', hell: '#A67C2E', dunkel: '#D4A85A', use: 'Messing-Knopf, Fokusfläche, Leuchte Last, aktiver Suchtreffer' },
      { token: '--ki-messing-schrift', bg: 'bg-ki-messing-schrift', hell: '#755619', dunkel: '#D4A85A', use: 'Verweis, Code-Stempel, Warnung als Schrift' },
      { token: '--ki-messing-weich', bg: 'bg-ki-messing-weich', hell: '#D4B470', dunkel: '#80612B', use: 'weiche Messingfarbe' },
      { token: '--ki-messing-flaeche', bg: 'bg-ki-messing-flaeche', hell: '#EFE3C4', dunkel: '#342A1A', use: 'getönt: Hinweis, bald fällig, Feld im Fokus, Suchtreffer' },
      { token: '--ki-messing-auf-tinte', bg: 'bg-ki-messing-auf-tinte', hell: '#D4B470', dunkel: '#755619', use: 'Rückgängig in der Meldung, Verweis im Scanner' },
    ],
  },
  {
    name: 'Moos und Ochsenblut',
    roles: [
      { token: '--ki-moos', bg: 'bg-ki-moos', hell: '#4A5D3A', dunkel: '#8BA06E', use: 'gut, vorhanden, Schalter an, Leuchte verbunden' },
      { token: '--ki-moos-weich', bg: 'bg-ki-moos-weich', hell: '#8BA06E', dunkel: '#4A5D3A', use: 'Pegel des Füllstands' },
      { token: '--ki-moos-flaeche', bg: 'bg-ki-moos-flaeche', hell: '#E1E7D1', dunkel: '#232B1D', use: 'getönt: gut' },
      { token: '--ki-ochsenblut', bg: 'bg-ki-ochsenblut', hell: '#8B2E2E', dunkel: '#C67A7A', use: 'Gefahr, abgelaufen, Löschen, Halten-Knopf, Feldfehler' },
      { token: '--ki-ochsenblut-weich', bg: 'bg-ki-ochsenblut-weich', hell: '#C67A7A', dunkel: '#8B2E2E', use: 'weiche Gefahrfarbe' },
      { token: '--ki-ochsenblut-flaeche', bg: 'bg-ki-ochsenblut-flaeche', hell: '#F1DDD3', dunkel: '#3A2220', use: 'getönt: Gefahr, Gefahrknopf, Feld mit Fehler' },
    ],
  },
  {
    name: 'Werte und Hilfe',
    roles: [
      { token: '--ki-wert', bg: 'bg-ki-wert', hell: '#1F3E72', dunkel: '#A7C2E8', use: 'Wert einer Eigenschaft, blau und fett' },
      { token: '--ki-wert-errechnet', bg: 'bg-ki-wert-errechnet', hell: '#3D5A87', dunkel: '#8AA3C6', use: 'errechneter Wert (ruhiges Blau, Frage 11)' },
      { token: '--ki-hilfe', bg: 'bg-ki-hilfe', hell: '#1B5FA8', dunkel: '#7FB2F0', use: 'nur Hilfe: das blaue i, Info-Modus' },
      { token: '--ki-hilfe-weich', bg: 'bg-ki-hilfe-weich', hell: '#8FB3D9', dunkel: '#3B5F8A', use: 'weiche Hilfefarbe' },
      { token: '--ki-hilfe-flaeche', bg: 'bg-ki-hilfe-flaeche', hell: '#DCE7F0', dunkel: '#1D2A3A', use: 'getönt: Band und Hinweis Hilfe' },
    ],
  },
  {
    name: 'Schrift auf Flächen',
    roles: [
      { token: '--ki-auf-tinte', bg: 'bg-ki-auf-tinte', hell: '#F5F0E3', dunkel: '#1B1714', use: 'Schrift auf Tintenfläche' },
      { token: '--ki-auf-messing', bg: 'bg-ki-auf-messing', hell: '#1A1814', dunkel: '#1B1714', use: 'Schrift auf Messing, auch im Fokus' },
      { token: '--ki-auf-moos', bg: 'bg-ki-auf-moos', hell: '#F5F0E3', dunkel: '#1B1714', use: 'Schrift auf Moos, Knauf des Schalters an' },
      { token: '--ki-auf-ochsenblut', bg: 'bg-ki-auf-ochsenblut', hell: '#F5F0E3', dunkel: '#1B1714', use: 'Schrift auf dem Halten-Knopf' },
      { token: '--ki-auf-hilfe', bg: 'bg-ki-auf-hilfe', hell: '#F7F9FC', dunkel: '#14110D', use: 'Schrift auf Hilfe-Fläche' },
    ],
  },
  {
    name: 'Etikett und Nacht (in beiden Themen gleich)',
    roles: [
      { token: '--ki-etikett', bg: 'bg-ki-etikett', hell: '#FFFFFF', dunkel: '#FFFFFF', use: 'gedruckte Codes: weißes Etikett' },
      { token: '--ki-etikett-tinte', bg: 'bg-ki-etikett-tinte', hell: '#14110D', dunkel: '#14110D', use: 'Schrift und Striche auf dem Etikett' },
      { token: '--ki-nacht', bg: 'bg-ki-nacht', hell: '#14110D', dunkel: '#14110D', use: 'Scanner, Bildbetrachter, Statusband' },
      { token: '--ki-nacht-weich', bg: 'bg-ki-nacht-weich', hell: '#26211B', dunkel: '#26211B', use: 'Fläche auf Nacht' },
      { token: '--ki-nacht-linie', bg: 'bg-ki-nacht-linie', hell: '#4A4237', dunkel: '#4A4237', use: 'Linie auf Nacht' },
      { token: '--ki-auf-nacht', bg: 'bg-ki-auf-nacht', hell: '#F0E8D6', dunkel: '#F0E8D6', use: 'Schrift auf Nacht' },
      { token: '--ki-auf-nacht-leise', bg: 'bg-ki-auf-nacht-leise', hell: '#B5AA93', dunkel: '#B5AA93', use: 'leise Schrift auf Nacht' },
    ],
  },
];

/** 1.3 Bedeutungsmarken: gut = Moos, Warnung = Messing (nicht Gelb), Gefahr = Ochsenblut, dazu Hilfe */
export const STATE_COLORS = [
  { name: 'gut', label: 'Gut', token: '--ki-gut', family: 'Moos', text: 'text-ki-gut', bg: 'bg-ki-gut', softBg: 'bg-ki-gut-flaeche', icon: 'check', use: 'vorhanden, erledigt, verbunden' },
  { name: 'warn', label: 'Warnung', token: '--ki-warn', family: 'Messing', text: 'text-ki-warn', bg: 'bg-ki-warn', softBg: 'bg-ki-warn-flaeche', icon: 'hourglass-half', use: 'läuft bald ab, wenig übrig' },
  { name: 'gefahr', label: 'Gefahr', token: '--ki-gefahr', family: 'Ochsenblut', text: 'text-ki-gefahr', bg: 'bg-ki-gefahr', softBg: 'bg-ki-gefahr-flaeche', icon: 'triangle-exclamation', use: 'abgelaufen, Löschen, Fehler' },
  { name: 'hilfe', label: 'Hilfe', token: '--ki-hilfe', family: 'Blau', text: 'text-ki-hilfe', bg: 'bg-ki-hilfe', softBg: 'bg-ki-hilfe-flaeche', icon: 'circle-info', use: 'nur Hilfe und Info-Modus' },
];

/** 1.4 Bewertungsfarben (amtliche Ampelfarben, in beiden Themen gleich) */
export const SCORE_COLORS = [
  { token: '--ki-nutri-a', bg: 'bg-ki-nutri-a', value: '#038141', use: 'Nährwert-Stufe A' },
  { token: '--ki-nutri-b', bg: 'bg-ki-nutri-b', value: '#85BB2F', use: 'Nährwert-Stufe B' },
  { token: '--ki-nutri-c', bg: 'bg-ki-nutri-c', value: '#FECB02', use: 'Nährwert-Stufe C' },
  { token: '--ki-nutri-d', bg: 'bg-ki-nutri-d', value: '#EE8100', use: 'Nährwert-Stufe D' },
  { token: '--ki-nutri-e', bg: 'bg-ki-nutri-e', value: '#E63E11', use: 'Nährwert-Stufe E' },
  { token: '--ki-nova-1', bg: 'bg-ki-nova-1', value: '#00AA00', use: 'Verarbeitungsgruppe 1' },
  { token: '--ki-nova-2', bg: 'bg-ki-nova-2', value: '#FFCC00', use: 'Verarbeitungsgruppe 2' },
  { token: '--ki-nova-3', bg: 'bg-ki-nova-3', value: '#FF6600', use: 'Verarbeitungsgruppe 3' },
  { token: '--ki-nova-4', bg: 'bg-ki-nova-4', value: '#FF0000', use: 'Verarbeitungsgruppe 4' },
  { token: '--ki-score-ruhe', bg: 'bg-ki-score-ruhe', value: '#C9C2B0 / #4A4237', use: 'ruhende Felder der Ampel' },
];

/** 1.6 Schriften */
export const FONTS = [
  { name: 'Fraunces', token: '--ki-schrift-titel', cls: 'font-ki-titel ki-titelschrift', weights: [400, 500, 600], use: 'Titel und große Zahlen, Achsen SOFT 30 und WONK 0', sample: 'Spülenschrank' },
  { name: 'Work Sans', token: '--ki-schrift-text', cls: 'font-ki-text', weights: [400, 500, 600, 700], use: 'alles Bedienbare und der Fließtext', sample: 'Geschirrtabs, 89 übrig' },
  { name: 'JetBrains Mono', token: '--ki-schrift-code', cls: 'font-ki-code', weights: [400, 500, 600], use: 'Codes, Zeitstempel, Beschriftungen in Großbuchstaben', sample: 'T9B5 · 12.09.2026 09:58' },
];

/** 1.6 Typografische Muster */
export const TYPE_PATTERNS = [
  { name: 'Titel', cls: 'ki-titelschrift text-ki-titel-2', sample: 'Küche', note: 'Titelschrift 400, -0,01em, Zeilenhöhe 1,15' },
  { name: 'Beschriftung (Work Sans)', cls: 'ki-beschriftung', sample: 'Haltbar bis', note: 'winzig 600, gesperrt 0,08em, Großbuchstaben, leise' },
  { name: 'Beschriftung (Mono)', cls: 'ki-etikett', sample: '5 Einträge', note: 'Mono winzig, gesperrt 0,12em, Großbuchstaben, leise' },
  { name: 'Zahl', cls: 'ki-zahl font-semibold', sample: '1 234 · 89 · 2,5', note: 'Tabellenziffern in der jeweiligen Schrift' },
  { name: 'Wert', cls: 'ki-wert', sample: '750 W', note: '600 in --ki-wert' },
  { name: 'Wert errechnet', cls: 'font-semibold text-ki-wert-errechnet', sample: '162 Tage', note: '600 in --ki-wert-errechnet' },
  { name: 'Leise, klein', cls: 'ki-leise ki-klein', sample: 'Wird bei der Suche mit durchsucht.', note: '--ki-tinte-leise, Schriftgrad klein' },
];

/** 1.6 Gewichte und ihr Einsatz */
export const WEIGHTS = [
  { weight: 400, cls: 'font-normal', use: 'Grund, alle Überschriften' },
  { weight: 500, cls: 'font-medium', use: 'Knöpfe, Navigation, Zeilenname, Pillen, Abschnittstitel' },
  { weight: 600, cls: 'font-semibold', use: 'Hauptknopf, Werte, gewählte Wahl, Zustände, Verweise, Code' },
  { weight: 700, cls: 'font-bold', use: 'Bewertungsmarken, Beschriftung im Fokus' },
  { weight: 800, cls: 'font-extrabold', use: 'zutreffende Stufe der Bewertung' },
];

/** 5.1 Geräte der Webfassung */
export const DEVICES = [
  { id: 'telefon', name: 'Telefon', width: '393 px', range: 'bis 599 px', surface: 'handy', shell: 'Handy-Hülle' },
  { id: 'tablet', name: 'Tablet', width: '820 px', range: '600 bis 1023 px', surface: 'tablet', shell: 'Tablet-Hülle' },
  { id: 'rechner', name: 'Rechner', width: '1440 px', range: 'ab 1024 px', surface: 'rechner', shell: 'Rechner-Hülle' },
];

/** 1.7 und 5.1 Schriftgrade der Größenleiter in px bei 100 % (Telefon, Tablet, Rechner) */
export const TYPE_STEPS = [
  { token: '--ki-schrift-winzig', cls: 'text-ki-winzig', px: [12, 12, 11], use: 'Beschriftungen in Großbuchstaben, Tabellenkopf' },
  { token: '--ki-schrift-klein', cls: 'text-ki-klein', px: [14, 14, 13], use: 'Nebentext, Hinweise, Knöpfe am Rechner, Zustände' },
  { token: '--ki-schrift', cls: 'text-ki-grund', px: [16, 16, 15], use: 'Fließtext, Felder am Rechner' },
  { token: '--ki-schrift-feld', cls: 'text-ki-feld', px: [16, 16, 15], use: 'Feldschrift, am Telefon nie unter 16 px' },
  { token: '--ki-schrift-gross', cls: 'text-ki-gross', px: [18, 18, 17], use: 'Zeilenname, Hauptknopf, Mengentext' },
  { token: '--ki-titel-3', cls: 'ki-titelschrift text-ki-titel-3', px: [18, 18, 17], use: 'Monat im Kalender' },
  { token: '--ki-titel-2', cls: 'ki-titelschrift text-ki-titel-2', px: [22, 22, 21], use: 'Abschnitt, Blatt- und Fenstertitel, Leerzustand' },
  { token: '--ki-titel', cls: 'ki-titelschrift text-ki-titel', px: [32, 36, 38], use: 'Seitentitel' },
  { token: '--ki-zahl', cls: 'ki-titelschrift text-ki-zahl ki-zahl', px: [34, 32, 32], use: 'Kachelzahl, Menge im Mengenblock' },
];

/** 1.7 Symbolgrößen in px (Telefon, Tablet, Rechner) */
export const ICON_STEPS = [
  { token: '--ki-icon-klein', cls: 'text-ki-icon-klein', px: [16, 16, 12] },
  { token: '--ki-icon', cls: 'text-ki-icon', px: [20, 18, 14] },
  { token: '--ki-icon-gross', cls: 'text-ki-icon-gross', px: [24, 22, 18] },
  { token: '--ki-icon-riesig', cls: 'text-ki-icon-riesig', px: [40, 40, 36] },
];

/** 1.8 und 5.1 Bedienhöhen und Maße der Größenleiter in px (Telefon, Tablet, Rechner) */
export const SIZE_LADDER = [
  { token: '--ki-griff', cls: 'h-ki-griff', px: [48, 44, 34], use: 'Knopf, Feld, Symbolknopf, Auswahl, Stufen' },
  { token: '--ki-griff-klein', cls: 'h-ki-griff-klein', px: [44, 44, 28], use: 'kleiner Knopf, Wahl, Pillenwahl, Hilfepunkt' },
  { token: '--ki-haupt', cls: 'h-ki-haupt', px: [56, 48, 34], use: 'Hauptknopf, Halten, Wahl- und Aktionszeile' },
  { token: '--ki-pille', cls: 'h-ki-pille', px: [32, 32, 24], use: 'Pille als Anzeige' },
  { token: '--ki-zustand', cls: 'h-ki-zustand', px: [28, 28, 24], use: 'Zustandsmarke' },
  { token: '--ki-zeichen', cls: 'h-ki-zeichen', px: [28, 28, 24], use: 'Zeichen am Zeilenende' },
  { token: '--ki-kachel', cls: 'h-ki-kachel', px: [96, 96, 108], use: 'Kennzahl-Kachel, mindestens' },
  { token: '--ki-z-mass', cls: 'h-ki-z-mass', px: [44, 40, 34], use: 'Erscheinungsbild' },
  { token: '--ki-haltering', cls: 'h-ki-haltering', px: [28, 28, 16], use: 'Ring im Halten-Knopf' },
  { token: '--ki-leuchte', cls: 'h-ki-leuchte', px: [10, 10, 9], use: 'Leuchte' },
];

/** 1.8 neutrale Abstandsstufen (beide Oberflächen); Rechner-Stufen r-a5, r-a6, r-a7 = a6, a7, a9 */
export const SPACING = [
  { token: '--ki-a1', cls: 'w-1', px: 4, tw: '1' },
  { token: '--ki-a2', cls: 'w-2', px: 8, tw: '2' },
  { token: '--ki-a3', cls: 'w-3', px: 12, tw: '3' },
  { token: '--ki-a4', cls: 'w-4', px: 16, tw: '4' },
  { token: '--ki-a5', cls: 'w-5', px: 20, tw: '5', note: 'nur Handy (h-a5)' },
  { token: '--ki-a6', cls: 'w-6', px: 24, tw: '6', note: 'Rechner r-a5' },
  { token: '--ki-a7', cls: 'w-8', px: 32, tw: '8', note: 'Rechner r-a6' },
  { token: '--ki-a8', cls: 'w-10', px: 40, tw: '10', note: 'nur Handy (h-a8)' },
  { token: '--ki-a9', cls: 'w-12', px: 48, tw: '12', note: 'Rechner r-a7' },
];

/** 1.8 feste Spalten und Breiten der Rechner-Oberfläche */
export const COLUMNS = [
  { token: '--ki-leiste', px: 208, use: 'Seitenleiste offen' },
  { token: '--ki-leiste-zu', px: 56, use: 'Seitenleiste eingeklappt' },
  { token: '--ki-mitte', px: 300, use: 'Mittelspalte (Baum, Liste)' },
  { token: '--ki-anfasser', px: 7, use: 'Spalte des Anfassers' },
  { token: '--ki-seite', px: 280, use: 'rechte Spalte im Detail' },
  { token: '--ki-breite', px: 1180, use: 'größte Inhaltsbreite' },
];

/** 1.9 Ecken */
export const RADII = [
  { token: '--ki-rund-1', cls: 'rounded-ki-1', px: '2 px', use: 'Code-Stempel, Wahl am Rechner, Option, Suchtreffer' },
  { token: '--ki-rund-2', cls: 'rounded-ki-2', px: '4 px', use: 'fast alles: Knopf, Feld, Karte, Zeile, Kachel, Hinweis' },
  { token: '--ki-rund-3', cls: 'rounded-ki-3', px: '8 px', use: 'Wahlreihe am Handy, Fenster, Anmeldekarte' },
  { token: '--ki-rund-blatt', cls: 'rounded-t-ki-blatt', px: '24 px', use: 'obere Ecken des Blatts von unten' },
  { token: '--ki-rund-voll', cls: 'rounded-ki-voll', px: 'voll', use: 'Pillen, Schalterbahn, Fortschrittsbalken' },
  { token: '50 %', cls: 'rounded-full', px: 'Kreis', use: 'Leuchte, Zeichen am Zeilenende, Halten-Ring' },
];

/** 1.13 Linien: nur neutrale Ränder, nie farbige */
export const LINES = [
  { name: 'Rand Fläche', cls: 'border border-ki-papier-linie', token: '--ki-papier-linie', use: 'Karten, Zeilen, Kacheln, Trenner' },
  { name: 'Rand Feld und Knopf', cls: 'border border-ki-feld-rand', token: '--ki-feld-rand', use: 'Grenze zum Papier mit 3:1' },
  { name: 'gestrichelt', cls: 'border border-dashed border-ki-papier-linie', token: '--ki-papier-linie', use: 'Ablagefläche, Zeile leer' },
  { name: 'gestrichelt blass', cls: 'border border-dashed border-ki-tinte-blass', token: '--ki-tinte-blass', use: 'Vorschau des Erscheinungsbilds' },
];

/** 1.5 Schatten: nur neutral, im Dunkel schwarz und kräftig */
export const SHADOWS = [
  { token: '--ki-schatten-hub', cls: 'shadow-ki-hub', use: 'ruhend: Karte, Zeile, Kachel, Mengenblock' },
  { token: '--ki-schatten-karte', cls: 'shadow-ki-karte', use: 'Auswahlliste, Kalender, Schwebehinweis, Anmeldekarte' },
  { token: '--ki-schatten-tief', cls: 'shadow-ki-tief', use: 'schwebend: Blatt, Fenster, Schublade, Meldung' },
];

/** 1.11 Bewegung */
export const MOTION = [
  { name: 'Grunddauer', value: '--ki-dauer: 0.15s', use: 'Fläche, Farbe, Schalter, Baumgriff' },
  { name: 'Druck', value: '--ki-druck: 0.98 (Handy, Tablet), 1 (Rechner)', use: 'Taste schrumpft beim Drücken' },
  { name: 'Skelett', value: 'Puls 1,4 s, bei 50 % Deckkraft 0,55', use: 'Laden' },
  { name: 'Blätter, Fenster, Meldungen', value: 'ohne Bewegung; Blatt von unten in 160 ms erlaubt', use: 'Überlagerungen' },
  { name: 'Verringerte Bewegung', value: 'prefers-reduced-motion: reduce', use: 'kein Druck, kein Puls, keine Übergänge' },
];

/** 1.10 Ebenen */
export const LAYERS = [
  { z: '1', use: 'klebender Tabellenkopf, Band im Scanner' },
  { z: '2', use: 'haftende Such- und Filterzeile am Handy' },
  { z: '5', use: 'Meldungen am Handy' },
  { z: '15', use: 'Scanner, Bildbetrachter am Handy' },
  { z: '20', use: 'Schleier' },
  { z: '21', use: 'Blatt, Fenster, Schublade' },
  { z: '22', use: 'Bildbetrachter am Rechner' },
  { z: '25', use: 'Hilfefenster am Rechner' },
  { z: '30', use: 'Meldungen am Rechner' },
  { z: 'oberste Ebene', use: 'Auswahlliste, Kalender, Schwebehinweis' },
];
