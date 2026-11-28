<script>
  // dateiregie/menu, dateiregie/nav-dropdown - Aufklappmenü (Abschnitt 4): ein Knopf öffnet eine schwebende Tafel
  // (--dr-flaeche, --dr-rand, Ecke 6 px, schwebender Schatten, Innenrand 4 px) mit Einträgen von 36 px: Symbol,
  // Wort, Kürzel rechts in Chakra Petch (--dr-text-3). Trenner in --dr-rand, Gruppenüberschrift als Etikett,
  // gefährlicher Eintrag in --dr-gefahr, gewählter Eintrag einer Wahlgruppe mit fa-check (menuitemradio).
  // Gesperrte Einträge nennen ihren Grund sichtbar unter dem Wort (reason).
  // variant="nav": Menü der Kopfleiste (nav-dropdown), Auslöser randlos wie die Werkzeugknöpfe mit fa-chevron-down.
  // Tastatur: Enter, Leertaste oder Pfeil ab öffnen und setzen den Fokus auf den ersten Eintrag, Pfeil auf auf den
  // letzten; Pfeile, Pos1 und Ende wandern, Escape schließt und gibt den Fokus an den Knopf zurück, Tab schließt.
  // Klick außerhalb schließt. Die Tafel schwebt in der obersten Ebene (topLayer), fest zum Fenster am Knopf: unter ihm,
  // wenn unten Platz ist, sonst darüber (keepInViewport mit anchor); Rollbereiche und Tabellen schneiden sie nicht ab.
  // size sm (28 px), md (36 px), lg (44 px, Telefon: auch die Einträge 44 px mit Grundschrift).
  // preview zeigt sie offen im Fluss (Musterfläche).
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { menuKeydown, focusItem, onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { LAYER, MENU_PANEL, MENU_PANEL_FLOATING, MENU_ENTRY, MENU_ENTRY_SIZES, MENU_ENTRY_TONES, MENU_SHORTCUT, MENU_SEPARATOR, MENU_HEADING } from './classes.js';

  /**
   * @typedef {{ id?: string, label?: string, icon?: string, iconVariant?: 'solid' | 'regular', shortcut?: string,
   *   danger?: boolean, disabled?: boolean, reason?: string, checked?: boolean, separator?: boolean, heading?: string }} Item
   * @type {{
   *   label: string, items: Item[], onselect?: (id: string) => void, variant?: 'menu' | 'nav',
   *   icon?: string, iconVariant?: 'solid' | 'regular', iconOnly?: boolean, trigger?: 'standard' | 'quiet',
   *   size?: 'sm' | 'md' | 'lg', disabled?: boolean, open?: boolean, align?: 'start' | 'end', preview?: boolean, class?: string
   * }}
   */
  let {
    label,
    items,
    onselect,
    variant = 'menu',
    icon,
    iconVariant = 'solid',
    iconOnly = false,
    trigger = variant === 'nav' ? 'quiet' : 'standard',
    size = 'md',
    disabled = false,
    open = $bindable(false),
    align = 'start',
    preview = false,
    class: className = '',
  } = $props();

  const ids = { menu: 'dateiregie/menu', nav: 'dateiregie/nav-dropdown' };
  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let root = $state();
  /** @type {HTMLElement | undefined} */
  let panel = $state();
  const shown = $derived(open || preview);
  const radio = (/** @type {Item} */ item) => item.checked !== undefined;

  function triggerEl() {
    return /** @type {HTMLElement | null} */ (root?.querySelector('[aria-haspopup]') ?? null);
  }

  /** @param {'first' | 'last'} which */
  async function show(which = 'first') {
    open = true;
    await Promise.resolve();
    queueMicrotask(() => panel && focusItem(panel, which));
  }

  function close(returnFocus = true) {
    if (!open) return;
    open = false;
    if (returnFocus) triggerEl()?.focus();
  }

  /** @param {Item} item */
  function choose(item) {
    if (item.disabled || !item.id) return;
    onselect?.(item.id);
    if (!preview) close();
  }

  /** @param {KeyboardEvent} event */
  function ontriggerkey(event) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      show('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      show('last');
    }
  }

  /** @param {KeyboardEvent} event */
  function onpanelkey(event) {
    if (!panel) return;
    if (menuKeydown(event, panel)) return;
    if (event.key === 'Escape' && !preview) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Tab' && !preview) {
      close(false);
    }
  }

  $effect(() => {
    if (!open || preview) return;
    return onPointerOutside(() => [root], () => close(false));
  });

  const panelAttrs = $derived({
    id: `${id}-menue`,
    role: 'menu',
    'aria-label': label,
    tabindex: -1,
    onkeydown: onpanelkey,
  });

  const triggerAttrs = $derived({
    'aria-haspopup': 'menu',
    'aria-expanded': shown,
    'aria-controls': `${id}-menue`,
    onclick: () => (open ? close() : show()),
    onkeydown: ontriggerkey,
    disabled,
  });
</script>

<div bind:this={root} data-el={ids[variant]} class={['relative inline-block max-w-full', className]}>
  {#if iconOnly && icon}
    <IconButton {label} {icon} {iconVariant} variant={trigger} {size} {...triggerAttrs} />
  {:else}
    <Button
      variant={trigger}
      {size}
      {icon}
      {iconVariant}
      iconRight="chevron-down"
      class={variant === 'nav' ? 'font-medium!' : ''}
      {...triggerAttrs}
    >
      {label}
    </Button>
  {/if}
  {#if shown}
    {#if preview}
      <div bind:this={panel} {...panelAttrs} class={[MENU_PANEL, 'relative mt-1.5 outline-none']}>{@render entries()}</div>
    {:else}
      <div
        bind:this={panel}
        {...panelAttrs}
        use:topLayer
        use:keepInViewport={{ open: shown, axis: 'both', anchor: triggerEl(), align }}
        class={[MENU_PANEL, MENU_PANEL_FLOATING, LAYER.floating, 'outline-none']}
      >
        {@render entries()}
      </div>
    {/if}
  {/if}
</div>

{#snippet entries()}
  {#each items as item, i (item.id ?? `${i}-${item.heading ?? 'trenner'}`)}
    {#if item.separator}
      <hr class={MENU_SEPARATOR} />
    {:else if item.heading}
      <p class={MENU_HEADING} role="presentation">{item.heading}</p>
    {:else}
      <button
        type="button"
        role={radio(item) ? 'menuitemradio' : 'menuitem'}
        aria-checked={radio(item) ? !!item.checked : undefined}
        aria-disabled={item.disabled ? 'true' : undefined}
        tabindex="-1"
        onclick={() => choose(item)}
        class={[MENU_ENTRY, MENU_ENTRY_SIZES[size], MENU_ENTRY_TONES[item.danger ? 'danger' : 'normal'], item.reason && 'py-1']}
      >
        {#if radio(item)}
          <Icon name="check" class={['text-center', !item.checked && 'invisible']} />
        {:else if item.icon}
          <Icon name={item.icon} variant={item.iconVariant ?? 'solid'} class="text-center" />
        {:else}
          <span></span>
        {/if}
        <span class="grid min-w-0">
          <span class={['dr-umbruch', item.checked && 'font-semibold']}>{item.label}</span>
          {#if item.disabled && item.reason}<span class="text-dr-marke font-normal text-dr-text-2">{item.reason}</span>{/if}
        </span>
        {#if item.shortcut}<span class={MENU_SHORTCUT}>{item.shortcut}</span>{:else}<span></span>{/if}
      </button>
    {/if}
  {/each}
{/snippet}
