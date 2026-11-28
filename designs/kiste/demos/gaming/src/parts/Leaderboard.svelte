<script>
  // kiste/gaming-leaderboard - Rangliste als Tabelle der Vorlage: Platz in Mono, Name, Punkte in Tabellenziffern mit
  // Tausenderpunkt und die Bewegung seit gestern als Zustandsmarke (aufgestiegen Moos, abgestiegen Ochsenblut, gleich
  // neutral). Die eigene Zeile ist gewählt (Tintenfläche). dense für die Seitenspalte: dichter, die Bewegung als Pfeil
  // hinter dem Namen; Namen brechen nie um.
  import { Badge, Icon, Table } from '@designkatalog/kiste';
  import { leaderboard, player } from '../data.js';

  /** @type {{ dense?: boolean, caption?: string, class?: string }} */
  let { dense = false, caption = 'Glasmeer, Woche 48', class: className = '' } = $props();

  const columns = $derived([
    { key: 'rank', label: 'Platz', width: '4rem' },
    { key: 'name', label: 'Name', nowrap: true },
    { key: 'score', label: 'Punkte', numeric: true, nowrap: true },
    ...(dense ? [] : [{ key: 'delta', label: 'Seit gestern', width: '8rem' }]),
  ]);
  const rows = leaderboard.map((r) => ({ ...r, id: r.name }));
  const own = [player.name];
</script>

<div data-el="kiste/gaming-leaderboard" class={['min-w-0', className]}>
  <Table {columns} {rows} {caption} {dense} selected={own} hover>
    {#snippet cell(row, col)}
      {#if col.key === 'rank'}
        <span class="font-ki-code font-semibold ki-zahl">{String(row.rank).padStart(2, '0')}</span>
      {:else if col.key === 'score'}
        {row.score.toLocaleString('de-DE')}
      {:else if col.key === 'delta'}
        {#if row.delta > 0}
          <Badge tone="gut" icon="arrow-up" label="{row.delta} hoch" />
        {:else if row.delta < 0}
          <Badge tone="gefahr" icon="arrow-down" label="{-row.delta} runter" />
        {:else}
          <Badge tone="neutral" icon="equals" label="gleich" />
        {/if}
      {:else}
        <span class={['inline-flex items-center gap-1.5', row.name === player.name && 'font-semibold']}>
          {row.name}{row.name === player.name ? ' (du)' : ''}
          {#if dense && row.delta}<Icon name={row.delta > 0 ? 'arrow-up' : 'arrow-down'} label={row.delta > 0 ? `${row.delta} Plätze hoch` : `${-row.delta} Plätze runter`} class="text-ki-icon-klein" />{/if}
        </span>
      {/if}
    {/snippet}
  </Table>
</div>
