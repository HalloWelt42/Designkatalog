// Mirage - Marken als Daten für Dokumentation und Werkzeuge.
// Die wirksamen Werte stehen in styles/theme.css (eigene Farben) und in der Standardpalette von Tailwind 4;
// diese Datei beschreibt sie nur, damit Kitchensink und Katalog sie zeigen können.

export const TYPE_SCALE = [
  { token: 'text-xs', size: '0.75rem', px: 12, line: '1rem' },
  { token: 'text-sm', size: '0.875rem', px: 14, line: '1.25rem' },
  { token: 'text-base', size: '1rem', px: 16, line: '1.5rem' },
  { token: 'text-lg', size: '1.125rem', px: 18, line: '1.75rem' },
  { token: 'text-xl', size: '1.25rem', px: 20, line: '1.75rem' },
  { token: 'text-2xl', size: '1.5rem', px: 24, line: '2rem' },
  { token: 'text-3xl', size: '1.875rem', px: 30, line: '2.25rem' },
  { token: 'text-4xl', size: '2.25rem', px: 36, line: '2.5rem' },
  { token: 'text-5xl', size: '3rem', px: 48, line: '1' },
  { token: 'text-6xl', size: '3.75rem', px: 60, line: '1' },
  { token: 'text-7xl', size: '4.5rem', px: 72, line: '1' },
];

export const WEIGHTS = [
  { token: 'font-normal', value: 400 },
  { token: 'font-medium', value: 500 },
  { token: 'font-semibold', value: 600 },
  { token: 'font-bold', value: 700 },
];

// Abstandsstufen: Vielfache von 0.25rem (--spacing). Die Klassen p-*, m-*, gap-*, space-* nutzen dieselben Stufen.
export const SPACING = [0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 12, 13, 15, 16, 17, 20, 24, 28, 32].map((step) => ({
  step,
  rem: `${step * 0.25}rem`,
  px: step * 4,
}));

export const RADII = [
  { token: 'rounded-sm', value: '0.25rem', use: 'kleine Marken' },
  { token: 'rounded-md', value: '0.375rem', use: 'Chips, Kurzinfo' },
  { token: 'rounded-lg', value: '0.5rem', use: 'Felder, kleine Knöpfe' },
  { token: 'rounded-xl', value: '0.75rem', use: 'Knöpfe, Menüs' },
  { token: 'rounded-2xl', value: '1rem', use: 'Karten, Abschnittsflächen' },
  { token: 'rounded-3xl', value: '1.5rem', use: 'große Flächen' },
  { token: 'rounded-full', value: '9999px', use: 'Pillen, Avatare, Punkte' },
];

export const SHADOWS = [
  { token: 'shadow-sm', use: 'Felder' },
  { token: 'shadow-md', use: 'kleine Schwebeflächen' },
  { token: 'shadow-lg', use: 'Menüs' },
  { token: 'shadow-xl', use: 'Dialoge, Karten mit Tiefe' },
  { token: 'shadow-2xl', use: 'Geräteattrappen' },
];

export const BREAKPOINTS = [
  { token: '3xs', min: '20rem', px: 320 },
  { token: '2xs', min: '25rem', px: 400 },
  { token: 'xs', min: '28rem', px: 448 },
  { token: 'sm', min: '40rem', px: 640 },
  { token: 'md', min: '48rem', px: 768 },
  { token: 'lg', min: '64rem', px: 1024 },
  { token: 'xl', min: '80rem', px: 1280 },
  { token: '2xl', min: '96rem', px: 1536 },
];

export const LAYERS = [
  { token: 'z-0', use: 'Grundfläche, Effekte dahinter mit negativen Werten (-z-16 bis -z-18)' },
  { token: 'z-10', use: 'angeheftete Teile innerhalb von Abschnitten' },
  { token: 'z-30', use: 'Ankündigungsband' },
  { token: 'z-40', use: 'Kopfleiste' },
  { token: 'z-50', use: 'Menüs, Dialoge, Schubladen, Meldungen' },
];

export const MOTION = [
  { token: 'duration-150', use: 'Standardübergang (Farben)' },
  { token: 'duration-200', use: 'Hover-Bewegungen (translate 0.5)' },
  { token: 'duration-300', use: 'Vergrößern beim Überfahren (scale-110)' },
  { token: 'animate-shine', use: 'Schimmer-Text, 2 s linear endlos' },
  { token: 'animate-vmarquee', use: 'Laufband senkrecht, 24 s' },
  { token: 'animate-hmarquee', use: 'Laufband waagrecht, 18 s' },
  { token: 'animate-bounce-x', use: 'Pfeil, der zur Seite stupst, 1 s' },
  { token: 'animate-pulse', use: 'Platzhalter beim Laden' },
  { token: 'animate-spin', use: 'Lader' },
  { token: 'animate-ping', use: 'Statuspunkt' },
];

