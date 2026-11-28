// Dateiarten: eine Wahrheit für Name, Symbol, Endungen und Farbklasse je Art (Seite Dateiverwaltung).
// Farben aus den Marken --at-datei-* (styles/theme.css); sie färben nur Symbole und Schildchen, nie große Flächen.
// Klassen stehen als ganze Zeichenketten, damit Tailwind sie findet.

/** @typedef {'ordner' | 'bild' | 'video' | 'audio' | 'dokument' | 'tabelle' | 'praesentation' | 'archiv' | 'code' | 'sonst'} Art */

/** Feste Liste der Arten */
export const ARTEN = [
  { art: 'ordner', name: 'Ordner', icon: 'folder', iconVariant: 'regular', text: 'text-at-datei-ordner', farbe: '--at-datei-ordner', endungen: [] },
  { art: 'bild', name: 'Bild', icon: 'file-image', iconVariant: 'solid', text: 'text-at-datei-bild', farbe: '--at-datei-bild', endungen: ['jpg', 'jpeg', 'png', 'webp', 'tif', 'tiff', 'heic', 'gif', 'svg', 'psd', 'atl'] },
  { art: 'video', name: 'Video', icon: 'file-video', iconVariant: 'solid', text: 'text-at-datei-video', farbe: '--at-datei-video', endungen: ['mp4', 'mov', 'mkv', 'webm'] },
  { art: 'audio', name: 'Ton', icon: 'file-audio', iconVariant: 'solid', text: 'text-at-datei-audio', farbe: '--at-datei-audio', endungen: ['wav', 'mp3', 'flac', 'ogg', 'm4a'] },
  { art: 'dokument', name: 'Dokument', icon: 'file-lines', iconVariant: 'solid', text: 'text-at-datei-dokument', farbe: '--at-datei-dokument', endungen: ['pdf', 'txt', 'md', 'odt', 'rtf'] },
  { art: 'tabelle', name: 'Tabelle', icon: 'table', iconVariant: 'solid', text: 'text-at-datei-tabelle', farbe: '--at-datei-tabelle', endungen: ['csv', 'ods', 'tsv'] },
  { art: 'praesentation', name: 'Präsentation', icon: 'person-chalkboard', iconVariant: 'solid', text: 'text-at-datei-praesentation', farbe: '--at-datei-praesentation', endungen: ['odp'] },
  { art: 'archiv', name: 'Archiv', icon: 'file-zipper', iconVariant: 'solid', text: 'text-at-datei-archiv', farbe: '--at-datei-archiv', endungen: ['zip', 'tar', 'gz', '7z'] },
  { art: 'code', name: 'Code', icon: 'file-code', iconVariant: 'solid', text: 'text-at-datei-code', farbe: '--at-datei-code', endungen: ['json', 'yaml', 'yml', 'toml', 'js', 'css', 'html', 'py', 'sql', 'sh'] },
  { art: 'sonst', name: 'Datei', icon: 'file', iconVariant: 'regular', text: 'text-at-datei-sonst', farbe: '--at-datei-sonst', endungen: [] },
];

/** Art nach Kennung */
export const ART_BY_ID = Object.fromEntries(ARTEN.map((a) => [a.art, a]));

const BY_ENDING = new Map(ARTEN.flatMap((a) => a.endungen.map((e) => [e, a.art])));

/**
 * Art eines Dateinamens oder einer Endung; ohne Endung oder unbekannt "sonst".
 * @param {string | undefined | null} name Dateiname ("buch.jpg") oder Endung ("jpg")
 * @returns {Art}
 */
export function artVon(name) {
  const text = String(name ?? '').toLowerCase();
  const endung = text.includes('.') ? text.slice(text.lastIndexOf('.') + 1) : text;
  return /** @type {Art} */ (BY_ENDING.get(endung) ?? 'sonst');
}

/** Endung eines Dateinamens in Großbuchstaben ("JPG"); ohne Endung leer */
export function endungVon(name) {
  const text = String(name ?? '');
  return text.includes('.') ? text.slice(text.lastIndexOf('.') + 1).toUpperCase() : '';
}
