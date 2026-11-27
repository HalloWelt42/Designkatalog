<script>
  // Untere Leiste für Telefon und Tablet (unter lg): Glasfläche wie das Menü-Glasblatt, vier Bereiche des
  // Leitstands mit Symbol und Beschriftung (mindestens 44 px hoch), aktiver Bereich in der Offen-Farbe.
  // Bei aktiver Warnung trägt "Werte" einen bernsteinfarbenen Punkt.
  import { Icon } from '@designkatalog/mirage';

  /**
   * @type {{
   *   items: Array<{ key: string, label: string, icon: string, href: string, alert?: boolean }>,
   *   active?: string,
   *   onselect?: (key: string) => void
   * }}
   */
  let { items, active = '', onselect } = $props();
</script>

<nav
  data-el="mirage/mission-tabbar"
  aria-label="Bereiche des Leitstands"
  class="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 rounded-2xl bg-white/70 p-1.5 shadow-2xl ring-1 ring-gray-200/80 backdrop-blur-2xl min-[500px]:inset-x-3.5 lg:hidden dark:bg-black/50 dark:shadow-black/40 dark:ring-gray-700/70"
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
      <span class="relative">
        <Icon name={item.icon} class="text-[1.05rem]" />
        {#if item.alert}<span class="absolute -top-0.5 -right-1.5 size-2 rounded-full bg-amber-500 ring-2 ring-white dark:bg-amber-400 dark:ring-black" aria-hidden="true"></span>{/if}
      </span>
      {item.label}{#if item.alert}<span class="sr-only"> (Warnung aktiv)</span>{/if}
    </a>
  {/each}
</nav>
