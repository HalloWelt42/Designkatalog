<script>
  // Spielkarte: Titelbild in der Mulde, Titel mit Bewertung, Genre und Spielerzahl, Fortschritt als Balken,
  // im Fuß Spielzeit, zuletzt gespielt und Merken. Die ganze Karte führt zur Spielseite.
  import { Card, Badge, Meter, IconButton, Icon } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { isSaved, toggleSaved, session } from '../lib/store.svelte.js';
  import { formatRating, lastPlayedLabel } from '../data.js';

  /** @type {{ game: any }} */
  let { game } = $props();

  const saved = $derived(isSaved(game.id));
</script>

<div data-el="strukturblick/gaming-game-card" class="h-full min-w-0">
  <Card href={href('spiel', game.id)} title={game.title} titleSize="titel" ratio="photo">
    {#snippet cover()}<Bild bild={bildFuer(game.id)} alt="" eager />{/snippet}
    {#snippet aside()}
      <span class="flex items-center gap-1 font-sb-mono text-sb-klein font-normal whitespace-nowrap text-sb-text-2" title="Bewertung">
        <Icon name="star" class="text-sb-zweit" />{formatRating(game.rating)}
      </span>
    {/snippet}
    <div class="flex flex-wrap items-center gap-2 text-sb-klein text-sb-text-3">
      <Badge tone="second" font="sans">{game.genre}</Badge>
      <span class="whitespace-nowrap"><Icon name="user" /> {game.players}</span>
      {#if session.gameId === game.id}<Badge tone="good" font="sans" icon="play">läuft</Badge>{/if}
    </div>
    <div class="mt-3 flex items-center gap-2 text-sb-marke text-sb-text-3">
      <span>Fortschritt</span>
      <span class="ml-auto font-sb-mono whitespace-nowrap text-sb-text-2">{game.progress} %</span>
    </div>
    <Meter value={game.progress} size="sm" tone={game.progress === 100 ? 'good' : 'accent'} label="Fortschritt {game.title}" class="mt-1" />
    {#snippet footer()}
      <span class="font-sb-mono text-sb-klein whitespace-nowrap">{game.hours} h</span>
      <span class="text-sb-marke text-sb-text-3">{lastPlayedLabel(game.daysAgo)}</span>
      <span class="relative z-1 ml-auto">
        <IconButton
          icon="bookmark"
          iconVariant={saved ? 'solid' : 'regular'}
          label={saved ? `${game.title} gemerkt, nicht mehr merken` : `${game.title} merken`}
          pressed={saved}
          variant="quiet"
          size={layout.small}
          onclick={() => toggleSaved(game.id)}
        />
      </span>
    {/snippet}
  </Card>
</div>
