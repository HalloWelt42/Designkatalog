<script>
  // Bewertungskarten der Startseite.
  // mirage/quote-card - Karte der Reihe oben (Vorgabe C8): Verlauf weiß zu gray-50 (dunkel slate-800 zu
  //   slate-900, je 50 %), feiner Rand, Zitat 14 px, Fuß mit Avatar 40 px (Initialen), Name, Rolle und
  //   optional runder Video-Knopf (rot getönt).
  // mirage/quote-card-small - Karte im Mauerwerk (Vorgabe C9): weiß (dunkel slate-800 50 %), 12 px Rundung,
  //   Avatar 28 px mit Verlauf Indigo zu Lila, Name optional als Link.
  // reveal übergibt die Einblendung (der Abschnitt setzt Versatz und Verzögerung).
  import Icon from '../icons/Icon.svelte';
  import { reveal as revealAction } from '../effects/reveal.js';
  import { initials } from './glyphs.js';

  /**
   * @type {{
   *   size?: 'large' | 'small',
   *   quote: string,
   *   name: string,
   *   role?: string,
   *   href?: string,
   *   video?: string,
   *   reveal?: import('../effects/reveal.js').RevealOptions | false,
   *   class?: string
   * }}
   */
  let { size = 'large', quote, name, role = '', href, video, reveal = false, class: className = '' } = $props();

  const motion = $derived(reveal === false ? { enabled: false } : reveal);
</script>

{#if size === 'small'}
  <div
    data-el="mirage/quote-card-small"
    class={['h-full', 'mb-4 break-inside-avoid rounded-xl border border-gray-200/60 bg-white p-4 dark:border-slate-700/60 dark:bg-slate-800/50', className]}
    use:revealAction={motion}
  >
    <blockquote class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">"{quote}"</blockquote>
    <div class="mt-3 flex items-center gap-2.5">
      <div
        class="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-xs font-medium text-white"
        aria-hidden="true"
      >
        {initials(name)}
      </div>
      <div class="min-w-0">
        {#if href}
          <a {href} class="block truncate text-xs font-medium text-gray-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">{name}</a>
        {:else}
          <div class="truncate text-xs font-medium text-gray-900 dark:text-white">{name}</div>
        {/if}
        {#if role}<div class="truncate text-xs text-gray-500 dark:text-gray-400">{role}</div>{/if}
      </div>
    </div>
  </div>
{:else}
  <div
    data-el="mirage/quote-card"
    class={['h-full',
      'relative flex flex-col rounded-2xl border border-gray-200/50 bg-gradient-to-b from-white to-gray-50/50 p-5 dark:border-slate-700/50 dark:from-slate-800/50 dark:to-slate-900/50',
      className,
    ]}
    use:revealAction={motion}
  >
    <blockquote class="flex-1">
      <p class="text-sm leading-relaxed text-gray-700 dark:text-gray-300">"{quote}"</p>
    </blockquote>
    <div class="mt-4 flex items-center gap-3">
      <div
        class="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-sm font-medium text-white"
        aria-hidden="true"
      >
        {initials(name)}
      </div>
      <div class="flex-1">
        <div class="text-sm font-medium text-gray-900 dark:text-white">{name}</div>
        {#if role}<div class="text-xs text-gray-500 dark:text-gray-400">{role}</div>{/if}
      </div>
      {#if video}
        <a
          href={video}
          class="grid size-8 place-items-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-400/60 focus-visible:outline-none dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
          aria-label="Video von {name} ansehen"
        >
          <Icon name="play" class="text-xs" />
        </a>
      {/if}
    </div>
  </div>
{/if}
