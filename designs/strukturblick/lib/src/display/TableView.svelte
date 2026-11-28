<script>
  // strukturblick/table-view - Tabellenansicht (Vorgabe C3): Spaltenkopf mit Namen (nie gekürzt), Typzeile mit
  // Typvorschlag als Abzeichen (Erklärung im Hinweis), Sortierknopf und Spaltenmenü, Profil (leer-Anteil, verschiedene
  // Werte, Auffälliges im Warnton) und Profilbalken (Anteile oder Säulen). Zeilennummer und erste Spalte kleben links,
  // der Kopf klebt oben. Zebra liegt als Bild über deckender Fläche, damit klebende Zellen deckend bleiben.
  // filter wirkt als Volltext (Groß und klein egal) beim Tippen, sort ordnet nach einer Spalte, Klick auf einen Kopf
  // wählt die Spalte (Kopf weicher Akzent, Zellen Creme). changed färbt eben geänderte Zellen mit Stift und Vorher-Wert.
  // Leere Zellen zeigen kursiv "leer", Leerzeichen am Ende ein Warnkästchen. Fuß: Treffer, Filter, Spalten, Auswahl.
  import Badge from './Badge.svelte';
  import ShareBar from './ShareBar.svelte';
  import ColumnBars from './ColumnBars.svelte';
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ key: string, label: string, type?: { label: string, tone?: 'second' | 'accent', title?: string },
   *   profile?: string[], warn?: string, bar?: { parts?: { value: number, label: string, tone?: string }[], bars?: number[] },
   *   width?: 12 | 13 | 18, align?: 'left' | 'right', mono?: boolean, fixed?: boolean }} Column
   * @type {{
   *   columns: Column[], rows: Record<string, any>[], total?: number, numberKey?: string,
   *   selectedColumn?: string, filter?: string, sort?: { key: string, dir: 'asc' | 'desc' } | null,
   *   changed?: Record<string, string>, onmenu?: (column: Column) => void, onclearfilter?: () => void,
   *   label?: string, footer?: boolean, class?: string
   * }}
   */
  let {
    columns,
    rows,
    total,
    numberKey = '_zeile',
    selectedColumn = $bindable(''),
    filter = '',
    sort = $bindable(null),
    changed = {},
    onmenu,
    onclearfilter,
    label = 'Tabelle',
    footer = true,
    class: className = '',
  } = $props();

  const widths = { 12: 'min-w-[calc(var(--sb-klein)*12)]', 13: 'min-w-[calc(var(--sb-klein)*13)]', 18: 'min-w-[calc(var(--sb-klein)*18)]' };
  const needle = $derived(filter.trim().toLowerCase());

  const shown = $derived.by(() => {
    let out = rows.map((row, i) => ({ row, i, n: row[numberKey] ?? i + 1 }));
    if (needle) out = out.filter(({ row }) => columns.some((c) => String(row[c.key] ?? '').toLowerCase().includes(needle)));
    if (sort) {
      const { key, dir } = sort;
      const factor = dir === 'asc' ? 1 : -1;
      out = [...out].sort((a, b) => {
        const x = a.row[key];
        const y = b.row[key];
        if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor;
        return String(x ?? '').localeCompare(String(y ?? ''), 'de') * factor;
      });
    }
    return out;
  });

  function cycleSort(key) {
    if (!sort || sort.key !== key) sort = { key, dir: 'asc' };
    else if (sort.dir === 'asc') sort = { key, dir: 'desc' };
    else sort = null;
  }
  const sortIcon = (key) => (sort?.key !== key ? 'sort' : sort.dir === 'asc' ? 'arrow-up-short-wide' : 'arrow-down-wide-short');
  const sortLabel = (col) =>
    sort?.key !== col.key ? `Nach ${col.label} sortieren` : sort.dir === 'asc' ? `${col.label} aufsteigend, absteigend sortieren` : `${col.label} absteigend, Sortierung aufheben`;
  const ariaSort = (key) => (sort?.key !== key ? undefined : sort.dir === 'asc' ? 'ascending' : 'descending');

  const show = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2 }) : String(v));
  const isEmpty = (v) => v === null || v === undefined || v === '';
  const selectedLabel = $derived(columns.find((c) => c.key === selectedColumn)?.label);
  const fixedCol = $derived(columns.find((c) => c.fixed)?.key);

  const CELL = 'h-(--sb-zeile) bg-sb-panel px-3 text-left whitespace-nowrap shadow-[inset_-1px_-1px_0_var(--sb-rand-1)]';
  const ZEBRA = 'group-even:bg-[linear-gradient(var(--sb-wechsel),var(--sb-wechsel))]';
  const NR = 'sticky left-0 z-1 w-[calc(var(--sb-klein)*4.4)] min-w-[calc(var(--sb-klein)*4.4)] px-2 text-right font-sb-mono text-sb-klein text-sb-text-3';
  const FIX = 'sticky left-[calc(var(--sb-klein)*4.4)] z-1';
</script>

