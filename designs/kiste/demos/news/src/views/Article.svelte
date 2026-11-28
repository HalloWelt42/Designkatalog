<script>
  // Meldung: Text mit Bild, Weiterlesen; Seitenspalte mit Eigenschaften, Meistgelesen und Liveticker. Beim Öffnen
  // gilt die Meldung als gelesen.
  import { Grid, Section, Panel, Properties, Heading, Eyebrow, Chip } from '@designkatalog/kiste';
  import { markRead } from '../lib/state.svelte.js';
  import { relatedTo, authorOf, styleOf, chipTone, formatDate, today } from '../stories.js';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import StoryList from '../parts/StoryList.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import LiveTicker from '../parts/LiveTicker.svelte';

  /** @type {{ story: any, phone?: boolean }} */
  let { story, phone = false } = $props();

  $effect(() => markRead(story.id));
  const author = $derived(authorOf(story));
  const facts = $derived([
    { key: 'Ressort', value: story.section },
    { key: 'Erschienen', value: `${formatDate(today)}, ${story.time} Uhr` },
    { key: 'Lesezeit', value: `${story.minutes} Minuten` },
    { key: 'Von', value: author?.name ?? 'Redaktion', note: author?.role },
  ]);
  const related = $derived(relatedTo(story, phone ? 3 : 4));
</script>

<!-- Schlagzeile im Inhalt: im Seitenkopf würde sie einzeilig gekürzt; dort steht das Ressort -->
<div class="grid gap-2">
    <Eyebrow tone="messing">{story.section} · <time>{story.time}</time></Eyebrow>
    <Heading level={1}>{story.title}</Heading>
    {#if phone}<span><Chip label={story.section} icon={styleOf(story.section).icon} tone={chipTone(story.section)} /></span>{/if}
</div>

<Grid pattern="detail">
  <ArticleBody {story} />
  <Section title="Weiterlesen" count="{related.length} Meldungen">
    <StoryList items={related} look={phone ? 'liste' : 'karten'} label="Weiterlesen" />
  </Section>
  {#snippet side()}
    <Panel title="Eigenschaften"><Properties items={facts} label="Angaben zur Meldung" /></Panel>
    {#if !phone}<MostRead />{/if}
    <LiveTicker limit={3} />
  {/snippet}
</Grid>
