// Fokus und Tastatur für Menüs, Dialoge und Infofenster: Einträge durchwandern, Fokus im Dialog halten,
// Klick außerhalb erkennen.

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Alle sichtbaren, erreichbaren Elemente in einem Bereich */
export function focusables(root) {
  return [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
}

export const MENU_ITEM = '[role="menuitem"]:not([aria-disabled="true"])';

/**
 * Fokus zyklisch durch Einträge bewegen.
 * @param {HTMLElement} root
 * @param {'first' | 'last' | 'next' | 'prev'} which
 * @param {string} [selector]
 */
export function focusItem(root, which, selector = MENU_ITEM) {
  if (!root) return;
  const items = [...root.querySelectorAll(selector)];
  if (!items.length) return;
  const count = items.length;
  const index = items.indexOf(/** @type {HTMLElement} */ (document.activeElement));
  const next = {
    first: 0,
    last: count - 1,
    next: index === -1 ? 0 : (index + 1) % count,
    prev: index === -1 ? count - 1 : (index - 1 + count) % count,
  }[which];
  /** @type {HTMLElement} */ (items[next]).focus();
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
 * Ruft `callback` bei einem Zeigerdruck außerhalb aller übergebenen Elemente auf.
 * Gibt die Aufräumfunktion zurück (für `$effect`).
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
