<script>
  // mirage/docs-sidebar - Doku-Navigation (G1): Gruppen als halbfette Zeilen mit Klapp-Pfeil, beim
  // Überfahren 2 px nach rechts auf hellem Grund, aktive Gruppe Violett-100 (dunkel Violett-950/50).
  // Seiten darunter mit linker 2 px Linie, die beim Überfahren violett wird; die aktuelle Seite hat
  // violette Linie und kräftige violette Schrift (dunkel weiß). Unterabschnitte klappen eine dritte,
  // kleinere Ebene auf. Gruppen mit der aktuellen Seite stehen offen; Klappen animiert die Höhe (250 ms).
  import { FOCUS_RING } from '../overlays/classes.js';
  import { collapse } from '../overlays/motion.js';
  import DocsChevron from './DocsChevron.svelte';

  /**
   * @typedef {{ title: string, href?: string, active?: boolean, items?: DocsPage[] }} DocsPage
   * @typedef {{ title: string, items: DocsPage[] }} DocsGroup
   * @type {{ groups: DocsGroup[], label?: string, class?: string, onnavigate?: (page: DocsPage) => void }}
   */
  let { groups, label = 'Doku', class: className = '', onnavigate } = $props();

  /** @type {Record<string, boolean>} */
  let toggled = $state({});

  /** @param {DocsPage} page @returns {boolean} */
  const containsActive = (page) => !!page.active || !!page.items?.some(containsActive);
  const isOpen = (key, hasActive) => toggled[key] ?? hasActive;
  const toggle = (key, hasActive) => (toggled[key] = !isOpen(key, hasActive));

  const page =
    'block w-full border-l-2 transition-all duration-200 hover:border-violet-400 dark:hover:border-violet-400/90';
  const pageIdle = 'border-gray-200 dark:border-white/10';
  const pageActive = 'border-violet-400 font-medium text-violet-800/80 dark:border-violet-400/90 dark:text-white';
</script>

<nav data-el="mirage/docs-sidebar" aria-label={label} class={['text-sm', className]}>
  <ul class="list-none">
    {#each groups as group, g (group.title)}
      {@const key = `g${g}`}
      {@const active = group.items.some(containsActive)}
      {@const open = isOpen(key, active)}
      <li class="group/doc mb-3">
        <button
          type="button"
          aria-expanded={open}
          class={[
            'mb-1.5 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left font-semibold transition duration-200 will-change-transform group-hover/doc:translate-x-0.5 group-hover/doc:bg-gray-50 dark:group-hover/doc:bg-gray-900/50',
            active ? 'bg-violet-100 text-black dark:bg-violet-950/50 dark:text-white' : '',
            FOCUS_RING,
          ]}
          onclick={() => toggle(key, active)}
        >
          <span>{group.title}</span>
          <DocsChevron {open} />
        </button>
        {#if open}
          <ul class="font-normal" transition:collapse>
            {#each group.items as item, p (item.title)}
              {#if item.items?.length}
                {@const subKey = `${key}-${p}`}
                {@const subActive = item.items.some(containsActive)}
                {@const subOpen = isOpen(subKey, subActive)}
                <li>
                  <button
                    type="button"
                    aria-expanded={subOpen}
                    class={[
                      'ml-3 flex w-full items-center gap-2 border-l-2 py-1.5 pl-3 text-left font-semibold text-gray-700 dark:text-gray-300',
                      subActive ? 'border-violet-400 dark:border-violet-400/90' : 'border-gray-200 dark:border-white/10',
                      FOCUS_RING,
                    ]}
                    onclick={() => toggle(subKey, subActive)}
                  >
                    <span>{item.title}</span>
                    <DocsChevron open={subOpen} />
                  </button>
                  {#if subOpen}
                    <ul class="mt-1" transition:collapse>
                      {#each item.items as leaf (leaf.title)}
                        <li>
                          <a
                            href={leaf.href ?? '#'}
                            aria-current={leaf.active ? 'page' : undefined}
                            class={[page, 'ml-6 py-1 pl-3 text-xs', leaf.active ? pageActive : pageIdle, FOCUS_RING]}
                            onclick={() => onnavigate?.(leaf)}
                          >
                            {leaf.title}
                          </a>
                        </li>
                      {/each}
                    </ul>
                  {/if}
                </li>
              {:else}
                <li>
                  <a
                    href={item.href ?? '#'}
                    aria-current={item.active ? 'page' : undefined}
                    class={[page, 'ml-3 py-1.5 pl-3', item.active ? pageActive : pageIdle, FOCUS_RING]}
                    onclick={() => onnavigate?.(item)}
                  >
                    {item.title}
                  </a>
                </li>
              {/if}
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
