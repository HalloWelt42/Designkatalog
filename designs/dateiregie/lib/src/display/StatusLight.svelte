<script>
  // dateiregie/status-light - Leuchte (Vorgabe A7): die Form spricht zusätzlich zur Farbe. Kreis grün gut,
  // Dreieck Warnung, Raute Fehler, Kreis blau Info, leerer Ring aus. Mit Inhalt steht das Wort daneben (.mit-led,
  // Lücke 6 px); ohne Inhalt wird label Hinweis und Vorlesertext.
  import { LED, LED_ROW } from './classes.js';

  /** @type {{ tone?: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', label?: string, class?: string, children?: import('svelte').Snippet }} */
  let { tone = 'gut', label, class: className = '', children } = $props();
</script>

{#if children}
  <span data-el="dateiregie/status-light" class={[LED_ROW, className]}>
    <span class={LED[tone]} aria-hidden="true"></span>{@render children()}
  </span>
{:else}
  <span
    data-el="dateiregie/status-light"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : 'true'}
    title={label}
    class={[LED[tone], className]}
  ></span>
{/if}
