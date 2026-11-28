<script>
  // atelier/slider - Schieber (A5 .be-schieber): 16 px hoch, mindestens 60 px, Spur 2 px in --at-rand mit feiner
  // Lichtkante, Füllung --at-text-2 ab Null (bei Bereichen mit negativem Anfang ab der Nullmarke), Griff 7 x 12 in
  // --at-griff, beim Überfahren und Ziehen --at-griff-hover. track macht die Spur farbig (6 px, ohne Füllung):
  // farbton, saettigung, waerme, toenung, helligkeit oder ein eigener Verlauf. handle dreieck ist der Griff der
  // Tonwerte (10 x 7). orientation vertical steht senkrecht (Mischpult, Griff 12 x 7, Füllung von unten).
  // Bedienung: Drücken setzt den Wert an die Stelle, Ziehen folgt, Doppelklick setzt die Vorgabe; Tastatur Pfeile
  // ±Schritt, Umschalt ±10 Schritte, Bild hoch und runter ein Zehntel, Pos1 und Ende. Fokus: Fläche --at-hover hinter
  // der Spur und heller Griff, nie ein Ring. Gesperrt: Deckkraft 0,45, nichts reagiert, Grund als Kurzinfo.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { clampStep, formatZahl, spanneVon } from '../tools/zahl.js';
  import { SPUREN } from './spuren.js';

  /**
   * @type {{
   *   value?: number, min?: number, max?: number, step?: number, vorgabe?: number, label: string, unit?: string,
   *   track?: 'farbton' | 'saettigung' | 'waerme' | 'toenung' | 'helligkeit' | string, handle?: 'standard' | 'dreieck',
   *   orientation?: 'horizontal' | 'vertical', length?: 'kurz' | 'optionen' | 'voll', id?: string, describedby?: string,
   *   disabled?: boolean, reason?: string, onchange?: (value: number) => void, class?: string
   * }}
   */
  let {
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    vorgabe,
    label,
    unit,
    track,
    handle = 'standard',
    orientation = 'horizontal',
    length = 'voll',
    id,
    describedby,
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
  const range = $derived({ min, max, step });
  const vertical = $derived(orientation === 'vertical');
  const span = $derived(spanneVon(min, max));
  const pct = (/** @type {number} */ v) => ((v - min) / span) * 100;
  const at = $derived(pct(value));
  const zero = $derived(min < 0 && max > 0 ? pct(0) : 0);
  const fillFrom = $derived(Math.min(zero, at));
  const fillSize = $derived(Math.abs(at - zero));
  const gradient = $derived(track ? (SPUREN[/** @type {keyof typeof SPUREN} */ (track)] ?? track) : undefined);
  let dragging = $state(false);

  /** Länge je Ort: kurz 60 px, Optionsleiste 90 px, voll die Zelle */
  const lengths = {
    kurz: 'w-[calc(3.75rem*var(--at-faktor))]',
    optionen: 'w-[calc(5.625rem*var(--at-faktor))]',
    voll: 'w-full',
  };

  /** @param {number} next */
  function set(next) {
    const v = clampStep(next, range);
    if (v === value) return;
    value = v;
    onchange?.(v);
  }

  /** @param {PointerEvent} event @param {HTMLElement} node */
  function fromPointer(event, node) {
    const r = node.getBoundingClientRect();
    const ratio = vertical ? 1 - (event.clientY - r.top) / r.height : (event.clientX - r.left) / r.width;
    set(min + Math.min(1, Math.max(0, ratio)) * span);
  }

  /** @param {PointerEvent & { currentTarget: HTMLElement }} event */
  function down(event) {
    if (lock.on || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging = true;
    fromPointer(event, event.currentTarget);
  }
  /** @param {PointerEvent & { currentTarget: HTMLElement }} event */
  function move(event) {
    if (dragging) fromPointer(event, event.currentTarget);
  }
  function up() {
    dragging = false;
  }

  /** @param {KeyboardEvent} event */
  function keydown(event) {
    if (lock.on) return;
    const big = event.shiftKey ? 10 : 1;
    const moves = {
      ArrowRight: step * big,
      ArrowUp: step * big,
      ArrowLeft: -step * big,
      ArrowDown: -step * big,
      PageUp: span / 10,
      PageDown: -span / 10,
    };
    if (event.key in moves) {
      event.preventDefault();
      set(value + moves[/** @type {keyof typeof moves} */ (event.key)]);
    } else if (event.key === 'Home') {
      event.preventDefault();
      set(min);
    } else if (event.key === 'End') {
      event.preventDefault();
      set(max);
    }
  }

  const griffBase = $derived(
    handle === 'dreieck'
      ? 'absolute top-[calc(0.5rem*var(--at-faktor))] h-[calc(0.4375rem*var(--at-faktor))] w-at-l10 -translate-x-1/2 bg-at-griff [clip-path:polygon(50%_0,100%_100%,0_100%)]'
      : vertical
        ? 'absolute left-at-l2 h-[calc(0.4375rem*var(--at-faktor))] w-at-l12 translate-y-1/2 border border-at-rand bg-at-griff'
        : 'absolute top-at-l2 h-at-l12 w-[calc(0.4375rem*var(--at-faktor))] -translate-x-1/2 border border-at-rand bg-at-griff',
  );
</script>

<span class={[TIP_ANCHOR, vertical ? 'inline-flex' : 'flex min-w-0', !vertical && lengths[length]]}>
  <span
    data-el="atelier/slider"
    {id}
    role="slider"
    tabindex="0"
    aria-label={label}
    aria-orientation={orientation}
    aria-valuemin={min}
    aria-valuemax={max}
    aria-valuenow={value}
    aria-valuetext={`${formatZahl(value, range)}${unit ? ` ${unit}` : ''}`}
    aria-describedby={described}
    aria-disabled={lock.attrs['aria-disabled']}
    data-zieht={dragging ? '' : undefined}
    title={vorgabe !== undefined && !lock.on ? `${label}: Doppelklick setzt zurück` : undefined}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    ondblclick={() => !lock.on && vorgabe !== undefined && set(vorgabe)}
    onkeydown={keydown}
    class={[
      'group/schieber relative block touch-none outline-none select-none focus-visible:bg-at-hover',
      vertical ? 'h-[calc(7.5rem*var(--at-faktor))] w-at-schieber' : 'h-at-schieber w-full min-w-[calc(3.75rem*var(--at-faktor))]',
      lock.on ? 'opacity-45' : 'cursor-default',
      className,
    ]}
  >
    {#if vertical}
      <span class="absolute top-0 bottom-0 left-[calc(0.4375rem*var(--at-faktor))] w-at-l2 bg-at-rand shadow-[1px_0_0_color-mix(in_srgb,var(--at-text)_8%,transparent)]"></span>
      {#if zero > 0}<span class="absolute left-at-l4 h-px w-at-l8 bg-at-text-3" style:bottom="{zero}%"></span>{/if}
      <span class="absolute left-[calc(0.4375rem*var(--at-faktor))] w-at-l2 bg-at-text-2" style:bottom="{fillFrom}%" style:height="{fillSize}%"></span>
      <span class={[griffBase, !lock.on && 'group-hover/schieber:bg-at-griff-hover group-focus-visible/schieber:bg-at-griff-hover group-data-zieht/schieber:bg-at-griff-hover']} style:bottom="{at}%"></span>
    {:else}
      {#if gradient}
        <span class="absolute right-0 left-0 top-[calc(0.3125rem*var(--at-faktor))] h-at-l6 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)]" style:background={gradient}></span>
      {:else}
        <span class="absolute right-0 left-0 top-[calc(0.4375rem*var(--at-faktor))] h-at-l2 bg-at-rand shadow-[0_1px_0_color-mix(in_srgb,var(--at-text)_8%,transparent)]"></span>
        {#if zero > 0}<span class="absolute top-at-l4 h-at-l8 w-px bg-at-text-3" style:left="{zero}%"></span>{/if}
        <span class="absolute top-[calc(0.4375rem*var(--at-faktor))] h-at-l2 bg-at-text-2" style:left="{fillFrom}%" style:width="{fillSize}%"></span>
      {/if}
      <span class={[griffBase, !lock.on && 'group-hover/schieber:bg-at-griff-hover group-focus-visible/schieber:bg-at-griff-hover group-data-zieht/schieber:bg-at-griff-hover']} style:left="{at}%"></span>
    {/if}
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
