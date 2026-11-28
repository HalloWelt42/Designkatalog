<script>
  import { onMount, tick } from 'svelte';
  import { DemoKit, Schnellsuche, springeZu } from '@designkatalog/demo-kit';
  import { Icon, Counter, FOCUS, HEADLINE } from '@designkatalog/atelier';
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
  catalogHref="../../../{design.bereich}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/kitchensink/"
  darkClass={design.darkClass}
  elements={registry.elements}
/>

<!-- oben in der Mitte: springt sofort zum Element, auch wenn seine Gruppe noch aufgebaut wird -->
<Schnellsuche elements={registry.elements} groups={registry.groups} />

{#snippet zeichen()}
  <span class="grid size-[calc(1.125rem*var(--at-faktor))] shrink-0 place-items-center rounded-at-r3 bg-linear-to-br from-at-koralle to-at-violett text-at-einheit text-at-auf-farbe">
    <Icon name="palette" />
  </span>
{/snippet}

<div class="mx-auto flex max-w-[90rem] gap-6 px-6 pt-20 pb-10">
  <!-- Seitenleiste wie die Tafelspalte der Werkbank (B9): Kopf als Reiterzeile, Kopfzeilen je Gruppe, Zeilen 24 px -->
  <nav
    class="sticky top-20 hidden h-[calc(100vh-6rem)] w-at-tafel shrink-0 flex-col bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)] lg:flex"
    aria-label="Inhalt"
  >
    <p class="flex h-at-reiterzeile items-center gap-at-l6 bg-at-leiste px-at-l8 font-at-zahl text-at-zeichen font-semibold shadow-[inset_0_-1px_0_var(--at-rand)]">
      {@render zeichen()}{design.name}
    </p>
    <div class="min-h-0 flex-1 overflow-y-auto px-at-l4 pb-at-l12">
      {#each groups as group (group.id)}
        <p class={[HEADLINE, 'flex items-center gap-at-l6 px-at-l8 pt-at-l12 pb-at-l4']}>
          {group.name}<Counter value={group.elements.length} class="ml-auto normal-case" />
        </p>
        <ul class="m-0 list-none p-0">
          {#each group.elements as el (el.id)}
            <li>
              <a
                href="#{anchorFor(el.id)}"
                onclick={(e) => {
                  e.preventDefault();
                  springeZu(el.id);
                }}
                class={['flex h-at-zeile items-center px-at-l8 text-at-basis text-at-text-2 no-underline hover:bg-at-hover hover:text-at-text', FOCUS]}
              >
                <span class="truncate">{el.name}</span>
              </a>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
    <p class="flex h-at-status items-center gap-at-l6 bg-at-leiste px-at-l10 text-at-status text-at-text-2 shadow-[0_-1px_0_var(--at-rand)]">
      <Icon name="circle-info" /><span class="font-at-zahl">{designVersion}</span>
    </p>
  </nav>

  <main class="min-w-0 flex-1 space-y-16">
    <header class="pt-2">
      <h1 class="flex items-center gap-3 text-[1.5rem] font-bold">
        <span class="grid size-8 shrink-0 place-items-center rounded-at-r3 bg-linear-to-br from-at-koralle to-at-violett text-base text-at-auf-farbe">
          <Icon name="palette" />
        </span>{design.name} Kitchensink
      </h1>
      <p class="mt-2 max-w-[75ch] text-[0.9375rem] text-at-text-2">{design.summary}</p>
      <p class="mt-2 text-at-status text-at-text-3">
        <Counter value={registry.elements.length} />
        {registry.elements.length === 1 ? 'Element' : 'Elemente'} · <span class="font-at-zahl">{designVersion}</span> · Namen zeigen mit Alt+N
      </p>
    </header>

    {#each groups.slice(0, mounted) as group (group.id)}
      <section class="space-y-12" aria-labelledby="group-{group.id}">
        <div class="pb-3 shadow-[0_1px_0_var(--at-rand-stark)]">
          <h2 id="group-{group.id}" class="text-[1.25rem] font-semibold">{group.name}</h2>
          <p class="mt-1 text-at-basis text-at-text-2">{group.summary}</p>
        </div>
        {#if groupViews[group.id]}
          {@const View = groupViews[group.id]}
          <View />
        {/if}
      </section>
    {/each}
    {#if mounted < groups.length}
      <p class="text-at-status text-at-text-3" role="status">Weitere Gruppen werden aufgebaut …</p>
    {/if}
  </main>
</div>
