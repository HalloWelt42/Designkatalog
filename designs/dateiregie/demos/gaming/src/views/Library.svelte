<script>
  // dateiregie/gaming-library - Bibliothek: Tafel Filter mit Suche, Stand als Segment (am Telefon als Auswahl) und
  // Sortierung, Aktionsleiste mit Treffern, Spielzeit und Zurücksetzen, darunter die Spiele als gleich hohe Karten.
  // Ohne Treffer ein Leerzustand. Der Stand steht in der Adresse (?seite=bibliothek&id=gemerkt).
  import { ActionBar, Button, EmptyState, FormRow, FormTable, Grid, Panel, SearchInput, Segmented, Select, TitleRow } from '@designkatalog/dateiregie';
  import { games } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import { isSaved, saved } from '../lib/store.svelte.js';
  import GameCard from '../parts/GameCard.svelte';

  /** @type {{ id?: string | null }} */
  let { id = null } = $props();

  const FILTERS = {
    alle: { label: 'Alle', test: () => true },
    begonnen: { label: 'Begonnen', test: (/** @type {any} */ g) => g.progress > 0 && g.progress < 100 },
    abgeschlossen: { label: 'Abgeschlossen', test: (/** @type {any} */ g) => g.progress === 100 },
    gemerkt: { label: 'Gemerkt', test: (/** @type {any} */ g) => isSaved(g.id) },
  };
  const SORTS = [
    { value: 'zuletzt', label: 'Zuletzt gespielt' },
    { value: 'name', label: 'Name' },
    { value: 'zeit', label: 'Spielzeit' },
    { value: 'bewertung', label: 'Bewertung' },
  ];

  let query = $state('');
  let sort = $state('zuletzt');
  const filter = $derived(id && id in FILTERS ? /** @type {keyof typeof FILTERS} */ (id) : 'alle');
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');

  const options = $derived(
    Object.entries(FILTERS).map(([value, f]) => ({ value, label: f.label, count: (void saved.ids, games.filter(f.test).length) })),
  );
  const shown = $derived.by(() => {
    const needle = query.trim().toLocaleLowerCase('de-DE');
    const list = games.filter((g) => FILTERS[filter].test(g) && (!needle || `${g.title} ${g.genre} ${g.tags.join(' ')}`.toLocaleLowerCase('de-DE').includes(needle)));
    if (sort === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'de'));
    if (sort === 'zeit') return [...list].sort((a, b) => b.hours - a.hours);
    if (sort === 'bewertung') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  });
  const hours = $derived(shown.reduce((sum, g) => sum + g.hours, 0));

  /** @param {string} value */
  const choose = (value) => navigate('bibliothek', value === 'alle' ? null : value);

  function reset() {
    query = '';
    sort = 'zuletzt';
    choose('alle');
  }
</script>

<div data-el="dateiregie/gaming-library" class="grid min-w-0 gap-4">
  <TitleRow title="Bibliothek" text="Alle Spiele, nach Stand gefiltert und sortiert." />
  <Panel title="Filter" icon="filter">
    <FormTable>
      <FormRow label="Name enthält">
        {#snippet children(field)}<SearchInput id={field.id} bind:value={query} label="Spiele durchsuchen" placeholder="Titel oder Genre" size={phone ? 'lg' : 'md'} count={query ? shown.length : undefined} />{/snippet}
      </FormRow>
      <FormRow label="Stand" labelAs={phone ? 'label' : 'span'}>
        {#snippet children(field)}
          {#if phone}
            <Select id={field.id} {size} options={options.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` }))} value={filter} onchange={choose} />
          {:else}
            <Segmented label="Stand" {options} value={filter} onchange={choose} />
          {/if}
        {/snippet}
      </FormRow>
      <FormRow label="Sortierung">
        {#snippet children(field)}<Select id={field.id} {size} options={SORTS} bind:value={sort} />{/snippet}
      </FormRow>
    </FormTable>
  </Panel>
  <ActionBar
    layout={layout.bar}
    note={filter === 'alle' && !query && sort === 'zuletzt' ? 'Zurücksetzen geht, sobald ein Filter gesetzt ist.' : undefined}
    stats={[
      { label: 'Treffer', value: shown.length, tone: 'akzent' },
      { label: 'Spielzeit', value: `${hours.toLocaleString('de-DE')} h` },
      { label: 'Gemerkt', value: saved.ids.length },
    ]}
  >
    {#snippet actions()}
      <Button {size} icon="eraser" disabled={filter === 'alle' && !query && sort === 'zuletzt'} onclick={reset}>Zurücksetzen</Button>
    {/snippet}
  </ActionBar>
  {#if shown.length}
    <Grid cols={{ base: 1, '@sm': 2, '@2xl': 4 }}>
      {#each shown as game (game.id)}<GameCard {game} {size} />{/each}
    </Grid>
  {:else}
    <Panel>
      <EmptyState icon="gamepad" tone="leise" title="Kein Spiel passt zum Filter">
        Weniger Bedingungen zeigen mehr Spiele.
        {#snippet action()}<Button {size} icon="eraser" onclick={reset}>Filter zurücksetzen</Button>{/snippet}
      </EmptyState>
    </Panel>
  {/if}
</div>
