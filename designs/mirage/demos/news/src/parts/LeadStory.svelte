<script>
  // Aufmacher: großes Titelbild mit Ressort-Marke, Titel 30 bis 48 px, Anriss, Autorin und Lesedauer.
  // Telefon und Tablet gestapelt, ab xl Bild (5 von 12 Spalten) und Text nebeneinander. Die ganze Karte ist der Link.
  import { Avatar, StretchedLink, CardArrow } from '@designkatalog/mirage';
  import StoryCover from './StoryCover.svelte';
  import SectionLabel from './SectionLabel.svelte';
  import { href } from '../lib/router.svelte.js';
  import { person } from '../stories.js';

  /** @type {{ story: any, label?: string }} */
  let { story, label = 'Aufmacher' } = $props();

  const author = $derived(person(story.author));
</script>

<article
  data-el="mirage/news-lead-story"
  class="group relative z-0 overflow-hidden rounded-2xl bg-gray-100 transition duration-300 hover:bg-violet-200/50 xl:grid xl:grid-cols-12 dark:bg-mirage dark:hover:bg-violet-500/10"
>
  <StoryCover {story} eager class="h-60 sm:h-80 xl:col-span-5 xl:h-full xl:min-h-[26rem]">
    <span class="absolute top-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-900 ring-1 ring-black/5 backdrop-blur-sm dark:bg-black/40 dark:text-white dark:ring-white/10">{label}</span>
  </StoryCover>
  <div class="flex flex-col p-6 sm:p-8 xl:col-span-7 xl:p-10">
    <SectionLabel {story} />
    <h2 class="mt-3 text-2xl leading-tight font-bold text-pretty text-gray-900 sm:text-3xl lg:text-4xl dark:text-white">
      <StretchedLink href={href({ seite: 'artikel', id: story.id })}>{story.title}</StretchedLink>
    </h2>
    <p class="mt-4 leading-relaxed text-pretty text-gray-600 sm:text-lg dark:text-zinc-400">{story.teaser}</p>
    <div class="mt-auto flex items-center justify-between gap-4 pt-8">
      {#if author}
        <div class="flex min-w-0 items-center gap-3 text-sm">
          <Avatar name={author.name} tone={author.tone} />
          <div class="min-w-0">
            <div class="truncate font-medium text-gray-800 dark:text-white">{author.name}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400">{author.role} · {story.minutes} Min. Lesezeit</div>
          </div>
        </div>
      {/if}
      <CardArrow class="size-4 transition duration-300 will-change-transform motion-safe:group-hover:translate-x-1" />
    </div>
  </div>
</article>
