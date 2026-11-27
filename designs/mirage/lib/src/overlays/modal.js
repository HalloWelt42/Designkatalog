// Gemeinsames Verhalten modaler Flächen (Dialog, Schublade) als Svelte-Aktion:
// Fokus beim Öffnen hinein, Tab bleibt drinnen, Escape schließt, Bildlauf gesperrt,
// beim Schließen springt der Fokus zurück zum Auslöser.
import { focusables, trapTab } from './focus.js';
import { lockScroll, unlockScroll } from './scroll-lock.js';

/**
 * @param {HTMLElement} node
 * @param {{ onclose?: () => void, initialFocus?: string | HTMLElement | null }} options
 */
export function modal(node, options) {
  let current = options;
  const previous = /** @type {HTMLElement | null} */ (document.activeElement);
  lockScroll();

  const frame = requestAnimationFrame(() => {
    const wanted = current.initialFocus;
    const target =
      (typeof wanted === 'string' ? node.querySelector(wanted) : wanted) ?? focusables(node)[0] ?? node;
    /** @type {HTMLElement} */ (target).focus({ preventScroll: true });
  });

  function keydown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      current.onclose?.();
      return;
    }
    trapTab(event, node);
  }
  node.addEventListener('keydown', keydown);

  return {
    update(next) {
      current = next;
    },
    destroy() {
      cancelAnimationFrame(frame);
      node.removeEventListener('keydown', keydown);
      unlockScroll();
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    },
  };
}
