<script>
  // Mini-Abspieler am Telefon über den unteren Reitern: Fortschritt als Balken oben, Titelbild, Titel und Künstler
  // (Tippen öffnet den großen Abspieler), rechts Abspielen und Weiter mit 44 px Tippflächen.
  import { IconButton, Meter } from '@designkatalog/strukturblick';
  import { ausgabe } from '../lib/output.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import Cover from './Cover.svelte';

  /** @type {{ onopen: () => void, class?: string }} */
  let { onopen, class: className = '' } = $props();
</script>

<section data-el="strukturblick/music-mini-player" aria-label="Abspieler" class={['bg-sb-panel sb-erhaben-flach', className]}>
  <Meter value={player.position} max={player.duration} size="xs" />
  <div class="flex items-center gap-2 py-1 pr-1 pl-2">
    <button
      type="button"
      class="flex min-h-12 min-w-0 flex-1 items-center gap-3 border-0 bg-transparent p-0 text-left cursor-pointer sb-fokus"
      aria-label="Großen Abspieler öffnen: {player.track.title}"
      onclick={onopen}
    >
      <Cover id={player.current.album} class="size-11" />
      <span class="flex min-w-0 flex-col">
        <span class="truncate font-semibold">{player.track.title}</span>
        <span class="truncate text-sb-klein text-sb-text-2">{ausgabe.stoerung ? 'Ohne Ton' : player.track.album.artist}</span>
      </span>
    </button>
    <IconButton icon={player.playing ? 'pause' : 'play'} label={player.playing ? 'Anhalten' : 'Abspielen'} variant="primary" size="lg" onclick={() => player.toggle()} />
    <IconButton icon="forward-step" label="Weiter" variant="quiet" size="lg" onclick={() => player.next()} />
  </div>
</section>
