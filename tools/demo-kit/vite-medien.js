// Vite-Plugin für den Entwicklungsserver der Demos: liefert die gemeinsamen Medien (Bilder, Ton) aus tools/demo-content aus.
// Die Demos verweisen auf ../../../<ordner>/<datei> (im Pages-Bau liegen die Medien einmal in _site/<ordner>/); im
// Entwicklungsserver läuft die Demo an der Wurzel, dieselbe Adresse führt dort nach /<ordner>/<datei>.
// Beim Bau tut das Plugin nichts, kopiert wird nur im Pages-Bau. Welche Ordner es gibt, steht in tools/demo-content/medien.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { MEDIEN, medienPfad } from '../demo-content/medien.mjs';

/** Liefert eine Datei aus, auch in Teilen (Range), damit sich Ton im Entwicklungsserver spulen lässt. */
function liefere(req, res, datei, typ) {
  const groesse = fs.statSync(datei).size;
  res.setHeader('Content-Type', typ);
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Accept-Ranges', 'bytes');
  const bereich = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
  if (!bereich) {
    res.setHeader('Content-Length', groesse);
    fs.createReadStream(datei).pipe(res);
    return;
  }
  const von = bereich[1] ? Number(bereich[1]) : 0;
  const bis = bereich[2] ? Math.min(Number(bereich[2]), groesse - 1) : groesse - 1;
  res.statusCode = 206;
  res.setHeader('Content-Range', `bytes ${von}-${bis}/${groesse}`);
  res.setHeader('Content-Length', bis - von + 1);
  fs.createReadStream(datei, { start: von, end: bis }).pipe(res);
}

/** @returns {import('vite').Plugin} */
export function medien() {
  return {
    name: 'designkatalog-medien',
    apply: 'serve',
    configureServer(server) {
      for (const { ordner, typen } of MEDIEN) {
        const wurzel = medienPfad(ordner);
        server.middlewares.use(`/${ordner}`, (req, res, next) => {
          const datei = path.join(wurzel, decodeURIComponent((req.url ?? '').split('?')[0]));
          const typ = typen[path.extname(datei)];
          if (!typ || !datei.startsWith(wurzel) || !fs.existsSync(datei) || !fs.statSync(datei).isFile()) return next();
          liefere(req, res, datei, typ);
        });
      }
    },
  };
}
