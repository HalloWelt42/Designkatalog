<script>
  // dateiregie/music-liked - Gemerkte Titel: Titelzeile, Aktionsleiste mit Zahl, Dauer und Alben sowie Abspielen,
  // darunter die Titelliste mit Spalte Album. Wer ein Herz löst, sieht den Titel verschwinden; ohne gemerkte Titel ein
  // Leerzustand mit dem Weg zur Bibliothek.
  import { ActionBar, Button, EmptyState, Panel, TitleRow } from '@designkatalog/dateiregie';
  import { allRefs, formatLong, totalSecs, trackKey, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackList from '../parts/TrackList.svelte';

  const refs = $derived(allRefs.filter((ref) => library.liked.has(trackKey(ref))));
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const holds = $derived(player.holds('gemerkt', refs));
</script>

<div data-el="dateiregie/music-liked" class="grid min-w-0 gap-4">
  <TitleRow title="Gemerkt" text="Titel mit Herz, quer durch alle Alben." />
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Titel', value: refs.length, tone: 'akzent' },
      { label: 'Dauer', value: refs.length ? formatLong(totalSecs(refs.map(trackOf))) : null },
      { label: 'Alben', value: new Set(refs.map((r) => r.album)).size },
    ]}
    note={refs.length ? undefined : 'Abspielen geht, sobald ein Titel gemerkt ist.'}
  >
    {#snippet actions()}
      <Button {size} variant="primary" disabled={!refs.length} icon={holds && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList('gemerkt', refs)}>
        {holds && player.playing ? 'Anhalten' : 'Abspielen'}
      </Button>
    {/snippet}
  </ActionBar>
  {#if refs.length}
    <TrackList {refs} source="gemerkt" title="Gemerkte Titel" showAlbum />
  {:else}
    <Panel>
      <EmptyState icon="heart" iconVariant="regular" tone="leise" title="Noch nichts gemerkt">
        Das Herz neben einem Titel legt ihn hierher.
        {#snippet action()}<Button {size} icon="layer-group" href={hrefFor('bibliothek')}>Zur Bibliothek</Button>{/snippet}
      </EmptyState>
    </Panel>
  {/if}
</div>
