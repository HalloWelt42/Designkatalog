<script>
  // dateiregie/gaming-continue - Tafel "Weiterspielen": Titelbild des zuletzt gespielten, nicht abgeschlossenen Spiels,
  // daneben Genre, Titel, Kurztext, Fortschritt mit Prozent und die Knöpfe Weiterspielen (Primärknopf; läuft es schon,
  // Beenden in Gefahrfarbe) und Zum Spiel. Ab 40rem Tafelbreite nebeneinander.
  import { AspectRatio, Button, Panel, Progress } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { lastPlayedLabel } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { session, startSession, stopSession } from '../lib/store.svelte.js';
  import GenreBadge from './GenreBadge.svelte';

  /** @type {{ game: ReturnType<typeof import('../data.js').gameById> & {}, size?: 'md' | 'lg', class?: string }} */
  let { game, size = 'md', class: className = '' } = $props();

  const running = $derived(session.gameId === game.id);
  const image = $derived(bildFuer(game.id));
</script>

{#snippet coverImage()}<Bild bild={image} alt="Titelbild {game.title}" eager />{/snippet}

<div data-el="dateiregie/gaming-continue" class={['min-w-0', className]}>
  <Panel title="Weiterspielen" icon="gamepad">
    <div class="grid items-center gap-4 @min-[40rem]/tafel:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <AspectRatio ratio="video" label="Ohne Bild" cover={image ? coverImage : undefined} />
      <div class="grid min-w-0 gap-3">
        <div class="grid justify-items-start gap-1.5">
          <GenreBadge genre={game.genre} />
          <h2 class="text-dr-titel font-bold text-dr-text dr-umbruch">{game.title}</h2>
          <p class="dr-klein">{game.text}</p>
        </div>
        <div class="grid gap-1">
          <span class="flex justify-between text-dr-marke text-dr-text-2">
            <span>{game.hours} h gespielt · {lastPlayedLabel(game.daysAgo)}</span><span class="dr-zahl whitespace-nowrap">{game.progress} %</span>
          </span>
          <Progress value={game.progress} label="Fortschritt in {game.title}" />
        </div>
        <div class="flex flex-wrap gap-2">
          {#if running}
            <Button variant="danger" {size} icon="stop" onclick={stopSession}>Sitzung beenden</Button>
          {:else}
            <Button variant="primary" {size} icon="play" onclick={() => startSession(game.id)}>Weiterspielen</Button>
          {/if}
          <Button {size} icon="arrow-right" href={hrefFor('spiel', game.id)}>Zum Spiel</Button>
        </div>
      </div>
    </div>
  </Panel>
</div>
