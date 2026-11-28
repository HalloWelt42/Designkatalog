<script>
  // Abspielleiste ab md, fest am unteren Rand: links Titelbild und Titel mit Gefällt mir, mittig Bedienung und
  // Wellenform als Suchleiste mit laufender Zeit, rechts Warteschlange und Lautstärke. Glasfläche wie die Kopfleiste.
  import { formatTime } from '@designkatalog/demo-content';
  import { Icon, Range } from '@designkatalog/mirage';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Controls from './Controls.svelte';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ queueOpen?: boolean, onqueue: () => void, class?: string }} */
  let { queueOpen = false, onqueue, class: className = '' } = $props();

  const volumeIcon = $derived(player.muted || player.volume === 0 ? 'volume-xmark' : player.volume < 50 ? 'volume-low' : 'volume-high');
  const tool =
    'grid size-9 place-items-center rounded-full transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70';
  const idle = 'text-zinc-500 hover:bg-zinc-800/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/15 dark:hover:text-white';
  const on = 'bg-violet-300/50 text-violet-700 dark:bg-cloud dark:text-violet-300';
</script>

<section
  data-el="mirage/music-player-bar"
  aria-label="Abspieler"
  class={[
    'z-40 h-24 grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)] items-center gap-4 border-t border-t-gray-200/80 bg-white/75 px-4 backdrop-blur-2xl lg:@min-[52rem]/app:px-6 dark:border-t-gray-700/70 dark:bg-black/50',
    className,
  ]}
>
  <div class="flex min-w-0 items-center gap-3">
    <a href={hrefFor('album', player.current.album)} class="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70" aria-label="Album {player.track.album.title} öffnen">
      <Cover seed={player.current.album} class="size-14 rounded-lg shadow-md shadow-black/10 dark:shadow-none" />
    </a>
    <div class="min-w-0">
      <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">{player.track.title}</p>
      <p class="truncate text-sm text-gray-500 dark:text-zinc-400">{player.track.album.artist}</p>
    </div>
    <span class="hidden lg:@min-[52rem]/app:block"><LikeButton trackKey={player.key} title={player.track.title} /></span>
  </div>

  <div class="flex min-w-0 flex-col gap-1.5">
    <Controls />
    <div class="flex items-center gap-3 text-xs text-gray-500 tabular-nums dark:text-zinc-400">
      <span class="w-9 text-right" aria-label="Verstrichen">{formatTime(player.position)}</span>
      <Waveform seed={player.key} position={player.position} duration={player.duration} playing={player.playing} bars={72} onseek={(s) => player.seek(s)} class="h-7 grow" />
      <span class="w-9" aria-label="Dauer">{formatTime(player.duration)}</span>
    </div>
  </div>

  <div class="flex items-center justify-end gap-2">
    <button type="button" class={[tool, queueOpen ? on : idle]} aria-pressed={queueOpen} aria-label="Warteschlange" title="Warteschlange" onclick={onqueue}>
      <Icon name="list-ol" />
    </button>
    <button
      type="button"
      class={[tool, idle]}
      aria-pressed={player.muted}
      aria-label={player.muted ? 'Ton an' : 'Stumm'}
      title={player.muted ? 'Ton an' : 'Stumm'}
      onclick={() => (player.muted = !player.muted)}
    >
      <Icon name={volumeIcon} fixed />
    </button>
    <div class="hidden w-28 lg:@min-[52rem]/app:block">
      <Range bind:value={player.volume} showValue={false} aria-label="Lautstärke" oninput={() => (player.muted = false)} />
    </div>
  </div>
</section>
