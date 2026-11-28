<script>
  // Aufmacher der Titelseite: großes Bild in der Mulde, Überzeile mit Ressort und Zeit in Mono, Titel in
  // Seitentitelgröße, Anriss und Verfasser. Ab 42rem Feldbreite steht der Text rechts neben dem Bild.
  import { Card, AspectRatio, Eyebrow, Lead, Button, Avatar } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { imageOf, authorOf } from '../stories.js';
  import StoryMeta from './StoryMeta.svelte';

  /** @type {{ story: import('../stories.js').Story }} */
  let { story } = $props();
  const target = $derived(href({ seite: 'artikel', id: story.id }));
  const person = $derived(authorOf(story));
</script>

<div data-el="strukturblick/news-lead" class="min-w-0">
  <Card as="article">
    <div class="grid gap-4 @2xl/inhalt:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <AspectRatio ratio="video" label="Bild zum Aufmacher" class="-mx-3 -mt-3 @2xl/inhalt:mx-0 @2xl/inhalt:mt-0 @2xl/inhalt:aspect-auto @2xl/inhalt:min-h-64">
        {#snippet cover()}<Bild bild={imageOf(story)} eager />{/snippet}
      </AspectRatio>
      <div class="flex min-w-0 flex-col gap-3">
        <Eyebrow icon="star">Aufmacher</Eyebrow>
        <StoryMeta {story} />
        <h2 class="m-0 text-sb-seitentitel leading-[1.2] font-semibold">
          <a href={target} class="text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">{story.title}</a>
        </h2>
        <Lead>{story.teaser}</Lead>
        <span class="flex items-center gap-2 text-sb-klein text-sb-text-2"><Avatar label={person.name} size="sm" />{person.name} · {person.role}</span>
        <div class="mt-auto pt-1">
          <Button variant="primary" icon="book-open" href={target} size={mode() === 'phone' ? 'lg' : 'md'}>Weiterlesen</Button>
        </div>
      </div>
    </div>
  </Card>
</div>
