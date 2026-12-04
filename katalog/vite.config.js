import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { collectCatalog } from '../tools/designs.mjs';
import { ASSETS } from '../tools/assets.mjs';

// Pfad, unter dem der Katalog liegt (Pages-Projektseite); alle Adressen beginnen damit (src/shared/adressen.js)
const BASIS = JSON.parse(readFileSync(new URL('../tools/pages.json', import.meta.url), 'utf8')).basis;

// Entwicklungsserver: die Ordneradressen auf ihre Seite lenken, wie es der Seitenbau mit echten Seiten tut
// (ansicht/<design>/<seite>/ -> ansicht/, <bereich>/<design>/seiten/ -> design/, <bereich>/[<design>/] -> Startseite)
function ordnerAdressen() {
  return {
    name: 'ordner-adressen',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [pfad, abfrage = ''] = (req.url ?? '').split('?');
        if (!pfad.startsWith(BASIS) || /\.[a-z0-9]+$/i.test(pfad) || pfad.includes('/@')) return next();
        const rest = pfad.slice(BASIS.length).split('/').filter(Boolean);
        const ziel =
          rest[0] === 'ansicht' && rest.length > 1 ? 'ansicht/' : rest[2] === 'seiten' ? 'design/' : rest.length && !['ansicht', 'design', 'designs', 'bilder', 'ton'].includes(rest[0]) ? '' : null;
        if (ziel !== null) req.url = `${BASIS}${ziel}index.html${abfrage ? `?${abfrage}` : ''}`;
        next();
      });
    },
  };
}

// Entwicklungsserver: Dateien des Bereichs Assets unter <basis>assets/ aus dem Ordner assets/ (wie der Seitenbau)
function assetDateien() {
  const TYPEN = { '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
  return {
    name: 'asset-dateien',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pfad = decodeURIComponent((req.url ?? '').split('?')[0]);
        const vorne = `${BASIS}assets/`;
        const endung = extname(pfad);
        if (!pfad.startsWith(vorne) || !endung || pfad.includes('..')) return next();
        const datei = join(ASSETS, pfad.slice(vorne.length));
        if (!existsSync(datei)) return next();
        res.setHeader('Content-Type', TYPEN[endung] ?? 'application/octet-stream');
        res.end(readFileSync(datei));
      });
    },
  };
}

// virtual:catalog liefert dieselben Daten wie _site/catalog.json (eine Quelle: tools/designs.mjs).
function catalogData() {
  const id = 'virtual:catalog';
  const resolved = '\0' + id;
  return {
    name: 'catalog-data',
    resolveId: (source) => (source === id ? resolved : null),
    load: (source) => (source === resolved ? `export default ${JSON.stringify(collectCatalog())};` : null),
    configureServer(server) {
      // Änderungen an design.json, elements.json oder Demo-Angaben laden den Katalog neu
      server.watcher.add('../designs');
      server.watcher.add('../assets');
      server.watcher.on('change', (file) => {
        if (/stueck\.json$|typen\.json$|sets\.json$|design\.json$|elements\.json$|demos\/[^/]+\/package\.json$|version\.json$/.test(file)) {
          const mod = server.moduleGraph.getModuleById(resolved);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

export default defineConfig({
  base: BASIS,
  plugins: [svelte(), catalogData(), assetDateien(), ordnerAdressen()],
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // eigener Ordner für Skripte und Stile: assets/ ist die Adresse des Bereichs Assets (tools/bereiche.json)
    assetsDir: '_app',
    // Seiten: Übersicht aller Designs, Seite je Design, Ansicht mit Geräterahmen (sucht auch Elemente aller Designs)
    rollupOptions: {
      input: {
        katalog: 'index.html',
        design: 'design/index.html',
        ansicht: 'ansicht/index.html',
      },
    },
  },
});
