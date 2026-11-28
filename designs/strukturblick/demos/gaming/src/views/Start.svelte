<script>
  // Startansicht: Weiterspielen groß, Wochenüberblick mit Titelbild, zuletzt gespielte Spiele, daneben Rangliste und
  // neue Erfolge (ab Feldbreite 56rem zwei Spalten).
  import { Eyebrow, Grid, Card, Link } from '@designkatalog/strukturblick';
  import Continue from '../parts/Continue.svelte';
  import Overview from '../parts/Overview.svelte';
  import GameCard from '../parts/GameCard.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import Achievements from '../parts/Achievements.svelte';
  import { games, achievements } from '../data.js';
  import { href } from '../lib/router.svelte.js';

  const latest = games.find((g) => g.progress < 100) ?? games[0];
  const recent = games.filter((g) => g.id !== latest.id).slice(0, 3);
  const newest = achievements.filter((a) => a.done).slice(0, 4);
</script>

<div class="@container flex min-w-0 flex-col gap-5">
  <Continue game={latest} />

  <section aria-labelledby="zuletzt-titel" class="min-w-0">
    <Eyebrow as="h2" class="m-0 mb-2" icon="clock-rotate-left">
      <span id="zuletzt-titel">Zuletzt gespielt</span>
      {#snippet after()}<Link href={href('bibliothek')}>Ganze Bibliothek</Link>{/snippet}
    </Eyebrow>
    <Grid cols={{ base: 1, '@sm': 2, '@2xl': 3 }}>
      {#each recent as game (game.id)}<GameCard {game} />{/each}
    </Grid>
  </section>

  <Overview />

  <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
    <Card title="Rangliste der Woche" icon="ranking-star">
      {#snippet aside()}<Link href={href('ranglisten')}>Alle Plätze</Link>{/snippet}
      <Leaderboard compact />
    </Card>
    <Card title="Neue Erfolge" icon="trophy">
      {#snippet aside()}<Link href={href('erfolge')}>Alle Erfolge</Link>{/snippet}
      <Achievements items={newest} />
    </Card>
  </Grid>
</div>
