<script>
  // Ressortkachel der Titelseite: Kopf mit Symbol, Ressortname und "Mehr", die neueste Meldung mit Bild,
  // darunter zwei weitere als Zeilen.
  import { Icon, ArrowIcon } from '@designkatalog/mirage';
  import StoryCard from './StoryCard.svelte';
  import { href } from '../lib/router.svelte.js';
  import { TONE_TILE } from '../lib/tones.js';

  /** @type {{ section: { name: string, icon: string, tone: string }, stories: any[] }} */
  let { section, stories } = $props();

  const [first, ...rest] = $derived(stories);
</script>

<section data-el="mirage/news-section-block" class="flex flex-col rounded-2xl bg-gray-100 p-5 dark:bg-mirage" aria-labelledby="ressort-{section.name}">
  <header class="flex flex-wrap items-center justify-between gap-3">
    <h3 id="ressort-{section.name}" class="flex grow basis-0 items-center gap-2.5 text-lg font-semibold text-gray-900 dark:text-white">
      <span class={['grid size-8 place-items-center rounded-lg', TONE_TILE[section.tone]]} aria-hidden="true"><Icon name={section.icon} class="text-[0.85rem]" /></span>
      {section.name}
    </h3>
    <a
      href={href({ seite: 'ressort', id: section.name })}
      class="group inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-gray-600 transition duration-200 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:text-zinc-400 dark:hover:text-white"
      aria-label="Mehr aus {section.name}"
    >
      Mehr <span class="transition duration-200 motion-safe:group-hover:translate-x-0.5"><ArrowIcon class="size-3" /></span>
    </a>
  </header>
  {#if first}
    <div class="mt-4"><StoryCard story={first} surface={false} /></div>
  {/if}
  {#if rest.length}
    <ul class="mt-4 flex flex-col gap-1 border-t border-black/5 pt-3 dark:border-white/10">
      {#each rest as story (story.id)}<li><StoryCard {story} variant="row" /></li>{/each}
    </ul>
  {/if}
</section>
