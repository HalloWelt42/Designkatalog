<script>
  // Titelseite: Kopfzeile mit Datum und Ressortleiste (unter lg umbrechend), Aufmacher, Ressortkacheln.
  // Rechner: rechte Spalte mit Liveticker, Meistgelesen und Wetter (klebt beim Rollen).
  // Tablet: Ticker, Meistgelesen und Wetter zweispaltig unter dem Aufmacher. Telefon: alles einspaltig.
  import { Container, Heading } from '@designkatalog/mirage';
  import LeadStory from '../parts/LeadStory.svelte';
  import SectionBlock from '../parts/SectionBlock.svelte';
  import SectionNav from '../parts/SectionNav.svelte';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import WeatherTile from '../parts/WeatherTile.svelte';
  import { lead, sections, sectionOf, inSection, mostRead, paper, todayLabel } from '../stories.js';
  import { weatherExtra } from '../data.js';

  const blocks = sections.map((name) => ({ section: sectionOf(name), stories: inSection(name).filter((s) => s.id !== lead.id).slice(0, 3) }));
</script>

<Container class="mt-4 md:mt-6">
  <h1 class="sr-only">{paper.title}, Titelseite</h1>
  <div class="flex flex-col gap-4 lg:hidden">
    <p class="text-sm text-gray-500 sm:hidden dark:text-gray-400">{todayLabel()}</p>
    <SectionNav />
  </div>

  <div class="mt-6 grid grid-cols-1 gap-8 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[minmax(0,1fr)_22rem]">
    <div class="min-w-0 lg:col-start-1 lg:row-start-1">
      <LeadStory story={lead} />
    </div>

    <aside
      class="grid grid-cols-1 content-start gap-5 md:grid-cols-2 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid-cols-1 lg:self-start"
      aria-label="Aktuell"
    >
      <LiveTicker />
      <MostRead stories={mostRead} />
      <div class="md:col-span-2 lg:col-span-1"><WeatherTile weather={paper.weather} extra={weatherExtra} /></div>
    </aside>

    <section class="min-w-0 lg:col-start-1 lg:row-start-2" aria-labelledby="ressorts-titel">
      <Heading role="card-lg" level={2} id="ressorts-titel">Aus den Ressorts</Heading>
      <div data-el="mirage/news-section-grid" class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {#each blocks as block (block.section.name)}
          <SectionBlock section={block.section} stories={block.stories} />
        {/each}
      </div>
    </section>
  </div>
</Container>
