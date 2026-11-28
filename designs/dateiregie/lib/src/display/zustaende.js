// Zustände der Schildchen (Vorgabe A8): eine Wahrheit für Ton, Symbol und Wort je Zustand.
// name ist die deutsche Bezeichnung des Zustands, label das Wort im Schildchen.

/** @typedef {'gleich' | 'bereit' | 'bestaetigt' | 'konflikt' | 'unklar' | 'zwischen' | 'offen' | 'hand' | 'modell' | 'ausgelassen' | 'geplant'} Zustand */

export const ZUSTAENDE = {
  gleich: { name: 'Gleich', tone: 'neutral', icon: 'equals', label: 'Bleibt gleich' },
  bereit: { name: 'Bereit', tone: 'gut', icon: 'circle-check', label: 'Bereit' },
  bestaetigt: { name: 'Bestätigt', tone: 'gut', icon: 'circle-check', label: 'Umbenannt' },
  konflikt: { name: 'Konflikt', tone: 'gefahr', icon: 'triangle-exclamation', label: 'Konflikt' },
  unklar: { name: 'Unklar', tone: 'gefahr', icon: 'circle-question', label: 'Unklar' },
  zwischen: { name: 'Zwischenname', tone: 'warn', icon: 'hourglass-half', label: 'Unter Zwischennamen' },
  offen: { name: 'Unterbrochen', tone: 'warn', icon: 'hourglass-half', label: 'Unterbrochen' },
  hand: { name: 'Von Hand', tone: 'warn', icon: 'hand', label: 'Von Hand' },
  modell: { name: 'Modell', tone: 'info', icon: 'robot', label: 'Modell' },
  ausgelassen: { name: 'Ausgelassen', tone: 'ring', icon: 'minus', label: 'Ausgelassen' },
  geplant: { name: 'Geplant', tone: 'ring', icon: 'minus', label: 'Nicht ausgeführt' },
};

export const ZUSTAND_IDS = /** @type {Zustand[]} */ (Object.keys(ZUSTAENDE));
