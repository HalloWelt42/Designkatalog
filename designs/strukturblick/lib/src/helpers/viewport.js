// Lage im Fenster: hält ein aufgeklapptes Teil (Menü, Infofenster, Kalender, Kurzinfo) im sichtbaren Bereich,
// im Fenster und in jedem Vorfahren, der abschneidet (overflow nicht visible). Ragt es über einen Rand, etwa bei
// großer Schrift oder einem Auslöser nah am Rand, rückt es um genau den Überstand zurück. Gerückt wird über
// gegenläufige Außenabstände (links +d, rechts -d), nicht über translate: Chrome zählt bei translate die
// ursprüngliche Lage weiter zur Rollbreite der Seite, sie rollte dann seitlich. Die Gegenrechnung hält Breite und
// Lage für jede Verankerung (links, rechts, beidseitig, im Fluss); eine Verschiebung aus den Klassen (translate)
// bleibt unberührt. Passt es, bleibt es, wo der Aufrufer es hinsetzt.
// Gemessen wird beim Einhängen, bei Größenänderung des Teils und des Fensters.
//
//   <div use:keepInViewport> ... </div>
//   <div use:keepInViewport={{ open, axis: 'both' }}> ... </div>   (neu messen, sobald sich der Wert ändert)

/** Mindestabstand zum Rand in px */
const GAP = 8;

/** Sichtbarer Bereich: Fenster geschnitten mit allen abschneidenden Vorfahren */
function visibleBox(node, gap) {
  let left = gap;
  let top = gap;
  let right = document.documentElement.clientWidth - gap;
  let bottom = document.documentElement.clientHeight - gap;
  for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    if (style.overflowX !== 'visible') {
      left = Math.max(left, box.left);
      right = Math.min(right, box.right);
    }
    if (style.overflowY !== 'visible') {
      top = Math.max(top, box.top);
      bottom = Math.min(bottom, box.bottom);
    }
  }
  return { left, top, right, bottom };
}

/** Verschiebung, die ein Rechteck in eine Spanne holt */
function shiftInto(start, end, min, max) {
  let shift = 0;
  if (end > max) shift = max - end;
  if (start + shift < min) shift = min - start;
  return Math.abs(shift) >= 1 ? Math.round(shift) : 0;
}

const SIDES = /** @type {const} */ (['marginLeft', 'marginRight', 'marginTop', 'marginBottom']);

/** Nimmt das Rücken zurück: es gelten wieder die Außenabstände aus den Klassen */
function unshift(node) {
  for (const side of SIDES) node.style[side] = '';
}

/** Rückt ein Teil um dx, dy px, zusätzlich zu den Außenabständen aus den Klassen, ohne Breite, Höhe und Rollbereich zu ändern */
function shiftBy(node, dx, dy) {
  const style = getComputedStyle(node);
  const add = (side, d) => `${parseFloat(style[side]) + d}px`;
  if (dx) [node.style.marginLeft, node.style.marginRight] = [add('marginLeft', dx), add('marginRight', -dx)];
  if (dy) [node.style.marginTop, node.style.marginBottom] = [add('marginTop', dy), add('marginBottom', -dy)];
}

/**
 * @param {HTMLElement} node
 * @param {{ gap?: number, open?: boolean, axis?: 'x' | 'both' }} [options]
 */
export function keepInViewport(node, options = {}) {
  let { gap = GAP, axis = 'x' } = options;
  const place = () => {
    unshift(node);
    const rect = node.getBoundingClientRect();
    const box = visibleBox(node, gap);
    const dx = shiftInto(rect.left, rect.right, box.left, box.right);
    const dy = axis === 'both' ? shiftInto(rect.top, rect.bottom, box.top, box.bottom) : 0;
    if (dx || dy) shiftBy(node, dx, dy);
  };
  place();
  const observer = new ResizeObserver(place);
  observer.observe(node);
  window.addEventListener('resize', place);
  return {
    update(next = {}) {
      ({ gap = gap, axis = axis } = next);
      place();
    },
    destroy() {
      observer.disconnect();
      window.removeEventListener('resize', place);
    },
  };
}
