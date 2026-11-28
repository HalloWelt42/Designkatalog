// Gemeinsame Medien aller Demos: je Art ein Ordner in tools/demo-content, einmal abgelegt und von jeder Demo nur verwiesen.
// Der Pages-Bau kopiert jeden Ordner nach _site/<ordner>/ (ohne verzeichnis.json), der Entwicklungsserver liefert ihn unter
// /<ordner>/ aus (tools/demo-kit/vite-medien.js). Eine neue Medienart braucht nur einen Eintrag hier.
import { fileURLToPath } from 'node:url';

export const MEDIEN = [
  { ordner: 'bilder', typen: { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' } }, // HELF-290
  { ordner: 'ton', typen: { '.mp3': 'audio/mpeg' } }, // HELF-292
];

/** Absoluter Pfad eines Medienordners (mit abschließendem Schrägstrich). */
export const medienPfad = (ordner) => fileURLToPath(new URL(`./${ordner}/`, import.meta.url));
