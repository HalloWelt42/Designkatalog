<script>
  // Beitragsraster aus Blog-Karten der Bibliothek: Telefon einspaltig, ab sm zwei Spalten.
  import { CardBlog } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';
  import { toneOf, longDate } from '../posts.js';

  /** @type {{ posts: any[], columns?: 2 | 3 }} */
  let { posts, columns = 2 } = $props();
</script>

<div data-el="mirage/blog-post-grid" class={['grid gap-5 sm:grid-cols-2', columns === 3 ? 'lg:grid-cols-3' : '']}>
  {#each posts as post (post.id)}
    <CardBlog href={href({ seite: 'artikel', id: post.id })} title={post.title} date="{longDate(post.date)} · {post.minutes} Min." datetime={post.date} tone={toneOf(post)}>
      {post.teaser}
    </CardBlog>
  {/each}
</div>
