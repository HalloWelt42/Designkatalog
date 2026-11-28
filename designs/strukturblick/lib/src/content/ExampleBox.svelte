<script>
  // strukturblick/example-box - Beispiel im Lexikon (.ez-beispiel): Kasten auf der Zweitfläche mit Titel, darunter Zeilen
  // aus Bezeichnung (5,5em) und Codeblock; die Ergebniszeile liegt in der Mulde.
  import CodeBlock from './CodeBlock.svelte';

  /**
   * @typedef {{ label: string, code: string, lang?: string, result?: boolean }} Row
   * @type {{ title: string, rows: Row[], class?: string }}
   */
  let { title, rows, class: className = '' } = $props();
</script>

<div data-el="strukturblick/example-box" class={['mt-2 mb-4 bg-sb-panel-2 sb-lichtkante', className]}>
  <p class="m-0 px-3 py-2 text-sb-gross font-semibold">{title}</p>
  {#each rows as row (row.label)}
    <div class="grid grid-cols-[5.5em_minmax(0,1fr)] items-center gap-2 px-3 pb-2">
      <span class="text-sb-klein text-sb-text-3">{row.label}</span>
      <CodeBlock code={row.code} lang={row.lang} result={row.result} size="gross" />
    </div>
  {/each}
</div>
