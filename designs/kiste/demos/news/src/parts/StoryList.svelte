<script>
  // kiste/news-story-list - Meldungen in drei Ansichten: Karten (Raster ab 13rem, gleich hoch), Liste (Zeilenkarten mit
  // Bild als Erscheinungsbild, Ressort und Zeit darunter) und Kompakt (eine Zeile je Meldung, Zeit rechts). Gelesene
  // Zeilen tragen ein Zeichen am Ende, die gezeigte Meldung steht als Tintenfläche. Ohne Treffer ein Leerzustand.
  import { Grid, EntryList, EntryRow, EmptyState, Button } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { reading } from '../lib/state.svelte.js';
  import { imageOf, styleOf } from '../stories.js';
  import StoryCard from './StoryCard.svelte';

  /** @type {{ items: any[], look?: string, current?: string, label?: string, onreset?: () => void, resetLabel?: string }} */
  let { items, look = 'karten', current = '', label = 'Meldungen', onreset, resetLabel = 'Filter aufheben' } = $props();
</script>

<div data-el="kiste/news-story-list" class="min-w-0">
  {#if !items.length}
    <EmptyState icon="newspaper" title="Keine Meldungen" text="Hier passt gerade nichts zur Auswahl." level={3}>
      {#snippet action()}{#if onreset}<Button onclick={onreset}>{resetLabel}</Button>{/if}{/snippet}
    </EmptyState>
  {:else if look === 'karten'}
    <Grid pattern="karten" as="div">
      {#each items as story (story.id)}<StoryCard {story} />{/each}
    </Grid>
  {:else}
    <EntryList variant={look === 'kompakt' ? 'kompakt' : 'zeilen'} {label}>
      {#each items as story (story.id)}
        {@const image = imageOf(story.id)}
        <EntryRow
          name={story.title}
          sub={look === 'kompakt' ? story.time : `${story.section} · ${story.time}`}
          icon={styleOf(story.section).icon}
          tone={image ? 'keiner' : styleOf(story.section).tone}
          image={image ? cover : undefined}
          mark={reading.read.includes(story.id) ? { tone: 'neutral', label: 'gelesen', icon: 'check' } : undefined}
          state={story.id === current ? 'gewaehlt' : 'normal'}
          href={href({ seite: 'artikel', id: story.id })}
        />
        {#snippet cover()}<Bild bild={image} eager alt="" />{/snippet}
      {/each}
    </EntryList>
  {/if}
</div>
