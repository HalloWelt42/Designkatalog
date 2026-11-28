<script>
  // atelier/list-group - Listengruppe (C6 Verlauf, C7 Maskenliste, C10 Aufträge): Zeilen 24 px mit Symbol (22 px),
  // Wort und Zusatz in Chakra Petch leise rechts, wahlweise eine Unterzeile 11 px. Art feld steht auf --at-feld mit
  // 1 px Rand (Liste in einer Tafel), tafel ohne Rand bündig in der Tafel (Verlauf). Mit onselect oder selected ist sie
  // eine Einfachwahl (listbox): Klick, Pfeile hoch und runter, Pos1 und Ende wählen; gewählt --at-wahl, Überfahren
  // --at-hover, Fokus als Fläche. muted zeigt spätere Schritte leise (rückgängig gemacht). Gesperrte Zeilen reagieren
  // nicht und nennen den Grund als zweite Zeile. Ohne Wahl ist sie eine einfache Liste.
  import Icon from '../foundations/Icon.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS, FOCUS_SELECTED, TIP_REASON } from '../helpers/classes.js';
  import { LIST_ROW } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', meta?: string, sub?: string,
   *   muted?: boolean, disabled?: boolean, reason?: string }} ListItem
   * @type {{ items: ListItem[], selected?: string, onselect?: (id: string) => void, variant?: 'feld' | 'tafel',
   *   label: string, class?: string, media?: import('svelte').Snippet<[ListItem]> }}
   */
  let { items, selected = $bindable(), onselect, variant = 'feld', label, class: className = '', media } = $props();

  const selectable = $derived(selected !== undefined || !!onselect);
  const frame = { feld: 'border border-at-rand bg-at-feld', tafel: '' };
  /** @type {HTMLElement[]} */
  const rows = [];

  const focusIndex = $derived(Math.max(0, items.findIndex((i) => i.id === selected)));

  function choose(item) {
    if (item.disabled) return;
    selected = item.id;
    onselect?.(item.id);
  }

  function onkeydown(event, index) {
    const next = rovingIndex(event, index, items.length, { orientation: 'vertical', isDisabled: (i) => !!items[i].disabled });
    if (next !== -1) {
      choose(items[next]);
      rows[next]?.focus();
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      choose(items[index]);
    }
  }
</script>

{#snippet inhalt(item)}
  <span class={['grid place-items-center text-at-einheit text-at-text-2', item.disabled && 'opacity-45']}>
    {#if media}{@render media(item)}{:else if item.icon}<Icon name={item.icon} variant={item.iconVariant} />{/if}
  </span>
  <span class="min-w-0">
    <span class={['block truncate', item.disabled && 'opacity-45']}>{item.label}</span>
    {#if item.sub}<span class={['block truncate text-at-einheit text-at-text-3', item.disabled && 'opacity-45']}>{item.sub}</span>{/if}
    <!-- Grund ohne Deckkraft der Sperre, damit er lesbar bleibt -->
    {#if item.disabled && item.reason}<span class={[TIP_REASON, 'text-at-einheit']}>{item.reason}</span>{/if}
  </span>
  {#if item.meta}<span class={['font-at-zahl text-at-status whitespace-nowrap text-at-text-3', item.disabled && 'opacity-45']}>{item.meta}</span>{:else}<span></span>{/if}
{/snippet}

{#if selectable}
  <div data-el="atelier/list-group" role="listbox" aria-label={label} class={['flex min-w-0 flex-col', frame[variant], className]}>
    {#each items as item, i (item.id)}
      {@const on = item.id === selected}
      <div
        bind:this={rows[i]}
        role="option"
        aria-selected={on}
        aria-disabled={item.disabled ? 'true' : undefined}
        tabindex={i === focusIndex ? 0 : -1}
        onclick={() => choose(item)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[
          LIST_ROW,
          'cursor-pointer',
          on ? ['bg-at-wahl text-at-text', FOCUS_SELECTED] : [FOCUS, !item.disabled && 'hover:bg-at-hover'],
          item.muted && !on && 'text-at-text-3',
          item.disabled && 'cursor-default',
        ]}
      >
        {@render inhalt(item)}
      </div>
    {/each}
  </div>
{:else}
  <ul data-el="atelier/list-group" aria-label={label} class={['m-0 flex min-w-0 list-none flex-col p-0', frame[variant], className]}>
    {#each items as item (item.id)}
      <li class={[LIST_ROW, item.muted && 'text-at-text-3']}>{@render inhalt(item)}</li>
    {/each}
  </ul>
{/if}
