<script>
  // strukturblick/progress-bar - Ladebalken (Vorgabe H6, Startanzeige der App): 8 px Mulde mit Füllung in der
  // Akzentfläche. Bestimmt (value 0 bis 100) gleitet die Breite in 0,3 s; ohne value läuft ein 30 % breites Stück hin
  // und her (1,4 s). Bei reduzierter Bewegung steht der Balken voll mit 40 % Deckkraft. label und Schritttext darüber.
  /** @type {{ value?: number | null, label?: string, step?: string, class?: string }} */
  let { value = null, label = 'Fortschritt', step, class: className = '' } = $props();

  const known = $derived(typeof value === 'number');
</script>

<div data-el="strukturblick/progress-bar" class={['min-w-0', className]}>
  {#if step}<p class="m-0 mb-2 text-sb-klein text-sb-text-2">{step}</p>{/if}
  <div
    role="progressbar"
    aria-label={label}
    aria-valuenow={known ? value : undefined}
    aria-valuemin="0"
    aria-valuemax="100"
    class="h-2 overflow-hidden bg-sb-mulde sb-mulde"
  >
    {#if known}
      <span class="block h-full bg-sb-akzent-flaeche transition-[width] duration-300 ease-out motion-reduce:transition-none" style:width={`${Math.max(0, Math.min(100, value))}%`}></span>
    {:else}
      <span class="block h-full w-[30%] animate-sb-laufen bg-sb-akzent-flaeche motion-reduce:w-full motion-reduce:opacity-40"></span>
    {/if}
  </div>
</div>
