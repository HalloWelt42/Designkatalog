<script>
  // dateiregie/music-collection-card - Karte für Album oder Liste: Karte der Bibliothek mit quadratischem Titelbild,
  // Etikett (Album, Liste, eigene Liste), Titel als Verweis über die ganze Karte, Nebenzeile, darunter Titelzahl und
  // Zustand als Schildchen (Läuft, Angehalten, Gespeichert), im Fuß die Abspieltaste, die zu Anhalten wird.
  import { Badge, Button, Card, Counter } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { albumById, albumRefs, coverOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  /** @type {{ kind: 'album' | 'playlist', id: string, size?: 'md' | 'lg', class?: string }} */
  let { kind, id, size = 'md', class: className = '' } = $props();

  const album = $derived(kind === 'album' ? albumById(id) : undefined);
  const list = $derived(kind === 'playlist' ? library.playlist(id) : undefined);
  const refs = $derived(album ? albumRefs(album) : (list?.tracks ?? []));
  const title = $derived(album?.title ?? list?.title ?? '');
  const holds = $derived(player.holds(id, refs));
  const playing = $derived(holds && player.playing);
  const image = $derived(list?.own ? null : coverOf(id));
</script>

{#snippet coverImage()}<Bild bild={image} alt="Titelbild {title}" />{/snippet}

<div data-el="dateiregie/music-collection-card" class={['h-full min-w-0', className]}>
  <Card
    {title}
    href={kind === 'album' ? hrefFor('album', id) : hrefFor('liste', id)}
    eyebrow={album ? 'Album' : list?.own ? 'Eigene Liste' : 'Liste'}
    text={album ? `${album.artist} · ${album.year}` : list?.text}
    ratio="square"
    placeholder={!image}
    cover={image ? coverImage : undefined}
  >
    {#snippet meta()}
      <span class="flex min-h-6 w-full flex-wrap items-center gap-2">
        <span><Counter value={refs.length} /> Titel</span>
        {#if holds}<Badge tone="akzent" icon={playing ? 'volume-high' : 'pause'}>{playing ? 'Läuft' : 'Angehalten'}</Badge>
        {:else if album && library.savedAlbums.has(album.id)}<Badge tone="neutral" icon="bookmark">Gespeichert</Badge>{/if}
      </span>
    {/snippet}
    {#snippet footer()}
      <Button
        {size}
        variant={holds ? 'primary' : 'standard'}
        icon={playing ? 'pause' : 'play'}
        disabled={!refs.length}
        aria-label="{playing ? 'Anhalten' : 'Abspielen'}: {title}"
        onclick={() => player.toggleList(id, refs)}
      >{playing ? 'Anhalten' : 'Abspielen'}</Button>
    {/snippet}
  </Card>
</div>
