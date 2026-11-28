// Lage im Fenster: hält ein aufgeklapptes Teil (Menü, Infofenster, Kalender, Kurzinfo) im sichtbaren Bereich,
// im Fenster und in jedem Vorfahren, der abschneidet (overflow nicht visible). Ragt es über einen Rand, etwa bei
// großer Schrift oder einem Auslöser nah am Rand, rückt es um genau den Überstand zurück. Gerückt wird über
// gegenläufige Außenabstände (links +d, rechts -d), nicht über translate: Chrome zählt bei translate die
// ursprüngliche Lage weiter zur Rollbreite der Seite, sie rollte dann seitlich. Die Gegenrechnung hält Breite und
// Lage für jede Verankerung (links, rechts, beidseitig, im Fluss); eine Verschiebung aus den Klassen (translate)
// bleibt unberührt. Passt es, bleibt es, wo der Aufrufer es hinsetzt.
// Gemessen wird beim Einhängen, bei Größenänderung des Teils und des Fensters.
//
// Mit axis 'both' rückt das Teil auch senkrecht, aber nur, solange sein Auslöser (anchor, sonst der Elternknoten)
// selbst im Fenster liegt; ist der Auslöser hinausgerollt, bleibt das Teil bei ihm, statt am Fensterrand zu kleben.
//
// Schwebende Tafeln (position fixed, etwa in der obersten Ebene über popover): mit anchor setzt die Aktion die Tafel
// selbst an den Auslöser, unter ihn, wenn unten Platz ist, sonst darüber, wo mehr Platz ist; align start legt die
// linken Kanten bündig, end die rechten. Gilt dann nur das Fenster als sichtbarer Bereich, Rollbereiche schneiden
// sie nicht ab. Beim Rollen und bei Größenänderung des Auslösers wird neu gesetzt.
//
//   <div use:keepInViewport> ... </div>
//   <div use:keepInViewport={{ open, axis: 'both' }}> ... </div>   (neu messen, sobald sich der Wert ändert)
//   <div class="fixed" use:keepInViewport={{ open, axis: 'both', anchor: knopf, align: 'end' }}> ... </div>

/** Mindestabstand zum Rand in px */
const GAP = 8;
/** Abstand der schwebenden Tafel zum Auslöser in px */
const OFFSET = 6;

const windowBox = (gap) => ({
  left: gap,
  top: gap,
  right: document.documentElement.clientWidth - gap,
  bottom: document.documentElement.clientHeight - gap,
});

/** Sichtbarer Bereich: Fenster, bei nicht festen Teilen geschnitten mit allen abschneidenden Vorfahren */
function visibleBox(node, gap, fixed) {
  const box = windowBox(gap);
  if (fixed) return box;
  for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (style.overflowX !== 'visible') {
      box.left = Math.max(box.left, rect.left);
      box.right = Math.min(box.right, rect.right);
    }
    if (style.overflowY !== 'visible') {
      box.top = Math.max(box.top, rect.top);
      box.bottom = Math.min(box.bottom, rect.bottom);
    }
  }
  return box;
}

/** Liegt das Rechteck wenigstens teilweise im Fenster? */
function inWindow(rect) {
  const root = document.documentElement;
  return rect.bottom > 0 && rect.top < root.clientHeight && rect.right > 0 && rect.left < root.clientWidth;
}

/** Verschiebung, die ein Rechteck in eine Spanne holt */
function shiftInto(start, end, min, max) {
  let shift = 0;
  if (end > max) shift = max - end;
  if (start + shift < min) shift = min - start;
  return Math.abs(shift) >= 1 ? Math.round(shift) : 0;
}

/** Setzt eine feste Tafel an den Auslöser: unten, wenn sie dort passt oder unten mehr Platz ist, sonst oben */
function placeAtAnchor(node, anchor, align, offset, gap) {
  const a = anchor.getBoundingClientRect();
  const height = node.offsetHeight;
  const width = node.offsetWidth;
  const win = windowBox(gap);
  const below = win.bottom - a.bottom - offset;
  const above = a.top - win.top - offset;
  const down = height <= below || below >= above;
  node.style.top = `${Math.round(down ? a.bottom + offset : a.top - offset - height)}px`;
  node.style.left = `${Math.round(align === 'end' ? a.right - width : a.left)}px`;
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
 * @param {{ gap?: number, open?: boolean, axis?: 'x' | 'both', anchor?: HTMLElement | null, align?: 'start' | 'end',
 *   offset?: number }} [options]
 */
export function keepInViewport(node, options = {}) {
  let { gap = GAP, axis = 'x', anchor = null, align = 'start', offset = OFFSET } = options;
  /** @type {ResizeObserver | undefined} */
  let observer;

  const place = () => {
    unshift(node);
    const fixed = getComputedStyle(node).position === 'fixed';
    if (fixed && anchor) placeAtAnchor(node, anchor, align, offset, gap);
    const trigger = anchor ?? node.parentElement;
    // Auslöser hinausgerollt: nichts verschieben, das Teil bleibt beim Auslöser
    if (axis === 'both' && trigger && !inWindow(trigger.getBoundingClientRect())) return;
    const rect = node.getBoundingClientRect();
    const box = visibleBox(node, gap, fixed);
    const dx = shiftInto(rect.left, rect.right, box.left, box.right);
    const dy = axis === 'both' ? shiftInto(rect.top, rect.bottom, box.top, box.bottom) : 0;
    if (dx || dy) shiftBy(node, dx, dy);
  };

  let scrolling = false;
  const observe = () => {
    observer?.disconnect();
    observer = new ResizeObserver(place);
    observer.observe(node);
    if (anchor) observer.observe(anchor);
    // Rollen bewegt den Auslöser, nicht das Teil: neu setzen, sobald die Lage am Auslöser hängt
    // (Rollbereiche melden sich nur in der Fangphase)
    const wanted = !!anchor || axis === 'both';
    if (wanted && !scrolling) document.addEventListener('scroll', place, { capture: true, passive: true });
    if (!wanted && scrolling) document.removeEventListener('scroll', place, { capture: true });
    scrolling = wanted;
  };

  place();
  observe();
  window.addEventListener('resize', place);
  return {
    update(next = {}) {
      ({ gap = gap, axis = axis, anchor = anchor, align = align, offset = offset } = next);
      observe();
      place();
    },
    destroy() {
      observer?.disconnect();
      window.removeEventListener('resize', place);
      if (scrolling) document.removeEventListener('scroll', place, { capture: true });
    },
  };
}

/**
 * Oberste Ebene: hebt eine schwebende Tafel über popover in die oberste Ebene des Fensters. Dort schneiden weder
 * Rollbereiche (overflow) noch Container (container-type, transform) sie ab; Erben von Schrift und Farben bleibt
 * wie im Baum. Lage dann über keepInViewport mit anchor. Ohne popover im Browser bleibt sie fest im Fenster.
 *
 *   <div class="fixed" use:topLayer use:keepInViewport={{ anchor, axis: 'both' }}> ... </div>
 *
 * @param {HTMLElement} node
 */
export function topLayer(node) {
  if (typeof node.showPopover !== 'function') return {};
  node.setAttribute('popover', 'manual');
  node.showPopover();
  return {
    destroy() {
      if (node.isConnected && node.matches(':popover-open')) node.hidePopover();
    },
  };
}
