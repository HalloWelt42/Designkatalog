#!/usr/bin/env node
// Baut die ganze Pages-Seite nach _site/:
//   _site/                       Katalog (Startseite), dazu je Ordneradresse eine echte Seite (siehe ordnerSeiten):
//                                <bereich>/, <bereich>/<design>/, <bereich>/<design>/seiten/, ansicht/<design>/<seite>/
//   _site/catalog.json           maschinenlesbares Verzeichnis aller Designs, Demos und Elemente
//   _site/designs/<d>/<demo>/    jede Demo für sich gebaut
//   _site/assets/<art>/          Dateien des Bereichs Assets (tools/assets.mjs)
//   _site/bilder/, _site/ton/    gemeinsame Medien aller Demos, einmal abgelegt (tools/demo-content/medien.mjs)
// Jede Demo baut in ihrem eigenen Arbeitsbereich; fällt eine aus, bricht der Bau ab.

import { execSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readDesigns, collectCatalog, demoPath } from './designs.mjs';
import { MEDIEN, medienPfad } from './demo-content/medien.mjs';
import { ASSETS } from './assets.mjs';

const SITE = join(ROOT, '_site');
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });

rmSync(SITE, { recursive: true, force: true });

console.log('== Katalog');
run('npm run build -w katalog', ROOT);
cpSync(join(ROOT, 'katalog', 'dist'), SITE, { recursive: true });

for (const { slug, base, demos } of readDesigns()) {
  for (const demo of demos) {
    console.log(`== Demo ${slug}/${demo}`);
    const dir = join(base, 'demos', demo);
    run('npm run build', dir);
    const target = join(SITE, demoPath(slug, demo));
    mkdirSync(target, { recursive: true });
    cpSync(join(dir, 'dist'), target, { recursive: true });
  }
}

// Gemeinsame Medien aller Demos einmal ablegen (Bilder HELF-290, Ton HELF-292); das Verzeichnis bleibt im Quellcode
for (const { ordner } of MEDIEN) {
  cpSync(medienPfad(ordner), join(SITE, ordner), { recursive: true, filter: (quelle) => !quelle.endsWith('.json') });
}

// Ordneradressen des Katalogs (katalog/src/shared/adressen.js): je Adresse eine Kopie der passenden Seite, damit Pages
// sie direkt ausliefert. Die Seiten verweisen absolut auf die Basis (tools/pages.json), Kopien wirken in jeder Tiefe.
// Unbekannte Pfade fängt 404.html als Startseite auf.
function ordnerSeiten(katalog) {
  const seite = (vorlage, ...pfad) => {
    const ziel = join(SITE, ...pfad);
    mkdirSync(ziel, { recursive: true });
    copyFileSync(join(SITE, vorlage, 'index.html'), join(ziel, 'index.html'));
  };
  for (const bereich of katalog.bereiche) seite('.', bereich.id);
  for (const design of katalog.designs) {
    seite('.', design.bereich, design.slug);
    seite('design', design.bereich, design.slug, 'seiten');
    for (const demo of design.demos) seite('ansicht', 'ansicht', design.slug, demo.slug);
  }
  copyFileSync(join(SITE, 'index.html'), join(SITE, '404.html'));
}

const katalog = collectCatalog();
ordnerSeiten(katalog);
// Dateien des Bereichs Assets neben seine Seite (_site/assets/<art>/...), die Beschreibungen stehen in catalog.json
cpSync(ASSETS, join(SITE, 'assets'), { recursive: true, filter: (quelle) => !quelle.endsWith('.json') });
writeFileSync(join(SITE, 'catalog.json'), JSON.stringify(katalog, null, 2));
writeFileSync(join(SITE, '.nojekyll'), '');
console.log(`\nFertig: ${SITE}`);
