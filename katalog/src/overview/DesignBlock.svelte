<script>
  // Kachel eines Designs auf der Startseite: genau ein gebautes Gesamtbild (Laptop und Telefon),
  // darunter nur der Name. Alles Weitere (Seiten, Farben, Abdeckung, Elemente) zeigt die Designseite.

  /** @type {{ design: any }} */
  let { design } = $props();

  const detailHref = $derived(`./design/?d=${design.slug}`);
</script>

<a class="tile" href={detailHref} aria-label="{design.name} ansehen">
  {#if design.previewImage}
    <img src="./{design.previewImage}" alt="{design.name} auf Laptop und Telefon" loading="lazy" width="1600" height="833" />
  {/if}
  <span class="caption">
    <strong>{design.name}</strong>
    <span class="muted">{design.demos.length} {design.demos.length === 1 ? 'Seite' : 'Seiten'}</span>
  </span>
</a>

<style>
  .tile {
    display: grid;
    gap: 0.6rem;
    padding: 1.25rem 1.25rem 1rem;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: radial-gradient(70% 80% at 50% 40%, var(--surface), var(--surface-2));
    text-decoration: none;
    transition: border-color 150ms ease;
  }
  .tile:hover {
    border-color: var(--accent);
  }
  img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 300ms ease;
  }
  .tile:hover img {
    transform: translateY(-4px);
  }
  .caption {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
  }
  strong {
    font-size: 1.25rem;
    font-weight: 600;
  }
  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
</style>
