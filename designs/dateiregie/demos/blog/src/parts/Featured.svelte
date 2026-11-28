<script>
  // dateiregie/blog-featured - Aufmacher: Tafel mit dem neuesten Beitrag, Titelbild im festen Verhältnis, Datum und
  // Lesezeit in Chakra Petch, Titel, Anriss, Schlagworte, Lesen und Merken. Ab 36rem Tafelbreite Bild neben dem Text.
  import { Panel, AspectRatio, Button, ToggleButton, Lead } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { imageOf, authorById } from '../posts.js';
  import { saved, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import TagBadge from './TagBadge.svelte';

  /** @type {{ post: import('../posts.js').Post, phone?: boolean }} */
  let { post, phone = false } = $props();
  const author = $derived(authorById(post.author));
  const isSaved = $derived(saved.ids.includes(post.id));
</script>

<Panel title="Neuester Beitrag" icon="feather-pointed">
  <div data-el="dateiregie/blog-featured" class="grid gap-4 @[36rem]/tafel:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @[36rem]/tafel:items-start">
    <AspectRatio ratio="photo">
      {#snippet cover()}<Bild bild={imageOf(post)} eager />{/snippet}
    </AspectRatio>
    <div class="grid content-start gap-2">
      <p class="flex flex-wrap items-center gap-x-2 gap-y-1 text-dr-marke text-dr-text-2">
        <span class="dr-zahl whitespace-nowrap">{formatDate(post.date)}</span><span aria-hidden="true">·</span>
        <span class="whitespace-nowrap"><span class="dr-zahl">{post.minutes}</span> min</span><span aria-hidden="true">·</span>
        <span>{author?.name}</span>
      </p>
      <h2 class="text-dr-titel leading-tight font-bold dr-umbruch">{post.title}</h2>
      <Lead>{post.teaser}</Lead>
      <div class="flex flex-wrap gap-1.5">{#each post.tags as t (t)}<TagBadge tag={t} link />{/each}</div>
      <div class="mt-1 flex flex-wrap gap-2">
        <Button variant="primary" size={phone ? 'lg' : 'md'} href={href({ seite: 'artikel', id: post.id })} iconRight="arrow-right">Beitrag lesen</Button>
        <ToggleButton
          size={phone ? 'lg' : 'md'}
          icon="bookmark"
          pressed={isSaved}
          onchange={() => toasts.push(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.')}
        >{isSaved ? 'Gemerkt' : 'Merken'}</ToggleButton>
      </div>
    </div>
  </div>
</Panel>
