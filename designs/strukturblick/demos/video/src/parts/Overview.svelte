<script>
  // Kopf der Mediathek: Titelbild als Abbildung, daneben Kennzahlen (Titel, Spielzeit, angefangen, gemerkt) und
  // die Anteile der Arten als Band.
  import { Eyebrow, Figure, StatTile, Card, ShareBar, Grid, METER_FILLS } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { titles, KINDS, kindCount } from '../data.js';
  import { saved, started } from '../lib/store.svelte.js';

  const hours = (titles.reduce((s, t) => s + t.minutes, 0) / 60).toLocaleString('de-DE', { maximumFractionDigits: 1 });
  const tones = ['objekt', 'liste', 'text', 'zahl', 'bool'];
  const parts = KINDS.map((k, i) => ({ value: kindCount(k), label: k, tone: tones[i] }));
</script>

<section data-el="strukturblick/video-overview" aria-label="Mediathek in Zahlen" class="min-w-0">
  <Eyebrow as="h2" class="m-0 mb-2" icon="chart-simple">Mediathek in Zahlen</Eyebrow>
  <Grid cols={{ base: 1, '@2xl': 2 }}>
    <Figure ratio="video" caption="Im Aufnahmestudio entstehen die Tonfassungen aller Titel">
      {#snippet cover()}<Bild bild={titelbild('strukturblick', 'video')} eager />{/snippet}
    </Figure>
    <div class="flex min-w-0 flex-col gap-3">
      <Grid cols={{ base: 2 }}>
        <StatTile value={titles.length} label="Titel" />
        <StatTile value={hours} unit="h" label="Spielzeit" />
        <StatTile value={started().length} label="Angefangen" />
        <StatTile value={saved.ids.length} label="Gemerkt" tone="good" />
      </Grid>
      <Card title="Arten">
        <ShareBar {parts} variant="types" label="Titel je Art" />
        <ul class="m-0 mt-2 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sb-klein">
          {#each parts as p (p.label)}
            <li class="flex items-center gap-1.5 whitespace-nowrap"><span class={['size-2.5', METER_FILLS[p.tone]]} aria-hidden="true"></span>{p.label} <span class="font-sb-mono font-semibold">{p.value}</span></li>
          {/each}
        </ul>
      </Card>
    </div>
  </Grid>
</section>
