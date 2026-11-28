<script>
  // Vollansicht des gewählten Designs auf der Startseite: großes Gesamtbild, Name, Kurzbeschreibung,
  // Wege zur Designseite (alle Seiten) und in die Ansicht mit Geräterahmen.
  /** @type {{ design: any }} */
  let { design } = $props();

  const detailHref = $derived(`./design/?d=${design.slug}`);
  const firstDemo = $derived(design.demos.find((d) => d.slug === design.preview) ?? design.demos[0]);
</script>

<section class="stage" aria-labelledby="stage-title">
  <a class="shot" href={detailHref} aria-label="{design.name}: alle Seiten ansehen">
    {#if design.previewImage}
      <img src="./{design.previewImage}" alt="{design.name} auf Laptop und Telefon" width="1600" height="833" />
    {/if}
  </a>
  <div class="info">
    <div>
      <h2 id="stage-title">{design.name} <span class="mono muted">v{design.version}</span></h2>
      <p class="muted">{design.summary}</p>
    </div>
    <div class="actions">
      <a class="button primary" href={detailHref}>
        <i class="fa-solid fa-table-cells-large" aria-hidden="true"></i>
        {design.demos.length} {design.demos.length === 1 ? 'Seite' : 'Seiten'} ansehen
      </a>
      {#if firstDemo}
        <a class="button" href="./ansicht/?design={design.slug}&demo={firstDemo.slug}">
          <i class="fa-solid fa-display" aria-hidden="true"></i> Ansicht
        </a>
      {/if}
    </div>
  </div>
</section>

<style>
  .stage {
    margin-top: 1.25rem;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: radial-gradient(70% 80% at 50% 40%, var(--surface), var(--surface-2));
  }
  .shot {
    display: block;
    padding: 1.5rem 1.5rem 0.5rem;
  }
  img {
    display: block;
    width: min(100%, 80rem);
    height: auto;
    margin-inline: auto;
  }
  .info {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding: 0.75rem 1.5rem 1.25rem;
  }
  h2 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
  }
  h2 .mono {
    font-size: 0.9375rem;
    font-weight: 400;
  }
  p {
    max-width: 52rem;
    margin: 0.25rem 0 0;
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
    padding: 0 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    font-weight: 600;
    text-decoration: none;
  }
  .button.primary {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--accent-fg);
  }
</style>
