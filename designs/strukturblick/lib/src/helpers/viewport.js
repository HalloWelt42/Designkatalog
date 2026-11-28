// Lage im Fenster: hält ein aufgeklapptes Teil (Menü, Infofenster, Kalender, Kurzinfo) im sichtbaren Bereich,
// im Fenster und in jedem Vorfahren, der abschneidet (overflow nicht visible). Ragt es über einen Rand, etwa bei
// großer Schrift oder einem Auslöser nah am Rand, rückt es um genau den Überstand zurück (CSS translate,
// zusätzlich zu einer Verschiebung aus den Klassen). Passt es, bleibt es, wo der Aufrufer es hinsetzt.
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

/**
 * @param {HTMLElement} node
 * @param {{ gap?: number, open?: boolean, axis?: 'x' | 'both' }} [options]
 */
export function keepInViewport(node, options = {}) {
  let { gap = GAP, axis = 'x' } = options;
  const place = () => {
    node.style.translate = '';
    const base = getComputedStyle(node).translate;
    const [baseX = '0px', baseY = '0px'] = base === 'none' ? [] : base.split(' ');
    const rect = node.getBoundingClientRect();
    const box = visibleBox(node, gap);
    const dx = shiftInto(rect.left, rect.right, box.left, box.right);
    const dy = axis === 'both' ? shiftInto(rect.top, rect.bottom, box.top, box.bottom) : 0;
    if (dx || dy) node.style.translate = `calc(${baseX} + ${dx}px) calc(${baseY} + ${dy}px)`;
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
