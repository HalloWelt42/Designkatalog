<script>
  // mirage/list-group - Listengruppe im Stil der Standardkarte (eigene Ergänzung): gray-100 (dunkel mirage), Radius 16 px,
  // feine Trennlinien. Einträge mit Icon, Titel, Beschreibung und Zusatz; als Link mit Hover (gray-200 60 %, dunkel haiti),
  // aktiv wie in der Doku-Navigation (violet-100, dunkel violet-950 50 %), gesperrt 50 %.
  // mirage/list-group-flush - ohne eigene Fläche, für Einsatz in Panels und Karten.
  import Icon from '../icons/Icon.svelte';
  import CardArrow from './CardArrow.svelte';

  /**
   * @type {{
   *   variant?: 'card' | 'flush',
   *   items: Array<{ label: string, description?: string, icon?: string, meta?: string, href?: string, active?: boolean, disabled?: boolean }>,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { variant = 'card', items, label = '', class: className = '' } = $props();

  const row = 'flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm transition duration-200';
</script>

<ul
  data-el={variant === 'flush' ? 'mirage/list-group-flush' : 'mirage/list-group'}
  aria-label={label || undefined}
  class={[
    'divide-y overflow-hidden',
    variant === 'flush' ? 'divide-black/5 dark:divide-white/10' : 'divide-gray-200 rounded-2xl bg-gray-100 dark:divide-white/10 dark:bg-mirage',
    className,
  ]}
>
  {#each items as item (item.label)}
    <li>
      {#snippet content()}
        {#if item.icon}
          <span class={['grid size-8 shrink-0 place-items-center rounded-lg', item.active ? 'text-violet-400' : 'bg-white text-gray-600 ring-1 ring-black/5 dark:bg-gray-900 dark:text-gray-300 dark:ring-white/10']}>
            <Icon name={item.icon} class="text-[0.875rem]" />
          </span>
        {/if}
        <span class="min-w-0 flex-1">
          <span class={['block truncate', item.active ? 'font-semibold' : 'font-medium text-gray-800 dark:text-white']}>{item.label}</span>
          {#if item.description}<span class="block truncate text-xs text-gray-500 dark:text-gray-400">{item.description}</span>{/if}
        </span>
        {#if item.meta}<span class="shrink-0 text-xs text-gray-500 dark:text-gray-400">{item.meta}</span>{/if}
      {/snippet}
      {#if item.href && !item.disabled}
        <a
          href={item.href}
          aria-current={item.active ? 'page' : undefined}
          class={[
            'group',
            row,
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-inset',
            item.active ? 'bg-violet-100 text-black dark:bg-violet-950/50 dark:text-white' : 'hover:bg-gray-200/60 dark:hover:bg-haiti',
          ]}
        >
          {@render content()}
          <CardArrow class="size-3 opacity-40 transition duration-200 motion-safe:group-hover:translate-x-1 group-hover:opacity-100" />
        </a>
      {:else}
        <div class={[row, item.disabled ? 'cursor-not-allowed opacity-50' : '', item.active ? 'bg-violet-100 text-black dark:bg-violet-950/50 dark:text-white' : '']} aria-disabled={item.disabled || undefined}>
          {@render content()}
        </div>
      {/if}
    </li>
  {/each}
</ul>
