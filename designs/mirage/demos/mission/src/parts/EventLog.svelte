<script>
  // Ereignisprotokoll: neueste Meldung oben mit Missionszeit, Stufe als Symbol und Farbe. Neue Einträge gleiten
  // herein (bei reduzierter Bewegung ohne Übergang). Filter nach Stufe; Anhalten friert die Liste ein und
  // zählt, was inzwischen dazugekommen ist. filter: nur Einträge, deren Text das Wort enthält (Detailansicht).
  import { fly } from 'svelte/transition';
  import { Button, Icon, Segmented } from '@designkatalog/mirage';
  import { missionState } from '../lib/mission.svelte.js';
  import { motion } from '../lib/theme.svelte.js';
  import { formatMet, levelText } from '../data.js';
  import { LOG_ICON, LOG_TEXT } from '../lib/status.js';

  /** @type {{ id?: string, title?: string, match?: string, compact?: boolean, class?: string }} */
  let { id = 'protokoll', title = 'Ereignisprotokoll', match = '', compact = false, class: className = '' } = $props();

  const filters = [
    { value: 'alle', label: 'Alle' },
    { value: 'warn', label: 'Warnungen' },
    { value: 'ok', label: 'Erledigt' },
  ];
  let level = $state('alle');
  let paused = $state(false);
  let frozen = $state(/** @type {typeof missionState.log} */ ([]));

  const relevant = (entry) => !match || entry.text.toLocaleLowerCase('de').includes(match.toLocaleLowerCase('de'));
  const source = $derived((paused ? frozen : missionState.log).filter(relevant));
  // neu seit dem Anhalten: alles im Live-Protokoll vor dem obersten eingefrorenen Eintrag
  const fresh = $derived.by(() => {
    if (!paused) return 0;
    const live = missionState.log.filter(relevant);
    const top = live.findIndex((entry) => entry.id === source[0]?.id);
    return top === -1 ? live.length : top;
  });
  const shown = $derived(
    source.filter((entry) => level === 'alle' || (level === 'warn' ? entry.level === 'warn' || entry.level === 'crit' : entry.level === level)),
  );

  function togglePause() {
    if (!paused) frozen = missionState.log;
    paused = !paused;
  }
  const uid = $props.id();
</script>

<section
  data-el="mirage/mission-event-log"
  {id}
  aria-labelledby="{uid}-title"
  class={['flex min-h-0 scroll-mt-24 flex-col rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
    <h2 id="{uid}-title" class="font-semibold text-gray-900 dark:text-white">{title}</h2>
    <Button variant="soft" size="sm" shape="pill" icon={paused ? 'play' : 'pause'} onclick={togglePause} class="min-h-11 sm:min-h-9" aria-pressed={paused}>
      {paused ? 'Live' : 'Anhalten'}
    </Button>
  </div>
  {#if !compact}
    <div class="px-5 pt-3">
      <Segmented options={filters} bind:value={level} label="Protokoll filtern" class="flex! w-full bg-white/60! *:min-h-11 *:grow *:px-2! sm:*:min-h-9 dark:bg-slate-950/40!" />
    </div>
  {/if}

  {#if paused && fresh > 0}
    <div class="px-5 pt-3">
      <button
        type="button"
        onclick={togglePause}
        class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-50 text-sm font-medium text-cyan-800 ring-1 ring-cyan-200 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-400/20 dark:hover:bg-cyan-500/20"
      >
        <Icon name="arrow-up" class="text-[0.7rem]" />
        {fresh} {fresh === 1 ? 'neue Meldung' : 'neue Meldungen'} anzeigen
      </button>
    </div>
  {/if}

  <ol class="mt-3 min-h-0 grow overflow-y-auto overscroll-contain px-3 pb-3" aria-live={paused ? 'off' : 'polite'} aria-relevant="additions">
    {#each shown as entry (entry.id)}
      <li class="flex gap-3 rounded-xl px-2 py-2.5 odd:bg-white/50 dark:odd:bg-slate-950/30" in:fly={{ y: -8, duration: motion.reduced ? 0 : 300 }}>
        <Icon name={LOG_ICON[entry.level]} class={['mt-0.5 w-4 shrink-0 text-center text-[0.85rem]', LOG_TEXT[entry.level]]} label={levelText[entry.level]} />
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-gray-500 tabular-nums dark:text-gray-400">{formatMet(entry.met)}</p>
          <p class="text-sm text-pretty text-gray-800 dark:text-zinc-300">{entry.text}</p>
        </div>
      </li>
    {:else}
      <li class="px-2 py-6 text-center text-sm text-gray-500 dark:text-gray-400">Keine Meldung in dieser Auswahl.</li>
    {/each}
  </ol>
</section>
