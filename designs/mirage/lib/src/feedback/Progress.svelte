<script>
  // mirage/progress - Fortschrittsbalken im Stil des Balkendiagramms (C21): Spur gray-200 (dunkel gray-800), Balken als
  // Verlauf (smaragd, violett oder grau), Breite gleitet 300 ms. Größen sm 6 px, md 8 px, lg 32 px mit Wert im Balken.
  // mirage/progress-indeterminate - ohne Wert: ein Drittel breiter Balken läuft durch (Keyframe flux-shimmer, 1.5 s);
  // bei reduzierter Bewegung pulsiert er stattdessen ruhig.
  /**
   * @type {{
   *   value?: number | null,
   *   max?: number,
   *   tone?: 'emerald' | 'violet' | 'gray',
   *   size?: 'sm' | 'md' | 'lg',
   *   label?: string,
   *   showValue?: boolean,
   *   class?: string
   * }}
   */
  // ariaLabel: Beschriftung nur für Vorleseprogramme, wenn keine sichtbare Beschriftung gewünscht ist
  let { value = null, max = 100, tone = 'emerald', size = 'md', label = '', ariaLabel = '', showValue = false, class: className = '' } = $props();

  const tones = {
    emerald: 'from-emerald-500 to-emerald-400',
    violet: 'from-violet-500 to-fuchsia-500',
    gray: 'from-gray-400 to-gray-300 dark:from-gray-600 dark:to-gray-500',
  };
  const tracks = { sm: 'h-1.5 rounded-full', md: 'h-2 rounded-full', lg: 'h-8 rounded-lg' };
  const bars = { sm: 'rounded-full', md: 'rounded-full', lg: 'rounded-lg' };

  const indeterminate = $derived(value === null || value === undefined);
  const percent = $derived(indeterminate ? 0 : Math.round((Math.max(0, Math.min(max, value)) / max) * 100));
</script>

<div data-el={indeterminate ? 'mirage/progress-indeterminate' : 'mirage/progress'} class={['w-full', className]}>
  {#if label || (showValue && !indeterminate && size !== 'lg')}
    <div class="mb-2 flex items-center justify-between gap-3 text-sm">
      {#if label}<span class="font-medium text-gray-700 dark:text-gray-300">{label}</span>{/if}
      {#if showValue && !indeterminate && size !== 'lg'}<span class="text-gray-500 tabular-nums dark:text-gray-400">{percent} %</span>{/if}
    </div>
  {/if}
  <div
    class={['relative overflow-hidden bg-gray-200 dark:bg-gray-800', tracks[size]]}
    role="progressbar"
    aria-label={label || ariaLabel || 'Fortschritt'}
    aria-valuemin={indeterminate ? undefined : 0}
    aria-valuemax={indeterminate ? undefined : 100}
    aria-valuenow={indeterminate ? undefined : percent}
    aria-busy={indeterminate || undefined}
  >
    {#if indeterminate}
      <div class={['indeterminate absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r', bars[size], tones[tone]]}></div>
    {:else}
      <div class={['absolute inset-y-0 left-0 bg-gradient-to-r transition-[width] duration-300', bars[size], tones[tone]]} style:width="{percent}%"></div>
      {#if size === 'lg' && showValue}
        <div class="absolute inset-y-0 right-3 flex items-center text-sm font-semibold tabular-nums">{percent} %</div>
      {/if}
    {/if}
  </div>
</div>

<style>
  /* flux-shimmer der Vorlage: von links nach rechts durch die Spur */
  @keyframes mirage-progress-run {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(300%);
    }
  }
  @keyframes mirage-progress-calm {
    50% {
      opacity: 0.5;
    }
  }
  .indeterminate {
    animation: mirage-progress-run 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .indeterminate {
      width: 100%;
      animation: mirage-progress-calm 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
  }
</style>
