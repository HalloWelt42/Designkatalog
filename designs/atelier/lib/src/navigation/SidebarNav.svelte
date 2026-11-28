<script>
  // atelier/sidebar-nav - Seitenleiste (E1 .nav im Werkbankmaß, G3 Liste der Bereiche): Gruppen mit Kopfzeile
  // (Großbuchstaben 11 px, --at-text-3), Einträge 24 px mit Symbol (--at-text-2), Name und Zahl als Marke rechts.
  // Gewählt --at-wahl mit Schrift 600 und Symbol in --at-akzent; Überfahren und Fokus --at-hover. Einträge sind Knöpfe
  // (onchange) oder Verweise (href, aria-current). Gesperrte Einträge nennen ihren Grund als Kurzinfo (F3).
  // collapsed zeigt nur die Symbole (Spalte wie die Symbolleiste eingeklappter Tafeln), der Name steht dann als
  // Kurzinfo daneben. Tastatur: Pfeil hoch und runter, Pos1 und Ende; nur der gewählte Eintrag liegt in der Tab-Folge.
  // Ohne eigene Fläche und Breite: die gibt der Ort (Tafel, Dialogspalte).
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Divider from '../layout/Divider.svelte';
  import Reason from '../helpers/Reason.svelte';
  import Tooltip from '../overlays/Tooltip.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { TIP_ANCHOR, VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { HEADLINE } from '../foundations/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { NAV_ITEM, NAV_ITEM_ICON, NAV_IDLE, NAV_ACTIVE, NAV_ICON } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', count?: number | string,
   *   href?: string, disabled?: boolean, reason?: string }} NavItem
   * @type {{
   *   groups: { title?: string, items: NavItem[] }[], value?: string, label: string, collapsed?: boolean,
   *   onchange?: (value: string) => void, class?: string
   * }}
   */
  let { groups, value = $bindable(), label, collapsed = false, onchange, class: className = '' } = $props();

  const uid = $props.id();
  /** @type {HTMLElement} */
  let root;
  const all = $derived(groups.flatMap((g) => g.items));
  const focusIndex = $derived(Math.max(0, all.findIndex((item) => item.value === value)));

  /** @param {MouseEvent} event @param {NavItem} item */
  function choose(event, item) {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    if (!item.href) event.preventDefault();
    if (item.value === value) return;
    value = item.value;
    onchange?.(item.value);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const list = /** @type {HTMLElement[]} */ ([...root.querySelectorAll('[data-eintrag]')]);
    const index = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    if (index === -1) return;
    const next = rovingIndex(event, index, list.length, { orientation: 'vertical' });
    if (next !== -1) list[next].focus();
  }
</script>

<nav bind:this={root} data-el="atelier/sidebar-nav" aria-label={label} class={['flex min-w-0 flex-col py-at-l4', className]}>
  {#each groups as group, g (group.title ?? g)}
    {#if collapsed}
      {#if g > 0}<Divider class="mx-at-l6" />{/if}
    {:else if group.title}
      <p class={[HEADLINE, 'px-at-l8 pt-at-l8 pb-at-l2 whitespace-nowrap']}>{group.title}</p>
    {/if}
    <ul class="m-0 list-none p-0">
      {#each group.items as item (item.value)}
        {@const active = item.value === value}
        {@const index = all.indexOf(item)}
        {@const reasonId = `${uid}-grund-${index}`}
        {#snippet eintrag()}
          <svelte:element
            this={item.href ? 'a' : 'button'}
            data-eintrag
            href={item.href && !item.disabled ? item.href : undefined}
            type={item.href ? undefined : 'button'}
            role={item.href && item.disabled ? 'link' : undefined}
            tabindex={index === focusIndex ? 0 : -1}
            aria-current={active ? (item.href ? 'page' : 'true') : undefined}
            aria-disabled={item.disabled ? 'true' : undefined}
            aria-describedby={item.disabled && item.reason ? reasonId : undefined}
            onclick={(/** @type {MouseEvent} */ e) => choose(e, item)}
            {onkeydown}
            class={[collapsed ? NAV_ITEM_ICON : NAV_ITEM, active ? NAV_ACTIVE : NAV_IDLE, DISABLED]}
          >
            {#if item.icon}<Icon name={item.icon} variant={item.iconVariant} class={collapsed ? '' : [NAV_ICON, active && 'text-at-akzent']} />{/if}
            {#if collapsed}
              <span class={VISUALLY_HIDDEN}>{item.label}</span>
            {:else}
              <span class="min-w-0 flex-1 truncate">{item.label}</span>
              {#if item.count !== undefined}<Counter value={item.count} boxed class="font-normal text-at-text-2" />{/if}
            {/if}
          </svelte:element>
        {/snippet}
        <li class={item.disabled && item.reason ? TIP_ANCHOR : ''}>
          {#if collapsed}
            <Tooltip text={item.label} reason={item.disabled ? item.reason : undefined} placement="rechts" class="w-full">{@render eintrag()}</Tooltip>
          {:else}
            {@render eintrag()}
            {#if item.disabled && item.reason}<Reason id={reasonId} text={item.reason} />{/if}
          {/if}
        </li>
      {/each}
    </ul>
  {/each}
</nav>
