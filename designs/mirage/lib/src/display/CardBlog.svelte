<script>
  // mirage/card-blog - Blog-Karte (C14): Fläche zinc-200 60 % (dunkel mirage), beim Überfahren violett, weißer Lichtfleck
  // oben links blendet ein, Pfeil 4 px nach rechts (300 ms). Titelbild 192 px als Platzhalterfläche.
  // Titel bis vier Zeilen, Teaser bis drei Zeilen, Datum klein mit 50 % Deckkraft.
  import Placeholder from '../feedback/Placeholder.svelte';
  import CardArrow from './CardArrow.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   href?: string,
   *   title: string,
   *   date?: string,
   *   datetime?: string,
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   image?: boolean,
   *   cover?: import('svelte').Snippet,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  // cover: eigenes Titelbild als Snippet (z. B. CSS-Fläche); ohne cover der Platzhalter im Ton.
  let { href = '#', title, date = '', datetime = '', tone = 'violet', image = true, cover, class: className = '', children } = $props();
</script>

<!-- h-full: in einer Reihe alle Karten gleich hoch, Text oben bündig (Raster streckt die Zelle, die Karte füllt sie) -->
<a {href} data-el="mirage/card-blog" class={['block h-full rounded-2xl', FOCUS_RING, className]}>
  <article class="group relative z-0 flex h-full flex-col overflow-hidden rounded-2xl bg-zinc-200/60 transition duration-300 hover:bg-violet-200/60 dark:bg-mirage dark:hover:bg-violet-500/10">
    {#if cover}
      <div class="h-48 w-full overflow-hidden">{@render cover()}</div>
    {:else if image}
      <Placeholder shape="image" {tone} class="h-48 w-full" />
    {/if}
    <div class="p-7">
      <div class="flex items-start justify-between gap-10">
        <div>
          <h3 class="line-clamp-4 text-xl leading-relaxed font-semibold text-pretty">{title}</h3>
          {#if date}<time datetime={datetime || undefined} class="shrink-0 text-xs opacity-50">{date}</time>{/if}
        </div>
        <CardArrow class="mt-2 -ml-5 size-3.5 transition duration-300 will-change-transform motion-safe:group-hover:translate-x-1" />
      </div>
      {#if children}
        <div class="flex items-end justify-between gap-10 pt-5">
          <p class="line-clamp-3 text-sm leading-relaxed opacity-50">{@render children()}</p>
        </div>
      {/if}
    </div>
    <div class="absolute -top-10 -left-10 -z-50 h-3/4 w-40 rounded-full bg-white opacity-0 blur-3xl transition duration-300 group-hover:opacity-100 dark:bg-white/15"></div>
  </article>
</a>
