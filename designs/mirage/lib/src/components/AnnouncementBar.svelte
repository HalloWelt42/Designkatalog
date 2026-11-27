<script>
  // mirage/announcement-bar - Ankündigungsband ganz oben.
  // Warmer Verlauf (hell orange zu grau, dunkel tiefes Orange zu fast Schwarz), Schimmer-Text,
  // Hinweis-Chip und Pfeil, die beim Überfahren leicht auseinanderrücken.
  import IconGift from '../icons/IconGift.svelte';

  /**
   * @type {{
   *   href?: string,
   *   chip?: string,
   *   icon?: import('svelte').Component | null,
   *   children: import('svelte').Snippet
   * }}
   */
  let { href = '#', chip = '', icon = IconGift, children } = $props();
</script>

<a
  {href}
  data-el="mirage/announcement-bar"
  class="group relative z-30 flex flex-col flex-wrap items-center justify-center gap-x-3 gap-y-2.5 overflow-hidden bg-gradient-to-tl from-orange-100 to-gray-200/60 px-5 py-3 select-none 3xs:flex-row dark:from-orange-950/65 dark:to-gray-950/50"
>
  <div class="flex items-center justify-center gap-3 transition duration-200 ease-in-out will-change-transform group-hover:-translate-x-0.5">
    {#if icon}
      {@const Icon = icon}
      <Icon class="h-5 shrink-0 dark:text-orange-200" />
    {/if}
    <div class="text-shine tracking-tight text-pretty sm:text-center">
      {@render children()}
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
    <svg class="size-3 shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 6h9.5M6.5 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>
</a>
