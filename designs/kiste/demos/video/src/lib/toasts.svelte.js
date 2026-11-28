// Meldungen dieser Sitzung: Text, Ton, wahlweise Rückgängig. Die Standzeit trägt die Meldung selbst (Toast).

/** @typedef {{ id: number, text: string, tone: 'normal' | 'fehler', icon?: string, undo?: () => void }} Note */
export const notes = $state({ list: /** @type {Note[]} */ ([]) });

let next = 1;
/**
 * @param {string} text
 * @param {{ tone?: 'normal' | 'fehler', icon?: string, undo?: () => void }} [options]
 */
export function notify(text, { tone = 'normal', icon, undo } = {}) {
  notes.list = [{ id: next++, text, tone, icon, undo }, ...notes.list].slice(0, 3);
}

/** @param {number} id */
export function dismiss(id) {
  notes.list = notes.list.filter((n) => n.id !== id);
}
