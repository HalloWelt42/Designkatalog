<script>
  // dateiregie/music-mini-player - Mini-Abspieler am Telefon über der unteren Leiste: Tafelfläche mit Linie oben, oben
  // der Fortschritt als Balken der Bibliothek, darunter Titelbild, Titel und Künstler (tippen öffnet den Abspieler als
  // Tafel von unten), rechts Abspielen und Weiter mit 44 px.
  import { AspectRatio, IconButton, Progress } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { coverOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ onopen?: () => void, open?: boolean, class?: string }} */
  let { onopen, open = false, class: className = '' } = $props();
</script>

<section data-el="dateiregie/music-mini-player" aria-label="Abspieler" class={['border-t border-dr-rand bg-dr-flaeche', className]}>
  <Progress value={player.progress * 100} label="Stelle im Titel" />
  <div class="flex items-center gap-2 px-2 py-1.5">
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      onclick={onopen}
      class="dr-fokus flex min-h-dr-h3 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-dr-r2 border-0 bg-transparent px-1 text-left text-dr-text"
    >
      <AspectRatio ratio="square" label="Ohne Bild" class="size-dr-h2 flex-none">
        {#snippet cover()}<Bild bild={coverOf(player.track.album.id)} alt="" />{/snippet}
      </AspectRatio>
      <span class="grid min-w-0 leading-[1.25]">
        <span class="truncate font-semibold">{player.track.title}</span>
        <span class="truncate text-dr-marke text-dr-text-2">{player.track.album.artist}</span>
      </span>
    </button>
    <IconButton icon={player.playing ? 'pause' : 'play'} label={player.playing ? 'Anhalten' : 'Abspielen'} variant="primary" size="lg" onclick={() => player.toggle()} />
    <IconButton icon="forward-step" label="Weiter" variant="quiet" size="lg" onclick={() => player.next()} />
  </div>
</section>
