<script>
  // atelier/splitter - Teiler zum Ziehen (G2 .at-teiler): 5 px breiter Griff mit 1 px Linie --at-rand in der Mitte,
  // Überfahren, Ziehen und Tastaturfokus heben die Linie auf --at-rand-stark (Fokus zusätzlich Fläche --at-hover).
  // Zwischen Werkzeugspalte, Fläche und Tafelspalte (senkrecht, vertical) oder zwischen Tafelgruppen (waagrecht).
  // size ist das Maß des gesteuerten Bereichs in px, gehalten zwischen min und max (Tafelspalte 220 bis 420 px);
  // reverse, wenn der Bereich rechts oder unten vom Teiler liegt (Ziehen nach links macht ihn breiter).
  // Bedienung: ziehen; Doppelklick setzt die Vorgabe (vorgabe); Tastatur bei Fokus Pfeile ±8 px, mit Umschalt ±32 px,
  // Pos1 und Ende an die Grenzen, Enter setzt die Vorgabe. Für Vorleser ein Trenner mit Wert.
  import { SPLITTER } from './classes.js';

  /**
   * @type {{
   *   size?: number, min?: number, max?: number, vorgabe?: number, step?: number, label: string,
   *   orientation?: 'vertical' | 'horizontal', reverse?: boolean, controls?: string,
   *   onchange?: (size: number) => void, class?: string
   * }}
   */
  let {
    size = $bindable(280),
    min = 0,
    max = Infinity,
    vorgabe,
    step = 8,
    label,
    orientation = 'vertical',
    reverse = false,
    controls,
    onchange,
    class: className = '',
  } = $props();


  let dragging = $state(false);
  /** @type {{ pos: number, size: number } | null} */
  let start = null;

  /** @param {number} next */
  function set(next) {
    const clamped = Math.round(Math.min(max, Math.max(min, next)));
    if (clamped === size) return;
    size = clamped;
    onchange?.(clamped);
  }

  const posOf = (/** @type {PointerEvent} */ e) => (orientation === 'vertical' ? e.clientX : e.clientY);

  /** @param {PointerEvent} event */
  function onpointerdown(event) {
    if (event.button !== 0) return;
    event.preventDefault();
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
    /** @type {HTMLElement} */ (event.currentTarget).focus({ preventScroll: true });
    start = { pos: posOf(event), size };
    dragging = true;
  }
  /** @param {PointerEvent} event */
  function onpointermove(event) {
    if (!start) return;
    const delta = posOf(event) - start.pos;
    set(start.size + (reverse ? -delta : delta));
  }
  function end() {
    start = null;
    dragging = false;
  }

  // Ein fokussierbarer Trenner mit Wert ist nach ARIA ein Bedienelement (window splitter); Fokus und Bedienung
  // hängen darum als Aktion am Element
  /** @param {HTMLElement} node */
  function griff(node) {
    node.tabIndex = 0;
    const reset = () => vorgabe !== undefined && set(vorgabe);
    /** @type {[string, (e: any) => void][]} */
    const events = [
      ['pointerdown', onpointerdown],
      ['pointermove', onpointermove],
      ['pointerup', end],
      ['pointercancel', end],
      ['dblclick', reset],
      ['keydown', onkeydown],
    ];
    events.forEach(([type, fn]) => node.addEventListener(type, fn));
    return { destroy: () => events.forEach(([type, fn]) => node.removeEventListener(type, fn)) };
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const grow = orientation === 'vertical' ? { ArrowRight: 1, ArrowLeft: -1 } : { ArrowDown: 1, ArrowUp: -1 };
    const dir = grow[/** @type {keyof typeof grow} */ (event.key)];
    if (dir) {
      event.preventDefault();
      set(size + dir * (reverse ? -1 : 1) * (event.shiftKey ? step * 4 : step));
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      set(event.key === 'Home' ? min : max);
    } else if (event.key === 'Enter' && vorgabe !== undefined) {
      event.preventDefault();
      set(vorgabe);
    }
  }
</script>

<div
  data-el="atelier/splitter"
  role="separator"
  aria-label={label}
  aria-orientation={orientation}
  aria-valuenow={size}
  aria-valuemin={Number.isFinite(min) ? min : undefined}
  aria-valuemax={Number.isFinite(max) ? max : undefined}
  aria-controls={controls}
  title="{label}: ziehen, Doppelklick setzt zurück"
  data-zieht={dragging ? '' : undefined}
  use:griff
  class={[SPLITTER[orientation], className]}
></div>
