<script>
  // Titelliste eines Albums oder einer Liste: Klick spielt ab Titel, laufender Titel mit springenden Balken.
  // Rechts Dauer, Gefällt mir und Aktionen (Telefon: Taste "zur Warteschlange", ab md ein Menü).
  import { formatTime } from '@designkatalog/demo-content';
  import { Icon, IconButton, Menu } from '@designkatalog/mirage';
  import { trackKey, trackOf } from '../data.js';
  import { library, toasts } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import LikeButton from './LikeButton.svelte';
  import PlayingBars from './PlayingBars.svelte';

  /**
   * @type {{ refs: import('../data.js').TrackRef[], showAlbum?: boolean, label?: string, class?: string }}
   */
  let { refs, showAlbum = false, label = 'Titel', class: className = '' } = $props();

  const rows = $derived(refs.map((ref) => ({ ref, track: trackOf(ref) })));

  function enqueue(ref, title) {
    player.enqueue(ref);
    toasts.push({ tone: 'success', title: 'Zur Warteschlange hinzugefügt', text: title });
  }

  function playNext(ref, title) {
    player.playNext(ref);
    toasts.push({ tone: 'success', title: 'Kommt als Nächstes', text: title });
  }

  function rowMenu(ref, track) {
    const others = library.playlists.filter((list) => list.own);
    return [
      { label: 'Als Nächstes spielen', icon: 'arrow-turn-up', onselect: () => playNext(ref, track.title) },
      { label: 'Zur Warteschlange', icon: 'list', onselect: () => enqueue(ref, track.title) },
      ...others.map((list) => ({
        label: `Zu "${list.title}"`,
        icon: 'plus',
        onselect: () => {
          library.addToPlaylist(list.id, ref);
          toasts.push({ tone: 'success', title: `In "${list.title}" gelegt`, text: track.title });
        },
      })),
      { separator: true },
      { label: library.liked.has(trackKey(ref)) ? 'Nicht mehr merken' : 'Merken', icon: 'heart', onselect: () => library.toggleLike(trackKey(ref)) },
      ...(showAlbum ? [{ label: 'Zum Album', icon: 'compact-disc', href: hrefFor('album', ref.album) }] : []),
    ];
  }
</script>

<ol data-el="mirage/music-track-list" aria-label={label} class={['flex flex-col', className]}>
  {#each rows as { ref, track }, i (`${track.key}-${i}`)}
    {@const current = player.isCurrent(ref)}
    <li
      class={[
        'group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl transition duration-200',
        current ? 'bg-violet-300/25 dark:bg-cloud/50' : 'hover:bg-gray-100 dark:hover:bg-white/5',
      ]}
    >
      <button
        type="button"
        class="flex min-h-14 min-w-0 items-center gap-3 rounded-xl py-2 pl-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 sm:gap-4 sm:pl-3"
        aria-label="{track.title} abspielen"
        aria-current={current ? 'true' : undefined}
        onclick={() => (current ? player.toggle() : player.playList(refs, i))}
      >
        <span class="grid w-6 shrink-0 place-items-center text-sm text-gray-500 tabular-nums dark:text-zinc-500">
          {#if current}
            <PlayingBars playing={player.playing} />
          {:else}
            <span class="group-hover:hidden">{i + 1}</span>
            <span class="hidden text-gray-800 group-hover:inline dark:text-white" aria-hidden="true"><Icon name="play" class="text-xs" /></span>
          {/if}
        </span>
        <span class="min-w-0">
          <span class={['block truncate font-medium', current ? 'text-violet-700 dark:text-violet-300' : 'text-gray-900 dark:text-white']}>{track.title}</span>
          <span class="block truncate text-sm text-gray-500 dark:text-zinc-400">
            {track.album.artist}{#if showAlbum}<span class="lg:@min-[52rem]/app:hidden"> · {track.album.title}</span>{/if}
          </span>
        </span>
      </button>
      <div class="flex items-center gap-1 pr-1 sm:gap-2 sm:pr-2">
        {#if showAlbum}
          <a
            href={hrefFor('album', ref.album)}
            class="hidden w-44 truncate text-sm text-gray-500 hover:text-gray-900 hover:underline lg:@min-[52rem]/app:block dark:text-zinc-400 dark:hover:text-white"
          >{track.album.title}</a>
        {/if}
        <span class="hidden w-12 text-right text-sm text-gray-500 tabular-nums min-[420px]:block dark:text-zinc-400">{formatTime(track.secs)}</span>
        <LikeButton trackKey={track.key} title={track.title} size="lg" class="md:@min-[40rem]/app:size-10" />
        <span class="md:@min-[40rem]/app:hidden">
          <IconButton label="{track.title} zur Warteschlange" icon="plus" variant="ghost" shape="round" size="lg" onclick={() => enqueue(ref, track.title)} />
        </span>
        <span class="hidden md:@min-[40rem]/app:block">
          <Menu label="Aktionen zu {track.title}" iconOnly placement="bottom-end" items={rowMenu(ref, track)} />
        </span>
      </div>
    </li>
  {/each}
</ol>
