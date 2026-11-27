<script>
  // mirage/card-arrow - Pfeil der Karten (Eigenform 29 x 27: Schaft und zweiteilige Spitze, eigene Zeichnung).
  // Farbe erbt (currentColor), Größe über class. flip spiegelt ihn (zurück).
  /** @type {{ class?: string, flip?: boolean }} */
  let { class: className = 'size-3.5', flip = false } = $props();
</script>

<svg data-el="mirage/card-arrow" class={['shrink-0', flip ? '-scale-x-100' : '', className]} viewBox="0 0 29 27" fill="none" aria-hidden="true">
  <path d="M2.5 13.5H24" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" />
  <path d="M15.5 3.5 25.5 13.5 15.5 23.5" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
</svg>
