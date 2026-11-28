<script>
  // dateiregie/list-group - Listengruppe (Vorgabe E2 .liste-eintraege, F1): Einträge mindestens 44 px, Lücke 2 px,
  // je Eintrag fett ein Titel (wahlweise mit Symbol in Akzent) und darunter klein eine Angabe (13 px Nebentext);
  // wahlweise eine Leuchte oder ein Problemsatz (Raute in Gefahrfarbe). Wählbar (mode select): Klick oder Pfeiltasten,
  // gewählt weicher Akzent (aria-pressed), Hover --dr-flaeche-2, Fokus als Fläche. Gesperrte Einträge 0,5.
  // mode static zeigt reine Zeilen mit Linie dazwischen. framed setzt die Liste in einen Rahmen, maxHeight rollt.
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from './StatusLight.svelte';
  import { roving } from '../helpers/roving.js';
  import { LIST_GROUP, LIST_GROUP_ITEM, LIST_GROUP_IDLE, LIST_GROUP_SELECTED, LIST_GROUP_STATIC, LIST_GROUP_FRAME } from './classes.js';

  /**
   * @typedef {{ id: string, title: string, meta?: string, icon?: string, iconVariant?: 'solid' | 'regular',
   *   led?: { tone: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', text: string }, problem?: string, disabled?: boolean }} Item
   * @type {{ items: Item[], value?: string | null, onselect?: (id: string) => void, mode?: 'select' | 'static',
   *   label: string, framed?: boolean, maxHeight?: 'none' | 'sm' | 'md', class?: string }}
   */
  let { items, value = $bindable(null), onselect, mode = 'select', label, framed = false, maxHeight = 'none', class: className = '' } = $props();

  const heights = { none: '', sm: 'max-h-60 overflow-auto', md: 'max-h-96 overflow-auto' };

  /** @param {Item} item */
  function choose(item) {
    value = item.id;
    onselect?.(item.id);
  }
  /** @param {HTMLElement} node @param {boolean} on */
  const arrows = (node, on) => (on ? roving(node, { selector: 'button:not([disabled])', orientation: 'vertical' }) : undefined);
</script>

{#snippet body(/** @type {Item} */ item)}
  <span class="flex min-w-0 items-center gap-2 font-semibold dr-umbruch">
    {#if item.icon}<Icon name={item.icon} variant={item.iconVariant ?? 'solid'} class="text-dr-akzent" />{/if}{item.title}
  </span>
  {#if item.meta}<small class="text-dr-marke text-dr-text-2 font-normal">{item.meta}</small>{/if}
  {#if item.led}<small class="text-dr-marke text-dr-text-2 font-normal"><StatusLight tone={item.led.tone}>{item.led.text}</StatusLight></small>{/if}
  {#if item.problem}<small class="text-dr-marke dr-problem font-normal"><StatusLight tone="fehler">{item.problem}</StatusLight></small>{/if}
{/snippet}

<div
  data-el="dateiregie/list-group"
  role={mode === 'select' ? 'group' : 'list'}
  aria-label={label}
  use:arrows={mode === 'select'}
  class={[mode === 'select' ? LIST_GROUP : 'grid', framed && [LIST_GROUP_FRAME, mode === 'select' && 'p-1'], heights[maxHeight], className]}
>
  {#each items as item (item.id)}
    {#if mode === 'select'}
      <button
        type="button"
        aria-pressed={item.id === value}
        disabled={item.disabled}
        onclick={() => choose(item)}
        class={[LIST_GROUP_ITEM, item.id === value ? LIST_GROUP_SELECTED : LIST_GROUP_IDLE]}
      >
        {@render body(item)}
      </button>
    {:else}
      <div role="listitem" class={LIST_GROUP_STATIC}>{@render body(item)}</div>
    {/if}
  {/each}
</div>
