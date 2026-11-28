<script>
  // Warteschlange: die nächsten Titel mit kleinem Titelbild, Klick springt dorthin (die Titel davor entfallen),
  // Kreuz nimmt einen Titel heraus, "Leeren" nimmt alle (mit Rückgängig). Leer nennt sie den nächsten Schritt.
  import { formatTime } from '@designkatalog/demo-content';
  import { Button, Counter, EmptyState, IconButton } from '@designkatalog/strukturblick';
  import { totalSecs, formatLong, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { notify } from '../lib/notice.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Cover from './Cover.svelte';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const items = $derived(player.queue.map((entry) => ({ entry, track: trackOf(entry) })));
  const touch = $derived(layout.mode === 'phone');

  function clear() {
    const before = [...player.queue];
    player.clearQueue();
    notify(`${before.length} Titel aus der Warteschlange genommen`, { tone: 'info', undo: () => (player.queue = before) });
  }
</script>

<section data-el="strukturblick/music-queue" aria-labelledby="warteschlange-titel" class={['flex min-w-0 flex-col', className]}>
  <div class="flex items-center gap-2 pb-2">
    <h2 id="warteschlange-titel" class="m-0 sb-etikett">Als Nächstes</h2>
    <Counter value={items.length} label="Titel" />
    {#if items.length}
      <span class="ml-auto font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">{formatLong(totalSecs(items.map((i) => i.track)))}</span>
    {/if}
  </div>
  {#if items.length}
    <ol class="m-0 flex list-none flex-col gap-1 p-0">
      {#each items as { entry, track } (entry.uid)}
        <li class="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 bg-sb-panel-2 py-1 pr-1 pl-1 sb-erhaben-flach">
          <Cover id={entry.album} class={touch ? 'size-11' : 'size-9'} />
          <button
            type="button"
            class={['flex min-w-0 flex-col items-start border-0 bg-transparent p-0 text-left cursor-pointer sb-fokus', touch && 'min-h-11 justify-center']}
            aria-label="{track.title} jetzt spielen"
            onclick={() => player.jumpTo(entry.uid)}
          >
            <span class="max-w-full truncate text-sb-klein font-semibold">{track.title}</span>
            <span class="max-w-full truncate text-sb-marke text-sb-text-2">{track.album.artist} · <span class="font-sb-mono">{formatTime(track.secs)}</span></span>
          </button>
          <IconButton icon="xmark" label="{track.title} herausnehmen" variant="quiet" size={touch ? 'lg' : 'sm'} onclick={() => player.remove(entry.uid)} />
        </li>
      {/each}
    </ol>
    <div class="flex justify-end pt-2">
      <Button variant="quiet" size={touch ? 'lg' : 'sm'} icon="broom" onclick={clear}>Leeren</Button>
    </div>
  {:else}
    <EmptyState title="Nichts in der Warteschlange.">
      Lege Titel über ihr Menü hinein oder spiele ein ganzes <a href={hrefFor('bibliothek')} class="font-semibold text-sb-akzent">Album</a>.
    </EmptyState>
  {/if}
</section>
