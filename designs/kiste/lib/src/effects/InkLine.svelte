<script>
  // kiste/ink-line - Tintenlinie (Abschnitt 4, Ersatz der Lichtlinien): statt leuchtender Linien eine feine Linie aus
  // Tinte wie im Lagerbuch, 1 px, ohne Schein und ohne Verlauf. Allein (ohne Inhalt) ein Trennstrich; mit Inhalt über
  // edge oben, unten oder beidseitig am Block. double setzt den doppelten Summenstrich (zwei Linien mit 2 px Abstand)
  // wie unter einer Summe. tone tinte, weich oder blass. Die Linie ist ein eigenes Element, nie der Rand eines
  // Bedienteils oder einer Karte.
  /**
   * @type {{ edge?: 'top' | 'bottom' | 'both', double?: boolean, tone?: 'tinte' | 'weich' | 'blass', as?: string,
   *   class?: string, children?: import('svelte').Snippet }}
   */
  let { edge = 'bottom', double = false, tone = 'tinte', as = 'div', class: className = '', children } = $props();

  const TONES = { tinte: 'bg-ki-tinte', weich: 'bg-ki-tinte-weich', blass: 'bg-ki-tinte-blass' };
</script>

{#snippet line()}
  <span class="grid gap-0.5" aria-hidden="true">
    <span class={['block h-px', TONES[tone]]}></span>
    {#if double}<span class={['block h-px', TONES[tone]]}></span>{/if}
  </span>
{/snippet}

{#if children}
  <svelte:element this={as} data-el="kiste/ink-line" class={['grid min-w-0 gap-2', className]}>
    {#if edge !== 'bottom'}{@render line()}{/if}
    <div class="min-w-0">{@render children()}</div>
    {#if edge !== 'top'}{@render line()}{/if}
  </svelte:element>
{:else}
  <div data-el="kiste/ink-line" role="separator" class={['min-w-0', className]}>{@render line()}</div>
{/if}
