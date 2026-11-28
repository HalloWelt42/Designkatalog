<script>
  // dateiregie/stack - Teile unter- oder nebeneinander mit gleichem Abstand aus der Abstandsreihe (a1 bis a5),
  // wie .werk, .steuerung und .tafel der Vorlage (Spalten mit gap).
  import { GAP } from './classes.js';

  /**
   * @type {{
   *   direction?: 'vertical' | 'horizontal', gap?: number,
   *   align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline',
   *   justify?: 'start' | 'center' | 'end' | 'between',
   *   wrap?: boolean, as?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { direction = 'vertical', gap = 3, align, justify, wrap = false, as = 'div', class: className = '', children } = $props();

  const alignCls = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch', baseline: 'items-baseline' };
  const justifyCls = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' };
</script>

<svelte:element
  this={as}
  data-el="dateiregie/stack"
  class={[
    'flex min-w-0',
    direction === 'vertical' ? 'flex-col' : 'flex-row',
    GAP[gap],
    align && alignCls[align],
    justify && justifyCls[justify],
    wrap && 'flex-wrap',
    className,
  ]}
>
  {@render children()}
</svelte:element>
