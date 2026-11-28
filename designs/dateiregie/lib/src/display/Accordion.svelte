<script>
  // dateiregie/accordion - Akkordeon (Abschnitt 4, ergänzt): Köpfe wie Einträge (36 px, Hover --dr-flaeche-2) mit
  // Pfeil fa-chevron-down zu, fa-chevron-up offen rechts und aria-expanded; Inhalt darunter ohne Bewegung, 14 px
  // Nebentext; Linie --dr-rand zwischen den Teilen. Mehrere Teile dürfen offen sein (multiple), sonst schließt das
  // Öffnen die anderen. Pfeiltasten wandern zwischen den Köpfen. surface tafel setzt es in eine Tafel,
  // size gross ist die Form der häufigen Fragen (Frage 16 px 600).
  import Icon from '../foundations/Icon.svelte';
  import { roving } from '../helpers/roving.js';
  import { PANEL, DISCLOSURE_HEAD, DISCLOSURE_SIZES } from './classes.js';

  /**
   * @typedef {{ id: string, title: string, text?: string, icon?: string, disabled?: boolean }} Item
   * @type {{ items: Item[], open?: string[], multiple?: boolean, surface?: 'tafel' | 'keine', size?: 'md' | 'gross',
   *   headingLevel?: 2 | 3 | 4, class?: string, content?: import('svelte').Snippet<[Item]> }}
   */
  let { items, open = $bindable([]), multiple = true, surface = 'tafel', size = 'md', headingLevel = 3, class: className = '', content } = $props();

  const uid = $props.id();

  /** @param {string} id */
  function toggle(id) {
    if (open.includes(id)) open = open.filter((o) => o !== id);
    else open = multiple ? [...open, id] : [id];
  }
</script>

<div
  data-el="dateiregie/accordion"
  use:roving={{ selector: 'button[aria-expanded]:not([disabled])', orientation: 'vertical' }}
  class={['grid min-w-0', surface === 'tafel' && [PANEL.normal, 'p-1'], className]}
>
  {#each items as item, i (item.id)}
    {@const expanded = open.includes(item.id)}
    <div class={[i > 0 && 'border-t border-dr-rand', 'py-0.5']}>
      <svelte:element this={`h${headingLevel}`} class="m-0">
        <button
          type="button"
          id="{uid}-{item.id}-kopf"
          aria-expanded={expanded}
          aria-controls="{uid}-{item.id}"
          disabled={item.disabled}
          onclick={() => toggle(item.id)}
          class={[DISCLOSURE_HEAD, DISCLOSURE_SIZES[size], 'disabled:cursor-default disabled:opacity-50', expanded && 'text-dr-text']}
        >
          <span class="flex min-w-0 items-center gap-2 dr-umbruch">{#if item.icon}<Icon name={item.icon} class="text-dr-text-2" />{/if}{item.title}</span>
          <Icon name={expanded ? 'chevron-up' : 'chevron-down'} class="text-dr-marke text-dr-text-2" />
        </button>
      </svelte:element>
      <div id="{uid}-{item.id}" role="region" aria-labelledby="{uid}-{item.id}-kopf" hidden={!expanded} class="px-3 pt-1 pb-3 text-dr-klein text-dr-text-2">
        {#if content}{@render content(item)}{:else}{item.text}{/if}
      </div>
    </div>
  {/each}
</div>
