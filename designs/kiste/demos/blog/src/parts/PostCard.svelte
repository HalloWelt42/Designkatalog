<script>
  // kiste/blog-post-card - Beitragskarte: Fläche mit Titelbild (eingepasst), Datum in Mono, Titel als gestreckter
  // Verweis über die ganze Karte, Anriss und Schlagworte im Fuß. Hover eine Papierstufe tiefer, Fokus Messingfläche.
  // Karten einer Reihe sind gleich hoch (Fläche h-full, Fuß mt-auto).
  import { Panel, AspectRatio, Heading, Eyebrow, StretchedLink, Icon, STRETCHED_SURFACE } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { imageOf, formatDate } from '../posts.js';
  import TagChips from './TagChips.svelte';

  /** @type {{ post: any, level?: 2 | 3 }} */
  let { post, level = 3 } = $props();
</script>

<div data-el="kiste/blog-post-card" class="h-full min-w-0">
  <Panel as="article" class={[STRETCHED_SURFACE, 'hover:bg-ki-papier-tief']}>
    <AspectRatio ratio="photo">
      {#snippet cover()}<Bild bild={imageOf(post.id)} eager alt="" />{/snippet}
    </AspectRatio>
    <Eyebrow>
      <time datetime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min
      {#if saved.ids.includes(post.id)}<span class="ms-1 text-ki-messing-schrift"><Icon name="bookmark" label="gemerkt" /></span>{/if}
    </Eyebrow>
    <Heading {level} look={4}>
      <StretchedLink href={href({ seite: 'beitrag', id: post.id })}>{post.title}</StretchedLink>
    </Heading>
    <p class="m-0 text-ki-klein text-ki-tinte-weich">{post.teaser}</p>
    <div class="mt-auto"><TagChips tags={post.tags} /></div>
  </Panel>
</div>
