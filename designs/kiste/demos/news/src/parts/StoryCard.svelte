<script>
  // kiste/news-story-card - Meldungskarte: Fläche mit eingepasstem Bild (ohne Bild das Erscheinungsbild des Ressorts),
  // Überzeile mit Ressort und Zeitstempel in Mono, Titel als gestreckter Verweis, Anriss. Gelesene Meldungen tragen
  // die Marke "gelesen", gemerkte ein Lesezeichen. big ist der Aufmacher: ab 40rem Breite Bild neben dem Text,
  // Titel in Titelgröße. Hover eine Papierstufe tiefer, Fokus Messingfläche; gleich hoch in einer Reihe.
  import { Panel, AspectRatio, Appearance, Heading, Eyebrow, Badge, Icon, StretchedLink, STRETCHED_SURFACE } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { reading } from '../lib/state.svelte.js';
  import { imageOf, styleOf } from '../stories.js';

  /** @type {{ story: any, big?: boolean, level?: 2 | 3 }} */
  let { story, big = false, level = 3 } = $props();
  const image = $derived(imageOf(story.id));
  const read = $derived(reading.read.includes(story.id));
</script>

<div data-el="kiste/news-story-card" class={['h-full min-w-0', big && '@container']}>
  <Panel as="article" class={[STRETCHED_SURFACE, 'hover:bg-ki-papier-tief', big && '@min-[40rem]:grid @min-[40rem]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @min-[40rem]:items-center @min-[40rem]:gap-6']}>
    <AspectRatio ratio="photo" label="Kein Bild">
      {#snippet cover()}
        {#if image}<Bild bild={image} eager alt="" />{:else}<span class="grid size-full place-items-center"><Appearance icon={styleOf(story.section).icon} tone={styleOf(story.section).tone} size="gross" /></span>{/if}
      {/snippet}
    </AspectRatio>
    <div class="flex min-w-0 flex-1 flex-col gap-2">
      <Eyebrow tone={story.lead ? 'messing' : 'leise'}>
        {story.section} · <time>{story.time}</time>
        {#if reading.saved.includes(story.id)}<span class="ms-1 text-ki-messing-schrift"><Icon name="bookmark" label="gemerkt" /></span>{/if}
      </Eyebrow>
      <Heading {level} look={big ? 1 : 4}>
        <StretchedLink href={href({ seite: 'artikel', id: story.id })}>{story.title}</StretchedLink>
      </Heading>
      <p class={['m-0 text-ki-tinte-weich', big ? 'text-ki-gross' : 'text-ki-klein']}>{story.teaser}</p>
      {#if read}<div class="mt-auto pt-1"><Badge tone="neutral" icon="check" label="gelesen" /></div>{/if}
    </div>
  </Panel>
</div>
