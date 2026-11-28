<script>
  import { onMount, tick } from 'svelte';
  import { DemoKit, Schnellsuche, springeZu } from '@designkatalog/demo-kit';
  import { Icon, Counter, FOCUS, EYEBROW } from '@designkatalog/kiste';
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

<div class="ki-karo min-h-screen">
  <div class="mx-auto flex max-w-[90rem] gap-6 px-6 pt-20 pb-10">
    <!-- Seitenleiste wie die Seitenleiste der Vorlage (3.2): Papier weich, Gruppen als Mono-Beschriftung, Einträge in Knopfhöhe -->
    <nav
      class="sticky top-20 hidden h-[calc(100vh-6rem)] w-[16.5rem] shrink-0 flex-col rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich lg:flex"
      aria-label="Inhalt"
    >
      <p class="flex items-center gap-2 px-4 pt-4 text-ki-titel-2 font-medium ki-titelschrift">
        <Icon name="table-cells-large" class="text-[0.9em]" />{design.name}
      </p>
      <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {#each groups as group (group.id)}
          <p class={[EYEBROW, 'flex items-center gap-2 px-3 pt-5 pb-1 tracking-[0.14em]']}>
            {group.name}<Counter value={group.elements.length} tone="leise" class="ml-auto tracking-normal" />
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
                  class={['flex min-h-ki-griff items-center rounded-ki-2 px-3 text-ki-klein font-medium text-ki-tinte-weich no-underline hover:bg-ki-papier-tief hover:text-ki-tinte', FOCUS]}
                >
                  <span class="truncate">{el.name}</span>
                </a>
              </li>
            {/each}
          </ul>
        {/each}
      </div>
      <p class="flex items-center gap-2 border-t border-ki-papier-linie px-4 py-2 font-ki-code text-ki-klein text-ki-tinte-leise">
        <span class="size-ki-leuchte rounded-full bg-ki-moos" aria-hidden="true"></span>{designVersion}
      </p>
    </nav>

    <main class="min-w-0 flex-1 space-y-16">
      <header class="pt-2">
        <p class={EYEBROW}>Kitchensink</p>
        <h1 class="mt-1 text-ki-titel">{design.name}</h1>
        <p class="mt-3 max-w-[75ch] text-ki-tinte-weich">{design.summary}</p>
        <p class="mt-2 text-ki-klein text-ki-tinte-leise">
          <Counter value={registry.elements.length} tone="stark" />
          {registry.elements.length === 1 ? 'Element' : 'Elemente'} · <span class="font-ki-code">{designVersion}</span> · Namen zeigen mit Alt+N
        </p>
      </header>

      {#each groups.slice(0, mounted) as group (group.id)}
        <section class="space-y-12" aria-labelledby="group-{group.id}">
          <div class="border-b border-ki-papier-linie pb-3">
            <h2 id="group-{group.id}" class="text-ki-titel">{group.name}</h2>
            <p class="mt-2 text-ki-klein text-ki-tinte-weich">{group.summary}</p>
          </div>
          {#if groupViews[group.id]}
            {@const View = groupViews[group.id]}
            <View />
          {/if}
        </section>
      {/each}
      {#if mounted < groups.length}
        <p class="text-ki-klein text-ki-tinte-leise" role="status">Weitere Gruppen werden aufgebaut …</p>
      {/if}
    </main>
  </div>
</div>
