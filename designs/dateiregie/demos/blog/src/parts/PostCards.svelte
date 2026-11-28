<script>
  // dateiregie/blog-post-cards - Beiträge als Karten im Raster (je mindestens 16rem, Reihen gleich hoch): Titelbild,
  // Datum als Etikett, Titel als Verweis über die ganze Karte, Anriss, Lesezeit und Kommentare, unten Schlagworte
  // und Merken. Gemerkte Beiträge tragen ein Schildchen.
  import { Grid, Card, Badge, IconButton, Icon } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { imageOf } from '../posts.js';
  import { saved, toggleSaved, commentsOf, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import TagBadge from './TagBadge.svelte';

  /** @type {{ items: import('../posts.js').Post[], phone?: boolean, eager?: number }} */
  let { items, phone = false, eager = 3 } = $props();
</script>

<div data-el="dateiregie/blog-post-cards">
  <Grid min={16} gap={3}>
    {#each items as post, i (post.id)}
      {@const isSaved = saved.ids.includes(post.id)}
      <Card title={post.title} eyebrow={formatDate(post.date)} text={post.teaser} href={href({ seite: 'artikel', id: post.id })} ratio="video">
        {#snippet cover()}<Bild bild={imageOf(post)} eager={i < eager} />{/snippet}
        {#snippet badge()}{#if isSaved}<Badge tone="akzent" icon="bookmark">Gemerkt</Badge>{/if}{/snippet}
        {#snippet meta()}
          <span class="flex items-center gap-1.5 whitespace-nowrap"><Icon name="clock" /><span class="dr-zahl">{post.minutes}</span> min</span>
          <span class="flex items-center gap-1.5 whitespace-nowrap"><Icon name="comment" /><span class="dr-zahl">{commentsOf(post.id).length}</span> Kommentare</span>
        {/snippet}
        {#snippet footer()}
          <div class="flex min-w-0 flex-1 flex-wrap gap-1.5">{#each post.tags as t (t)}<TagBadge tag={t} link />{/each}</div>
          <IconButton
            icon="bookmark"
            variant="quiet"
            size={phone ? 'lg' : 'sm'}
            pressed={isSaved}
            label={isSaved ? `"${post.title}" nicht mehr merken` : `"${post.title}" merken`}
            onclick={() => toasts.push(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.')}
          />
        {/snippet}
      </Card>
    {/each}
  </Grid>
</div>
