import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

// Relativer Pfad: die Demo läuft unter jedem Unterpfad. dedupe: eine Svelte-Laufzeit für alle Pakete.
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), svelte()],
  resolve: { dedupe: ['svelte'] },
  server: { fs: { allow: ['../../../..'] } },
  build: { outDir: 'dist', emptyOutDir: true },
});
