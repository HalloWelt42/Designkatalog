<script>
  // Eigenes Symbol: Geschenk. Strich 1.5, Rahmen 20x20, Farbe aus currentColor.
  let { class: className = '' } = $props();
</script>

<svg class={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <rect x="2.75" y="7" width="14.5" height="3.5" rx="1" stroke="currentColor" stroke-width="1.5" />
  <path d="M4 10.5v5.75c0 .55.45 1 1 1h10c.55 0 1-.45 1-1V10.5M10 7v10.25" stroke="currentColor" stroke-width="1.5" />
  <path
    d="M10 7c-1.2-2.6-3.6-3.9-4.8-2.7-.9.9-.2 2.7 2.1 2.7H10Zm0 0c1.2-2.6 3.6-3.9 4.8-2.7.9.9.2 2.7-2.1 2.7H10Z"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linejoin="round"
  />
</svg>
