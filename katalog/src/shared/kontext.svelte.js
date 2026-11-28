// Zusammenhang über alle Katalogseiten: das gerade gewählte Design. Eine Quelle, aus der die Kopfleiste ihre Verweise
// baut (Elemente gefiltert auf dieses Design, Ansicht mit seiner Vorschauseite). Gesetzt wird es dort, wo man ein Design
// wählt: Startseite, Designseite, Ansicht und Elementsuche. Es bleibt über Seitenwechsel im Speicher des Browsers.
import catalog from 'virtual:catalog';

const SCHLUESSEL = 'designkatalog:design';

const gueltig = (slug) => catalog.designs.some((d) => d.slug === slug);

function gemerkt() {
  try {
    const slug = localStorage.getItem(SCHLUESSEL);
    if (gueltig(slug)) return slug;
  } catch {}
  return catalog.designs[0]?.slug ?? '';
}

export const kontext = $state({ design: gemerkt() });

/** Merkt das gewählte Design für alle Katalogseiten. @param {string | null | undefined} slug */
export function setzeDesign(slug) {
  if (!gueltig(slug) || kontext.design === slug) return;
  kontext.design = slug;
  try {
    localStorage.setItem(SCHLUESSEL, slug);
  } catch {}
}

/** Seite, die die Ansicht für ein Design zuerst zeigt: seine Vorschauseite, sonst die erste. */
export function startseiteDer(design) {
  return design?.demos.find((d) => d.slug === design.preview)?.slug ?? design?.demos[0]?.slug ?? '';
}
