<script>
  // Erfolge aller Spiele: Kennzahlen, darunter die Liste mit Filter.
  import { StatTile, Grid, Card, Meter } from '@designkatalog/strukturblick';
  import Achievements from '../parts/Achievements.svelte';
  import { achievements } from '../data.js';

  const done = achievements.filter((a) => a.done);
  const rarest = [...done].sort((a, b) => a.rarity - b.rarity)[0];
  const share = Math.round((done.length / achievements.length) * 100);
</script>

<div class="flex min-w-0 flex-col gap-4">
  <Grid cols={{ base: 1, '@sm': 3 }}>
    <StatTile value={done.length} unit="von {achievements.length}" label="Erreicht" tone="good">
      <Meter value={share} size="sm" tone="good" label="Anteil erreicht" />
    </StatTile>
    <StatTile value={achievements.length - done.length} label="Noch offen" />
    <StatTile value={rarest.rarity.toLocaleString('de-DE')} unit="%" label="Seltenster: {rarest.title}" tone="warn" />
  </Grid>
  <Card title="Alle Erfolge" icon="trophy">
    <Achievements items={achievements} filter />
  </Card>
</div>