<div data-el="strukturblick/table-view" class={['flex min-h-0 min-w-0 flex-col bg-sb-panel', className]}>
  <div class="min-h-0 flex-1 overflow-auto">
    <table class="w-max min-w-full border-separate border-spacing-0 text-sb-gross tabular-nums" aria-label={label}>
      <thead>
        <tr>
          <th
            scope="col"
            class={[NR, 'top-0 z-4 bg-sb-panel-2 pb-2 align-bottom font-sb text-sb-klein font-normal sb-verlauf shadow-[inset_-1px_-1px_0_var(--sb-rand-2)]']}
          >
            Zeile
          </th>
          {#each columns as col (col.key)}
            {@const active = col.key === selectedColumn}
            <th
              scope="col"
              aria-sort={ariaSort(col.key)}
              class={[
                'sticky top-0 z-3 px-3 py-2 text-left align-top font-normal sb-verlauf shadow-[inset_-1px_-1px_0_var(--sb-rand-2)]',
                active ? 'bg-sb-akzent-weich' : 'bg-sb-panel-2',
                col.fixed && 'left-[calc(var(--sb-klein)*4.4)] z-4',
                widths[col.width ?? 12],
              ]}
            >
              <div class="grid gap-1.5">
                <button
                  type="button"
                  class={['w-fit cursor-pointer border-0 bg-transparent p-0 text-left font-sb-mono text-sb-gross font-semibold whitespace-nowrap', active ? 'text-sb-akzent' : 'text-sb-text-1', FOCUS_RING_INSET]}
                  aria-pressed={active}
                  onclick={() => (selectedColumn = col.key)}
                >
                  {col.label}
                </button>
                <span class="flex items-center gap-1">
                  {#if col.type}<Badge tone={col.type.tone ?? 'second'} title={col.type.title} font="sans">{col.type.label}</Badge>{/if}
                  <span class="ml-auto flex items-center gap-0.5">
                    <IconButton
                      icon={sortIcon(col.key)}
                      label={sortLabel(col)}
                      variant="quiet"
                      size="xs"
                      class={sort?.key === col.key ? 'text-sb-akzent' : 'text-sb-text-3'}
                      onclick={(e) => (e.stopPropagation(), cycleSort(col.key))}
                    />
                    {#if onmenu}
                      <IconButton
                        icon="ellipsis-vertical"
                        label={`Spalte ${col.label}: sortieren, umbenennen, Typ festlegen, ausblenden`}
                        variant="quiet"
                        size="xs"
                        class="text-sb-text-3"
                        onclick={(e) => (e.stopPropagation(), onmenu(col))}
                      />
                    {/if}
                  </span>
                </span>
                {#if col.profile || col.warn}
                  <span class="flex flex-wrap gap-x-2 text-sb-marke whitespace-nowrap text-sb-text-2">
                    {#each col.profile ?? [] as item (item)}<span>{item}</span>{/each}
                    {#if col.warn}<span class="font-semibold text-sb-warn">{col.warn}</span>{/if}
                  </span>
                {/if}
                {#if col.bar?.parts}<ShareBar parts={col.bar.parts} />{/if}
                {#if col.bar?.bars}<ColumnBars values={col.bar.bars} label={`Verteilung von ${col.label}`} />{/if}
              </div>
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each shown as { row, i, n } (i)}
          <tr class="group">
            <td class={[CELL, NR, 'bg-sb-panel-2 group-hover:bg-sb-akzent-weich group-hover:text-sb-akzent']}>{n}</td>
            {#each columns as col (col.key)}
              {@const value = row[col.key]}
              {@const before = changed[`${i}:${col.key}`]}
              {@const active = col.key === selectedColumn}
              <td
                class={[
                  CELL,
                  before !== undefined ? 'bg-sb-warn-weich' : active ? 'bg-sb-gewaehlt' : col.key === fixedCol ? 'bg-sb-panel-2' : ZEBRA,
                  col.key === fixedCol && FIX,
                  (col.mono || col.key === fixedCol) && 'font-sb-mono',
                  col.align === 'right' && 'text-right',
                ]}
              >
                {#if isEmpty(value)}
                  <span class="text-sb-klein text-sb-text-3 italic">leer</span>
                {:else if typeof value === 'string' && /\s$/.test(value)}
                  {value.trimEnd()}<span
                    class="ml-0.5 inline-block h-[1.1em] w-[0.55em] bg-sb-warn-weich align-middle shadow-[inset_0_-3px_0_var(--sb-warn)]"
                    title="Leerzeichen am Ende"
                  ></span>
                {:else}
                  {show(value)}
                {/if}
                {#if before !== undefined}
                  <span class="ml-2 text-sb-marke text-sb-warn" title={`Vorher: ${before}`}><Icon name="pen" label={`geändert, vorher ${before}`} /></span>
                {/if}
              </td>
            {/each}
          </tr>
        {:else}
          <tr><td colspan={columns.length + 1} class="px-3 py-4 text-sb-klein text-sb-text-3">Keine Zeile passt zum Filter.</td></tr>
        {/each}
      </tbody>
    </table>
  </div>
  {#if footer}
    <div class="flex min-h-[calc(var(--sb-knopf-hoehe)+0.5rem)] shrink-0 flex-wrap items-center gap-x-3 gap-y-1 bg-sb-panel-2 px-3 py-1 text-sb-klein text-sb-text-2 sb-linie-oben">
      <span class="whitespace-nowrap"><strong class="text-sb-text-1">{shown.length.toLocaleString('de-DE')}</strong> von {(total ?? rows.length).toLocaleString('de-DE')} Zeilen</span>
      {#if needle}
        <Badge icon="magnifying-glass" font="sans">gefiltert: {filter.trim()}</Badge>
        {#if onclearfilter}<Button variant="quiet" icon="xmark" onclick={onclearfilter}>Filter aufheben</Button>{/if}
      {/if}
      <span class="ml-auto flex items-center gap-3 whitespace-nowrap">
        <span>{columns.length} von {columns.length} Spalten</span>
        {#if selectedLabel}<span class="text-sb-text-3">Spalte {selectedLabel} gewählt</span>{/if}
      </span>
    </div>
  {/if}
</div>
