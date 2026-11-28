<script>
  // Übersicht der Wiedergabelisten: Kopf mit Taste für eine neue Liste, gemerkte Titel als Liste, alle Listen als Karten.
  import { Button, Grid, Heading, Section } from '@designkatalog/strukturblick';
  import { formatLong, refFromKey, totalSecs, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ oncreate: () => void }} */
  let { oncreate } = $props();

  const liked = $derived([...library.liked].map(refFromKey));
</script>

<div data-el="strukturblick/music-playlists" class="flex flex-col gap-6">
  <div class="flex flex-wrap items-center gap-3">
    {#if layout.mode !== 'phone'}<Heading level={1} variant="page">Wiedergabelisten</Heading>{/if}
    <Button variant="primary" icon="plus" onclick={oncreate} class="ml-auto">Neue Liste</Button>
  </div>
  <Grid cols={{ base: layout.cardCols, '@3xl': 4 }} gap={3}>
    {#each library.playlists as list (list.id)}
      <CollectionCard
        id={list.id}
        kind={list.own ? 'Eigene Liste' : 'Liste'}
        title={list.title}
        meta="{list.tracks.length} Titel · {formatLong(totalSecs(list.tracks.map(trackOf)))}"
        href={hrefFor('liste', list.id)}
        refs={list.tracks}
      />
    {/each}
  </Grid>
  <Section title="Gemerkte Titel · {liked.length}">
    {#if liked.length}
      <TrackList refs={liked} showAlbum label="Gemerkte Titel" />
    {:else}
      <p class="m-0 text-sb-klein text-sb-text-3">Noch nichts gemerkt. Das Herz an einem Titel legt ihn hier ab.</p>
    {/if}
  </Section>
</div>
