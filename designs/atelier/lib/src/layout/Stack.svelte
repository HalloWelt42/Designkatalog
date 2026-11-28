<script>
  // atelier/stack - Teile unter- oder nebeneinander mit fester Lücke der Werkbank (.p-inhalt 4 px, .d-felder 6 px).
  import { GAP } from './classes.js';

  /**
   * @type {{
   *   direction?: 'vertical' | 'horizontal', gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12,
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
  data-el="atelier/stack"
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
