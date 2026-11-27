import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { collectCatalog } from '../tools/designs.mjs';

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
  base: './',
  plugins: [svelte(), catalogData()],
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Seiten: Übersicht aller Designs, Seite je Design, Elementsuche, Ansicht mit Geräterahmen
    rollupOptions: {
      input: {
        katalog: 'index.html',
        design: 'design/index.html',
        elemente: 'elemente/index.html',
        ansicht: 'ansicht/index.html',
      },
    },
  },
});
