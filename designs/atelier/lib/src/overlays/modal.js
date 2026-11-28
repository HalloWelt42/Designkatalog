// Verhalten aller modalen Überlagerungen (Dialog, Schublade, Rückfrage, Befehlssuche): Fokusfalle aus helpers, solange
// aktiv, und das Dokument rollt dahinter nicht. In der Musterfläche (preview) bleibt beides aus, damit ein Muster den
// Fokus nie an sich zieht. Beim Ende kehrt der Fokus zum Auslöser zurück (trapFocus).
import { trapFocus } from '../helpers/focus.js';

let locks = 0;
let saved = '';

/** Rollen des Dokuments sperren, verschachtelt gezählt. Gibt die Freigabe zurück. */
export function lockScroll() {
  if (locks++ === 0) {
    saved = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) document.documentElement.style.overflow = saved;
  };
}

/**
 * Svelte-Aktion: Fokusfalle und Rollsperre, solange active gilt.
 *   <section use:modal={{ active: !preview, initial: '[data-start]', lock: true }}>
 * @param {HTMLElement} node
 * @param {{ active?: boolean, initial?: string, lock?: boolean }} [options] lock false: nur Fokusfalle (Tafel in der Fläche)
 */
export function modal(node, options = {}) {
  /** @type {{ destroy?: () => void } | null} */
  let trap = null;
  /** @type {(() => void) | null} */
  let release = null;
  const stop = () => {
    trap?.destroy?.();
    trap = null;
    release?.();
    release = null;
  };
  const apply = (/** @type {{ active?: boolean, initial?: string, lock?: boolean }} */ next) => {
    const active = next.active ?? true;
    if (active && !trap) {
      trap = trapFocus(node, { initial: next.initial });
      if (next.lock ?? true) release = lockScroll();
    } else if (!active && trap) {
      stop();
    }
  };
  apply(options);
  return { update: apply, destroy: stop };
}

/**
 * Svelte-Aktion: Ziehen am Griff (Dialogkopf) verschiebt das Teil, gehalten im umgebenden Bereich (bounds, sonst Fenster).
 * Die Verschiebung steht als translate am Teil; Doppelklick auf den Griff setzt zurück.
 *   <section use:draggable={{ handle: kopf, enabled: draggable }}>
 * @param {HTMLElement} node
 * @param {{ handle?: HTMLElement | null, enabled?: boolean, bounds?: () => DOMRect | null }} [options]
 */
export function draggable(node, options = {}) {
  let { handle = null, enabled = false, bounds = () => null } = options;
  let dx = 0;
  let dy = 0;
  let start = null;
  const apply = () => (node.style.translate = dx || dy ? `${dx}px ${dy}px` : '');
  const area = () => {
    const b = bounds();
    if (b) return b;
    const root = document.documentElement;
    return /** @type {DOMRect} */ ({ left: 0, top: 0, right: root.clientWidth, bottom: root.clientHeight });
  };
  const down = (/** @type {PointerEvent} */ event) => {
    if (!enabled || event.button !== 0) return;
    if (/** @type {HTMLElement} */ (event.target).closest('button, a, input, select, textarea')) return;
    event.preventDefault();
    const rect = node.getBoundingClientRect();
    start = { x: event.clientX, y: event.clientY, dx, dy, rect };
    handle?.setPointerCapture(event.pointerId);
  };
  const move = (/** @type {PointerEvent} */ event) => {
    if (!start) return;
    const box = area();
    const r = start.rect;
    const mx = Math.min(Math.max(event.clientX - start.x, box.left - r.left), box.right - r.right);
    const my = Math.min(Math.max(event.clientY - start.y, box.top - r.top), box.bottom - r.bottom);
    dx = start.dx + Math.round(mx);
    dy = start.dy + Math.round(my);
    apply();
  };
  const up = () => (start = null);
  const reset = (/** @type {MouseEvent} */ event) => {
    if (!enabled || /** @type {HTMLElement} */ (event.target).closest('button, a, input')) return;
    dx = 0;
    dy = 0;
    apply();
  };
  const bind = (/** @type {HTMLElement | null} */ el, on) => {
    if (!el) return;
    const fn = on ? 'addEventListener' : 'removeEventListener';
    el[fn]('pointerdown', down);
    el[fn]('pointermove', move);
    el[fn]('pointerup', up);
    el[fn]('pointercancel', up);
    el[fn]('dblclick', reset);
  };
  bind(handle, true);
  return {
    update(next = {}) {
      bind(handle, false);
      ({ handle = handle, enabled = enabled, bounds = bounds } = next);
      if (!enabled) {
        dx = 0;
        dy = 0;
        apply();
      }
      bind(handle, true);
    },
    destroy() {
      bind(handle, false);
    },
  };
}
