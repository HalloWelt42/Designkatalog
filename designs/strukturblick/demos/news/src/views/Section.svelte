<script>
  // Ressort: Kopf mit Symbol, kurzem Satz und Zahl der Meldungen, darunter heute und gestern getrennt.
  import { Heading, Lead, Counter, Breadcrumb } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { inSection, sectionInfoOf, paperTitle } from '../stories.js';
  import StoryList from '../parts/StoryList.svelte';

  /** @type {{ name: string }} */
  let { name } = $props();
  const info = $derived(sectionInfoOf(name));
  const all = $derived(inSection(name));
  const groups = $derived([
    { label: 'Heute', list: all.filter((s) => s.day === 'Heute') },
    { label: 'Gestern', list: all.filter((s) => s.day !== 'Heute') },
  ].filter((g) => g.list.length));
</script>

<div class="flex min-w-0 flex-col gap-5">
  {#if mode() !== 'phone'}
    <Breadcrumb items={[{ label: paperTitle, href: href() }, { label: 'Ressorts', href: href({ seite: 'ressorts' }) }, { label: name }]} />
  {/if}
  <header class="flex min-w-0 flex-col gap-1">
    <Heading level={1} variant="page" icon={info.icon}>{name} <Counter value={all.length} tone="accent" label="Meldungen" /></Heading>
    <Lead>{info.text}</Lead>
  </header>
  {#each groups as group (group.label)}
    <section aria-label={group.label} class="flex min-w-0 flex-col gap-2">
      <h2 class="m-0 sb-etikett">{group.label}</h2>
      <StoryList stories={group.list} label="{name}, {group.label}" section={false} columns />
    </section>
  {/each}
</div>