// Eigene Farben mit Einsatz (Vorgabe 1.2.1)
export const OWN_COLORS = [
  { token: 'night', hex: '#050714', bg: 'bg-night', use: 'Seitengrund dunkel' },
  { token: 'mirage', hex: '#141624', bg: 'bg-mirage', use: 'dunkle Kartenfläche' },
  { token: 'haiti', hex: '#16182c', bg: 'bg-haiti', use: 'dunkle Hover-Fläche' },
  { token: 'cloud', hex: '#2b2e53', bg: 'bg-cloud', use: 'dunkler Hover-Ring, offener Menüknopf' },
  { token: 'deep', hex: '#1a1a2e', bg: 'bg-deep', use: 'alternative dunkle Fläche' },
  { token: 'seam', hex: '#242734', bg: 'bg-seam', use: 'dunkle Trennlinie' },
  { token: 'snow-flurry-50', hex: '#e0ffcb', bg: 'bg-snow-flurry-50', use: 'heller Hover-Grund im Menü' },
  { token: 'snow-flurry-100', hex: '#d1ffae', bg: 'bg-snow-flurry-100', use: 'heller Hover-Ring im Menü' },
  { token: 'snow-flurry-200', hex: '#a2fd00', bg: 'bg-snow-flurry-200', use: 'Leuchtgrün, Icon-Kachel beim Überfahren' },
  { token: 'mint-tile', hex: '#cbe7d8', bg: 'bg-mint-tile', use: 'helle Icon-Kachel' },
  { token: 'sage', hex: '#99ceb2', bg: 'bg-sage', use: 'Hervorhebungswort im Titel, hell' },
  { token: 'sage-deep', hex: '#5b9e7c', bg: 'bg-sage-deep', use: 'Überzeile, hell' },
  { token: 'lime-glow', hex: '#d4fd7d', bg: 'bg-lime-glow', use: 'Häkchen-Kachel hell' },
  { token: 'orchid', hex: '#d68ffe', bg: 'bg-orchid', use: 'Häkchen-Kachel und Akzentknopf dunkel' },
  { token: 'lavender', hex: '#b4a9ff', bg: 'bg-lavender', use: 'Textauswahl' },
  { token: 'iris', hex: '#9c90f0', bg: 'bg-iris', use: 'Hover am Abspielknopf, dunkel' },
  { token: 'torchlight-surface', hex: '#292d3e', bg: 'bg-torchlight-surface', use: 'Codeblock' },
  { token: 'torchlight-text', hex: '#a6accd', bg: 'bg-torchlight-text', use: 'Codetext' },
];

// Farbrollen hell und dunkel (Vorgabe 1.2.3). light/dark sind feste Klassen ohne dark:-Variante,
// damit das Muster beide Modi nebeneinander zeigen kann. ink: eigene Schriftfarbe, wenn die Fläche in beiden Modi gleich bleibt.
export const COLOR_ROLES = [
  { role: 'Seitengrund', light: 'bg-white', dark: 'bg-night' },
  { role: 'Standardkarte', light: 'bg-gray-100', dark: 'bg-mirage' },
  { role: 'Startseiten-Panel', light: 'bg-gray-200/60', dark: 'bg-mirage' },
  { role: 'Innenfläche', light: 'bg-white/50', dark: 'bg-slate-950/30' },
  { role: 'Hover-Fläche', light: 'bg-gray-200/70', dark: 'bg-haiti' },
  { role: 'Glas (Menü)', light: 'bg-gray-200/50', dark: 'bg-black/50' },
  { role: 'Codeblock', light: 'bg-torchlight-surface', dark: 'bg-torchlight-surface', ink: 'text-torchlight-text' },
];

export const TEXT_ROLES = [
  { role: 'Überschrift', light: 'text-gray-900', dark: 'text-white' },
  { role: 'Fließtext', light: 'text-gray-600', dark: 'text-zinc-400' },
  { role: 'Betont', light: 'text-gray-700', dark: 'text-zinc-300' },
  { role: 'Gedämpft', light: 'text-gray-500', dark: 'text-gray-400' },
  { role: 'Hervorhebungswort', light: 'text-sage', dark: 'text-indigo-500' },
  { role: 'Überzeile', light: 'text-sage-deep', dark: 'text-indigo-400' },
  { role: 'Verweis', light: 'text-indigo-600', dark: 'text-indigo-400' },
  { role: 'Erfolg', light: 'text-emerald-600', dark: 'text-emerald-400' },
  { role: 'Warnung', light: 'text-amber-600', dark: 'text-amber-400' },
  { role: 'Fehler', light: 'text-red-500', dark: 'text-red-400' },
];

export const RINGS = [
  { role: 'Kartenring fein', light: 'ring-1 ring-zinc-200/50', dark: 'ring-1 ring-slate-800' },
  { role: 'Panel-Ring', light: 'ring-1 ring-zinc-200/80 shadow-xl shadow-black/5', dark: 'ring-1 ring-zinc-700/70' },
  { role: 'Nav-Pille', light: 'ring-0', dark: 'ring-1 ring-slate-700/50 ring-inset' },
  { role: 'Neutraler Ring', light: 'ring-1 ring-black/5', dark: 'ring-1 ring-white/10' },
  { role: 'Hover-Ring Karte', light: 'ring-1 ring-black/10', dark: 'ring-1 ring-cloud/70' },
  { role: 'Glas-Ring', light: 'ring-1 ring-gray-200/80', dark: 'ring-1 ring-gray-700/70' },
  { role: 'Rahmen', light: 'border border-gray-200', dark: 'border border-gray-700' },
];
