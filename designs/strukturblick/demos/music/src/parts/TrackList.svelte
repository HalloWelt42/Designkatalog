<script>
  // Titelliste eines Albums oder einer Liste: Tafel mit Kopfzeile, nummerierte Zeilen im Zebra, die laufende in der
  // Farbe "gewählt" mit Pegelzeichen. Klick auf den Titel spielt ab diesem Titel (der Rest kommt in die Warteschlange).
  // Rechts Merken, Dauer in Mono und ein Menü (als Nächstes, zur Warteschlange, in eine eigene Liste).
  // Ab 40rem Feldbreite steht bei Listen eine Spalte Album; unter 20rem wandert die Dauer unter den Titel,
  // Merken bleibt dem großen Abspieler, und lange Titel brechen um. Am Telefon wachsen Zeilen und Tasten auf 44 px.
  import { formatTime } from '@designkatalog/demo-content';
  import { IconButton, Menu } from '@designkatalog/strukturblick';
  import { trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { notify } from '../lib/notice.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor, navigate } from '../lib/router.svelte.js';
  import LikeButton from './LikeButton.svelte';
  import PlayingBars from './PlayingBars.svelte';

  /** @type {{ refs: import('../data.js').TrackRef[], source?: string | null, showAlbum?: boolean, label?: string, class?: string }} */
  let { refs, source = null, showAlbum = false, label = 'Titel', class: className = '' } = $props();

  const rows = $derived(refs.map((ref) => ({ ref, track: trackOf(ref) })));
  const touch = $derived(layout.mode === 'phone');
  let menuFor = $state(-1);

  function rowMenu(ref, track) {
    const own = library.playlists.filter((list) => list.own);
    return [
      { label: 'Als Nächstes spielen', icon: 'arrow-turn-up', onselect: () => (player.playNext(ref), notify(`"${track.title}" kommt als Nächstes`)) },
      { label: 'Zur Warteschlange', icon: 'list-ol', onselect: () => (player.enqueue(ref), notify(`"${track.title}" steht in der Warteschlange`)) },
      { separator: true },
      ...(own.length
        ? own.map((list) => ({
            label: `In "${list.title}" legen`,
            icon: 'plus',
            onselect: () => (library.addToPlaylist(list.id, ref), notify(`"${track.title}" liegt in "${list.title}"`)),
          }))
        : [{ label: 'Noch keine eigene Liste', icon: 'plus', disabled: true }]),
      { label: 'Zum Album', icon: 'compact-disc', onselect: () => navigate('album', ref.album) },
    ];
  }
</script>

<section
  data-el="strukturblick/music-track-list"
  aria-label={label}
  class={['@container min-w-0 bg-sb-panel sb-erhaben', className]}
>
  <div
    class={[
      'grid items-center gap-x-3 bg-sb-panel-2 px-3 py-1.5 sb-erhaben-flach sb-etikett',
      showAlbum ? 'grid-cols-[1.5rem_minmax(0,1fr)_auto] @[20rem]:grid-cols-[2rem_minmax(0,1fr)_auto] @[40rem]:grid-cols-[2rem_minmax(0,1.4fr)_minmax(0,1fr)_auto]' : 'grid-cols-[1.5rem_minmax(0,1fr)_auto] @[20rem]:grid-cols-[2rem_minmax(0,1fr)_auto]',
    ]}
    aria-hidden="true"
  >
    <span class="text-right">#</span>
    <span>Titel</span>
    {#if showAlbum}<span class="hidden @[40rem]:block">Album</span>{/if}
    <span class="hidden pr-1 text-right @[20rem]:inline">Dauer</span>
  </div>
  <ol class="m-0 list-none p-0">
    {#each rows as { ref, track }, i (`${track.key}-${i}`)}
      {@const current = player.isCurrent(ref)}
      <li
        class={[
          'grid items-center gap-x-3 px-3 sb-linie-unten',
          touch ? 'min-h-14' : 'min-h-[calc(var(--sb-zeile)+0.5rem)]',
          showAlbum ? 'grid-cols-[1.5rem_minmax(0,1fr)_auto] @[20rem]:grid-cols-[2rem_minmax(0,1fr)_auto] @[40rem]:grid-cols-[2rem_minmax(0,1.4fr)_minmax(0,1fr)_auto]' : 'grid-cols-[1.5rem_minmax(0,1fr)_auto] @[20rem]:grid-cols-[2rem_minmax(0,1fr)_auto]',
          current ? 'bg-sb-gewaehlt' : i % 2 ? 'bg-sb-wechsel' : '',
        ]}
      >
        <span class="flex justify-end font-sb-mono text-sb-klein tabular-nums text-sb-text-3">
          {#if current}<PlayingBars playing={player.playing} />{:else}{i + 1}{/if}
        </span>
        <button
          type="button"
          class="flex min-h-11 min-w-0 flex-col items-start justify-center border-0 bg-transparent p-0 text-left cursor-pointer sb-fokus"
          aria-label="{track.title} von {track.album.artist} abspielen"
          aria-current={current ? 'true' : undefined}
          onclick={() => player.playList(refs, i, source)}
        >
          <span class={['max-w-full font-semibold [overflow-wrap:anywhere] @[20rem]:truncate', current ? 'text-sb-akzent' : 'text-sb-text-1']}>{track.title}</span>
          <span class="max-w-full text-sb-klein text-sb-text-2 [overflow-wrap:anywhere] @[20rem]:truncate">{track.album.artist}<span class="font-sb-mono @[20rem]:hidden"> · {formatTime(track.secs)}</span></span>
        </button>
        {#if showAlbum}
          <a href={hrefFor('album', ref.album)} class="hidden min-w-0 truncate text-sb-klein text-sb-text-2 no-underline hover:text-sb-akzent hover:underline sb-fokus @[40rem]:block">{track.album.title}</a>
        {/if}
        <span class="flex items-center gap-1">
          <span class="hidden @[20rem]:contents"><LikeButton trackKey={track.key} title={track.title} size={touch ? 'lg' : 'sm'} /></span>
          <span class="hidden w-[5ch] text-right font-sb-mono @[20rem]:inline text-sb-klein whitespace-nowrap tabular-nums text-sb-text-2">{formatTime(track.secs)}</span>
          <span class="relative inline-flex">
            <IconButton
              icon="ellipsis"
              label="Aktionen für {track.title}"
              variant="quiet"
              size={touch ? 'lg' : 'sm'}
              aria-haspopup="menu"
              aria-expanded={menuFor === i}
              onclick={() => (menuFor = menuFor === i ? -1 : i)}
            />
            {#if menuFor === i}
              <Menu title={track.title} items={rowMenu(ref, track)} align="end" onclose={() => (menuFor = -1)} />
            {/if}
          </span>
        </span>
      </li>
    {/each}
  </ol>
</section>
