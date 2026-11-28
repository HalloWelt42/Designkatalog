<script>
  // kiste/resize-handle - Anfasser zwischen den Spalten der Rechner-Hülle (.r-anfasser, 3.2): Spalte 7 breit, Linie
  // 1 px --ki-papier-linie in der Mitte; beim Überfahren, im Fokus und beim Ziehen 3 px Messing (der Anfasser ist die
  // Linie, kein Ring). Zieht die Breite value (px) zwischen min und max; role separator mit aria-valuenow.
  // Tastatur: Pfeil links und rechts in Schritten von step (16), Pos1 setzt die Vorgabe (initial). disabled
  // (eingeklappte Leiste): kein Ziehen, keine Messinglinie, Grund im title.
  import { HANDLE, HANDLE_LINE, HANDLE_LINE_ACTIVE, HANDLE_LINE_DRAGGING } from './classes.js';

  /**
   * @type {{ value?: number, min?: number, max?: number, initial?: number, step?: number, label: string,
   *   disabled?: boolean, reason?: string, controls?: string, onchange?: (value: number) => void, class?: string }}
   */
  let {
    value = $bindable(300),
    min = 200,
    max = 480,
    initial = 300,
    step = 16,
    label,
    disabled = false,
    reason,
    controls,
    onchange,
    class: className = '',
  } = $props();

  let dragging = $state(false);
  let startX = 0;
  let startValue = 0;

  const clamp = (v) => Math.round(Math.min(max, Math.max(min, v)));

  function set(v) {
    const next = clamp(v);
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {PointerEvent} event */
  function onpointerdown(event) {
    if (disabled || event.button !== 0) return;
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
    dragging = true;
    startX = event.clientX;
    startValue = value;
  }

  /** @param {PointerEvent} event */
  function onpointermove(event) {
    if (!dragging) return;
    set(startValue + event.clientX - startX);
  }

  function stop() {
    dragging = false;
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (disabled) return;
    const moves = { ArrowLeft: -step, ArrowRight: step };
    if (event.key in moves) set(value + moves[event.key]);
    else if (event.key === 'Home') set(initial);
    else if (event.key === 'End') set(max);
    else return;
    event.preventDefault();
  }
</script>

<!-- ein fokussierbarer Trenner ist ein Bedienelement (ARIA separator mit aria-valuenow) -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
  data-el="kiste/resize-handle"
  role="separator"
  aria-orientation="vertical"
  aria-label={label}
  aria-valuenow={value}
  aria-valuemin={min}
  aria-valuemax={max}
  aria-controls={controls}
  aria-disabled={disabled ? 'true' : undefined}
  tabindex={disabled ? -1 : 0}
  title={disabled && reason ? `${label}: ${reason}` : label}
  class={[HANDLE, disabled && 'cursor-default', className]}
  {onpointerdown}
  {onpointermove}
  onpointerup={stop}
  onpointercancel={stop}
  onlostpointercapture={stop}
  {onkeydown}
>
  <span class={[HANDLE_LINE, dragging ? HANDLE_LINE_DRAGGING : !disabled && HANDLE_LINE_ACTIVE]} aria-hidden="true"></span>
</div>
