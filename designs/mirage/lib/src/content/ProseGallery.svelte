<script>
  // mirage/prose-gallery - Bildergalerie in der Prosa: Raster 1 / 2 (ab 40rem) / 3 Spalten (ab 64rem), Abstand 16 px,
  // Bilder ohne Schatten und Rundung. Bilder sind Platzhalterflächen.
  import Placeholder from '../feedback/Placeholder.svelte';

  /**
   * @type {{
   *   items: Array<{ label: string, tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose' }>,
   *   class?: string
   * }}
   */
  let { items, class: className = '' } = $props();
</script>

<div data-el="mirage/prose-gallery" class={['not-prose my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3', className]}>
  {#each items as item (item.label)}
    <Placeholder shape="image" tone={item.tone ?? 'gray'} label={item.label} class="aspect-[4/3] w-full" />
  {/each}
</div>
