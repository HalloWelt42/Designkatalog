<script>
  // Verwandte Meldungen unter dem Text: gleiches Ressort zuerst, als Karten mit Titelbild.
  import { Heading } from '@designkatalog/mirage';
  import StoryCard from './StoryCard.svelte';

  /** @type {{ stories: any[] }} */
  let { stories } = $props();
</script>

<section data-el="mirage/news-related" aria-labelledby="verwandt-titel">
  <Heading role="card-lg" level={2} id="verwandt-titel">Mehr zum Thema</Heading>
  <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {#each stories as story (story.id)}<StoryCard {story} />{/each}
  </div>
</section>
