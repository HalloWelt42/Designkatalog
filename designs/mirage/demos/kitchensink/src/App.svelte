<script>
  import { onMount } from 'svelte';
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry, design, designVersion, anchorFor } from './registry.js';
  import { groupViews } from './groups/index.js';

  const groups = registry.groups
    .map((group) => ({ ...group, elements: registry.elements.filter((el) => el.group === group.id) }))
    .filter((group) => group.elements.length);

  // ?el=<kennung> springt zum Musterblock und hebt ihn kurz hervor (Verweise aus dem Katalog)
  onMount(() => {
    const id = new URLSearchParams(location.search).get('el');
    if (!id) return;
    const target = document.getElementById(anchorFor(id));
    if (!target) return;
    target.scrollIntoView({ block: 'start' });
    target.animate(
      [{ boxShadow: '0 0 0 3px var(--color-snow-flurry-200)' }, { boxShadow: '0 0 0 0 transparent' }],
      { duration: 1800, easing: 'ease-out' },
    );
  });
</script>

<DemoKit
  title="{design.name} · Kitchensink"
  version={designVersion}
  catalogHref="../../../"
  viewerHref="../../../ansicht/?design={design.slug}&demo=kitchensink"
  darkClass={design.darkClass}
  elements={registry.elements}
/>

<div class="mx-auto flex max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:px-8">
  <nav class="sticky top-6 hidden h-[calc(100vh-3rem)] w-56 shrink-0 overflow-y-auto lg:block" aria-label="Inhalt">
    <p class="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-zinc-400">{design.name}</p>
    {#each groups as group (group.id)}
      <p class="mt-5 mb-1.5 text-sm font-semibold text-gray-900 dark:text-white">{group.name}</p>
      <ul class="space-y-1 border-l border-gray-200 dark:border-white/10">
        {#each group.elements as el (el.id)}
          <li>
            <a
              href="#{anchorFor(el.id)}"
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

    {#each groups as group (group.id)}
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
  </main>
</div>
