<script>
  // Alle Titel: Werkzeugzeile mit Suche, Sortierung und Wahl der Art, darunter Treffer und Karten.
  // Die Suche filtert beim Tippen nach Titel, Art und Kurztext; ohne Treffer ein Leerzustand.
  // savedOnly (Merkliste): nur gemerkte Titel, die Wahl der Art zählt innerhalb der Merkliste.
  import { SearchInput, Segmented, Select, Grid, Counter, EmptyState, Button } from '@designkatalog/strukturblick';
  import VideoCard from './VideoCard.svelte';
  import { layout } from '../lib/layout.svelte.js';
  import { saved } from '../lib/store.svelte.js';
  import { titles, KINDS } from '../data.js';

  /** @type {{ initial?: string, savedOnly?: boolean }} */
  let { initial = 'alle', savedOnly = false } = $props();

  // folgt der Adresse (?id=Wissen, ?id=gemerkt), lässt sich in der Seite umstellen
  let kind = $derived(initial);
  let query = $state('');
  let sort = $state('mediathek');

  const base = $derived(savedOnly ? titles.filter((t) => saved.ids.includes(t.id)) : titles);
  const kinds = $derived([
    { value: 'alle', label: 'Alle', count: base.length },
    ...(savedOnly ? [] : [{ value: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', count: saved.ids.length }]),
    ...KINDS.map((k) => ({ value: k, label: k, count: base.filter((t) => t.kind === k).length })).filter((o) => !savedOnly || o.count),
  ]);
  const sorts = [
    { value: 'mediathek', label: 'Mediathek' },
    { value: 'name', label: 'Name' },
    { value: 'neu', label: 'Neueste' },
    { value: 'kurz', label: 'Kürzeste' },
  ];
  const order = {
    mediathek: () => 0,
    name: (a, b) => a.title.localeCompare(b.title, 'de'),
    neu: (a, b) => b.year - a.year,
    kurz: (a, b) => a.minutes - b.minutes,
  };
  const needle = $derived(query.trim().toLocaleLowerCase('de-DE'));
  const shown = $derived(
    base
      .filter((t) => kind === 'alle' || (kind === 'gemerkt' ? saved.ids.includes(t.id) : t.kind === kind))
      .filter((t) => !needle || [t.title, t.kind, t.text ?? ''].some((s) => s.toLocaleLowerCase('de-DE').includes(needle)))
      .toSorted(order[sort]),
  );

  function reset() {
    query = '';
    kind = 'alle';
  }
</script>

<section data-el="strukturblick/video-catalog" aria-label="Alle Titel" class="flex min-w-0 flex-col gap-3">
  <div class="flex min-w-0 flex-col gap-2 bg-sb-panel p-3 sb-erhaben">
    <div class="flex min-w-0 flex-wrap items-center gap-2">
      <SearchInput size={layout.size} bind:value={query} label="Titel durchsuchen" placeholder="Titel, Art, Inhalt" class="min-w-0 flex-1 basis-60" />
      <Select options={sorts} bind:value={sort} label="Sortierung" look="button" icon="arrow-down-wide-short" align="end" size={layout.size} />
    </div>
    <Segmented options={kinds} bind:value={kind} label="Art" wrap size={layout.size} />
  </div>
  <p class="m-0 flex items-center gap-2 text-sb-klein text-sb-text-3" aria-live="polite">
    <Counter value={shown.length} tone="strong" /> von {base.length} {savedOnly ? 'gemerkten ' : ''}Titeln
  </p>
  {#if shown.length}
    <Grid cols={{ base: 1, '@sm': 2, '@2xl': 3, '@5xl': 4 }}>
      {#each shown as item (item.id)}<VideoCard {item} />{/each}
    </Grid>
  {:else}
    <EmptyState icon="magnifying-glass" variant="center" title="Kein Titel gefunden">
      {(savedOnly || kind === 'gemerkt') && !needle && !base.length ? 'Die Merkliste ist leer.' : 'Kein Titel passt zu Suche und Auswahl.'}
      {#snippet actions()}<Button size={layout.size} icon="xmark" onclick={reset}>Suche und Auswahl leeren</Button>{/snippet}
    </EmptyState>
  {/if}
</section>
