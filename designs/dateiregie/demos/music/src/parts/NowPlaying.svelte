<script>
  // dateiregie/music-now-playing - Tafel "Läuft gerade": quadratisches Titelbild, Titel, Album als Verweis, Merken und
  // Dateiart, Wellenform mit Zeiten, Bedienreihe und Lautstärke. Darunter der Zustand des Tons als Leuchte mit Wort;
  // läuft kein Ton, nennt ein Hinweis den Grund (die Uhr läuft dann ohne Ton weiter).
  import { Alert, AspectRatio, FileKindBadge, IconButton, Panel, StatusLight } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { coverOf } from '../data.js';
  import { library, toasts } from '../lib/library.svelte.js';
  import { ausgabe } from '../lib/output.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Transport from './Transport.svelte';
  import Volume from './Volume.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ size?: 'md' | 'lg', framed?: boolean, onnavigate?: () => void, class?: string }} */
  let { size = 'md', framed = true, onnavigate, class: className = '' } = $props();

  const liked = $derived(library.liked.has(player.key));

  function like() {
    const now = library.toggleLike(player.key);
    toasts.push(now ? `"${player.track.title}" gemerkt` : `"${player.track.title}" nicht mehr gemerkt`, 'gut');
  }
</script>

{#snippet body()}
  <AspectRatio ratio="square" label="Ohne Bild">
    {#snippet cover()}<Bild bild={coverOf(player.track.album.id)} alt="Titelbild {player.track.album.title}" />{/snippet}
  </AspectRatio>
  <div class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
    <div class="grid min-w-0 gap-0.5">
      <b class="text-dr-gross font-bold text-dr-text dr-umbruch">{player.track.title}</b>
      <a href={hrefFor('album', player.track.album.id)} onclick={onnavigate} class="dr-fokus w-fit rounded-dr-r1 text-dr-klein text-dr-text-2 no-underline hover:underline">
        {player.track.album.artist} · {player.track.album.title}
      </a>
    </div>
    <IconButton icon="heart" iconVariant={liked ? 'solid' : 'regular'} label={liked ? 'Nicht mehr merken' : 'Titel merken'} variant="quiet" {size} pressed={liked} onclick={like} />
  </div>
  <div class="grid gap-1">
    <Waveform />
    <div class="flex items-center justify-between text-dr-marke text-dr-text-2">
      <span class="dr-zahl whitespace-nowrap">{formatTime(player.position)}</span>
      <FileKindBadge ending={player.track.album.ending} />
      <span class="dr-zahl whitespace-nowrap">-{formatTime(Math.max(0, player.duration - player.position))}</span>
    </div>
  </div>
  <Transport {size} class="justify-center" />
  <Volume {size} />
  {#if ausgabe.stoerung}
    <Alert tone="warn" title="Ohne Ton.">{ausgabe.stoerung}</Alert>
  {:else}
    <p class="text-dr-marke text-dr-text-2">
      <StatusLight tone={player.playing ? 'gut' : 'aus'}>{player.playing ? 'Ton läuft' : 'Ton bereit'} · {ausgabe.quelle}</StatusLight>
    </p>
  {/if}
{/snippet}

<div data-el="dateiregie/music-now-playing" class={['min-w-0', className]}>
  {#if framed}
    <Panel title="Läuft gerade" icon="compact-disc">{@render body()}</Panel>
  {:else}
    <div class="grid gap-3">{@render body()}</div>
  {/if}
</div>
