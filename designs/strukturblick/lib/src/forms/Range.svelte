<script>
  // strukturblick/range - Einfacher Regler (Abschnitt 4 range, aus den Teilen von A12): eingelassene Mulde 6 px,
  // gefüllter Teil in der Akzentfläche, erhabener Griff 10 px breit, 4 px über und unter der Mulde (cursor ew-resize).
  // Rechts der Wert in Mono (format für Einheit und Schreibweise). Ziehen am Griff oder Klick in die Bahn setzt den
  // Wert; Tastatur am Griff: Pfeile ein Schritt, Bild auf und ab zehn Schritte, Pos1 und Ende an die Grenzen.
  // Unter der Bahn optional die Grenzen als Achse. Gesperrt 0,45.
  import { RANGE_TRACK, RANGE_FILL, RANGE_HANDLE, FOCUS_RING } from './classes.js';
  import { percent, valueFromKey, valueFromPointer } from './range.js';

  /**
   * @type {{
   *   value?: number, min?: number, max?: number, step?: number, label: string, onchange?: (value: number) => void,
   *   format?: (value: number) => string, showValue?: boolean, axis?: boolean, disabled?: boolean, id?: string,
   *   describedby?: string, class?: string
   * }}
   */
  let {
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    label,
    onchange,
    format = (v) => v.toLocaleString('de-DE'),
    showValue = true,
    axis = false,
    disabled = false,
    id,
    describedby,
    class: className = '',
  } = $props();

  /** @type {HTMLElement | null} */
  let track = $state(null);
  /** @type {HTMLButtonElement | null} */
  let handle = $state(null);
  let dragging = $state(false);

  const range = $derived({ min, max, step });
  const position = $derived(percent(value, min, max));

  /** @param {number} next */
  function set(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {PointerEvent} event */
  function start(event) {
    if (disabled || !track || event.button !== 0) return;
    event.preventDefault();
    dragging = true;
    handle?.focus();
    handle?.setPointerCapture(event.pointerId);
    set(valueFromPointer(event, track, range));
  }

  /** @param {PointerEvent} event */
  function move(event) {
    if (dragging && track) set(valueFromPointer(event, track, range));
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const next = valueFromKey(event, value, range);
    if (next !== null) set(next);
  }
</script>

<div
  data-el="strukturblick/range"
  class={['grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3', disabled && 'opacity-45', className]}
>
  <!-- Die Bahn nimmt Klicks an; bedient wird der Griff (role slider) -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <!-- Zugfläche: auf Tippgeräten 44 px hoch, die Bahn bleibt 6 px -->
  <div class={['px-[5px] py-2 pointer-coarse:py-[1.1875rem]', disabled ? 'cursor-default' : 'cursor-pointer']} onpointerdown={start}>
    <div bind:this={track} class={RANGE_TRACK}>
      <span class={RANGE_FILL} style:width="{position}%"></span>
      <button
        bind:this={handle}
        type="button"
        role="slider"
        {id}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={format(value)}
        aria-describedby={describedby}
        {disabled}
        title={label}
        class={[RANGE_HANDLE, FOCUS_RING, disabled ? 'cursor-default' : 'cursor-ew-resize']}
        style:left="{position}%"
        onpointermove={move}
        onpointerup={() => (dragging = false)}
        onpointercancel={() => (dragging = false)}
        {onkeydown}
      ></button>
    </div>
  </div>
  {#if showValue}
    <output class="min-w-[4ch] text-right font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-1" aria-hidden="true">{format(value)}</output>
  {/if}
  {#if axis}
    <div class="col-start-1 flex justify-between px-[5px] text-sb-marke whitespace-nowrap text-sb-text-3" aria-hidden="true">
      <span>{format(min)}</span><span>{format(max)}</span>
    </div>
  {/if}
</div>
