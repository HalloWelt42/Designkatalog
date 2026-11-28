<script>
  // Elementsuche über alle Designs.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import SiteFooter from '../shared/SiteFooter.svelte';
  import ElementDirectory from '../shared/ElementDirectory.svelte';
  import { kontext, setzeDesign } from '../shared/kontext.svelte.js';

  const params = new URLSearchParams(location.search);
  let query = $state(params.get('q') ?? '');
  // ohne Angabe in der Adresse gilt das zuletzt gewählte Design; "Alle Designs" hebt den Filter auf
  let designFilter = $state(params.has('d') ? params.get('d') || null : kontext.design || null);
  $effect(() => {
    if (designFilter) setzeDesign(designFilter);
    history.replaceState(null, '', designFilter ? `?d=${designFilter}` : '?d=');
  });
</script>

<SiteHeader root="../" active="elements" />

<main class="wrap">
  <h1>Elemente</h1>
  <p class="muted lead">
    Jedes Element trägt eine feste Kennung der Form <code>design/name</code>. Wer sie nennt, meint genau dieses Element, in
    Gesprächen, Tickets und im Code (<code>data-el</code>). Klick auf die Kennung kopiert sie.
  </p>

  <div class="filters">
    <label class="search">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <span class="sr">Elemente suchen</span>
      <input type="search" placeholder="Name, deutscher Name, Kennung oder Suchbegriff" bind:value={query} />
    </label>
    <div class="chips">
      <button type="button" class="chip" class:active={!designFilter} onclick={() => (designFilter = null)}>Alle Designs</button>
      {#each catalog.designs as design (design.slug)}
        <button
          type="button"
          class="chip"
          class:active={designFilter === design.slug}
          aria-pressed={designFilter === design.slug}
          onclick={() => (designFilter = designFilter === design.slug ? null : design.slug)}
        >
          {design.name} <span class="muted">{design.elements.length}</span>
        </button>
      {/each}
    </div>
  </div>

  <ElementDirectory root="../" designs={catalog.designs} {query} {designFilter} showHeading={false} />
</main>

<SiteFooter root="../" />

<style>
  h1 {
    margin: 2rem 0 0.35rem;
    font-size: 2rem;
    font-weight: 600;
  }
  .lead {
    max-width: 56rem;
    margin: 0 0 1.25rem;
  }
  .filters {
    display: grid;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 36rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .search:focus-within {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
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
    gap: 0.35rem;
  }
</style>
