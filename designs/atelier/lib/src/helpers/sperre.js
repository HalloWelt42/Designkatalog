// Gesperrt mit Grund (F3): eine Regel für alle Bedienelemente. Gesperrtes bleibt mit der Tastatur erreichbar
// (aria-disabled statt disabled), damit sein Grund bei Fokus erscheint; Klick und Tasten bleiben ohne Wirkung.
//
//   const lock = $derived(sperre(disabled, reason, id));
//   <button {...lock.attrs} onclick={lock.guard(onclick)}> ... {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}

/**
 * @param {boolean} disabled gesperrt
 * @param {string | undefined} reason Grund im Klartext ("Erst eine Auswahl ziehen")
 * @param {string} id Kennung für aria-describedby
 */
export function sperre(disabled, reason, id) {
  const on = !!disabled;
  return {
    on,
    id,
    reason: on ? reason : undefined,
    attrs: {
      'aria-disabled': on ? 'true' : undefined,
      'aria-describedby': on && reason ? id : undefined,
    },
    /**
     * Wickelt einen Klick: gesperrt verschluckt er ihn.
     * @param {((event: MouseEvent) => void) | undefined} handler
     */
    guard(handler) {
      return (/** @type {MouseEvent} */ event) => {
        if (on) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        handler?.(event);
      };
    },
  };
}
