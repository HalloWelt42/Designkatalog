<script>
  // Seite eines Designs: Beispielseiten mit Vorschau, Farben, Abdeckung des Baukastens, Elemente.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import SiteFooter from '../shared/SiteFooter.svelte';
  import DemoPreview from '../shared/DemoPreview.svelte';
  import ElementDirectory from '../shared/ElementDirectory.svelte';

  const slug = new URLSearchParams(location.search).get('d');
  const design = catalog.designs.find((d) => d.slug === slug) ?? catalog.designs[0];
  if (design) document.title = `${design.name} - Designkatalog`;

  let query = $state('');

  const view = (demo, device = '') =>
    `../ansicht/?design=${design.slug}&demo=${demo.slug}${device ? `&geraet=${device}` : ''}`;

  const groups = design
    ? catalog.inventory.groups.map((group) => {
        const kinds = catalog.inventory.kinds.filter((k) => k.group === group.id);
        const missing = design.coverage.missing.filter((k) => k.group === group.id);
        return { ...group, total: kinds.length, covered: kinds.length - missing.length, missing };
      })
    : [];
</script>

<SiteHeader root="../" active="design" />

{#if design}
  <main class="wrap">
    <nav class="crumb muted" aria-label="Pfad">
      <a href="../">Designs</a> <i class="fa-solid fa-angle-right" aria-hidden="true"></i> <span>{design.name}</span>
    </nav>

    <header class="head">
      <div>
        <h1>{design.name} <span class="mono muted">v{design.version}-{design.id}</span></h1>
        <p class="muted summary">{design.summary}</p>
        <ul class="facts">
          <li><i class="fa-solid fa-font" aria-hidden="true"></i>{design.font}</li>
          <li><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>{design.themes.join(', ')}</li>
          <li><i class="fa-solid fa-tag" aria-hidden="true"></i><code>{design.slug}/…</code></li>
          <li><i class="fa-solid fa-puzzle-piece" aria-hidden="true"></i>{design.coverage.covered} / {design.coverage.total} Bauteilarten</li>
        </ul>
      </div>
      {#if design.demos[0]}
        <a class="button primary" href={view(design.demos[0])}>
          <i class="fa-solid fa-display" aria-hidden="true"></i> In der Ansicht öffnen
        </a>
      {/if}
    </header>

    <section aria-labelledby="pages-title">
      <h2 id="pages-title">Seiten</h2>
      <div class="pages">
        {#each design.demos as demo (demo.slug)}
          <article class="page">
            <a href={view(demo)} aria-label="{demo.title} in der Ansicht">
              <DemoPreview src="../{demo.path}" title="Vorschau {demo.title}" />
            </a>
            <div class="page-body">
              <h3><i class="fa-solid {demo.icon}" aria-hidden="true"></i> {demo.title}</h3>
              <p class="muted">{demo.summary}</p>
              <div class="devices">
                {#each catalog.devices as device (device.id)}
                  <a class="tool" href={view(demo, device.id)} title="{demo.title} im {device.title}">
                    <i class="fa-solid {device.icon}" aria-hidden="true"></i><span class="sr">{device.title}</span>
                  </a>
                {/each}
                <a class="tool" href={view(demo, 'all')} title="Alle Geräte nebeneinander">
                  <i class="fa-solid fa-table-columns" aria-hidden="true"></i><span class="sr">Alle nebeneinander</span>
                </a>
                <a class="tool" href="../{demo.path}" target="_blank" rel="noopener" title="Einzeln in neuem Tab">
                  <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span class="sr">Einzeln öffnen</span>
                </a>
              </div>
            </div>
          </article>
        {/each}
      </div>
    </section>

    <section aria-labelledby="colors-title">
      <h2 id="colors-title">Farben</h2>
      <div class="swatches">
        {#each design.palette as color (color.name)}
          <div class="swatch">
            <span style:background={color.value}></span>
            <strong>{color.name}</strong>
            <code class="muted">{color.value}</code>
          </div>
        {/each}
      </div>
    </section>

    <section aria-labelledby="coverage-title">
      <h2 id="coverage-title">Abdeckung des Baukastens</h2>
      <div class="coverage">
        {#each groups as group (group.id)}
          <div class="cov-row">
            <span class="cov-name">{group.name}</span>
            <div class="bar"><span style:width="{(group.covered / group.total) * 100}%"></span></div>
            <span class="mono">{group.covered}/{group.total}</span>
            {#if group.missing.length}
              <span class="cov-missing muted">fehlt: {group.missing.map((k) => k.de).join(', ')}</span>
            {/if}
          </div>
        {/each}
      </div>
    </section>

    <section aria-labelledby="el-title">
      <h2 id="el-title">Elemente</h2>
      <label class="search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <span class="sr">Elemente von {design.name} suchen</span>
        <input type="search" placeholder="Element suchen" bind:value={query} />
      </label>
      <ElementDirectory root="../" designs={[design]} {query} designFilter={design.slug} showHeading={false} />
    </section>
  </main>
{:else}
  <main class="wrap"><p class="muted">Dieses Design gibt es nicht.</p></main>
{/if}

<SiteFooter root="../" />

<style>
  .crumb {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    margin-top: 1.25rem;
    font-size: 0.9375rem;
  }
  .crumb i {
    font-size: 0.75em;
  }
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem 2rem;
    margin: 0.5rem 0 1rem;
  }
  h1 {
    margin: 0;
    font-size: 2rem;
    font-weight: 600;
  }
  h1 .mono {
    font-size: 1rem;
    font-weight: 400;
  }
  .summary {
    max-width: 52rem;
    margin: 0.35rem 0 0.75rem;
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .facts li {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .facts i {
    color: var(--muted);
  }
  h2 {
    margin: 2.25rem 0 0.9rem;
    font-size: 1.375rem;
    font-weight: 600;
  }
  .button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0 1rem;
    border-radius: var(--radius);
    font-weight: 600;
    text-decoration: none;
  }
  .button.primary {
    background: var(--accent);
    color: var(--accent-fg);
  }
  .pages {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
    gap: 1rem;
  }
  .page {
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .page > a {
    display: block;
    border-bottom: 1px solid var(--line);
  }
  .page-body {
    display: grid;
    gap: 0.4rem;
    padding: 0.8rem 1rem 0.9rem;
  }
  h3 {
    margin: 0;
    font-size: 1.125rem;
  }
  h3 i {
    color: var(--muted);
  }
  .page-body p {
    margin: 0;
    font-size: 0.9375rem;
  }
  .devices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.15rem;
    margin-top: 0.2rem;
  }
  .swatches {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
    gap: 0.75rem;
  }
  .swatch {
    display: grid;
    gap: 0.2rem;
  }
  .swatch span {
    height: 4.5rem;
    border-radius: var(--radius);
    box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.25);
  }
  .coverage {
    display: grid;
    gap: 0.5rem;
  }
  .cov-row {
    display: grid;
    grid-template-columns: minmax(0, 10rem) minmax(0, 1fr) 4rem;
    align-items: center;
    gap: 0.25rem 1rem;
  }
  .cov-missing {
    grid-column: 2 / -1;
    font-size: 0.9375rem;
  }
  .bar {
    height: 0.5rem;
    overflow: hidden;
    border-radius: 999px;
    background: var(--surface-2);
  }
  .bar span {
    display: block;
    height: 100%;
    background: var(--accent);
  }
  .search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 32rem;
    margin-bottom: 0.5rem;
    padding: 0 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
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
  @media (max-width: 40rem) {
    .cov-row {
      grid-template-columns: minmax(0, 1fr) 4rem;
    }
    .cov-row .bar {
      grid-column: 1 / -1;
      grid-row: 2;
    }
    .cov-missing {
      grid-column: 1 / -1;
    }
  }
</style>
