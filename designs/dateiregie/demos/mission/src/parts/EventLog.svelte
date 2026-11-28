<script>
  // dateiregie/mission-log - Protokoll: Missionszeit in Chakra Petch, Stufe als Schildchen mit Symbol und Meldung,
  // neueste Einträge oben. Breit als Tabelle der Bibliothek (Zeit sortierbar), am Telefon (compact) als Zeilen:
  // oben Zeit und Stufe, darunter die Meldung, die sauber umbricht.
  import { DataTable, Badge, EmptyState } from '@designkatalog/dateiregie';
  import { formatMet } from '@designkatalog/demo-content';
  import { LEVELS } from '../data.js';

  /** @type {{ entries: { id: string, met: number, level: string, text: string }[], compact?: boolean, caption?: string, empty?: string }} */
  let { entries, compact = false, caption = 'Logbuch', empty = 'Filter oder Suche lockern.' } = $props();

  const columns = [
    { key: 'met', label: 'Missionszeit', kind: 'zeit', width: 'zeit', sortable: true },
    { key: 'level', label: 'Stufe', width: 'art' },
    { key: 'text', label: 'Meldung' },
  ];
  let sort = $state({ key: 'met', dir: /** @type {'asc' | 'desc'} */ ('desc') });
</script>

<div data-el="dateiregie/mission-log" class="min-w-0">
  {#if !entries.length}
    <EmptyState icon="list-ul" tone="leise" title="Keine passenden Einträge">{empty}</EmptyState>
  {:else if compact}
    <ul class="m-0 grid list-none p-0">
      {#each entries as e (e.id)}
        {@const l = LEVELS[e.level]}
        <li class="grid gap-1 px-3 py-2 [&+&]:border-t [&+&]:border-dr-rand">
          <div class="flex flex-wrap items-center gap-2">
            <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatMet(e.met)}</span>
            <Badge tone={l.tone} icon={l.icon}>{l.label}</Badge>
          </div>
          <p class="text-dr-klein dr-umbruch">{e.text}</p>
        </li>
      {/each}
    </ul>
  {:else}
    <DataTable {columns} rows={entries} {caption} framed={false} bind:sort>
      {#snippet cell(row, column)}
        {#if column.key === 'met'}{formatMet(row.met)}
        {:else if column.key === 'level'}<Badge tone={LEVELS[row.level].tone} icon={LEVELS[row.level].icon}>{LEVELS[row.level].label}</Badge>
        {:else}{row.text}{/if}
      {/snippet}
    </DataTable>
  {/if}
</div>
