// Beispielinhalte der Bildbearbeitung: zwei offene Dokumente mit Ebenen, die Werkzeuge der Palette und die
// Tastenkürzel. Alles erfunden und neutral; die Bilder stammen aus der freigegebenen Sammlung (bildFuer).

/** Werkzeuge der Palette (B5): je Gruppe ein Knopf, Einzeltasten wie in der Vorgabe */
export const WERKZEUGE = [
  { id: 'verschieben', gap: true, tools: [{ id: 'verschieben', label: 'Verschieben', icon: 'arrows-up-down-left-right', key: 'V' }] },
  { id: 'auswahl', gap: true, tools: [{ id: 'rechteck', label: 'Rechteckauswahl', icon: 'square', iconVariant: 'regular', key: 'M' }] },
  { id: 'pipette', tools: [{ id: 'pipette', label: 'Pipette', icon: 'eye-dropper', key: 'I' }] },
  {
    id: 'malen',
    tools: [
      { id: 'pinsel', label: 'Pinsel', icon: 'paintbrush', key: 'B' },
      { id: 'radierer', label: 'Radierer', icon: 'eraser', key: 'E' },
    ],
  },
  { id: 'text', gap: true, tools: [{ id: 'text', label: 'Text', icon: 'font', key: 'T' }] },
  { id: 'hand', tools: [{ id: 'hand', label: 'Hand', icon: 'hand', key: 'H' }] },
  { id: 'zoom', tools: [{ id: 'zoom', label: 'Zoom', icon: 'magnifying-glass', key: 'Z' }] },
];

/** @type {Record<string, { label: string, icon: string }>} */
export const WERKZEUG = Object.fromEntries(WERKZEUGE.flatMap((g) => g.tools.map((t) => [t.id, { label: t.label, icon: t.icon }])));

/** Korrekturen als Einstellungsebenen (C4): Art, Name, Symbol, Kürzel, Vorgabewerte */
export const KORREKTUREN = {
  licht: { label: 'Licht', icon: 'sun', werte: { belichtung: 0, kontrast: 0 } },
  farbe: { label: 'Farbe', icon: 'droplet', werte: { saettigung: 0, farbton: 0 } },
  kurve: {
    label: 'Gradationskurve',
    icon: 'chart-line',
    shortcut: '⌘M',
    werte: { punkte: { rgb: [[0, 0], [255, 255]], rot: [[0, 0], [255, 255]], gruen: [[0, 0], [255, 255]], blau: [[0, 0], [255, 255]] } },
  },
  tonwerte: { label: 'Tonwertkorrektur', icon: 'chart-column', shortcut: '⌘L', werte: { tonwerte: { schwarz: 0, gamma: 1, weiss: 255, ausSchwarz: 0, ausWeiss: 255 } } },
  schaerfe: { label: 'Schärfe', icon: 'circle-half-stroke', werte: { staerke: 0 } },
};

/** Mischmodi der Ebenenliste als CSS-Mischmodus und Zeichenmodus der Ausgabe */
export const MISCHMODUS = {
  normal: 'normal',
  abdunkeln: 'darken',
  multiplizieren: 'multiply',
  aufhellen: 'lighten',
  'negativ-multiplizieren': 'screen',
  ineinanderkopieren: 'overlay',
  'weiches-licht': 'soft-light',
  farbton: 'hue',
  saettigung: 'saturation',
  farbe: 'color',
  luminanz: 'luminosity',
};

export const SCHRIFTEN = [
  { value: 'chakra', label: 'Chakra Petch', css: "'Chakra Petch', 'Barlow', sans-serif", gewicht: 600 },
  { value: 'barlow', label: 'Barlow', css: "'Barlow', sans-serif", gewicht: 700 },
];

const pixel = { visible: true, blend: 'normal', opacity: 100, fill: 100, depth: 0, rot: 0, sx: 100, sy: 100 };
const einstellung = (/** @type {keyof typeof KORREKTUREN} */ art, werte = {}) => ({
  kind: 'einstellung',
  art,
  icon: KORREKTUREN[art].icon,
  visible: true,
  blend: 'normal',
  opacity: 100,
  fill: 100,
  depth: 0,
  ...structuredClone(KORREKTUREN[art].werte),
  ...werte,
});

/**
 * Offene Dokumente. Ebenen von oben nach unten (wie die Ebenenliste). Lage x, y in Bildpixeln (linke obere Ecke),
 * Größe w, h; sx, sy in Prozent, rot in Grad. Textebenen messen ihre Größe selbst.
 */
