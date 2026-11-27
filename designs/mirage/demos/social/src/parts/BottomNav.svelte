<script>
  // Seitenteil mirage/social-bottom-nav - untere Navigationsleiste am Telefon: fünf Ziele mit Symbol, kurzer Beschriftung
  // und Zähler; aktiver Eintrag violett mit Pille hinter dem Symbol. Glasfläche, Abstand für den Rand des Geräts.
  import { Icon } from '@designkatalog/mirage';
  import CountBadge from './CountBadge.svelte';
  import { navItems } from '../lib/nav.svelte.js';
  import { FOCUS } from '../lib/classes.js';

  const items = $derived(navItems().filter((item) => item.phone));
</script>

<nav
  data-el="mirage/social-bottom-nav"
  aria-label="Hauptnavigation"
  class="fixed inset-x-0 bottom-0 z-40 border-t border-t-gray-200/80 bg-white/80 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl md:hidden dark:border-t-gray-700/70 dark:bg-black/60"
>
  <ul class="grid grid-cols-5">
    {#each items as item (item.view)}
      <li>
        <a
          href={item.href}
          aria-current={item.active ? 'page' : undefined}
          class={[
            'relative flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] transition duration-200',
            item.active ? 'font-medium text-violet-700 dark:text-violet-300' : 'text-gray-500 active:text-gray-900 dark:text-zinc-400 dark:active:text-white',
            FOCUS,
          ]}
        >
          <span
            class={['relative grid h-8 w-14 place-items-center rounded-full transition duration-200', item.active ? 'bg-violet-100 dark:bg-violet-950/60' : '']}
            aria-hidden="true"
          >
            <Icon name={item.icon} class="text-[1.1rem]" />
          </span>
          <span class="max-w-full truncate px-0.5">{item.label}</span>
          {#if item.count}
            <span class="absolute top-1.5 left-1/2 ml-2"><CountBadge count={item.count} label={item.countLabel} /></span>
          {/if}
        </a>
      </li>
    {/each}
  </ul>
</nav>
