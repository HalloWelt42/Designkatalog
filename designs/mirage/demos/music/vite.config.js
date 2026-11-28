import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { medien } from '@designkatalog/demo-kit/vite-medien';
// medien(): liefert im Entwicklungsserver die gemeinsamen Bilder und Töne unter /bilder/ und /ton/ aus (der Pages-Bau kopiert sie selbst)

// Relativer Pfad: die Demo läuft unter jedem Unterpfad. dedupe: eine Svelte-Laufzeit für alle Pakete.
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), svelte(), medien()],
  resolve: { dedupe: ['svelte'] },
  server: { fs: { allow: ['../../../..'] } },
  build: { outDir: 'dist', emptyOutDir: true },
});
