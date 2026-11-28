// Vite-Plugin für den Entwicklungsserver der Demos: liefert /bilder/* aus tools/demo-content/bilder aus.
// Die Demos verweisen auf ../../../bilder/<datei> (im Pages-Bau liegen die Bilder einmal in _site/bilder/); im
// Entwicklungsserver läuft die Demo an der Wurzel, dieselbe Adresse führt dort nach /bilder/<datei>.
// Beim Bau tut das Plugin nichts, kopiert wird nur im Pages-Bau.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ORDNER = fileURLToPath(new URL('../demo-content/bilder/', import.meta.url));
const TYPEN = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };

/** @returns {import('vite').Plugin} */
export function bilder() {
  return {
    name: 'designkatalog-bilder',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/bilder', (req, res, next) => {
        const datei = path.join(ORDNER, decodeURIComponent((req.url ?? '').split('?')[0]));
        if (!datei.startsWith(ORDNER) || !fs.existsSync(datei) || !fs.statSync(datei).isFile()) return next();
        res.setHeader('Content-Type', TYPEN[path.extname(datei)] ?? 'application/octet-stream');
        res.setHeader('Cache-Control', 'no-cache');
        fs.createReadStream(datei).pipe(res);
      });
    },
  };
}
