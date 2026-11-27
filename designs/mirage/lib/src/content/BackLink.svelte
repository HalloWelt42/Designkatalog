<script>
  // Zurück-Link der Kopfbereiche (Vorgabe B7): Deckkraft 60 %, beim Überfahren 100 % und 2 px nach links,
  // gespiegelter Pfeil 12 px. Eigene Pfeilzeichnung (Schaft und zweiteilige Spitze).
  /** @type {{ href: string, label: string }} */
  let { href, label } = $props();
</script>

<a
  {href}
  data-el="mirage/header-back-link"
  class="inline-flex items-center gap-2 rounded-md opacity-60 transition duration-200 will-change-transform hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 motion-safe:hover:-translate-x-0.5"
>
  <svg class="size-3 shrink-0 -scale-x-100" viewBox="0 0 29 27" fill="none" aria-hidden="true">
    <path d="M2.5 13.5H24" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" />
    <path d="M15.5 3.5 25.5 13.5 15.5 23.5" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <div class="text-sm">{label}</div>
</a>
