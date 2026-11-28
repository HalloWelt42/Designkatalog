// Dateiarten (Vorgabe 1.6): eine Wahrheit für Name, Symbol, Endungen und Farbe je Art.
// Die Farbe kommt über data-art und die lokale Marke --dr-f (styles/base.css), Werte in styles/theme.css.

/** @typedef {'bild' | 'video' | 'audio' | 'dokument' | 'tabelle' | 'praesentation' | 'buch' | 'archiv' | 'code' | 'sonst'} Art */

/** Feste Liste der Arten in der Reihenfolge der Vorgabe */
export const ARTEN = [
  { art: 'bild', name: 'Bild', icon: 'file-image', token: '--dr-art-bild', hell: '#7a4fb5', dunkel: '#b79be6', endungen: ['jpg', 'jpeg', 'png', 'heic', 'gif', 'webp', 'tif', 'svg', 'dng'] },
  { art: 'video', name: 'Video', icon: 'file-video', token: '--dr-art-video', hell: '#a3346e', dunkel: '#e58ab8', endungen: ['mp4', 'mov', 'm4v', 'mkv', 'avi', 'webm'] },
  { art: 'audio', name: 'Audio', icon: 'file-audio', token: '--dr-art-audio', hell: '#b8542a', dunkel: '#f0a07a', endungen: ['mp3', 'm4a', 'aac', 'flac', 'wav', 'ogg'] },
  { art: 'dokument', name: 'Dokument', icon: 'file-lines', token: '--dr-art-dokument', hell: '#3a5bbd', dunkel: '#8aa9f2', endungen: ['pdf', 'doc', 'docx', 'odt', 'rtf', 'txt', 'md'] },
  { art: 'tabelle', name: 'Tabelle', icon: 'table', token: '--dr-art-tabelle', hell: '#4f7a1f', dunkel: '#a5cf6a', endungen: ['xls', 'xlsx', 'ods', 'csv'] },
  { art: 'praesentation', name: 'Präsentation', icon: 'person-chalkboard', token: '--dr-art-praesentation', hell: '#8f5a2b', dunkel: '#d9a77a', endungen: ['ppt', 'pptx', 'key', 'odp'] },
  { art: 'buch', name: 'E-Book', icon: 'book', token: '--dr-art-buch', hell: '#9a6400', dunkel: '#e6ab4b', endungen: ['epub', 'mobi', 'azw', 'fb2', 'djvu'] },
  { art: 'archiv', name: 'Archiv', icon: 'file-zipper', token: '--dr-art-archiv', hell: '#6f6457', dunkel: '#bfb3a3', endungen: ['zip', 'rar', '7z', 'tar', 'gz', 'dmg', 'iso'] },
  { art: 'code', name: 'Code', icon: 'file-code', token: '--dr-art-code', hell: '#2f6f8f', dunkel: '#7cc4e6', endungen: ['json', 'yaml', 'xml', 'html', 'css', 'js', 'py', 'sql', 'log'] },
  { art: 'sonst', name: 'Datei', icon: 'file', token: '--dr-art-sonst', hell: '#68625a', dunkel: '#aaa397', endungen: [] },
];

/** Art nach Kennung */
export const ART_BY_ID = Object.fromEntries(ARTEN.map((a) => [a.art, a]));

const BY_ENDING = new Map(ARTEN.flatMap((a) => a.endungen.map((e) => [e, a.art])));

/**
 * Art einer Endung (ohne Punkt, Groß- und Kleinschreibung egal); unbekannt oder leer ist "sonst".
 * @param {string | undefined | null} endung
 * @returns {Art}
 */
export function artVon(endung) {
  return /** @type {Art} */ (BY_ENDING.get(String(endung ?? '').replace(/^\./, '').toLowerCase()) ?? 'sonst');
}

/** Schrift in der Artfarbe (setzt data-art am selben oder einem umgebenden Element voraus) */
export const ART_TEXT = 'text-(--dr-f)';
/** Getönter Grund der Art: 13 % auf der Tafelfläche (Schildchen) */
export const ART_TINT = 'bg-[color-mix(in_srgb,var(--dr-f)_13%,var(--dr-flaeche))]';
/** Getönter Grund der gewählten Kachel: 14 % */
export const ART_TINT_STRONG = 'bg-[color-mix(in_srgb,var(--dr-f)_14%,var(--dr-flaeche))]';
/** Volle Artfarbe als Fläche (Farbfeld, Legende) */
export const ART_FILL = 'bg-(--dr-f)';
