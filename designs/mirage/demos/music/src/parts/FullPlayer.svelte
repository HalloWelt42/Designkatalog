<script>
  // Großer Abspieler im Blatt von unten (Telefon): großes Titelbild mit Leuchtfleck, Titel und Gefällt mir,
  // Wellenform mit Zeiten, große Bedienung, Lautstärke und die nächsten drei Titel.
  import { formatTime } from '@designkatalog/demo-content';
  import { Icon, Range } from '@designkatalog/mirage';
  import { trackOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { cover } from '../lib/theme.svelte.js';
  import Controls from './Controls.svelte';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ onnavigate?: () => void }} */
  let { onnavigate } = $props();

  const next = $derived(player.queue.slice(0, 3).map((item) => ({ item, track: trackOf(item) })));
</script>

<div data-el="mirage/music-full-player" class="relative flex flex-col">
  <div class="relative mx-auto mt-1 w-full max-w-72">
    <div class="absolute inset-6 rounded-full opacity-60 blur-3xl dark:opacity-40" style:background={cover(player.current.album)} aria-hidden="true"></div>
    <Cover seed={player.current.album} label="Titelbild {player.track.album.title}" class="relative aspect-square w-full rounded-2xl shadow-xl shadow-black/10 dark:shadow-none" />
  </div>

  <div class="mt-6 flex items-center gap-3">
    <div class="min-w-0 grow">
      <p class="truncate text-xl font-semibold text-gray-900 dark:text-white">{player.track.title}</p>
      <a href={hrefFor('album', player.current.album)} onclick={onnavigate} class="block truncate text-sm text-gray-500 hover:underline dark:text-zinc-400">
        {player.track.album.artist} · {player.track.album.title}
      </a>
    </div>
    <LikeButton trackKey={player.key} title={player.track.title} size="lg" />
  </div>

  <Waveform seed={player.key} position={player.position} duration={player.duration} playing={player.playing} bars={48} onseek={(s) => player.seek(s)} class="mt-5 h-12" />
  <div class="mt-1.5 flex justify-between text-xs text-gray-500 tabular-nums dark:text-zinc-400">
    <span>{formatTime(player.position)}</span>
    <span>-{formatTime(player.duration - player.position)}</span>
  </div>

  <Controls size="large" class="mt-3" />

  <div class="mt-5 flex items-center gap-3 text-gray-500 dark:text-zinc-400">
    <Icon name="volume-low" fixed />
    <Range bind:value={player.volume} showValue={false} aria-label="Lautstärke" class="grow py-3" />
    <Icon name="volume-high" fixed />
  </div>

  {#if next.length}
    <h3 class="mt-5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Als Nächstes</h3>
    <ol class="mt-2 flex flex-col gap-1">
      {#each next as { item, track } (item.uid)}
        <li>
          <button type="button" class="flex min-h-12 w-full items-center gap-3 rounded-xl p-1.5 text-left transition duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:bg-white/5" onclick={() => player.jumpTo(item.uid)}>
            <Cover seed={item.album} class="size-10 rounded-lg" />
            <span class="min-w-0 grow">
              <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{track.title}</span>
              <span class="block truncate text-xs text-gray-500 dark:text-zinc-400">{track.album.artist}</span>
            </span>
            <span class="text-xs text-gray-500 tabular-nums dark:text-zinc-400">{formatTime(track.secs)}</span>
          </button>
        </li>
      {/each}
    </ol>
  {/if}
</div>
