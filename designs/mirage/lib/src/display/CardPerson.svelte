<script>
  // mirage/card-person - Personenkarte groß (C23): smaragd-türkiser Verlauf mit Ring, Avatar 112 px, ab sm nebeneinander.
  // mirage/card-person-small - klein: gray-100 (dunkel mirage), Avatar 80 px, zentriert.
  // mirage/card-person-team - Beratung: gray-100 (dunkel #1a1a2e), Avatar 96 px, Kontakt-Links.
  // Avatare als Initialen (Vorgabe 6.2).
  import Icon from '../icons/Icon.svelte';
  import Avatar from './Avatar.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'large' | 'small' | 'team',
   *   name: string,
   *   role?: string,
   *   tone?: 'indigo' | 'emerald' | 'cyan' | 'amber' | 'rose' | 'slate',
   *   links?: Array<{ icon: string, label: string, href: string }>,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'large', name, role = '', tone = 'emerald', links = [], class: className = '', children } = $props();
</script>

{#if variant === 'large'}
  <div
    data-el="mirage/card-person"
    class={['h-full', 'rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 ring-1 ring-emerald-200 sm:flex sm:items-start sm:gap-8 dark:from-emerald-950/30 dark:to-teal-950/30 dark:ring-emerald-800/50', className]}
  >
    <Avatar {name} {tone} size="xl" class="mx-auto sm:mx-0" />
    <div class="mt-6 text-center sm:mt-0 sm:text-left">
      <h3 class="text-xl font-semibold">{name}</h3>
      {#if role}<p class="text-sm font-medium text-emerald-600 dark:text-emerald-400">{role}</p>{/if}
      {#if children}<p class="mt-3 text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    </div>
  </div>
{:else}
  <div
    data-el={variant === 'small' ? 'mirage/card-person-small' : 'mirage/card-person-team'}
    class={['h-full', 'rounded-2xl bg-gray-100 text-center', variant === 'small' ? 'p-6 dark:bg-mirage' : 'p-8 dark:bg-deep', className]}
  >
    <Avatar {name} {tone} size={variant === 'small' ? 'md' : 'lg'} class="mx-auto" />
    <h3 class="mt-4 font-semibold">{name}</h3>
    {#if role}<p class="text-sm text-gray-600 dark:text-gray-400">{role}</p>{/if}
    {#if children}<p class="mt-3 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    {#if links.length}
      <div class="mt-4 flex items-center justify-center gap-3">
        {#each links as link (link.href)}
          <a href={link.href} aria-label={link.label} class={['grid size-8 place-items-center rounded-full text-gray-400 transition hover:text-gray-600 dark:hover:text-gray-300', FOCUS_RING]}>
            <Icon name={link.icon} class="text-[1rem]" />
          </a>
        {/each}
      </div>
    {/if}
  </div>
{/if}
