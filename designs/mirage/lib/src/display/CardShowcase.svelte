<script>
  // mirage/card-showcase - Präsentationskarte (C27): weiß mit Rahmen (dunkel gray-800), beim Überfahren shadow-xl
  // (150 ms, transition-all). Oben Bildkarussell 16:9 mit Marke links oben, darunter App-Kachel 56 px, Titel, Text
  // (3 Zeilen) und kleiner dunkler Knopf.
  import Badge from './Badge.svelte';
  import Carousel from './Carousel.svelte';
  import Placeholder from '../feedback/Placeholder.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   title: string,
   *   category?: string,
   *   badge?: string,
   *   slides?: Array<{ label: string, tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose' }>,
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   action?: string,
   *   href?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet,
   *   slide?: import('svelte').Snippet<[{ label: string, tone?: string }, number]>
   * }}
   */
  // slide: eigenes Bild je Folie, wird an das Karussell weitergereicht; ohne slide Platzhalterflächen.
  let { title, category = '', badge = '', slides = [{ label: 'Ansicht 1' }], tone = 'sky', action = '', href = '#', class: className = '', children, slide } = $props();
</script>

<article
  data-el="mirage/card-showcase"
  class={['h-full', 'group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:shadow-xl dark:border-gray-700 dark:bg-gray-800', className]}
>
  {#if badge}
    <div class="absolute top-4 left-4 z-20"><Badge variant="highlight">{badge}</Badge></div>
  {/if}
  <Carousel {slides} {slide} label={`Bilder: ${title}`} />
  <div class="p-6">
    <div class="flex items-center gap-4">
      <Placeholder shape="image" {tone} class="size-14 shrink-0 rounded-xl shadow-sm" />
      <div class="min-w-0">
        <h3 class="truncate text-xl font-bold">{title}</h3>
        {#if category}<Badge variant="category" class="mt-1">{category}</Badge>{/if}
      </div>
    </div>
    {#if children}<p class="mt-4 line-clamp-3 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    {#if action}
      <a
        {href}
        class={['mt-5 inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100', FOCUS_RING_OFFSET]}
      >
        {action}
      </a>
    {/if}
  </div>
</article>
