<script>
  // mirage/card-partner-slot - Partnerplatz in Seitenleisten (C26): Fläche gray-100 (dunkel mirage), Logo, Unterschrift,
  // Hover heller mit Ring black 60 % (dunkel haiti, Ring cloud).
  // mirage/sponsor-slot - Sponsorplatz: nur Logo, 70 % Deckkraft, beim Überfahren 100 %.
  // Optional darunter ein kleiner Link und eine Trennlinie (border-t black 20 %, dunkel white 15 %).
  import LogoMark from './LogoMark.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'partner' | 'sponsor',
   *   href?: string,
   *   name: string,
   *   caption?: string,
   *   moreLabel?: string,
   *   moreHref?: string,
   *   divider?: boolean,
   *   class?: string
   * }}
   */
  let { variant = 'partner', href = '#', name, caption = '', moreLabel = '', moreHref = '#', divider = false, class: className = '' } = $props();
</script>

<div data-el={variant === 'partner' ? 'mirage/card-partner-slot' : 'mirage/sponsor-slot'} class={[divider ? 'mt-5 border-t border-t-black/20 pt-5 dark:border-t-white/15' : '', className]}>
  {#if variant === 'partner'}
    <a
      {href}
      class={['mx-auto flex w-full max-w-64 shrink-0 flex-col items-center gap-2 rounded-2xl bg-gray-100 px-5 py-4 transition duration-200 hover:bg-gray-200/70 hover:ring-1 hover:ring-black/60 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud', FOCUS_RING]}
    >
      <span class="grid h-10 w-full place-items-center text-gray-700 dark:text-gray-300"><LogoMark label={name} /></span>
      {#if caption}<span class="text-xs text-gray-500 dark:text-gray-400">{caption}</span>{/if}
    </a>
  {:else}
    <a {href} class={['mx-auto flex w-full max-w-40 items-center justify-center rounded-lg px-2 text-gray-700 opacity-70 transition duration-200 hover:opacity-100 dark:text-gray-300', FOCUS_RING]}>
      <LogoMark label={name} />
    </a>
  {/if}
  {#if moreLabel}
    <a href={moreHref} class={['mt-3 block rounded-sm text-center text-xs text-gray-500 transition hover:text-gray-800 dark:text-gray-400 dark:hover:text-white', FOCUS_RING]}>{moreLabel}</a>
  {/if}
</div>
