<script>
  // atelier/breadcrumb - Brotkrumen (G5 .at-brotkrumen): Glieder als durchsichtige Knöpfe 20 px in --at-text-2,
  // Überfahren und Fokus --at-hover mit --at-text; Trennzeichen fa-chevron-right 9 px in --at-text-3; das letzte
  // Glied ist die aktuelle Stelle (aria-current, --at-text 600). Lange Namen kürzen mit vollem Namen im Hinweis.
  // Mit max kürzt ein langer Pfad in der Mitte zu einem Knopf fa-ellipsis, der die ausgelassenen Glieder als
  // Aufklappmenü zeigt (B3). Bei großer Schrift bricht der Pfad um, statt abgeschnitten zu werden.
  import Icon from '../foundations/Icon.svelte';
  import MenuButton from '../overlays/MenuButton.svelte';
  import { CRUMB, CRUMB_CURRENT, CRUMB_SEPARATOR } from './classes.js';

  /**
   * @typedef {{ label: string, icon?: string, iconVariant?: 'solid' | 'regular', href?: string, value?: string }} Crumb
   * @type {{ items: Crumb[], label?: string, max?: number, onnavigate?: (item: Crumb, index: number) => void, class?: string }}
   */
  let { items, label = 'Pfad', max = 0, onnavigate, class: className = '' } = $props();

  // Bei Überlänge: erstes Glied, Auslassung, die letzten max - 1 Glieder
  const collapsed = $derived(max > 1 && items.length > max);
  const hidden = $derived(collapsed ? items.slice(1, items.length - (max - 1)) : []);
  const shown = $derived(
    collapsed
      ? [{ item: items[0], index: 0 }, null, ...items.slice(items.length - (max - 1)).map((item, k) => ({ item, index: items.length - (max - 1) + k }))]
      : items.map((item, index) => ({ item, index })),
  );
  const menuItems = $derived(hidden.map((item, k) => ({ id: String(k + 1), label: item.label, icon: item.icon ?? 'folder', iconVariant: item.iconVariant ?? 'regular' })));

  /** @param {MouseEvent} event @param {Crumb} item @param {number} index */
  function go(event, item, index) {
    if (!item.href) event.preventDefault();
    onnavigate?.(item, index);
  }
</script>

{#snippet glied(/** @type {Crumb} */ item)}
  {#if item.icon}<Icon name={item.icon} variant={item.iconVariant} />{/if}<span class="truncate">{item.label}</span>
{/snippet}

<nav data-el="atelier/breadcrumb" aria-label={label} class={['min-w-0', className]}>
  <ol class="m-0 flex min-w-0 list-none flex-wrap items-center gap-x-at-l2 gap-y-at-l2 p-0 text-at-text-2">
    {#each shown as entry, k (entry ? `g${entry.index}` : 'auslassung')}
      <li class="inline-flex min-w-0 items-center gap-at-l2">
        {#if k > 0}<span class={CRUMB_SEPARATOR}><Icon name="chevron-right" /></span>{/if}
        {#if entry === null}
          <MenuButton
            label="Ausgelassene Ordner"
            icon="ellipsis"
            iconOnly
            iconSize="xs"
            items={menuItems}
            onselect={(m) => onnavigate?.(hidden[Number(m.id) - 1], Number(m.id))}
          />
        {:else if entry.index === items.length - 1}
          <span aria-current="page" class={CRUMB_CURRENT} title={entry.item.label}>
            {#if entry.item.icon}<Icon name={entry.item.icon} variant={entry.item.iconVariant} />{/if}<span class="truncate">{entry.item.label}</span>
          </span>
        {:else}
          {#if entry.item.href}
            <a href={entry.item.href} title={entry.item.label} onclick={(e) => go(e, entry.item, entry.index)} class={CRUMB}>
              {@render glied(entry.item)}
            </a>
          {:else}
            <button type="button" title={entry.item.label} onclick={(e) => go(e, entry.item, entry.index)} class={CRUMB}>
              {@render glied(entry.item)}
            </button>
          {/if}
        {/if}
      </li>
    {/each}
  </ol>
</nav>
