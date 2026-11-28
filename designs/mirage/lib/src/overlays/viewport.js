// Hält ein aufgeklapptes Panel (Aufklappmenü, Infofenster, Nav-Dropdown, Kalender) waagrecht im sichtbaren
// Bereich: im Fenster und in jedem Vorfahren, der seitlich abschneidet (overflow nicht visible). Ragt es über
// einen Rand, etwa bei großer Schrift oder einer Taste nah am Rand, rückt es um genau den Überstand zurück
// (CSS translate, zusätzlich zu einer Verschiebung aus den Klassen). Passt es, bleibt es, wo die Vorlage es
// hinsetzt. Gemessen wird beim Einhängen, bei Größenänderung des Panels und des Fensters.
//
//   <div use:keepInViewport> ... </div>
//   <span use:keepInViewport={{ open }}> ... </span>   (neu messen, sobald sich der Wert ändert)

/** Mindestabstand zum Rand in px */
const GAP = 8;

/** Sichtbarer waagrechter Bereich: Fenster geschnitten mit allen abschneidenden Vorfahren */
function visibleSpan(node, gap) {
  let left = gap;
  let right = document.documentElement.clientWidth - gap;
  for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (style.overflowX === 'visible') continue;
    const box = el.getBoundingClientRect();
    left = Math.max(left, box.left + parseFloat(style.borderLeftWidth));
    right = Math.min(right, box.right - parseFloat(style.borderRightWidth));
  }
  return { left, right };
}

/**
 * @param {HTMLElement} node
 * @param {{ gap?: number, open?: boolean }} [options]
 */
export function keepInViewport(node, options = {}) {
  const gap = options.gap ?? GAP;
  const place = () => {
    node.style.translate = '';
    const base = getComputedStyle(node).translate;
    const [baseX = '0px', baseY = '0px'] = base === 'none' ? [] : base.split(' ');
    const rect = node.getBoundingClientRect();
    const span = visibleSpan(node, gap);
    let shift = 0;
    if (rect.right > span.right) shift = span.right - rect.right;
    if (rect.left + shift < span.left) shift = span.left - rect.left;
    if (Math.abs(shift) >= 1) node.style.translate = `calc(${baseX} + ${Math.round(shift)}px) ${baseY}`;
  };
  place();
  const observer = new ResizeObserver(place);
  observer.observe(node);
  window.addEventListener('resize', place);
  return {
    update: place,
    destroy() {
      observer.disconnect();
      window.removeEventListener('resize', place);
    },
  };
}
