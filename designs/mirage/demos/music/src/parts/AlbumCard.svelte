<script>
  // Karte im Alben-Raster (auch für Listen): quadratisches Titelbild, Titel, Zeile darunter.
  // Die runde Abspieltaste erscheint beim Überfahren und bleibt sichtbar, solange dieses Album läuft.
  import { Icon } from '@designkatalog/mirage';
  import Cover from './Cover.svelte';

  /**
   * @type {{ href: string, seed: string, title: string, subtitle: string, active?: boolean, playing?: boolean, onplay: () => void }}
   */
  let { href, seed, title, subtitle, active = false, playing = false, onplay } = $props();
</script>

<article
  data-el="mirage/music-album-card"
  class="group relative h-full rounded-2xl bg-gray-100 p-3 ring-1 ring-transparent transition duration-300 hover:bg-gray-200/70 hover:ring-black/10 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud/70"
>
  <a {href} class="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400/70">
    <Cover {seed} class="aspect-square w-full rounded-xl shadow-md shadow-black/5 dark:shadow-none" />
    <h3 class="mt-3 truncate text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>
    <p class="mt-0.5 truncate text-sm text-gray-500 dark:text-zinc-400">{subtitle}</p>
  </a>
  <button
    type="button"
    aria-label={playing ? `${title} anhalten` : `${title} abspielen`}
    onclick={onplay}
    class={[
      'absolute right-5 bottom-[4.75rem] grid size-12 place-items-center rounded-full bg-zinc-800 text-white shadow-lg transition duration-300 hover:bg-zinc-900 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 motion-safe:hover:scale-105 dark:bg-white dark:text-black dark:hover:bg-zinc-200',
      active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 pointer-coarse:opacity-100 motion-safe:translate-y-1 motion-safe:group-hover:translate-y-0',
    ]}
  >
    <Icon name={playing ? 'pause' : 'play'} class={playing ? '' : 'translate-x-px'} />
  </button>
</article>
