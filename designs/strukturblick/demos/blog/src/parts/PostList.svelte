<script>
  // Artikelliste: je Beitrag eine erhabene Zeile mit Vorschaubild in der Mulde, Titel, Anriss, Angaben in Mono und
  // Schlagworten. Die ganze Zeile führt zum Artikel; gemerkte Beiträge tragen ein Lesezeichen. Ab 42rem Feldbreite
  // stehen die Zeilen in zwei Spalten, darunter in einer; das Bild wird am Telefon kleiner.
  import { MediaObject, AspectRatio, Badge, Icon } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { saved, commentsOf } from '../lib/state.svelte.js';
  import { imageOf, authorById } from '../posts.js';

  /** @type {{ posts: import('../posts.js').Post[], label?: string, columns?: boolean }} */
  let { posts, label = 'Beiträge', columns = true } = $props();
</script>

<ul data-el="strukturblick/blog-post-list" aria-label={label} class={['m-0 grid list-none gap-3 p-0', columns && '@2xl/inhalt:grid-cols-2']}>
  {#each posts as post (post.id)}
    <li class="min-w-0">
      <MediaObject title={post.title} href={href({ seite: 'artikel', id: post.id })} class="h-full">
        {#snippet lead()}
          <AspectRatio ratio="square" label="Bild" class="w-[80px] @md/inhalt:w-28" cover={imageOf(post) ? cover : undefined} />
          {#snippet cover()}<Bild bild={imageOf(post)} />{/snippet}
        {/snippet}
        <span class="text-sb-klein text-sb-text-2">{post.teaser}</span>
        <span class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sb-marke text-sb-text-2">
          <span class="font-sb-mono whitespace-nowrap">{formatDate(post.date)}</span>
          <span class="font-sb-mono whitespace-nowrap">{post.minutes} min</span>
          <span class="flex items-center gap-1 font-sb-mono whitespace-nowrap" title="Kommentare"><Icon name="comment" class="text-sb-text-3" />{commentsOf(post.id).length}<span class="sb-nur-vorleser"> Kommentare</span></span>
          {#if saved.ids.includes(post.id)}<Icon name="bookmark" label="Gemerkt" class="text-sb-akzent" />{/if}
          <span class="whitespace-nowrap">{authorById(post.author).name}</span>
        </span>
        <span class="mt-1 flex flex-wrap gap-1">
          {#each post.tags as tag (tag)}<Badge tone="second">{tag}</Badge>{/each}
        </span>
      </MediaObject>
    </li>
  {/each}
</ul>
