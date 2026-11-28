<script>
  // kiste/news-live-ticker - Liveticker: Fläche mit Leuchte (läuft oder angehalten), Einträgen mit Uhrzeit in Mono und
  // Satz, neue Einträge mit der Marke "neu". Anhalten und Weiterlaufen als Umschalter; der Takt läuft in der App und
  // ruht bei Anhalten. limit kürzt die Liste (Seitenspalte) mit Verweis auf alle Einträge.
  import { Panel, StatusLight, ToggleButton, Badge, Link } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { live } from '../lib/state.svelte.js';

  /** @type {{ limit?: number, title?: string }} */
  let { limit, title = 'Liveticker' } = $props();
  const shown = $derived(limit ? live.entries.slice(0, limit) : live.entries);
</script>

<div data-el="kiste/news-live-ticker" class="min-w-0">
  <Panel {title}>
    {#snippet actions()}
      <ToggleButton size="sm" pressed={live.paused} onchange={(on) => (live.paused = on)} icon={live.paused ? 'play' : 'pause'}>{live.paused ? 'Weiter' : 'Anhalten'}</ToggleButton>
    {/snippet}
    <StatusLight state={live.paused ? 'getrennt' : 'verbunden'}><span class="text-ki-klein text-ki-tinte-leise">{live.paused ? 'Angehalten' : 'Läuft, neue Einträge kommen von selbst'}</span></StatusLight>
    <ol class="m-0 grid list-none p-0" aria-live="polite">
      {#each shown as entry (entry.id)}
        <li class="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-b border-dashed border-ki-papier-linie py-2.5 last:border-b-0">
          <time class="pt-0.5 font-ki-code text-ki-klein whitespace-nowrap text-ki-messing-schrift">{entry.time}</time>
          <p class="m-0 ki-umbruch">
            {entry.text}
            {#if entry.fresh}<Badge tone="warn" icon="bolt" label="neu" class="ms-1 align-middle" />{/if}
          </p>
        </li>
      {/each}
    </ol>
    {#snippet footer()}
      {#if limit && live.entries.length > limit}
        <Link href={href({ seite: 'live' })} iconRight="chevron-right">Alle {live.entries.length} Einträge</Link>
      {:else}
        <span class="text-ki-klein text-ki-tinte-leise">{live.entries.length} Einträge seit 07:45</span>
      {/if}
    {/snippet}
  </Panel>
</div>
