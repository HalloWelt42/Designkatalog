<script>
  // Sammlung am Tablet und Rechner: alle Alben als Tabelle der Vorlage mit Erscheinungsbild, Künstler, Code, Jahr, Titelzahl und Länge (die Mittelspalte zeigt dieselben Alben als Karten zum Blättern).
  // Darunter die Richtungen als Kacheln mit der Zahl ihrer Titel; Antippen sucht nach der Richtung. Am Telefon zeigt die Ansicht die Sammlung selbst (Collection).
  import { DataTable, Grid, Section, Stat } from '@designkatalog/kiste';
  import { albums, formatLong, totalSecs } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor, navigate } from '../lib/router.svelte.js';

  const columns = [
    { key: 'kuenstler', label: 'Künstler' },
    { key: 'code', label: 'Code', width: '6rem' },
    { key: 'jahr', label: 'Jahr', numeric: true, width: '4.5rem' },
    { key: 'titel', label: 'Titel', numeric: true, width: '4.5rem' },
    { key: 'laenge', label: 'Länge', numeric: true, nowrap: true, width: '6.5rem' },
  ];
  const rows = albums.map((a) => ({
    id: a.id,
    name: a.title,
    icon: a.icon,
    tone: a.tone,
    href: hrefFor('album', a.id),
    kuenstler: a.artist,
    code: { code: a.code },
    jahr: String(a.year),
    titel: String(a.tracks.length),
    laenge: formatLong(totalSecs(a.tracks)),
  }));
  const genres = [...new Set(albums.map((a) => a.genre))].map((g) => ({
    genre: g,
    count: albums.filter((a) => a.genre === g).reduce((n, a) => n + a.tracks.length, 0),
    icon: albums.find((a) => a.genre === g)?.icon ?? 'tag',
  }));
</script>

<DataTable {columns} {rows} caption="Alben" />
<Section title="Richtungen" count="{genres.length} in der Sammlung">
  <Grid cols={{ base: 2, '@xl': 3 }}>
    {#each genres as g (g.genre)}
      <Stat
        value={g.count}
        label="Titel {g.genre}"
        icon={g.icon}
        onclick={() => {
          library.query = g.genre;
          navigate('suche');
        }}
      />
    {/each}
  </Grid>
</Section>
