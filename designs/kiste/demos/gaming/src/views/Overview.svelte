<script>
  // Bibliothek am Tablet und Rechner: alle Spiele als Tabelle der Vorlage mit Erscheinungsbild, Ort, Reihe, Code,
  // Stunden und Stand als Zustandsmarke (die Mittelspalte zeigt dieselben Spiele als Baum zum Blättern). Darunter die
  // Geräte als Kacheln. Am Telefon zeigt die Ansicht den Baum selbst.
  import { DataTable, Grid, Section, Stat } from '@designkatalog/kiste';
  import { friendName, hoursText, places, series } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  const columns = [
    { key: 'ort', label: 'Ort' },
    { key: 'code', label: 'Code', width: '6rem' },
    { key: 'stunden', label: 'Stunden', numeric: true, nowrap: true, width: '5.5rem' },
    { key: 'stand', label: 'Stand', width: '9.5rem' },
  ];
  const rows = $derived(
    shelf.games.map((g) => ({
      id: g.id,
      name: g.title,
      icon: g.icon,
      tone: g.tone,
      empty: !!g.lentTo,
      href: hrefFor('spiel', g.id),
      ort: `${places.find((p) => p.id === g.place)?.short} · ${series.find((s) => s.id === g.series)?.label}`,
      code: { code: g.code },
      stunden: hoursText(g.hours),
      stand: {
        badge: g.lentTo
          ? { tone: 'warn', label: `bei ${friendName(g.lentTo)}`, icon: 'handshake' }
          : g.progress >= 100
            ? { tone: 'gut', label: 'durchgespielt', icon: 'flag-checkered' }
            : { tone: 'neutral', label: `${g.progress} %`, icon: 'gamepad' },
      },
    })),
  );
</script>

<DataTable {columns} {rows} caption="Spiele" />
<Section title="Geräte" count="{places.length} im Haus">
  <Grid cols={{ base: 1, '@xl': 3 }}>
    {#each places as p (p.id)}
      {@const n = shelf.games.filter((g) => g.place === p.id)}
      <Stat value={n.length} label="{p.label}, {hoursText(n.reduce((s, g) => s + g.hours, 0))} Std." icon={p.icon} />
    {/each}
  </Grid>
</Section>
