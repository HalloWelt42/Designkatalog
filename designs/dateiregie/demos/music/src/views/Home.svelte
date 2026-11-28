<script>
  // dateiregie/music-home - Startansicht: Titelzeile, Weiterhören mit Titelbild, Aktionsleiste mit Kennzahlen der
  // Sammlung und Alles abspielen, darunter zuletzt gehört, Alben und Wiedergabelisten als gleich hohe Karten.
  import { ActionBar, Button, Grid, IconButton, Section, TitleRow } from '@designkatalog/dateiregie';
  import { albums, allRefs, recent } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import Continue from '../parts/Continue.svelte';

  const size = $derived(layout.mode === 'phone' ? 'lg' : 'md');
  const small = $derived(layout.mode === 'phone' ? 'lg' : 'sm');
  const cols = { base: 1, '@xs': 2, '@3xl': 4 };

  function shuffleAll() {
    player.shuffle = true;
    player.playList(allRefs, 0, 'alles');
  }
</script>

<div data-el="dateiregie/music-home" class="grid min-w-0 gap-4">
  <TitleRow title="Start" text="Weiterhören, wo du aufgehört hast, oder etwas Neues anfangen." />
  <Continue {size} />
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Alben', value: albums.length },
      { label: 'Titel', value: allRefs.length },
      { label: 'Gemerkt', value: library.liked.size, tone: 'akzent' },
      { label: 'Listen', value: library.playlists.length },
    ]}
  >
    {#snippet actions()}
      {#if layout.mode === 'phone'}
        <IconButton size="lg" icon="shuffle" label="Zufällig mischen" onclick={shuffleAll} />
      {:else}
        <Button {size} icon="shuffle" onclick={shuffleAll}>Zufällig mischen</Button>
      {/if}
      <Button {size} variant="primary" icon="play" onclick={() => player.playList(allRefs, 0, 'alles')}>Alles abspielen</Button>
    {/snippet}
  </ActionBar>

  <Section title="Zuletzt gehört" icon="clock-rotate-left">
    {#snippet actions()}<Button size={small} variant="quiet" iconRight="arrow-right" href={hrefFor('bibliothek')}>Bibliothek</Button>{/snippet}
    <Grid {cols}>
      {#each recent as item (item.id)}<CollectionCard kind={item.kind === 'album' ? 'album' : 'playlist'} id={item.id} {size} />{/each}
    </Grid>
  </Section>

  <Section title="Wiedergabelisten" icon="list-ul">
    {#snippet actions()}<Button size={small} variant="quiet" iconRight="arrow-right" href={hrefFor('listen')}>Alle Listen</Button>{/snippet}
    <Grid {cols}>
      {#each library.playlists.slice(0, 4) as list (list.id)}<CollectionCard kind="playlist" id={list.id} {size} />{/each}
    </Grid>
  </Section>
</div>
