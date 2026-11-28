<script>
  // kiste/fill-level - Füllstand (B18, C22): Pegel einer angebrochenen Packung, ungefähr statt genau. Gefäß fest
  // 64 x 128 mit 2 px Rand --ki-tinte-leise, Viertelstrichen, Pegel --ki-moos-weich bis zum Wert und Pegellinie 4 px
  // Messing; darunter der Wert ("60 %") und wahlweise ein Wort. Bedienbar als Regler (role slider): Ziehen setzt,
  // Loslassen übernimmt (onchange), Pfeil hoch und runter in 5er-Schritten, Bild auf und ab in 25er-Schritten, Pos1
  // und Ende 0 und 100. Ersatz 1.15: beim Ziehen und im Fokus wird die Pegellinie 6 px und der Wert 700, der Rand
  // bleibt neutral. readonly zeigt nur an (aria-readonly, nicht fokussierbar). Gesperrt mit reason: reagiert nicht und nennt den Grund.
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { FILL_VESSEL } from './classes.js';

  /**
   * @type {{ value?: number, label: string, caption?: string, step?: number, readonly?: boolean, disabled?: boolean,
   *   reason?: string, onchange?: (value: number) => void, class?: string }}
   */
  let { value = $bindable(50), label, caption, step = 5, readonly = false, disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
  let vessel = $state();
  let dragging = $state(false);

  const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));
  const live = $derived(!readonly && !disabled);

  function fromPointer(event) {
    const box = vessel.getBoundingClientRect();
    value = clamp(((box.bottom - event.clientY) / box.height) * 100);
  }
  function down(event) {
    if (!live) return;
    dragging = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    fromPointer(event);
  }
  function move(event) {
    if (dragging) fromPointer(event);
  }
  function up() {
    if (!dragging) return;
    dragging = false;
    onchange?.(value);
  }
  function key(event) {
    if (!live) return;
    const steps = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: 25, PageDown: -25 };
    let next;
    if (event.key in steps) next = value + steps[event.key];
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    else return;
    event.preventDefault();
    value = clamp(next);
    onchange?.(value);
  }
</script>

<div data-el="kiste/fill-level" class={['inline-grid justify-items-center gap-1', className]}>
  <div
    role="slider"
    tabindex={live ? 0 : -1}
    aria-label={label}
    aria-readonly={readonly ? 'true' : undefined}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={value}
    aria-valuetext="{value} Prozent"
    aria-disabled={disabled ? 'true' : undefined}
    aria-describedby={disabled && reason ? `grund-${uid}` : undefined}
    title={disabled && reason ? reason : undefined}
    class={[
      'group/pegel grid touch-none justify-items-center gap-1 select-none outline-none',
      live && 'cursor-ns-resize',
      disabled && 'pointer-events-none opacity-45',
    ]}
    data-zieht={dragging ? '' : undefined}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    onkeydown={key}
  >
    <span bind:this={vessel} class={FILL_VESSEL} style:--ki-stand={value}>
      <span
        class="absolute inset-x-0 -mb-0.5 h-1 bg-ki-messing group-focus-visible/pegel:-mb-[3px] group-focus-visible/pegel:h-1.5 group-data-zieht/pegel:-mb-[3px] group-data-zieht/pegel:h-1.5"
        style:bottom="{value}%"
        aria-hidden="true"
      ></span>
    </span>
    <span class="ki-zahl text-ki-klein whitespace-nowrap text-ki-tinte-weich" aria-hidden="true">
      <b class="font-semibold text-ki-tinte group-focus-visible/pegel:font-bold group-data-zieht/pegel:font-bold">{value}</b> %
    </span>
  </div>
  {#if caption}<span class="text-ki-klein text-ki-tinte-leise">{caption}</span>{/if}
  {#if disabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
</div>
