<script>
  import { VisuallyHidden, SkipLink, StretchedLink, Truncate, FocusRing, HoverLift, Icon } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const card = 'rounded-2xl bg-white/50 p-7 dark:bg-slate-950/30';
  const long = 'Ein langer Beschreibungstext, der mehr Platz bräuchte, als die Karte bietet, und deshalb sauber gekürzt wird, damit die Raster gleich hoch bleiben und nichts überläuft.';
</script>

<Specimen id="mirage/visually-hidden">
  <button type="button" class="grid size-10 place-items-center rounded-full bg-white text-gray-700 ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:bg-gray-900 dark:text-white dark:ring-white/10">
    <Icon name="bell" />
    <VisuallyHidden>Benachrichtigungen öffnen</VisuallyHidden>
  </button>
</Specimen>

<Specimen id="mirage/skip-link">
  <p class="text-sm text-gray-600 dark:text-zinc-400">In diesen Bereich klicken und mit Tab weiterspringen: der Sprunglink erscheint oben links.</p>
  <SkipLink href="#el-mirage-skip-link">Zum Inhalt springen</SkipLink>
</Specimen>

<Specimen id="mirage/stretched-link">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    {#each ['Erste Karte', 'Zweite Karte'] as title (title)}
      <article class="relative rounded-2xl bg-white/50 p-7 transition duration-200 hover:bg-white/70 dark:bg-slate-950/30 dark:hover:bg-slate-950/80">
        <h3 class="font-medium text-gray-800 dark:text-white"><StretchedLink href="#el-mirage-stretched-link">{title}</StretchedLink></h3>
        <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Die ganze Fläche ist klickbar.</p>
      </article>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/truncate">
  <div class={['max-w-xs', card]}>
    <Truncate title={long}>{long}</Truncate>
  </div>
</Specimen>

<Specimen id="mirage/line-clamp">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
    {#each [2, 3, 4] as lines (lines)}
      <div class={card}>
        <p class="mb-2 text-xs opacity-50">{lines} Zeilen</p>
        <Truncate {lines} class="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{long}</Truncate>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/focus-ring">
  <div class="flex flex-wrap items-center gap-4">
    <FocusRing class="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900">Mit Tab fokussieren</FocusRing>
    <FocusRing as="a" href="#el-mirage-focus-ring" class="rounded-2xl bg-white/50 px-5 py-3 text-sm dark:bg-slate-950/30">Fokussierbare Karte</FocusRing>
  </div>
</Specimen>

<Specimen id="mirage/focus-ring-offset">
  <FocusRing variant="offset" class="rounded-xl bg-zinc-800 px-6 py-3 text-sm font-medium text-white dark:bg-indigo-700/80">Absenden</FocusRing>
</Specimen>

<Specimen id="mirage/focus-ring-inset">
  <FocusRing variant="inset" class="block aspect-video w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-sky-300 to-indigo-100 dark:from-sky-950 dark:to-slate-900">
    <span class="sr-only">Bild vergrößern</span>
  </FocusRing>
</Specimen>

<Specimen id="mirage/hover-lift">
  <HoverLift class="max-w-xs rounded-2xl bg-white/50 p-7 hover:bg-white/70 dark:bg-slate-950/30 dark:hover:bg-slate-950/80">
    <p class="font-medium text-gray-800 dark:text-white">Überfahren</p>
    <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Hebt sich um 2 px.</p>
  </HoverLift>
</Specimen>

<Specimen id="mirage/hover-lift-lg">
  <HoverLift variant="lift-lg" class="flex max-w-xs flex-col items-center rounded-xl bg-gray-100/80 p-8 text-center hover:bg-gray-200/80 dark:bg-gray-800/50 dark:hover:bg-gray-700/50">
    <p class="font-medium">Überfahren</p>
    <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Hebt sich um 4 px mit Schatten.</p>
  </HoverLift>
</Specimen>

<Specimen id="mirage/hover-scale">
  <HoverLift variant="scale" as="span" class="inline-flex items-center gap-2 rounded-full bg-white/50 py-2 pr-4 pl-3.5 text-sm text-slate-500 ring-1 ring-slate-200 hover:bg-white/70 hover:text-black dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80 dark:hover:bg-cloud/50 dark:hover:text-white">
    <Icon name="bolt" /> Überfahren
  </HoverLift>
</Specimen>

<Specimen id="mirage/hover-nudge">
  <a href="#el-mirage-hover-nudge" class="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-gray-700 transition duration-200 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-slate-300 dark:hover:text-white">
    Weiterlesen
    <HoverLift variant="nudge" as="span"><Icon name="arrow-right" class="text-xs" /></HoverLift>
  </a>
</Specimen>
