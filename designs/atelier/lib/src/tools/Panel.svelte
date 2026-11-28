<script>
  // atelier/panel - Tafel mit Kopf, Reitern und Menü (B10 .pgruppe): Reiterzeile 26 px auf --at-leiste, der aktive
  // Reiter hat die Fläche der Tafel und Schrift 600, hintere Reiter leise; rechts das Tafelmenü (fa-bars, Menü B3) und
  // Einklappen (fa-angles-up). Bei großer Schrift brechen die Reiter um, statt gekürzt zu werden. Inhalt mit
  // Innenrand 6 px 8 px und 4 px Lücke rollt in sich; Fuß (Snippet footer) als Werkzeugleiste mit Symbolknöpfen.
  // floating ist die schwebende Tafel (Schatten der Tafel, Schließen statt Einklappen, Esc schließt). dropTarget
  // zeigt einen Reiter als Ablageziel beim Ziehen (Fläche in Hilfslinienfarbe, Abweichung B10), dragging die Tafel
  // im Zug (Deckkraft 0,9, kein Ring). Reiter: Pfeile wechseln sofort, Pos1 und Ende; ohne Reiter steht title allein.
  // shrink gibt den Vorrang beim Schrumpfen in einer zu knappen Tafelspalte (Gewicht wie flex-shrink: 0 nie, 1 normal,
  // höher gibt eher Platz ab); die Reiterzeile bleibt stehen, der Inhalt rollt. minHeight ist die Untergrenze dabei
  // (Zahl in px bei Faktor 1, wächst mit der Schrift, oder eine CSS-Länge), etwa Kopf und drei Zeilen; ohne minHeight
  // bleibt die Reiterzeile. Ohne shrink wie bisher: grow wächst und schrumpft, sonst behält die Tafel ihre Höhe.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import MenuButton from '../overlays/MenuButton.svelte';
  import Toolbar from './Toolbar.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { PANEL, PANEL_FLOATING, PANEL_TABS, PANEL_TAB, PANEL_TAB_IDLE, PANEL_TAB_ON, PANEL_TAB_TARGET, PANEL_BODY } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, count?: number }} Tab
   * @type {{
   *   tabs?: Tab[], active?: string, title?: string, collapsed?: boolean, collapsible?: boolean, floating?: boolean,
   *   grow?: boolean, shrink?: number, minHeight?: number | string, menu?: import('../overlays/MenuList.svelte').MenuEntry[], onmenu?: (entry: any) => void,
   *   dropTarget?: string, dragging?: boolean, onclose?: () => void, onchange?: (id: string) => void,
   *   footerLabel?: string, class?: string, bodyClass?: string,
   *   children: import('svelte').Snippet<[string]>, footer?: import('svelte').Snippet
   * }}
   */
  let {
    tabs = [],
    active = $bindable(tabs[0]?.id),
    title,
    collapsed = $bindable(false),
    collapsible = true,
    floating = false,
    grow = false,
    shrink,
    minHeight,
    menu,
    onmenu,
    dropTarget,
    dragging = false,
    onclose,
    onchange,
    footerLabel,
    class: className = '',
    bodyClass = '',
    children,
    footer,
  } = $props();

  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const refs = $state([]);
  const activeTab = $derived(tabs.find((t) => t.id === active) ?? tabs[0]);
  const name = $derived(activeTab?.label ?? title ?? 'Tafel');
  /** Untergrenze der Höhe beim Schrumpfen: Zahl in px bei Faktor 1 (mit der Schrift), sonst die Länge selbst */
  const floor = $derived(
    minHeight === undefined ? undefined : typeof minHeight === 'number' ? `calc(${minHeight / 16}rem * var(--at-faktor))` : minHeight,
  );

  /** @param {number} i */
  function pick(i) {
    const tab = tabs[i];
    if (!tab || tab.id === active) return;
    active = tab.id;
    collapsed = false;
    onchange?.(tab.id);
  }
  /** @param {KeyboardEvent} event @param {number} i */
  function keydown(event, i) {
    const next = rovingIndex(event, i, tabs.length, { orientation: 'horizontal' });
    if (next === -1) return;
    pick(next);
    refs[next]?.focus();
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions (Esc schließt die schwebende Tafel, wo der Fokus darin auch liegt) -->
<section
  data-el="atelier/panel"
  aria-label={name}
  class={[PANEL, floating && PANEL_FLOATING, grow && !collapsed && 'flex-[1_1_auto]', !grow && 'flex-none', dragging && 'opacity-90', className]}
  style:flex-shrink={shrink === undefined || collapsed ? undefined : String(shrink)}
  style:min-height={(!collapsed && floor) || (shrink === undefined ? undefined : 'var(--at-h-reiterzeile)')}
  onkeydown={(e) => {
    if (floating && e.key === 'Escape' && onclose) {
      e.stopPropagation();
      onclose();
    }
  }}
>
  <div class={PANEL_TABS}>
    {#if tabs.length}
      <div role="tablist" aria-label="Tafeln" class="flex min-w-0 flex-wrap">
        {#each tabs as tab, i (tab.id)}
          {@const on = tab.id === activeTab?.id}
          <button
            bind:this={refs[i]}
            type="button"
            role="tab"
            id={`${uid}-reiter-${tab.id}`}
            aria-selected={on}
            aria-controls={`${uid}-inhalt`}
            tabindex={on ? 0 : -1}
            onclick={() => pick(i)}
            onkeydown={(e) => keydown(e, i)}
            class={[PANEL_TAB, on ? PANEL_TAB_ON : PANEL_TAB_IDLE, dropTarget === tab.id && PANEL_TAB_TARGET, 'gap-at-l5']}
          >
            {#if tab.icon}<Icon name={tab.icon} />{/if}{tab.label}{#if tab.count !== undefined}<Counter value={tab.count} tone="leise" />{/if}
          </button>
        {/each}
      </div>
    {:else if title}
      <h3 class={[PANEL_TAB, PANEL_TAB_ON, 'm-0 shadow-none']}>{title}</h3>
    {/if}
    <span class="min-w-at-l4 flex-[1_0_0]"></span>
    <span class="flex items-start">
      {#if menu?.length}
        <MenuButton label={`Tafelmenü ${name}`} icon="bars" iconOnly iconSize="tab" align="end" items={menu} onselect={onmenu} />
      {/if}
      {#if floating}
        <CloseButton size="tab" label={`${name} schließen`} onclick={() => onclose?.()} />
      {:else if collapsible}
        <IconButton
          size="tab"
          label={collapsed ? `${name} aufklappen` : `${name} einklappen`}
          icon={collapsed ? 'angles-down' : 'angles-up'}
          aria-expanded={!collapsed}
          aria-controls={`${uid}-inhalt`}
          onclick={() => (collapsed = !collapsed)}
        />
      {/if}
    </span>
  </div>
  {#if !collapsed}
    <div
      id={`${uid}-inhalt`}
      role={tabs.length ? 'tabpanel' : undefined}
      aria-labelledby={tabs.length && activeTab ? `${uid}-reiter-${activeTab.id}` : undefined}
      class={[PANEL_BODY, grow && 'flex-1', bodyClass]}
    >
      {@render children(activeTab?.id ?? '')}
    </div>
    {#if footer}
      <Toolbar label={footerLabel ?? `${name}: Befehle`} variant="fuss">{@render footer()}</Toolbar>
    {/if}
  {/if}
</section>
