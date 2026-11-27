<script>
  // Block eines Designs auf der Startseite: für sich abgegrenzt, mit Kopf (Name, Farben, Schrift, Abdeckung)
  // und allen Unterseiten als lebende Vorschau.
  import PageCard from '../shared/PageCard.svelte';

  /** @type {{ design: any }} */
  let { design } = $props();

  const detailHref = $derived(`./design/?d=${design.slug}`);
  const percent = $derived(Math.round((design.coverage.covered / design.coverage.total) * 100));
</script>

<section class="block" aria-labelledby="design-{design.slug}">
  <header class="head">
    <div class="palette" aria-label="Farben von {design.name}">
      {#each design.palette as color (color.name)}<span style:background={color.value} title="{color.name} {color.value}"></span>{/each}
    </div>
    <div class="title-row">
      <h2 id="design-{design.slug}"><a href={detailHref}>{design.name}</a></h2>
      <span class="mono muted">v{design.version}</span>
      <span class="grow"></span>
      <a class="tool" href={detailHref}><i class="fa-solid fa-circle-info" aria-hidden="true"></i><span class="label">Designseite</span></a>
      <a class="tool" href="./elemente/?d={design.slug}"><i class="fa-solid fa-tags" aria-hidden="true"></i><span class="label">{design.elements.length} Elemente</span></a>
    </div>
    <p class="summary muted">{design.summary}</p>
    <ul class="facts">
      <li><i class="fa-solid fa-font" aria-hidden="true"></i>{design.font}</li>
      <li><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>{design.themes.join(', ')}</li>
      <li><i class="fa-solid fa-window-restore" aria-hidden="true"></i>{design.demos.length} {design.demos.length === 1 ? 'Seite' : 'Seiten'}</li>
      <li title="{design.coverage.covered} von {design.coverage.total} Bauteilarten">
        <i class="fa-solid fa-puzzle-piece" aria-hidden="true"></i>{percent} % Baukasten
      </li>
      {#each design.tags as tag (tag)}<li class="tag">{tag}</li>{/each}
    </ul>
  </header>

  <div class="pages">
    {#each design.demos as demo (demo.slug)}
      <PageCard root="./" {design} {demo} />
    {/each}
  </div>
</section>

<style>
  .block {
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: var(--surface-2);
  }
  .head {
    display: grid;
    gap: 0.5rem;
    padding: 0 1.1rem 1rem;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }
  .palette {
    display: flex;
    height: 0.5rem;
    margin: 0 -1.1rem 0.4rem;
  }
  .palette span {
    flex: 1;
  }
  .title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 0.75rem;
  }
  h2 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
  }
  h2 a {
    text-decoration: none;
  }
  h2 a:hover {
    text-decoration: underline;
  }
  .grow {
    flex: 1;
  }
  .summary {
    margin: 0;
    max-width: 60rem;
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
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
  .facts .tag {
    padding: 0.05rem 0.45rem;
    border-radius: 0.25rem;
    background: var(--surface-2);
    color: var(--muted);
    font-size: 0.875rem;
  }
  .pages {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
    gap: 0.9rem;
    padding: 1rem 1.1rem 1.1rem;
  }
  @media (max-width: 40rem) {
    .label,
    .grow {
      display: none;
    }
  }
</style>
