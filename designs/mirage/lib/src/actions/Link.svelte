<script>
  // mirage/link-* - Verweise der Vorlage (B6 Pfeil, B7 Zurück, B8 Anheben, B11 Chip, Prosa-Verweis,
  // rechtlicher Verweis mit wachsendem Unterstrich) und ein Verweis mit Font-Awesome-Symbol.
  // external öffnet in neuem Fenster und zeigt das passende Symbol.
  import Icon from '../icons/Icon.svelte';
  import ArrowIcon from './ArrowIcon.svelte';

  /**
   * @type {{
   *   href: string, variant?: 'arrow' | 'back' | 'lift' | 'inline' | 'underline' | 'icon' | 'chip',
   *   tone?: 'neutral' | 'indigo' | 'blue' | 'emerald' | 'sky', icon?: string, external?: boolean,
   *   class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, variant = 'arrow', tone = 'neutral', icon, external = false, class: className = '', children, ...rest } = $props();

  const ids = {
    arrow: 'mirage/link-arrow',
    back: 'mirage/link-back',
    lift: 'mirage/link-lift',
    inline: 'mirage/link-inline',
    underline: 'mirage/link-underline',
    icon: 'mirage/link-icon',
    chip: 'mirage/link-chip',
  };

  const variants = {
    arrow: 'group inline-flex items-center gap-2 rounded-sm text-sm font-medium transition duration-200',
    back: 'group inline-flex items-center gap-2 rounded-sm opacity-60 transition duration-200 hover:opacity-100 motion-safe:hover:-translate-x-0.5',
    lift: 'inline-block rounded-sm font-medium text-gray-900 transition duration-200 will-change-transform motion-safe:hover:-translate-y-0.5 dark:text-white',
    inline: 'rounded-sm font-medium text-indigo-700 underline decoration-indigo-700/30 underline-offset-2 transition duration-200 hover:text-indigo-600 hover:no-underline dark:text-indigo-300 dark:decoration-indigo-300/30',
    underline: 'group relative inline-block rounded-sm text-black/80 transition duration-200 hover:text-black dark:text-white/80 dark:hover:text-white',
    icon: 'inline-flex items-center gap-1.5 rounded-sm text-sm font-medium transition duration-200',
    chip: 'inline-flex items-center gap-2 rounded-full bg-white/50 py-2 pr-4 pl-3.5 text-sm text-slate-500 ring-1 ring-slate-200 transition duration-200 will-change-transform hover:bg-white/70 hover:text-black hover:ring-slate-200 motion-safe:hover:scale-105 2xl:py-2.5 2xl:pr-5 2xl:pl-4 2xl:text-base dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80 dark:hover:bg-cloud/50 dark:hover:text-white dark:hover:ring-slate-700',
  };

  // Farben für Pfeil- und Symbolverweise (Vorlage: neutral, in Produktkarten blau, smaragd, himmelblau; Karten indigo)
  const tones = {
    neutral: 'text-gray-700 hover:text-gray-900 dark:text-slate-300 dark:hover:text-white',
    indigo: 'text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300',
    blue: 'text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300',
    emerald: 'text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300',
    sky: 'text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300',
  };

  const toned = $derived(variant === 'arrow' || variant === 'icon');
</script>

<a
  {href}
  data-el={ids[variant]}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
  class={[
    variants[variant],
    toned && tones[tone],
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night',
    className,
  ]}
  {...rest}
>
  {#if variant === 'back'}
    <ArrowIcon class="size-3 -scale-x-100" />
    <span class="text-sm">{@render children()}</span>
  {:else if variant === 'arrow'}
    {@render children()}
    <span class="transition duration-200 will-change-transform motion-safe:group-hover:translate-x-1">
      <ArrowIcon class="size-3.5" />
    </span>
  {:else if variant === 'underline'}
    {@render children()}
    <span
      class="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
      aria-hidden="true"
    ></span>
  {:else}
    {#if icon}<Icon name={icon} class={variant === 'chip' ? 'text-base 2xl:text-lg' : 'text-xs'} />{/if}
    {@render children()}
  {/if}
  {#if external}
    <Icon name="arrow-up-right-from-square" class="text-[0.65em] opacity-70" />
    <span class="sr-only">(öffnet in neuem Fenster)</span>
  {/if}
</a>
