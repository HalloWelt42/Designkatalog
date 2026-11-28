<script>
  // strukturblick/range-histogram - Bereichsregler (Vorgabe A12, Facette Umsatz): Häufigkeiten als Säulen in einer
  // Mulde (2 Zeilen hoch, Lücke 2 px), zwei erhabene Griffe 10 px für untere und obere Grenze, darunter die Achse und
  // die Spanne als zwei Felder. Säulen innerhalb der Spanne in der Akzentfläche, außerhalb in --sb-rand-2.
  // Griffe waagrecht ziehen (ew-resize), am Griff Pfeiltasten um eine Klasse, Bild auf und ab um zehn; die Felder zeigen
  // und setzen die Grenzen (deutsche Schreibweise, auf Klassen gerundet). Die Grenzen überholen sich nicht.
  import SpanInput from './SpanInput.svelte';
  import { FOCUS_RING } from './classes.js';
  import { clamp, snap, percent, valueFromKey, valueFromPointer, formatNumber, parseNumber } from './range.js';

  /**
   * @type {{
   *   counts: number[], min: number, max: number, low?: number, high?: number, label: string,
   *   decimals?: number, axisLabel?: (value: number) => string, maxLabel?: string,
   *   onchange?: (range: { low: number, high: number }) => void, disabled?: boolean, class?: string
   * }}
   */
  let {
    counts,
    min,
    max,
    low = $bindable(min),
    high = $bindable(max),
    label,
    decimals = 2,
    axisLabel = (v) => formatNumber(v, 0),
    maxLabel,
    onchange,
    disabled = false,
    class: className = '',
  } = $props();

  const step = $derived((max - min) / counts.length);
  const peak = $derived(Math.max(1, ...counts));
  const range = $derived({ min, max, step });

  /** @type {HTMLElement | null} */
  let track = $state(null);
  /** @type {Record<'low' | 'high', HTMLButtonElement | null>} */
  const handles = $state({ low: null, high: null });
  /** @type {'low' | 'high' | null} */
  let dragging = $state(null);

  let fromText = $state('');
  let toText = $state('');
  $effect(() => {
    fromText = formatNumber(low, decimals);
  });
  $effect(() => {
    toText = formatNumber(high, decimals);
  });

  /** @param {'low' | 'high'} which @param {number} value */
  function set(which, value) {
    const next = which === 'low' ? clamp(value, min, high - step) : clamp(value, low + step, max);
    if (which === 'low' ? next === low : next === high) return;
    if (which === 'low') low = next;
    else high = next;
    onchange?.({ low, high });
  }

  /** @param {PointerEvent} event */
  function start(event) {
    if (disabled || !track || event.button !== 0) return;
    event.preventDefault();
    const value = valueFromPointer(event, track, range);
    const which = Math.abs(value - low) <= Math.abs(value - high) ? 'low' : 'high';
    dragging = which;
    handles[which]?.focus();
    handles[which]?.setPointerCapture(event.pointerId);
    set(which, value);
  }

  /** @param {PointerEvent} event */
  function move(event) {
    if (dragging && track) set(dragging, valueFromPointer(event, track, range));
  }

  /** @param {'low' | 'high'} which @param {string} text */
  function commit(which, text) {
    const value = parseNumber(text);
    if (value !== null) set(which, snap(value, min, step));
    // ungültige oder unveränderte Eingabe: Feld zeigt wieder die geltende Grenze
    fromText = formatNumber(low, decimals);
    toText = formatNumber(high, decimals);
  }

  const inRange = (/** @type {number} */ i) => min + i * step >= low && min + (i + 1) * step <= high;
</script>

<div data-el="strukturblick/range-histogram" class={['flex min-w-0 flex-col', disabled && 'opacity-45', className]}>
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    bind:this={track}
    class={['relative flex h-[calc(var(--sb-zeile)*2)] items-end gap-0.5 bg-sb-mulde pt-1 sb-mulde', !disabled && 'cursor-pointer']}
    onpointerdown={start}
    role="group"
    aria-label="{label}, gewählt {formatNumber(low, decimals)} bis {formatNumber(high, decimals)}"
  >
    {#each counts as count, i (i)}
      <span class={['min-w-0 flex-1', inRange(i) ? 'bg-sb-akzent-flaeche' : 'bg-sb-rand-2']} style:height="{(count / peak) * 100}%"></span>
    {/each}
    {#each /** @type {const} */ (['low', 'high']) as which (which)}
      {@const value = which === 'low' ? low : high}
      <button
        bind:this={handles[which]}
        type="button"
        role="slider"
        aria-label={which === 'low' ? `${label}, untere Grenze` : `${label}, obere Grenze`}
        title={which === 'low' ? 'Untere Grenze ziehen' : 'Obere Grenze ziehen'}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={formatNumber(value, decimals)}
        {disabled}
        class={[
          'absolute -top-1 -bottom-1 w-2.5 -translate-x-1/2 border-0 bg-sb-panel-2 p-0 sb-erhaben touch-none',
          disabled ? 'cursor-default' : 'cursor-ew-resize',
          FOCUS_RING,
        ]}
        style:left="{percent(value, min, max)}%"
        onpointermove={move}
        onpointerup={() => (dragging = null)}
        onpointercancel={() => (dragging = null)}
        onkeydown={(event) => {
          const next = valueFromKey(event, value, range);
          if (next !== null) set(which, next);
        }}
      ></button>
    {/each}
  </div>
  <div class="relative mt-1 h-[calc(var(--sb-zeile)*0.7)] text-sb-marke text-sb-text-3" aria-hidden="true">
    <span class="absolute top-0 left-0 whitespace-nowrap">{axisLabel(min)}</span>
    <span class="absolute top-0 right-0 whitespace-nowrap">{maxLabel ?? axisLabel(max)}</span>
  </div>
  <SpanInput
    class="mt-2"
    {label}
    bind:from={fromText}
    bind:to={toText}
    {disabled}
    onfromchange={(text) => commit('low', text)}
    ontochange={(text) => commit('high', text)}
  />
</div>
