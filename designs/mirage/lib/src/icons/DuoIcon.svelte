<script>
  // mirage/duo-icon - zweifarbiges Symbol: Fläche, Strich 1.43, Punkt. Farben aus dem umgebenden icon-duo.
  import { DUO_ICONS } from './duo-icons.js';

  /** @type {{ name: keyof typeof DUO_ICONS, class?: string, title?: string }} */
  let { name, class: className = 'size-5', title = '' } = $props();

  const icon = $derived(DUO_ICONS[name]);
  const color = { bg: 'text-[var(--icon-bg)]', stroke: 'text-[var(--icon-stroke)]', dot: 'text-[var(--icon-dot)]' };
</script>

<svg
  data-el="mirage/duo-icon"
  class={className}
  viewBox="0 0 20 20"
  fill="none"
  role={title ? 'img' : undefined}
  aria-hidden={title ? undefined : 'true'}
  aria-label={title || undefined}
>
  {#each icon?.shapes ?? [] as shape, i (i)}
    {#if shape.kind === 'stroke'}
      <path d={shape.d} class={color.stroke} stroke="currentColor" stroke-width="1.43" stroke-linecap="round" stroke-linejoin="round" />
    {:else}
      <path d={shape.d} class={color[shape.kind]} fill="currentColor" />
    {/if}
  {/each}
</svg>
