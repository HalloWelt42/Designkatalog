<script>
  // dateiregie/music-playlists - Übersicht der Wiedergabelisten: Titelzeile mit "Neue Liste", alle Listen als gleich
  // hohe Karten (eigene Listen ohne Bild mit Platzhalter).
  import { Button, Grid, TitleRow } from '@designkatalog/dateiregie';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';

  /** @type {{ oncreate: () => void }} */
  let { oncreate } = $props();

  const size = $derived(layout.mode === 'phone' ? 'lg' : 'md');
</script>

<div data-el="dateiregie/music-playlists" class="grid min-w-0 gap-4">
  <div class="flex flex-wrap items-end justify-between gap-3">
    <TitleRow title="Wiedergabelisten" text="{library.playlists.length} Listen, zusammengestellt und eigene." />
    <Button {size} icon="plus" onclick={oncreate}>Neue Liste</Button>
  </div>
  <Grid cols={{ base: 1, '@xs': 2, '@3xl': 3, '@5xl': 4 }}>
    {#each library.playlists as list (list.id)}<CollectionCard kind="playlist" id={list.id} {size} />{/each}
  </Grid>
</div>
