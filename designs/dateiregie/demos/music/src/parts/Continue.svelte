<script>
  // dateiregie/music-continue - Tafel "Weiterhören" der Startansicht: links das Titelbild des Themas (Geräteturm im
  // Holzrahmen), rechts der zuletzt gehörte Titel mit Album, Balken der Stelle mit Zeiten in Chakra Petch und den
  // Knöpfen Weiterhören (Primärknopf, wird zu Anhalten) und Zum Album. Ab 40rem Tafelbreite nebeneinander.
  import { AspectRatio, Button, Eyebrow, Panel, Progress } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime, titelbild } from '@designkatalog/demo-content';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  /** @type {{ size?: 'md' | 'lg', class?: string }} */
  let { size = 'md', class: className = '' } = $props();

  const image = titelbild('dateiregie', 'music');
</script>

{#snippet coverImage()}<Bild bild={image} eager />{/snippet}

<div data-el="dateiregie/music-continue" class={['min-w-0', className]}>
  <Panel title="Weiterhören" icon="headphones">
    <div class="grid items-center gap-4 @min-[40rem]/tafel:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <AspectRatio ratio="video" label="Ohne Bild" cover={image ? coverImage : undefined} />
      <div class="grid min-w-0 gap-3">
        <div class="grid gap-1">
          <Eyebrow icon="compact-disc">{player.track.album.title} · {player.track.album.year}</Eyebrow>
          <h2 class="text-dr-titel font-bold text-dr-text dr-umbruch">{player.track.title}</h2>
          <p class="dr-klein">{player.track.album.artist}</p>
        </div>
        <div class="grid gap-1">
          <Progress value={player.progress * 100} label="Stelle im Titel" />
          <div class="flex justify-between text-dr-marke text-dr-text-2">
            <span class="dr-zahl whitespace-nowrap">{formatTime(player.position)}</span>
            <span class="dr-zahl whitespace-nowrap">{formatTime(player.duration)}</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <Button variant="primary" {size} icon={player.playing ? 'pause' : 'play'} onclick={() => player.toggle()}>
            {player.playing ? 'Anhalten' : 'Weiterhören'}
          </Button>
          <Button {size} icon="compact-disc" href={hrefFor('album', player.track.album.id)}>Zum Album</Button>
        </div>
      </div>
    </div>
  </Panel>
</div>
