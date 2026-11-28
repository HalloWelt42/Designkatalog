<script>
  // dateiregie/table - Tabelle der Vorgabe (C7, D4, E1, E2): feste Spalten, Kopf klebt oben (36 px, 13 px 600
  // Nebentext, Linie unten), Zellen 14 px mit Linie oben, Hover --dr-bereich, gewählte Zeile weicher Akzent,
  // ausgelassene Zeile leise. Spalten mit fester Breite (wahl, art, zahl, zeit, knopf) oder Prozent.
  // Sortierbare Spalten: Klick auf den Kopf, erneuter Klick kehrt um; Text beginnt aufsteigend, Zahl und Zeit
  // absteigend; Pfeil ▲ oder ▼ hinter dem Wort, aria-sort am Kopf. Natürliche Reihenfolge.
  // Unter der Mindestbreite rollt die Tabelle waagrecht, statt Namen und Köpfe abzuschneiden. framed setzt sie in
  // eine Tafel; maxHeight begrenzt die Höhe, der Kopf bleibt stehen. Eigene Zellen über das Snippet cell, eigene
  // Kopfzellen (etwa der Kopfhaken) über headCell bei Spalten mit custom; foot nimmt eine Wächterzeile (LoadMore).
  import { TABLE, TH, TD, TR, TR_SELECTED, TR_OFF, COL, TD_NUMBER, TD_TIME, TD_REASON, SORT_BUTTON, TABLE_SCROLL } from './classes.js';
  import { SURFACE } from '../foundations/classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { nextSort, sortRows, SORT_ARROW } from './sort.js';

  /**
   * @typedef {{ key: string, label: string, kind?: 'text' | 'zahl' | 'zeit' | 'grund' | 'code' | 'name',
   *   width?: 'wahl' | 'art' | 'zahl' | 'zeit' | 'knopf' | string, sortable?: boolean, hideLabel?: boolean, custom?: boolean }} Column
   * @typedef {{ id: string, [key: string]: any }} Row
   * @type {{
   *   columns: Column[], rows: Row[], caption: string, showCaption?: boolean,
   *   sort?: { key: string, dir: 'asc' | 'desc' } | null, onsort?: (sort: { key: string, dir: 'asc' | 'desc' }) => void,
   *   selected?: string[], off?: string[], minWidth?: 'none' | 'vergleich' | 'dateien', framed?: boolean,
   *   maxHeight?: 'none' | 'sm' | 'md', class?: string,
   *   cell?: import('svelte').Snippet<[Row, Column]>, headCell?: import('svelte').Snippet<[Column]>,
   *   foot?: import('svelte').Snippet<[number]>, rowClass?: (row: Row) => string | false | undefined
   * }}
   */
  let {
    columns,
    rows,
    caption,
    showCaption = false,
    sort = $bindable(null),
    onsort,
    selected = [],
    off = [],
    minWidth = 'none',
    framed = true,
    maxHeight = 'none',
    class: className = '',
    cell,
    headCell,
    foot,
    rowClass,
  } = $props();

  const minWidths = { none: '', vergleich: 'min-w-[34rem]', dateien: 'min-w-[44rem]' };
  const heights = { none: '', sm: 'max-h-60', md: 'max-h-96' };
  const kindCls = { text: '', name: '', zahl: TD_NUMBER, zeit: TD_TIME, grund: TD_REASON, code: 'dr-code' };

  const kindOf = (key) => columns.find((c) => c.key === key)?.kind;
  const sorted = $derived(onsort ? rows : sortRows(rows, sort));
  const selectedSet = $derived(new Set(selected));
  const offSet = $derived(new Set(off));

  /** @param {Column} column */
  function toggle(column) {
    const next = nextSort(sort, column.key, column.kind);
    sort = next;
    onsort?.(next);
  }
  /** @param {Column} column */
  const ariaSort = (column) => (sort?.key === column.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : column.sortable ? 'none' : undefined);
  /** @param {Column} column */
  const widthCls = (column) => (column.width && COL[column.width]) || '';
  /** @param {Column} column */
  const widthStyle = (column) => (column.width && !COL[column.width] ? column.width : undefined);
</script>

<div data-el="dateiregie/table" class={['min-w-0', framed && [SURFACE.tafel, 'overflow-hidden'], className]}>
  <div class={[TABLE_SCROLL, heights[maxHeight]]} tabindex="-1">
    <table class={[TABLE, minWidths[minWidth]]}>
      <caption class={showCaption ? 'dr-etikett px-3 py-2 text-left' : VISUALLY_HIDDEN}>{caption}</caption>
      <thead>
        <tr>
          {#each columns as column (column.key)}
            <th scope="col" aria-sort={ariaSort(column)} class={[TH, widthCls(column), column.kind === 'zahl' && 'text-right']} style:width={widthStyle(column)}>
              {#if column.custom && headCell}
                {@render headCell(column)}
              {:else if column.hideLabel}
                <span class={VISUALLY_HIDDEN}>{column.label}</span>
              {:else if column.sortable}
                <button type="button" class={SORT_BUTTON} onclick={() => toggle(column)}>
                  {column.label}{#if sort?.key === column.key}<span aria-hidden="true">{SORT_ARROW[sort.dir]}</span>{/if}
                </button>
              {:else}
                {column.label}
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each sorted as row (row.id)}
          <tr class={[selectedSet.has(row.id) ? TR_SELECTED : TR, offSet.has(row.id) && TR_OFF, rowClass?.(row)]}>
            {#each columns as column (column.key)}
              <td class={[TD, kindCls[column.kind ?? 'text'], widthCls(column), selectedSet.has(row.id) && column.kind === 'name' && 'font-semibold']}>
                {#if cell}{@render cell(row, column)}{:else}{row[column.key] ?? ''}{/if}
              </td>
            {/each}
          </tr>
        {/each}
        {@render foot?.(columns.length)}
      </tbody>
    </table>
  </div>
</div>
