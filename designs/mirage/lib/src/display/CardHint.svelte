<script>
  // Hinweisflächen der Hilfe-Seite (C24):
  // mirage/card-hint-warm - warmer Verlauf (#FFF0DC zu #E8EEFF, dunkel blau zu violett gedämpft), p-8.
  // mirage/card-hint-violet - violette Fläche mit Rahmen und violettem Icon-Kreis 64 px.
  // mirage/card-hint-plain - Fußhinweis gray-50 mit Rahmen, p-6.
  import Icon from '../icons/Icon.svelte';

  /** @type {{ variant?: 'warm' | 'violet' | 'plain', icon?: string, title?: string, class?: string, children?: import('svelte').Snippet }} */
  let { variant = 'warm', icon = 'headset', title = '', class: className = '', children } = $props();
</script>

{#if variant === 'warm'}
  <div data-el="mirage/card-hint-warm" class={['h-full', 'rounded-xl bg-gradient-to-br from-[#FFF0DC] to-[#E8EEFF] p-8 dark:from-blue-900/10 dark:to-[#4c407f]/25', className]}>
    {#if title}<h3 class="text-lg font-semibold">{title}</h3>{/if}
    {#if children}<div class={[title ? 'mt-2' : '', 'text-gray-600 dark:text-gray-400']}>{@render children()}</div>{/if}
  </div>
{:else if variant === 'violet'}
  <div
    data-el="mirage/card-hint-violet"
    class={['h-full', 'flex flex-col items-center gap-6 overflow-hidden rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-violet-100/50 p-8 text-center sm:flex-row sm:text-left dark:border-violet-800/50 dark:from-violet-900/20 dark:to-violet-800/10', className]}
  >
    <div class="grid size-16 shrink-0 place-items-center rounded-full bg-violet-600 text-white"><Icon name={icon} class="text-[1.5rem]" /></div>
    <div>
      {#if title}<h3 class="text-lg font-semibold">{title}</h3>{/if}
      {#if children}<div class={[title ? 'mt-1' : '', 'text-gray-600 dark:text-gray-400']}>{@render children()}</div>{/if}
    </div>
  </div>
{:else}
  <div data-el="mirage/card-hint-plain" class={['h-full', 'rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700/50 dark:bg-gray-800/30', className]}>
    {#if title}<h3 class="font-semibold">{title}</h3>{/if}
    {#if children}<div class={[title ? 'mt-1' : '', 'text-sm text-gray-600 dark:text-gray-400']}>{@render children()}</div>{/if}
  </div>
{/if}
