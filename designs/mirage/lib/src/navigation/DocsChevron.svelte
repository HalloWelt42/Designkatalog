<script>
  // Kleiner Klapp-Pfeil der Doku-Navigation: zu 90 Grad (zeigt nach rechts), offen 180 Grad (nach unten).
  // Teil von mirage/docs-sidebar, keine eigene Kennung.
  /** @type {{ open?: boolean }} */
  let { open = false } = $props();
</script>

<span class="text-gray-400 dark:text-gray-600" aria-hidden="true">
  <svg
    class={['size-3 transition duration-300 ease-in-out will-change-transform motion-reduce:transition-none', open ? 'rotate-180' : 'rotate-90']}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M4.5 15.5 12 8l7.5 7.5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</span>
