import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { readFileSync } from 'node:fs';
import { collectCatalog } from '../tools/designs.mjs';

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
      server.watcher.on('change', (file) => {
        if (/design\.json$|elements\.json$|demos\/[^/]+\/package\.json$|version\.json$/.test(file)) {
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
  plugins: [svelte(), catalogData(), ordnerAdressen()],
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
