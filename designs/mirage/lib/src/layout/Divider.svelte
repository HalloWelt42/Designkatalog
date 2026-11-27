<script>
  // mirage/divider - Trennlinie waagrecht, senkrecht (in Zeilen) oder mit Beschriftung in der Mitte.
  /** @type {{ orientation?: 'horizontal' | 'vertical', label?: string, class?: string }} */
  let { orientation = 'horizontal', label = '', class: className = '' } = $props();
</script>

{#if orientation === 'vertical'}
  <div data-el="mirage/divider-vertical" role="separator" aria-orientation="vertical" class={['w-px self-stretch bg-gray-200 dark:bg-white/10', className]}></div>
{:else if label}
  <div data-el="mirage/divider-label" role="separator" class={['flex items-center gap-4 text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-zinc-500', className]}>
    <span class="h-px flex-1 bg-gray-200 dark:bg-white/10"></span>
    {label}
    <span class="h-px flex-1 bg-gray-200 dark:bg-white/10"></span>
  </div>
{:else}
  <hr data-el="mirage/divider" class={['border-0 border-t border-gray-200 dark:border-white/10', className]} />
{/if}
