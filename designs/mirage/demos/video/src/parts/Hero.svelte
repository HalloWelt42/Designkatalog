<script>
  // Großer Kopf der Startansicht: Titelbild aus Verläufen über die ganze Breite, läuft nach unten in den Seitengrund
  // und nach links in eine Lesefläche aus. Darauf Überzeile, Titel, Angaben, Text, Abspielen und Merken.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { Badge, Button, Progress, ToggleButton } from '@designkatalog/mirage';
  import { detailsOf, durationOf, formatClock, formatMinutes, itemById } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { cover } from '../lib/theme.svelte.js';
  import { toasts, watch } from '../lib/watch.svelte.js';

  /** @type {{ id: string, class?: string }} */
  let { id, class: className = '' } = $props();

  const item = $derived(itemById(id));
  const info = $derived(detailsOf(id));
  const position = $derived(watch.positionOf(id));
  const started = $derived(position > 0 && position < durationOf(item));

  function toggleSaved() {
    const now = watch.toggleSaved(id);
    toasts.push({ tone: 'success', title: now ? 'Gemerkt' : 'Aus der Liste entfernt', text: item.title });
  }
</script>

<section data-el="mirage/video-hero" aria-labelledby="hero-titel" class={['relative isolate overflow-hidden', className]}>
  <div class="absolute inset-0 -z-20" style:background={cover(id)} aria-hidden="true"><Bild bild={bildFuer(id)} eager /></div>
  <div class="hero-drift absolute -inset-[10%] -z-20 opacity-25 mix-blend-soft-light" style:background={cover(`${id}-licht`)} aria-hidden="true"></div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/45 via-35% to-white/0 dark:from-night dark:via-night/45 dark:to-night/0" aria-hidden="true"></div>
  <div class="absolute inset-0 -z-10 hidden bg-gradient-to-r from-white/80 via-white/25 via-45% to-transparent md:block dark:from-night/80 dark:via-night/25" aria-hidden="true"></div>

  <div class="mx-auto flex min-h-[30rem] w-full max-w-5xl flex-col justify-end px-5 pt-28 pb-8 sm:min-h-[34rem] md:pb-12 lg:px-3 xl:min-h-[40rem] xl:max-w-7xl 2xl:max-w-360">
    <div class="max-w-2xl">
      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="category">{item.kind}</Badge>
        <Badge variant="new">Neu</Badge>
      </div>
      <h1 id="hero-titel" class="mt-4 text-4xl font-bold tracking-tight text-balance text-gray-900 sm:text-5xl xl:text-6xl dark:text-white">{item.title}</h1>
      <p class="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-gray-600 dark:text-zinc-300">
        <span>{info.year}</span><span aria-hidden="true">·</span><span>{formatMinutes(item.minutes)}</span><span aria-hidden="true">·</span>
        <span class="rounded border border-gray-400/70 px-1 text-xs dark:border-white/30">ab {info.age}</span><span aria-hidden="true">·</span><span>Untertitel</span>
      </p>
      <p class="mt-4 max-w-xl text-base/relaxed text-pretty text-gray-700 sm:text-lg/relaxed dark:text-zinc-300">{info.text}</p>
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <Button href={hrefFor('abspielen', id)} variant="contrast" shape="pill" size="lg" icon="play">
          {started ? `Weiterschauen ab ${formatClock(position)}` : 'Abspielen'}
        </Button>
        <ToggleButton shape="pill" icon="plus" iconPressed="check" pressed={watch.saved.has(id)} onchange={toggleSaved} class="min-h-12 backdrop-blur-sm">
          {watch.saved.has(id) ? 'Gemerkt' : 'Merken'}
        </ToggleButton>
      </div>
      {#if started}
        <div class="mt-5 flex max-w-sm items-center gap-3 text-xs text-gray-600 tabular-nums dark:text-zinc-400">
          <Progress value={Math.round(watch.ratio(id) * 100)} tone="violet" size="sm" class="grow" />
          noch {Math.round((durationOf(item) - position) / 60)} Min.
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .hero-drift {
    animation: hero-drift 24s ease-in-out infinite alternate;
  }
  @keyframes hero-drift {
    to {
      transform: translate3d(4%, -3%, 0) scale(1.05);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-drift {
      animation: none;
    }
  }
</style>
