<script>
  // Eilmeldungsband ganz oben, gebaut wie das Ankündigungsband in Rot: warmer Verlauf, rote Marke mit Pulspunkt,
  // Meldung als Link zum Artikel, rechts eine Taste zum Ausblenden (gilt für diese Sitzung).
  import { Icon, ArrowIcon } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ text: string, storyId: string, ondismiss: () => void }} */
  let { text, storyId, ondismiss } = $props();
</script>

<div
  data-el="mirage/news-breaking"
  role="region"
  aria-label="Eilmeldung"
  class="relative z-30 flex items-stretch bg-gradient-to-tl from-red-100 to-gray-200/60 dark:from-red-950/70 dark:to-gray-950/50"
>
  <a
    href={href({ seite: 'artikel', id: storyId })}
    class="group flex min-h-11 min-w-0 flex-1 flex-col gap-1.5 px-5 py-2.5 focus-visible:ring-2 focus-visible:ring-red-500/60 focus-visible:outline-none focus-visible:ring-inset sm:flex-row sm:items-center sm:justify-center sm:gap-3"
  >
    <span class="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold tracking-wider text-white uppercase">
      <span class="relative flex size-2" aria-hidden="true">
        <span class="absolute inline-flex size-full rounded-full bg-white opacity-75 motion-safe:animate-ping"></span>
        <span class="relative inline-flex size-2 rounded-full bg-white"></span>
      </span>
      Eilmeldung
    </span>
    <span class="flex min-w-0 items-center gap-2 text-sm font-medium text-pretty text-red-950 dark:text-red-50">
      <span class="transition duration-200 will-change-transform motion-safe:group-hover:-translate-x-0.5">{text}</span>
      <span class="shrink-0 transition duration-200 will-change-transform motion-safe:group-hover:translate-x-0.5"><ArrowIcon class="size-3" /></span>
    </span>
  </a>
  <button
    type="button"
    onclick={ondismiss}
    aria-label="Eilmeldung ausblenden"
    class="grid w-12 shrink-0 place-items-center text-red-900/60 transition duration-200 hover:bg-white/40 hover:text-red-900 focus-visible:ring-2 focus-visible:ring-red-500/60 focus-visible:outline-none focus-visible:ring-inset dark:text-red-100/60 dark:hover:bg-white/5 dark:hover:text-white"
  >
    <Icon name="xmark" />
  </button>
</div>
