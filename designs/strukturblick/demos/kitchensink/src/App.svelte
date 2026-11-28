<script>
  import { onMount, tick } from 'svelte';
  import { DemoKit, Schnellsuche, springeZu } from '@designkatalog/demo-kit';
  import { registry, design, designVersion, anchorFor } from './registry.js';
  import { groupViews } from './groups/index.js';

  const groups = registry.groups
    .map((group) => ({ ...group, elements: registry.elements.filter((el) => el.group === group.id) }))
    .filter((group) => group.elements.length);

  // Gruppen nacheinander einhängen: die erste ist sofort sichtbar, jede weitere folgt nach einem Bild,
  // damit die Seite nie sekundenlang leer bleibt. Mit ?messen=1 steht die Dauer je Gruppe in der Konsole.
  let mounted = $state(1);
  const measure = new URLSearchParams(location.search).has('messen');

  onMount(() => {
    let stopped = false;
    const step = async () => {
      if (stopped || mounted >= groups.length) return;
      const start = performance.now();
      mounted += 1;
      await tick();
      if (measure) console.info(`Gruppe ${groups[mounted - 1].id}: ${Math.round(performance.now() - start)} ms`);
      requestAnimationFrame(() => setTimeout(step, 0));
    };
    requestAnimationFrame(() => setTimeout(step, 0));
    return () => (stopped = true);
  });
</script>

<DemoKit
  title="{design.name} · Kitchensink"
  version={designVersion}
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/kitchensink/"
  darkClass={design.darkClass}
  elements={registry.elements}
/>

<!-- oben in der Mitte: springt sofort zum Element, auch wenn seine Gruppe noch aufgebaut wird -->
<Schnellsuche elements={registry.elements} groups={registry.groups} />

<div class="mx-auto flex max-w-[90rem] gap-6 px-6 pt-20 pb-10">
  <!-- Seitenleiste wie die Leiste der Vorlage (B8): Etiketten je Gruppe, Einträge in Zeilenhöhe -->
  <nav
    class="sticky top-20 hidden h-[calc(100vh-6rem)] w-(--sb-leiste-breite) shrink-0 flex-col bg-sb-leiste sb-erhaben-flach lg:flex"
    aria-label="Inhalt"
  >
    <p class="flex items-center gap-2 px-4 pt-3 text-sb-titel font-semibold">
      <i class="fa-solid fa-sitemap text-sb-akzent" aria-hidden="true"></i>{design.name}
    </p>
    <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
      {#each groups as group (group.id)}
        <p class="flex items-center gap-2 px-2 pt-4 pb-1 sb-etikett">
          {group.name}<span class="ml-auto font-sb-mono font-normal tracking-normal normal-case">{group.elements.length}</span>
        </p>
        <ul>
          {#each group.elements as el (el.id)}
            <li>
              <a
                href="#{anchorFor(el.id)}"
                onclick={(e) => {
                  e.preventDefault();
                  springeZu(el.id);
                }}
                class="flex min-h-(--sb-zeile) items-center px-2 text-sb-klein text-sb-text-2 no-underline hover:bg-sb-wechsel hover:text-sb-text-1 sb-fokus-innen"
              >
                <span class="truncate">{el.name}</span>
              </a>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
    <p class="flex items-center gap-2 px-3 py-2 text-sb-marke text-sb-text-3 sb-linie-oben">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i><span class="font-sb-mono">{designVersion}</span>
    </p>
  </nav>

  <main class="min-w-0 flex-1 space-y-16">
    <header class="pt-2">
      <h1 class="m-0 flex items-center gap-3 text-sb-seitentitel font-semibold">
        <i class="fa-solid fa-sitemap text-sb-akzent" aria-hidden="true"></i>{design.name} Kitchensink
      </h1>
      <p class="mt-2 max-w-[75ch] text-sb-text-2">{design.summary}</p>
      <p class="mt-2 text-sb-klein text-sb-text-3">
        <span class="font-sb-mono">{registry.elements.length}</span>
        {registry.elements.length === 1 ? 'Element' : 'Elemente'} · <span class="font-sb-mono">{designVersion}</span> · Namen zeigen mit Alt+N
      </p>
    </header>

    {#each groups.slice(0, mounted) as group (group.id)}
      <section class="space-y-12" aria-labelledby="group-{group.id}">
        <div class="pb-3 sb-linie-unten-stark">
          <h2 id="group-{group.id}" class="m-0 text-sb-seitentitel font-semibold">{group.name}</h2>
          <p class="mt-1 text-sb-klein text-sb-text-2">{group.summary}</p>
        </div>
        {#if groupViews[group.id]}
          {@const View = groupViews[group.id]}
          <View />
        {/if}
      </section>
    {/each}
    {#if mounted < groups.length}
      <p class="text-sb-klein text-sb-text-3" role="status">Weitere Gruppen werden aufgebaut …</p>
    {/if}
  </main>
</div>
