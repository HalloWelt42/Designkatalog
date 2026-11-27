<script>
  // Untere Leiste für Telefon und Tablet (unter lg): Glasfläche wie das Menü-Glasblatt, vier Ziele mit
  // Symbol und Beschriftung (je mindestens 44 px hoch), das aktive Ziel in der Offen-Farbe (violett, dunkel Cloud).
  // Läuft ein Spiel, sitzt darüber ein schmaler Streifen mit Uhr und Anhalten-Taste.
  import { Icon, IconButton, LiveDot } from '@designkatalog/mirage';
  import { session, stop } from '../lib/store.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { formatClock } from '../data.js';

  /**
   * @type {{
   *   items: Array<{ key: string, label: string, icon: string, href: string }>,
   *   active?: string,
   *   onselect?: (key: string) => void
   * }}
   */
  let { items, active = '', onselect } = $props();
</script>

<div data-el="mirage/gaming-tabbar" class="fixed inset-x-3 bottom-3 z-40 flex flex-col gap-2 min-[500px]:inset-x-3.5 lg:hidden">
  {#if session.game}
    <div class="flex items-center gap-3 rounded-2xl bg-white/70 py-1.5 pr-1.5 pl-4 shadow-2xl ring-1 ring-gray-200/80 backdrop-blur-2xl dark:bg-black/50 dark:shadow-black/40 dark:ring-gray-700/70">
      <LiveDot />
      <a href={href('spiel', session.game.id)} class="min-w-0 grow truncate text-sm font-medium text-gray-900 dark:text-white">{session.game.title}</a>
      <span class="text-sm text-gray-600 tabular-nums dark:text-zinc-400">{formatClock(session.elapsed)}</span>
      <IconButton label="Sitzung beenden" icon="stop" variant="soft" shape="round" class="size-11!" onclick={stop} />
    </div>
  {/if}
  <nav
    aria-label="Bereiche"
    class="grid grid-cols-4 rounded-2xl bg-white/70 p-1.5 shadow-2xl ring-1 ring-gray-200/80 backdrop-blur-2xl dark:bg-black/50 dark:shadow-black/40 dark:ring-gray-700/70"
  >
    {#each items as item (item.key)}
      {@const current = item.key === active}
      <a
        href={item.href}
        aria-current={current ? 'page' : undefined}
        onclick={() => onselect?.(item.key)}
        class={[
          'relative flex min-h-13 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium transition duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
          current ? 'bg-violet-300/40 text-violet-900 dark:bg-cloud dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
        ]}
      >
        <Icon name={item.icon} class="text-[1.05rem]" />
        {item.label}
      </a>
    {/each}
  </nav>
</div>
