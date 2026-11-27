<script>
  // Warteschlange: der laufende Titel oben, darunter "Als Nächstes" mit Sprung per Klick und Entfernen-Taste.
  // Am Rechner als rechte Spalte, am Tablet in der Schublade (framed=false), Leeren über die Textaste.
  import { formatTime } from '@designkatalog/demo-content';
  import { Button, EmptyState, IconButton } from '@designkatalog/mirage';
  import { trackOf, formatLong, totalSecs } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import Cover from './Cover.svelte';
  import PlayingBars from './PlayingBars.svelte';

  /** @type {{ framed?: boolean, class?: string }} */
  let { framed = true, class: className = '' } = $props();

  const upcoming = $derived(player.queue.map((item) => ({ item, track: trackOf(item) })));
  const rest = $derived(totalSecs(upcoming.map((row) => row.track)));
</script>

<section data-el="mirage/music-queue" aria-label="Warteschlange" class={['flex min-h-0 flex-col', framed && 'rounded-2xl bg-gray-100 p-4 dark:bg-mirage', className]}>
  {#if framed}
    <h2 class="px-1 text-lg font-semibold text-gray-900 dark:text-white">Warteschlange</h2>
  {/if}

  <h3 class={['px-1 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400', framed && 'mt-4']}>Läuft gerade</h3>
  <div class="mt-2 flex items-center gap-3 rounded-xl bg-white/60 p-2 ring-1 ring-black/5 dark:bg-slate-950/30 dark:ring-white/10">
    <Cover seed={player.current.album} class="size-12 rounded-lg" />
    <div class="min-w-0 grow">
      <p class="truncate text-sm font-semibold text-violet-700 dark:text-violet-300">{player.track.title}</p>
      <p class="truncate text-xs text-gray-500 dark:text-zinc-400">{player.track.album.artist}</p>
    </div>
    <PlayingBars playing={player.playing} class="mr-2" />
  </div>

  <div class="mt-5 flex items-center justify-between gap-2 px-1">
    <h3 class="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
      Als Nächstes {#if upcoming.length}<span class="font-normal tracking-normal normal-case"> · {upcoming.length} Titel, {formatLong(rest)}</span>{/if}
    </h3>
    {#if upcoming.length}
      <Button variant="text" size="sm" onclick={() => player.clearQueue()}>Leeren</Button>
    {/if}
  </div>

  {#if upcoming.length}
    <ol class="mt-1 -mx-1 flex min-h-0 grow flex-col gap-0.5 overflow-y-auto px-1">
      {#each upcoming as { item, track } (item.uid)}
        <li class="group flex items-center gap-1 rounded-xl transition duration-200 hover:bg-white/70 dark:hover:bg-white/5">
          <button
            type="button"
            class="flex min-h-12 min-w-0 grow items-center gap-3 rounded-xl p-2 text-left focus-visible:outline-2 focus-visible:outline-violet-400/70"
            aria-label="{track.title} jetzt spielen"
            onclick={() => player.jumpTo(item.uid)}
          >
            <Cover seed={item.album} class="size-10 rounded-lg" />
            <span class="min-w-0 grow">
              <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{track.title}</span>
              <span class="block truncate text-xs text-gray-500 dark:text-zinc-400">{track.album.artist} · {formatTime(track.secs)}</span>
            </span>
          </button>
          <IconButton label="{track.title} entfernen" icon="xmark" variant="ghost" shape="round" size="sm" class="mr-1 opacity-60 group-hover:opacity-100" onclick={() => player.remove(item.uid)} />
        </li>
      {/each}
    </ol>
  {:else}
    <EmptyState variant="dashed" icon="list-ol" title="Nichts in der Warteschlange" class="mt-3">
      Titel kommen über ihr Menü oder die Plus-Taste hierher.
    </EmptyState>
  {/if}
</section>
