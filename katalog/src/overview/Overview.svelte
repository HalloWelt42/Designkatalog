<script>
  // Startseite: alle Designs als große Bildkacheln (je Design ein gebautes Gesamtbild), dazu eine Suche.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import SiteFooter from '../shared/SiteFooter.svelte';
  import DesignBlock from './DesignBlock.svelte';

  let query = $state('');
  const normalize = (text) => text.toLocaleLowerCase('de');

  const designs = $derived(
    catalog.designs.filter((d) => {
      const q = normalize(query.trim());
      return !q || normalize([d.name, d.slug, d.summary, d.font, ...d.tags].join(' ')).includes(q);
    }),
  );
</script>

<SiteHeader root="./" active="designs" />

<main class="wrap">
  <div class="head">
    <h1>Designs</h1>
    {#if catalog.designs.length > 1}
      <label class="search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <span class="sr">Designs suchen</span>
        <input type="search" placeholder="Design, Schrift oder Schlagwort" bind:value={query} />
      </label>
    {/if}
  </div>

  {#if designs.length}
    <div class="grid">
      {#each designs as design (design.slug)}
        <DesignBlock {design} />
      {/each}
    </div>
  {:else}
    <p class="muted">Kein Design passt zur Suche.</p>
  {/if}
</main>

<SiteFooter root="./" />

<style>
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    margin: 2rem 0 1.25rem;
  }
  h1 {
    margin: 0;
    font-size: 2rem;
    font-weight: 600;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1 1 18rem;
    max-width: 28rem;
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
  /* große Kacheln: eine je Zeile auf schmalen Bildschirmen, zwei ab etwa 1100 px */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 36rem), 1fr));
    gap: 1.5rem;
  }
</style>
