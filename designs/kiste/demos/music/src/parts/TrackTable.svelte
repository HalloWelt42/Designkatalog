<script>
  // kiste/music-track-table - Titelliste als Tabelle der Vorlage (C15): Nummer in Mono, Titel (wahlweise mit Album und
  // Künstler darunter), Dauer in Tabellenziffern rechtsbündig und Merken am Zeilenende. Der Titel ist eine Taste, die
  // die Folge ab diesem Titel spielt; der laufende Titel zeigt statt der Nummer das Lautsprechersymbol und steht in 600.
  // Eine Kennung, zwei Fassungen nach der eigenen Breite (wie die Tabelle der Bibliothek, Vorgabe 5.2): ab 30rem die
  // Tabelle, schmaler (Telefon, große Schrift) Eintragszeilen mit Dauer in der Unterzeile und Merken am Ende.
  // Mehrfachwahl: in der Tabelle ein Kästchen je Zeile (gewählte Zeilen als Tintenfläche), darüber haftet die
  // Auswahlleiste; in den Eintragszeilen schaltet "Wählen" das Tippen von Abspielen auf Wählen um, die Auswahlleiste
  // steht dann im Fuß der Hülle.
  import { Checkbox, EntryList, EntryRow, Icon, IconButton, Table, ToggleButton } from '@designkatalog/kiste';
  import { formatTime } from '@designkatalog/demo-content';
  import { formatLong, totalSecs, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { selection } from '../lib/selection.svelte.js';
  import TrackSelection from './TrackSelection.svelte';

  /**
   * @type {{ refs: import('../data.js').TrackRef[], source: string, caption: string, showAlbum?: boolean, class?: string }}
   */
  let { refs, source, caption, showAlbum = false, class: className = '' } = $props();

  const tracks = $derived(refs.map(trackOf));
  const rows = $derived(tracks.map((t, i) => ({ id: `${t.key}-${i}`, index: i, track: t })));
  const columns = [
    { key: 'wahl', label: 'Wahl', width: '2.75rem' },
    { key: 'nr', label: 'Nr.', width: '3rem' },
    { key: 'titel', label: 'Titel' },
    { key: 'dauer', label: 'Dauer', numeric: true, width: '4.5rem' },
    { key: 'merken', label: 'Merken', width: '3.5rem' },
  ];
  const label = $derived(`${caption} · ${tracks.length} Titel · ${formatLong(totalSecs(tracks))}`);
  const chosen = $derived(rows.filter((row) => selection.has(source, row.id)).map((row) => row.id));
  const picking = $derived(selection.picking && selection.source === source);
  /** @param {{ id: string, track: import('../data.js').Track }} row */
  const pick = (row) => selection.toggle(source, row.id, { album: row.track.album.id, track: row.track.index });
</script>

{#snippet heart(/** @type {import('../data.js').Track} */ t)}
  {@const liked = library.liked.has(t.key)}
  <IconButton
    variant="bare"
    size="sm"
    icon="heart"
    iconVariant={liked ? 'solid' : 'regular'}
    label={liked ? `${t.title} nicht mehr merken` : `${t.title} merken`}
    class={liked ? 'not-focus-visible:text-ki-ochsenblut' : ''}
    onclick={() => library.toggleLike(t)}
  />
{/snippet}

<div data-el="kiste/music-track-table" class={['@container min-w-0', className]}>
  <div class="grid gap-2 @max-[30rem]:hidden">
  <TrackSelection place="liste" class="sticky -top-6 z-[3]" />
  <Table {columns} {rows} caption={label} hover selected={chosen}>
    {#snippet cell(row, col)}
      {@const t = row.track}
      {@const current = player.isCurrent({ album: t.album.id, track: t.index })}
      {#if col.key === 'wahl'}
        <Checkbox checked={chosen.includes(row.id)} label="{t.title} wählen" hideLabel onchange={() => pick(row)} />
      {:else if col.key === 'nr'}
        {#if current}
          <Icon name={player.playing ? 'volume-high' : 'pause'} label={player.playing ? 'läuft' : 'angehalten'} class="text-ki-messing-schrift" />
        {:else}
          <span class="font-ki-code text-ki-klein text-ki-tinte-leise ki-zahl">{String(row.index + 1).padStart(2, '0')}</span>
        {/if}
      {:else if col.key === 'titel'}
        <button
          type="button"
          onclick={() => player.playList(refs, row.index, source)}
          aria-label="{t.title} abspielen"
          class="ki-taste ki-fokus grid min-h-ki-griff-klein w-full min-w-0 cursor-pointer content-center rounded-ki-1 px-1 text-left"
        >
          <span class={['min-w-0 ki-umbruch', current ? 'font-semibold' : 'font-medium']}>{t.title}</span>
          {#if showAlbum}<span class="min-w-0 truncate text-ki-klein text-ki-tinte-leise">{t.album.title} · {t.album.artist}</span>{/if}
        </button>
      {:else if col.key === 'dauer'}
        {formatTime(t.secs)}
      {:else}
        {@render heart(t)}
      {/if}
    {/snippet}
  </Table>
  </div>
  <div class="grid gap-2 @min-[30rem]:hidden">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <p class="ki-etikett min-w-0" aria-hidden="true">{label}</p>
      <ToggleButton size="sm" icon="list-check" pressed={picking} onchange={(on) => (on ? selection.startPicking(source) : selection.clear())}>Wählen</ToggleButton>
    </div>
    <EntryList label={label}>
      {#each rows as row (row.id)}
        {@const t = row.track}
        {@const current = player.isCurrent({ album: t.album.id, track: t.index })}
        <EntryRow
          name={t.title}
          sub={showAlbum ? `${t.album.title} · ${formatTime(t.secs)}` : `${String(row.index + 1).padStart(2, '0')} · ${formatTime(t.secs)}`}
          icon={current ? (player.playing ? 'volume-high' : 'pause') : 'music'}
          tone={current ? 'messing' : 'keiner'}
          chevron={false}
          state={chosen.includes(row.id) ? 'gewaehlt' : 'normal'}
          onclick={() => (picking ? pick(row) : player.playList(refs, row.index, source))}
        >
          {#snippet actions()}{#if !picking}{@render heart(t)}{/if}{/snippet}
        </EntryRow>
      {/each}
    </EntryList>
  </div>
</div>
