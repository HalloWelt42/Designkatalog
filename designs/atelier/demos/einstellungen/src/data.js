// Beispielinhalte der Systemeinstellungen: Bereiche, Vorgaben, Auswahllisten, Speicherbelegung und Kürzel eines
// erfundenen Rechners. Erscheinungsbild und Schriftgröße sind echt (gemeinsame Darstellung des Katalogs), alle übrigen
// Werte gehören nur dieser Seite.

export const programm = 'Systemeinstellungen';

/** Bereiche der Seitenleiste in Gruppen; keywords helfen der Suche ("dunkel" findet Darstellung) */
export const GRUPPEN = [
  {
    title: 'Persönlich',
    items: [
      { value: 'darstellung', label: 'Darstellung', icon: 'circle-half-stroke', keywords: 'hell dunkel system schrift thema bewegung' },
      { value: 'anzeige', label: 'Anzeige', icon: 'display', keywords: 'bildschirm auflösung helligkeit nachtmodus wärme' },
      { value: 'ton', label: 'Ton', icon: 'volume-high', keywords: 'lautstärke ausgabe eingang mikrofon lautsprecher' },
      { value: 'tastatur', label: 'Tastatur', icon: 'keyboard', keywords: 'kürzel wiederholen tasten' },
    ],
  },
  {
    title: 'Verbindungen',
    items: [{ value: 'netzwerk', label: 'Netzwerk', icon: 'network-wired', keywords: 'funk kabel adresse rechnername proxy' }],
  },
  {
    title: 'System',
    items: [
      { value: 'speicher', label: 'Speicher', icon: 'hard-drive', keywords: 'belegung papierkorb platz' },
      { value: 'info', label: 'Info', icon: 'circle-info', keywords: 'prozessor version seriennummer aktualisierung' },
    ],
  },
];
export const BEREICHE = GRUPPEN.flatMap((g) => g.items);

/** Vorgaben der eigenen Werte (Erscheinungsbild und Schrift kommen aus der gemeinsamen Darstellung) */
export const VORGABEN = {
  bewegung: false,
  transparenz: false,
  rollbalken: 'auto',
  aufloesung: '2560x1440',
  rate: '120',
  skalierung: '100',
  autoHelligkeit: false,
  helligkeit: 70,
  nachtmodus: true,
  waerme: 40,
  zeitplan: 'sonne',
  ausgabe: 'lautsprecher',
  lautstaerke: 55,
  balance: 0,
  tonStumm: false,
  eingang: 'mikrofon',
  eingangspegel: 60,
  systemklaenge: true,
  warnton: 'glas',
  wiederholrate: 6,
  verzoegerung: 3,
  funk: false,
  rechnername: 'werkbank-studio',
  ipModus: 'auto',
  ipAdresse: '192.0.2.24',
  ipMaske: '255.255.255.0',
  ipRouter: '192.0.2.1',
  proxy: false,
  papierkorbLeeren: true,
  papierkorbFrist: '30',
};

export const AUSWAHL = {
  rollbalken: [
    { value: 'auto', label: 'Automatisch' },
    { value: 'rollen', label: 'Beim Rollen' },
    { value: 'immer', label: 'Immer' },
  ],
  aufloesung: [
    { value: '3840x2160', label: '3840 x 2160' },
    { value: '2560x1440', label: '2560 x 1440 (empfohlen)' },
    { value: '1920x1080', label: '1920 x 1080' },
    { value: '1280x720', label: '1280 x 720' },
  ],
  rate: [
    { value: '60', label: '60 Hz' },
    { value: '120', label: '120 Hz' },
    { value: '144', label: '144 Hz' },
  ],
  skalierung: [
    { value: '100', label: '100 %' },
    { value: '125', label: '125 %' },
    { value: '150', label: '150 %' },
    { value: '200', label: '200 %' },
  ],
  zeitplan: [
    { value: 'aus', label: 'Nur von Hand' },
    { value: 'sonne', label: 'Sonnenuntergang bis -aufgang' },
    { value: 'eigen', label: '22:00 bis 7:00' },
  ],
  ausgabe: [
    { value: 'lautsprecher', label: 'Eingebaute Lautsprecher' },
    { value: 'kopfhoerer', label: 'Kopfhörer (Klinke)' },
    { value: 'bildschirm', label: 'Lautsprecher im Bildschirm' },
  ],
  eingang: [
    { value: 'mikrofon', label: 'Eingebautes Mikrofon' },
    { value: 'kopfhoerer', label: 'Mikrofon am Kopfhörer' },
  ],
  warnton: [
    { value: 'glas', label: 'Glas' },
    { value: 'holz', label: 'Holz' },
    { value: 'tropfen', label: 'Tropfen' },
  ],
  papierkorbFrist: [
    { value: '7', label: 'nach 7 Tagen' },
    { value: '30', label: 'nach 30 Tagen' },
    { value: '90', label: 'nach 90 Tagen' },
  ],
  ipModus: [
    { value: 'auto', label: 'Automatisch', hint: 'Adresse vom Router' },
    { value: 'manuell', label: 'Von Hand', hint: 'feste Adresse, Maske und Router' },
  ],
};

