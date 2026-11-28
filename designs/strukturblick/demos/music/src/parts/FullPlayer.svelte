<script>
  // Großer Abspieler am Telefon (Inhalt des Blatts von unten): großes Titelbild, Titel mit Merken, Wellenform als
  // Suchleiste, Zeiten, große Bedienreihe, Stumm und Lautstärke, darunter die Warteschlange.
  import { formatTime } from '@designkatalog/demo-content';
  import { Alert, IconButton, Range } from '@designkatalog/strukturblick';
  import { ausgabe } from '../lib/output.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Controls from './Controls.svelte';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';
  import QueuePanel from './QueuePanel.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ onnavigate?: () => void }} */
  let { onnavigate } = $props();

  const volumeIcon = $derived(player.muted || player.volume === 0 ? 'volume-xmark' : player.volume < 50 ? 'volume-low' : 'volume-high');
</script>

<div data-el="strukturblick/music-full-player" class="flex flex-col gap-3">
  <Cover id={player.current.album} eager class="mx-auto w-full max-w-80" />
  <div class="flex items-start gap-2">
    <div class="min-w-0 flex-1">
      <p class="m-0 text-sb-titel leading-tight font-semibold">{player.track.title}</p>
      <a href={hrefFor('album', player.current.album)} onclick={onnavigate} class="text-sb-klein text-sb-text-2 no-underline sb-fokus">{player.track.album.artist} · {player.track.album.title}</a>
    </div>
    <LikeButton trackKey={player.key} title={player.track.title} size="lg" />
  </div>
  <Waveform seed={player.key} position={player.position} duration={player.duration} bars={48} onseek={(s) => player.seek(s)} class="h-14" />
  <div class="flex justify-between font-sb-mono text-sb-marke tabular-nums text-sb-text-2">
    <span>{formatTime(player.position)}</span><span>-{formatTime(player.duration - player.position)}</span>
  </div>
  <Controls size="lg" />
  <div class="flex items-center gap-2">
    <IconButton icon={volumeIcon} label={player.muted ? 'Ton an' : 'Stumm'} variant="quiet" size="lg" pressed={player.muted} onclick={() => (player.muted = !player.muted)} />
    <Range bind:value={player.volume} label="Lautstärke" format={(v) => `${v} %`} onchange={() => (player.muted = false)} class="flex-1" />
  </div>
  {#if ausgabe.stoerung}<Alert tone="warn" title="Ohne Ton">{ausgabe.stoerung}</Alert>{/if}
  <QueuePanel class="pt-2" />
</div>
