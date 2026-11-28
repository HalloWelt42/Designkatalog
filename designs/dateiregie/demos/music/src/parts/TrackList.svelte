<script>
  // dateiregie/music-track-list - Titelliste: Liste der Bibliothek mit Kopfzeile (Titel, Zahl, Gesamtdauer). Ab Tablet
  // eine Tabelle mit Platz, Titel, Dateiart als Schildchen, Dauer und Aktionen; der laufende Titel ist die gewählte Zeile
  // (weicher Akzent) und zeigt statt der Nummer sein Zustandssymbol. Am Telefon Zeilen wie die Kartenform der Vorgabe
  // (5.3) mit Tippflächen von 44 px. Klick auf einen Titel spielt die Folge ab diesem Titel; Herz merkt, das Menü stellt
  // ihn in die Warteschlange oder in eine eigene Liste.
  import { DataTable, FileKindBadge, Icon, IconButton, ListPanel, Menu } from '@designkatalog/dateiregie';
  import { formatTime } from '@designkatalog/demo-content';
  import { formatLong, totalSecs, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library, toasts } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';

  /**
   * @type {{ refs: import('../data.js').TrackRef[], source: string, title: string, showAlbum?: boolean,
   *   onremove?: (index: number) => void, class?: string }}
   */
  let { refs, source, title, showAlbum = false, onremove, class: className = '' } = $props();

  const tracks = $derived(refs.map(trackOf));
  const phone = $derived(layout.mode === 'phone');
  /** Telefon mit großer Schrift: Merken rückt ins Menü, damit der Titel Platz hat */
  const narrow = $derived(phone && layout.bar === 'leiste');
  const own = $derived(library.playlists.filter((list) => list.own && list.id !== source));

  const columns = [
    { key: 'nr', label: 'Nr.', width: 'wahl', custom: true },
    { key: 'title', label: 'Titel', kind: /** @type {const} */ ('name') },
    { key: 'art', label: 'Art', width: 'art' },
    { key: 'secs', label: 'Dauer', kind: /** @type {const} */ ('zahl'), width: '5.5rem' },
    { key: 'aktionen', label: 'Aktionen', hideLabel: true, width: '6.25rem' },
  ];
  const rows = $derived(tracks.map((t, i) => ({ id: `${t.key}-${i}`, index: i, track: t })));
  const currentRow = $derived(rows.filter((row) => player.isCurrent({ album: row.track.album.id, track: row.track.index })).map((row) => row.id));

  /** @param {number} index */
  function play(index) {
    player.playList(refs, index, source);
  }

  /** @param {import('../data.js').Track} track */
  function like(track) {
    const now = library.toggleLike(track.key);
    toasts.push(now ? `"${track.title}" gemerkt` : `"${track.title}" nicht mehr gemerkt`, 'gut');
  }

  /** @param {import('../data.js').Track} track @param {number} index */
  const menuItems = (track, index) => [
    ...(narrow ? [{ id: 'merken', label: library.liked.has(track.key) ? 'Nicht mehr merken' : 'Merken', icon: 'heart' }, { separator: true }] : []),
    { id: 'naechster', label: 'Als Nächstes spielen', icon: 'arrow-turn-up' },
    { id: 'hinten', label: 'Hinten anstellen', icon: 'list-ol' },
    { separator: true },
    { heading: 'Zu Liste hinzufügen' },
    ...(own.length
      ? own.map((list) => ({ id: `liste:${list.id}`, label: list.title, icon: 'list-check' }))
      : [{ id: 'keine', label: 'Keine eigene Liste', icon: 'list-check', disabled: true, reason: 'Lege zuerst eine Liste an.' }]),
    ...(onremove ? [{ separator: true }, { id: 'entfernen', label: 'Aus dieser Liste nehmen', icon: 'xmark', danger: true }] : []),
  ];

  /** @param {string} id @param {import('../data.js').Track} track @param {number} index */
  function act(id, track, index) {
    const ref = { album: track.album.id, track: track.index };
    if (id === 'merken') {
      like(track);
    } else if (id === 'naechster') {
      player.playNext(ref);
      toasts.push(`"${track.title}" spielt als Nächstes`);
    } else if (id === 'hinten') {
      player.enqueue(ref);
      toasts.push(`"${track.title}" hinten angestellt`);
    } else if (id === 'entfernen') {
      onremove?.(index);
      toasts.push(`"${track.title}" aus der Liste genommen`);
    } else if (id.startsWith('liste:')) {
      const listId = id.slice(6);
      library.addToPlaylist(listId, ref);
      toasts.push(`"${track.title}" in "${library.playlist(listId)?.title}" gelegt`, 'gut');
    }
  }
