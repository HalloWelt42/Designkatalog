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
    node.style.translate = '';
    const fixed = getComputedStyle(node).position === 'fixed';
    if (fixed && anchor) placeAtAnchor(node, anchor, align, offset, gap);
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

/**
 * Sichtbarer Bereich eines Menüs: Fenster, geschnitten mit den abschneidenden Vorfahren des Auslösers (etwa einem
 * Fensterrahmen). Menütafeln selbst zählen nicht (ihr Rollen soll Untermenüs nicht einsperren), und über einem fest
 * stehenden Vorfahren (oberste Ebene) schneidet nichts mehr.
 * @param {HTMLElement} anchor @param {number} gap
 */
function menuBox(anchor, gap) {
  const box = windowBox(gap);
  for (let el = anchor.parentElement; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (style.position === 'fixed') break;
    if (el.getAttribute('role') === 'menu') continue;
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

/**
 * Lage eines Menüs am Auslöser, ganz im sichtbaren Bereich (Fenster und abschneidende Vorfahren des Auslösers): Untermenü neben seiner Zeile (side right) oder Menü der Menüleiste
 * unter dem Menüpunkt (side below). Das Teil steht fest (class fixed), am besten in der obersten Ebene (topLayer),
 * damit weder Rollbereiche noch Vorfahren mit Verschiebung es abschneiden oder versetzen.
 * - right: rechts neben der Zeile, die erste Zeile des Untermenüs auf Höhe der öffnenden (Innenrand und Rand der
 *   Tafel werden abgezogen); passt es rechts nicht, links neben der Tafel; passt es beidseits nicht, auf der Seite mit
 *   mehr Platz, an den Rand gerückt. Ragt es unten hinaus, rückt es hoch.
 * - below: unter edge (sonst dem Auslöser) mit offset px Abstand, linke Kanten bündig, nach links gerückt, wenn es
 *   rechts übersteht; mit edge bleibt es auch in dessen Breite (Menüleiste).
 * Ist das Menü höher als der Platz (Fenster bei right, Raum unter dem Auslöser bei below), bekommt die Tafel (erstes
 * Kind) eine Höchsthöhe und rollt in sich. Neu gesetzt wird bei Größenänderung (auch Schriftfaktor), Rollen und
 * Fenstergröße.
 *
 *   <div class="fixed" use:topLayer use:placeMenu={{ anchor: zeile, side: 'right' }}><MenuList ... /></div>
 *
 * @param {HTMLElement} node
 * @param {{ anchor: HTMLElement | null | undefined, side?: 'right' | 'below', edge?: HTMLElement | null, offset?: number,
 *   gap?: number }} options
 */
export function placeMenu(node, options) {
  let { anchor, side = 'right', edge = null, offset = 0, gap = GAP } = options;

  const place = () => {
    const panel = /** @type {HTMLElement | null} */ (node.firstElementChild);
    if (!anchor || !panel) return;
    const scrolled = panel.scrollTop;
    panel.style.maxHeight = '';
    panel.style.overflowY = '';
    const a = anchor.getBoundingClientRect();
    const win = menuBox(anchor, gap);
    const width = node.offsetWidth;
    let height = node.offsetHeight;
    let left;
    let top;
    if (side === 'below') {
      const e = (edge ?? anchor).getBoundingClientRect();
      top = e.bottom + offset;
      // mit edge (etwa der Menüleiste) bleibt das Menü auch waagrecht in deren Breite
      if (edge) {
        win.left = Math.max(win.left, e.left);
        win.right = Math.min(win.right, e.right);
      }
      const room = win.bottom - top;
      if (height > room) {
        panel.style.maxHeight = `${Math.max(0, Math.floor(room))}px`;
        panel.style.overflowY = 'auto';
        height = room;
      }
      left = Math.max(win.left, Math.min(a.left, win.right - width));
    } else {
      const style = getComputedStyle(panel);
      top = a.top - parseFloat(style.paddingTop) - parseFloat(style.borderTopWidth);
      const room = win.bottom - win.top;
      if (height > room) {
        panel.style.maxHeight = `${Math.max(0, Math.floor(room))}px`;
        panel.style.overflowY = 'auto';
        height = room;
      }
      top = Math.max(win.top, Math.min(top, win.bottom - height));
      const right = win.right - a.right;
      const leftRoom = a.left - win.left;
      if (width <= right) left = a.right;
      else if (width <= leftRoom) left = a.left - width;
      else left = right >= leftRoom ? win.right - width : win.left;
    }
    node.style.left = `${Math.round(left)}px`;
    node.style.top = `${Math.round(top)}px`;
    panel.scrollTop = scrolled;
  };
  // Rollen im Menü selbst verschiebt den Auslöser nicht
  const onscroll = (/** @type {Event} */ e) => {
    if (!(e.target instanceof Node && node.contains(e.target))) place();
  };

  /** @type {ResizeObserver | undefined} */
  let observer;
  const observe = () => {
    observer?.disconnect();
    observer = new ResizeObserver(place);
    observer.observe(node);
    if (anchor) observer.observe(anchor);
  };

  place();
  observe();
  window.addEventListener('resize', place);
  document.addEventListener('scroll', onscroll, { capture: true, passive: true });
  return {
    /** @param {typeof options} next */
    update(next) {
      ({ anchor = anchor, side = side, edge = edge, offset = offset, gap = gap } = next);
      observe();
      place();
    },
    destroy() {
      observer?.disconnect();
      window.removeEventListener('resize', place);
      document.removeEventListener('scroll', onscroll, { capture: true });
    },
  };
}
