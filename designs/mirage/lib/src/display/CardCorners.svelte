<script>
  // mirage/card-corners - Eckwinkel (C7): vier Winkel 32 px (ab md 48 px), je zwei Kanten 2 px, 16 px (ab md 24 px)
  // vom Rand. Liegt in einer Fläche mit position relative, nimmt keine Zeigerereignisse an.
  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();
  const corner = 'pointer-events-none absolute size-8 border-gray-300 md:size-12 dark:border-white/20';
</script>

<div data-el="mirage/card-corners" class={['pointer-events-none absolute inset-0', className]} aria-hidden="true">
  <div class={[corner, 'top-4 left-4 border-t-2 border-l-2 md:top-6 md:left-6']}></div>
  <div class={[corner, 'top-4 right-4 border-t-2 border-r-2 md:top-6 md:right-6']}></div>
  <div class={[corner, 'bottom-4 left-4 border-b-2 border-l-2 md:bottom-6 md:left-6']}></div>
  <div class={[corner, 'right-4 bottom-4 border-r-2 border-b-2 md:right-6 md:bottom-6']}></div>
</div>
