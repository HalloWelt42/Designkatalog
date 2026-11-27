<script>
  import catalog from 'virtual:catalog';
  import { DemoKit } from '@designkatalog/demo-kit';
  import DesignCard from './DesignCard.svelte';
  import ElementDirectory from './ElementDirectory.svelte';

  let query = $state('');
  let designFilter = $state(/** @type {string | null} */ (null));

  const elementCount = catalog.designs.reduce((sum, d) => sum + d.elements.length, 0);
  const demoCount = catalog.designs.reduce((sum, d) => sum + d.demos.length, 0);
</script>

<DemoKit title="Designkatalog" version={catalog.version} showNames={false} />

<header class="head">
  <div class="wrap head-row">
    <div class="brand">
      <i class="fa-solid fa-swatchbook" aria-hidden="true"></i>
      <div>
        <h1>Designkatalog</h1>
        <p>{catalog.designs.length} Designs · {demoCount} Demos · {elementCount} Elemente</p>
      </div>
    </div>
    <label class="search">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <span class="sr">Suchen</span>
      <input type="search" placeholder="Element, Name oder Kennung suchen" bind:value={query} />
    </label>
  </div>
</header>

<main class="wrap">
  <section aria-labelledby="designs-title">
    <h2 id="designs-title">Designs</h2>
    <div class="grid">
      {#each catalog.designs as design (design.slug)}
        <DesignCard
          {design}
          selected={designFilter === design.slug}
          onfilter={() => (designFilter = designFilter === design.slug ? null : design.slug)}
        />
      {/each}
    </div>
  </section>

  <ElementDirectory designs={catalog.designs} {query} {designFilter} onclear={() => (designFilter = null)} />
</main>

<footer class="wrap foot">
  <span>Designkatalog {catalog.version}</span>
  <a href="./catalog.json"><i class="fa-solid fa-code" aria-hidden="true"></i> catalog.json</a>
</footer>

<style>
  .wrap {
    width: min(100% - 2rem, 80rem);
    margin-inline: auto;
  }
  .head {
    position: sticky;
    top: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
  }
  .head-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding-block: 0.75rem;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .brand > i {
    font-size: 1.6rem;
    color: var(--accent);
  }
  h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1.1;
  }
  .brand p {
    margin: 0.1rem 0 0;
    color: var(--muted);
    font-size: 0.9375rem;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1 1 18rem;
    max-width: 30rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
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
  .search:focus-within {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }
  h2 {
    margin: 2rem 0 1rem;
    font-size: 1.25rem;
    font-weight: 600;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
    gap: 1rem;
  }
  .foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 3rem;
    padding: 1.25rem 0 5rem;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
</style>
