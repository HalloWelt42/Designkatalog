<script>
  // Mini-Abspielleiste am Telefon über der unteren Navigation: Titelbild, Titel, Gefällt mir, Abspielen.
  // Tippen auf Titel oder Bild öffnet den großen Abspieler; unten läuft eine feine Fortschrittslinie.
  import { Icon } from '@designkatalog/mirage';
  import { player } from '../lib/player.svelte.js';
  import Cover from './Cover.svelte';
  import LikeButton from './LikeButton.svelte';

  /** @type {{ onopen: () => void, class?: string }} */
  let { onopen, class: className = '' } = $props();
</script>

<section
  data-el="mirage/music-mini-player"
  aria-label="Abspieler"
  class={['relative overflow-hidden rounded-2xl bg-gray-100/85 shadow-xl ring-1 shadow-black/5 ring-black/5 backdrop-blur-2xl dark:bg-mirage/85 dark:shadow-black/40 dark:ring-white/10', className]}
>
  <div class="flex items-center gap-1 p-1.5">
    <button type="button" class="flex min-h-12 min-w-0 grow items-center gap-3 rounded-xl p-1 text-left focus-visible:outline-2 focus-visible:outline-violet-400/70" onclick={onopen} aria-label="Großen Abspieler öffnen: {player.track.title}">
      <Cover seed={player.current.album} class="size-11 rounded-lg" />
      <span class="min-w-0">
        <span class="block truncate text-sm font-semibold text-gray-900 dark:text-white">{player.track.title}</span>
        <span class="block truncate text-xs text-gray-500 dark:text-zinc-400">{player.track.album.artist}</span>
      </span>
    </button>
    <LikeButton trackKey={player.key} title={player.track.title} size="lg" />
    <button
      type="button"
      aria-label={player.playing ? 'Anhalten' : 'Abspielen'}
      onclick={() => player.toggle()}
      class="grid size-12 shrink-0 place-items-center rounded-full bg-zinc-800 text-lg text-white transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 active:scale-95 dark:bg-white dark:text-black"
    >
      <Icon name={player.playing ? 'pause' : 'play'} class={player.playing ? '' : 'translate-x-px'} />
    </button>
  </div>
  <div class="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-zinc-800/10 dark:bg-white/10" aria-hidden="true">
    <div class="h-full rounded-full bg-violet-500 dark:bg-violet-400" style:width="{player.progress * 100}%"></div>
  </div>
</section>
