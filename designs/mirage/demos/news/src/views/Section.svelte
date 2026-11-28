<script>
  // Ressortansicht: Kopf mit Ressortleiste, neueste Meldung groß, alle weiteren als Kartenraster
  // (Telefon eine, Tablet zwei, Rechner drei Spalten neben der rechten Spalte mit Meistgelesen und Wetter).
  import { Container } from '@designkatalog/mirage';
  import SectionHeader from '../parts/SectionHeader.svelte';
  import LeadStory from '../parts/LeadStory.svelte';
  import StoryCard from '../parts/StoryCard.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import WeatherTile from '../parts/WeatherTile.svelte';
  import { inSection, mostRead, paper } from '../stories.js';
  import { weatherExtra } from '../data.js';

  /** @type {{ section: { name: string, text: string, tone: string, icon: string } }} */
  let { section } = $props();

  const list = $derived(inSection(section.name));
  const [first, ...rest] = $derived(list);
</script>

<Container class="mt-6 md:mt-10">
  <SectionHeader {section} count={list.length} />
  <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
    <div class="min-w-0">
      {#if first}<LeadStory story={first} label="Neueste Meldung" />{/if}
      <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {#each rest as story (story.id)}<StoryCard {story} />{/each}
      </div>
    </div>
    <aside class="grid grid-cols-1 content-start gap-5 md:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1 lg:self-start" aria-label="Aktuell">
      <MostRead stories={mostRead} />
      <WeatherTile weather={paper.weather} extra={weatherExtra} />
    </aside>
  </div>
</Container>
