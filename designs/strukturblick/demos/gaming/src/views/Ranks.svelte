<script>
  // Ranglisten: Kennzahlen des eigenen Platzes, darunter die ganze Rangliste mit Zeitraum.
  import { StatTile, Grid, Card } from '@designkatalog/strukturblick';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import { leaderboard, PERIODS, formatScore } from '../data.js';

  let period = $state(/** @type {'woche' | 'monat' | 'gesamt'} */ ('woche'));
  const me = $derived(leaderboard(period).find((r) => r.me));
  const first = $derived(leaderboard(period)[0]);
  const label = $derived(PERIODS.find((p) => p.value === period)?.label);
</script>

<div class="flex min-w-0 flex-col gap-4">
  <Grid cols={{ base: 1, '@sm': 3 }}>
    <StatTile value={me?.rank ?? '-'} unit="von 10" label="Dein Platz, {label}" />
    <StatTile value={me ? formatScore(me.score) : '-'} label="Deine Punkte" />
    <StatTile value={me && first ? formatScore(first.score - me.score) : '-'} label="Abstand zu Platz 1" tone={me?.rank === 1 ? 'good' : undefined} />
  </Grid>
  <Card title="Rangliste" icon="ranking-star">
    <Leaderboard bind:period />
  </Card>
</div>
