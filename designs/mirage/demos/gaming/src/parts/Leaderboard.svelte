<script>
  // Rangliste: Platz (die ersten drei als Medaille), Avatar, Name, Punkte und Auf- oder Abstieg seit der
  // letzten Wertung. Der eigene Eintrag ist hervorgehoben. Zeitraum über die Segmentwahl. Reicht die Zeile nicht
  // (große Schrift), rücken Punkte und Wertung gemeinsam rechtsbündig in eine zweite Zeile.
  import { Avatar, Icon, Segmented } from '@designkatalog/mirage';
  import { periods, leaderboard, leaderboardFor, accountByHandle, formatScore, toneFor, player } from '../data.js';

  /** @type {{ gameId?: string, title?: string, id?: string, class?: string }} */
  let { gameId = '', title = 'Rangliste', id = 'rangliste', class: className = '' } = $props();

  let period = $state('woche');
  const entries = $derived(gameId ? leaderboardFor(gameId, period) : leaderboard(period));
  const medals = {
    1: 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 ring-amber-400/50',
    2: 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900 ring-slate-300/50',
    3: 'bg-gradient-to-br from-orange-300 to-orange-500 text-orange-950 ring-orange-400/50',
  };
  const uid = $props.id();
</script>

<section
  data-el="mirage/gaming-leaderboard"
  {id}
  aria-labelledby="{uid}-title"
  class={['scroll-mt-24 rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 sm:p-6 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <h2 id="{uid}-title" class="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
    <Segmented options={periods} bind:value={period} label="Zeitraum der Rangliste" class="bg-white/70! *:min-h-11 *:px-3.5! sm:*:min-h-9 dark:bg-slate-950/30!" />
  </div>

  <ol class="mt-4 flex flex-col gap-1.5">
    {#each entries as entry (entry.name)}
      {@const account = accountByHandle(entry.name)}
      {@const self = entry.name === player.name}
      <li
        class={[
          'flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-3 py-2.5',
          self ? 'bg-violet-100/80 ring-1 ring-violet-300/60 dark:bg-violet-500/10 dark:ring-violet-400/30' : 'bg-white/50 dark:bg-slate-950/30',
        ]}
        aria-current={self ? 'true' : undefined}
      >
        {#if medals[entry.rank]}
          <span class={['grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ring-2', medals[entry.rank]]}>{entry.rank}</span>
        {:else}
          <span class="grid size-7 shrink-0 place-items-center text-sm font-semibold text-gray-500 tabular-nums dark:text-gray-400">{entry.rank}</span>
        {/if}
        <Avatar name={account.name} size="xs" tone={toneFor(entry.name)} />
        <span class="min-w-0 grow basis-0">
          <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{entry.name}{#if self}<span class="ml-1.5 text-xs font-normal text-violet-700 dark:text-violet-300">du</span>{/if}</span>
        </span>
        <span class="ml-auto flex items-center gap-3">
          <span class="text-sm font-semibold text-gray-900 tabular-nums dark:text-white">{formatScore(entry.score)}</span>
          <span class="w-11 shrink-0 text-right text-xs font-medium tabular-nums">
            {#if entry.delta > 0}
              <span class="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400" title="{entry.delta} Plätze aufgestiegen">
                <Icon name="arrow-up" class="text-[0.65rem]" />{entry.delta}<span class="sr-only"> Plätze aufgestiegen</span>
              </span>
            {:else if entry.delta < 0}
              <span class="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400" title="{-entry.delta} Plätze abgestiegen">
                <Icon name="arrow-down" class="text-[0.65rem]" />{-entry.delta}<span class="sr-only"> Plätze abgestiegen</span>
              </span>
            {:else}
              <span class="inline-flex items-center gap-1 text-gray-400 dark:text-gray-500" title="Platz gehalten">
                <Icon name="minus" class="text-[0.65rem]" /><span class="sr-only">Platz gehalten</span>
              </span>
            {/if}
          </span>
        </span>
      </li>
    {/each}
  </ol>
</section>
