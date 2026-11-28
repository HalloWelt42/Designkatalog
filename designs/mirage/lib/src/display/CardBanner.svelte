<script>
  // mirage/card-banner - Verlaufsbanner als Link (C16): lila über indigo, Glas-Icon-Kachel, Titel, Text und weißer Knopf.
  // mirage/card-banner-violet - Vergleichsbanner: violett zu indigo, Radius 24 px, zwei Leuchtflecken, Häkchenliste.
  // mirage/card-banner-amber - Abo-Kasten: bernstein zu orange, zentriert.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'purple' | 'violet' | 'amber',
   *   href?: string,
   *   icon?: string,
   *   title: string,
   *   action?: string,
   *   items?: string[],
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'purple', href = '#', icon = 'cubes', title, action = '', items = [], class: className = '', children } = $props();
</script>

{#if variant === 'purple'}
  <a
    {href}
    data-el="mirage/card-banner"
    class={['h-full', 'group block overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 p-6 text-white shadow-lg transition hover:shadow-xl sm:p-8', FOCUS_RING_OFFSET, className]}
  >
    <div class="flex flex-col items-center justify-between gap-6 sm:flex-row">
      <div class="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <div class="grid size-14 shrink-0 place-items-center rounded-xl bg-white/20 backdrop-blur-sm"><Icon name={icon} class="text-[1.5rem]" /></div>
        <div>
          <h3 class="text-xl font-bold sm:text-2xl">{title}</h3>
          {#if children}<p class="mt-1 text-purple-100">{@render children()}</p>{/if}
        </div>
      </div>
      {#if action}
        <span class="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-semibold text-purple-700 transition group-hover:bg-purple-50">
          {action}<Icon name="arrow-right" class="text-[0.875rem]" />
        </span>
      {/if}
    </div>
  </a>
{:else if variant === 'violet'}
  <div data-el="mirage/card-banner-violet" class={['h-full', 'relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 p-10 text-white lg:p-14', className]}>
    <div class="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-white/10 blur-3xl"></div>
    <div class="pointer-events-none absolute -bottom-24 -left-24 -z-10 size-64 rounded-full bg-black/10 blur-3xl"></div>
    <h3 class="text-2xl font-bold sm:text-3xl">{title}</h3>
    {#if children}<p class="mt-3 max-w-2xl text-lg text-violet-100">{@render children()}</p>{/if}
    {#if items.length}
      <ul class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {#each items as item (item)}
          <li class="flex items-center gap-2.5"><Icon name="circle-check" class="text-[1.25rem] text-violet-200" />{item}</li>
        {/each}
      </ul>
    {/if}
    {#if action}
      <a {href} class={['mt-8 inline-flex max-w-full items-center gap-2 rounded-xl bg-white px-6 py-3 wrap-anywhere font-semibold text-violet-700 transition hover:bg-violet-50', FOCUS_RING_OFFSET]}>
        {action}<Icon name="arrow-right" class="text-[0.875rem]" />
      </a>
    {/if}
  </div>
{:else}
  <div data-el="mirage/card-banner-amber" class={['h-full', 'rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-8 text-center text-white md:p-12', className]}>
    <h3 class="text-2xl font-bold sm:text-3xl">{title}</h3>
    {#if children}<p class="mx-auto mt-3 max-w-2xl text-lg text-white/90">{@render children()}</p>{/if}
    {#if action}
      <a {href} class={['mt-6 inline-flex max-w-full items-center gap-2 rounded-xl bg-white px-6 py-3 wrap-anywhere font-semibold text-orange-600 transition hover:bg-orange-50', FOCUS_RING_OFFSET]}>
        {action}
      </a>
    {/if}
  </div>
{/if}
