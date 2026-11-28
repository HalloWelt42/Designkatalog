<script>
  // kiste/music-now-playing - Fläche "Läuft gerade": Titelbild eingepasst, Titel in der Titelschrift, Album und
  // Künstler als Verweis, Regler für die Stelle im Titel (Springen) und die Lautstärke mit Stumm, Zufall und
  // Wiederholen als Umschalter, darunter der Zustand des Tons mit Leuchte; ohne Ton nennt ein Hinweis den Grund.
  // framed false lässt die Fläche weg (im Blatt am Telefon).
  import { AspectRatio, Alert, Button, Heading, IconButton, Link, Panel, Range, StatusLight, ToggleButton } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { coverOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import { ausgabe } from '../lib/output.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { library } from '../lib/library.svelte.js';

  /** @type {{ framed?: boolean, onnavigate?: () => void, class?: string }} */
  let { framed = true, onnavigate, class: className = '' } = $props();

  const track = $derived(player.track);
  const liked = $derived(library.liked.has(track.key));
  const REPEAT = { off: 'Wiederholen aus', all: 'Alle wiederholen', one: 'Titel wiederholen' };
  const volumeIcon = $derived(player.muted || player.volume === 0 ? 'volume-xmark' : player.volume < 50 ? 'volume-low' : 'volume-high');
</script>

{#snippet body()}
  <div class="grid gap-3">
    <AspectRatio ratio="square" label="Kein Titelbild">
      {#snippet cover()}<Bild bild={coverOf(track.album.id)} alt="Titelbild von {track.album.title}" eager />{/snippet}
    </AspectRatio>
    <div class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
      <div class="grid min-w-0 gap-1">
        <Heading level={3} look={2} class="ki-umbruch">{track.title}</Heading>
        <span class="text-ki-klein text-ki-tinte-leise">
          <Link inline href={hrefFor('album', track.album.id)} onclick={() => onnavigate?.()}>{track.album.title}</Link>
          · {track.album.artist}
        </span>
      </div>
      <IconButton
        icon="heart"
        iconVariant={liked ? 'solid' : 'regular'}
        pressed={liked}
        label={liked ? `${track.title} nicht mehr merken` : `${track.title} merken`}
        onclick={() => library.toggleLike(track)}
      />
    </div>
    <Range
      label="Stelle im Titel"
      min={0}
      max={track.secs}
      step={1}
      format={formatTime}
      bind:value={() => Math.round(player.position), (v) => player.seek(v)}
    />
    <div class="flex flex-wrap items-center gap-2">
      <Button size="sm" icon="backward-step" aria-label="Zurück" onclick={() => player.previous()} />
      <Button size="sm" variant="primary" icon={player.playing ? 'pause' : 'play'} onclick={() => player.toggle()} class="min-w-[8.5rem]">
        {player.playing ? 'Anhalten' : 'Abspielen'}
      </Button>
      <Button size="sm" icon="forward-step" aria-label="Weiter" onclick={() => player.next()} />
    </div>
    <div class="flex flex-wrap gap-2">
      <ToggleButton size="sm" icon="shuffle" bind:pressed={player.shuffle}>Zufall</ToggleButton>
      <ToggleButton size="sm" icon="repeat" pressed={player.repeat !== 'off'} onchange={() => player.cycleRepeat()}>{REPEAT[player.repeat]}</ToggleButton>
    </div>
    <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
      <IconButton size="sm" icon={volumeIcon} pressed={player.muted} label={player.muted ? 'Ton an' : 'Stumm'} onclick={() => (player.muted = !player.muted)} />
      <Range
        label="Lautstärke"
        unit="%"
        limits={false}
        bind:value={() => (player.muted ? 0 : player.volume), (v) => ((player.volume = v), (player.muted = false))}
      />
    </div>
    {#if ausgabe.stoerung}
      <Alert tone="messing" icon="volume-xmark" title="Ohne Ton" text={ausgabe.stoerung} />
    {:else}
      <p class="flex flex-wrap items-center gap-2 text-ki-klein text-ki-tinte-leise">
        <StatusLight state={player.playing ? 'verbunden' : 'getrennt'}>{player.playing ? 'Ton läuft' : 'Ton bereit'}</StatusLight>
        <span class="min-w-0 ki-umbruch">Aufnahme: {ausgabe.quelle}</span>
      </p>
    {/if}
  </div>
{/snippet}

<div data-el="kiste/music-now-playing" class={['min-w-0', className]}>
  {#if framed}
    <Panel title="Läuft gerade">{@render body()}</Panel>
  {:else}
    {@render body()}
  {/if}
</div>
