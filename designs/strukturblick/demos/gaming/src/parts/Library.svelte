<script>
  // Bibliothek: Werkzeugzeile mit Suche, Auswahl (Alle, Gemerkt, Schlagwörter), Sortierung und Ansicht (Kacheln
  // oder Tabelle, am Telefon nur Kacheln), darunter die Anzahl der Treffer und die Spiele. Die Suche filtert beim Tippen nach Titel,
  // Genre und Schlagwort. Ohne Treffer ein Leerzustand mit "Suche leeren".
  import { SearchInput, Segmented, Select, Grid, Table, AspectRatio, Badge, Meter, Button, EmptyState, Counter } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import GameCard from './GameCard.svelte';
  import { games, lastPlayedLabel, formatRating } from '../data.js';
  import { href } from '../lib/router.svelte.js';
  import { saved } from '../lib/store.svelte.js';

  /** @type {{ initial?: string }} */
  let { initial = 'alle' } = $props();

  let query = $state('');
  // folgt der Adresse (?id=gemerkt), lässt sich in der Seite umstellen
  let pick = $derived(initial);
  let sort = $state('zuletzt');
  let view = $state('kacheln');

  const tags = [...new Set(games.flatMap((g) => g.tags))];
  const picks = $derived([
    { value: 'alle', label: 'Alle', count: games.length },
    { value: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', count: saved.ids.length },
    ...tags.map((t) => ({ value: t, label: t })),
  ]);
  const sorts = [
    { value: 'zuletzt', label: 'Zuletzt gespielt' },
    { value: 'name', label: 'Name' },
    { value: 'zeit', label: 'Spielzeit' },
    { value: 'bewertung', label: 'Bewertung' },
  ];
  const views = [
    { value: 'kacheln', label: 'Kacheln', icon: 'table-cells-large' },
    { value: 'tabelle', label: 'Tabelle', icon: 'table-list' },
  ];
  const order = {
    zuletzt: (a, b) => a.daysAgo - b.daysAgo,
    name: (a, b) => a.title.localeCompare(b.title, 'de'),
    zeit: (a, b) => b.hours - a.hours,
    bewertung: (a, b) => b.rating - a.rating,
  };

  const needle = $derived(query.trim().toLocaleLowerCase('de-DE'));
  const shown = $derived(
    games
      .filter((g) => pick === 'alle' || (pick === 'gemerkt' ? saved.ids.includes(g.id) : g.tags.includes(pick)))
      .filter((g) => !needle || [g.title, g.genre, ...g.tags].some((t) => t.toLocaleLowerCase('de-DE').includes(needle)))
      .toSorted(order[sort]),
  );

  const columns = [
    { key: 'title', label: 'Spiel' },
    { key: 'genre', label: 'Genre' },
    { key: 'hours', label: 'Spielzeit', kind: 'number' },
    { key: 'progress', label: 'Fortschritt', align: 'right' },
    { key: 'rating', label: 'Bewertung', kind: 'number' },
    { key: 'daysAgo', label: 'Zuletzt', align: 'right' },
  ];

  function reset() {
    query = '';
    pick = 'alle';
  }
</script>

<section data-el="strukturblick/gaming-library" aria-label="Bibliothek" class="@container flex min-w-0 flex-col gap-3">
  <div class="flex min-w-0 flex-col gap-2 bg-sb-panel p-3 sb-erhaben">
    <div class="flex min-w-0 flex-wrap items-center gap-2">
      <SearchInput size={layout.size} bind:value={query} label="Spiele durchsuchen" placeholder="Titel, Genre, Schlagwort" class="min-w-0 flex-1 basis-60" />
      <Select options={sorts} bind:value={sort} label="Sortierung" look="button" icon="arrow-down-wide-short" align="end" size={layout.size} />
      {#if layout.wide}
        <Segmented options={views} bind:value={view} label="Darstellung" iconOnly />
      {/if}
    </div>
    <Segmented options={picks} bind:value={pick} label="Auswahl" wrap size={layout.size} />
  </div>

  <p class="m-0 flex items-center gap-2 text-sb-klein text-sb-text-3" aria-live="polite">
    <Counter value={shown.length} tone="strong" /> von {games.length} Spielen
    {#if needle}<span>für <span class="font-sb-mono text-sb-text-2">"{query.trim()}"</span></span>{/if}
  </p>

  {#if !shown.length}
    <EmptyState icon="magnifying-glass" variant="center" title="Kein Spiel gefunden">
      Kein Spiel passt zu Suche und Auswahl.
      {#snippet actions()}<Button size={layout.size} icon="xmark" onclick={reset}>Suche und Auswahl leeren</Button>{/snippet}
    </EmptyState>
  {:else if view === 'kacheln' || !layout.wide}
    <Grid cols={{ base: 1, '@sm': 2, '@3xl': 3, '@5xl': 4 }}>
      {#each shown as game (game.id)}<GameCard {game} />{/each}
    </Grid>
  {:else}
    <Table {columns} rows={shown} caption="Spiele der Bibliothek">
      {#snippet cell(value, col, row)}
        {#if col.key === 'title'}
          <a href={href('spiel', row.id)} class="flex min-w-0 items-center gap-2 font-semibold text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">
            <AspectRatio ratio="photo" class="w-12 shrink-0">
              {#snippet cover()}<Bild bild={bildFuer(row.id)} alt="" eager />{/snippet}
            </AspectRatio>
            <span class="min-w-0">{value}</span>
          </a>
        {:else if col.key === 'genre'}
          <Badge tone="second" font="sans">{value}</Badge>
        {:else if col.key === 'hours'}
          {value} h
        {:else if col.key === 'progress'}
          <span class="flex items-center justify-end gap-2">
            <Meter value={value} size="xs" tone={value === 100 ? 'good' : 'accent'} class="w-16" />
            <span class="w-12 font-sb-mono whitespace-nowrap">{value} %</span>
          </span>
        {:else if col.key === 'rating'}
          {formatRating(value)}
        {:else if col.key === 'daysAgo'}
          <span class="whitespace-nowrap text-sb-text-3">{lastPlayedLabel(value)}</span>
        {/if}
      {/snippet}
    </Table>
  {/if}
</section>
