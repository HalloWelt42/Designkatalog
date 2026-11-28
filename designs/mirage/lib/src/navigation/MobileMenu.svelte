<script>
  // mirage/mobile-menu - Menü-Glasblatt (A9) als natives Popover: Am Telefon füllt es den Bildschirm unter
  // der Kopfleiste bis 14 px über dem unteren Rand (seitlich 12 px, ab 500 px 14 px), ab lg schwebt es
  // 28rem breit rechts unter der Menütaste. Graues Glas (dunkel Schwarz 50 %), starke Unschärfe, feiner Ring.
  // Öffnen: 300 ms aus -12 px und Deckkraft 0. Escape und Klick außerhalb schließen (Popover-Logik).
  // Inhalt: zwei Spalten große Links (im Container ab 28rem drei), Werkzeugzeile (Suche, Themen-Umschalter),
  // darunter unter md der große Leuchtring-Knopf.
  // In der Kopfleiste (Snippet menu) verbindet es sich von selbst; einzeln über open, anchor und trigger.
  import MobileMenuLink from './MobileMenuLink.svelte';
  import { getNavbarContext } from './context.js';

  /**
   * @typedef {{ href?: string, label: string, active?: boolean, badge?: string, icon?: string, desktopHidden?: boolean }} MenuLink
   * @type {{
   *   open?: boolean,
   *   id?: string,
   *   anchor?: HTMLElement | null,
   *   trigger?: HTMLElement | null,
   *   links?: MenuLink[],
   *   label?: string,
   *   closeOnNavigate?: boolean,
   *   tools?: import('svelte').Snippet,
   *   cta?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    id = undefined,
    anchor = null,
    trigger = null,
    links = [],
    label = 'Seitenmenü',
    closeOnNavigate = true,
    tools,
    cta,
  } = $props();

  const navbar = getNavbarContext();
  const uid = $props.id();
  const popoverId = $derived(id ?? navbar?.id ?? `${uid}-menu`);
  const wanted = $derived(navbar ? navbar.isOpen() : open);

  /** @type {HTMLElement | undefined} */ let sheet = $state();

  function setOpen(value) {
    if (navbar) navbar.setOpen(value);
    else open = value;
  }

  function place() {
    if (!sheet) return;
    const bar = anchor ?? navbar?.nav();
    const button = trigger ?? navbar?.trigger();
    sheet.style.top = `${(bar?.getBoundingClientRect().bottom ?? 0) + 8}px`;
    sheet.style.right =
      window.innerWidth >= 1024 && button ? `${window.innerWidth - button.getBoundingClientRect().right - 6}px` : '';
  }

  function ontoggle(event) {
    setOpen(event.newState === 'open');
  }

  // Zustand -> Popover
  $effect(() => {
    if (!sheet) return;
    const isOpen = sheet.matches(':popover-open');
    if (wanted && !isOpen) sheet.showPopover();
    else if (!wanted && isOpen) sheet.hidePopover();
  });

  // Lage folgt beim Scrollen und bei Größenänderung
  $effect(() => {
    if (!wanted) return;
    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  });

  function navigate() {
    if (closeOnNavigate) setOpen(false);
  }
</script>

<div
  bind:this={sheet}
  data-el="mirage/mobile-menu"
  id={popoverId}
  popover="auto"
  role="dialog"
  aria-label={label}
  {ontoggle}
  onbeforetoggle={(event) => event.newState === 'open' && requestAnimationFrame(place)}
  class="fixed inset-[unset] inset-x-3 bottom-3.5 m-0 h-auto max-h-none w-auto -translate-y-3 overflow-y-scroll overscroll-contain rounded-2xl bg-gray-200/50 opacity-0 shadow-2xl ring-1 ring-gray-200/80 backdrop-blur-2xl transition-[opacity,translate,display,overlay] transition-discrete duration-300 open:translate-y-0 open:opacity-100 motion-reduce:transition-none min-[500px]:inset-x-3.5 lg:bottom-auto lg:left-auto lg:w-md dark:bg-black/50 dark:text-white dark:shadow-black/40 dark:ring-gray-700/70 starting:open:-translate-y-3 starting:open:opacity-0"
>
  <div class="@container flex flex-col overflow-hidden px-6 pt-4 pb-6">
    {#if links.length}
      <!-- einspaltig erst unter 15.25rem Blattbreite: bei 100 % ist das kleinste Telefon (320 px) breiter, bei großer
           Schrift passen lange Bezeichnungen so in die Zeile -->
      <nav class="grid grid-cols-2 text-xl @max-[15.25rem]:grid-cols-1 @md:grid-cols-3" aria-label={label}>
        {#each links as link (link.label)}
          <MobileMenuLink {...link} onclick={navigate} />
        {/each}
      </nav>
    {/if}
    {#if tools}
      <div class="mt-6 mb-2 flex w-full flex-wrap items-center justify-between gap-2 pb-2">{@render tools()}</div>
    {/if}
    {#if cta}
      <div class="h-0.5 w-full rounded-full bg-current opacity-5 md:hidden" role="presentation"></div>
      <div class="mt-4 flex justify-center md:hidden">{@render cta()}</div>
    {/if}
  </div>
</div>
