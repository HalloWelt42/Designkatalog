<script>
  // Untere Navigation am Telefon: vier Bereiche mit Symbol und kurzer Beschriftung, Glasfläche, sichere Zone unten.
  import { Icon } from '@designkatalog/mirage';
  import { hrefFor, route } from '../lib/router.svelte.js';
  import { sections, sectionOf } from '../lib/sections.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const active = $derived(sectionOf(route.seite));
</script>

<nav
  data-el="mirage/music-bottom-nav"
  aria-label="Hauptnavigation"
  class={['border-t border-t-gray-200/80 bg-white/75 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl dark:border-t-gray-700/70 dark:bg-black/60', className]}
>
  <ul class="grid grid-cols-4">
    {#each sections as section (section.id)}
      {@const on = active === section.id}
      <li>
        <a
          href={hrefFor(section.id)}
          aria-current={on ? 'page' : undefined}
          class={['flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition duration-200 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-violet-400/70', on ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-zinc-400']}
        >
          <span class={['grid h-7 w-12 place-items-center rounded-full transition duration-200', on ? 'bg-violet-300/70 dark:bg-cloud' : '']}>
            <Icon name={section.icon} class="text-[1rem]" />
          </span>
          {section.short ?? section.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>
