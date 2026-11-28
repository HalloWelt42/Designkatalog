<script>
  // Startseite wie eine App, ohne Rollen der Seite: oben die Kopfleiste, darunter die Leiste mit kleinen Bildkacheln
  // aller Designs (rollt bei vielen Designs nur in sich), den Rest füllt die Vollansicht des gewählten Designs.
  // Die Wahl steht in der Adresse (?d=<design>), Pfeiltasten wechseln.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import DesignThumb from './DesignThumb.svelte';
  import DesignStage from './DesignStage.svelte';

  const fromUrl = () => {
    const slug = new URLSearchParams(location.search).get('d');
    return catalog.designs.some((d) => d.slug === slug) ? slug : catalog.designs[0]?.slug;
  };

  let selected = $state(fromUrl());
  let query = $state('');
  const normalize = (text) => text.toLocaleLowerCase('de');

  const designs = $derived(
    catalog.designs.filter((d) => {
      const q = normalize(query.trim());
      return !q || normalize([d.name, d.slug, d.summary, d.font, ...d.tags].join(' ')).includes(q);
    }),
  );
  const current = $derived(catalog.designs.find((d) => d.slug === selected));

  function choose(slug) {
    selected = slug;
    history.replaceState(null, '', `?d=${slug}`);
  }

  function onkeydown(event) {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key) || !designs.length) return;
    event.preventDefault();
    const index = designs.findIndex((d) => d.slug === selected);
    const next = designs[(index + (event.key === 'ArrowRight' ? 1 : -1) + designs.length) % designs.length];
    choose(next.slug);
    /** @type {HTMLElement} */ (event.currentTarget).querySelector(`[data-slug="${next.slug}"]`)?.focus();
  }
</script>

<div class="app">
  <SiteHeader root="./" active="designs" />

  <main class="wrap body">
    <div class="head">
      <h1>Designs <span class="muted count">{catalog.designs.length}</span></h1>
      {#if catalog.designs.length > 1}
        <label class="search">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <span class="sr">Designs suchen</span>
          <input type="search" placeholder="Design, Schrift oder Schlagwort" bind:value={query} />
        </label>
      {/if}
    </div>

    <div class="strip" role="radiogroup" aria-label="Design wählen" tabindex="-1" {onkeydown}>
      {#each designs as design (design.slug)}
        <DesignThumb {design} selected={design.slug === selected} onselect={() => choose(design.slug)} />
      {:else}
        <p class="muted">Kein Design passt zur Suche.</p>
      {/each}
    </div>

    {#if current}
      <DesignStage design={current} version={catalog.version} />
    {/if}
  </main>
</div>

<style>
  :global(body) {
    overflow: hidden;
  }
  .app {
    display: flex;
    flex-direction: column;
    height: 100dvh;
  }
  .body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
    padding-block: 0.75rem;
  }
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
  }
  h1 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
  }
  .count {
    font-size: 1.0625rem;
    font-weight: 400;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1 1 16rem;
    max-width: 26rem;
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
    min-height: 2.5rem;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: max(1rem, 16px);
  }
  .search input:focus {
    outline: none;
  }
  /* Leiste der kleinen Kacheln: höchstens rund zwei Reihen hoch, rollt bei vielen Designs nur in sich */
  .strip {
    flex: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
    gap: 0.6rem;
    max-height: min(30vh, 16rem);
    overflow-y: auto;
    padding: 0.6rem;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: var(--surface);
  }
</style>
