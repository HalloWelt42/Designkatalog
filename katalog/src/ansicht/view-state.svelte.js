// Zustand der Ansicht: welches Design, welche Demo, welches Gerät. Eine Wahrheit: die Adresse.
// ansicht/mirage/blog/?geraet=phone&quer=1&el=mirage/button-primary (siehe shared/adressen.js)

import catalog from 'virtual:catalog';
import { kontext, setzeDesign, startseiteDer } from '../shared/kontext.svelte.js';
import { BASIS, leseAnsicht, ansichtAdresse, schreibe } from '../shared/adressen.js';
import { gueltigesGeraet, geraeteVon } from '../shared/bereich.js';

function fromUrl() {
  // Pfad ansicht/<design>/<seite>/ (ältere Form ?design=&demo= wird gelesen und beim Schreiben umgeschrieben)
  const adresse = leseAnsicht();
  // ohne Angabe: das zuletzt gewählte Design (Zusammenhang aus den anderen Katalogseiten)
  const design =
    catalog.designs.find((d) => d.slug === adresse.design) ??
    catalog.designs.find((d) => d.slug === kontext.design) ??
    catalog.designs[0];
  // ohne Angabe die Vorschauseite des Designs (wie auf der Startseite)
  const demo = design?.demos.find((d) => d.slug === adresse.seite) ?? design?.demos.find((d) => d.slug === startseiteDer(design));
  return {
    design: design?.slug ?? '',
    demo: demo?.slug ?? '',
    // nur Geräte des Bereichs (tools/bereiche.json), sonst sein erstes
    device: gueltigesGeraet(design, adresse.geraet),
    landscape: adresse.quer,
    el: adresse.el,
  };
}

export const view = $state(fromUrl());
setzeDesign(view.design);

export function currentDesign() {
  return catalog.designs.find((d) => d.slug === view.design);
}

/** Geräte des gezeigten Designs (aus seinem Bereich). */
export const currentDevices = () => geraeteVon(currentDesign());

export function currentDemo() {
  return currentDesign()?.demos.find((d) => d.slug === view.demo);
}

/** Wechselt auf ein Design; Gerät und Seite bleiben, wenn es sie dort auch gibt, sonst die ersten. */
function wechsleDesign(design) {
  view.design = design.slug;
  setzeDesign(design.slug);
  view.device = gueltigesGeraet(design, view.device);
}

/** Wechselt das Design; die Demo bleibt, wenn es sie dort auch gibt (gleiches Thema), sonst die erste. */
export function selectDesign(slug) {
  const design = catalog.designs.find((d) => d.slug === slug);
  if (!design) return;
  wechsleDesign(design);
  if (!design.demos.some((d) => d.slug === view.demo)) view.demo = design.demos[0]?.slug ?? '';
  view.el = '';
}

export function selectDemo(slug) {
  view.demo = slug;
  view.el = '';
}

/**
 * Zeigt ein Element aus der Schnellsuche: steht es auf der gezeigten Seite, springen alle Geräte dorthin
 * (springen); sonst wechseln Design und Seite, und die neue Seite springt beim Laden selbst (Adresse ?el=).
 * Bauteile der Bibliothek liegen im Kitchensink, Seitenteile auf ihrer Themenseite.
 * @param {{ id: string, design: string, demo?: string }} treffer
 * @param {(kennung: string) => void} springen
 */
export function zeigeElement(treffer, springen) {
  const design = catalog.designs.find((d) => d.slug === treffer.design);
  if (!design) return;
  const demo = treffer.demo ?? 'kitchensink';
  if (design.slug === view.design && demo === view.demo) {
    springen(treffer.id);
    return;
  }
  wechsleDesign(design);
  view.demo = design.demos.some((d) => d.slug === demo) ? demo : (design.demos[0]?.slug ?? '');
  view.el = treffer.id;
}

export function stepDemo(direction) {
  const demos = currentDesign()?.demos ?? [];
  const index = demos.findIndex((d) => d.slug === view.demo);
  const next = demos[(index + direction + demos.length) % demos.length];
  if (next) selectDemo(next.slug);
}

/** Adresse der Demo (absolut unter der Basis), mit Sprungziel. */
export function demoSrc() {
  const demo = currentDemo();
  if (!demo) return '';
  return `${BASIS}${demo.path}${view.el ? `?el=${encodeURIComponent(view.el)}` : ''}`;
}

/** Hält die Adresszeile aktuell (ansicht/<design>/<seite>/ mit Zusatz), ohne neue Verlaufseinträge je Klick. */
export function writeUrl() {
  schreibe(ansichtAdresse(view.design, view.demo, { geraet: view.device, quer: view.landscape, el: view.el }));
}
