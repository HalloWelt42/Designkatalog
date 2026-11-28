<script>
  // dateiregie/breadcrumb - Pfad waagrecht (Abschnitt 4, Vorschlag zum Ordnerweg aus B5): Teile als kleine stille
  // Knöpfe (28 px), dazwischen fa-chevron-right in --dr-text-3, der letzte Teil (aria-current="page") als Text in
  // Akzent 600. Teile mit href werden Verweise, sonst Knöpfe (onselect). Lange Pfade brechen um, statt abgeschnitten
  // zu werden; mit max werden mittlere Teile hinter einem Knopf "…" zusammengefasst, der sie wieder aufklappt.
  // Das erste Teil kann ein Symbol tragen (etwa den Stammordner).
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { CRUMB_LIST, CRUMB_SEPARATOR, CRUMB_CURRENT } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, href?: string, icon?: string, iconVariant?: 'solid' | 'regular' }} Crumb
   * @type {{ items: Crumb[], onselect?: (id: string) => void, max?: number, label?: string, class?: string }}
   */
  let { items, onselect, max = 0, label = 'Pfad', class: className = '' } = $props();

  let expanded = $state(false);
  const collapsed = $derived(!expanded && max > 2 && items.length > max);
  // zusammengefasst: erstes Teil, "…", die letzten max - 2 Teile
  const visible = $derived(
    collapsed ? [items[0], null, ...items.slice(items.length - (max - 2))] : items,
  );
  const hidden = $derived(collapsed ? items.slice(1, items.length - (max - 2)) : []);
</script>

<nav data-el="dateiregie/breadcrumb" aria-label={label} class={['min-w-0', className]}>
  <ol class={CRUMB_LIST}>
    {#each visible as item, i (item?.id ?? 'mehr')}
      <li class="flex min-w-0 items-center gap-1">
        {#if i > 0}<Icon name="chevron-right" class={CRUMB_SEPARATOR} />{/if}
        {#if item === null}
          <Button
            size="sm"
            variant="quiet"
            aria-label="{hidden.length} weitere Ordner zeigen: {hidden.map((h) => h.label).join(', ')}"
            onclick={() => (expanded = true)}
          >…</Button>
        {:else if i === visible.length - 1}
          <span class={CRUMB_CURRENT} aria-current="page">
            {#if item.icon}<Icon name={item.icon} variant={item.iconVariant} class="text-dr-ordner" />{/if}
            <span class="min-w-0 dr-umbruch">{item.label}</span>
          </span>
        {:else}
          <Button
            size="sm"
            variant="quiet"
            href={item.href}
            icon={item.icon}
            iconVariant={item.iconVariant}
            onclick={item.href ? undefined : () => onselect?.(item.id)}
          >
            {item.label}
          </Button>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
