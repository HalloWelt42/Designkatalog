<script>
  // Fußleiste des Blogs: Marke, Post-Taste (öffnet die Anmeldung), Spalten mit Schlagworten,
  // Autorinnen und den neuesten Beiträgen.
  import { Footer } from '@designkatalog/mirage';
  import Brand from './Brand.svelte';
  import { href } from '../lib/router.svelte.js';
  import { posts, authors, tagCounts, blogTitle } from '../posts.js';

  /** @type {{ onnewsletter: () => void }} */
  let { onnewsletter } = $props();

  const columns = $derived([
    { title: 'Schlagworte', links: tagCounts.map(({ tag }) => ({ label: tag, href: href({ schlagwort: tag }) })) },
    { title: 'Autorinnen', links: authors.map((a) => ({ label: a.name, href: href({ autorin: a.id }) })) },
    { title: 'Neu', links: posts.slice(0, 3).map((p) => ({ label: p.title, href: href({ seite: 'artikel', id: p.id }) })) },
  ]);
</script>

<Footer {columns} {onnewsletter} newsletterLabel="Post" note="{blogTitle} · erfundene Beiträge, frei zum Ausprobieren" heading="Fußleiste des Blogs">
  {#snippet brand()}<Brand />{/snippet}
  {#snippet newsletter()}Neue Beiträge etwa zweimal im Monat per Post.{/snippet}
</Footer>
