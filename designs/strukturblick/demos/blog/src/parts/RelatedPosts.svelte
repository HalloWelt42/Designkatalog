<script>
  // Weitere Beiträge am Ende eines Artikels: drei Karten mit Titelbild, Titel und Angaben in Mono, gleich hoch in
  // einer Reihe. Ab 42rem Feldbreite drei Spalten, darunter eine.
  import { Card, Badge } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { imageOf } from '../posts.js';

  /** @type {{ posts: import('../posts.js').Post[] }} */
  let { posts } = $props();
</script>

<section data-el="strukturblick/blog-related" aria-labelledby="weitere-titel" class="flex min-w-0 flex-col gap-3">
  <h2 id="weitere-titel" class="m-0 text-sb-titel font-semibold">Weiterlesen</h2>
  <ul class="m-0 grid list-none gap-3 p-0 @2xl/inhalt:grid-cols-3">
    {#each posts as post (post.id)}
      <li class="min-w-0">
        <Card as="article" title={post.title} titleSize="titel" href={href({ seite: 'artikel', id: post.id })} ratio="video">
          {#snippet cover()}<Bild bild={imageOf(post)} />{/snippet}
          <p class="m-0 text-sb-klein text-sb-text-2">{post.teaser}</p>
          {#snippet footer()}
            <span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-2">{formatDate(post.date)}</span>
            <span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-2">{post.minutes} min</span>
            <span class="ml-auto flex gap-1">{#each post.tags.slice(0, 1) as tag (tag)}<Badge tone="second">{tag}</Badge>{/each}</span>
          {/snippet}
        </Card>
      </li>
    {/each}
  </ul>
</section>
