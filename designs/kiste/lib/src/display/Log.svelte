<script>
  // kiste/log - Protokoll (B29 .h-scanner-protokoll, r36): Liste von Protokollzeilen (LogRow), das Jüngste oben.
  // tone papier (Rand --ki-papier-linie, Schrift Tinte) oder nacht (Scanner, Leitstand: Linien --ki-nacht-linie,
  // Schrift --ki-auf-nacht); dashed zeichnet die Linien gestrichelt. live meldet neue Zeilen höflich (aria-live).
  // Die Zeilen lesen Ton und Linie aus dem Zusammenhang. Die Wurzel ist ein Container: die Zeilen setzen Zeit und
  // Nebenwert ab 22rem Feldbreite rechts daneben, schmaler unter den Text.
  import { setContext } from 'svelte';

  /** @type {{ label: string, tone?: 'papier' | 'nacht', dashed?: boolean, live?: boolean, ordered?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { label, tone = 'papier', dashed = false, live = false, ordered = true, class: className = '', children } = $props();

  setContext('kiste-protokoll', {
    get tone() {
      return tone;
    },
    get dashed() {
      return dashed;
    },
  });
</script>

<div data-el="kiste/log" class={['@container min-w-0', className]}>
  <svelte:element this={ordered ? 'ol' : 'ul'} aria-label={label} aria-live={live ? 'polite' : undefined} class="m-0 grid list-none p-0 text-ki-klein">
    {@render children()}
  </svelte:element>
</div>
