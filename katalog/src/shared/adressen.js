// Adressen des Katalogs als Ordnerstruktur, an einer Stelle gebaut und gelesen:
//   <basis>                                   Startseite (erster Bereich, erstes Design)
//   <basis><bereich>/<design>/                Startseite mit gewähltem Bereich und Design
//   <basis><bereich>/<design>/seiten/         Übersicht der Unterseiten eines Designs
//   <basis>ansicht/<design>/<seite>/          Ansicht im Geräterahmen; Gerät (nur Geräte des Bereichs), quer und Sprungziel als Zusatz (?geraet= usw.)
// Der Seitenbau (tools/build-pages.mjs) legt für jede dieser Adressen eine echte Seite an. Ältere Adressen mit
// Abfrage (?d=, ?b=, design/?d=, ansicht/?design=&demo=) werden gelesen und in die Ordnerform umgeschrieben.
import catalog from 'virtual:catalog';
import { erstesGeraet } from './bereich.js';

/** Pfad, unter dem der Katalog liegt (aus tools/pages.json über die Vite-Basis), immer mit Schrägstrich am Ende. */
export const BASIS = import.meta.env.BASE_URL;

const designNach = (slug) => catalog.designs.find((d) => d.slug === slug);

/** Startseite, auf Wunsch mit Bereich und Design. */
export function startAdresse(design) {
  return design ? `${BASIS}${design.bereich}/${design.slug}/` : BASIS;
}

/** Startseite eines Bereichs ohne gewähltes Design. */
export const bereichAdresse = (bereich) => `${BASIS}${bereich}/`;

/** Übersicht der Unterseiten eines Designs. */
export const seitenAdresse = (design) => `${BASIS}${design.bereich}/${design.slug}/seiten/`;

/**
 * Ansicht einer Seite im Geräterahmen. Das erste Gerät des Bereichs ist die Vorgabe und steht nicht in der Adresse.
 * @param {string} design @param {string} seite
 * @param {{ geraet?: string, quer?: boolean, el?: string }} [zusatz]
 */
export function ansichtAdresse(design, seite, zusatz = {}) {
  const q = new URLSearchParams();
  if (zusatz.geraet && zusatz.geraet !== erstesGeraet(designNach(design))?.id) q.set('geraet', zusatz.geraet);
  if (zusatz.quer) q.set('quer', '1');
  if (zusatz.el) q.set('el', zusatz.el);
  const rest = q.toString();
  return `${BASIS}ansicht/${design}/${seite}/${rest ? `?${rest}` : ''}`;
}

/** Eine Demo einzeln (designs/<design>/<seite>/). */
export const demoAdresse = (demo) => `${BASIS}${demo.path}`;

/** Teile des Pfads hinter der Basis. */
function teile() {
  const pfad = location.pathname.startsWith(BASIS) ? location.pathname.slice(BASIS.length) : location.pathname.replace(/^\//, '');
  return pfad.split('/').filter(Boolean);
}

/** Liest die Startseite: Bereich und Design aus dem Pfad, sonst aus der alten Abfrage (?b=, ?d=). */
export function leseStart() {
  const [b, d] = teile();
  const q = new URLSearchParams(location.search);
  const design = designNach(d) ?? designNach(q.get('d'));
  const bereich = catalog.bereiche.find((x) => x.id === b || x.id === q.get('b'))?.id ?? design?.bereich ?? null;
  return { bereich, design: design?.slug ?? null };
}

/** Liest die Übersicht der Unterseiten: Design aus dem Pfad (<bereich>/<design>/seiten/), sonst aus ?d=. */
export function leseSeiten() {
  const [, d] = teile();
  return designNach(d)?.slug ?? designNach(new URLSearchParams(location.search).get('d'))?.slug ?? null;
}

/** Liest die Ansicht: Design und Seite aus dem Pfad (ansicht/<design>/<seite>/), sonst aus ?design= und ?demo=. */
export function leseAnsicht() {
  const [, d, s] = teile();
  const q = new URLSearchParams(location.search);
  return {
    design: designNach(d)?.slug ?? designNach(q.get('design'))?.slug ?? null,
    seite: s ?? q.get('demo'),
    geraet: q.get('geraet'),
    quer: q.get('quer') === '1',
    el: q.get('el') ?? '',
  };
}

/** Schreibt die Adresse ohne neuen Verlaufseintrag (Wahl auf der Seite). */
export const schreibe = (adresse) => {
  if (location.pathname + location.search !== adresse) history.replaceState(null, '', adresse);
};
