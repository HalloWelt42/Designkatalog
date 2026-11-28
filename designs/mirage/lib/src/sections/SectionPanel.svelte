<script>
  // mirage/section-panel - Panel der Startseite (Vorgabe C1): Fläche hell gray-200 60 %, dunkel mirage,
  // Rundung 16 px. Kopf aus Überzeile (18 / 20 px) und Titel, auf schmalen Geräten zentriert, ab 400 px
  // linksbündig. size="lg" (Erklär-Panel, Titel 24 / 30 px), size="md" (Schritte, Titel 24 px).
  // lines legt das Zeichenblatt-Dekor (Karoraster rechts, Hilfslinien links) dahinter.
  // Gleitet beim Hereinrollen 10 px von links ein (0.7 s, power2.out); reveal={false} schaltet das ab.
  import { reveal as revealAction } from '../effects/reveal.js';
  import BlueprintGrid from '../effects/BlueprintGrid.svelte';

  /**
   * @type {{
   *   kicker?: string,
   *   title: string,
   *   size?: 'lg' | 'md',
   *   lines?: boolean,
   *   reveal?: import('../effects/reveal.js').RevealOptions | false,
   *   class?: string,
   *   children?: import('svelte').Snippet,
   *   aside?: import('svelte').Snippet
   * }}
   */
  let { kicker = '', title, size = 'lg', lines = false, reveal = {}, class: className = '', children, aside } = $props();

  const titles = {
    lg: 'text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white',
    md: 'text-2xl font-bold text-gray-800 dark:text-white',
  };
  const pads = { lg: 'p-8 sm:p-10', md: 'p-8 md:p-10' };
  const motion = $derived(reveal === false ? { enabled: false } : { x: -10, duration: 0.7, ease: 'power2.out', ...reveal });
</script>

<div
  data-el="mirage/section-panel"
  class={['relative flex flex-col gap-5 overflow-hidden rounded-2xl bg-gray-200/60 dark:bg-mirage', pads[size], className]}
  use:revealAction={motion}
>
  {#if lines}<BlueprintGrid />{/if}
  <div class={['relative z-10 flex max-w-full flex-col gap-5', lines && 'pl-5']}>
    <div class="flex flex-col items-center gap-1 text-center text-pretty *:max-w-full 2xs:items-start 2xs:text-left">
      {#if kicker}<p class="text-lg text-gray-600 lg:text-xl dark:text-zinc-400">{kicker}</p>{/if}
      <h2 class={titles[size]}>{title}</h2>
    </div>
    {@render children?.()}
  </div>
  {#if aside}
    <div class="relative z-10 max-w-full">{@render aside()}</div>
  {/if}
</div>
