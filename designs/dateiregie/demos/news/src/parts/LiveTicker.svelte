<script>
  // dateiregie/news-live - Liveticker: Tafel mit Leuchte (läuft oder angehalten), Einträge mit Uhrzeit in Chakra
  // Petch und neuem Eintrag mit Schildchen; die Uhr holt alle 12 Sekunden den nächsten Eintrag. Kurzform mit limit
  // auf der Titelseite, ganz in der Ansicht Live mit Schalter und "Jetzt holen".
  import { Panel, StatusLight, Badge, Button, Switch, Counter } from '@designkatalog/dateiregie';
  import { live, hasMore, fetchNow, LIVE_EVERY_S } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ limit?: number, phone?: boolean, full?: boolean }} */
  let { limit, phone = false, full = false } = $props();
  const shown = $derived(limit ? live.entries.slice(0, limit) : live.entries);
  const running = $derived(live.auto && hasMore());
</script>

<Panel title="Liveticker: Sturmtief" icon="tower-broadcast" label="Liveticker">
  {#snippet head()}
    <StatusLight tone={running ? 'info' : 'aus'} class="text-dr-marke text-dr-text-2">
      {#if running}nächster in <span class="dr-zahl">{live.left}</span> s{:else if hasMore()}angehalten{:else}keine weiteren{/if}
    </StatusLight>
  {/snippet}
  <ol data-el="dateiregie/news-live" aria-live="polite" class="m-0 grid list-none p-0">
    {#each shown as entry (entry.id)}
      <li class={['grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 border-t border-dr-rand py-2 first:border-t-0 first:pt-0', entry.fresh && 'font-semibold']}>
        <span class="dr-zahl pt-px text-dr-marke text-dr-akzent">{entry.time}</span>
        <span class="text-dr-klein">
          {entry.text}
          {#if entry.fresh}<Badge tone="info" class="ml-1 align-middle">Neu</Badge>{/if}
        </span>
      </li>
    {/each}
  </ol>
  {#snippet footer()}
    {#if full}
      <Switch bind:checked={live.auto} disabled={!hasMore()}>Alle {LIVE_EVERY_S} s neue Einträge holen</Switch>
      <Button size={phone ? 'lg' : 'sm'} icon="rotate-right" class="ml-auto" disabled={!hasMore()} onclick={fetchNow}>Jetzt holen</Button>
    {:else}
      <span class="text-dr-marke text-dr-text-2"><Counter value={live.entries.length} /> Einträge seit 07:45 Uhr</span>
      <Button size={phone ? 'lg' : 'sm'} iconRight="arrow-right" class="ml-auto" href={href({ seite: 'live' })}>Ganzer Ticker</Button>
    {/if}
  {/snippet}
</Panel>
