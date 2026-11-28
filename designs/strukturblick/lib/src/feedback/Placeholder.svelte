<script>
  // strukturblick/placeholder - Platzhalter (Abschnitt 4, ergänzt): Balken in Zeilenhöhe als Mulde, Breiten 40 bis 90 %,
  // 45 % Deckkraft. Ohne Pulsieren; pulse lässt die Deckkraft nur bei erlaubter Bewegung leicht atmen (0,35 bis 0,55).
  // lines Zeilen in der Ansichtsform (Baum, Tabelle), card als Kachel mit Kopf und Zeilen. Vorlesertext label.
  /** @type {{ lines?: number, variant?: 'rows' | 'card', pulse?: boolean, label?: string, class?: string }} */
  let { lines = 4, variant = 'rows', pulse = false, label = 'Inhalt wird geladen', class: className = '' } = $props();

  const widths = ['w-[90%]', 'w-[60%]', 'w-[75%]', 'w-[40%]', 'w-[85%]', 'w-[55%]', 'w-[70%]', 'w-[45%]'];
  const bar = $derived(['block h-[calc(var(--sb-zeile)-0.75rem)] bg-sb-mulde opacity-45 sb-mulde', pulse && 'motion-safe:animate-[sb-atmen_1.4s_ease-in-out_infinite]']);
</script>

<div data-el="strukturblick/placeholder" role="status" aria-label={label} aria-busy="true" class={[variant === 'card' ? 'bg-sb-panel p-3 sb-erhaben' : '', className]}>
  {#if variant === 'card'}
    <span class={[bar, 'mb-3 w-[35%]']}></span>
  {/if}
  <span class="flex flex-col gap-1.5">
    {#each { length: lines } as _, i (i)}<span class={[bar, widths[i % widths.length]]}></span>{/each}
  </span>
</div>

<style>
  @keyframes -global-sb-atmen {
    0%,
    100% {
      opacity: 0.35;
    }
    50% {
      opacity: 0.55;
    }
  }
</style>
