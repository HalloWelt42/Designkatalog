<script>
  // Abspielansicht (?seite=abspielen&id=v1): Video, Angaben mit Aktionen und Beschreibung, Kapitel, als Nächstes.
  // Telefon: Video randlos oben, alles darunter. Tablet: Video über der ganzen Breite, darunter Angaben und Kapitel
  // nebeneinander. Rechner: Kapitel rechts neben dem Video, Als Nächstes darunter.
  import { Badge, Button, EmptyState, ToggleButton } from '@designkatalog/mirage';
  import { chaptersOf, detailsOf, durationOf, facts, formatMinutes, itemById, upNextOf } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { toasts, watch } from '../lib/watch.svelte.js';
  import ChapterList from '../parts/ChapterList.svelte';
  import UpNext from '../parts/UpNext.svelte';
  import VideoPlayer from '../parts/VideoPlayer.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const item = $derived(itemById(id));
  const info = $derived(detailsOf(id));
  const chapters = $derived(item ? chaptersOf(item) : []);
  const next = $derived(item ? upNextOf(item) : []);

  let playing = $state(false);
  let more = $state(false);

  // Neuer Titel: angehalten beginnen, Beschreibung eingeklappt
  $effect.pre(() => {
    void id;
    playing = false;
    more = false;
  });

  function jump(secs) {
    watch.setPosition(item.id, secs);
    playing = true;
    watch.touch(item.id);
  }

  function toggleSaved() {
    const now = watch.toggleSaved(item.id);
    toasts.push({ tone: 'success', title: now ? 'Gemerkt' : 'Aus der Liste entfernt', text: item.title });
  }

  function togglePlay() {
    if (watch.positionOf(item.id) >= durationOf(item)) watch.setPosition(item.id, 0);
    playing = !playing;
    if (playing) watch.touch(item.id);
  }
</script>

{#if item}
  <div data-el="mirage/video-watch" class="mx-auto w-full max-w-5xl pb-16 sm:px-5 sm:pt-2 lg:px-3 xl:max-w-7xl 2xl:max-w-360">
    <div class="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div class="min-w-0 md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1">
        {#key item.id}
          <VideoPlayer {item} {chapters} bind:playing next={next[0] ?? null} />
        {/key}
      </div>

      <!-- Tablet: Beschreibung wächst bis zur Unterkante der Kapitelliste daneben, beide Kästen enden auf einer Linie -->
      <div class="min-w-0 px-4 sm:px-0 md:col-start-1 md:max-lg:flex md:max-lg:flex-col lg:row-start-2">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="category">{item.kind}</Badge>
          {#if item.episode}<Badge variant="neutral">{item.episode}</Badge>{/if}
        </div>
        <h1 class="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">{item.title}</h1>
        <p class="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-gray-600 dark:text-zinc-400">
          <span>{info.year}</span><span aria-hidden="true">·</span><span>{formatMinutes(item.minutes)}</span><span aria-hidden="true">·</span>
          <span class="rounded border border-gray-400/70 px-1 text-xs dark:border-white/30">ab {info.age}</span><span aria-hidden="true">·</span><span>{chapters.length} Kapitel</span>
        </p>
        <div class="mt-5 flex flex-wrap items-center gap-2">
          <Button variant="contrast" shape="pill" icon={playing ? 'pause' : 'play'} onclick={togglePlay} class="min-h-11">{playing ? 'Anhalten' : 'Abspielen'}</Button>
          <ToggleButton shape="pill" icon="plus" iconPressed="check" pressed={watch.saved.has(item.id)} onchange={toggleSaved} class="min-h-11">
            {watch.saved.has(item.id) ? 'Gemerkt' : 'Merken'}
          </ToggleButton>
          <Button variant="soft" shape="pill" icon="share-nodes" class="min-h-11" onclick={() => toasts.push({ tone: 'info', title: 'Link kopiert', text: item.title })}>Teilen</Button>
        </div>
        <div class="mt-6 rounded-2xl bg-gray-100 p-5 md:max-lg:grow dark:bg-mirage">
          <p class="text-base/relaxed text-pretty text-gray-700 dark:text-zinc-300">{info.text}</p>
          {#if more}
            <p class="mt-3 text-base/relaxed text-pretty text-gray-600 dark:text-zinc-400">{info.more}</p>
            <dl class="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1.5 text-sm">
              {#each facts as fact (fact.label)}
                <dt class="text-gray-500 dark:text-zinc-500">{fact.label}</dt>
                <dd class="text-gray-800 dark:text-zinc-300">{fact.value}</dd>
              {/each}
            </dl>
          {/if}
          <Button variant="text" size="sm" iconRight={more ? 'chevron-up' : 'chevron-down'} class="mt-2 -ml-1" onclick={() => (more = !more)} aria-expanded={more}>
            {more ? 'Weniger anzeigen' : 'Mehr anzeigen'}
          </Button>
        </div>
      </div>

      <ChapterList
        itemId={item.id}
        {chapters}
        position={watch.positionOf(item.id)}
        duration={durationOf(item)}
        onjump={jump}
        class="mx-4 sm:mx-0 md:col-start-2 md:row-start-2 lg:row-start-1"
      />

      <UpNext items={next} title={item.series ? 'Nächste Folgen und mehr' : 'Als Nächstes'} class="px-4 sm:px-0 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2" />
    </div>
  </div>
{:else}
  <div class="mx-auto max-w-xl px-5 py-20">
    <EmptyState icon="film" title="Titel nicht gefunden">
      Diesen Titel gibt es in der Mediathek nicht.
      {#snippet actions()}<Button href={hrefFor('start')} variant="contrast" shape="pill">Zur Startseite</Button>{/snippet}
    </EmptyState>
  </div>
{/if}
