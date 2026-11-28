<script>
  // dateiregie/gaming-leaderboard - Rangliste: ab Tablet eine Tabelle mit Platz, Name mit Avatar, Punkten und
  // Veränderung als Schildchen (aufwärts gut mit Pfeil, abwärts Gefahr, gleich neutral); die eigene Zeile ist die
  // gewählte Zeile mit dem Schildchen "Du". Am Telefon Zeilen mit Platz, Name, Punkten und Veränderung. compact zeigt
  // die ersten fünf Plätze.
  import { Avatar, Badge, DataTable } from '@designkatalog/dateiregie';
  import { formatScore, initialsOf, leaderboard } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';

  /** @type {{ period?: string, compact?: boolean, class?: string }} */
  let { period = 'woche', compact = false, class: className = '' } = $props();

  const rows = $derived(leaderboard(period).slice(0, compact ? 5 : undefined));
  const me = $derived(rows.filter((r) => r.me).map((r) => r.id));
  const columns = [
    { key: 'rank', label: 'Platz', width: 'wahl' },
    { key: 'name', label: 'Name', kind: /** @type {const} */ ('name') },
    { key: 'score', label: 'Punkte', kind: /** @type {const} */ ('zahl'), width: 'zahl' },
    { key: 'delta', label: 'Veränderung', width: '8rem' },
  ];
</script>

{#snippet delta(/** @type {number} */ d)}
  {#if d > 0}<Badge tone="gut" icon="arrow-up">{d} {d === 1 ? 'Platz' : 'Plätze'}</Badge>
  {:else if d < 0}<Badge tone="gefahr" icon="arrow-down">{-d} {d === -1 ? 'Platz' : 'Plätze'}</Badge>
  {:else}<Badge tone="neutral" icon="equals">gleich</Badge>{/if}
{/snippet}

{#snippet who(/** @type {{ name: string, me: boolean }} */ row)}
  <span class="flex min-w-0 items-center gap-2">
    <Avatar initials={initialsOf(row.name)} label={row.name} size="sm" tone={row.me ? 'akzent' : 'neutral'} />
    <span class="min-w-0 truncate">{row.name}</span>
    {#if row.me}<Badge tone="akzent">Du</Badge>{/if}
  </span>
{/snippet}

<div data-el="dateiregie/gaming-leaderboard" class={['min-w-0', className]}>
  {#if layout.mode === 'phone'}
    <ol class="m-0 list-none p-0">
      {#each rows as row (row.id)}
        <li class={['grid min-h-dr-h3 grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-2 px-2 py-1.5 [&+&]:border-t [&+&]:border-dr-rand', row.me && 'bg-dr-akzent-weich']}>
          <span class="dr-zahl text-center font-semibold text-dr-text-2">{row.rank}</span>
          <span class="grid min-w-0 gap-0.5">
            {@render who(row)}
            <span class="dr-zahl text-dr-marke text-dr-text-2">{formatScore(row.score)} Punkte</span>
          </span>
          {@render delta(row.delta)}
        </li>
      {/each}
    </ol>
  {:else}
    <DataTable {columns} {rows} caption="Rangliste" selected={me} framed={false}>
      {#snippet cell(row, column)}
        {#if column.key === 'rank'}<span class="dr-zahl font-semibold">{row.rank}</span>
        {:else if column.key === 'name'}{@render who(row)}
        {:else if column.key === 'score'}<span class="dr-zahl">{formatScore(row.score)}</span>
        {:else}{@render delta(row.delta)}{/if}
      {/snippet}
    </DataTable>
  {/if}
</div>
