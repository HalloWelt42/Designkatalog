<script>
  // Karte im Raster: Vorschaubild 16:9 mit Laufzeit, Titel, Art und Folge. Beim Überfahren hebt sie sich leicht,
  // ein Glas-Abspielknopf erscheint; die Merken-Taste sitzt oben rechts im Bild.
  import { Icon } from '@designkatalog/mirage';
  import { formatMinutes } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { toasts, watch } from '../lib/watch.svelte.js';
  import Thumb from './Thumb.svelte';

  /** @type {{ item: import('../data.js').Item }} */
  let { item } = $props();

  const saved = $derived(watch.saved.has(item.id));

  function toggle() {
    const now = watch.toggleSaved(item.id);
    toasts.push({ tone: 'success', title: now ? 'Gemerkt' : 'Aus der Liste entfernt', text: item.title });
  }
</script>

<article data-el="mirage/video-card" class="group relative">
  <a href={hrefFor('abspielen', item.id)} class="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400/70">
    <Thumb seed={item.id} badge={formatMinutes(item.minutes)} ratio={watch.ratio(item.id)} class="rounded-xl transition duration-300 will-change-transform group-hover:ring-black/15 motion-safe:group-hover:-translate-y-1 dark:group-hover:ring-cloud">
      <span class="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true">
        <span class="grid size-11 place-items-center rounded-full bg-black/25 text-white ring-1 ring-white/20 backdrop-blur-sm"><Icon name="play" class="translate-x-px" /></span>
      </span>
    </Thumb>
    <h3 class="mt-2.5 line-clamp-2 text-sm leading-snug font-semibold text-gray-900 dark:text-white">{item.title}</h3>
    <p class="mt-0.5 truncate text-xs text-gray-500 dark:text-zinc-400">{item.kind}{#if item.episode} · {item.episode}{/if}</p>
  </a>
  <button
    type="button"
    aria-pressed={saved}
    aria-label={saved ? `${item.title} aus der Liste entfernen` : `${item.title} merken`}
    title={saved ? 'Aus der Liste entfernen' : 'Merken'}
    onclick={toggle}
    class={[
      'absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full text-white transition duration-200 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-violet-400/70 motion-safe:group-hover:-translate-y-1',
      saved ? 'bg-violet-500/80 opacity-100 backdrop-blur-sm' : 'bg-black/30 opacity-0 backdrop-blur-sm group-hover:opacity-100 hover:bg-black/50 pointer-coarse:opacity-100',
    ]}
  >
    <Icon name={saved ? 'check' : 'plus'} />
  </button>
</article>
