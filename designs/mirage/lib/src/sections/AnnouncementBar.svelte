<script>
  // mirage/announcement-bar - Ankündigungsband ganz oben (Vorgabe 2), das ganze Band ist ein Link.
  // Warmer Verlauf nach oben links (hell orange-100 zu gray-200 60 %, dunkel orange-950 65 % zu gray-950 50 %),
  // Schimmertext, Hinweis-Chip und Pfeil. Beim Überfahren rücken Text und Pfeil je 2 px auseinander (200 ms).
  // Unter 320 px gestapelt, darüber in einer Reihe; Text ist nicht markierbar.
  import IconGift from '../icons/IconGift.svelte';
  import { ARROW } from './glyphs.js';

  /**
   * @type {{
   *   href?: string,
   *   target?: string,
   *   chip?: string,
   *   icon?: import('svelte').Component | null,
   *   children: import('svelte').Snippet
   * }}
   */
  let { href = '#', target, chip = '', icon = IconGift, children } = $props();
</script>

<a
  {href}
  {target}
  rel={target === '_blank' ? 'noopener' : undefined}
  data-el="mirage/announcement-bar"
  class="group relative z-30 flex flex-col flex-wrap items-center justify-center gap-x-3 gap-y-2.5 overflow-hidden bg-gradient-to-tl from-orange-100 to-gray-200/60 px-5 py-3 select-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:outline-none focus-visible:ring-inset 3xs:flex-row dark:from-orange-950/65 dark:to-gray-950/50"
>
  <div class="flex items-center justify-center gap-3 transition duration-200 ease-in-out will-change-transform group-hover:-translate-x-0.5">
    {#if icon}
      {@const Glyph = icon}
      <Glyph class="h-5 shrink-0 dark:text-orange-200" />
    {/if}
    <div>
      <div
        class="text-shine tracking-tight text-pretty motion-reduce:bg-none motion-reduce:text-black sm:text-center dark:motion-reduce:text-white"
      >
        {@render children()}
      </div>
    </div>
  </div>
  {#if chip}
    <span
      class="shrink-0 rounded-md bg-white/70 px-2 py-0.5 text-sm font-semibold text-orange-900 ring-1 ring-orange-200 dark:bg-white/10 dark:text-orange-100 dark:ring-white/10"
    >
      {chip}
    </span>
  {/if}
  <div class="transition duration-200 ease-in-out will-change-transform group-hover:translate-x-0.5">
    <svg class="size-3 shrink-0" viewBox={ARROW.viewBox} fill="none" aria-hidden="true">
      <path d={ARROW.d} stroke="currentColor" stroke-width={ARROW.stroke} stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>
</a>
