<script>
  // Erfolge: erreicht (Pokal im Farbton der Seltenheit) und gesperrt (Schloss, gedämpft), Seltenheit in Worten
  // und als Anteil der Spielenden mit feinem Balken. Optional Filter (Alle, Erreicht, Gesperrt) und Spielname.
  import { Icon, Segmented } from '@designkatalog/mirage';
  import { gameById, rarityLabel } from '../data.js';

  /**
   * @type {{
   *   items: Array<{ id: string, game: string, title: string, text: string, rarity: number, done: boolean }>,
   *   title?: string,
   *   filterable?: boolean,
   *   showGame?: boolean,
   *   class?: string,
   *   footer?: import('svelte').Snippet
   * }}
   */
  let { items, title = 'Erfolge', filterable = false, showGame = false, class: className = '', footer } = $props();

  const filters = [
    { value: 'alle', label: 'Alle' },
    { value: 'erreicht', label: 'Erreicht' },
    { value: 'gesperrt', label: 'Gesperrt' },
  ];
  let filter = $state('alle');
  const done = $derived(items.filter((a) => a.done).length);
  const shown = $derived(
    items
      .filter((a) => filter === 'alle' || (filter === 'erreicht' ? a.done : !a.done))
      .sort((a, b) => Number(b.done) - Number(a.done) || a.rarity - b.rarity),
  );

  // Pokal-Kachel je Seltenheit (feste Klassen)
  const trophies = {
    gold: 'bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 ring-amber-300 dark:from-amber-400/30 dark:to-amber-500/10 dark:text-amber-300 dark:ring-amber-400/30',
    violet: 'bg-gradient-to-br from-violet-200 to-violet-300 text-violet-800 ring-violet-300 dark:from-violet-500/30 dark:to-violet-500/10 dark:text-violet-300 dark:ring-violet-400/30',
    cyan: 'bg-gradient-to-br from-cyan-100 to-cyan-200 text-cyan-800 ring-cyan-200 dark:from-cyan-500/25 dark:to-cyan-500/5 dark:text-cyan-300 dark:ring-cyan-400/25',
    gray: 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 ring-gray-200 dark:from-white/15 dark:to-white/5 dark:text-gray-300 dark:ring-white/15',
  };
  const pills = {
    gold: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    violet: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    cyan: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
    gray: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  };
  const uid = $props.id();
</script>

<section
  data-el="mirage/gaming-achievements"
  aria-labelledby="{uid}-title"
  class={['rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 sm:p-6 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 id="{uid}-title" class="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
      <p class="text-sm text-gray-500 tabular-nums dark:text-gray-400">{done} von {items.length} erreicht</p>
    </div>
    {#if filterable}
      <Segmented options={filters} bind:value={filter} label="Erfolge filtern" class="bg-white/70! *:min-h-11 *:px-3.5! sm:*:min-h-9 dark:bg-slate-950/30!" />
    {/if}
  </div>

  <ul class="mt-4 grid grid-cols-1 gap-2">
    {#each shown as item (item.id)}
      {@const rarity = rarityLabel(item.rarity)}
      <li class={['flex items-center gap-3 rounded-xl bg-white/50 p-3 sm:gap-4 dark:bg-slate-950/30', !item.done && 'opacity-80']}>
        <span
          class={[
            'grid size-11 shrink-0 place-items-center rounded-xl ring-1',
            item.done ? trophies[rarity.tone] : 'bg-gray-200/70 text-gray-400 ring-gray-200 dark:bg-white/5 dark:text-gray-500 dark:ring-white/10',
          ]}
        >
          <Icon name={item.done ? 'trophy' : 'lock'} class="text-[0.95rem]" />
        </span>
        <div class="min-w-0 grow">
          <p class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span class={['min-w-0 font-medium wrap-anywhere', item.done ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-zinc-400']}>{item.title}</span>
            {#if showGame}<span class="text-xs text-gray-500 dark:text-gray-400">{gameById(item.game).title}</span>{/if}
          </p>
          <p class="truncate text-sm text-gray-500 dark:text-gray-400">{item.text}</p>
          <div class="mt-2 flex items-center gap-2">
            <span class="h-1 w-full max-w-40 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800" aria-hidden="true">
              <span class="block h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" style:width="{Math.max(3, item.rarity)}%"></span>
            </span>
            <span class="shrink-0 text-xs text-gray-500 tabular-nums dark:text-gray-400">{item.rarity.toLocaleString('de-DE')} %</span>
          </div>
        </div>
        <span class={['hidden shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium 2xs:inline-flex', pills[rarity.tone]]}>{rarity.text}</span>
        <span class="sr-only">{item.done ? 'Erreicht' : 'Gesperrt'}, {item.rarity.toLocaleString('de-DE')} Prozent der Spielenden haben ihn</span>
      </li>
    {:else}
      <li class="rounded-xl bg-white/50 p-6 text-center text-sm text-gray-500 dark:bg-slate-950/30 dark:text-gray-400">In dieser Auswahl gibt es keinen Erfolg.</li>
    {/each}
  </ul>
  {#if footer}<div class="mt-4">{@render footer()}</div>{/if}
</section>