export function startDokumente() {
  return [
    {
      id: 'lesesaal',
      name: 'Lesesaal Titelbild',
      pfad: 'Projekte/Lesesaal/lesesaal-titelbild.atelier',
      bild: 'm5',
      breite: 1536,
      hoehe: 1024,
      modus: 'RGB/8',
      ebenen: [
        { id: 'titel', name: 'Stille Räume', kind: 'text', ...pixel, x: null, y: 128, text: 'Stille Räume', schrift: 'chakra', groesse: 132, farbe: '#ffffff', ausrichtung: 'mitte' },
        { id: 'pfeil', name: 'Pfeil', kind: 'form', ...pixel, x: 1004, y: 610, w: 260, h: 96, rot: 152, farbe: '#e8590c' },
        { id: 'kurve', name: 'Gradationskurve', ...einstellung('kurve', { punkte: { rgb: [[0, 0], [64, 52], [184, 204], [255, 255]], rot: [[0, 0], [255, 255]], gruen: [[0, 0], [255, 255]], blau: [[0, 0], [255, 255]] } }), mask: 'Raum' },
        { id: 'tonwerte', name: 'Tonwertkorrektur', ...einstellung('tonwerte', { tonwerte: { schwarz: 8, gamma: 1.12, weiss: 246, ausSchwarz: 0, ausWeiss: 255 } }) },
        { id: 'licht', name: 'Licht', ...einstellung('licht', { belichtung: 8, kontrast: 6 }), mask: 'Raum' },
        { id: 'farbe', name: 'Farbe', ...einstellung('farbe', { saettigung: -6, farbton: 0 }) },
        { id: 'raum', name: 'Raum', kind: 'bild', ...pixel, x: 0, y: 0, w: 1536, h: 1024, quelle: 'm5' },
        { id: 'hintergrund', name: 'Hintergrund', kind: 'bild', ...pixel, x: 0, y: 0, w: 1536, h: 1024, fuellung: '#1d1712', lock: { alles: true } },
      ],
      auswahl: ['titel'],
      hilfslinien: [
        { id: 'hl-rand-links', axis: 'x', px: 96 },
        { id: 'hl-rand-unten', axis: 'y', px: 928 },
      ],
    },
    {
      id: 'plakat',
      name: 'Lichtstreifen Plakat',
      pfad: 'Projekte/Ausstellung/lichtstreifen-plakat.atelier',
      bild: 'b3',
      breite: 1536,
      hoehe: 1024,
      modus: 'RGB/8',
      ebenen: [
        { id: 'p-titel', name: 'Lesen bis spät', kind: 'text', ...pixel, x: 120, y: 760, text: 'Lesen bis spät', schrift: 'barlow', groesse: 112, farbe: '#ffffff', ausrichtung: 'links' },
        { id: 'p-licht', name: 'Licht', ...einstellung('licht', { belichtung: 14, kontrast: 18 }) },
        { id: 'p-regale', name: 'Regale', kind: 'bild', ...pixel, x: 0, y: 0, w: 1536, h: 1024, quelle: 'b3' },
        { id: 'p-grund', name: 'Hintergrund', kind: 'bild', ...pixel, x: 0, y: 0, w: 1536, h: 1024, fuellung: '#101414', lock: { alles: true } },
      ],
      auswahl: ['p-regale'],
      hilfslinien: [{ id: 'hl-p-1', axis: 'y', px: 720 }],
    },
  ];
}

/** Tastenkürzel für Hilfe > Tastenkürzel (ShortcutList) */
export const KUERZEL = [
  {
    title: 'Werkzeuge',
    items: [
      { label: 'Verschieben', keys: 'V' },
      { label: 'Rechteckauswahl', keys: 'M' },
      { label: 'Pipette', keys: 'I' },
      { label: 'Pinsel, Radierer', keys: ['B', 'E'] },
      { label: 'Text', keys: 'T' },
      { label: 'Hand, Zoom', keys: ['H', 'Z'] },
      { label: 'Farben tauschen, Schwarz und Weiß', keys: ['X', 'D'] },
    ],
  },
  {
    title: 'Bearbeiten',
    items: [
      { label: 'Rückgängig', keys: '⌘Z' },
      { label: 'Wiederholen', keys: '⇧⌘Z' },
      { label: 'Speichern', keys: '⌘S' },
      { label: 'Exportieren', keys: '⌥⇧⌘E' },
      { label: 'Alles auswählen, Auswahl aufheben', keys: ['⌘A', '⌘D'] },
    ],
  },
  {
    title: 'Ebenen',
    items: [
      { label: 'Neue Ebene', keys: '⇧⌘N' },
      { label: 'Ebene duplizieren', keys: '⌘J' },
      { label: 'Ebene löschen', keys: 'Entf' },
      { label: 'Gradationskurve, Tonwertkorrektur', keys: ['⌘M', '⌘L'] },
      { label: 'Ebene nach oben, nach unten', keys: ['⌘]', '⌘['] },
      { label: 'Gewählte Ebene verschieben', keys: 'Pfeiltasten', hint: 'Umschalt: 10 px' },
    ],
  },
  {
    title: 'Ansicht',
    items: [
      { label: 'Vergrößern, Verkleinern', keys: ['⌘+', '⌘-'] },
      { label: 'Ganzes Bild, 100 %', keys: ['⌘0', '⌘1'] },
      { label: 'Lineale, Raster', keys: ['⌘R', "⌘'"] },
      { label: 'Hilfslinien, intelligente Hilfslinien', keys: ['⌘;', '⌘U'] },
      { label: 'Schrift größer, kleiner, normal', keys: ['⌥⌘+', '⌥⌘-', '⌥⌘0'] },
    ],
  },
];
