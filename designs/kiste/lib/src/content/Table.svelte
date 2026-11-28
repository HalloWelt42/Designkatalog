<script>
  // kiste/table - Tabelle (C15, A6): Kopf in Mono winzig 500 Großbuchstaben auf Papier, Zellen 8/12, Linie unten,
  // Zahlenspalten rechtsbündig mit Tabellenziffern. Varianten: striped (jede zweite Zeile Papier weich), hover (Zeile
  // eine Papierstufe tiefer), bordered (1 px --ki-papier-linie um und zwischen den Zellen), dense (4/8, Schrift klein),
  // sticky (Kopf haftet, height begrenzt das Rollfeld). Zellen brechen um, Zahlen nie. Ist die Tabelle zu breit, rollt
  // nur ihr Feld. selected markiert Zeilen als Tintenfläche (Ersatz C15), muted Zeilen leise (leer). caption steht
  // als Mono-Beschriftung darüber. Das Snippet cell(row, column) ersetzt den Zellinhalt.
  import { TABLE, TABLE_HEAD_CELL, TABLE_STICKY, TABLE_CELL, TABLE_DENSE_CELL, TABLE_NUMERIC, TABLE_FIELD } from './classes.js';

  /**
   * @type {{ columns: { key: string, label: string, numeric?: boolean, nowrap?: boolean, width?: string }[],
   *   rows: Record<string, any>[], rowKey?: string, caption?: string, striped?: boolean, hover?: boolean, bordered?: boolean,
   *   dense?: boolean, sticky?: boolean, height?: 'kurz' | 'mittel', selected?: any[], muted?: any[], class?: string,
   *   cell?: import('svelte').Snippet<[any, any]> }}
   */
  let {
    columns = [],
    rows = [],
    rowKey = 'id',
    caption,
    striped = false,
    hover = false,
    bordered = false,
    dense = false,
    sticky = false,
    height,
    selected = [],
    muted = [],
    class: className = '',
    cell,
  } = $props();

  const heights = { kurz: 'max-h-[12rem] overflow-y-auto', mittel: 'max-h-[20rem] overflow-y-auto' };
  const base = $derived(dense ? TABLE_DENSE_CELL : TABLE_CELL);
  const edge = $derived(bordered && 'border border-ki-papier-linie');
</script>

<div data-el="kiste/table" class={['grid min-w-0 gap-2', className]}>
  {#if caption}<p class="ki-etikett" aria-hidden="true">{caption}</p>{/if}
  <div class={[TABLE_FIELD, height && heights[height], bordered && 'rounded-ki-2 border border-ki-papier-linie']}>
    <table class={TABLE} aria-label={caption}>
      <thead>
        <tr>
          {#each columns as col (col.key)}
            <th scope="col" style:width={col.width} class={[TABLE_HEAD_CELL, dense ? 'px-2 py-1' : 'px-3 py-2', sticky && TABLE_STICKY, col.numeric ? 'text-end' : 'text-start', edge]}>{col.label}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as row, r (row[rowKey] ?? r)}
          {@const on = selected.includes(row[rowKey])}
          {@const quiet = muted.includes(row[rowKey])}
          <tr
            data-gewaehlt={on ? '' : undefined}
            class={[
              on ? 'bg-ki-tinte text-ki-auf-tinte' : striped && r % 2 === 1 ? 'bg-ki-papier-weich' : '',
              quiet && !on && 'text-ki-tinte-leise',
              hover && !on && 'hover:bg-ki-papier-tief',
            ]}
          >
            {#each columns as col, c (col.key)}
              <td class={[base, col.numeric ? TABLE_NUMERIC : 'text-start', col.nowrap && 'whitespace-nowrap', !col.numeric && !col.nowrap && 'ki-umbruch', edge]}>
                {#if c === 0 && on}<span class="ki-nur-vorleser">ausgewählt: </span>{/if}{#if cell}{@render cell(row, col)}{:else}{row[col.key] ?? ''}{/if}
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
