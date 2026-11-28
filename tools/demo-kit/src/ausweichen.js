// Ausweichen der Werkzeugleiste vor unteren Leisten der Seite (Abspielleiste, Reiterleiste am Telefon, Fußleiste
// einer bildschirmhohen Schale). Erkannt wird, was am unteren Bildrand liegt: Am Rand werden einige Punkte geprüft
// (elementsFromPoint), und von jedem Treffer aus wird der größte Vorfahr gesucht, der bis an den Rand reicht, breit ist
// und nur einen kleinen Teil der Höhe einnimmt. Dessen Höhe ist der Abstand, um den die Leiste nach oben rückt.

const RAND_PX = 3; // so nah am unteren Rand gilt eine Fläche als "unten anliegend"
const MAX_ANTEIL = 0.4; // höher als 40 % der Fensterhöhe ist keine Leiste mehr, sondern Inhalt
const MIN_BREITE = 0.5; // schmaler als die halbe Fensterbreite ist keine Leiste
const PRUEFPUNKTE = [0.15, 0.5, 0.85]; // waagrechte Lage der Prüfpunkte als Anteil der Breite

/** Höhe der unteren Leiste der Seite in px, 0 ohne Leiste. Eigene Teile (data-demo-kit) zählen nicht. */
export function hoeheUntereLeiste() {
  const w = innerWidth;
  const h = innerHeight;
  let hoehe = 0;
  for (const anteil of PRUEFPUNKTE) {
    for (const el of document.elementsFromPoint(w * anteil, h - RAND_PX)) {
      if (el.closest('[data-demo-kit]')) continue;
      for (let p = el; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
        const r = p.getBoundingClientRect();
        const anliegend = r.bottom >= h - RAND_PX && r.bottom <= h + RAND_PX;
        if (anliegend && r.width >= w * MIN_BREITE && r.height > 8 && r.height <= h * MAX_ANTEIL) hoehe = Math.max(hoehe, h - r.top);
      }
      break; // nur das oberste sichtbare Element am Punkt zählt
    }
  }
  return Math.round(hoehe);
}

/**
 * Beobachtet die Seite und meldet die Höhe der unteren Leiste, sobald sie sich ändert (Größe, Rollen, neue Inhalte).
 * @param {(hoehe: number) => void} melde
 * @returns {() => void} beendet das Beobachten
 */
export function beobachteUntereLeiste(melde) {
  let zuletzt = -1;
  let geplant = false;
  const pruefe = () => {
    geplant = false;
    const jetzt = hoeheUntereLeiste();
    if (jetzt !== zuletzt) melde((zuletzt = jetzt));
  };
  const planen = () => {
    if (geplant) return;
    geplant = true;
    setTimeout(() => requestAnimationFrame(pruefe), 150);
  };
  const beobachter = new MutationObserver(planen);
  beobachter.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
  addEventListener('resize', planen);
  addEventListener('scroll', planen, { passive: true, capture: true });
  planen();
  return () => {
    beobachter.disconnect();
    removeEventListener('resize', planen);
    removeEventListener('scroll', planen, { capture: true });
  };
}
