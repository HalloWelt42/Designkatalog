<script>
  // Fußleiste: Marke, Taste für die Morgenlage (öffnet die Anmeldung), Ressorts.
  import { Footer } from '@designkatalog/mirage';
  import Brand from './Brand.svelte';
  import { href } from '../lib/router.svelte.js';
  import { sections, paper } from '../stories.js';

  /** @type {{ onnewsletter: () => void }} */
  let { onnewsletter } = $props();

  const columns = $derived([
    { title: 'Ressorts', links: [{ label: 'Titelseite', href: href() }, ...sections.map((name) => ({ label: name, href: href({ seite: 'ressort', id: name }) }))] },
  ]);
</script>

<Footer {columns} {onnewsletter} newsletterLabel="Morgenlage" note="{paper.title} · alle Meldungen erfunden" heading="Fußleiste">
  {#snippet brand()}<Brand />{/snippet}
  {#snippet newsletter()}Die wichtigsten Meldungen jeden Morgen um sechs per Post.{/snippet}
</Footer>
