<script>
  // Läuft gerade: Tafel mit großem Titelbild, Titel, Künstler, Merken, Wellenform als Suchleiste und Zeiten in Mono.
  // Darunter der Zustand des Tons als Lampe; ohne Ton nennt ein Hinweis den Grund. Steht rechts am Rechner.
  import { formatTime } from '@designkatalog/demo-content';
  import { Alert, Badge, StatusDot } from '@designkatalog/strukturblick';
  import { ausgabe } from '../lib/output.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();
</script>

<section data-el="strukturblick/music-now-playing" aria-label="Läuft gerade" class={['flex min-w-0 flex-col gap-3 bg-sb-panel p-3 sb-erhaben', className]}>
  <div class="flex items-center gap-2">
    <h2 class="m-0 sb-etikett">Läuft gerade</h2>
    <span class="ml-auto"><Badge tone={player.playing ? 'good' : 'null'} font="mono">{player.playing ? 'spielt' : 'angehalten'}</Badge></span>
  </div>
  <a href={hrefFor('album', player.current.album)} class="block sb-fokus" aria-label="Album {player.track.album.title} öffnen">
    <Cover id={player.current.album} eager class="w-full" />
  </a>
  <div class="flex items-start gap-2">
    <div class="min-w-0 flex-1">
      <p class="m-0 text-sb-titel leading-tight font-semibold">{player.track.title}</p>
      <p class="m-0 text-sb-klein text-sb-text-2">{player.track.album.artist} · <a href={hrefFor('album', player.current.album)} class="text-inherit hover:text-sb-akzent sb-fokus">{player.track.album.title}</a></p>
    </div>
    <LikeButton trackKey={player.key} title={player.track.title} size="md" />
  </div>
  <Waveform seed={player.key} position={player.position} duration={player.duration} bars={48} onseek={(s) => player.seek(s)} class="h-12" />
  <div class="flex justify-between font-sb-mono text-sb-marke tabular-nums text-sb-text-2">
    <span>{formatTime(player.position)}</span><span>-{formatTime(player.duration - player.position)}</span>
  </div>
  {#if ausgabe.stoerung}
    <Alert tone="warn" title="Ohne Ton">{ausgabe.stoerung}</Alert>
  {:else}
    <p class="m-0 flex items-center gap-2 text-sb-marke text-sb-text-3">
      <StatusDot tone={player.playing ? 'good' : 'idle'} /> Ton: {ausgabe.quelle}
    </p>
  {/if}
</section>
