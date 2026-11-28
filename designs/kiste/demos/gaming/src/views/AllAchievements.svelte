<script>
  // Alle Erfolge über die Spiele: Filter als Pillen mit Zahl (Alle, Erreicht, Offen), Tabelle mit Spiel, Seltenheit
  // und Zustandsmarke; am Telefon werden daraus Eintragszeilen (Tabelle der Bibliothek schaltet selbst um).
  import { DataTable, Segmented } from '@designkatalog/kiste';
  import { shelf } from '../lib/store.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  let filter = $state('alle');
  const done = $derived(shelf.achievements.filter((a) => a.done));
  const open = $derived(shelf.achievements.filter((a) => !a.done));
  const options = $derived([
    { value: 'alle', label: 'Alle', count: shelf.achievements.length },
    { value: 'erreicht', label: 'Erreicht', count: done.length },
    { value: 'offen', label: 'Offen', count: open.length },
  ]);
  const shown = $derived(filter === 'erreicht' ? done : filter === 'offen' ? open : shelf.achievements);
  const columns = [
    { key: 'spiel', label: 'Spiel' },
    { key: 'seltenheit', label: 'Seltenheit', numeric: true, nowrap: true, width: '7rem' },
    { key: 'stand', label: 'Stand', width: '8rem' },
  ];
  const rows = $derived(
    shown.map((a) => {
      const g = shelf.game(a.game);
      return {
        id: a.id,
        name: a.title,
        icon: a.done ? 'trophy' : 'lock',
        tone: a.done ? 'moos' : 'keiner',
        empty: !a.done,
        href: hrefFor('spiel', a.game),
        spiel: g?.title ?? '',
        seltenheit: a.rarity ? `${a.rarity.toLocaleString('de-DE')} %` : 'eigener',
        stand: { badge: a.done ? { tone: 'gut', label: 'erreicht' } : { tone: 'neutral', label: 'offen', icon: 'hourglass-half' } },
      };
    }),
  );
</script>

<Segmented {options} bind:value={filter} label="Erfolge zeigen" look="pills" />
<DataTable {columns} {rows} caption="Erfolge" />
