<script>
  // Kopfleiste aller Katalogseiten: Marke, Bereiche (Designs, Ansicht, Kitchensink), Darstellung.
  // Die Verweise folgen dem gewählten Design (kontext): Designs mit diesem Design gewählt, Ansicht mit seiner
  // Vorschauseite, Kitchensink mit seinem Kitchensink in der Ansicht (nur wenn das Design eins hat).
  // Elemente aller Designs findet die Schnellsuche der Ansicht.
  import catalog from 'virtual:catalog';
  import PrefsControls from './PrefsControls.svelte';
  import { kontext, startseiteDer } from './kontext.svelte.js';
  import { BASIS, startAdresse, ansichtAdresse } from './adressen.js';

  /** @type {{ active: 'designs' | 'design', children?: import('svelte').Snippet }} */
  let { active, children } = $props();

  /** Kennung der Kitchensink-Seite eines Designs (tools/demo-themes.json) */
  const KITCHENSINK = 'kitchensink';

  const design = $derived(catalog.designs.find((d) => d.slug === kontext.design));
  const sections = $derived([
    { id: 'designs', title: 'Designs', icon: 'fa-swatchbook', href: startAdresse(design) },
    {
      id: 'viewer',
      title: 'Ansicht',
      icon: 'fa-display',
      href: design ? ansichtAdresse(design.slug, startseiteDer(design)) : `${BASIS}ansicht/`,
    },
    ...(design?.demos.some((d) => d.slug === KITCHENSINK)
      ? [{ id: 'kitchensink', title: 'Kitchensink', icon: 'fa-shapes', href: ansichtAdresse(design.slug, KITCHENSINK) }]
      : []),
  ]);
</script>

<header class="site-head">
  <div class="wrap row">
    <a class="brand" href={BASIS}>
      <i class="fa-solid fa-swatchbook" aria-hidden="true"></i>
      <span>Designkatalog</span>
    </a>
    <nav aria-label="Bereiche">
      {#each sections as section (section.id)}
        <a
          class="tool"
          class:active={active === section.id || (active === 'design' && section.id === 'designs')}
          aria-current={active === section.id ? 'page' : undefined}
          href={section.href}
        >
          <i class="fa-solid {section.icon}" aria-hidden="true"></i><span class="label">{section.title}</span>
        </a>
      {/each}
    </nav>
    <span class="grow"></span>
    {@render children?.()}
    <PrefsControls />
    <!-- Baustein des Appkerns, der Ablauf für GitHub Pages legt ihn dazu -->
    <seiten-teilen></seiten-teilen>
  </div>
</header>

<style>
  .site-head {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid var(--line);
    background: color-mix(in srgb, var(--bg) 90%, transparent);
    backdrop-filter: blur(10px);
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
    padding-block: 0.6rem;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    margin-right: 0.5rem;
    font-size: 1.25rem;
    font-weight: 600;
    text-decoration: none;
  }
  .brand i {
    color: var(--accent);
  }
  nav {
    display: flex;
    gap: 0.2rem;
  }
  .grow {
    flex: 1;
  }
  seiten-teilen {
    --seite-taste: 2.25rem;
    color: var(--muted);
  }
  seiten-teilen:hover {
    color: var(--text);
  }
  @media (max-width: 40rem) {
    .label,
    .grow {
      display: none;
    }
  }
</style>
