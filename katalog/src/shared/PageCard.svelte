<script>
  // Karte einer Unterseite (Demo) eines Designs: lebende Vorschau, Titel, Kurzbeschreibung, Gerätewahl.
  import catalog from 'virtual:catalog';
  import DemoPreview from './DemoPreview.svelte';

  /** @type {{ root: string, design: any, demo: any }} */
  let { root, design, demo } = $props();

  const view = (device = '') =>
    `${root}ansicht/?design=${design.slug}&demo=${demo.slug}${device ? `&geraet=${device}` : ''}`;
</script>

<article class="page">
  <a class="shot" href={view()} aria-label="{design.name}, {demo.title} in der Ansicht">
    <DemoPreview src="{root}{demo.path}" title="Vorschau {design.name} {demo.title}" />
  </a>
  <div class="body">
    <h3><i class="fa-solid {demo.icon}" aria-hidden="true"></i> {demo.title}</h3>
    <p class="muted">{demo.summary}</p>
    <div class="devices">
      {#each catalog.devices as device (device.id)}
        <a class="tool" href={view(device.id)} title="{demo.title} im {device.title}">
          <i class="fa-solid {device.icon}" aria-hidden="true"></i><span class="sr">{device.title}</span>
        </a>
      {/each}
      <a class="tool" href={view('all')} title="Alle Geräte nebeneinander">
        <i class="fa-solid fa-table-columns" aria-hidden="true"></i><span class="sr">Alle nebeneinander</span>
      </a>
      <a class="tool" href="{root}{demo.path}" target="_blank" rel="noopener" title="Einzeln in neuem Tab">
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span class="sr">Einzeln öffnen</span>
      </a>
    </div>
  </div>
</article>

<style>
  .page {
    display: grid;
    grid-template-rows: auto 1fr;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .page:hover {
    border-color: var(--accent);
  }
  .shot {
    display: block;
    border-bottom: 1px solid var(--line);
  }
  .body {
    display: grid;
    align-content: start;
    gap: 0.35rem;
    padding: 0.75rem 0.9rem 0.8rem;
  }
  h3 {
    margin: 0;
    font-size: 1.0625rem;
    font-weight: 600;
  }
  h3 i {
    color: var(--muted);
  }
  p {
    margin: 0;
    font-size: 0.9375rem;
  }
  .devices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem;
    margin-top: 0.15rem;
  }
</style>
