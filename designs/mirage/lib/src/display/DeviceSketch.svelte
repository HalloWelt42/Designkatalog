<script>
  // mirage/device-sketch - Ersatz für Gerätefotos (Vorgabe 6.2): Laptop als Strichzeichnung in currentColor,
  // Bildschirm- und Gehäuseflächen gray-300 (dunkel slate-700). Eigene Zeichnung.
  /** @type {{ class?: string }} */
  let { class: className = 'w-48' } = $props();
</script>

<svg data-el="mirage/device-sketch" class={['text-gray-500 dark:text-slate-400', className]} viewBox="0 0 200 124" fill="none" aria-hidden="true">
  <rect x="26" y="6" width="148" height="96" rx="7" class="fill-gray-300 dark:fill-slate-700" stroke="currentColor" stroke-width="2" />
  <rect x="34" y="14" width="132" height="80" rx="3" class="fill-white/70 dark:fill-slate-900/70" stroke="currentColor" stroke-width="1.2" opacity="0.8" />
  <rect x="42" y="24" width="52" height="6" rx="3" fill="currentColor" opacity="0.35" />
  <rect x="42" y="36" width="80" height="4" rx="2" fill="currentColor" opacity="0.2" />
  <rect x="42" y="45" width="66" height="4" rx="2" fill="currentColor" opacity="0.2" />
  <rect x="42" y="60" width="38" height="24" rx="4" fill="currentColor" opacity="0.15" />
  <rect x="86" y="60" width="38" height="24" rx="4" fill="currentColor" opacity="0.15" />
  <rect x="130" y="60" width="28" height="24" rx="4" fill="currentColor" opacity="0.15" />
  <path d="M6 106h188l-6 10a8 8 0 0 1-7 4H19a8 8 0 0 1-7-4l-6-10Z" class="fill-gray-300 dark:fill-slate-700" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  <path d="M84 106h32l-2 4H86l-2-4Z" fill="currentColor" opacity="0.4" />
</svg>
