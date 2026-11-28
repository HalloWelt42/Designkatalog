<script>
  // Spielseite: Spielkopf, darunter Reiter Erfolge, Rangliste und Angaben.
  import { Tabs, DescriptionList, EmptyState, Button } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import GameHead from '../parts/GameHead.svelte';
  import Achievements from '../parts/Achievements.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import { gameById, achievementsFor, lastPlayedLabel, formatRating } from '../data.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ id: string }} */
  let { id } = $props();

  const game = $derived(gameById(id));
  const list = $derived(game ? achievementsFor(game.id) : []);
  let tab = $state('erfolge');

  const options = $derived([
    { value: 'erfolge', label: 'Erfolge', icon: 'trophy', count: list.length },
    { value: 'rangliste', label: 'Rangliste', icon: 'ranking-star' },
    { value: 'angaben', label: 'Angaben', icon: 'circle-info' },
  ]);
</script>

{#if game}
  <div class="flex min-w-0 flex-col gap-5">
    <GameHead {game} />
    <Tabs {options} bind:value={tab} label="Bereiche des Spiels" size={layout.size}>
      {#snippet panel(value)}
        {#if value === 'erfolge'}
          <Achievements items={list} filter showGame={false} />
        {:else if value === 'rangliste'}
          <Leaderboard />
        {:else}
          <DescriptionList
            items={[
              { term: 'Genre', value: game.genre },
              { term: 'Spieler', value: game.players, mono: true },
              { term: 'Schlagwörter', value: game.tags.join(', ') },
              { term: 'Spielzeit', value: `${game.hours} h`, mono: true },
              { term: 'Fortschritt', value: `${game.progress} %`, mono: true },
              { term: 'Bewertung', value: `${formatRating(game.rating)} von 5`, mono: true },
              { term: 'Zuletzt', value: lastPlayedLabel(game.daysAgo) },
              { term: 'Kennung', value: game.id, mono: true },
            ]}
          />
        {/if}
      {/snippet}
    </Tabs>
  </div>
{:else}
  <EmptyState icon="gamepad" variant="center" title="Spiel nicht gefunden">
    Zu dieser Kennung gibt es kein Spiel in der Bibliothek.
    {#snippet actions()}<Button size={layout.size} href={href('bibliothek')} icon="table-cells-large">Zur Bibliothek</Button>{/snippet}
  </EmptyState>
{/if}
