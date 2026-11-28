<script>
  // Eilmeldung: Band im Fehlerton über dem Inhalt mit Uhrzeit in Mono, Text und Verweis auf die Meldung.
  // Ausblenden gilt für diese Sitzung. Am Telefon ist der Verweis ein großer Knopf; das Schließen des Bands ist auf
  // Tippgeräten von sich aus 44 px groß.
  import { Alert, Link, Button } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { breaking, breakingText } from '../stories.js';

  /** @type {{ onclose: () => void }} */
  let { onclose } = $props();
  const text = breakingText.replace(/^Eilmeldung:\s*/, '');
  const phone = $derived(mode() === 'phone');
  const target = href({ seite: 'artikel', id: breaking.id });
</script>

<div data-el="strukturblick/news-breaking" class="min-w-0">
  <Alert tone="error" icon="bolt" title="Eilmeldung" {onclose} closeLabel="Eilmeldung ausblenden" live>
    <span class="font-sb-mono whitespace-nowrap">{breaking.time}</span> {text}
    {#snippet actions()}
      {#if phone}
        <Button href={target} size="lg" iconRight="arrow-right">Was jetzt gilt</Button>
      {:else}
        <Link href={target} tone="inherit" iconRight="arrow-right">Was jetzt gilt</Link>
      {/if}
    {/snippet}
  </Alert>
</div>
