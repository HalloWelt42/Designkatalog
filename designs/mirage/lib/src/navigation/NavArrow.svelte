<script>
  // mirage/nav-arrow - Pfeil-Motiv der Vorlage (Feld 29 x 27): langer Schaft, zweiteilige Spitze,
  // innen gefüllt und außen konturiert. Eigene Zeichnung; Größe und Farbe über class (currentColor).
  /** @type {{ class?: string, flip?: boolean }} */
  let { class: className = 'size-3', flip = false } = $props();
</script>

<svg
  data-el="mirage/nav-arrow"
  class={['shrink-0', flip ? '-scale-x-100' : '', className]}
  viewBox="0 0 29 27"
  fill="none"
  aria-hidden="true"
>
  <path d="M17.5 5.5 26.5 13.5 17.5 21.5C20 19 21.2 16.4 21.2 13.5 21.2 10.6 20 8 17.5 5.5Z" fill="currentColor" />
  <path d="M1.5 13.5h25M14.5 2.5l12 11-12 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>
