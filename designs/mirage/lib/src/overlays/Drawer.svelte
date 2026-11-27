<script>
  // mirage/drawer, mirage/drawer-bottom - Schublade über der Abdunklung des Dialogs.
  // Rechts: schwebende Fläche mit 12 px Abstand zum Rand, volle Höhe, fährt von rechts herein.
  // Unten: Blatt am unteren Rand mit Griffleiste, höchstens 85 % der Höhe, fährt von unten herein.
  // Gleiche Fläche, Ringe und Rundung wie Dialog und Menü-Glasblatt; Escape, Abdunklung und Taste schließen.
  import OverlayClose from './OverlayClose.svelte';
  import { BACKDROP } from './classes.js';
  import { ease, fade, slideFrom } from './motion.js';
  import { modal } from './modal.js';
  import { portal } from './portal.js';

  /**
   * @type {{
   *   open?: boolean,
   *   side?: 'right' | 'bottom',
   *   title?: string,
   *   description?: string,
   *   closeLabel?: string,
   *   initialFocus?: string | HTMLElement | null,
   *   onclose?: () => void,
   *   children?: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    side = 'right',
    title = '',
    description = '',
    closeLabel = 'Schließen',
    initialFocus = null,
    onclose,
    children,
    footer,
  } = $props();

  const uid = $props.id();
  const titleId = `${uid}-title`;

  const ids = { right: 'mirage/drawer', bottom: 'mirage/drawer-bottom' };
  const panels = {
    right: 'inset-y-3 right-3 w-[calc(100vw-1.5rem)] max-w-sm min-[500px]:inset-y-3.5 min-[500px]:right-3.5',
    bottom: 'inset-x-3 bottom-3 max-h-[85dvh] min-[500px]:inset-x-3.5 min-[500px]:bottom-3.5 sm:mx-auto sm:max-w-xl',
  };

  function close() {
    open = false;
    onclose?.();
  }
</script>

{#if open}
  <div use:portal>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (Escape schließt über die Tastatur) -->
    <div data-el="mirage/overlay-backdrop" class={BACKDROP} onclick={close} in:fade={{ duration: 300, easing: ease.out }} out:fade={{ duration: 200, easing: ease.in }}></div>
    <div
      data-el={ids[side]}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      tabindex="-1"
      class={[
        'fixed z-50 flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 outline-none dark:bg-mirage dark:text-white dark:shadow-black/40 dark:ring-white/10',
        panels[side],
      ]}
      use:modal={{ onclose: close, initialFocus }}
      in:slideFrom={{ side, duration: 300, easing: ease.out }}
      out:slideFrom={{ side, duration: 200, easing: ease.in }}
    >
      {#if side === 'bottom'}
        <div class="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-current opacity-10" aria-hidden="true"></div>
      {/if}
      <div class="relative shrink-0 px-6 pt-5 pb-4 pr-14">
        {#if title}<h2 id={titleId} class="text-lg font-semibold">{title}</h2>{/if}
        {#if description}<p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>{/if}
        <OverlayClose label={closeLabel} onclick={close} />
      </div>
      <div class="min-h-0 grow overflow-y-auto overscroll-contain px-6 pb-6">
        {@render children?.()}
      </div>
      {#if footer}
        <div class="flex shrink-0 flex-col-reverse gap-3 border-t border-gray-200/80 px-6 py-4 sm:flex-row sm:justify-end dark:border-white/10">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
