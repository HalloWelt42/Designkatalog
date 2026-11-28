<script>
  // kiste/description-list - Begriffsliste (Abschnitt 4): Begriff und Erklärung als dl. layout stacked: Begriff 600
  // in Tinte, Erklärung darunter leise weich; layout horizontal: Begriff links (mindestens 8rem, 32 %), Erklärung
  // rechts, gestrichelte Linie zwischen den Paaren, unter 30rem Feldbreite untereinander. Für die Werte eines
  // Eintrags (blau und fett) dient Properties der Gruppe display.
  /**
   * @type {{ items: { term: string, text: string }[], layout?: 'stacked' | 'horizontal', class?: string }}
   */
  let { items = [], layout = 'stacked', class: className = '' } = $props();
</script>

<div data-el="kiste/description-list" class={['@container min-w-0', className]}>
  <dl class="m-0 grid">
    {#each items as entry, i (entry.term + i)}
      <div
        class={layout === 'horizontal'
          ? 'grid gap-1 border-b border-dashed border-ki-papier-linie py-2 last:border-b-0 @min-[30rem]:grid-cols-[minmax(8rem,32%)_minmax(0,1fr)] @min-[30rem]:gap-4'
          : 'grid gap-0.5 py-2'}
      >
        <dt class="font-semibold text-ki-tinte ki-umbruch">{entry.term}</dt>
        <dd class="m-0 text-ki-tinte-weich ki-umbruch">{entry.text}</dd>
      </div>
    {/each}
  </dl>
</div>
