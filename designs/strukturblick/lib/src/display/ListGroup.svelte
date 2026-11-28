<script>
  // strukturblick/list-group - Listengruppe (.ez-liste, .an-ud-liste, .eintrag): Einträge untereinander mit Haarlinie,
  // vorn optional ein Symbol oder Snippet lead (Avatar), Name mit Nebenzeile in Etikettgröße, rechts Zahl oder Abzeichen
  // (Snippet aside). Hover weicher Akzent. Mit onselect ist die Liste wählbar (role listbox, Pfeiltasten wandern, Enter
  // wählt), der gewählte Eintrag ist Creme (Dunkel weicher Akzent). Mit href je Eintrag sind es Verweise.
  // Name und Nebenzeile kürzen mit Auslassung; wrap lässt beide umbrechen (große Schrift, schmale Spalten).
  // Wählbare Einträge und Verweise sind auf Tippgeräten mindestens 44 px hoch.
  import Icon from '../foundations/Icon.svelte';
  import Counter from './Counter.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS_RING_INSET, TOUCH_ROW, WRAP_WORDS } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, label: string, meta?: string, icon?: string, count?: number, href?: string, disabled?: boolean, mono?: boolean }} Item
   * @type {{ items: Item[], selected?: string, onselect?: (item: Item) => void, label?: string, wrap?: boolean, class?: string,
   *   lead?: import('svelte').Snippet<[Item]>, aside?: import('svelte').Snippet<[Item]> }}
   */
  let { items, selected = $bindable(''), onselect, label, wrap = false, class: className = '', lead, aside } = $props();
  const line = $derived(wrap ? WRAP_WORDS : 'truncate');

  /** @type {HTMLElement[]} */
  const nodes = [];
  const current = $derived(Math.max(0, items.findIndex((i) => i.id === selected)));
  const selectable = $derived(!!onselect);

  function choose(item) {
    if (item.disabled) return;
    selected = item.id;
    onselect?.(item);
  }
  function onkeydown(event, i) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(items[i]);
      return;
    }
    const next = rovingIndex(event, i, items.length, { orientation: 'vertical', isDisabled: (k) => !!items[k].disabled });
    if (next === -1) return;
    nodes[next]?.focus();
  }
</script>

{#snippet body(item)}
  {#if lead}{@render lead(item)}{:else if item.icon}<Icon name={item.icon} fixed class="text-sb-text-3" />{/if}
  <span class="flex min-w-0 flex-1 flex-col gap-px">
    <span class={[line, item.mono && 'font-sb-mono', item.id === selected && 'font-semibold']}>{item.label}</span>
    {#if item.meta}<span class={[line, 'text-sb-marke text-sb-text-3']}>{item.meta}</span>{/if}
  </span>
  {#if aside}{@render aside(item)}{:else if item.count !== undefined}<Counter value={item.count} />{/if}
{/snippet}

<ul
  data-el="strukturblick/list-group"
  role={selectable ? 'listbox' : undefined}
  aria-label={label}
  class={['m-0 flex list-none flex-col p-0 text-sb-klein', className]}
>
  {#each items as item, i (item.id)}
    {@const row = [
      'flex min-h-(--sb-zeile) items-center gap-2 px-2 py-1.5 text-sb-text-1 no-underline sb-linie-unten',
      item.disabled ? 'opacity-45' : 'cursor-pointer hover:bg-sb-akzent-weich',
      (selectable || item.href) && TOUCH_ROW,
      item.id === selected && 'bg-sb-gewaehlt',
      FOCUS_RING_INSET,
    ]}
    {#if selectable}
      <li
        bind:this={nodes[i]}
        role="option"
        aria-selected={item.id === selected}
        aria-disabled={item.disabled}
        tabindex={i === current ? 0 : -1}
        class={row}
        onclick={() => choose(item)}
        onkeydown={(e) => onkeydown(e, i)}
      >
        {@render body(item)}
      </li>
    {:else if item.href}
      <li><a href={item.href} class={row}>{@render body(item)}</a></li>
    {:else}
      <li class={[row, 'cursor-default hover:bg-transparent']}>{@render body(item)}</li>
    {/if}
  {/each}
</ul>
