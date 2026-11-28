<script>
  // Aufmacher der Startansicht: der neueste Beitrag als große Karte mit Titelbild in der Mulde, Überzeile mit
  // Schlagworten, Titel, Anriss und Angaben. Ab 48rem Feldbreite steht das Bild links neben dem Text.
  import { Card, AspectRatio, Eyebrow, Badge, Lead, Button } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { imageOf } from '../posts.js';
  import { mode } from '../lib/screen.svelte.js';
  import PostMeta from './PostMeta.svelte';

  /** @type {{ post: import('../posts.js').Post }} */
  let { post } = $props();
  const target = $derived(href({ seite: 'artikel', id: post.id }));
</script>

<div data-el="strukturblick/blog-featured" class="min-w-0">
  <Card as="article">
    <div class="grid gap-4 @2xl/inhalt:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <AspectRatio ratio="video" label="Titelbild" class="-mx-3 -mt-3 @2xl/inhalt:mx-0 @2xl/inhalt:mt-0 @2xl/inhalt:aspect-auto @2xl/inhalt:min-h-56">
        {#snippet cover()}<Bild bild={imageOf(post)} eager />{/snippet}
      </AspectRatio>
      <div class="flex min-w-0 flex-col gap-3">
        <Eyebrow icon="star">
          Neuester Beitrag
          {#snippet after()}<span class="flex flex-wrap gap-1">{#each post.tags as tag (tag)}<Badge tone="second">{tag}</Badge>{/each}</span>{/snippet}
        </Eyebrow>
        <h2 class="m-0 text-sb-seitentitel leading-[1.2] font-semibold">
          <a href={target} class="text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">{post.title}</a>
        </h2>
        <Lead>{post.teaser}</Lead>
        <PostMeta {post} linked={mode() !== 'phone'} />
        <div class="mt-auto flex flex-wrap gap-2 pt-1">
          <Button variant="primary" icon="book-open" href={target} size={mode() === 'phone' ? 'lg' : 'md'}>Lesen</Button>
        </div>
      </div>
    </div>
  </Card>
</div>
