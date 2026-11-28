// Verhalten aller modalen Überlagerungen (Fenster, Blatt, Schublade, Bildbetrachter, Scanner): Fokusfalle aus helpers,
// solange aktiv, und die Seite rollt dahinter nicht (Dokument und Körper rollen nie, 0.1). In einer Musterfläche
// (preview) bleibt beides aus, damit ein Muster den Fokus nie an sich zieht. Bewegung nur ohne verringerte Bewegung.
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
 * Svelte-Aktion: Fokusfalle und Rollsperre, solange active gilt; beim Ende kehrt der Fokus zum Auslöser zurück.
 *   <section use:modal={{ active: !preview, initial: '[data-schliessen]' }}>
 * @param {HTMLElement} node
 * @param {{ active?: boolean, initial?: string }} [options]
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
  const apply = (/** @type {{ active?: boolean, initial?: string }} */ next) => {
    const active = next.active ?? true;
    if (active && !trap) {
      trap = trapFocus(node, { initial: next.initial });
      release = lockScroll();
    } else if (!active && trap) {
      stop();
    }
  };
  apply(options);
  return { update: apply, destroy: stop };
}

/** Dauer einer Bewegung in ms: 0 bei verringerter Bewegung oder in einer Musterfläche (1.11) */
export function motion(ms, preview = false) {
  if (preview || typeof matchMedia === 'undefined') return 0;
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms;
}

/** Fassung einer Überlagerung nach der Fensterbreite (5.1): bis 599 px Telefon, sonst Rechner und Tablet */
export function isPhoneWidth() {
  return typeof matchMedia !== 'undefined' && matchMedia('(max-width: 599px)').matches;
}
