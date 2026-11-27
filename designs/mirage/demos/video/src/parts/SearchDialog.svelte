<script>
  // Suche als Dialog: Feld filtert die Mediathek beim Tippen nach Titel und Art, Treffer führen zur Abspielseite.
  import { Dialog, Icon, SearchInput } from '@designkatalog/mirage';
  import { formatMinutes, items } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Thumb from './Thumb.svelte';

  /** @type {{ open?: boolean }} */
  let { open = $bindable(false) } = $props();

  let query = $state('');
  const needle = $derived(query.trim().toLocaleLowerCase('de'));
  const hits = $derived(
    needle ? items.filter((item) => `${item.title} ${item.kind} ${item.episode ?? ''}`.toLocaleLowerCase('de').includes(needle)).slice(0, 8) : [],
  );
  const suggestions = ['Küste', 'Wissen', 'Reihe', 'Brot'];
</script>

<Dialog bind:open title="Suchen" description="Titel, Reihen und Themen der Mediathek" icon="magnifying-glass" glow="violet" size="lg" align="start" onclose={() => (query = '')}>
  <div data-el="mirage/video-search">
    <SearchInput bind:value={query} placeholder="Zum Beispiel: Küste" label="Mediathek durchsuchen" />
    {#if needle}
      <p class="mt-4 text-sm text-gray-500 dark:text-zinc-400" aria-live="polite">{hits.length} Treffer</p>
      {#if hits.length}
        <ul class="mt-2 flex max-h-[50dvh] flex-col gap-1 overflow-y-auto">
          {#each hits as item (item.id)}
            <li>
              <a href={hrefFor('abspielen', item.id)} onclick={() => (open = false)} class="flex items-center gap-3 rounded-xl p-1.5 transition duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:bg-haiti">
                <Thumb seed={item.id} class="w-24 shrink-0 rounded-lg" />
                <span class="min-w-0">
                  <span class="block truncate text-sm font-semibold text-gray-900 dark:text-white">{item.title}</span>
                  <span class="block truncate text-xs text-gray-500 dark:text-zinc-400">{item.episode ?? item.kind} · {formatMinutes(item.minutes)}</span>
                </span>
              </a>
            </li>
          {/each}
        </ul>
      {:else}
        <p class="mt-2 text-sm text-gray-600 dark:text-zinc-400">Dazu gibt es nichts. Versuche ein anderes Wort.</p>
      {/if}
    {:else}
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <span class="text-sm text-gray-500 dark:text-zinc-400">Beliebt:</span>
        {#each suggestions as word (word)}
          <button type="button" onclick={() => (query = word)} class="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-gray-100 px-3.5 text-sm text-gray-700 transition duration-200 hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:bg-white/10 dark:text-zinc-300 dark:hover:bg-white/20">
            <Icon name="magnifying-glass" class="text-xs opacity-50" />{word}
          </button>
        {/each}
      </div>
    {/if}
  </div>
</Dialog>
