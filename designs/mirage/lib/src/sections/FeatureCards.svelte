<script>
  // mirage/feature-cards - Merkmalskarten-Raster der Unterseiten (Vorgabe C3): ein-, ab md zwei-, ab lg
  // dreispaltig, Spaltenabstand 32 px, Zeilenabstand 48 px, weil jede Icon-Kachel 24 px über die Oberkante
  // ihrer Karte ragt. Karten steigen beim Hereinrollen gestaffelt auf und wachsen (0.7 s, backOut, 0.1 s).
  // mirage/feature-cards-item - eine Karte: Fläche gray-100 (dunkel mirage), Kachel 48 px mint (dunkel
  // slate-800), Titel 18 px, Text gray-600. Inline-Code im Text über das Feld code.
  import Icon from '../icons/Icon.svelte';
  import { reveal } from '../effects/reveal.js';

  /**
   * @type {{
   *   items: Array<{ icon: string, title: string, text: string, code?: string }>,
   *   class?: string
   * }}
   */
  let { items, class: className = 'pt-6' } = $props();
</script>

<div
  data-el="mirage/feature-cards"
  class={['grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3', className]}
  use:reveal={{ targets: 'children', y: 10, scale: 0.8, duration: 0.7, ease: 'backOut', stagger: 0.1 }}
>
  {#each items as item (item.title)}
    <div
      data-el="mirage/feature-cards-item"
      class="h-full flex flex-col items-center rounded-2xl bg-gray-100 px-7 pb-8 text-center text-pretty will-change-transform dark:bg-mirage"
    >
      <div class="-mt-6">
        <div class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#cbe7d8] text-gray-800 dark:bg-slate-800 dark:text-white">
          <Icon name={item.icon} class="text-xl" />
        </div>
      </div>
      <div class="pt-6">
        <h3 class="text-lg font-medium">{item.title}</h3>
        <p class="pt-2 text-gray-600 dark:text-gray-400">
          {item.text}
          {#if item.code}<code class="rounded bg-gray-200 px-1.5 py-0.5 text-sm dark:bg-slate-700">{item.code}</code>{/if}
        </p>
      </div>
    </div>
  {/each}
</div>
