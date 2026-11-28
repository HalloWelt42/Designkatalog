<script>
  // kiste/inline-text - Auszeichnungen im Text (Abschnitt 4, A3, A6): strong (600 Tinte), em (kursiv), small (klein
  // leise), mark (Suchtreffer: Messingfläche, A6), mark-aktiv (aktiver Treffer: Messing mit --ki-auf-messing), del
  // (durchgestrichen, leise), ins (unterstrichen in Moos), leise, wert (600 --ki-wert), errechnet (--ki-wert-errechnet).
  // Kein Rand, keine Unterlegung außer bei den Treffern.
  /**
   * @type {{ as?: 'strong' | 'em' | 'small' | 'mark' | 'mark-aktiv' | 'del' | 'ins' | 'leise' | 'wert' | 'errechnet',
   *   class?: string, children: import('svelte').Snippet }}
   */
  let { as = 'strong', class: className = '', children } = $props();

  const looks = {
    strong: ['strong', 'font-semibold text-ki-tinte'],
    em: ['em', 'italic'],
    small: ['small', 'text-ki-klein text-ki-tinte-leise'],
    mark: ['mark', 'rounded-ki-1 bg-ki-messing-flaeche px-[0.1em] text-inherit'],
    'mark-aktiv': ['mark', 'rounded-ki-1 bg-ki-messing px-[0.1em] text-ki-auf-messing'],
    del: ['del', 'text-ki-tinte-leise line-through'],
    ins: ['ins', 'text-ki-moos underline decoration-1 underline-offset-2'],
    leise: ['span', 'text-ki-tinte-leise'],
    wert: ['span', 'font-semibold text-ki-wert'],
    errechnet: ['span', 'font-semibold italic text-ki-wert-errechnet'],
  };
</script>

<svelte:element this={looks[as][0]} data-el="kiste/inline-text" aria-current={as === 'mark-aktiv' ? 'true' : undefined} class={[looks[as][1], className]}>
  {@render children()}
</svelte:element>
