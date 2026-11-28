<script>
  // mirage/pricing-countdown - Countdown bis zu einer Frist (Vorgabe E9, 3.8): Überzeile in Bernstein, vier
  // Spalten Tage, Stunden, Minuten, Sekunden mit gleich breiten Ziffern, zählt jede Sekunde ohne Übergang.
  // Nach Ablauf verschwindet der Block und meldet das über expired (bindbar) bzw. onexpire.
  // inset: hell durchscheinend für den Einsatz in einer Preiskarte, sonst eigene Fläche (gray-100 / mirage).
  import { onDestroy } from 'svelte';

  /**
   * @type {{
   *   deadline: Date | number | string,
   *   label?: string,
   *   inset?: boolean,
   *   expired?: boolean,
   *   onexpire?: () => void,
   *   class?: string
   * }}
   */
  let { deadline, label = 'Preis gilt noch', inset = false, expired = $bindable(false), onexpire, class: className = '' } = $props();

  const target = $derived(new Date(deadline).getTime());
  let now = $state(Date.now());
  const timer = setInterval(() => (now = Date.now()), 1000);
  onDestroy(() => clearInterval(timer));

  const left = $derived(Math.max(0, target - now));
  const parts = $derived([
    { value: Math.floor(left / 86400000), unit: 'Tage' },
    { value: Math.floor((left % 86400000) / 3600000), unit: 'Stunden' },
    { value: Math.floor((left % 3600000) / 60000), unit: 'Minuten' },
    { value: Math.floor((left % 60000) / 1000), unit: 'Sekunden' },
  ]);

  $effect(() => {
    const over = left <= 0;
    if (over && !expired) {
      expired = true;
      clearInterval(timer);
      onexpire?.();
    }
  });
</script>

{#if left > 0}
  <div
    data-el="mirage/pricing-countdown"
    role="timer"
    class={['rounded-xl p-4', inset ? 'bg-white/60 dark:bg-white/5' : 'mx-auto w-full max-w-sm bg-gray-100 dark:bg-mirage', className]}
  >
    <p class="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">{label}</p>
    <!-- bei großer Schrift zwei Spalten, damit "Sekunden" in die Zelle passt -->
    <div class="mt-2 grid grid-cols-4 gap-2 text-center schrift-gross:grid-cols-2">
      {#each parts as part (part.unit)}
        <div>
          <span class="block text-2xl font-bold text-gray-900 tabular-nums dark:text-white">{part.value}</span>
          <span class="text-xs text-gray-500 dark:text-gray-400">{part.unit}</span>
        </div>
      {/each}
    </div>
  </div>
{/if}
