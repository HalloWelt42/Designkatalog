// Lage im Fenster: hält ein aufgeklapptes Teil (Menü, Infofenster, Kalender, Kurzinfo) im sichtbaren Bereich,
// im Fenster und in jedem Vorfahren, der abschneidet (overflow nicht visible). Ragt es über einen Rand, etwa bei
// großer Schrift oder einem Auslöser nah am Rand, rückt es um genau den Überstand zurück (CSS translate,
// zusätzlich zu einer Verschiebung aus den Klassen). Passt es, bleibt es, wo der Aufrufer es hinsetzt.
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
//   <div class="fixed" use:keepInViewport={{ axis: 'both', anchor: knopf, side: 'top' }}> ... </div>   (bevorzugt oben)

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

/**
 * Setzt eine feste Tafel an den Auslöser, auf die bevorzugte Seite (side). Passt sie dort nicht, weicht sie auf die
 * Gegenseite aus, wenn dort mehr Platz ist. bottom (Vorgabe): unten, wenn sie dort passt oder unten mehr Platz ist,
 * sonst oben. top: umgekehrt. left und right: seitlich, senkrecht an der Oberkante (align start) oder Unterkante (end).
 * Bei top und bottom legt align start die linken Kanten bündig, end die rechten.
 */
function placeAtAnchor(node, anchor, align, offset, gap, side = 'bottom') {
  const a = anchor.getBoundingClientRect();
  const height = node.offsetHeight;
  const width = node.offsetWidth;
  const win = windowBox(gap);
  if (side === 'left' || side === 'right') {
    const right = win.right - a.right - offset;
    const left = a.left - win.left - offset;
    const toRight = side === 'right' ? width <= right || right >= left : !(width <= left || left >= right);
    node.style.left = `${Math.round(toRight ? a.right + offset : a.left - offset - width)}px`;
    node.style.top = `${Math.round(align === 'end' ? a.bottom - height : a.top)}px`;
    return;
  }
  const below = win.bottom - a.bottom - offset;
  const above = a.top - win.top - offset;
  const down = side === 'top' ? !(height <= above || above >= below) : height <= below || below >= above;
  node.style.top = `${Math.round(down ? a.bottom + offset : a.top - offset - height)}px`;
  node.style.left = `${Math.round(align === 'end' ? a.right - width : a.left)}px`;
}

/**
 * @param {HTMLElement} node
 * @param {{ gap?: number, open?: boolean, axis?: 'x' | 'both', anchor?: HTMLElement | null, align?: 'start' | 'end',
 *   offset?: number, side?: 'bottom' | 'top' | 'left' | 'right' }} [options] side: bevorzugte Lage am Auslöser
 *   (Vorgabe bottom wie bisher), weicht ohne Platz auf die Gegenseite aus
 */
export function keepInViewport(node, options = {}) {
  let { gap = GAP, axis = 'x', anchor = null, align = 'start', offset = OFFSET, side = 'bottom' } = options;
  /** @type {ResizeObserver | undefined} */
  let observer;

  const place = () => {
    node.style.translate = '';
    const fixed = getComputedStyle(node).position === 'fixed';
    if (fixed && anchor) placeAtAnchor(node, anchor, align, offset, gap, side);
    const base = getComputedStyle(node).translate;
    const [baseX = '0px', baseY = '0px'] = base === 'none' ? [] : base.split(' ');
    const trigger = anchor ?? node.parentElement;
    // Auslöser hinausgerollt: nichts verschieben, das Teil bleibt beim Auslöser
    if (axis === 'both' && trigger && !inWindow(trigger.getBoundingClientRect())) return;
    const rect = node.getBoundingClientRect();
    const box = visibleBox(node, gap, fixed);
    const dx = shiftInto(rect.left, rect.right, box.left, box.right);
    const dy = axis === 'both' ? shiftInto(rect.top, rect.bottom, box.top, box.bottom) : 0;
    if (dx || dy) node.style.translate = `calc(${baseX} + ${dx}px) calc(${baseY} + ${dy}px)`;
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
      ({ gap = gap, axis = axis, anchor = anchor, align = align, offset = offset, side = side } = next);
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
