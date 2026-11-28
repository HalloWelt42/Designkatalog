<script>
  // kiste/stack - Teile unter- oder nebeneinander mit gleichem Abstand aus der Abstandsreihe (a1 bis a9), wie
  // .h-stapel und .r-stapel (Raster gap 12) und .h-reihe, .r-reihe (Zeile gap 8, verteilt mit Umbruch).
  import { GAP } from './classes.js';

  /**
   * @type {{
   *   direction?: 'vertical' | 'horizontal', gap?: number,
   *   align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline',
   *   justify?: 'start' | 'center' | 'end' | 'between',
   *   wrap?: boolean, as?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { direction = 'vertical', gap, align, justify, wrap = false, as = 'div', class: className = '', children } = $props();

  const alignCls = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch', baseline: 'items-baseline' };
  const justifyCls = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' };
  const step = $derived(gap ?? (direction === 'vertical' ? 3 : 2));
</script>

<svelte:element
  this={as}
  data-el="kiste/stack"
  class={[
    'flex min-w-0',
    direction === 'vertical' ? 'flex-col' : 'flex-row',
    GAP[step],
    (align ?? (direction === 'horizontal' ? 'center' : undefined)) && alignCls[align ?? 'center'],
    justify && justifyCls[justify],
    wrap && 'flex-wrap',
    className,
  ]}
>
  {@render children()}
</svelte:element>
