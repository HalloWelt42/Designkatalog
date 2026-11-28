<script>
  // Laufende Sitzung: Lampe, Spieltitel, Uhr in Mono und Anhalten. In der Kopfleiste knapp (variant head),
  // am Telefon als Streifen über der unteren Leiste (variant strip). Ohne Sitzung zeichnet es nichts.
  import { StatusDot, IconButton, Button } from '@designkatalog/strukturblick';
  import { session, stopSession } from '../lib/store.svelte.js';
  import { gameById, formatClock } from '../data.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ variant?: 'head' | 'strip' }} */
  let { variant = 'head' } = $props();

  const game = $derived(session.gameId ? gameById(session.gameId) : null);
</script>

{#if game}
  {#if variant === 'head'}
    <div data-el="strukturblick/gaming-session" class="flex min-w-0 items-center gap-2 bg-sb-mulde py-1 pr-1 pl-3 sb-mulde" role="status">
      <StatusDot tone="good" label="Sitzung läuft" />
      <a href={href('spiel', game.id)} class="max-w-48 truncate text-sb-klein font-semibold text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">{game.title}</a>
      <span class="font-sb-mono text-sb-klein whitespace-nowrap tabular-nums">{formatClock(session.seconds)}</span>
      <IconButton icon="stop" label="Sitzung beenden" size="sm" onclick={stopSession} />
    </div>
  {:else}
    <div data-el="strukturblick/gaming-session" class="flex min-w-0 items-center gap-3 bg-sb-panel px-3 py-1.5 sb-linie-oben" role="status">
      <StatusDot tone="good" label="Sitzung läuft" />
      <span class="flex min-w-0 flex-1 flex-col">
        <a href={href('spiel', game.id)} class="truncate text-sb-klein font-semibold text-sb-text-1 no-underline">{game.title}</a>
        <span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3 tabular-nums">läuft seit {formatClock(session.seconds)}</span>
      </span>
      <Button icon="stop" size="lg" onclick={stopSession}>Beenden</Button>
    </div>
  {/if}
{/if}
