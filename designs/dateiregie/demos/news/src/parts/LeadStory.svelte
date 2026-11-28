<script>
  // dateiregie/news-lead - Aufmacher: Tafel mit großem Titelbild, Ressort, Uhrzeit und Lesezeit in Chakra Petch,
  // Titel, Anriss, Verfasser, Lesen und Merken; gelesen zeigt ein Schildchen.
  import { Panel, AspectRatio, Button, ToggleButton, Lead, StateBadge } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf, authorOf } from '../stories.js';
  import { reading, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import SectionBadge from './SectionBadge.svelte';

  /** @type {{ story: import('../stories.js').Story, phone?: boolean }} */
  let { story, phone = false } = $props();
  const isSaved = $derived(reading.saved.includes(story.id));
</script>

<Panel title="Aufmacher" icon="star">
  {#snippet head()}{#if reading.read.includes(story.id)}<StateBadge state="bestaetigt" label="Gelesen" />{/if}{/snippet}
  <div data-el="dateiregie/news-lead" class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <AspectRatio ratio="video">{#snippet cover()}<Bild bild={imageOf(story)} eager />{/snippet}</AspectRatio>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-dr-marke text-dr-text-2">
      <SectionBadge section={story.section} link />
      <span class="dr-zahl whitespace-nowrap">{story.time} Uhr</span>
      <span class="whitespace-nowrap"><span class="dr-zahl">{story.minutes}</span> min Lesezeit</span>
      <span>{authorOf(story)?.name}</span>
    </div>
    <h2 class="text-dr-titel leading-tight font-bold dr-umbruch">{story.title}</h2>
    <Lead>{story.teaser}</Lead>
    <div class="flex flex-wrap gap-2">
      <Button variant="primary" size={phone ? 'lg' : 'md'} iconRight="arrow-right" href={href({ seite: 'artikel', id: story.id })}>Weiterlesen</Button>
      <ToggleButton size={phone ? 'lg' : 'md'} icon="bookmark" pressed={isSaved} onchange={() => toasts.push(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.')}>
        {isSaved ? 'Gemerkt' : 'Merken'}
      </ToggleButton>
    </div>
  </div>
</Panel>
