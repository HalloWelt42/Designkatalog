// Zustand der Ansicht: welches Design, welche Demo, welches Gerät. Eine Wahrheit: die Adresse.
// ansicht/?design=mirage&demo=blog&geraet=phone&quer=1&el=mirage/button-primary

import catalog from 'virtual:catalog';
import { kontext, setzeDesign, startseiteDer } from '../shared/kontext.svelte.js';

export const DEVICE_IDS = [...catalog.devices.map((d) => d.id), 'all'];

function fromUrl() {
  const params = new URLSearchParams(location.search);
  // ohne Angabe: das zuletzt gewählte Design (Zusammenhang aus den anderen Katalogseiten)
  const design =
    catalog.designs.find((d) => d.slug === params.get('design')) ??
    catalog.designs.find((d) => d.slug === kontext.design) ??
    catalog.designs[0];
  // ohne Angabe die Vorschauseite des Designs (wie auf der Startseite), sonst die erste
  const demo = design?.demos.find((d) => d.slug === params.get('demo')) ?? design?.demos.find((d) => d.slug === startseiteDer(design));
  const device = DEVICE_IDS.includes(params.get('geraet') ?? '') ? params.get('geraet') : 'desktop';
  return {
    design: design?.slug ?? '',
    demo: demo?.slug ?? '',
    device,
    landscape: params.get('quer') === '1',
    el: params.get('el') ?? '',
  };
}

export const view = $state(fromUrl());
setzeDesign(view.design);

export function currentDesign() {
  return catalog.designs.find((d) => d.slug === view.design);
}

export function currentDemo() {
  return currentDesign()?.demos.find((d) => d.slug === view.demo);
}

/** Wechselt das Design; die Demo bleibt, wenn es sie dort auch gibt (gleiches Thema), sonst die erste. */
export function selectDesign(slug) {
  const design = catalog.designs.find((d) => d.slug === slug);
  if (!design) return;
  view.design = slug;
  setzeDesign(slug);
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
  view.design = design.slug;
  setzeDesign(design.slug);
  view.demo = design.demos.some((d) => d.slug === demo) ? demo : (design.demos[0]?.slug ?? '');
  view.el = treffer.id;
}

export function stepDemo(direction) {
  const demos = currentDesign()?.demos ?? [];
  const index = demos.findIndex((d) => d.slug === view.demo);
  const next = demos[(index + direction + demos.length) % demos.length];
  if (next) selectDemo(next.slug);
}

/** Adresse der Demo relativ zur Ansicht. */
export function demoSrc() {
  const demo = currentDemo();
  if (!demo) return '';
  return `../${demo.path}${view.el ? `?el=${encodeURIComponent(view.el)}` : ''}`;
}

/** Hält die Adresszeile aktuell, ohne neue Verlaufseinträge je Klick. */
export function writeUrl() {
  const params = new URLSearchParams();
  params.set('design', view.design);
  params.set('demo', view.demo);
  if (view.device !== 'desktop') params.set('geraet', view.device);
  if (view.landscape) params.set('quer', '1');
  if (view.el) params.set('el', view.el);
  history.replaceState(null, '', `?${params}`);
}
