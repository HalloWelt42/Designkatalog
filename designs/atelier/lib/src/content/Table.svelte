<script>
  // atelier/table - Tabelle (E8 .nutzung, dicht im Stil der Werkbank): Kopf wie das Lineal (20 px, --at-lineal-grund,
  // Schrift leise), Zeilen 22 px mit 1 px Linie, Zahlen rechtsbündig in Chakra Petch, Text kürzt nicht, sondern bricht
  // sauber um. Wahlweise eine Fußzeile (Summen, 600), eine Beschriftung (caption) und ein Satz für leere Tabellen.
  // Eine reine Anzeige; zum Sortieren, Ziehen der Spaltenbreite und Wählen von Zellen dient atelier/data-grid.
  import { TABLE_HEAD, TABLE_CELL, TABLE_NUMERIC } from './classes.js';

  /**
   * @typedef {{ key: string, label: string, numeric?: boolean, unit?: string, nowrap?: boolean }} Column
   * @type {{ columns: Column[], rows: Record<string, any>[], footer?: Record<string, any>, caption?: string,
   *   empty?: string, class?: string }}
   */
  let { columns, rows, footer, caption, empty = 'Keine Einträge', class: className = '' } = $props();

  const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : (v ?? ''));
</script>

<div data-el="atelier/table" class={['min-w-0 overflow-x-auto border border-at-rand bg-at-feld', className]}>
  <table class="w-full border-collapse text-at-basis">
    {#if caption}<caption class="bg-at-flaeche px-at-l6 py-at-l4 text-left text-at-status text-at-text-2 shadow-[inset_0_-1px_0_var(--at-rand)]">{caption}</caption>{/if}
    <thead>
      <tr>
        {#each columns as col (col.key)}
          <th scope="col" class={[TABLE_HEAD, col.numeric && 'text-right']}>{col.label}{#if col.unit}<span class="at-einheit">{'\u00a0'}({col.unit})</span>{/if}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (row.id ?? i)}
        <tr>
          {#each columns as col, c (col.key)}
            {#if c === 0}
              <th scope="row" class={[TABLE_CELL, 'text-left font-normal', col.numeric ? TABLE_NUMERIC : col.nowrap ? 'whitespace-nowrap' : 'at-umbruch']}>{fmt(row[col.key])}</th>
            {:else}
              <td class={[TABLE_CELL, col.numeric ? TABLE_NUMERIC : col.nowrap ? 'whitespace-nowrap' : 'at-umbruch']}>{fmt(row[col.key])}</td>
            {/if}
          {/each}
        </tr>
      {:else}
        <tr><td colspan={columns.length} class={[TABLE_CELL, 'text-center text-at-status text-at-text-3']}>{empty}</td></tr>
      {/each}
    </tbody>
    {#if footer}
      <tfoot>
        <tr>
          {#each columns as col (col.key)}
            <td class={[TABLE_CELL, 'bg-at-flaeche font-semibold', col.numeric ? TABLE_NUMERIC : 'whitespace-nowrap']}>{fmt(footer[col.key])}</td>
          {/each}
        </tr>
      </tfoot>
    {/if}
  </table>
</div>
