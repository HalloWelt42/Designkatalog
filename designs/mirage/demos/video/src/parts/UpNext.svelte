<script>
  // Als Nächstes: nächste Folgen der Reihe, dann Passendes. Waagrechte Karten mit Vorschaubild und Angaben.
  import { detailsOf, formatMinutes } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { watch } from '../lib/watch.svelte.js';
  import Thumb from './Thumb.svelte';

  /** @type {{ items: import('../data.js').Item[], title?: string, class?: string }} */
  let { items, title = 'Als Nächstes', class: className = '' } = $props();
</script>

<section data-el="mirage/video-up-next" aria-labelledby="als-naechstes" class={className}>
  <h2 id="als-naechstes" class="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
  <ul class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
    {#each items as item (item.id)}
      <!-- unter 17rem Breite (große Schrift am Telefon) steht das Bild über dem Text -->
      <li class="@container">
        <a
          href={hrefFor('abspielen', item.id)}
          class="group flex items-center gap-3 rounded-xl p-1.5 @max-[17rem]:flex-col @max-[17rem]:items-stretch transition duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:bg-mirage"
        >
          <Thumb seed={item.id} badge={formatMinutes(item.minutes)} ratio={watch.ratio(item.id)} class="w-36 shrink-0 rounded-lg @max-[17rem]:w-full" />
          <span class="min-w-0">
            <span class="line-clamp-2 text-sm leading-snug font-semibold text-gray-900 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">{item.title}</span>
            <span class="mt-0.5 block truncate text-xs text-gray-500 dark:text-zinc-400">{item.episode ?? item.kind} · {detailsOf(item.id).year}</span>
          </span>
        </a>
      </li>
    {/each}
  </ul>
</section>
