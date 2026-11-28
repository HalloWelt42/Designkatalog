<script>
  // strukturblick/progress-blocks - Fortschritt in Blöcken (Vorgabe A15, .ez-lauf): Kopf mit Schritt ("Block 3 von 5"),
  // Nebenangabe und Prozent groß in Mono und Akzent; darunter die Schiene mit Blöcken: offen (Zweitfläche), läuft
  // (anteilig gefüllt), fertig (Akzentfläche); darunter die Nummern, die laufende im Akzent 600. Fußzeile (Snippet
  // footer) für Restzeit und "Anhalten". Rolle progressbar mit Prozentwert.
  /**
   * @type {{ blocks?: number, done: number, share?: number, title?: string, detail?: string, label?: string,
   *   class?: string, footer?: import('svelte').Snippet }}
   */
  let { blocks = 5, done, share = 0, title, detail, label = 'Fortschritt', class: className = '', footer } = $props();

  const percent = $derived(Math.round(((Math.min(done, blocks) + (done < blocks ? share / 100 : 0)) / blocks) * 100));
  const cols = { 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6', 8: 'grid-cols-8', 10: 'grid-cols-10' };
</script>

<div data-el="strukturblick/progress-blocks" class={['bg-sb-panel-2 p-3 sb-lichtkante', className]}>
  <div class="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-2">
    {#if title}<strong class="font-semibold">{title}</strong>{/if}
    {#if detail}<span class="text-sb-klein text-sb-text-3">{detail}</span>{/if}
    <span class="ml-auto font-sb-mono text-sb-titel whitespace-nowrap text-sb-akzent">{percent} %</span>
  </div>
  <div
    role="progressbar"
    aria-label={label}
    aria-valuenow={percent}
    aria-valuemin="0"
    aria-valuemax="100"
    class={['grid gap-[3px] bg-sb-mulde p-[3px] sb-mulde', cols[blocks] ?? 'grid-cols-5']}
  >
    {#each { length: blocks } as _, i (i)}
      <span class={['relative h-3.5 overflow-hidden', i < done ? 'bg-sb-akzent-flaeche' : 'bg-sb-panel-2']}>
        {#if i === done && share > 0}<span class="absolute inset-y-0 left-0 bg-sb-akzent-flaeche" style:width={`${share}%`}></span>{/if}
      </span>
    {/each}
  </div>
  <div class={['mt-1 grid gap-[3px] px-[3px] text-center text-sb-marke text-sb-text-3', cols[blocks] ?? 'grid-cols-5']} aria-hidden="true">
    {#each { length: blocks } as _, i (i)}<span class={i === done && 'font-semibold text-sb-akzent'}>{i + 1}</span>{/each}
  </div>
  {#if footer}<div class="mt-3 flex flex-wrap items-center gap-2 text-sb-klein text-sb-text-2">{@render footer()}</div>{/if}
</div>
