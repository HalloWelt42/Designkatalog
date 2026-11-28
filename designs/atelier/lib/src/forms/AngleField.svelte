<script>
  // atelier/angle-field - Winkel (A10 .be-winkel): Rad 22 px rund mit Rand --at-rand-stark auf --at-feld, ein Strich
  // 9 px in --at-text zeigt die Richtung; daneben das Zahlfeld 50 px in Grad. Ziehen am Rad dreht (Umschalt rastet in
  // 15-Grad-Schritten), Pfeiltasten am Rad ±1 Grad (Umschalt ±15), Doppelklick setzt 0. Fokus am Rad: Fläche
  // --at-hover statt --at-feld. Werte von -180 bis 180, "+" vor positiven. Gesperrt mit Grund.
  import NumberField from '../tools/NumberField.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { clampStep } from '../tools/zahl.js';

  /** @type {{ value?: number, label?: string, showLabel?: boolean, disabled?: boolean, reason?: string, onchange?: (value: number) => void, class?: string }} */
  let { value = $bindable(0), label = 'Drehen', showLabel = true, disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const range = { min: -180, max: 180, step: 1 };
  let dragging = false;

  /** @param {number} v */
  function set(v) {
    const wrapped = ((((v + 180) % 360) + 360) % 360) - 180;
    const next = clampStep(wrapped, range);
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {PointerEvent & { currentTarget: HTMLElement }} event */
  function fromPointer(event) {
    const r = event.currentTarget.getBoundingClientRect();
    const deg = (Math.atan2(event.clientY - (r.top + r.height / 2), event.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    set(event.shiftKey ? Math.round(-deg / 15) * 15 : Math.round(-deg));
  }
  /** @param {KeyboardEvent} event */
  function keydown(event) {
    if (lock.on) return;
    const step = event.shiftKey ? 15 : 1;
    const moves = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step };
    if (event.key in moves) {
      event.preventDefault();
      set(value + moves[/** @type {keyof typeof moves} */ (event.key)]);
    } else if (event.key === 'Home') {
      event.preventDefault();
      set(0);
    }
  }
</script>

<span data-el="atelier/angle-field" class={['inline-flex min-w-0 items-center gap-at-l6', className]}>
  {#if showLabel}<span class="at-beschriftung">{label}:</span>{/if}
  <span class={[TIP_ANCHOR, 'inline-flex']}>
    <span
      role="slider"
      tabindex="0"
      aria-label={`${label}, Rad`}
      aria-valuemin={-180}
      aria-valuemax={180}
      aria-valuenow={value}
      aria-valuetext={`${value} Grad`}
      {...lock.attrs}
      title={lock.on ? undefined : `${label}: ziehen dreht, Umschalt rastet, Doppelklick setzt 0`}
      onpointerdown={(e) => {
        if (lock.on || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus();
        e.currentTarget.setPointerCapture(e.pointerId);
        dragging = true;
        fromPointer(e);
      }}
      onpointermove={(e) => dragging && fromPointer(e)}
      onpointerup={() => (dragging = false)}
      ondblclick={() => !lock.on && set(0)}
      onkeydown={keydown}
      class={[
        'relative block size-at-feld shrink-0 touch-none rounded-full border border-at-rand-stark bg-at-feld outline-none select-none focus-visible:bg-at-hover',
        lock.on ? 'opacity-45' : 'cursor-grab',
      ]}
    >
      <span class="absolute top-1/2 left-1/2 h-px w-[calc(0.5625rem*var(--at-faktor))] origin-left bg-at-text" style:rotate="{-value}deg"></span>
    </span>
    {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
  </span>
  <NumberField label={label} showLabel={false} bind:value unit="°" min={-180} max={180} vorgabe={0} width="b50" disabled={lock.on} {onchange} />
</span>
