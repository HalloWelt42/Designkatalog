// Zahlen der Werkbank (A4): lesen, schreiben, begrenzen, runden, Werte ziehen. Eine Wahrheit für Zahlfeld,
// Schieber, Reglerzeile und Winkel (Stufe 2 nutzt dieselben Hilfen).

/**
 * Wert begrenzen und auf die Schrittweite runden.
 * @param {number} value
 * @param {{ min?: number, max?: number, step?: number }} range
 */
export function clampStep(value, { min = -Infinity, max = Infinity, step = 1 } = {}) {
  const base = Number.isFinite(min) ? min : 0;
  const stepped = step > 0 ? base + Math.round((value - base) / step) * step : value;
  const digits = decimalsOf(step);
  return Math.min(max, Math.max(min, Number(stepped.toFixed(digits))));
}

/** Nachkommastellen einer Schrittweite (0,1 -> 1) */
export function decimalsOf(step = 1) {
  const text = String(step);
  return text.includes('.') ? text.split('.')[1].length : 0;
}

/**
 * Zahl für die Anzeige: deutsches Komma, Nachkommastellen aus der Schrittweite, "+" vor positiven Werten bei
 * Bereichen mit negativem Anfang (bejs:8).
 * @param {number} value
 * @param {{ min?: number, step?: number }} range
 */
export function formatZahl(value, { min = -Infinity, step = 1 } = {}) {
  const text = value.toLocaleString('de-DE', {
    minimumFractionDigits: decimalsOf(step),
    maximumFractionDigits: decimalsOf(step),
    useGrouping: false,
  });
  return min < 0 && value > 0 ? `+${text}` : text;
}

/**
 * Eingabe lesen: Komma oder Punkt, "+" und Leerzeichen erlaubt. Ungültig gibt null.
 * @param {string} text
 */
export function parseZahl(text) {
  const clean = String(text).replace(/\s/g, '').replace(/^\+/, '').replace(',', '.');
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(clean)) return null;
  return Number(clean);
}

/** Spanne eines Bereichs; ohne Grenzen 100 (für Ziehen und Bild hoch/runter) */
export const spanneVon = (min = -Infinity, max = Infinity) => (Number.isFinite(min) && Number.isFinite(max) ? max - min : 100);

/**
 * Svelte-Aktion Werteziehen (A4 .be-zieh): waagrecht ziehen ändert den Wert um Spanne/300 je Pixel, Umschalt
 * zehnfach, Wahl- oder Befehlstaste ein Zehntel; Doppelklick setzt die Vorgabe. Ohne Wirkung, solange disabled.
 *   <span use:zieheWert={{ get: () => wert, set: (v) => (wert = v), min: 0, max: 100, vorgabe: 100 }}>Deckkraft:</span>
 * @param {HTMLElement} node
 * @param {{ get: () => number, set: (v: number) => void, min?: number, max?: number, step?: number,
 *   vorgabe?: number, disabled?: boolean }} options
 */
export function zieheWert(node, options) {
  let opts = options;
  /** @type {{ x: number, start: number } | null} */
  let zug = null;

  const down = (/** @type {PointerEvent} */ event) => {
    if (opts.disabled || event.button !== 0) return;
    event.preventDefault();
    node.setPointerCapture(event.pointerId);
    zug = { x: event.clientX, start: opts.get() };
    node.dataset.zieht = '';
  };
  const move = (/** @type {PointerEvent} */ event) => {
    if (!zug) return;
    const faktor = event.shiftKey ? 10 : event.altKey || event.metaKey ? 0.1 : 1;
    const delta = ((event.clientX - zug.x) * spanneVon(opts.min, opts.max) * faktor) / 300;
    opts.set(clampStep(zug.start + delta, opts));
  };
  const up = (/** @type {PointerEvent} */ event) => {
    if (!zug) return;
    zug = null;
    delete node.dataset.zieht;
    if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
  };
  const dbl = () => {
    if (opts.disabled || opts.vorgabe === undefined) return;
    opts.set(clampStep(opts.vorgabe, opts));
  };

  node.addEventListener('pointerdown', down);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up);
  node.addEventListener('pointercancel', up);
  node.addEventListener('dblclick', dbl);
  return {
    update(next) {
      opts = next;
    },
    destroy() {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      node.removeEventListener('dblclick', dbl);
    },
  };
}
