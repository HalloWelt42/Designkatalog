import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { bilder } from '@designkatalog/demo-kit/vite-bilder';
// bilder(): liefert im Entwicklungsserver die Beispielbilder unter /bilder/ aus (der Pages-Bau kopiert sie selbst)

// Relativer Pfad: die Demo läuft unter jedem Unterpfad (Pages, lokal, Kopie in einen anderen Ordner).
// dedupe: Werkzeugleiste und Bibliothek nutzen dieselbe Svelte-Laufzeit wie die Demo.
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), svelte(), bilder()],
  resolve: { dedupe: ['svelte'] },
  server: { fs: { allow: ['../../../..'] } },
  // Das Kitchensink enthält absichtlich alle Bauteile auf einer Seite
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 2500 },
});
