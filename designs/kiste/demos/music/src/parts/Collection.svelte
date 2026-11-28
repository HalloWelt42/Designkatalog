<script>
  // kiste/music-collection - Sammlung in der Mittelspalte (am Telefon als eigene Ansicht): Wahlreihe Album, Titel,
  // Künstler. Alben als Karten mit eingepasstem Titelbild, Code-Stempel und Zahl der Titel, das gezeigte Album als
  // Tintenfläche; Titel als kompakte Zeilen (Tippen spielt, der laufende ist gewählt); Künstler als Zeilen mit Zahl
  // der Alben und Titel. Das Suchfeld oben filtert alle drei Listen.
  import { EmptyState, EntryCard, EntryList, EntryRow, Grid, SearchInput, Segmented } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { albums, allRefs, artists, coverOf, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor, route } from '../lib/router.svelte.js';

  /** @type {{ wide?: boolean, onpick?: () => void, class?: string }} */
  let { wide = false, onpick, class: className = '' } = $props();

  let mode = $state('album');
  const needle = $derived(library.query.trim().toLocaleLowerCase('de-DE'));
  const hit = (/** @type {string[]} */ ...texts) => !needle || texts.some((t) => t.toLocaleLowerCase('de-DE').includes(needle));

  const shownAlbums = $derived(albums.filter((a) => hit(a.title, a.artist, a.genre)));
  const shownTracks = $derived(allRefs.map(trackOf).filter((t) => hit(t.title, t.album.title, t.album.artist)));
  const shownArtists = $derived(artists.filter((a) => hit(a.name, a.city)));
  const options = [
    { value: 'album', label: 'Album' },
    { value: 'titel', label: 'Titel' },
    { value: 'kuenstler', label: 'Künstler' },
  ];
  const empty = $derived(mode === 'album' ? !shownAlbums.length : mode === 'titel' ? !shownTracks.length : !shownArtists.length);
</script>

<div data-el="kiste/music-collection" class={['grid min-w-0 content-start gap-3', className]}>
  <SearchInput bind:value={library.query} label="In der Sammlung suchen" placeholder="Album, Titel, Künstler" />
  <Segmented {options} bind:value={mode} label="Sammlung zeigen nach" full />
  {#if empty}
    <EmptyState icon="magnifying-glass" title="Nichts gefunden" text="Kein Treffer für &quot;{library.query}&quot;." level={3} />
  {:else if mode === 'album'}
    <Grid min={wide ? 13 : 10}>
      {#each shownAlbums as album (album.id)}
        <EntryCard
          name={album.title}
          sub="{album.artist} · {album.year}"
          icon={album.icon}
          tone={album.tone}
          code={album.code}
          amount={[{ value: album.tracks.length, unit: 'Titel' }]}
          href={hrefFor('album', album.id)}
          state={route.seite === 'album' && route.id === album.id ? 'gewaehlt' : 'normal'}
        >
          {#snippet cover()}<Bild bild={coverOf(album.id)} alt="Titelbild von {album.title}" eager />{/snippet}
        </EntryCard>
      {/each}
    </Grid>
  {:else if mode === 'titel'}
    <EntryList variant={wide ? 'zeilen' : 'kompakt'} label="Alle Titel">
      {#each shownTracks as t (t.key)}
        {@const current = player.isCurrent({ album: t.album.id, track: t.index })}
        <EntryRow
          name={t.title}
          sub="{t.album.artist} · {formatTime(t.secs)}"
          icon={current ? 'volume-high' : 'music'}
          tone={current ? 'tinte' : 'keiner'}
          state={current ? 'gewaehlt' : 'normal'}
          onclick={() => {
            player.play({ album: t.album.id, track: t.index });
            onpick?.();
          }}
        />
      {/each}
    </EntryList>
  {:else}
    <EntryList variant={wide ? 'zeilen' : 'kompakt'} label="Künstler">
      {#each shownArtists as artist (artist.id)}
        <EntryRow
          name={artist.name}
          sub="{artist.albums.length} Album · {artist.albums.reduce((n, a) => n + a.tracks.length, 0)} Titel · {artist.city}"
          icon="user"
          href={hrefFor('kuenstler', artist.id)}
          state={route.seite === 'kuenstler' && route.id === artist.id ? 'gewaehlt' : 'normal'}
        />
      {/each}
    </EntryList>
  {/if}
</div>
