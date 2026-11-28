<script>
  // kiste/nav - Navigationsliste (.r-nav, 3.2): senkrechte Reihe aus Einträgen (NavItem) mit 2 px Lücke, Gruppen als
  // Mono-Beschriftung in Großbuchstaben ("Stammdaten"). items ist eine Liste aus Einträgen und Gruppenköpfen
  // ({ heading }). value ist der aktive Eintrag (aria-current), onselect meldet die Wahl. collapsed zeigt nur Symbole
  // (Gruppenköpfe entfallen, die Zahl wird zur Marke am Symbol). Jeder Eintrag liegt in der Tab-Folge wie ein Verweis.
  import NavItem from './NavItem.svelte';
  import { NAV_GROUP } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', count?: number | string,
   *   countLabel?: string, href?: string, disabled?: boolean, reason?: string, level?: number }} Item
   * @typedef {{ heading: string }} Heading
   * @type {{
   *   items: (Item | Heading)[], value?: string, label: string, collapsed?: boolean, onselect?: (id: string) => void,
   *   current?: 'page' | 'location', class?: string
   * }}
   */
  let { items, value = $bindable(), label, collapsed = false, onselect, current = 'page', class: className = '' } = $props();

  /** @param {Item} item @param {MouseEvent} event */
  function choose(item, event) {
    if (item.href?.startsWith('#')) event.preventDefault();
    value = item.id;
    onselect?.(item.id);
  }
</script>

<nav data-el="kiste/nav" aria-label={label} class={['flex flex-col gap-0.5', className]}>
  {#each items as item, i ('heading' in item ? `h-${i}` : item.id)}
    {#if 'heading' in item}
      {#if !collapsed}<span class={NAV_GROUP}>{item.heading}</span>{:else}<span class="mx-3 my-2 h-px bg-ki-papier-linie" aria-hidden="true"></span>{/if}
    {:else}
      <NavItem
        label={item.label}
        icon={item.icon}
        iconVariant={item.iconVariant}
        count={item.count}
        countLabel={item.countLabel}
        href={item.href}
        level={item.level}
        disabled={item.disabled}
        reason={item.reason}
        active={item.id === value}
        {current}
        {collapsed}
        onclick={(e) => choose(item, e)}
      />
    {/if}
  {/each}
</nav>