</script>

{#snippet stateIcon(/** @type {import('../data.js').Track} */ track, /** @type {number} */ i)}
  {#if player.isCurrent({ album: track.album.id, track: track.index })}
    <Icon name={player.playing ? 'volume-high' : 'pause'} label={player.playing ? 'Läuft' : 'Angehalten'} class="text-dr-akzent" />
  {:else}
    <span class="dr-zahl text-dr-marke text-dr-text-3">{i + 1}</span>
  {/if}
{/snippet}

{#snippet actions(/** @type {import('../data.js').Track} */ track, /** @type {number} */ i, /** @type {'md' | 'lg'} */ size)}
  {@const liked = library.liked.has(track.key)}
  <span class="flex items-center justify-end gap-1">
    {#if !narrow}<IconButton icon="heart" iconVariant={liked ? 'solid' : 'regular'} label={liked ? `${track.title} nicht mehr merken` : `${track.title} merken`} variant="quiet" size={size === 'lg' ? 'lg' : 'sm'} pressed={liked} onclick={() => like(track)} />{/if}
    <Menu label="Mehr zu {track.title}" icon="ellipsis" iconOnly trigger="quiet" size={size === 'lg' ? 'lg' : 'sm'} align="end" items={menuItems(track, i)} onselect={(id) => act(id, track, i)} />
  </span>
{/snippet}

<div data-el="dateiregie/music-track-list" class={['min-w-0', className]}>
  <ListPanel {title}>
    {#snippet tools()}
      <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{tracks.length} Titel · {formatLong(totalSecs(tracks))}</span>
    {/snippet}
    {#if phone}
      <ol class="m-0 list-none p-0">
        {#each tracks as track, i (`${track.key}-${i}`)}
          {@const current = player.isCurrent({ album: track.album.id, track: track.index })}
          <li class={['grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 py-1 pr-2 [&+&]:border-t [&+&]:border-dr-rand', current && 'bg-dr-akzent-weich']}>
            <button
              type="button"
              onclick={() => play(i)}
              class="dr-fokus grid min-h-dr-h3 min-w-0 cursor-pointer grid-cols-[2.75rem_minmax(0,1fr)] items-center rounded-dr-r2 border-0 bg-transparent text-left text-dr-text"
            >
              <span class="grid place-items-center">{@render stateIcon(track, i)}</span>
              <span class="grid min-w-0 leading-[1.25]">
                <span class={['hyphens-auto break-words', current ? 'font-semibold text-dr-akzent' : 'font-medium']}>{track.title}</span>
                <span class="text-dr-marke text-dr-text-2">
                  {#if narrow && library.liked.has(track.key)}<Icon name="heart" label="Gemerkt" class="mr-1 text-dr-akzent" />{/if}
                  {#if showAlbum}{track.album.artist}{' · '}{/if}<span class="dr-zahl whitespace-nowrap">{formatTime(track.secs)}</span>
                </span>
              </span>
            </button>
            {@render actions(track, i, 'lg')}
          </li>
        {/each}
      </ol>
    {:else}
      <DataTable {columns} {rows} caption={title} selected={currentRow} framed={false}>
        {#snippet headCell()}<span class="dr-nur-vorleser">Nummer</span><span aria-hidden="true">Nr.</span>{/snippet}
        {#snippet cell(row, column)}
          {#if column.key === 'nr'}
            {@render stateIcon(row.track, row.index)}
          {:else if column.key === 'title'}
            <button type="button" onclick={() => play(row.index)} class="dr-fokus grid w-full min-w-0 cursor-pointer rounded-dr-r1 border-0 bg-transparent p-0 text-left text-inherit">
              <span class="dr-umbruch">{row.track.title}</span>
              {#if showAlbum}<span class="text-dr-marke font-normal text-dr-text-2">{row.track.album.artist} · {row.track.album.title}</span>{/if}
            </button>
          {:else if column.key === 'art'}
            <FileKindBadge ending={row.track.album.ending} />
          {:else if column.key === 'secs'}
            <span class="dr-zahl">{formatTime(row.track.secs)}</span>
          {:else if column.key === 'aktionen'}
            {@render actions(row.track, row.index, 'md')}
          {/if}
        {/snippet}
      </DataTable>
    {/if}
  </ListPanel>
</div>
