<script>
  // mirage/heading-accent - Akzentwort im Seitentitel: hell Salbeigrün #99ceb2, dunkel indigo-500.
  // strong: fett gesetztes Wort im sonst normal gewichteten Titel.
  /** @type {{ strong?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { strong = false, class: className = '', children } = $props();
</script>

{#if strong}
  <span data-el="mirage/heading-strong" class={['font-bold', className]}>{@render children()}</span>
{:else}
  <span data-el="mirage/heading-accent" class={['-mx-1.5 text-sage dark:text-indigo-500', className]}>{@render children()}</span>
{/if}
