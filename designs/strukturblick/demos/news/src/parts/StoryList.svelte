<script>
  // Meldungsliste: erhabene Zeilen mit Vorschaubild (ohne Bild bleibt die Mulde mit Platzhalter), Titel, Anriss und
  // Ressort. Die ganze Zeile führt zur Meldung, gemerkte tragen ein Lesezeichen. columns teilt ab 42rem in zwei Spalten.
  import { MediaObject, AspectRatio, Icon } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { imageOf } from '../stories.js';
  import StoryMeta from './StoryMeta.svelte';

  /** @type {{ stories: import('../stories.js').Story[], label: string, columns?: boolean, section?: boolean }} */
  let { stories, label, columns = false, section = true } = $props();
</script>

<ul data-el="strukturblick/news-story-list" aria-label={label} class={['m-0 grid list-none gap-2 p-0', columns && '@2xl/inhalt:grid-cols-2']}>
  {#each stories as story (story.id)}
    {@const image = imageOf(story)}
    <li class="min-w-0">
      <MediaObject title={story.title} href={href({ seite: 'artikel', id: story.id })} class="h-full">
        {#snippet lead()}
          <AspectRatio ratio="photo" label="Ohne Bild" class="w-[80px] @md/inhalt:w-28" cover={image ? cover : undefined} />
          {#snippet cover()}<Bild bild={image} />{/snippet}
        {/snippet}
        <span class="text-sb-klein text-sb-text-2">{story.teaser}</span>
        <span class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <StoryMeta {story} {section} />
          {#if saved.ids.includes(story.id)}<Icon name="bookmark" label="Gemerkt" class="text-sb-akzent" />{/if}
        </span>
      </MediaObject>
    </li>
  {/each}
</ul>
