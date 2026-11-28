<script>
  // dateiregie/gaming-ranks - Ranglisten: Titelzeile, Zeitraum als Segment (Woche, Monat, Gesamt), Aktionsleiste mit
  // eigenem Platz, Punkten und Abstand zum Platz davor, darunter die Rangliste als Liste der Bibliothek.
  import { ActionBar, ListPanel, Segmented, TitleRow } from '@designkatalog/dateiregie';
  import { formatScore, leaderboard, PERIODS } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import Leaderboard from '../parts/Leaderboard.svelte';

  let period = $state('woche');
  const rows = $derived(leaderboard(period));
  const mine = $derived(rows.find((r) => r.me));
  const ahead = $derived(mine && mine.rank > 1 ? rows[mine.rank - 2].score - mine.score : 0);
</script>

<div data-el="dateiregie/gaming-ranks" class="grid min-w-0 gap-4">
  <TitleRow title="Ranglisten" text="Punkte aller Spiele, je Zeitraum." />
  <Segmented label="Zeitraum" options={PERIODS} bind:value={period} full={layout.mode === 'phone'} class="justify-self-start" />
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Dein Platz', value: mine?.rank ?? null, tone: 'akzent' },
      { label: 'Punkte', value: mine ? formatScore(mine.score) : null },
      { label: 'Bis Platz davor', value: ahead ? formatScore(ahead) : '-', tone: 'leise' },
    ]}
  />
  <ListPanel title="Rangliste: {PERIODS.find((p) => p.value === period)?.label}">
    <Leaderboard {period} />
  </ListPanel>
</div>
