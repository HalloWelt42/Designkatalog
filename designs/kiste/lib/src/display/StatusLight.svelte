<script>
  // kiste/status-light - Leuchte (B15, C20): Kreis 10 / 9 ohne Rand; verbunden Moos, last Messing, getrennt
  // --ki-tinte-leise. Mit Inhalt steht das Wort daneben (Lücke 8), ohne Inhalt wird label Hinweis und Vorlesertext.
  import { LED_BASE, LED_STATES, LED_ROW } from './classes.js';

  /** @type {{ state?: 'verbunden' | 'last' | 'getrennt', label?: string, class?: string, children?: import('svelte').Snippet }} */
  let { state = 'verbunden', label, class: className = '', children } = $props();
</script>

{#if children}
  <span data-el="kiste/status-light" class={[LED_ROW, className]}>
    <span class={[LED_BASE, LED_STATES[state]]} aria-hidden="true"></span>{@render children()}
  </span>
{:else}
  <span
    data-el="kiste/status-light"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : 'true'}
    title={label}
    class={[LED_BASE, LED_STATES[state], className]}
  ></span>
{/if}
