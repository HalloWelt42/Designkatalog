<script>
  // dateiregie/music-player-bar - Abspielleiste ab Tablet: Band auf --dr-leiste mit Linie oben, klebt am unteren Rand.
  // Links Titelbild 44 px, Titel und Künstler (Verweis zum Album), Mitte die Bedienreihe und die Wellenform mit Zeiten
  // in Chakra Petch, rechts Lautstärke und der Umschalter für "Läuft gerade". Ist das Band schmaler als 56rem, steht die
  // Wellenform in einer eigenen Zeile über der ganzen Breite (Containerabfrage).
  import { AspectRatio, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { coverOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Transport from './Transport.svelte';
  import Volume from './Volume.svelte';
  import Waveform from './Waveform.svelte';

  /** @type {{ panelOpen?: boolean, onpanel?: () => void, panelLabel?: string, class?: string }} */
  let { panelOpen = false, onpanel, panelLabel = 'Läuft gerade', class: className = '' } = $props();
</script>

<section data-el="dateiregie/music-player-bar" aria-label="Abspieler" class={['@container/leiste border-t border-dr-rand bg-dr-leiste', className]}>
  <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-3 py-2 @min-[56rem]/leiste:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto]">
    <div class="flex min-w-0 items-center gap-3">
      <AspectRatio ratio="square" label="Ohne Bild" class="size-dr-h3 flex-none">
        {#snippet cover()}<Bild bild={coverOf(player.track.album.id)} alt="" />{/snippet}
      </AspectRatio>
      <div class="grid min-w-0">
        <a href={hrefFor('album', player.track.album.id)} class="dr-fokus truncate rounded-dr-r1 font-semibold text-dr-text no-underline hover:underline">{player.track.title}</a>
        <span class="truncate text-dr-marke text-dr-text-2">{player.track.album.artist}</span>
      </div>
    </div>

    <div class="col-span-2 row-start-2 flex min-w-0 items-center gap-2 @min-[56rem]/leiste:col-span-1 @min-[56rem]/leiste:col-start-2 @min-[56rem]/leiste:row-start-1">
      <Transport class="hidden @min-[56rem]/leiste:flex" />
      <span class="dr-zahl w-10 flex-none text-right text-dr-marke whitespace-nowrap text-dr-text-2">{formatTime(player.position)}</span>
      <Waveform size="sm" bars={72} class="flex-1" />
      <span class="dr-zahl w-10 flex-none text-dr-marke whitespace-nowrap text-dr-text-2">{formatTime(player.duration)}</span>
    </div>

    <div class="flex items-center gap-2">
      <Transport class="@min-[56rem]/leiste:hidden" />
      <Volume showValue={false} class="hidden w-40 @min-[56rem]/leiste:flex" />
      <IconButton icon="list-ol" label={panelLabel} variant="quiet" pressed={panelOpen} onclick={onpanel} />
    </div>
  </div>
</section>
