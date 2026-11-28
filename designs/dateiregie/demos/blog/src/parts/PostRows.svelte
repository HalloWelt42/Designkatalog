<script>
  // dateiregie/blog-post-rows - Beiträge als Zeilen am Telefon: quadratisches Vorschaubild, Titel als Verweis über
  // die ganze Zeile, Datum und Lesezeit, rechts Merken mit 44 px. Linie zwischen den Zeilen, gemerkt weicher Akzent.
  import { MediaObject, AspectRatio, IconButton, StretchedLink, STRETCHED_SURFACE } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { imageOf } from '../posts.js';
  import { saved, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ items: import('../posts.js').Post[] }} */
  let { items } = $props();
</script>

<ul data-el="dateiregie/blog-post-rows" class="@container/zeilen m-0 grid list-none p-0">
  {#each items as post (post.id)}
    {@const isSaved = saved.ids.includes(post.id)}
    <li class={['border-t border-dr-rand px-3 py-2 first:border-t-0', STRETCHED_SURFACE, isSaved && 'bg-dr-akzent-weich']}>
      <MediaObject title={post.title} text="{formatDate(post.date)} · {post.minutes} min">
        {#snippet media()}
          <AspectRatio ratio="square" class="w-16 @max-[20rem]/zeilen:w-11">{#snippet cover()}<Bild bild={imageOf(post)} />{/snippet}</AspectRatio>
        {/snippet}
        <StretchedLink href={href({ seite: 'artikel', id: post.id })}><span class="dr-nur-vorleser">Lesen: {post.title}</span></StretchedLink>
        {#snippet aside()}
          <IconButton
            icon="bookmark"
            variant="quiet"
            size="lg"
            class="relative z-1"
            pressed={isSaved}
            label={isSaved ? `"${post.title}" nicht mehr merken` : `"${post.title}" merken`}
            onclick={() => toasts.push(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.')}
          />
        {/snippet}
      </MediaObject>
    </li>
  {/each}
</ul>
