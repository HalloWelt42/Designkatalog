<script>
  // mirage/truncate - Einzeiler mit Auslassungspunkten (truncate); mit lines 2 bis 4 mehrzeilig gekürzt
  // (line-clamp wie Teaser und Kartentitel der Vorlage).
  import { LINE_CLAMP } from './classes.js';

  /** @type {{ lines?: 1 | 2 | 3 | 4, as?: string, title?: string, class?: string, children: import('svelte').Snippet }} */
  let { lines = 1, as = 'p', title, class: className = '', children } = $props();
</script>

{#if lines > 1}
  <svelte:element this={as} {title} data-el="mirage/line-clamp" class={[LINE_CLAMP[lines], className]}>{@render children()}</svelte:element>
{:else}
  <svelte:element this={as} {title} data-el="mirage/truncate" class={['truncate', className]}>{@render children()}</svelte:element>
{/if}
