<script>
  // mirage/nav-dropdown - Menü der Kopfleiste (A3, A4): Pillen-Taste mit Icon und Pfeil, darunter ein
  // weißes Panel (dunkel Mirage). Auf Zeigergeräten öffnet es beim Überfahren und schließt 200 ms nach dem
  // Verlassen, auf Touch per Tippen. Immer nur ein Dropdown offen. Tastatur: Enter, Leertaste schalten,
  // Pfeil runter öffnet und fokussiert den ersten Eintrag, Pfeile wandern zyklisch, Escape schließt und
  // gibt den Fokus zurück, Tab und Klick außerhalb schließen.
  import { tick } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import NavDropdownItem from './NavDropdownItem.svelte';
  import { FOCUS_RING, PANEL, PILL_IDLE, PILL_OPEN, PILL_RING } from '../overlays/classes.js';
  import { focusItem, menuKeydown, onPointerOutside } from '../overlays/focus.js';
  import { dropdown, ease } from '../overlays/motion.js';
  import { DROPDOWN_OPEN_EVENT } from './context.js';
  import { keepInViewport } from '../overlays/viewport.js';

  /**
   * @typedef {{ href?: string, title: string, prefix?: string, subtitle?: string, icon?: string }} DropdownEntry
   * @type {{
   *   label: string,
   *   icon?: string,
   *   items?: DropdownEntry[],
   *   align?: 'start' | 'center',
   *   open?: boolean,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { label, icon = '', items = [], align = 'start', open = $bindable(false), class: className = '', children } = $props();

  const uid = $props.id();
  const buttonId = `${uid}-button`;
  const menuId = `${uid}-menu`;

  /** @type {HTMLElement | undefined} */ let root = $state();
  /** @type {HTMLButtonElement | undefined} */ let button = $state();
  /** @type {HTMLElement | undefined} */ let panel = $state();
  let pointerFine = $state(false);
  /** @type {ReturnType<typeof setTimeout> | undefined} */ let closeTimer;

  // Zweites Panel der Vorlage: unter sm mittig unter der Taste, ab sm linksbündig
  const aligns = { start: 'left-0', center: 'left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0' };

  async function show(focusFirst = false) {
    clearTimeout(closeTimer);
    if (!open) {
      window.dispatchEvent(new CustomEvent(DROPDOWN_OPEN_EVENT, { detail: uid }));
      open = true;
    }
    if (focusFirst) {
      await tick();
      focusItem(panel, 'first');
    }
  }

  async function hide(refocus = false) {
    clearTimeout(closeTimer);
    if (!open) return;
    open = false;
    if (refocus) {
      await tick();
      button?.focus();
    }
  }

  function toggle() {
    if (open) hide(true);
    else show();
  }

  function buttonKeydown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      show(true);
    } else if (event.key === 'Tab') {
      hide();
    }
  }

  function panelKeydown(event) {
    if (menuKeydown(event, panel)) return;
    if (event.key === 'Tab') hide();
  }

  $effect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    pointerFine = query.matches;
    const change = (event) => (pointerFine = event.matches);
    query.addEventListener('change', change);
    const other = (event) => event.detail !== uid && hide();
    window.addEventListener(DROPDOWN_OPEN_EVENT, other);
    return () => {
      query.removeEventListener('change', change);
      window.removeEventListener(DROPDOWN_OPEN_EVENT, other);
      clearTimeout(closeTimer);
    };
  });

  $effect(() => {
    if (!open) return;
    const escape = (event) => event.key === 'Escape' && hide(true);
    window.addEventListener('keydown', escape);
    const outside = onPointerOutside(() => [root], () => hide());
    return () => {
      window.removeEventListener('keydown', escape);
      outside();
    };
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (Überfahren öffnet nur zusätzlich, Taste bleibt Bedienweg) -->
<div
  data-el="mirage/nav-dropdown"
  class={['relative z-0', className]}
  bind:this={root}
  onmouseenter={() => pointerFine && show()}
  onmouseleave={() => pointerFine && (closeTimer = setTimeout(() => hide(), 200))}
>
  <button
    bind:this={button}
    id={buttonId}
    type="button"
    aria-expanded={open}
    aria-controls={menuId}
    aria-haspopup="menu"
    class={[
      'flex items-center gap-2 overflow-hidden rounded-full px-3 py-2.5 text-xs transition duration-200 select-none lg:py-2 lg:text-sm',
      open ? PILL_OPEN : PILL_IDLE,
      PILL_RING,
      FOCUS_RING,
    ]}
    onclick={toggle}
    onkeydown={buttonKeydown}
  >
    <div class="flex items-center gap-2">
      {#if icon}<Icon name={icon} class="shrink-0 text-[1.05rem] lg:text-[1.15rem]" />{/if}
      <div>{label}</div>
    </div>
    <div class={['transition duration-200 will-change-transform', open ? 'rotate-180 opacity-50' : 'opacity-30']} aria-hidden="true">
      <Icon name="chevron-down" class="text-[0.625rem]" />
    </div>
  </button>

  {#if open}
    <div
      bind:this={panel}
      use:keepInViewport
      id={menuId}
      role="menu"
      aria-labelledby={buttonId}
      tabindex="-1"
      class={['absolute top-full mt-2 w-max max-w-[calc(100vw-1rem)] min-w-[16rem] origin-top overflow-y-auto overscroll-contain outline-none sm:right-auto', PANEL, aligns[align]]}
      onmouseenter={() => pointerFine && clearTimeout(closeTimer)}
      onkeydown={panelKeydown}
      in:dropdown={{ duration: 150, easing: ease.out }}
      out:dropdown={{ duration: 100, easing: ease.in }}
    >
      <div class="flex h-full flex-col overflow-hidden px-3.5 py-4" role="none">
        <div class="flex flex-col gap-2 text-sm" role="none">
          {#if children}
            {@render children()}
          {:else}
            {#each items as item (item.title)}
              <NavDropdownItem {...item} onclick={() => hide()} />
            {/each}
          {/if}
        </div>
      </div>
    </div>
  {/if}
</div>
