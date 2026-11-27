#!/usr/bin/env node
// Versionen des Katalogs (version.json) und jedes Designs (designs/<id>/design.json).
// Eine Wahrheit je Ebene: Repo-Version für Katalog und Werkzeuge, Design-Version je Design.
//
//   node tools/version.mjs patch|minor|major [design-id]   hochzählen
//   node tools/version.mjs check                           Format aller Versionen prüfen
//   node tools/version.mjs hook                            vom pre-commit-Haken aufgerufen

import { execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readDesigns } from './designs.mjs';
const REPO_FILE = join(ROOT, 'version.json');
const SEMVER = /^\d+\.\d+\.\d+$/;

const designFile = (id) => join(ROOT, 'designs', id, 'design.json');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const writeJson = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const newId = () => randomBytes(3).toString('hex');
const git = (cmd) =>
  execSync(`git ${cmd}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

const listDesigns = () => readDesigns().map((d) => d.slug);

function bumpSemver(version, part) {
  const [major, minor, patch] = version.split('.').map(Number);
  if (part === 'major') return `${major + 1}.0.0`;
  if (part === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

function bumpRepo(part) {
  const data = readJson(REPO_FILE);
  data.version = bumpSemver(data.version, part);
  data.id = newId();
  data.voll = `v${data.version}-${data.id}`;
  writeJson(REPO_FILE, data);
  return data.voll;
}

function bumpDesign(id, part) {
  const file = designFile(id);
  const data = readJson(file);
  data.version = bumpSemver(data.version, part);
  data.id = newId();
  writeJson(file, data);
  return `${id} v${data.version}-${data.id}`;
}

function check() {
  const problems = [];
  if (!SEMVER.test(readJson(REPO_FILE).version)) problems.push('version.json: Version ungültig');
  for (const id of listDesigns()) {
    // Ordnername = Design-Kennung (slug); "id" in design.json ist die Bau-Kennung der Version.
    const data = readJson(designFile(id));
    if (!SEMVER.test(data.version)) problems.push(`${id}: Version ungültig`);
    if (data.slug !== id) problems.push(`${id}: slug in design.json passt nicht zum Ordner`);
  }
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log('Versionen in Ordnung');
}

function staged() {
  return git('diff --cached --name-only').split('\n').filter(Boolean);
}

function versionAtHead(file, key) {
  try {
    return JSON.parse(git(`show HEAD:${file}`))[key];
  } catch {
    return null; // Datei neu oder erster Commit
  }
}

function hook() {
  const files = staged();
  if (!files.length) return;

  // Repo-Version: jede Änderung zählt den Patch hoch, außer sie wurde schon bewusst gesetzt.
  const repoVersion = readJson(REPO_FILE).version;
  if (versionAtHead('version.json', 'version') === repoVersion) {
    console.log('Repo:', bumpRepo('patch'));
  }
  git('add version.json');

  // Design-Versionen: nur Designs mit geänderten Dateien.
  const touched = new Set(
    files.filter((f) => f.startsWith('designs/')).map((f) => f.split('/')[1]),
  );
  for (const id of touched) {
    const rel = `designs/${id}/design.json`;
    if (!existsSync(join(ROOT, rel))) continue;
    const current = readJson(join(ROOT, rel)).version;
    if (versionAtHead(rel, 'version') === current) console.log('Design:', bumpDesign(id, 'patch'));
    git(`add ${rel}`);
  }
}

const [cmd, arg] = process.argv.slice(2);
if (['patch', 'minor', 'major'].includes(cmd)) {
  console.log(arg ? bumpDesign(arg, cmd) : bumpRepo(cmd));
} else if (cmd === 'check') {
  check();
} else if (cmd === 'hook') {
  hook();
} else if (cmd) {
  console.error('Unbekannter Befehl. Erlaubt: patch, minor, major [design], check, hook');
  process.exit(1);
}
