<script>
  // Übersicht der rechten Spalte: Kennzahlen des Notizbuchs (Beiträge, Lesezeit, Kommentare, gemerkt) als Kacheln,
  // darunter das Archiv nach Monaten mit Balken; unter dem Inhalt ab 42rem nebeneinander.
  import { Card, StatTile, Meter, Counter } from '@designkatalog/strukturblick';
  import { saved, comments } from '../lib/state.svelte.js';
  import { posts, archive, totalMinutes } from '../posts.js';

  const most = Math.max(...archive.map((m) => m.count));
</script>

<div data-el="strukturblick/blog-overview" class="grid min-w-0 items-start gap-3 @2xl/inhalt:grid-cols-2">
  <Card title="Notizbuch in Zahlen" icon="chart-simple">
    <div class="grid grid-cols-2 gap-2">
      <StatTile value={posts.length} label="Beiträge" />
      <StatTile value={totalMinutes} unit="min" label="Lesezeit" />
      <StatTile value={comments.list.length} label="Kommentare" />
      <StatTile value={saved.ids.length} label="Gemerkt" />
    </div>
  </Card>
  <Card title="Archiv" icon="box-archive">
    <ul class="m-0 flex list-none flex-col gap-2 p-0">
      {#each archive as month (month.key)}
        <li class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
          <span class="text-sb-klein">{month.label}</span>
          <Counter value={month.count} label="Beiträge" />
          <Meter value={month.count} max={most} size="sm" label="{month.count} Beiträge im {month.label}" class="col-span-2" />
        </li>
      {/each}
    </ul>
  </Card>
</div>
