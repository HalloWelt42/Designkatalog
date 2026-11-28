<script>
  // Rangliste: Tabelle mit Platz, Spieler mit Avatar, Punkten in Mono und Auf- oder Abstieg als Marke. Der eigene
  // Eintrag ist gewählt (Creme). Zeitraum über die Segmentwahl; compact zeigt die ersten fünf ohne Wahl.
  import { Table, Avatar, Badge, Segmented, Icon } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { leaderboard, PERIODS, formatScore } from '../data.js';

  /** @type {{ compact?: boolean, period?: 'woche' | 'monat' | 'gesamt' }} */
  let { compact = false, period = $bindable('woche') } = $props();

  const rows = $derived(leaderboard(period).slice(0, compact ? 5 : undefined));
  const mine = $derived(rows.findIndex((r) => r.me));
  const periodLabel = $derived(PERIODS.find((p) => p.value === period)?.label);

  const columns = [
    { key: 'rank', label: 'Platz', kind: 'number' },
    { key: 'name', label: 'Spieler' },
    { key: 'score', label: 'Punkte', kind: 'number' },
    { key: 'delta', label: 'Trend', align: 'right' },
  ];
</script>

<div data-el="strukturblick/gaming-leaderboard" class="flex min-w-0 flex-col gap-3">
  {#if !compact}
    <div class="flex flex-wrap items-center gap-2">
      <Segmented options={PERIODS} bind:value={period} label="Zeitraum" size={layout.size} />
      <span class="text-sb-klein text-sb-text-3">Punkte aus allen Spielen, {periodLabel}</span>
    </div>
  {/if}
  <Table {columns} {rows} selected={mine} caption="Rangliste {periodLabel}">
    {#snippet cell(value, col, row)}
      {#if col.key === 'rank'}
        <span class={['inline-flex items-center gap-1', row.rank <= 3 && 'font-semibold text-sb-zweit']}>
          {#if row.rank <= 3}<Icon name="medal" />{/if}{value}
        </span>
      {:else if col.key === 'name'}
        <span class="flex min-w-0 items-center gap-2">
          <Avatar label={value} size="sm" />
          <span class={['truncate', row.me && 'font-semibold']}>{value}</span>
          {#if row.me}<Badge tone="second" font="sans">du</Badge>{/if}
        </span>
      {:else if col.key === 'score'}
        {formatScore(value)}
      {:else if col.key === 'delta'}
        {#if value > 0}
          <Badge tone="good" icon="arrow-up" font="mono" title="{value} Plätze gestiegen">{value}</Badge>
        {:else if value < 0}
          <Badge tone="error" icon="arrow-down" font="mono" title="{-value} Plätze gefallen">{-value}</Badge>
        {:else}
          <Badge tone="null" font="mono" title="unverändert">0</Badge>
        {/if}
      {/if}
    {/snippet}
  </Table>
</div>
