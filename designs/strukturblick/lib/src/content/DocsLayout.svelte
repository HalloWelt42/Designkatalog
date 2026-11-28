<script>
  // strukturblick/docs-layout - Dokuseite (Vorgabe E7 als Seite statt Fenster, Abschnitt 4 docs-layout): links die
  // Themenliste in Leistenoptik mit Suchfeld, Gruppentiteln und Einträgen, rechts der Artikel als Langtext (Snippet
  // children, darin Bezugskasten, Beispiele und Verweise). Die Suche filtert die Themen beim Tippen, eine leere Liste sagt
  // "Nichts gefunden.". Beide Spalten rollen für sich. Unter 48rem Feldbreite steht die Themenliste über dem Artikel.
  // Zusammengesetzt aus Suchfeld (forms), Leistenabschnitt und -eintrag (navigation) und Langtext (content).
  import SearchInput from '../forms/SearchInput.svelte';
  import SidebarSection from '../navigation/SidebarSection.svelte';
  import SidebarItem from '../navigation/SidebarItem.svelte';
  import Prose from './Prose.svelte';

  /**
   * @typedef {{ id: string, label: string, icon?: string }} Topic
   * @typedef {{ title: string, items: Topic[] }} TopicGroup
   * @type {{ groups: TopicGroup[], value?: string, query?: string, label?: string, searchLabel?: string,
   *   onselect?: (topic: Topic) => void, class?: string, children: import('svelte').Snippet }}
   */
  let {
    groups,
    value = $bindable(groups[0]?.items[0]?.id ?? ''),
    query = $bindable(''),
    label = 'Themen',
    searchLabel = 'Im Lexikon suchen',
    onselect,
    class: className = '',
    children,
  } = $props();

  const needle = $derived(query.trim().toLowerCase());
  const shown = $derived(
    groups.map((g) => ({ ...g, items: g.items.filter((t) => !needle || t.label.toLowerCase().includes(needle)) })).filter((g) => g.items.length),
  );

  function choose(topic) {
    value = topic.id;
    onselect?.(topic);
  }
</script>

<div data-el="strukturblick/docs-layout" class={['@container flex min-h-0 min-w-0 flex-col bg-sb-panel sb-lichtkante', className]}>
  <div class="grid min-h-0 flex-1 grid-cols-1 @3xl:grid-cols-[16.25rem_minmax(0,1fr)]">
    <nav aria-label={label} class="flex min-h-0 flex-col bg-sb-leiste sb-verlauf @max-3xl:max-h-72">
      <div class="shrink-0 p-2"><SearchInput bind:value={query} label={searchLabel} placeholder={searchLabel} /></div>
      <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {#each shown as group (group.title)}
          <SidebarSection title={group.title}>
            {#each group.items as topic (topic.id)}
              <SidebarItem label={topic.label} icon={topic.icon} active={topic.id === value} onclick={() => choose(topic)} />
            {/each}
          </SidebarSection>
        {:else}
          <p class="m-0 px-2 py-3 text-sb-klein text-sb-text-3">Nichts gefunden.</p>
        {/each}
      </div>
    </nav>
    <div class="min-h-0 overflow-y-auto px-6 pt-4 pb-8">
      <Prose>{@render children()}</Prose>
    </div>
  </div>
</div>
