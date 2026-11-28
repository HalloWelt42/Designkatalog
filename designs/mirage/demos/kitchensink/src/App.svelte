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

<div class="mx-auto flex max-w-7xl gap-10 px-4 pt-20 pb-10 sm:px-6 lg:px-8">
  <nav class="sticky top-20 hidden h-[calc(100vh-6rem)] w-56 shrink-0 overflow-y-auto lg:block" aria-label="Inhalt">
    <p class="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-zinc-400">{design.name}</p>
    {#each groups as group (group.id)}
      <p class="mt-5 mb-1.5 text-sm font-semibold text-gray-900 dark:text-white">{group.name}</p>
      <ul class="space-y-1 border-l border-gray-200 dark:border-white/10">
        {#each group.elements as el (el.id)}
          <li>
            <a
              href="#{anchorFor(el.id)}"
              onclick={(e) => {
                e.preventDefault();
                springeZu(el.id);
              }}
              class="-ml-px block border-l border-transparent py-0.5 pl-3 text-sm text-gray-600 transition hover:border-gray-400 hover:text-gray-900 dark:text-zinc-400 dark:hover:border-white/40 dark:hover:text-white"
            >
              {el.name}
            </a>
          </li>
        {/each}
      </ul>
    {/each}
  </nav>

  <main class="min-w-0 flex-1 space-y-16">
    <header>
      <h1 class="text-3xl font-bold text-gray-900 xs:text-4xl dark:text-white">{design.name} Kitchensink</h1>
      <p class="mt-3 max-w-3xl leading-relaxed text-gray-600 dark:text-zinc-400">{design.summary}</p>
      <p class="mt-2 text-sm text-gray-500 dark:text-zinc-500">
        {registry.elements.length} {registry.elements.length === 1 ? "Element" : "Elemente"} · {designVersion} · Namen zeigen mit Alt+N
      </p>
    </header>

    {#each groups.slice(0, mounted) as group (group.id)}
      <section class="space-y-12" aria-labelledby="group-{group.id}">
        <div class="border-b border-gray-200 pb-3 dark:border-white/10">
          <h2 id="group-{group.id}" class="text-2xl font-semibold text-gray-900 dark:text-white">{group.name}</h2>
          <p class="mt-1 text-sm text-gray-500 dark:text-zinc-400">{group.summary}</p>
        </div>
        {#if groupViews[group.id]}
          {@const View = groupViews[group.id]}
          <View />
        {/if}
      </section>
    {/each}
    {#if mounted < groups.length}
      <p class="text-sm text-gray-500 dark:text-zinc-500" role="status">Weitere Gruppen werden aufgebaut …</p>
    {/if}
  </main>
</div>
