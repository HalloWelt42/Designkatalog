<script>
  // atelier/status-dot - Zustandslampe (B12 .punkt der Verbindungen): 7 px, die Form spricht zusätzlich zur Farbe.
  // Kreis gut (verbunden), Kreis Flieder (Leitstelle rechnet), Dreieck Warnung, Raute Fehler, leerer Kreis aus.
  // Mit Inhalt steht das Wort daneben (Lücke 5 px); ohne Inhalt wird label Hinweis und Vorlesertext.
  import { DOT, DOT_ROW } from './classes.js';

  /** @type {{ tone?: 'gut' | 'flieder' | 'warn' | 'gefahr' | 'aus', label?: string, class?: string, children?: import('svelte').Snippet }} */
  let { tone = 'gut', label, class: className = '', children } = $props();
</script>

{#if children}
  <span data-el="atelier/status-dot" class={[DOT_ROW, className]}>
    <span class={DOT[tone]} aria-hidden="true"></span>{@render children()}
  </span>
{:else}
  <span
    data-el="atelier/status-dot"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : 'true'}
    title={label}
    class={[DOT[tone], className]}
  ></span>
{/if}
