<script>
  // mirage/stack - Elemente unter- oder nebeneinander mit gleichem Abstand.
  import { GAP } from './classes.js';

  /**
   * @type {{
   *   direction?: 'vertical' | 'horizontal', gap?: number,
   *   align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline',
   *   justify?: 'start' | 'center' | 'end' | 'between',
   *   wrap?: boolean, as?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { direction = 'vertical', gap = 4, align, justify, wrap = false, as = 'div', class: className = '', children } = $props();

  const alignCls = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch', baseline: 'items-baseline' };
  const justifyCls = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' };
</script>

<svelte:element
  this={as}
  data-el={direction === 'vertical' ? 'mirage/stack-vertical' : 'mirage/stack-horizontal'}
  class={[
    'flex',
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
