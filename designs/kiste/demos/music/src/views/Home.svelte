<script>
  // Startansicht: Titelbild der Sammlung, vier Kennzahl-Kacheln, Zuletzt gehört als Karten mit Bild und der Verlauf.
  // Am Rechner rechts die Seitenspalte mit Läuft gerade und der Warteschlange (Raster Detail der Vorlage).
  import { EntryCard, Figure, Grid, History, Section, Stat } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { albumById, albums, allRefs, coverOf, history, recent } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import NowPlaying from '../parts/NowPlaying.svelte';
  import Queue from '../parts/Queue.svelte';

  /** @type {{ withSide?: boolean }} */
  let { withSide = true } = $props();

  const cards = $derived(
    recent.map((item) => {
      if (item.kind === 'album') {
        const a = /** @type {import('../data.js').Album} */ (albumById(item.id));
        return { key: item.id, name: a.title, sub: `${a.artist} · ${item.when}`, icon: a.icon, tone: a.tone, code: a.code, count: a.tracks.length, href: hrefFor('album', a.id) };
      }
      const l = /** @type {import('../data.js').Playlist} */ (library.playlist(item.id));
      return { key: item.id, name: l.title, sub: `Liste · ${item.when}`, icon: 'list-ul', tone: /** @type {const} */ ('keiner'), code: undefined, count: l.tracks.length, href: hrefFor('liste', l.id) };
    }),
  );
</script>

{#snippet main()}
  <Figure ratio="wide" caption="Die Musik im Haus, geordnet wie ein Lagerbuch: jedes Album mit Code, jeder Titel an seinem Platz." credit="Sammlung">
    {#snippet cover()}<Bild bild={titelbild('kiste', 'music')} alt="Gestapelte Geräte mit Zeigerinstrumenten" eager />{/snippet}
  </Figure>
  <Grid cols={{ base: 2, '@xl': 4 }}>
    <Stat value={albums.length} label="Alben" icon="record-vinyl" href={hrefFor('sammlung')} />
    <Stat value={allRefs.length} label="Titel" icon="music" href={hrefFor('sammlung')} />
    <Stat value={library.liked.size} label="Gemerkt" icon="heart" href={hrefFor('gemerkt')} />
    <Stat value={library.playlists.length} label="Listen" icon="list-ul" href={hrefFor('listen')} />
  </Grid>
  <Section title="Zuletzt gehört" count="{cards.length} Einträge">
    <Grid min={16}>
      {#each cards as card (card.key)}
        <EntryCard name={card.name} sub={card.sub} icon={card.icon} tone={card.tone} code={card.code} amount={[{ value: card.count, unit: 'Titel' }]} href={card.href}>
          {#snippet cover()}<Bild bild={coverOf(card.key)} alt="" eager />{/snippet}
        </EntryCard>
      {/each}
    </Grid>
  </Section>
  <Section title="Verlauf" count="letzte 7 Tage">
    <History items={history} label="Verlauf der Sammlung" />
  </Section>
{/snippet}

{#if withSide}
  <Grid pattern="detail">
    {@render main()}
    {#snippet side()}
      <NowPlaying />
      <Queue />
    {/snippet}
  </Grid>
{:else}
  {@render main()}
{/if}
