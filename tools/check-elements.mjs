#!/usr/bin/env node
// Prüft je Design, dass Elementverzeichnis (lib/elements/*.json) und Code übereinstimmen:
// - jede Kennung hat die Form <design>/<name> (Kleinbuchstaben, Ziffern, Bindestrich)
// - jede im Code genutzte Kennung steht im Verzeichnis
// - jede Kennung im Verzeichnis kommt im Code vor (Bibliothek oder Demos)
// - keine doppelten Kennungen, jede Gruppe ist definiert
// - jede Art (kind) steht im Inventar des Bereichs (tools/bereiche.json, Feld inventory)

import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, readDesigns, readInventory, readRegistry, coverage } from './designs.mjs';

// --group <id>: nur Elemente dieser Gruppe prüfen (für Arbeiten an einer einzelnen Gruppe)
// --design <slug>: nur dieses Design; --staged: nur Designs mit vorgemerkten Änderungen (Haken vor dem Commit),
// damit ein halbfertiges, noch nicht vorgemerktes Design einen Commit an anderer Stelle nicht blockiert
const argValue = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
const groupArg = argValue('--group');
const designArg = argValue('--design');
const stagedDesigns = process.argv.includes('--staged')
  ? new Set(
      execSync('git diff --cached --name-only', { cwd: ROOT, encoding: 'utf8' })
        .split('\n')
        .filter((f) => f.startsWith('designs/'))
        .map((f) => f.split('/')[1]),
    )
  : null;

// Inventar je Bereich (tools/bereiche.json), einmal gelesen
const inventories = new Map();
const inventoryOf = (bereich) => {
  if (!inventories.has(bereich.inventory)) inventories.set(bereich.inventory, readInventory(bereich.inventory));
  return inventories.get(bereich.inventory);
};
const CODE = /\.(svelte|js|ts|html)$/;
const SKIP = new Set(['node_modules', 'dist', '.vite']);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (CODE.test(name)) yield path;
  }
}

let failed = false;
const fail = (msg) => {
  failed = true;
  console.error(msg);
};

for (const { slug, base, bereich, demos } of readDesigns()) {
  if (designArg && slug !== designArg) continue;
  if (stagedDesigns && !stagedDesigns.has(slug)) continue;
  if (!existsSync(join(base, 'lib', 'elements', 'groups.json'))) {
    fail(`${slug}: lib/elements/groups.json fehlt`);
    continue;
  }
  const registry = readRegistry(base);
  const inventory = inventoryOf(bereich);
  const kinds = new Set(inventory.kinds.map((k) => k.id));
  const groups = new Set(registry.groups.map((g) => g.id));
  const pattern = new RegExp(`^${slug}/[a-z0-9]+(?:-[a-z0-9]+)*$`);
  const known = new Map();
  const checked = registry.elements.filter((el) => !groupArg || el.group === groupArg);
  for (const el of registry.elements) {
    if (!pattern.test(el.id)) fail(`${slug}: Kennung ungültig: ${el.id}`);
    if (known.has(el.id)) fail(`${slug}: Kennung doppelt: ${el.id}`);
    if (!groups.has(el.group)) fail(`${slug}: Gruppe unbekannt bei ${el.id}: ${el.group}`);
    if (!kinds.has(el.kind)) fail(`${slug}: Art (kind) unbekannt bei ${el.id}: ${el.kind}`);
    if (!el.name || !el.de || !el.summary) fail(`${slug}: ${el.id} braucht name, de und summary`);
    known.set(el.id, el);
  }

  const literal = new RegExp(`['"\`](${slug}/[a-z0-9-]+)['"\`]`, 'g');
  const used = new Map();
  for (const file of walk(base)) {
    const text = readFileSync(file, 'utf8');
    for (const m of text.matchAll(literal)) {
      if (!used.has(m[1])) used.set(m[1], relative(ROOT, file));
    }
  }
  if (!groupArg) for (const [id, file] of used) if (!known.has(id)) fail(`${slug}: ${id} in ${file} fehlt im Verzeichnis`);
  for (const el of checked) if (!used.has(el.id)) fail(`${slug}: ${el.id} steht im Verzeichnis, kommt aber im Code nicht vor`);
  if (!failed) console.log(`${slug}: ${known.size} Elemente, alle im Code und im Verzeichnis`);
  const cover = coverage(registry, inventory);
  const missingThemes = bereich.themes.filter((t) => !demos.includes(t));
  console.log(`${slug}: Bereich ${bereich.id}, Abdeckung ${cover.covered}/${cover.total} Arten (tools/${bereich.inventory}), Themen ${bereich.themes.length - missingThemes.length}/${bereich.themes.length}`);
  if (process.argv.includes('--missing')) {
    if (cover.missing.length) console.log(`  fehlt: ${cover.missing.map((k) => k.id).join(', ')}`);
    if (missingThemes.length) console.log(`  Themen fehlen: ${missingThemes.join(', ')}`);
  }
}

if (failed) process.exit(1);
