<script>
  // mirage/card-extension - Erweiterungskarte (C15): weiß mit Rahmen und Schatten, beim Überfahren Schatten md und Rahmen
  // indigo. Icon-Kachel 48 px mit Erkennungsverlauf, Zustandsmarken rechts oben, Name, Paketname, Teaser (3 Zeilen),
  // Plattform-Tags, Fuß mit Aktion und Bewertung.
  // mirage/card-bundle - Paketkarte: Rahmen-Hover bernstein, Kachel bernstein zu orange, Titel 18 px, Preis und Streichpreis.
  import Icon from '../icons/Icon.svelte';
  import Badge from './Badge.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'extension' | 'bundle',
   *   href?: string,
   *   icon?: string,
   *   tone?: 'violet' | 'orange' | 'amber' | 'green' | 'blue' | 'indigo' | 'pink' | 'slate',
   *   title: string,
   *   pkg?: string,
   *   statuses?: Array<{ label: string, tone?: 'neutral' | 'success' | 'package' | 'discount' }>,
   *   tags?: Array<{ label: string, icon?: string }>,
   *   action?: string,
   *   rating?: number,
   *   count?: number,
   *   price?: string,
   *   oldPrice?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let {
    variant = 'extension',
    href = '#',
    icon = 'puzzle-piece',
    tone = 'violet',
    title,
    pkg = '',
    statuses = [],
    tags = [],
    action = '',
    rating,
    count,
    price = '',
    oldPrice = '',
    class: className = '',
    children,
  } = $props();

  const tiles = {
    violet: 'from-violet-500 to-fuchsia-600',
    orange: 'from-orange-500 to-red-600',
    amber: 'from-amber-500 to-yellow-500',
    green: 'from-green-500 to-emerald-600',
    blue: 'from-blue-500 to-cyan-500',
    indigo: 'from-indigo-500 to-purple-600',
    pink: 'from-pink-500 to-rose-600',
    slate: 'from-slate-600 to-gray-700',
  };
  const bundle = $derived(variant === 'bundle');
</script>

<a
  {href}
  data-el={bundle ? 'mirage/card-bundle' : 'mirage/card-extension'}
  class={['h-full',
    'flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:shadow-md dark:border-gray-700 dark:bg-slate-800/50',
    bundle ? 'hover:border-amber-300 dark:hover:border-amber-600' : 'hover:border-indigo-300 dark:hover:border-indigo-600',
    FOCUS_RING,
    className,
  ]}
>
  <div class="flex items-start justify-between">
    <div class={['grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white', bundle ? 'from-amber-500 to-orange-600' : tiles[tone]]}>
      <Icon name={icon} class="text-[1.375rem]" />
    </div>
    {#if statuses.length}
      <div class="flex flex-col items-end gap-1.5">
        {#each statuses as status (status.label)}<Badge variant="status" tone={status.tone}>{status.label}</Badge>{/each}
      </div>
    {/if}
  </div>
  <div class="mt-4 flex-1">
    <h3 class={['font-semibold text-gray-900 dark:text-white', bundle ? 'text-lg' : 'text-sm']}>{title}</h3>
    {#if pkg}<p class="mt-0.5 font-mono text-xs text-gray-500 dark:text-gray-400">{pkg}</p>{/if}
    {#if children}<p class="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
  </div>
  {#if tags.length}
    <div class="mt-4 flex flex-wrap items-center gap-1.5">
      {#each tags as tag (tag.label)}<Badge variant="tag" icon={tag.icon ?? ''}>{tag.label}</Badge>{/each}
    </div>
  {/if}
  <div class="mt-4 flex items-center justify-between gap-3">
    {#if bundle && price}
      <span class="text-lg font-bold text-gray-900 dark:text-white">
        {price}{#if oldPrice}<span class="ml-2 text-sm font-normal text-gray-500 line-through">{oldPrice}</span>{/if}
      </span>
    {:else if action}
      <span class="flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">{action}</span>
    {/if}
    {#if rating !== undefined}
      <span class="inline-flex items-center gap-1 text-xs" aria-label={`Bewertung ${rating} von 5${count ? `, ${count} Stimmen` : ''}`}>
        <Icon name="star" class="text-[0.875rem] text-amber-400" />
        <span class="font-medium text-gray-900 dark:text-white">{rating.toFixed(1)}</span>
        {#if count}<span class="text-gray-500">({count})</span>{/if}
      </span>
    {/if}
  </div>
</a>
