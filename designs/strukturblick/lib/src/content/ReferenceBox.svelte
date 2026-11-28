<script>
  // strukturblick/reference-box - Bezug zum gewählten Wert im Lexikon (.ez-bezug): Kasten in Creme (Dunkel weicher Akzent)
  // mit Lichtkante, Etikett mit Symbol, darunter Begriff, Wert in Mono und rechts ein Knopf zum Kopieren je Zeile.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';

  /**
   * @typedef {{ term: string, value: string }} Row
   * @type {{ title: string, icon?: string, rows: Row[], oncopy?: (row: Row) => void, class?: string }}
   */
  let { title, icon = 'crosshairs', rows, oncopy, class: className = '' } = $props();

  /** @param {Row} row */
  async function copy(row) {
    try {
      await navigator.clipboard?.writeText(row.value);
    } catch {
      // Kopieren nicht erlaubt: oncopy meldet es dem Aufrufer
    }
    oncopy?.(row);
  }
</script>

<div data-el="strukturblick/reference-box" class={['my-3 bg-sb-gewaehlt p-3 text-sb-gross sb-lichtkante', className]}>
  <p class="m-0 mb-2 flex items-center gap-2 sb-etikett"><Icon name={icon} />{title}</p>
  <dl class="m-0 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
    {#each rows as row (row.term)}
      <dt class="text-sb-klein text-sb-text-3">{row.term}</dt>
      <dd class="m-0 font-sb-mono [overflow-wrap:anywhere]">{row.value}</dd>
      <IconButton icon="copy" label={`${row.term} kopieren`} onclick={() => copy(row)} />
    {/each}
  </dl>
</div>
