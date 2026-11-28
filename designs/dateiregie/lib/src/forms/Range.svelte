<script>
  // dateiregie/range - Regler (Abschnitt 4 range): Schiene 6 px --dr-flaeche-2 mit Ecke 3 px (wie der Balken),
  // Füllung bis zum Wert in --dr-akzent, Griff 16 x 16 px mit Ecke 3 px auf der Tafelfläche mit 1,5 px Rand
  // --dr-rand-stark. Fokus füllt den Griff mit Akzent (Fläche statt Ring), Hover --dr-karte-3. Wert daneben in
  // Chakra Petch mit Einheit (kein Umbruch), wahlweise Grenzen darunter (mit Abstand; wird es eng, rückt die obere
  // Grenze rechtsbündig in eine eigene Zeile). Gesperrt Deckkraft 0,5. Pfeile und
  // Bild auf, Bild ab ändern den Wert (System).
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{
   *   value?: number, min?: number, max?: number, step?: number, label: string, unit?: string,
   *   format?: (value: number) => string, showValue?: boolean, showBounds?: boolean, disabled?: boolean,
   *   oninput?: (value: number) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(50),
    min = 0,
    max = 100,
    step = 1,
    label,
    unit = '',
    format = (v) => v.toLocaleString('de-DE'),
    showValue = true,
    showBounds = false,
    disabled = false,
    oninput,
    class: className = '',
    ...rest
  } = $props();

  const percent = $derived(max === min ? 0 : ((value - min) / (max - min)) * 100);
  const text = (/** @type {number} */ v) => (unit ? format(v) + ' ' + unit : format(v));
</script>

<div data-el="dateiregie/range" class={['grid min-w-0 gap-1', className]}>
  <div class="flex min-w-0 items-center gap-3">
    <input
      type="range"
      bind:value
      {min}
      {max}
      {step}
      {disabled}
      aria-label={label}
      aria-valuetext={text(value)}
      oninput={() => oninput?.(value)}
      style:--dr-wert="{percent}%"
      class="h-dr-h1 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent p-0 focus:outline-none disabled:cursor-default disabled:opacity-50 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-dr-r1 [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--dr-akzent)_var(--dr-wert),var(--dr-flaeche-2)_var(--dr-wert))] [&::-webkit-slider-thumb]:-mt-[5px] [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-dr-r1 [&::-webkit-slider-thumb]:border-[1.5px] [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-dr-rand-stark [&::-webkit-slider-thumb]:bg-dr-flaeche enabled:hover:[&::-webkit-slider-thumb]:bg-dr-karte-3 focus-visible:[&::-webkit-slider-thumb]:border-transparent focus-visible:[&::-webkit-slider-thumb]:bg-dr-akzent [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-dr-r1 [&::-moz-range-track]:bg-dr-flaeche-2 [&::-moz-range-progress]:h-1.5 [&::-moz-range-progress]:rounded-dr-r1 [&::-moz-range-progress]:bg-dr-akzent [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-dr-r1 [&::-moz-range-thumb]:border-[1.5px] [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-dr-rand-stark [&::-moz-range-thumb]:bg-dr-flaeche focus-visible:[&::-moz-range-thumb]:border-transparent focus-visible:[&::-moz-range-thumb]:bg-dr-akzent"
      {...rest}
    />
    {#if showValue}
      <output class={['dr-zahl min-w-[4.5rem] text-right text-dr-klein font-semibold whitespace-nowrap', disabled && 'text-dr-text-3']}>{text(value)}</output>
    {:else}
      <output class={VISUALLY_HIDDEN}>{text(value)}</output>
    {/if}
  </div>
  {#if showBounds}
    <div class={['flex flex-wrap justify-between gap-x-3 text-dr-marke text-dr-text-3', showValue && 'mr-[5.25rem]']}>
      <span class="dr-zahl whitespace-nowrap">{text(min)}</span><span class="ml-auto dr-zahl whitespace-nowrap">{text(max)}</span>
    </div>
  {/if}
</div>
