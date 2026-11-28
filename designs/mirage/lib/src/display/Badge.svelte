<script>
  // mirage/badge-* - Marken und Pillen der Vorlage (B9). Jede Variante mit festen Klassen, Töne über feste Zuordnung.
  // new: kleine Neu-Marke 10 px. tinted: getönt in Karten. neutral: Kürzel mit Ring. status: Zustand einer Erweiterung.
  // tag: Plattform-Tag mit Icon (klein/groß). gradient: Verlaufsmarke mit farbigem Schatten. glass: Glas auf Verlauf.
  // highlight: grüner Verlauf fett. category: Kategorie lila. savings: Spar-Marke, ragt oben rechts heraus.
  // live: Marke mit Lebend-Punkt. plan: Planname. dashed: gestrichelt.
  import Icon from '../icons/Icon.svelte';
  import LiveDot from './LiveDot.svelte';

  /**
   * @type {{
   *   variant?: 'new' | 'tinted' | 'neutral' | 'status' | 'tag' | 'gradient' | 'glass' | 'highlight' | 'category' | 'savings' | 'live' | 'plan' | 'dashed',
   *   tone?: 'blue' | 'emerald' | 'sky' | 'neutral' | 'success' | 'package' | 'discount',
   *   size?: 'sm' | 'lg',
   *   icon?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'status', tone, size = 'sm', icon = '', class: className = '', children } = $props();

  const ids = {
    new: 'mirage/badge-new',
    tinted: 'mirage/badge-tinted',
    neutral: 'mirage/badge-neutral',
    status: 'mirage/badge-status',
    tag: 'mirage/badge-tag',
    gradient: 'mirage/badge-gradient',
    glass: 'mirage/badge-glass',
    highlight: 'mirage/badge-highlight',
    category: 'mirage/badge-category',
    savings: 'mirage/badge-savings',
    live: 'mirage/badge-live',
    plan: 'mirage/badge-plan',
    dashed: 'mirage/badge-dashed',
  };

  const base = {
    new: 'rounded-full bg-emerald-500 px-1.5 py-px text-[10px] leading-tight font-bold text-white',
    tinted: 'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
    neutral: 'inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-500 ring-1 ring-gray-200 dark:bg-slate-800/50 dark:text-slate-500 dark:ring-slate-700/50',
    status: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
    tag: 'inline-flex items-center rounded-full border border-gray-200 text-xs font-medium text-gray-700 dark:border-gray-600 dark:text-gray-300',
    gradient: 'inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25',
    glass: 'inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm',
    highlight: 'inline-flex items-center rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-2.5 py-1 text-xs font-bold text-white shadow-lg',
    category: 'inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
    savings: 'absolute -top-2.5 -right-2 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    live: 'inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    plan: 'rounded-full bg-zinc-300 px-4 dark:bg-zinc-600',
    dashed: 'inline-flex items-center rounded-full border border-dashed border-gray-400/70 px-2.5 py-1 text-xs text-gray-500 dark:border-white/25 dark:text-zinc-500',
  };

  // Töne der getönten Marke (Produktkarten) und der Zustandsmarke (Erweiterungen)
  const tinted = {
    blue: 'bg-blue-500/20 text-blue-600 dark:text-blue-300',
    emerald: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300',
    sky: 'bg-sky-500/20 text-sky-600 dark:text-sky-300',
  };
  const status = {
    neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    package: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    discount: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  };
  const tagSizes = { sm: 'gap-1 px-2 py-0.5', lg: 'gap-1.5 px-3 py-1' };
  const tagIcon = { sm: 'text-[0.75rem]', lg: 'text-[0.875rem]' };

  const toneClass = $derived(
    variant === 'tinted' ? tinted[tone ?? 'blue'] ?? tinted.blue : variant === 'status' ? status[tone ?? 'neutral'] ?? status.neutral : '',
  );
</script>

<!-- nie breiter als der Behälter, aber auch nie schmaler als nötig (min-w-fit: Nachbarn geben zuerst nach);
     ist der Behälter schmaler als die Beschriftung, bricht sie notfalls im Wort um -->
<span data-el={ids[variant]} class={['max-w-full min-w-fit wrap-anywhere', base[variant], toneClass, variant === 'tag' ? tagSizes[size] : '', className]}>
  {#if variant === 'live'}
    <LiveDot />
  {/if}
  {#if icon}
    <Icon name={icon} class={['shrink-0', variant === 'tag' ? tagIcon[size] : 'text-[0.75rem]']} />
  {/if}
  {@render children()}
</span>
