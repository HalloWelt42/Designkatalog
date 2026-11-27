<script>
  // mirage/corner-frame - Eckwinkel (Vorgabe C7): vier Winkel aus je zwei 2 px Rahmenkanten, 32 px groß
  // (ab md 48 px), 16 px vom Rand (ab md 24 px), hell gray-300, dunkel weiß 20 %. Die Fläche braucht relative.
  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const corners = [
    'top-4 left-4 border-t-2 border-l-2 md:top-6 md:left-6',
    'top-4 right-4 border-t-2 border-r-2 md:top-6 md:right-6',
    'bottom-4 left-4 border-b-2 border-l-2 md:bottom-6 md:left-6',
    'right-4 bottom-4 border-r-2 border-b-2 md:right-6 md:bottom-6',
  ];
</script>

<div data-el="mirage/corner-frame" class={['pointer-events-none absolute inset-0', className]} aria-hidden="true">
  {#each corners as corner (corner)}
    <div class={['pointer-events-none absolute size-8 border-gray-300 md:size-12 dark:border-white/20', corner]}></div>
  {/each}
</div>
