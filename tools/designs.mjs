// Liest Designs und ihre Demos aus dem Dateibaum. Eine Wahrheit je Ebene:
// - designs/<slug>/design.json beschreibt das Design (Feld bereich: Reiter der Startseite, Liste in tools/bereiche.json)
// - tools/bereiche.json legt je Bereich Themenseiten, Geräte und Inventar fest (Auswahl aus tools/demo-themes.json)
// - designs/<slug>/lib/elements.json verzeichnet alle benannten Elemente
// - designs/<slug>/demos/<demo>/package.json beschreibt die Demo (Feld "designkatalog")
// Katalog-Oberfläche und catalog.json für Werkzeuge entstehen beide aus collectCatalog().

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readAssets } from './assets.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

/**
 * Alle Designs mit ihrem Bereich (aufgelöst aus design.json, ohne Angabe der erste Bereich). Ein Design braucht einen
 * Bereich mit Geräten und Inventar; fehlt das, bricht das Lesen mit einer Meldung ab, statt still Vorgaben zu raten.
 */
export function readDesigns() {
  const dir = join(ROOT, 'designs');
  const bereiche = readBereiche();
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(dir, e.name, 'design.json')))
    .map((e) => {
      const base = join(dir, e.name);
      const demoDir = join(base, 'demos');
      const demos = existsSync(demoDir)
        ? readdirSync(demoDir, { withFileTypes: true })
            .filter((d) => d.isDirectory() && existsSync(join(demoDir, d.name, 'package.json')))
            .map((d) => d.name)
            .sort()
        : [];
      const manifest = readJson(join(base, 'design.json'));
      const bereich = bereichVon(manifest, bereiche);
      if (!bereich.devices.length || !bereich.inventory) {
        throw new Error(`${e.name}: Bereich ${bereich.id} braucht in tools/bereiche.json Geräte (devices) und ein Inventar (inventory)`);
      }
      return { slug: e.name, base, manifest, demos, bereich };
    })
    .sort((a, b) => a.manifest.name.localeCompare(b.manifest.name, 'de'));
}

/**
 * Elementverzeichnis eines Designs: lib/elements/groups.json (Gruppen) und je Gruppe lib/elements/<gruppe>.json.
 * Eine Datei je Gruppe, damit mehrere Arbeiten gleichzeitig nicht in dieselbe Datei schreiben.
 * Dazu die Seitenteile jeder Demo aus demos/<demo>/elements.json.
 */
export function readRegistry(base) {
  const dir = join(base, 'lib', 'elements');
  if (!existsSync(join(dir, 'groups.json'))) return { groups: [], elements: [] };
  const { groups } = readJson(join(dir, 'groups.json'));
  const elements = groups.flatMap((group) => {
    const file = join(dir, `${group.id}.json`);
    return existsSync(file) ? readJson(file).elements.map((el) => ({ ...el, group: el.group ?? group.id })) : [];
  });
  // Seitenteile: je Demo eine eigene Datei demos/<demo>/elements.json (Gruppe "pages", Feld demo)
  const demoDir = join(base, 'demos');
  if (existsSync(demoDir)) {
    for (const demo of readdirSync(demoDir).sort()) {
      const file = join(demoDir, demo, 'elements.json');
      if (existsSync(file)) elements.push(...readJson(file).elements.map((el) => ({ ...el, group: 'pages', demo })));
    }
  }
  return { groups, elements };
}

/** Alle Themenseiten und Geräte des Katalogs (tools/demo-themes.json); welche davon gelten, legt der Bereich fest. */
export const readThemes = () => readJson(join(ROOT, 'tools', 'demo-themes.json'));

/** Pflichtumfang eines Bereichs: Inventar aus tools/<datei> (Feld inventory in tools/bereiche.json). */
export const readInventory = (file) => readJson(join(ROOT, 'tools', file));

/**
 * Bereiche des Katalogs (Reiter der Startseite) mit ihren Themen, Geräten und ihrem Inventar (tools/bereiche.json).
 * Geprüft wird, dass jede genannte Themenseite und jedes Gerät in tools/demo-themes.json steht und das Inventar existiert.
 */
