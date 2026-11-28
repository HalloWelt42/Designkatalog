<script>
  // Kachel "Zuletzt gehört": erhabene Zeile mit kleinem Titelbild, Titel und Art; die ganze Kachel führt zum Album oder
  // zur Liste, rechts spielt eine Taste sofort ab (oder hält an, wenn sie schon läuft).
  import { IconButton, StretchedLink } from '@designkatalog/strukturblick';
  import { player } from '../lib/player.svelte.js';
  import Cover from './Cover.svelte';

  /** @type {{ id: string, title: string, meta: string, href: string, refs: import('../data.js').TrackRef[], class?: string }} */
  let { id, title, meta, href, refs, class: className = '' } = $props();

  const running = $derived(player.holds(id, refs) && player.playing);
</script>

<div
  data-el="strukturblick/music-recent-tile"
  class={['relative flex h-full min-w-0 items-center gap-3 bg-sb-panel p-1.5 pr-2 sb-erhaben hover:bg-sb-panel-2', className]}
>
  <Cover {id} class="size-14" />
  <span class="flex min-w-0 flex-1 flex-col">
    <StretchedLink {href} class="truncate font-semibold">{title}</StretchedLink>
    <span class="truncate text-sb-klein text-sb-text-2">{meta}</span>
  </span>
  <span class="relative z-1">
    <IconButton icon={running ? 'pause' : 'play'} label={running ? `${title} anhalten` : `${title} abspielen`} variant={running ? 'primary' : 'quiet'} onclick={() => player.toggleList(id, refs)} />
  </span>
</div>
