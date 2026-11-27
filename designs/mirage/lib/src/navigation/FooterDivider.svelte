<script>
  // mirage/footer-divider - Trennlinie mit Rauten an beiden Enden (divider-diamond A12):
  // 2 px Linie in Grau-200 (dunkel Seam), je eine gedrehte 6 px Raute links und rechts.
  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();
</script>

<div data-el="mirage/footer-divider" class={['flex items-center pt-3.5 pb-3', className]} role="presentation">
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-seam"></div>
  <div class="h-0.5 w-full bg-gray-200/90 dark:bg-seam"></div>
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-seam"></div>
</div>
