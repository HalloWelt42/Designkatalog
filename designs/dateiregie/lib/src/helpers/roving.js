// Pfeiltasten in Gruppen (Segment, Reiter, Werkzeugleisten, Listen, Endungskacheln): nur ein Teil liegt in der Tab-Folge,
// Pfeile wandern zur nächsten wählbaren Stelle (zyklisch), Pos1 und Ende springen an die Ränder.

/**
 * Neue Position aus einer Taste.
 * @param {KeyboardEvent} event
 * @param {number} index aktuelle Position
 * @param {number} count Anzahl der Stellen
 * @param {{ isDisabled?: (i: number) => boolean, orientation?: 'horizontal' | 'vertical' | 'both' }} [options]
 * @returns {number} neue Position oder -1, wenn die Taste nicht dazugehört
 */
export function rovingIndex(event, index, count, options = {}) {
  const { isDisabled = () => false, orientation = 'both' } = options;
  const keys = {
    horizontal: { ArrowRight: 1, ArrowLeft: -1 },
    vertical: { ArrowDown: 1, ArrowUp: -1 },
    both: { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 },
  }[orientation];
  const step = keys[event.key];
  let next = -1;
  if (step) {
    next = index;
    for (let i = 0; i < count; i++) {
      next = (next + step + count) % count;
      if (!isDisabled(next)) break;
    }
    if (isDisabled(next)) next = -1;
  } else if (event.key === 'Home') {
    next = [...Array(count).keys()].find((i) => !isDisabled(i)) ?? -1;
  } else if (event.key === 'End') {
    next = [...Array(count).keys()].reverse().find((i) => !isDisabled(i)) ?? -1;
  }
  if (next !== -1) event.preventDefault();
  return next;
}

/**
 * Svelte-Aktion für eine Gruppe aus gleichartigen Teilen (selector): Pfeile bewegen den Fokus,
 * tabindex wandert mit. Ohne Auswahl, nur Fokus (für Werkzeugleisten und Knopfgruppen).
 *   <div use:roving={{ selector: 'button' }}>
 * @param {HTMLElement} node
 * @param {{ selector?: string, orientation?: 'horizontal' | 'vertical' | 'both' }} [options]
 */
export function roving(node, options = {}) {
  let { selector = 'button:not([disabled])', orientation = 'horizontal' } = options;
  const items = () => /** @type {HTMLElement[]} */ ([...node.querySelectorAll(selector)]);
  const sync = (active) => items().forEach((el, i) => (el.tabIndex = i === active ? 0 : -1));
  sync(0);
  const onkeydown = (event) => {
    const list = items();
    const index = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    if (index === -1) return;
    const next = rovingIndex(event, index, list.length, { orientation });
    if (next === -1) return;
    sync(next);
    list[next].focus();
  };
  const onfocusin = (event) => {
    const index = items().indexOf(/** @type {HTMLElement} */ (event.target));
    if (index !== -1) sync(index);
  };
  node.addEventListener('keydown', onkeydown);
  node.addEventListener('focusin', onfocusin);
  return {
    update(next = {}) {
      ({ selector = selector, orientation = orientation } = next);
    },
    destroy() {
      node.removeEventListener('keydown', onkeydown);
      node.removeEventListener('focusin', onfocusin);
    },
  };
}
