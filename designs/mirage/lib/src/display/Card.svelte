<script>
  // mirage/card* - Kartenflächen der Vorlage (Vorgabe 1.2.3 Flächen, C1, C2).
  // muted: Standardkarte der Unterseiten (gray-100, dunkel mirage). panel: Startseiten-Panel (gray-200 60 %) mit Kopf aus
  // Überzeile und H2, schmal zentriert, ab 400 px linksbündig. deep: wie muted, dunkel #1a1a2e. bordered: weiße Karte mit
  // Rahmen und Schatten (Erweiterungen). inset: Innenfläche in Panels (weiß 50 %, dunkel slate-950 30 %).
  // Mit href wird die Karte zum Link mit dem Hover der Vorlage und sichtbarem Tastaturfokus.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'muted' | 'panel' | 'deep' | 'bordered' | 'inset',
   *   padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl',
   *   center?: boolean,
   *   href?: string,
   *   icon?: string,
   *   eyebrow?: string,
   *   title?: string,
   *   as?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'muted', padding, center = false, href, icon = '', eyebrow = '', title = '', as = 'div', class: className = '', children } = $props();

  const ids = {
    muted: 'mirage/card',
    panel: 'mirage/card-panel',
    deep: 'mirage/card-deep',
    bordered: 'mirage/card-bordered',
    inset: 'mirage/card-inset',
  };
  const surfaces = {
    muted: 'rounded-2xl bg-gray-100 dark:bg-mirage',
    panel: 'rounded-2xl bg-gray-200/60 dark:bg-mirage',
    deep: 'rounded-2xl bg-gray-100 dark:bg-deep',
    bordered: 'rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-slate-800/50',
    inset: 'rounded-2xl bg-white/50 dark:bg-slate-950/30',
  };
  // Hover, wenn die Karte ein Link ist (Werbe-/Hinweiskarte bzw. Erweiterungskarte)
  const hovers = {
    muted: 'transition duration-200 hover:bg-gray-200/70 hover:ring-1 hover:ring-black/60 dark:hover:bg-haiti dark:hover:ring-cloud',
    panel: 'transition duration-200 hover:bg-gray-200 dark:hover:bg-haiti',
    deep: 'transition duration-200 hover:bg-gray-200/70 hover:ring-1 hover:ring-black/60 dark:hover:bg-haiti dark:hover:ring-cloud',
    bordered: 'transition duration-200 hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-600',
    inset: 'transition duration-200 hover:bg-white/70 dark:hover:bg-slate-950/80',
  };
  const paddings = { none: '', sm: 'p-5', md: 'p-6', lg: 'p-8', xl: 'p-8 md:p-10', '2xl': 'p-12' };
  const defaultPadding = { muted: 'md', panel: 'xl', deep: 'lg', bordered: 'md', inset: 'sm' };

  const pad = $derived(paddings[padding ?? defaultPadding[variant]]);
</script>

{#snippet body()}
  {#if icon && center}
    <div class="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-white text-black ring-1 ring-black/5 dark:bg-gray-900 dark:text-white dark:ring-white/10">
      <Icon name={icon} class="text-[1.25rem]" />
    </div>
  {/if}
  {#if variant === 'panel' && (eyebrow || title)}
    <div class="flex flex-col items-center gap-1 text-center text-pretty 2xs:items-start 2xs:text-left">
      {#if eyebrow}<p class="text-lg text-gray-600 lg:text-xl dark:text-zinc-400">{eyebrow}</p>{/if}
      {#if title}<h2 class="text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white">{title}</h2>{/if}
    </div>
  {:else if title}
    <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
  {/if}
  {@render children?.()}
{/snippet}

{#if href}
  <a {href} data-el={ids[variant]} class={['h-full', 'block', surfaces[variant], hovers[variant], pad, center ? 'text-center' : '', FOCUS_RING, className]}>
    {@render body()}
  </a>
{:else}
  <svelte:element this={as} data-el={ids[variant]} class={['h-full', surfaces[variant], pad, center ? 'text-center' : '', className]}>
    {@render body()}
  </svelte:element>
{/if}
