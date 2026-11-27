<script>
  // Startseite: Übersicht aller Designs mit Suche und Schlagwortfilter.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import SiteFooter from '../shared/SiteFooter.svelte';
  import DesignTile from './DesignTile.svelte';

  let query = $state('');
  let tag = $state(/** @type {string | null} */ (null));
  let mode = $state(/** @type {string | null} */ (null));

  const allTags = [...new Set(catalog.designs.flatMap((d) => d.tags))].sort((a, b) => a.localeCompare(b, 'de'));
  const allModes = [...new Set(catalog.designs.flatMap((d) => d.themes))];
  const normalize = (text) => text.toLocaleLowerCase('de');

  const designs = $derived(
    catalog.designs.filter((d) => {
      const q = normalize(query.trim());
      const text = normalize([d.name, d.slug, d.summary, d.font, ...d.tags].join(' '));
      return (!q || text.includes(q)) && (!tag || d.tags.includes(tag)) && (!mode || d.themes.includes(mode));
    }),
  );

  const pageCount = catalog.designs.reduce((sum, d) => sum + d.demos.length, 0);
  const elementCount = catalog.designs.reduce((sum, d) => sum + d.elements.length, 0);
</script>

<SiteHeader root="./" active="designs" />

<main class="wrap">
  <section class="intro">
    <h1>Designs</h1>
    <p class="muted">
      {catalog.designs.length} {catalog.designs.length === 1 ? 'Design' : 'Designs'} · {pageCount} Seiten · {elementCount}
      benannte Elemente. Jedes Design ist ein eigener Baukasten mit Kitchensink und Beispielseiten für Telefon, Tablet und
      Rechner.
    </p>
  </section>

  <section class="filters" aria-label="Filter">
    <label class="search">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <span class="sr">Designs suchen</span>
      <input type="search" placeholder="Design, Schrift oder Schlagwort" bind:value={query} />
    </label>
    <div class="chips">
      {#each allModes as m (m)}
        <button type="button" class="chip" class:active={mode === m} aria-pressed={mode === m} onclick={() => (mode = mode === m ? null : m)}>
          <i class="fa-solid {m === 'dunkel' ? 'fa-moon' : 'fa-sun'}" aria-hidden="true"></i>{m}
        </button>
      {/each}
      <span class="divider" aria-hidden="true"></span>
      {#each allTags as t (t)}
        <button type="button" class="chip" class:active={tag === t} aria-pressed={tag === t} onclick={() => (tag = tag === t ? null : t)}>
          {t}
        </button>
      {/each}
    </div>
  </section>

  {#if designs.length}
    <div class="grid">
      {#each designs as design (design.slug)}
        <DesignTile {design} />
      {/each}
    </div>
  {:else}
    <p class="muted">Kein Design passt zum Filter.</p>
  {/if}
</main>

<SiteFooter root="./" />

<style>
  .intro h1 {
    margin: 2rem 0 0.35rem;
    font-size: 2rem;
    font-weight: 600;
  }
  .intro p {
    max-width: 52rem;
    margin: 0;
  }
  .filters {
    display: grid;
    gap: 0.75rem;
    margin: 1.5rem 0;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 32rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .search:focus-within {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }
  .search i {
    color: var(--muted);
  }
  .search input {
    flex: 1;
    min-width: 0;
    min-height: 2.75rem;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: max(1rem, 16px);
  }
  .search input:focus {
    outline: none;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
  }
  .divider {
    width: 1px;
    height: 1.5rem;
    margin: 0 0.3rem;
    background: var(--line);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
    gap: 1.25rem;
  }
</style>
