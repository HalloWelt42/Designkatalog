<script>
  // Meldung als Karte. cover: Titelbild, Ressort und Zeit, Titel, Anriss (Raster). row: kleines Vorschaubild links,
  // Titel und Zeit (Listen in Ressortkacheln). Die ganze Fläche ist der Link, Überfahren hellt auf wie die Blog-Karte.
  import { StretchedLink } from '@designkatalog/mirage';
  import StoryCover from './StoryCover.svelte';
  import SectionLabel from './SectionLabel.svelte';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ story: any, variant?: 'cover' | 'row', surface?: boolean }} */
  let { story, variant = 'cover', surface = true } = $props();

  const link = $derived(href({ seite: 'artikel', id: story.id }));
</script>

{#if variant === 'cover'}
  <article
    data-el="mirage/news-story-card"
    class={[
      'group relative flex flex-col overflow-hidden rounded-2xl transition duration-300',
      surface ? 'bg-zinc-200/60 hover:bg-violet-200/60 dark:bg-mirage dark:hover:bg-violet-500/10' : '',
    ]}
  >
    <StoryCover {story} class={surface ? 'h-40' : 'h-40 rounded-xl'} />
    <div class={surface ? 'flex grow flex-col p-5' : 'flex grow flex-col pt-4'}>
      <SectionLabel {story} />
      <h3 class="mt-2 text-lg leading-snug font-semibold text-pretty text-gray-900 dark:text-white">
        <StretchedLink href={link}>{story.title}</StretchedLink>
      </h3>
      <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">{story.teaser}</p>
    </div>
  </article>
{:else}
  <article data-el="mirage/news-story-row" class="group relative -mx-2 flex min-h-11 items-start gap-3 rounded-xl p-2 transition duration-200 hover:bg-white/70 dark:hover:bg-haiti">
    <StoryCover {story} class="size-14 shrink-0 rounded-lg" />
    <div class="min-w-0">
      <h3 class="text-sm leading-snug font-medium text-pretty text-gray-900 dark:text-white">
        <StretchedLink href={link} radius="xl">{story.title}</StretchedLink>
      </h3>
      <p class="mt-1 text-xs text-gray-500 dark:text-gray-400"><time>{story.day}, {story.time}</time> · {story.minutes} Min.</p>
    </div>
  </article>
{/if}
