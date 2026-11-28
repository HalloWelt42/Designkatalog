import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { bilder } from '@designkatalog/demo-kit/vite-bilder';
// bilder(): liefert im Entwicklungsserver die Beispielbilder unter /bilder/ aus (der Pages-Bau kopiert sie selbst)

// Relativer Pfad: die Demo läuft unter jedem Unterpfad. dedupe: eine Svelte-Laufzeit für alle Pakete.
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), svelte(), bilder()],
  resolve: { dedupe: ['svelte'] },
  server: { fs: { allow: ['../../../..'] } },
  build: { outDir: 'dist', emptyOutDir: true },
});
