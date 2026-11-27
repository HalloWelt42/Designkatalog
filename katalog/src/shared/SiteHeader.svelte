<script>
  // Kopfleiste aller Katalogseiten: Marke, Bereiche (Designs, Elemente, Ansicht), Darstellung.
  import catalog from 'virtual:catalog';
  import PrefsControls from './PrefsControls.svelte';

  /** @type {{ root: string, active: 'designs' | 'elements' | 'design', children?: import('svelte').Snippet }} */
  let { root, active, children } = $props();

  const first = catalog.designs[0];
  const sections = [
    { id: 'designs', title: 'Designs', icon: 'fa-swatchbook', href: `${root}` },
    { id: 'elements', title: 'Elemente', icon: 'fa-tags', href: `${root}elemente/` },
    {
      id: 'viewer',
      title: 'Ansicht',
      icon: 'fa-display',
      href: first ? `${root}ansicht/?design=${first.slug}&demo=${first.demos[0]?.slug ?? ''}` : `${root}ansicht/`,
    },
  ];
</script>

<header class="site-head">
  <div class="wrap row">
    <a class="brand" href={root}>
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
  @media (max-width: 40rem) {
    .label,
    .grow {
      display: none;
    }
  }
</style>
