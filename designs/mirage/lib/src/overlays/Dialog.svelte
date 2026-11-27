<script>
  // mirage/dialog - Modal der Vorlage (newsletter-modal A13): Abdunklung mit leichter Unschärfe,
  // weiße (dunkel Mirage) Karte mit Ring, Leuchtfleck oben, Schließen-Taste, Titel, Text, Inhalt.
  // Escape, Klick auf die Abdunklung und die Taste schließen; Fokus bleibt im Dialog.
  import Icon from '../icons/Icon.svelte';
  import OverlayClose from './OverlayClose.svelte';
  import { BACKDROP } from './classes.js';
  import { ease, fade, zoom } from './motion.js';
  import { modal } from './modal.js';
  import { portal } from './portal.js';

  /**
   * @type {{
   *   open?: boolean,
   *   title?: string,
   *   description?: string,
   *   icon?: string,
   *   glow?: 'emerald' | 'violet' | 'cyan' | 'none',
   *   size?: 'md' | 'lg',
   *   align?: 'center' | 'start',
   *   closeLabel?: string,
   *   dismissible?: boolean,
   *   initialFocus?: string | HTMLElement | null,
   *   onclose?: () => void,
   *   children?: import('svelte').Snippet,
   *   actions?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    title = '',
    description = '',
    icon = '',
    glow = 'emerald',
    size = 'md',
    align = 'center',
    closeLabel = 'Schließen',
    dismissible = true,
    initialFocus = null,
    onclose,
    children,
    actions,
  } = $props();

  const uid = $props.id();
  const titleId = `${uid}-title`;
  const textId = `${uid}-text`;

  const sizes = { md: 'max-w-md', lg: 'max-w-2xl' };
  const glows = {
    emerald: 'bg-emerald-400/40',
    violet: 'bg-violet-400/40',
    cyan: 'bg-cyan-400/40',
    none: '',
  };
  const icons = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    violet: 'text-violet-600 dark:text-violet-400',
    cyan: 'text-cyan-600 dark:text-cyan-400',
    none: 'text-gray-700 dark:text-gray-300',
  };
  const aligns = { center: 'text-center', start: 'text-left' };

  function close() {
    open = false;
    onclose?.();
  }

  function backdropClick(event) {
    if (dismissible && event.target === event.currentTarget) close();
  }
</script>

{#if open}
  <div use:portal>
    <div data-el="mirage/overlay-backdrop" class={BACKDROP} in:fade={{ duration: 300, easing: ease.out }} out:fade={{ duration: 200, easing: ease.in }}></div>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (Escape schließt über die Tastatur) -->
    <div class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4" onclick={backdropClick}>
      <div
        data-el="mirage/dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? textId : undefined}
        tabindex="-1"
        class={['relative w-full overflow-hidden rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5 outline-none dark:bg-mirage dark:ring-white/10', sizes[size]]}
        use:modal={{ onclose: dismissible ? close : undefined, initialFocus }}
        in:zoom={{ duration: 300, easing: ease.out }}
        out:zoom={{ duration: 200, easing: ease.in }}
      >
        {#if glow !== 'none'}
          <div class={['pointer-events-none absolute -top-24 left-1/2 size-40 -translate-x-1/2 rounded-full blur-3xl', glows[glow]]} aria-hidden="true"></div>
        {/if}
        {#if dismissible}
          <OverlayClose label={closeLabel} onclick={close} />
        {/if}
        {#if icon || title || description}
          <div class={['relative', aligns[align]]}>
            {#if icon}
              <span class={['grid size-8 place-items-center', align === 'center' ? 'mx-auto' : '', icons[glow]]} aria-hidden="true"><Icon name={icon} class="text-[1.75rem]" /></span>
            {/if}
            {#if title}
              <h2 id={titleId} class={['text-xl font-semibold', icon ? 'mt-4' : '']}>{title}</h2>
            {/if}
            {#if description}
              <p id={textId} class="mt-2 text-sm text-gray-500 dark:text-gray-400">{description}</p>
            {/if}
          </div>
        {/if}
        {#if children}
          <div class={['relative', icon || title || description ? 'mt-6' : '']}>{@render children()}</div>
        {/if}
        {#if actions}
          <div class="relative mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{@render actions()}</div>
        {/if}
      </div>
    </div>
  </div>
{/if}
