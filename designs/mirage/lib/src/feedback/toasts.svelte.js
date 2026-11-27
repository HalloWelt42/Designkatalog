// Meldungsliste für ToastStack: push() zeigt eine Meldung, dismiss() schließt sie. Jede Meldung schließt sich nach
// ihrer Frist (Standard 6 s, je Meldung oder für die ganze Liste einstellbar, 0 = bleibt stehen).

/**
 * @typedef {{ id: string, tone: 'success' | 'info' | 'warning' | 'error', title: string, text?: string, duration: number }} ToastItem
 */

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

/** @param {{ duration?: number }} [options] */
export function createToasts(options = {}) {
  const fallback = options.duration ?? 6000;
  /** @type {ToastItem[]} */
  let items = $state([]);
  const timers = new Map();

  /** @param {string} id */
  function dismiss(id) {
    clearTimeout(timers.get(id));
    timers.delete(id);
    items = items.filter((item) => item.id !== id);
  }

  /** @param {{ tone?: ToastItem['tone'], title: string, text?: string, duration?: number }} toast */
  function push(toast) {
    const item = { id: newId(), tone: toast.tone ?? 'info', title: toast.title, text: toast.text, duration: toast.duration ?? fallback };
    items = [...items, item];
    if (item.duration > 0) timers.set(item.id, setTimeout(() => dismiss(item.id), item.duration));
    return item.id;
  }

  return {
    get items() {
      return items;
    },
    push,
    dismiss,
  };
}
