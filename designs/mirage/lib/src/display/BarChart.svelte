<script>
  // mirage/bar-chart - Balkendiagramm (C21) in einer Karte gray-100 (dunkel mirage). Zeile: Bezeichnung 128 px, Spur 32 px
  // hoch, Balken als Verlauf (hervorgehoben smaragd, sonst grau), Wert rechts im Balken.
  // Beim ersten Sichtbarwerden wachsen die Balken von links (scaleX 0 bis 1, 1 s, Rückfederung, Staffel 0.15 s),
  // die Werte blenden ab 0.5 s ein (0.5 s, Staffel 0.15 s). Bei reduzierter Bewegung sofort im Endzustand.
  import { onMount } from 'svelte';

  /**
   * @type {{
   *   title?: string,
   *   caption?: string,
   *   rows: Array<{ label: string, value: number, display?: string, highlight?: boolean }>,
   *   class?: string
   * }}
   */
  let { title = '', caption = '', rows, class: className = '' } = $props();

  let root = $state();
  let shown = $state(false);

  onMount(() => {
    if (typeof IntersectionObserver === 'undefined') {
      shown = true;
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        shown = true;
        observer.disconnect();
      }
    });
    observer.observe(root);
    return () => observer.disconnect();
  });

  const width = (value) => `${Math.max(0, Math.min(100, value))}%`;
</script>

<figure bind:this={root} data-el="mirage/bar-chart" class={['rounded-2xl bg-gray-100 p-8 dark:bg-mirage', className]}>
  {#if title}<figcaption class="mb-6"><div class="text-lg font-semibold">{title}</div>{#if caption}<div class="mt-1 text-sm text-gray-600 dark:text-zinc-400">{caption}</div>{/if}</figcaption>{/if}
  <div class="space-y-3">
    {#each rows as row, i (row.label)}
      <div class="flex items-center gap-4">
        <div class={['w-32 shrink-0 text-sm font-medium', row.highlight ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-300']}>{row.label}</div>
        <div class="relative h-8 flex-1 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800" role="img" aria-label={`${row.label}: ${row.display ?? row.value + ' %'}`}>
          <div
            class={[
              'bar absolute inset-y-0 left-0 origin-left rounded-lg bg-gradient-to-r',
              row.highlight ? 'from-emerald-500 to-emerald-400' : 'from-gray-400 to-gray-300 dark:from-gray-600 dark:to-gray-500',
              shown ? 'scale-x-100' : 'scale-x-0',
            ]}
            style:width={width(row.value)}
            style:transition-delay="{i * 150}ms"
          ></div>
          <div
            class={['value absolute inset-y-0 right-3 flex items-center text-sm font-semibold', shown ? 'opacity-100' : 'opacity-0']}
            style:transition-delay="{500 + i * 150}ms"
          >
            {row.display ?? `${row.value} %`}
          </div>
        </div>
      </div>
    {/each}
  </div>
</figure>

<style>
  .bar {
    transition: scale 1s cubic-bezier(0.33, 1.53, 0.69, 0.99);
  }
  .value {
    transition: opacity 0.5s cubic-bezier(0, 0, 0.58, 1);
  }
  @media (prefers-reduced-motion: reduce) {
    .bar,
    .value {
      transition: none;
    }
  }
</style>
