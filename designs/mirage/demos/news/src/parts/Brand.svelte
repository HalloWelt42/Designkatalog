<script>
  // Wortmarke der Nachrichtenseite: Kachel mit Zeitungssymbol, Name, ab sm darunter das Datum.
  import { Icon } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';
  import { paper, todayLabel } from '../stories.js';
</script>

<a
  href={href()}
  data-el="mirage/news-brand"
  class="flex min-h-11 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
  aria-label="{paper.title}, zur Titelseite"
>
  <span class="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25 dark:shadow-none" aria-hidden="true">
    <Icon name="newspaper" class="text-[0.9rem]" />
  </span>
  <span class="flex flex-col leading-tight">
    <span class="text-lg font-bold tracking-tight text-gray-900 dark:text-white">{paper.title}</span>
    <span class="hidden text-xs text-gray-500 sm:block dark:text-gray-400">{todayLabel()}</span>
  </span>
</a>
