<script>
  // dateiregie/result - Ergebnis (Vorgabe E1): Titelzeile "Ergebnis" mit Satz, Aktionsleiste mit den Kennzahlen
  // Umbenannt (gut) und Nicht umbenannt (Gefahr ab 1, sonst leise) und den Knöpfen (actions, Primärknopf zuletzt),
  // darunter die Liste "Umbenennung, Auftrag 7f3a9c" (Kennung in Chakra Petch) mit Art, Vorher, Jetzt im Ordner und
  // Stand (30 %). Umbenannte Zeilen haben einen stillen Augenknopf "Im Ordner zeigen"; nicht umbenannte Zeilen sind
  // leise und zeigen "Nicht umbenannt" mit der Meldung. undone zeigt den Stand nach dem Zurücknehmen
  // ("Alter Name zurück", "Nicht zurück").
  import FileKindBadge from './FileKindBadge.svelte';
  import StateBadge from './StateBadge.svelte';
  import TitleRow from './TitleRow.svelte';
  import ActionBar from './ActionBar.svelte';
  import ListPanel from './ListPanel.svelte';
  import DataTable from '../content/DataTable.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { endungVon } from './format.js';

  /**
   * @typedef {{ id: string, before: string, now: string, done: boolean, message?: string, art?: import('../foundations/arten.js').Art }} Row
   * @type {{ job: string, rows: Row[], undone?: boolean, onshow?: (id: string) => void, maxHeight?: 'none' | 'sm' | 'md',
   *   class?: string, actions?: import('svelte').Snippet }}
   */
  let { job, rows, undone = false, onshow, maxHeight = 'md', class: className = '', actions } = $props();

  const done = $derived(rows.filter((r) => r.done).length);
  const failed = $derived(rows.length - done);
  const words = $derived(
    undone
      ? { done: 'Alter Name zurück', failed: 'Nicht zurück', text: 'Rückgängig gemacht. So steht es jetzt im Ordner.' }
      : { done: 'Umbenannt', failed: 'Nicht umbenannt', text: 'So steht es jetzt im Ordner.' },
  );
  const off = $derived(rows.filter((r) => !r.done).map((r) => r.id));
  const byId = $derived(new Map(rows.map((r) => [r.id, r])));
  const columns = [
    { key: 'art', label: 'Art', width: 'art' },
    { key: 'before', label: 'Vorher' },
    { key: 'now', label: 'Jetzt im Ordner' },
    { key: 'zeigen', label: 'Im Ordner zeigen', width: 'knopf', hideLabel: true },
    { key: 'stand', label: 'Stand', width: '30%' },
  ];
</script>

{#snippet cell(/** @type {any} */ r, /** @type {any} */ column)}
  {@const row = byId.get(r.id)}
  {#if row}
    {#if column.key === 'art'}
      <FileKindBadge ending={endungVon(row.now)} art={row.art} />
    {:else if column.key === 'before'}
      {row.before}
    {:else if column.key === 'now'}
      {row.now}
    {:else if column.key === 'zeigen'}
      {#if row.done}<IconButton label="Im Ordner zeigen: {row.now}" icon="eye" iconVariant="regular" variant="quiet" size="sm" onclick={() => onshow?.(row.id)} />{/if}
    {:else}
      <div class="grid justify-items-start gap-0.5">
        {#if row.done}<StateBadge state="bestaetigt" label={words.done} />{:else}<StateBadge state="konflikt" label={words.failed} />{/if}
        {#if row.message}<small class="text-dr-marke text-dr-text-2">{row.message}</small>{/if}
      </div>
    {/if}
  {/if}
{/snippet}

<div data-el="dateiregie/result" class={['grid min-w-0 gap-3', className]}>
  <TitleRow title="Ergebnis" text={words.text} />
  <ActionBar
    label="Ergebnis in Zahlen"
    stats={[
      { label: words.done, value: done, tone: 'gut' },
      { label: words.failed, value: failed, tone: failed > 0 ? 'gefahr' : 'leise' },
    ]}
    {actions}
  />
  <ListPanel title="Umbenennung, Auftrag {job}" label="Ergebnis der Umbenennung">
    {#snippet heading()}Umbenennung, Auftrag <span class="dr-zahl">{job}</span>{/snippet}
    <DataTable {columns} {rows} caption="Ergebnis: vorher, jetzt im Ordner und Stand" {off} minWidth="vergleich" framed={false} {maxHeight} {cell} />
  </ListPanel>
</div>
