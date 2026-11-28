<script>
  // dateiregie/edge-line - Linie an Leisten statt Lichtlinien (Abschnitt 4, light-lines: dem flachen Stil fremd).
  // Ersatz: eine echte 1-px-Linie in --dr-rand an der Kante einer Leiste, wie Kopfleiste (unten) und Statuszeile
  // (oben); stark nimmt --dr-rand-stark für eine Trennung, die mehr tragen muss. Kein Verlauf, kein Schein.
  // Mehrere Kanten zugleich (edges), die Fläche bestimmt der Aufrufer oder surface (leiste, bereich, keine).
  /**
   * @type {{ edges?: ('top' | 'bottom' | 'start' | 'end')[], tone?: 'rand' | 'stark', surface?: 'leiste' | 'bereich' | 'keine',
   *   as?: string, class?: string, children?: import('svelte').Snippet }}
   */
  let { edges = ['bottom'], tone = 'rand', surface = 'leiste', as = 'div', class: className = '', children } = $props();

  const EDGE = { top: 'border-t', bottom: 'border-b', start: 'border-s', end: 'border-e' };
  const TONE = { rand: 'border-dr-rand', stark: 'border-dr-rand-stark' };
  const SURFACE = { leiste: 'bg-dr-leiste', bereich: 'bg-dr-bereich', keine: '' };
</script>

<svelte:element this={as} data-el="dateiregie/edge-line" class={['min-w-0', edges.map((e) => EDGE[e]), TONE[tone], SURFACE[surface], className]}>
  {@render children?.()}
</svelte:element>
