<script>
  // Schlagwortfilter der Startansicht: Suchfeld und Schlagwort-Pillen (eine aktiv, "Alle" setzt zurück),
  // darunter die Trefferzahl und die aktiven Filter als entfernbare Chips.
  import { ToggleButton, SearchInput, Chip } from '@designkatalog/mirage';

  /**
   * @type {{
   *   tags: Array<{ tag: string, count: number }>,
   *   active?: string,
   *   author?: { id: string, name: string } | null,
   *   query?: string,
   *   total: number,
   *   onselect: (tag: string) => void,
   *   onclearauthor: () => void
   * }}
   */
  let { tags, active = '', author = null, query = $bindable(''), total, onselect, onclearauthor } = $props();

  const summary = $derived(total === 1 ? '1 Beitrag' : `${total} Beiträge`);
</script>

<section data-el="mirage/blog-tag-filter" aria-label="Beiträge filtern" class="flex flex-col gap-4">
  <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
    <div class="order-2 flex flex-wrap gap-2 lg:order-1" role="group" aria-label="Schlagworte">
      <ToggleButton shape="pill" bind:pressed={() => !active, () => onselect('')} class="min-h-11 lg:min-h-0">Alle</ToggleButton>
      {#each tags as { tag, count } (tag)}
        <ToggleButton shape="pill" bind:pressed={() => active === tag, (on) => onselect(on ? tag : '')} class="min-h-11 lg:min-h-0">
          {tag}
          <span class="text-xs tabular-nums opacity-60">{count}</span>
        </ToggleButton>
      {/each}
    </div>
    <SearchInput bind:value={query} placeholder="Beiträge durchsuchen" label="Beiträge durchsuchen" class="order-1 lg:order-2 lg:w-72 lg:shrink-0" />
  </div>
  <div class="flex min-h-8 flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
    <span>{summary}</span>
    {#if active}
      <Chip variant="removable" icon="hashtag" removeLabel="Schlagwort {active} entfernen" onremove={() => onselect('')}>{active}</Chip>
    {/if}
    {#if author}
      <Chip variant="removable" icon="user" removeLabel="Filter {author.name} entfernen" onremove={onclearauthor}>{author.name}</Chip>
    {/if}
    {#if query.trim()}
      <Chip variant="removable" icon="magnifying-glass" removeLabel="Suche leeren" onremove={() => (query = '')}>"{query.trim()}"</Chip>
    {/if}
  </div>
</section>