export function readBereiche() {
  const { bereiche } = readJson(join(ROOT, 'tools', 'bereiche.json'));
  const { themes, devices } = readThemes();
  const themeSlugs = new Set(themes.map((t) => t.slug));
  const deviceIds = new Set(devices.map((d) => d.id));
  for (const b of bereiche) {
    for (const slug of b.themes) if (!themeSlugs.has(slug)) throw new Error(`Bereich ${b.id}: Thema ${slug} fehlt in tools/demo-themes.json`);
    for (const id of b.devices) if (!deviceIds.has(id)) throw new Error(`Bereich ${b.id}: Gerät ${id} fehlt in tools/demo-themes.json`);
    if (b.inventory && !existsSync(join(ROOT, 'tools', b.inventory))) throw new Error(`Bereich ${b.id}: Inventar tools/${b.inventory} fehlt`);
  }
  return bereiche;
}

/** Bereich eines Designs nach design.json (Feld bereich); ohne gültige Angabe der erste. */
export const bereichVon = (manifest, bereiche) => bereiche.find((b) => b.id === manifest.bereich) ?? bereiche[0];

/** Themenseiten eines Bereichs in seiner Reihenfolge, mit Titel, Symbol und Beschreibung. */
export function themesVon(bereich) {
  const { themes } = readThemes();
  return bereich.themes.map((slug) => themes.find((t) => t.slug === slug));
}

/** Welche Arten des Inventars ein Design abdeckt und welche fehlen. */
export function coverage(registry, inventory) {
  const present = new Set(registry.elements.map((el) => el.kind));
  const missing = inventory.kinds.filter((k) => !present.has(k.id));
  return { covered: inventory.kinds.length - missing.length, total: inventory.kinds.length, missing };
}

/** Pfad einer Demo relativ zur Katalog-Startseite. */
export const demoPath = (slug, demo) => `designs/${slug}/${demo}/`;

/**
 * Katalog für Oberfläche und catalog.json. Bereiche tragen ihre Themen, Geräte und ihr Inventar (Dateiname, Inhalt unter
 * inventories); jedes Design nennt seinen Bereich, Demos, fehlende Themen und Abdeckung ergeben sich daraus.
 */
export function collectCatalog() {
  const repo = readJson(join(ROOT, 'version.json'));
  const { themes, devices } = readThemes();
  const bereiche = readBereiche();
  const inventories = Object.fromEntries(
    [...new Set(bereiche.map((b) => b.inventory).filter(Boolean))].map((file) => [file, readInventory(file)]),
  );
  return {
    version: repo.voll,
    bereiche,
    assets: readAssets(),
    inventories,
    themes,
    devices,
    designs: readDesigns().map(({ slug, base, manifest, demos, bereich }) => {
      const registry = readRegistry(base);
      const eigene = themesVon(bereich);
      const themeBySlug = new Map(eigene.map((t) => [t.slug, t]));
      // Themen des Bereichs in ihrer Reihenfolge zuerst, eigene Demos danach
      const order = (demo) => (themeBySlug.has(demo) ? bereich.themes.indexOf(demo) : bereich.themes.length);
      return {
        ...manifest,
        slug,
        bereich: bereich.id,
        demos: demos
          .map((demo) => {
            const pkg = readJson(join(base, 'demos', demo, 'package.json'));
            const meta = pkg.designkatalog ?? {};
            const theme = themeBySlug.get(demo);
            return {
              slug: demo,
              title: meta.title ?? theme?.title ?? demo,
              summary: meta.summary ?? theme?.summary ?? pkg.description ?? '',
              icon: theme?.icon ?? 'fa-window-maximize',
              path: demoPath(slug, demo),
            };
          })
          .sort((a, b) => order(a.slug) - order(b.slug)),
        missingThemes: bereich.themes.filter((t) => !demos.includes(t)),
        groups: registry.groups,
        elements: registry.elements,
        coverage: coverage(registry, inventories[bereich.inventory]),
      };
    }),
  };
}
