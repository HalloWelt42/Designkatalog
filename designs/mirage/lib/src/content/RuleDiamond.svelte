<script>
  // mirage/rule-diamond - Trennlinie mit Rauten an beiden Enden: 2 px Linie, zwei um 45 Grad gedrehte 6 px Quadrate,
  // hell gray-200 90 %, dunkel #242734. Unter Blog-, Artikel- und Förderer-Köpfen.
  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();
</script>

<div data-el="mirage/rule-diamond" role="separator" class={['flex items-center pt-3.5 pb-3', className]}>
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-seam"></div>
  <div class="h-0.5 w-full bg-gray-200/90 dark:bg-seam"></div>
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-seam"></div>
</div>
