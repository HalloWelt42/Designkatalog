// Bereich Assets (HELF-329): liest Arten, Sets und Stücke aus assets/ für den Katalog.
//   assets/typen.json                 Arten mit Achsen, Vorschau und Vorgabe-Sortierung
//   assets/sets.json                  Sets der Veröffentlichung
//   assets/<art>/**/stueck.json       je Stück die einzige Beschreibung; seine Dateien liegen daneben
// Kennung und Art eines Stücks folgen aus seinem Ordner. Die Achse fassung folgt aus den Dateien, die Achse set aus dem
// Feld set. Stücke einer Art, die typen.json nicht kennt, zählen zu sonstiges. Der Pages-Bau kopiert die Dateien nach
// _site/assets/ (ohne JSON), der Entwicklungsserver liefert sie unter <basis>assets/ aus.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ASSETS = fileURLToPath(new URL('../assets/', import.meta.url));
const pages = JSON.parse(readFileSync(new URL('./pages.json', import.meta.url), 'utf8'));
const lies = (datei) => JSON.parse(readFileSync(join(ASSETS, datei), 'utf8'));

function stueckOrdner(ordner) {
  if (!existsSync(ordner)) return [];
  const eintraege = readdirSync(ordner);
  if (eintraege.includes('stueck.json')) return [ordner];
  return eintraege.flatMap((name) => (statSync(join(ordner, name)).isDirectory() ? stueckOrdner(join(ordner, name)) : []));
}

export function readAssets() {
  const { typen } = lies('typen.json');
  const { sets } = lies('sets.json');
  const bekannt = new Set(typen.map((t) => t.id));
  const stuecke = stueckOrdner(ASSETS).map((ordner) => {
    const pfad = relative(ASSETS, ordner).split(sep).join('/');
    const art = pfad.split('/')[0];
    const s = JSON.parse(readFileSync(join(ordner, 'stueck.json'), 'utf8'));
    return {
      id: pfad,
      typ: bekannt.has(art) ? art : 'sonstiges',
      titel: s.titel,
      beschreibung: s.beschreibung ?? '',
      nummer: s.nummer ?? 0,
      achsen: { ...s.achsen, set: [s.set], fassung: s.dateien.map((d) => d.fassung) },
      dateien: s.dateien.map((d) => ({ ...d, pfad: `assets/${pfad}/${d.datei}` })),
      quelle: `${pages.repo}/tree/${pages.zweig}/assets/${pfad}`,
    };
  });
  return { typen, sets, lizenz: `${pages.repo}/blob/${pages.zweig}/assets/LIZENZ.md`, stuecke };
}
