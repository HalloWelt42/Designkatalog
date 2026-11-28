<script>
  // mirage/popover - Infofenster: Pillen-Taste öffnet per Klick ein Panel im Stil des Nav-Dropdowns
  // mit Titel, Text und eigenem Inhalt (etwa Aktionen). Fokus springt hinein,
  // Escape schließt und gibt den Fokus zurück, Klick außerhalb schließt.
  import { tick } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING, PANEL, PILL_IDLE, PILL_OPEN, PILL_RING } from './classes.js';
  import { focusables, onPointerOutside } from './focus.js';
  import { dropdown, ease } from './motion.js';
  import { keepInViewport } from './viewport.js';

  /**
   * @type {{
   *   label?: string,
   *   icon?: string,
   *   title?: string,
   *   text?: string,
   *   placement?: 'bottom-start' | 'bottom-end' | 'top-start',
   *   open?: boolean,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let {
    label = 'Mehr erfahren',
    icon = 'circle-info',
    title = '',
    text = '',
    placement = 'bottom-start',
    open = $bindable(false),
    class: className = '',
    children,
  } = $props();

  const uid = $props.id();
  const panelId = `${uid}-panel`;
  const titleId = `${uid}-title`;

  /** @type {HTMLElement | undefined} */ let root = $state();
  /** @type {HTMLButtonElement | undefined} */ let button = $state();
  /** @type {HTMLElement | undefined} */ let panel = $state();

  const placements = {
    'bottom-start': 'top-full left-0 mt-2 origin-top-left',
    'bottom-end': 'top-full right-0 mt-2 origin-top-right',
    'top-start': 'bottom-full left-0 mb-2 origin-bottom-left',
  };

  async function toggle() {
    open = !open;
    if (!open) return;
    await tick();
    (focusables(panel)[0] ?? panel)?.focus();
  }

  async function hide(refocus = false) {
    if (!open) return;
    open = false;
    if (refocus) {
      await tick();
      button?.focus();
    }
  }

  function keydown(event) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      hide(true);
    }
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => hide());
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (Escape aus Taste oder Panel) -->
<div data-el="mirage/popover" class={['relative inline-block', className]} bind:this={root} onkeydown={keydown}>
  <button
    bind:this={button}
    type="button"
    aria-expanded={open}
    aria-controls={panelId}
    aria-haspopup="dialog"
    class={['inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm transition duration-200 select-none', open ? PILL_OPEN : PILL_IDLE, PILL_RING, FOCUS_RING]}
    onclick={toggle}
  >
    {#if icon}<Icon name={icon} class="text-[0.9rem] opacity-70" />{/if}
    <span>{label}</span>
  </button>

  {#if open}
    <div
      bind:this={panel}
      use:keepInViewport
      id={panelId}
      role="dialog"
      aria-labelledby={title ? titleId : undefined}
      tabindex="-1"
      class={['absolute z-30 w-72 max-w-[calc(100vw-2rem)] p-4 text-sm outline-none', PANEL, placements[placement]]}
      in:dropdown={{ duration: 150, easing: ease.out }}
      out:dropdown={{ duration: 100, easing: ease.in }}
    >
      {#if title}<div id={titleId} class="font-medium">{title}</div>{/if}
      {#if text}<p class={['leading-relaxed text-gray-600 dark:text-zinc-400', title ? 'mt-1' : '']}>{text}</p>{/if}
      {#if children}<div class={title || text ? 'mt-3' : ''}>{@render children()}</div>{/if}
    </div>
  {/if}
</div>
