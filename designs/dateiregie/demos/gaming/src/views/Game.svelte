<script>
  // dateiregie/gaming-game - Spielseite: Kopf mit Titelbild, Genre, Schlagwörtern und Kurztext, Aktionsleiste mit
  // Spielzeit, Fortschritt, Erfolgen und Bewertung sowie Merken und Spielen (läuft es, Beenden in Gefahrfarbe), darunter
  // Reiter Erfolge, Rangliste und Angaben. Unbekannte Kennung: Leerzustand mit Weg zur Bibliothek.
  import { ActionBar, AspectRatio, Badge, Button, DescriptionList, EmptyState, IconButton, Panel, Tabs, ToggleButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { achievementsFor, formatClock, formatRating, gameById, lastPlayedLabel } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { choice, isSaved, session, startSession, stopSession, toggleSaved } from '../lib/store.svelte.js';
  import Achievements from '../parts/Achievements.svelte';
  import GenreBadge from '../parts/GenreBadge.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';

  /** @type {{ id?: string | null }} */
  let { id = null } = $props();

  const game = $derived(gameById(id));
  const list = $derived(game ? achievementsFor(game.id) : []);
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const running = $derived(!!game && session.gameId === game.id);
  const saved = $derived(!!game && isSaved(game.id));
  const image = $derived(game ? bildFuer(game.id) : null);
  let tab = $state('erfolge');

  // Wer ein Spiel ansieht, hat es gewählt (Schritt 1 der Sitzung)
  $effect(() => {
    if (game) choice.gameId = game.id;
  });

  const tabs = $derived([
    { value: 'erfolge', label: 'Erfolge', icon: 'trophy', count: list.length },
    { value: 'rangliste', label: 'Rangliste', icon: 'ranking-star' },
    { value: 'angaben', label: 'Angaben', icon: 'circle-info' },
  ]);
</script>

{#snippet coverImage()}<Bild bild={image} alt="Titelbild {game?.title}" eager />{/snippet}

{#if game}
  <div data-el="dateiregie/gaming-game" class="grid min-w-0 gap-4">
    <Panel label="Spiel {game.title}">
      <div class="grid items-center gap-4 @min-[40rem]/tafel:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <AspectRatio ratio="video" label="Ohne Bild" cover={image ? coverImage : undefined} />
        <div class="grid min-w-0 justify-items-start gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <GenreBadge genre={game.genre} />
            {#each game.tags as tag (tag)}<Badge tone="ring">{tag}</Badge>{/each}
            {#if running}<Badge tone="gut" icon="play">Läuft</Badge>{/if}
          </div>
          <h1 class="text-dr-titel font-bold text-dr-text dr-umbruch">{game.title}</h1>
          <p class="dr-klein">{game.text}</p>
          <p class="text-dr-marke text-dr-text-2">Zuletzt {lastPlayedLabel(game.daysAgo)} · für <span class="dr-zahl">{game.players}</span> Spielende</p>
        </div>
      </div>
    </Panel>
    <ActionBar
      layout={layout.bar}
      stats={[
        { label: 'Spielzeit', value: `${game.hours} h` },
        { label: 'Fortschritt', value: `${game.progress} %`, tone: game.progress === 100 ? 'gut' : 'akzent' },
        { label: 'Erfolge', value: `${list.filter((a) => a.done).length}/${list.length}` },
        { label: running ? 'Sitzung' : 'Bewertung', value: running ? formatClock(session.seconds) : formatRating(game.rating), tone: running ? 'gut' : 'normal' },
      ]}
    >
      {#snippet actions()}
        {#if phone}
          <IconButton size="lg" icon="bookmark" iconVariant={saved ? 'solid' : 'regular'} label={saved ? 'Gemerkt' : 'Merken'} pressed={saved} onclick={() => toggleSaved(game.id)} />
        {:else}
          <ToggleButton pressed={saved} onchange={() => toggleSaved(game.id)} {size} icon="bookmark">{saved ? 'Gemerkt' : 'Merken'}</ToggleButton>
        {/if}
        {#if running}
          <Button {size} variant="danger" icon="stop" onclick={stopSession}>Sitzung beenden</Button>
        {:else}
          <Button {size} variant="primary" icon="play" onclick={() => startSession(game.id)}>{game.progress === 100 ? 'Noch einmal spielen' : 'Spielen'}</Button>
        {/if}
      {/snippet}
    </ActionBar>
    <Tabs {tabs} bind:value={tab} label="Bereiche des Spiels">
      {#snippet children(value)}
        {#if value === 'erfolge'}
          <Achievements items={list} showGame={false} label="Erfolge in {game.title}" />
        {:else if value === 'rangliste'}
          <Leaderboard />
        {:else}
          <DescriptionList
            items={[
              { term: 'Genre', value: game.genre },
              { term: 'Spielende', value: game.players, kind: 'zahl' },
              { term: 'Schlagwörter', value: game.tags.join(', ') },
              { term: 'Spielzeit', value: `${game.hours} h`, kind: 'zahl' },
              { term: 'Fortschritt', value: `${game.progress} %`, kind: 'zahl' },
              { term: 'Bewertung', value: `${formatRating(game.rating)} von 5`, kind: 'zahl' },
              { term: 'Kennung', value: game.id, kind: 'code' },
            ]}
          />
        {/if}
      {/snippet}
    </Tabs>
  </div>
{:else}
  <EmptyState variant="start" icon="gamepad" title="Spiel nicht gefunden">
    Zu dieser Kennung gibt es kein Spiel in der Bibliothek.
    {#snippet action()}<Button variant="primary" {size} icon="table-cells-large" href={hrefFor('bibliothek')}>Zur Bibliothek</Button>{/snippet}
  </EmptyState>
{/if}
