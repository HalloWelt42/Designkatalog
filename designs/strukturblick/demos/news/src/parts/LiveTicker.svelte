<script>
  // Liveticker: Einträge mit Uhrzeit in Mono an einer Zeitleiste, der neueste oben. Ein neuer Eintrag erscheint im
  // Creme der Hervorhebung (bei reduzierter Bewegung ohne Einblenden). Kopf mit Lampe (läuft oder angehalten),
  // Anhalten und Fortsetzen sowie der Zahl der wartenden Einträge. limit kürzt die Liste (Titelseite).
  import { Card, StatusDot, IconButton, Button, Counter } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { ticker } from '../lib/state.svelte.js';

  /** @type {{ limit?: number }} */
  let { limit } = $props();
  const entries = $derived(limit ? ticker.entries.slice(0, limit) : ticker.entries);
  const phone = $derived(mode() === 'phone');
</script>

<div data-el="strukturblick/news-live-ticker" class="min-w-0">
  <Card title="Liveticker" icon="tower-broadcast">
    {#snippet aside()}
      <span class="flex items-center gap-2 text-sb-marke text-sb-text-2">
        <StatusDot tone={ticker.running ? 'warn' : 'idle'} label={ticker.running ? 'Ticker läuft' : 'Ticker angehalten'} />
        {#if !phone}<span class="whitespace-nowrap">{ticker.running ? 'läuft' : 'angehalten'}</span>{/if}
        <IconButton
          icon={ticker.running ? 'pause' : 'play'}
          label={ticker.running ? 'Ticker anhalten' : 'Ticker fortsetzen'}
          size={phone ? 'lg' : 'sm'}
          variant="quiet"
          onclick={() => (ticker.running = !ticker.running)}
        />
      </span>
    {/snippet}
    <ol aria-live="polite" class="m-0 flex list-none flex-col p-0">
      {#each entries as entry (entry.id)}
        <li class={['ticker-eintrag grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 py-2 sb-linie-unten', entry.fresh && 'neu bg-sb-hervor']}>
          <span class="relative pl-3 font-sb-mono text-sb-klein font-semibold whitespace-nowrap text-sb-akzent">
            <span class="absolute top-[0.45em] left-0 size-1.5 bg-sb-akzent-flaeche" aria-hidden="true"></span>{entry.time}
          </span>
          <span class="min-w-0 text-sb-klein">{entry.text}</span>
        </li>
      {/each}
    </ol>
    {#snippet footer()}
      <span class="flex items-center gap-1.5 text-sb-marke text-sb-text-3"><Counter value={ticker.pending} /> Einträge folgen</span>
      {#if limit}
        <Button href={href({ seite: 'live' })} size={phone ? 'lg' : 'sm'} iconRight="arrow-right" class="ml-auto">Alle Einträge</Button>
      {/if}
    {/snippet}
  </Card>
</div>

<style>
  @media (prefers-reduced-motion: no-preference) {
    .ticker-eintrag.neu {
      animation: einblenden 0.6s ease-out;
    }
  }
  @keyframes einblenden {
    from {
      opacity: 0;
      transform: translateY(-0.4rem);
    }
  }
</style>
