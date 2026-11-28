<script>
  // Seite eines Designs: Beispielseiten mit Vorschau, Farben, Abdeckung des Baukastens. Die Elemente zeigt der Kitchensink,
  // die Suche über alle Kennungen die Schnellsuche der Ansicht.
  import catalog from 'virtual:catalog';
  import SiteHeader from '../shared/SiteHeader.svelte';
  import SiteFooter from '../shared/SiteFooter.svelte';
  import PageCard from '../shared/PageCard.svelte';
  import { setzeDesign } from '../shared/kontext.svelte.js';
  import { leseSeiten, seitenAdresse, startAdresse, ansichtAdresse, schreibe } from '../shared/adressen.js';
  import { inventarVon } from '../shared/bereich.js';

  // Adresse <bereich>/<design>/seiten/ (ältere Form design/?d= wird umgeschrieben)
  const slug = leseSeiten();
  const design = catalog.designs.find((d) => d.slug === slug) ?? catalog.designs[0];
  if (design) {
    document.title = `${design.name} - Designkatalog`;
    schreibe(seitenAdresse(design));
  }
  setzeDesign(design?.slug);

  const view = (demo) => ansichtAdresse(design.slug, demo.slug);

  // Abdeckung nach dem Inventar des Bereichs (tools/bereiche.json)
  const inventar = inventarVon(design);
  const groups = design
    ? inventar.groups.map((group) => {
        const kinds = inventar.kinds.filter((k) => k.group === group.id);
        const missing = design.coverage.missing.filter((k) => k.group === group.id);
        return { ...group, total: kinds.length, covered: kinds.length - missing.length, missing };
      })
    : [];
</script>

<SiteHeader active="design" />

{#if design}
  <main class="wrap">
    <nav class="crumb muted" aria-label="Pfad">
      <a href={startAdresse(design)}>Designs</a> <i class="fa-solid fa-angle-right" aria-hidden="true"></i> <span>{design.name}</span>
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
          <PageCard {design} {demo} />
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

  </main>
{:else}
  <main class="wrap"><p class="muted">Dieses Design gibt es nicht.</p></main>
{/if}

<SiteFooter />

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
