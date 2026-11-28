<script>
  // Kachel "Zuletzt gehört": kleines Titelbild links, Titel, rechts eine Abspieltaste beim Überfahren.
  import { Icon } from '@designkatalog/mirage';
  import PlayingBars from './PlayingBars.svelte';
  import Cover from './Cover.svelte';

  /** @type {{ href: string, seed: string, title: string, kind: string, active?: boolean, playing?: boolean, onplay: () => void }} */
  let { href, seed, title, kind, active = false, playing = false, onplay } = $props();
</script>

<div
  data-el="mirage/music-recent-tile"
  class="group relative flex h-full items-center overflow-hidden rounded-xl bg-gray-200/60 transition duration-300 hover:bg-gray-200 dark:bg-mirage dark:hover:bg-haiti"
>
  <a {href} class="flex min-w-0 grow items-center gap-3 rounded-xl pr-14 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-400/70">
    <Cover {seed} class="size-14 sm:size-16" />
    <span class="min-w-0">
      <span class="line-clamp-2 text-sm leading-snug font-semibold text-gray-900 dark:text-white">{title}</span>
      <span class="mt-0.5 hidden text-xs text-gray-500 sm:block dark:text-zinc-400">{kind}</span>
    </span>
  </a>
  {#if active && playing}
    <PlayingBars playing class="pointer-events-none absolute right-5 group-hover:hidden" />
  {/if}
  <button
    type="button"
    aria-label={playing ? `${title} anhalten` : `${title} abspielen`}
    onclick={onplay}
    class="absolute right-2 hidden size-10 place-items-center rounded-full bg-zinc-800 text-sm text-white shadow-md transition duration-200 group-hover:grid focus-visible:grid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 md:@min-[40rem]/app:size-11 dark:bg-white dark:text-black"
  >
    <Icon name={playing ? 'pause' : 'play'} class={playing ? '' : 'translate-x-px'} />
  </button>
</div>
