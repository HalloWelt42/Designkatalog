<script>
  // dateiregie/music-library - Bibliothek: Tafel Filter mit Richtung als Segment (am Telefon als Auswahl) und dem Umschalter
  // "Nur gespeicherte", Aktionsleiste mit Trefferzahl und Zurücksetzen, darunter die Alben als gleich hohe Karten.
  // Ohne Treffer ein Leerzustand mit Zurücksetzen. Die Richtung steht in der Adresse (?seite=bibliothek&id=<richtung>).
  import { ActionBar, Button, EmptyState, FormRow, FormTable, Grid, Panel, Segmented, Select, TitleRow, ToggleButton } from '@designkatalog/dateiregie';
  import { albums, genres } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';

  /** @type {{ id?: string | null }} */
  let { id = null } = $props();

  let onlySaved = $state(false);
  const genre = $derived(id && genres.includes(id) ? id : 'alle');
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');

  const options = $derived([
    { value: 'alle', label: 'Alle', count: albums.length },
    ...genres.map((g) => ({ value: g, label: g, count: albums.filter((a) => a.genre === g).length })),
  ]);
  const shown = $derived(albums.filter((a) => (genre === 'alle' || a.genre === genre) && (!onlySaved || library.savedAlbums.has(a.id))));

  /** @param {string} value */
  function choose(value) {
    navigate('bibliothek', value === 'alle' ? null : value);
  }

  function reset() {
    onlySaved = false;
    choose('alle');
  }
</script>

<div data-el="dateiregie/music-library" class="grid min-w-0 gap-4">
  <TitleRow title="Bibliothek" text="Alle Alben der Sammlung, nach Richtung gefiltert." />
  <Panel title="Filter" icon="filter">
    <FormTable>
      <FormRow label="Richtung" labelAs={phone ? 'label' : 'span'}>
        {#snippet children(field)}
          {#if phone}
            <Select id={field.id} {size} options={options.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` }))} value={genre} onchange={choose} />
          {:else}
            <Segmented label="Richtung" {options} value={genre} onchange={choose} />
          {/if}
        {/snippet}
      </FormRow>
      <FormRow label="Sammlung" labelAs="span">
        {#snippet children()}
          <ToggleButton bind:pressed={onlySaved} {size} icon="bookmark" class="justify-self-start">Nur gespeicherte</ToggleButton>
        {/snippet}
      </FormRow>
    </FormTable>
  </Panel>
  <ActionBar
    layout={layout.bar}
    note={genre === 'alle' && !onlySaved ? 'Zurücksetzen geht, sobald ein Filter gesetzt ist.' : undefined}
    stats={[
      { label: 'Treffer', value: shown.length, tone: 'akzent' },
      { label: 'Gespeichert', value: library.savedAlbums.size },
      { label: 'Richtungen', value: genres.length },
    ]}
  >
    {#snippet actions()}
      <Button {size} icon="eraser" disabled={genre === 'alle' && !onlySaved} onclick={reset}>Zurücksetzen</Button>
    {/snippet}
  </ActionBar>
  {#if shown.length}
    <Grid cols={{ base: 1, '@xs': 2, '@3xl': 3, '@5xl': 4 }}>
      {#each shown as album (album.id)}<CollectionCard kind="album" id={album.id} {size} />{/each}
    </Grid>
  {:else}
    <EmptyState icon="compact-disc" tone="leise" title="Kein Album passt zum Filter">
      In dieser Richtung ist noch nichts gespeichert.
      {#snippet action()}<Button {size} icon="eraser" onclick={reset}>Filter zurücksetzen</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
