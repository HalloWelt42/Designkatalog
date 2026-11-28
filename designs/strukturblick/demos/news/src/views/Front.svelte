<script>
  // Titelseite: Kopf mit Datum und Stand in Mono, Aufmacher, neueste Meldungen und die Ressortkarten.
  // Liveticker, Meistgelesen und Wetter stehen am breiten Rechner rechts, sonst nach den Meldungen (App).
  import { Heading, Counter } from '@designkatalog/strukturblick';
  import { ticker } from '../lib/state.svelte.js';
  import { lead, today, issueDate } from '../stories.js';
  import LeadStory from '../parts/LeadStory.svelte';
  import StoryList from '../parts/StoryList.svelte';
  import SectionBlocks from '../parts/SectionBlocks.svelte';

  const latest = today.filter((s) => s.id !== 'n10').slice(0, 6);
  const stand = $derived(ticker.entries[0]?.time ?? lead.time);
</script>

<div class="flex min-w-0 flex-col gap-5">
  <header class="flex min-w-0 flex-wrap items-end justify-between gap-x-4 gap-y-1">
    <Heading level={1} variant="page" icon="newspaper">Titelseite</Heading>
    <span class="flex flex-wrap items-center gap-x-3 text-sb-klein text-sb-text-2">
      <span>{issueDate.weekday}, <span class="font-sb-mono">{issueDate.date}</span></span>
      <span class="whitespace-nowrap">Stand <span class="font-sb-mono">{stand}</span></span>
    </span>
  </header>
  <LeadStory story={lead} />
  <section aria-labelledby="neueste-titel" class="flex min-w-0 flex-col gap-3">
    <h2 id="neueste-titel" class="m-0 flex items-center gap-2 text-sb-titel font-semibold">Neueste Meldungen <Counter value={latest.length} /></h2>
    <StoryList stories={latest} label="Neueste Meldungen" columns />
  </section>
  <SectionBlocks />
</div>
