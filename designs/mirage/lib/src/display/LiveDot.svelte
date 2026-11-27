<script>
  // mirage/live-dot - Lebend-Punkt: 8 px Punkt emerald-500 mit pulsierendem Ring (animate-ping, emerald-400 75 %).
  // Bei reduzierter Bewegung steht der Ring still.
  /** @type {{ label?: string, class?: string }} */
  let { label = '', class: className = '' } = $props();
</script>

<span data-el="mirage/live-dot" class={['relative flex size-2 shrink-0', className]} role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : 'true'}>
  <span class="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"></span>
  <span class="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
</span>
