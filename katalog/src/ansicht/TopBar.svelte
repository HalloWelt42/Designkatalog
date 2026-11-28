<script>
  // Feste Kopfleiste der Ansicht: zurück zum Katalog, Design, Demo, Gerät, Ausrichtung,
  // Erscheinungsbild, Schriftgröße, Elementnamen, Demo einzeln öffnen, Schnellsuche über alle Designs und Seiten.
  import catalog from 'virtual:catalog';
  import { prefs, setNames, Schnellsuche, springeInRahmen } from '@designkatalog/demo-kit';
  import Menu from './Menu.svelte';
  import { startAdresse } from '../shared/adressen.js';
  import PrefsControls from '../shared/PrefsControls.svelte';
  import { ALLE } from '../shared/bereich.js';
  import { view, currentDesign, currentDemo, currentDevices, selectDesign, selectDemo, stepDemo, demoSrc, zeigeElement } from './view-state.svelte.js';

  const design = $derived(currentDesign());
  const demo = $derived(currentDemo());

  const designOptions = catalog.designs.map((d) => ({
    value: d.slug,
    title: d.name,
    icon: 'fa-swatchbook',
    hint: `${d.demos.length} ${d.demos.length === 1 ? 'Seite' : 'Seiten'} · v${d.version}`,
  }));
  const demoOptions = $derived(
    (design?.demos ?? []).map((d) => ({ value: d.slug, title: d.title, icon: d.icon, hint: d.summary })),
  );

  // Gerätewahl: die Geräte des Bereichs, bei mehreren dazu alle nebeneinander (tools/bereiche.json)
  const devices = $derived([
    ...currentDevices().map((d) => ({ id: d.id, title: d.title, icon: d.icon })),
    ...(currentDevices().length > 1 ? [{ id: ALLE, title: 'Alle nebeneinander', icon: 'fa-table-columns' }] : []),
  ]);

  // Drehen nur, wenn der Bereich drehbare Geräte hat; wirksam, wenn eins davon zu sehen ist
  const rotatable = $derived(currentDevices().filter((d) => d.rotatable));
  const canRotate = $derived(rotatable.some((d) => d.id === view.device) || (view.device === ALLE && rotatable.length > 0));
  const rotateHint = $derived(`Drehen gibt es für ${rotatable.map((d) => d.title).join(' und ')}`);
  const multipleDemos = $derived((design?.demos.length ?? 0) > 1);

  // Suchbar ist jedes Element aller Designs: Bauteile (liegen im Kitchensink) und Seitenteile (auf ihrer Themenseite).
  // Der Ort nennt Design und Seite; ein Treffer auf einer anderen Seite wechselt dorthin (zeigeElement).
  const searchable = catalog.designs.flatMap((d) => {
    const gruppe = new Map(d.groups.map((g) => [g.id, g.name]));
    const seite = new Map(d.demos.map((x) => [x.slug, x.title]));
    return d.elements.map((el) => ({
      ...el,
      design: d.slug,
      ort: `${d.name} · ${el.demo ? seite.get(el.demo) ?? el.demo : gruppe.get(el.group) ?? el.group}`,
    }));
  });
</script>

<header class="bar">
  <div class="row">
    <a class="tool home" href={startAdresse(design)} title="Zum Katalog">
      <i class="fa-solid fa-swatchbook" aria-hidden="true"></i>
      <span class="label">Katalog</span>
    </a>

    <Menu label="Design" value={view.design} options={designOptions} onselect={selectDesign} />

    <div class="demo-nav">
      <button type="button" class="tool" title="Vorige Seite" disabled={!multipleDemos} onclick={() => stepDemo(-1)}>
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i><span class="sr">Vorige Seite</span>
      </button>
      <Menu label="Seite" value={view.demo} options={demoOptions} onselect={selectDemo} />
      <button type="button" class="tool" title="Nächste Seite" disabled={!multipleDemos} onclick={() => stepDemo(1)}>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span class="sr">Nächste Seite</span>
      </button>
    </div>

    <div class="grow search">
      <Schnellsuche lage="leiste" elements={searchable} kopieren onspringe={(treffer) => zeigeElement(treffer, springeInRahmen)} />
    </div>

    <div class="group" role="radiogroup" aria-label="Gerät">
      {#each devices as device (device.id)}
        <button
          type="button"
          class="tool"
          class:active={view.device === device.id}
          role="radio"
          aria-checked={view.device === device.id}
          title={device.title}
          onclick={() => (view.device = device.id)}
        >
          <i class="fa-solid {device.icon}" aria-hidden="true"></i><span class="sr">{device.title}</span>
        </button>
      {/each}
      {#if rotatable.length}
        <button
          type="button"
          class="tool"
          class:active={view.landscape && canRotate}
          aria-pressed={view.landscape}
          disabled={!canRotate}
          title={canRotate ? 'Hoch oder quer' : rotateHint}
          onclick={() => (view.landscape = !view.landscape)}
        >
          <i class="fa-solid fa-rotate" aria-hidden="true"></i><span class="sr">Drehen</span>
        </button>
      {/if}
    </div>

    <span class="sep"></span>

    <PrefsControls />

    <button
      type="button"
      class="tool"
      class:active={prefs.names}
      aria-pressed={prefs.names}
      title="Elementnamen zeigen (Alt+N)"
      onclick={() => setNames(!prefs.names)}
    >
      <i class="fa-solid fa-tags" aria-hidden="true"></i><span class="label">Namen</span>
    </button>

    <a class="tool" href={demoSrc()} target="_blank" rel="noopener" title="Seite einzeln in neuem Tab öffnen">
      <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span class="sr">Einzeln öffnen</span>
    </a>
  </div>
  {#if demo}
    <p class="crumb">
      <span>{design?.name}</span> <i class="fa-solid fa-angle-right" aria-hidden="true"></i> <span>{demo.title}</span>
      <span class="muted">· {demo.summary}</span>
    </p>
  {/if}
</header>

<style>
  .bar {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid var(--line);
    background: color-mix(in srgb, var(--bg) 92%, transparent);
    backdrop-filter: blur(10px);
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.75rem 0.35rem;
  }
  .crumb {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.35rem;
    margin: 0;
    padding: 0 0.85rem 0.45rem;
    font-size: 0.9375rem;
    font-weight: 600;
  }
  .crumb i {
    color: var(--muted);
    font-size: 0.75em;
  }
  .muted {
    color: var(--muted);
    font-weight: 400;
  }
  .grow {
    flex: 1;
  }
  .search {
    display: flex;
    justify-content: center;
    min-width: 12rem;
  }
  .group,
  .demo-nav {
    display: flex;
    align-items: center;
    gap: 0.15rem;
  }
  .home {
    color: var(--accent);
  }
  .home.tool:hover {
    color: inherit;
  }
  .sep {
    width: 1px;
    align-self: stretch;
    margin: 0.35rem 0.15rem;
    background: var(--line);
  }
  @media (max-width: 48rem) {
    .label,
    .sep {
      display: none;
    }
    .search {
      order: 10;
      flex-basis: 100%;
    }
    .crumb .muted {
      display: none;
    }
  }
</style>
