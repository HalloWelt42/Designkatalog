<script>
  // Systemstatus: Raster aus sechs Systemen mit Symbol, Name und Zustand (Punkt und Wort). Systeme mit
  // zugehörigem Messwert übernehmen dessen Zustand live und führen zu seinem Verlauf.
  import { Icon } from '@designkatalog/mirage';
  import { missionState } from '../lib/mission.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { systems, statusText } from '../data.js';
  import { DOT } from '../lib/status.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const rows = $derived(
    systems.map((s) => {
      const reading = s.metric ? missionState.reading(s.metric) : null;
      return { ...s, status: reading ? reading.status : s.status };
    }),
  );
  const nominal = $derived(rows.filter((r) => r.status === 'ok').length);
  const uid = $props.id();
  const tile = 'flex h-full min-h-16 items-center gap-2.5 rounded-xl bg-white/60 p-2.5 dark:bg-slate-950/40';
</script>

<section
  data-el="mirage/mission-systems"
  aria-labelledby="{uid}-title"
  class={['rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex items-center justify-between gap-3">
    <h2 id="{uid}-title" class="font-semibold text-gray-900 dark:text-white">Systeme</h2>
    <span class="text-xs text-gray-500 tabular-nums dark:text-gray-400">{nominal} von {rows.length} nominal</span>
  </div>
  <ul class="mt-4 grid grid-cols-2 gap-2">
    {#each rows as row (row.name)}
      {#snippet body()}
        <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-gray-100 text-gray-600 ring-1 ring-black/5 dark:bg-cloud/50 dark:text-zinc-300 dark:ring-white/10">
          <Icon name={row.icon} class="text-[0.8rem]" />
        </span>
        <span class="min-w-0">
          <span class="block text-sm font-medium break-words hyphens-auto text-gray-900 dark:text-white">{row.name}</span>
          <span class="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span class={['size-1.5 rounded-full', DOT[row.status]]}></span>{statusText[row.status]}
          </span>
        </span>
      {/snippet}
      <li>
        {#if row.metric}
          <a
            href={href('telemetrie', row.metric)}
            class={[tile, 'transition duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:hover:bg-slate-950/70', row.status !== 'ok' && 'ring-1 ring-amber-400/50']}
          >
            {@render body()}
          </a>
        {:else}
          <div class={tile}>{@render body()}</div>
        {/if}
      </li>
    {/each}
  </ul>
</section>
