<script>
  // mirage/button-spinner - Ladekreis in Knöpfen und Feldern (Vorgabe E5: Inhalt ausgeblendet, Kreis dreht).
  // Bei reduzierter Bewegung steht der Kreis still.
  /** @type {{ class?: string }} */
  let { class: className = 'size-4' } = $props();
</script>

<svg data-el="mirage/button-spinner" class={['shrink-0 motion-safe:animate-spin', className]} viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" class="opacity-25" />
  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
</svg>
