<script>
  // Liveticker: Kopf mit Pulspunkt und Thema, Schalter "Automatisch", Einträge als Zeitleiste (neueste oben,
  // frisch eingetroffene mit Neu-Marke und Einblendung). Zeigt zuerst fünf Einträge, die Taste klappt alle auf.
  import { slide } from 'svelte/transition';
  import { LiveDot, Badge, Switch, Button } from '@designkatalog/mirage';
  import { ticker } from '../lib/ticker.svelte.js';

  const SHORT = 5;
  let all = $state(false);

  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shown = $derived(all ? ticker.entries : ticker.entries.slice(0, SHORT));
  const latest = $derived(ticker.entries[0]?.time ?? '');
</script>

<section data-el="mirage/news-live-ticker" class="rounded-2xl bg-gray-100 p-5 dark:bg-mirage" aria-labelledby="ticker-titel">
  <header class="flex flex-wrap items-start justify-between gap-3">
    <div class="grow basis-0">
      <h2 id="ticker-titel" class="flex items-center gap-2.5 text-lg font-semibold text-gray-900 dark:text-white">
        <LiveDot label="Live" />Liveticker
      </h2>
      <p class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Sturmtief an der Küste</p>
    </div>
    <Switch bind:checked={ticker.auto} label="Automatisch" size="sm" labelPosition="start" class="mt-1 shrink-0" />
  </header>

  <ol class="mt-5 border-l-2 border-gray-200 dark:border-white/10" aria-live="polite" aria-label="Einträge, neueste zuerst">
    {#each shown as entry (entry.id)}
      <li class="relative -ml-px pb-4 pl-5 last:pb-0" in:slide={{ duration: reduce ? 0 : 350 }}>
        <span
          class={['absolute top-1.5 -left-[5px] size-2 rounded-full ring-4 ring-gray-100 dark:ring-mirage', entry.fresh ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-600']}
          aria-hidden="true"
        ></span>
        <div class="flex items-center gap-2">
          <time class="text-sm font-semibold text-gray-900 tabular-nums dark:text-white">{entry.time}</time>
          {#if entry.fresh}<Badge variant="new">Neu</Badge>{/if}
        </div>
        <p class="mt-0.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">{entry.text}</p>
      </li>
    {/each}
  </ol>

  <footer class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
    <span>Stand {latest} Uhr · {ticker.pending ? (ticker.auto ? 'aktualisiert sich' : 'angehalten') : 'keine neuen Einträge'}</span>
    {#if ticker.entries.length > SHORT}
      <Button variant="ghost" size="sm" class="min-h-11 lg:min-h-0" onclick={() => (all = !all)} iconRight={all ? 'chevron-up' : 'chevron-down'}>
        {all ? 'Weniger' : `Alle ${ticker.entries.length}`}
      </Button>
    {/if}
  </footer>
</section>
