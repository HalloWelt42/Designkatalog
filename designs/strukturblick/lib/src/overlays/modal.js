// Verhalten aller modalen Überlagerungen (Dialog, Bestätigung, Schublade, Palette, Telefonblatt):
// Fokusfalle aus helpers, solange aktiv; Seite rollt dahinter nicht. Im Vorschaumodus (preview) bleibt beides aus,
// damit eine Musterfläche den Fokus der Seite nie an sich zieht.
import { trapFocus } from '../helpers/focus.js';

let locks = 0;
let saved = '';

/** Rollen der Seite sperren, verschachtelt gezählt. Gibt die Freigabe zurück. */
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
 *   <section use:modal={{ active: !preview, initial: '[data-start]' }}>
 * @param {HTMLElement} node
 * @param {{ active?: boolean, initial?: string }} [options]
 */
export function modal(node, options = {}) {
  /** @type {{ destroy?: () => void } | null} */
  let trap = null;
  /** @type {(() => void) | null} */
  let release = null;
  const apply = (/** @type {{ active?: boolean, initial?: string }} */ next) => {
    const active = next.active ?? true;
    if (active && !trap) {
      trap = trapFocus(node, { initial: next.initial });
      release = lockScroll();
    } else if (!active && trap) {
      stop();
    }
  };
  const stop = () => {
    trap?.destroy?.();
    trap = null;
    release?.();
    release = null;
  };
  apply(options);
  return { update: apply, destroy: stop };
}
