// Meldung der Seite: genau eine zur Zeit, die neue ersetzt die alte. Optional mit Rückgängig.
/** @typedef {{ id: number, tone: 'success' | 'info' | 'error', text: string, undo?: () => void }} Notice */

let counter = 0;

export const notice = $state({ /** @type {Notice | null} */ current: null });

/** @param {string} text @param {{ tone?: Notice['tone'], undo?: () => void }} [options] */
export function notify(text, { tone = 'success', undo } = {}) {
  notice.current = { id: ++counter, tone, text, undo };
}

export function dismiss() {
  notice.current = null;
}
