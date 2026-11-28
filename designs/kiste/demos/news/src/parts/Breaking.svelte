<script>
  // kiste/news-breaking - Eilmeldung als Band in Messing über der Ausgabe: Blitz, Satz, Verweis zum Liveticker und
  // Schließen (am Telefon führt der erhabene Knopf zum Ticker, dort nur Schließen). Geschlossen bleibt sie für die Sitzung weg.
  import { Banner, Link, CloseButton } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { view } from '../lib/state.svelte.js';
  import { breaking } from '../stories.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
</script>

{#if view.breaking}
  <div data-el="kiste/news-breaking" class="min-w-0 overflow-hidden rounded-ki-2 border border-ki-papier-linie">
    <Banner tone="fassung" icon="bolt" text={breaking}>
      {#snippet action()}
        {#if !phone}<Link href={href({ seite: 'live' })} iconRight="chevron-right">Liveticker</Link>{/if}
        <CloseButton size="sm" label="Eilmeldung ausblenden" onclick={() => (view.breaking = false)} />
      {/snippet}
    </Banner>
  </div>
{/if}
