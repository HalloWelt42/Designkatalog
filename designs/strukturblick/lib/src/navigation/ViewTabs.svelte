<script>
  // strukturblick/view-tabs - Ansichtsreiter im Kopf des Hauptbereichs (Vorgabe B9): Segmentwahl als Reiterleiste
  // (Baum, Editor, Tabelle, Statistik, Struktur, Graph, Vergleich), Linie unten. Ist ein Werkzeug, eine
  // Verwaltungsseite oder ein Abfrageergebnis offen (tool), steht dessen Segment mit Schließen daneben; dann ist
  // keine Ansicht gewählt und die Ansichtswahl zeigt nur Symbole. Rechts optional eigene Teile (Snippet end).
  // Container "ansicht": unter 50rem nur der gewählte Teil mit Namen, unter 24rem nur Symbole.
  // Namen bleiben für Vorleser und als Hinweis. Tastatur aus der Segmentwahl (Pfeile wechseln sofort).
  import Segmented from '../actions/Segmented.svelte';

  /**
   * @typedef {{ value: string, label: string, icon: string, disabled?: boolean }} View
   * @typedef {{ value: string, label: string, icon: string, closeLabel?: string }} Tool
   * @type {{
   *   views: View[], value?: string | null, tool?: Tool | null, label?: string,
   *   onchange?: (value: string) => void, onclosetool?: () => void, end?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    views,
    value = $bindable(views[0]?.value),
    tool = null,
    label = 'Ansicht',
    onchange,
    onclosetool,
    end,
    class: className = '',
  } = $props();

  const options = $derived(views.map((v) => ({ ...v, title: v.label })));
  const toolOptions = $derived(
    tool ? [{ value: tool.value, label: tool.label, icon: tool.icon, onclose: onclosetool, closeLabel: tool.closeLabel ?? `${tool.label} schließen` }] : [],
  );

  // Ansicht wählen schließt ein offenes Werkzeug nicht von selbst; der Träger entscheidet über onchange
  /** @param {string} next */
  function choose(next) {
    value = next;
    onchange?.(next);
  }
</script>

<div data-el="strukturblick/view-tabs" class={['@container/ansicht min-w-0 sb-linie-unten', className]}>
  <div class="flex min-w-0 items-center gap-3 px-3 py-2">
    <Segmented
      options={options}
      value={tool ? '' : (value ?? '')}
      onchange={choose}
      {label}
      role="tablist"
      scroll
      class={tool
        ? '[&_[role=tab]>span]:sb-nur-vorleser'
        : '@max-[50rem]/ansicht:[&_[role=tab][aria-selected=false]>span]:sb-nur-vorleser @max-[24rem]/ansicht:[&_[role=tab]>span]:sb-nur-vorleser'}
    />
    {#if tool}
      <Segmented options={toolOptions} value={tool.value} label="Offenes Werkzeug" role="tablist" class="shrink-0" />
    {/if}
    {#if end}<div class="ml-auto flex shrink-0 items-center gap-2">{@render end()}</div>{/if}
  </div>
</div>
