<script>
  // dateiregie/gaming-start - Übersicht: Titelzeile, Weiterspielen mit Titelbild, Aktionsleiste mit Kennzahlen der
  // Spielerin, zuletzt gespielte Spiele als gleich hohe Karten, Spielzeit der Woche mit dem Titelbild des Themas und
  // daneben die Rangliste der Woche, darunter neue Erfolge.
  import { ActionBar, Button, Grid, IconButton, Panel, Section, TitleRow } from '@designkatalog/dateiregie';
  import { achievements, games, player } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { saved, session, startSession, stopSession } from '../lib/store.svelte.js';
  import Achievements from '../parts/Achievements.svelte';
  import Continue from '../parts/Continue.svelte';
  import GameCard from '../parts/GameCard.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import Week from '../parts/Week.svelte';

  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const small = $derived(phone ? 'lg' : 'sm');
  const latest = games.find((g) => g.progress < 100) ?? games[0];
  const recent = games.filter((g) => g.id !== latest.id).slice(0, 4);
  const newest = achievements.filter((a) => a.done).slice(0, 4);
  const done = achievements.filter((a) => a.done).length;
</script>

<div data-el="dateiregie/gaming-start" class="grid min-w-0 gap-4">
  <TitleRow title="Übersicht" text="Weiterspielen, Woche und Rangliste auf einen Blick." />
  <Continue game={latest} {size} />
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Spiele', value: games.length },
      { label: 'Spielzeit', value: `${player.hours.toLocaleString('de-DE')} h` },
      { label: 'Erfolge', value: `${done}/${achievements.length}`, tone: 'gut' },
      { label: 'Gemerkt', value: saved.ids.length, tone: 'akzent' },
    ]}
  >
    {#snippet actions()}
      {#if phone}
        <IconButton size="lg" icon="table-cells-large" label="Bibliothek" href={hrefFor('bibliothek')} />
      {:else}
        <Button {size} icon="table-cells-large" href={hrefFor('bibliothek')}>Bibliothek</Button>
      {/if}
      {#if session.gameId}
        <Button {size} variant="danger" icon="stop" onclick={stopSession}>Sitzung beenden</Button>
      {:else}
        <Button {size} variant="primary" icon="play" onclick={() => startSession(latest.id)}>Weiter: {latest.title}</Button>
      {/if}
    {/snippet}
  </ActionBar>

  <Section title="Zuletzt gespielt" icon="clock-rotate-left">
    {#snippet actions()}<Button size={small} variant="quiet" iconRight="arrow-right" href={hrefFor('bibliothek')}>Ganze Bibliothek</Button>{/snippet}
    <Grid cols={{ base: 1, '@sm': 2, '@2xl': 4 }}>
      {#each recent as game (game.id)}<GameCard {game} {size} />{/each}
    </Grid>
  </Section>

  <Grid cols={{ base: 1, '@5xl': 2 }} gap={4}>
    <Week />
    <Panel title="Rangliste der Woche" icon="ranking-star">
      {#snippet head()}<Button size={small} variant="quiet" iconRight="arrow-right" href={hrefFor('ranglisten')}>Alle Plätze</Button>{/snippet}
      <Leaderboard compact />
    </Panel>
  </Grid>

  <Panel title="Neue Erfolge" icon="trophy">
    {#snippet head()}<Button size={small} variant="quiet" iconRight="arrow-right" href={hrefFor('erfolge')}>Alle Erfolge</Button>{/snippet}
    <Achievements items={newest} label="Neue Erfolge" />
  </Panel>
</div>
