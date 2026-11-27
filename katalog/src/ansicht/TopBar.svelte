<script>
  // Feste Kopfleiste der Ansicht: zurück zum Katalog, Design, Demo, Gerät, Ausrichtung,
  // Erscheinungsbild, Schriftgröße, Elementnamen, Demo einzeln öffnen.
  import catalog from 'virtual:catalog';
  import { prefs, setTheme, stepScale, setNames, SCALE } from '@designkatalog/demo-kit';
  import Menu from './Menu.svelte';
  import { view, currentDesign, currentDemo, selectDesign, selectDemo, stepDemo, demoSrc } from './view-state.svelte.js';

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

  const devices = [
    ...catalog.devices.map((d) => ({ id: d.id, title: d.title, icon: d.icon })),
    { id: 'all', title: 'Alle nebeneinander', icon: 'fa-table-columns' },
  ];
  const themes = [
    { value: 'light', title: 'Hell', icon: 'fa-sun' },
    { value: 'dark', title: 'Dunkel', icon: 'fa-moon' },
    { value: 'system', title: 'System', icon: 'fa-circle-half-stroke' },
  ];

  // Quer nur dort, wo es etwas ändert (Tablet, Telefon, alle nebeneinander)
  const canRotate = $derived(view.device !== 'desktop');
  const multipleDemos = $derived((design?.demos.length ?? 0) > 1);
</script>

<header class="bar">
  <div class="row">
    <a class="tool home" href="../" title="Zum Katalog">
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

    <span class="grow"></span>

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
      <button
        type="button"
        class="tool"
        class:active={view.landscape && canRotate}
        aria-pressed={view.landscape}
        disabled={!canRotate}
        title={canRotate ? 'Hoch oder quer' : 'Drehen gibt es für Tablet und Telefon'}
        onclick={() => (view.landscape = !view.landscape)}
      >
        <i class="fa-solid fa-rotate" aria-hidden="true"></i><span class="sr">Drehen</span>
      </button>
    </div>

    <span class="sep"></span>

    <div class="group" role="radiogroup" aria-label="Erscheinungsbild">
      {#each themes as theme (theme.value)}
        <button
          type="button"
          class="tool"
          class:active={prefs.theme === theme.value}
          role="radio"
          aria-checked={prefs.theme === theme.value}
          title={theme.title}
          onclick={() => setTheme(theme.value)}
        >
          <i class="fa-solid {theme.icon}" aria-hidden="true"></i><span class="sr">{theme.title}</span>
        </button>
      {/each}
    </div>

    <div class="group" aria-label="Schriftgröße">
      <button type="button" class="tool" title="Schrift kleiner" disabled={prefs.scale <= SCALE.min} onclick={() => stepScale(-1)}>
        <i class="fa-solid fa-minus" aria-hidden="true"></i><span class="sr">Schrift kleiner</span>
      </button>
      <button type="button" class="tool scale" title="Schriftgröße zurücksetzen" disabled={prefs.scale === SCALE.base} onclick={() => stepScale(0)}>
        {Math.round(prefs.scale * 100)}%
      </button>
      <button type="button" class="tool" title="Schrift größer" disabled={prefs.scale >= SCALE.max} onclick={() => stepScale(1)}>
        <i class="fa-solid fa-plus" aria-hidden="true"></i><span class="sr">Schrift größer</span>
      </button>
    </div>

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
  .group,
  .demo-nav {
    display: flex;
    align-items: center;
    gap: 0.15rem;
  }
  .tool {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    min-width: 2.5rem;
    min-height: 2.5rem;
    padding: 0 0.6rem;
    border: 0;
    border-radius: var(--radius);
    background: transparent;
    color: inherit;
    font: inherit;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
  }
  .tool:hover:not(:disabled) {
    background: var(--surface-2);
  }
  .tool.active {
    background: var(--accent);
    color: var(--accent-fg);
  }
  .tool:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .home {
    color: var(--accent);
  }
  .home.tool:hover {
    color: inherit;
  }
  .scale {
    min-width: 3.6rem;
    font-variant-numeric: tabular-nums;
  }
  .sep {
    width: 1px;
    align-self: stretch;
    margin: 0.35rem 0.15rem;
    background: var(--line);
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (max-width: 48rem) {
    .label,
    .sep,
    .grow {
      display: none;
    }
    .crumb .muted {
      display: none;
    }
  }
</style>
