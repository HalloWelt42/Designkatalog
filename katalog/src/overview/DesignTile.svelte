<script>
  // Kachel eines Designs in der Übersicht: lebende Vorschau, Name, Farben, Schrift, Seiten, Abdeckung.
  import catalog from 'virtual:catalog';
  import DemoPreview from '../shared/DemoPreview.svelte';

  /** @type {{ design: any }} */
  let { design } = $props();

  const previewDemo = $derived(design.demos.find((d) => d.slug === design.preview) ?? design.demos[0]);
  const detailHref = $derived(`./design/?d=${design.slug}`);
  const percent = $derived(Math.round((design.coverage.covered / design.coverage.total) * 100));
  const themeCount = catalog.themes.length;
</script>

<article class="tile">
  <a class="preview-link" href={detailHref} aria-label="{design.name} ansehen">
    {#if previewDemo}
      <DemoPreview src="./{previewDemo.path}" title="Vorschau {design.name}" />
    {/if}
    <div class="palette" aria-hidden="true">
      {#each design.palette as color (color.name)}<span style:background={color.value}></span>{/each}
    </div>
  </a>

  <div class="body">
    <div class="title-row">
      <h2><a href={detailHref}>{design.name}</a></h2>
      <span class="mono muted">v{design.version}</span>
    </div>
    <p class="summary">{design.summary}</p>

    <ul class="facts">
      <li><i class="fa-solid fa-font" aria-hidden="true"></i>{design.font}</li>
      <li><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>{design.themes.join(', ')}</li>
      <li title="Beispielseiten von {themeCount}">
        <i class="fa-solid fa-window-restore" aria-hidden="true"></i>{design.demos.length} / {themeCount} Seiten
      </li>
      <li title="{design.coverage.covered} von {design.coverage.total} Bauteilarten">
        <i class="fa-solid fa-puzzle-piece" aria-hidden="true"></i>{percent} % Baukasten
      </li>
    </ul>

    <div class="pages" aria-label="Seiten">
      {#each design.demos as demo (demo.slug)}
        <a class="chip" href="./ansicht/?design={design.slug}&demo={demo.slug}" title="{demo.title} in der Ansicht">
          <i class="fa-solid {demo.icon}" aria-hidden="true"></i>{demo.title}
        </a>
      {/each}
    </div>

    <ul class="tags" aria-label="Schlagworte">
      {#each design.tags as tag (tag)}<li>{tag}</li>{/each}
    </ul>
  </div>
</article>

<style>
  .tile {
    display: grid;
    grid-template-rows: auto 1fr;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    transition: border-color 150ms ease, transform 200ms ease;
  }
  .tile:hover {
    border-color: var(--accent);
  }
  .preview-link {
    display: block;
    border-bottom: 1px solid var(--line);
  }
  .palette {
    display: flex;
    height: 0.6rem;
  }
  .palette span {
    flex: 1;
  }
  .body {
    display: grid;
    align-content: start;
    gap: 0.7rem;
    padding: 1rem;
  }
  .title-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
  }
  h2 {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 600;
  }
  h2 a {
    text-decoration: none;
  }
  h2 a:hover {
    text-decoration: underline;
  }
  .summary {
    margin: 0;
    color: var(--muted);
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.9375rem;
  }
  .facts li {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .facts i {
    color: var(--muted);
  }
  .pages {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .pages .chip {
    text-decoration: none;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .tags li {
    padding: 0.05rem 0.45rem;
    border-radius: 0.25rem;
    background: var(--surface-2);
    color: var(--muted);
    font-size: 0.875rem;
  }
</style>
