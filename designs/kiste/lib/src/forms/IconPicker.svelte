<script>
  // kiste/icon-picker - Symbol des Erscheinungsbilds wählen (B28, C28 .h-iconraster): Raster aus Kacheln ab Griffgröße
  // (48 / 34), so viele je Reihe wie passen, Papier weich mit leiser Linie, Symbol in weicher Tinte. Gewählt als
  // Tintenfläche, Hover (Rechner) Papier tief, Fokus Messingfläche. Unter dem Raster steht der Name der Wahl.
  // radiogroup: Pfeile wandern und wählen, Pos1 und Ende springen.
  import Icon from '../foundations/Icon.svelte';
  import { ICON_BUTTON_CORE, ICON_BUTTON_VARIANTS, BUTTON_PRESSED } from '../actions/classes.js';
  import { rovingIndex } from '../helpers/roving.js';

  /**
   * @type {{ value?: string, icons: { value: string, label: string }[], label?: string, onchange?: (value: string) => void, class?: string }}
   */
  let { value = $bindable(), icons, label = 'Symbol', onchange, class: className = '' } = $props();

  /** @type {HTMLButtonElement[]} */
  const parts = [];
  const index = $derived(Math.max(0, icons.findIndex((t) => t.value === value)));

  /** @param {number} i */
  function choose(i) {
    value = icons[i].value;
    onchange?.(value);
  }

  /** @param {KeyboardEvent} event @param {number} i */
  function onkeydown(event, i) {
    const next = rovingIndex(event, i, icons.length);
    if (next === -1) return;
    choose(next);
    parts[next]?.focus();
  }
</script>

<div data-el="kiste/icon-picker" class={['grid min-w-0 gap-2', className]}>
  <div role="radiogroup" aria-label={label} class="grid grid-cols-[repeat(auto-fill,minmax(var(--ki-griff),1fr))] gap-(--ki-iconraster-luecke)">
    {#each icons as icon, i (icon.value)}
      {@const on = icon.value === value}
      <button
        bind:this={parts[i]}
        type="button"
        role="radio"
        aria-checked={on}
        aria-label={icon.label}
        title={icon.label}
        tabindex={i === index ? 0 : -1}
        class={[ICON_BUTTON_CORE, on ? BUTTON_PRESSED : ICON_BUTTON_VARIANTS.standard, 'aspect-square w-full min-h-ki-griff']}
        onclick={() => choose(i)}
        onkeydown={(e) => onkeydown(e, i)}
      >
        <Icon name={icon.value} />
      </button>
    {/each}
  </div>
  <p class="text-ki-klein"><span class="text-ki-tinte-leise">Gewählt:</span> <span class="font-semibold">{icons[index]?.label}</span></p>
</div>
