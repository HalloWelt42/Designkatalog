<script>
  // Abspielleiste ab Tablet, fest am unteren Rand: links Titelbild, Titel und Merken, mittig die Bedienreihe und die
  // Wellenform als Suchleiste mit Zeiten in Mono, rechts Warteschlange, Stumm und Lautstärke. Fläche wie der Fuß der Schale.
  import { formatTime } from '@designkatalog/demo-content';
  import { IconButton, Range, StatusDot } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { ausgabe } from '../lib/output.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Controls from './Controls.svelte';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ queueOpen?: boolean, onqueue: () => void, class?: string }} */
  let { queueOpen = false, onqueue, class: className = '' } = $props();

  const volumeIcon = $derived(player.muted || player.volume === 0 ? 'volume-xmark' : player.volume < 50 ? 'volume-low' : 'volume-high');
</script>

<section
  data-el="strukturblick/music-player-bar"
  aria-label="Abspieler"
  class={[
    'grid h-(--musik-leiste) grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] items-center gap-4 bg-sb-leiste px-3 sb-erhaben-flach',
    className,
  ]}
>
  <div class="flex min-w-0 items-center gap-3">
    <a href={hrefFor('album', player.current.album)} class="shrink-0 sb-fokus" aria-label="Album {player.track.album.title} öffnen">
      <Cover id={player.current.album} class="size-14" />
    </a>
    <div class="min-w-0">
      <p class="m-0 truncate font-semibold">{player.track.title}</p>
      <p class="m-0 truncate text-sb-klein text-sb-text-2">{player.track.album.artist}</p>
    </div>
    {#if layout.mode === 'desktop'}<LikeButton trackKey={player.key} title={player.track.title} size="sm" />{/if}
  </div>

  <div class="flex min-w-0 flex-col gap-1">
    <Controls />
    <div class="flex items-center gap-2 font-sb-mono text-sb-marke tabular-nums text-sb-text-2">
      <span class="w-[5ch] text-right" aria-label="Verstrichen">{formatTime(player.position)}</span>
      <Waveform seed={player.key} position={player.position} duration={player.duration} bars={72} onseek={(s) => player.seek(s)} class="h-6 grow" />
      <span class="w-[5ch]" aria-label="Dauer">{formatTime(player.duration)}</span>
    </div>
  </div>

  <div class="flex items-center justify-end gap-1">
    {#if ausgabe.stoerung}
      <StatusDot tone="warn" label="Ohne Ton: {ausgabe.stoerung}" class="mx-2" />
    {/if}
    <IconButton icon="list-ol" label="Warteschlange" pressed={queueOpen} onclick={onqueue} />
    <IconButton
      icon={volumeIcon}
      label={player.muted ? 'Ton an' : 'Stumm'}
      variant="quiet"
      pressed={player.muted}
      onclick={() => (player.muted = !player.muted)}
    />
    {#if layout.mode === 'desktop'}
      <Range
        bind:value={player.volume}
        label="Lautstärke"
        format={(v) => `${v} %`}
        onchange={() => (player.muted = false)}
        class="w-44"
      />
    {/if}
  </div>
</section>
