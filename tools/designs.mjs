// Liest Designs und ihre Demos aus dem Dateibaum. Eine Wahrheit je Ebene:
// - designs/<slug>/design.json beschreibt das Design (Feld bereich: Reiter der Startseite, Liste in tools/bereiche.json)
// - designs/<slug>/lib/elements.json verzeichnet alle benannten Elemente
// - designs/<slug>/demos/<demo>/package.json beschreibt die Demo (Feld "designkatalog")
// Katalog-Oberfläche und catalog.json für Werkzeuge entstehen beide aus collectCatalog().

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

export function readDesigns() {
  const dir = join(ROOT, 'designs');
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
      return { slug: e.name, base, manifest: readJson(join(base, 'design.json')), demos };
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

/** Feste Beispielseiten und Geräte (tools/demo-themes.json). */
export const readThemes = () => readJson(join(ROOT, 'tools', 'demo-themes.json'));

/** Pflichtumfang aller Designs (tools/inventory.json). */
export const readInventory = () => readJson(join(ROOT, 'tools', 'inventory.json'));

/** Bereiche des Katalogs (Reiter der Startseite); ein Design ohne Angabe gehört zum ersten (web). */
export const readBereiche = () => readJson(join(ROOT, 'tools', 'bereiche.json')).bereiche;

/** Welche Arten des Inventars ein Design abdeckt und welche fehlen. */
export function coverage(registry, inventory) {
  const present = new Set(registry.elements.map((el) => el.kind));
  const missing = inventory.kinds.filter((k) => !present.has(k.id));
  return { covered: inventory.kinds.length - missing.length, total: inventory.kinds.length, missing };
}

/** Pfad einer Demo relativ zur Katalog-Startseite. */
export const demoPath = (slug, demo) => `designs/${slug}/${demo}/`;

export function collectCatalog() {
  const repo = readJson(join(ROOT, 'version.json'));
  const inventory = readInventory();
  const { themes, devices } = readThemes();
  const themeBySlug = new Map(themes.map((t) => [t.slug, t]));
  // feste Themen in ihrer Reihenfolge zuerst, eigene Demos danach
  const order = (slug) => (themeBySlug.has(slug) ? themes.indexOf(themeBySlug.get(slug)) : themes.length);
  const bereiche = readBereiche();
  const bereichIds = new Set(bereiche.map((b) => b.id));
  return {
    version: repo.voll,
    bereiche,
    inventory,
    themes,
    devices,
    designs: readDesigns().map(({ slug, base, manifest, demos }) => {
      const registry = readRegistry(base);
      return {
        ...manifest,
        slug,
        bereich: bereichIds.has(manifest.bereich) ? manifest.bereich : bereiche[0].id,
        demos: demos.map((demo) => {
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
        missingThemes: themes.filter((t) => !demos.includes(t.slug)).map((t) => t.slug),
        groups: registry.groups,
        elements: registry.elements,
        coverage: coverage(registry, inventory),
      };
    }),
  };
}
