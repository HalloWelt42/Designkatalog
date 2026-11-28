<script>
  // dateiregie/gaming-game-card - Spielkarte: Karte der Bibliothek mit Titelbild (16:9), Genre als Schildchen, Titel als
  // Verweis über die ganze Karte, Spielzeit und zuletzt gespielt, Fortschritt als Balken mit Prozent; im Fuß Spielen
  // (läuft das Spiel, Beenden in Gefahrfarbe) und Merken als Umschalter. Karten einer Reihe enden gleich hoch.
  import { Badge, Button, Card, IconButton, Progress } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { lastPlayedLabel } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { isSaved, session, startSession, stopSession, toggleSaved } from '../lib/store.svelte.js';
  import GenreBadge from './GenreBadge.svelte';

  /** @type {{ game: ReturnType<typeof import('../data.js').gameById> & {}, size?: 'md' | 'lg', class?: string }} */
  let { game, size = 'md', class: className = '' } = $props();

  const running = $derived(session.gameId === game.id);
  const saved = $derived(isSaved(game.id));
  const image = $derived(bildFuer(game.id));
</script>

{#snippet coverImage()}<Bild bild={image} alt="Titelbild {game.title}" />{/snippet}

<div data-el="dateiregie/gaming-game-card" class={['h-full min-w-0', className]}>
  <Card title={game.title} href={hrefFor('spiel', game.id)} text="{game.hours} h gespielt · {lastPlayedLabel(game.daysAgo)}" ratio="video" placeholder={!image} cover={image ? coverImage : undefined}>
    {#snippet badge()}
      <GenreBadge genre={game.genre} />
      {#if running}<Badge tone="gut" icon="play">Läuft</Badge>{:else if game.progress === 100}<Badge tone="akzent" icon="circle-check">Abgeschlossen</Badge>{/if}
    {/snippet}
    <div class="mt-1 grid gap-1">
      <span class="flex justify-between text-dr-marke text-dr-text-2"><span>Fortschritt</span><span class="dr-zahl">{game.progress} %</span></span>
      <Progress value={game.progress} label="Fortschritt in {game.title}" tone={game.progress === 100 ? 'gut' : 'akzent'} />
    </div>
    {#snippet footer()}
      {#if running}
        <Button {size} variant="danger" icon="stop" onclick={stopSession}>Beenden</Button>
      {:else}
        <Button {size} icon="play" onclick={() => startSession(game.id)}>Spielen</Button>
      {/if}
      <IconButton
        icon="bookmark"
        iconVariant={saved ? 'solid' : 'regular'}
        label={saved ? `${game.title} nicht mehr merken` : `${game.title} merken`}
        variant="quiet"
        {size}
        pressed={saved}
        class="ml-auto"
        onclick={() => toggleSaved(game.id)}
      />
    {/snippet}
  </Card>
</div>
