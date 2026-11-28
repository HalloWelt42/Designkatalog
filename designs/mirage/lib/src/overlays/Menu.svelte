<script>
  // mirage/menu - Aufklappmenü im Stil des Nav-Dropdowns (A4): Pillen-Taste, weißes Panel mit feinem Ring,
  // Einträge mit Limetten-Hover (dunkel Violett), Tastenkürzel rechts, Trenner, Warnfarbe für Löschen.
  // Tastatur: Enter, Leertaste und Pfeil runter öffnen, Pfeile wandern zyklisch, Pos1/Ende,
  // Escape schließt und gibt den Fokus an die Taste zurück, Tab schließt, Klick außerhalb schließt.
  import { tick } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING, PANEL, PILL_IDLE, PILL_OPEN, PILL_RING } from './classes.js';
  import { focusItem, menuKeydown, onPointerOutside } from './focus.js';
  import { dropdown, ease } from './motion.js';
  import { keepInViewport } from './viewport.js';

  /**
   * @typedef {{ label: string, icon?: string, shortcut?: string, disabled?: boolean, tone?: 'default' | 'danger', href?: string, onselect?: () => void }} MenuEntry
   * @typedef {{ separator: true }} MenuSeparator
   * @type {{
   *   label?: string,
   *   icon?: string,
   *   iconOnly?: boolean,
   *   items?: Array<MenuEntry | MenuSeparator>,
   *   placement?: 'bottom-start' | 'bottom-end',
   *   open?: boolean,
   *   disabled?: boolean,
   *   class?: string
   * }}
   */
  let {
    label = 'Aktionen',
    icon = '',
    iconOnly = false,
    items = [],
    placement = 'bottom-start',
    open = $bindable(false),
    disabled = false,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const buttonId = `${uid}-button`;
  const menuId = `${uid}-menu`;

  /** @type {HTMLElement | undefined} */ let root = $state();
  /** @type {HTMLButtonElement | undefined} */ let button = $state();
  /** @type {HTMLElement | undefined} */ let panel = $state();

  const placements = { 'bottom-start': 'left-0 origin-top-left', 'bottom-end': 'right-0 origin-top-right' };
  const tones = {
    default:
      'hover:bg-snow-flurry-50/70 hover:ring-snow-flurry-100 focus-visible:bg-snow-flurry-50/70 focus-visible:ring-snow-flurry-100 active:bg-snow-flurry-50/70 active:ring-snow-flurry-100 dark:hover:bg-violet-400/40 dark:hover:ring-violet-400/70 dark:focus-visible:bg-violet-400/40 dark:focus-visible:ring-violet-400/70 dark:active:bg-violet-400/40 dark:active:ring-violet-400/70',
    danger:
      'text-red-600 hover:bg-red-50 hover:ring-red-100 focus-visible:bg-red-50 focus-visible:ring-red-100 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:ring-red-900/40 dark:focus-visible:bg-red-900/20 dark:focus-visible:ring-red-900/40',
  };

  async function show(which = /** @type {'first' | 'last' | null} */ (null)) {
    if (disabled) return;
    open = true;
    if (!which) return;
    await tick();
    focusItem(panel, which);
  }

  async function hide(refocus = false) {
    if (!open) return;
    open = false;
    if (refocus) {
      await tick();
      button?.focus();
    }
  }

  function buttonKeydown(event) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) focusItem(panel, 'first');
      else show('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      show('last');
    } else if (event.key === 'Escape' && open) {
      event.stopPropagation();
      hide(true);
    } else if (event.key === 'Tab') {
      hide();
    }
  }

  function panelKeydown(event) {
    if (menuKeydown(event, panel)) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      hide(true);
    } else if (event.key === 'Tab') {
      hide();
    }
  }

  function choose(entry) {
    if (entry.disabled) return;
    entry.onselect?.();
    hide(true);
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => hide());
  });
</script>

<div data-el="mirage/menu" class={['relative inline-block', className]} bind:this={root}>
  <button
    bind:this={button}
    id={buttonId}
    type="button"
    aria-haspopup="menu"
    aria-expanded={open}
    aria-controls={menuId}
    aria-label={iconOnly ? label : undefined}
    title={iconOnly ? label : undefined}
    {disabled}
    class={[
      'inline-flex items-center rounded-full text-sm transition duration-200 select-none disabled:cursor-not-allowed disabled:opacity-50',
      iconOnly ? 'size-9 justify-center' : 'gap-2 px-3 py-2',
      open ? PILL_OPEN : PILL_IDLE,
      PILL_RING,
      FOCUS_RING,
    ]}
    onclick={() => (open ? hide() : show())}
    onkeydown={buttonKeydown}
  >
    {#if iconOnly}
      <Icon name={icon || 'ellipsis'} />
    {:else}
      {#if icon}<Icon name={icon} class="text-[0.9rem]" />{/if}
      <span>{label}</span>
      <span class={['transition duration-200 will-change-transform', open ? 'rotate-180 opacity-50' : 'opacity-30']} aria-hidden="true">
        <Icon name="chevron-down" class="text-[0.625rem]" />
      </span>
    {/if}
  </button>

  {#if open}
    <div
      bind:this={panel}
      use:keepInViewport
      id={menuId}
      role="menu"
      aria-labelledby={buttonId}
      aria-orientation="vertical"
      tabindex="-1"
      class={['absolute top-full z-30 mt-2 w-max max-w-[calc(100vw-1rem)] min-w-[13rem] p-1.5 outline-none', PANEL, placements[placement]]}
      onkeydown={panelKeydown}
      in:dropdown={{ duration: 150, easing: ease.out }}
      out:dropdown={{ duration: 100, easing: ease.in }}
    >
      {#each items as entry, i (i)}
        {#if 'separator' in entry}
          <div role="separator" class="my-1.5 h-px bg-zinc-200/80 dark:bg-white/10"></div>
        {:else}
          <svelte:element
            this={entry.href && !entry.disabled ? 'a' : 'button'}
            data-el="mirage/menu-item"
            role="menuitem"
            tabindex="-1"
            href={entry.href && !entry.disabled ? entry.href : undefined}
            type={entry.href && !entry.disabled ? undefined : 'button'}
            aria-disabled={entry.disabled || undefined}
            class={[
              'group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ring-1 ring-transparent transition outline-none',
              entry.disabled ? 'cursor-not-allowed opacity-40' : tones[entry.tone ?? 'default'],
            ]}
            onclick={() => choose(entry)}
          >
            {#if entry.icon}
              <span class="grid size-4 shrink-0 place-items-center opacity-70" aria-hidden="true"><Icon name={entry.icon} class="text-[0.85rem]" /></span>
            {/if}
            <span class="grow truncate">{entry.label}</span>
            {#if entry.shortcut}
              <kbd class="ml-4 font-sans text-xs opacity-50">{entry.shortcut}</kbd>
            {/if}
          </svelte:element>
        {/if}
      {/each}
    </div>
  {/if}
</div>
