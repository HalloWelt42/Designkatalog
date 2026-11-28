<script>
  // mirage/segmented - Segmentwahl (segmented-toggle E6, Monat/Jahr): graue Pille, gewählte Taste weiß
  // mit leichtem Schatten (dunkel Zink-700), übrige grau mit dunklerem Text beim Überfahren.
  // Optional eine Spar-Marke oben rechts an einer Option. Pfeiltasten wählen die Nachbaroption.
  import { FOCUS_RING } from '../overlays/classes.js';
  import { rovingIndex } from './roving.js';

  /**
   * @typedef {{ value: string, label: string, badge?: string, disabled?: boolean }} SegmentOption
   * @type {{ options: SegmentOption[], value?: string, onchange?: (value: string) => void, label?: string, full?: boolean, class?: string }}
   */
  // full: füllt die ganze Breite, alle Teile gleich breit. Bei großer Schrift (Variante schrift-gross)
  // brechen die Teile in eine weitere Zeile um statt über den Rand zu laufen, der Radius bleibt rund.
  let { options, value = $bindable(), onchange, label = 'Auswahl', full = false, class: className = '' } = $props();

  /** @type {HTMLButtonElement[]} */ const buttons = [];

  const current = $derived(Math.max(0, options.findIndex((option) => option.value === value)));

  function select(index) {
    const option = options[index];
    if (!option || option.disabled) return;
    value = option.value;
    onchange?.(option.value);
  }

  function keydown(event, index) {
    const next = rovingIndex(event, index, options.length, (i) => !!options[i].disabled);
    if (next === -1) return;
    select(next);
    buttons[next]?.focus();
  }
</script>

<div
  data-el="mirage/segmented"
  role="radiogroup"
  aria-label={label}
  class={[full ? 'flex w-full' : 'inline-flex', 'max-w-full items-center gap-1 rounded-full bg-gray-100 p-1 schrift-gross:flex-wrap schrift-gross:rounded-[1.75rem] dark:bg-mirage', className]}
>
  {#each options as option, i (option.value)}
    <button
      bind:this={buttons[i]}
      type="button"
      role="radio"
      aria-checked={i === current}
      tabindex={i === current ? 0 : -1}
      disabled={option.disabled}
      class={[
        'relative rounded-full px-5 py-2 text-sm font-medium transition pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:opacity-50',
        full && 'flex-1',
        i === current ? 'bg-white text-black shadow-sm dark:bg-zinc-700 dark:text-white' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300',
        FOCUS_RING,
      ]}
      onclick={() => select(i)}
      onkeydown={(event) => keydown(event, i)}
    >
      {option.label}
      {#if option.badge}
        <span class="absolute -top-2.5 -right-2 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">{option.badge}</span>
      {/if}
    </button>
  {/each}
</div>
