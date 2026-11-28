<script>
  // dateiregie/news-story-cards - Meldungen als gleich hohe Karten (Ressort, Gemerkt): Titelbild, wo eins vorgesehen
  // ist, Uhrzeit oder Tag als Etikett, Titel als Verweis über die Karte, Anriss, unten Ressort und Merken.
  import { Grid, Card, IconButton, StateBadge } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf } from '../stories.js';
  import { reading, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import SectionBadge from './SectionBadge.svelte';

  /** @type {{ items: import('../stories.js').Story[], phone?: boolean }} */
  let { items, phone = false } = $props();
</script>

<div data-el="dateiregie/news-story-cards">
  <Grid min={16} gap={3}>
    {#each items as story, i (story.id)}
      {@const image = imageOf(story)}
      {@const isSaved = reading.saved.includes(story.id)}
      {#snippet badge()}{#if reading.read.includes(story.id)}<StateBadge state="bestaetigt" label="Gelesen" />{/if}{/snippet}
      {#snippet footer()}
        <SectionBadge section={story.section} link />
        <span class="dr-zahl text-dr-marke text-dr-text-2">{story.minutes} min</span>
        <IconButton
          icon="bookmark"
          variant="quiet"
          size={phone ? 'lg' : 'sm'}
          class="ml-auto"
          pressed={isSaved}
          label={isSaved ? `"${story.title}" nicht mehr merken` : `"${story.title}" merken`}
          onclick={() => toasts.push(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.')}
        />
      {/snippet}
      {#snippet cover()}<Bild bild={image} eager={i < 3} />{/snippet}
      <Card
        title={story.title}
        eyebrow={story.day === 'Heute' ? `Heute, ${story.time} Uhr` : `${story.day}, ${story.time} Uhr`}
        text={story.teaser}
        href={href({ seite: 'artikel', id: story.id })}
        cover={image ? cover : undefined}
        {badge}
        {footer}
      />
    {/each}
  </Grid>
</div>
