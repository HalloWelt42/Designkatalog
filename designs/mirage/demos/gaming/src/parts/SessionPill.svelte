<script>
  // Laufende Sitzung in der Kopfleiste (ab lg): Pille mit Lebend-Punkt, Spieltitel, Uhr und Anhalten-Taste.
  // Unter lg übernimmt der Streifen über der unteren Leiste diese Aufgabe.
  import { IconButton, LiveDot } from '@designkatalog/mirage';
  import { session, stop } from '../lib/store.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { formatClock } from '../data.js';
</script>

{#if session.game}
  <div
    data-el="mirage/gaming-session"
    class="hidden items-center gap-2.5 rounded-full bg-emerald-100/80 py-1 pr-1 pl-3.5 text-sm text-emerald-800 lg:flex dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-400/20 dark:ring-inset"
    role="status"
  >
    <LiveDot />
    <a href={href('spiel', session.game.id)} class="max-w-40 truncate font-medium hover:underline">{session.game.title}</a>
    <span class="tabular-nums">{formatClock(session.elapsed)}</span>
    <IconButton label="Sitzung beenden" icon="stop" variant="ghost" size="sm" shape="round" onclick={stop} class="text-emerald-800! hover:bg-emerald-200/70! dark:text-emerald-300! dark:hover:bg-emerald-400/15!" />
  </div>
{/if}
