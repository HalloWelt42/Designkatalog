<script>
  // dateiregie/news-story-rows - Meldungen als Zeilen (Telefon): Vorschaubild, Ressort mit Symbol und Uhrzeit,
  // Titel als Verweis über die ganze Zeile, rechts Merken mit 44 px. Gelesene Meldungen stehen leise.
  import { AspectRatio, Avatar, IconButton, Icon, StretchedLink, STRETCHED_SURFACE, ART_TEXT } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf, sectionInfoOf } from '../stories.js';
  import { reading, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ items: import('../stories.js').Story[] }} */
  let { items } = $props();
</script>

<ul data-el="dateiregie/news-story-rows" class="@container/zeilen m-0 grid list-none p-0">
  {#each items as story (story.id)}
    {@const isSaved = reading.saved.includes(story.id)}
    {@const info = sectionInfoOf(story.section)}
    {@const image = imageOf(story)}
    <li class={['grid grid-cols-[4.5rem_minmax(0,1fr)_auto] @max-[20rem]/zeilen:grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-dr-rand px-3 py-2 first:border-t-0', STRETCHED_SURFACE, isSaved && 'bg-dr-akzent-weich']}>
      {#if image}
        <AspectRatio ratio="square">{#snippet cover()}<Bild bild={image} />{/snippet}</AspectRatio>
      {:else}
        <span class="grid place-items-center"><Avatar icon={info.icon} label={story.section} size="lg" tone="neutral" /></span>
      {/if}
      <div class="grid min-w-0 gap-0.5">
        <span class="flex flex-wrap items-center gap-x-2 text-dr-marke text-dr-text-2">
          <span data-art={info.art} class={ART_TEXT}><Icon name={info.icon} /></span>{story.section}
          <span class="dr-zahl">{story.day === 'Heute' ? story.time : story.day}</span>
        </span>
        <StretchedLink href={href({ seite: 'artikel', id: story.id })} class={['font-semibold dr-umbruch', reading.read.includes(story.id) ? 'text-dr-text-3' : 'text-dr-text']}>{story.title}</StretchedLink>
      </div>
      <IconButton
        icon="bookmark"
        variant="quiet"
        size="lg"
        class="relative z-1"
        pressed={isSaved}
        label={isSaved ? `"${story.title}" nicht mehr merken` : `"${story.title}" merken`}
        onclick={() => toasts.push(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.')}
      />
    </li>
  {/each}
</ul>
