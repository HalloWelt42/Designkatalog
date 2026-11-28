<script>
  // dateiregie/music-queue - Warteschlange: Tafel mit Zahl im Kopf und "Leeren". Je Titel eine Zeile von 44 px mit
  // Platz in Chakra Petch, Titel und Künstler, Dauer; ein Klick springt dorthin, das Kreuz nimmt ihn heraus.
  // Leeren lässt sich über "Zurückholen" umkehren, solange nichts Neues dazukam. Leer mit Hinweis, wie sie sich füllt.
  import { Button, Counter, EmptyState, IconButton, Panel } from '@designkatalog/dateiregie';
  import { formatTime } from '@designkatalog/demo-content';
  import { trackOf } from '../data.js';
  import { toasts } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'md' | 'lg', class?: string }} */
  let { size = 'md', class: className = '' } = $props();

  /** @type {typeof player.queue} */
  let cleared = $state([]);

  function clear() {
    cleared = [...player.queue];
    player.clearQueue();
    toasts.push('Warteschlange geleert', 'info');
  }

  function restore() {
    player.queue = [...cleared, ...player.queue];
    cleared = [];
  }

  $effect(() => {
    if (player.queue.length) cleared = [];
  });
</script>

<div data-el="dateiregie/music-queue" class={['min-w-0', className]}>
  <Panel title="Warteschlange" icon="list-ol">
    {#snippet head()}
      <Counter value={player.queue.length} tone="leise" label="Titel" />
      {#if player.queue.length}
        <Button size="sm" variant="quiet" icon="eraser" onclick={clear}>Leeren</Button>
      {:else if cleared.length}
        <Button size="sm" icon="rotate-left" onclick={restore}>Zurückholen</Button>
      {/if}
    {/snippet}
    {#if player.queue.length}
      <ol class="m-0 grid list-none gap-0.5 p-0">
        {#each player.queue as entry, i (entry.uid)}
          {@const track = trackOf(entry)}
          <li class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1">
            <button
              type="button"
              onclick={() => player.jumpTo(entry.uid)}
              class={[
                'dr-fokus grid min-w-0 cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-2 rounded-dr-r2 border-0 bg-transparent px-2 text-left text-dr-text hover:bg-dr-flaeche-2',
                size === 'lg' ? 'min-h-dr-h3' : 'min-h-dr-h3 py-1',
              ]}
            >
              <span class="dr-zahl text-dr-marke text-dr-text-3">{i + 1}</span>
              <span class="grid min-w-0 leading-[1.25]">
                <span class="truncate text-dr-klein font-semibold">{track.title}</span>
                <span class="truncate text-dr-marke text-dr-text-2">{track.album.artist}</span>
              </span>
              <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatTime(track.secs)}</span>
            </button>
            <IconButton icon="xmark" label="{track.title} herausnehmen" variant="quiet" size={size === 'lg' ? 'lg' : 'sm'} onclick={() => player.remove(entry.uid)} />
          </li>
        {/each}
      </ol>
    {:else}
      <EmptyState icon="list-ol" tone="leise" title="Nichts in der Warteschlange">
        Über das Menü eines Titels kommt er hierher, oder ein Album spielt von vorn.
      </EmptyState>
    {/if}
  </Panel>
</div>
