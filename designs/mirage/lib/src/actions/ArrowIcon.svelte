<script>
  // mirage/link-arrow-icon - prägender Pfeil der Vorlage (Rahmen 29 x 27): Schaft mit zweiteiliger Spitze.
  // Eigene Zeichnung, Farbe über currentColor, Größe über class.
  /** @type {{ class?: string }} */
  let { class: className = 'size-4' } = $props();
</script>

<svg data-el="mirage/link-arrow-icon" class={['shrink-0', className]} viewBox="0 0 29 27" fill="none" aria-hidden="true">
  <path d="M2.5 13.5h21" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
  <path d="M15.5 4.5 24.5 13.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
  <path d="M15.5 22.5 24.5 13.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
</svg>
