<script>
  // mirage/navbar - klebende Kopfleiste (nav-top A2). Oben auf der Seite durchsichtig ohne Rand;
  // sobald gescrollt ist (mehr als 1 px) oder das Menü offen steht, erscheinen Glasfläche (weiß bzw.
  // schwarz 50 %, starke Unschärfe) und eine feine Unterkante, 200 ms ease-out.
  // Links Marke und Dropdowns, rechts Hinweis, Pillen, Leuchtring-Knopf und die Menütaste mit Glasblatt.
  // scrolled setzt den Zustand fest (Muster), sonst misst die Leiste selbst am Fenster oder an scrollRoot.
  // Die Marke weicht wie in der Vorlage unter 20rem Fensterbreite und zusätzlich unter 15rem Leistenbreite (Abfrage
  // am Behälter in rem, bei 100 % nie erreicht): so auch bei großer Schrift auf schmalem Schirm. Reicht der Platz
  // trotzdem nicht, brechen Marke und Start-Elemente in eine weitere Zeile um, statt über den Rand zu laufen.
  import HamburgerToggle from './HamburgerToggle.svelte';
  import { setNavbarContext } from './context.js';

  /**
   * @type {{
   *   scrolled?: boolean,
   *   sticky?: boolean,
   *   scrollRoot?: HTMLElement | null,
   *   menuOpen?: boolean,
   *   label?: string,
   *   menuLabel?: string,
   *   class?: string,
   *   brand?: import('svelte').Snippet,
   *   start?: import('svelte').Snippet,
   *   end?: import('svelte').Snippet,
   *   menu?: import('svelte').Snippet
   * }}
   */
  let {
    scrolled = undefined,
    sticky = true,
    scrollRoot = null,
    menuOpen = $bindable(false),
    label = 'Hauptnavigation',
    menuLabel = 'Menü öffnen oder schließen',
    class: className = '',
    brand,
    start,
    end,
    menu,
  } = $props();

  const uid = $props.id();
  const menuId = `${uid}-menu`;

  /** @type {HTMLElement | undefined} */ let nav = $state();
  /** @type {HTMLButtonElement | undefined} */ let trigger = $state();
  let measured = $state(false);

  setNavbarContext({
    id: menuId,
    isOpen: () => menuOpen,
    setOpen: (value) => (menuOpen = value),
    nav: () => nav,
    trigger: () => trigger,
  });

  $effect(() => {
    if (scrolled !== undefined) return;
    const source = scrollRoot ?? window;
    const read = () => (measured = (scrollRoot ? scrollRoot.scrollTop : window.scrollY) > 1);
    read();
    source.addEventListener('scroll', read, { passive: true });
    return () => source.removeEventListener('scroll', read);
  });

  const glass = $derived((scrolled ?? measured) || menuOpen);
</script>

<nav
  bind:this={nav}
  data-el="mirage/navbar"
  aria-label={label}
  class={[
    'flex flex-col items-center justify-center border-b px-2 transition duration-200 ease-out min-[500px]:px-3',
    sticky ? 'sticky top-0 z-50' : 'relative z-20',
    glass
      ? 'border-b-gray-200/80 bg-white/50 backdrop-blur-2xl dark:border-b-gray-700/70 dark:bg-black/50'
      : 'border-b-transparent dark:bg-transparent',
    className,
  ]}
>
  <div
    class="@container mx-auto flex w-full max-w-5xl items-center justify-between gap-5 rounded-2xl py-4 pr-2 pl-2 3xs:pr-4 3xs:pl-3.5 xl:max-w-7xl 2xl:max-w-360"
  >
    <div class="flex min-w-0 flex-wrap items-center gap-2.5">
      {#if brand}<div class="hidden 3xs:@min-[15rem]:block">{@render brand()}</div>{/if}
      {#if start}<div class="flex min-w-0 flex-wrap items-center gap-1.5 lg:gap-2">{@render start()}</div>{/if}
    </div>
    <div class="flex items-center gap-2.5">
      {@render end?.()}
      {#if menu}
        <div class="relative z-40">
          <HamburgerToggle bind:element={trigger} open={menuOpen} label={menuLabel} popovertarget={menuId} />
          {@render menu()}
        </div>
      {/if}
    </div>
  </div>
</nav>
