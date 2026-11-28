<script>
  // Wochenüberblick: Titelbild der Spielhalle als Abbildung, daneben Kennzahlen der Woche und die Spielzeit je Tag
  // als Säulen. Ab Feldbreite 42rem zwei Spalten.
  import { Eyebrow, Figure, StatTile, Card, ColumnBars, Grid } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { week, achievements, player, formatMinutes } from '../data.js';

  const total = week.minutes.reduce((s, m) => s + m, 0);
  const hours = (total / 60).toLocaleString('de-DE', { maximumFractionDigits: 1 });
  const done = achievements.filter((a) => a.done).length;
  const best = week.minutes.indexOf(Math.max(...week.minutes));
</script>

<section data-el="strukturblick/gaming-overview" aria-label="Diese Woche" class="min-w-0">
  <Eyebrow as="h2" class="m-0 mb-2" icon="calendar-week">Diese Woche</Eyebrow>
  <Grid cols={{ base: 1, '@2xl': 2 }}>
    <Figure ratio="video" caption="Funkenstadt, mit 212 Stunden das meistgespielte Spiel">
      {#snippet cover()}<Bild bild={titelbild('strukturblick', 'gaming')} eager />{/snippet}
    </Figure>
    <div class="flex min-w-0 flex-col gap-3">
      <Grid cols={{ base: 2 }}>
        <StatTile value={hours} unit="h" label="Spielzeit" />
        <StatTile value={player.level} label="Stufe" />
        <StatTile value={player.xp} unit="%" label="bis Stufe {player.level + 1}" />
        <StatTile value={done} unit="von {achievements.length}" label="Erfolge" tone="good" />
      </Grid>
      <Card title="Spielzeit je Tag">
        {#snippet aside()}<span class="font-sb-mono text-sb-klein text-sb-text-2">{formatMinutes(total)}</span>{/snippet}
        <ColumnBars size="lg" values={week.minutes} labels={week.days.map((d, i) => `${d}: ${formatMinutes(week.minutes[i])}`)} active={[best, best]} label="Spielzeit je Tag dieser Woche" />
        <div class="mt-1 grid grid-cols-7 text-center font-sb-mono text-sb-marke text-sb-text-3">
          {#each week.short as day (day)}<span>{day}</span>{/each}
        </div>
      </Card>
    </div>
  </Grid>
</section>
