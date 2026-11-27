<script>
  // mirage/table - Tabelle im Stil der Prosa: Kopf mit Linie gray-300, Zeilen mit Linie gray-200
  // (dunkel gray-600 / gray-700), 14 px, erste und letzte Spalte ohne Außenabstand, waagrecht scrollbar.
  // card: dieselbe Tabelle in der Standardkarte (gray-100, dunkel Mirage).
  /**
   * @type {{
   *   columns: Array<{ key: string, label: string, align?: 'start' | 'end' }>,
   *   rows: Array<Record<string, string | number>>,
   *   caption?: string,
   *   card?: boolean,
   *   class?: string
   * }}
   */
  let { columns, rows, caption = '', card = false, class: className = '' } = $props();

  const align = { start: 'text-left', end: 'text-right tabular-nums' };
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollbarer Bereich muss per Tastatur erreichbar sein) -->
<div
  data-el={card ? 'mirage/table-card' : 'mirage/table'}
  class={['w-full overflow-x-auto', card ? 'rounded-2xl bg-gray-100 p-6 dark:bg-mirage' : '', className]}
  role="region"
  aria-label={caption || undefined}
  tabindex="0"
>
  <table class="w-full text-left text-sm">
    {#if caption}<caption class="mb-3 text-left text-sm font-semibold text-gray-900 dark:text-white">{caption}</caption>{/if}
    <thead class="border-b border-gray-300 dark:border-gray-600">
      <tr>
        {#each columns as col (col.key)}
          <th scope="col" class={['px-2 pb-2 align-bottom font-semibold whitespace-nowrap text-gray-900 first:ps-0 last:pe-0 dark:text-white', align[col.align ?? 'start']]}>{col.label}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (i)}
        <tr class="border-b border-gray-200 last:border-0 dark:border-gray-700">
          {#each columns as col (col.key)}
            <td class={['px-2 py-2 align-baseline text-gray-600 first:ps-0 last:pe-0 dark:text-gray-400', align[col.align ?? 'start']]}>{row[col.key]}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
