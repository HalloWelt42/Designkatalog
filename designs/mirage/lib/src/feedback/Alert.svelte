<script>
  // mirage/alert-* - Hinweisboxen nach markdown-alert (H5): linke Linie 4 px, zarter Verlauf zur oberen linken Ecke
  // (75 %), feiner Ring, Titel mit Icon. Typen note (blau), tip (grün), important (lila), warning (bernstein),
  // caution (rot), jeweils mit eigener Dunkelfassung (Verlauf von slate-900 30 % zum Ton 900 mit 35 %).
  // Optional schließbar (eigene Ergänzung: Taste im Stil der Modal-Schließtaste).
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   type?: 'note' | 'tip' | 'important' | 'warning' | 'caution',
   *   title?: string,
   *   icon?: string,
   *   ondismiss?: () => void,
   *   dismissLabel?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { type = 'note', title, icon, ondismiss, dismissLabel = 'Hinweis schließen', class: className = '', children } = $props();

  const ids = {
    note: 'mirage/alert-note',
    tip: 'mirage/alert-tip',
    important: 'mirage/alert-important',
    warning: 'mirage/alert-warning',
    caution: 'mirage/alert-caution',
  };
  const surfaces = {
    note: 'border-blue-400 to-blue-100/75 text-blue-900 dark:border-blue-500 dark:to-blue-900/35 dark:text-blue-200',
    tip: 'border-green-400 to-green-100/75 text-green-900 dark:border-green-500 dark:to-green-900/35 dark:text-green-200',
    important: 'border-purple-400 to-purple-100/75 text-purple-900 dark:border-purple-500 dark:to-purple-900/35 dark:text-purple-200',
    warning: 'border-amber-400 to-amber-100/75 text-amber-900 dark:border-amber-500 dark:to-amber-900/35 dark:text-amber-200',
    caution: 'border-red-400 to-red-100/75 text-red-900 dark:border-red-500 dark:to-red-900/35 dark:text-red-200',
  };
  const titles = {
    note: 'text-blue-700 dark:text-blue-400',
    tip: 'text-green-700 dark:text-green-400',
    important: 'text-purple-700 dark:text-purple-400',
    warning: 'text-amber-700 dark:text-amber-400',
    caution: 'text-red-700 dark:text-red-400',
  };
  const icons = { note: 'circle-info', tip: 'lightbulb', important: 'message', warning: 'triangle-exclamation', caution: 'circle-exclamation' };
  const labels = { note: 'Hinweis', tip: 'Tipp', important: 'Wichtig', warning: 'Warnung', caution: 'Vorsicht' };
</script>

<div
  data-el={ids[type]}
  role="note"
  class={[
    'relative z-0 my-4 overflow-hidden rounded-2xl border-l-4 bg-linear-to-tl from-transparent px-5 py-3 ring-1 ring-black/5 dark:from-slate-900/30',
    '[&>*:first-child]:mt-0 [&>*:last-child]:mb-0',
    surfaces[type],
    className,
  ]}
>
  <p class={['my-2 flex items-center gap-2 font-semibold', titles[type], ondismiss ? 'pr-8' : '']}>
    <Icon name={icon ?? icons[type]} class="text-[1rem]" />
    {title ?? labels[type]}
  </p>
  <div class="my-2 text-sm leading-relaxed [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">{@render children()}</div>
  {#if ondismiss}
    <button
      type="button"
      onclick={() => ondismiss()}
      aria-label={dismissLabel}
      class={['absolute top-2 right-2 rounded-lg p-2 opacity-60 transition duration-200 hover:bg-black/5 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:hover:bg-white/5', titles[type]]}
    >
      <Icon name="xmark" class="block text-[0.75rem]" />
    </button>
  {/if}
</div>
