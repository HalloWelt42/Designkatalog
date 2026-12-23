<script>
  // Vollansicht des gewählten Designs auf der Startseite: füllt den Rest des Fensters. Die Geräte seines Bereichs
  // (Notebook und Telefon, Monitor) zeigen die echte Vorschauseite des Designs live (Gerätebühne); Hell und Dunkel folgen dem Erscheinungsbild des Katalogs und
  // lassen sich hier eigens umschalten. Neue Besucher sehen einmal den Hinweis, dass ein Klick auf das Gerät das Design öffnet.
  import { onMount } from 'svelte';
  import { prefs, isDark, onSystemThemeChange } from '@designkatalog/demo-kit';
  import DeviceStage from '../shared/DeviceStage.svelte';
  import { BASIS, seitenAdresse, demoAdresse, ansichtAdresse } from '../shared/adressen.js';
  import { geraeteVon } from '../shared/bereich.js';
  import FirstVisitHint from './FirstVisitHint.svelte';

  /** @type {{ design: any, version: string }} */
  let { design, version } = $props();

  // eigene Wahl für die Vorschau; ohne Wahl gilt das Erscheinungsbild des Katalogs. Schaltet jemand das
  // Erscheinungsbild des Katalogs um, gilt wieder dieses (die eigene Wahl fällt weg), damit nie etwas hängen bleibt.
  let chosen = $state(/** @type {'light' | 'dark' | null} */ (null));
  let lastTheme = prefs.theme;
  $effect(() => {
    if (prefs.theme !== lastTheme) {
      lastTheme = prefs.theme;
      chosen = null;
    }
  });
  // Wechsel des Geräts zwischen Hell und Dunkel (Erscheinungsbild "System") zählt auch
  let systemWechsel = $state(0);
  onMount(() => onSystemThemeChange(() => (systemWechsel += 1)));
  const mode = $derived(chosen ?? (void prefs.theme, void systemWechsel, isDark() ? 'dark' : 'light'));

  const detailHref = $derived(seitenAdresse(design));
  const firstDemo = $derived(design.demos.find((d) => d.slug === design.preview) ?? design.demos[0]);
  const previewSrc = $derived(firstDemo ? demoAdresse(firstDemo) : '');
  const modes = [
    { value: 'light', title: 'Hell', icon: 'fa-sun' },
    { value: 'dark', title: 'Dunkel', icon: 'fa-moon' },
  ];
</script>

<section class="stage" aria-labelledby="stage-title">
  <a class="shot" href={detailHref} aria-label="{design.name} ansehen: alle Seiten">
    {#if previewSrc}
      {#key `${design.slug}-${chosen}`}
        <DeviceStage src={previewSrc} geraete={geraeteVon(design)} theme={chosen} title={design.name} />
      {/key}
    {/if}
    <FirstVisitHint />
  </a>
  <div class="info">
    <div class="text">
      <h2 id="stage-title">{design.name} <span class="mono muted">v{design.version}</span></h2>
      <p class="muted">{design.summary}</p>
    </div>
    <div class="actions">
      <div class="modes" role="radiogroup" aria-label="Vorschau hell oder dunkel">
        {#each modes as option (option.value)}
          <button
            type="button"
            class="tool"
            class:active={mode === option.value}
            role="radio"
            aria-checked={mode === option.value}
            title="Vorschau {option.title.toLowerCase()}"
            onclick={() => (chosen = option.value === (isDark() ? 'dark' : 'light') ? null : option.value)}
          >
            <i class="fa-solid {option.icon}" aria-hidden="true"></i><span class="label">{option.title}</span>
          </button>
        {/each}
      </div>
      <a class="button primary" href={detailHref}>
        <i class="fa-solid fa-table-cells-large" aria-hidden="true"></i>
        {design.demos.length} {design.demos.length === 1 ? 'Seite' : 'Seiten'}
      </a>
      {#if firstDemo}
        <a class="button" href={ansichtAdresse(design.slug, firstDemo.slug)}>
          <i class="fa-solid fa-display" aria-hidden="true"></i> Ansicht
        </a>
      {/if}
    </div>
  </div>
  <div class="foot muted">
    <span>Designkatalog {version} · © 2025-2026 HalloWelt42, alle Designs · <a href="{BASIS}catalog.json">catalog.json</a></span>
    <!-- wie in SiteFooter: Baustein des Appkerns für öffentliche Seiten -->
    <seiten-fuss></seiten-fuss>
  </div>
</section>

<style>
  .stage {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) * 2);
    background: radial-gradient(70% 80% at 50% 40%, var(--surface), var(--surface-2));
  }
  /* Bühne füllt die verfügbare Höhe und Breite, bleibt ganz sichtbar */
  .shot {
    position: relative;
    display: block;
    flex: 1;
    min-height: 0;
    margin: 1rem 1rem 0;
    cursor: pointer;
  }
  .shot:focus-visible {
    background: var(--surface-2);
  }
  .info {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.25rem;
    padding: 0.5rem 1.25rem 0.25rem;
  }
  .text {
    min-width: 0;
    flex: 1 1 20rem;
  }
  h2 {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 600;
  }
  h2 .mono {
    font-size: 0.9375rem;
    font-weight: 400;
  }
  .text p {
    margin: 0.15rem 0 0;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }
  .modes {
    display: flex;
    gap: 0.15rem;
    padding: 0.15rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.5rem;
    padding: 0 0.9rem;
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
  .foot {
    flex: none;
    margin: 0;
    padding: 0.25rem 1.25rem 0.6rem;
    font-size: 0.875rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0 0.5rem;
  }
  seiten-fuss {
    --seite-taste: 2rem;
    font-size: inherit;
  }
  @media (max-width: 40rem) {
    .label {
      display: none;
    }
  }
</style>
