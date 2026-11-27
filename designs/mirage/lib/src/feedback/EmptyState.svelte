<script>
  // mirage/empty-state - leerer Zustand (eigene Ergänzung aus Standardkarte C2): gray-100 (dunkel mirage), zentriert,
  // weißer Icon-Kreis 48 px mit Ring, Titel 18 px, gedämpfter Text max. 28rem, Aktionen darunter.
  // mirage/empty-state-dashed - ohne Fläche mit gestricheltem Rahmen (wie die gestrichelte Marke), etwa als Ablagefläche.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   variant?: 'card' | 'dashed',
   *   icon?: string,
   *   title: string,
   *   actions?: import('svelte').Snippet,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'card', icon = 'inbox', title, actions, class: className = '', children } = $props();
</script>

<div
  data-el={variant === 'dashed' ? 'mirage/empty-state-dashed' : 'mirage/empty-state'}
  class={[
    'flex flex-col items-center rounded-2xl px-6 py-12 text-center text-pretty',
    variant === 'dashed' ? 'border border-dashed border-gray-400/70 dark:border-white/25' : 'bg-gray-100 dark:bg-mirage',
    className,
  ]}
>
  <div class="grid size-12 place-items-center rounded-full bg-white text-black ring-1 ring-black/5 dark:bg-gray-900 dark:text-white dark:ring-white/10">
    <Icon name={icon} class="text-[1.25rem]" />
  </div>
  <h3 class="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
  {#if children}<p class="mt-2 max-w-md text-sm leading-relaxed text-gray-600 dark:text-zinc-400">{@render children()}</p>{/if}
  {#if actions}<div class="mt-6 flex flex-col items-center gap-3 sm:flex-row">{@render actions()}</div>{/if}
</div>
