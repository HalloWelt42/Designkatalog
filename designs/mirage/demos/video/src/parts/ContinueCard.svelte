<script>
  // Karte "Weiterschauen": breiteres Vorschaubild mit Fortschrittsbalken, Titel, Restzeit und Kapitel.
  // Unter 17rem Kartenbreite (große Schrift am Telefon) steht das Bild wie ab sm über dem Text.
  import { Icon, Progress } from '@designkatalog/mirage';
  import { chaptersOf, durationOf } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { watch } from '../lib/watch.svelte.js';
  import Thumb from './Thumb.svelte';

  /** @type {{ item: import('../data.js').Item }} */
  let { item } = $props();

  const position = $derived(watch.positionOf(item.id));
  const left = $derived(Math.max(1, Math.round((durationOf(item) - position) / 60)));
  const chapter = $derived(chaptersOf(item).findLast((entry) => entry.at <= position));
</script>

<div class="@container">
  <a
    data-el="mirage/video-continue-card"
    href={hrefFor('abspielen', item.id)}
    class="group flex gap-3 rounded-2xl bg-gray-100 p-2.5 ring-1 ring-transparent transition duration-300 hover:bg-gray-200/70 hover:ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 sm:flex-col sm:gap-0 @max-[17rem]:flex-col @max-[17rem]:gap-0 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud/70"
  >
    <Thumb seed={item.id} class="w-36 shrink-0 rounded-xl sm:w-full @max-[17rem]:w-full">
      <span class="absolute inset-0 grid place-items-center" aria-hidden="true">
        <span class="grid size-10 place-items-center rounded-full bg-black/25 text-white ring-1 ring-white/20 backdrop-blur-sm transition duration-300 motion-safe:group-hover:scale-110 sm:size-12"><Icon name="play" class="translate-x-px" /></span>
      </span>
    </Thumb>
    <div class="flex min-w-0 grow flex-col justify-center sm:px-1.5 sm:pt-3 sm:pb-1.5 @max-[17rem]:px-1.5 @max-[17rem]:pt-3 @max-[17rem]:pb-1.5">
      <h3 class="truncate text-sm font-semibold text-gray-900 dark:text-white">{item.title}</h3>
      <p class="mt-0.5 truncate text-xs text-gray-500 dark:text-zinc-400">{item.episode ?? item.kind} · {chapter?.title}</p>
      <div class="mt-2.5 flex items-center gap-2.5">
        <Progress value={Math.round(watch.ratio(item.id) * 100)} tone="violet" size="sm" class="grow" />
        <span class="shrink-0 text-xs text-gray-500 tabular-nums dark:text-zinc-400">noch {left} Min.</span>
      </div>
    </div>
  </a>
</div>
