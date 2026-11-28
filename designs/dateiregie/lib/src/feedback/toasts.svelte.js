// Meldungen der Oberfläche (Vorgabe G2): eine Wahrheit für den Stapel. Neueste unten; Info verschwindet nach
// infoMs von selbst (Vorgabe 6 s), Fehler bleiben bis zum Schließen. Jede Störung erscheint in Klartext.

/**
 * @typedef {{ id: string, text: string, tone: 'info' | 'fehler' | 'gut' | 'warn' }} Toast
 * @param {{ infoMs?: number, max?: number }} [options]
 */
export function createToasts(options = {}) {
  const { infoMs = 6000, max = 5 } = options;
  /** @type {Toast[]} */
  let list = $state([]);
  /** @type {Map<string, ReturnType<typeof setTimeout>>} */
  const timers = new Map();

  /** @param {string} id */
  function close(id) {
    clearTimeout(timers.get(id));
    timers.delete(id);
    list = list.filter((t) => t.id !== id);
  }

  /**
   * @param {string} text
   * @param {Toast['tone']} [tone]
   * @returns {string} Kennung der Meldung
   */
  function push(text, tone = 'info') {
    const id = crypto.randomUUID();
    list = [...list, { id, text, tone }].slice(-max);
    if (tone !== 'fehler' && infoMs > 0) timers.set(id, setTimeout(() => close(id), infoMs));
    return id;
  }

  function clear() {
    for (const t of timers.values()) clearTimeout(t);
    timers.clear();
    list = [];
  }

  return {
    get list() {
      return list;
    },
    push,
    close,
    clear,
  };
}
