<script>
  // Artikelansicht: Kopf, Text, verwandte Meldungen. Rechner: rechte Spalte mit Meistgelesen und Wetter.
  import { Container } from '@designkatalog/mirage';
  import ArticleHead from '../parts/ArticleHead.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import RelatedStories from '../parts/RelatedStories.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import { bodyOf, relatedTo, mostRead } from '../stories.js';

  /** @type {{ story: any }} */
  let { story } = $props();
</script>

<Container class="mt-6 md:mt-10">
  <div class="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
    <article class="min-w-0" aria-labelledby="artikel-titel">
      <ArticleHead {story} />
      <div class="mt-8 max-w-3xl"><ArticleBody blocks={bodyOf(story)} /></div>
      <div class="mt-14"><RelatedStories stories={relatedTo(story)} /></div>
    </article>
    <aside class="hidden content-start gap-5 lg:sticky lg:top-24 lg:grid lg:self-start" aria-label="Aktuell">
      <LiveTicker />
      <MostRead stories={mostRead.filter((s) => s.id !== story.id).slice(0, 4)} />
    </aside>
  </div>
</Container>
