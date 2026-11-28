<script>
  // mirage/card-testimonial - Bewertungskarte oben (C8): Verlauf weiß zu gray-50, feiner Rahmen, Zitat, Fuß mit Avatar,
  // Name, Rolle und optional runder Video-Taste (B12).
  // mirage/card-feedback - Rückmeldung im Mauerwerk (C9): weiß mit Rahmen, kleiner Avatar, Name optional als Link.
  import Icon from '../icons/Icon.svelte';
  import Avatar from './Avatar.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'card' | 'feedback',
   *   name: string,
   *   role?: string,
   *   href?: string,
   *   tone?: 'indigo' | 'emerald' | 'cyan' | 'amber' | 'rose' | 'slate',
   *   video?: string,
   *   videoLabel?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'card', name, role = '', href = '', tone = 'indigo', video = '', videoLabel = 'Video ansehen', class: className = '', children } = $props();
</script>

{#if variant === 'card'}
  <figure
    data-el="mirage/card-testimonial"
    class={['h-full', 'relative flex flex-col rounded-2xl border border-gray-200/50 bg-gradient-to-b from-white to-gray-50/50 p-5 dark:border-slate-700/50 dark:from-slate-800/50 dark:to-slate-900/50', className]}
  >
    <blockquote class="flex-1">
      <p class="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{@render children()}</p>
    </blockquote>
    <figcaption class="mt-4 flex items-center gap-3">
      <Avatar {name} {tone} size="sm" />
      <div class="min-w-0 flex-1">
        <div class="truncate text-sm font-medium text-gray-900 dark:text-white">{name}</div>
        {#if role}<div class="truncate text-xs text-gray-500 dark:text-gray-400">{role}</div>{/if}
      </div>
      {#if video}
        <a
          href={video}
          aria-label={videoLabel}
          class={['grid size-8 place-items-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40', FOCUS_RING]}
        >
          <Icon name="play" class="text-[0.875rem]" />
        </a>
      {/if}
    </figcaption>
  </figure>
{:else}
  <figure
    data-el="mirage/card-feedback"
    class={['h-full', 'mb-4 break-inside-avoid rounded-xl border border-gray-200/60 bg-white p-4 dark:border-slate-700/60 dark:bg-slate-800/50', className]}
  >
    <blockquote class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{@render children()}</blockquote>
    <figcaption class="mt-3 flex items-center gap-2.5">
      <Avatar {name} {tone} size="xs" />
      <div class="min-w-0">
        {#if href}
          <a {href} class={['block truncate rounded-sm text-xs font-medium text-gray-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400', FOCUS_RING]}>{name}</a>
        {:else}
          <div class="truncate text-xs font-medium text-gray-900 dark:text-white">{name}</div>
        {/if}
        {#if role}<div class="truncate text-xs text-gray-500 dark:text-gray-400">{role}</div>{/if}
      </div>
    </figcaption>
  </figure>
{/if}
