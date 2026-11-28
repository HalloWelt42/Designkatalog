<script>
  // strukturblick/table - Tabelle (.ez-tabelle): in einer beschreibbaren Mulde, Kopf auf der Zweitfläche in Etikettgröße,
  // Zeilen in Zeilenhöhe mit Haarlinie und Zebra. Zahlen rechts in Mono, Feldnamen in Mono 600, Werte brechen nicht um.
  // Mit onselect sind Zeilen wählbar (Klick, Enter, Leertaste); die gewählte Zeile ist Creme (Dunkel weicher Akzent).
  // Wählbare Zeilen sind auf Tippgeräten mindestens 44 px hoch.
  // Snippet cell zeichnet besondere Zellen (Abzeichen, Typfarbe), sonst steht der Wert als Text.
  import { TABLE_HEAD, TABLE_CELL, TABLE_CELL_TOUCH } from './classes.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ key: string, label: string, align?: 'left' | 'right', kind?: 'text' | 'mono' | 'number' | 'field' }} Column
   * @type {{ columns: Column[], rows: Record<string, any>[], selected?: number, onselect?: (index: number) => void,
   *   caption?: string, bare?: boolean, class?: string, cell?: import('svelte').Snippet<[any, Column, Record<string, any>]> }}
   */
  let { columns, rows, selected = $bindable(-1), onselect, caption, bare = false, class: className = '', cell } = $props();

  const kinds = {
    text: '',
    mono: 'font-sb-mono whitespace-nowrap',
    number: 'text-right font-sb-mono tabular-nums whitespace-nowrap',
    field: 'font-sb-mono font-semibold text-sb-typ-schluessel whitespace-nowrap',
  };
  const show = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : (v ?? ''));

  function choose(i) {
    selected = i;
    onselect?.(i);
  }
</script>

<div data-el="strukturblick/table" class={['overflow-x-auto', !bare && 'bg-sb-eingabe sb-mulde', className]}>
  <table class="w-full border-collapse text-sb-klein">
    {#if caption}<caption class="sb-nur-vorleser">{caption}</caption>{/if}
    <thead>
      <tr>
        {#each columns as col (col.key)}
          <th scope="col" class={[TABLE_HEAD, (col.align === 'right' || col.kind === 'number') && 'text-right']}>{col.label}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (i)}
        <tr
          class={[
            i === selected ? 'bg-sb-gewaehlt' : 'even:bg-sb-wechsel',
            onselect && 'cursor-pointer hover:bg-sb-akzent-weich',
            onselect && FOCUS_RING_INSET,
          ]}
          tabindex={onselect ? 0 : undefined}
          aria-selected={onselect ? i === selected : undefined}
          onclick={onselect ? () => choose(i) : undefined}
          onkeydown={onselect ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), choose(i)) : undefined}
        >
          {#each columns as col (col.key)}
            <td class={[TABLE_CELL, onselect && TABLE_CELL_TOUCH, kinds[col.kind ?? 'text'], col.align === 'right' && 'text-right']}>
              {#if cell}{@render cell(row[col.key], col, row)}{:else}{show(row[col.key])}{/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
