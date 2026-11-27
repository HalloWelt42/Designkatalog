<script>
  // mirage/sparkle-star - vierzackiger Stern (Eigenform, Viewbox 40 x 40, gefüllt). Eigene Zeichnung aus vier
  // nach innen gewölbten Bögen, vierzählig symmetrisch (Drehung wirkt nahtlos).
  /** @type {{ class?: string }} */
  let { class: className = 'size-4' } = $props();
</script>

<svg data-el="mirage/sparkle-star" class={['shrink-0', className]} viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
  <path d="M20 1c1.6 10.4 8.6 17.4 19 19-10.4 1.6-17.4 8.6-19 19-1.6-10.4-8.6-17.4-19-19C11.4 18.4 18.4 11.4 20 1Z" />
</svg>
