<script>
  // strukturblick/mission-log - Protokoll als Tabelle: Missionszeit in Mono, Stufe als Abzeichen, Meldung. Neue
  // Meldungen stehen oben; limit kürzt auf die letzten Einträge.
  import { Table, Badge } from '@designkatalog/strukturblick';
  import { formatMet } from '@designkatalog/demo-content';
  import { levelLabel } from '../data.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ entries: { id: string, met: number, level: string, text: string }[], limit?: number, label?: string }} */
  let { entries, limit, label = 'Protokoll' } = $props();

  const tones = { info: 'accent', warn: 'warn', crit: 'error', ok: 'good' };
  const columns = [
    { key: 'zeit', label: 'Missionszeit', kind: 'mono' },
    { key: 'stufe', label: 'Stufe' },
    { key: 'text', label: 'Meldung' },
  ];
  const rows = $derived((limit ? entries.slice(0, limit) : entries).map((e) => ({ zeit: formatMet(e.met), stufe: e.level, text: e.text })));
</script>

<div data-el="strukturblick/mission-log" class="min-w-0">
  {#if !viewport.wide}
    <ul class="m-0 flex list-none flex-col bg-sb-eingabe p-0 sb-mulde" aria-label={label}>
      {#each rows as r, i (i)}
        <li class="flex flex-col gap-1 px-3 py-2 sb-linie-unten">
          <span class="flex flex-wrap items-center gap-2">
            <span class="font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-2">{r.zeit}</span>
            <Badge tone={tones[r.stufe]} font="sans">{levelLabel[r.stufe]}</Badge>
          </span>
          <span class="text-sb-klein [overflow-wrap:break-word]">{r.text}</span>
        </li>
      {/each}
    </ul>
  {:else}
  <Table {columns} {rows} caption={label}>
    {#snippet cell(value, col)}
      {#if col.key === 'stufe'}<Badge tone={tones[value]} font="sans">{levelLabel[value]}</Badge>{:else}{value}{/if}
    {/snippet}
  </Table>
  {/if}
</div>
