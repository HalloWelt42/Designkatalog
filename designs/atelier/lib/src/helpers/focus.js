// Fokus für Menüs, Dialoge, Schubladen und Infofenster: erreichbare Teile finden, Einträge durchwandern,
// Fokus im Bereich halten (Fokusfalle), Klick außerhalb erkennen.

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Alle sichtbaren, erreichbaren Elemente in einem Bereich */
export function focusables(root) {
  return /** @type {HTMLElement[]} */ ([...root.querySelectorAll(FOCUSABLE)]).filter((el) => el.getClientRects().length > 0);
}

export const MENU_ITEM = '[role="menuitem"]:not([aria-disabled="true"]), [role="menuitemradio"]:not([aria-disabled="true"]), [role="option"]:not([aria-disabled="true"])';

/**
 * Fokus zyklisch durch Einträge bewegen.
 * @param {HTMLElement} root
 * @param {'first' | 'last' | 'next' | 'prev'} which
 * @param {string} [selector]
 */
export function focusItem(root, which, selector = MENU_ITEM) {
  if (!root) return;
  const items = /** @type {HTMLElement[]} */ ([...root.querySelectorAll(selector)]);
  if (!items.length) return;
  const count = items.length;
  const index = items.indexOf(/** @type {HTMLElement} */ (document.activeElement));
  const next = {
    first: 0,
    last: count - 1,
    next: index === -1 ? 0 : (index + 1) % count,
    prev: index === -1 ? count - 1 : (index - 1 + count) % count,
  }[which];
  items[next].focus();
}

/** Pfeiltasten, Pos1 und Ende in einem senkrechten Menü. Gibt true zurück, wenn die Taste genutzt wurde. */
export function menuKeydown(event, root, selector = MENU_ITEM) {
  const which = { ArrowDown: 'next', ArrowUp: 'prev', Home: 'first', End: 'last' }[event.key];
  if (!which) return false;
  event.preventDefault();
  focusItem(root, /** @type {'first'} */ (which), selector);
  return true;
}

/**
 * Ruft callback bei einem Zeigerdruck außerhalb aller übergebenen Elemente auf.
 * Gibt die Aufräumfunktion zurück (für $effect).
 * @param {() => (Element | null | undefined)[]} getNodes
 * @param {(event: PointerEvent) => void} callback
 */
export function onPointerOutside(getNodes, callback) {
  const handler = (event) => {
    const path = event.composedPath();
    if (getNodes().some((node) => node && path.includes(node))) return;
    callback(event);
  };
  document.addEventListener('pointerdown', handler, true);
  return () => document.removeEventListener('pointerdown', handler, true);
}

/** Tab hält den Fokus im Bereich (Dialog, Schublade). */
export function trapTab(event, root) {
  if (event.key !== 'Tab') return;
  const items = focusables(root);
  if (!items.length) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !root.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || !root.contains(active))) {
    event.preventDefault();
    first.focus();
  }
}

/**
 * Svelte-Aktion Fokusfalle: setzt den Fokus beim Einhängen auf das erste Teil (oder initial),
 * hält Tab im Bereich und gibt den Fokus beim Aushängen an den Auslöser zurück.
 *   <div role="dialog" tabindex="-1" use:trapFocus> ... </div>
 * @param {HTMLElement} node
 * @param {{ initial?: string }} [options] Selektor des Teils, das zuerst den Fokus bekommt
 */
export function trapFocus(node, options = {}) {
  const before = /** @type {HTMLElement | null} */ (document.activeElement);
  const start = (options.initial && node.querySelector(options.initial)) || focusables(node)[0] || node;
  queueMicrotask(() => /** @type {HTMLElement} */ (start).focus());
  const onkeydown = (event) => trapTab(event, node);
  node.addEventListener('keydown', onkeydown);
  return {
    destroy() {
      node.removeEventListener('keydown', onkeydown);
      if (before && document.contains(before)) before.focus();
    },
  };
}
