#!/usr/bin/env node
// Legt eine neue Demo für ein Design an: eigene Vite-App mit Werkzeugleiste, Bibliothek und Beispielinhalten.
//   node tools/new-demo.mjs <design> <demo>
// Titel und Beschreibung kommen aus tools/demo-themes.json, wenn die Demo ein Thema des Bereichs ist (tools/bereiche.json).

import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readBereiche, bereichVon, themesVon } from './designs.mjs';

const [design, demo] = process.argv.slice(2);
if (!design || !demo) {
  console.error('Aufruf: node tools/new-demo.mjs <design> <demo>');
  process.exit(1);
}
const base = join(ROOT, 'designs', design);
const dir = join(base, 'demos', demo);
if (!existsSync(join(base, 'design.json'))) throw new Error(`Design ${design} gibt es nicht`);
if (existsSync(dir)) throw new Error(`Demo ${design}/${demo} gibt es schon`);

const manifest = JSON.parse(readFileSync(join(base, 'design.json'), 'utf8'));
const bereich = bereichVon(manifest, readBereiche());
const theme = themesVon(bereich).find((t) => t.slug === demo);
if (!theme) console.warn(`Hinweis: ${demo} ist kein Thema des Bereichs ${bereich.id} (${bereich.themes.join(', ')}), die Demo zählt als eigene Seite`);
const designName = manifest.name;
const title = theme?.title ?? demo;
const pkgName = `@designkatalog/${design}`;

mkdirSync(join(dir, 'src'), { recursive: true });
mkdirSync(join(dir, 'public'), { recursive: true });

const write = (file, text) => writeFileSync(join(dir, file), text);

write(
  'package.json',
  JSON.stringify(
    {
      name: `${design}-${demo}`,
      private: true,
      type: 'module',
      description: theme?.summary ?? title,
      scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
      dependencies: {
        [pkgName]: '*',
        '@designkatalog/demo-kit': 'file:../../../../tools/demo-kit',
        '@designkatalog/demo-content': 'file:../../../../tools/demo-content',
      },
      devDependencies: {
        '@sveltejs/vite-plugin-svelte': '^7.3.2',
        '@tailwindcss/vite': '^4.3.5',
        svelte: '^5.59.2',
        tailwindcss: '^4.3.5',
        vite: '^8.4.0',
      },
      designkatalog: { title, summary: theme?.summary ?? '' },
    },
    null,
    2,
  ) + '\n',
);

write(
  'vite.config.js',
  `import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { medien } from '@designkatalog/demo-kit/vite-medien';

// Relativer Pfad: die Demo läuft unter jedem Unterpfad. dedupe: eine Svelte-Laufzeit für alle Pakete.
// medien(): liefert im Entwicklungsserver die gemeinsamen Bilder und Töne unter /bilder/ und /ton/ aus (der Pages-Bau kopiert sie selbst).
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), svelte(), medien()],
  resolve: { dedupe: ['svelte'] },
  server: { fs: { allow: ['../../../..'] } },
  build: { outDir: 'dist', emptyOutDir: true },
});
`,
);

write(
  'index.html',
  `<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <title>${designName} · ${title}</title>
    <script>
      (() => {
        try {
          const p = JSON.parse(localStorage.getItem('designkatalog:prefs') ?? '{}');
          const dark = p.theme === 'dark' || (p.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
          document.documentElement.classList.toggle('dark', dark);
          if (typeof p.scale === 'number') document.documentElement.style.fontSize = \`\${Math.round(p.scale * 100)}%\`;
        } catch {}
      })();
    </script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="./src/main.js"></script>
  </body>
</html>
`,
);

write('src/main.js', `import { mount } from 'svelte';\nimport './app.css';\nimport App from './App.svelte';\n\nmount(App, { target: document.getElementById('app') });\n`);
write('src/app.css', `@import 'tailwindcss';\n@import '${pkgName}/styles.css';\n@source './';\n`);
write(
  'src/App.svelte',
  `<script>
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '${pkgName}/registry';
  import design from '../../../design.json';
</script>

<DemoKit
  title="{design.name} · ${title}"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/${demo}/"
  darkClass={design.darkClass}
  elements={registry.elements}
/>

<main class="p-8">${title}</main>
`,
);

const favicon = join(base, 'demos', 'kitchensink', 'public', 'favicon.svg');
if (existsSync(favicon)) copyFileSync(favicon, join(dir, 'public', 'favicon.svg'));

console.log(`Angelegt: designs/${design}/demos/${demo}. Danach: node tools/setup.mjs`);