/** Speicherbelegung in GB (erfunden); Farben aus den Marken der Dateiarten */
export const SPEICHER_GESAMT = 1000;
export const BELEGUNG = [
  { id: 'programme', label: 'Programme', gb: 148, farbe: 'var(--at-datei-code)' },
  { id: 'dokumente', label: 'Dokumente', gb: 96, farbe: 'var(--at-datei-dokument)' },
  { id: 'bilder', label: 'Bilder', gb: 212, farbe: 'var(--at-datei-bild)' },
  { id: 'musik', label: 'Musik', gb: 64, farbe: 'var(--at-datei-audio)' },
  { id: 'system', label: 'System', gb: 41, farbe: 'var(--at-datei-sonst)' },
  { id: 'temp', label: 'Temporär', gb: 3.2, farbe: 'var(--at-datei-archiv)' },
];
export const TEMP_INHALT = [
  { label: 'Zwischenspeicher der Programme', path: 'System/Zwischenspeicher', icon: 'box-archive' },
  { label: 'Alte Protokolle', path: 'System/Protokolle/archiv', icon: 'file-lines' },
  { label: 'Vorschaubilder', path: 'System/Vorschau', icon: 'images' },
];

/** Angaben des Rechners (erfunden, ohne Hersteller) */
export const INFO = [
  { term: 'Prozessor', value: '8 Kerne, 3,2 GHz' },
  { term: 'Arbeitsspeicher', value: 32, unit: 'GB', numeric: true },
  { term: 'Grafik', value: 'integriert, 10 Kerne' },
  { term: 'Speicher', value: SPEICHER_GESAMT, unit: 'GB', numeric: true },
  { term: 'Seriennummer', value: 'AT-6F44-54-0001' },
  { term: 'Systemversion', value: '4.2.1' },
];

/** Tastenkürzel des Systems und dieser Seite (Bereich Tastatur und Hilfe, ⌘/) */
export const KUERZEL = [
  {
    title: 'Einstellungen',
    items: [
      { label: 'Suchen', keys: '⌘F' },
      { label: 'Zurück', keys: '⌘[' },
      { label: 'Vor', keys: '⌘]' },
      { label: 'Bereich wählen (Ziffer 1 bis 7)', keys: ['⌘', '1'] },
      { label: 'Letzte Änderung zurücknehmen', keys: '⌘Z' },
      { label: 'Fenster schließen', keys: '⌘W' },
    ],
  },
  {
    title: 'Darstellung',
    items: [
      { label: 'Schrift größer', keys: '⌥⌘+' },
      { label: 'Schrift kleiner', keys: '⌥⌘-' },
      { label: 'Schrift normal', keys: '⌥⌘0' },
      { label: 'Tastenkürzel zeigen', keys: '⌘/' },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Bildschirm sperren', keys: '⌃⌘Q' },
      { label: 'Bildschirmfoto', keys: '⇧⌘3' },
      { label: 'Ausschnitt fotografieren', keys: '⇧⌘4' },
      { label: 'Programme wechseln', keys: '⌘⇥' },
    ],
  },
];

/** Zahl deutsch mit Einheit */
export const gb = (n) => `${n.toLocaleString('de-DE', { maximumFractionDigits: 1 })} GB`;
