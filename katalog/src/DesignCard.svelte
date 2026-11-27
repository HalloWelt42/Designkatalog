<script>
  /** @type {{ design: any, selected: boolean, onfilter: () => void }} */
  let { design, selected, onfilter } = $props();

  const version = $derived(`v${design.version}-${design.id}`);
</script>

<article class="card" class:selected>
  <div class="swatches" aria-label="Farben">
    {#each design.palette as color (color.name)}
      <span class="swatch" style:background={color.value} title="{color.name} {color.value}"></span>
    {/each}
  </div>

  <div class="body">
    <div class="title-row">
      <h3>{design.name}</h3>
      <span class="version mono">{version}</span>
    </div>
    <p class="summary">{design.summary}</p>

    <dl class="facts">
      <div><dt>Schrift</dt><dd>{design.font}</dd></div>
      <div><dt>Modi</dt><dd>{design.themes.join(', ')}</dd></div>
      <div><dt>Kennung</dt><dd class="mono">{design.slug}/…</dd></div>
    </dl>

    <div class="coverage">
      <div class="coverage-row">
        <span>Abdeckung des Baukastens</span>
        <strong>{design.coverage.covered} / {design.coverage.total}</strong>
      </div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax={design.coverage.total} aria-valuenow={design.coverage.covered}>
        <span style:width="{(design.coverage.covered / design.coverage.total) * 100}%"></span>
      </div>
      {#if design.coverage.missing.length}
        <details>
          <summary>{design.coverage.missing.length} Arten fehlen noch</summary>
          <p class="missing">{design.coverage.missing.map((k) => k.de).join(', ')}</p>
        </details>
      {/if}
    </div>

    <ul class="tags" aria-label="Schlagworte">
      {#each design.tags as tag (tag)}<li>{tag}</li>{/each}
    </ul>

    <div class="actions">
      {#each design.demos as demo (demo.slug)}
        <a class="button primary" href="./ansicht/?design={design.slug}&demo={demo.slug}" title={demo.summary}>
          <i class="fa-solid {demo.icon}" aria-hidden="true"></i>
          {demo.title}
        </a>
      {/each}
      <button type="button" class="button" class:on={selected} aria-pressed={selected} onclick={onfilter}>
        <i class="fa-solid fa-tags" aria-hidden="true"></i>
        {design.elements.length} {design.elements.length === 1 ? "Element" : "Elemente"}
      </button>
    </div>
  </div>
</article>

<style>
  .card {
    display: grid;
    grid-template-rows: auto 1fr;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .card.selected {
    border-color: var(--accent);
  }
  .swatches {
    display: flex;
    height: 3.5rem;
  }
  .swatch {
    flex: 1;
  }
  .body {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    padding: 1rem;
  }
  .title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.25rem 0.75rem;
  }
  h3 {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 600;
  }
  .version {
    color: var(--muted);
  }
  .summary {
    margin: 0;
    color: var(--muted);
  }
  .facts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
    gap: 0.5rem;
    margin: 0;
  }
  .facts dt {
    color: var(--muted);
    font-size: 0.9375rem;
  }
  .facts dd {
    margin: 0;
    font-weight: 600;
  }
  .coverage {
    display: grid;
    gap: 0.35rem;
  }
  .coverage-row {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
    color: var(--muted);
    font-size: 0.9375rem;
  }
  .coverage-row strong {
    color: var(--fg);
  }
  .bar {
    height: 0.4rem;
    overflow: hidden;
    border-radius: 999px;
    background: var(--surface-2);
  }
  .bar span {
    display: block;
    height: 100%;
    background: var(--accent);
  }
  details summary {
    cursor: pointer;
    color: var(--muted);
    font-size: 0.9375rem;
  }
  .missing {
    margin: 0.35rem 0 0;
    font-size: 0.9375rem;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .tags li {
    padding: 0.1rem 0.5rem;
    border-radius: 0.25rem;
    background: var(--surface-2);
    font-size: 0.9375rem;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0 0.9rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface-2);
    color: inherit;
    font: inherit;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
  }
  .button.primary,
  .button.on {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--accent-fg);
  }
</style>
