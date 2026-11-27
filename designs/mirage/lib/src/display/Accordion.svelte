<script>
  // mirage/accordion - Akkordeon im Stil der FAQ-Karten (E8): Raster Nummer 28.8 px, Frage, Pfeilkreis 36 px.
  // Geschlossen Ring gray-200, Hover gray-100; offen Ring black 10 % und Grund gray-100 (dunkel Ring white 20 %, Grund
  // gray-900 50 %). Pfeil dreht 180 Grad (300 ms), Antwort klappt mit animierter Höhe auf (250 ms).
  // Die ganze Kopfzeile ist eine Taste (Tastatur, aria-expanded). multiple erlaubt mehrere offene Einträge.
  import { slide } from 'svelte/transition';
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   items: Array<{ title: string, text?: string, content?: import('svelte').Snippet }>,
   *   multiple?: boolean,
   *   numbered?: boolean,
   *   open?: number[],
   *   class?: string
   * }}
   */
  let { items, multiple = false, numbered = true, open = $bindable([]), class: className = '' } = $props();

  const uid = $props.id();
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function toggle(i) {
    if (open.includes(i)) open = open.filter((n) => n !== i);
    else open = multiple ? [...open, i] : [i];
  }
  const number = (i) => String(i + 1).padStart(2, '0');
</script>

<div data-el="mirage/accordion" class={['mx-auto flex w-full max-w-2xl flex-col items-stretch gap-4', className]}>
  {#each items as item, i (i)}
    {@const isOpen = open.includes(i)}
    <div
      class={[
        'group/faq-card rounded-2xl ring-1 transition-all duration-200',
        isOpen ? 'bg-gray-100 ring-black/10 dark:bg-gray-900/50 dark:ring-white/20' : 'ring-gray-200 hover:bg-gray-100 dark:ring-white/20 dark:hover:bg-gray-900/50',
      ]}
    >
      <h3>
        <button
          type="button"
          id="{uid}-head-{i}"
          aria-expanded={isOpen}
          aria-controls="{uid}-panel-{i}"
          onclick={() => toggle(i)}
          class={[
            'grid w-full cursor-pointer gap-x-3 rounded-2xl px-5 py-5 text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60',
            numbered ? 'grid-cols-[1.8rem_minmax(0,1fr)_2.5rem]' : 'grid-cols-[minmax(0,1fr)_2.5rem]',
          ]}
        >
          {#if numbered}<span class="self-center text-lg font-light text-gray-400">{number(i)}</span>{/if}
          <span class="self-center font-semibold">{item.title}</span>
          <span
            class={[
              'grid size-9 shrink-0 place-items-center rounded-full transition duration-300',
              isOpen
                ? 'bg-gray-200 dark:bg-gray-900/70'
                : 'bg-gray-100 text-chevron group-hover/faq-card:bg-gray-200 dark:bg-gray-900/70 dark:text-gray-400 dark:group-hover/faq-card:bg-gray-900/70',
            ]}
          >
            <span class={['grid place-items-center transition-transform duration-300 will-change-transform', isOpen ? 'rotate-180' : '']}>
              <Icon name="chevron-down" class="text-[0.875rem]" />
            </span>
          </span>
        </button>
      </h3>
      {#if isOpen}
        <div
          id="{uid}-panel-{i}"
          role="region"
          aria-labelledby="{uid}-head-{i}"
          transition:slide={{ duration: reduce ? 0 : 250 }}
          class={['grid gap-x-3 px-5', numbered ? 'grid-cols-[1.8rem_minmax(0,1fr)_2.5rem]' : 'grid-cols-[minmax(0,1fr)_2.5rem]']}
        >
          <div class={['pb-5 text-gray-600 dark:text-gray-500', numbered ? 'col-start-2' : 'col-start-1']}>
            {#if item.content}{@render item.content()}{:else}{item.text}{/if}
          </div>
        </div>
      {/if}
    </div>
  {/each}
</div>
