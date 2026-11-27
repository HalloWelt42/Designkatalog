// Eigene Duoton-Icons (20x20). Jede Form ist Fläche (bg), Strich (stroke) oder Punkt (dot);
// die Farben kommen aus --icon-bg, --icon-stroke und --icon-dot (Utility icon-duo).
// Neue Icons hier eintragen, der Name ist zugleich der Wert für <DuoIcon name="...">.

/** @typedef {{ kind: 'bg' | 'stroke' | 'dot', d: string }} Shape */

/** @type {Record<string, { label: string, shapes: Shape[] }>} */
export const DUO_ICONS = {
  camera: {
    label: 'Kamera',
    shapes: [
      { kind: 'bg', d: 'M4.5 5.5h2l1.2-2h4.6l1.2 2h2a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 15V8a2.5 2.5 0 0 1 2.5-2.5Z' },
      { kind: 'stroke', d: 'M4.5 5.5h2l1.2-2h4.6l1.2 2h2a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 15V8a2.5 2.5 0 0 1 2.5-2.5Z' },
      { kind: 'dot', d: 'M10 14.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4Z' },
      { kind: 'stroke', d: 'M10 14.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4Z' },
    ],
  },
  flashlight: {
    label: 'Taschenlampe',
    shapes: [
      { kind: 'bg', d: 'M6 2.5h8v2.7l-2 3V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8.2l-2-3V2.5Z' },
      { kind: 'stroke', d: 'M6 2.5h8v2.7l-2 3V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8.2l-2-3V2.5Z' },
      { kind: 'stroke', d: 'M6 5.2h8M10 10.5v2' },
    ],
  },
  lock: {
    label: 'Sicherer Speicher',
    shapes: [
      { kind: 'bg', d: 'M6 9h8a2.5 2.5 0 0 1 2.5 2.5V15A2.5 2.5 0 0 1 14 17.5H6A2.5 2.5 0 0 1 3.5 15v-3.5A2.5 2.5 0 0 1 6 9Z' },
      { kind: 'stroke', d: 'M6 9h8a2.5 2.5 0 0 1 2.5 2.5V15A2.5 2.5 0 0 1 14 17.5H6A2.5 2.5 0 0 1 3.5 15v-3.5A2.5 2.5 0 0 1 6 9Z' },
      { kind: 'stroke', d: 'M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9M10 12.3v2' },
    ],
  },
  location: {
    label: 'Standort',
    shapes: [
      { kind: 'bg', d: 'M10 18s-5.6-5-5.6-9.4a5.6 5.6 0 0 1 11.2 0C15.6 13 10 18 10 18Z' },
      { kind: 'stroke', d: 'M10 18s-5.6-5-5.6-9.4a5.6 5.6 0 0 1 11.2 0C15.6 13 10 18 10 18Z' },
      { kind: 'dot', d: 'M10 10.7a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z' },
      { kind: 'stroke', d: 'M10 10.7a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z' },
    ],
  },
  share: {
    label: 'Teilen',
    shapes: [
      { kind: 'stroke', d: 'M7.2 9 12.8 6M7.2 11l5.6 3' },
      { kind: 'bg', d: 'M14.8 7.5a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM5.2 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM14.8 17.7a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z' },
      { kind: 'stroke', d: 'M14.8 7.5a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM5.2 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM14.8 17.7a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z' },
    ],
  },
  gallery: {
    label: 'Galerie',
    shapes: [
      { kind: 'stroke', d: 'M7 3h8a2 2 0 0 1 2 2v8' },
      { kind: 'bg', d: 'M5 5.5h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z' },
      { kind: 'stroke', d: 'M5 5.5h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z' },
      { kind: 'stroke', d: 'm3.5 15 3.2-3.4 2.6 2.6 1.8-1.8 3.4 3.4' },
      { kind: 'dot', d: 'M11 10.4a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z' },
    ],
  },
  fingerprint: {
    label: 'Biometrie',
    shapes: [
      { kind: 'bg', d: 'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z' },
      { kind: 'stroke', d: 'M6.2 13.6c.5-1.2.8-2.4.8-3.6a3 3 0 0 1 6 0c0 1.8-.3 3.4-1 5' },
      { kind: 'stroke', d: 'M10 10c0 2.3-.5 4.3-1.5 6M4.6 9.2a5.5 5.5 0 0 1 10.8.8c0 1.4-.1 2.6-.4 3.8' },
    ],
  },
  bell: {
    label: 'Mitteilungen',
    shapes: [
      { kind: 'bg', d: 'M5 13.8V9a5 5 0 0 1 10 0v4.8l1.5 1.7h-13L5 13.8Z' },
      { kind: 'stroke', d: 'M5 13.8V9a5 5 0 0 1 10 0v4.8l1.5 1.7h-13L5 13.8Z' },
      { kind: 'stroke', d: 'M8.4 17.6a1.8 1.8 0 0 0 3.2 0' },
      { kind: 'dot', d: 'M15 6a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 15 6Z' },
    ],
  },
  dialog: {
    label: 'Dialoge',
    shapes: [
      { kind: 'bg', d: 'M4.5 3.5h11a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 14V6a2.5 2.5 0 0 1 2.5-2.5Z' },
      { kind: 'stroke', d: 'M4.5 3.5h11a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 14V6a2.5 2.5 0 0 1 2.5-2.5Z' },
      { kind: 'stroke', d: 'M2 7h16M5.5 10.3h5' },
      { kind: 'dot', d: 'M11.5 12.2h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z' },
    ],
  },
  link: {
    label: 'Direktlinks',
    shapes: [
      { kind: 'bg', d: 'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z' },
      { kind: 'stroke', d: 'm8.3 11.7 3.4-3.4' },
      { kind: 'stroke', d: 'm9.2 6.6 1.1-1.1a3 3 0 0 1 4.2 4.2l-1.1 1.1M10.8 13.4l-1.1 1.1a3 3 0 0 1-4.2-4.2l1.1-1.1' },
    ],
  },
  haptic: {
    label: 'Vibration',
    shapes: [
      { kind: 'bg', d: 'M8 3h4a1.8 1.8 0 0 1 1.8 1.8v10.4A1.8 1.8 0 0 1 12 17H8a1.8 1.8 0 0 1-1.8-1.8V4.8A1.8 1.8 0 0 1 8 3Z' },
      { kind: 'stroke', d: 'M8 3h4a1.8 1.8 0 0 1 1.8 1.8v10.4A1.8 1.8 0 0 1 12 17H8a1.8 1.8 0 0 1-1.8-1.8V4.8A1.8 1.8 0 0 1 8 3Z' },
      { kind: 'stroke', d: 'M3.6 7v6M16.4 7v6M1.5 8.6v2.8M18.5 8.6v2.8' },
    ],
  },
  microphone: {
    label: 'Mikrofon',
    shapes: [
      { kind: 'bg', d: 'M10 2.5a2.8 2.8 0 0 1 2.8 2.8v4.4a2.8 2.8 0 0 1-5.6 0V5.3A2.8 2.8 0 0 1 10 2.5Z' },
      { kind: 'stroke', d: 'M10 2.5a2.8 2.8 0 0 1 2.8 2.8v4.4a2.8 2.8 0 0 1-5.6 0V5.3A2.8 2.8 0 0 1 10 2.5Z' },
      { kind: 'stroke', d: 'M4.8 9.5a5.2 5.2 0 0 0 10.4 0M10 14.7v2.8M7.5 17.5h5' },
    ],
  },
  scanner: {
    label: 'Code scannen',
    shapes: [
      { kind: 'bg', d: 'M6.5 6.5h7v7h-7z' },
      { kind: 'stroke', d: 'M2.8 6.5V4.8a2 2 0 0 1 2-2h1.7M13.5 2.8h1.7a2 2 0 0 1 2 2v1.7M17.2 13.5v1.7a2 2 0 0 1-2 2h-1.7M6.5 17.2H4.8a2 2 0 0 1-2-2v-1.7' },
      { kind: 'stroke', d: 'M6.5 6.5h7v7h-7z' },
      { kind: 'dot', d: 'M9 9h2v2H9z' },
    ],
  },
  network: {
    label: 'Netzwerk',
    shapes: [
      { kind: 'stroke', d: 'M2.5 8a10.6 10.6 0 0 1 15 0M5 10.7a7 7 0 0 1 10 0M7.6 13.3a3.4 3.4 0 0 1 4.8 0' },
      { kind: 'bg', d: 'M10 17.3a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z' },
      { kind: 'stroke', d: 'M10 17.3a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z' },
    ],
  },
  battery: {
    label: 'Akku',
    shapes: [
      { kind: 'bg', d: 'M4 6h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z' },
      { kind: 'stroke', d: 'M4 6h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM18 8.6v2.8' },
      { kind: 'dot', d: 'M5 8.5h5.5v3H5z' },
    ],
  },
  chart: {
    label: 'Auswertung',
    shapes: [
      { kind: 'bg', d: 'M4.5 3h11A1.5 1.5 0 0 1 17 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5v-11A1.5 1.5 0 0 1 4.5 3Z' },
      { kind: 'stroke', d: 'M4.5 3h11A1.5 1.5 0 0 1 17 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5v-11A1.5 1.5 0 0 1 4.5 3Z' },
      { kind: 'stroke', d: 'M6.5 13.5v-3M10 13.5V6.5M13.5 13.5V9' },
    ],
  },
};

export const DUO_ICON_NAMES = Object.keys(DUO_ICONS);
