<script>
  // dateiregie/gaming-session-strip - Sitzungsband am Telefon über der unteren Leiste, solange ein Spiel läuft:
  // Leuchte, Titel als Verweis zum Spiel, Uhr der Sitzung in Chakra Petch und Beenden in Gefahrfarbe mit 44 px.
  import { Button, StatusLight } from '@designkatalog/dateiregie';
  import { formatClock, gameById } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { session, stopSession } from '../lib/store.svelte.js';

  const game = $derived(gameById(session.gameId));
</script>

{#if game}
  <section data-el="dateiregie/gaming-session-strip" aria-label="Laufende Sitzung" class="flex items-center gap-3 border-t border-dr-rand bg-dr-flaeche px-3 py-1.5">
    <StatusLight tone="gut" />
    <a href={hrefFor('spiel', game.id)} class="dr-fokus grid min-h-dr-h3 min-w-0 flex-1 content-center rounded-dr-r2 text-dr-text no-underline">
      <span class="truncate font-semibold">{game.title}</span>
      <span class="text-dr-marke text-dr-text-2">läuft seit <span class="dr-zahl">{formatClock(session.seconds)}</span></span>
    </a>
    <Button variant="danger" size="lg" icon="stop" onclick={stopSession}>Beenden</Button>
  </section>
{/if}
