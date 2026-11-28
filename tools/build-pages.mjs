#!/usr/bin/env node
// Baut die ganze Pages-Seite nach _site/:
//   _site/                       Katalog (Startseite)
//   _site/catalog.json           maschinenlesbares Verzeichnis aller Designs, Demos und Elemente
//   _site/designs/<d>/<demo>/    jede Demo für sich gebaut
// Jede Demo baut in ihrem eigenen Arbeitsbereich; fällt eine aus, bricht der Bau ab.

import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readDesigns, collectCatalog, demoPath } from './designs.mjs';

const SITE = join(ROOT, '_site');
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });

rmSync(SITE, { recursive: true, force: true });

console.log('== Katalog');
run('npm run build -w katalog', ROOT);
cpSync(join(ROOT, 'katalog', 'dist'), SITE, { recursive: true });

for (const { slug, base, demos } of readDesigns()) {
  // Gesamtbilder des Designs, hell und dunkel (gebaut mit tools/preview/build-previews.mjs, liegen im Repo)
  for (const thema of ['dark', 'light']) {
    const bild = join(base, `preview-${thema}.png`);
    if (!existsSync(bild)) continue;
    mkdirSync(join(SITE, 'designs', slug), { recursive: true });
    cpSync(bild, join(SITE, 'designs', slug, `preview-${thema}.png`));
  }
  for (const demo of demos) {
    console.log(`== Demo ${slug}/${demo}`);
    const dir = join(base, 'demos', demo);
    run('npm run build', dir);
    const target = join(SITE, demoPath(slug, demo));
    mkdirSync(target, { recursive: true });
    cpSync(join(dir, 'dist'), target, { recursive: true });
  }
}

writeFileSync(join(SITE, 'catalog.json'), JSON.stringify(collectCatalog(), null, 2));
writeFileSync(join(SITE, '.nojekyll'), '');
console.log(`\nFertig: ${SITE}`);
