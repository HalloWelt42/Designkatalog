<script>
  // Kopf der Album- und Listenansicht: großes Titelbild mit Leuchtfleck aus seinen Farben, Art, Titel, Angaben,
  // darunter die Aktionen (Snippet). Telefon: zentriert untereinander, ab md Bild links und Text unten bündig.
  import { cover } from '../lib/theme.svelte.js';
  import Cover from './Cover.svelte';

  /**
   * @type {{ seed: string, kind: string, title: string, meta: import('svelte').Snippet, actions: import('svelte').Snippet, text?: string }}
   */
  let { seed, kind, title, meta, actions, text = '' } = $props();
</script>

<header data-el="mirage/music-collection-header" class="relative isolate">
  <div class="absolute -top-16 left-1/2 -z-10 h-72 w-[min(40rem,100%)] -translate-x-1/2 rounded-full opacity-40 blur-3xl md:@min-[40rem]/app:left-0 md:@min-[40rem]/app:translate-x-0 dark:opacity-30" style:background={cover(seed)} aria-hidden="true"></div>
  <div class="flex flex-col items-center gap-6 text-center md:@min-[40rem]/app:flex-row md:@min-[40rem]/app:items-end md:@min-[40rem]/app:text-left">
    <Cover {seed} eager label="Titelbild {title}" class="size-52 rounded-2xl shadow-xl shadow-black/15 sm:size-56 xl:@min-[64rem]/app:size-64 dark:shadow-black/40" />
    <div class="min-w-0">
      <p class="text-sm font-medium tracking-wider text-sage-deep uppercase dark:text-indigo-400">{kind}</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl xl:@min-[64rem]/app:text-5xl dark:text-white">{title}</h1>
      {#if text}<p class="mt-3 max-w-xl text-pretty text-gray-600 dark:text-zinc-400">{text}</p>{/if}
      <div class="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-gray-600 md:@min-[40rem]/app:justify-start dark:text-zinc-400">
        {@render meta()}
      </div>
    </div>
  </div>
  <div class="mt-6 flex flex-wrap items-center justify-center gap-2 md:@min-[40rem]/app:justify-start">
    {@render actions()}
  </div>
</header>
