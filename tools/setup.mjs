#!/usr/bin/env node
// Installiert alles: Wurzel (Katalog, Werkzeugleiste) und jeden Design-Arbeitsbereich für sich.
// Mit --ci werden die Sperrdateien genau eingehalten (npm ci), sonst npm install.
// Aktiviert außerdem die Git-Haken des Repos.

import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readDesigns } from './designs.mjs';

const ci = process.argv.includes('--ci');

function install(dir, label) {
  const cmd = ci && existsSync(join(dir, 'package-lock.json')) ? 'npm ci' : 'npm install';
  console.log(`\n== ${label}: ${cmd}`);
  execSync(`${cmd} --no-audit --no-fund`, { cwd: dir, stdio: 'inherit' });
}

install(ROOT, 'Katalog und Werkzeuge');
for (const { slug, base } of readDesigns()) install(base, `Design ${slug}`);

if (existsSync(join(ROOT, '.git'))) {
  execSync('git config core.hooksPath tools/git-hooks', { cwd: ROOT });
  console.log('\nGit-Haken aktiv (tools/git-hooks)');
}
