<script>
  // dateiregie/news-breaking - Eilmeldung als Hinweis in der Gefahrfarbe ohne Rand: Symbol, fetter Satz, Knopf zur
  // Meldung; Schließen blendet sie für diese Sitzung aus.
  import { Alert, Button } from '@designkatalog/dateiregie';
  import { breakingText, breaking } from '../stories.js';
  import { reading } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
  const text = breakingText.replace(/^Eilmeldung:\s*/, '');
</script>

{#if !reading.breakingHidden}
  <div data-el="dateiregie/news-breaking">
    {#snippet more()}<Button size="sm" href={href({ seite: 'artikel', id: breaking.id })} iconRight="arrow-right">Was jetzt gilt</Button>{/snippet}
    <Alert tone="fehler" icon="bolt" title="Eilmeldung" live dismissLabel="Eilmeldung ausblenden" ondismiss={() => (reading.breakingHidden = true)} action={phone ? undefined : more}>
      {text}
    </Alert>
    {#if phone}
      <Button size="lg" block class="mt-2" href={href({ seite: 'artikel', id: breaking.id })} iconRight="arrow-right">Was jetzt gilt</Button>
    {/if}
  </div>
{/if}
